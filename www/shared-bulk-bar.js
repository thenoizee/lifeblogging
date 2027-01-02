// /shared-bulk-bar.js
// Unified, dark-mode-aware, mobile-safe floating bottom bulk action bar.

let activeBulkConfig = null;
let bulkEscapeBound = false;

const HORIZONTAL_VARIANTS = {
    default: 'bg-gray-100 dark:bg-gray-700/80 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600',
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm',
    accent: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm',
    purple: 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm',
    ghost: 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
};

const VERTICAL_VARIANTS = {
    default: 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700/60',
    primary: 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30',
    success: 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30',
    warning: 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/30',
    danger: 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30',
    accent: 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30',
    purple: 'text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30',
    ghost: 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white',
};

function ensureBulkBar() {
    let bar = document.getElementById('shared-bulk-bar');
    if (bar) return bar;

    bar = document.createElement('div');
    bar.id = 'shared-bulk-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Bulk Actions');
    bar.style.zIndex = '2147483630';
    bar.className = 'fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-[#1f2937]/95 backdrop-blur-md text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl px-4 py-2.5 flex items-center gap-3 w-max max-w-[95vw] overflow-x-auto hide-scroll transition-all duration-300 translate-y-24 opacity-0 pointer-events-none';

    document.body.appendChild(bar);

    if (!bulkEscapeBound) {
        bulkEscapeBound = true;
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && activeBulkConfig && typeof activeBulkConfig.onClear === 'function') {
                const currentBar = document.getElementById('shared-bulk-bar');
                if (currentBar && !currentBar.classList.contains('pointer-events-none')) {
                    activeBulkConfig.onClear();
                }
            }
        });
    }

    return bar;
}

export function hideBulkBar() {
    const bar = document.getElementById('shared-bulk-bar');
    if (!bar) return;
    bar.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    bar.classList.remove('translate-y-0', 'opacity-100');
    activeBulkConfig = null;
}

export function updateBulkBarCount(count) {
    const countEl = document.getElementById('shared-bulk-count');
    if (countEl) countEl.textContent = String(count);
}

/**
 * Show or update the standardised floating bottom bulk action bar.
 *
 * @param {Object} config
 *   - count: number (selected item count; auto-hides when 0 unless keepOpen is true)
 *   - keepOpen?: boolean
 *   - countLabel?: string (defaults to 'selected')
 *   - badgeClass?: string (e.g. 'bg-blue-600' | 'bg-orange-500' | 'bg-sky-600')
 *   - bottomClass?: string (defaults to 'bottom-20 md:bottom-6')
 *   - layout?: 'horizontal' | 'vertical' (defaults to 'horizontal'; 'vertical' is fallback for dense bars)
 *   - onSelectAll?: Function (renders a "Select all" button)
 *   - selectAllLabel?: string
 *   - onClear?: Function (renders a Clear/Cancel button and enables Escape key)
 *   - clearLabel?: string (defaults to icon-only × if omitted, or text like 'Cancel')
 *   - actions: Array<Object>
 *       - { type: 'divider' }
 *       - { type: 'date', id?: string, label?: string, icon?: string, title?: string, disabled?: boolean, onChange: (val) => void }
 *       - { type: 'select', id?: string, ariaLabel?: string, options: Array<{value, label, disabled?, selected?}>, resetAfterChange?: boolean, className?: string, onChange: (val) => void }
 *       - { type: 'custom', render: () => HTMLElement }
 *       - { id?: string, label: string, icon?: string, iconClass?: string, variant?: string, className?: string, title?: string, disabled?: boolean, onClick: () => void }
 */
export function showBulkBar(config = {}) {
    const count = Number(config.count || 0);
    if (count <= 0 && !config.keepOpen) {
        hideBulkBar();
        return;
    }

    activeBulkConfig = config;
    const bar = ensureBulkBar();
    const bottomClass = config.bottomClass || 'bottom-20 md:bottom-6';
    const layout = config.layout === 'vertical' ? 'vertical' : 'horizontal';
    const badgeClass = config.badgeClass || 'bg-blue-600';

    bar.className = `fixed ${bottomClass} left-1/2 -translate-x-1/2 bg-white/95 dark:bg-[#1f2937]/95 backdrop-blur-md text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl px-4 py-2.5 flex items-center gap-3 w-max max-w-[95vw] overflow-x-auto hide-scroll transition-all duration-300 translate-y-0 opacity-100`;

    bar.innerHTML = '';
    const frag = document.createDocumentFragment();

    // 1. Selection count & Select All
    const metaWrap = document.createElement('div');
    metaWrap.className = 'flex items-center gap-2 border-r border-gray-200 dark:border-gray-700 pr-3 shrink-0';

    const countBadge = document.createElement('span');
    countBadge.id = 'shared-bulk-count';
    countBadge.className = `${badgeClass} text-white text-xs font-bold px-2.5 py-0.5 rounded-full tabular-nums`;
    countBadge.textContent = String(count);
    metaWrap.appendChild(countBadge);

    if (config.countLabel !== '') {
        const countLabel = document.createElement('span');
        countLabel.className = 'text-xs font-bold text-gray-700 dark:text-gray-300 whitespace-nowrap hidden sm:inline';
        countLabel.textContent = config.countLabel || 'selected';
        metaWrap.appendChild(countLabel);
    }

    if (typeof config.onSelectAll === 'function') {
        const selAllBtn = document.createElement('button');
        selAllBtn.type = 'button';
        selAllBtn.className = 'text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer ml-1';
        selAllBtn.textContent = config.selectAllLabel || 'All';
        selAllBtn.addEventListener('click', config.onSelectAll);
        metaWrap.appendChild(selAllBtn);
    }

    frag.appendChild(metaWrap);

    // 2. Action items
    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'flex items-center gap-1.5 sm:gap-2 shrink-0';

    (config.actions || []).forEach((action) => {
        if (!action || action.hidden) return;

        if (action.type === 'divider') {
            const div = document.createElement('div');
            div.className = 'w-px h-6 bg-gray-200 dark:bg-gray-700 mx-0.5 shrink-0';
            actionsWrap.appendChild(div);
            return;
        }

        if (action.type === 'custom' && typeof action.render === 'function') {
            const el = action.render();
            if (el) actionsWrap.appendChild(el);
            return;
        }

        if (action.type === 'select') {
            const sel = document.createElement('select');
            if (action.id) sel.id = action.id;
            if (action.ariaLabel) sel.setAttribute('aria-label', action.ariaLabel);
            sel.disabled = Boolean(action.disabled);
            sel.className = action.className || 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-xs font-bold border border-gray-300 dark:border-gray-600 rounded-xl px-2.5 py-1.5 outline-none focus:border-blue-500 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed max-w-[130px] truncate';
            (action.options || []).forEach((opt) => {
                const o = document.createElement('option');
                o.value = opt.value ?? '';
                o.textContent = opt.label ?? '';
                if (opt.disabled) o.disabled = true;
                if (opt.selected) o.selected = true;
                sel.appendChild(o);
            });
            sel.addEventListener('change', (ev) => {
                const val = ev.target.value;
                if (action.resetAfterChange) ev.target.selectedIndex = 0;
                if (typeof action.onChange === 'function') action.onChange(val, ev);
            });
            actionsWrap.appendChild(sel);
            return;
        }

        if (action.type === 'date') {
            const wrap = document.createElement('div');
            wrap.className = 'relative shrink-0';

            const input = document.createElement('input');
            input.type = 'date';
            input.tabIndex = -1;
            input.setAttribute('aria-hidden', 'true');
            if (action.id) input.id = action.id;
            if (action.value) input.value = action.value;
            input.className = 'absolute inset-0 opacity-0 pointer-events-none w-full h-full';
            if (action.disabled) input.disabled = true;
            input.addEventListener('change', (ev) => {
                if (typeof action.onChange === 'function') action.onChange(ev.target.value, ev);
            });

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.title = action.title || action.label || 'Pick Date';
            btn.disabled = Boolean(action.disabled);
            if (layout === 'vertical') {
                btn.className = `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${VERTICAL_VARIANTS.default}`;
                btn.innerHTML = `<i class="${action.icon || 'fa-regular fa-calendar'} text-base"></i><span>${action.label || 'Date'}</span>`;
            } else {
                btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${HORIZONTAL_VARIANTS.default}`;
                btn.innerHTML = `<i class="${action.icon || 'fa-regular fa-calendar'} text-xs"></i><span>${action.label || 'Date'}</span>`;
            }
            btn.addEventListener('click', () => {
                if (btn.disabled) return;
                if (typeof input.showPicker === 'function') {
                    try {
                        input.showPicker();
                        return;
                    } catch (_) {}
                }
                input.focus();
                input.click();
            });

            wrap.appendChild(btn);
            wrap.appendChild(input);
            actionsWrap.appendChild(wrap);
            return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        if (action.id) btn.id = action.id;
        if (action.title) btn.title = action.title;
        btn.disabled = Boolean(action.disabled);

        if (layout === 'vertical') {
            const vClass = action.className || VERTICAL_VARIANTS[action.variant || 'default'] || VERTICAL_VARIANTS.default;
            btn.className = `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${vClass}`;
            if (action.icon) {
                const i = document.createElement('i');
                i.className = `${action.icon} text-base ${action.iconClass || ''}`.trim();
                btn.appendChild(i);
            }
            const span = document.createElement('span');
            span.textContent = action.label || '';
            btn.appendChild(span);
        } else {
            const hClass = action.className || HORIZONTAL_VARIANTS[action.variant || 'default'] || HORIZONTAL_VARIANTS.default;
            btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${hClass}`;
            if (action.icon) {
                const i = document.createElement('i');
                i.className = `${action.icon} text-xs ${action.iconClass || ''}`.trim();
                btn.appendChild(i);
            }
            const span = document.createElement('span');
            span.textContent = action.label || '';
            btn.appendChild(span);
        }

        btn.addEventListener('click', (ev) => {
            if (!btn.disabled && typeof action.onClick === 'function') {
                action.onClick(ev);
            }
        });

        actionsWrap.appendChild(btn);
    });

    frag.appendChild(actionsWrap);

    // 3. Clear / Close button
    if (typeof config.onClear === 'function') {
        const clearWrap = document.createElement('div');
        clearWrap.className = 'border-l border-gray-200 dark:border-gray-700 pl-2.5 shrink-0';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.title = config.clearLabel || 'Clear selection (Esc)';
        clearBtn.setAttribute('aria-label', config.clearLabel || 'Clear selection');
        if (config.clearLabel) {
            clearBtn.className = 'px-2.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition cursor-pointer whitespace-nowrap';
            clearBtn.textContent = config.clearLabel;
        } else {
            clearBtn.className = 'w-7 h-7 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer';
            clearBtn.innerHTML = '<i class="fa-solid fa-xmark text-sm"></i>';
        }
        clearBtn.addEventListener('click', config.onClear);
        clearWrap.appendChild(clearBtn);
        frag.appendChild(clearWrap);
    }

    bar.appendChild(frag);
}

if (typeof window !== 'undefined') {
    window.showBulkBar = showBulkBar;
    window.hideBulkBar = hideBulkBar;
    window.updateBulkBarCount = updateBulkBarCount;
}
