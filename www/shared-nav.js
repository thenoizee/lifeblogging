import { getApps } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import { getFirestore, collection, doc, addDoc, onSnapshot, query, orderBy, limit, serverTimestamp, writeBatch, getDocs, deleteDoc, setDoc, getDoc } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { APP_VERSION } from './version.js';
import { appConfirm, appPrompt, appAlert } from './shared-dialog.js';

export { appConfirm, appPrompt, appAlert };

const escapeHtml = (unsafe) => !unsafe ? "" : String(unsafe).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

// UNIVERSAL TAILWIND SAFELIST HACK
// Tailwind CDN scans all loaded scripts for valid class strings. Because we dynamically construct
// classes like `bg-${themeColor}-100`, the scanner misses them. Placing all permutations in this 
// unused string forces Tailwind to compile them, making the tab animations work in every app.
const TAILWIND_SAFELIST_HACK = `
  bg-slate-50/95 border-slate-200 border-t-slate-500 border-slate-100 text-slate-700 text-slate-600 dark:text-slate-400 dark:text-slate-500 bg-slate-100 ring-slate-300 from-slate-50/90 dark:from-slate-900/10 hover:text-slate-600 dark:hover:text-slate-400 hover:text-slate-500 bg-slate-600 hover:bg-slate-700 hover:bg-slate-800
  bg-lime-50/95 border-lime-200 border-t-lime-500 border-lime-100 text-lime-700 text-lime-600 dark:text-lime-400 dark:text-lime-500 bg-lime-100 ring-lime-300 from-lime-50/90 dark:from-lime-900/10 hover:text-lime-600 dark:hover:text-lime-400 hover:text-lime-500 bg-lime-600 hover:bg-lime-700 hover:bg-lime-800
  bg-orange-50/95 border-orange-200 border-t-orange-500 border-orange-100 text-orange-700 text-orange-600 dark:text-orange-400 dark:text-orange-500 bg-orange-100 ring-orange-300 from-orange-50/90 dark:from-orange-900/10 hover:text-orange-600 dark:hover:text-orange-400 hover:text-orange-500 bg-orange-600 hover:bg-orange-700 hover:bg-orange-800
  bg-teal-50/95 border-teal-200 border-t-teal-500 border-teal-100 text-teal-700 text-teal-600 dark:text-teal-400 dark:text-teal-500 bg-teal-100 ring-teal-300 from-teal-50/90 dark:from-teal-900/10 hover:text-teal-600 dark:hover:text-teal-400 hover:text-teal-500 bg-teal-600 hover:bg-teal-700 hover:bg-teal-800
  bg-blue-50/95 border-blue-200 border-t-blue-500 border-blue-100 text-blue-700 text-blue-600 dark:text-blue-400 dark:text-blue-500 bg-blue-100 ring-blue-300 from-blue-50/90 dark:from-blue-900/10 hover:text-blue-600 dark:hover:text-blue-400 hover:text-blue-500 bg-blue-600 hover:bg-blue-700 hover:bg-blue-800
  bg-red-50/95 border-red-200 border-t-red-500 border-red-100 text-red-700 text-red-600 dark:text-red-400 dark:text-red-500 bg-red-100 ring-red-300 from-red-50/90 dark:from-red-900/10 hover:text-red-600 dark:hover:text-red-400 hover:text-red-500 bg-red-600 hover:bg-red-700 hover:bg-red-800
  bg-amber-50/95 border-amber-200 border-t-amber-500 border-amber-100 text-amber-700 text-amber-600 dark:text-amber-400 dark:text-amber-500 bg-amber-100 ring-amber-300 from-amber-50/90 dark:from-amber-900/10 hover:text-amber-600 dark:hover:text-amber-400 hover:text-amber-500 bg-amber-600 hover:bg-amber-700 hover:bg-amber-800
  bg-pink-50/95 border-pink-200 border-t-pink-500 border-pink-100 text-pink-700 text-pink-600 dark:text-pink-400 dark:text-pink-500 bg-pink-100 ring-pink-300 from-pink-50/90 dark:from-pink-900/10 hover:text-pink-600 dark:hover:text-pink-400 hover:text-pink-500 bg-pink-600 hover:bg-pink-700 hover:bg-pink-800
  bg-purple-50/95 border-purple-200 border-t-purple-500 border-purple-100 text-purple-700 text-purple-600 dark:text-purple-400 dark:text-purple-500 bg-purple-100 ring-purple-300 from-purple-50/90 dark:from-purple-900/10 hover:text-purple-600 dark:hover:text-purple-400 hover:text-purple-500 bg-purple-600 hover:bg-purple-700 hover:bg-purple-800
  bg-green-50/95 border-green-200 border-t-green-500 border-green-100 text-green-700 text-green-600 dark:text-green-400 dark:text-green-500 bg-green-100 ring-green-300 from-green-50/90 dark:from-green-900/10 hover:text-green-600 dark:hover:text-green-400 hover:text-green-500 bg-green-600 hover:bg-green-700 hover:bg-green-800
  bg-indigo-50/95 border-indigo-200 border-t-indigo-500 border-indigo-100 text-indigo-700 text-indigo-600 dark:text-indigo-400 dark:text-indigo-500 bg-indigo-100 ring-indigo-300 from-indigo-50/90 dark:from-indigo-900/10 hover:text-indigo-600 dark:hover:text-indigo-400 hover:text-indigo-500 bg-indigo-600 hover:bg-indigo-700 hover:bg-indigo-800
  bg-cyan-50/95 border-cyan-200 border-t-cyan-500 border-cyan-100 text-cyan-700 text-cyan-600 dark:text-cyan-400 dark:text-cyan-500 bg-cyan-100 ring-cyan-300 from-cyan-50/90 dark:from-cyan-900/10 hover:text-cyan-600 dark:hover:text-cyan-400 hover:text-cyan-500 bg-cyan-600 hover:bg-cyan-700 hover:bg-cyan-800
  bg-zinc-50/95 border-zinc-200 border-t-zinc-500 border-zinc-100 text-zinc-700 text-zinc-600 dark:text-zinc-400 dark:text-zinc-500 bg-zinc-100 ring-zinc-300 from-zinc-50/90 dark:from-zinc-900/10 hover:text-zinc-600 dark:hover:text-zinc-400 hover:text-zinc-500 bg-zinc-600 hover:bg-zinc-700 hover:bg-zinc-800
  bg-emerald-50/95 border-emerald-200 border-t-emerald-500 border-emerald-100 text-emerald-700 text-emerald-600 dark:text-emerald-400 dark:text-emerald-500 bg-emerald-100 ring-emerald-300 from-emerald-50/90 dark:from-emerald-900/10 hover:text-emerald-600 dark:hover:text-emerald-400 hover:text-emerald-500 bg-emerald-600 hover:bg-emerald-700 hover:bg-emerald-800
  bg-fuchsia-50/95 border-fuchsia-200 border-t-fuchsia-500 border-fuchsia-100 text-fuchsia-700 text-fuchsia-600 dark:text-fuchsia-400 dark:text-fuchsia-500 bg-fuchsia-100 ring-fuchsia-300 from-fuchsia-50/90 dark:from-fuchsia-900/10 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 hover:text-fuchsia-500 bg-fuchsia-600 hover:bg-fuchsia-700 hover:bg-fuchsia-800
  bg-rose-50/95 border-rose-200 border-t-rose-500 border-rose-100 text-rose-700 text-rose-600 dark:text-rose-400 dark:text-rose-500 bg-rose-100 ring-rose-300 from-rose-50/90 dark:from-rose-900/10 hover:text-rose-600 dark:hover:text-rose-400 hover:text-rose-500 bg-rose-600 hover:bg-rose-700 hover:bg-rose-800
  bg-sky-50/95 border-sky-200 border-t-sky-500 border-sky-100 text-sky-700 text-sky-600 dark:text-sky-400 dark:text-sky-500 bg-sky-100 ring-sky-300 from-sky-50/90 dark:from-sky-900/10 hover:text-sky-600 dark:hover:text-sky-400 hover:text-sky-500 bg-sky-600 hover:bg-sky-700 hover:bg-sky-800
  bg-yellow-50/95 border-yellow-200 border-t-yellow-500 border-yellow-100 text-yellow-700 text-yellow-600 dark:text-yellow-400 dark:text-yellow-500 bg-yellow-100 ring-yellow-300 from-yellow-50/90 dark:from-yellow-900/10 hover:text-yellow-600 dark:hover:text-yellow-400 hover:text-yellow-500 bg-yellow-600 hover:bg-yellow-700 hover:bg-yellow-800
`;

export class AppNavigation {
    constructor(config) {
        this.appName = config.appName || 'My App';
        this.appIcon = config.appIcon || 'fa-cube';
        this.defaultThemeColor = config.themeColor || 'blue';
        const savedAccent = localStorage.getItem('appAccentColor');
        const validAccentNames = ['slate','lime','orange','teal','blue','red','amber','pink','purple','green','indigo','cyan','zinc','emerald','fuchsia','rose','sky','yellow'];
        this.themeColor = (savedAccent && validAccentNames.includes(savedAccent)) ? savedAccent : this.defaultThemeColor;
        this.tabs = config.tabs || []; 
        this.activeTab = config.activeTab || '';
        this.userEmail = config.userEmail || 'Guest';
        this.version = APP_VERSION || config.version || '';
        this.search = config.search || null; 
        this.onThemeChange = config.onThemeChange || null;
        this.isUtility = Boolean(config.isUtility);
        
        this.notifications = []; 
        this.unreadCount = 0;
        this.notificationsUnsubscribe = null;
        this.notificationChannel = null;
        
        this.hubApps = [
            // Daily & Tracking
            { section: 'Daily & Tracking', name: 'Dashboard', url: '/dashboard', icon: 'fa-gauge-high', color: 'bg-slate-700' },
            { section: 'Daily & Tracking', name: 'Task', url: '/tasktrackr', icon: 'fa-check-double', color: 'bg-blue-600' },
            { section: 'Daily & Tracking', name: 'Food', url: '/foodtrackr', icon: 'fa-apple-whole', color: 'bg-orange-600' },
            { section: 'Daily & Tracking', name: 'Hydration', url: '/hydrationtrackr', icon: 'fa-droplet', color: 'bg-cyan-600' },
            { section: 'Daily & Tracking', name: 'Health', url: '/healthmanagr', icon: 'fa-notes-medical', color: 'bg-pink-600' },
            { section: 'Daily & Tracking', name: 'Logger', url: '/log', icon: 'fa-pen-to-square', color: 'bg-green-600' },
            { section: 'Daily & Tracking', name: 'Plant', url: '/planttrackr', icon: 'fa-leaf', color: 'bg-green-600' },
            { section: 'Daily & Tracking', name: 'Pet', url: '/petmanagr', icon: 'fa-paw', color: 'bg-indigo-600' },
            { section: 'Daily & Tracking', name: 'Journal', url: '/journaltrackr', icon: 'fa-newspaper', color: 'bg-purple-500' },
            // Media
            { section: 'Media', name: 'Video', url: '/vidtrackr', icon: 'fa-ticket', color: 'bg-red-600' },
            { section: 'Media', name: 'Podcast', url: '/podtrackr', icon: 'fa-podcast', color: 'bg-purple-600' },
            { section: 'Media', name: 'Book', url: '/booktrackr', icon: 'fa-book-open', color: 'bg-amber-500' },
            // Management
            { section: 'Management', name: 'Analyser', url: '/analyser', icon: 'fa-chart-line', color: 'bg-indigo-600' },
            { section: 'Management', name: 'Recipe', url: '/recipemanagr', icon: 'fa-kitchen-set', color: 'bg-teal-600' },
            { section: 'Management', name: 'Route', url: '/routetrackr', icon: 'fa-map-location-dot', color: 'bg-lime-600' },
            { section: 'Management', name: 'Vehicle', url: '/vehiclemanagr', icon: 'fa-car-tunnel', color: 'bg-zinc-600' },
            { section: 'Management', name: 'Warranty', url: '/warrantytrackr', icon: 'fa-shield-halved', color: 'bg-emerald-600' },
            { section: 'Management', name: 'Money', url: '/moneymanagr', icon: 'fa-piggy-bank', color: 'bg-blue-500' },
            { section: 'Management', name: 'LightManagr', url: '/lightmanagr', icon: 'fa-lightbulb', color: 'bg-yellow-600' },
        ];

        this.hubTools = [
            { name: 'NoteTrackr', url: '/notetrackr', icon: 'fa-pen-nib', color: 'bg-amber-500' },
            { name: 'Text Generator', url: '/work', icon: 'fa-envelope-open-text', color: 'bg-fuchsia-600' },
            { name: 'Label Generator', url: '/labelgenerator', icon: 'fa-print', color: 'bg-lime-600' },
            { name: 'PDF Tools', url: '/pdftools', icon: 'fa-file-pdf', color: 'bg-rose-600' },
            { name: 'Time Tool', url: '/time', icon: 'fa-clock', color: 'bg-sky-600' },
            { name: 'Converter', url: '/converter', icon: 'fa-exchange-alt', color: 'bg-amber-600' },
            { name: 'Palette Gen', url: '/palette', icon: 'fa-palette', color: 'bg-emerald-600' },
            { name: 'Icon Generator', url: '/icongenerator', icon: 'fa-box', color: 'bg-pink-400' },
            { name: 'Media Optimiser', url: '/mediaoptimiser', icon: 'fa-images', color: 'bg-violet-600' },
        ];

        // Store media query for system theme listener
        this.systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        this.handleSystemThemeChange = this.handleSystemThemeChange.bind(this);

        this.navVisible = true;
        
        // Expose universally for inline HTML onclick handlers in any app
        window.switchTab = this.switchTab.bind(this);
        window.toggleNavBar = this.toggleNavBar.bind(this);
        window.showToast = this.showToast.bind(this); // <-- ADD THIS LINE
        window.showLoader = this.showLoader.bind(this);
        window.hideLoader = this.hideLoader.bind(this);

        this.init();
    }

    handleSystemThemeChange(e) {
        // Apply system theme automatically if enabled in settings
        if (localStorage.getItem('themeAuto') === 'true') {
            this.applyTheme(e.matches);
        }
    }

    init() {
        this.injectGlobalStyles();
        this.renderHeader();
        this.renderMobileNav();
        this.attachEvents();
        
        let isAuto = localStorage.getItem('themeAuto') === 'true';
        let storedTheme = localStorage.getItem('theme');
        
        // Initialize theme based on Auto setting or stored explicit theme
        if (isAuto) {
            this.applyTheme(this.systemThemeQuery.matches);
            this.systemThemeQuery.addEventListener('change', this.handleSystemThemeChange);
        } else {
            if (!storedTheme) storedTheme = this.systemThemeQuery.matches ? 'dark' : 'light';
            this.applyTheme(storedTheme === 'dark');
        }
        
        this.updateActiveTab(this.activeTab);

        // Listen for localStorage changes from other live tabs
        window.addEventListener('storage', (e) => {
            if (e.key === 'theme' && localStorage.getItem('themeAuto') !== 'true') {
                this.applyTheme(e.newValue === 'dark');
            } else if (e.key === 'themeAuto') {
                if (e.newValue === 'true') {
                    this.systemThemeQuery.addEventListener('change', this.handleSystemThemeChange);
                    this.applyTheme(this.systemThemeQuery.matches);
                } else {
                    this.systemThemeQuery.removeEventListener('change', this.handleSystemThemeChange);
                }
            } else if (e.key === 'appAccentColor' || e.key === 'appAccentHex') {
                this.applyAccentColor(localStorage.getItem('appAccentColor') || 'default', localStorage.getItem('appAccentHex'));
            }
        });

        // Start listening to the cloud database via a single consolidated auth listener
        this.initAuthListeners();
        
        // Fetch and display Service Worker version
        this.displayServiceWorkerVersion();

        // Central Service Worker registration & update toast
        this.initServiceWorker();

        // Suite-wide online/offline indicator & event dispatch
        this.initNetworkStatus();

        // Global Escape-to-close for app modals with focus return
        this.initGlobalModalShortcuts();

        // Initialize Global Command Palette
        this.initCommandPalette();

        // Render Floating Show Nav Button
        this.renderNavRestoreButton();
        this.attachCommandTrigger();
    }

    attachCommandTrigger() {
        const cmdBtn = document.getElementById('nav-cmd-btn');
        if (cmdBtn) {
            cmdBtn.addEventListener('click', () => this.toggleCommandPalette());
        }
    }

    renderNavRestoreButton() {
        if (document.getElementById('nav-restore-btn')) return;
        
        const btnHtml = `
            <button id="nav-restore-btn" onclick="window.toggleNavBar()" class="fixed top-2 right-2 z-[2147483647] bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-lg w-8 h-8 rounded-full text-gray-500 hover:text-${this.themeColor}-500 transition-all opacity-0 pointer-events-none border border-gray-200 dark:border-gray-700 flex items-center justify-center group">
                <i class="fa-solid fa-eye group-hover:scale-110 transition-transform text-xs"></i>
            </button>
        `;
        document.body.insertAdjacentHTML('beforeend', btnHtml);
    }
    toggleNavBar() {
        this.navVisible = !this.navVisible;
        const header = document.querySelector('header');
        const mobileNav = document.querySelector('nav.md\\:hidden');
        const restoreBtn = document.getElementById('nav-restore-btn');
        
        if (header) header.classList.toggle('nav-hidden', !this.navVisible);
        if (mobileNav) mobileNav.classList.toggle('nav-hidden', !this.navVisible);
        
        if (restoreBtn) {
            restoreBtn.style.opacity = this.navVisible ? '0' : '1';
            restoreBtn.style.pointerEvents = this.navVisible ? 'none' : 'auto';
        }
    }

    initCommandPalette() {
        this.cmdSelectedIndex = 0;
        this.currentCommands = [];
        this.renderCommandPaletteModal();
        
        // Listen for Ctrl+K or Cmd+K globally
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                this.toggleCommandPalette();
            }
        });
    }

    toggleCommandPalette() {
        const modal = document.getElementById('nav-command-palette-modal');
        const input = document.getElementById('nav-command-input');
        
        if (modal.classList.contains('hidden')) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                input.value = '';
                this.updateCommandResults('');
                input.focus();
            }, 10);
        } else {
            this.closeCommandPalette();
        }
    }

    closeCommandPalette() {
        const modal = document.getElementById('nav-command-palette-modal');
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 200);
    }

    renderCommandPaletteModal() {
        if (document.getElementById('nav-command-palette-modal')) return;

        const paletteHtml = `
        <div id="nav-command-palette-modal" class="hidden fixed inset-0 z-[2147483647] bg-gray-800/60 dark:bg-gray-900/80 backdrop-blur-sm flex flex-col items-center p-4 pt-4 sm:pt-[15vh] sm:p-6 transition-opacity duration-200 opacity-0">
            <div class="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 flex flex-col">
                <div class="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
                    <i class="fa-solid fa-bolt text-${this.themeColor}-500 mr-3 text-lg"></i>
                    <input id="nav-command-input" type="text" placeholder="Search apps, or type 'task', 'water', 'log'..." class="flex-1 bg-transparent border-none outline-none text-lg text-gray-800 dark:text-gray-200 placeholder-gray-400" autocomplete="off">
                    <span class="text-[10px] font-mono bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-1 rounded shadow-sm border border-gray-200 dark:border-gray-600 ml-2">ESC</span>
                </div>
                <div id="nav-command-results" class="max-h-[40dvh] sm:max-h-[50vh] overflow-y-auto p-2 space-y-1 custom-scrollbar">
                    <!-- Dynamic results injected here -->
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', paletteHtml);

        const input = document.getElementById('nav-command-input');
        const modal = document.getElementById('nav-command-palette-modal');

        // Close on ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                this.closeCommandPalette();
            }
        });

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeCommandPalette();
        });

        // Handle Input & Navigation
        input.addEventListener('input', (e) => {
            this.cmdSelectedIndex = 0;
            this.updateCommandResults(e.target.value);
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.cmdSelectedIndex = Math.min(this.cmdSelectedIndex + 1, this.currentCommands.length - 1);
                this.renderCommandResultsList();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.cmdSelectedIndex = Math.max(this.cmdSelectedIndex - 1, 0);
                this.renderCommandResultsList();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const selected = this.currentCommands[this.cmdSelectedIndex];
                if (selected && selected.type !== 'info') {
                    this.executeCommand(selected);
                }
            }
        });
    }

    updateCommandResults(query) {
        const q = query.toLowerCase().trim();
        this.currentCommands = [];

        // 1. Task Creation (Direct to Database)
        if (q.startsWith('task ') || q.startsWith('t ')) {
            const taskName = query.replace(/^(task|t)\s+/i, '');
            if (taskName) {
                this.currentCommands.push({ id: 'cmd-task', icon: 'fa-solid fa-check-double text-blue-500', title: `Add Task: <span class="font-bold">${escapeHtml(taskName)}</span>`, desc: 'Instantly adds this task directly to your Inbox', type: 'task', payload: taskName });
            }
        }

        // 2. Quick Log (Firebase execution)
        if (q.startsWith('log ') || q.startsWith('l ')) {
            const logText = query.replace(/^(log|l)\s+/i, '');
            if (logText) {
                this.currentCommands.push({ id: 'cmd-log', icon: 'fa-solid fa-pen-to-square text-green-500', title: `Quick Log: <span class="font-bold">${escapeHtml(logText)}</span>`, desc: 'Instantly save to Journal/Loggr', type: 'log', payload: logText });
            }
        }

        // 3. Search Hub Apps
        const allApps = [...this.hubApps, ...this.hubTools];
        allApps.forEach(app => {
            if (app.name.toLowerCase().includes(q) || !q) {
                this.currentCommands.push({ id: app.name, icon: `fa-solid ${app.icon} text-gray-500`, title: `Open ${app.name}`, desc: `Go to ${app.url}`, type: 'link', action: app.url });
            }
        });

        // 4. Default Helpers if empty
        if (!q) {
            this.currentCommands.unshift(
                { id: 'help-task', icon: 'fa-solid fa-check-double text-blue-400', title: 'Type <span class="font-mono bg-gray-100 dark:bg-gray-700 px-1 rounded text-xs">task [name]</span> to add a task', type: 'info' },
                { id: 'help-log', icon: 'fa-solid fa-pen-to-square text-green-400', title: 'Type <span class="font-mono bg-gray-100 dark:bg-gray-700 px-1 rounded text-xs">log [text]</span> to write a quick log', type: 'info' }
            );
        }

        this.renderCommandResultsList();
    }

    renderCommandResultsList() {
        const cmdResults = document.getElementById('nav-command-results');
        cmdResults.innerHTML = '';

        if (this.currentCommands.length === 0) {
            cmdResults.innerHTML = '<div class="p-4 text-center text-gray-500 text-sm">No results found</div>';
            return;
        }

        this.cmdSelectedIndex = Math.min(this.cmdSelectedIndex, this.currentCommands.length - 1);

        this.currentCommands.forEach((cmd, idx) => {
            const isSelected = idx === this.cmdSelectedIndex;
            const bgClass = isSelected ? `bg-${this.themeColor}-50 dark:bg-${this.themeColor}-900/30 border-${this.themeColor}-200 dark:border-${this.themeColor}-800` : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50';
            
            const el = document.createElement('div');
            el.className = `flex items-center p-3 rounded-xl cursor-pointer border transition-colors ${bgClass}`;
            el.onclick = () => { if (cmd.type !== 'info') this.executeCommand(cmd); };
            
            el.innerHTML = `
                <div class="w-8 h-8 rounded-lg bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700 flex items-center justify-center mr-3 shrink-0">
                    <i class="${cmd.icon}"></i>
                </div>
                <div class="flex-grow min-w-0">
                    <div class="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">${cmd.title}</div>
                    ${cmd.desc ? `<div class="text-[10px] text-gray-500 truncate">${cmd.desc}</div>` : ''}
                </div>
                ${isSelected && cmd.type !== 'info' ? `<div class="text-[10px] text-${this.themeColor}-500 font-bold ml-2 shrink-0"><i class="fa-solid fa-arrow-turn-down -rotate-90"></i></div>` : ''}
            `;
            cmdResults.appendChild(el);
            
            if (isSelected) {
                el.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    showToast(message, type = 'success', options = {}) {
        const duration = options.duration || 3000;
        
        let container = document.getElementById('global-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'global-toast-container';
            // Pinned to the bottom on mobile (above h-16 nav if tabs exist) and top on iPad/desktop
            const mobileBottomClass = this.tabs.length ? 'bottom-24' : 'bottom-6';
            container.className = `fixed ${mobileBottomClass} md:bottom-auto md:top-20 left-1/2 -translate-x-1/2 z-[999999] flex flex-col items-center gap-3 pointer-events-none w-full max-w-[90vw] md:max-w-lg`;
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        const isError = type === 'error';
        
        const iconClass = options.icon || (isError ? 'fa-circle-exclamation text-red-400' : `fa-check-circle text-${this.themeColor}-400`);
        const barColorClass = isError ? 'bg-red-400' : `bg-${this.themeColor}-400`;
        
        // Smart Layout: Wide with button on right, or snug and perfectly centered without button
        const layoutClasses = options.action 
            ? 'w-full flex items-center justify-between pl-4 pr-2 py-2' 
            : 'w-fit max-w-full flex items-center justify-center px-5 py-3';

        // Using scale for a smooth pop-in animation instead of translate-y which causes direction visual bugs on bottom positioning
        toast.className = `pointer-events-auto relative overflow-hidden bg-gray-900/95 dark:bg-gray-800/95 border border-gray-700/50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.2)] text-white transform transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-0 scale-90 ${layoutClasses}`;

        let actionHtml = '';
        if (options.action) {
            if (options.action.theme === 'undo') {
                actionHtml = `<button class="toast-action-btn ml-3 px-3.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-orange-300 bg-gray-800 hover:bg-gray-700 border border-gray-600 transition-colors active:scale-95 shrink-0 shadow-sm">${escapeHtml(options.action.text)}</button>`;
            } else {
                actionHtml = `<button class="toast-action-btn ml-3 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-900 bg-white hover:bg-gray-200 transition-colors active:scale-95 shrink-0 shadow-sm">${escapeHtml(options.action.text)}</button>`;
            }
        }

        toast.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0 ${options.action ? 'flex-grow' : 'justify-center'}">
                <i class="fa-solid ${iconClass} text-[14px] shrink-0"></i>
                <span class="text-[13px] font-medium tracking-wide leading-snug break-words ${options.action ? 'text-left' : 'text-center'}">${escapeHtml(message)}</span>
            </div>
            ${actionHtml}
            <div class="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
                <div class="toast-progress h-full w-full ${barColorClass}" style="transform-origin: left; transition: transform ${duration}ms linear;"></div>
            </div>
        `;

        container.appendChild(toast);

        let closeTimeout;
        const closeToast = () => {
            clearTimeout(closeTimeout);
            toast.classList.remove('opacity-100', 'scale-100');
            toast.classList.add('opacity-0', 'scale-90');
            setTimeout(() => toast.remove(), 400);
        };

        if (options.action) {
            toast.querySelector('.toast-action-btn').addEventListener('click', () => {
                options.action.onClick();
                closeToast();
            });
        }

        // --- HOVER TO PAUSE LOGIC ---
        let isHovered = false;
        let remainingTime = duration;
        let startTime = Date.now();
        const progressBar = toast.querySelector('.toast-progress');

        toast.addEventListener('mouseenter', () => {
            isHovered = true;
            clearTimeout(closeTimeout);
            remainingTime -= (Date.now() - startTime);
            
            if (progressBar) {
                const rect = progressBar.getBoundingClientRect();
                const parentRect = progressBar.parentElement.getBoundingClientRect();
                const currentScale = rect.width / parentRect.width;
                
                progressBar.style.transition = 'none';
                progressBar.style.transform = `scaleX(${currentScale})`;
            }
        });

        toast.addEventListener('mouseleave', () => {
            isHovered = false;
            startTime = Date.now(); 
            
            if (progressBar) {
                progressBar.style.transition = `transform ${remainingTime}ms linear`;
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        progressBar.style.transform = 'scaleX(0)';
                    });
                });
            }
            closeTimeout = setTimeout(closeToast, remainingTime);
        });

        // --- ENTRANCE ANIMATION ---
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.remove('opacity-0', 'scale-90');
                toast.classList.add('opacity-100', 'scale-100');
                
                setTimeout(() => {
                    if (progressBar && !isHovered) {
                        progressBar.style.transform = 'scaleX(0)';
                    }
                }, 10);
            });
        });

        closeTimeout = setTimeout(closeToast, duration);
    }

    async executeCommand(cmd) {
        const db = getFirestore();
        const auth = getAuth();
        const user = auth.currentUser;

        if (!user && cmd.type !== 'link') {
            await appAlert({ title: 'Login Required', message: 'Please log in to use Quick Add commands.' });
            return;
        }

        try {
            switch(cmd.type) {
                case 'link':
                    window.location.href = cmd.action;
                    break;
                case 'task':
                    // We write to TaskTrackr's local_tasks collection. 
                    // TaskTrackr's offline-sync processor will pick this up automatically 
                    // the next time the app opens and sync it to TickTick/Google.
                    console.log(`[Command Palette] Writing new task "${cmd.payload}" directly to local_tasks`);
                    
                    const localTasksRef = collection(db, 'users', user.uid, 'local_tasks');
                    const newDocRef = doc(localTasksRef);
                    
                    await setDoc(newDocRef, {
                        id: newDocRef.id,
                        title: cmd.payload,
                        projectId: 'inbox',
                        priority: 0,
                        status: 0,
                        source: 'local', // Setting source to local ensures TaskTrackr pushes it to the API
                        created: new Date(),
                        updated: new Date()
                    });
                    
                    this.showTemporaryNotification(`Task added to Inbox!`, 'bg-blue-500');
                    this.closeCommandPalette();
                    break;
                case 'log':
                    console.log(`[Command Palette] Writing log entry...`);
                    await addDoc(collection(db, 'logs'), {
                        userEmail: this.userEmail,
                        content: cmd.payload,
                        timestamp: serverTimestamp(),
                        source: 'command_palette'
                    });
                    this.showTemporaryNotification(`Quick log saved!`, 'bg-green-500');
                    this.closeCommandPalette();
                    break;
            }
        } catch (error) {
            console.error("Error executing command: ", error);
            await appAlert({ title: 'Command Failed', message: 'Failed to execute command. Check console.', confirmText: 'OK' });
        }
    }

    showTemporaryNotification(message, colorClass) {
        const notifHtml = `
            <div id="temp-cmd-notif" class="fixed top-4 right-4 ${colorClass} text-white px-4 py-2 rounded shadow-lg z-[2147483647] transition-opacity duration-300">
                ${message}
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', notifHtml);
        setTimeout(() => {
            const el = document.getElementById('temp-cmd-notif');
            if (el) {
                el.classList.add('opacity-0');
                setTimeout(() => el.remove(), 300);
            }
        }, 3000);
    }

    async displayServiceWorkerVersion() {
        const swDisplay = document.getElementById('nav-sw-version');
        if (!swDisplay) return;
        
        try {
            const res = await fetch('/sw-version');
            if (res.ok) {
                const version = await res.text();
                swDisplay.textContent = `SW: v${version}`;
            } else {
                swDisplay.textContent = 'SW: Updating...';
            }
        } catch (e) {
            swDisplay.textContent = 'SW: Offline';
        }
    }

    updateUser(email) {
        this.userEmail = email || 'Guest';
        const initial = this.userEmail.charAt(0).toUpperCase();
        
        const avatarEl = document.getElementById('nav-user-avatar');
        if (avatarEl) {
            const cachedAvatar = localStorage.getItem(`avatarHTML_${this.userEmail}`);
            avatarEl.innerHTML = cachedAvatar ? cachedAvatar : initial;
            avatarEl.title = `Logged in as: ${this.userEmail}`;
        }
    }

    injectGlobalStyles() {
        // [PERFORMANCE] 1. Inject compiled Tailwind CSS globally
        if (!document.querySelector('link[href^="/output.css"]')) {
            const twLink = document.createElement('link');
            twLink.rel = 'stylesheet';
            twLink.href = '/output.css';
            const firstStyle = document.head.querySelector('style');
            if (firstStyle) {
                document.head.insertBefore(twLink, firstStyle);
            } else {
                document.head.appendChild(twLink);
            }
        }

        // [PERFORMANCE] 2. Strip out the heavy Tailwind CDN script (if any legacy page still includes it)
        const cdnScript = document.querySelector('script[src*="cdn.tailwindcss.com"]');
        if (cdnScript) {
            cdnScript.remove();
            window.tailwind = window.tailwind || {};
            console.log("[Debug - Performance] Tailwind CDN stripped dynamically. Using static output.css.");
        }

        const styleId = 'shared-nav-styles';
        if (document.getElementById(styleId)) return;

        // Map Tailwind color names to RGB and hex values for dynamic gradients & --primary tokens
        const rgbMap = {
            slate: '100, 116, 139', lime: '132, 204, 22', orange: '249, 115, 22',
            teal: '20, 184, 166', blue: '59, 130, 246', red: '239, 68, 68',
            amber: '245, 158, 11', pink: '236, 72, 153', purple: '168, 85, 247',
            green: '34, 197, 94', indigo: '99, 102, 241', cyan: '6, 182, 212',
            zinc: '113, 113, 122', emerald: '16, 185, 129', fuchsia: '217, 70, 239',
            rose: '244, 63, 94', sky: '14, 165, 233', yellow: '234, 179, 8'
        };
        const hexMap = {
            slate: ['#475569', '#334155'], lime: ['#65a30d', '#4d7c0f'], orange: ['#ea580c', '#c2410c'],
            teal: ['#0d9488', '#0f766e'], blue: ['#2563eb', '#1d4ed8'], red: ['#dc2626', '#b91c1c'],
            amber: ['#d97706', '#b45309'], pink: ['#db2777', '#be185d'], purple: ['#9333ea', '#7e22ce'],
            green: ['#16a34a', '#15803d'], indigo: ['#4f46e5', '#4338ca'], cyan: ['#0891b2', '#0e7490'],
            zinc: ['#52525b', '#3f3f46'], emerald: ['#059669', '#047857'], fuchsia: ['#c026d3', '#a21caf'],
            rose: ['#e11d48', '#be123c'], sky: ['#0284c7', '#0369a1'], yellow: ['#ca8a04', '#a16207']
        };
        this._rgbMap = rgbMap;
        this._hexMap = hexMap;

        const savedFont = localStorage.getItem('appFont') || 'Neue Frutiger World';
        const fontStack = savedFont === 'system'
            ? "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
            : `'${savedFont}', 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            /* Dynamic App-Specific Background Gradient (Stretches with content) */
            body {
                font-family: ${fontStack} !important;
                background-image: radial-gradient(ellipse at top, rgba(var(--primary-rgb, 99, 102, 241), 0.03) 0%, transparent 80%);
                background-repeat: no-repeat;
                /* background-attachment: fixed removed so it scales with document height */
            }
            [data-custom-accent="true"] header {
                border-top-color: var(--primary) !important;
                border-bottom-color: rgba(var(--primary-rgb), 0.25) !important;
                background-image: linear-gradient(to top, rgba(var(--primary-rgb), 0.08), transparent) !important;
            }
            [data-custom-accent="true"] #hub-container a {
                background-color: var(--primary) !important;
            }
            [data-custom-accent="true"] #hub-container a:hover {
                background-color: var(--primary-hover) !important;
            }
            [data-custom-accent="true"] #hub-dropdown-btn {
                background-color: var(--primary-hover) !important;
                border-left-color: var(--primary) !important;
            }
            [data-custom-accent="true"] header a[href="#"] {
                color: var(--primary) !important;
            }
            [data-custom-accent="true"] .nav-tab-btn.bg-white,
            [data-custom-accent="true"] .nav-tab-btn.dark\\:bg-gray-700 {
                color: var(--primary) !important;
            }
            button, input, select, textarea {
                font-family: inherit;
            }
            body:has(.modal:not(.hidden):not([style*="display: none"])),
            body:has(.app-modal-backdrop:not(.hidden):not([style*="display: none"])) {
                overflow: hidden !important;
            }
            .modal-content, .app-modal-panel {
                overscroll-behavior: contain;
            }
            .dark body, body.dark-mode {
                background-image: radial-gradient(ellipse at top, rgba(var(--primary-rgb, 99, 102, 241), 0.08) 0%, transparent 80%);
            }
            
            /* Kill default browser purple tap highlights and outlines globally */
            * {
                -webkit-tap-highlight-color: transparent;
            }
            *:focus {
                outline: none !important;
            }
            .hide-scroll {
                -ms-overflow-style: none;
                scrollbar-width: none;
            }
            .hide-scroll::-webkit-scrollbar {
                display: none;
            }

            /* Custom Scrollbar */
            ::-webkit-scrollbar { width: 8px; height: 8px; }
            ::-webkit-scrollbar-track { background: transparent; }
            .dark ::-webkit-scrollbar-track { background: #111827; }
            ::-webkit-scrollbar-thumb { background: #9ca3af; border-radius: 4px; }
            .dark ::-webkit-scrollbar-thumb { background: #4b5563; }
            ::-webkit-scrollbar-thumb:hover { background: #6b7280; }
            
            /* Theme Toggle Animation */
            .rotate-360 { transform: rotate(360deg); }

            /* Premium Tab Button Animations */
            .nav-tab-btn, .mobile-nav-btn {
                transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease, color 0.2s ease !important;
            }
            /* Only apply hover effects on devices with a pointing device to prevent mobile double-tap issues */
            @media (hover: hover) {
                .nav-tab-btn:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 6px 12px -2px rgba(15, 23, 42, 0.08);
                }
            }
            /* Only apply active transforms on non-touch devices to prevent click cancellation */
            @media (hover: hover) {
                .nav-tab-btn:active {
                    transform: translateY(1px);
                    box-shadow: 0 2px 4px -2px rgba(15, 23, 42, 0.08);
                }
            }

            /* Nav Bar Toggle Transitions */
            header, nav.md\\:hidden {
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease !important;
            }
            header.nav-hidden {
                transform: translateY(-100%) !important;
                opacity: 0 !important;
                pointer-events: none !important;
            }
            nav.md\\:hidden.nav-hidden {
                transform: translateY(100%) !important;
                opacity: 0 !important;
                pointer-events: none !important;
            }
        `;
        document.head.appendChild(style);
        this.applyAccentColor(localStorage.getItem('appAccentColor') || 'default', localStorage.getItem('appAccentHex'));
    }

    applyAccentColor(color, hex = null) {
        const rgbMap = this._rgbMap || {
            slate: '100, 116, 139', lime: '132, 204, 22', orange: '249, 115, 22',
            teal: '20, 184, 166', blue: '59, 130, 246', red: '239, 68, 68',
            amber: '245, 158, 11', pink: '236, 72, 153', purple: '168, 85, 247',
            green: '34, 197, 94', indigo: '99, 102, 241', cyan: '6, 182, 212',
            zinc: '113, 113, 122', emerald: '16, 185, 129', fuchsia: '217, 70, 239',
            rose: '244, 63, 94', sky: '14, 165, 233', yellow: '234, 179, 8'
        };
        const hexMap = this._hexMap || {
            slate: ['#475569', '#334155'], lime: ['#65a30d', '#4d7c0f'], orange: ['#ea580c', '#c2410c'],
            teal: ['#0d9488', '#0f766e'], blue: ['#2563eb', '#1d4ed8'], red: ['#dc2626', '#b91c1c'],
            amber: ['#d97706', '#b45309'], pink: ['#db2777', '#be185d'], purple: ['#9333ea', '#7e22ce'],
            green: ['#16a34a', '#15803d'], indigo: ['#4f46e5', '#4338ca'], cyan: ['#0891b2', '#0e7490'],
            zinc: ['#52525b', '#3f3f46'], emerald: ['#059669', '#047857'], fuchsia: ['#c026d3', '#a21caf'],
            rose: ['#e11d48', '#be123c'], sky: ['#0284c7', '#0369a1'], yellow: ['#ca8a04', '#a16207']
        };

        const validColor = (color && color !== 'default' && color !== 'custom' && hexMap[color]) ? color : null;
        if (color === 'custom' && hex && /^#[0-9a-fA-F]{6}$/.test(hex)) {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            const dr = Math.max(0, Math.round(r * 0.85));
            const dg = Math.max(0, Math.round(g * 0.85));
            const db = Math.max(0, Math.round(b * 0.85));
            const hoverHex = `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
            document.documentElement.style.setProperty('--primary', hex);
            document.documentElement.style.setProperty('--primary-hover', hoverHex);
            document.documentElement.style.setProperty('--primary-rgb', `${r}, ${g}, ${b}`);
            document.documentElement.style.setProperty('--accent', hex);
            document.documentElement.setAttribute('data-custom-accent', 'true');
            localStorage.setItem('appAccentColor', 'custom');
            localStorage.setItem('appAccentHex', hex);
        } else {
            const resolved = validColor || this.defaultThemeColor || 'indigo';
            const rgb = rgbMap[resolved] || '99, 102, 241';
            const [primaryHex, primaryHoverHex] = hexMap[resolved] || ['#4f46e5', '#4338ca'];
            document.documentElement.style.setProperty('--primary', primaryHex);
            document.documentElement.style.setProperty('--primary-hover', primaryHoverHex);
            document.documentElement.style.setProperty('--primary-rgb', rgb);
            document.documentElement.style.setProperty('--accent', primaryHex);
            if (validColor) {
                this.themeColor = validColor;
                document.documentElement.setAttribute('data-custom-accent', 'true');
                localStorage.setItem('appAccentColor', validColor);
            } else {
                this.themeColor = this.defaultThemeColor;
                document.documentElement.removeAttribute('data-custom-accent');
                localStorage.setItem('appAccentColor', 'default');
            }
        }
    }

    renderHeader() {
        // Android APK strictly runs on https://localhost. Desktop/PWA runs on lifeblogging.app.
        // This is a bulletproof way to apply the notch padding ONLY to the APK.
        const isNativeApp = typeof window !== 'undefined' && window.location.hostname === 'localhost' && window.location.protocol === 'https:';
        
        // Snug 20px padding for the status bar
        const nativeHeaderStyle = isNativeApp ? 'padding-top: 20px;' : '';
        
        // Hide the floating corner menu completely on native mobile to prevent layout clutter
        const nativeCornerStyle = isNativeApp ? 'display: none;' : 'top: 4px;';

        // Capacitor requires exact file paths. Safely append /index.html to all internal routes.
        const formatUrl = (url) => {
            // [DEBUG] Only append .html if we are running locally inside the Android APK
            if (!isNativeApp) return url; 

            if (!url || !url.startsWith('/')) return url;
            if (url === '/') return '/index.html';
            if (!url.endsWith('.html')) return url.replace(/\/$/, '') + '/index.html';
            return url;
        };

        const userInitial = this.userEmail.charAt(0).toUpperCase();
        const cachedAvatar = localStorage.getItem(`avatarHTML_${this.userEmail}`);
        
        const hour = new Date().getHours();
        let greeting = "Hello";
        if (hour >= 5 && hour < 12) greeting = "Good morning";
        else if (hour >= 12 && hour < 17) greeting = "Good afternoon";
        else if (hour >= 17 && hour < 22) greeting = "Good evening";
        else greeting = "It's getting late";
        
        const userName = this.userEmail === 'Guest' ? 'Guest' : this.userEmail.split('@')[0];
        const avatarTitle = `${greeting}, ${userName}!`;

        let headerHtml = '';
        if (this.isUtility) {
            headerHtml = `
        <header class="sticky top-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 shrink-0 transition-colors duration-300 md:mb-6" style="position: sticky; top: 0; z-index: 40; isolation: isolate; ${nativeHeaderStyle}">
            <div class="w-full max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between gap-2 sm:gap-4">
                <div class="flex items-center gap-2 md:gap-4 min-w-0">
                    <a href="/" class="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-${this.themeColor}-500 transition-colors shrink-0" title="Back to Hub">
                        <i class="fa-solid fa-arrow-left"></i>
                    </a>
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="w-8 h-8 rounded-lg bg-${this.themeColor}-100 dark:bg-${this.themeColor}-900/30 flex items-center justify-center text-${this.themeColor}-600 dark:text-${this.themeColor}-400 shrink-0">
                            <i class="fa-solid ${this.appIcon}"></i>
                        </div>
                        <h1 class="font-bold text-lg tracking-tight text-gray-900 dark:text-gray-100 truncate hidden sm:block">${this.appName}</h1>
                    </div>
                </div>

                ${this.tabs.length ? `
                <nav class="hidden md:flex items-center gap-0.5 lg:gap-1 bg-gray-100/80 shadow-inner dark:bg-gray-800/70 p-1 rounded-lg border border-${this.themeColor}-100 dark:border-gray-700/50 overflow-x-auto hide-scroll min-w-0 max-w-full">
                    ${this.tabs.map(tab => `
                        <button class="nav-tab-btn px-2 lg:px-3 xl:px-4 py-1.5 rounded-md text-[11px] lg:text-xs xl:text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-all duration-300 ease-in-out whitespace-nowrap shrink-0" data-tab="${tab.id}">
                            <i class="fa-solid ${tab.icon} mr-1 lg:mr-1.5"></i>${tab.label}
                        </button>
                    `).join('')}
                </nav>
                ` : ''}

                <div class="flex items-center gap-2 shrink-0">
                    <a href="/account" id="nav-account-btn" class="w-8 h-8 shrink-0 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-colors" title="Account Settings">
                        <i class="fa-solid fa-user-gear text-xs"></i>
                    </a>
                    <button id="nav-theme-toggle" class="w-8 h-8 shrink-0 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-all duration-500 ease-in-out" title="Toggle Theme">
                        <i id="theme-icon-moon" class="fas fa-moon"></i>
                        <i id="theme-icon-sun" class="fas fa-sun" style="display: none;"></i>
                    </button>
                </div>
            </div>
        </header>
            `;
        } else {
        headerHtml = `
<div id="nav-notifications-modal" class="hidden fixed inset-0 z-[2147483647] bg-gray-800/40 dark:bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6 transition-opacity duration-300 opacity-0">
    <div class="w-full max-w-3xl max-h-[85vh] flex flex-col bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden">
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80">
            <h2 class="text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <i class="fa-regular fa-bell"></i> Notifications
            </h2>
            <div class="flex items-center gap-4">
                <button id="nav-modal-clear-notifications" class="text-xs font-semibold text-${this.themeColor}-600 dark:text-${this.themeColor}-400 hover:underline">Clear All</button>
                <button id="nav-close-notifications-modal" class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </div>
        <div id="nav-notifications-modal-list" class="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            </div>
    </div>
</div>

<header class="sticky top-0 w-full bg-white dark:bg-gray-900 bg-gradient-to-t from-${this.themeColor}-50/70 to-transparent dark:from-${this.themeColor}-900/20 dark:to-transparent shadow-md shrink-0 border-b border-${this.themeColor}-200 dark:border-gray-800 border-t-4 border-t-${this.themeColor}-500 transition-colors duration-300 md:mb-8" style="position: sticky; top: 0; z-index: 40; isolation: isolate; ${nativeHeaderStyle}">
            <div class="w-full max-w-[1600px] mx-auto px-2 sm:px-4 pt-2 pb-1 min-w-0">
                <div class="flex items-center justify-between h-12 gap-1.5 sm:gap-2 lg:gap-3 w-full min-w-0">
                        
                        <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
                            <div id="hub-container" class="relative group shrink-0" style="position: relative;">
                            <div class="flex rounded-lg shadow-sm overflow-hidden shrink-0">
                                <a href="/" class="bg-${this.themeColor}-600 hover:bg-${this.themeColor}-700 text-white text-xs font-bold py-2 px-2 sm:px-3 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0">
                                    <i class="fa-solid fa-arrow-left"></i> Hub
                                </a>
                                <button id="hub-dropdown-btn" class="bg-${this.themeColor}-700 hover:bg-${this.themeColor}-800 text-white px-2 sm:px-2.5 flex items-center justify-center border-l border-${this.themeColor}-600 transition-colors shrink-0 min-w-[28px] sm:min-w-[32px]">
                                    <i class="fa-solid fa-chevron-down text-[10px]"></i>
                                </button>
                            </div>

                            <div id="hub-dropdown-menu" class="hidden absolute top-full left-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 p-3 transform origin-top-left transition-all duration-200 flex flex-col gap-2.5" style="position: absolute; z-index: 2147483647;">
                                ${(() => {
                                    let hiddenApps = [];
                                    try { hiddenApps = JSON.parse(localStorage.getItem('hub_hidden_apps') || '[]'); } catch (_) {}
                                    const currentPath = window.location.pathname;
                                    const sections = ['Daily & Tracking', 'Media', 'Management'];
                                    const renderAppTile = (app) => {
                                        const isCurrent = app.name.toLowerCase() === this.appName.toLowerCase() || currentPath.startsWith(app.url);
                                        const pointerClass = isCurrent ? 'cursor-default opacity-50 ring-2 ring-gray-200 dark:ring-gray-700' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer group/item';
                                        return `
                                        <a href="${isCurrent ? '#' : formatUrl(app.url)}" class="flex flex-col items-center justify-center p-1.5 rounded-lg transition-all text-center ${pointerClass}">
                                            <div class="${app.color} text-white w-8 h-8 rounded-full flex items-center justify-center mb-1 shadow-sm ${!isCurrent ? 'group-hover/item:scale-110' : ''} transition-transform">
                                                <i class="fa-solid ${app.icon} text-xs"></i>
                                            </div>
                                            <span class="text-[10px] font-semibold text-gray-600 dark:text-gray-300 truncate w-full">${app.name}</span>
                                        </a>`;
                                    };
                                    const sectionHtml = sections.map(sec => {
                                        const items = this.hubApps.filter(a => a.section === sec && !hiddenApps.includes(`app-${a.url.slice(1)}`));
                                        if (!items.length) return '';
                                        return `
                                        <div>
                                            <div class="text-[9px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-1 mb-1">${sec}</div>
                                            <div class="grid grid-cols-3 gap-1">${items.map(renderAppTile).join('')}</div>
                                        </div>`;
                                    }).join('');
                                    const visibleTools = this.hubTools.filter(t => !hiddenApps.includes(`app-${t.url.slice(1)}`));
                                    const toolsHtml = visibleTools.length ? `
                                    <div class="border-t border-gray-100 dark:border-gray-700 pt-2">
                                        <div class="flex flex-wrap items-center justify-center gap-1.5">
                                            ${visibleTools.map(tool => {
                                                const isCurrent = tool.name.toLowerCase() === this.appName.toLowerCase() || currentPath.startsWith(tool.url);
                                                return `
                                                <a href="${isCurrent ? '#' : formatUrl(tool.url)}" class="${tool.color} text-white w-6 h-6 rounded-full flex items-center justify-center ${isCurrent ? 'opacity-50 cursor-default' : 'hover:opacity-80'} transition-opacity" title="${tool.name}">
                                                    <i class="fa-solid ${tool.icon} text-[10px]"></i>
                                                </a>`;
                                            }).join('')}
                                        </div>
                                    </div>` : '';
                                    return sectionHtml + toolsHtml;
                                })()}
                            </div>
                        </div>

                        <div class="h-6 w-px bg-gray-300 dark:bg-gray-600 mx-0.5 sm:mx-1 hidden sm:block shrink-0"></div>

                        <a href="#" class="flex items-center gap-1.5 sm:gap-2 text-lg lg:text-xl font-bold text-${this.themeColor}-600 dark:text-${this.themeColor}-500 no-underline hover:opacity-80 transition shrink-0 min-w-0 hidden sm:flex">
                            <i class="fa-solid ${this.appIcon} shrink-0"></i>
                            <span class="hidden ${this.tabs.length >= 5 ? 'xl:inline' : 'lg:inline'} truncate">${this.appName}</span>
                        </a>
                    </div>

                    <nav class="hidden md:flex items-center gap-0.5 lg:gap-1 bg-gray-100/80 shadow-inner dark:bg-gray-800/70 p-1 rounded-lg border border-${this.themeColor}-100 dark:border-gray-700/50 overflow-x-auto hide-scroll min-w-0 max-w-full">
                        ${this.tabs.map(tab => `
                            <button class="nav-tab-btn px-2 lg:px-3 xl:px-4 py-1.5 rounded-md text-[11px] lg:text-xs xl:text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-all duration-300 ease-in-out whitespace-nowrap shrink-0" data-tab="${tab.id}">
                                <i class="fa-solid ${tab.icon} mr-1 lg:mr-1.5"></i>${tab.label}
                            </button>
                        `).join('')}
                    </nav>

                    <div class="flex items-center gap-1 sm:gap-1.5 lg:gap-2 shrink min-w-0 justify-end">
                            ${this.search ? `
                            <div class="hidden sm:block relative mx-0.5 lg:mx-1 shrink min-w-0">
                                 <i class="fa-solid fa-magnifying-glass absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] md:text-xs pointer-events-none"></i>
                                 <input type="search" id="${this.search.id}" placeholder="${this.search.placeholder || 'Search...'}" 
                                    class="bg-gray-100 dark:bg-gray-800/80 border-none text-gray-600 dark:text-gray-300 text-[11px] md:text-xs rounded-lg py-1 pl-7 pr-2 md:py-1.5 w-24 sm:w-28 lg:w-36 xl:w-48 focus:w-32 sm:focus:w-36 lg:focus:w-44 xl:focus:w-52 focus:ring-2 focus:ring-${this.themeColor}-500 focus:outline-none transition-all min-w-0">
                            </div>
                            ` : ''}

                            <div id="nav-offline-pill" class="hidden items-center gap-1 mr-0.5 sm:mr-1 px-2 py-0.5 sm:py-1 rounded-full text-[10px] md:text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-200/80 dark:border-amber-700/60 shrink-0" title="You are offline. Changes will sync when reconnected.">
                                <i class="fa-solid fa-wifi text-[10px] opacity-75"></i>
                                <span>Offline</span>
                            </div>

                            <div id="nav-sync-indicator" class="hidden items-center gap-1 mr-1 md:mr-2 px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-medium transition-colors shrink-0 cursor-pointer" title="Sync Status"></div>

                            <div class="relative group shrink-0" id="nav-notifications-container" style="position: relative;">
                                <button id="nav-bell-btn" class="relative w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-all shrink-0">
                                    <i class="fa-regular fa-bell"></i>
                                    <span id="nav-bell-badge" class="hidden absolute top-1 md:top-0 right-1 md:right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                                </button>
                                
                                <div id="nav-notifications-menu" class="hidden absolute top-full left-0 md:left-auto md:right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transform origin-top-left md:origin-top-right transition-all duration-200" style="position: absolute; z-index: 2147483647;">
                                    <div class="p-3 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/80">
                                        <h3 class="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Notifications</h3>
                                        <div class="flex items-center gap-3">
                                            <button id="nav-expand-notifications" class="text-[10px] text-gray-500 hover:text-${this.themeColor}-500 dark:hover:text-${this.themeColor}-400 transition-colors" title="Open Full Screen"><i class="fa-solid fa-expand"></i></button>
                                            <button id="nav-clear-notifications" class="text-[10px] text-${this.themeColor}-600 dark:text-${this.themeColor}-400 hover:underline">Clear All</button>
                                        </div>
                                    </div>
                                    <div id="nav-notifications-list" class="max-h-64 overflow-y-auto p-2 flex flex-col gap-1">
                                        <div class="p-4 text-center text-xs text-gray-400 dark:text-gray-500">No new notifications</div>
                                    </div>
                                </div>
                            </div>
                            
                            <a href="#" id="nav-user-avatar" class="flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-${this.themeColor}-100 dark:bg-${this.themeColor}-900/30 text-${this.themeColor}-600 dark:text-${this.themeColor}-400 font-bold text-xs border border-${this.themeColor}-200 dark:border-${this.themeColor}-800 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden" title="${avatarTitle}">                            
                                ${cachedAvatar ? cachedAvatar : userInitial}
                            </a>

                            <a href="/account" id="nav-account-btn" class="w-8 h-8 shrink-0 rounded-full bg-gray-100 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-colors" title="Account Settings">
                                <i class="fa-solid fa-user-gear text-xs"></i>
                            </a>

                            <button id="nav-cmd-btn" class="w-8 h-8 shrink-0 rounded-full bg-gray-100 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-colors" title="Quick Menu (Cmd/Ctrl + K)">
                                <i class="fa-solid fa-bolt text-xs"></i>
                            </button>

                            <button id="nav-theme-toggle" class="w-8 h-8 shrink-0 rounded-full bg-gray-100 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 flex items-center justify-center transition-all duration-500 ease-in-out">
                                <i id="theme-icon-moon" class="fas fa-moon"></i>
                                <i id="theme-icon-sun" class="fas fa-sun" style="display: none;"></i>
                            </button>
                            
                            <!-- Log out button removed from global nav -->
                        </div>
                </div>
                ${!isNativeApp ? `
                <div class="flex items-center justify-end gap-3 pt-0.5 text-[10px] leading-none">
                    ${this.version ? `
                        <a href="/changelog" class="font-mono text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" title="App Version ${this.version}">
                            App: ${this.version}
                        </a>
                    ` : ''}
                    <span id="nav-sw-version" class="hidden sm:inline font-mono text-gray-400 dark:text-gray-600" title="Service Worker Version">SW: ---</span>
                    <button id="nav-hide-btn" class="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-white hover:bg-${this.themeColor}-500 px-2 py-0.5 rounded shadow-sm transition-all flex items-center group active:scale-95">
                        <i class="fa-solid fa-eye-slash mr-1 group-hover:scale-110 transition-transform"></i>Hide Nav
                    </button>
                </div>
                ` : ''}
            </div>
        </header>
        `;
        }

        const existingHeader = document.querySelector('header');
        if (existingHeader) existingHeader.remove();
        document.body.insertAdjacentHTML('afterbegin', headerHtml);
    }

    renderMobileNav() {
        if (!this.tabs.length) return;
        const mobileHtml = `
        <nav class="md:hidden fixed bottom-0 left-0 right-0 w-full bg-white dark:bg-gray-900 border-t border-${this.themeColor}-200 dark:border-gray-800 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.1)]" style="position: fixed; z-index: 2147483647;">
            <div class="flex justify-around items-center h-16 px-1 sm:px-2">
                ${this.tabs.map(tab => `
                    <button class="mobile-nav-btn flex flex-col items-center justify-center flex-1 min-w-0 h-full text-gray-500 dark:text-gray-400 hover:text-${this.themeColor}-600 dark:hover:text-${this.themeColor}-400 transition-colors" data-tab="${tab.id}">
                        <div class="icon-wrapper flex items-center justify-center w-10 sm:w-12 h-7 sm:h-8 rounded-full transition-colors pointer-events-none mb-0.5">
                            <i class="fa-solid ${tab.icon} text-base sm:text-lg"></i>
                        </div>
                        <span class="text-[10px] font-semibold pointer-events-none leading-none tracking-wide truncate max-w-full px-0.5">${tab.label}</span>
                    </button>
                `).join('')}
            </div>
        </nav>
        <style> .pb-safe { padding-bottom: env(safe-area-inset-bottom, 0px); } @media (max-width: 767px) { body { padding-bottom: 5rem; } } </style>
        `;

        const existingNav = document.querySelector('nav.md\\:hidden');
        if (existingNav) existingNav.remove();
        document.body.insertAdjacentHTML('beforeend', mobileHtml);
    }

    applyTheme(isDark) {
        if(isDark) {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
            document.documentElement.style.colorScheme = 'dark';
            document.documentElement.style.backgroundColor = '#111827';
        } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            document.documentElement.style.colorScheme = 'light';
            document.documentElement.style.backgroundColor = '#f3f4f6';
        }
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        let themeMeta = document.querySelector('meta[name="theme-color"]');
        if (!themeMeta) {
            themeMeta = document.createElement('meta');
            themeMeta.name = 'theme-color';
            document.head.appendChild(themeMeta);
        }
        themeMeta.setAttribute('content', isDark ? '#111827' : '#f3f4f6');

        const moon = document.getElementById('theme-icon-moon');
        const sun = document.getElementById('theme-icon-sun');
        if (moon && sun) {
            if(isDark) {
                moon.style.display = 'none';
                sun.style.display = 'inline-block';
            } else {
                moon.style.display = 'inline-block';
                sun.style.display = 'none';
            }
        }
    }

    async addNotification(notification) {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return; 

        const db = getFirestore();
        const payload = {
            title: notification.title || 'New Notification',
            body: notification.body || '',
            appName: notification.appName || this.appName || null, // Added appName tracking
            time: serverTimestamp(),
            read: false,
            actionUrl: notification.actionUrl || null,
            actionEvent: notification.actionEvent || null,
            actionText: notification.actionText || 'Resolve',
            priority: notification.priority || false,
            color: notification.color || this.themeColor || 'gray'
        };

        if (notification.dedupId) {
            const writeDeduped = async () => {
                const seenKey = `notif_dedup_${notification.dedupId}`;
                if (localStorage.getItem(seenKey)) return;
                localStorage.setItem(seenKey, '1');
                const notifDocRef = doc(db, 'users', user.uid, 'notifications', notification.dedupId);
                await setDoc(notifDocRef, payload, { merge: true });
            };

            if (navigator.locks && navigator.locks.request) {
                navigator.locks.request(`notif-write-${notification.dedupId}`, { ifAvailable: true }, async (lock) => {
                    if (!lock) return;
                    await writeDeduped();
                }).catch(err => console.error("Error saving deduped notification:", err));
            } else {
                writeDeduped().catch(err => console.error("Error saving deduped notification:", err));
            }
            return;
        }

        const notifRef = collection(db, 'users', user.uid, 'notifications');
        addDoc(notifRef, payload).catch(err => console.error("Error saving notification:", err));
    }

    updateNotificationBadge() {
        const badge = document.getElementById('nav-bell-badge');
        const bellIcon = document.querySelector('#nav-bell-btn i');
        
        if (badge && bellIcon) {
            if (this.unreadCount > 0) {
                badge.classList.remove('hidden');
                bellIcon.classList.replace('fa-regular', 'fa-solid'); // Solid bell when unread
                bellIcon.classList.add('animate-pulse', `text-${this.themeColor}-500`);
            } else {
                badge.classList.add('hidden');
                bellIcon.classList.replace('fa-solid', 'fa-regular');
                bellIcon.classList.remove('animate-pulse', `text-${this.themeColor}-500`);
            }
        }
    }

    markNotificationsAsRead() {
        if (this.unreadCount === 0) return;
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;

        const db = getFirestore();
        const batch = writeBatch(db);

        this.notifications.forEach(n => {
            if (!n.read) {
                const ref = doc(db, 'users', user.uid, 'notifications', n.id);
                batch.update(ref, { read: true });
            }
        });

        batch.commit().catch(err => console.error("Error marking notifications read:", err));
    }

    initAuthListeners() {
        if (getApps().length === 0) {
            setTimeout(() => this.initAuthListeners(), 50);
            return;
        }

        const auth = getAuth();
        if (this.authUnsubscribe) this.authUnsubscribe();
        this.authUnsubscribe = onAuthStateChanged(auth, (user) => {
            this.handleNotificationAuth(user);
            this.handleThemeSyncAuth(user);
            this.handleUserProfileAuth(user);
        });
    }

    async handleUserProfileAuth(user) {
        if (!user) return;
        const avatarEl = document.getElementById('nav-user-avatar');
        if (!avatarEl) return;

        // Skip Firebase read if we checked within the last 12 hours
        const lastCheck = localStorage.getItem(`avatarChecked_${user.uid}`);
        const now = Date.now();
        if (lastCheck && now - parseInt(lastCheck) < 12 * 60 * 60 * 1000) {
            return;
        }

        const db = getFirestore();
        const profileRef = doc(db, 'users', user.uid, 'settings', 'profile');
        const docSnap = await getDoc(profileRef); // Replaced onSnapshot to stop permanent listeners

        if (docSnap.exists()) {
            const data = docSnap.data();
            let newHTML = '';
            if (data.profileImageUrl) {
                newHTML = `<img src="${data.profileImageUrl}" alt="Profile" class="w-full h-full object-cover">`;
            } else if (data.icon) {
                newHTML = `<i class="${data.icon}"></i>`;
            } else {
                const dName = data.displayName || this.userEmail;
                newHTML = dName.charAt(0).toUpperCase();
            }

            if (avatarEl.innerHTML !== newHTML) {
                avatarEl.innerHTML = newHTML;
                localStorage.setItem(`avatarHTML_${this.userEmail}`, newHTML);
            }
            localStorage.setItem(`avatarChecked_${user.uid}`, now.toString());
        }
    }

    async handleThemeSyncAuth(user) {
        if (!user) return;
        // Skip Firebase read if we checked within the last 12 hours
        const lastCheck = localStorage.getItem(`themeChecked_${user.uid}`);
        const now = Date.now();
        if (lastCheck && now - parseInt(lastCheck) < 12 * 60 * 60 * 1000) {
            return;
        }

        const db = getFirestore();
        const themeRef = doc(db, 'users', user.uid, 'settings', 'theme');
        const docSnap = await getDoc(themeRef); // Replaced onSnapshot to stop permanent listeners

        if (docSnap.exists()) {
            const data = docSnap.data();
            const cloudTheme = data.theme;
            const cloudAuto = data.themeAuto;

            if (cloudAuto !== undefined) {
                const localAuto = localStorage.getItem('themeAuto') === 'true';
                if (cloudAuto !== localAuto) {
                    localStorage.setItem('themeAuto', cloudAuto ? 'true' : 'false');
                    if (cloudAuto) {
                        this.systemThemeQuery.addEventListener('change', this.handleSystemThemeChange);
                        this.applyTheme(this.systemThemeQuery.matches);
                    } else {
                        this.systemThemeQuery.removeEventListener('change', this.handleSystemThemeChange);
                        if (cloudTheme) this.applyTheme(cloudTheme === 'dark');
                    }
                }
            }

            if (!cloudAuto && cloudTheme && localStorage.getItem('theme') !== cloudTheme) {
                this.applyTheme(cloudTheme === 'dark');
            }

            if (data.accentColor !== undefined) {
                const localAccent = localStorage.getItem('appAccentColor') || 'default';
                const localHex = localStorage.getItem('appAccentHex') || '';
                if (data.accentColor !== localAccent || (data.accentHex || '') !== localHex) {
                    this.applyAccentColor(data.accentColor, data.accentHex || null);
                }
            }

            localStorage.setItem(`themeChecked_${user.uid}`, now.toString());
        }
    }

    handleNotificationAuth(user) {
        if (this.notificationsUnsubscribe) {
            this.notificationsUnsubscribe();
            this.notificationsUnsubscribe = null;
        }

        if (!user) {
            this.notifications = [];
            this.unreadCount = 0;
            this.updateNotificationBadge();
            this.renderNotificationsList();
            const path = window.location.pathname;
            const isPublicRecipeLink = path.includes('/recipemanagr') && window.location.hash.startsWith('#recipe/');
            if (path !== '/' && path !== '/index.html' && path !== '/public/index.html' && !path.includes('callback') && !isPublicRecipeLink) {
                window.location.href = '/';
            }
            return;
        }

        const db = getFirestore();
        const notifRef = collection(db, 'users', user.uid, 'notifications');
        const q = query(notifRef, orderBy('time', 'desc'), limit(20));

        this.notificationsUnsubscribe = onSnapshot(q, snapshot => {
            this.notifications = [];
            let unread = 0;

            snapshot.forEach(docSnap => {
                const data = docSnap.data();
                this.notifications.push({
                    id: docSnap.id,
                    ...data,
                    time: data.time ? data.time.toDate() : new Date()
                });
                if (!data.read) unread++;
            });

            this.unreadCount = unread;
            this.updateNotificationBadge();
            this.renderNotificationsList();
        }, error => {
            console.error("Error listening to notifications:", error);
        });
    }

    renderNotificationsList() {
        const listEl = document.getElementById('nav-notifications-list');
        const modalListEl = document.getElementById('nav-notifications-modal-list');

        const emptyState = `<div class="p-4 text-center text-xs text-gray-400 dark:text-gray-500">No new notifications</div>`;
        const modalEmptyState = `<div class="p-8 text-center text-sm text-gray-400 dark:text-gray-500 flex flex-col items-center gap-2"><i class="fa-regular fa-bell-slash text-2xl"></i> No new notifications</div>`;

        if (this.notifications.length === 0) {
            if (listEl) listEl.innerHTML = emptyState;
            if (modalListEl) modalListEl.innerHTML = modalEmptyState;
            return;
        }

        const renderItems = (isModal = false) => this.notifications.map(notif => `
            <div class="p-${isModal ? '4' : '2'} rounded-lg relative ${notif.read ? 'opacity-70' : `bg-${notif.color || this.themeColor}-50 dark:bg-${notif.color || this.themeColor}-900/20`} hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors border ${notif.priority ? 'border-red-300 dark:border-red-900/50' : (!notif.read ? `dark:border-${notif.color || this.themeColor}-900/50 border-${notif.color || this.themeColor}-100` : 'border-transparent')} shadow-sm">
                ${!notif.priority ? `<button class="delete-single-notif absolute top-${isModal ? '2' : '1'} right-${isModal ? '3' : '2'} text-gray-400 hover:text-red-500 transition-colors p-1" data-id="${notif.id}"><i class="fa-solid fa-xmark text-[${isModal ? '14px' : '11px'}]"></i></button>` : ''}
                
                <div class="flex justify-between items-start mb-1 pr-6">
                    <span class="text-${isModal ? 'sm' : 'xs'} font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                        ${notif.priority ? '<i class="fa-solid fa-circle-exclamation text-red-500" title="Priority Task - Must be completed to dismiss"></i>' : ''}
                        ${notif.title}
                    </span>
                    <span class="text-[10px] text-gray-400 shrink-0 whitespace-nowrap ml-2">${notif.time.toLocaleDateString([], {month: 'short', day: 'numeric'})} ${notif.time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                
                ${notif.appName ? `<div class="flex justify-between items-center mb-1.5"><span class="text-[10px] text-${notif.color || this.themeColor}-500 font-bold uppercase tracking-wider">${notif.appName}</span> <button class="clear-app-notifs text-[10px] text-gray-400 hover:text-red-500 hover:underline" data-app="${notif.appName}">Clear App</button></div>` : ''}
                
                <div class="notif-body-container text-${isModal ? 'xs' : '[10px]'} text-gray-600 dark:text-gray-300 leading-relaxed mb-1.5">
                    <div class="${isModal ? '' : 'line-clamp-2'} transition-all duration-200">${notif.body}</div>
                    ${!isModal && notif.body && notif.body.length > 65 ? `<button class="text-[9px] text-blue-500 hover:underline expand-notif-btn mt-1">Show more</button>` : ''}
                </div>
                
                <div class="flex gap-3 mt-2">
                    ${notif.actionUrl ? `<a href="${notif.actionUrl}" class="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-${notif.color || this.themeColor}-600 hover:bg-${notif.color || this.themeColor}-700 px-3 py-1.5 rounded transition-colors">${notif.actionText} <i class="fa-solid fa-arrow-right text-[9px]"></i></a>` : ''}
                    ${notif.actionEvent && !notif.actionUrl ? `<button onclick="window.dispatchEvent(new Event('${notif.actionEvent}'))" class="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-${notif.color || this.themeColor}-600 hover:bg-${notif.color || this.themeColor}-700 px-3 py-1.5 rounded transition-colors">${notif.actionText} <i class="fa-solid fa-bolt text-[9px]"></i></button>` : ''}
                </div>
            </div>
        `).join('');

        if (listEl) listEl.innerHTML = renderItems(false);
        if (modalListEl) modalListEl.innerHTML = renderItems(true);
    }

    attachEvents() {
        const handleTabClick = (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            const tabId = btn.dataset.tab;
            this.switchTab(tabId);
        };
        document.querySelectorAll('.nav-tab-btn').forEach(b => b.addEventListener('click', handleTabClick));
        document.querySelectorAll('.mobile-nav-btn').forEach(b => b.addEventListener('click', handleTabClick));

        const hideBtn = document.getElementById('nav-hide-btn');
        const restoreBtn = document.getElementById('nav-restore-btn');
        if (hideBtn) hideBtn.addEventListener('click', () => this.toggleNavBar());
        if (restoreBtn) restoreBtn.addEventListener('click', () => this.toggleNavBar());

        // Replace With:
        const dropBtn = document.getElementById('hub-dropdown-btn');
        const dropMenu = document.getElementById('hub-dropdown-menu');
        let hoverTimeout;

        if (dropBtn && dropMenu) {
            // Detach to body to break out of z-index stacking constraints
            document.body.appendChild(dropMenu);

            const positionMenu = () => {
                const rect = dropBtn.getBoundingClientRect();
                const menuWidth = 288; // w-72
                const maxLeft = Math.max(8, window.innerWidth - menuWidth - 8);
                dropMenu.style.top = `${rect.bottom + 4}px`;
                dropMenu.style.left = `${Math.min(rect.left, maxLeft)}px`;
                dropMenu.style.position = 'fixed';
                dropMenu.style.zIndex = '999999';
            };

            const showMenu = () => { 
                clearTimeout(hoverTimeout); 
                positionMenu();
                dropMenu.classList.remove('hidden'); 
            };
            const hideMenu = () => { hoverTimeout = setTimeout(() => { dropMenu.classList.add('hidden'); }, 300); };

            window.addEventListener('resize', () => { if(!dropMenu.classList.contains('hidden')) positionMenu(); }, {passive: true});

            // Desktop hover support (safely ignored on mobile touch devices to prevent bugs)
            const handleMouseEnter = () => {
                if (window.matchMedia('(hover: hover)').matches) {
                    clearTimeout(hoverTimeout);
                    showMenu();
                }
            };
            
            const handleMouseLeave = () => {
                if (window.matchMedia('(hover: hover)').matches) {
                    // Slight delay before closing so the mouse can travel from the button to the menu
                    hoverTimeout = setTimeout(() => { dropMenu.classList.add('hidden'); }, 250);
                }
            };

            // Attach to both the button and the detached menu so the dropdown stays open while hovering either
            dropBtn.addEventListener('mouseenter', handleMouseEnter);
            dropBtn.addEventListener('mouseleave', handleMouseLeave);
            dropMenu.addEventListener('mouseenter', handleMouseEnter);
            dropMenu.addEventListener('mouseleave', handleMouseLeave);
            
            // Retain the click listener for mobile usage and forced toggling
            dropBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if(dropMenu.classList.contains('hidden')) showMenu(); else { clearTimeout(hoverTimeout); dropMenu.classList.add('hidden'); }
            });
            document.addEventListener('click', (e) => {
                if (!dropBtn.contains(e.target) && !dropMenu.contains(e.target)) dropMenu.classList.add('hidden');
            });
        }

        const bellBtn = document.getElementById('nav-bell-btn');
        const notifMenu = document.getElementById('nav-notifications-menu');
        const clearNotifsBtn = document.getElementById('nav-clear-notifications');

        if (bellBtn && notifMenu) {
            // Detach to body to break out of z-index stacking constraints
            document.body.appendChild(notifMenu);

            const positionNotifMenu = () => {
                const rect = bellBtn.getBoundingClientRect();
                notifMenu.style.top = `${rect.bottom + 4}px`;
                if (window.innerWidth < 768) {
                    notifMenu.style.left = '1rem';
                    notifMenu.style.right = '1rem';
                    notifMenu.style.width = 'auto';
                } else {
                    notifMenu.style.left = 'auto';
                    notifMenu.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
                    notifMenu.style.width = '20rem';
                }
                notifMenu.style.position = 'fixed';
                notifMenu.style.zIndex = '999999';
            };

            bellBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (notifMenu.classList.contains('hidden')) {
                    positionNotifMenu();
                    notifMenu.classList.remove('hidden');
                    this.markNotificationsAsRead();
                } else {
                    notifMenu.classList.add('hidden');
                }
            });

            window.addEventListener('resize', () => { if(!notifMenu.classList.contains('hidden')) positionNotifMenu(); }, {passive: true});

            document.addEventListener('click', (e) => {
                if (!bellBtn.contains(e.target) && !notifMenu.contains(e.target)) {
                    notifMenu.classList.add('hidden');
                }
            });
            
            const expandNotifsBtn = document.getElementById('nav-expand-notifications');
            const notifsModal = document.getElementById('nav-notifications-modal');
            const closeNotifsModalBtn = document.getElementById('nav-close-notifications-modal');
            const modalClearNotifsBtn = document.getElementById('nav-modal-clear-notifications');

            const openNotificationsModal = () => {
                if (notifsModal) {
                    notifMenu.classList.add('hidden');
                    notifsModal.classList.remove('hidden');
                    setTimeout(() => {
                        notifsModal.classList.remove('opacity-0');
                        notifsModal.classList.add('opacity-100');
                    }, 10);
                    document.body.style.overflow = 'hidden'; 
                    this.markNotificationsAsRead();
                }
            };

            const closeNotificationsModal = () => {
                if (notifsModal) {
                    notifsModal.classList.remove('opacity-100');
                    notifsModal.classList.add('opacity-0');
                    setTimeout(() => {
                        notifsModal.classList.add('hidden');
                        document.body.style.overflow = ''; 
                    }, 300);
                }
            };

            if (expandNotifsBtn) {
                expandNotifsBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openNotificationsModal();
                });
            }

            if (closeNotifsModalBtn) {
                closeNotifsModalBtn.addEventListener('click', closeNotificationsModal);
            }
            
            if (notifsModal) {
                notifsModal.addEventListener('click', (e) => {
                    if (e.target === notifsModal) {
                        closeNotificationsModal();
                    }
                });
            }

            const handleClearAll = async (e) => {
                e.stopPropagation();
                const auth = getAuth();
                const user = auth.currentUser;
                if (!user) return;

                const db = getFirestore();
                const batch = writeBatch(db);
                const notifRef = collection(db, 'users', user.uid, 'notifications');
                
                try {
                    // Iterate through the notifications already loaded in memory
                    // rather than executing a boundless database read.
                    this.notifications.forEach(notif => {
                        if (notif.priority !== true) {
                            const ref = doc(db, 'users', user.uid, 'notifications', notif.id);
                            batch.delete(ref);
                        }
                    });
                    await batch.commit();
                } catch (err) {
                    console.error("Error clearing notifications:", err);
                }
            };

            if (clearNotifsBtn) clearNotifsBtn.addEventListener('click', handleClearAll);
            if (modalClearNotifsBtn) modalClearNotifsBtn.addEventListener('click', handleClearAll);
        }

        // Connect to the Service Worker BroadcastChannel for FCM messages
        if (!this.notificationChannel && typeof BroadcastChannel !== 'undefined') {
            this.notificationChannel = new BroadcastChannel('app-notifications');
            this.notificationChannel.onmessage = (event) => {
                if (event.data && event.data.notification) {
                    // Pass the notification object to the app
                    this.addNotification(event.data.notification);
                }
            };
            window.addEventListener('pagehide', () => {
                if (this.notificationChannel) {
                    this.notificationChannel.close();
                    this.notificationChannel = null;
                }
            }, { once: true });
        }

        // Fallback for in-app triggered events (if you still use them elsewhere)
        window.addEventListener('app-new-notification', (e) => {
            if (e.detail) {
                this.addNotification(e.detail);
            }
        });

        const themeBtn = document.getElementById('nav-theme-toggle');
        if(themeBtn) {
            themeBtn.addEventListener('click', async () => {
                const isDark = !document.documentElement.classList.contains('dark');
                this.applyTheme(isDark);
                
                // Disable automatic theme syncing if user manually toggles
                localStorage.setItem('themeAuto', 'false');
                this.systemThemeQuery.removeEventListener('change', this.handleSystemThemeChange);

                if (this.onThemeChange) {
                    this.onThemeChange(isDark ? 'dark' : 'light');
                }
                themeBtn.classList.add('rotate-360');
                setTimeout(() => themeBtn.classList.remove('rotate-360'), 500);

                // Push explicit manual theme to Firebase and override Auto setting
                const auth = getAuth();
                if (auth.currentUser) {
                    try {
                        const db = getFirestore();
                        await setDoc(doc(db, 'users', auth.currentUser.uid, 'settings', 'theme'), { 
                            theme: isDark ? 'dark' : 'light',
                            themeAuto: false // Manually overriding disables auto theme
                        }, { merge: true });
                    } catch (err) {
                        console.error("Error saving theme to cloud:", err);
                    }
                }
            });
        }
        
        // Log out listener removed

        const avatarBtn = document.getElementById('nav-user-avatar');
        if (avatarBtn) {
            avatarBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const user = getAuth().currentUser;
                if (user) {
                    window.location.href = `/public/?id=${user.uid}`;
                }
            });
        }
        // Add this inside attachEvents() at the very end
        const handleNotifListClick = async (e) => {
            const deleteBtn = e.target.closest('.delete-single-notif');
            const clearAppBtn = e.target.closest('.clear-app-notifs');
            const expandBtn = e.target.closest('.expand-notif-btn');
            
            const auth = getAuth();
            const user = auth?.currentUser;
            const db = getFirestore();

            if (deleteBtn && user) {
                e.stopPropagation();
                const id = deleteBtn.dataset.id;
                await deleteDoc(doc(db, 'users', user.uid, 'notifications', id));
            }
            
            if (clearAppBtn && user) {
                e.stopPropagation();
                const appName = clearAppBtn.dataset.app;
                const batch = writeBatch(db);
                this.notifications.filter(n => n.appName === appName && n.priority !== true).forEach(n => {
                    batch.delete(doc(db, 'users', user.uid, 'notifications', n.id));
                });
                await batch.commit();
            }

            if (expandBtn) {
                e.stopPropagation();
                const bodyDiv = expandBtn.previousElementSibling;
                if (bodyDiv.classList.contains('line-clamp-2')) {
                    bodyDiv.classList.remove('line-clamp-2');
                    expandBtn.textContent = 'Show less';
                } else {
                    bodyDiv.classList.add('line-clamp-2');
                    expandBtn.textContent = 'Show more';
                }
            }
        };

        const listEl = document.getElementById('nav-notifications-list');
        const modalListEl = document.getElementById('nav-notifications-modal-list');
        
        if (listEl) listEl.addEventListener('click', handleNotifListClick);
        if (modalListEl) modalListEl.addEventListener('click', handleNotifListClick);
    }

    switchTab(tabId) {
        this.activeTab = tabId;
        const activeClassDesktop = `text-${this.themeColor}-700 dark:text-${this.themeColor}-400 bg-${this.themeColor}-100 dark:bg-gray-900 shadow-sm ring-1 ring-${this.themeColor}-300 dark:ring-gray-700`;
        const inactiveClassDesktop = `text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100`;

        document.querySelectorAll('.nav-tab-btn').forEach(btn => {
            if (btn.dataset.tab === tabId) btn.className = `nav-tab-btn px-2.5 lg:px-4 py-1.5 rounded-md text-xs lg:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${activeClassDesktop}`;
            else btn.className = `nav-tab-btn px-2.5 lg:px-4 py-1.5 rounded-md text-xs lg:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${inactiveClassDesktop}`;
        });

       document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
            const iconWrapper = btn.querySelector('.icon-wrapper');
            if (btn.dataset.tab === tabId) {
                btn.classList.add(`text-${this.themeColor}-600`, `dark:text-${this.themeColor}-400`);
                btn.classList.remove('text-gray-500', 'dark:text-gray-400');
                if(iconWrapper) iconWrapper.classList.add(`bg-${this.themeColor}-100`, `dark:bg-${this.themeColor}-900/40`);
            } else {
                btn.classList.remove(`text-${this.themeColor}-600`, `dark:text-${this.themeColor}-400`);
                btn.classList.add('text-gray-500', 'dark:text-gray-400');
                if(iconWrapper) iconWrapper.classList.remove(`bg-${this.themeColor}-100`, `dark:bg-${this.themeColor}-900/40`);
            }
        });

        // Universal Panel Handling (Supports tab-*, tab-content-*, or *-tab-panel)
        this.tabs.forEach(tab => {
            const panel = document.getElementById(`tab-${tab.id}`) || 
                          document.getElementById(`tab-content-${tab.id}`) || 
                          document.getElementById(`${tab.id}-tab-panel`);
            if (panel) {
                panel.style.display = ''; // Clear inline styles from old apps
                if (tab.id === tabId) {
                    panel.classList.remove('hidden');
                } else {
                    panel.classList.add('hidden');
                }
            }
        });

        // Fire event so individual apps can trigger data fetches/renders if needed
        window.dispatchEvent(new CustomEvent('tab-changed', { detail: { tabId } }));
    }
    
    updateActiveTab(tabId) { this.switchTab(tabId); }

    setSyncState(state, message = null) {
        const indicator = document.getElementById('nav-sync-indicator');
        if (!indicator) return;

        indicator.className = 'items-center gap-1 mr-0.5 sm:mr-1 md:mr-2 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] md:text-xs font-medium transition-colors flex shrink-0 cursor-pointer max-w-[90px] sm:max-w-none truncate';
        
        let iconHtml = '';
        let defaultMessage = '';

        switch(state) {
            case 'synced':
                defaultMessage = 'Synced';
                indicator.classList.add('bg-green-100', 'text-green-800', 'dark:bg-green-900/50', 'dark:text-green-300');
                break;
            case 'unsynced':
                defaultMessage = 'Unsynced';
                indicator.classList.add('bg-yellow-100', 'text-yellow-800', 'dark:bg-yellow-900/50', 'dark:text-yellow-300');
                break;
            case 'syncing':
                iconHtml = `<svg class="animate-spin -ml-1 mr-1 h-3 w-3 md:h-4 md:w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`;
                defaultMessage = 'Syncing...';
                indicator.classList.add('bg-blue-100', 'text-blue-800', 'dark:bg-blue-900/50', 'dark:text-blue-300');
                break;
            case 'error':
                defaultMessage = 'Sync Error';
                indicator.classList.add('bg-red-100', 'text-red-800', 'dark:bg-red-900/50', 'dark:text-red-300');
                break;
            case 'offline':
                iconHtml = '<i class="fa-solid fa-wifi text-[10px] opacity-75"></i>';
                defaultMessage = 'Offline';
                indicator.classList.add('bg-amber-100', 'text-amber-800', 'dark:bg-amber-900/50', 'dark:text-amber-300');
                break;
            default:
                indicator.classList.add('hidden');
                return;
        }

        indicator.innerHTML = `${iconHtml}<span>${message || defaultMessage}</span>`;
    }

    showLoader(message = null, options = {}) {
        const mode = options.mode || 'overlay';
        if (mode === 'action') {
            let el = document.getElementById('app-action-loader');
            if (!el) {
                el = document.createElement('div');
                el.id = 'app-action-loader';
                el.className = 'app-action-loader';
                el.innerHTML = `
                    <div class="flex flex-col items-center gap-3 bg-white dark:bg-gray-800 px-6 py-5 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
                        <div class="app-loader-spinner"></div>
                        <p class="app-loader-text ${message ? '' : 'hidden'}">${escapeHtml(message || 'Loading...')}</p>
                    </div>
                `;
                document.body.appendChild(el);
            } else {
                const textEl = el.querySelector('.app-loader-text');
                if (textEl) {
                    if (message) {
                        textEl.textContent = message;
                        textEl.classList.remove('hidden');
                    } else {
                        textEl.classList.add('hidden');
                    }
                }
            }
            el.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
            el.style.display = '';
            el.style.opacity = '1';
            el.style.pointerEvents = '';
            return el;
        }

        let el = document.getElementById('app-loader');
        if (!el) {
            el = document.createElement('div');
            el.id = 'app-loader';
            el.className = 'app-loader-overlay';
            el.innerHTML = `
                <div class="app-loader-badge">
                    <i class="fa-solid ${escapeHtml(this.appIcon)} text-3xl"></i>
                </div>
                <p class="app-loader-text">${escapeHtml(message || `Loading ${this.appName}...`)}</p>
            `;
            document.body.appendChild(el);
        } else if (message) {
            const textEl = el.querySelector('.app-loader-text');
            if (textEl) textEl.textContent = message;
        }
        el.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
        el.style.display = '';
        el.style.opacity = '1';
        el.style.pointerEvents = '';
        return el;
    }

    hideLoader(options = {}) {
        const target = options.target || 'all';
        const ids = target === 'action'
            ? ['app-action-loader']
            : target === 'overlay'
                ? ['app-loader', 'app-loading-screen', 'global-loader', 'initial-loading-overlay']
                : ['app-loader', 'app-action-loader', 'app-loading-screen', 'global-loader', 'initial-loading-overlay'];

        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (!el || el.classList.contains('hidden')) return;
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            setTimeout(() => {
                if (el.style.opacity === '0') {
                    el.classList.add('hidden');
                    el.style.display = 'none';
                }
            }, 300);
        });
    }

    initServiceWorker() {
        if (!('serviceWorker' in navigator)) return;

        const notifyUpdateAvailable = () => {
            if (this._swUpdateToastShown) return;
            this._swUpdateToastShown = true;
            this.showToast('New suite update available', 'success', {
                icon: 'fa-sparkles text-indigo-400',
                duration: 12000,
                action: {
                    text: 'Reload',
                    onClick: () => window.location.reload()
                }
            });
        };

        const hadController = !!navigator.serviceWorker.controller;

        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (hadController) {
                notifyUpdateAvailable();
            }
        });

        const register = () => {
            navigator.serviceWorker.register('/sw.js').then((reg) => {
                reg.addEventListener('updatefound', () => {
                    const newWorker = reg.installing;
                    if (!newWorker) return;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            notifyUpdateAvailable();
                        }
                    });
                });
            }).catch((err) => {
                console.warn('[SharedNav] Service Worker registration failed:', err);
            });
        };

        if (document.readyState === 'complete') {
            register();
        } else {
            window.addEventListener('load', register, { once: true });
        }
    }

    initNetworkStatus() {
        const updateNetworkUI = (isOnline, isTransition = false) => {
            const pill = document.getElementById('nav-offline-pill');
            if (pill) {
                if (isOnline) {
                    pill.classList.add('hidden');
                    pill.classList.remove('flex');
                } else {
                    pill.classList.remove('hidden');
                    pill.classList.add('flex');
                }
            }

            window.dispatchEvent(new CustomEvent('app:network-change', { detail: { online: isOnline } }));

            if (isTransition) {
                if (isOnline) {
                    this.showToast('Back online — syncing changes', 'success', {
                        icon: 'fa-wifi text-emerald-400',
                        duration: 2500
                    });
                } else {
                    this.showToast('You are offline — changes saved locally', 'error', {
                        icon: 'fa-triangle-exclamation text-amber-400',
                        duration: 3500
                    });
                }
            }
        };

        updateNetworkUI(navigator.onLine, false);
        window.addEventListener('online', () => updateNetworkUI(true, true));
        window.addEventListener('offline', () => updateNetworkUI(false, true));
    }

    initGlobalModalShortcuts() {
        let lastNonModalFocus = null;

        document.addEventListener('focusin', (e) => {
            const target = e.target;
            if (target && typeof target.closest === 'function' && !target.closest('.app-modal-backdrop, .modal')) {
                lastNonModalFocus = target;
            }
        }, true);

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape' || e.defaultPrevented) return;

            // Let shared-dialog.js and the Command Palette handle their own Escape
            const sharedDialog = document.getElementById('shared-app-dialog-modal');
            if (sharedDialog && !sharedDialog.classList.contains('hidden')) return;
            const cmdModal = document.getElementById('nav-command-modal');
            if (cmdModal && !cmdModal.classList.contains('hidden')) return;

            const candidates = Array.from(document.querySelectorAll('.app-modal-backdrop, .modal')).filter((el) => {
                if (el.id === 'shared-app-dialog-modal' || el.id === 'nav-command-modal') return false;
                if (el.classList.contains('hidden')) return false;
                if (el.getAttribute('aria-hidden') === 'true') return false;
                const style = window.getComputedStyle(el);
                return style.display !== 'none' && style.visibility !== 'hidden';
            });

            if (candidates.length === 0) return;

            // Pick topmost modal by z-index, breaking ties by DOM order
            candidates.sort((a, b) => {
                const za = parseInt(window.getComputedStyle(a).zIndex, 10) || 0;
                const zb = parseInt(window.getComputedStyle(b).zIndex, 10) || 0;
                return za - zb;
            });

            const topModal = candidates[candidates.length - 1];
            const closeBtn = topModal.querySelector('[data-modal-close], .app-modal-close, .close-btn, [id*="close" i], [aria-label*="close" i], [title*="close" i]');

            if (closeBtn && typeof closeBtn.click === 'function') {
                closeBtn.click();
            } else {
                topModal.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                if (!topModal.classList.contains('hidden') && window.getComputedStyle(topModal).display !== 'none') {
                    topModal.classList.add('hidden');
                    topModal.style.display = 'none';
                }
            }

            if (lastNonModalFocus && lastNonModalFocus.isConnected && typeof lastNonModalFocus.focus === 'function') {
                setTimeout(() => {
                    try { lastNonModalFocus.focus(); } catch (_) {}
                }, 20);
            }
        });
    }
}