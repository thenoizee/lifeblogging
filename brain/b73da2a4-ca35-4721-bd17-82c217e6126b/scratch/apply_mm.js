const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const head = execFileSync('git', ['show', 'HEAD:www/moneymanagr/index.html'], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
const headLines = head.split(/\r?\n/);
const markerIdx = headLines.findIndex(l => l.includes("document.getElementById('edit-provider-id').value = p ? p.id : '';"));
if (markerIdx === -1) throw new Error('Marker not found in HEAD');

const cur = fs.readFileSync('www/moneymanagr/index.html', 'utf8');
const curLines = cur.split(/\r?\n/);
const curMarkerIdx = curLines.findIndex(l => l.includes("document.getElementById('edit-provider-id').value = p ? p.id : '';"));
if (curMarkerIdx === -1) throw new Error('Marker not found in current file');

let full = [...curLines.slice(0, curMarkerIdx + 1), ...headLines.slice(markerIdx + 1)].join('\n');

const replacements = [
  [
`        window.renderFunds = () => {
            const container = document.getElementById('planner-funds-groups');
            const summaryPill = document.getElementById('funds-grand-monthly');
            const includeCash = document.getElementById('funds-include-cash-pots')?.checked ?? true;
            const showZeroMonthly = document.getElementById('funds-show-zero-monthly')?.checked ?? false;
            if (!container) return;

            const visibleFunds = funds.filter(f => (showZeroMonthly || (parseFloat(f.monthly) || 0) > 0) && (includeCash || inferFundAssetClass(f) !== 'cash'));
            const cashHoldings = includeCash ? holdings.filter(h => (h.isCash || (!h.fundId && h.assetClass === 'cash')) && (showZeroMonthly || (parseFloat(h.monthly) || 0) > 0)) : [];

            const totalMonthly = visibleFunds.reduce((s, f) => s + (parseFloat(f.monthly) || 0), 0);
            if (summaryPill) summaryPill.textContent = \`\${currency}\${totalMonthly.toFixed(2)}/mo across \${visibleFunds.length} funds\${cashHoldings.length ? \` + \${cashHoldings.length} cash\` : ''}\`;`,
`        const FINANCE_QUOTE_PROXY_URL = 'https://us-central1-sammy-7298f.cloudfunctions.net/financeQuoteProxy';

        const getCurrencyIsoCode = (sym = currency) => ({
            '$': 'USD',
            '£': 'GBP',
            '€': 'EUR',
            '¥': 'JPY',
            '₹': 'INR'
        }[sym] || 'GBP');

        const isFundWholeUnitsOnly = (f) => {
            if (!f) return false;
            if (f.wholeUnits === 'whole') return true;
            if (f.wholeUnits === 'fractional') return false;
            return (f.minimalAmt || '') === 'No (ETF)' || ((f.fundType || '').toLowerCase().includes('etf') && (f.minimalAmt || '') !== 'Yes');
        };

        const computeFundWasteMetrics = (f) => {
            const unitPrice = parseFloat(f.unitPrice) || 0;
            const minOrder = parseFloat(f.minOrder) || 0;
            const wholeUnits = isFundWholeUnitsOnly(f);
            const freqKey = (f.frequency || 'Monthly').toLowerCase();
            const freqMeta = getFreqMeta(freqKey);
            const monthly = parseFloat(f.monthly) || 0;
            const rawPay = parseFloat(f.payAmount);
            const deposit = (!isNaN(rawPay) && rawPay > 0) ? rawPay : (freqMeta.mult > 0 ? monthly / freqMeta.mult : monthly);

            if (monthly <= 0 || freqKey === 'none' || deposit <= 0) {
                return { wholeUnits, unitPrice, minOrder, deposit: 0, unitsPerDeposit: 0, wastedPerDeposit: 0, wastedMonthly: 0, reason: '' };
            }
            if (minOrder > 0 && deposit < minOrder) {
                return {
                    wholeUnits, unitPrice, minOrder, deposit,
                    unitsPerDeposit: 0,
                    wastedPerDeposit: deposit,
                    wastedMonthly: deposit * (freqMeta.mult || 1),
                    reason: \`Below min \${currency}\${minOrder.toFixed(0)}\`
                };
            }
            if (wholeUnits && unitPrice > 0) {
                const unitsPerDeposit = Math.floor(deposit / unitPrice);
                const wastedPerDeposit = Math.max(0, deposit - (unitsPerDeposit * unitPrice));
                const wastedMonthly = wastedPerDeposit * (freqMeta.mult || 1);
                return {
                    wholeUnits, unitPrice, minOrder, deposit,
                    unitsPerDeposit,
                    wastedPerDeposit,
                    wastedMonthly,
                    reason: unitsPerDeposit === 0 ? \`Price > deposit\` : \`\${unitsPerDeposit} unit\${unitsPerDeposit === 1 ? '' : 's'}/dep\`
                };
            }
            return {
                wholeUnits, unitPrice, minOrder, deposit,
                unitsPerDeposit: unitPrice > 0 ? (deposit / unitPrice) : null,
                wastedPerDeposit: 0,
                wastedMonthly: 0,
                reason: wholeUnits ? 'Set price to calc' : 'Fractional'
            };
        };

        window.updateFundWastePreview = () => {
            const el = document.getElementById('fund-waste-preview');
            if (!el) return;
            const mock = {
                unitPrice: document.getElementById('fund-unit-price')?.value,
                wholeUnits: document.getElementById('fund-whole-units')?.value || 'auto',
                minOrder: document.getElementById('fund-min-order')?.value,
                minimalAmt: document.getElementById('fund-minimal')?.value,
                fundType: document.getElementById('fund-type')?.value,
                frequency: document.getElementById('fund-freq')?.value || 'Monthly',
                payAmount: document.getElementById('fund-pay-amount')?.value,
                monthly: document.getElementById('fund-monthly')?.value
            };
            const m = computeFundWasteMetrics(mock);
            if (!m.deposit) {
                el.textContent = '';
                el.className = 'text-[10px] font-bold text-gray-400';
                return;
            }
            if (m.wastedMonthly > 0.005) {
                el.textContent = \`Idle: \${currency}\${m.wastedMonthly.toFixed(2)}/mo (\${m.reason})\`;
                el.className = 'text-[10px] font-bold text-amber-600 dark:text-amber-400';
            } else if (m.wholeUnits && m.unitPrice <= 0) {
                el.textContent = 'Whole units: enter or fetch Unit Price';
                el.className = 'text-[10px] font-bold text-gray-500';
            } else if (m.unitPrice > 0) {
                el.textContent = \`Est. \${m.unitsPerDeposit.toFixed(m.wholeUnits ? 0 : 2)} units/dep • \${currency}0 idle\`;
                el.className = 'text-[10px] font-bold text-emerald-600 dark:text-emerald-400';
            } else {
                el.textContent = m.reason || '';
                el.className = 'text-[10px] font-bold text-gray-500';
            }
        };

        window.fetchSingleFundPrice = async () => {
            const tickerInput = document.getElementById('fund-ticker');
            const btn = document.getElementById('fund-fetch-price-btn');
            const raw = (tickerInput?.value || '').trim().toUpperCase();
            if (!raw) return showToast("Enter a ticker first (e.g. VUAG.L or AAPL)", "error");
            if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>'; }
            try {
                const targetCcy = getCurrencyIsoCode();
                const res = await fetch(\`\${FINANCE_QUOTE_PROXY_URL}?symbols=\${encodeURIComponent(raw)}&currency=\${encodeURIComponent(targetCcy)}\`);
                const data = await res.json();
                const q = data?.quotes?.[raw];
                if (!q) {
                    showToast(data?.errors?.[raw] || \`No quote found for \${raw} (try adding .L for LSE)\`, "error");
                    return;
                }
                const price = q.convertedPrice ?? q.price;
                document.getElementById('fund-unit-price').value = Number(price).toFixed(4).replace(/\\.?0+$/, '');
                if (q.symbol && q.symbol !== raw && tickerInput) tickerInput.value = q.symbol;
                updateFundWastePreview();
                showToast(\`\${q.symbol || raw}: \${currency}\${Number(price).toFixed(2)}\`);
            } catch (err) {
                console.error(err);
                showToast("Failed to fetch live price", "error");
            } finally {
                if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i>'; }
            }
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
        };

        window.renderFunds = () => {
            const container = document.getElementById('planner-funds-groups');
            const summaryPill = document.getElementById('funds-grand-monthly');
            const wastedPill = document.getElementById('funds-grand-wasted');
            const includeCash = document.getElementById('funds-include-cash-pots')?.checked ?? true;
            const showZeroMonthly = document.getElementById('funds-show-zero-monthly')?.checked ?? false;
            if (!container) return;

            const visibleFunds = funds.filter(f => (showZeroMonthly || (parseFloat(f.monthly) || 0) > 0) && (includeCash || inferFundAssetClass(f) !== 'cash'));
            const cashHoldings = includeCash ? holdings.filter(h => (h.isCash || (!h.fundId && h.assetClass === 'cash')) && (showZeroMonthly || (parseFloat(h.monthly) || 0) > 0)) : [];

            const totalMonthly = visibleFunds.reduce((s, f) => s + (parseFloat(f.monthly) || 0), 0);
            const totalWastedMonthly = visibleFunds.reduce((s, f) => s + computeFundWasteMetrics(f).wastedMonthly, 0);
            if (summaryPill) summaryPill.textContent = \`\${currency}\${totalMonthly.toFixed(2)}/mo across \${visibleFunds.length} funds\${cashHoldings.length ? \` + \${cashHoldings.length} cash\` : ''}\`;
            if (wastedPill) {
                wastedPill.textContent = \`Idle: \${currency}\${totalWastedMonthly.toFixed(2)}/mo\`;
                wastedPill.className = totalWastedMonthly > 0.01
                    ? 'text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                    : 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
            }`
  ],
  [
`                const items = grp.items;
                const subMonthly = items.reduce((s, f) => s + (parseFloat(f.monthly) || 0), 0);
                const subPrev = items.reduce((s, f) => s + (parseFloat(f.prevMonthly) || 0), 0);
                const ddYes = items.filter(f => f.ddStatus === 'Yes').length;`,
`                const items = grp.items;
                const subMonthly = items.reduce((s, f) => s + (parseFloat(f.monthly) || 0), 0);
                const subPrev = items.reduce((s, f) => s + (parseFloat(f.prevMonthly) || 0), 0);
                const subWasted = items.reduce((s, f) => s + computeFundWasteMetrics(f).wastedMonthly, 0);
                const ddYes = items.filter(f => f.ddStatus === 'Yes').length;`
  ],
  [
`                            <div class="flex items-center gap-3 text-xs">
                                <span class="text-gray-400">Prev: \${currency}\${subPrev.toFixed(2)}</span>
                            <table class="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr class="border-b border-gray-100 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-400">
                                        <th class="py-2 px-3">Fund</th>
                                        <th class="py-2 px-2">Type</th>
                                        <th class="py-2 px-2">Min Amt?</th>
                                        <th class="py-2 px-2 text-right">Prev</th>
                                        <th class="py-2 px-2 text-right">Current/mo</th>
                                        <th class="py-2 px-2">Freq</th>
                                        <th class="py-2 px-2">DD?</th>
                                        <th class="py-2 px-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                                    \${items.map(f => {
                                        const ddCls = f.ddStatus === 'Yes' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : f.ddStatus === 'No' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300';
                                        const matchedHolding = holdings.find(h => h.fundId === f.id || ((f.potId ? h.potId === f.potId : true) && h.name.toLowerCase() === (f.name || '').toLowerCase()));
                                        const resolvedClass = inferFundAssetClass(f);
                                        const classMeta = ASSET_CLASS_META[resolvedClass] || ASSET_CLASS_META.equities;
                                        const freqKey = (f.frequency || 'Monthly').toLowerCase();
                                        const freqMeta = getFreqMeta(freqKey);
                                        const depositSub = (f.payAmount && freqKey !== 'monthly' && freqKey !== 'none')
                                            ? \`<p class="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold">\${currency}\${parseFloat(f.payAmount).toFixed(2)}\${freqMeta.suffix}</p>\`
                                            : '';
                                        return \`
                                            <tr class="hover:bg-gray-50/70 dark:hover:bg-gray-800/50">
                                                <td class="py-2 px-3">
                                                    <div class="flex flex-wrap items-center gap-1.5">
                                                        <p class="font-bold text-gray-900 dark:text-white">\${escapeHtml(f.name)}</p>
                                                        \${f.ticker ? \`<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">\${escapeHtml(f.ticker)}</span>\` : ''}
                                                    </div>
                                                    \${f.notes ? \`<p class="text-[10px] text-gray-400">\${escapeHtml(f.notes)}</p>\` : ''}
                                                </td>
                                                <td class="py-2 px-2 text-gray-500">
                                                    <p>\${escapeHtml(f.fundType || '')}</p>
                                                    <p class="text-[10px] text-gray-400">\${escapeHtml(classMeta.label)}</p>
                                                </td>
                                                <td class="py-2 px-2 text-gray-500">\${escapeHtml(f.minimalAmt || 'Yes')}</td>
                                                <td class="py-2 px-2 text-right text-gray-400">\${currency}\${(parseFloat(f.prevMonthly) || 0).toFixed(2)}</td>
                                                <td class="py-2 px-2 text-right font-bold text-gray-900 dark:text-white">\${currency}\${(parseFloat(f.monthly) || 0).toFixed(2)}\${depositSub}</td>
                                                <td class="py-2 px-2 text-gray-500">\${escapeHtml(f.frequency || 'Monthly')}</td>
                                                <td class="py-2 px-2"><span class="text-[10px] font-bold px-2 py-0.5 rounded-full \${ddCls}">\${escapeHtml(f.ddStatus || 'Yes')}</span></td>
                                                <td class="py-2 px-2 text-right whitespace-nowrap">
                                                    \${matchedHolding ? \`<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 mr-1.5" title="Tracked in Portfolio">\${currency}\${(parseFloat(matchedHolding.value) || 0).toLocaleString('en-US', {maximumFractionDigits: 0})}</span>\` : ''}
                                                    <button onclick="openFundModal('\${f.id}')" class="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 text-[10px] mr-1" title="Edit Fund &amp; Position"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteFund('\${f.id}')" class="px-2 py-1 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-500 hover:bg-red-100 text-[10px]"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        \`;
                                    }).join('')}
                                    \${grp.cashItems.map(h => \`
                                        <tr class="bg-blue-50/30 dark:bg-blue-900/10 hover:bg-blue-50/60 dark:hover:bg-blue-900/20">
                                            <td class="py-2 px-3">
                                                <div class="flex flex-wrap items-center gap-1.5">
                                                    <p class="font-bold text-gray-900 dark:text-white">\${escapeHtml(h.name || 'Uninvested Cash')}</p>
                                                    <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">CASH</span>
                                                </div>
                                            </td>
                                            <td class="py-2 px-2 text-gray-500"><p>Cash Held</p><p class="text-[10px] text-gray-400">Cash / HYSA</p></td>
                                            <td class="py-2 px-2 text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right font-bold text-gray-400">—</td>
                                            <td class="py-2 px-2 text-gray-400">—</td>`,
`                            <div class="flex items-center gap-3 text-xs">
                                \${subWasted > 0.01 ? \`<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">Idle: \${currency}\${subWasted.toFixed(2)}/mo</span>\` : ''}
                                <span class="text-gray-400">Prev: \${currency}\${subPrev.toFixed(2)}</span>
                            <table class="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr class="border-b border-gray-100 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-400">
                                        <th class="py-2 px-3">Fund</th>
                                        <th class="py-2 px-2">Type</th>
                                        <th class="py-2 px-2">Min Amt?</th>
                                        <th class="py-2 px-2 text-right">Unit Price</th>
                                        <th class="py-2 px-2 text-right">Prev</th>
                                        <th class="py-2 px-2 text-right">Current/mo</th>
                                        <th class="py-2 px-2 text-right">Idle/mo</th>
                                        <th class="py-2 px-2">Freq</th>
                                        <th class="py-2 px-2">DD?</th>
                                        <th class="py-2 px-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                                    \${items.map(f => {
                                        const ddCls = f.ddStatus === 'Yes' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : f.ddStatus === 'No' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300';
                                        const matchedHolding = holdings.find(h => h.fundId === f.id || ((f.potId ? h.potId === f.potId : true) && h.name.toLowerCase() === (f.name || '').toLowerCase()));
                                        const resolvedClass = inferFundAssetClass(f);
                                        const classMeta = ASSET_CLASS_META[resolvedClass] || ASSET_CLASS_META.equities;
                                        const freqKey = (f.frequency || 'Monthly').toLowerCase();
                                        const freqMeta = getFreqMeta(freqKey);
                                        const depositSub = (f.payAmount && freqKey !== 'monthly' && freqKey !== 'none')
                                            ? \`<p class="text-[10px] text-indigo-500 dark:text-indigo-400 font-semibold">\${currency}\${parseFloat(f.payAmount).toFixed(2)}\${freqMeta.suffix}</p>\`
                                            : '';
                                        const wm = computeFundWasteMetrics(f);
                                        const priceCell = wm.unitPrice > 0
                                            ? \`<span class="font-semibold text-gray-700 dark:text-gray-200">\${currency}\${wm.unitPrice.toFixed(2)}</span>\${f.priceUpdatedAt ? \`<p class="text-[9px] text-emerald-600 dark:text-emerald-400">Live</p>\` : ''}\`
                                            : \`<span class="text-gray-400">—</span>\`;
                                        const wasteCell = wm.wastedMonthly > 0.01
                                            ? \`<span class="font-bold text-amber-600 dark:text-amber-400">\${currency}\${wm.wastedMonthly.toFixed(2)}</span><p class="text-[9px] text-gray-400">\${escapeHtml(wm.reason)}</p>\`
                                            : (wm.wholeUnits && wm.unitPrice <= 0 && (parseFloat(f.monthly) || 0) > 0
                                                ? \`<span class="text-[10px] text-gray-400">No price</span>\`
                                                : \`<span class="text-emerald-600 dark:text-emerald-400 font-semibold">\${currency}0</span>\`);
                                        return \`
                                            <tr class="hover:bg-gray-50/70 dark:hover:bg-gray-800/50">
                                                <td class="py-2 px-3">
                                                    <div class="flex flex-wrap items-center gap-1.5">
                                                        <p class="font-bold text-gray-900 dark:text-white">\${escapeHtml(f.name)}</p>
                                                        \${f.ticker ? \`<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">\${escapeHtml(f.ticker)}</span>\` : ''}
                                                    </div>
                                                    \${f.notes ? \`<p class="text-[10px] text-gray-400">\${escapeHtml(f.notes)}</p>\` : ''}
                                                </td>
                                                <td class="py-2 px-2 text-gray-500">
                                                    <p>\${escapeHtml(f.fundType || '')}</p>
                                                    <p class="text-[10px] text-gray-400">\${escapeHtml(classMeta.label)}</p>
                                                </td>
                                                <td class="py-2 px-2 text-gray-500">\${escapeHtml(f.minimalAmt || 'Yes')}</td>
                                                <td class="py-2 px-2 text-right whitespace-nowrap">\${priceCell}</td>
                                                <td class="py-2 px-2 text-right text-gray-400">\${currency}\${(parseFloat(f.prevMonthly) || 0).toFixed(2)}</td>
                                                <td class="py-2 px-2 text-right font-bold text-gray-900 dark:text-white">\${currency}\${(parseFloat(f.monthly) || 0).toFixed(2)}\${depositSub}</td>
                                                <td class="py-2 px-2 text-right whitespace-nowrap">\${wasteCell}</td>
                                                <td class="py-2 px-2 text-gray-500">\${escapeHtml(f.frequency || 'Monthly')}</td>
                                                <td class="py-2 px-2"><span class="text-[10px] font-bold px-2 py-0.5 rounded-full \${ddCls}">\${escapeHtml(f.ddStatus || 'Yes')}</span></td>
                                                <td class="py-2 px-2 text-right whitespace-nowrap">
                                                    \${matchedHolding ? \`<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 mr-1.5" title="Tracked in Portfolio">\${currency}\${(parseFloat(matchedHolding.value) || 0).toLocaleString('en-US', {maximumFractionDigits: 0})}</span>\` : ''}
                                                    <button onclick="openFundModal('\${f.id}')" class="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 text-[10px] mr-1" title="Edit Fund &amp; Position"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteFund('\${f.id}')" class="px-2 py-1 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-500 hover:bg-red-100 text-[10px]"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        \`;
                                    }).join('')}
                                    \${grp.cashItems.map(h => \`
                                        <tr class="bg-blue-50/30 dark:bg-blue-900/10 hover:bg-blue-50/60 dark:hover:bg-blue-900/20">
                                            <td class="py-2 px-3">
                                                <div class="flex flex-wrap items-center gap-1.5">
                                                    <p class="font-bold text-gray-900 dark:text-white">\${escapeHtml(h.name || 'Uninvested Cash')}</p>
                                                    <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">CASH</span>
                                                </div>
                                            </td>
                                            <td class="py-2 px-2 text-gray-500"><p>Cash Held</p><p class="text-[10px] text-gray-400">Cash / HYSA</p></td>
                                            <td class="py-2 px-2 text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right font-bold text-gray-400">—</td>
                                            <td class="py-2 px-2 text-right text-gray-400">—</td>
                                            <td class="py-2 px-2 text-gray-400">—</td>`
  ],
  [
`            const el = document.getElementById('fund-monthly');
            if (recalc && el) el.value = (amt * meta.mult).toFixed(2);
            syncWeekMonthModeUI();
        };`,
`            const el = document.getElementById('fund-monthly');
            if (recalc && el) el.value = (amt * meta.mult).toFixed(2);
            syncWeekMonthModeUI();
            updateFundWastePreview();
        };`
  ],
  [
`            document.getElementById('fund-ticker').value = f ? (f.ticker || '') : '';
            document.getElementById('fund-minimal').value = f ? (f.minimalAmt || 'Yes') : 'Yes';`,
`            document.getElementById('fund-ticker').value = f ? (f.ticker || '') : '';
            document.getElementById('fund-unit-price').value = f && f.unitPrice ? f.unitPrice : '';
            document.getElementById('fund-whole-units').value = f ? (f.wholeUnits || 'auto') : 'auto';
            document.getElementById('fund-min-order').value = f && f.minOrder ? f.minOrder : '';
            document.getElementById('fund-minimal').value = f ? (f.minimalAmt || 'Yes') : 'Yes';`
  ],
  [
`            document.getElementById('fund-notes').value = f ? (f.notes || '') : '';
            document.getElementById('fund-modal').classList.remove('hidden');`,
`            document.getElementById('fund-notes').value = f ? (f.notes || '') : '';
            updateFundWastePreview();
            document.getElementById('fund-modal').classList.remove('hidden');`
  ],
  [
`                ticker: document.getElementById('fund-ticker').value.trim().toUpperCase(),
                minimalAmt: document.getElementById('fund-minimal').value,`,
`                ticker: document.getElementById('fund-ticker').value.trim().toUpperCase(),
                unitPrice: parseFloat(document.getElementById('fund-unit-price').value) || 0,
                wholeUnits: document.getElementById('fund-whole-units').value || 'auto',
                minOrder: parseFloat(document.getElementById('fund-min-order').value) || 0,
                minimalAmt: document.getElementById('fund-minimal').value,`
  ],
  [
`                const diffs = computeFieldDiffs(prev, payload, ['potId', 'platform', 'wrapperType', 'fundType', 'assetClass', 'name', 'ticker', 'minimalAmt', 'frequency', 'ddStatus', 'prevMonthly', 'payAmount', 'monthly', 'notes']);`,
`                const diffs = computeFieldDiffs(prev, payload, ['potId', 'platform', 'wrapperType', 'fundType', 'assetClass', 'name', 'ticker', 'unitPrice', 'wholeUnits', 'minOrder', 'minimalAmt', 'frequency', 'ddStatus', 'prevMonthly', 'payAmount', 'monthly', 'notes']);`
  ]
];

for (const [idx, [target, repl]] of replacements.entries()) {
  if (!full.includes(target)) {
    throw new Error('Target #' + idx + ' not found');
  }
  full = full.replace(target, () => repl);
}

fs.writeFileSync('www/moneymanagr/index.html', full, 'utf8');
const lines = full.split('\n');
console.log('Saved! Lines:', lines.length, 'Last line:', JSON.stringify(lines[lines.length - 1]));
const js = lines.slice(2554, lines.length - 3).join('\n');
const tmp = path.join(os.tmpdir(), 'check_mm_node.mjs');
fs.writeFileSync(tmp, js);
execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
console.log('node --check .mjs OK');
