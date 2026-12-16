const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

let html = fs.readFileSync('www/moneymanagr/index.html', 'utf8');

const replacements = [
  [
    `<button id="funds-sync-btn" onclick="syncFundLivePrices()" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5" title="Fetch live unit prices for all funds with a ticker"><i class="fa-solid fa-arrows-rotate"></i> Sync Live Prices</button>`,
    `<button id="funds-sync-btn" onclick="syncFundLivePrices()" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5" title="Check live unit prices and preview changes before applying"><i class="fa-solid fa-magnifying-glass-dollar"></i> Check Live Prices</button>`
  ],
  [
    `<button onclick="syncFundLivePrices()" class="text-xs font-bold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1" title="Sync live market prices"><i class="fa-solid fa-arrows-rotate"></i> Live Prices</button>`,
    `<button onclick="syncFundLivePrices()" class="text-xs font-bold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1" title="Check live market prices and preview changes"><i class="fa-solid fa-magnifying-glass-dollar"></i> Check Live Prices</button>`
  ],
  [
    `    <!-- Custom Confirm Modal -->`,
    `    <!-- Check Live Prices Preview Modal -->
    <div id="live-prices-modal" class="modal-overlay hidden" style="z-index: 140;">
        <div class="modal-container !p-5 max-w-2xl w-full max-h-[85vh] flex flex-col">
            <div class="flex justify-between items-center mb-3 shrink-0">
                <div>
                    <h2 class="app-section-title flex items-center gap-2"><i class="fa-solid fa-magnifying-glass-dollar text-emerald-500"></i> Check Live Prices</h2>
                    <p id="live-prices-subtitle" class="text-[11px] text-gray-500 mt-0.5">Review live quotes before updating your funds or holdings.</p>
                </div>
                <button onclick="closeModal('live-prices-modal')" class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center"><i class="fa-solid fa-times"></i></button>
            </div>
            <div id="live-prices-body" class="space-y-4 overflow-y-auto pr-1 flex-1 text-xs"></div>
            <div class="flex justify-end gap-2 mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 shrink-0">
                <button type="button" onclick="closeModal('live-prices-modal')" class="secondary-button !py-2 !px-4 text-xs">Cancel</button>
                <button type="button" id="apply-live-prices-btn" onclick="applyCheckedLivePrices()" class="main-button !bg-emerald-600 hover:!bg-emerald-700 !py-2 !px-4 text-xs !w-auto">Apply Selected</button>
            </div>
        </div>
    </div>

    <!-- Custom Confirm Modal -->`
  ],
  [
    `        window.syncFundLivePrices = async () => {
            if (!user) return;
            const tickers = [...new Set([
                ...funds.map(f => (f.ticker || '').trim().toUpperCase()),
                ...holdings.map(h => (h.ticker || '').trim().toUpperCase())
            ].filter(Boolean))];
            if (!tickers.length) {
                return showToast("Add tickers (e.g. VUAG.L) to your funds first", "error");
            }
            const btn = document.getElementById('funds-sync-btn');
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Syncing...';
            }
            try {
                const targetCcy = getCurrencyIsoCode();
                const res = await fetch(\`\${FINANCE_QUOTE_PROXY_URL}?symbols=\${encodeURIComponent(tickers.join(','))}&currency=\${encodeURIComponent(targetCcy)}\`);
                if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
                const data = await res.json();
                const quotes = data?.quotes || {};
                const nowIso = data?.fetchedAt || new Date().toISOString();

                const batch = writeBatch(db);
                let updatedFundsCount = 0;
                let updatedHoldingsCount = 0;
                const affectedPots = new Set();
                const updatedHoldingsSnapshot = holdings.map(h => ({ ...h }));

                funds.forEach(f => {
                    const t = (f.ticker || '').trim().toUpperCase();
                    const q = t ? quotes[t] : null;
                    if (!q) return;
                    const price = q.convertedPrice ?? q.price;
                    if (!(price > 0)) return;
                    batch.update(doc(db, \`users/\${user.uid}/moneyFunds\`, f.id), {
                        unitPrice: Math.round(price * 10000) / 10000,
                        priceCurrency: q.targetCurrency || q.currency || targetCcy,
                        priceUpdatedAt: nowIso
                    });
                    updatedFundsCount++;
                });

                updatedHoldingsSnapshot.forEach(h => {
                    const t = (h.ticker || '').trim().toUpperCase();
                    const q = t ? quotes[t] : null;
                    const units = parseFloat(h.units) || 0;
                    if (!q || units <= 0) return;
                    const price = q.convertedPrice ?? q.price;
                    if (!(price > 0)) return;
                    const newVal = Math.round(units * price * 100) / 100;
                    h.value = newVal;
                    batch.update(doc(db, \`users/\${user.uid}/moneyHoldings\`, h.id), {
                        value: newVal,
                        unitPrice: Math.round(price * 10000) / 10000,
                        priceUpdatedAt: nowIso
                    });
                    if (h.potId) affectedPots.add(h.potId);
                    updatedHoldingsCount++;
                });

                if (updatedFundsCount || updatedHoldingsCount) {
                    await batch.commit();
                    for (const potId of affectedPots) {
                        await autoSyncPotFromHoldings(potId, updatedHoldingsSnapshot);
                    }
                }

                const missCount = Object.keys(data?.errors || {}).length;
                showToast(
                    \`Synced \${updatedFundsCount} fund\${updatedFundsCount === 1 ? '' : 's'}\` +
                    (updatedHoldingsCount ? \` & \${updatedHoldingsCount} holding\${updatedHoldingsCount === 1 ? '' : 's'}\` : '') +
                    (missCount ? \` (\${missCount} not found)\` : '')
                );
            } catch (err) {
                console.error("Live price sync error:", err);
                showToast("Failed to sync live prices", "error");
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i> Sync Live Prices';
                }
            }
        };`,
    `        let stagedLivePrices = { fundUpdates: [], holdingUpdates: [], nowIso: '', targetCcy: 'GBP' };

        window.toggleLivePriceGroup = (kind, checked) => {
            document.querySelectorAll(\`input[data-live-kind="\${kind}"]\`).forEach(cb => { cb.checked = checked; });
        };

        window.syncFundLivePrices = async () => {
            if (!user) return;
            const tickers = [...new Set([
                ...funds.map(f => (f.ticker || '').trim().toUpperCase()),
                ...holdings.map(h => (h.ticker || '').trim().toUpperCase())
            ].filter(Boolean))];
            if (!tickers.length) {
                return showToast("Add tickers (e.g. VUAG.L) to your funds first", "error");
            }
            const btn = document.getElementById('funds-sync-btn');
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';
            }
            try {
                const targetCcy = getCurrencyIsoCode();
                const res = await fetch(\`\${FINANCE_QUOTE_PROXY_URL}?symbols=\${encodeURIComponent(tickers.join(','))}&currency=\${encodeURIComponent(targetCcy)}\`);
                if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
                const data = await res.json();
                const quotes = data?.quotes || {};
                const errors = data?.errors || {};
                const nowIso = data?.fetchedAt || new Date().toISOString();

                const fundUpdates = [];
                funds.forEach(f => {
                    const t = (f.ticker || '').trim().toUpperCase();
                    const q = t ? quotes[t] : null;
                    if (!q) return;
                    const price = q.convertedPrice ?? q.price;
                    if (!(price > 0)) return;
                    const newPrice = Math.round(price * 10000) / 10000;
                    const oldPrice = parseFloat(f.unitPrice) || 0;
                    const oldWaste = computeFundWasteMetrics(f).wastedMonthly;
                    const newWaste = computeFundWasteMetrics({ ...f, unitPrice: newPrice }).wastedMonthly;
                    fundUpdates.push({
                        id: f.id,
                        name: f.name || t,
                        ticker: q.symbol || t,
                        oldPrice,
                        newPrice,
                        oldWaste,
                        newWaste,
                        priceCurrency: q.targetCurrency || q.currency || targetCcy,
                        fxNote: (q.fxRate && q.fxRate !== 1) ? \`(\${q.currency} \${q.price.toFixed(2)})\` : ''
                    });
                });

                const holdingUpdates = [];
                holdings.forEach(h => {
                    const t = (h.ticker || '').trim().toUpperCase();
                    const q = t ? quotes[t] : null;
                    const units = parseFloat(h.units) || 0;
                    if (!q || units <= 0) return;
                    const price = q.convertedPrice ?? q.price;
                    if (!(price > 0)) return;
                    const newPrice = Math.round(price * 10000) / 10000;
                    const oldVal = parseFloat(h.value) || 0;
                    const newVal = Math.round(units * newPrice * 100) / 100;
                    holdingUpdates.push({
                        id: h.id,
                        potId: h.potId || '',
                        name: h.name || t,
                        ticker: q.symbol || t,
                        units,
                        oldVal,
                        newVal,
                        newPrice
                    });
                });

                stagedLivePrices = { fundUpdates, holdingUpdates, nowIso, targetCcy };

                const body = document.getElementById('live-prices-body');
                const sub = document.getElementById('live-prices-subtitle');
                const applyBtn = document.getElementById('apply-live-prices-btn');
                if (sub) sub.textContent = \`Fetched \${Object.keys(quotes).length} quote(s) in \${targetCcy}. Uncheck anything you want to keep manual.\`;

                const sections = [];
                if (fundUpdates.length) {
                    sections.push(\`
                        <div class="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <div class="bg-gray-50 dark:bg-gray-900/50 px-3 py-2 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                                <span class="font-bold text-gray-800 dark:text-gray-200">Platform Funds — Unit Prices &amp; Idle/mo (\${fundUpdates.length})</span>
                                <div class="flex gap-2 text-[10px] font-bold">
                                    <button type="button" onclick="toggleLivePriceGroup('fund', true)" class="text-indigo-600 hover:underline">All</button>
                                    <button type="button" onclick="toggleLivePriceGroup('fund', false)" class="text-gray-400 hover:underline">None</button>
                                </div>
                            </div>
                            <div class="divide-y divide-gray-100 dark:divide-gray-800">
                                \${fundUpdates.map((u, idx) => \`
                                    <label class="flex items-center justify-between gap-3 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/40 cursor-pointer">
                                        <div class="flex items-center gap-2 min-w-0">
                                            <input type="checkbox" checked data-live-kind="fund" data-live-idx="\${idx}" class="w-3.5 h-3.5 accent-emerald-600 rounded shrink-0">
                                            <div class="min-w-0">
                                                <p class="font-bold text-gray-900 dark:text-white truncate">\${escapeHtml(u.name)} <span class="text-[10px] font-extrabold text-purple-600">\${escapeHtml(u.ticker)}</span></p>
                                                <p class="text-[10px] text-gray-400">Idle/mo: \${currency}\${u.oldWaste.toFixed(2)} &rarr; <span class="\${u.newWaste > 0.01 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-bold'}">\${currency}\${u.newWaste.toFixed(2)}</span> \${escapeHtml(u.fxNote)}</p>
                                            </div>
                                        </div>
                                        <div class="text-right whitespace-nowrap shrink-0">
                                            <span class="text-gray-400">\${u.oldPrice > 0 ? currency + u.oldPrice.toFixed(2) : '—'}</span>
                                            <span class="mx-1 text-gray-400">&rarr;</span>
                                            <span class="font-bold text-emerald-600 dark:text-emerald-400">\${currency}\${u.newPrice.toFixed(2)}</span>
                                        </div>
                                    </label>
                                \`).join('')}
                            </div>
                        </div>
                    \`);
                }
                if (holdingUpdates.length) {
                    sections.push(\`
                        <div class="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <div class="bg-gray-50 dark:bg-gray-900/50 px-3 py-2 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                                <span class="font-bold text-gray-800 dark:text-gray-200">Investment Holdings — Value = Units &times; Price (\${holdingUpdates.length})</span>
                                <div class="flex gap-2 text-[10px] font-bold">
                                    <button type="button" onclick="toggleLivePriceGroup('holding', true)" class="text-indigo-600 hover:underline">All</button>
                                    <button type="button" onclick="toggleLivePriceGroup('holding', false)" class="text-gray-400 hover:underline">None</button>
                                </div>
                            </div>
                            <div class="divide-y divide-gray-100 dark:divide-gray-800">
                                \${holdingUpdates.map((u, idx) => {
                                    const diff = u.newVal - u.oldVal;
                                    const diffCls = diff >= 0 ? 'text-emerald-600' : 'text-red-500';
                                    return \`
                                        <label class="flex items-center justify-between gap-3 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/40 cursor-pointer">
                                            <div class="flex items-center gap-2 min-w-0">
                                                <input type="checkbox" checked data-live-kind="holding" data-live-idx="\${idx}" class="w-3.5 h-3.5 accent-emerald-600 rounded shrink-0">
                                                <div class="min-w-0">
                                                    <p class="font-bold text-gray-900 dark:text-white truncate">\${escapeHtml(u.name)} <span class="text-[10px] font-extrabold text-purple-600">\${escapeHtml(u.ticker)}</span></p>
                                                    <p class="text-[10px] text-gray-400">\${u.units} units @ \${currency}\${u.newPrice.toFixed(2)}</p>
                                                </div>
                                            </div>
                                            <div class="text-right whitespace-nowrap shrink-0">
                                                <span class="text-gray-400">\${currency}\${u.oldVal.toFixed(2)}</span>
                                                <span class="mx-1 text-gray-400">&rarr;</span>
                                                <span class="font-bold text-gray-900 dark:text-white">\${currency}\${u.newVal.toFixed(2)}</span>
                                                <p class="text-[10px] font-bold \${diffCls}">\${diff >= 0 ? '+' : '-'}\${currency}\${Math.abs(diff).toFixed(2)}</p>
                                            </div>
                                        </label>
                                    \`;
                                }).join('')}
                            </div>
                        </div>
                    \`);
                }
                const errKeys = Object.keys(errors);
                if (errKeys.length) {
                    sections.push(\`
                        <div class="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 p-3 text-[11px] text-amber-800 dark:text-amber-300">
                            <p class="font-bold mb-1">Not found (\${errKeys.length}):</p>
                            <p>\${errKeys.map(k => \`\${escapeHtml(k)} (\${escapeHtml(errors[k])})\`).join(', ')}</p>
                        </div>
                    \`);
                }
                if (!fundUpdates.length && !holdingUpdates.length) {
                    sections.push(\`<p class="text-center text-gray-500 py-6">No matching fund or holding updates found for your tickers.</p>\`);
                }
                if (body) body.innerHTML = sections.join('');
                if (applyBtn) applyBtn.disabled = (!fundUpdates.length && !holdingUpdates.length);
                document.getElementById('live-prices-modal')?.classList.remove('hidden');
            } catch (err) {
                console.error("Live price check error:", err);
                showToast("Failed to fetch live prices", "error");
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa-solid fa-magnifying-glass-dollar"></i> Check Live Prices';
                }
            }
        };

        window.applyCheckedLivePrices = async () => {
            if (!user) return;
            const fundIdxs = [...document.querySelectorAll('input[data-live-kind="fund"]:checked')].map(el => parseInt(el.dataset.liveIdx, 10));
            const holdingIdxs = [...document.querySelectorAll('input[data-live-kind="holding"]:checked')].map(el => parseInt(el.dataset.liveIdx, 10));
            if (!fundIdxs.length && !holdingIdxs.length) {
                return showToast("No updates selected", "error");
            }
            const batch = writeBatch(db);
            const affectedPots = new Set();
            const updatedHoldingsSnapshot = holdings.map(h => ({ ...h }));

            fundIdxs.forEach(idx => {
                const u = stagedLivePrices.fundUpdates[idx];
                if (!u) return;
                batch.update(doc(db, \`users/\${user.uid}/moneyFunds\`, u.id), {
                    unitPrice: u.newPrice,
                    priceCurrency: u.priceCurrency,
                    priceUpdatedAt: stagedLivePrices.nowIso
                });
            });

            holdingIdxs.forEach(idx => {
                const u = stagedLivePrices.holdingUpdates[idx];
                if (!u) return;
                const snapItem = updatedHoldingsSnapshot.find(h => h.id === u.id);
                if (snapItem) snapItem.value = u.newVal;
                batch.update(doc(db, \`users/\${user.uid}/moneyHoldings\`, u.id), {
                    value: u.newVal,
                    unitPrice: u.newPrice,
                    priceUpdatedAt: stagedLivePrices.nowIso
                });
                if (u.potId) affectedPots.add(u.potId);
            });

            await batch.commit();
            for (const potId of affectedPots) {
                await autoSyncPotFromHoldings(potId, updatedHoldingsSnapshot);
            }
            closeModal('live-prices-modal');
            showToast(\`Updated \${fundIdxs.length} fund\${fundIdxs.length === 1 ? '' : 's'}\${holdingIdxs.length ? \` & \${holdingIdxs.length} holding\${holdingIdxs.length === 1 ? '' : 's'}\` : ''}\`);
        };`
  ]
];

for (const [idx, [target, repl]] of replacements.entries()) {
  if (!html.includes(target)) {
    throw new Error('Target #' + idx + ' not found');
  }
  html = html.replace(target, () => repl);
}

fs.writeFileSync('www/moneymanagr/index.html', html, 'utf8');
const lines = html.split('\n');
console.log('Saved! Lines:', lines.length, 'Last line:', JSON.stringify(lines[lines.length - 1]));
const js = lines.slice(2554, lines.length - 3).join('\n');
const tmp = path.join(os.tmpdir(), 'check_mm_preview.mjs');
fs.writeFileSync(tmp, js);
execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
console.log('node --check .mjs OK');
