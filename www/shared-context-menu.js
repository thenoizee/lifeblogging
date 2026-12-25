// /shared-context-menu.js
// Unified, dark-mode-aware, viewport-clamped right-click context menu (TaskTrackr standard).

let activeMenuCleanup = null;

const VARIANT_CLASSES = {
    default: 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700',
    primary: 'text-gray-700 dark:text-gray-200 hover:bg-blue-600 hover:text-white focus:bg-blue-600 focus:text-white',
    success: 'text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 focus:bg-green-50 dark:focus:bg-green-900/20',
    warning: 'text-gray-700 dark:text-gray-200 hover:bg-orange-600 hover:text-white focus:bg-orange-600 focus:text-white',
    danger: 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 focus:bg-red-50 dark:focus:bg-red-900/20',
    muted: 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700',
};

function ensureContextMenu() {
    let menu = document.getElementById('shared-context-menu');
    if (menu) return menu;

    menu = document.createElement('div');
    menu.id = 'shared-context-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('tabindex', '-1');
    menu.className = 'fixed bg-white dark:bg-[#1f2937] text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl py-1 w-48 hidden flex-col max-h-[90vh] overflow-y-auto focus:outline-none';
    menu.style.zIndex = '2147483640';

    document.body.appendChild(menu);
    return menu;
}

export function closeContextMenu() {
    const menu = document.getElementById('shared-context-menu');
    if (menu) {
        menu.classList.add('hidden');
        menu.classList.remove('flex');
    }
    if (activeMenuCleanup) {
        activeMenuCleanup();
        activeMenuCleanup = null;
    }
}

/**
 * Open the standardised floating context menu.
 *
 * @param {MouseEvent|{clientX:number, clientY:number}} eventOrCoords
 * @param {Array<Object>} items
 *   - { type: 'divider' }
 *   - { type: 'label', text: string, icon?: string }
 *   - { label: string, icon?: string, iconClass?: string, variant?: 'default'|'primary'|'success'|'warning'|'danger'|'muted', textClass?: string, compact?: boolean, active?: boolean, disabled?: boolean, onClick?: Function }
 * @param {Object} [options]
 *   - { widthClass?: string, ariaLabel?: string }
 */
export function openContextMenu(eventOrCoords, items = [], options = {}) {
    if (eventOrCoords && typeof eventOrCoords.preventDefault === 'function') {
        eventOrCoords.preventDefault();
        if (typeof eventOrCoords.stopPropagation === 'function') {
            eventOrCoords.stopPropagation();
        }
    }

    closeContextMenu();

    const menu = ensureContextMenu();
    const widthClass = options.widthClass || 'w-48';
    menu.className = `fixed bg-white dark:bg-[#1f2937] text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl py-1 ${widthClass} flex flex-col max-h-[90vh] overflow-y-auto focus:outline-none`;
    if (options.ariaLabel) {
        menu.setAttribute('aria-label', options.ariaLabel);
    } else {
        menu.removeAttribute('aria-label');
    }

    menu.innerHTML = '';
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
        if (!item) return;

        if (item.type === 'divider') {
            const div = document.createElement('div');
            div.className = 'h-px bg-gray-200 dark:bg-gray-700 my-1 shrink-0';
            div.setAttribute('role', 'separator');
            fragment.appendChild(div);
            return;
        }

        if (item.type === 'label') {
            const labelEl = document.createElement('div');
            labelEl.className = 'px-3 py-1 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2 select-none';
            if (item.icon) {
                const iconEl = document.createElement('i');
                iconEl.className = `${item.icon} text-[10px]`;
                labelEl.appendChild(iconEl);
            }
            const textSpan = document.createElement('span');
            textSpan.textContent = item.text || '';
            labelEl.appendChild(textSpan);
            fragment.appendChild(labelEl);
            return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'menuitem');

        const padClass = item.compact ? 'py-1.5' : 'py-2';
        const variantClass = item.textClass
            ? `${item.textClass} hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700`
            : (VARIANT_CLASSES[item.variant] || VARIANT_CLASSES.default);

        btn.className = `w-full text-left px-4 ${padClass} text-sm transition flex items-center gap-2 cursor-pointer focus:outline-none ${variantClass}`;

        if (item.disabled) {
            btn.disabled = true;
            btn.className += ' opacity-50 cursor-not-allowed';
        }

        if (item.icon) {
            const iconEl = document.createElement('i');
            iconEl.className = `${item.icon} text-xs w-4 text-center shrink-0 ${item.iconClass || ''}`.trim();
            btn.appendChild(iconEl);
        }

        const textSpan = document.createElement('span');
        textSpan.className = 'truncate flex-1';
        textSpan.textContent = item.label || '';
        btn.appendChild(textSpan);

        if (item.active) {
            const checkEl = document.createElement('i');
            checkEl.className = 'fa-solid fa-check text-[10px] ml-auto opacity-80 shrink-0';
            btn.appendChild(checkEl);
        }

        btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            closeContextMenu();
            if (!item.disabled && typeof item.onClick === 'function') {
                item.onClick(ev);
            }
        });

        fragment.appendChild(btn);
    });

    menu.appendChild(fragment);

    // Measure and clamp within viewport
    menu.style.opacity = '0';
    const rect = menu.getBoundingClientRect();

    const rawX = eventOrCoords?.clientX ?? 0;
    const rawY = eventOrCoords?.clientY ?? 0;
    let x = Math.max(8, rawX);
    let y = Math.max(8, rawY);

    if (x + rect.width > window.innerWidth - 8) {
        x = Math.max(8, rawX - rect.width);
    }
    if (y + rect.height > window.innerHeight - 8) {
        y = Math.max(8, rawY - rect.height);
    }

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.style.opacity = '1';

    // Dismissal & keyboard navigation
    const onPointerDown = (ev) => {
        if (!menu.contains(ev.target)) {
            closeContextMenu();
        }
    };
    const onKeyDown = (ev) => {
        if (ev.key === 'Escape') {
            ev.preventDefault();
            closeContextMenu();
            return;
        }
        const itemsEls = Array.from(menu.querySelectorAll('[role="menuitem"]:not(:disabled)'));
        if (!itemsEls.length) return;
        const idx = itemsEls.indexOf(document.activeElement);
        if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            itemsEls[(idx + 1) % itemsEls.length].focus();
        } else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            itemsEls[(idx - 1 + itemsEls.length) % itemsEls.length].focus();
        } else if (ev.key === 'Home') {
            ev.preventDefault();
            itemsEls[0].focus();
        } else if (ev.key === 'End') {
            ev.preventDefault();
            itemsEls[itemsEls.length - 1].focus();
        }
    };
    const onScrollOrResize = (ev) => {
        if (ev && ev.type === 'scroll' && menu.contains(ev.target)) return;
        closeContextMenu();
    };

    // Defer pointerdown/click listener so the triggering event doesn't immediately close it
    const rafId = requestAnimationFrame(() => {
        window.addEventListener('pointerdown', onPointerDown, true);
    });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, true);

    activeMenuCleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointerdown', onPointerDown, true);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onScrollOrResize);
        window.removeEventListener('scroll', onScrollOrResize, true);
    };
}

if (typeof window !== 'undefined') {
    window.openContextMenu = openContextMenu;
    window.closeContextMenu = closeContextMenu;
}
