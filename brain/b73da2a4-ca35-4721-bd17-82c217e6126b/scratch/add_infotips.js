const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

let html = fs.readFileSync('www/moneymanagr/index.html', 'utf8');

const replacements = [
  [
    `<span id="portfolio-gain-pill" class="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">P&amp;L: $0</span>`,
    `<span id="portfolio-gain-pill" class="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300" title="Profit &amp; Loss: Current Value minus Cost Basis">P&amp;L: $0</span>`
  ],
  [
    `<label>Ticker / ISIN</label>`,
    `<label>Ticker / ISIN <button type="button" onclick="showToast('Exchange ticker (e.g. VUAG.L) or 12-char ISIN (e.g. GB00B41XG308) for live price lookup.', 'info')" title="Exchange ticker (e.g. VUAG.L) or 12-char ISIN (e.g. GB00B41XG308) for live price lookup." class="text-gray-400 hover:text-indigo-500 ml-1"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>`
  ],
  [
    `<label class="!text-[11px]">Buying Rule</label>`,
    `<label class="!text-[11px]">Buying Rule <button type="button" onclick="showToast('Whole Units Only calculates uninvested remainder per deposit; Fractional Allowed sets idle cash to 0.', 'info')" title="Whole Units Only calculates uninvested remainder per deposit; Fractional Allowed sets idle cash to 0." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>`
  ],
  [
    `<label class="!text-[11px]">Min Order Amt</label>`,
    `<label class="!text-[11px]">Min Order Amt <button type="button" onclick="showToast('Minimum deposit required per buy order (if deposit is below this, 100% sits idle).', 'info')" title="Minimum deposit required per buy order (if deposit is below this, 100% sits idle)." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>`
  ],
  [
    `<label>Min. Amounts?</label>`,
    `<label>Min. Amounts? <button type="button" onclick="showToast('Yes = allows small/fractional amounts; No (ETF) = requires buying whole shares.', 'info')" title="Yes = allows small/fractional amounts; No (ETF) = requires buying whole shares." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>`
  ],
  [
    `<label>DD Set Up?</label>`,
    `<label>DD Set Up? <button type="button" onclick="showToast('Direct Debit: whether an automatic recurring payment is set up for this fund.', 'info')" title="Direct Debit: whether an automatic recurring payment is set up for this fund." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>`
  ],
  [
    `const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));`,
    `const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));\n        const infoTip = (msg) => \`<button type="button" onclick="event.stopPropagation(); showToast(this.dataset.tip, 'info')" data-tip="\${escapeHtml(msg)}" title="\${escapeHtml(msg)}" class="inline-flex items-center justify-center ml-1 text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 align-middle cursor-help" aria-label="\${escapeHtml(msg)}"><i class="fa-solid fa-circle-info text-[10px]"></i></button>\`;`
  ],
  [
    `<tr class="border-b border-gray-100 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-400">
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
                                    </tr>`,
    `<tr class="border-b border-gray-100 dark:border-gray-800 text-[10px] uppercase tracking-wider text-gray-400">
                                        <th class="py-2 px-3">Fund</th>
                                        <th class="py-2 px-2">Type</th>
                                        <th class="py-2 px-2 whitespace-nowrap">Min Amt?\${infoTip('Yes = allows small/fractional buys; No (ETF) = whole units only.')}</th>
                                        <th class="py-2 px-2 text-right whitespace-nowrap">Unit Price\${infoTip('Price per single unit/share (synced live or entered manually).')}</th>
                                        <th class="py-2 px-2 text-right whitespace-nowrap">Prev\${infoTip('Previous monthly deposit plan before your last edit.')}</th>
                                        <th class="py-2 px-2 text-right whitespace-nowrap">Current/mo\${infoTip('Current monthly-equivalent deposit (e.g. weekly x 4.33).')}</th>
                                        <th class="py-2 px-2 text-right whitespace-nowrap">Idle/mo\${infoTip('Uninvested cash left over each month due to whole-unit or min-order limits (e.g. Price > deposit).')}</th>
                                        <th class="py-2 px-2 whitespace-nowrap">Freq\${infoTip('Deposit frequency (Monthly, Weekly, etc.).')}</th>
                                        <th class="py-2 px-2 whitespace-nowrap">DD?\${infoTip('Direct Debit: whether an automatic payment is set up.')}</th>
                                        <th class="py-2 px-2 text-right">Actions</th>
                                    </tr>`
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
const start = lines.findIndex(l => l.includes('<script type="module">'));
const end = lines.lastIndexOf('    </script>');
const tmp = path.join(os.tmpdir(), 'check_mm_tips.mjs');
fs.writeFileSync(tmp, lines.slice(start + 1, end).join('\n'));
execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
console.log('Saved & verified! Lines:', lines.length);
