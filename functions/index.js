const { onRequest, onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const logger = require("firebase-functions/logger");
const { setGlobalOptions } = require("firebase-functions/v2/options");
const admin = require("firebase-admin");
const axios = require("axios");
const crypto = require("crypto");
const cors = require("cors")({ origin: true });

// Initialize Firebase Admin
if (admin.apps.length === 0) {
  admin.initializeApp();
}

setGlobalOptions({ maxInstances: 10 });

// --- SECRETS & KEYS ---
const tickTickSecret = defineSecret("TICKTICK_CLIENT_SECRET");
const podcastIndexKey = defineSecret("PODCASTINDEX_KEY");    
const podcastIndexSecret = defineSecret("PODCASTINDEX_SECRET"); 

// New Hue Secrets
const hueClientId = defineSecret("HUE_CLIENT_ID");
const hueClientSecret = defineSecret("HUE_CLIENT_SECRET");
const HUE_APP_ID = "lifeblogging";

// Google OAuth Secrets
const googleClientId = defineSecret("GOOGLE_CLIENT_ID");
const googleClientSecret = defineSecret("GOOGLE_CLIENT_SECRET");

// Trakt Secrets
const traktClientSecret = defineSecret("TRAKT_CLIENT_SECRET");

// Raindrop.io Secrets
const RAINDROP_CLIENT_ID = "6b2be5b91745031ce6d7f09f";
const raindropClientSecret = defineSecret("RAINDROP_CLIENT_SECRET");

// ==========================================
// 1. TICKTICK FUNCTION
// ==========================================
exports.exchangeTickTickToken = onRequest(
  { secrets: [tickTickSecret], cors: true },
  async (req, res) => {
    const { code, redirect_uri } = req.body;

    if (!code) {
      res.status(400).json({ error: "Missing auth code" });
      return;
    }

    try {
      const clientId = "3ooYQiYjAFq2cRw2b5"; 
      const clientSecret = tickTickSecret.value(); 
      
      const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

      const tokenResponse = await fetch("https://ticktick.com/oauth/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Authorization": `Basic ${credentials}`,
        },
        body: new URLSearchParams({
          code: code,
          grant_type: "authorization_code",
          scope: "tasks:read tasks:write",
          redirect_uri: redirect_uri,
        }),
      });

      const data = await tokenResponse.json();

      if (data.error) {
        throw new Error(data.error_description || "TickTick API Error");
      }

      res.json(data);

    } catch (error) {
      logger.error("TickTick Auth Error", error);
      res.status(500).json({ error: error.message });
    }
  }
);

// ==========================================
// 1.5 GOOGLE TOKEN EXCHANGE & REFRESH
// ==========================================
exports.exchangeGoogleToken = onRequest(
  { secrets: [googleClientId, googleClientSecret], cors: true },
  async (req, res) => {
    const { code, redirect_uri } = req.body;
    if (!code) return res.status(400).json({ error: "Missing auth code" });

    try {
      const response = await axios.post("https://oauth2.googleapis.com/token", new URLSearchParams({
        code: code,
        client_id: googleClientId.value(),
        client_secret: googleClientSecret.value(),
        redirect_uri: redirect_uri,
        grant_type: "authorization_code"
      }).toString(), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      });
      res.json(response.data); // Returns access_token AND refresh_token
    } catch (error) {
      logger.error("Google Auth Error", error.response?.data || error.message);
      res.status(500).json({ error: error.message });
    }
  }
);

exports.refreshGoogleToken = onRequest(
  { secrets: [googleClientId, googleClientSecret], cors: true },
  async (req, res) => {
    const { refresh_token } = req.body;
    if (!refresh_token) return res.status(400).json({ error: "Missing refresh token" });

    try {
      const response = await axios.post("https://oauth2.googleapis.com/token", new URLSearchParams({
        client_id: googleClientId.value(),
        client_secret: googleClientSecret.value(),
        refresh_token: refresh_token,
        grant_type: "refresh_token"
      }).toString(), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      });
      res.json(response.data); // Returns new access_token
    } catch (error) {
      logger.error("Google Refresh Error", error.response?.data || error.message);
      res.status(500).json({ error: error.message });
    }
  }
);

// ==========================================
// 2. HUE FUNCTIONS
// ==========================================

// A. LOGIN
exports.hueLogin = onRequest({ secrets: [hueClientId] }, (req, res) => {
  const uid = req.query.uid; 
  
  // 1. Update this to your exact custom domain path
  const redirectUri = `https://lifeblogging.app/lightmanagr/callback.html`;
  
  if (!uid) {
      res.send("Error: Missing User ID");
      return;
  }

  // 2. Append the redirect_uri parameter to the URL
  const authUrl = `https://api.meethue.com/oauth2/auth?clientid=${hueClientId.value()}&appid=${HUE_APP_ID}&deviceid=lifehub_server&state=${uid}&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}`;
  
  res.redirect(authUrl);
});

// B. TOKEN EXCHANGE
exports.hueTokenExchange = onCall({ secrets: [hueClientId, hueClientSecret] }, async (request) => {
  const code = request.data.code;
  
  if (!code) {
      throw new HttpsError("invalid-argument", "Missing auth code"); 
  }

  if (!request.auth) throw new HttpsError("unauthenticated", "User must be logged in."); 

  try {
    const authHeader = Buffer.from(`${hueClientId.value()}:${hueClientSecret.value()}`).toString('base64');
    
    // Reverted back to the V1 endpoint to match the hueLogin function
    const response = await axios.post('https://api.meethue.com/oauth2/token', 
      new URLSearchParams({
        grant_type: 'authorization_code',
        code: code
      }).toString(),
      {
        headers: {
          'Authorization': `Basic ${authHeader}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    const { access_token, refresh_token } = response.data;
    
    await admin.firestore().collection('users').doc(request.auth.uid).collection('services').doc('hue').set({
      accessToken: access_token,
      refreshToken: refresh_token,
      linkedAt: new Date()
    }, { merge: true }); 

    return { success: true, access_token: access_token };
    
  } catch (error) {
     const errorDetails = error.response?.data || error.message;
     logger.error("Hue Token Exchange Error", errorDetails);
     
     throw new HttpsError('internal', `Failed to exchange Hue token: ${JSON.stringify(errorDetails)}`);
  }
});

// C. PROXY
exports.hueProxy = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Must be logged in"); // UPDATED

  const db = admin.firestore();
  const snapshot = await db.collection('users').doc(request.auth.uid).collection('services').doc('hue').get();
  const data = snapshot.data();
  
  if (!data || !data.accessToken) {
      throw new HttpsError("failed-precondition", "Hue not linked. Please connect first."); // UPDATED
  }

  const { accessToken, username } = data;
  
  // If we don't have a username yet, we try '0' (the default placeholder)
  const targetUser = username || '0';
  
  // 2. Prepare the command
  const endpoint = request.data.endpoint; // e.g. "lights" or "lights/1/state"
  const method = request.data.method || 'GET';
  const body = request.data.body || null;

  try {
     const url = `https://api.meethue.com/route/api/${targetUser}/${endpoint}`;
     
     const response = await axios({
        method: method,
        url: url,
        headers: { Authorization: `Bearer ${accessToken}` },
        data: body
     });

     return response.data;
     
  } catch (error) {
        logger.error("Hue Proxy Error", error.response?.data || error.message);
        throw new HttpsError("internal", "Failed to send command to Hue.");
     }
});

// D. MANUAL SYNC
exports.saveHueUsername = onCall(async (request) => {
    if (!request.auth) throw new HttpsError('unauthenticated', "Login required"); // Now this will work because it's imported!
    const username = request.data.username;
    
    await admin.firestore().collection('users').doc(request.auth.uid).collection('services').doc('hue').set({
        username: username
    }, { merge: true });
    
    return { success: true };
});

// ==========================================
// 3. PODCAST INDEX PROXY
// ==========================================
exports.podcastIndexProxy = onRequest(
  { secrets: [podcastIndexKey, podcastIndexSecret], cors: true },
  async (request, response) => {
    const apiKey = podcastIndexKey.value();
    const apiSecret = podcastIndexSecret.value();

    // --- Prepare for the API call ---
    const apiHeaderTime = Math.floor(Date.now() / 1000);
    const sha1 = require("crypto")
      .createHash("sha1")
      .update(apiKey + apiSecret + apiHeaderTime)
      .digest("hex");

    const headers = {
      "X-Auth-Date": `${apiHeaderTime}`,
      "X-Auth-Key": apiKey,
      "Authorization": sha1,
      "User-Agent": "PodTrackr/1.0 (via Firebase Cloud Function)",
    };

    const podcastIndexApiUrl = "https://api.podcastindex.org/api/1.0";
    const endpoint = request.query.endpoint;

    if (!endpoint) {
      response.status(400).send("API endpoint parameter is missing.");
      return;
    }

    const targetUrl = new URL(`${podcastIndexApiUrl}${endpoint}`);

    // Pass all other query parameters to the target URL
    for (const key in request.query) {
      if (key !== 'endpoint') {
        targetUrl.searchParams.append(key, request.query[key]);
      }
    }

    try {
      const apiResponse = await axios.get(targetUrl.toString(), { headers });
      response.status(200).json(apiResponse.data);
    } catch (error) {
      logger.error("Error fetching from Podcast Index API:", error.response?.data || error.message);
      response.status(500).send("An error occurred while contacting the Podcast Index API.");
    }
  }
);

// ==========================================
// 4. GET LATEST MOOD (Restored & Updated)
// ==========================================
exports.getLatestMood = onRequest({ cors: true }, async (req, res) => {
  // --- Your specific User ID is now included ---
  const userId = "lDL9pl7kjkMlKx8gezxHG2Qbcwl2";

  const db = admin.firestore();

  try {
    const snapshot = await db
      .collection(`users/${userId}/sources/dailies/data`)
      .where("attributeName", "==", "mood")
      .orderBy("date", "desc")
      .limit(1)
      .get();

    if (snapshot.empty) {
      res.status(404).json({ error: "No mood entries found." });
      return;
    }

    const latestMoodData = snapshot.docs[0].data();

    // Send back the mood value and the date it was logged
    const responseData = {
        attributeValue: latestMoodData.attributeValue,
        date: latestMoodData.date
    };

    res.status(200).json(responseData);

  } catch (error) {
    logger.error("Error fetching latest mood:", error);
    res.status(500).json({ error: "An error occurred while fetching the mood data." });
  }
});

// ==========================================
// 5. TRAKT PROXY (Bypass CORS & Ad Blockers)
// ==========================================
exports.traktProxy = onRequest({ cors: true }, async (req, res) => {
  // req.url grabs the exact path and query string sent by your frontend
  // Example: "/sync/history?limit=12"
  const targetUrl = `https://api.trakt.tv${req.url}`;
  
  // Forward the required headers sent from the frontend
  const headers = {
    "Content-Type": "application/json",
    "trakt-api-version": "2",
    "trakt-api-key": req.headers["trakt-api-key"], 
    "Authorization": req.headers["authorization"]
  };

  try {
    const response = await axios({
      method: req.method,
      url: targetUrl,
      headers: headers,
      // Only include body data for POST, PUT, DELETE
      data: ['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method) ? req.body : undefined
    });

    // Return the successful data to the frontend
    res.status(response.status).send(response.data);
    
  } catch (error) {
    logger.error("Trakt Proxy Error on:", targetUrl, error.response?.data || error.message);
    res.status(error.response?.status || 500).send(error.response?.data || { error: "Trakt Proxy Failed" });
  }
});

// ==========================================
// 5.5 TRAKT TOKEN EXCHANGE (Authorization Code Flow)
// ==========================================
exports.exchangeTraktToken = onRequest(
  { secrets: [traktClientSecret], cors: true },
  async (req, res) => {
    // Extract the parameters sent from the frontend callback.html
    const { code, redirect_uri, client_id } = req.body;

    // Validate that we have everything we need
    if (!code || !client_id || !redirect_uri) {
      return res.status(400).json({ error: "Missing required auth parameters" });
    }

    try {
      // Make the secure server-to-server POST request to Trakt to swap the code for a token
      const response = await axios.post("https://api.trakt.tv/oauth/token", {
        code: code,
        client_id: client_id,
        client_secret: traktClientSecret.value(), // Injected securely from Google Secret Manager
        redirect_uri: redirect_uri,
        grant_type: "authorization_code"
      });

      // Send the newly generated access_token back to the frontend
      res.json(response.data);
    } catch (error) {
      logger.error("Trakt Auth Error", error.response?.data || error.message);
      res.status(500).json(error.response?.data || { error: "Failed to exchange Trakt token" });
    }
  }
);

// ==========================================
// 6. TICKTICK (TASKTRACKR) PROXY
// ==========================================
exports.tickTickProxy = onRequest((req, res) => {
  // Use explicit CORS wrapper to guarantee preflight success
  cors(req, res, async () => {
    // Corrected to api.ticktick.com
    const targetUrl = `https://api.ticktick.com${req.url}`;
    
    // Forward the Authorization header (Bearer token) sent from your frontend
    const headers = {
      "Content-Type": "application/json",
      "Authorization": req.headers["authorization"]
    };

    try {
      const response = await axios({
        method: req.method,
        url: targetUrl,
        headers: headers,
        // Only include body data for request methods that use it
        data: ['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method) ? req.body : undefined
      });

      // Return the successful data to the frontend
      res.status(response.status).send(response.data);
      
    } catch (error) {
      logger.error("TickTick Proxy Error on:", targetUrl, error.response?.data || error.message);
      res.status(error.response?.status || 500).send(error.response?.data || { error: "TickTick Proxy Failed" });
    }
  });
});

// ==========================================
// 7. PLANTTRACKR PROXIES (Growstuff & Perenual)
// ==========================================
exports.growstuffProxy = onRequest({ cors: true }, async (req, res) => {
  // Routes to Growstuff instead of OpenFarm
  const targetUrl = `https://www.growstuff.org${req.url}`;
  
  try {
    const response = await axios.get(targetUrl);
    res.status(response.status).send(response.data);
  } catch (error) {
    logger.error("Growstuff Proxy Error on:", targetUrl, error.response?.data || error.message);
    res.status(error.response?.status || 500).send(error.response?.data || { error: "Growstuff Proxy Failed" });
  }
});

exports.perenualProxy = onRequest({ cors: true }, async (req, res) => {
  const targetUrl = `https://perenual.com${req.url}`;
  
  try {
    const response = await axios.get(targetUrl);
    res.status(response.status).send(response.data);
  } catch (error) {
    logger.error("Perenual Proxy Error on:", targetUrl, error.response?.data || error.message);
    res.status(error.response?.status || 500).send(error.response?.data || { error: "Perenual Proxy Failed" });
  }
});

const { onSchedule } = require("firebase-functions/v2/scheduler");

// ==========================================
// 8. BACKGROUND PUSH NOTIFICATIONS (CRON JOB)
// ==========================================
exports.healthRemindersCron = onSchedule({
    schedule: "every 15 minutes",
    timezone: "Europe/London" 
}, async (event) => {
    const db = admin.firestore();
    const messaging = admin.messaging();
    
    // Get current date/time in London
    const now = new Date();
    const londonParts = new Intl.DateTimeFormat('en-GB', { 
        timeZone: 'Europe/London',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', weekday: 'long', hourCycle: 'h23'
    }).formatToParts(now);

    const getPart = (type) => londonParts.find(p => p.type === type).value;
    const currentHour = getPart('hour');
    const currentMinute = getPart('minute');
    const currentDay = getPart('weekday');
    const londonDateStr = `${getPart('year')}-${getPart('month')}-${getPart('day')}`;
    const nowTotalMins = parseInt(currentHour, 10) * 60 + parseInt(currentMinute, 10);

    try {
        // listDocuments() includes phantom user docs that only have subcollections
        const userRefs = await db.collection('users').listDocuments();

        for (const userRef of userRefs) {
            const userId = userRef.id;
            
            // 1. Get user's FCM Device Token
            const notifSnapshot = await db.collection(`users/${userId}/settings`).doc('notifications').get();
            if (!notifSnapshot.exists || !notifSnapshot.data().fcmToken) {
                continue; 
            }
            
            const deviceTokens = [notifSnapshot.data().fcmToken]; 
            const pushPayloads = [];

            // --- A. CHECK MEDICATIONS ---
            const medsSnapshot = await db.collection(`users/${userId}/medications`).where('isArchived', '==', false).get();
            
            for (const medDoc of medsSnapshot.docs) {
                const med = medDoc.data();
                if (!med.schedule || !med.schedule.days || !med.schedule.times) continue;

                if (med.schedule.days.includes(currentDay)) {
                    const times = med.schedule.times.split(',').map(t => t.trim()).filter(Boolean);
                    
                    for (const time of times) {
                        const [schedHourStr, schedMinStr] = time.split(':');
                        const schedHour = parseInt(schedHourStr, 10);
                        const schedMin = parseInt(schedMinStr, 10);
                        if (Number.isNaN(schedHour) || Number.isNaN(schedMin)) continue;

                        const schedTotalMins = schedHour * 60 + schedMin;
                        let diffMins = nowTotalMins - schedTotalMins;
                        if (diffMins < 0) diffMins += 1440;

                        // If it's due in this 15 minute window (in Europe/London time)
                        if (diffMins >= 0 && diffMins < 15) {
                            pushPayloads.push({
                                notification: {
                                    title: 'Medication Due',
                                    body: `It's time to take ${med.name} (${med.dosage}).`,
                                },
                                data: { appName: 'HealthManagr', url: '/healthmanagr/' }
                            });
                        }
                    }
                }
            }

            // --- B. CHECK CONTACT LENSES (Trigger at 20:00 / 8 PM) ---
            if (currentHour === "20" && parseInt(currentMinute, 10) < 15) {
                const startOfDay = new Date(`${londonDateStr}T00:00:00Z`);
                
                const lensSnapshot = await db.collection(`users/${userId}/lenses_logs`)
                    .where('date', '>=', startOfDay)
                    .get();

                let hasLeft = false;
                let hasRight = false;

                lensSnapshot.forEach(doc => {
                    if (doc.data().eye === 'left') hasLeft = true;
                    if (doc.data().eye === 'right') hasRight = true;
                });

                if (!hasLeft || !hasRight) {
                    const missing = (!hasLeft && !hasRight) ? 'Left and Right' : (!hasLeft ? 'Left' : 'Right');
                    pushPayloads.push({
                        notification: {
                            title: 'Daily Contact Lenses',
                            body: `Don't forget to log your ${missing} contact lenses for today!`,
                        },
                        data: { appName: 'HealthManagr', url: '/healthmanagr/' }
                    });
                }
            }

            // --- C. SEND NOTIFICATIONS ---
            if (pushPayloads.length > 0) {
                for (const payload of pushPayloads) {
                    const message = { ...payload, tokens: deviceTokens };
                    try {
                        const resp = await messaging.sendEachForMulticast(message);
                        if (resp.failureCount > 0) {
                            console.warn(`Push failure for ${userId}:`, resp.responses.filter(r => !r.success).map(r => r.error?.message));
                        }
                        await db.collection(`users/${userId}/notifications`).add({
                            title: payload.notification.title,
                            body: payload.notification.body,
                            appName: payload.data.appName || 'HealthManagr',
                            time: admin.firestore.FieldValue.serverTimestamp(),
                            read: false,
                            actionUrl: payload.data.url || '/healthmanagr/',
                            actionEvent: null,
                            actionText: 'Open',
                            priority: false,
                            color: 'pink'
                        });
                    } catch (err) {
                        console.error(`Error sending push to ${userId}:`, err);
                    }
                }
            }
        }
    } catch (error) {
        console.error("Error in healthRemindersCron:", error);
    }
});

exports.sendTestNotification = onCall(async (request) => {
    if (!request.auth) {
        throw new HttpsError("unauthenticated", "Must be logged in.");
    }

    const userId = request.auth.uid;
    const db = admin.firestore();
    const messaging = admin.messaging();

    const notifSnapshot = await db.collection(`users/${userId}/settings`).doc('notifications').get();
    if (!notifSnapshot.exists || !notifSnapshot.data().fcmToken) {
        throw new HttpsError("failed-precondition", "No FCM token registered. Click 'Enable Notifications' first.");
    }

    const token = notifSnapshot.data().fcmToken;
    const payload = {
        notification: {
            title: 'Test Notification',
            body: 'Your push & in-app notification system is working!',
        },
        data: { appName: 'Lifeblogging Hub', url: '/account/' },
        tokens: [token]
    };

    const resp = await messaging.sendEachForMulticast(payload);
    if (resp.failureCount > 0) {
        const errMsg = resp.responses.find(r => !r.success)?.error?.message || 'Unknown FCM error';
        throw new HttpsError("internal", `FCM send failed: ${errMsg}`);
    }

    await db.collection(`users/${userId}/notifications`).add({
        title: payload.notification.title,
        body: payload.notification.body,
        appName: 'Lifeblogging Hub',
        time: admin.firestore.FieldValue.serverTimestamp(),
        read: false,
        actionUrl: '/account/',
        actionEvent: null,
        actionText: 'Open',
        priority: false,
        color: 'indigo'
    });

    return { success: true };
});

// ==========================================
// 9. DREO API (PER-USER)
// ==========================================

exports.dreoLogin = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Must be logged in.");
  
  const { email, password } = request.data;
  if (!email || !password) throw new HttpsError("invalid-argument", "Missing email or password");

  const passwordHash = crypto.createHash('md5').update(password).digest('hex');
  const timestamp = Date.now().toString(); 
  
  // CRITICAL: UK/EU users must use this endpoint
  const baseURL = "https://app-api-eu.dreo-tech.com"; 

  try {
      const loginResponse = await axios.post(`${baseURL}/api/oauth/login?timestamp=${timestamp}`, {
          client_id: "7de37c362ee54dcf9c4561812309347a",
          client_secret: "32dfa0764f25451d99f94e1693498791",
          email: email,
          encrypt: "ciphertext",
          grant_type: "email-password",
          himei: "faede31549d649f58864093158787ec9",
          password: passwordHash,
          scope: "all",
          traceId: timestamp,
          appVersion: "2.8.6",
          phoneBrand: "Google",
          phoneOS: "Android"
      }, { 
          headers: { 
              "Content-Type": "application/json",
              "User-Agent": "okhttp/4.9.1",
              "ua": "dreo/2.8.6 (sdk_gphone64_x86_64;android 13;Scale/2.625)",
              "lang": "en"
          }
      });

      if (loginResponse.data.code && loginResponse.data.code !== 0) {
          throw new Error(loginResponse.data.msg);
      }

      const accessToken = loginResponse.data.access_token || loginResponse.data.data?.access_token;
      
      await admin.firestore().collection('users').doc(request.auth.uid).collection('services').doc('dreo').set({
          accessToken: accessToken,
          email: email,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      return { success: true };
  } catch (error) {
      logger.error("Dreo Login Error", error.message);
      throw new HttpsError("internal", error.message);
  }
});

// B. Proxy to fetch live devices using the user's saved token
exports.dreoProxy = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Must be logged in");

  const db = admin.firestore();
  const snap = await db.collection('users').doc(request.auth.uid).collection('services').doc('dreo').get();
  const data = snap.data();

  if (!data || !data.accessToken) throw new HttpsError("failed-precondition", "Dreo not linked.");

  const baseURL = "https://app-api-eu.dreo-tech.com";
  const headers = {
      "Authorization": `Bearer ${data.accessToken}`,
      "Content-Type": "application/json",
      "User-Agent": "okhttp/4.9.1",
      "ua": "dreo/2.8.6 (sdk_gphone64_x86_64;android 13;Scale/2.625)",
      "lang": "en"
  };

  try {
      // 1. Fetch the list of devices
      const ts1 = Date.now().toString();
      const listResponse = await axios.get(`${baseURL}/api/v2/user-device/device/list?timestamp=${ts1}`, { headers });
      const responseData = listResponse.data;
      const devices = responseData.data?.list || [];

      // 2. Fetch the live state for every device found
      for (let dev of devices) {
          try {
              // Strictly URL-encode the serial number to prevent colons (:) from breaking the query
              const encodedSn = encodeURIComponent(dev.sn);
              const ts2 = Date.now().toString();
              
              // CRITICAL FIX: The state endpoint does NOT use 'v2' in the path like the list endpoint does
              const stateRes = await axios.get(`${baseURL}/api/user-device/device/state?deviceSn=${encodedSn}&timestamp=${ts2}`, { headers });
              
              // Pass the raw responses down to the frontend for debugging!
              dev._rawStateResponse = stateRes.data;
              
              // Dreo stores the actual live states inside the "mixed" object!
              if (stateRes.data && stateRes.data.data && stateRes.data.data.mixed) {
                  dev.deviceState = stateRes.data.data.mixed; 
              }
          } catch (stateErr) {
              // If it fails, attach the exact Dreo error to the device so the frontend console sees it
              dev._stateError = stateErr.response?.data || stateErr.message;
              logger.warn(`Failed to fetch state for Dreo device ${dev.sn}:`, dev._stateError);
          }
      }

      return responseData;
  } catch (error) {
      logger.error("Dreo Proxy Error", error.message);
      throw new HttpsError("internal", "Dreo API request failed");
  }
});

// C. Proxy to send control commands to Dreo devices
exports.dreoCommand = onCall({ cors: true }, async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Must be logged in");

  const db = admin.firestore();
  const snap = await db.collection('users').doc(request.auth.uid).collection('services').doc('dreo').get();
  const data = snap.data();

  if (!data || !data.accessToken) throw new HttpsError("failed-precondition", "Dreo not linked.");

  const { deviceSn, stateField, stateValue } = request.data;
  if (!deviceSn || !stateField || stateValue === undefined) {
      throw new HttpsError("invalid-argument", "Missing command parameters");
  }

  const baseURL = "https://app-api-eu.dreo-tech.com";
  const headers = {
      "Authorization": `Bearer ${data.accessToken}`,
      "Content-Type": "application/json",
      "User-Agent": "okhttp/4.9.1",
      "ua": "dreo/2.8.6 (sdk_gphone64_x86_64;android 13;Scale/2.625)",
      "lang": "en"
  };

  // Exhaustive list of every endpoint and device type variation Dreo uses
  const permutations = [
      { url: '/api/v2/user-device/control', type: 1 },
      { url: '/api/v2/user-device/control', type: 2 },
      { url: '/api/v2/user-device/control', type: 0 },
      { url: '/api/v1/user-device/control', type: 1 },
      { url: '/api/v1/user-device/control', type: 2 },
      { url: '/api/v1/user-device/control', type: 0 }
  ];

  let errors = [];

  for (let perm of permutations) {
      try {
          const response = await axios.post(`${baseURL}${perm.url}?timestamp=${Date.now()}`, {
              deviceSn: deviceSn,
              type: perm.type,
              stateField: stateField,
              stateValue: stateValue
          }, { headers });
          
          if (response.data && response.data.code === 0) {
              logger.info(`[Dreo Debug] SUCCESS with ${perm.url} and type ${perm.type}`);
              return { success: true };
          } else {
              errors.push(`[${perm.url}|t:${perm.type}] -> ${response.data.msg || 'Rejected'}`);
          }
      } catch (e) {
          const status = e.response?.status || 'NetErr';
          const msg = e.response?.data?.msg || e.message;
          errors.push(`[${perm.url}|t:${perm.type}] -> HTTP ${status}: ${msg}`);
      }
  }

  // If we exit the loop, every single API combination failed. 
  const matrixString = errors.join(' || ');
  logger.error("Dreo Command Shotgun Failed", matrixString);
  throw new HttpsError("internal", `Dreo Matrix: ${matrixString}`); 
});

// ==========================================
// 7. HTML / URL TO VECTOR PDF SNAPSHOT
// ==========================================
const isPrivateIp = (ip) => {
  if (!ip) return true;
  if (ip === "::1" || ip === "0.0.0.0") return true;
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);
  // IPv6 private / link-local
  const lower = ip.toLowerCase();
  if (lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80:")) return true;
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some(Number.isNaN)) return false;
  const [a, b] = parts;
  if (a === 10 || a === 127 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
};

exports.renderHtmlToPdf = onRequest(
  { cors: true, memory: "2GiB", timeoutSeconds: 60 },
  async (req, res) => {
    res.set("Access-Control-Expose-Headers", "X-Page-Title");
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed. Use POST." });
    }

    const { mode = "url", url, html, options = {} } = req.body || {};
    if (mode !== "url" && mode !== "html" && mode !== "mhtml") {
      return res.status(400).json({ error: "Invalid mode. Must be 'url', 'html', or 'mhtml'." });
    }

    if (mode === "url") {
      if (!url || typeof url !== "string") {
        return res.status(400).json({ error: "Missing URL." });
      }
      let parsed;
      try {
        parsed = new URL(url);
      } catch {
        return res.status(400).json({ error: "Invalid URL format." });
      }
      if (!["http:", "https:"].includes(parsed.protocol)) {
        return res.status(400).json({ error: "Only http and https URLs are supported." });
      }
      const host = parsed.hostname.toLowerCase();
      if (host === "localhost" || host.endsWith(".local") || isPrivateIp(host)) {
        return res.status(403).json({ error: "Private or local network URLs are not allowed." });
      }
      try {
        const dns = require("dns").promises;
        const resolved = await dns.lookup(host);
        if (isPrivateIp(resolved.address)) {
          return res.status(403).json({ error: "Resolved IP is in a private network." });
        }
      } catch {
        return res.status(400).json({ error: "Could not resolve hostname." });
      }
    } else {
      if (!html || typeof html !== "string") {
        return res.status(400).json({ error: "Missing HTML content." });
      }
      if (html.length > 10 * 1024 * 1024) {
        return res.status(413).json({ error: "HTML payload exceeds 10MB limit." });
      }
    }

    let browser = null;
    let tmpMhtmlPath = null;
    try {
      const puppeteer = require("puppeteer-core");
      const fs = require("fs");
      const os = require("os");
      const path = require("path");
      const { pathToFileURL } = require("url");

      let executablePath;
      let launchArgs;
      let headlessMode = true;

      if (process.platform === "win32") {
        const winCandidates = [
          "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
          "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
        ];
        executablePath = winCandidates.find((p) => fs.existsSync(p));
        launchArgs = ["--no-sandbox", "--disable-setuid-sandbox", "--hide-scrollbars"];
      }

      if (!executablePath) {
        const chromiumMod = await import("@sparticuz/chromium");
        const chromium = chromiumMod.default || chromiumMod;
        executablePath = await chromium.executablePath();
        launchArgs = [...chromium.args, "--hide-scrollbars", "--disable-web-security"];
        headlessMode = chromium.headless;
      }

      browser = await puppeteer.launch({
        args: launchArgs,
        defaultViewport: { width: 1280, height: 900, deviceScaleFactor: 1 },
        executablePath,
        headless: headlessMode,
      });

      const vpWidth = Math.min(Math.max(Number(options.viewportWidth) || 1280, 320), 2560);
      const page = await browser.newPage();
      await page.setViewport({ width: vpWidth, height: 900, deviceScaleFactor: 1 });
      await page.setUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
      );

      if (mode === "url") {
        try {
          await page.goto(url, { waitUntil: "networkidle2", timeout: 25000 });
        } catch {
          // Fallback if streaming/analytics keeps network busy
          await page.waitForSelector("body", { timeout: 5000 }).catch(() => {});
        }
      } else if (mode === "mhtml") {
        tmpMhtmlPath = path.join(os.tmpdir(), `snapshot-${crypto.randomUUID()}.mhtml`);
        fs.writeFileSync(tmpMhtmlPath, html, "utf8");
        try {
          await page.goto(pathToFileURL(tmpMhtmlPath).href, { waitUntil: "networkidle0", timeout: 20000 });
        } catch {
          await page.waitForSelector("body", { timeout: 5000 }).catch(() => {});
        }
      } else {
        try {
          await page.setContent(html, { waitUntil: "networkidle0", timeout: 15000 });
        } catch {
          await page.waitForSelector("body", { timeout: 3000 }).catch(() => {});
        }
      }

      const extraWait = Math.min(Math.max(Number(options.waitMs) || 400, 0), 5000);
      if (extraWait > 0) {
        await new Promise((r) => setTimeout(r, extraWait));
      }

      // Auto-scroll to trigger lazy-loaded images
      if (options.autoScroll !== false && mode === "url") {
        await page.evaluate(async () => {
          const maxScroll = Math.min(document.body.scrollHeight, 15000);
          for (let y = 0; y < maxScroll; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 80));
          }
          window.scrollTo(0, 0);
        });
        await new Promise((r) => setTimeout(r, 300));
      }

      // Optional: hide sticky headers, cookie banners & floating overlays
      if (options.hideOverlays) {
        await page.evaluate(() => {
          const selectors = [
            '[id*="cookie" i]', '[class*="cookie" i]',
            '[id*="consent" i]', '[class*="consent" i]',
            '[id*="gdpr" i]', '[class*="gdpr" i]',
            '[aria-modal="true"]'
          ];
          document.querySelectorAll(selectors.join(",")).forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.height < window.innerHeight * 0.6) el.style.display = "none";
          });
          document.querySelectorAll("*").forEach((el) => {
            const style = window.getComputedStyle(el);
            if (style.position === "fixed" || style.position === "sticky") {
              el.style.position = "static";
            }
          });
        });
      }

      // Optional: Clean Reader Mode
      if (options.readerMode) {
        await page.evaluate(() => {
          const title = document.title || "";
          const candidates = [
            document.querySelector("article"),
            document.querySelector("main"),
            document.querySelector('[role="main"]'),
            document.body
          ].filter(Boolean);

          let best = candidates[0];
          if (candidates.length > 1 && best === document.body) {
            best = candidates.find((el) => (el.innerText || "").trim().length > 300) || document.body;
          }

          const clone = best.cloneNode(true);
          clone.querySelectorAll("script, style, noscript, iframe, nav, aside, footer, form, button, [role='banner'], [role='navigation']").forEach((n) => n.remove());

          const wrapper = document.createElement("div");
          wrapper.style.cssText = "max-width: 760px; margin: 0 auto; padding: 32px 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Georgia, serif; font-size: 16px; line-height: 1.65; color: #111827; background: #ffffff;";
          if (title && !clone.querySelector("h1")) {
            const h1 = document.createElement("h1");
            h1.textContent = title;
            h1.style.cssText = "font-size: 28px; font-weight: 700; line-height: 1.25; margin-bottom: 20px; border-bottom: 1px solid #e5e7eb; padding-bottom: 12px;";
            wrapper.appendChild(h1);
          }
          wrapper.appendChild(clone);

          document.body.innerHTML = "";
          document.body.style.cssText = "background: #ffffff; color: #111827; margin: 0;";
          document.body.appendChild(wrapper);
          document.querySelectorAll("img").forEach((img) => {
            img.style.maxWidth = "100%";
            img.style.height = "auto";
          });
        });
      }

      const mediaType = options.mediaType === "screen" ? "screen" : "print";
      await page.emulateMediaType(mediaType);

      if (options.unlockScroll) {
        await page.addStyleTag({
          content: "html, body { height: auto !important; max-height: none !important; overflow: visible !important; } *, *::before, *::after { max-height: none !important; }"
        }).catch(() => {});
      }

      if (options.customCss && typeof options.customCss === "string") {
        await page.addStyleTag({ content: options.customCss.slice(0, 50000) }).catch(() => {});
      }

      const marginPreset = options.margin || "none";
      const marginMap = {
        none: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
        minimal: { top: "8mm", right: "8mm", bottom: "8mm", left: "8mm" },
        normal: { top: "16mm", right: "16mm", bottom: "16mm", left: "16mm" },
      };
      const margin = marginMap[marginPreset] || marginMap.minimal;

      const scale = Math.min(Math.max(Number(options.scale) || 1, 0.5), 1.5);
      const printBackground = options.printBackground !== false;
      const landscape = Boolean(options.landscape);
      const format = options.format || "A4";

      const pageTitle = await page.title().catch(() => "");

      let pdfOptions = {
        printBackground,
        scale,
        margin,
        preferCSSPageSize: false,
      };

      if (format === "Continuous") {
        const dimensions = await page.evaluate(() => ({
          width: Math.max(document.documentElement.scrollWidth, 1280),
          height: Math.min(Math.max(document.documentElement.scrollHeight, 800), 14400),
        }));
        pdfOptions.width = `${landscape ? Math.max(dimensions.width, 1400) : 1280}px`;
        pdfOptions.height = `${dimensions.height + 40}px`;
        pdfOptions.pageRanges = "1";
      } else {
        pdfOptions.format = ["A4", "Letter", "Legal", "A3", "Tabloid"].includes(format) ? format : "A4";
        pdfOptions.landscape = landscape;
      }

      const pdfBuffer = await page.pdf(pdfOptions);
      if (pageTitle) {
        res.set("X-Page-Title", encodeURIComponent(pageTitle));
      }
      res.set("Content-Type", "application/pdf");
      res.status(200).send(Buffer.from(pdfBuffer));
    } catch (error) {
      logger.error("renderHtmlToPdf error:", error);
      res.status(500).json({ error: error.message || "Failed to render PDF." });
    } finally {
      if (browser) {
        await browser.close().catch(() => {});
      }
      if (tmpMhtmlPath) {
        try { require("fs").unlinkSync(tmpMhtmlPath); } catch {}
      }
    }
  }
);

// ==========================================
// 10. MONEYMANAGR FINANCE QUOTE PROXY (Yahoo Finance v8)
// ==========================================
const YAHOO_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Accept": "application/json",
};

async function fetchYahooChartMeta(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=1d`;
  const resp = await axios.get(url, { headers: YAHOO_HEADERS, timeout: 8000 });
  const meta = resp.data?.chart?.result?.[0]?.meta;
  if (!meta) return null;
  const rawPrice = meta.regularMarketPrice ?? meta.previousClose ?? meta.chartPreviousClose;
  if (typeof rawPrice !== "number" || !Number.isFinite(rawPrice)) return null;
  let currency = meta.currency || "USD";
  let price = rawPrice;
  // Normalize sub-unit currencies (e.g. LSE GBp pence -> GBP pounds)
  if (currency === "GBp" || currency === "GBX") {
    price = rawPrice / 100;
    currency = "GBP";
  } else if (currency === "ZAc") {
    price = rawPrice / 100;
    currency = "ZAR";
  }
  return {
    symbol: meta.symbol || symbol,
    shortName: meta.shortName || meta.longName || symbol,
    longName: meta.longName || meta.shortName || "",
    instrumentType: meta.instrumentType || "",
    price,
    currency,
    exchangeName: meta.exchangeName || "",
    marketTime: meta.regularMarketTime || null,
  };
}

const ISIN_REGEX = /^[A-Z]{2}[A-Z0-9]{9}\d$/;

let cachedYahooAuth = { cookie: "", crumb: "", fetchedAt: 0 };

async function getYahooCrumbAuth() {
  if (cachedYahooAuth.crumb && Date.now() - cachedYahooAuth.fetchedAt < 30 * 60 * 1000) {
    return cachedYahooAuth;
  }
  const cookieResp = await axios.get("https://fc.yahoo.com", {
    headers: YAHOO_HEADERS,
    timeout: 4000,
    validateStatus: () => true,
  });
  const setCookies = cookieResp.headers?.["set-cookie"];
  const cookie = Array.isArray(setCookies) ? setCookies.map((c) => c.split(";")[0]).join("; ") : "";
  if (!cookie) return { cookie: "", crumb: "" };
  const crumbResp = await axios.get("https://query1.finance.yahoo.com/v1/test/getcrumb", {
    headers: { ...YAHOO_HEADERS, Cookie: cookie },
    timeout: 4000,
  });
  const crumb = typeof crumbResp.data === "string" ? crumbResp.data.trim() : "";
  if (crumb) {
    cachedYahooAuth = { cookie, crumb, fetchedAt: Date.now() };
  }
  return cachedYahooAuth;
}

async function fetchFtOcfFromTearsheet(sym, currencyHint = "GBP") {
  const candidates = [];
  if (ISIN_REGEX.test(sym)) {
    candidates.push(`${sym}:${currencyHint || "GBP"}`);
  } else if (sym.endsWith(".L")) {
    const base = sym.slice(0, -2);
    candidates.push(`${base}:LSE:${currencyHint || "GBP"}`, `${base}:LSE:GBX`, `${base}:LSE:USD`);
  } else {
    candidates.push(`${sym}:${currencyHint || "USD"}`);
  }
  for (const s of candidates) {
    for (const kind of ["etfs", "funds"]) {
      try {
        const url = `https://markets.ft.com/data/${kind}/tearsheet/summary?s=${encodeURIComponent(s)}`;
        const resp = await axios.get(url, {
          headers: { "User-Agent": YAHOO_HEADERS["User-Agent"], Accept: "text/html,application/xhtml+xml" },
          timeout: 5000,
        });
        const html = String(resp.data || "");
        const ocfMatch = html.match(/(?:Ongoing\s*charges?|Net\s*expense\s*ratio|Total\s*expense\s*ratio|Expense\s*ratio|OCF|TER)[\s\S]{0,260}?([\d.]+)\s*%/i);
        const ocfPct = ocfMatch ? parseFloat(ocfMatch[1]) : null;
        const isinMatch = html.match(/\b([A-Z]{2}[A-Z0-9]{9}\d)\b/);
        if ((Number.isFinite(ocfPct) && ocfPct > 0 && ocfPct < 10) || isinMatch) {
          return {
            ocfPct: (Number.isFinite(ocfPct) && ocfPct > 0 && ocfPct < 10) ? Math.round(ocfPct * 100) / 100 : null,
            isin: isinMatch ? isinMatch[1] : "",
          };
        }
      } catch {
        // try next candidate
      }
    }
  }
  return {};
}

async function fetchYahooFundExtras(symbol, currencyHint = "GBP") {
  let ocfPct = null;
  let isin = "";
  try {
    const { cookie, crumb } = await getYahooCrumbAuth().catch(() => ({ cookie: "", crumb: "" }));
    const url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(symbol)}?modules=fundProfile,defaultKeyStatistics${crumb ? `&crumb=${encodeURIComponent(crumb)}` : ""}`;
    const resp = await axios.get(url, {
      headers: cookie ? { ...YAHOO_HEADERS, Cookie: cookie } : YAHOO_HEADERS,
      timeout: 5000,
    });
    const result = resp.data?.quoteSummary?.result?.[0];
    if (result) {
      const fp = result.fundProfile || {};
      const stats = result.defaultKeyStatistics || {};
      const rawExp = fp.feesExpensesInvestment?.annualReportExpenseRatio?.raw
        ?? fp.feesExpensesInvestment?.netExpRatio?.raw
        ?? fp.feesExpensesInvestment?.grossExpRatio?.raw;
      if (typeof rawExp === "number" && Number.isFinite(rawExp) && rawExp > 0) {
        ocfPct = Math.round(rawExp * 10000) / 100;
      }
      const rawIsin = (stats.isin?.raw || stats.isin || fp.isin || "").toString().trim().toUpperCase();
      if (ISIN_REGEX.test(rawIsin)) isin = rawIsin;
    }
  } catch {
    // fall through to FT fallback
  }
  if (ocfPct === null || !isin) {
    const ft = await fetchFtOcfFromTearsheet(symbol, currencyHint).catch(() => ({}));
    if (ocfPct === null && ft.ocfPct) ocfPct = ft.ocfPct;
    if (!isin && ft.isin) isin = ft.isin;
    if (ocfPct === null && isin && isin !== symbol) {
      const ftByIsin = await fetchFtOcfFromTearsheet(isin, currencyHint).catch(() => ({}));
      if (ftByIsin.ocfPct) ocfPct = ftByIsin.ocfPct;
    }
  }
  return { ocfPct, isin };
}

async function searchYahooSymbol(query, targetCurrency) {
  const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=6&newsCount=0`;
  const resp = await axios.get(url, { headers: YAHOO_HEADERS, timeout: 8000 });
  const list = (resp.data?.quotes || []).filter((q) => q && q.symbol);
  if (!list.length) return null;
  if (targetCurrency === "GBP") {
    const lse = list.find((q) => q.symbol.endsWith(".L"));
    if (lse) return lse.symbol;
  }
  return list[0].symbol;
}

async function fetchFtTearsheetQuote(isin, currencyHint = "GBP") {
  const ccy = currencyHint || "GBP";
  const paths = ["funds", "etfs"];
  for (const kind of paths) {
    try {
      const url = `https://markets.ft.com/data/${kind}/tearsheet/summary?s=${encodeURIComponent(`${isin}:${ccy}`)}`;
      const resp = await axios.get(url, {
        headers: {
          "User-Agent": YAHOO_HEADERS["User-Agent"],
          "Accept": "text/html,application/xhtml+xml",
        },
        timeout: 8000,
      });
      const html = String(resp.data || "");
      const m = html.match(/Price\s*\(([A-Z]{3})\)[\s\S]{0,250}?<span[^>]*class="mod-ui-data-list__value"[^>]*>([\d,.]+)<\/span>/i);
      if (!m) continue;
      let quoteCcy = m[1].toUpperCase();
      let price = parseFloat(m[2].replace(/,/g, ""));
      if (!Number.isFinite(price) || price <= 0) continue;
      if (quoteCcy === "GBX" || quoteCcy === "GBP" && m[1] === "GBp") {
        price = price / 100;
        quoteCcy = "GBP";
      }
      const titleMatch = html.match(/<h1[^>]*class="mod-tearsheet-overview__header__name[^"]*"[^>]*>([^<]+)<\/h1>/i);
      const ocfMatch = html.match(/(?:Ongoing\s*charges?|Net\s*expense\s*ratio|Total\s*expense\s*ratio|Expense\s*ratio|OCF|TER)[\s\S]{0,260}?([\d.]+)\s*%/i);
      const ocfPct = ocfMatch ? parseFloat(ocfMatch[1]) : null;
      return {
        symbol: isin,
        isin,
        shortName: titleMatch ? titleMatch[1].trim() : isin,
        instrumentType: kind === "etfs" ? "ETF" : "MUTUALFUND",
        ocfPct: (Number.isFinite(ocfPct) && ocfPct > 0 && ocfPct < 10) ? Math.round(ocfPct * 100) / 100 : null,
        price,
        currency: quoteCcy,
        exchangeName: "FT",
        marketTime: null,
      };
    } catch {
      // try next kind
    }
  }
  return null;
}

async function resolveQuote(sym, targetCurrency) {
  const isIsin = ISIN_REGEX.test(sym);
  if (!isIsin) {
    let data = await fetchYahooChartMeta(sym).catch(() => null);
    if (!data && ["BTC", "ETH", "SOL", "ADA", "XRP", "DOT", "DOGE", "LTC"].includes(sym)) {
      data = await fetchYahooChartMeta(`${sym}-${targetCurrency || "USD"}`).catch(() => null)
        || await fetchYahooChartMeta(`${sym}-USD`).catch(() => null);
    }
    if (!data && !sym.includes(".") && !sym.includes("-") && targetCurrency === "GBP") {
      data = await fetchYahooChartMeta(`${sym}.L`).catch(() => null);
    }
    if (data) {
      const extras = await fetchYahooFundExtras(data.symbol, data.currency || targetCurrency || "GBP");
      return { ...data, ocfPct: extras.ocfPct ?? null, isin: extras.isin || "" };
    }
  }
  // ISIN or unresolved ticker: try Yahoo Search -> Chart
  const matchedSymbol = await searchYahooSymbol(sym, targetCurrency).catch(() => null);
  if (matchedSymbol) {
    const data = await fetchYahooChartMeta(matchedSymbol).catch(() => null);
    if (data) {
      const extras = await fetchYahooFundExtras(data.symbol, data.currency || targetCurrency || "GBP");
      return {
        ...data,
        ocfPct: extras.ocfPct ?? null,
        isin: isIsin ? sym : (extras.isin || ""),
      };
    }
  }
  // UK/Global ISIN fallback: FT Markets tearsheet (covers UK OEICs like VGL100A / GB00B41XG308)
  if (isIsin) {
    const ftData = await fetchFtTearsheetQuote(sym, targetCurrency || "GBP").catch(() => null);
    if (ftData) return ftData;
  }
  return null;
}

exports.financeQuoteProxy = onRequest({ cors: true }, async (req, res) => {
  try {
    const rawSymbols = (req.query.symbols || req.body?.symbols || "").toString();
    const targetCurrency = ((req.query.currency || req.body?.currency || "").toString().trim().toUpperCase()) || "";
    const symbols = [...new Set(
      rawSymbols
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean)
    )].slice(0, 40);

    if (!symbols.length) {
      return res.status(400).json({ error: "Missing symbols parameter" });
    }

    const quotes = {};
    const errors = {};

    await Promise.all(
      symbols.map(async (sym) => {
        try {
          const data = await resolveQuote(sym, targetCurrency);
          if (!data) {
            errors[sym] = "No quote found";
            return;
          }
          quotes[sym] = data;
        } catch (err) {
          errors[sym] = err.message || "Lookup failed";
        }
      })
    );

    // Optional FX conversion to targetCurrency
    if (targetCurrency) {
      const neededCurrencies = [...new Set(
        Object.values(quotes)
          .map((q) => q.currency)
          .filter((c) => c && c !== targetCurrency)
      )];
      const fxRates = {};
      await Promise.all(
        neededCurrencies.map(async (fromCcy) => {
          const fx = await fetchYahooChartMeta(`${fromCcy}${targetCurrency}=X`).catch(() => null);
          if (fx && fx.price > 0) fxRates[fromCcy] = fx.price;
        })
      );
      Object.values(quotes).forEach((q) => {
        if (q.currency === targetCurrency) {
          q.convertedPrice = q.price;
          q.targetCurrency = targetCurrency;
          q.fxRate = 1;
        } else if (fxRates[q.currency]) {
          q.convertedPrice = Math.round(q.price * fxRates[q.currency] * 10000) / 10000;
          q.targetCurrency = targetCurrency;
          q.fxRate = fxRates[q.currency];
        }
      });
    }

    res.json({
      quotes,
      errors,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    logger.error("financeQuoteProxy error:", error);
    res.status(500).json({ error: error.message || "Finance proxy failed" });
  }
});

// ==========================================
// RAINDROP.IO OAUTH2 & SYNC FUNCTIONS
// ==========================================
async function getRaindropAccessToken(uid, secretValue) {
  const db = admin.firestore();
  const serviceRef = db.collection("users").doc(uid).collection("services").doc("raindrop");
  const snap = await serviceRef.get();
  const data = snap.data();

  if (!data || !data.accessToken) {
    throw new HttpsError("failed-precondition", "Raindrop.io is not connected.");
  }

  // Refresh token if expired or within 5 minutes of expiry
  if (data.expiresAt && data.refreshToken && Date.now() >= data.expiresAt - 5 * 60 * 1000) {
    try {
      const refreshRes = await axios.post("https://raindrop.io/oauth/access_token", {
        grant_type: "refresh_token",
        client_id: RAINDROP_CLIENT_ID,
        client_secret: secretValue,
        refresh_token: data.refreshToken,
      });

      const { access_token, refresh_token, expires_in } = refreshRes.data;
      const updated = {
        accessToken: access_token,
        refreshToken: refresh_token || data.refreshToken,
        expiresAt: expires_in ? Date.now() + expires_in * 1000 : null,
        refreshedAt: new Date(),
      };
      await serviceRef.set(updated, { merge: true });
      return access_token;
    } catch (err) {
      logger.error("Raindrop refresh error:", err.response?.data || err.message);
      throw new HttpsError("unauthenticated", "Raindrop session expired. Please reconnect.");
    }
  }

  return data.accessToken;
}

function mapRaindropItem(item, extra = {}) {
  return {
    raindropId: item._id,
    url: item.link || "",
    title: item.title || item.link || "Untitled",
    excerpt: item.excerpt || "",
    note: item.note || "",
    cover: item.cover || "",
    domain: item.domain || "",
    type: item.type || "link",
    tags: Array.isArray(item.tags) ? item.tags : [],
    collectionId: extra.trashed ? -99 : (item.collection?.$id ?? -1),
    trashed: Boolean(extra.trashed),
    important: Boolean(item.important),
    broken: Boolean(item.broken),
    highlights: Array.isArray(item.highlights)
      ? item.highlights.map((h) => ({
          _id: h._id || "",
          text: h.text || "",
          note: h.note || "",
          color: h.color || "yellow",
          created: h.created || null,
        }))
      : [],
    media: Array.isArray(item.media)
      ? item.media.slice(0, 5).map((m) => m.link).filter(Boolean)
      : [],
    file: item.file
      ? {
          name: item.file.name || "",
          size: item.file.size || 0,
          type: item.file.type || "",
        }
      : null,
    created: item.created || null,
    lastUpdate: item.lastUpdate || null,
    syncedAt: new Date().toISOString(),
  };
}

exports.raindropTokenExchange = onCall(
  { secrets: [raindropClientSecret] },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "User must be logged in.");
    }

    const { code, redirect_uri } = request.data || {};
    if (!code || !redirect_uri) {
      throw new HttpsError("invalid-argument", "Missing code or redirect_uri.");
    }

    try {
      const response = await axios.post("https://raindrop.io/oauth/access_token", {
        grant_type: "authorization_code",
        code,
        client_id: RAINDROP_CLIENT_ID,
        client_secret: raindropClientSecret.value().trim(),
        redirect_uri,
      });

      const { access_token, refresh_token, expires_in } = response.data;
      if (!access_token) {
        throw new Error(response.data?.errorMessage || "No access_token returned");
      }

      await admin.firestore()
        .collection("users")
        .doc(request.auth.uid)
        .collection("services")
        .doc("raindrop")
        .set(
          {
            accessToken: access_token,
            refreshToken: refresh_token || null,
            expiresAt: expires_in ? Date.now() + expires_in * 1000 : null,
            linkedAt: new Date(),
          },
          { merge: true }
        );

      return { success: true };
    } catch (error) {
      const details = error.response?.data || error.message;
      logger.error("Raindrop Token Exchange Error:", details);
      throw new HttpsError("internal", `Failed to connect Raindrop: ${JSON.stringify(details)}`);
    }
  }
);

exports.syncRaindrop = onCall(
  { secrets: [raindropClientSecret] },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "User must be logged in.");
    }

    const uid = request.auth.uid;
    const fullSync = Boolean(request.data?.fullSync);
    const db = admin.firestore();
    const token = await getRaindropAccessToken(uid, raindropClientSecret.value().trim());
    const headers = { Authorization: `Bearer ${token}` };

    try {
      // 1. Fetch user profile + root & child collections + trash
      const [userRes, rootColRes, childColRes, trashRes] = await Promise.all([
        axios.get("https://api.raindrop.io/rest/v1/user", { headers }).catch(() => null),
        axios.get("https://api.raindrop.io/rest/v1/collections", { headers }),
        axios.get("https://api.raindrop.io/rest/v1/collections/childrens", { headers }),
        axios.get("https://api.raindrop.io/rest/v1/raindrops/-99", {
          headers,
          params: { perpage: 50, page: 0 },
        }).catch(() => null),
      ]);

      const rdUser = userRes?.data?.user || null;
      const allCollections = [
        ...(rootColRes.data?.items || []),
        ...(childColRes.data?.items || []),
      ];

      const colBatch = db.batch();
      const colsRef = db.collection("users").doc(uid).collection("link_collections");
      for (const col of allCollections) {
        colBatch.set(
          colsRef.doc(String(col._id)),
          {
            raindropId: col._id,
            title: col.title || "Untitled",
            count: col.count || 0,
            parentId: col.parent?.$id ?? null,
            color: col.color || null,
            cover: Array.isArray(col.cover) && col.cover.length > 0 ? col.cover[0] : null,
            sort: col.sort ?? 0,
            expanded: Boolean(col.expanded),
            lastUpdate: col.lastUpdate || null,
          },
          { merge: true }
        );
      }
      await colBatch.commit();

      // 2. Incremental bookmark sync
      const serviceRef = db.collection("users").doc(uid).collection("services").doc("raindrop");
      const serviceSnap = await serviceRef.get();
      const lastSyncedAt = !fullSync ? serviceSnap.data()?.lastSyncedAt || null : null;

      const linksRef = db.collection("users").doc(uid).collection("links");
      let page = 0;
      let syncedCount = 0;
      let newestUpdate = lastSyncedAt;
      let keepFetching = true;

      while (keepFetching && page < 40) {
        const res = await axios.get("https://api.raindrop.io/rest/v1/raindrops/0", {
          headers,
          params: { sort: "-lastUpdate", perpage: 50, page },
        });

        const items = res.data?.items || [];
        if (items.length === 0) break;

        const itemsToWrite = [];
        for (const item of items) {
          if (lastSyncedAt && item.lastUpdate && item.lastUpdate <= lastSyncedAt) {
            keepFetching = false;
            break;
          }
          if (!newestUpdate || (item.lastUpdate && item.lastUpdate > newestUpdate)) {
            newestUpdate = item.lastUpdate;
          }
          itemsToWrite.push(item);
        }

        if (itemsToWrite.length > 0) {
          const docRefs = itemsToWrite.map((it) => linksRef.doc(String(it._id)));
          const existingSnaps = await db.getAll(...docRefs);
          const existingMap = new Map(existingSnaps.map((s) => [s.id, s.exists]));

          const batch = db.batch();
          for (const item of itemsToWrite) {
            const docId = String(item._id);
            const payload = mapRaindropItem(item);
            if (!existingMap.get(docId)) {
              payload.status = "inbox";
            }
            batch.set(linksRef.doc(docId), payload, { merge: true });
            syncedCount++;
          }
          await batch.commit();
        }

        if (items.length < 50) break;
        page++;
      }

      // 3. Sync Trash (-99) and reconcile emptied trash items
      const trashItems = trashRes?.data?.items || [];
      const trashIds = new Set(trashItems.map((it) => String(it._id)));
      const existingTrashedSnap = await linksRef.where("trashed", "==", true).get();

      const trashBatch = db.batch();
      let trashOps = 0;

      for (const item of trashItems) {
        trashBatch.set(linksRef.doc(String(item._id)), mapRaindropItem(item, { trashed: true }), { merge: true });
        trashOps++;
      }

      for (const docSnap of existingTrashedSnap.docs) {
        if (!trashIds.has(docSnap.id)) {
          // If it's not in /raindrops/-99 anymore, check if it wasn't restored to active (i.e. collectionId is still -99)
          if (Number(docSnap.data().collectionId) === -99) {
            trashBatch.delete(docSnap.ref);
            trashOps++;
          }
        }
      }

      if (trashOps > 0) {
        await trashBatch.commit();
      }

      const serviceUpdate = {
        lastSyncedAt: newestUpdate || new Date().toISOString(),
        lastManualSync: new Date(),
      };
      if (rdUser) {
        serviceUpdate.raindropUser = {
          fullName: rdUser.fullName || rdUser.name || "",
          email: rdUser.email || "",
          avatar: rdUser.avatar || "",
          pro: Boolean(rdUser.pro),
        };
      }
      await serviceRef.set(serviceUpdate, { merge: true });

      return {
        success: true,
        syncedCount,
        collectionsCount: allCollections.length,
      };
    } catch (error) {
      const details = error.response?.data || error.message;
      logger.error("Raindrop Sync Error:", details);
      throw new HttpsError("internal", `Raindrop sync failed: ${JSON.stringify(details)}`);
    }
  }
);

exports.raindropAction = onCall(
  { secrets: [raindropClientSecret] },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "User must be logged in.");
    }

    const uid = request.auth.uid;
    const { action, raindropId, payload } = request.data || {};
    const db = admin.firestore();
    const linksRef = db.collection("users").doc(uid).collection("links");
    const token = await getRaindropAccessToken(uid, raindropClientSecret.value().trim());
    const headers = { Authorization: `Bearer ${token}` };

    try {
      if (action === "create") {
        const body = {
          link: payload.url,
          title: payload.title || undefined,
          tags: Array.isArray(payload.tags) ? payload.tags : [],
          collection: { $id: payload.collectionId ?? -1 },
          pleaseParse: {},
        };
        const res = await axios.post("https://api.raindrop.io/rest/v1/raindrop", body, { headers });
        const item = res.data?.item;
        if (item) {
          const mapped = mapRaindropItem(item);
          mapped.status = payload.status || "inbox";
          await linksRef.doc(String(item._id)).set(mapped, { merge: true });
          return { success: true, item: mapped };
        }
        return { success: true };
      }

      if (action === "update" && raindropId) {
        const body = {};
        if (payload.title !== undefined) body.title = payload.title;
        if (payload.excerpt !== undefined) body.excerpt = payload.excerpt;
        if (payload.note !== undefined) body.note = payload.note;
        if (payload.tags !== undefined) body.tags = payload.tags;
        if (payload.collectionId !== undefined) body.collection = { $id: Number(payload.collectionId) };
        if (payload.important !== undefined) body.important = Boolean(payload.important);

        const res = await axios.put(`https://api.raindrop.io/rest/v1/raindrop/${raindropId}`, body, { headers });
        const item = res.data?.item;
        if (item) {
          await linksRef.doc(String(raindropId)).set(mapRaindropItem(item), { merge: true });
        }
        return { success: true };
      }

      if (action === "delete" && raindropId) {
        await axios.delete(`https://api.raindrop.io/rest/v1/raindrop/${raindropId}`, { headers });
        await linksRef.doc(String(raindropId)).delete();
        return { success: true };
      }

      if (action === "restore" && raindropId) {
        const res = await axios.put(
          `https://api.raindrop.io/rest/v1/raindrop/${raindropId}`,
          { collection: { $id: -1 } },
          { headers }
        );
        const item = res.data?.item;
        if (item) {
          await linksRef.doc(String(raindropId)).set(mapRaindropItem(item, { trashed: false }), { merge: true });
        } else {
          await linksRef.doc(String(raindropId)).set({ trashed: false, collectionId: -1 }, { merge: true });
        }
        return { success: true };
      }

      if (action === "renameTag" && payload?.oldTag && payload?.newTag) {
        await axios.put(
          "https://api.raindrop.io/rest/v1/tags",
          { tags: [payload.oldTag], replace: payload.newTag },
          { headers }
        );
        const snap = await linksRef.where("tags", "array-contains", payload.oldTag).get();
        if (!snap.empty) {
          const batch = db.batch();
          snap.docs.forEach((docSnap) => {
            const tags = (docSnap.data().tags || []).map((t) => (t === payload.oldTag ? payload.newTag : t));
            batch.set(docSnap.ref, { tags: Array.from(new Set(tags)) }, { merge: true });
          });
          await batch.commit();
        }
        return { success: true };
      }

      if (action === "deleteTag" && payload?.tag) {
        await axios.delete("https://api.raindrop.io/rest/v1/tags", {
          headers,
          data: { tags: [payload.tag] },
        });
        const snap = await linksRef.where("tags", "array-contains", payload.tag).get();
        if (!snap.empty) {
          const batch = db.batch();
          snap.docs.forEach((docSnap) => {
            const tags = (docSnap.data().tags || []).filter((t) => t !== payload.tag);
            batch.set(docSnap.ref, { tags }, { merge: true });
          });
          await batch.commit();
        }
        return { success: true };
      }

      const colsRef = db.collection("users").doc(uid).collection("link_collections");

      if (action === "createCollection") {
        const body = { title: payload?.title || "New Folder" };
        if (payload?.parentId) body.parent = { $id: Number(payload.parentId) };
        const res = await axios.post("https://api.raindrop.io/rest/v1/collection", body, { headers });
        const col = res.data?.item;
        if (col) {
          await colsRef.doc(String(col._id)).set({
            raindropId: col._id,
            title: col.title || "New Folder",
            count: col.count || 0,
            parentId: col.parent?.$id ?? null,
            color: col.color || null,
            expanded: Boolean(col.expanded),
            lastUpdate: col.lastUpdate || new Date().toISOString(),
          }, { merge: true });
          return { success: true, collection: col };
        }
        return { success: true };
      }

      if (action === "updateCollection" && payload?.collectionId) {
        const colId = Number(payload.collectionId);
        const body = {};
        if (payload.title !== undefined) body.title = payload.title;
        if (payload.parentId !== undefined) {
          body.parent = payload.parentId ? { $id: Number(payload.parentId) } : null;
        }
        if (payload.cover !== undefined) {
          body.cover = payload.cover ? [payload.cover] : [];
        }
        if (payload.color !== undefined) {
          body.color = payload.color || null;
        }
        const res = await axios.put(`https://api.raindrop.io/rest/v1/collection/${colId}`, body, { headers });
        const col = res.data?.item;
        if (col) {
          await colsRef.doc(String(col._id)).set({
            raindropId: col._id,
            title: col.title || "Untitled",
            parentId: col.parent?.$id ?? null,
            color: col.color || null,
            cover: Array.isArray(col.cover) && col.cover.length > 0 ? col.cover[0] : null,
            lastUpdate: col.lastUpdate || new Date().toISOString(),
          }, { merge: true });
        }
        return { success: true };
      }

      if (action === "deleteCollection" && payload?.collectionId) {
        const colId = Number(payload.collectionId);
        await axios.delete(`https://api.raindrop.io/rest/v1/collection/${colId}`, { headers });
        await colsRef.doc(String(colId)).delete();
        return { success: true };
      }

      throw new HttpsError("invalid-argument", "Unsupported action or missing raindropId.");
    } catch (error) {
      if (error instanceof HttpsError) throw error;
      const details = error.response?.data || error.message;
      logger.error("Raindrop Action Error:", details);
      throw new HttpsError("internal", `Raindrop action failed: ${JSON.stringify(details)}`);
    }
  }
);

exports.disconnectRaindrop = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "User must be logged in.");
  }
  await admin.firestore()
    .collection("users")
    .doc(request.auth.uid)
    .collection("services")
    .doc("raindrop")
    .delete();
  return { success: true };
});