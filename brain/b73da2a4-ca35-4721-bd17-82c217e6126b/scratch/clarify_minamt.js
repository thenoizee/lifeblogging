const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

let html = fs.readFileSync('www/moneymanagr/index.html', 'utf8');

const replacements = [
  [
    `<label>Min. Amounts? <button type="button" onclick="showToast('Yes = allows small/fractional amounts; No (ETF) = requires buying whole shares.', 'info')" title="Yes = allows small/fractional amounts; No (ETF) = requires buying whole shares." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>
                        <select id="fund-minimal" class="!py-2.5 text-xs" onchange="updateFundWastePreview()">
                            <option value="Yes">Yes</option>
                            <option value="Yes (low price)">Yes (low price)</option>
                            <option value="No (ETF)">No (ETF)</option>
                            <option value="Unsure">Unsure</option>
                        </select>`,
    `<label>Fractional / Min. Amounts? <button type="button" onclick="showToast('Can you buy fractional/minimal amounts? Yes = buy any amount (£0 idle); No = whole shares only.', 'info')" title="Can you buy fractional/minimal amounts? Yes = buy any amount (£0 idle); No = whole shares only." class="text-gray-400 hover:text-indigo-500 ml-0.5"><i class="fa-solid fa-circle-info text-[10px]"></i></button></label>
                        <select id="fund-minimal" class="!py-2.5 text-xs" onchange="updateFundWastePreview()">
                            <option value="Yes">Yes — Fractional / Any Amount</option>
                            <option value="Yes (low price)">Yes (Low Unit Price)</option>
                            <option value="No (ETF)">No — Whole Shares Only (ETF)</option>
                            <option value="Unsure">Unsure</option>
                        </select>`
  ],
  [
    `<th class="py-2 px-2 whitespace-nowrap">Min Amt?\${infoTip('Yes = allows small/fractional buys; No (ETF) = whole units only.')}</th>`,
    `<th class="py-2 px-2 whitespace-nowrap">Fractional?\${infoTip('Can you buy fractional/minimal amounts? Yes = any amount (£0 idle); No = whole shares only.')}</th>`
  ],
  [
    `<td class="py-2 px-2 text-gray-500">\${escapeHtml(f.minimalAmt || 'Yes')}</td>`,
    `<td class="py-2 px-2 text-gray-500">\${escapeHtml(f.minimalAmt === 'No (ETF)' ? 'No (Whole)' : (f.minimalAmt === 'Yes' ? 'Yes (Frac.)' : (f.minimalAmt || 'Yes (Frac.)')))}</td>`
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
const tmp = path.join(os.tmpdir(), 'check_mm_frac.mjs');
fs.writeFileSync(tmp, lines.slice(start + 1, end).join('\n'));
execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
console.log('Saved & verified! Lines:', lines.length);
