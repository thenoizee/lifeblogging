// Automatically grab the version from the registration URL (e.g., sw.js?v=1.2.0)
const urlParams = new URL(self.location).searchParams;
const LATEST_VERSION = urlParams.get('v') || "2.0.18";

console.log(`[sw.js] 🟢 Booting up Service Worker v${LATEST_VERSION}`);

try {
    importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
    importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');
} catch (e) {
    console.warn('[sw.js] Offline: Firebase scripts failed to load natively.', e);
}

const CACHE_NAME = `lifeblogging-hub-${LATEST_VERSION}`;
// Bumped to v2 to flush the corrupted Open-Meteo cache responses
const EXTERNAL_CACHE_NAME = `lifeblogging-external-assets-v2`;

// Pre-cache only the core Hub shell & shared assets on install so older devices (e.g. iPad Air 2) boot fast.
// Individual sub-apps are cached on-demand via Stale-While-Revalidate when visited.
const urlsToCache = [
  '/',
  '/index.html',
  
  // --- ASSETS ---
  '/output.css',
  '/version.js',
  '/shared-dialog.js',
  '/shared-nav.js',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
  
// --- CRITICAL EXTERNAL LIBS (Explicitly Cache these) ---
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js'
];

// --- FORCE CACHE THESE IMMEDIATELY ON INSTALL ---
const externalUrlsToCache = [
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-solid-900.ttf',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap'
];

try {
    firebase.initializeApp({
        apiKey: "AIzaSyBL_FesZhiD3JQH8ftmDgTS8HBdVPL1cj8",
        projectId: "sammy-7298f",
        messagingSenderId: "963185683535",
        appId: "1:963185683535:web:807df8941feba46c208e3a"
    });

    const messaging = firebase.messaging();

    messaging.onBackgroundMessage((payload) => {
        console.log('[sw.js] Received background message ', payload);
        const notificationTitle = payload.notification.title;
        
        const notificationOptions = {
            body: payload.notification.body,
            icon: '/icons/icon-192x192.png',
            data: payload.data 
        };
        self.registration.showNotification(notificationTitle, notificationOptions);

        const channel = new BroadcastChannel('app-notifications');
        channel.postMessage({
            notification: {
                title: notificationTitle,
                body: payload.notification.body,
                ...payload.data 
            }
        });
        channel.close();
    });
} catch (e) {
    console.warn('[sw.js] Offline: Skipping Firebase Messaging initialization.');
}

// --- Handle Notification Clicks ---
self.addEventListener('notificationclick', (event) => {
    console.log('[sw.js] Notification click received.');
    event.notification.close(); // Close the native popup

    // Get the URL we passed from the Cloud Function (e.g., '/healthmanagr/')
    const targetUrl = event.notification.data && event.notification.data.url ? event.notification.data.url : '/';

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
            // Check if there is already a window/tab open with the app
            for (let i = 0; i < windowClients.length; i++) {
                const client = windowClients[i];
                // If it's open, just focus it and navigate to the right tab
                if (client.url.includes(self.registration.scope) && 'focus' in client) {
                    client.navigate(targetUrl);
                    return client.focus();
                }
            }
            // If the app is completely closed, open a new window to the URL
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
});

self.addEventListener('install', event => {
  console.log(`[sw.js] 📦 Installing v${LATEST_VERSION}...`);
  self.skipWaiting(); 

  const cacheInBatches = async (cache, urls, batchSize = 6) => {
    for (let i = 0; i < urls.length; i += batchSize) {
      const batch = urls.slice(i, i + batchSize);
      await Promise.allSettled(batch.map(async (url) => {
        try {
          if (url.includes('tailwindcss')) {
            const request = new Request(url, { mode: 'no-cors' });
            const response = await fetch(request);
            await cache.put(request, response);
          } else {
            await cache.add(url);
          }
        } catch (error) {
          console.warn(`[sw.js] Failed to pre-cache asset: ${url}`);
        }
      }));
    }
  };
  
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then(cache => {
        console.log(`[sw.js] Caching local app files for v${LATEST_VERSION}`);
        return cacheInBatches(cache, urlsToCache, 6);
      }),
      caches.open(EXTERNAL_CACHE_NAME).then(cache => {
        console.log(`[sw.js] Caching external design assets...`);
        return cacheInBatches(cache, externalUrlsToCache, 4);
      })
    ])
  );
});

self.addEventListener('activate', event => {
  console.log(`[sw.js] 🚀 Activating v${LATEST_VERSION}...`);
  const cacheWhitelist = [CACHE_NAME, EXTERNAL_CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log(`[sw.js] 🗑️ Deleting old cache: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(async () => {
        // Cap external cache size to prevent unbounded storage growth
        try {
            const extCache = await caches.open(EXTERNAL_CACHE_NAME);
            const extKeys = await extCache.keys();
            if (extKeys.length > 100) {
                await Promise.all(extKeys.slice(0, extKeys.length - 100).map(k => extCache.delete(k)));
            }
        } catch (e) {}
        console.log(`[sw.js] ✅ v${LATEST_VERSION} has claimed control of the clients.`);
        return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // --- NEW: INTERCEPT SERVICE WORKER VERSION CHECK ---
  // The app will fetch this fake URL to check which SW version is running
  if (url.pathname === '/sw-version') {
      event.respondWith(new Response(LATEST_VERSION, {
          status: 200,
          headers: { 'Content-Type': 'text/plain' }
      }));
      return;
  }

  // 1. BYPASS SERVICE WORKER FOR API CALLS & AUTH
  // Firebase APIs, Google Auth, and dynamic external APIs must be ignored so they don't break offline syncing or authentication flows.
  // Pinned versioned Firebase JS SDK modules (www.gstatic.com/firebasejs/<version>/...) are immutable and safe to cache below.
  const isPinnedFirebaseSdk = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  if (event.request.method !== 'GET' || 
      url.hostname.includes('googleapis.com') ||
      url.hostname.includes('apis.google.com') || // Ignore Google Auth API traffic
      url.hostname.includes('firebaseapp.com') || 
      url.pathname.includes('/__/auth/') || // Ignore Firebase Auth hidden iframes
      (url.hostname.includes('gstatic.com') && !isPinnedFirebaseSdk) ||
      url.hostname.includes('cloudfunctions.net') ||
      url.hostname.includes('api.open-meteo.com') ||
      url.hostname.includes('openfoodfacts.org') ||
      url.hostname.includes('ws.audioscrobbler.com') ||
      url.hostname.includes('api.ticktick.com')) {
      
    // Output exactly what is bypassing the Service Worker to help debug login hangs
    console.log(`[sw.js v${LATEST_VERSION}] 🔀 Bypassing SW for external API/Auth request: ${event.request.url}`);
    
    return; 
  }

  event.respondWith((async () => {
    try {
      // 2. LOCAL ORIGIN REQUESTS
      if (url.origin === self.location.origin) {
        const cache = await caches.open(CACHE_NAME);

        const matchCached = async () => {
          let cached = await cache.match(event.request, { ignoreSearch: true });
          if (!cached) {
            const basePath = url.pathname.replace(/\/$/, "");
            const fallbackPaths = [basePath || '/', basePath + '/', basePath + '/index.html'];
            for (const path of fallbackPaths) {
              cached = await cache.match(path, { ignoreSearch: true });
              if (cached) break;
            }
          }
          return cached;
        };

        const isHtmlDocument =
          event.request.mode === 'navigate' ||
          event.request.destination === 'document' ||
          url.pathname === '/' ||
          url.pathname.endsWith('/') ||
          url.pathname.endsWith('.html');

        // Bypass browser HTTP cache (e.g. Firebase Hosting max-age=3600) so updates are actually fetched
        const networkFetch = fetch(event.request, { cache: 'no-cache' }).then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => null);

        // 2a. NETWORK-FIRST FOR HTML PAGES (with 2.5s timeout fallback for slow/lie-fi connections)
        if (isHtmlDocument) {
          const cachedResponse = await matchCached();
          if (cachedResponse) {
            const timeoutFallback = new Promise(resolve => setTimeout(() => resolve(null), 2500));
            const networkResponse = await Promise.race([networkFetch, timeoutFallback]);
            if (networkResponse) return networkResponse;
            event.waitUntil(networkFetch);
            return cachedResponse;
          }
          const networkResponse = await networkFetch;
          return networkResponse || new Response("Offline", { status: 408, statusText: "Offline" });
        }

        // 2b. STALE-WHILE-REVALIDATE FOR LOCAL JS/CSS/ASSETS: Instant load + background refresh
        const cachedResponse = await matchCached();
        if (cachedResponse) {
          event.waitUntil(networkFetch);
          return cachedResponse;
        }

        const networkResponse = await networkFetch;
        return networkResponse || new Response("Offline", { status: 408, statusText: "Offline" });
      }

      // 3. CACHE FIRST: For external assets (Tailwind, FontAwesome, Google Fonts)
      const cachedResponse = await caches.match(event.request, { ignoreSearch: true });
      if (cachedResponse) {
        return cachedResponse;
      }

      // 4. IF NOT CACHED, FETCH FROM NETWORK AND CACHE
      try {
        const networkResponse = await fetch(event.request);
        // Cache valid responses (including status 0 for cross-origin opaque scripts)
        if (networkResponse && (networkResponse.status === 200 || networkResponse.status === 0)) {
          const cache = await caches.open(EXTERNAL_CACHE_NAME);
          // Fire and forget caching (if this fails, it won't crash the app)
          cache.put(event.request, networkResponse.clone()).catch(() => {});
        }
        return networkResponse;
      } catch (error) {
        console.log(`[sw.js v${LATEST_VERSION}] 📶 Network failed for external asset, returning 408:`, event.request.url);
        return new Response("Offline", { status: 408, statusText: "Offline" });
      }

    } catch (fatalError) {
      console.warn(`[sw.js v${LATEST_VERSION}] ⚠️ Safely caught fatal fetch error:`, fatalError);
      return new Response("Offline", { status: 408, statusText: "Offline" });
    }
  })());
});