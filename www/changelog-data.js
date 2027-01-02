// /changelog-data.js

export const changelogData = [
    {
    version: "v18.57.0-alpha",
    date: "2027-01-02",
    changes: [
        "In MoneyManagr: Added the Review All Funds modal (#funds-review-modal, openFundsReviewModal(), renderFundsReviewModal()) with entry points in the Planner header, Platform Fund Breakdowns toolbar (with #funds-review-stale-badge due count), Investment Holdings, and the Data Check modal footer.",
        "In MoneyManagr: Built four position-focused review modes—Focus Mode (1-by-1 guided stepper anchored by fundsReviewFocusId to prevent double-advancing during Firestore onSnapshot syncs), Fast Edit, editable Cards, and By Pot (with per-pot Save & Review Pot / Mark Pot Reviewed Today (No Change) actions)—allowing inline edits to Current Value, Cost Basis, Units (with × Price calcFundValueFromUnitsInReview()), Target %, Unit Price (with 1-click pullFundLivePriceInReview()), and Review Notes, synced to moneyHoldings and linked Account Pots via autoSyncPotFromHoldings().",
        "In MoneyManagr: Added live KPI summary cards, Last Reviewed freshness pills (#fr-last-reviewed-pill and per-fund Focus badges), dynamic filters and Quick Triage pills (#fr-triage-bar, populateFundsReviewFilters()) that only list options with matching funds, bulk actions (bulkFundsReviewAction()), CSV export (exportFundsReviewCsv()), and full Planner Audit Log integration (verify entries via logPlannerAudit() on every review). Bumped www/version.js to v18.57.0-alpha."
    ]
},
    {
    version: "v18.56.0-alpha",
    date: "2027-01-02",
    changes: [
        "In TaskTrackr: Updated Edit History to record and persist task creation and all task edits—preserving editHistory and created timestamps through syncPendingTasks() (local Firestore, TickTick mirror, and temp-ID reconciliation), quickAddTask(), saveTaskModal(), and promoteSubtask().",
        "In TaskTrackr: Added renderSidePaneHistory() and syncTaskAuditToFirestore() so Edit History in the side pane live-updates on every change and automatically backfills a Task Created entry for existing/backlog TickTick tasks (createdTime), local Firestore tasks (normalizing Firestore Timestamp values on created/createdAt), and Google Calendar events (e.created).",
        "In TaskTrackr: Wired logTaskAudit() and Firestore editHistory persistence into all remaining edit paths, including nesting/un-nesting (nestTasks(), drag-out un-nest, unnestTask()), context-menu actions (handleContextMenuAction() inbox/hide/unhide), priority toggles (toggleTaskPriority()), bulk updates (bulkAction()), drag-and-drop scheduling/Kanban moves (handleSortableDrop(), Kanban sortables), stopRepeating(), subtask actions (addSidePaneSubtask(), addInlineSubtask(), toggleSubtask(), toggleSubtaskFromMain(), promoteSubtask(), checklist reordering), and Review mode rescheduling (applyReviewAction()). Bumped www/version.js to v18.56.0-alpha."
    ]
},
    {
    version: "v18.55.0-alpha",
    date: "2027-01-02",
    changes: [
        "In FoodTrackr: Fixed the Bulk Action Bar not appearing on initial Bulk toggle by calling updateBulkButtonState() inside renderDailyLog(), preserved checked selections across re-renders, added orange row highlights (syncBulkRowHighlight()), enabled tapping anywhere on a log row to toggle selection in bulk mode (openProductModalFromLog()), hid section All/None buttons on empty sections, and fixed the Set Dest date picker in www/shared-bulk-bar.js (pointer-events-none on the hidden date input so clicking anywhere on the button opens showPicker()).",
        "In FoodTrackr: Added a Move to Meal… section selector to the Bulk Action Bar (executeBulkSectionMove()) with a 7-second Undo toast to batch-restore items to their original meal sections.",
        "In FoodTrackr: Improved the Daily Log and Log Details UI—added a compact #daily-log-totals-strip, a Hide Empty / Show Empty toggle (#toggle-empty-sections-btn), quick + add buttons per meal section (quickAddToSection()), per-item P · C · F macro readouts and eatenAt timestamps, fixed #quantity-unit (g/ml) and #quantity clipping, compacted the Currently Logging banner (#selected-product-display), refined showProductDetailsModal(), and replaced all font-mono classes with tabular-nums. Bumped www/version.js to v18.55.0-alpha."
    ]
},
    {
    version: "v18.54.0-alpha",
    date: "2027-01-02",
    changes: [
        "In PDF Tools: Added the unified Layer Editor (#panel-layereditor, handleLayereditor()) supporting Select, Draw Redact, Draw Highlight, Draw Box, Draw Text, + Sign (via shared openSignatureModal()), + Image, and Quick Stamps (CONFIDENTIAL, APPROVED, DRAFT, VOID), with zero-flicker renderLayerOverlays(), a Page Layers stack (show/hide, lock/unlock, z-order up/down, delete), a Selected Layer Properties inspector (text, font, size, bold, color, opacity, Center, Duplicate, Apply to All Pages), Permanent Redact (2.5x rasterization), and non-destructive re-editing via embedded le_base.pdf + /LayerEditorData metadata.",
        "In PDF Tools: Condensed the sidebar navigation by grouping specialized/scan tools (Remove Blank Pages, Split Page in Half, Re-create Book, Stitch Pages, ADF Scan Fixer, Flatten PDF) under a collapsible More & Scan Tools section and matched all sidebar .nav-btn typography (text-[11px] lg:text-xs xl:text-sm font-semibold) to the top navigation bar.",
        "In PDF Tools: Vendored pdf-lib@1.17.1, pdfjs-dist@3.4.120 (pdf.min.js + pdf.worker.min.js), sortablejs@1.15.0, and jszip@3.10.1 locally under www/pdftools/vendor/ to eliminate CDN connection failures, and moved pdfjsLib.GlobalWorkerOptions.workerSrc initialization into the module script.",
        "In PDF Tools: Upgraded handleProtect() to perform real client-side RC4 128-bit encryption via @pdfsmaller/pdf-encrypt-lite@1.2.0 and upgraded handleUnlock() with a pdfjsLib password-decryption fallback; fixed .drop-zone.hidden visibility, HiDPI logicalWidth scaling in Redact/Crop, scroll-safe absolute canvas pointer tracking during drag/resize, ResizeObserver overlay alignment, Remove Blank Pages tolerance=0 handling, and sequential async HistoryManager.undo(). Rebuilt www/output.css and bumped www/version.js to v18.54.0-alpha."
    ]
},
    {
    version: "v18.53.0-alpha",
    date: "2027-01-01",
    changes: [
        "In RecipeManagr: Added up/down section reordering controls (move-up-btn / move-down-btn) to createSectionRow() for both Ingredients and Instructions sections, and updated the Instructions section placeholder to \"Section Name (e.g. Prep, Braise, Assembly)\".",
        "In RecipeManagr: Added a collapsible Paste drawer (#ingredients-paste-drawer, #paste-ingredients-btn) in the Ingredients builder header to parse multi-line ingredient lists (including qty/unit/name patterns) into rows, and fixed double-escaped newline checks (/\\r?\\n/) in both createIngredientRow() and createInstructionRow() paste handlers.",
        "In RecipeManagr: Made the Live Flowchart Preview (#live-flowchart-preview-container) collapsible via toggleLiveFlowchart() (persisted in localStorage under recipemanagr_live_fc_collapsed), compacted the \"Not yet referenced\" bar in renderLiveFlowchartCoverage() behind a Show/Hide details toggle (toggleLiveFlowchartCoverageDetails()), and added min=\"0\" attributes to Stage 2 time/nutrition inputs and per-step .step-time inputs. Bumped www/version.js to v18.53.0-alpha."
    ]
},
    {
    version: "v18.52.2-alpha",
    date: "2027-01-01",
    changes: [
        "In NoteTrackr: Added Firestore cloud sync for folders and folder preferences (users/{uid}/notetrackr_meta/folders) via scheduleFolderCloudPush(), pushFoldersToCloud(), and syncFoldersFromCloud() inside syncAllNotes(), merging folders, deleted-folder tombstones (notetrackr_deleted_folders), pinnedFolders, recentFolders, and includeSubfolders across devices while preserving localStorage for instant offline boot. Bumped www/version.js to v18.52.2-alpha."
    ]
},
    {
    version: "v18.52.1-alpha",
    date: "2027-01-01",
    changes: [
        "In NoteTrackr: Fixed ReferenceError: Cannot access 'ntFoldersCache' before initialization in getFolders() by moving the ntFoldersCache declaration into the top-level state block before renderBreadcrumbs() executes on boot.",
        "Rebuilt www/output.css for the new LinkTrackr and NoteTrackr folder/navigation UI classes and bumped www/version.js to v18.52.1-alpha."
    ]
},
    {
    version: "v18.52.0-alpha",
    date: "2027-01-01",
    changes: [
        "In LinkTrackr: Upgraded folder drag-and-drop in www/linktrackr/index.html with 550ms auto-expand on hover over collapsed folders (dragHoverExpandTimer), 22%/56%/22% Before / Inside / After drop zones for sibling reordering via sortOrder, and 6-second Undo toasts (showUndoToast()) across link moves (moveLinksWithUndo()), folder moves/reordering (moveFolderToParent()), and orphan-safe folder deletion (deleteFolder()).",
        "In LinkTrackr: Added New Subfolder and Move Folder to... (with Top Level (Root) and descendant exclusion via excludeIds in openFolderPicker()) to handleFolderContextMenu(), added an inline New Subfolder button to the #collections-tree hover bar, and added cloud-synced folder preferences (users/{uid}/meta/folder_prefs) for pinnedFolders, recentFolders, expandedFolders, includeSubfolders, and subfoldersCollapsed via persistFolderPrefs().",
        "In NoteTrackr: Adopted LinkTrackr's folder navigation and organisation system in www/notetrackr/index.html—adding grouped Back/Forward/Up pills, sibling-switcher breadcrumb dropdowns (toggleNoteBreadcrumbSiblings()), a searchable folder picker modal (#note-folder-picker-modal), Pinned/Recent Folders sections, Locate/Expand All/Collapse All tree controls, Subfolders: On/Off toggle, and collapsible Subfolder Cards (#drawer-subfolder-cards).",
        "In NoteTrackr: Added LinkTrackr-style Ghost Nav drag-and-drop (#nt-drag-ghost-live with stacked multi-note previews, 550ms hover auto-expand, and Before/Inside/After sibling reordering via ntFoldersCache), Marquee Drag-Select lasso (#nt-marquee-box) with multi-select, /shared-bulk-bar.js integration, /shared-context-menu.js right-click menus on folders and note cards, and 6-second Undo toasts (#toast-undo-btn) on moves and deletions.",
        "In NoteTrackr: Fixed #history-drawer flex-column scrolling (toggling flex with hidden plus min-h-0), defaulted startup to a fresh blank note (clearing draft/current-note keys on boot), lazy-loaded drawer modules via ensureNtDrawerModules(), and ensured empty notes are pruned on drawer open, note switch, and beforeunload (pruneEmptyCurrentNote()). Bumped www/version.js to v18.52.0-alpha."
    ]
},
    {
    version: "v18.51.0-alpha",
    date: "2027-01-01",
    changes: [
        "In TaskTrackr: Refined the workspace surface hierarchy by toning down #project-sidebar and #side-pane from lg:rounded-2xl lg:shadow-2xl to lg:rounded-xl lg:shadow-sm (with 52px headers), giving #project-sidebar a deeper neutral canvas (bg-gray-100/90 dark:bg-[#18202c]), and replacing flat active sidebar pills with a subtle left-to-right faded highlight (bg-gradient-to-r from-blue-500/15 via-blue-500/5 to-transparent).",
        "In TaskTrackr: Upgraded renderProjectSidebar() with L-shaped tree-branch connectors for nested lists, unboxed right-aligned tabular-nums task counts, sentence-case section headers (Views, Lists, and service groups) instead of tracked-out uppercase labels, and a calmer tinted Review Tasks button.",
        "In TaskTrackr: Tightened task cards in renderTaskCard() (rounded-xl, px-3.5 py-3, text-[15px] font-semibold titles, left tree-line border on nested subtasks, and no animate-pulse on the nest dropzone), cleaned up renderEisenhower() (removed quadrant glows/gradients, replaced duplicated subtitles with Do First / Schedule / Delegate / Defer, and added tabular-nums counts), replaced progress-bar and mobile FAB gradients with solid semantic colors, and removed emoji clutter from the calendar filter dropdown and focus streak toast. Rebuilt www/output.css and bumped www/version.js to v18.51.0-alpha."
    ]
},
    {
    version: "v18.50.0-alpha",
    date: "2027-01-01",
    changes: [
        "In TaskTrackr: Made app boot non-blocking by switching external CDN scripts (SortableJS, canvas-confetti, marked, DOMPurify) from defer to async and updating onAuthStateChanged() to hide #app-loader and render immediately—even on a cold localStorage cache—while fetchAllData() syncs in the background.",
        "In TaskTrackr: Added AbortController request timeouts via fetchWithTimeout() across api() (15s), googleApi() (15s), and refreshGoogleAccessToken() (12s) so stalled TickTick, Google, or Cloud Function calls fail fast instead of locking window._fetchAllDataPromise.",
        "In TaskTrackr: Bounded sub-app reminder Firestore queries with limit() in fetchVehicleManagrReminders() (limit(200) per vehicle history), fetchPlantTrackrReminders() (limit(300) on plant_logs), and fetchPetManagrReminders() (limit(300) on pet_events).",
        "In TaskTrackr: Optimised getCacheSignature() with a flat delimited string sort instead of localeCompare + JSON.stringify, and memoised taskSig and projSig once per renderApp() call instead of recomputing them three times per render. Bumped www/version.js to v18.50.0-alpha."
    ]
},
    {
    version: "v18.49.0-alpha",
    date: "2026-12-31",
    changes: [
        "In MoneyManagr: Fleshed out Planner Savings Pots, Goals & Sinking Funds ([data-planner-section=\"goals\"], #goal-modal, renderGoals()) with a KPI summary strip (Total Saved, Total Target, Monthly Rules Committed), a Funded From source-pot breakdown bar, search/status/category/source-pot filters, Priority/Target Date/% Funded/Monthly/Saved sorting, and a Cards / Table view toggle.",
        "In MoneyManagr: Added progressive-disclosure pot funding rules (addGoalFundingRuleRow(), syncGoalFundingRulesTotal()) supporting Daily, Weekly, Fortnightly, Monthly, Quarterly, Yearly, and One-off frequencies (with Schedule/Day auto-hidden for Daily and One-off), quick presets (applyGoalPreset()), an exact-deposit-count needed-pace calculator inside the Funding Plan box (updateGoalPaceHint(), applyGoalPaceHint()), and 1-tap rule/spend-reset chips in #goal-contribute-modal.",
        "In MoneyManagr: Added set-and-forget automatic balance projection (calcGoalExpectedOnDate(), getGoalSavedAmount()) driven by Rule Start Date (#goal-start-date) and a View as projected on date picker (#goals-asof-date, #goal-preview-date), with cadence-accurate ETA and On Track / Behind Pace status calculation.",
        "In MoneyManagr: Added a dedicated Savings Pot account type (type: 'savings') to #pot-modal, renderPots(), and openPotDetails() in Transactions → Accounts with Target Amount, AER %, Funded From Pot, and recurring rule fields, and updated all user-facing APY % rate labels across MoneyManagr to AER %.",
        "In MoneyManagr: Unified getAllocOutflow() via getStandaloneGoalMonthly() so standalone Savings Pot / Goal rules are included in Planner KPIs, 20/50/30 rule reconciliation (adding Needs / Expenses vs Target in #rule-reconciliation-box), the Salary Flow Map, and the Sankey diagram (with Column 4 = Source Pot, Column 5 = Funds, Spend & Savings Goals, and Over-allocated visibility when outflows exceed income); wired renderPlannerKpis() into recalcIncomeRule() so Planned Income / Mo and Planned Inv + Sav % stay synced with Total Coming In. Bumped www/version.js to v18.49.0-alpha."
    ]
},
    {
    version: "v18.48.0-alpha",
    date: "2026-12-30",
    changes: [
        "In TaskTrackr: Baked VehicleManagr reminders (fetchVehicleManagrReminders()) into TaskTrackr as view-only lists grouped under a VehicleManagr sidebar section with one sub-list per active vehicle, surfacing MOT, Road Tax, and Insurance deadlines, service-interval overdue alerts, and low/critical tyre tread warnings.",
        "In TaskTrackr: Baked PlantTrackr care reminders (fetchPlantTrackrReminders()) into TaskTrackr as view-only lists grouped by Space/Location under a PlantTrackr sidebar section, computing watering (including snoozes and soil/pot/light/humidity modifiers), fertilizing, progress, misting, pruning, mulching, and repotting schedules.",
        "In TaskTrackr: Baked PetManagr reminders (fetchPetManagrReminders()) into TaskTrackr as view-only lists grouped per pet under a PetManagr sidebar section, surfacing recurring treatment schedules and unresolved event follow-up due dates.",
        "In TaskTrackr: Added VehicleManagr, PlantTrackr, and PetManagr source toggles to Settings & Integrations (visibleSources), integrated their lists into Overview Quick Views, Calendar Presets, and the Overview Calendar grid (getAvailableOverviewCalendars(), renderOverview()), and enforced view-only guards (isReadOnlyTask(), isReadOnlyProject()) with direct links to each source app. Bumped www/version.js to v18.48.0-alpha."
    ]
},
    {
    version: "v18.47.0-alpha",
    date: "2026-12-29",
    changes: [
        "In RecipeManagr: Updated the Kitchen Timers hub (renderHub(), formatEndClock()) to display the exact clock time each timer will end (Ends HH:MM:SS for running timers, Paused · Est. HH:MM:SS for paused timers, and Ended HH:MM:SS via t.endedAt for finished timers, including the weekday when crossing midnight), and removed line-clamp-3 truncation on timer step instructions so long steps display in full.",
        "In RecipeManagr: Added the next running timer's end time to the floating timer dock tooltip in renderDock().",
        "In Changelog: Audited changelog-data.js against git history, fixing the misnumbered v16.105.0-alpha entry and adding the missing RecipeManagr shopping planner syntax fix in v18.34.0-alpha.",
        "In Changelog: Tidied recent entries (v18.34.0-alpha–v18.46.0-alpha) into clean per-feature bullets under standard app prefixes and normalized app-filter parsing in www/changelog/index.html. Bumped www/version.js to v18.47.0-alpha."
    ]
},
    {
    version: "v18.46.0-alpha",
    date: "2026-12-29",
    changes: [
        "In MoneyManagr: Split fund naming in www/moneymanagr/index.html into Used Name (#fund-name, custom label unlocked from API_LOCKED_FUND_FIELDS) and Official Name (#fund-official-name, f.officialName populated from the quote API's longName/shortName), pre-filling Used Name only when blank, showing Official Name as a subtitle in renderFunds() when different, and matching both in matchesSearch().",
        "In MoneyManagr: Persisted exchangeName, nativeCurrency, priceCurrency, and marketTime from financeQuoteProxy during both single-fund Pull (fetchSingleFundPrice(), applyTickerLookupDetails(), saveFund()) and batch live-price sync (syncFundLivePrices(), applyCheckedLivePrices()), surfacing the exchange next to the ticker badge and FX conversion + Market/Refreshed timestamps in the price tooltip.",
        "In MoneyManagr: Added a #portfolio-ocf-pill badge in Investment Holdings (renderHoldingsAndAllocation()) showing the value-weighted blended OCF % and estimated annual fee drag across non-cash holdings with OCF.",
        "In MoneyManagr: Highlighted live prices older than 7 days with a Stale amber indicator in the Funds table, and restored the truncated openSplitModal() / calculateSplitPreview() block. Bumped www/version.js to v18.46.0-alpha."
    ]
},
    {
    version: "v18.45.0-alpha",
    date: "2026-12-29",
    changes: [
        "In NoteTrackr: Added nested color-coded folders persisted in localStorage (notetrackr_folders) with a folder explorer sidebar (#folder-tree) in the Device Notes drawer (createFolderPrompt(), deleteFolderPrompt(), cycleFolderColor(), toggleFolderCollapse(), toggleAllNoteFolders()) plus + Folder, Sort (cycleHistorySort()), and Collapse/Expand All controls.",
        "In NoteTrackr: Added an Obsidian-inspired breadcrumb bar (#note-breadcrumbs) with Back/Forward note history arrows (navNoteHistory()), clickable folder segments (openFolderFromBreadcrumb()), and an inline folder mover (assignCurrentNoteFolder()).",
        "In NoteTrackr: Replaced the editor sub-bar with a collapsible Floating Pill Formatting Toolbar (#floating-pill-toolbar) featuring H2, H3, Bold, Italic, Strikethrough, Highlight (==), Inline Code, [[Wikilink]], Callout (> [!NOTE]), Checklist, Toggle Checkbox, Bullet, Table, Timestamp, Copy, Export .md, and Focus/Zen Mode (toggleZenMode()).",
        "In NoteTrackr: Added a Read / Edit mode toggle (toggleReadMode(), renderMarkdownReader(), #note-reader) with interactive markdown checkboxes (toggleReaderCheckbox()), and added a Templates menu (#template-menu, applyNoteTemplate()) for Daily Diary, Meeting Notes, Project Brief, and Weekly Review.",
        "In JournalTrackr: Upgraded #editor-toolbar inside #editor-toolbar-wrap into a collapsible Floating Pill Formatting Toolbar with H2, H3, Highlight (==), Callout (> [!NOTE]), Table, [[Wiki-Link]], and Timestamp buttons, and updated #toggle-preview-btn into a Read / Edit mode toggle rendering ==highlight== and [[wikilink]] syntax.",
        "In TaskTrackr: Added #sidebar-quick-strip at the top of #project-sidebar with New Task, New List (openProjectModal()), Cycle Sort Order (cycleSidebarSort() with #sidebar-sort-label), and Collapse / Expand All Lists (toggleAllSidebarGroups()), and grouped #sidebar-list projects into TaskTrackr, TickTick, Google Tasks, and Google Calendar sections.",
        "In TaskTrackr: Restored missing checklist, edit-history, pane-open, and onPaneTransitionEnd logic in window.openSidePane() (fixing ReferenceError: onPaneTransitionEnd is not defined and the SyntaxError in window.unnestTask()), moved #sp-edit-btn and #sp-trash-btn into the #side-pane header beside Close/Esc, disabled #sp-date-trigger hover affordances on read-only Google Calendar events, and added cdnjs.cloudflare.com fallbacks for Sortable, confetti, and marked.",
        "In LinkTrackr: Updated folderIconHtml() with OBSIDIAN_FOLDER_PALETTE and getDeterministicFolderColor() so folders without an explicit custom color automatically display distinct color-coded folder icons across the tree and breadcrumbs. Bumped www/version.js to v18.45.0-alpha."
    ]
},
    {
    version: "v18.44.0-alpha",
    date: "2026-12-28",
    changes: [
        "In VidTrackr: Added options.priority support to window.fetchTMDB() so renderDetail() and loadEpisodes() fetch with high priority, and parallelized Firestore notes, watchlist, collections, comments, and TMDB season/detail fetches.",
        "In VidTrackr: Updated localHistoryFetch() to read directly from window.fullHistoryMemoryCache in RAM, removed redundant full-show and limit(200) Firestore queries, raced the targeted itemId query against a 1200ms timeout, and added window.loadRatingsCache(), window.persistRatingsCache(), and window.touchRatingsSyncMeta() so syncUserRatings() boots from localStorage.",
        "In VidTrackr: Moved services/trakt getDoc() into the startup Promise.all, removed the 50ms per-batch sleep in loadUpNext(), and raised mobile batch/chunk sizes (8 in loadUpNext, 10 in enrichTMDBImages).",
        "In Account Settings: Added a Hall of Favourites visibility toggle (#toggle-show-favorites / showFavorites) in www/account/index.html that syncs a slimmed publicFavorites snapshot onto users/{uid}/settings/profile via syncPublicFavoritesSnapshot() (and kept it updated from www/vidtrackr/index.html via window.syncPublicFavoritesFromVidTrackr()).",
        "In Public Profile: Added #section-favorites, a jump pill, and a detail modal in www/public/index.html grouped into Movies, TV Shows, and Episodes sub-sections with count badges, fixed 4-digit year formatting (formatFavDate()), and added lazy TMDB poster/still hydration. Rebuilt www/output.css and bumped www/version.js to v18.44.0-alpha."
    ]
},
    {
    version: "v18.43.0-alpha",
    date: "2026-12-28",
    changes: [
        "In Loggr: Updated #pane-session and its scroll container in www/log/index.html to use lg:shrink lg:flex-1 lg:min-h-0 and lg:overflow-y-auto (removing the fixed lg:max-h-[45vh] cap) so on desktop (>= 1024px) the Data Added This Session panel expands to fill available vertical space.",
        "In Loggr: Updated adaptLoggrDesktopViewport() to size #loggr-right-col to quickPane.offsetHeight when Quick Log is open (or availableH when closed) while clearing inline height styles on mobile (< 1024px), and rebuilt www/output.css.",
        "In Repository Cleanup: Removed the leftover agent scratch directory (brain/b73da2a4-ca35-4721-bd17-82c217e6126b/scratch/). Bumped www/version.js to v18.43.0-alpha."
    ]
},
    {
    version: "v18.42.0-alpha",
    date: "2026-12-28",
    changes: [
        "In TaskTrackr: Lightened .overview-day-panel in www/tasktrackr/index.html to background: var(--card) with a matching dark-mode border, and updated renderOverview() month mode to show leading and trailing adjacent-month days via renderMonthDayCell() with faded, italicised, clickable styling.",
        "In TaskTrackr: Added a Quick Views popover (#overview-quick-views-btn / #overview-quick-views-popover) in the Overview calendar header to toggle individual synced calendars, save named presets (+ Save Current), solo-switch via selectOnlyOverviewCalendarPreset(), or combine presets via toggleOverviewCalendarPreset(), persisting to localStorage and Firebase settings.",
        "In TaskTrackr: Wired window.updateSyncStatus() to SharedNav's top-bar #nav-sync-indicator (nav.setSyncStatus()) and #toolbar-sync-icon with a cleared timeout guard so sync states are visible on mobile. Rebuilt www/output.css and bumped www/version.js to v18.42.0-alpha."
    ]
},
    {
    version: "v18.41.0-alpha",
    date: "2026-12-28",
    changes: [
        "In VidTrackr: Fixed individual episode pages in www/vidtrackr/index.html showing actors from other seasons by fetching show credits instead of aggregate_credits for episodes, processing episode people.cast before people.guest_stars, and updating the heading to 'Top Cast & Guests' on episodes.",
        "In VidTrackr: Fixed TV show cast character names reading person.roles[0].character from aggregate_credits, added total_episode_count ('X eps') to TV show cast cards, and added clickable #detail/person/<id> links for Creators, Directors, and Writers.",
        "In VidTrackr: Surfaced zero-extra-request TMDB metadata including content_ratings / release_dates certifications, TV networks, TMDB community score badges, Run pills, Airing Next banners, movie Budget/Box Office pills, and topic #keyword pills.",
        "In VidTrackr: Unified episode rendering across Dashboard, Show Season View, and Watch History via window.renderEpisodeCard(), hydrated episode overview/air_date/vote_average in enrichTMDBImages(), re-rendered after syncUserRatings(), and fixed duplicated show prefixes in Watch History. Rebuilt www/output.css and bumped www/version.js to v18.41.0-alpha."
    ]
},
    {
    version: "v18.40.1-alpha",
    date: "2026-12-27",
    changes: [
        "In FoodTrackr: Fixed an Uncaught SyntaxError: Unexpected end of input in switchTab() in www/foodtrackr/index.html caused by a missing location.hash assignment and closing brace in the history.pushState else branch.",
        "In FoodTrackr: Upgraded compressImage() to use URL.createObjectURL() (with FileReader fallback), a 10s safety timeout, try/catch canvas guards, GIF/SVG bypass, and sanitized blob.name values, and surfaced a showToast() error when #manual-photo upload fails. Bumped www/version.js to v18.40.1-alpha."
    ]
},
    {
    version: "v18.40.0-alpha",
    date: "2026-12-27",
    changes: [
        "In Suite-Wide: Added mobile-safe client-side compressImage() helpers (canvas downscaling to max 1400px JPEG via URL.createObjectURL with FileReader fallback, 10s safety timeout, and raw Blob + .name for iOS WebKit compatibility) to www/journaltrackr/index.html and www/warrantytrackr/index.html.",
        "In Suite-Wide: Added cacheControl: 'public, max-age=31536000, immutable' to Firebase Storage uploadBytes() / uploadBytesResumable() metadata across FoodTrackr, JournalTrackr, PlantTrackr, RecipeManagr, VehicleManagr, and WarrantyTrackr. Bumped www/version.js to v18.40.0-alpha."
    ]
},
    {
    version: "v18.39.0-alpha",
    date: "2026-12-27",
    changes: [
        "In RecipeManagr: Unified Recipe Details, Cook Mode, and the V2 Flowchart in www/recipemanagr/index.html around explicit step.inputs ingredient IDs as the single source of truth, with section-scoped matching (resolveSectionTargetIngredients()) and quantity-aware disambiguation fallbacks, and updated renderCookStep() to claim matched ingredients on their first step.",
        "In RecipeManagr: Added per-recipe Cook Mode step/scale/unit persistence in localStorage (cookModeProgressByRecipe, saveCookModeProgress(), clearCookModeProgress()), a persistent top-right Cook Mode corner pill (#floating-cook-dock), and Cook Mode Hub modal (#cook-mode-hub-modal, openCookModeHub()).",
        "In RecipeManagr: Redesigned Stage 3 of #add-recipe-form with a wider desktop container, side-by-side Ingredients & Instructions cards, mobile switcher (switchBuilderStage3View()), distinct orange/teal section headers with + Item / + Step buttons, and collapsible Flowchart Inputs.",
        "In RecipeManagr: Fixed buildV2FlowchartHTML() cell-collision overwrites via topological sorting and column-advancing placement (isRangeFree(), occupyRange()), and upgraded #live-flowchart-preview-container with drag-to-pan, 100%/75%/Fit zoom controls, and a live coverage bar (#live-flowchart-coverage-bar). Rebuilt www/output.css and bumped www/version.js to v18.39.0-alpha."
    ]
},
    {
    version: "v18.38.0-alpha",
    date: "2026-12-27",
    changes: [
        "In NoteTrackr: Added a dedicated title input (#note-title) above #note-input in www/notetrackr/index.html persisting across notetrackr_history, draft state, search, copy, Markdown export, TaskTrackr/Loggr pushes, and JSON import/export, plus #note-timestamps (#note-created-at / #note-edited-at) and Created timestamps on Device Notes cards.",
        "In NoteTrackr: Replaced the small header + button with prominent amber + New buttons (#btn-new-note, startNewNoteFromDrawer()), fixed stuck-draft reloads via notetrackr_current_note_id and ensureCurrentNoteSaved(), standardized #btn-save-local to Save & New / Done & New, and added toggleChecklistItem() (Ctrl/Cmd+Shift+X).",
        "In NoteTrackr: Fixed cloud sync gaps for selectColor() and togglePin(), added notetrackr_pending_deletes so offline deletions aren't resurrected, made #save-status visible on mobile, added random suffixes to local_<ms>_<rand> IDs, added pruneEmptyCurrentNote(), added a Gray filter pill, and documented the Device-First architecture in www/notetrackr/README.md. Rebuilt www/output.css and bumped www/version.js to v18.38.0-alpha."
    ]
},
    {
    version: "v18.37.0-alpha",
    date: "2026-12-27",
    changes: [
        "In MoneyManagr: Added a Date & Time (datetime-local) input (#deposit-datetime) with a Now reset button (resetDepositDatetimeNow()) to #deposit-modal, and updated #transaction-details-modal so person IOUs display 'Edit IOU' with editable amount and direction (I Paid / They Paid) that apply the balance delta to the person's pot.",
        "In MoneyManagr: Added a global + IOU button (openGlobalIouModal()) in the IOUs tab header with a Person selector (#deposit-person-picker-wrap), HH:MM timestamps in renderIouActivity() and pot-details-modal history, and Partial Settlements in #iou-settlement-modal (#iou-settle-partial-amount, setIouSettleFullAmount()).",
        "In Service Worker: Hardened the stale-while-revalidate networkFetch background cache write in www/sw.js to await cache.put() inside a try/catch so aborted or content-length-mismatched responses do not leave partial cache entries. Bumped www/version.js to v18.37.0-alpha."
    ]
},
    {
    version: "v18.36.0-alpha",
    date: "2026-12-27",
    changes: [
        "In Suite-Wide: Softened .app-card and .app-modal-panel shadows and removed backdrop-blur-sm and animate-pulse from loader/modal overlays in src/input.css (rebuilt www/output.css), and updated www/shared-nav.js to replace fa-sparkles in the SW update toast, remove backdrop-blur-sm/shadow-2xl from Command Palette and Notifications, and fix header nav/search overlap with the notification bell.",
        "In Hub & Landing: Removed the ticking clock, duplicate Account Settings button, duplicate Command Palette FAB, and repetitive card descriptions in www/index.html; removed decorative blur polygons, pulsing badges, gradient hero text, and 1024px/390px layout overflows in www/landing/index.html.",
        "In Sub-Apps: Replaced decorative sparkle icons and gradient CTA noise across Analyser, Converter, MoneyManagr, PDFTools, PlantTrackr, and VidTrackr; updated Account Settings, TaskTrackr star alignment/z-index, Changelog, and LinkTrackr styling; and restored 19 missing lines in www/changelog-data.js around v9.140.0-alpha–v9.143.0-alpha. Bumped www/version.js to v18.36.0-alpha."
    ]
},
    {
    version: "v18.35.0-alpha",
    date: "2026-12-26",
    changes: [
        "In Palette Generator: Replaced getAuth(app) with initializeAuth(app, { persistence: browserLocalPersistence }) in www/palette/index.html so it shares the same localStorage login token as the rest of the suite.",
        "In Suite-Wide: Standardized initialization order in www/converter/index.html, www/lightmanagr/index.html, www/log/index.html, www/time/index.html, and www/work/index.html so initializeApp() and initializeAuth(..., { persistence: browserLocalPersistence }) run before AppNavigation triggers getAuth(). Bumped www/version.js to v18.35.0-alpha."
    ]
},
    {
    version: "v18.34.0-alpha",
    date: "2026-12-26",
    changes: [
        "In Shared Navigation: Restored keyboard focus rings globally via :focus-visible in www/shared-nav.js, decluttered the shared <header> (removing decorative border-t-4, gradients, animate-pulse on bells, and SW jargon), and moved the /changelog version link inline next to the app title alongside a compact Hide Nav button (#nav-hide-btn) with fixed #nav-restore-btn restoration.",
        "In Hub & Dashboard: Updated www/index.html to use .app-page with overflow-x: hidden, and updated www/dashboard/index.html so <header> wraps cleanly at 1440px and #app-loader hides immediately when unauthenticated.",
        "In Sub-Apps: Fixed the blank 390px mobile load in www/palette/index.html, tightened mobile spacing and 3-column bottom actions in www/notetrackr/index.html, added overflow-x-hidden and min-w-0 flex columns in www/converter/index.html, and rebuilt www/output.css.",
        "In RecipeManagr: Fixed a syntax error in the shopping planner's generate shopping list button handler. Bumped www/version.js to v18.34.0-alpha."
    ]
},
    {
    version: "v18.33.0-alpha",
    date: "2026-12-25",
    changes: [
        "In Suite-Wide Shared Context Menu (/shared-context-menu.js): Extracted TaskTrackr's floating right-click menu as the ecosystem standard via openContextMenu() and closeContextMenu() with full light/dark mode contrast, role='menu'/'menuitem' ARIA semantics, viewport boundary clamping/flipping, Escape/scroll/resize/outside-click dismissal, and arrow-key navigation; migrated TaskTrackr (fixing light-mode contrast and role='menuitem' on dynamically rendered task menus) and RouteTrackr (replacing the Leaflet L.popup() map menu); and added right-click context menus to LinkTrackr bookmark cards/rows (handleLinkContextMenu(): Open, Copy URL, Edit, Move to Folder, Send to TaskTrackr, Status, Restore, Delete) and sidebar folders (handleFolderContextMenu(): Pin/Unpin, Rename, Set Icon, Delete).",
        "In Suite-Wide Shared Bulk Action Bar (/shared-bulk-bar.js): Created a unified, light/dark-adaptive, mobile-safe floating bottom bulk bar via showBulkBar() and hideBulkBar() featuring horizontal icon+label action pills (with a vertical layout fallback for dense toolbars like TaskTrackr), smooth slide-up/down transitions, Escape-key clearing, and horizontal scroll safety on narrow screens; migrated all 9 bulk-enabled apps—TaskTrackr, FoodTrackr, LinkTrackr, BookTrackr, PlantTrackr, RecipeManagr, HydrationTrackr, Analyser, and MoneyManagr (both Ledger and Inbox bulk flows)—registered both shared modules in www/sw.js (v2.1.2), rebuilt www/output.css, and bumped www/version.js to v18.33.0-alpha."
    ]
},
    {
    version: "v18.32.0-alpha",
    date: "2026-12-25",
    changes: [
        "In HealthManagr (Grooming Summary & Extended 12-Month Audit): Extended the grooming_logs listener cutoff in www/healthmanagr/index.html from 3 months to 12 months and added a persistent users/{uid}/settings/grooming_latest summary document (appState.groomingLatest, syncGroomingLatestForType(), getLatestGroomingDate()) updated on every log, edit, delete, and undo alongside the historical grooming_logs audit, with automatic one-time limit(1) backfilling for older records so Dashboard Grooming Status (getDaysSince()) and Grooming tab cards always show accurate last-logged dates even beyond 12 months.",
        "In Suite-Wide iPadOS PWA Keyboard Fix: Enforced -webkit-user-select: text !important, user-select: text !important, and -webkit-touch-callout: default !important on input, select, textarea, and [contenteditable='true'] across www/shared-nav.js and src/input.css (rebuilt www/output.css), and added initIosPwaKeyboardFix() in www/shared-nav.js to synchronously call focus() on non-scroll touchend taps on iPadOS/iOS so standalone PWAs reliably raise the virtual keyboard.",
        "In Account Settings (Updated Credits & Footer): Updated the Project Credits & External Services tab in www/account/index.html to include Philips Hue, Dreo, Perenual, Growstuff, CoinGecko, Yahoo Finance, Financial Times, Google Calendar & Gmail, Overpass & Nominatim, QRServer, Marked, DOMPurify, JsBarcode, html2pdf.js, js-yaml, vanilla-jsoneditor, date-fns, CryptoJS, Twemoji, Bootstrap Icons, Remix Icon, and Boxicons, and removed the author name from the 'Built with' footer. Bumped www/version.js to v18.32.0-alpha."
    ]
},
    {
    version: "v18.31.0-alpha",
    date: "2026-12-25",
    changes: [
        "In Loggr (Viewport-Adaptive Desktop Sizing, Scrollbar Fallback & Top Header Gap Fix): Updated www/log/index.html so desktop viewports (>= 1024px) adapt fluidly with clamp(..., dvh/vw, ...) sizing across Quick Log buttons, icons, inputs, and spacing, switched Quick Log to 2 columns at lg: (>= 1024px), and added adaptLoggrDesktopViewport() (via resize, ResizeObserver, toggle, and MutationObserver) to proportionally shrink #loggr-desktop-grid down to 0.68 zoom when needed to fit shorter laptop/desktop screens; removed the clipping lg:max-h-full flex constraint on #pane-quick-log and kept overflow-y-auto on #loggr-desktop-grid so a vertical scrollbar still appears if content exceeds the viewport; kept #pane-session at natural height (lg:items-start, lg:max-h-[45vh]) so the right column doesn't stretch unnecessarily when empty; and cleaned up stray NBSP characters in <style> so header { margin-bottom: 0 !important; } eliminates the 32px md:mb-8 top gap. Rebuilt www/output.css.",
        "In FoodTrackr (OpenFoodFacts Search Reliability, Double-Click Race Fix & Fuzzy/Relevance Matching): Fixed the double-click search race condition in www/foodtrackr/index.html by hoisting searchTimeout, clearing pending live-search timers inside searchFood() and #search-btn clicks, increasing auto-search debounce to 750ms, and guarding isFetching in finally with controller identity; added fetchOpenFoodFactsProducts() and fetchWithTimeoutAndRetry() to query https://search.openfoodfacts.org/search first (with progressive ~75% / per-token getRelaxedQueries() fallbacks for typos) before falling back to world.openfoodfacts.org/cgi/search.pl (without sort_by=unique_scans_n on text queries and with 503/429 circuit-breaking); added scoreProductMatch() with Dice bigram similarity and isOneEditAway() typo scoring to rank results by title/brand relevance in renderSearchResults(); added a local favoriteFoods fallback when OpenFoodFacts returns 503; and wired the helper into meal-builder ingredient autocomplete and composite meal search. Bumped www/version.js to v18.31.0-alpha."
    ]
},
    {
    version: "v18.30.0-alpha",
    date: "2026-12-25",
    changes: [
        "In MoneyManagr (Platform Fund Modal Redesign, Data Validation & Missing Fields Review, Fractional Min-Order UX & API Lookup Polish): Redesigned #fund-modal in www/moneymanagr/index.html into a wide two-column workspace (max-width: 56rem, grid-cols-1 md:grid-cols-2) with a pinned header (including the Passive / Non-Active toggle) and pinned Save/Cancel footer, replacing the redundant read-only Platform/Wrapper inputs with hidden fields and rebuilding www/output.css; added syncFundMinOrderUI() so Min Order Amt is visually crossed out and badged 'N/A (Any amt)' when fractional buying is active with no minimum order (while clarifying when a platform minimum still applies) and displayed 'Min £X' in renderFunds(); built the Fund Data Validation & Missing Fields modal (#fund-validation-modal, #funds-validation-btn, analyzeFundValidation(), openFundValidationModal(), renderFundValidationModal()) with 'By Missing Data Type' and 'By Fund' views, scope/severity filters, clickable row-level warning pills in renderFunds(), and 1-click Fix / Jump buttons that focus the target field in #fund-modal; upgraded #ticker-lookup-modal (Confirm API Details) with a summary strip and Match ✓ / Differs / New / Not in API status badges (resolving 'auto' buying rules explicitly as 'auto → fractional/whole'); updated getFundAuditPreviousMonthly() so prior audit entries only count when non-zero and different from the current monthly amount; restored the truncated window.renderTopMerchants() function that caused a SyntaxError at line 7114; and expanded OCF extraction in functions/index.js (fetchFtOcfFromTearsheet(), fetchFtTearsheetQuote(), fetchYahooFundExtras(), resolveQuote()) to support broader OCF/expense-ratio labels and ISIN-based FT tearsheet fallbacks. Bumped www/version.js to v18.30.0-alpha."
    ]
},
    {
    version: "v18.29.0-alpha",
    date: "2026-12-25",
    changes: [
        "In LinkTrackr (Card UX, Multi-Selection, Drag Ghost Target Pill, Top-Bar Filters, Path Navigation & Render Performance): Redesigned Library and List cards in www/linktrackr/index.html (renderLinkCard()) so cards are always draggable, clicking anywhere on a card selects it (handleLinkCardClick() with Ctrl/Cmd toggle, Shift+click range selection via applySelectionRange(), Ctrl/Cmd+A select all, and Escape to clear), and footer actions clearly show 'Copy URL', 'To TaskTrackr' (with tooltip explaining it creates a 'Read: ...' task in TaskTrackr Inbox and marks the link Reading), 'In TaskTrackr' badges, and a prominent 'Open' button; fixed #drag-ghost-target visibility and wrapping so dragging bookmarks or folders displays a cursor-aligned ghost with a full-name 'Moving into <folder>' green pill and flicker-free drop highlighting (activeDropEl); removed truncation on folder names across Collections, Pinned Folders, Recent Folders, and main-pane Subfolder cards so long folder titles display in full; upgraded the Collections tree with vertical guide lines, aligned expand/collapse chevrons, level contrast, and floating hover action overlays that don't shift row layout; moved smart filters from the sidebar into a compact single-line top-bar pill strip (#smart-views-list: Favs, Highlights, Notes, Links, Articles, Images, Videos, Untagged, Dupes, Broken, Tasks) above the view controls and full-width Back / Forward / Up + Breadcrumbs path bar (#nav-back-btn, #nav-forward-btn, #nav-up-btn with viewHistory, Alt+Arrow shortcuts, and drop-to-parent on Up); added a Recent Folders sidebar strip (#recent-folders-section, recordRecentFolder(), renderRecentFolders()), tree controls next to Collections (Locate #tree-locate-btn, Expand All #tree-expand-all-btn, Collapse All #tree-collapse-all-btn), a clickable Breadcrumb Sibling Switcher (#breadcrumb-sibling-menu, toggleBreadcrumbSiblings()) on › separators, and a collapsible Subfolders section (#subfolder-cards-wrap, toggleSubfoldersCollapse()); and reduced redundant redraws via requestAnimationFrame-coalesced scheduleRender(), inactive-tab dirty tracking, 90ms debounced search, and cached-rect marquee selection. Bumped www/version.js to v18.29.0-alpha."
    ]
},
    {
    version: "v18.28.0-alpha",
    date: "2026-12-25",
    changes: [
        "In RecipeManagr (Kitchen Timers Hub, Loud Alarm Audio & Seamless Multi-Recipe Workflow): Overhauled window.timerManager in www/recipemanagr/index.html and replaced the stacked timer pills with a single compact, clickable floating pill (#floating-timer-dock, shown whenever at least one timer is active) plus a 1-tap Silence button when ringing; clicking the pill opens the Kitchen Timers hub (#timer-hub-modal) displaying all running, paused, and finished timers with the full step instruction text, step number/section, a clickable recipe link (goToRecipe()) that jumps straight back to the recipe, Pause/Resume, +1m, Restart, per-timer Sound On/Off, global mute (#timer-hub-mute-btn), Test alarm button, and + Quick timer presets (1m, 3m, 5m, 10m, 15m, Custom); upgraded playTimerSound() / playBeep() in www/recipemanagr/index.html and www/recipemanagr/kitchen-tools.js to a loud 4-pulse square/triangle kitchen alarm (1760–2349 Hz) routed through a DynamicsCompressorNode with mobile AudioContext unlocking on start and 2.5s repeat alerts; wired Recipe Detail, Cook Mode, and Roast Calculator timers to attachButton() so live countdowns re-sync when reopening recipes or switching steps; added a persistent 'Open:' recipes quick-switcher bar (#open-recipes-bar, renderOpenRecipesBar()) backed by localStorage so open recipes stay 1 tap away outside the modal, a '+ Add Tab' button in the recipe modal tab bar, a Cook Mode recipe switcher (#cook-recipe-switcher) for flipping between open recipes mid-cook, and tap-to-check-off step numbers (.step-check-btn) in Recipe Detail view. Bumped www/version.js to v18.28.0-alpha."
    ]
},
    {
    version: "v18.27.0-alpha",
    date: "2026-12-25",
    changes: [
        "In RecipeManagr (iPad Startup Performance & Upgraded Linked Recipes Selector/Visuals): Improved initial load speed on older iPads by lazy-loading kitchen-tools.js?v=5 on demand when switching to the Tools tab instead of blocking startup, deferring secondary startup fetches (loadBooks(), loadAppliances(), loadMealPlan()) by 150ms so the recipe grid paints first, guarding syncPublicRecipeMirror() in loadRecipes() with a per-user localStorage flag to stop firing Firestore writes on every page load, and removing GPU-heavy backdrop-blur classes on the form footer and cook mode overlays; replaced the flat multi-select #linked-recipes-select in #add-recipe-form with a searchable, touch-friendly picker (#linked-recipes-chips, #linked-recipes-search, #linked-recipes-options) featuring selected chips, thumbnails, metadata, and one-tap Link/Linked toggles while keeping #linked-recipes-select synced; and upgraded showRecipeDetailsModal() / renderLinkedRecipes() with a prominent #modal-linked-recipes-strip and visual cards (#modal-linked-cards) displaying thumbnails, cook time, category/cuisine, rating, bidirectional backlinks (Ref badge), and inline quick-link/unlink controls. Rebuilt www/output.css and bumped www/version.js to v18.27.0-alpha."
    ]
},
    {
    version: "v18.26.0-alpha",
    date: "2026-12-25",
    changes: [
        "In LinkTrackr (Hierarchical Folder Picker, Static Desktop Shell, Live Dual Counts & Drag/Rename QoL): Replaced the flat select folder dropdowns across the Add/Edit Link modal (#field-collection-btn), floating Bulk Action Bar (#bulk-move-btn), and Triage cards with a reusable Google Drive / Canva-style hierarchical folder picker modal (#folder-picker-modal, openFolderPicker()) featuring nested indentation with vertical guide lines, folder icons/colours/covers, expand/collapse chevrons, Expand All / Collapse All controls, auto-expanded ancestor paths for the current selection, a Pinned quick-pick section, and instant search filtering; locked the desktop (>= 1024px) layout to 100dvh flex-column with zero outer viewport scrollbar so the Top Sync & Action Bar and Breadcrumbs + View Controls stay static while #library-sidebar, #library-scroll-area, and #tab-content-inbox scroll independently; updated folder rows, pinned folders, All bookmarks, subfolder cards, #library-result-count, and folder picker rows to always display both live folder and item counts (getSubfolderCount(), getFolderItemCount() from linksCache, formatDualCountCompact()) so local moves/deletes update counts immediately; smoothed bookmark drag-and-drop by removing the competing document drag listener, positioning #drag-ghost-live with GPU-composited translate3d() via requestAnimationFrame, and ignoring child-element dragleave events on folder drop targets; and fixed renameFolder() and renameTagGlobal() appPrompt() arguments so existing folder and tag names pre-populate in the rename input. Rebuilt www/output.css and bumped www/version.js to v18.26.0-alpha."
    ]
},
    {
    version: "v18.25.0-alpha",
    date: "2026-12-24",
    changes: [
        "In TaskTrackr (Active Card Highlight, Unified Side-Pane & Modal Styling, Inline Editing, Nav Search & Unified Shortcuts): Added .card.active-in-pane styling (primary border, focus ring, light/dark tint, and a 4px left accent bar) wired into renderTaskCard(), openSidePane(), and closeSidePane() so the task currently open in the right details pane is unmistakably highlighted in the middle list (for both native tasks and synced Google Calendar events); redesigned #side-pane and .side-pane-desktop to match #project-sidebar (bg-white dark:bg-[#1f2937], lg:rounded-2xl, lg:border border-gray-200 dark:border-gray-700, lg:shadow-2xl, h-[57px] header, grouped properties card, light/dark tag pills, and matching footer buttons) and updated #pomo-widget and #review-modal controls for consistent light/dark theming; added inline due date/time editing (toggleSidePaneDateEditor(), saveSidePaneDate()), inline tag adding/removing (renderSidePaneTags(), addSidePaneTag(), removeSidePaneTag()), and an inline side-pane subtask input (addSidePaneSubtask()) in #side-pane; upgraded the existing #nav-search-input & handleSearch() (single 120ms debounce, window._suppressCardFade, Escape-to-clear, Ctrl/Cmd+K focus shortcut, and tag matching alongside title/notes in getFilteredTasks()); and consolidated the three document keydown listeners into one unified shortcut dispatcher with smooth scrollIntoView({ block: 'nearest' }) and desktop side-pane syncing on J/K navigation (plus Enter to open). Rebuilt www/output.css and bumped www/version.js to v18.25.0-alpha."
    ]
},
    {
    version: "v18.24.0-alpha",
    date: "2026-12-24",
    changes: [
        "In MoneyManagr (Platform Fund Filters & Sorting, Default Auto-Sum & OCF/Audit Sync Fixes): Replaced the standalone Platform Fund Breakdowns checkbox toggles in www/moneymanagr/index.html with compact inline filter dropdowns (!w-auto) for Monthly (#funds-filter-monthly: Active, All incl. 0/mo, 0/mo Only), Mode (#funds-filter-passive: Active & Passive/MOT, Active Only, Passive/MOT Only), Cash (#funds-filter-cash: Include Cash, Exclude Cash, Cash Only), Asset Class (#funds-filter-class), DD & Alerts (#funds-filter-dd), and Pot (#funds-filter-pot), plus a Reset Filters button (resetFundsFilters()) and expanded sorting options (including OCF %); made auto-sum monthly from Funds (#alloc-auto-sum-funds) enabled by default for new allocation pots and disabled manual toggling in #allocation-modal (while keeping payment inputs editable for pots without linked funds); added a re-entrancy guard in applyCheckedLivePrices() to prevent duplicate audit log entries on double-click, and updated syncFundLivePrices() and applyCheckedLivePrices() to sync and audit ongoing charge (ocfPct -> ocf) updates alongside live unit prices.",
        "In MoneyManagr (Sandboxed IOUs Revamp, Blue '=' Settle Flow, Retrospective Settlement Editing & Hash Routing): Separated People (IOUs) from regular transaction assignment dropdowns (getGroupedPotsHTML() defaults to financial accounts only, and IOU logs only list People), fixed the Inbox spend IOU sign bug (-amtAbs), filtered out already-settled items and settlement records from openInvoiceModal(), and added a 3-step 'How IOUs Work' guide banner plus a direct 'Bundle & Settle' header button and person selector (#invoice-person-select); added a prominent blue '=' settle button on unsettled IOU rows in renderIouActivity() and openPotDetails(), Unsettled/Settled filter chips, and #iou-settlement-modal (openIouSettlementModal(), saveIouSettlement(), unsettleIouLog()) to mark payments settled or retrospectively change settlement type (defaulting to Sandboxed Cash/External, with explicit warnings when selecting a Bank Transfer that feeds into Transactions); added URL hash routing (#accounts, #planner, #ious, #tools, #inbox) in initNav(), switchTab(), and setTransactionsSubView(); and restored missing renderTopMerchants() / renderCategoryTrends() / GOAL_CAT_META / ASSET_CLASS_META / getLinkedPot() definitions. Bumped www/version.js to v18.24.0-alpha."
    ]
},
    {
    version: "v18.23.0-alpha",
    date: "2026-12-23",
    changes: [
        "In Loggr (Responsive Desktop Grid, Natural-Height Columns & Mobile Scroll Padding Fix): Removed lg:overflow-hidden and flex-height constraints on #pane-quick-log in www/log/index.html so shorter laptop/desktop viewports scroll cleanly without clipping Quick Log items; kept Quick Log as a single vertical column below 1280px (< xl:) and switched >= 1280px (xl:) to two balanced natural-height flex columns (contents xl:flex xl:flex-col xl:gap-y-3—Mood, Sleep Quality, Screen Time, Total Tasks Remaining on the left; Retainers worn, Productivity, Activity @ Location, Energy, Socialness on the right) with Recent Activity Combos full-width below; added flex-wrap and min-width: 0 on .quick-log-buttons and .quick-log-inputs to prevent horizontal overflow; removed duplicate pb-24 / pb-4 bottom padding that stacked on top of www/shared-nav.js's mobile body padding; rebuilt www/output.css; and bumped www/version.js to v18.23.0-alpha."
    ]
},
    {
    version: "v18.22.0-alpha",
    date: "2026-12-23",
    changes: [
        "New App — LinkTrackr with Full Raindrop.io OAuth2 & Two-Way Sync: Built www/linktrackr/index.html (with manifest.json and app icons) and registered LinkTrackr in www/index.html, www/shared-nav.js, and www/account/index.html (Integrations & Credits); added Firebase Cloud Functions in functions/index.js (raindropTokenExchange, syncRaindrop, raindropAction, disconnectRaindrop) using per-user OAuth2 tokens in users/{uid}/services/raindrop with automatic token refresh, incremental sync, Trash (-99) syncing, Raindrop user profile display, folder cover/icon syncing (col.cover & col.sort), broken-link flags, highlights, extra media/files, and two-way bookmark/folder/tag mutations.",
        "LinkTrackr UX — Nested Folder Tree, Visual Navigation, Triage & Multi-Drag: Made Library the default pane with a 310px collapsible nested folder tree (hiding hover action icons until hovered so folder names aren't truncated) and mobile 'Folders & Filters' drawer toggle, pinned folders, breadcrumb navigation, and visual subfolder cards, a 'This folder only' / 'Subfolders: On' toggle, Grid vs. Compact List view toggle, native Raindrop sidebar filters (All bookmarks, Unsorted, Trash, Favorites, Highlights, Notes, Links, Articles, Images, Videos, Without tags, Duplicates, Broken links, In TaskTrackr), global tag rename/delete, folder create/rename/delete/colour & icon picker modal, 1-click Copy URL, clear folder path badges + Added/Updated timestamps on cards and edit modals, an Unsorted Triage tab with 1-click folder assignment and Send to TaskTrackr, marquee lasso drag-select, a floating bottom bulk action bar (Move to folder, Add tags, Favorite, Delete), a 100%-opacity fanned multi-bookmark drag ghost with thumbnails, and a first-time onboarding empty state; bumped www/version.js to v18.22.0-alpha."
    ]
},
    {
    version: "v18.21.0-alpha",
    date: "2026-12-23",
    changes: [
        "In RecipeManagr (Would Make Again, Log Cook Modal & Timeline Page Upgrades): Added a 'Would make again' checkbox (#recipe-would-make-again) in Stage 1 of #add-recipe-form in www/recipemanagr/index.html, wired into saveRecipe() (wouldMakeAgain), resetForm(), and populateFormForEdit(), with a 'Make Again' badge and 'Public' badge on grid/list cards, a one-click #modal-would-make-again-btn toggle pill in showRecipeDetailsModal(), a 'Make Again' quick-filter chip and #filter-make-again-toggle checkbox; upgraded the Log Cook modal (showHistoryModal()) with #history-would-make-again syncing, a #history-stats-bar summary (cooks count, avg rating, last cooked), #history-remove-image-btn to clear existing photos when editing, tap-friendly edit/delete buttons on touch devices, and timelineCache invalidation; and rebuilt #timeline-tab-panel (renderTimeline(), renderTimelineStats(), renderTimelineItems()) with summary stat cards (#timeline-stats), Refresh (#timeline-refresh-btn), search (#timeline-search), year/rating/photos/make-again filters, per-year cook counts, Make Again badges, and quick View Recipe / Cook Logs actions.",
        "In FoodTrackr (Unified Copy from Another Day Modal, Save as Meal & Segmented Log Sub-Tabs): Merged 'Repeat Prev Day' (#repeat-yesterday-btn) and 'Copy' (#copy-yesterday-btn) in www/foodtrackr/index.html into a single 'Copy from Day' button opening the redesigned 'Copy from Another Day' modal (#copy-history-modal) with From presets (Prev Day, 2 Days Ago, Last Week, and local-timezone-safe date picker via parseDateInputLocal()), an Into destination date picker (#copy-target-date-picker) defaulting to currentDashboardDate, a duplicate-day warning banner (#copy-existing-warning) with a 'Replace existing items on this day' option (#copy-replace-existing), live item/calorie/macro summary (#copy-selection-summary), item name filter (#copy-history-search), Select All / Deselect All (#copy-select-all-btn), indeterminate section checkboxes (renderGroupedCopyList()), opt-in OpenFoodFacts nutrition syncing (#copy-sync-api), and a 'Save as Meal' action (#copy-save-meal-btn) to turn copied items into a reusable My Meal; and fixed the .sub-tab-nav.sub-tab-button CSS selector typo (to .sub-tab-nav .sub-tab-button), styled .sub-tab-nav as a segmented pill bar with proper icon/label alignment and active states, and added live count badges (.subtab-count-badge, updateSubTabBadges()) for My Meals, Favourite Foods, RecipeManagr, and Leftovers. Bumped www/version.js to v18.21.0-alpha."
    ]
},
    {
    version: "v18.20.0-alpha",
    date: "2026-12-23",
    changes: [
        "In MoneyManagr (3-App Separation: Transactions, Planner & IOUs + Integrated Review Inbox): Separated MoneyManagr into distinct sandboxed app views in www/moneymanagr/index.html (initNav() tabs: Transactions, Planner, IOUs, Tools) so personal financial logs and person IOUs are no longer intertwined; moved People (IOUs) and Split Bill into a dedicated #tab-content-ious view with Owed to You (#total-owed-to-me), You Owe (#total-i-owe), Net IOU Balance (#iou-net-balance), #pots-list, and #iou-activity-list (renderIouActivity(), setIouFilter(), #iou-person-filter, #iou-search); added isPersonPotId() to exclude person IOU pots/logs from Transactions Net Balance, Month In/Out/Saved, Spent This Week (updateWeeklyTracker()), Monthly Budgets (renderBudgetProgress()), Recent Activity (renderActivity()), Quick Log (openQuickTxModal()), account filters (populateActivityFilters()), and Tools analytics charts (updateBreakdownChart(), updateCashflowChart(), updateNetWorthChart(), renderTopMerchants(), renderCategoryTrends()); moved Review Inbox inside #tab-content-accounts as an Activity | Review Inbox sub-view toggle (#tx-subtab-activity, #tx-subtab-inbox, #tx-inbox-badge, setTransactionsSubView()) and removed the redundant #pending-imports-card banner; added matching Sandboxed • Independent of ... header banners across Transactions, Planner, and IOUs; and updated openPotDetails() to query moneyLogs directly via getDocs() + where('potId', '==', pot.id) so older IOU history always loads with clear They owe you / They paid labels and empty-history guidance.",
        "In MoneyManagr (Passive / Non-Active Funds, Planner Flow Reorganisation & Simulator Move): Added a Passive / Non-Active (Not Investing) toggle (#fund-passive) in #fund-modal (saved as isPassive and audited in saveFund()) that excludes passive funds from missing DD audit warnings in renderAuditHealthCheck(), zeroes idle/excess calculations in computeFundWasteMetrics(), excludes them from active monthly pot syncing (autoSyncPotMonthlyFromFunds()) and DD counts (renderFunds()), and displays a Passive badge; moved the Compound Growth & FIRE Simulator (#tools-compound-sim) from Planner into #tab-content-tools (wired to switchTab('tools') and openGrowthSimulatorTool()), folded Salary Flow into 2. Pots & Flow (alloc) for a cleaner 5-step Planner flow, clarified Planner Audit Log labels across Planner, #audit-modal, and Tools, and restored the missing renderPlannerScenarios() closing brace and renderHoldingsAndAllocation() header in www/moneymanagr/index.html; bumped www/version.js to v18.20.0-alpha."
    ]
},
    {
    version: "v18.19.0-alpha",
    date: "2026-12-22",
    changes: [
        "In iPadOS PWA Keyboard & Cross-Device Google Sign-In (Safari WebApp Keyboard Fix & Popup-First Auth Flow): Replaced position: fixed; inset: 0; on body in www/log/index.html with height: 100dvh; width: 100%; so iPadOS standalone PWAs properly present and resize for the virtual keyboard on login; added -webkit-user-select: text, user-select: text, and touch-action: manipulation to form inputs across www/log/index.html and www/shared-nav.js; updated login inputs in www/log/index.html and www/index.html with proper type=\"email\", inputmode=\"email\", autocomplete, autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\", and enterkeyhint attributes (plus scrollable #auth-container and 100dvh sizing); and updated Google Sign-In in www/index.html to use signInWithPopup first across Desktop PWAs, Android, and mobile browsers (bypassing cross-domain 3rd-party cookie/ITP blocking on lifeblogging.app and localhost), reserving signInWithRedirect for iOS/iPadOS standalone PWAs and popup fallbacks, adding a 60s popup timeout, an explicit auth/unauthorized-domain error message, and sessionStorage redirect-pending detection.",
        "In Loggr Desktop Viewport & Mobile Responsiveness (2-Column Desktop Grid & Thin-Phone Button Wrapping): Updated www/log/index.html (and rebuilt www/output.css) with a 12-column desktop layout (lg:max-w-[1400px], lg:grid-cols-12) placing #pane-quick-log in a 2-column grid on the left (lg:col-span-8) and #pane-manual-log, #unsynced-log-section, and #pane-session stacked on the right (lg:col-span-4) with natural content sizing (lg:max-h-full, lg:items-start) and single-line desktop buttons; preserved mobile card order via contents + order-* with shrink-0 and gap-4 so cards never squish or collapse spacing; and added flex-wrap, min-width: 0, and clamp(11px, 3.2vw, 14px) font sizing to .quick-log-buttons on mobile so 5-button rows (Sleep Quality, Socialness) fit cleanly on narrow phones.",
        "In Desktop PWA Startup & Responsiveness (Pre-Cached Apps, 0ms Loggr Boot & Snappier TaskTrackr Cards): Added /log/, /log/index.html, /tasktrackr/, /tasktrackr/index.html, and firebase-firestore.js to urlsToCache in www/sw.js for instant local Service Worker cache hits; added 0ms instant-boot reveal in www/log/index.html based on cached firebase:authUser in localStorage before onAuthStateChanged resolves; replaced body { transition: 0.3s; } and .card { transition: all 0.2s; } in www/tasktrackr/index.html with targeted 0.12s transform/box-shadow/border-color transitions; and bumped www/version.js to v18.19.0-alpha."
    ]
},
    {
    version: "v18.18.0-alpha",
    date: "2026-12-22",
    changes: [
        "In MoneyManagr (Sortable & Filterable Funds Table, Sticky Actions & Schedule Polish): Upgraded renderFunds() in www/moneymanagr/index.html with clickable column headers (setFundsSort(), sortTh()) and a synced sort dropdown (#funds-sort-select), a live search bar (#funds-search) filtering by fund name, ticker, ISIN, notes, type, or pot, and a Grouped vs. Unified Table toggle (setFundsViewMode(), #funds-view-grouped, #funds-view-table) with a totals footer row; shortened table headers (Price, Prev, Current, Excess, Schedule, DD?, Actions) and pinned the Actions column (sticky right-0) so edit, audit, and delete buttons stay visible without horizontal scrolling; collapsed redundant schedule frequency prefixes (e.g. Monthly (on the 28th)); and fixed the individual fund audit button (openFundAuditById()) and raised the moneyAuditLogs listener cap from 200 to 2,000.",
        "In MoneyManagr (SIPP Asset Class Separation, Whole-Share ETF Standardisation & Crypto Live Prices): Removed Pension (Wrapper) from #fund-class and updated inferAssetClassFromType() and inferFundAssetClass() so SIPP/pension funds resolve to their underlying asset class (Equities, Bonds, Multi-Asset, etc.); added isWholeShareEtfFund() (covering VFEG, V3AB, VUAG, VWRP, VMID, VHVG, VAGS, etc.) and a Standardise Labels banner (#funds-cleanup-banner, fixLegacyFundLabels()) with a scrollable checkbox review modal (askConfirmList()) to batch-update legacy labels in Firestore; and added resolveCryptoQuoteKey() and a CoinGecko fallback in syncFundLivePrices() (plus bare crypto symbol resolution in functions/index.js) so Bitcoin and other crypto holdings pull live prices.",
        "In MoneyManagr (API Data Protection, Audit-Derived Prev/mo Prompts & Complete Planner Audit Logging): Locked API-pulled fields in #fund-modal (Fund Name, Type, Asset Class, ISIN, OCF %, Live Unit Price, Buying Rule, and Fractional/Min. Amounts) behind an explicit 'Manually overwrite API data' checkbox (#fund-api-manual-override, setFundApiLockState(), toggleFundApiLock()) so live API data cannot be accidentally overwritten; added getFundAuditPreviousMonthly(), #fund-prev-audit-prompt, #funds-auto-audit-banner, switchFundPrevToAuto(), and switchAllManualPrevToAuto() to detect audit-logged previous monthly values and prompt users (with clear £0 no-prior-history warnings) before switching from manual overrides; and ensured every planner mutation logs to moneyAuditLogs via logPlannerAudit()—including applyCheckedLivePrices(), fixLegacyFundLabels(), switchFundPrevToAuto(), switchAllManualPrevToAuto(), autoSyncPotFromHoldings(), savePlannerScenario(), deletePlannerScenario(), saveWeekMonthMode(), saveProposedAssetPct(), and saveProposedAllocations(). Bumped version.js to v18.18.0-alpha."
    ]
},
    {
    version: "v18.17.0-alpha",
    date: "2026-12-21",
    changes: [
        "In Suite-Wide iOS/iPadOS PWA Naming & Per-App Manifests (Proper App Titles, Standalone Metadata & Independent PWA Installs): Added apple-mobile-web-app-title, application-name, apple-mobile-web-app-capable, mobile-web-app-capable, and apple-mobile-web-app-status-bar-style meta tags across all 33 app pages in www/ (e.g., VidTrackr, TaskTrackr, Lifeblog) so iPadOS/iOS Home Screen WebClips and external app-switch return breadcrumbs (such as returning from Stremio to VidTrackr) display the proper app name instead of Untitled; and added per-app manifest.json files across all 27 sub-apps (matching www/tasktrackr/manifest.json) with each app's own name, short_name, start_url, scope, and theme_color so individual apps can also be installed standalone on Android and desktop.",
        "In Main App Icon, Per-App Icons & Hub Branding (Landing Page Gradient Chart Icon & Unique App Icons): Replaced www/icons/icon-192x192.png and www/icons/icon-512x512.png with the soft-edged blue-to-indigo gradient chart-line icon used on the Lifeblogging landing page, added www/icons/icon-512x512-maskable.png and www/icons/apple-touch-icon.png (180x180), generated unique soft-edged, maskable, and apple-touch-icon PNGs inside all 28 sub-app folders using each app's own icon and signature colour gradient (updating each app's manifest.json and apple-touch-icon link, plus fixing broken favicon links in www/palette/index.html, www/routetrackr/index.html, and www/vehiclemanagr/index.html), updated the Hub favicon in www/index.html, pre-cached the new main icons in www/sw.js, and bumped www/version.js to v18.17.0-alpha."
    ]
},
    {
    version: "v18.16.0-alpha",
    date: "2026-12-21",
    changes: [
        "In Service Worker, Caching & Firebase Hosting (Instant Stale-While-Revalidate HTML, Versioned SW & Cache-Control Headers): Switched HTML document navigation in www/sw.js from Network-First (with a 2.5s timeout) to Stale-While-Revalidate so cached sub-apps render immediately and update in the background; updated initServiceWorker() in www/shared-nav.js to register /sw.js?v=${APP_VERSION} so CACHE_NAME bumps automatically across releases; removed redundant/broken Service Worker registration blocks in www/dashboard/index.html, www/notetrackr/index.html, and www/index.html; updated urlsToCache to pre-cache /dashboard/ instead of /mediaoptimiser/ and dropped the redundant fa-solid-900.ttf pre-cache; skipped { cache: 'no-cache' } for /icons/, /favicons/, and ?v= assets in www/sw.js; and added hosting.headers in firebase.json (no-cache for /sw.js and **/*.html, immutable 1-year caching for /icons/** and /favicons/**).",
        "In Suite-Wide CSS, Icon Loading & Head Cleanup (Smaller output.css, Deferred Icon Packs & Syntax Fixes): Removed the legacy TAILWIND_SAFELIST_HACK string from www/shared-nav.js and trimmed unused gray permutations from tailwind.config.js, shrinking rebuilt www/output.css from 395.8 KB to 384.1 KB; kept Phosphor Icons, Bootstrap Icons, RemixIcon, Boxicons, and FontAwesome JS in www/icongenerator/index.html (and Phosphor Icons in www/podtrackr/index.html) while making icon stylesheets non-blocking and deferring their scripts; fixed the xintegrity attribute typo in www/analyser/index.html, nested <noscript> tags in www/index.html, and leftover broken <script>); blocks across 14 sub-apps.",
        "In Script Loading & CDN Caching (Deferred External Scripts & Pinned Chart.js): Added defer to 20 render-blocking third-party <script> tags across 12 apps (account, analyser, booktrackr, converter, dashboard, healthmanagr, labelgenerator, pdftools, planttrackr, podtrackr, routetrackr, and work), and pinned Chart.js (chart.js@4.4.7) and chartjs-adapter-date-fns (chartjs-adapter-date-fns@3.0.0) across all 13 apps that use them for immutable CDN caching; bumped version.js to v18.16.0-alpha."
    ]
},
    {
    version: "v18.15.0-alpha",
    date: "2026-12-20",
    changes: [
        "In RecipeManagr & Public Profile (Direct Public #recipe/{id} Links, Standalone Guest View, Desktop Full-Width & Public Profile Upgrades): Added publicRecipes/{recipeId} mirroring (syncPublicRecipeMirror()) on recipe save, load, share, and delete alongside fetchPublicRecipeById() (with ?profile={uid} and collectionGroup fallback) so any public recipe can be shared and opened directly via /recipemanagr/#recipe/{id}; updated handleNotificationAuth() in www/shared-nav.js and onAuthStateChanged() in www/recipemanagr/index.html so unauthenticated/guest visitors are not redirected to the Hub login page when opening a public recipe link; added a clean standalone public view (body.public-standalone-mode, setStandalonePublicView()) that hides the background app shell/tabs for guest visitors while showing Public Recipe, optional Back to Profile, and Sign In controls; added a persistent Desktop Full-Screen Width toggle (#modal-fullscreen-btn, applyRecipeModalFullscreen()) in #recipe-detail-modal; upgraded www/public/index.html with a Share Profile button, user bio display, collection count badges and jump pills, clickable Garden/Pets detail modals (#public-item-modal), richer cover-image recipe cards with live search (#public-recipe-search) linking straight into the full interactive RecipeManagr public view, and removal of the legacy #public-recipe-modal; and bumped sw.js to v2.1.1 and version.js to v18.15.0-alpha."
    ]
},
    {
    version: "v18.14.0-alpha",
    date: "2026-12-19",
    changes: [
        "In MoneyManagr (Platform Funds Table, Live Refresh Timestamps & Cash Drag Alerts): Fixed the unclosed group-header containers in renderFunds(), wrapped each pot table in overflow-x-auto with tabular-nums alignment, and added per-pot Current/mo totals and DD counts (X/Y DD); updated computeFundWasteMetrics() and renderFunds() to flag funds whose order is under the live unit price (100% idle -> Cash with exact shortfall for 1 unit) or carrying high cash excess (>= 20% or >= 25% of unit price) with row highlights, badges, and a #funds-grand-alerts summary pill; and updated Live Price cells and #fund-modal to display the actual refresh date/time (formatLivePriceTimestamp()) instead of a generic Live label.",
        "In MoneyManagr (Audit-Derived Previous/mo, Inline Audit Editing & Live DB Sync): Updated getFundPreviousMonthly() so Prev/mo automatically pulls the most recent monthly change (from value) from that fund's audit log unless explicitly overridden in #fund-modal (prevMonthlyManual, with a Use Audit clear button); added #audit-edit-modal (openAuditEditModal(), saveAuditEdit(), deleteAuditLog()) to add, edit, or delete audit entries from both the main Full Audit Trail (#audit-modal) and the new Fund Audit History section inside #fund-modal (renderFundAuditList()) plus quick history buttons on each fund row; and added an 'Apply -> to values to live database record' option (resolveAuditTargetRecord(), coerceAuditFieldValue()) so editing an audit entry can push field updates straight to the matched Firestore fund, pot, holding, or goal.",
        "In MoneyManagr & Quote Proxy (Ticker API Lookup & Sankey Sorting): Updated fetchYahooChartMeta(), fetchYahooFundExtras(), resolveQuote(), and fetchFtTearsheetQuote() in functions/index.js to return instrumentType, longName, ocfPct (ongoing charge / expense ratio %), and cross-resolved ISIN <-> exchange ticker symbols; added a Confirm API Details preview modal (#ticker-lookup-modal, inferFundMetadataFromQuote(), applyTickerLookupDetails()) triggered from #fund-ticker / #fund-fetch-price-btn so entering a ticker or ISIN lets you review and selectively apply Fund Name, Live Unit Price, Exchange Ticker, ISIN (#fund-isin), OCF % (#fund-ocf), Instrument Type, Asset Class, and Fractional/Whole rules (with ISIN and OCF % badges displayed in renderFunds()); and updated renderSalarySankey() so income sources, categories, pots, and per-pot leaf items (funds, transfers, remaining cash/spend) are all sub-sorted biggest to smallest without ribbon crossings."
    ]
},
    {
    version: "v18.13.0-alpha",
    date: "2026-12-19",
    changes: [
        "In RecipeManagr (Add/Edit Flow, Live Flowchart Updates, Recipe Modal, Mobile Cook Mode & Dark-Mode Print): Rebuilt #add-recipe-tab-panel into a 3-part flex shell (pinned header with #form-summary and 3-step segmented #wizard-stepper, scrollable #add-recipe-scroll-area with a collapsible #import-recipes-section drawer, and persistent bottom #form-buttons with Back/Next/Cancel/Save Changes) and fixed html/body flex-column sizing on #app-container so the action bar stays visible without overlapping the mobile bottom nav; wired window.updateStepInputOptions() across all ingredient, section, and instruction builder inputs (.ing-amount, .ing-unit, .ing-name, .ing-notes, .section-title, .step-time, .step-unit), row move/delete/insert buttons, Enter-key additions, bulk paste, and resetForm() so #live-flowchart-render-area updates live in edit mode; refined #recipe-detail-modal with a collapsed-by-default Details & Meta accordion, header metadata pills (time, yield, cuisine, meal type), numbered step badges, flex-aligned ingredient note buttons, auto-scrolling flowchart view, and single-recipe tab bar hiding; converted mobile Cook Mode (#cook-mode-modal) to a vertical split-screen showing the active step card above #cook-ingredients-panel with anchored bottom controls and tighter typography; and fixed dark-mode printing for standard recipes and flowcharts via runLightModePrint() and light-mode @media print overrides in www/recipemanagr/index.html and www/recipemanagr/style.css (with www/output.css rebuilt)."
    ]
},
    {
    version: "v18.12.0-alpha",
    date: "2026-12-19",
    changes: [
        "In VidTrackr (Caching, Delta Syncing, Image Sizing & Precomputed Stats): Downsized TMDB card/grid thumbnails in getImage() (w185/w300 on mobile, w342/w500 on desktop, including episode-to-show fallbacks) while preserving high-res presets (highRes = true) for detail hero views; added window.persistSlimHistoryCache() to strip heavy unused metadata fields and cap the cold-boot localStorage history snapshot (vidtrackr_full_history_{uid}) to 300 entries with QuotaExceededError fallbacks; replaced localStorage vt_img_* writes with a bounded 1,000-entry IndexedDB LRU cache (window.vtImageCache) with an in-memory Map mirror and automatic legacy migration; added Trakt-style delta syncing (window.fetchDeltaHistory(), window.touchHistorySyncMeta()) via users/{uid}/meta/sync so Progress/Stats skips full-history reads when unchanged or queries only watchedAt > newestWatchedAt; added incremental precomputed watch stats (window.updatePrecomputedStats(), window.syncPrecomputedStatsDoc()) in users/{uid}/meta/stats; and removed a broken <script> stub and restored the truncated window.switchLib() / renderFavorites() block in www/vidtrackr/index.html."
    ]
},
    {
    version: "v18.11.0-alpha",
    date: "2026-12-19",
    changes: [
        "In TaskTrackr (Overview Today Styling, Quick-Add, Earlier Events & GCal Time-Blocking): Visually differentiated Today from the selected date in Overview week and month views (.overview-cal-day.today warm amber tint, 3px top accent bar, amber day badge, and TODAY label vs. .overview-cal-day.selected-day blue selection ring); expanded calendarPipeline timeMin to the 1st of the previous month so earlier events in the current week/month remain visible; added a quick-add + button (openAddTaskForDate()) in .overview-day-panel pre-filled with the selected day; and added the calendar.events OAuth scope in connectGoogle() alongside openOverviewDropActionModal() so dragging tasks onto Overview calendar days offers either setting the due date or creating a time-blocked Google Calendar event.",
        "In TaskTrackr (Firebase Calendar Sync, Synced Calendars UI & Mobile Performance): Synced selected Google Calendars (enabledGcals) to Firestore (users/{uid}/settings/tasktrackr) via saveSettingsToFirebase() and applySettingsToState(), added 'overview' to full-view filter normalization, and removed a duplicate window.updateFilter that skipped Firebase persistence; fixed openConnectionsModal() so Google Calendars populate directly inside #modal-cals-container under Synced Calendars instead of being moved to the bottom of #connections-modal; added a QuotaExceededError fallback in saveTaskCacheToStorage() to preserve local tasks; improved mobile tab-switching performance by destroying window.activeSortables before DOM clears, memoizing renderProjectSidebar() and filter dropdowns in renderApp(), removing redundant setTimeout nesting in setView(), and adding touchStartThreshold: 5 to getSortableOptions(); and updated mobile Overview (< 768px) to use Week/Day views with inline day actions and added Overview (#mob-nav-overview) to #custom-mobile-nav plus a full Views grid in the mobile Menu sidebar."
    ]
},
    {
    version: "v18.10.0-alpha",
    date: "2026-12-17",
    changes: [
        "In Suite Appearance (Custom App Accent Colours): Added an App Accent Colour selector in Account Settings -> Appearance (www/account/index.html) with 16 preset colour swatches, a Per-App Default reset option, and a custom hex colour picker (#accent-custom-picker) persisted in localStorage and synced to Firestore (users/{uid}/settings/theme); updated AppNavigation.applyAccentColor() in www/shared-nav.js to apply chosen or custom hex colours across --primary, --primary-hover, --primary-rgb, --accent, and the shared header/tabs with cross-tab storage sync; and updated www/index.html and www/account/index.html to use CSS accent variables instead of hardcoded indigo/purple.",
        "In TaskTrackr (Overview Scroll Preservation): Fixed the Overview split view jumping back to the top when marking a task completed while scrolled down by calling renderApp({ silent: true }) in window.completeTask() and saving/restoring #overview-list-pane and .overview-day-panel scroll positions in renderApp().",
        "In VehicleManagr (Mobile Margins & Viewport): Improved mobile layout and viewport handling in www/vehiclemanagr/index.html by switching body to min-height: 100dvh with top-aligned flex flow and overflow-x: hidden, removing a stray </script> tag, making the vehicle pill selector flex-1 min-w-0, and tightening mobile padding/margins across cards, headers, and #auth-container with safe-area bottom clearance."
    ]
},
    {
    version: "v18.9.0-alpha",
    date: "2026-12-16",
    changes: [
        "In MoneyManagr (Purchase Dates, Recurring Schedules & Separate Deposit vs. Buy Cadence): Added a Purchase / Log Date picker (#qtx-date) with Today/Yesterday quick presets (setQuickDateValue()) and a Set as Recurring Schedule toggle (#qtx-recurring-toggle, #qtx-rec-freq, #qtx-rec-next-date) in Quick Log (#quick-tx-modal) so recurring expenses and income automatically register in moneySubs; added an editable Purchase / Transaction Date field (#txn-edit-date) to Edit Transaction (#transaction-details-modal); upgraded Subscriptions (#subscription-modal) with fortnightly and quarterly frequencies, end-of-month date clamping (addMonthsClamped(), advanceSubDate()), quick date presets (Today, 1st Next Mo, End of Mo), live schedule previews (describeRecurringSchedule()), inline editing (editSub(), resetSubForm()), and income-aware fulfillment (fulfillDueSub()); added Next Deposit Date (#alloc-deposit-date, onAllocDepositDateChanged()) and schedule quick-pick chips (setScheduleChip()) to Allocation Pots and Transfer Rules; and added Deposit On Date (#fund-deposit-date) alongside an optional Keep Purchase / Buy Date separate toggle (#fund-separate-purchase-date) in #fund-modal with independent Purchase Frequency (#fund-purchase-freq), auto-calculated Order / Purchase Amt (#fund-purchase-amount, syncFundPurchaseAmount()), Next Purchase Date (#fund-next-date), and Purchase Day / Schedule (#fund-purchase-day) so monthly deposits with weekly (or other) purchase cadences calculate min-order, whole-unit, and Idle/mo metrics accurately in computeFundWasteMetrics() and renderFunds().",
        "In MoneyManagr (Expanded Fund Types, Account Types & Asset Classes): Expanded ASSET_CLASS_META and #fund-class with Multi-Asset / Mixed (multi_asset), Commodities / Gold (commodities), and Alternatives / Other (alternatives) alongside refined Equities, Bonds, Cash / Money Market, Property / REITs, Crypto / Digital, and Pension (Wrapper) labels; expanded #fund-type with Multi-Asset / Mixed Fund, Money Market Fund (MMF), Individual Stock / Share, REIT / Property Fund, Commodity / Gold ETC, Investment Trust, Gilt / Treasury, and Crypto / Digital Asset; updated inferAssetClassFromType() and onFundTypeChanged() to auto-infer the matching asset class; and expanded #alloc-type-list with Junior ISA, Workplace Pension, General Investment Account (GIA), Premium Bonds, and Crypto Wallet."
    ]
},
    {
    version: "v18.8.0-alpha",
    date: "2026-12-15",
    changes: [
        "In MoneyManagr (Live Fund Prices, ISIN Lookup & Monthly Idle Cash Tracking): Added the financeQuoteProxy Cloud Function in functions/index.js supporting both exchange tickers (with automatic .L fallback for GBP) and 12-character ISINs (via Yahoo Finance Search + FT Markets tearsheet fallback for UK OEICs), normalizing GBp/GBX pence to GBP and converting foreign-currency quotes to the user's selected currency; added a Check Live Prices preview modal (#live-prices-modal, syncFundLivePrices(), applyCheckedLivePrices()) in www/moneymanagr/index.html so users can review and selectively apply unit price updates and units x price holding valuations before saving; added Unit Price (#fund-unit-price), Buying Rule (#fund-whole-units), Min Order Amt (#fund-min-order), and live Idle/mo preview (#fund-waste-preview) to #fund-modal alongside Unit Price and Idle/mo columns and a global Idle/mo pill (#funds-grand-wasted) in Platform Fund Breakdowns (computeFundWasteMetrics()); clarified Min Amt? to Fractional? / Fractional / Min. Amounts? and added clickable/hoverable info tooltips (infoTip()) across fund table and modal abbreviations; and restored the truncated Financial Providers CRUD block (openProviderModal(), saveProvider(), deleteProvider())."
    ]
},
    {
    version: "v18.7.1-alpha",
    date: "2026-12-14",
    changes: [
        "In TaskTrackr (Preferred Startup View): Added a persistent Preferred View setting (setPreferredView(), updateDefaultViewUI()) saved locally (tasktrackr_preferred_view / tasktrackr_settings_cache) and synced to Firestore (users/{uid}/settings/tasktrackr.preferredView) via saveSettingsToFirebase() and applySettingsToState(); TaskTrackr now boots directly into the user's preferred view (preserving explicit URL hash views) with a Preferences selector (#setting-preferred-view) in Settings (#connections-modal) and a quick Set as Default View toggle (#default-view-menu-btn) in the toolbar Tools menu (#tools-dropdown)."
    ]
},
    {
    version: "v18.7.0-alpha",
    date: "2026-12-14",
    changes: [
        "In MoneyManagr (Active Platform Funds Filter & Auto-Sum Pot Sync): Updated renderFunds() in www/moneymanagr/index.html to filter Platform Fund Breakdowns to active monthly funds (monthly > 0) by default with a Show 0/mo toggle (#funds-show-zero-monthly); added an Auto-sum monthly from Funds toggle (#alloc-auto-sum-funds, onAllocAutoSumToggle()) on Account Pots so linked fund DCAs automatically roll up into the parent pot's monthly amount on saveFund() and deleteFund() via autoSyncPotMonthlyFromFunds(), plus a one-click Sync Pot button (syncPotMonthlyFromFunds()) when out of sync.",
        "In MoneyManagr (Total Outgoings Reconciliation, Income Toggle, Rule Math Audit, Current vs. Proposed Diff & Tax Allowance Pace): Added an Expected Total Outgoings / Mo input (#rule-total-outgoings) and synced Total Outgoings Box inside renderSalaryFlowMap() (updateTotalOutgoingsFromFlow()) to verify calculated sub-payments against stated monthly outgoings (and removed the duplicate renderSalaryFlowMap definition); added an Include in allocation checkbox (#rule-include-other-income, plannerConfig.includeOtherIncome) to optionally include or exclude Other Regular Income across all rule targets, KPIs, and Sankey totals via getPlannerIncomeTotals(); fixed 0% rule target fallbacks (?? instead of ||) in render503020Advisor() and renderPlannerKpis() with live rule bar updates from recalcIncomeRule(); added a Current vs. Proposed Monthly Allocation diff panel (#btn-toggle-proposed-alloc, #alloc-proposed-panel, applyProposedAllocations()) in Section 2 and editable Proposed % inputs with a 100% sum check in #allocation-rebalance-list; and added an Annual Tax-Year Allowance Pace bar (renderTaxAllowanceBar() in #alloc-tax-allowance-bar) tracking monthly x 12 against LISA (£4,000), ISA (£20,000), and SIPP (£60,000) limits.",
        "In MoneyManagr (Payday Execution Checklist & Salary Flow Sankey Diagram): Added a Monthly Execution / Payday Checklist (#monthly-payday-checklist, renderPaydayChecklist(), togglePaydayCheck(), resetPaydayChecklist()) grouped by payment day with DD/Manual badges and per-month Firestore persistence (plannerConfig.paydayChecks); and added an interactive, dependency-free SVG Sankey diagram (renderSalarySankey() in #salary-sankey-wrap with a Sankey + Cards / Sankey Only / Cards Only selector #salary-flow-view-mode) routing Income -> Total Pool -> Categories -> Account Pots -> Funds & Spending with click-to-edit nodes and counted expenses transfers included."
    ]
},
    {
    version: "v18.6.1-alpha",
    date: "2026-12-13",
    changes: [
        "In Push Notifications & Account (Cloud Functions Cron Fix & Test Notification Tool): Fixed healthRemindersCron in functions/index.js failing silently due to firebase-admin v12 removing messaging.sendMulticast() (switched to messaging.sendEachForMulticast() with per-token failure logging), db.collection('users').get() skipping phantom user documents that only contain subcollections (switched to db.collection('users').listDocuments()), and UTC vs. Europe/London timezone drift on medication schedule and contact lens date checks; added Firestore users/{uid}/notifications persistence so cron reminders also appear in the in-app notification bell; and added the sendTestNotification callable Cloud Function alongside a Send Test Notification button (#test-notif-btn) with a 3-second countdown in www/account/index.html for on-demand background OS push testing."
    ]
},
    {
    version: "v18.6.0-alpha",
    date: "2026-12-13",
    changes: [
        "In RecipeManagr (Tools Tab, Roast Calculator & Kitchen Converters): Added a new Tools tab (#tools-tab-panel, initKitchenTools() in www/recipemanagr/kitchen-tools.js) to AppNavigation; built a Roast Calculator audited against BBC Food's roast calculator across 9 categories (Beef, Lamb, Pork, Chicken, Duck, Turkey, Goose, Venison, and Plant-Based) with 20+ cuts, rareness/doneness levels with carryover pull-from-oven and final target core temperatures, kg/lbs weight switching, Fan/Conventional/Fahrenheit/Gas Mark oven modes (including Turkey/Goose 190°C -> 180°C Fan overrides and >=4kg +20m scaling), pan-searing and end-browning phases (Beef Fillet, Lamb Rack, Pork Belly), stuffing and straight-from-fridge adjustments, built-in phase countdown timers with audio alerts, and a reverse Dinner Timeline Planner; and added a Unit & Size Converter (weight, volume/cups, length/pan sizes, oven temperatures, and 16-ingredient weight-to-volume density conversions), a Baking Pan & Tin Resizer with live multi-line ingredient scaling, and a Temps, Egg/Butter Sizes & Substitutions reference sheet (with output.css rebuilt)."
    ]
},
    {
    version: "v18.5.0-alpha",
    date: "2026-12-13",
    changes: [
        "In FoodTrackr (Full Data Audit & Cross-App Consistency): Fixed HydrationTrackr ISO-string eatenAt entries being excluded by FoodTrackr's 3-month Timestamp query by adding toSafeDate()/toSafeMillis(), normalizing eatenAt on snapshot, and adding a parallel string-range listener (waterStringUnsub) deduplicated in mergeAndRenderFood(); fixed Dashboard's window.quickLogWater writing to foodLogs instead of foodLog with Timestamp.now(); fixed #save-favorite-btn storing scaled macros without baseNutrients/quantity, Quick Star missing baseNutrients, selectFoodItem() and openProductModalFromLog() using un-suffixed detailed nutrient keys instead of _100g keys, #log-food-btn leaving the button disabled on validation failure and skipping leftover cleanup on new logs, handleEditLogItem() dropping servingUnits/stores/originalName, confirm-create-meal-btn passing undefined nutrient fields to Firestore, and zero-goal division in renderDashboardSummaryAndChart(); and added leftovers and sourdoughLogs to KNOWN_APPS.foodtrackr.paths in Account Backup.",
        "In FoodTrackr (Meal Scaling, Partial Leftovers, Detailed Goals & Trends): Added portion scaling (0.5x, 1x, 1.5x, 2x, or custom #quick-log-meal-scale with live #quick-log-meal-summary) to #quick-log-meal-modal; added partial leftover retention (#leftover-partial-banner / #leftover-keep-remainder) so logging part of a leftover proportionally updates the remainder in users/{uid}/leftovers; extended userGoals and #goals-modal with daily targets for Fiber, Sugar, Sodium, Sat. Fat, and Salt with Goal/Over badges and progress bars in renderDashboardNutrients(); added a 7-day and 30-day Rolling Nutrition Trends card (renderRollingTrends()) inside Detailed Macros; added 1-tap Log 1 Serving buttons to RecipeManagr cards in renderRecipesQuickList(); added Repeat Prev Day (#repeat-yesterday-btn) to batch-copy the previous day's food items; and added persisted HydrationTrackr visibility toggles (#toggle-hydration-btn and #history-toggle-hydration-btn via foodTrackr_hideHydrationLogs)."
    ]
},
    {
    version: "v18.4.0-alpha",
    date: "2026-12-11",
    changes: [
        "In MoneyManagr (Unified Fund + Position Flow & Pot Auto-Sync): Moved Asset Class (#fund-class, inferFundAssetClass(), onFundTypeChanged()) onto Platform Funds and made Asset Class read-only (From Fund) on non-cash Holdings (setHoldingClassUI()); added optional Current Position fields (#fund-pos-value, #fund-pos-cost, #fund-pos-units, #fund-pos-target) directly inside #fund-modal so saveFund() automatically creates/updates the linked Holding in moneyHoldings and rolls up the parent Pot's value via autoSyncPotFromHoldings(); removed the redundant -> Holding button from renderFunds(), filtered #holding-pot-filter to only pots with holdings, routed fund-linked Holding edits and + Add Fund / Position to openFundModal(), simplified the Planner top action bar with a 3-step empty state, and locked #goal-saved as read-only (From Pot) when linked to a Pot (syncGoalPotLock()).",
        "In MoneyManagr (Frequency Auto-Calc, Week-to-Month Toggle & Cash in Funds): Added Deposit Amount (#fund-pay-amount), extended Frequency options, and auto-calculated Monthly Equiv (syncFundMonthlyEquiv() via getFreqMeta()) to #fund-modal with dynamic per-period labels across #fund-modal and #allocation-modal; added a Week -> Month conversion setting (#settings-week-month-mode in Settings and quick-toggle pills #alloc-week-mode-btn, #fund-week-mode-btn, #tr-week-mode-btn) supporting Calendar (52/12) vs 28-Day (4x7d) math; and added an Include Cash toggle (#funds-include-cash-pots) in Platform Fund Breakdowns (renderFunds()) to show or hide Cash Holdings and cash-class funds.",
        "In MoneyManagr & PWA (Internal Transfer Rules, Salary Flow Map & Manifest): Added a dedicated Internal / Self-Transfer Rules system (moneyPlannerTransfers, #transfer-rule-modal, renderPlannerTransfers(), saveTransferRule(), deleteTransferRule(), JSON backup/restore) with From/To Pot routing, frequency auto-calc, and a Count toward 50/30/20 Rule? selector (#tr-counts-as), plus a Credit Card / Bills preset and #alloc-is-internal-transfer flag reconciled via getAllocOutflow(); added a live Salary Flow & Money Allocation map (#psec-flow, renderSalaryFlowMap()) visualizing monthly inflow -> Account Pots -> Transfers & Funds; and set explicit enctype on share_target in www/manifest.json."
    ]
},
    {
    version: "v18.3.0-alpha",
    date: "2026-12-11",
    changes: [
        "In TaskTrackr (Overview Split View): Added a new Overview tab (placed first visually while keeping List/classic as the default landing view) featuring a top synced Google Calendar events pane and a bottom classic task list powered by parameterized renderClassic(tasks, targetEl).",
        "In TaskTrackr (Overview Calendar, Day Details & Performance): Added a Month/Week toggle (setOverviewCalMode), a draggable split handle (#overview-split-handle with persisted height) and header Hide/Show calendar collapse toggle (toggleOverviewCalCollapse), a right-side Day Details panel (.overview-day-panel defaulting to Today with event times, locations, task-list day filter, and Hourly Plan shortcut), an Up Next Today live countdown chip displaying full event time ranges and external links, Google Calendar color-coding via projectMap/sanitizeColor, clearer Today highlighting with muted previous/next month cells and standard weekend styling, and window-clamped event bucketing with delegated drag-and-drop listeners."
    ]
},
    {
    version: "v18.2.0-alpha",
    date: "2026-12-11",
    changes: [
        "In TaskTrackr (Critical Bug Fixes, XSS Hardening & HTML/CSS Polish): Removed a stray syntax-error script tag in <head>, an extra closing </div> after #project-sidebar, a premature @media (min-width: 1024px) closing brace, and a malformed Kanban department header; moved #scratchpad-area initialization into DOMContentLoaded (initScratchpad()) to prevent a startup TypeError; added DOMPurify sanitization around marked.parse() in openSidePane() and escaped dynamic tags/IDs/colors with escapeHtml(), escapeJsArg(), and sanitizeColor(); and improved light-mode contrast on #bulk-toolbar and #context-menu.",
        "In TaskTrackr (OAuth, Auth & Sync Reliability): Hardened callback.html against open redirects via relative-path validation on state and prevented null refreshToken overwrites; added auth.currentUser null guards in saveSidePaneChanges() and refreshGoogleAccessToken(), cleared all user-scoped localStorage caches in disconnectAll(), added a shared refresh lock and retry cap in googleApi(), added res.ok checks in api() and googleApi(), added nextPageToken pagination in fetchGoogleData(), diffed Google Tasks before mirroring to Firestore, handled deleted: true tombstones in Delta Sync, and standardized executeImport() updated timestamps as Date objects.",
        "In TaskTrackr (CRUD, Timeline, Date Handling & Accessibility): Fixed Unhide Task in handleContextMenu(), local-task routing for Move to Inbox in handleContextAction(), bulk-delete confirmation with Promise.allSettled() in bulkAction(), optimistic source/tempId resolution in handleQuickAddSubmit(), title validation and RRULE parameter preservation in submitTaskForm(), and multi-source routing in reviewAction(); replaced UTC toISOString().split('T')[0] calls with formatLocalDateKey(), fixed pre-6 AM clamping and added sweep-line overlap columns in showDayTasks(), eliminated hashchange double-renders and SortableJS timer/instance leaks, added daily reset for todayTrackedSeconds, fixed Zen Mode completion via completeZenTask(), and upgraded mobile nav/buttons with proper button semantics and aria-labels."
    ]
},
    {
    version: "v18.1.1-alpha",
    date: "2026-12-10",
    changes: [
        "In Loggr (Syntax Fix): Removed a leftover closing brace and dangling service worker comment at the end of the inline module script in www/log/index.html that caused an Uncaught SyntaxError: Unexpected token '}' on load."
    ]
},
    {
    version: "v18.1.0-alpha",
    date: "2026-12-09",
    changes: [
        "In MoneyManagr (Planner Hierarchy, Pot-Fund-Holding Linking & Cash Holdings): Reordered the Savings & Investments Planner (#tab-content-planner) sections and focus pills into a unified 1. Income & Rule -> 2. Account Pots -> 3. Platform Funds -> 4. Portfolio & Holdings -> 5. Goals & Simulator workflow; enforced a strict Account Pot -> Platform Fund -> Holding hierarchy where Platform Funds (#fund-modal) require an existing Account Pot (auto-filling read-only Platform/Wrapper Type plus frequency/DD defaults, with a + New Pot shortcut and z-index: 138 stacking) and Investment Holdings (#holding-modal) require selecting an unassigned Platform Fund (hiding already-assigned funds and auto-filling read-only Asset Name, Ticker, Pot, and Asset Class, with a + New Fund shortcut); moved Ticker (#fund-ticker) onto Platform Funds and displayed it in renderFunds() and renderHoldingsAndAllocation(); added + Add Cash Holding (openCashHoldingModal()) to record uninvested cash inside an Account Pot without needing a Platform Fund; eliminated pot/holding wealth double-counting via getPlannerWealthBreakdown(), added an Include Cash/Savings Pots toggle (#alloc-include-savings-pots) on the Asset Allocation chart, linked Savings Goals (#goal-pot-id) to Account Pots with live balance/contribution sync, added + Holding and -> Holding bridge buttons plus pot-holding sync badges in renderAllocations(), and kept all Planner views synchronized across Firestore onSnapshot listeners.",
        "In MoneyManagr (Home Inbox, Rules & Syntax Fixes): Added a same-account transfer guard (fromId === toId) and subscription frequency support (weekly/monthly/yearly) in applyCategorization(); updated auto-categorization rules to save and restore transfer/save source (bankId) and destination (toId) accounts in openActionModal(); added linked-entity warnings when deleting an Account Pot in deleteAllocation(); and fixed two syntax errors in index.html (a stray script fragment at line 124 and clipped table header markup inside renderFunds())."
    ]
},
    {
    version: "v18.0.0-alpha",
    date: "2026-12-09",
    changes: [
        "In Suite-Wide Offline & PWA Reliability (SharedNav & sw.js): Added suite-wide online/offline detection in SharedNav.initNetworkStatus() driving a live #nav-offline-pill in the shared header, dispatching app:network-change events, showing transition toasts when going offline or reconnecting, and adding an 'offline' state to setSyncState(); centralized Service Worker registration into SharedNav.initServiceWorker() (removing 28 duplicate inline registration blocks across sub-apps and the Hub while preserving standalone registration on Dashboard and NoteTrackr), and added updatefound/controllerchange listeners that surface a non-intrusive 'New suite update available' Reload toast via showToast() (with sw.js bumped to 2.1.0).",
        "In Suite-Wide Modal UX & Dialog Unification (SharedNav & Analyser): Added SharedNav.initGlobalModalShortcuts() to track last non-modal focus and close the topmost visible .app-modal-backdrop / .modal on Escape (delegating to app close buttons when present and restoring focus afterward); and migrated the last remaining native window.confirm() call in Analyser (delete data point) to window.appConfirm() from shared-dialog.js."
    ]
},
    {
    version: "v17.37.0-alpha",
    date: "2026-12-09",
    changes: [
        "In TaskTrackr (Sync Indicator & Loader Lifecycle): Fixed #sync-indicator getting stuck on the spinning arrows-rotate icon after background syncs because hideLoader() returned early when SharedNav's window.hideLoader was present without calling window.updateSyncStatus(); updated hideLoader(status) to always report final sync status ('success', 'error', or 'idle' when offline), added 'syncing' / error / idle handling around fetchAllData() and signed-out states, and added status tooltips to #sync-indicator.",
        "In VidTrackr (Partially Watched Consistency & History Tab Centering): Fixed partially watched progress appearing inconsistently by hydrating userPlayback from localStorage (vidtrackr_playback_cache_v1) at boot, introducing findPlayback() and string-normalized keys so TMDB IDs and composite episode IDs (show-season-episode) no longer fail or collide under parseInt(), updating syncPlayback() to swap atomically without clearing userPlayback mid-fetch while preserving traktPlaybackId, fixing removeProgress() to delete from both Trakt and Firebase, and refreshing active #history-resume-section and #detail views after boot sync or scrobble updates; and centered the History tab by wrapping the header, #history-resume-section, #history-list-container, and pagination in a unified max-w-5xl mx-auto container with centered filter controls and null-safe show title fallbacks."
    ]
},
    {
    version: "v17.36.0-alpha",
    date: "2026-12-08",
    changes: [
        "In MoneyManagr (Sandboxed Savings & Investments Planner — #tab-content-planner): Promoted the legacy Time Machine into a dedicated, 100% sandboxed Planner tab (independent of Home accounts and Inbox/Ledger transactions) with section focus pills (setPlannerSection(): Income & Rule, Account Pots, Platform Funds, Goals & Simulator, and Portfolio Mix) and live sandboxed KPIs (Planned Income/Mo, Planned Allocated/Mo, Total Planned Pots, and Planned Inv + Sav %); added a Custom Income & Allocation Rule Calculator (savePlannerRuleConfig(), recalcIncomeRule()) supporting post-tax salary, extra regular income sources, editable Needs/Investments/Savings % splits (defaulting to 20/50/30), and live pot-vs-target reconciliation; added Savings Goals & Sinking Funds (moneyGoals, openGoalModal(), submitGoalContribution()) with On Track/Behind Pace badges and ETA calculations; upgraded the Compound Growth & FIRE Simulator (updateCompoundPlanner(), fillPlannerFromSandbox(), moneyPlannerScenarios) with weekly/monthly/yearly contributions, annual step-up %, APY presets, inflation adjustment, Rule of 72, and 4% safe withdrawal monthly income; and added a Portfolio & Asset Allocation Tracker (moneyHoldings, renderHoldingsAndAllocation()) with unrealized P&L, doughnut chart, and Buy/Trim rebalance guidance.",
        "In MoneyManagr (Provider -> Pot -> Fund Hierarchy, Routing Rules & Full Audit Trail): Added Financial Providers (moneyProviders, #provider-modal) above Allocation Pots (moneyAllocations, #allocation-modal) with By Provider / Flat Table views (renderAllocations()), quick account presets (Fixed Rate Saver, Regular Saver, Easy Access, S&S ISA, SIPP, Lifetime ISA, Current Account), structured interest rate/term/start/maturity date tracking (autoCalcMaturity(), maturity countdown badges), regular payment frequency-to-monthly conversion (syncMonthlyEquiv()), payment source routing (Funded From), and maturity routing rules (On Maturity Action + Maturity Destination); linked Platform Fund Breakdowns (moneyFunds, #fund-modal) directly to specific Account Pots and Wrapper Types with per-pot monthly reconciliation badges (Matches Pot / vs Pot); added editable Purchasing Schedule and Account Purpose/Roll-Over notes (savePlannerNotes()); built a full diff-based Audit Engine (logPlannerAudit(), computeFieldDiffs(), renderAuditHealthCheck()) flagging missing DDs, 30d+ stale pots, and maturing/expired savers, plus scope filtering, search, and CSV export in #audit-modal (exportAuditCsv()); and updated JSON backup/restore (exportJsonBackup(), importJsonBackup()) to include providers, allocations, funds, goals, holdings, scenarios, and plannerConfig.",
        "In MoneyManagr (Home & Tools Analytics): Added a Net Balance Cash/Invested/IOU breakdown and Monthly Cashflow summary strip (Month In, Month Out, Net Saved) to Home; added Category, Account, and Date Period filters to Recent Activity (populateActivityFilters(), renderActivity()); and added Net Worth Trend (updateNetWorthChart()), Top Merchants with one-click activity filtering (renderTopMerchants(), filterActivityByMerchant()), and Category Momentum month-over-month comparisons (renderCategoryTrends()) to Tools & Analytics (with sw.js bumped to 2.0.29 and output.css rebuilt)."
    ]
},
    {
    version: "v17.35.0-alpha",
    date: "2026-12-07",
    changes: [
        "In Analyser (On-Demand Session App Data Loading): Added LIFEBLOGGING_APP_SOURCES normalizers and a Session App Sources bar (#session-app-sources-card / #session-app-pills) supporting 11 suite apps (HydrationTrackr, FoodTrackr, MoneyManagr, HealthManagr, JournalTrackr, BookTrackr, VidTrackr, PodTrackr, PlantTrackr, PetManagr, and TaskTrackr); apps are loaded on-demand per session via one-time getDocs() calls (loadAppSourceForSession()) with in-memory caching, visibility toggles, per-app refresh, Clear Session Apps (#unload-all-apps-btn), live loading progress (#data-loading-status), and read-only safeguards in startInlineValueEdit() and showDataModal() so zero extra Firestore reads occur unless selected.",
        "In Analyser (Chart Insights, Aggregations & Cross-Collection Correlations): Added #chart-aggregation-select supporting Raw Data Points, Daily Sum, Daily Average, Weekly Average, Monthly Sum, and Cumulative Sum; added an Automated Insights panel (renderSmartInsights()) computing Recent Momentum (linear slope and recent-vs-prior % change), Weekly Rhythm (peak/low weekday and active day coverage), Extremes & Outliers (Z-score anomaly count), and Pair Synergy / Spread & Stability (Pearson r, R², and 1-day lag correlation); added 3 breakdown mini-charts (Day-of-Week #dow-chart, Time-of-Day #tod-chart, and Value Distribution #dist-chart); upgraded Cross-Collection Correlations and Auto-Discovery (buildDailyAttributeMatrix() + window.chartDiscoveredPair()) to work across all selected collections; added Copy Summary (#copy-insights-btn) and Export PNG (#export-chart-png-btn); and fixed chartDataPoints click-lookup, y1 axis visibility, and #chart-empty-state (with sw.js bumped to 2.0.28)."
    ]
},
    {
    version: "v17.34.0-alpha",
    date: "2026-12-06",
    changes: [
        "In VidTrackr (Background Sync & Optimistic Loading Spinners): Added coordinated background sync tracking (window.startBgSync, window.finishBgSync, and window.setSyncStateIfIdle) driving SharedNav's #nav-sync-indicator across initial boot Firestore/Trakt syncs (history onSnapshot, ratings, playback, and hidden items), runSmart() cache revalidation, Dashboard trending/stats fetches, renderDetail(), and background log syncs so the Syncing... spinner remains visible until all non-cached data finishes loading; and added inline loading spinners (Loading rest... next to the Back button plus Loading episode details... / Loading details... above the skeleton placeholders) to the optimistic detail view in renderDetail() so cached title/image/season headers clearly indicate that remaining details are still loading on iPad and older devices."
    ]
},
    {
    version: "v17.33.0-alpha",
    date: "2026-12-05",
    changes: [
        "In Dashboard (Single-Viewport Bento Redesign, Header & Widget Manager): Redesigned the Dashboard into a 6-column bento grid (lg:h-[100dvh] lg:overflow-hidden with grid-auto-rows: minmax(0, 1fr)) so all widgets fit within the desktop viewport without page scrolling while internal card lists scroll independently; replaced the legacy header with a sleek command bar featuring a Date | Clock | Weather pill, an offline indicator badge (#dashboard-offline-badge), a segmented Live | Latest | History mode switcher (window.setDashboardViewMode), and a unified Edit/Widgets/Refresh/Theme toolbar pill; and added a Manage Widgets modal (#widgets-modal) with per-widget visibility toggles and Reset Default Layout.",
        "In Dashboard (New Finance & Quick Notes Widgets, Macro Bar, Quick Water Log & Widget Polish): Added the missing Finance card (#card-finance) displaying Net Balance plus Pots and Personal totals and linking to /moneymanagr; added an offline-first Quick Notes card (#card-notes) backed by localStorage (notetrackr_history) with inline quick-capture and cross-tab sync; fixed the broken /medimanagr link to /healthmanagr; added P/C/F macro gram totals and a live macro proportion bar to #card-calories, +250ml/+500ml quick-log buttons (window.quickLogWater) to #card-water, and daily H/L temperature range to Weather; expanded Garden and Tasks to 2 columns with segmented filter pills and wider dropdowns; formatted Dailies habit names, refined Warranties countdown pills, and disabled the Last.fm music widget and 15s polling.",
        "In NoteTrackr (Offline-First Features & Editor/Drawer Polish): Added an offline status pill (#offline-badge) and automatic syncAllNotes() on online reconnect; added a slim, non-overlapping editor sub-bar with word count and quick actions for Checklist (- [ ] ), Bullet (- ), Heading (# ), Timestamp, 1-click Copy, and Markdown (.md) export, plus smart Enter continuation for checklists/bullets and keyboard shortcuts (Ctrl/Cmd+K/M/Z/Y); upgraded the Device Notes drawer with instant search, All/Pinned/Color filter pills, note count badges, relative timestamps, touch-accessible Pin/Copy/Delete buttons, and offline JSON Backup/Import (with sw.js bumped to 2.0.27 and output.css rebuilt)."
    ]
},
    {
    version: "v17.32.0-alpha",
    date: "2026-12-05",
    changes: [
        "In Media Optimiser (New Utility App - /mediaoptimiser): Added a 100% client-side batch image optimiser supporting drag-and-drop, file picker, and Ctrl+V clipboard paste (JPG, PNG, WebP, GIF, AVIF, BMP, SVG); added format conversion (auto-detected AVIF, WebP, JPEG, PNG, or Keep Original), Quality % slider and Target File Size (KB) binary-search mode, Keep Original if Larger toggle, custom JPG transparency fill color, resize modes (Max Bounds, Exact Width/Height, Percentage Scale, with Do Not Upscale), batch aspect-ratio cropping, quick presets, automatic EXIF/GPS stripping, localStorage settings persistence, live savings stats, an interactive Before/After comparison slider + drag-to-crop/aspect-lock/rotate/flip modal, one-click Copy to Clipboard, and single-file or JSZip batch ZIP download; registered Media Optimiser in the Hub Utilities grid, SharedNav hubTools, and sw.js (bumped to 2.0.26).",
        "In PDF Tools (Duplex Print Queue - #panel-printqueue): Added a client-side Duplex Print Queue tool under Organise for batch-printing mixed single-sided and double-sided PDFs (e.g. certificates) with custom print driver settings; supports multi-PDF drag-and-drop, per-file copy counts, reordering, per-file Auto/Always/Never blank-back padding, Single Duplex-Safe PDF mode (auto-inserting matching-size blank back pages after odd-page docs), Split into 2 Print Jobs mode (Single-Sided Batch + Double-Sided Batch with no blank pages), and one-click Download or Open & Print.",
        "In PlantTrackr (Spaces Loading & Card Theme Alignment): Fixed Spaces & Zones not rendering in #locations-list-container by mapping 'locations' to tabId === 'layout' in tabOwnsRender() and adding locations: true to boot-cache and plant-snapshot scheduleRender() calls; replaced hardcoded zinc/brown-grey dark colors (#1c1d21, #2d2d30, #222225, #202022, #333, #4a3b1c, #3a254f, #20304a, #44235e, #27272a) across buildPlantCard(), the garden filter bar, the bulk-select action bar, and the plant detail modal with standard theme tokens (--card, --border, --input-bg) and slate/gray classes.",
        "In Suite-Wide Visual Polish (Left-Border Highlighting Removed): Removed thick border-l-4 / border-left accent stripes from cards, stats boxes, list items, alerts, and inputs across 16 apps (Analyser, BookTrackr, Changelog, FoodTrackr, HealthManagr, JournalTrackr, LabelGenerator, MoneyManagr, PDF Tools, PetManagr, PlantTrackr, TaskTrackr, VehicleManagr, VidTrackr, WarrantyTrackr, and Work) in favor of clean uniform borders and subtle background/text indicators (with output.css rebuilt)."
    ]
},
    {
    version: "v17.31.0-alpha",
    date: "2026-12-05",
    changes: [
        "In Suite-Wide Loading Screens (src/input.css, SharedNav & 22 Apps): Added standardized .app-loader-overlay, .app-loader-badge, .app-loader-text, .app-action-loader, .app-inline-loader, and .app-loader-spinner primitives to src/input.css plus showLoader()/hideLoader() lifecycle helpers on AppNavigation (and window.showLoader/window.hideLoader); unified all legacy boot splashes (#global-loader, #app-loading-screen, #initial-loading-overlay, #loading-state) across Analyser, FoodTrackr, HealthManagr, HydrationTrackr, Loggr, MoneyManagr, PetManagr, PlantTrackr, RouteTrackr, TaskTrackr, and VehicleManagr; added initial #app-loader boot splashes to BookTrackr, Dashboard, JournalTrackr, PodTrackr, RecipeManagr, VidTrackr, and WarrantyTrackr; and standardized blocking action overlays and inline loaders across JournalTrackr, Palette, PodTrackr, TaskTrackr, VidTrackr, Account, Public Profiles, and WarrantyTrackr.",
        "In SharedNav (Hub Dropdown Menu): Reorganized #hub-dropdown-menu to mirror the main Hub's sectioning (Daily & Tracking, Media, Management, and icon-only Utilities), app order, icons, and colors while keeping the compact w-72 quick-shortcut layout and short app labels; added hub_hidden_apps localStorage filtering and reliable pathname-based current-app highlighting (with sw.js bumped to 2.0.25 and output.css rebuilt)."
    ]
},
    {
    version: "v17.30.0-alpha",
    date: "2026-12-05",
    changes: [
        "In Suite-Wide Offline Persistence (BookTrackr, JournalTrackr, WarrantyTrackr, MoneyManagr, PodTrackr, Analyser, Loggr, Dashboard & RouteTrackr): Completed the Firestore persistentLocalCache({ tabManager: persistentMultipleTabManager() }) + experimentalAutoDetectLongPolling rollout across all remaining core apps (with safe getFirestore fallback and removal of deprecated enableMultiTabIndexedDbPersistence in Loggr) for faster cold boots and reliable offline/iPadOS Safari syncing.",
        "In JournalTrackr (Timeline, Filtering & Pinning): Added Notebook filter dropdown, Pinned Only toggle pill, Clear Filters button, and active filter summary; added entry pinning (isPinned star toggle), word count & estimated reading time badges, lazy-loaded photos, 150ms debounced search, and 25-entry Show More pagination; made Edit/Delete/Pin actions visible on touch devices; and fixed corrupted @keyframes fadeIn CSS, hardcoded dark class on <html>, and missing escapeHtml() XSS escaping.",
        "In JournalTrackr (Editor, Insights & Backups): Fixed editEntry() and draft auto-save losing the entry's Notebook, added notebook <datalist> autocomplete, live word/character counter, photo attachment preview & Remove button, Strikethrough/Checklist/Code Block toolbar buttons, and Ctrl/Cmd+S save shortcut; upgraded Insights with a 4-card KPI bar (Total Entries, Avg Words/Entry, Current Streak, Best Streak), a 6-month Monthly Writing Activity bar chart, and dark-mode-aware Chart.js legends/axes; and added Export Markdown (.md) plus batched JSON Backup Import with duplicate detection (and upgraded Auth with #loading-state splash, password toggle, and Forgot Password)."
    ]
},
    {
    version: "v17.29.0-alpha",
    date: "2026-12-05",
    changes: [
        "In HealthManagr (Contact Lenses Calendar & Imbalance Visibility): Removed the 3-month cutoff on the lenses_logs Firestore listener so all historical contact lens logs load in the Weekly Overview, monthly Lens Usage History calendar, and list view; updated renderLensCalendar() and renderLensWeekView() to use .filter() instead of .find() so multiple logs for the same eye on a single day all render (with timestamps); added a #lens-balance-summary badge bar (total Left vs Right counts and net difference) plus amber day highlighting and warning icons wherever Left != Right; fixed the non-Timestamp date fallback in renderLensHistory(); and added All / Left / Right / Imbalanced Days filter pills with 30-item Show More pagination to #lens-history-list.",
        "In HealthManagr (Record Lenses Tab Structure): Reorganized #tab-content-lenses to mirror Record Meds with three sub-tab panes (Schedule & Log, Lens Stock & Care, and Lens History) and scoped .sub-tab-btn switching to each parent .tab-content so Record Meds and Record Lenses sub-tabs operate independently.",
        "In HealthManagr (Suite Theming, Modals, Tables & Layout): Aligned :root CSS tokens with src/input.css (--bg-color #f3f4f6, solid --card-bg-color #ffffff, --input-bg-color #f9fafb, --border-color #e5e7eb, --text-color-secondary #4b5563, and --primary-rgb 219, 39, 119 for pink focus rings); updated .secondary-button to match .app-btn-secondary; replaced dark bg-gray-700 card headers on Weekly Overview and Lens Usage History and <fieldset>/<legend> wrappers in Record Meds with standard rounded-2xl cards and icon headers; added .app-page to <main>, removed duplicate main CSS, and fixed a mismatched </fieldset> closing tag in Settings; standardized .table-container/table/th styling and .app-badge status pills in renderDoseTable(); and updated #auth-container, circular .close-btn hover buttons, and all 13 modal headings to .app-modal-title."
    ]
},
    {
    version: "v17.28.0-alpha",
    date: "2026-12-03",
    changes: [
        "In FoodTrackr (Streamlined Meal Builder & Edit Meal Modal): Unified the 'Composite Builder' into 'Meal Builder' for creating Saved Meals; added a shared ingredient autocomplete across both the Meal Builder (#builder-inline-search) and Edit Meal modal (#meal-edit-add-ingredient-search) that surfaces Recent Daily Logs on focus and searches Daily Logs, Favourite Foods, and OpenFoodFacts; added inline quantity editing with live calorie/macro (P/C/F) totals, Optional (Opt) toggles, thumbnails, and save toasts; hid irrelevant per-100g Base Macros inputs when editing meals; fixed #builder-count-badge updates and Discard appConfirm() options; and stopped auto-switching tabs after single-item Search adds.",
        "In FoodTrackr (Data Validation & Schema Consistency): Added shared normalizeBaseNutrients() and scaleNutrientsFromBase() helpers to fix baseNutrients key mismatches (fiber/sugar/sodium/saturated-fat/salt vs. *_100g) in executeSmartCopy() and Meal Builder; synced baseNutrients when editing Favourite Foods in #save-edit-modal-btn; scaled all 9 nutrients (including fiber, sugar, sodium, saturated fat, and salt) and recomputed composite totals without drift when editing Meal or Log Composite ingredient quantities; preserved full product metadata (productCode, ingredients, allergens, servingUnits, source, restaurantName) across Meal Builder, Search modal builder adds, Daily Log suggestions, and Edit Meal; and fixed executeSplit() passing undefined displayAmount to Firestore.",
        "In SharedNav, Service Worker & Notifications (shared-nav.js, sw.js): Prevented multi-tab BroadcastChannel notification write amplification by attaching a dedupId in sw.js and coordinating writes via navigator.locks + setDoc(..., { merge: true }) in addNotification(), plus closing notificationChannel on pagehide; consolidated listenToNotifications(), listenToThemeSync(), and listenToUserProfile() into a single initAuthListeners() onAuthStateChanged handler; replaced the last two native alert() calls in executeCommand() with appAlert(); removed duplicate FontAwesome/Google Fonts pre-cache entries and dead tailwindcss pre-cache logic in sw.js (bumped to 2.0.23).",
        "In Time Tool, WarrantyTrackr & LabelGenerator: Upgraded Time Tool's Firebase SDK imports from 10.7.1 to 11.6.1 to match shared-nav.js and eliminate infinite getApps() polling loops; aligned WarrantyTrackr (WarrantyTrackr, fa-shield-halved, emerald) and LabelGenerator (lime) AppNavigation metadata with shared-nav.js and removed hardcoded stale version strings in favor of APP_VERSION.",
        "In Suite Cleanup: Removed the deprecated www/dailies_migrated/ and www/log_deprecated/ directories."
    ]
},
    {
    version: "v17.27.0-alpha",
    date: "2026-12-02",
    changes: [
        "In Suite-Wide Typography, Font Settings & Viewport Fit (SharedNav, Account, src/input.css, tailwind.config.js): Set Neue Frutiger World as the primary font across the suite (with Inter and system-ui fallbacks) and added an App Font selector (Neue Frutiger World, Inter, System UI) in Account -> Appearance backed by localStorage; added global modal scroll-locking (body:has(...)) with overscroll-behavior: contain so only open modals scroll; tightened .app-page spacing; and converted Account, RouteTrackr, and TaskTrackr to h-[100dvh] single-viewport layouts with balanced multi-column grids and fixed tab switching in Account.",
        "In RouteTrackr (Offline Map Downloads, Exports & Planner Enhancements): Added an OfflineTileLayer backed by the Cache API (routetrackr-offline-tiles-v1) with a Download Map & Export modal supporting region tile caching (zoom depth presets, tile estimate, progress bar, cancel, and cache management), PNG map snapshot downloads, and GPX/GeoJSON/KML exports; added quick Activity Profile switching, Reverse Route, Fit Route, Elevation Chart toggle, undo/redo button state syncing, live GPS breadcrumb recording during tracking, wired-up header/saved-route search with difficulty filters, and a #global-loader to eliminate the initial login screen flash.",
        "In TaskTrackr (Priority Toggling): Fixed star importance toggling on Low-priority (1) tasks and made star icons visible on touch devices; unified context-menu priority changes through toggleTaskPriority() with Firestore local_tasks persistence, historyCache support, and Kanban/Eisenhower/priority-sort re-rendering; and made the Side Panel priority indicator interactive with clickable None/Low/Med/High pills.",
        "In Analyser (Modal Visibility): Added .modal.hidden { display: none !important; } so custom .modal display: flex rules no longer override Tailwind's .hidden class on page load, and updated showDeleteSourceModal()/hideDeleteSourceModal() and showDeleteTagModal()/hideDeleteTagModal() to toggle .hidden consistently."
    ]
},
    {
    version: "v17.26.0-alpha",
    date: "2026-12-01",
    changes: [
        "In Suite-Wide Design Tokens & Theming (src/input.css, SharedNav & 31 Pages): Added canonical :root and .dark/.dark-mode CSS custom properties (--bg-color #f3f4f6/#111827, --card-bg #ffffff/#1f2937, --input-bg #f9fafb/#374151, --text-primary, --text-secondary, --border-color, --primary, --primary-hover, --primary-rgb) plus unified base body typography and focus rings; wired SharedNav.injectGlobalStyles() to set --primary/--primary-hover/--primary-rgb dynamically from each app's themeColor; updated SharedNav.applyTheme() to sync documentElement.style.backgroundColor and theme-color (#111827 / #f3f4f6); standardized early theme-init scripts (with themeAuto support), Inter font loading, and <body> surface classes across 31 active pages, removed duplicate scrollbar CSS, and cleaned up conflicting :root/html.dark overrides in RecipeManagr style.css.",
        "In Suite-Wide Headings, Crisp Cards & Modals (src/input.css & 29 Apps): Added .app-heading, .app-subheading, .app-section-title, .app-card-interactive, .app-input/.app-select/.app-textarea, .app-btn/.app-btn-primary/.app-btn-secondary/.app-btn-danger/.app-btn-ghost, and .app-badge; normalized <h1> page titles to .app-heading and 260+ <h2> section headings to .app-section-title; replaced 200+ diffuse shadow-lg/xl/2xl classes and heavy custom box-shadows/non-modal backdrop-blur rules with crisp shadow-sm + border-gray-200/dark:border-gray-700; unified 38 rounded-3xl and 17 rounded-lg/xl padded section cards to rounded-2xl; and aligned custom modal CSS in Analyser, FoodTrackr, HealthManagr, MoneyManagr, and PlantTrackr with .app-modal-backdrop and .app-modal-panel.",
        "In Suite-Wide Form Controls, Buttons & Page Containers (30 Apps & sw.js): Standardized form inputs, selects, textareas, and padded action buttons to rounded-xl with unified --primary focus rings; aligned main container padding (px-4 sm:px-6 py-5 md:py-8 pb-24 md:pb-10) in Account, Changelog, and MoneyManagr; rebuilt minified output.css; and bumped version.js to v17.26.0-alpha and sw.js LATEST_VERSION to 2.0.22."
    ]
},
    {
    version: "v17.25.0-alpha",
    date: "2026-11-30",
    changes: [
        "In Suite-Wide Modals (src/input.css, shared-dialog.js & 23 Apps): Added unified modal component classes (.app-modal-backdrop, .app-modal-panel, .app-modal-header, .app-modal-title, .app-modal-close) with a consistent dimmed blurred backdrop (bg-black/65 backdrop-blur-sm), mobile bottom-sheet -> desktop centered layout, safe-area bottom padding, and 1rem rounded corners; migrated Tailwind modals across BookTrackr, Dailies, HydrationTrackr, LightManagr, Loggr, NoteTrackr, Palette, PDF Tools, PetManagr, PodTrackr, Public Recipes, RecipeManagr, RouteTrackr, TaskTrackr, VehicleManagr, VidTrackr, WarrantyTrackr, and Work, and aligned custom-CSS modals in Analyser, FoodTrackr, HealthManagr, MoneyManagr, and PlantTrackr.",
        "In Suite-Wide Typography, Page Spacing & Cards (src/input.css & Apps): Added global font-sans antialiased base styling plus .app-page (consistent max-w-7xl container, horizontal padding, and mobile bottom-nav clearance) and .app-card primitives, applying them across BookTrackr, Converter, Palette, PlantTrackr, PodTrackr, VidTrackr, and WarrantyTrackr and aligning card corner radii (with sw.js bumped to 2.0.21).",
        "In VidTrackr & SharedNav (Mobile Header Overflow): Removed els.searchContainer.classList.remove('hidden') in VidTrackr so #search-container keeps its hidden sm:block responsive visibility on mobile instead of rendering alongside #mobile-search-toggle, and changed SharedNav's right header container from shrink-0 to shrink min-w-0 to prevent horizontal overflow on narrow viewports."
    ]
},
    {
    version: "v17.24.0-alpha",
    date: "2026-11-30",
    changes: [
        "In VidTrackr (Episode History Loading): Fixed past watches not loading on episode detail pages (and show season views) on devices without a full local history cache while ratings still appeared; resolved showInfo and item IDs before running localHistoryFetch() and added targeted Firestore queries (itemId and media.show.ids.tmdb) in localHistoryFetch() and loadEpisodes() so watches older than the initial 200-item snapshot load reliably.",
        "In FoodTrackr (Sticky Summary): Fixed the Today's Summary date navigator card overlapping the top SharedNav header by lowering its z-index from z-40 to z-20 and offsetting its sticky position to top-[72px] md:top-[84px].",
        "In SharedNav (Toasts & Account Settings): Fixed long toast messages truncating by switching showToast() from truncate/w-max/rounded-full to break-words/w-fit max-w-full/rounded-2xl; moved Account Settings out of the Utilities grid into the Hub header and a dedicated #nav-account-btn icon in the SharedNav bar.",
        "In Hub & App Categorisation (index.html & SharedNav): Moved NoteTrackr from Daily & Tracking to Utilities, moved LightManagr from Utilities to Management, and updated SharedNav's hubApps/hubTools lists and grid-cols-8 tools layout.",
        "In Utility Apps Banner Style (SharedNav & Utilities): Added isUtility mode to AppNavigation matching NoteTrackr's minimal header (Back-to-Hub arrow, tinted icon badge, app title, optional tabs, Account Settings link, and theme toggle) and applied it across Work, LabelGenerator, PDF Tools, Converter, Palette Generator, IconGenerator, and Time Tool (with sw.js bumped to 2.0.20)."
    ]
},
    {
    version: "v17.23.0-alpha",
    date: "2026-11-29",
    changes: [
        "In PDF Tools (HTML / Web / MHTML to Vector PDF): Added a new HTML & Website to PDF tool (#panel-htmltopdf) supporting public Website URLs, pasted/dropped HTML, Markdown, and Chrome Single-File (.mhtml/.mht) snapshots, plus a Login-Walled Page tab with a Snapshot-to-HTML bookmarklet and CSP-proof DevTools Console snippet.",
        "In PDF Tools (Live PDF Preview & Layout Controls): Added an in-page Live PDF Preview powered by pdf.js with auto-refresh on option changes, defaulted to Print Stylesheet + 0mm margins, and added Paper Size (A4, Letter, Legal, A3, Continuous Single Page), Orientation, Viewport Width presets (390px–1920px), Scale, Clean Reader Mode, Hide Sticky Banners, Unlock Scroll Containers, and Custom CSS Override, with automatic loading into the PDF Tools workspace.",
        "In Cloud Functions (renderHtmlToPdf) & Service Worker (sw.js): Added exports.renderHtmlToPdf (2GiB, Puppeteer + @sparticuz/chromium with local Windows Chrome/Edge fallback, SSRF protection, and native file:// MHTML rendering) and bumped sw.js LATEST_VERSION to 2.0.19."
    ]
},
    {
    version: "v17.22.0-alpha",
    date: "2026-11-29",
    changes: [
        "In Service Worker & Caching (sw.js): Bumped LATEST_VERSION to 2.0.18 to purge stale lifeblogging-hub-2.0.17 caches (fixing HydrationTrackr staying on older cached builds), switched local HTML/navigation requests to Network-First with cache: 'no-cache' and a 2.5s timeout fallback to cache for slow/offline connections, and added cache: 'no-cache' to background asset revalidation.",
        "In VidTrackr (Optimistic Logging & Next-Episode Auto-Advance): Updated logWatchToFirebase() and handleAction() to update RAM/session caches optimistically and run Firestore/Trakt writes in the background without blocking the UI loader, so marking an episode watched immediately opens the Next Episode auto-advance modal even while syncing in the background.",
        "In TaskTrackr (Background Sync & Completion): Fixed race conditions when completing a task during background sync by resolving _tempIdMap IDs in completeTask(), preserving and remapping queued completions/edits in syncPendingTasks() with automatic follow-up sync, preventing fetchAllData() from resurrecting mid-sync completed/deleted tasks, and adding a subtle cloud-sync indicator on temp_ task cards.",
        "In Loggr (Quick Log): Added a 1–5 'Socialness' quick log section at the end of Quick Log (logging to dailies/socialness) and added lightweight delegated click-highlight feedback across all Quick Log button groups.",
        "In Landing Page (www/landing): Redesigned the new-user welcome page with dark-mode support and synced theme-color/PWA manifest metadata, a sticky glassmorphic navbar, an interactive multi-tab suite preview card, a 4-pillar modular app showcase, privacy/offline highlights, a 3-step onboarding flow, and an expandable FAQ accordion."
    ]
},
    {
    version: "v17.21.0-alpha",
    date: "2026-11-28",
    changes: [
        "In Suite-Wide Toasts (SharedNav): Unified showToast() across BookTrackr, HydrationTrackr, MoneyManagr, and VidTrackr to route through SharedNav's window.showToast / nav.showToast, removing duplicate #toast-container / #toast-box / #toast DOM elements and custom .toast CSS while preserving VidTrackr's Trakt error suppression.",
        "In PWA & <head> Standardisation: Added <link rel=\"manifest\" href=\"/manifest.json\"> to the 12 apps missing it (BookTrackr, IconGenerator, JournalTrackr, LabelGenerator, LightManagr, MoneyManagr, NoteTrackr, PodTrackr, RouteTrackr, Time, VidTrackr, and Work), added viewport-fit=cover across 26 active apps, and updated SharedNav.applyTheme() to dynamically sync <meta name=\"theme-color\"> (#111827 dark / #f9fafb light).",
        "In Assets & CSS Cleanup: Updated FontAwesome from 6.4.0 to 6.5.1 and added a favicon in Landing, replaced the broken ./favicons/clock.svg reference in Time with an inline SVG clock icon, removed the redundant www/input.css entry file, and rebuilt minified output.css."
    ]
},
    {
    version: "v17.20.0-alpha",
    date: "2026-11-28",
    changes: [
        "In Suite-Wide Boot & Memory (version.js & Exporters): Switched 14 remaining apps (Account, Analyser, Dailies, FoodTrackr, HealthManagr, LightManagr, Log, PDF Tools, PlantTrackr, PodTrackr, TaskTrackr, VehicleManagr, VidTrackr, and Work) from importing the 7,500-line /changelog-data.js to the lightweight /version.js export, added deferred URL.revokeObjectURL() cleanup across file/backup exporters in Account, PodTrackr, HealthManagr, VehicleManagr, PlantTrackr, and Time, and added defer to synchronous <head> CDN scripts in FoodTrackr (Sortable.min.js, html5-qrcode.min.js) and TaskTrackr (Sortable.min.js, canvas-confetti, marked.min.js).",
        "In SharedNav & Service Worker: Stored and cleaned up notificationsUnsubscribe in listenToNotifications() on auth changes, reused a single BroadcastChannel('app-notifications') instance in SharedNav while closing channels immediately after postMessage() in sw.js, replaced O(N) cache.keys() scans on clean-URL cache misses with direct cache.match() lookups, and capped lifeblogging-external-assets-v2 at 100 entries on activate.",
        "In Dashboard, MoneyManagr, PlantTrackr & FoodTrackr (Listener Leaks): Added cleanupListeners() on auth re-entry and replaced stacked click binding on #toggle-cooking-view in Dashboard; tracked and unsubscribed all 8 remaining Firestore listeners in MoneyManagr; tracked the 5 settings onSnapshot listeners in PlantTrackr; and tracked sourdoughSettingsUnsub, deduplicated window listeners, and cleared deletedItemsMemory on Undo in FoodTrackr.",
        "In TaskTrackr, LightManagr, PDF Tools & PodTrackr: Replaced TaskTrackr's permanent 150ms URL-polling setInterval with a one-time boot check + WidgetAction listener and cleaned up #side-pane transitionend listeners; added an in-flight isRefreshingLights guard to LightManagr's 1s polling loop; added blob URL revocation, pdfJSDoc.destroy() + pdfBytes cleanup in resetTool(), and per-page canvas zeroing in PDF Tools; and added limit(500) to PodTrackr's renderDashboard() history query plus dailyAvgChartInstance.destroy() in renderYearlyStats().",
        "In Suite-Wide DOM & Input Performance: Eliminated repeated innerHTML += concatenation inside render loops in Dashboard (renderTickTickTasksList, renderPlantsWidget, renderPetsWidget), MoneyManagr (renderPreviewTable), HealthManagr (renderStockTab), RecipeManagr (renderModalLabels and shopping planner lists), and FoodTrackr (openPreviewMealModal); and added 120–150ms debouncing to live editor and search inputs in Work, RecipeManagr, FoodTrackr, HealthManagr, and PlantTrackr."
    ]
},
    {
    version: "v17.19.0-alpha",
    date: "2026-11-28",
    changes: [
        "In VidTrackr (Header Search & Detail Performance): Restored the desktop and mobile header search bar by updating the headerRight DOM selector to match SharedNav's w-full max-w-[1600px] wrapper, kicked off prefetchAdjacentEpisodes() immediately for TMDB episodes instead of waiting for history/detail rendering, and skipped the blocking 2500-doc Firestore getDocs scan in localHistoryFetch() once initial history sync has populated memory.",
        "In VidTrackr (Auto-Advance & Watch History): Added silentRefresh mode to renderDetail() so clicking 'Stay Here', editing/removing a rating, or deleting a watch log updates the loaded page in-place without scrolling to the top, flashing a skeleton, or rebooting from stale cache; updated renderDetail() to refresh the DOM when fresh HTML differs from cache; displayed the prefetched next episode title in #auto-advance-modal; separated Your Rating into its own dedicated entry at the top of the Watch History accordion (with platform badges on individual watch logs); and fixed deleteHistoryItem() so deleting one watch log removes only that specific entry from Firestore, RAM, localStorage, and Trakt."
    ]
},
    {
    version: "v17.18.0-alpha",
    date: "2026-11-27",
    changes: [
        "In PetManagr (Dashboard & Weight Analytics): Added per-pet filter pills, a 4-card KPI bar (Active Pets, Due/Overdue, Care Logs, YTD Care Spend), 1-tap 'Done' completion on Care Reminders with automatic follow-up resolution, Quick Actions, a mobile Quick Log FAB, and a multi-pet dark-mode-aware Weight Trends chart with latest weight & delta summaries.",
        "In PetManagr (Pet Profiles & Health Passport): Expanded pet profiles with Species, Sex, Target Weight, Microchip/ID, Vet Clinic & Phone (with clickable tel: links), Insurance, Care Notes, and a 6-color accent + 24-icon picker; added a tappable Pet Health Passport modal (#pet-detail-modal) and touch-accessible card action buttons.",
        "In PetManagr (Treatments, Logging & History): Added treatment categories, frequency presets (7d–365d), and inline frequency editing; expanded activity types (Vaccination, Dental, Diet/Feeding, Symptom/Health) with optional Cost, Provider/Vet, and quick due-date offsets (+14d/+30d/+90d/+1yr); upgraded Edit Activity to support all fields plus Duplicate; and added debounced History search, Pet/Type/Date-Range filters, filtered spend totals, and 50-row Show More pagination.",
        "In PetManagr (Reliability, Auth & Backup): Added #loading-state splash, Enter-to-submit auth with password toggle and Forgot Password, Firestore persistentLocalCache + experimentalAutoDetectLongPolling, onSnapshot cleanup on sign-out, escapeHtml() XSS protection, local-date parsing fixes, Weight Unit (kg/lbs) & Currency preferences, Blob JSON/CSV exports, and JSON Backup Import.",
        "In HydrationTrackr (Streaks, Dashboard & History): Implemented real updateStreaks() (Goal Streak, Logged Days, Best Streak) respecting dayReset and FoodTrackr settings, added a live pace badge, Today's Drinks timeline with 1-tap Undo Last, and Today's Drink Mix breakdown; fixed UTC vs. local-date chart grouping, added monthly grouping for Year/All views, a Daily Goal dashed chart line, Goal Met % card, Drink Type filter, working multi-select bulk delete, and fixed Edit/Delete support for legacy hydrationtrackr logs.",
        "In HydrationTrackr (Settings, Reminders & Reliability): Wired up working CSV/JSON export and batched CSV import, live reminder permission requests + Test Notification, replaced the heavy /changelog-data.js import with /version.js, switched to root-relative /shared-nav.js, enabled Firestore persistentLocalCache + experimentalAutoDetectLongPolling, cleaned up onSnapshot listeners on sign-out, added #loading-state + upgraded Auth UX, and added escapeHtml() XSS protection."
    ]
},
    {
    version: "v17.17.0-alpha",
    date: "2026-11-26",
    changes: [
        "In PDF Tools (Rotated & Landscape Viewer Spacing): Replaced CSS transform: rotate() on Organise grid thumbnails and Inspect previews with native pdf.js viewport rotation rendering so rotated landscape pages size cleanly without clipping or phantom portrait gaps, centered .page-thumbnail cards for mixed-orientation rows, and fixed .preview-container overflow/fit-mode centering so wide landscape pages scroll without left-edge clipping.",
        "In PDF Tools (Organise & Metadata Workflow): Upgraded the Organise toolbar with live active page counts, an Unapplied changes badge, Rotate All (+90°), Reverse Order, Large/Compact thumbnail toggle (re-rendering Large thumbnails at 1.2x scale for crispness), Reset, per-thumbnail Inspect buttons, and separate Apply to Workspace / Apply & Download actions that reload the clean organised PDF without stacking prefixes. Enhanced the Metadata modal with Language (BCP 47), Custom Properties (Info dictionary key/value pairs), Application (Creator) labeling, Set to Now, Strip All, Save to Workspace / Save & Download, and workspace banner size/page-count summaries.",
        "In PDF Tools (Watermark): Fixed off-center rotated watermark placement in handleWatermark by offsetting from the rotated text center (cos/sin of rotation + page rotation), added color picker and Bold Font controls, and reloaded the watermarked PDF into the live preview."
    ]
},
    {
    version: "v17.16.0-alpha",
    date: "2026-11-25",
    changes: [
        "In SharedNav & Suite-Wide Dialogs: Extracted a unified, dark-mode-aware mobile-first dialog modal into /shared-dialog.js (auto-injected #shared-app-dialog-modal with bottom-sheet mobile layout, contextual icon badges, var(--primary) theming, 16px mobile input sizing, Enter/Escape support, and sequential call queueing), wired it into SharedNav and sw.js (plus standalone imports in NoteTrackr and Time), and replaced all remaining native alert(), confirm(), and prompt() calls across the suite.",
        "In Service Worker & Standalone Apps: Added /sw.js registration to the 14 apps that were missing it (Dashboard, IconGenerator, JournalTrackr, LabelGenerator, LightManagr, MoneyManagr, PlantTrackr, PodTrackr, RouteTrackr, TaskTrackr, Time, VehicleManagr, VidTrackr, and Work) so direct/PWA launches receive cache updates, and standardized Log from ../sw.js?v=... to /sw.js to prevent cross-app SW re-install cycles.",
        "In Suite-Wide GPU & Render Performance: Trimmed remaining backdrop-blur* utility classes and backdrop-filter: blur(...) CSS rules across 18 apps (including VidTrackr, RecipeManagr, PlantTrackr, FoodTrackr, TaskTrackr, Analyser, VehicleManagr, and others) and rebuilt minified output.css.",
        "In Suite-Wide Loading Speed: Made FontAwesome (30 links) and Google Fonts (39 links) non-render-blocking via media=\"print\" onload=\"this.media='all'\" with <noscript> fallbacks, added defer to 12 synchronous Chart.js / chartjs-adapter-date-fns script tags across 10 apps, added <link rel=\"modulepreload\"> for /shared-nav.js, /shared-dialog.js, and /version.js across 29 files, and added early inline <head> dark-mode paint scripts to 26 sub-apps to eliminate white flashes on cold launches."
    ]
},
    {
    version: "v17.15.0-alpha",
    date: "2026-11-25",
    changes: [
        "In SharedNav: Fixed the header and mobile bottom navigation appearing transparent in some apps by adding a solid bg-white / dark:bg-gray-900 base, safelisting theme gradient utilities (from-*-50/70 and dark:from-*-900/20) in tailwind.config.js, and adding w-full to <header> so flex-centered layouts don't shrink it.",
        "In SharedNav: Improved responsive fit across mobile, iPad, and desktop—switched the header inner wrapper from container to w-full max-w-[1600px], staggered md:/lg:/xl: breakpoints for tab padding, font sizes, search input width, and app title visibility (xl:inline for 5+ tab apps), added .hide-scroll CSS to injectGlobalStyles(), and tightened mobile Hub, sync indicator, and bottom-nav icon sizing.",
        "In HealthManagr: Overhauled mobile responsiveness—raised .modal z-index above the bottom nav with safe-area bottom clearance and 100dvh max-height, removed inherited 150px min-height on mobile .calendar-day agenda cards, displayed Left/Right eye pills side-by-side in #lens-week-view, converted Dashboard #full-calendar to a stacked mobile agenda, and tightened mobile padding, chart heights, Grooming grid spacing, table cells, and #auth-container."
    ]
},
    {
    version: "v17.14.0-alpha",
    date: "2026-11-24",
    changes: [
        "In VidTrackr: Fixed the 'Stay Here' and 'Next Ep' auto-advance modal buttons to properly use cached pages (vt_detail_v1_episode_... and adjacentEpisodeCache), populate vt_optimistic from prefetched episode data, defer background detail re-renders until the user chooses an action, show the loading indicator when a network fetch is required, and align Trakt/TMDB show IDs.",
        "In FoodTrackr: Compacted the mobile Daily Log meal boxes and food item cards (reduced nested .log-section / .log-item padding, inline calorie & source/quantity layout, slimmed action buttons, and added bottom-nav clearance) so multiple meals fit cleanly on mobile screens.",
        "In FoodTrackr & Dashboard (Sourdough Tracker): Upgraded Sourdough Tracker for mobile, tablet, and desktop with a responsive 2-column modal, 4-card stats bar (Starter Age, Last Fed, Avg Hydration, Total Feeds), status pill, Quick Ratio Presets (1:1:1, 1:2:2, 1:3:3, 1:5:5), Repeat Last Feeding, Total Weight calculation, optional Flour Type & Temp (°C) fields, Feeding Ledger search/filtering, clickable photo thumbnails, and ratio/hydration metadata on the Dashboard Sourdough widget.",
        "In Dashboard: Improved mobile layout and widget responsiveness with a 2-column mobile grid for compact stat cards (Water, Calories, Sourdough, Fan), full-width mobile spans for dense list/tabbed widgets, stacked header controls with larger touch targets, and bottom-nav clearance.",
        "In TaskTrackr: Fixed the right-side details title box (#sp-title-edit) opening with an unnecessarily tall height by resetting height to 0px before measuring scrollHeight, cancelling stale timers, and waiting for the desktop pane width transition to finish; also optimized mobile layout with slimmer compact-mode checkbox columns, a non-overflowing filter bar, hidden mobile scrollbar, and extra bottom-FAB clearance."
    ]
},
    {
    version: "v17.13.0-alpha",
    date: "2026-11-23",
    changes: [
        "In VidTrackr: Fixed Continue Watching (Up Next) not loading on initial boot without manually refreshing Progress—deferred Up Next calculation until initial Firestore history sync completes instead of caching an empty [] result, bypassed stale empty Up Next caches when history/playback is present, persisted fullHistoryMemoryCache across reloads, and made Series Progress in the Progress tab calculate automatically in the background.",
        "In VidTrackr: Significantly upgraded Show and Season views—added a richer Series Progress card with watched/remaining episode counts and rewatch-aware Next Episode resolution, highlighted the active Up Next season and release year on the Seasons grid, added 1-tap horizontal Season Switcher pills, season progress/runtime summary, All/Unwatched/Watched filter pills, 1→N / N→1 sort toggle, batch 'Mark Season Watched' logging, air dates/runtimes/Upcoming badges on episode cards, and fixed interlaced special episode links."
    ]
},
    {
    version: "v17.12.0-alpha",
    date: "2026-11-23",
    changes: [
        "In TaskTrackr & VidTrackr: Fixed both apps failing to load when accessed via clean URLs (/tasktrackr, /vidtrackr) by switching their api_keys.js imports from relative paths (./api_keys.js) to root-relative paths (/tasktrackr/api_keys.js, /vidtrackr/api_keys.js).",
        "In Lifeblogging Hub & Service Worker: Extracted a lightweight /version.js module so SharedNav and the Hub no longer download and parse the 500KB+ changelog-data.js on every boot, lazy-loaded Firestore on the Hub until the 12-hour profile check is due, and trimmed sw.js (v2.0.17) install pre-caching to the core Hub shell for much faster initial loads on older iPads.",
        "In VidTrackr: Fixed cross-device Recently Watched and Continue Watching updates by enabling experimentalAutoDetectLongPolling for iPadOS Safari, merging onSnapshot updates into fullHistoryMemoryCache, invalidating local Up Next caches when remote history changes, deduplicating optimistic logHistory() cache entries by document ID, and cleaning up historyUnsubscribe on sign-out.",
        "In HealthManagr: Removed the global !important border-radius overrides (Soft UI rounding), removed heavy backdrop-filter: blur() from opaque cards/.stats-box and blur-xl/2xl/3xl from decorative blobs to fix GPU clipping on Lens Usage History and improve PC/iPad load performance, made Eye Health Records span full width (md:col-span-2), and fixed the Lens History calendar not rendering when no recent logs exist (plus added mobile stack styling for #lens-calendar).",
        "In FoodTrackr: Removed stray non-breaking space characters inside .sub-tab-nav so the sub-tab pills have consistent spacing."
    ]
},
    {
    version: "v17.11.0-alpha",
    date: "2026-11-23",
    changes: [
        "In SharedNav: Improved responsive layout across mobile, iPad, and desktop—delayed the header app title text to lg:, tightened md: tab padding so tablet tab bars don't crowd, moved version/SW/Hide Nav metadata into a non-overlapping header sub-row, scoped mobile bottom padding to <768px so iPad/desktop have no dead bottom space, added a header Command Palette button (#nav-cmd-btn) for touch devices, anchored dropdowns with position: fixed + viewport clamping, removed heavy backdrop-blur from sticky/fixed bars for smoother iPad GPU scrolling, and deduplicated BroadcastChannel notification handling.",
        "In Lifeblogging Hub & Service Worker: Improved loading speed on all devices (especially older iPads like iPad Air 2) by switching same-origin assets in sw.js to Stale-While-Revalidate, caching pinned Firebase 11.6.1 SDK modules Cache-First, batching SW install pre-caching, adding <link rel=\"modulepreload\"> for shared-nav.js and changelog-data.js, loading Google Fonts and FontAwesome asynchronously, lazy-loading Firebase Messaging after auth resolves, caching the user's displayName in localStorage, and enabling Firestore persistentLocalCache."
    ]
},
    {
    version: "v17.10.0-alpha",
    date: "2026-11-23",
    changes: [
        "In MoneyManagr: Fixed critical bugs including duplicate legacy calculateSplitPreview() and confirmSplit() definitions that overwrote the 5-mode Split Bill flow, single-color Spending Breakdown doughnut slices, and updateWeeklyTracker() summing income instead of weekly spending.",
        "In MoneyManagr: Improved performance by bounding the initial moneyLogs onSnapshot listener (250 records with 'Load Older Transactions from Cloud'), debouncing Activity/Inbox/Duplicate search inputs (180ms), adding DocumentFragment rendering with 'Show More' pagination, lazy-loading Chart.js on the Tools tab, updating the Time Machine projection chart in-place without destroying/recreating it on slider drag, and batching bulk Firestore writes via commitBatch().",
        "In MoneyManagr: Upgraded desktop and mobile UI/UX with a 2-column max-w-6xl desktop dashboard layout, a mobile Quick Log FAB and desktop Quick Log button (#quick-tx-modal for Expense/Income/Transfer), 16px inputs to prevent iOS Safari auto-zoom, offset sticky date headers, synced Dark Mode + Chart.js theming, Auth form UX (Enter submit, password toggle, Forgot Password), Esc/n keyboard shortcuts, .modal-overlay.hidden CSS fix, and a custom #confirm-modal replacing native confirm() dialogs.",
        "In MoneyManagr: Added Auto-Categorization Rules (merchant memory in moneyRules with #rules-modal and automatic Inbox pre-fill), true Account-to-Account Transfers, Period-filtered Spending Breakdown + 6-month Cashflow & Savings Rate chart, 1-tap IOU Settle Up (#settle-modal), actionable Subscriptions Due banner with weekly/monthly/yearly intervals, editable Weekly Spend Limit, Budget deletion & daily allowance + Home preview, and lossless JSON Backup & Restore.",
        "In MoneyManagr: Added automatic Transfer Match detection (#transfer-match-modal) when categorizing Inbox transfers/saves so matching opposite-side logs or pending items are flagged for confirmation and linked without double-counting, switched CSV Import conflicts to overwrite existing matches by default for higher accuracy, and added a persistent Audit Trail (moneyAuditLogs + #audit-modal) recording all import overwrites and linked transfers."
    ]
},
    {
    version: "v17.9.0-alpha",
    date: "2026-11-22",
    changes: [
        "In VehicleManagr: Fixed critical bugs including dropped service costs in renderDashboard() (costs.service), missing insuranceExpiry in saveMetadata(), unreset checkboxes after saveEntry(), missing consumable/expense fields in Edit Modal, and full history + inventory batched cleanup on vehicle deletion.",
        "In VehicleManagr: Eliminated Firestore onSnapshot listener leaks in loadVehicles() and loadInventory(), enabled initializeFirestore() with persistentLocalCache, added requestAnimationFrame coalescing (scheduleRender) with active-tab gating, debounced search inputs, paginated Activity Log (30/page), in-place Chart.js updates, deferred CDN scripts, and client-side receipt image compression.",
        "In VehicleManagr: Upgraded desktop and mobile UI/UX with a styled #app-dialog-modal (replacing native confirm() dialogs), mobile card view for History, touch-visible inventory delete buttons, labeled mini-FABs with safe-area clearance, iOS-friendly 16px inputs with decimal keypads, dark-mode contrast fixes, Esc/Enter keyboard shortcuts, an in-app receipt lightbox (#receipt-modal), compact Vehicle Health & Stats layout, and a 'Set tank' shortcut.",
        "In VehicleManagr: Implemented Trips tab statistics & trip list with business claim calculation, Tyre Tread wear prediction, Dashboard date-range filters, Loyalty Savings & Cheapest Station badges, a Spending by Category doughnut chart, configurable Units/Currency/Intervals in Settings, Repeat Last Fill, EV kWh support, and flattened CSV export.",
        "In VehicleManagr: Added automatic missed-fill anomaly detection & ghost mode (#ghost-anomalies-toggle) with a faded dashed average bridge on Fuel Efficiency Trend, ghosted median tank bars on Distance Between Fueling, clean Average MPL / Current Cost/Mi calculations, and a manual 'Missed Prev. Fill' flag.",
        "In VehicleManagr: Overhauled the Statutory compliance flow (MOT, Road Tax, Car Insurance) with clickable Dashboard cards and alerts, an 'Auto-Updates Glovebox Expiry' panel in Log forms (+6 Mo / +1 Year shortcuts & Auto-Renew toggle), explicit MANUAL vs SCHEDULED badges alongside days remaining, editable Renewal Mode & Expiry Date inside the History Edit Modal, and a dedicated 'Statutory' filter pill in Activity Log."
    ]
},
    {
    version: "v17.8.0-alpha",
    date: "2026-11-22",
    changes: [
        "In VidTrackr: Eliminated mobile GPU lag and background clogging by removing per-card mobile backdrop-filter blur rules, removing the duplicate startup getDocs(qHistory) read before onSnapshot, deferring history localStorage serialization to requestIdleCallback, deduplicating concurrent fetchTMDB() requests, throttling mobile enrichTMDBImages() (6 per chunk) and loadUpNext() (5 per batch) concurrency, and skipping redundant post-sync Dashboard refreshes when ratings/playback haven't changed.",
        "In VidTrackr: Optimized #trailer-modal, #list-modal, #quick-rate-modal, #import-preview-modal (with horizontal table scroll), and #auto-advance-modal for mobile with bottom-nav clearance and dynamic viewport height constraints.",
        "In VidTrackr: Fixed double show names (e.g. 'Show: Show: Episode') on Recently Watched episode cards in createCardHtml(), fixed '%27' apostrophe encoding in optimistic detail skeleton payloads (vt_optimistic), and added a relative age indicator (e.g. '(28 yrs 9 mths ago)') next to the First aired date on Episode Detail pages.",
        "In PlantTrackr: Added active-tab render gating to scheduleRender() (flushDirtyForTab on tab-changed) so background onSnapshot bursts only render the visible tab, coalesced weather/lawn/compost Dashboard updates, pre-indexed logsByPlant and locById Maps in renderDashboard() to eliminate O(plants × logs) scans, deferred pt_boot_ cache writes to requestIdleCallback, and removed backdrop-blur from repeating plant card buttons.",
        "In PlantTrackr: Fixed mobile modal clipping across all modals by updating .modal-overlay, .modal-content, .modal-header-sticky, #photo-modal, and #quick-log-modal to sit cleanly above the fixed mobile bottom nav bar with responsive repot field grids."
    ]
},
    {
    version: "v17.7.0-alpha",
    date: "2026-11-21",
    changes: [
        "In PlantTrackr: Switched Firestore to initializeFirestore() with persistentLocalCache (persistentMultipleTabManager), added a localStorage boot cache (pt_boot_<uid>) for instant startup rendering, and coalesced initial onSnapshot redraws via requestAnimationFrame (scheduleRender).",
        "In PlantTrackr: Upgraded renderPlants() and renderHistory() with O(1) Map lookups, progressive batch rendering (24 plants / 30 journal rows via DocumentFragment + IntersectionObserver), delegated click handlers, and eliminated all 16 innerHTML += DOM-thrashing loops.",
        "In PlantTrackr: Fixed duplicate watering logs caused by global quick-water-btn listener attachment in renderDashboard() and added a double-submit guard on #submit-log-btn.",
        "In PlantTrackr: Replaced all 22 native prompt()/confirm() dialogs with a reusable #app-dialog-modal (appConfirm/appPrompt) and removed user-scalable=no from the viewport meta tag.",
        "In PlantTrackr: Fixed #view-plant-modal on mobile so the footer action bar sits in a non-overlapping flex column cleanly above the bottom nav bar, tightened the Dashboard to fit more on one screen, and compacted the My Garden header with single-line scrollable sub-tabs and a collapsible Filters drawer."
    ]
},
    {
    version: "v17.6.0-alpha",
    date: "2026-11-21",
    changes: [
        "In RecipeManagr: Drastically improved startup and scrolling performance by adding stale-while-revalidate localStorage caching for recipesCache (with safe Firestore Timestamp/seconds date formatting), precomputing a _searchText index per recipe, removing a duplicate un-debounced search listener, switching #recipe-list to progressive 24-card batch rendering via IntersectionObserver with event delegation, replacing external placehold.co requests with inline icon placeholders, caching last-cooked and Timeline history queries, and fixing modal click/timer listener leaks.",
        "In RecipeManagr: Upgraded the browse and filter UI by restoring the Sort selector (#sort-by-select: A–Z, Newest, Top Rated, Quickest), adding a live recipe count (#recipe-count-label) and active filter badges, adding a horizontally scrollable Quick Filter Chip bar (All, 4★+, ≤30m, Breakfast, Lunch, Dinner, Dessert, Public), fixing list-card V2 badge clipping, and turning the mobile filter panel (#dashboard-filters-card) into a fixed bottom sheet (fixing a duplicate toggle bug that left an empty box).",
        "In RecipeManagr: Overhauled the mobile Recipe Detail modal (#recipe-detail-modal) with full-bleed mobile sizing, a compact non-clipping V2 badge, a mobile All | Ingredients | Instructions segmented view switcher (#mobile-recipe-view-tabs), side-by-side yield/unit controls, touch-visible tab close and note buttons, and a clean bottom action bar (Cook, Edit, Plan, Log, and a More popover for Share, Flowchart, Print, Duplicate, and Delete).",
        "In RecipeManagr: Overhauled the mobile Meal Planner and Cook Mode—added a Meal Plan Picker modal (#meal-plan-picker-modal) and Meal Slot Recipe Picker (#meal-slot-recipe-picker-modal) with a mobile day switcher (#meal-plan-day-tabs) to replace native prompt() dialogs and desktop-only drag-and-drop; in Cook Mode, added body.cook-mode-active rules to hide shared-nav bars, a top step progress bar (#cook-progress-bar), and horizontal touch swipe navigation.",
        "In RecipeManagr: Added a persistent floating Active Timer dock (#floating-timer-dock + window.timerManager) synced with both Recipe Detail and Cook Mode timers, fixed renderTextWithTimers() to detect unparenthesized durations and ranges (e.g. '15-20 minutes', '2 mins', '1.5 hours') with styled .timer-btn pills and Cook Mode bottom-button fallback, and replaced all remaining native prompt()/confirm() dialogs with a reusable #app-dialog-modal (appPrompt/appConfirm)."
    ]
},
    {
    version: "v17.5.0-alpha",
    date: "2026-11-21",
    changes: [
        "In VidTrackr: Redesigned the Log & Rate modal (#scrobble-modal) into a 2-column desktop layout so all controls fit on one screen without scrolling, added mobile bottom-nav clearance (pb-[calc(76px+env(safe-area-inset-bottom,0px))]) and dynamic viewport max-height so action buttons are never cut off on mobile, and guarded swipe-to-dismiss to only trigger when scrolled to the top.",
        "In VidTrackr: Fixed a bug where unwatched Up Next episodes showed 'Watched before' and 'Log Rewatch' by guarding parseInt() on composite TMDB episode IDs (e.g. showId-season-episode) in configureScrobbleModalRatingUI() and resetting #confirm-log back to 'Log Only' inside enableRewatchRating().",
        "In VidTrackr: Fixed Watch History cards on mobile by moving the Rate and Delete buttons out of absolute positioning into a non-overlapping flex row alongside the timestamp/runtime/logged badges, and applied card-horizontal styling for tighter vertical spacing.",
        "In VidTrackr: Upgraded the Settings page (renderSettings) to a 2-column desktop grid, fixed the Trakt migration progress badge count (out of 8 modules), added light-mode-compatible card/border colors, and batched Firestore history wipe deletes via writeBatch() in chunks of 500.",
        "In VidTrackr: Improved mobile UX and accessibility by wiring up a mobile header search toggle (#mobile-search-toggle) for #mobile-search-bar, changing Quick Rate (#quick-rate-modal) to a 5x2 mobile grid, removing user-scalable=no with 16px mobile inputs to prevent iOS auto-zoom, adding safe-area-inset-bottom offsets, and scoping hover-lift effects to @media (hover: hover).",
        "In VidTrackr: Improved performance and UI consistency by lazy-loading Chart.js only when opening Progress, replacing dashboard spinners with skeleton cards and requestIdleCallback scheduling, switching trending shuffle to Fisher-Yates, scoping button transitions and card will-change, bounding the episode detail hero height for one-screen desktop viewing, and fixing .bg-[var(--card)] in light mode."
    ]
},
    {
    version: "v17.4.0-alpha",
    date: "2026-11-20",
    changes: [
        "In PlantTrackr: Fixed modals (location-modal, data-check-modal, spaces-data-check-modal) opening on page load by adding .modal-overlay.hidden { display: none !important; } so inline .modal-overlay display rules never override Tailwind's .hidden utility.",
        "In PlantTrackr: Fixed Spaces not rendering in the Spaces tab by populating card.innerHTML in renderLocations() with space photos/icons, plant counts, environmental chips, zone tags, and click-to-edit actions.",
        "In Analyser: Fundamentally redesigned the Data Table page (#tab-data) and mobile UX with a responsive Card View vs. Table View switcher (defaulting to Cards on mobile), an inline Quick Search bar synced with global filters, Quick Sort controls, tap-friendly inline value editing, active filter badges with one-tap reset, responsive bulk actions, and enhanced pagination.",
        "In FoodTrackr: Overhauled mobile UX across Log Food, History, and Foods & Meals tabs—added a Card View vs. Table View switcher and Quick Sort controls in Food Log History, compacted Today's Overview, Log Details form (single-row pill strips and inline photo buttons), and the Food Overview modal on mobile, replaced the mobile sub-tab dropdown with a 1-tap horizontal pill bar, added a live filter bar to Favourite Foods & Saved Meals, and softened squared button corners across the app."
    ]
},
    {
    version: "v17.3.0-alpha",
    date: "2026-11-20",
    changes: [
        "In RecipeManagr: Fixed Android PWA log photo uploads by using direct single-POST uploadBytes() with a 30s timeout for compressed images (<= 1 MB) in uploadPhotoWithProgress() and resetting the 8s stall watchdog on progress ticks for larger files.",
        "In RecipeManagr: Hardened compressImage() for Android camera/gallery photos by using URL.createObjectURL() (with FileReader fallback) to avoid base64 memory spikes, wrapping canvas operations in try/catch, and adding a 10s safety timeout so compression never hangs on 'Compressing...'.",
        "In RecipeManagr: Changed the Log Cook modal file input (#history-image) from display: none (hidden) to sr-only for Android WebView/PWA compatibility, guarded missing file.name values, sanitized uploaded filenames, and surfaced error details in the 'Failed to save log' notification."
    ]
},
    {
    version: "v17.2.0-alpha",
    date: "2026-11-19",
    changes: [
        "In RecipeManagr: Fixed mobile photo uploads hanging indefinitely on 'Saving...' across both mobile data and Wi-Fi by attaching img.onload before assigning img.src in compressImage() (preventing synchronous decoded data: URI cache hits from dropping the load callback), skipping raw camera FileReader data: URI previews in the Log Cook modal, and adding uploadPhotoWithProgress() with explicit contentType metadata and an 8-second resumable upload watchdog fallback.",
        "In RecipeManagr: Updated the browser favicon SVG to fa-kitchen-set (teal #14b8a6) and added Service Worker registration (/sw.js) in <head> so mobile devices receive cache updates when launching RecipeManagr directly.",
        "In FoodTrackr: Updated the browser favicon SVG from fa-utensils to fa-apple-whole (orange #f97316) and updated compressImage() to return a raw Blob with explicit contentType metadata for mobile WebKit compatibility.",
        "In IconGenerator: Updated the FoodTrackr preset to fa-apple-whole and added a RecipeManagr preset (fa-kitchen-set).",
        "In TaskTrackr: Drastically improved initial load speed with 0ms instant boot rendering from localStorage caches (tasks, project hierarchy/lists, completed history, and filter settings) and enabled Firestore IndexedDB persistentLocalCache.",
        "In TaskTrackr: Parallelized startup Firestore settings/service token reads, Google Tasks list/task fetches, Google Calendar event fetches, and TickTick project/task pipelines via Promise.all.",
        "In TaskTrackr: Eliminated double and triple screen refreshes during startup and background syncs by removing a duplicate legacy DOMContentLoaded fetchAllData() listener, deduplicating concurrent fetchAllData() calls, sorting cache and project signatures by ID so non-deterministic Promise.all arrival order never triggers false re-renders, restricting background fetchHistory() re-renders, and preserving scroll position without re-playing card fade animations on silent background updates.",
        "In TaskTrackr: Fixed deleted tasks remaining visually on screen until manual refresh by calling renderApp({ silent: true }) immediately on optimistic deletion, tracking last-rendered DOM signatures (_lastRenderedTaskSig), and mapping temp_ task IDs to their synced cloud IDs when deleting newly created tasks."
    ]
},
    {
    version: "v17.1.0-alpha",
    date: "2026-11-19",
    changes: [
        "In FoodTrackr: Fixed missing desktop navigation tabs and header branding by removing a redundant inline .hidden CSS rule that overrode responsive display utilities (md:flex, sm:flex) in /output.css.",
        "In FoodTrackr: Restored the shared mobile bottom navigation bar and removed the hardcoded display: flex override on .sub-tab-nav so responsive sub-tab navigation hides properly on mobile viewports.",
        "In VehicleManagr: Removed a redundant inline .hidden CSS rule to prevent cascade conflicts with compiled Tailwind responsive utilities.",
        "In TaskTrackr: Fixed a bug where all tasks displayed TickTick as their origin instead of TaskTrackr by resolving an undefined originsMap reference and docSnap.id typo during local_tasks delta sync.",
        "In TaskTrackr: Added a one-time localStorage bootstrap (tasktrackr_origins_v2) for legacy task_origins and local_tasks records to preserve TaskTrackr task origins across active and completed history caches with zero ongoing Firestore reads.",
        "In TaskTrackr: Added updated timestamps when mirroring synced tasks to local_tasks and included task source in cache visual signatures so origin badge updates trigger immediate UI re-renders."
    ]
},
    {
    version: "v17.0.0-alpha",
    date: "2026-11-18",
    changes: [
        "In All: Migrated all 34 apps and pages from the runtime Tailwind CSS CDN script to a single, pre-compiled static stylesheet (/output.css) built with Tailwind v3.4.19 for faster load times and offline reliability.",
        "In All: Removed inline tailwind.config scripts across all HTML files and unified custom theme colors (brand, primary, primary-hover), fonts (Inter), and dynamic safelists into tailwind.config.js.",
        "In Hub/Nav: Updated AppNavigation (shared-nav.js) to inject /output.css in the proper cascade order before inline <style> blocks and safely strip any legacy Tailwind CDN scripts.",
        "In Hub/Nav: Removed the obsolete Tailwind CDN URL from Service Worker (sw.js) pre-caching and bumped the cache version.",
        "In BookTrackr: Converted the CDN-only <style type='text/tailwindcss'> and @apply directives for .stats-box into standard CSS rules.",
        "In RecipeManagr: Fixed an iOS WebKit image upload bug in compressImage() by resolving the raw compressed Blob with a .name property instead of wrapping it in a new File() constructor that failed to stream to Firebase Storage."
    ]
},
    {
    version: "v16.125.0-alpha",
    date: "2026-11-16",
    changes: [
        "In RecipeManagr: Added native lazy loading (loading='lazy') to all recipe images in both grid and list views.",
        "In RecipeManagr: Implemented skeleton loaders for perceived performance while Firebase fetches recipe data.",
        "In RecipeManagr: Refactored populateFilters() to use map and join instead of innerHTML loops, drastically improving filter rendering speed.",
        "In RecipeManagr: Made the 'Add Recipe' submit button sticky at the bottom of the viewport for easier saving on long forms.",
        "In RecipeManagr: Overhauled the dashboard and filter UI for mobile, moving tools and bulk actions into a compact horizontal scrollable bar.",
        "In RecipeManagr: Moved the massive 7-column advanced filter grid into a collapsible <details> accordion to reduce UI clutter.",
        "In RecipeManagr: Unified the 'Reset Filters' logic and buttons across both desktop and mobile views."
    ]
},
    {
    version: "v16.124.0-alpha",
    date: "2026-11-16",
    changes: [
        "In Hub/Nav: Updated the icons for RecipeManagr (kitchen-set) and FoodTrackr (apple-whole) globally to completely separate them from BookTrackr.",
    ]
},
    {
    version: "v16.123.0-alpha",
    date: "2026-11-14",
    changes: [
        "In PDF Tools: Upgraded the layout to a full-bleed, fixed-sidebar native app shell using AppNavigation.",
        "In PDF Tools: Extracted the inline 'Edit Metadata' tool into a dedicated, centered 'Document Properties' modal.",
        "In PDF Tools: Added a Global 'Download' button to the workspace banner to ensure users can easily download the latest file state (especially after updating properties).",
        "In PDF Tools: Replaced conflicting 'Fit All' and 'HD Preview' buttons in the Organise tool with a clean 'Grid' vs 'Inspect' segmented view toggle.",
        "In PDF Tools: Redesigned page thumbnails with rounded corners, shadows, and improved action button overlays.",
        "In PDF Tools: Fixed History button centering and upgraded its hover-to-expand animation.",
        "In PDF Tools: Added a global error handler for encrypted/restricted PDFs that guides users to use the Chrome 'Print to PDF' workaround, fixing an issue where bypassing encryption resulted in blank saved pages.",
        "In PDF Tools: Added 'or click to browse files' helper text to all drag-and-drop zones.",
        "In PDF Tools: Added smooth fade-in animations when switching between tool panels."
    ]
},
    {
    version: "v16.122.0-alpha",
    date: "2026-11-14",
    changes: [
        "In VidTrackr: Migrated renderHistory() to use the RAM-based window.fullHistoryMemoryCache for zero-read pagination instead of querying Firestore.",
        "In VidTrackr: Implemented IntersectionObserver for infinite scrolling in the history view to prevent redrawing the entire DOM.",
        "In VidTrackr: Removed blocking CacheStorage wipe loops in fetchTMDB and fetchDirect to enable instant live search.",
        "In VidTrackr: Added an itemIds map to custom list documents for instant, 0-read membership checks when opening the Add to List modal.",
        "In VidTrackr: Parallelized self-healing check-in fetches in checkActiveWatching() using Promise.all to reduce banner recovery latency."
    ]
},
    {
    version: "v16.121.0-alpha",
    date: "2026-11-14",
    changes: [
        "In IconGenerator: Transitioned the app to use the native sharednav (AppNavigation) and removed the custom baked-in header and manual theme logic.",
        "In IconGenerator: Renamed view wrappers to 'tab-studio' and 'tab-library' to enable automated tab switching via the shared nav.",
        "In IconGenerator: Redesigned the Icon Studio tab by modularizing the monolithic configuration panel into distinct cards for Content, Colors, and Dimensions.",
        "In IconGenerator: Tucked advanced properties (Transform, Outer Border, Effects) into a collapsible native <details> accordion.",
        "In IconGenerator: Updated the live preview and code generator panel to be sticky so it remains visible while scrolling the settings.",
    ]
},
    {
    version: "v16.120.0-alpha",
    date: "2026-11-13",
    changes: [
                "In PlantTrackr: Restored left/right chevron buttons for desktop photo gallery navigation.",
                "In PlantTrackr: Added invisible left/right touch zones to the full-screen photo modal to allow intuitive mobile tapping (Instagram-style navigation).",
                "In PlantTrackr: Fixed an issue where the photo gallery defaulted to a single image by ignoring dynamic Firebase security tokens during URL matching.",
                "In PlantTrackr: Resolved a bug where closing the photo modal caused the next loaded image to permanently turn grey in dark mode.",
                "In PlantTrackr: Increased the Firestore log download limit from 150 to 1500 to prevent older journal entries, task histories, and gallery photos from vanishing as the garden grows.",
                "In PlantTrackr: Expanded the tap target on the Plant Profile hero image by adding a full-bleed invisible touch layer and disabling pointer events on the overlay text.",
    ]
},
    {
    version: "v16.119.0-alpha",
    date: "2026-11-11",
    changes: [
                "In NoteTrackr: Transitioned app to a seamless Auto-Save model. Notes now instantly create and save themselves entirely locally on the very first keystroke.",
                "In NoteTrackr: Built and integrated a lazy-loaded, Offline-First Firebase Sync Engine. The core app boots synchronously from local storage while Firebase connects silently 1.5s later, guaranteeing zero keyboard latency.",
                "In NoteTrackr: Added an interactive Cloud Sync UI modal allowing users to log in, sign up, or disable sync.",
                "In NoteTrackr: Connected Auth to Loggr's 'browserLocalPersistence' token. NoteTrackr now automatically detects your session from Loggr and seamlessly enables sync without needing a separate login.",
                "In NoteTrackr: Engineered a robust background conflict resolution merge. When opening the app, it safely mixes offline-only notes with cloud downloads and gracefully handles timestamp conflicts if the same note was edited on multiple devices.",
                "In NoteTrackr: Implemented rich real-time visual feedback. The top header now dynamically reads 'Syncing...' while buffering and flashes a green 'Cloud Saved' when Firebase acknowledges receipt.",
                "In NoteTrackr: Updated the history drawer to inject bright green cloud icons next to notes successfully backed up to the cloud, and grey cloud icons for pending notes.",
                "In NoteTrackr: Added a prominent 'Cloud / Local' pill toggle button to the editor action bar. Users can lock any specific note exclusively to the device (instantly deleting it from the cloud and skipping future syncs).",
    ]
},
    {
    version: "v16.118.0-alpha",
    date: "2026-11-10",
    changes: [
        "In TaskTrackr: Implemented Delta Sync for 'local_tasks' to only fetch items modified since the last sync, massively reducing Firebase read operations.",
"In TaskTrackr: Eliminated the 'task_origins' collection fetch by storing origin data directly on the task document, saving hundreds of reads on app startup.",
"In PlantTrackr: Capped the unbounded 'plant_logs' dashboard query with a limit of 150 to prevent massive read spikes when loading the app.",
"In VidTrackr: Optimized Custom List fetching by removing the nested 'getCountFromServer' loop, eliminating unnecessary document reads per modal open.",
"In VidTrackr: Re-enabled 'persistentLocalCache' and forced WebSockets to fix the 'channel?VER=8' ping loop bug, drastically reducing full-collection re-downloads on page refresh."
    ]
},
    {
    version: "v16.117.0-alpha",
    date: "2026-11-10",
    changes: [
        "In PlantTrackr: Fixed desktop toast positioning so they appear top-center instead of floating dynamically at the bottom.",
        "In PlantTrackr: Resolved memory leaks and performance drops in Firebase onAuthStateChanged by cleanly unsubscribing from previous real-time listeners.",
        "In PlantTrackr: Improved Garden tab loading performance by adding native lazy loading to all plant images.",
        "In PlantTrackr: Added a global Escape key listener to safely close all active modals for a native desktop UX.",
        "In PlantTrackr: Optimized DOM queries in the Potting Shed logic by moving the 'Show New Arrivals' check outside the render loop.",
        "In PlantTrackr: Fixed awkward modal bottom padding on desktop by removing conflicting pb-20 tailwind classes.",
        "In PlantTrackr: Overhauled Garden tab light mode styling by replacing hardcoded dark hex colors with responsive Tailwind dark: classes on filters, plant cards, and badges.",
        "In PlantTrackr: Completely redesigned the View Plant modal into a premium Profile Card with a wider max-w-4xl layout, taller hero image, and grid-based vitals.",
        "In PlantTrackr: Restored vertical scrolling to the View Plant modal by swapping overflow-hidden for overflow-y-auto and overflow-x-hidden.",
        "In PlantTrackr: Updated the View Plant hero image to fade out the gradient and text on hover, revealing an unobstructed view of the photo without a jarring scale effect.",
        "In PlantTrackr: Fixed Tailwind dark mode parsing on the View Plant action bar by explicitly applying dark:bg-gray-800 and dark:border overrides."
    ]
},
    {
    version: "v16.116.0-alpha",
    date: "2026-11-10",
    changes: [
        "In LabelGenerator: Fixed printing output where text appeared dimmed by forcing pure black (#000000) and exact color adjustments within the @media print rules.",
        "In LabelGenerator: Fixed the custom preset dropdown rendering in dark mode by applying correct Tailwind dark classes to dynamically injected HTML.",
        "In LabelGenerator: Improved visual depth in the sidebar by updating inner panel backgrounds from flat gray to an inset bg-gray-900/40.",
        "In LabelGenerator: Updated the 'Clear Manual Edits' button from a solid red block to a ghost outline button to improve visual hierarchy.",
        "In LabelGenerator: Added custom, slim webkit scrollbars styled to seamlessly match both light and dark mode themes.",
        "In LabelGenerator: Fixed the floating visual artifact beneath the SharedNav header by overriding default shadows and applying a crisp, flush 1px bottom border."
    ]
},
    {
    version: "v16.115.0-alpha",
    date: "2026-11-10",
    changes: [
                "In Work: Added quick-action buttons (Archive, Edit) on hover directly to templates in the Front Page 'Use' tab list.",
                "In Work: Updated the workspace logic to gracefully clear the active view and return to the empty state when the currently open template is archived.",
                "In Work: Replaced jarring native browser 'alert()' popups during validation with smooth inline UI error highlighting (red outlines) for missing fields.",
                "In Work: Migrated the entire local notification system to use the universal shared-nav.js window.showToast() method.",
                "In Work: Removed the redundant hardcoded HTML notification banner and local showNotification() logic to clean up the DOM.",
                "In Work: Wired clipboard copy (subject and rich text body) and Gmail draft generation actions to trigger global success toasts.",
                "In Work: Updated sync conflict resolution and missing field validation to trigger global error toasts."
    ]
},
    {
    version: "v16.114.0-alpha",
    date: "2026-11-09",
    changes: [
        "In Hub & Shared Nav: Added NoteTrackr to the application grid and global navigation dropdown.",
        "New App Release: Launched NoteTrackr, an offline-first scratchpad with Privacy Blur, local device saving, custom color tagging, and direct database injection to TaskTrackr and Loggr."
    ]
},
    {
    version: "v16.113.0-alpha",
    date: "2026-11-08",
    changes: [
        "In VidTrackr: Implemented input debouncing in the search handler and added keydown listeners to prevent URL hash thrashing while typing.",
        "In VidTrackr: Enforced strict CSS aspect ratios (aspect-[2/3]) on card images to eliminate layout shifts during TMDB image hydration.",
        "In VidTrackr: Replaced manual Firebase history fetches with a real-time onSnapshot listener to optimize database reads and keep the global cache synced.",
        "In VidTrackr: Fixed memory leaks by properly tracking and removing global document keydown event listeners before reassigning them.",
        "In VidTrackr: Unified vertical, horizontal, and landscape media cards into a single createCardHtml factory function to standardize UI rendering.",
        "In VidTrackr: Reduced sessionStorage bloat by mapping optPayload to store only essential data, preventing QuotaExceeded errors while preserving season/episode info for skeletons.",
        "In VidTrackr: Eliminated network waterfalls in the detail view by running TMDB API calls and local history fetches concurrently via Promise.all.",
        "In VidTrackr: Consolidated state map redundancy by converting userRatings into a lightweight Proxy object that reads and writes directly to userRatingDetails.",
        "In VidTrackr: Updated the optimistic UI ID matcher to properly reconstruct and match composite TMDB episode IDs (e.g., 1234-1-2).",
        "In VidTrackr: Added a thread-yielding timeout to force the browser to instantly paint the skeleton UI before blocking the main thread with network requests.",
        "In VidTrackr: Switched TV show API calls to use aggregate_credits and extracted character names from the roles array to properly load the full series regular cast."
    ]
},
    {
    version: "v16.112.0-alpha",
    date: "2026-11-08",
    changes: [
                "In VehicleManagr: Replaced isolated notification engine with standard shared-nav toasts.",
                "In VehicleManagr: Applied new dynamic premium aesthetics to layout components including radial-gradient body backgrounds, heavily rounded modal corners (rounded-3xl), and backdrop-blur overlays.",
                "In VehicleManagr: Added structural styling upgrades (active scale-down effects) to buttons and unified border radii across input elements.",
                "In VehicleManagr: Enhanced the dashboard header stat metrics by adding 'Current Cost/Mi' based on the last full fueling cycle calculation.",
                "In VehicleManagr: Standardized the history activity log table with strict uppercase styling and wider spacing for improved hierarchy.",
                "In VehicleManagr: Introduced an expandable full-screen toggle button to all analytic dashboard charts for easier mobile and deep-dive analysis."
    ]
},
    {
    version: "v16.111.2-alpha",
    date: "2026-11-06",
    changes: [
        "In PlantTrackr: Bug fix for photo upload timeout.",
    ]
},
    {
    version: "v16.110.1-alpha",
    date: "2026-11-06",
    changes: [
        "In PlantTrackr: Bug fix for photo upload timeout.",
    ]
},
    {
    version: "v16.110.0-alpha",
    date: "2026-11-06",
    changes: [
        "In PlantTrackr: Replaced the bulky bottom floating action menu with a slim, icon-first top bar pinned seamlessly below the global shared navigation.",
        "In PlantTrackr: Redesigned the main garden grid to support higher density.",
        "In PlantTrackr: Overhauled plant cards into a compact 2/3 image split layout, featuring edge-to-edge photography on top and dense, data-rich badges on the bottom.",
        "In PlantTrackr: Replaced the dedicated 'Select Multiple' button with an circular selection toggle overlaid directly on the top-left of plant thumbnails.",
        "In PlantTrackr: Streamlined the filter and action bar with transparent inputs and darker, borderless styling to reduce visual clutter.",
    ]
},
    {
    version: "v16.109.0-alpha",
    date: "2026-11-06",
    changes: [
                "In Shared UI: Stripped out default browser purple tap highlights and focus outlines globally to ensure a clean, native mobile app feel.",
                "In Shared UI: Re-engineered the global toast notification system to pin safely above mobile navigation bars and support dynamic action button themes.",
                "In FoodTrackr: Fully integrated the new global shared toast engine, seamlessly migrating the custom Undo deletion UI into the central notification flow.",
                "In TaskTrackr: Modernised the toast notification system to route through the shared-nav engine, bringing unified premium UI and interactive 'Undo' actions to task completions."
    ]
},
    {
    version: "v16.108.0-alpha",
    date: "2026-11-05",
    changes: [
        "In Loggr: Migrated custom toast notifications to the new shared-nav dynamic toast standard and removed the redundant 'Saving...' toast to prevent overlapping.",
        "In FoodTrackr: Transitioned to the shared-nav toast standard and implemented a dedicated, isolated CSS container for the custom undo toast to bypass Tailwind CDN dynamic injection limits.",
        "In HealthManagr: Converted standard toasts to the shared-nav system and exposed the nav instance globally.",
        "In HealthManagr: Replaced blocking browser confirm() popups with sleek, non-blocking 'undo' toasts for deleting medicines, doses, stock batches, grooming logs, and contact lens records."
    ]
},
    {
    version: "v16.107.0-alpha",
    date: "2026-11-04",
    changes: [
        "In shared-nav: Upgraded the toast notification system with a sleek, iOS/Linear style dark frosted-glass pill UI.",
        "In shared-nav: Added dynamic layout to the toast notifications so they automatically perfectly center the text if there's no action button, and expand to fit if there is.",
        "In shared-nav: Added 'Undo' action support for toast notifications, rendering a crisp, solid white pill button.",
        "In shared-nav: Added a smart hover-to-pause feature to toast notifications, pausing the timer progress bar and preventing auto-dismissal while the mouse is hovering over it.",
        "In shared-nav: Added a smooth, cubic-bezier spring animation to toast notifications for a premium entrance effect.",
        "In shared-nav: Adjusted the desktop positioning of toast notifications to appear cleanly below the main navigation header.",
        "In shared-nav: Replaced persistent Firebase onSnapshot listeners for Profile and Theme syncing with a single getDoc fetch that runs once every 12 hours, drastically reducing database read costs.",
        "In shared-nav: Implemented localStorage caching for the user's avatar icon/image to eliminate visual flickering on page load and navigation across different apps."
    ]
},
    {
    version: "v16.106.0-alpha",
    date: "2026-11-04",
    changes: [
                "In PlantTrackr: Implemented an `uploadWithTimeout` wrapper for Firebase storage to prevent infinite 'saving log...' hangs on restricted or weak mobile networks.",
                "In PlantTrackr: Rewrote the hardware-accelerated `compressImage` function to aggressively clear canvas and context memory, fixing an issue where consecutive photo uploads caused mobile browsers to freeze or crash.",
                "In PlantTrackr: Built a dynamic `fieldMappings` engine for log submissions that automatically extracts data from UI inputs, updates the log notes, and pushes changes to the main plant profile without hardcoded if/else chains.",
                "In PlantTrackr: Updated the Quick Log and Walkthrough modals to dynamically scan the plant's history and display the last known values (e.g., height, harvest amount) directly in the input placeholders.",
                "In PlantTrackr: Added a smart rollback engine to `deleteLog` that automatically reverts plant profile attributes (like height, health, and pot size) to their previous valid state when a progress log is deleted."
    ]
},
    {
    version: "v16.105.0-alpha",
    date: "2026-11-03",
    changes: [
        "In FoodTrackr: Replaced the brutalist 'McMaster-Carr' styling across all modals (Create Meal, Split/Leftovers, Meal Preview, Quick Log, Edit Item) with modern, rounded Tailwind UI components.",
        "In FoodTrackr: Added an 'Edit Meal' button to the Meal Preview modal to allow quick editing of saved composite meals.",
        "In FoodTrackr: Upgraded the 'Saved Meals' list to display a dynamic 2x2 image grid of the meal's actual ingredients instead of a generic utensils icon.",
        "In FoodTrackr: Updated the Move/Copy logic so extracting a single item from a grouped meal strips the 'Meal:' tag, converting it to a standalone entry and breaking the UI group lock.",
        "In FoodTrackr: Removed the legacy inline 'Manual' and 'Leftovers' subtabs in favor of the modern modal-driven and dropdown workflows.",
        "In FoodTrackr: Replaced the native browser confirm() popup for Smart Re-Logging (API checks) with a modern custom modal.",
    ]
},
    {
    version: "v16.104.0-alpha",
    date: "2026-11-03",
    changes: [
        "In TaskTrackr: Upgraded the Side Pane for Google Calendar events to display a prominent blue 'Read-Only Event' banner and hide all completion buttons.",
        "In TaskTrackr: Blocked read-only calendar events from being marked as 'completed' globally (side pane, timeline view, context menus, and bulk actions).",
        "In TaskTrackr: Replaced the standard checkbox with a lock icon for Google Calendar Events in the Timeline view.",
        "In TaskTrackr: Fixed a click propagation bug on the Calendar tab where clicking an event accidentally triggered the background time-slot creation.",
        "In TaskTrackr: Redesigned the Calendar/Agenda view to render events on a separate transparent overlay layer, fixing z-index overlapping issues.",
        "In TaskTrackr: Added a guaranteed 48px clickable gutter on the right side of Calendar rows so users can always add tasks to occupied hours.",
        "In TaskTrackr: Resolved a syntax error (spCheck redeclaration) that was crashing the side pane upon opening."
    ]
},
    {
    version: "v16.103.0-alpha",
    date: "2026-11-01",
    changes: [
        "In PlantTrackr: Improved Journal History layout by changing plant photos into full-width modern timeline images instead of small thumbnails.",
        "In PlantTrackr: Updated the Quick Log modal so that logging a plant's size/height update automatically syncs and updates the main plant profile record.",
        "In PlantTrackr: Fixed mobile layout bugs where save buttons and toast notification boxes were hidden behind mobile browser toolbars and navigation bars."
    ]
},
    {
    version: "v16.102.0-alpha",
    date: "2026-11-01",
    changes: [
        "In TaskTrackr: Redesigned Google Calendar events with a distinct, read-only UI block to separate them visually from native tasks.",
        "In TaskTrackr: Upgraded the day/timeline calendar view to render concurrent events side-by-side and intelligently stack long-duration events over subsequent hours.",
        "In TaskTrackr: Optimized tab and filter switching with asynchronous thread yielding and aggressive DOM garbage collection to drastically reduce RAM usage on mobile devices.",
        "In TaskTrackr: Updated the side pane properties layout to a flat, streamlined design to match the rest of the application interface.",
        "In TaskTrackr: Enhanced calendar event details in the side pane to explicitly display full start and end time ranges instead of a single due date.",
        "In TaskTrackr: Added specific Google and Calendar icons to synced lists in the sidebar for clearer visual organization.",
        "In TaskTrackr: Added a bulk context selector to the multi-select toolbar to categorize multiple tasks at once.",
        "In TaskTrackr: Enhanced the Quick Add feature to automatically inherit the active workspace context (Work/Personal) of the current view."
    ]
},
    {
    version: "v16.101.0-alpha",
    date: "2026-11-01",
    changes: [
        "In PlantTrackr: Fixed filter bars and Garden View tabs overflowing the mobile viewport by converting horizontally scrolling containers to flex-wrap.",
        "In PlantTrackr: Prevented bottom-sheet modals (like Bulk Water) from getting trapped under the mobile navigation bar by increasing the mobile bottom padding to 100px.",
        "In PlantTrackr: Lifted the floating Bulk Selection action bar (to bottom-24) on mobile so it no longer overlaps the bottom navigation.",
        "In PlantTrackr: Increased the invisible touch target size for modal close buttons to improve mobile accessibility.",
        "In PlantTrackr: Fixed awkward button stacking in the View Plant modal by replacing the rigid 2-column grid with a flexible wrapping layout.",
        "In PlantTrackr: Prevented long plant names from breaking the Spaces Map view by adding text truncation and a maximum width to the plant marker labels."
    ]
},
    {
    version: "v16.100.0-alpha",
    date: "2026-11-01",
    changes: [
        "In VehicleManagr: Merged the 6 separate log windows (Fuel, Service, Consumables, Expense, Health, Trips) into a single Unified Log Entry card controlled by a master dropdown selector.",
        "In VehicleManagr: Added a new 'Miles Between Fueling' bar chart to the dashboard to visualize the distance driven between full fill-ups.",
        "In VehicleManagr: Updated the Floating Action Button (FAB) and Quick Fuel modal navigation logic to correctly route to and display the targeted category within the new Unified Log form.",
        "In VehicleManagr: Expanded the appState charts object to include 'tankDist' for storing and rendering segment distances."
    ]
},
    {
    version: "v16.99.0-alpha",
    date: "2026-10-30",
    changes: [
        "In TaskTrackr: Revamped the Daily Agenda timeline to accurately span multi-hour calendar events across multiple hourly blocks based on exact start times and durations.",
        "In TaskTrackr: Updated the Monthly Calendar grid to ensure multi-day events stretch across all applicable days.",
        "In TaskTrackr: Added individual Google Calendars to the Lists sidebar to allow fine-grained control over which specific calendars are visible.",
        "In TaskTrackr: Locked down read-only Google Calendar events, adding explicit lock icons/badges and disabling edits, checkboxes, and unsupported context menu actions.",
        "In TaskTrackr: Updated Source Badges on task cards to clearly communicate storage state ('Read-Only Event', 'Cloud Sync', or 'On Device').",
        "In TaskTrackr: Fixed completion date parsing for cloud services so legacy completed tasks missing exact timestamps are now grouped under 'Unknown Date' rather than polluting the 'Today' view.",
        "In TaskTrackr: Significantly improved tab-switching and filtering performance by replacing array spreads with a high-performance hash map and capping history lookups.",
        "In TaskTrackr: Set Compact Mode to automatically suspend its CSS constraints when viewing the Agenda or Calendar tabs to prevent timeline UI squashing."
    ]
},
    {
    version: "v16.98.0-alpha",
    date: "2026-10-30",
    changes: [
                "In Analyser App: Fixed the CSS transition for '.toggle-checkbox' so the toggle dot animates side-to-side correctly.",
                "In Analyser App: Eliminated the Column Preferences manual 'Save' button, converting the setting to auto-save instantly on toggle.",
                "In Analyser App: Hid the Global 'Filter, Sort & Search' container automatically when navigating to the Planner and Settings tabs.",
                "In Analyser App: Converted the 'Manually Add Data' section into a collapsible accordion to save space on the Data Editor tab."
    ]
},
    {
    version: "v16.97.0-alpha",
    date: "2026-10-30",
    changes: [
        "In TaskTrackr: Fixed the Google Authentication redirect URI by dynamically stripping trailing slashes to prevent Google Cloud Console 'redirect_uri_mismatch' errors.",
        "In TaskTrackr: Updated callback.html to correctly identify and route incoming authentication codes to either Google or TickTick endpoints based on the state parameter.",
        "In TaskTrackr: Implemented a debounce flag to prevent the Google Sync Error toast and notification from triggering multiple times concurrently upon token expiry.",
        "In TaskTrackr: Patched task un-nesting via drag-and-drop and action buttons to correctly save state to local cache and pass an empty string to TickTick's API, resolving remote API rejections."
    ]
},
    {
    version: "v16.96.0-alpha",
    date: "2026-10-30",
    changes: [
        "In PlantTrackr: Upgraded all mobile modals to premium native-style bottom sheets with frosted glass sticky headers and drag handles.",
        "In PlantTrackr: Redesigned the Spaces tab with dashboard-style cards and categorized the Add Space modal into distinct sections (Basic Info, Micro-Zones, Environment Profile).",
        "In PlantTrackr: Replaced the comma-separated text input for zones with an interactive Zone Tag Builder UI.",
        "In PlantTrackr: Changed the Plant Data Check icon from a stethoscope to a clipboard to prevent confusion with health diagnostics.",
        "In PlantTrackr: Added a new Spaces Profile Check tool to identify and prompt fixes for locations missing environmental data (Temp, Humidity, Drafts).",
        "In PlantTrackr: Added premium illustrated empty states for the Garden and Spaces tabs.",
        "In PlantTrackr: Expanded Soil Type options in edit/repot modals to include Loamy, Sandy, Heavy Clay, and Chalky.",
        "In PlantTrackr: Updated the Smart Watering Engine math to dynamically adjust watering frequencies based on the new granular soil types.",
        "In PlantTrackr: Added dynamic, color-coded badges to Garden plant cards displaying Mapped Spaces, Micro-Zones, Soil Type, and Pot Saucers.",
        "In PlantTrackr: Renamed legacy locations to 'Unmapped Space' and applied a dashed-border warning badge to highlight them.",
        "In PlantTrackr: Renamed legacy propagation statuses to 'Propagating (Unspecified Method)'."
    ]
},
    {
    version: "v16.95.0-alpha",
    date: "2026-10-28",
    changes: [
        "In VidTrackr: Migrated from synchronous localStorage to an In-Memory Singleton Data Engine, loading the 2,500+ item history into RAM on boot to reduce lookup times to 0.001ms.",
        "In VidTrackr: Rewrote the 'Up Next' calculation engine to use O(1) hash maps instead of heavy array iterations, eliminating CPU spikes.",
        "In VidTrackr: Removed expensive CSS backdrop-filter (glassmorphism) effects from history cards to eliminate GPU memory drain and scroll stutter on mobile devices.",
        "In VidTrackr: Deferred heavy TMDB image hydration to requestIdleCallback, allowing the browser to prioritize UI rendering and scrolling before fetching background assets.",
        "In VidTrackr: Enforced strict CSS min-height constraints on card titles and subtext to achieve Zero Layout Shift (CLS) when background data hydrates into the DOM.",
        "In VidTrackr: Implemented a 0ms 'Optimistic UI' with a 1:1 skeleton loader that instantly renders known data (title, images, season) when navigating to a detail page.",
        "In VidTrackr: Added an ID Validation Barrier to the Optimistic UI and stripped duplicate fade animations to prevent screen flickering and stale data when using Previous/Next arrows.",
        "In VidTrackr: Fixed the 'Rewatch' bug by updating the progress engine to lock onto the most recently watched episode rather than the absolute max season ever viewed.",
        "In VidTrackr: Fixed a stale caching issue by automatically nuking the 12-hour per-show API cache the exact millisecond a new episode is logged.",
        "In VidTrackr: Hardened the Trakt API background fetch logic to safely catch and ignore 403 Forbidden errors, preventing them from crashing the JSON parser.",
        "In VidTrackr: Slashed the vertical footprint of the 'Continue Watching' row on the Dashboard by implementing a dynamic accordion that hides overflow items behind a 'Show All' toggle."
    ]
},
    {
    version: "v16.94.0-alpha",
    date: "2026-10-28",
    changes: [
        "In FoodTrackr: Redesigned the toast notification system to use a top-right utilitarian styling with sharp edges, replacing the bottom floating banner.",
        "In FoodTrackr: Implemented infinite scrolling via IntersectionObserver on the History tab to prevent browser freezing by rendering items in optimized chunks.",
        "In FoodTrackr: Replaced the 'Load More' button in OpenFoodFacts search results with an IntersectionObserver-based infinite scroll for seamless browsing.",
        "In FoodTrackr: Added haptic feedback (navigator.vibrate) to toast notifications to provide tactile hardware responses on supported mobile devices."
    ]
},
    {
    version: "v16.93.0-alpha",
    date: "2026-10-27",
    changes: [
        "In Converter: Replaced legacy jsoneditor with modern vanilla-jsoneditor for a sleeker UI and native dark mode support.",
        "In Converter: Introduced a sticky Global Data Toolbar to track the active data source and display a 'Modified' badge for unsaved edits.",
        "In Converter: Expanded export formats in the Global Data Toolbar to support downloading data as JSON, CSV, TSV, YAML, and XML.",
        "In Converter: Inline cell edits in the Editor view now instantly synchronize with the global active memory.",
        "In Converter: Transpose and Pivot tools now automatically update the global data state upon execution.",
    ]
},
    {
    version: "v16.92.0-alpha",
    date: "2026-10-27",
    changes: [
        "In Loggr: Extended the 'Recent Activity Combos' extraction window from 7 days to 30 days to provide more accurate quick-logging suggestions.",
        "In Loggr: Implemented dual-tracking for the 'Last Log' timestamp, now dynamically displaying both the physical action time and the assigned set time (e.g., 'Logged just now (set 3 hrs ago)').",
        "In Loggr: Fixed the Edit and Undo functions to dynamically recalculate and roll back the dual 'Last Log' timers."
    ]
},
    {
    version: "v16.91.0-alpha",
    date: "2026-10-26",
    changes: [
        "In TaskTrackr: Fixed the CSS grid layout for the Eisenhower Matrix view to restore proper rendering.",
        "In TaskTrackr: Restored the desktop 'Add Task' floating action button (FAB) visibility and styling.",
        "In TaskTrackr: Implemented 'Un-nest' functionality to allow detaching subtasks from their parent tasks.",
    ]
},
    {
    version: "v16.90.0-alpha",
    date: "2026-10-26",
    changes: [
        "In VidTrackr: Fixed the movie detail view layout by wrapping the left sidebar and right main content inside a proper responsive flex row container (`flex-col md:flex-row`) to fix alignment issues.",    ]
},
    {
    version: "v16.89.0-alpha",
    date: "2026-10-25",
    changes: [
                "In Analyser: Implemented string-based DOM construction and event delegation in the main data table to eliminate DOM thrashing and improve rendering speed.",
                "In Analyser: Introduced App Shell architecture to instantly drop the global loader upon authentication and render the layout progressively.",
                "In Analyser: Added a debounce function to batch Firebase snapshot updates, preventing 'Waterfall Freeze' during initial data hydration.",
                "In Analyser: Added premium skeleton loaders to the dashboard stats cards to prevent layout shifts while data is loading.",
                "In Analyser: Implemented a global persistent date cache (getCachedDate) to drastically reduce CPU load from repetitive regex parsing during sorting and chart generation.",
                "In Analyser: Refactored Chart.js rendering to use smart data mutation (chart.update()) instead of destroying and recreating the canvas, eliminating GC pauses.",
                "In Analyser: Refactored the Daily Plan sidebar to use string-based DOM assembly, preventing layout micro-reflows.",
                "In Analyser: Added a YIQ contrast calculator (getContrastTextColor) to automatically swap attribute badge text between white and dark slate based on the generated background hex color.",
                "In Analyser: Updated warning text colors from unreadable yellow-500 to adaptive amber-600 (light mode) and amber-400 (dark mode) for perfect WCAG contrast.",
                "In Analyser: Enhanced dark mode table headers (Slate-800/95) and zebra striping for cleaner visibility and contrast.",
                "In Analyser: Enforced CSS background and text colors for <select> and <option> elements to fix native browser white-on-white rendering bugs in dark mode."
    ]
},
    {
    version: "v16.88.0-alpha",
    date: "2026-10-25",
    changes: [
        "In VidTrackr: Made the scrobble modal scrollable with constrained heights to fit iPad and mobile screens safely.",
        "In VidTrackr: Disabled heavy GPU CSS blurs on mobile devices to free up RAM.",
        "In VidTrackr: Implemented dynamic TMDB image sizing to request lower resolution images on smaller screens.",
        "In VidTrackr: Added memory-aware dynamic fetch chunking to prevent browser crashes on low-RAM devices.",
        "In VidTrackr: Replaced fixed aspect ratios with cinematic aspect ratios (21:9, 3:1) for hero images to prevent vertical stretching on tablets and large monitors.",
        "In VidTrackr: Compacted the Cast & Guests UI with smaller avatars and refined typography.",
        "In VidTrackr: Transformed the Private Notes UI from a bulky card into a clean, focus-driven text block."
    ]
},
    {
    version: "v16.87.0-alpha",
    date: "2026-10-24",
    changes: [
        "In JournalTrackr: Added an 'Unsaved Changes' dirty-state tracker to the Editor to intercept accidental tab navigation and prevent data loss.",
        "In JournalTrackr: Upgraded Timeline entry cards with a premium glassmorphism effect, semi-transparent background blurs, and glowing indicator dots.",
        "In JournalTrackr: Redesigned the history calendar into an iOS-style widget featuring pill-shaped date highlights, a bold current-day ring, and glowing gradient bubbles for active days.",
        "In JournalTrackr: Upgraded Insights stat cards with vibrant gradient backgrounds.",
        "In JournalTrackr: Restyled the Explorer tab's Notebooks and Tags tree into a premium IDE-style sidebar with hover-state chevrons and rounded active states.",
        "In JournalTrackr: Relocated notification toasts to the top-center of the screen, redesigning them into a 'Dynamic Island' pill format with a shrinking timer progress bar."
    ]
},
    {
    version: "v16.86.0-alpha",
    date: "2026-10-23",
    changes: [
        "In PlantTrackr: Added a debounce utility to plant and history search inputs to prevent DOM reflow lag on keystrokes.",
        "In PlantTrackr: Unified card styling with rounded-2xl corners, softer ambient shadows, and subtle hover accents.",
        "In PlantTrackr: Upgraded input fields with sleek focus rings and soft inner shadows.",
        "In PlantTrackr: Overrode scattered inline Tailwind button classes to enforce a unified gradient, shadow, and hover lift effect on all primary and secondary buttons.",
        "In PlantTrackr: Implemented a global click delegator to automatically close custom dropdown menus when clicking outside their bounds.",
        "In PlantTrackr: Refactored the toggleDisplay engine to rely entirely on CSS classes for hardware-accelerated transitions.",
        "In PlantTrackr: Optimized history log rendering by batching DOM inserts using DocumentFragment.",
        "In PlantTrackr: Added global mousedown listeners to modal overlays to allow users to click the background to dismiss modals.",
        "In PlantTrackr: Reverted the global typography font-family back to Inter.",
        "In PlantTrackr: Fixed the sticky footer in the Add Plant modal by adjusting negative margins to offset container padding.",
        "In PlantTrackr: Replaced standard message alerts with premium, pill-shaped toast notifications that slide up with backdrop blur and dynamic icons.",
        "In PlantTrackr: Added a graceful CSS fade-out transition for the initial loading screen.",
        "In PlantTrackr: Added a global error handler to automatically replace broken Firebase images with a neutral SVG placeholder."
    ]
},
    {
    version: "v16.85.0-alpha",
    date: "2026-10-23",
    changes: [
        "In TaskTrackr: Transitioned task hierarchy rendering from a flattened visual tree (using `_depth` and `margin-left` indentation) to a nested DOM model where subtasks render directly inside the parent card.",
        "In TaskTrackr: Unified simple checklist items (`task.items`) and true linked tasks (`task._nestedTasks`) to display together within a single `.subtasks-container` inside the parent card.",
        "In TaskTrackr: Updated the card progress bar and completion fraction badge to aggregate both simple checklist items and true nested tasks into one unified total.",
        "In TaskTrackr: Completely overhauled Compact Mode CSS ('Ultimate Compact Mode') to use flex-column stacking, allowing subtasks to remain visible rather than being force-hidden.",
        "In TaskTrackr: Added rich inline UI badges (Priority flags and relative Due Dates like 'Tomorrow') directly to the nested task rows displayed within the parent card.",
        "In TaskTrackr: Removed the standalone 'Subtask' level-up arrow badge and removed `_parentDueDate` clustering fallbacks, as child tasks no longer render as independent rows in the main list views.",
        "In TaskTrackr: Adjusted global CSS for `.task-group > .card` to strip double-spacing margins and tighten the gap between main list items."
    ]
},
    {
    version: "v16.84.0-alpha",
    date: "2026-10-22",
    changes: [
        "In TaskTrackr: Fixed the sync payload formatter to ensure the 'completedAt' timestamp is safely preserved and synced to the primary local_tasks database instead of being accidentally stripped out.",
        "In TaskTrackr: Added backwards compatibility for older completed tasks lacking a 'completedAt' property to gracefully fall back to their 'updated', 'created', or 'dueDate' timestamps.",
        "In TaskTrackr: Fixed an issue where switching views or filters (like opening the Completed list) would retain the previous scroll position. The content area now automatically snaps to the top when navigating.",
        "In TaskTrackr: Patched a major memory leak caused by SortableJS instances remaining active in the background. The app now properly destroys detached drag-and-drop listeners during tab switches, drastically reducing RAM usage over long sessions.",
        "In TaskTrackr: Implemented Search Debouncing. The app will now wait until you pause typing before rebuilding the task list, eliminating UI stuttering when searching quickly.",
        "In TaskTrackr: Drastically improved list rendering and tab-switching performance by removing the synchronous Markdown parser (marked.js) from the main card previews, relying on a lightweight RegEx stripper instead.",
        "In TaskTrackr: Applied modern CSS 'content-visibility: auto' to all task cards, allowing the browser to skip rendering calculations for tasks that are currently scrolled off-screen.",
        "In TaskTrackr: Prevented the browser from freezing on accounts with massive histories by capping the 'Completed' tab to only render the 150 most recent tasks at a time, and updated the header counter to display '150+' when capped.",
        "In TaskTrackr: Eliminated a severe 1-second UI freeze when switching tabs by optimizing the visual subtask tree builder, converting a heavy O(N²) Array.find() loop into a lightning-fast O(1) Set lookup."
    ]
},
    {
    version: "v16.83.0-alpha",
    date: "2026-10-20",
    changes: [
        "In VidTrackr: Removed 'truncate', 'line-clamp-1', and 'line-clamp-2' classes from title elements across dashboard grids, episode lists, favorites, and history pages.",
        "In VidTrackr: Added 'break-words whitespace-normal' classes to ensure long titles naturally wrap to new lines instead of cutting off.",
        "In VidTrackr: Removed redundant hover tooltips (title attributes) from card titles.",
        "In VidTrackr: Added CSS 'content-visibility: auto' to .card elements to virtualize layout and reduce DOM painting overhead.",
        "In VidTrackr: Replaced external HTTP image placeholders with an instant inline SVG data URI to eliminate network congestion.",
        "In VidTrackr: Added speculative prefetching on mouse hover in createCardHtml for sub-50ms detail page loads.",
    ]
},
    {
    version: "v16.82.0-alpha",
    date: "2026-10-16",
    changes: [
                "In TaskTrackr: Added a Context categorisation dropdown (Work/Personal) to the bulk selection toolbar.",
                "In TaskTrackr: Enhanced the drag-and-drop feedback to display a badge showing the number of tasks being moved when dragging a bulk selection to a folder.",
                "In TaskTrackr: Improved the Google Tasks Takeout parser to detect and correctly map a wider variety of undocumented recurring task structures."
    ]
},
    {
    version: "v16.81.0-alpha",
    date: "2026-10-16",
    changes: [
                "In VidTrackr: Fixed the Log & Rate modal to hide the 'Rate Only' button for unseen episodes, simplifying the interface.",
                "In VidTrackr: Fixed Up Next queue recalculation failures by removing strict string checks, allowing numeric document IDs (Trakt imports) to be properly fetched and deleted.",
                "In VidTrackr: Fixed missing watch history on Detail pages by properly merging the local memory cache with fresh Firestore logs.",
                "In VidTrackr: Fixed 'ghost ratings' appearing on unseen episodes in the Season view by generating proper composite IDs to prevent collisions with TMDB movie IDs.",
    ]
},
    {
    version: "v16.80.0-alpha",
    date: "2026-10-14",
    changes: [
        "In Dashboard: Overhauled the Garden widget with 4 smart filter tabs (Due, Soon, Late, All) and an interactive location dropdown filter populated from plant locations.",
        "In Dashboard: Added one-click quick-watering and 3-day snooze actions directly to individual plant cards in the Garden widget.",
        "In Dashboard: Upgraded the Tasks widget with a project switcher dropdown, a quick-add inline task form, and Focus vs. Later task filtering tabs.",
        "In Dashboard: Fixed a date-formatting ReferenceError and optimized plant logging queries to support large plant collections smoothly."
    ]
},
    {
    version: "v16.79.0-alpha",
    date: "2026-10-14",
    changes: [
        "In FoodTrackr: Removed the bottom site footer banner, injected mobile bottom navigation bar, and floating mobile form action banner for a cleaner layout.",
        "In FoodTrackr: Added a quick-clear ('X') button to the food search bar, global Escape key support to dismiss open modals or exit bulk mode, and decimal keypad support (inputmode='decimal') on micronutrient inputs.",
        "In FoodTrackr: Improved performance by updating the Macros Chart in-place instead of destroying the canvas, batching History Table DOM renders with DocumentFragment, and adding lazy-loading to product thumbnails.",
        "In FoodTrackr: Added AbortController support to cancel stale in-flight Open Food Facts search requests and capped the search cache at 50 entries to reduce memory usage.",
        "In FoodTrackr: Fixed a bug where product modal click listeners stacked across multiple views, prevented editing a Favorite Food from hijacking the main log form, and ensured all Firestore listeners unsubscribe cleanly on logout."
    ]
},
    {
    version: "v16.78.0-alpha",
    date: "2026-10-14",
    changes: [
                "In VidTrackr: Added silent background prefetching for previous and next episodes (including cross-season boundaries, still images, and parent show metadata) for instant 0ms episode navigation.",
                "In VidTrackr: Updated the Log & Rate modal to automatically hide the rating slider on rewatches (displaying a one-click 'Log Rewatch' button) unless the user opts to update their rating.",
                "In VidTrackr: Added a persistent per-show state cache ('vt_upnext_show_states_v1') and 18-item early exit in Continue Watching to remember caught-up series and eliminate repetitive 404 TMDB requests.",
                "In VidTrackr: Extended TMDB 404 negative caching to 30 minutes and silenced expected 404 console errors when checking for unaired episodes.",
                "In VidTrackr: Unblocked initial app boot by seeding history and profile greeting data from localStorage and moving Firestore/Trakt startup syncs to the background.",
                "In VidTrackr: Optimized Movie, Show, and Episode detail views to resolve watch history from in-memory caches and replaced sequential Firestore document loops with 4 fast parallel reads.",
                "In VidTrackr: Fixed composite TMDB episode IDs ('show-season-episode') being truncated by parseInt() when saving, updating, or removing ratings.",
                "In VidTrackr: Added Left/Right arrow keyboard shortcuts for episode navigation and Escape key support to close active modals.",
    ]
    },
    {
    version: "v16.77.0-alpha",
    date: "2026-10-12",
    changes: [
                "In TaskTrackr: Built a comprehensive Google Takeout Import Wizard to securely ingest .json backups natively without ongoing API syncing.",
                "In TaskTrackr: Added selective list importing and dynamic routing strategies (Recreate Original Structure, Merge to New List, Merge to Inbox).",
                "In TaskTrackr: Added deep data parsing to accurately map Google's proprietary recurrence schedules into standard RRULE formats, intelligently ignoring PAST_HIDDEN instances.",
                "In TaskTrackr: Mapped precise scheduled times, Gmail creation links, and original creation/completion timestamps directly into imported tasks and their edit histories.",
                "In TaskTrackr: Implemented Firebase writeBatching in the Import Wizard to safely process thousands of tasks simultaneously without hitting database rate limits.",
                "In TaskTrackr: Added a 5MB local storage quota safety guard to the import process, gracefully catching capacity errors to prevent app crashes and cache corruption.",
                "In TaskTrackr: Added asynchronous UI yielding during massive file imports to maintain browser responsiveness and display real-time progress counters.",
                "In TaskTrackr: Upgraded the Project Deletion tool to perform 'Cascade Deletes' with Firebase batching, safely destroying all nested sub-folders and tasks when a parent folder is deleted without spamming the API.",
                "In TaskTrackr: Enhanced sidebar routing to maintain the 'Completed' or 'Hidden' context when switching between folders.",
                "In TaskTrackr: Upgraded the filtering engine to recursively display tasks from all nested sub-folders when a parent folder is selected.",
                "In TaskTrackr: Implemented safety guardrails preventing the deletion of the master Inbox and automatically appending an '#Imported' tag to ingested tasks."
    ]
},
    {
    version: "v16.76.0-alpha",
    date: "2026-10-11",
    changes: [
        "In Analyser: Implemented input debouncing for table search and attribute filters to improve typing performance and reduce UI blocking.",
        "In Analyser: Refactored table rendering to use DocumentFragment, heavily optimizing DOM reflows for large datasets.",
        "In Analyser: Implemented date parsing cache during table sorting to drastically reduce script execution time on large datasets.",
        "In Analyser: Added console debugging timing metrics (console.time) for table rendering loops.",
        "In Analyser: Built a premium, animated, stackable toast notification system to replace the rigid static message box.",
        "In Analyser: Replaced the basic table loading spinner with a modern, shimmering 'skeleton' loader for smoother perceived performance.",
        "In Analyser: Added zebra striping to the data table for improved reading legibility across wide screens.",
        "In Analyser: Added a 'Clear Search & Tags' button directly into the empty state view to prevent UX dead-ends.",
        "In Analyser: Upgraded Chart.js visual configuration to include smooth bezier curves (tension: 0.4), dynamic canvas gradient fills, and highly visible interactive hover points.",
        "In Analyser: Redesigned the chart summary stat cards with premium gradient backgrounds, absolute positioning icons, and modern typography.",
        "In Analyser: Refactored date range quick filters into a sleek, horizontally scrollable 'pill' menu, saving significant vertical screen space.",
        "In Analyser: Added a beautiful frosted-glass 'Empty State' overlay to the main chart that automatically appears when current filters yield zero data.",
        "In Analyser: Overhauled the file drag-and-drop zone UI with animated borders, dynamic scaling, cloud icons, and refined typography.",
        "In Analyser: Upgraded the table pagination controls to use premium inset containers, pill-shaped indicators, and chevron icons.",
        "In Analyser: Engineered an 'Auto-Discovery Insight Engine' that performs matrix math across all possible attribute pairings to automatically surface strong hidden correlations.",
        "In Analyser: Implemented 'Cinematic Time-Lapse Playback' allowing users to animate their timeline charts chronologically.",
        "In Analyser: Built a real-time Statistical Outlier Detector that automatically flags anomalies (Z-Score > 2) directly in the data table.",
        "In Analyser: Developed a hacker-style 'CLI Terminal' for frictionless natural language data logging (e.g. '8 mood' -> submits instantly).",
        "In Analyser: Implemented Algorithmic Data Smoothing in the Insights tab. Users can toggle a 7-Day Rolling Average trendline to cut through daily chart noise.",
        "In Analyser: Introduced friction-less Excel-style inline editing. Double-clicking any data cell in the table transforms it into an input field for instant database updates.",
        "In Analyser: Gamified the Planner tab by writing a historical scanning engine that dynamically calculates and renders real-time consecutive 'streaks' for daily goals.",
        "In Analyser: Added a 'Quick Backfill' engine directly into the Triage timeline. When reviewing past days, the app detects incomplete tasks and generates one-click contextual logging buttons.",
        "In Analyser: Completely redesigned the Settings interface, migrating from stacked cards to a professional Master-Detail layout with a sticky vertical sidebar navigation.",
        "In Analyser: Converted the basic column selection checkboxes into modern, animated iOS-style toggle switches.",
        "In Analyser: Built a Global Tag Renamer. Users can now click an edit icon next to any tag to update its string globally across the entire database in a single batched transaction.",
        "In Analyser: Added a 'Copy JSON' button to the Data Modal allowing users to easily extract individual row data."
    ]
},
    {
    version: "v16.75.0-alpha",
    date: "2026-10-11",
    changes: [
        "In Hub: Eliminated bright white flash on cold start in iPad Safari PWA by executing theme detection early in the head and setting instant background paint styles.",
        "In VidTrackr: Added a 'New' badge to highlight series episodes aired within the last 14 days in the Up Next feed.",
        "In VidTrackr: Added preconnect resource hints for TMDB API and image servers to reduce initial network handshake latency.",
        "In VidTrackr: Throttled the back-to-top scroll listener using requestAnimationFrame to eliminate layout thrashing during scrolling.",
    ]
},
    {
    version: "v16.74.1-alpha",
    date: "2026-10-09",
    changes: [
        "In PlantTrackr: Fixed an issue where the Garden overview tab did not display the latest progress log photo by triggering renderPlants() when logs load and optimizing card photo resolution.",
    ]
},
{
    version: "v16.74.0-alpha",
    date: "2026-10-06",
    changes: [
        "In VidTrackr: Enabled dedicated mobile search container visibility on phone viewports.",
        "In VidTrackr: Implemented browser-native Fetch Priority Hints to prioritize live search requests ahead of background synchronizations.",
        "In VidTrackr: Added Navigation Abort handlers across background batch loops (Up Next, Chronological View, Progress Tab) to cancel stale network requests immediately upon route change.",
        "In VidTrackr: Added a 60-second TTL to API error caching to allow automatic recovery from temporary TMDB and Trakt interruptions without requiring a browser restart.",
        "In VidTrackr: Optimized the card rendering pipeline by pre-parsing identifier formats to reduce CPU overhead during batch list and grid renders.",
        "In VidTrackr: Refined runtime formatting to eliminate leading zero-hour displays on episodes under 60 minutes and added runtime duration badges to Movie detail pages.",
    ]
}, 
    {
    version: "v16.73.0-alpha",
    date: "2026-10-06",
    changes: [
        "In TaskTrackr: Fixed a bug where global list filters would remain permanently active by properly resetting single and multi-select states.",
        "In TaskTrackr: Updated task creation (Quick Add and Modal) to push new tasks to the bottom of the list instead of the top.",
        "In TaskTrackr: Replaced legacy 'Project' and 'Sub-Project' terminology with 'List' and 'Sub-List' across the Task Modal, Kanban View, and Lists Manager.",
        "In TaskTrackr: Added a permanent inline helper box to the task modal clarifying when to use 'Task Date' versus 'End Date'.",
        "In TaskTrackr: Resolved an API bug where Google Tasks payloads were sending dates in an incompatible format.",
        "In TaskTrackr: Fixed a Sortable.js bug that pushed incorrect timestamp formats to Google Tasks upon drag-and-drop.",
        "In TaskTrackr: Fixed a 404 sync loop by ensuring Google Calendar event completions strictly route to local storage.",
        "In TaskTrackr: Resolved the 'Infinite Focus Streak' bug so hitting the 4-hour focus goal only increments the streak once per day.",
        "In TaskTrackr: Added an automatic redirect to the Inbox when deleting the currently viewed list to prevent orphaned blank views.",
        "In TaskTrackr: Removed duplicate 'sp-recurring-container' HTML IDs in the side pane to prevent UI glitches."
    ]
},
    {
    version: "v16.72.0-alpha",
    date: "2026-10-05",
    changes: [
        "In TaskTrackr: Fixed inbox task deletion persisting across refreshes by resolving the true internal Inbox ID instead of sending literal 'inbox' to cloud APIs.",
        "In TaskTrackr: Fixed crash and sync engine lockup during multi-task deletion by purging deleted items from the local offline sync queue (pendingTasks) and Firestore mirrors.",
        "In TaskTrackr: Added fallback task ID handling in syncPendingTasks for empty 200 responses to prevent infinite sync retry loops."
    ]
},
    {
    version: "v16.71.0-alpha",
    date: "2026-10-05",
    changes: [
                "In Text Generator: Reallocated screen real estate by narrowing the Use tab sidebar from 350px to 280px.",
                "In Text Generator: Shifted the generated text pane width ratio from 7/12 to 8/12 to prioritize reading space.",
                "In Text Generator: Made the action bar in the Use tab sticky so the copy buttons are always visible at the bottom of the screen.",
                "In Text Generator: Expanded the global container max-width to 98% to utilize more horizontal monitor space.",
                "In Text Generator: Reduced vertical padding on template list items to fit more templates in the sidebar without scrolling.",
                "In Text Generator: Removed the rigid 600px minimum height on the template editor to eliminate double-scrollbars on smaller screens.",
                "In Text Generator: Added the time-updating 'Greeting' field to the Available Placeholders UI so it can be dragged and dropped."
    ]
},
    {
    version: "v16.70.0-alpha",
    date: "2026-10-04",
    changes: [
        "In TaskTrackr: Defaulted unassigned and orphaned tasks to 'Inbox' across task cards, side pane, and completion history rather than displaying as 'Unknown'.",
        "In TaskTrackr: Ensured tasks fetched from TickTick without a project ID inherit the project ID of the list they were fetched from.",
        "In TaskTrackr: Fixed Quick Add and Task Modal payload creation to stop stripping the 'inbox' ID so tasks are saved to the cloud database under Inbox by default.",
        "In TaskTrackr: Fixed task deletion for Inbox items by preventing undefined project IDs from being passed to DELETE endpoints.",
        "In TaskTrackr: Cleaned up duplicated script definitions and redundant functions in index.html."
    ]
},
    {
    version: "v16.69.0-alpha",
    date: "2026-10-03",
    changes: [
        "In Dashboard: Redesigned the BookTrackr widget to display the most recently read book's cover, title, progress bar, star rating, and exact read timestamp, matching the PodTrackr and VidTrackr layouts.",
        "In BookTrackr: Upgraded the 'Total Pages' field in the progress modal to be editable, allowing custom page limits for obscure editions or audiobooks.",
        "In BookTrackr: Added bi-directional auto-sync so hitting max pages automatically updates the status to 'Finished' and reveals the review section.",
        "In BookTrackr: Added explicit 'lastReadAt' and 'dateAdded' tracking to allow for accurate chronological sorting and displaying 'Finished: [Date]' on the book details page.",
        "In BookTrackr: Massively expanded the StoryGraph CSV importer to map Pace, Moods, and Owned status directly into the library tagging system.",
        "In BookTrackr: Added automatic 'Re-read' tagging for imported books with a read count greater than one.",
        "In BookTrackr: Appended StoryGraph survey answers (plot vs. character-driven, flawed characters), contributors, content warnings, and reading history natively into the book's personal notes.",
        "In BookTrackr: Added an '[Imported from StoryGraph on Date]' stamp to the bottom of notes for imported library items."
    ]
},
    {
    version: "v16.68.0-alpha",
    date: "2026-10-03",
    changes: [
                "In HealthManagr: Removed bulky accordions on the Record Meds tab and introduced a clean Sub-Tab navigation system (Schedule, My Cabinet, Dose History).",
                "In HealthManagr: Merged Manage Medications and Stock Management into the unified 'My Cabinet' view.",
                "In HealthManagr: Moved 'Add New Medicine' and 'Restock' forms into clean, focused modals.",
                "In HealthManagr: Added global max-height bounds (90vh) to all modals and made the Stock Modal internally scrollable to prevent overflow on mobile devices.",
                "In HealthManagr: Softened all sharp box edges, cards, inputs, and buttons globally for a friendlier, modern aesthetic."
    ]
},
    {
    version: "v16.67.0-alpha",
    date: "2026-10-03",
    changes: [
        "In TaskTrackr: Added recursive Workspace Context inheritance so tasks correctly adopt the context (Work/Personal) of their parent lists or folders.",
        "In TaskTrackr: Upgraded Tag Filtering to support selecting multiple tags simultaneously via a new interactive checkbox dropdown interface.",
        "In TaskTrackr: Implemented Granular DOM Rendering to drastically improve performance by selectively updating individual task cards in-place.",
        "In TaskTrackr: Enabled SortableJS drag-and-drop reordering for subtasks within the side pane and creation modal to allow dynamic step management.",
        "In TaskTrackr: Enforced sticky heights on Kanban columns so drag-and-drop targets stretch to the bottom of the screen, preventing jarring layout shifts.",
        "In TaskTrackr: Overhauled 'Meta' Badges on task cards to use a sleek, single-line breadcrumb style, significantly reducing visual noise.",
        "In TaskTrackr: Added tactile micro-interactions to task checkboxes, featuring a satisfying pop animation and a smooth strike-through wipe on the task title.",
        "In TaskTrackr: Overhauled the mobile navigation bar by replacing sticky hover states with tactile press animations and unifying the active-state highlight logic."
    ]
},
    {
    version: "v16.66.0-alpha",
    date: "2026-09-26",
    changes: [
        "In TaskTrackr: Increased WebView polling timeout to 30s in MainActivity.java to ensure the widget route resolves successfully on slower devices during a cold boot.",
        "In TaskTrackr: Added a persistent setInterval watcher to guarantee the Quick Add modal opens instantly from the widget, bypassing Firebase auth delays and module deferral race conditions.",
        "In TaskTrackr: Updated formatTaskPayload and handleQuickAddSubmit to omit the literal string 'inbox' from API payloads, preventing TickTick HTTP 400 rejection errors.",
        "In TaskTrackr: Updated fetchAllData to retain any task created or modified within the last 30 seconds to prevent slow server syncs from overwriting new local tasks.",
        "In TaskTrackr: Added window.syncPendingTasks() execution to the Firebase auth resolution block to ensure offline tasks created during boot are successfully pushed to the cloud.",
        "In TaskTrackr: Extracted the 'Force Sync' button from the Tools dropdown and reinstated it as a standalone icon on the main top action bar for quicker access."
    ]
},
    {
    version: "v16.65.0-alpha",
    date: "2026-09-26",
    changes: [
        "In TaskTrackr: Added FLAG_ACTIVITY_SINGLE_TOP to TaskTrackrWidgetProvider.java to stop the webview from resetting its connection when tapped.",
        "In TaskTrackr: Updated MainActivity.java to dispatch a native 'WidgetAction' CustomEvent to hand off widget intents safely without forcing a page reload.",
        "In TaskTrackr: Added a 'WidgetAction' event listener to tasktrackr/index.html to open the Quick Add popup cleanly during active background syncs.",
        "In TaskTrackr: Updated fetchAllData in tasktrackr/index.html to preserve pending offline tasks so they do not disappear from view if a server fetch finishes first.",
        "In TaskTrackr: Updated handleQuickAddSubmit to dynamically route new tasks to TickTick, Google Tasks, or Local Storage based on the active list rather than hardcoding TickTick."
    ]
},
    {
    version: "v16.64.0-alpha",
    date: "2026-09-26",
    changes: [
        "In TaskTrackr: Detruncated list names in the left sidebar to allow native text wrapping.",
        "In TaskTrackr: Added collapsible functionality to project folders in the left sidebar.",
        "In TaskTrackr: Removed redundant manage buttons from the sidebar footer.",
        "In TaskTrackr: Excluded read-only Google Calendars from appearing in the Manage Lists screen.",
        "In TaskTrackr: Drastically redesigned the Edit Project/List modal to be wider, better spaced, and incorporate the Workspace Context setting.",
        "In TaskTrackr: De-cluttered the top action bar by consolidating utility functions (Pomodoro, Scratchpad, Compact Mode, Layout, Sync) into a new 3-dot 'Tools & View' dropdown menu.",
        "In TaskTrackr: Relocated the Workspace Context switcher (Work/Personal) from the top bar to a dedicated profile-style dropdown at the top of the left sidebar.",
        "In TaskTrackr: Expanded the maximum width of the Quick Add entry field to utilize the newly freed space in the top action bar.",
        "In TaskTrackr: Upgraded the left sidebar lists to act as active drop zones, allowing tasks to be dragged and dropped directly into projects.",
        "In TaskTrackr: Overhauled the Timeline view into a horizontal Gantt 'Horizon View' with accurate day-spanning task blocks and a customizable timeframe selector (7, 14, or 30 days)."
    ]
},
    {
    version: "v16.63.0-alpha",
    date: "2026-09-25",
    changes: [
        "In TaskTrackr: Added quick-access 'Manage Lists' navigation shortcuts to the sidebar header and footer to directly open the List & Folder manager.",
        "In TaskTrackr: Unified terminology across modals, toolbars, and the Kanban board grouping selector to consistently use 'Lists' and 'Folders'.",
        "In TaskTrackr: Added list color selection and sync support when updating existing list and folder details.",
    ]
}, 
    {
    version: "v16.62.0-alpha",
    date: "2026-09-23",
    changes: [
        "In FoodTrackr: Upgraded the 'Split/Leftovers' interface by replacing static buttons with a dynamic, interactive percentage range slider for precision saving.",
        "In FoodTrackr: Redesigned the 'Daily Targets' goal modal into a Smart Macro Planner with a live-updating percentage visualizer.",
        "In FoodTrackr: Overhauled the Composite Meal Builder UI with glassmorphism aesthetics, glowing accents, and cleaner ingredient cards.",
        "In FoodTrackr: Redesigned the 'Copy Previous Meals' history modal to use visually separated, pill-shaped item selection lists.",
        "In FoodTrackr: Transformed the bottom Log/Save action buttons into a floating glassmorphism dock.",
        "In FoodTrackr: Made empty 'No items logged' meal blocks on the Daily Log interactive, auto-routing users to the Search tab with the corresponding meal section pre-selected."
    ]
},
    {
    version: "v16.61.0-alpha",
    date: "2026-09-23",
    changes: [
                "In Lifeblogging Hub: Added standalone-specific inline scripts to instantly paint the main UI on iPad and iOS standalone apps, removing the initial blank screen delay.",
                "In Lifeblogging Hub: Added console timing logs to debug and monitor Firebase Auth initialization speeds on devices.",
    ]
},
    {
    version: "v16.60.0-alpha",
    date: "2026-09-23",
    changes: [
        "In TaskTrackr: Introduced the 'Focus Now' task queue inside the Pomodoro Widget, allowing up to 5 priority tasks to be pinned to the active timer via the context menu or side pane.",
        "In TaskTrackr: Upgraded 'Zen Mode' into a feature-complete, full-screen Pomodoro experience featuring timer presets, playback controls, and a central interactive display of the Focus Now queue.",
        "In TaskTrackr: Redesigned the Task Details side pane into a sleek, premium card layout with a unified properties list, borderless text inputs, and a dedicated 'Focus Now' action button.",
        "In TaskTrackr: Refreshed the main 'Classic' list view with sticky section headers that remain visible while scrolling, modernized dropzone empty states, and fluid flex-gap spacing.",
        "In TaskTrackr: Added an 'Uncategorised' option to the top context filters (alongside Work and Personal) to easily isolate unassigned tasks.",
        "In TaskTrackr: Updated the sidebar UI to display a folder icon for parent projects containing sub-lists to improve structural and visual hierarchy.",
        "In TaskTrackr: Decreased the size of the task selection circle to visually balance with the completion checkbox."
    ]
},
    {
    version: "v16.59.0-alpha",
    date: "2026-09-19",
    changes: [
        "In TaskTrackr: Added direct inline star-icon toggles on task cards for quick priority management.",
        "In TaskTrackr: Added a satisfying 'ding' audio effect when marking tasks as complete.",
        "In TaskTrackr: Reorganized task card icons so the square completion checkbox is on the far-left, and the circular multi-select toggle is on the inner-right."
    ]
},
    {
    version: "v16.58.0-alpha",
    date: "2026-09-17",
    changes: [
        "In Shared Nav: Added a universal, hidden-by-default sync indicator to the top bar, positioned cleanly to the left of the notifications bell.",
        "In Shared Nav: Implemented the 'setSyncState()' method in the AppNavigation class to globally handle 'synced', 'syncing', and 'error' UI states.",
        "In Shared Nav: Updated the tab-switching logic to automatically recognize and toggle visibility for panels using the 'tab-content-${id}' ID convention.",
        "In Text Generator: Removed the localized sync UI and fully integrated 'window.appNav.setSyncState()' for Firebase cloud sync updates.",
        "In Text Generator: Fixed a scope issue in the Firebase auth listener and hoisted the 'nav' instance to ensure the 'Use' tab renders correctly on initial load.",
        "In VidTrackr: Removed the local '#sync-status' header UI and successfully piped 'runSmart' background syncing states directly into the new global shared-nav indicator.",
        "In VidTrackr: Updated the success state text on the global sync indicator to properly read 'Synced' instead of 'Cached'.",
        "In VidTrackr: Implemented instant 'Stale-While-Revalidate' caching for the detail view ('renderDetail'), allowing previously viewed movies and episodes to load from sessionStorage with 0ms delay while fetching fresh data in the background.",
        "In VidTrackr: Created a 'window.invalidateDetailCache' helper to automatically flush stale detail views in sessionStorage whenever a user logs a watch, updates progress, or rates an item.",
        "In VidTrackr: Fixed a missing try/catch bracket syntax error at the end of 'renderDetail' that was causing the app router to crash and failing to load cached episodes."
    ]
},
    {
    version: "v16.57.0-alpha",
    date: "2026-09-16",
    changes: [
        "In Shared Nav: Overhauled the headless command runner into a visual, Spotlight-style Command Palette available across all apps via Ctrl/Cmd+K.",
        "In Shared Nav: Updated the Command Palette task creation logic to integrate natively with TaskTrackr's offline queue and live memory cache. Tasks now appear instantly in the UI without requiring a manual refresh.",
        "In Shared Nav: Added helpful console debugging for command executions and temporarily disabled the /water command until backend endpoints are ready.",
        "In Hub: Added a floating action bolt button to the bottom right of the screen to manually trigger the new global Command Palette.",
        "In TaskTrackr: Updated the Web Share Target URL parser to safely auto-fill the new Quick Add popup with parameters sent from the Command Palette.",
        "In TaskTrackr: Repurposed the task card action icons so that the far-left circle handles multi-selection, and the inner square handles task completion, keeping the physical layout untouched."
    ]
},
    {
    version: "v16.56.0-alpha",
    date: "2026-09-15",
    changes: [
        "In IconGenerator: Added 'Glyph Library' and 'Icon Studio' tabbed navigation.",
        "In IconGenerator: Implemented SVG Sprite sheet compilation and export functionality.",
        "In IconGenerator: Added Local Storage persistence to save the user's glyph collection across browser sessions.",
        "In IconGenerator: Enabled bulk importing of icons using comma-separated values.",
        "In IconGenerator: Added an inline 'Copy HTML' button to individual glyph cards for quick clipboard access."
    ]
},
    {
    version: "v16.55.0-alpha",
    date: "2026-09-15",
    changes: [
                "In Text Generator: Replaced hard-disabled copy and export buttons with interactive alerts that explicitly list any missing fields.",
                "In Text Generator: Implemented comprehensive field validation to ensure Pronouns, Time, and all dynamic custom fields are filled before allowing export.",
                "In Text Generator: Added a separating bottom border to the search and filter header in the left navigation pane for better visual hierarchy.",
                "In Text Generator: Added dynamic folder and layer-group icons to the template filter pills.",
                "In Text Generator: Redesigned the template list cards to include document and folder icons, alongside improved badge contrast for the active selection state."
    ]
},
    {
    version: "v16.54.0-alpha",
    date: "2026-09-14",
    changes: [
                "In VidTrackr: Elevated the z-index of the Log & Rate modal to 9999 to guarantee it sits above the mobile navigation bar.",
                "In VidTrackr: Shrunk padding and margins inside the Log & Rate modal to ensure it fits entirely on a single screen without scrolling.",
                "In VidTrackr: Implemented click-outside-to-dismiss for the Log & Rate modal.",
                "In VidTrackr: Upgraded the mobile logging modal to support gesture-based swipe-down-to-dismiss.",
                "In VidTrackr: Added dynamic visual feedback to the rating slider (updates color/label and triggers haptic vibration at a perfect 10).",
                "In VidTrackr: Replaced clunky native datetime picker adjustments with 1-tap quick time chips (-1 Hour, -4 Hours, -1 Day).",
                "In VidTrackr: Implemented smart progress context so the interface correctly adapts to 'Save Progress' and 'Finish Remaining X Mins' when logging partial watch sessions.",
                "In VidTrackr: Moved the 'Go Back' button on the episode detail page from inside the video thumbnail to a standard button above it to prevent confusion with chronological navigation arrows."
    ]
},
    {
    version: "v16.53.0-alpha",
    date: "2026-09-14",
    changes: [
                "In Text Generator: Moved copy buttons to a prominent bottom action bar with bold text labels to prevent users from forgetting to click them.",
                "In Text Generator: Changed the 'Folder' field on the Manage tab to a dropdown <select> element, with an 'Add New' button.",
                "In Text Generator: Added a pulsing red visual reminder to the Pronouns selector if the loaded template contains pronoun placeholders.",
                "In Text Generator: Set the scheduled time input on the Use tab to automatically default to the user's current time.",
                "In Text Generator: Upgraded the validatePlaceholders function in the Manage Template tab to explicitly detect and report the usage of built-in Pronoun placeholders and the Greeting placeholder.",
                "In Text Generator: Added 'Long Text' (textarea) as a field type option for custom fields to support multi-line inputs like feedback or paragraphs.",
                "In Text Generator: Improved UX of the custom field builder on the Manage tab with better spacing and cleaner HTML structure.",
                "In Text Generator: Added vertical resize capabilities and default row heights to multi-line dynamic fields."
    ]
},
    {
    version: "v16.52.0-alpha",
    date: "2026-09-13",
    changes: [
                "In Analyser: Decreased main container mobile padding to better maximize layout space on smaller devices.",
                "In VehicleManagr: Restructured the layout and branding of 'My Vehicles' inside the settings module to better divide active vehicle actions from creation actions.",
                "In VehicleManagr: Redesigned the Quick Fuel Modal inputs to feature much clearer questions ('Total Cost Paid', 'Station Brand', etc.) preventing bad data entry.",
                "In VehicleManagr: Touched up 'Total Lifecycle Cost' widget layout on the dashboard to look more natural across screen sizes.",
                "In PlantTrackr: Walkthrough Mode now perfectly respects all active garden filters (Health, Zone, Photo Status, Search, and Sort options).",
                "In PlantTrackr: Upgraded the image compression engine to use hardware-accelerated 'createImageBitmap' to prevent Android out-of-memory browser crashes when returning from the camera app."
    ]
},
    {
    version: "v16.51.0-alpha",
    date: "2026-09-08",
    changes: [
        "In MoneyManagr: Redesigned the Categorize/Action Modal to explicitly select transaction types: Spend, Income, Transfer, and Save/Invest.",
        "In MoneyManagr: Upgraded Dropdowns logic to filter accounts correctly depending on context (Banks vs Investments vs People).",
        "In MoneyManagr: Created an explicit 'Review Legacy' tab under Activity Logs to easily identify previously uncategorized items lacking the new routing types.",
        "In MoneyManagr: Added an 'Invoice / Settle Up' bundle feature in Pot Details. You can now select individual pending IOUs for a person and mark them as paid back into a specific bank account.",
        "In Account Hub: Added Global Currency option to Regional Preferences.",
        "In Dashboard: Finance widget now reacts in real-time to global currency setting updates.",
    ]
},
    {
    version: "v16.50.0-alpha",
    date: "2026-09-07",
    changes: [
        "In Dashboard: Applied a dark-mode first initialization to the HTML structure to prevent the white flash on load.",
        "In Dashboard: Upgraded the Meds widget to include a toggle button, allowing users to switch between their daily medication schedule and their latest logged doses.",
        "In Dashboard: Fixed the Water widget's doughnut chart to dynamically use a dark-mode friendly color for the 'Remaining' segment.",
    ]
},
    {
    version: "v16.49.0-alpha",
    date: "2026-09-05",
    changes: [
        "In PlantTrackr: Completely redesigned the Settings page with a premium, segmented list layout.",
        "In PlantTrackr: Overhauled the Garden tab plant card UI for a cleaner, dashboard-widget feel.",
        "In PlantTrackr: Refactored the DOM rendering engine in the Garden tab to use DocumentFragment, eliminating layout thrashing and improving mobile scrolling performance.",
        "In PlantTrackr: Rewrote the photo compression engine to use OffscreenCanvas and aggressive garbage collection, preventing memory crashes on mobile browsers during high-res uploads.",
        "In PlantTrackr: Upgraded the Tailored Care Guide to generate highly customized, contextual care advice based on specific environmental factors, pot type, and soil.",
        "In PlantTrackr: Made the Dashboard Planting Guide context-aware, dynamically inserting your specific owned plants into the seasonal advice.",
        "In PlantTrackr: Refactored the API Heuristic Engine to use proportional multipliers (percentages) instead of flat day additions for calculating care frequencies.",
        "In PlantTrackr: Updated the Care Engine to intelligently ignore 'Distance to Window' modifiers for plants in outdoor spaces.",
        "In PlantTrackr: Dynamically hid the 'Distance to Window' input field in the Add/Edit Plant modal when an outdoor space is selected."
    ]
},
    {
    version: "v16.48.1-alpha",
    date: "2026-09-05",
    changes: [
        "In Loggr: Offline indicator bug fix.",
    ]
},
    {
  version: "v16.48.0-alpha",
  date: "2026-09-05",
  changes: [
    "In Android App: Resolved cold-boot widget routing failures under OS battery saver using WebView readyState polling in MainActivity.",
    "In TaskTrackr: Fixed background sync race condition to ensure tasks added during active synchronization are never overwritten.",
    "In TaskTrackr: Shielded task caches against offline network dropouts during background fetch operations.",
    "In Loggr: Added persistent last-log timestamp tracking and a relative time elapsed status indicator.",
  ]
},
    {
    version: "v16.47.0-alpha",
    date: "2026-09-05",
    changes: [
        "In PlantTrackr: Added Life Stage tracking (Seedling, Young, Mature, Declining) to plant profiles.",
        "In PlantTrackr: Made Seasonal Planting Guide dynamic, providing advice tailored to the specific plant types you own (veggies, houseplants, trees, etc.).",
        "In PlantTrackr: Fixed a severe memory leak in image compression that caused mobile browsers to crash when taking multiple photos in Walkthrough mode."
    ]
},
    {
    version: "v16.46.0-alpha",
    date: "2026-09-05",
    changes: [
        "In FoodTrackr: Reinstated the manual 'Search' button to the food search bar for more reliable lookups.",
        "In FoodTrackr: Fixed a bug where selecting a food from search would default to the current time instead of the selected dashboard date.",
        "In FoodTrackr: Updated the Move/Copy modal labels to explicitly state 'Destination Date & Time' for better clarity.",
        "In FoodTrackr: Updated the bulk action bar's date picker to say 'Set Dest' / 'To: DD/MM' to clarify it sets the destination date."
    ]
},
    {
    version: "v16.45.0-alpha",
    date: "2026-09-04",
    changes: [
        "In VidTrackr: Replaced persistentMultipleTabManager() with standard persistentLocalCache() to stop internal Firebase 'startTime' crashes and eliminate endless Listen/channel HTTP POST retry floods.",
        "In VidTrackr: Guarded the global onSnapshot history listener with snapshot.metadata.fromCache to prevent initial cache loads from double-booting dashboard UI fetches.",
        "In VidTrackr: Optimized Up Next episode resolution by querying the next sequential episode directly instead of downloading the entire parent show season tree first, cutting TMDB requests in half.",
        "In VidTrackr: Aligned query parameters between navigateEpisode and renderDetail, fixing a cache-miss issue when flipping through episodes.",
        "In VidTrackr: Unblocked dashboard rendering by rendering cards immediately with placeholders and hydrating TMDB images asynchronously in the background.",
        "In VidTrackr: Staggered initial dashboard sub-component fetches (Last Watched, Friends Feed, Airing Calendar) to prevent browser main-thread and network queue locking on boot.",
        "In VidTrackr: Increased TMDB batch processing limits from 8 to 15 for Up Next and 10 to 25 for image hydration, reducing artificial timeout delays from 250ms to 150ms."
    ]
},
    {
    version: "v16.44.0-alpha",
    date: "2026-09-03",
    changes: [
                "In PlantTrackr: Fixed mobile memory crashes in the Garden Walkthrough modal by replacing raw uncompressed photo previews with a memory-safe file name indicator.",
                "In PlantTrackr: Added native 'loading=\"lazy\"' to plant thumbnails across all list and history views to prevent GPU texture memory exhaustion on iOS Safari.",
                "In PlantTrackr: Upgraded the image compression utility to utilize OffscreenCanvas and aggressive garbage collection (clearRect) to prevent OS watchdog crashes during photo uploads."
    ]
},
    {
    version: "v16.43.0-alpha",
    date: "2026-08-31",
    changes: [
                "In TaskTrackr: Completely refactored task creation, quick-adds, full edits, and completions to utilize an offline-first synchronous queue (localStorage), ensuring zero data loss on flaky connections.",
                "In TaskTrackr: Completely eliminated severe UI flashing during background syncing and startup. The app now utilizes a strict 'Visual Signature' map to entirely skip screen redraws if background updates only contain invisible timestamp drifts.",
                "In TaskTrackr: Silenced the redundant 'Offline tasks synced' toast during active online usage.",
                "Android App: Generated and mapped full 1024x1024 adaptive icons and splash screens across all DPI densities using @capacitor/assets.",
                "Android App: Prepared shell architecture strategy to allow Over-The-Air (OTA) web app updates, bypassing the need for manual APK downloads unless native code is altered."
    ]
},
    {
    version: "v16.42.0-alpha",
    date: "2026-08-31",
    changes: [
                "In Loggr: Refactored the logging sequence to synchronously save data to the local offline queue before initiating Firebase network requests, preventing data loss when backing out of the app or during widget interruptions.",
                "In Loggr: Implemented a visibilitychange lifecycle listener to automatically trigger a sync of pending offline logs the moment the app returns to the foreground.",
    ]
},
    {
    version: "v16.41.1-alpha",
    date: "2026-08-30",
    changes: [
        "In PlantTrackr: Bug fix: Corrected a rare crash when adding a new plant with a photo, ensuring the initial 'Added' log is created successfully even if the photo upload is still processing.",
    ]
},
    {
    version: "v16.41.0-alpha",
    date: "2026-08-30",
    changes: [
        "In PlantTrackr: Rewrote the mobile image compression logic to use object URLs instead of FileReader, resolving a major out-of-memory crash issue when uploading camera photos.",
        "In PlantTrackr: Added a 'Sort: Most Neglected' option to the Garden tab to easily find plants that haven't had recent care logs.",
        "In PlantTrackr: Added Sequential Walkthrough Mode to rapidly capture photos and log progress across all plants in sequence.",
        "In PlantTrackr: Enhanced mobile ergonomics with iOS safe-area-inset padding, overscroll containment, and instant-tap feedback.",
        "In PlantTrackr: Added a 'Quick Adjust' modal (lightning bolt icon) to plant cards and the View Details modal for instant editing of Name, Space, Zone, Status, and Care frequencies.",
        "In PlantTrackr: Upgraded the Quick Adjust save logic to explicitly log exactly which fields were changed (e.g., 'Water Freq changed from 7d to 5d') in the plant's history.",
        "In PlantTrackr: Fixed a UI bug in the Edit Plant modal where the sticky Save footer floated above the bottom content by correcting margin mappings.",
        "In PlantTrackr: Added the 'View Details' button to plants in the Graveyard so their full profiles and history can still be viewed.",
        "In PlantTrackr: Created a powerful 'Undo' mechanism on success popups. Removed the annoying confirmation prompt from 'Quick Water' buttons, allowing a true 1-tap action with a 5-second undo safety net.",
        "In PlantTrackr: Added a 'Clone' button to the View Details modal that instantly duplicates a parent plant's settings into a new cutting/propagation record, cross-logging the event on both plants."
    ]
},
    {
    version: "v16.40.0-alpha",
    date: "2026-08-30",
    changes: [
        "In HydrationTrackr: Added Tailwind config script to enforce class-based dark mode (`darkMode: 'class'`) so it respects the manual app toggle.",
        "In HydrationTrackr: Added `color-scheme: dark;` to root CSS to properly render native mobile UI elements (like date/time pickers and dropdowns) in dark mode.",
        "In HydrationTrackr: Replaced outdated `.dark-mode` CSS selectors with `.dark` to correctly style history buttons, custom grids, and progress bars.",
        "In HydrationTrackr: Updated Chart.js dynamic grid line configuration to check for the `.dark` class on the document element instead of `.dark-mode`.",
    ]
},
    {
    version: "v16.39.0-alpha",
    date: "2026-08-30",
    changes: [
                "In VidTrackr: Added CacheStorage eviction logic to completely nuke stale Service Worker intercepts right before searches are fired.",
                "In VidTrackr: Added personalized TMDB tracking to cross-reference watch history and watchlists for surfacing upcoming episodes.",
    ]
},
    {
    version: "v16.38.0-alpha",
    date: "2026-08-30",
    changes: [
                "In TaskTrackr: Created a new 1x1 Android widget shortcut that directly launches the app's Quick Add feature.",
                "In Lifeblogging App: Increased the network wake-up retry limit and wait delay for the Mood Widget to reduce false 'Network Sleeping' timeouts.",
                "In Shared Nav: Restored desktop hover functionality for the hub dropdown menu using media queries to prevent mobile double-tap bugs.",
                "In Shared Nav: Prevented .html from being appended to URLs on the desktop web version, restricting it solely to the local Capacitor APK."
    ]
},
    {
    version: "v16.37.0-alpha",
    date: "2026-08-29",
    changes: [
        "In SharedNav: Implemented strict environment detection to apply a 20px safe-area top padding solely to the native Android APK, while hiding the floating corner menu to prevent it from overlapping the profile and notification icons.",
        "In SharedNav: Removed mouseenter and mouseleave listeners from the Hub dropdown to fix an Android WebView double-tap bug, and established a strict min-w-[32px] boundary on the toggle to prevent accidental routing to the Home page.",
        "In SharedNav: Disabled physical CSS active state transformations (such as scaling and translateY) on touch devices to stop buttons from physically shifting out from under the user's finger during a tap.",
        "In SharedNav: Engineered a URL formatting helper for the native build that automatically appends /index.html to internal routes, ensuring reliable navigation within Capacitor's strict local file server."
    ]
},
    {
    version: "v16.36.0-alpha",
    date: "2026-08-29",
    changes: [
        "In VidTrackr: Fixed the desktop footer gap so it no longer floats above the bottom of the viewport on desktop devices.",
        "In VidTrackr: Excluded search queries from sessionStorage to ensure live TMDB search results always surface immediately.",
        "In VidTrackr: Eliminated database read spikes by intelligently updating or filtering items directly in the local cache array instead of wiping the entire full history cache on log creation or deletion.",
        "In VidTrackr: Drastically reduced Trakt API calls on the Progress Tab by checking the session cache before dispatching batch requests.",
        "In VidTrackr: Replaced an O(N^2) array search with an O(1) Set lookup during history merging on Detail pages to eliminate UI stutter for large watch logs.",
        "In VidTrackr: Added decoding='async' across all image components to prevent image rendering from blocking the main browser thread.",
        "In VidTrackr: Added loading='lazy' to Up Next queue imagery to conserve bandwidth and accelerate initial page loads.",
        "In VidTrackr: Configured the Library view to automatically smooth-scroll to the top of the page whenever switching sub-tabs.",
        "In VidTrackr: Implemented a global window.VIDTRACKR_DEBUG toggle to keep production consoles clean while preserving detailed API tracing for development.",
        "In VidTrackr: Added a floating 'Back to Top' button that appears dynamically when scrolling through long lists.",
        "In VidTrackr: Added tactile scaling hover states to Toast notifications for clear interactive feedback.",
        "In PodTrackr: Fixed the floating footer alignment by converting the body into a flex-column layout with min-h-screen, allowing the main container to stretch and anchor the footer to the bottom.",
        "In PodTrackr: Cleaned up the HTML structure by removing an orphaned closing div tag below the footer."
    ]
},
    {
    version: "v16.35.0-alpha",
    date: "2026-08-29",
    changes: [
        "In Android Widget: Redesigned the background to a dark slate for better contrast, shifting dynamic pastel mood colors directly to the text and icons to prevent blinding flash effects.",
        "In Android Widget: Replaced standard Unicode emojis with exact FontAwesome SVG vector paths (Angry, Frown, Meh, Smile, Laugh Beam) to perfectly mirror the web app's UI.",
        "In Android Widget: Added tap-to-log functionality, allowing users to click anywhere on the widget background to instantly open and deep-link directly to the Loggr.",
        "In Android Widget: Updated error state fallbacks (Auth Blocked, Network Sleeping, Server Timeout) to use native Android system icons instead of generic emojis.",
        "In Android Widget: Implemented a smart cold-boot watchdog to prevent Capacitor's default SPA router from hijacking the widget's deep-link clicks upon app launch.",
        "In Android Widget: Added a warm-start JavaScript injection that smoothly navigates to the Loggr without a jarring hard reload if the app is already open in the background."
    ]
},
    {
    version: "v16.34.0-alpha",
    date: "2026-08-28",
    changes: [
        "In HealthManagr: Refactored modal CSS to use smooth scale and opacity transitions instead of sudden DOM removal/keyframes.",
        "In HealthManagr: Implemented a reset function that clears modal states and timeouts immediately upon closing to prevent data leakage between actions.",
        "In HealthManagr: Upgraded dose logging buttons to display a loading spinner, await Firestore success, show a confirmation checkmark, and smoothly self-dismiss.",
        "In HealthManagr: Eliminated the initial UI and table flicker on load by debouncing the Firestore snapshot render calls by 50ms and applying a minimum height to the table container.",
        "In HealthManagr: Overhauled the Dashboard into a split-grid layout, bringing 'Active Treatments' and 'Adherence' side-by-side for better screen real estate.",
        "In HealthManagr: Changed the default data filter for the Distribution & Analytics charts from 'All Time' to 'Last 30 Days'.",
        "In HealthManagr: Introduced Dynamic Color Inheritance for the Edit Medicine, Edit Dose, and Log Dose modals so that borders, glows, and buttons automatically adapt to the specific medication's custom accent color."
    ]
},
    {
    version: "v16.33.3-alpha",
    date: "2026-08-24",
    changes: [
                "In Hub: Android widget bug fix.",
              
    ]
},
    {
    version: "v16.33.2-alpha",
    date: "2026-08-24",
    changes: [
                "In Hub: Android widget bug fix.",
              
    ]
},
    {
    version: "v16.33.1-alpha",
    date: "2026-08-24",
    changes: [
                "In Hub: Disabled auto-reload on Service Worker updates to prevent infinite refresh loops caused by Capacitor's local server.",
              
    ]
},
    {
    version: "v16.33.0-alpha",
    date: "2026-08-24",
    changes: [
        "In Android: Replaced deprecated AsyncTask with modern ExecutorService in LatestMoodWidgetProvider to fix premature process termination.",
        "In Android: Fixed ISO 8601 date parsing string format in LatestMoodWidgetProvider.",
        "In Android: Overhauled LatestMoodWidgetProvider XML layout for a sleek, centralized, and modern UI design.",
        "In Main: Added a helpful readme markdown file."
    ]
},
    {
    version: "v16.32.0-alpha",
    date: "2026-08-24",
    changes: [
                "In Hub: Updated Google Sign-In to use redirect authentication directly on mobile and standalone PWA environments to prevent hanging.",
                "In Hub: Added a 15-second timeout failsafe to the desktop Google Sign-In popup to prevent infinite 'Connecting...' states when silently blocked.",
                "In Service Worker: Added explicit network bypass rules for Firebase Auth, Google APIs, and Firebase SDKs to prevent the cache from breaking the login flow.",
    ]
},
    {
    version: "v16.31.0-alpha",
    date: "2026-08-24",
    changes: [
                "In Account: Integrated Dreo account linking and management settings.",
                "In Dashboard: Introduced real-time Dreo smart fan integration to monitor live device power and settings.",
                "In Dashboard: Implemented smart device targeting to automatically identify and connect to the Air Circulator over other connected devices.",
                "In Dashboard: Added a dynamic visual progress bar calibrated to reflect the fan's active setting across its 1-9 speed range."
    ]
},
    {
    version: "v16.30.0-alpha",
    date: "2026-08-23",
    changes: [
        "In MoneyManagr: Redesigned the Import Modal manual data input section and added an advisory note regarding Midata title accuracy.",
        "In MoneyManagr: Updated import duplicate detection logic to identify and flag matches from different bank tags as cross-bank transfers rather than exact duplicates.",
        "In MoneyManagr: Added functionality to explicitly overwrite existing transactions or 'Keep Both' during the import review process, complete with a visual comparison UI.",
        "In MoneyManagr: Added a 'Select All / Toggle Included' button to the Import Preview section for easier bulk management.",
        "In MoneyManagr: Unified global date parsing to a strict 'YYYY-MM-DD' format to prevent duplicate-checking failures caused by varying date string formats.",
        "In MoneyManagr: Enhanced the Duplicate Checker tool to use a 'soft hash' (Date + Amount) to accurately catch duplicates regardless of slight description or date format variations.",
        "In MoneyManagr: Redesigned the Duplicate Checker UI to list all conflicting records equally with a new 'Keep This (Delete Others)' sweeper function.",
        "In MoneyManagr: Added detailed timestamp data (Bank Date, Categorised Date, Imported Date) to both the Duplicate Checker cards and the main Transaction Details modal."
    ]
},
    {
    version: "v16.29.0-alpha",
    date: "2026-08-23",
    changes: [
        "In Dashboard: Synced widget layout order and hidden visibility states across devices by saving preferences to Firestore.",
        "In Dashboard: Added a toggle button to the Kitchen widget to switch between a 'Latest' hero view and a scrollable 'List' view of recent cooks.",
        "In Dashboard: Fixed an issue where the recent cook image was not loading by querying the correct 'latestHistoryImage' property.",
        "In Dashboard: Decoupled time and greeting logic from Firebase listeners to ensure time-of-day greetings update dynamically on the local clock interval."
    ]
},
    {
    version: "v16.28.0-alpha",
    date: "2026-08-23",
    changes: [
        "In MoneyManagr: Added a search bar and a 'Select Visible' bulk-selection button to the new Inbox tab.",
        "In MoneyManagr: Built a comprehensive 'Ledger Cleanup' tool that automatically detects, groups, and calculates the financial impact of duplicate transactions, complete with search/date filters and a 'Delete All' function.",
        "In MoneyManagr: Introduced a 'Bulk Edit' mode to the Recent Activity feed, allowing users to safely rename, recategorize, or move multiple transactions at once with a visual preview.",
        "In MoneyManagr: Upgraded the Recent Activity feed to group transactions under sticky date headers (e.g., 'Today', 'Yesterday') rather than a flat list.",
        "In MoneyManagr: Reorganized the main dashboard by visually separating 'Bank Accounts' from 'Savings & Investments', and nesting the 'Owed to you / You owe' balances logically inside the People (IOUs) section.",
        "In MoneyManagr: Upgraded the 'Add Account' modal to handle 'Edit Account' functionality, allowing users to rename or reclassify existing pots.",
        "In MoneyManagr: Redesigned the 'Split Bill' modal into a clean, 3-step structured layout for better UX.",
        "In MoneyManagr: Overhauled global UI styling, implementing modern borderless inputs, glowing focus rings, and glassmorphic modal overlays.",
        "In MoneyManagr: Implemented UI safety measures, including double-click protection on save buttons, robust null-checking, and DOM-escape mechanisms to prevent modals from getting trapped inside hidden tabs."
    ]
},
    {
    version: "v16.27.0-alpha",
    date: "2026-08-22",
    changes: [
        "In MoneyManagr: Extracted the Review Inbox modal into a permanent navigation tab for easier access.",
        "In MoneyManagr: Cleaned up deprecated `categorize-modal` HTML and simplified tab switching logic.",
        "In MoneyManagr: Fixed a bug where pending transactions would not render on app load or when navigating to the new Inbox tab.",
        "In MoneyManagr: Migrated the pending transactions queue from local browser storage to a live Firestore collection (`moneyPending`).",
        "In MoneyManagr: Added an automatic, one-time migration script to move legacy localStorage pending transactions up to the new Firestore database and prevent duplicates.",
        "In MoneyManagr: Updated all categorization, single-deletion, and bulk-deletion methods to directly target and remove Firestore documents."
    ]
},
    {
    version: "v16.26.0-alpha",
    date: "2026-08-22",
    changes: [
        "In TaskTrackr: Increased the z-index of the project sidebar and mobile overlay to prevent them from being cut off or trapped behind the navigation bar.",
        "In TaskTrackr: Elevated the toast notification container to the maximum z-index (2147483647) to ensure alerts always appear above active side panes.",
        "In Shared Nav: Replaced 'shrink-0' with 'shrink min-w-0' across header containers, search bars, and badges to allow elements to compress fluidly and prevent horizontal layout overflow on mobile screens.",
        "In Shared Nav: Configured the application name to truncate gracefully and hid the app icon on extra-small screens to preserve real estate for critical interactive elements.",
        "In Shared Nav: Applied strict fixed sizing (w-8 h-8 shrink-0) to the avatar, notification bell, and theme toggle buttons to prevent icons from warping into ovals under flexbox pressure.",
    ]
},
    {
    version: "v16.25.0-alpha",
    date: "2026-08-22",
    changes: [
                "In VidTrackr: Fixed top navigation layout distortion by prepending the custom search container inside the right flex column and applying 'shrink-0'.",
                "In VidTrackr: Implemented a centralized 'invalidateProgressCaches' helper to resolve stale data issues across the Progress and History tabs.",
                "In VidTrackr: Updated 'logWatchToFirebase' and 'deleteHistoryItem' to automatically bust caches, ensuring Up Next and lifetime stats update instantly.",
                "In VidTrackr: Improved cache retrieval in 'renderProgress' to safely handle localStorage quota limits for users with massive watch histories.",
    ]
},
    {
    version: "v16.24.0-alpha",
    date: "2026-08-22",
    changes: [
        "In Loggr: Switched offline log syncing to use Firestore 'writeBatch' to consolidate multiple pending items into a single network payload.",
        "In Loggr: Implemented adaptive network timeouts that detect slow 2G/3G connections and extend the Firestore timeout threshold to prevent premature errors.",
        "In Loggr: Consolidated multiple database queries on boot into a single unified 'fetchUnifiedAppData' request to heavily minimize Firestore reads.",
        "In Loggr: Added LocalStorage caching for tags and collections to instantly populate the UI and prevent input blockage when booting offline.",
        "In Loggr: Fixed a bug where offline logs would visually duplicate in the 'Data Added This Session' UI when background synchronization completed."
    ]
},
    {
    version: "v16.23.0-alpha",
    date: "2026-08-16",
    changes: [
                "In VidTrackr: Synced the 'Calculate Progress Locally' results to Firebase so your Series Progress seamlessly loads across all devices without needing to manually recalculate.",
                "In VidTrackr: Added standard runtime fallbacks (30 mins for episodes, 90 mins for movies) so imported history items accurately count toward Lifetime Stats total watch time and daily totals.",
    ]
},
    {
    version: "v16.22.0-alpha",
    date: "2026-08-16",
    changes: [
        "In VidTrackr: Fixed Stremio routing issue where Specials (Season 0) bypassed execution and defaulted to undefined or Season 1.",
        "In VidTrackr: Corrected History fetching to properly parse and query Season 0 episodes instead of defaulting to S1E1.",
        "In VidTrackr: Implemented SessionStorage caching for TMDB API fetches to eliminate redundant network requests and speed up UI navigation.",
        "In VidTrackr: Upgraded Firebase initialization to use persistentLocalCache (IndexedDB), enabling true offline support and drastically reducing database read costs.",
        "In VidTrackr: Replaced expensive repeated getDocs queries for recently watched items with a single, highly efficient global onSnapshot listener (window.globalHistoryCache).",
        "In VidTrackr: Eliminated the read-before-write trap in logWatchToFirebase by utilizing deterministic document IDs and native upserts (merge: true).",
        "In VidTrackr: Implemented Optimistic UI updates for the direct rating feature, instantly updating the DOM and local maps before network resolution.",
        "In VidTrackr: Decoupled background data synchronization (Trakt ratings, Trakt playback, Hidden items) to unblock app initialization, allowing the Dashboard to render instantly.",
        "In VidTrackr: Replaced global blocking loading spinners with localized, non-blocking inline skeleton spinners for the Up Next and Recently Watched dashboard components.",
        "In VidTrackr: Built a NoSQL denormalization engine (series_progress) to aggregate max season, max episode, and last watched timestamps, cutting Up Next calculation costs on mobile devices.",
        "In VidTrackr: Silenced Trakt 403 Forbidden console errors by short-circuiting Trakt-specific network requests when TMDB mode is active.",
    ]
},
    {
    version: "v16.21.0-alpha",
    date: "2026-08-15",
    changes: [
                "In VidTrackr: Fixed the search function by routing queries through the centralized fetchTMDB helper, correctly encoding URL hashes, preserving searches that include slashes, and preventing unexpected history back-navigation when clearing the input box.",
                "In VidTrackr: Implemented smart search prioritization to rank official, high-popularity shows and movies above obscure or bootleg entries.",
                "In VidTrackr: Added clickable Platform Tracking tags to the manual Scrobble Modal, which now sync with Firebase payloads.",
                "In VidTrackr: Integrated TMDB watch/providers endpoints so regional streaming options appear seamlessly inside detail views.",
    ]
},
    {
    version: "v16.20.0-alpha",
    date: "2026-08-15",
    changes: [
        "In Converter: Changed the default string conversion mode to 'Binary → Text' and prioritized code-to-text options in the dropdown.",
        "In Converter: Updated Firebase Auth initialization to use browserLocalPersistence, ensuring the system-wide token prevents random sign-outs.",
        "In Colour Palette Generator: Implemented reversible color search to instantly map Hex/RGB inputs to their closest Tailwind name, and vice versa.",
    ]
},
{
    version: "v16.19.0-alpha",
    date: "2026-08-14",
    changes: [
        "In VidTrackr: Implemented local storage caching on the Progress page and removed blocking API hydration to drastically improve load speeds for large datasets.",
        "In VidTrackr: Added the user's specific watch dates to episodes in the Season View list and fixed a cross-show episode matching bug.",
        "In VidTrackr: Fixed the cast mapping for Episodes fetched natively via TMDB, including fetching aggregate credits to properly display series regulars alongside guest stars.",
    ]
},
    {
    version: "v16.18.0-alpha",
    date: "2026-08-13",
    changes: [
        "In TaskTrackr: Fixed the sidepane mobile view to span the full viewport width and height, resolving the padding gap at the top of the app.",
        "In TaskTrackr: Hid non-essential sidepane buttons (Zen Mode, Copy Title, Copy Description) on mobile devices to optimize horizontal space.",
        "In TaskTrackr: Implemented fast-resume by bypassing the blocking loader if a local cache exists, utilizing a silent background sync instead.",
        "In TaskTrackr: Disabled task card click interactions while the main sync loader overlay is visible.",
        "In TaskTrackr: Hid the inline '+ Subtask' input field on mobile devices to prevent layout shifting and empty column issues.",
        "In TaskTrackr: Updated task completion and reactivation toasts to explicitly display the task title in the message.",
        "In TaskTrackr: Updated the edit task log to track and record all task lifecycle events (creation, project moves, priority changes, date changes, etc.).",
        "In TaskTrackr: Increased the z-index of the main app loader to ensure the project sidebar is completely hidden during initial startup."
    ]
},
    {
    version: "v16.17.0-alpha",
    date: "2026-08-13",
    changes: [
        "In RecipeManagr: Added a touch device CSS media query (@media hover: none) to eliminate frustrating double-tap bugs on mobile hover elements.",
        "In RecipeManagr: Built a robust 'updateRecipeLatestStats' helper to correctly extract the latest photo and rating from history logs without accidentally overwriting the main image with null values.",
        "In RecipeManagr: Enabled HTML5 Drag and Drop within the Cook History modal for faster desktop photo uploads.",
        "In RecipeManagr: Pushed a forced, one-time aggressive database migration script to rescue historical images that were previously orphaned due to a null-state bug.",
        "In RecipeManagr: Upgraded Firestore initialization to use 'persistentLocalCache' and 'persistentMultipleTabManager', granting the app true offline support across multiple tabs.",
        "In RecipeManagr: Injected a client-side HTML Canvas image compressor that intercepts file uploads, downsizes, and converts them to efficient JPEGs prior to hitting Firebase Storage, saving data and speeding up the UI.",
        "In RecipeManagr: Added a 'Remove Main Image' button to the Recipe Editor to allow users to explicitly delete the main recipe image.",
    ]
},
    {
    version: "v16.16.0-alpha",
    date: "2026-08-12",
    changes: [
        "In VidTrackr: Hid Dashboard Trakt statistics when running in TMDB Standalone mode.",
        "In VidTrackr: Refactored the local VidTrackr Watchlist to natively use the full-featured Custom List UI layout.",
        "In VidTrackr: Introduced a Chronological Season View for TV shows, ordering all episodes by air date with season-based color coding.",
        "In VidTrackr: Upgraded Custom List membership detection to check all cross-platform ID variations (TMDB, Trakt, Composite), fixing legacy episodes incorrectly appearing as unlisted in the 'Add to List' modal.",
    ]
},
    {
    version: "v16.15.0-alpha",
    date: "2026-08-11",
    changes: [
                "In TaskTrackr: Upgraded the desktop quick-add input to smoothly expand into the filter area on focus.",
                "In TaskTrackr: Added advanced URL hash routing for views and filters with full browser history support.",
                "In TaskTrackr: Corrected z-index layering to ensure dropdown menus appear above the side pane, which correctly sits above the top header.",
    ]
},
    {
    version: "v16.14.0-alpha",
    date: "2026-08-11",
    changes: [
        "In VidTrackr: Updated episode cards globally (Watchlist, Collections, custom lists) to display the parent Show Name alongside the episode title.",
        "In VidTrackr: Implemented standard 'S1E1' formatting for episode subtitles in History and Custom Lists.",
        "In VidTrackr: Updated TV Show cards globally to display the total number of aired episodes.",
        "In VidTrackr: Restructured grid cards to simultaneously display both the TMDB community rating and the user's personal rating.",
        "In VidTrackr: Standardized all library grid cards (Watchlists, Collections, Favorites, Custom Lists) to uniformly display Air Dates/Release Dates.",
        "In VidTrackr: Added a Binge-Watcher auto-advance feature.",
        "In VidTrackr: Modified rating timestamps within the Episode Watch History list to correctly display the year.",
        "In VidTrackr: Refactored background hydration logic to accurately proxy orphaned episodes and extract parent show IDs, ensuring show names appear in Custom Lists and Watchlists.",
    ]
},
    {
    version: "v16.13.0-alpha",
    date: "2026-08-10",
    changes: [
                "In TaskTrackr: Fixed task completion syncing to correctly save immediately to the Firebase 'task_history' collection instead of dropping out of cache.",
                "In TaskTrackr: Revamped the 'Completed' view to group tasks properly by completion date.",
                "In TaskTrackr: Corrected task sorting logic to ensure A-Z and Date sorting take precedence over Priority.",
                "In TaskTrackr: Unlocked search, tag filtering, and A-Z sorting directly within the Completed tasks tab.",
                "In TaskTrackr: Added optimistic UI rendering for quick-added tasks on mobile, allowing instant visibility without waiting for the network.",
                "In TaskTrackr: Implemented an inline quick-add input for subtasks directly on the task cards.",
                "In TaskTrackr: Modified inline subtask input styling to collapse to 0 height when not hovered to preserve list density.",
    ]
},
    {
    version: "v16.12.0-alpha",
    date: "2026-08-10",
    changes: [
        "In VidTrackr: Combined TMDB `guest_stars` and `cast` so episode actors load correctly, and added visual badge distinctions for Series Regulars vs Guest Stars.",
        "In VidTrackr: Added IMDb profile links directly to the cast/person detail pages.",
        "In VidTrackr: Renamed 'Full Watch' to 'Fully Watched (X times)' or 'Partially Watched' dynamically based on log history and active playback progress.",
        "In VidTrackr: Redesigned and grouped the detail view action buttons into categorized, visually aligned premium cards (Tracking, Watch, External) for Movies, Shows, and Episodes for better UI consistency.",
        "In VidTrackr: Added 'Chronological Specials' support - when viewing a season with 'Specials Included' toggled on, relevant specials from Season 0 are automatically fetched and inserted chronologically by air date.",
        "In VidTrackr: Fixed the 'Up Next' image renderer so TMDB episodes correctly fall back to the show's backdrop/poster if an episode still image is missing.",
        "In VidTrackr: Fixed disconnected rating logic by utilizing unified ID checks (TMDB, Trakt, and composite IDs) to reliably display your ratings across grids and Up Next cards."
    ]
},
    {
    version: "v16.11.0-alpha",
    date: "2026-08-10",
    changes: [
        "In TaskTrackr: Set Compact Mode as the default view on mobile devices.",
        "In TaskTrackr: Added an Expand button to the Quick Add form to easily access the full task logging menu.",
        "In TaskTrackr: Fixed an issue where invisible fading overlays (Quick Add, Side Pane, and Toasts) were unintentionally blocking screen clicks.",
        "In TaskTrackr: Fixed a layout bug where extremely long task titles would crush the left sidebar and right side pane by applying rigid flex-shrink boundaries.",
    ]
},
    {
    version: "v16.10.0-alpha",
    date: "2026-08-10",
    changes: [
        "In VidTrackr: Updated TV Show cards to display the total number of aired episodes.",
        "In VidTrackr: Fixed TMDB episode routing from custom lists, watchlists, and collections by utilizing composite IDs (showId-season-episode).",
        "In VidTrackr: Made card action and delete buttons visible by default on mobile devices to bypass hover-state limitations.",
    ]
},
    {
    version: "v16.9.0-alpha",
    date: "2026-08-10",
    changes: [
        "In SharedNav: Wrapped '.nav-tab-btn' hover effects in a '@media (hover: hover)' query to prevent double-tap issues on mobile devices.",
        "In TaskTrackr: Added the 'flex' utility class to '#project-sidebar' to fix scrolling issues on the mobile sidepane.",
        "In TaskTrackr: Configured Tailwind CSS with 'future: { hoverOnlyWhenSupported: true }' to automatically strip hover variants on touch devices.",
        "In TaskTrackr: Wrapped custom CSS hover states (e.g., '.btn-primary', '.color-option', '.calendar-day', '.fab-add') in '@media (hover: hover)' queries to prevent sticky hover states and double-taps on mobile."
    ]
},
    {
    version: "v16.8.0-alpha",
    date: "2026-08-10",
    changes: [
        "In FoodTrackr: Added bulk 'Select All' buttons to each meal section in the Daily Log.",
        "In SharedNav: Updated the mobile bottom navigation UI with a pill-style active state and improved hitboxes for better clickability.",
        "In SharedNav: Reorganized the mobile top header to align action icons (notifications, theme toggle, and user profile) next to the Hub button.",
        "In SharedNav: Fixed an issue where the user profile avatar was incorrectly hidden on mobile devices and optimized its sizing."
    ]
},
    {
        version: "v16.7.0-alpha",
        date: "2026-08-09",
        changes: [
            "In TaskTrackr: Hid the default Quick Add text input bar on mobile completely, deferring strictly to the Floating Action Button to reclaim screen space.",
            "In TaskTrackr: Adjusted the mobile sidebar Z-Index inline to maximum values (2147483647) to perfectly overlap the shared navigation wrapper.",
            "In TaskTrackr: Resolved title string truncation in compact mode, refactoring the wrapper to organically wrap the font inside the element constraint.",
            "In VidTrackr: Implemented a ghost-cache flush to instantly erase isolated partial-watch artifacts when an episode is marked as 100% finished via UI bypass.",
            "In VidTrackr: Added an interactive 'Edit Description' hook for internally created Custom Lists.",
        ]
    },
    {
    version: "v16.6.0-alpha",
    date: "2026-08-08",
    changes: [
                "In Converter: Removed 'To CSV' and 'To JSON' buttons and implemented live bidirectional synchronization between CSV and JSON inputs.",
                "In Converter: Added 'Format' and 'Minify' features to instantly beautify or compress JSON data.",
                "In Converter: Removed the manual 'Convert' button and implemented reactive, live conversion as the user types or changes the conversion mode.",
                "In Converter: Introduced an active string statistics counter tracking both character and word count in real-time.",
                "In Converter: Added case conversion modes including UPPERCASE, lowercase, camelCase, snake_case, and kebab-case.",
                "In Converter: Added a persistent Global Status Banner at the top of the interface to show active CSV data loads, maintaining context across tabs."
    ]
},
    {
    version: "v16.5.0-alpha",
    date: "2026-08-07",
    changes: [
        "In Palette Generator: Integrated shared AppNavigation for consistent cross-app header, mobile navigation, and theme handling.",
        "In Palette Generator: Implemented Firebase Authentication and Firestore persistence to securely save and sync custom palettes across all devices.",
        "In Palette Generator: Introduced an Export Engine allowing users to instantly copy generated palettes as CSS Variables, Tailwind configurations, or JSON.",
        "In Palette Generator: Added a Real-time UI Simulator to preview how generated colors contrast and display on standard interface elements (backgrounds, text, primary/secondary buttons).",
        "In Palette Generator: Added an Accessibility Color Blindness Simulator to test palettes against Protanopia, Deuteranopia, Tritanopia, and Achromatopsia.",
    ]
},
    {
    version: "v16.4.0-alpha",
    date: "2026-08-07",
    changes: [
        "In PodTrackr: Updated the episode rating UI to support and display a 1-10 star scale instead of the previous 1-5 scale.",
    ]
},
    {
    "version": "v16.3.0-alpha",
    "date": "2026-08-07",
    "changes": [
        "In RecipeManagr: Updated filterRecipes() to traverse ingredient arrays, allowing the search bar to find recipes containing specific ingredients.",
        "In RecipeManagr: Added a Print button directly inside the Flowchart view inside the Recipe Details modal.",
        "In RecipeManagr: Updated CSS print styles with `-webkit-print-color-adjust: exact` so flowchart coloring and borders render correctly on paper.",
    ]
},
    {
    version: "v16.2.0-alpha",
    date: "2026-08-05",
    changes: [
                "In Dashboard: Updated the VidTrackr widget to natively query the local Firebase 'history' collection when TMDB/Local is set as the primary data source.",
                "In Dashboard: Added explicit listen date and time timestamps to the PodTrackr widget.",
                "In Dashboard: Updated text truncation across some dashboard widgets to wrap gracefully instead of cutting off.",
    ]
},
    {
    version: "v16.1.0-alpha",
    date: "2026-08-05",
    changes: [
                "In MoneyManagr: Added a new 'Split Bill' button to the main dashboard replacing the previous two-button Import/Export row.",
                "In MoneyManagr: Introduced a comprehensive Split Modal supporting 5 calculation modes: Split Equally (=), Exact Amounts ($), Percentages (%), Shares (x), and Adjustments (+/-).",
                "In MoneyManagr: Enabled splitting of existing logged transactions directly from the Transaction Details and Inbox Action modals, locking original amounts and payer sources to prevent duplicate deductions.",
                "In MoneyManagr: Implemented a double-entry repayment system in the Inbox Categorization modal by adding a 'Bank (If Repayment)' dropdown to clear a person's debt while simultaneously updating the linked bank balance."
    ]
},
    {
    version: "v16.0.0-alpha",
    date: "2026-08-05",
    changes: [
        "In PodTrackr: Namespaced all database collections (e.g., history to podtrackr_history, notes to podtrackr_notes) to permanently prevent data collisions and accidental wipes caused by shared paths with VidTrackr."
    ]
},
    {
    version: "v15.162.0-alpha",
    date: "2026-08-05",
    changes: [
        "In Shared Navigation: Injected a dynamic, theme-colored background gradient (ellipse) across all apps that automatically stretches to fit the document height, with subtle opacities for light and dark modes.",
        "In various: Updated background colour to use #1A202C for dark mode instead of #111827 to improve contrast and reduce eye strain.",
    ]
},
    {
    version: "v15.161.0-alpha",
    date: "2026-08-05",
    changes: [
        "In HealthManagr: Enabled Firestore offline persistence to load data from the browser's local cache and reduce read calls.",
        "In HealthManagr: Capped unbounded queries for doses, grooming, and lenses_logs to fetch only the last 3 months of data.",
        "In FoodTrackr: Enabled Firestore offline persistence to reduce database reads on load.",
        "In Shared Navigation: Refactored the 'Clear All' notifications function to perform zero-read deletions using in-memory state."
    ]
},
    {
    version: "v15.160.0-alpha",
    date: "2026-08-04",
    changes: [
        "In VidTrackr: Added Stremio deep link generation when using TMDB as the primary data source by dynamically fetching required external IDs.",
        "In VidTrackr: Added missing IMDb outbound links to the external links stack on Movie and TV Show detail pages when operating in TMDB mode.",
        "In VidTrackr: Fixed an issue where the 'Up Next' queue would not recalculate after manual data entries by instantly invalidating the local cache upon logging a watch or dropping progress.",
    ]
},
    {
    version: "v15.159.0-alpha",
    date: "2026-08-04",
    changes: [
        "In MediManagr: Added 'Dental Health Records' to track upcoming Dentist and Orthodontist appointments, including one-click visit logging functionality.",
        "In Account Settings: Migrated 'Profile Information' and 'Social Links' out of the General tab and directly into the Public Profile tab for better organization.",
        "In Account Settings: Added official API & Data Provider credits for TMDB (including required legal logo) and Open Library to the Credits tab.",
        "In BookTrackr: Added required Open Library data attribution notice to the Import tab.",
    ]
},
    {
    version: "v15.158.0-alpha",
    date: "2026-08-04",
    changes: [
                "In VidTrackr: Fixed the 'jumping tab' UI bug where delayed asynchronous data fetches would incorrectly overwrite the active screen if the user navigated to a different tab.",
                "In VidTrackr: Improved the Data Importer UX by converting the 'Cancel' button to a 'Stop Import' button during active processing to properly communicate that data commits sequentially.",
    ]
},
    {
    version: "v15.157.0-alpha",
    date: "2026-08-04",
    changes: [
                "In VidTrackr: Fixed an issue where the importer failed to detect duplicate exact-timestamp history entries by updating 'logWatchToFirebase' to natively generate TMDB composite IDs and explicitly check for existing documents.",
                "In VidTrackr: Updated the Trakt importer to gracefully skip duplicate exact-timestamp history entries and display a summary toast to the user.",
                "In VidTrackr: Enabled multiple file selections at once for Trakt JSON export uploads, allowing users to batch import files simultaneously.",
                "In VidTrackr: Added local ratings resolution to the Season episode grid so ratings are visible even if the episode hasn't been explicitly logged as watched.",
                "In VidTrackr: Added a dedicated 'Quick Rate' button directly to the Episode list UI.",
                "In VidTrackr: Fixed a SyntaxError caused by a duplicate 'tmdbShowId' constant declaration in the episode rendering loop.",
                "In VidTrackr: Fixed an issue where importing 'watched' JSON files assigned today's date to history logs by adding support for the 'last_watched_at' timestamp key.",
    ]
},
    {
    version: "v15.156.0-alpha",
    date: "2026-08-04",
    changes: [
        "In VidTrackr: Implemented a Time-To-Live (TTL) cache on the smart fetcher to drastically reduce background Firebase read operations.",
        "In VidTrackr: Optimized the 'Up Next' generator by reducing the history query limit from 1500 to 500 to improve processing speed.",
        "In VidTrackr: Replaced full collection array scans with direct document reads for list membership checks and deletions.",
        "In VidTrackr: Refactored the Detail Page history fetcher to use targeted queries based on exact item IDs instead of scanning the entire user history.",
        "In VidTrackr: Added a JSON importer to migrate Trakt comments directly into a new Firebase 'comments' collection.",
        "In VidTrackr: Built a dedicated Comments tab in the Library view with full deletion and detail-routing capabilities.",
    ]
},
    {
    version: "v15.155.0-alpha",
    date: "2026-08-03",
    changes: [
        "In VidTrackr: Added a Month/Year period filter to the Watch History tab, allowing users to query and verify historical logs natively from their Firebase database.",
        "In VidTrackr: Fixed an issue where hidden items were not syncing across different devices or sessions by pulling the hidden list from Firebase into local storage on authentication.",
        "In VidTrackr: Dramatically improved the 'Up Next' engine by widening the history scan to 1,500 items and validating up to 40 unique shows simultaneously.",
        "In VidTrackr: Added batching to the TMDB API requests within the 'Up Next' builder to prevent rate limiting errors when processing deeper history pools."
    ]
},
    {
    version: "v15.154.0-alpha",
    date: "2026-08-03",
    changes: [
                "In VidTrackr: Added a persistent Trakt Migration onboarding tracker with a detailed 7-module checklist to the Settings page.",
                "In VidTrackr: Added Deep Analytics to the Progress tab, including 'Activity by Day' and 'Release Eras' charts.",
                "In VidTrackr: Fixed the Trakt JSON importer to correctly extract media objects from the root level of Notes and History exports.",
                "In VidTrackr: Implemented session caching for the 'Calculate Progress Locally' engine so results instantly reload without an API re-fetch.",
                "In VidTrackr: Fixed the rating timestamp lookup logic on the Dashboard and History tabs by ensuring composite string IDs for episodes are correctly mapped and preserved."
    ]
},
    {
    version: "v15.153.0-alpha",
    date: "2026-08-03",
    changes: [
        "In VidTrackr: Consolidated all action buttons, external links, and the trailer button into a sticky left-hand sidebar under the main poster.",
        "In VidTrackr: Refined the typography and layout in the main right-hand content area, including styled metadata pills, separated genre tags, and uppercase tracking for information lists.",
        "In VidTrackr: Added direct 'Add to Collection' & 'Remove from Collection' controls to movie, show, and episode detail pages.",
        "In VidTrackr: Implemented collection management directly inside the Library -> Collections tab, allowing users to hover and quickly remove items with the trash icon.",
        "In VidTrackr: Updated footer attribution to include TMDB alongside Trakt.tv.",
        "In VidTrackr: The Trakt Watchlist library tab is now dynamically hidden when using TMDB mode as the primary data source.",
        "In VidTrackr: Added direct deletion functionality for Private Notes from within the Library interface.",
        "In VidTrackr: VidTrackr Watchlist entries now feature a hover-enabled delete button for quick local removal.",
        "In VidTrackr: Custom Lists support is now unlocked globally, allowing additions and modifications even when operating in TMDB standalone mode.",
        "In VidTrackr: Introduced the 'Hall of Favourites' tab to the Library.",
        "In VidTrackr: Integrated an importer tool in Settings to ingest Trakt's 'List-favorites' JSON exports directly into the Hall of Favourites."
    ]
},
    {
    version: "v15.152.0-alpha",
    date: "2026-08-03",
    changes: [
        "In VidTrackr: Introduced Local/Standalone Mode allowing the app to function entirely without a Trakt account by using TMDB as the primary metadata source.",
        "In VidTrackr: Added a comprehensive Data Import/Export suite in Settings, supporting Trakt JSON imports for history, ratings, collections, custom lists, hidden items, and private notes.",
        "In VidTrackr: Replaced the legacy Trakt search with a unified TMDB multi-search engine for faster, more accurate results.",
        "In VidTrackr: Added new quick-filters to the History view.",
    ]
},
    {
    version: "v15.151.0-alpha",
    date: "2026-08-01",
    changes: [
        "In FoodTrackr: Scoped glass-card backdrop-filter and hardware acceleration CSS specifically to touch devices to prevent VRAM inflation and rendering lag on desktop.",
    ]
},
    {
    version: "v15.150.0-alpha",
    date: "2026-07-31",
    changes: [
                "In RecipeManagr: Added V2 flowchart compatibility badges to recipe cards in both list and tile views, as well as the details modal.",
                "In RecipeManagr: Implemented strict ingredient and step data validation within the flowchart matrix builder to automatically heal broken dependencies and prevent rendering crashes.",
                "In RecipeManagr: Updated the UI to automatically hide the Import Recipes section when in Edit Mode.",
    ]
},
    {
    version: "v15.149.0-alpha",
    date: "2026-07-31",
    changes: [
                "In Account: Implemented support for uploading a Profile Image URL instead of only FontAwesome icons across the system.",
                "In Account & Shared Nav: Cleaned up the Public Profile URL to hide the '.html' extension.",
                "In Public Profile: Completely redesigned the profile header layout for a banner aesthetic with improved visual contrast in light mode."
    ]
},
    {
    version: "v15.148.0-alpha",
    date: "2026-07-30",
    changes: [
        "In RecipeManagr: Added 'Export All Data' backup functionality to download recipes, collections, and appliances as a JSON file.",
        "In RecipeManagr: Redesigned the Recipe Editor Flowchart (V2) UI by replacing the multi-select box with clickable pill-tags to map ingredients and previous steps effortlessly.",
        "In RecipeManagr: Updated Flowchart V2 Editor UI so ingredient pills now display their associated Stage/Section (e.g., '[Cake] Butter' vs '[Icing] Butter') to disambiguate identical ingredients.",
        "In RecipeManagr: Added descriptive helper text to the Flowchart V2 editor explaining how to link inputs.",
        "In RecipeManagr: Updated Flowchart V2 mapping logic so steps now automatically inherit the previous step as their input by default, creating a continuous flow without manual selection, unless manually overridden.",
        "In RecipeManagr: Updated the Flowchart grid renderer to explicitly display the Stage/Section name above ingredients if they are grouped.",
        "In RecipeManagr: Adjusted Flowchart visual scaling by significantly reducing cell padding, column widths, and font sizes so the chart fits comfortably on standard displays.",
        "In RecipeManagr: Added a 'Fullscreen' toggle button to the Flowchart view for better readability of complex recipes.",
    ]
},
    {
    version: "v15.147.0-alpha",
    date: "2026-07-30",
    changes: [
        "In Shared Nav: Removed the global Log Out button from the main header navigation to prevent accidental clicks.",
        "In Shared Nav: Enhanced the 'Hide Nav' button with a more pronounced background, rounded corners, and a smooth hover transition.",
        "In Shared Nav: Removed the global 'Hub' back button from the mobile bottom navigation menu to eliminate redundancy with in-app back buttons.",
        "In Hub: Added  human-readable timestamp formatting (e.g., 14:30) to the Last.fm recently played music widget.",
        "In Account Settings: Reinstated the Log Out button, placing it securely inside a dedicated prominent 'Session' card in the General tab."
    ]
},
    {
    version: "v15.146.0-alpha",
    date: "2026-07-29",
    changes: [
        "In FoodTrackr: Fixed an issue where custom serving sizes and units were lost when saving a log section as a meal.",
        "In FoodTrackr: Updated the Composite Food Builder to correctly preserve and save selected serving units instead of defaulting to empty arrays.",
        "In FoodTrackr: Patched the re-log API functionality so fetching updated nutrition data from Open Food Facts no longer erases historical custom serving units.",
        "In FoodTrackr: Corrected the leftover split math to proportionally scale the visual display amount alongside raw macros.",
        "In FoodTrackr: Removed the hardcoded 100g fallback in the Favorites modal, allowing it to dynamically load saved serving sizes.",
        "In FoodTrackr: Implemented a self-healing logic block in the Smart Copy and Bulk Move tools to dynamically repair desynced historical quantities.",
        "In FoodTrackr: Added unit resilience to the Edit Modal, enabling it to reverse-engineer and restore missing serving units from legacy data.",
        "In FoodTrackr: Improved the Manage Foods & Meals UI by placing the Sourdough Tracker and Composite Builder in a side-by-side responsive grid and moving the builder panel outside the grid to prevent width clipping.",
        "In FoodTrackr: Adjusted the grid layout on the Product Details modal (added items-start) to prevent the Nutrition Facts panel from stretching unnaturally to match the height of adjacent stacked content."
    ]
},
    {
    version: "v15.145.0-alpha",
    date: "2026-07-29",
    changes: [
        "In RecipeManagr: Added a basic flowchart integration inspired by the visual layout of the Cooking for Engineers website.",
        "In RecipeManagr: Introduced a V2 recipe schema that assigns unique IDs to ingredients and instruction steps to support Directed Acyclic Graph (DAG) architecture.",
        "In RecipeManagr: Added a 'Linked Inputs' multi-select dropdown in the instruction builder, allowing users to manually map ingredients and previous steps to new steps.",
        "In RecipeManagr: Built a recursive, nested-table DAG renderer to dynamically generate the flowchart without triggering browser layout 'eject' bugs.",
        "In RecipeManagr: Included an 'Upgrade to V2 Flowchart' button to smoothly transition legacy recipes to the new node-based mapping system."
    ]
},
    {
    version: "v15.144.0-alpha",
    date: "2026-07-27",
    changes: [
        "In Dashboard: Updated the Last.fm music widget to include a direct hyperlink to the currently playing or most recent track.",
        "In Dashboard: Fixed a lexicographical date string comparison bug affecting the Mood, Recent Activity, and Dailies Progress widgets by standardizing ISO string query boundaries.",
        "In Dashboard: Implemented a unified Tri-Query system to simultaneously fetch and merge food and water logs across different data types (Timestamps and ISO Strings) and legacy collections.",
        "In Dashboard: Updated the daily macro and hydration calculations to dynamically respect the user's custom 'Day Resets At' setting, preventing late-night rollover data loss."
    ]
},
    {
    version: "v15.143.0-alpha",
    date: "2026-07-27",
    changes: [
                "In RecipeManagr: Modified the 'Add Recipe' form into a 3-step wizard interface with clickable tabs (Basics, Times, Content) for seamless navigation.",
                "In RecipeManagr: Added 'Enter' key listeners to ingredient inputs to quickly append new rows and shift focus.",
                "In RecipeManagr: Integrated bulk pasting directly into ingredient and instruction inputs to auto-split multi-line lists into individual rows.",
                "In RecipeManagr: Added 'Insert Header Below' buttons directly onto individual ingredient and instruction rows for faster structure editing.",
                "In RecipeManagr: Fixed a race condition where Collections (Books) sometimes failed to populate in the filter sidebar on initial app load.",
                "In RecipeManagr: Replaced the manual text-prompt for 'Select by Label' with a dynamic modal that automatically extracts and displays all existing labels to tap on.",
                "In RecipeManagr: Changed the recipe yield quantity input from a strict number field to a text field, allowing ranged amounts (e.g., '12-14') and approximate strings.",
                "In RecipeManagr: Moved the 'Discovered' date from the details accordion to the bottom left footer of the recipe modal, underneath the 'Updated' date.",
                "In RecipeManagr: Enforced strict dd/mm/yyyy formatting for the Updated and Discovered dates in the recipe modal footer.",
                "In RecipeManagr: Added an 'Approved By' filter to the main recipe list filter panel, making it easy to sort and locate recipes by the people who have approved them."
    ]
},
    {
    version: "v15.142.0-alpha",
    date: "2026-07-26",
    changes: [
                "In FoodTrackr: Moved Insights section into the top of the Log page and permanently deleted standalone Insights tab.",
                "In FoodTrackr: Styled Log sub-tabs into distinct, pill-shaped buttons for better clarity.",
                "In FoodTrackr: Upgraded the Search Container UI with premium glassmorphism styling to match the rest of the application."
    ]
},
    {
    version: "v15.141.0-alpha",
    date: "2026-07-25",
    changes: [
        "In MediManagr: Upgraded the layout to replace rigid solid-colored headers with sleek, modern headers featuring soft shadows, blurred background layers, and floating icons.",
        "In MediManagr: Updated the dynamic generation of Medication Cards and the Contact Lenses summary card to utilize an expressive, blurred-blob styling with layered depth.",
        "In MediManagr: Redesigned the Data Management section, replacing the basic fieldset with an expressive card design featuring animated background blur accents.",
        "In MediManagr: Upgraded the Manage Medications list cards to inherit the expressive UI layout and smoother hover transitions.",
        "In MediManagr: Refined headers for All Logs Overview, Left/Right Eye, Eye Health Records, and Grooming History to replace solid color blocks with cleaner typography and floating icon accents."
    ]
},
    {
    version: "v15.140.0-alpha",
    date: "2026-07-25",
    changes: [
                "In PlantTrackr: Standardized the UI across all tabs and modals by removing aggressive, thick colored borders.",
                "In PlantTrackr: Updated CSS for .card and .modal-content to use soft, modern shadows, unified padding, and consistent border radii.",
                "In PlantTrackr: Cleaned up the Dashboard elements (Infirmary, Potting Shed, Lawn, Compost) to feel unified rather than looking like separate disconnected modules.",
                "In PlantTrackr: Unified the modal designs so Wishlist, Seeds, Compost, and QR modals follow the same clean aesthetic as the rest of the application.",
                "In PlantTrackr: Completely overhauled the Action Required dashboard widget to fix flexbox blowout issues where buttons were misaligned.",
                "In PlantTrackr: Upgraded action required rows to a premium card style with accent-colored left borders and circular action buttons.",
                "In PlantTrackr: Replaced the hidden scrollbars with a custom, ultra-slim, premium mac-OS style scrollbar.",
                "In PlantTrackr: Upgraded .input-std and .btn-primary CSS classes with softer inner shadows, modern focus rings, and better active scaling.",
                "In PlantTrackr: Upgraded the main Floating Action Button (FAB) with a subtle gradient and a soft ambient glow."
    ]
},
    {
    version: "v15.139.0-alpha",
    date: "2026-07-25",
    changes: [
        "In SharedNav: Extracted the premium button transition CSS from Analyser and injected it globally for `.nav-tab-btn` and `.mobile-nav-btn` to replicate the smooth, tactile button animations across all apps.",
        "In : Implemented a global 'Hide Nav' feature that translates the header and mobile nav off-screen. Added a floating 'Show Nav' button to restore it.",
    ]
},
    {
    version: "v15.138.0-alpha",
    date: "2026-07-25",
    changes: [
        "In RecipeManagr: Redesigned the 'Add Recipe' tab to use a responsive 3-column card grid for import options, replacing stacked inputs.",
        "In RecipeManagr: Redesigned the main Recipe Cards to feature taller images, sleek gradient overlays, group-hover scaling animations, and frosted glass rating badges.",
        "In RecipeManagr: Implemented swipe-to-navigate touch gestures in Cook Mode, allowing users with messy hands to easily change steps by swiping horizontally anywhere on the screen.",
        "In RecipeManagr: Overhauled Cook Mode into a premium 'Cinematic Cook Mode'. Features include a dynamic blurred background matching the recipe image, glassmorphic floating panels, and significantly improved typography for high-visibility reading across the kitchen.",
        "In RecipeManagr: Redesigned the Cook Mode navigation controls with a sleek, pill-shaped floating action bar, providing larger touch targets and sophisticated drop shadows.",
        "In RecipeManagr: Added a 'Recipe Integrity Check' engine that dynamically cross-references ingredients against instruction steps when viewing a recipe.",
        "In RecipeManagr: The UI now displays an amber warning banner if it detects an ingredient listed in the ingredients tab but never used/mentioned in the instructions.",
    ]
},
    {
    version: "v15.137.0-alpha",
    date: "2026-07-24",
    changes: [
        "In LabelGenerator: Added support for Business Cards, including standard EU/UK (85x55mm) and US (3.5x2\") preset options.",
        "In LabelGenerator: Replaced native presets select drop-down with a custom rich UI popover featuring generated CSS mini-grid layout previews.",
        "In LabelGenerator: Integrated `AppNavigation` from `shared-nav.js` for global header navigation, account status, and notification support.",
        "In LabelGenerator: Enabled Tailwind `darkMode: 'class'` configuration and updated sidebar controls to dynamically adapt to dark mode.",
        "In LabelGenerator: Ensured label canvas paper and text retain dark typography on white backgrounds across both light and dark themes.",
        "In LabelGenerator: Refactored page structure into an isolated viewport layout (`lg:h-screen lg:overflow-hidden`) so sidebar and canvas scroll independently without bleeding underneath the header.",
        "In LabelGenerator: Updated `@media print` CSS rules to strip injected header components, modals, and viewport bounds during print and PDF export."
    ]
},
    {
    version: "v15.136.0-alpha",
    date: "2026-07-23",
    changes: [
        "In PDF Tools: Fixed HD canvas rendering issues across editors and previews by properly utilizing Device Pixel Ratio scaling alongside pdf.js viewport transformations.",
        "In PDF Tools: Resolved coordinate math offsets and tracking bugs during interactive Redact, Crop, and Stitch actions under high-DPI scaling.",
        "In PDF Tools: Corrected orientation and rotation preservation bugs in the Organise and Split tools, ensuring native document landscape states and manual rotations carry over accurately upon export.",
    ]
},
    {
    version: "v15.135.0-alpha",
    date: "2026-07-22",
    changes: [
                "In VidTrackr: Migrated Trakt authentication from the deprecated Implicit Grant flow (response_type=token) to the secure Authorization Code Flow (response_type=code).",
                "In VidTrackr Callback: Updated callback.html to seamlessly capture the authentication code and securely exchange it via the backend server.",
    ]
},
    {
    version: "v15.134.0-alpha",
    date: "2026-07-20",
    changes: [
        "In LabelGenerator: Added multi-page support to automatically generate and print subsequent pages for large CSV or generated data.",
        "In LabelGenerator: Fixed the CSS layout to properly map text horizontal and vertical alignment regardless of portrait or landscape orientation.",
        "In LabelGenerator: Converted the left configuration panel to a sticky sidebar so it remains visible while scrolling down the generated label sheets.",
        "In LabelGenerator: Added a new Live Label Preview box directly under the text template box.",
        "In LabelGenerator: Fixed an issue where clicking on settings would inadvertently clear uploaded CSV data.",
        "In LabelGenerator: Compressed the UI footprint of the Layout tab to completely eliminate inner sidebar scrolling."
    ]
},
    {
    version: "v15.133.0-alpha",
    date: "2026-07-20",
    changes: [
                "In Loggr: Added quick date and time adjustment buttons (+/- 1d, +/- 1h, +/- 1m, +/- 15m) to both the manual entry pane and the edit log modal.",
                "In Loggr: Colorized the quick adjustment buttons (blue for days, purple for hours, amber for minutes) to improve visual distinction and at-a-glance scannability.",
    ]
},
    {
    version: "v15.132.0-alpha",
    date: "2026-07-12",
    changes: [
                "All: Added a new Landing page to introduce new users to the Lifeblogging suite.",
                "Login: Updated the authentication card in index.html to dynamically switch between Login and Sign Up modes using URL parameters.",
                "Login: Added a password visibility toggle to the authentication form.",
                "Login: Implemented an auto-redirect to the welcome page for unauthenticated users visiting the root URL.",
                "Login: Fixed the Google Sign-In integration by implementing a debounce lock and bypassing the loading wrapper to prevent strict browser popup blockers.",
    ]
},
    {
    version: "v15.131.0-alpha",
    date: "2026-07-12",
    changes: [
        "In LabelGenerator: Migrated Firebase initialization to Modular SDK v11.6.1 and implemented 'browserLocalPersistence' to prevent unexpected sign-outs.",
        "In PDF Tools: Fixed critical module specifier errors in Firebase imports caused by malformed URL formatting.",
        "In PDF Tools: Replaced restrictive full-screen CSS takeover with a robust HD Preview toggle. This injects a high-resolution canvas viewer directly into the editing flow without breaking page layouts.",
        "In PDF Tools: Implemented two-way state syncing. HD Preview now honors rotation and deletion statuses, and these changes are reflected instantly back in the main grid thumbnail view.",
        "In PDF Tools: Added 'min-height: 0' flexbox layout guards to ensure canvas elements remain responsive and visible during view mode transitions."
    ]
},
    {
    version: "v15.130.0-alpha",
    date: "2026-07-10",
    changes: [
                "In PlantTrackr: Converted chunky grid-based dropdown filters on the Garden and Dashboard tabs into horizontally swipeable chip rows to drastically save vertical screen space on mobile.",
                "In PlantTrackr: Implemented a smart Floating Action Button (FAB) for the Quick Log modal that automatically hides when scrolling down and reappears when scrolling up, preventing content obstruction.",
                "In PlantTrackr: Added additional actions to bulk select options.",
    ]
    },
    {
    version: "v15.129.0-alpha",
    date: "2026-07-04",
    changes: [
        "In TaskTrackr: Improved Firestore mirror logic to save full task objects, preventing fragmented database entries.",
        "In TaskTrackr: Added a Context selector (Work/Personal/General) to the Task Modal and Side Pane to allow for fine-grained filtering.",
    ]
},
    {
    version: "v15.128.0-alpha",
    date: "2026-07-04",
    changes: [
                "In VidTrackr: Fixed the glassmorphism effect on mobile devices by enabling hardware acceleration for smoother rendering.",
                "In VidTrackr: Allowed editing ratings after the initial log by transforming the static rating badge on the detail page into an interactive button that opens the quick-rate modal.",
                "In VidTrackr: Restructured the episode detail page for phones by optimizing the image banner scaling and reorganizing the action buttons into a space-saving grid layout.",
    ]
},
    {
    version: "v15.127.0-alpha",
    date: "2026-07-01",
    changes: [
        "In HealthManagr: Consolidated all grid and progress bar UI upgrades seamlessly back into the 'Record Meds' tab, abandoning the separate 'Inventory' tab.",
        "In HealthManagr: Fixed missing IDs causing 'Cannot set properties of null' for '#dose-datetime' and 'Cannot read properties of null (reading addEventListener)' errors."
    ]
},
    {
    version: "v15.126.0-alpha",
    date: "2026-06-21",
    changes: [
        "In TaskTrackr: Updated the main list view to preview all checklist items, allowing completed ones to be un-ticked directly from the card.",
        "In TaskTrackr: Unified the styling of dragged Nested Tasks in the Side Pane to visually match standard Checklist Items.",
        "In TaskTrackr: Added real-time reactive updating so the Side Pane instantly refreshes when a task or subtask is modified from the main list.",
        "In TaskTrackr: Optimized the Completed sidebar tab to display optimistic local cache instantly while fetching from the server in the background.",
        "In TaskTrackr: Excluded completed tasks from cluttering the Kanban, Matrix, and Timeline views.",
        "In TaskTrackr: Changed the primary task checkbox color to display a green tick instead of blue when completed."
    ]
},
    {
    version: "v15.125.0-alpha",
    date: "2026-06-20",
    changes: [
                "In HealthManagr: Standardised time recording to use ISO 8601 UTC strings across timezones for accurate dose history.",
                "In RecipeManagr: Upgraded cooking history date tracking to use full datetime ISO strings for proper timezone conversion."
    ]
},
    {
    version: "v15.124.0-alpha",
    date: "2026-06-19",
    changes: [
        "In WarrantyTrackr: Completely repurposed and rebranded the app to 'InventoryTrackr' to serve as a comprehensive electronics and inventory manager.",
        "In InventoryTrackr: Added robust device metadata tracking including Brand/Make, Model Number, Serial Number, Current Status (In Use, Stored, Loaned, etc.), and Purchase Price.",
        "In InventoryTrackr: Overhauled the Dashboard grid to highlight 'Total Devices', aggregated 'Total Value', active warranties, and devices out for repair/loan.",
        "In InventoryTrackr: Updated item cards to feature distinct status badges and neatly organized detail containers to separate device specs from warranty data.",
        "In InventoryTrackr: Added quick-tracking inputs for 'Room/Location' and 'Assigned To' to easily locate hardware across a house or office.",
        "In InventoryTrackr: Added 'MAC / IP Address' and 'Condition / Battery Health' fields for deeper technical inventory management."
    ]
},
    {
        version: "v15.123.0-alpha",
        date: "2026-06-19",
        changes: [
            "In WarrantyTrackr: Completely repurposed and rebranded the app to 'InventoryTrackr' to serve as a comprehensive electronics and inventory manager.",
            "In InventoryTrackr: Added robust device metadata tracking including Brand/Make, Model Number, Serial Number, Current Status (In Use, Stored, Loaned, etc.), and Purchase Price.",
            "In InventoryTrackr: Overhauled the Dashboard grid to highlight 'Total Devices', aggregated 'Total Value', active warranties, and devices out for repair/loan.",
            "In InventoryTrackr: Updated item cards to feature distinct status badges and neatly organized detail containers to separate device specs from warranty data.",
            "In InventoryTrackr: Overhauled the Dashboard grid to highlight 'Total Devices', aggregated 'Total Value', active warranties, and devices out for repair/loan.",
            "In InventoryTrackr: Added quick-tracking inputs for 'Room/Location' and 'Assigned To' to easily locate hardware across a house or office.",
            "In InventoryTrackr: Added 'MAC / IP Address' and 'Condition / Battery Health' fields for deeper technical inventory management."
        ]
    },
    {
    version: "v15.122.0-alpha",
    date: "2026-06-18",
    changes: [
        "In TaskTrackr: Added Work/Personal Context modes allowing users to filter and isolate their active list views based on their current environment.",
        "In TaskTrackr: Allowed editing of existing project details directly from the Project Manager, including color, parent relationships, and context mapping.",
        "In TaskTrackr: Integrated true Trello-style Sub-Projects into the Kanban Board. Nested sub-projects now act as their own dedicated board columns.",
        "In TaskTrackr: Added Department/Slack style grouping mode to the Kanban view for higher-level organizational sorting.",
        "In TaskTrackr: Added roll-up visual progress bars to the Project Manager and Kanban column headers, showing how sub-tasks feed into main project completion.",
        "In TaskTrackr: Added deep drag-and-drop hierarchy support using a native 'Right-Side Drop Zone'. Dragging a task to the right side of another task instantly highlights a drop zone to convert it into a nested sub-task.",
        "In TaskTrackr: Added inline rendering of nested sub-tasks on the main list views. Sub-tasks can now be checked off directly from the parent card without needing to open the details pane.",
        "In TaskTrackr: Upgraded the Calendar Day View with Left/Right navigation arrows to quickly paginate through daily schedules."
    ]
},
    {
    version: "v15.121.0-alpha",
    date: "2026-06-17",
    changes: [
        "In TaskTrackr: Fixed the Calendar Day Plan state bug where syncing or adding a task kicked the user back to the monthly calendar view.",
        "In TaskTrackr: Integrated the 'Day Plan' completely into the Calendar view and removed its redundant navigation tab to declutter the interface.",
        "In TaskTrackr: Clicking an open time slot in the Calendar's Day Plan now automatically pre-fills the 'Add Task' modal with the exact date and hour you clicked.",
        "In TaskTrackr: Upgraded the monthly Calendar UI with weekend background dimming, hover scaling effects, and an explicit '+X' counter for days exceeding 4 tasks.",
        "In TaskTrackr: Completed calendar events are now visually struck-through and dimmed on the monthly grid.",
        "In TaskTrackr: Enhanced the 'Today' calendar highlight with a prominent solid blue badge, a thicker ring, and a dynamic scale effect.",
        "In TaskTrackr: Introduced responsive 'Hover Lift' physics across all task cards, providing satisfying shadow expansion and upward translation on hover.",
        "In TaskTrackr: Completely overhauled the Eisenhower Matrix UI with beautiful color-coded gradients, custom empty states, and dynamic typography.",
        "In TaskTrackr: Injected '+ Add Task' quick-action buttons directly into the bottom of all Kanban columns for frictionless list building."
    ]
},
    {
    version: "v15.120.0-alpha",
    date: "2026-06-16",
    changes: [
        "In RecipeManagr: Enhanced recipe cards to dynamically display the latest star rating and uploaded photo from cooking history, overlaying a 'Latest' badge without overwriting the master recipe data.",
        "In RecipeManagr: Updated the recipe detail modal header to feature the most recent cooking history photo alongside the master photo.",
        "In RecipeManagr: Upgraded the 'Log Cook' modal with an instant live-preview window for attached photos before saving.",
        "In RecipeManagr: Refined the Meal Planner empty states, replacing plain text with structured, dashed dropzones that highlight when a recipe is dragged over them.",
        "In RecipeManagr: Fixed a console crash caused by the Screen Wakelock API attempting to trigger while the app was loaded in a background, hidden browser tab.",
        "In RecipeManagr: Fixed a UI crash (TypeError) when clicking 'Cancel Selection' in multi-select mode due to a missing legacy DOM element reference.",
        "In RecipeManagr: Implemented a 250ms Debounce on the main search bar, drastically improving UI rendering performance on large recipe datasets by waiting for the user to stop typing before filtering.",
        "In RecipeManagr: Linked the root manifest.json file to the document head, properly enabling Progressive Web App (PWA) 'Install to Homescreen' capabilities.",
    ]
},
    {
    version: "v15.119.0-alpha",
    date: "2026-06-16",
    changes: [
                "In Analyser: Overhauled the UI with a modern glassmorphism aesthetic, including a slate/indigo color palette, radial gradient backgrounds, and backdrop-blur effects on cards and modals.",
                "In Analyser: Enhanced the data table scrollbar with a custom, translucent floating design.",
                "In Analyser: Added snappy micro-interactions and transitions to buttons, filter headers, and tooltips."
    ]
},
    {
    version: "v15.118.0-alpha",
    date: "2026-06-16",
    changes: [
                "In TaskTrackr: Updated the Quick Add Bar behavior to dynamically hide on non-list views.",
                "In TaskTrackr: Changed 'Due Date' to a generic 'Task Date/Time' in the modal and converted 'Start Date' to an optional 'End Date/Time' to support duration-less tasks.",
                "In TaskTrackr: Fixed an issue where tasks were missing from the Day Plan / Timebox view by correcting timezone offsets and startDate checks.",
                "In TaskTrackr: Converted the Kanban Board to group tasks by Project, enabling rapid dragging between projects.",
                "In TaskTrackr: Added a grouping toggle to the Kanban Board to allow switching between 'Project' and 'Priority' views dynamically.",
                "In TaskTrackr: Implemented visual subtask progress bars at the bottom of task cards to track task project progress easily.",
    ]
},
    {
    version: "v15.117.0-alpha",
    date: "2026-06-16",
    changes: [
                "In MoneyManagr: Redesigned the 'Final Data Review' import view with a custom filter-chip bar to easily toggle between 'All', 'Review', 'Duplicates', and 'Valid' transactions.",
                "In MoneyManagr: Added logic to securely isolate and display the optional Bank Name as a badge in the import review screen to prevent accidental deletion during description editing.",
                "In MoneyManagr: Redesigned the 'This Week' and 'Unlinked' dashboard widgets for a more modern, premium styling.",
                "In MoneyManagr: Standardised the Accounts and People sub-headers to group items better with subtle backgrounds.",
                "In MoneyManagr: Unified the Import and Export action buttons into a single sleek card container.",
                "In MoneyManagr: Completely overhauled the Tools tab layout to replace disparate coloured banners with a uniform rounded card grid, unified iconography, and a cleaner settings menu.",
                "In MoneyManagr: Redesigned the 'Recent Activity' section to feature a modern, rounded search bar and added quick-filter chips (All, Income, Expenses) to rapidly isolate transaction types.",
                "In MoneyManagr: Premiumised the individual transaction row styling, utilizing squircle icons, better spacing, and neutral colors for standard expenses.",
                "In MoneyManagr: Standardised the UI for all secondary modals (Add Account, Budgets, Subscriptions, and Custom Category), implementing consistent rounded icon close buttons, nested input fields inside soft-coloured cards, and prominent primary action buttons.",
                "In MoneyManagr: Redesigned the 'Account/Person Details' modal to match the new premium design system, featuring rounded circular buttons for Edit/Delete/Close.",
                "In MoneyManagr: Elevated the balance display inside the details modal into a gradient container with a heavier typography scale.",
                "In MoneyManagr: Unified the Deposit/Withdraw action buttons into a consolidated pill-box container.",
                "In MoneyManagr: Updated the history list header within the details modal to align with the rest of the application's typography."
    ]
},
    {
    version: "v15.116.0-alpha",
    date: "2026-06-15",
    changes: [
        "In VidTrackr: Added global tactile button feedback to mirror the interaction physics of HealthManagr.",
        "In VidTrackr: Updated .animate-fade to use a modalPop effect for a more premium entry animation on UI loads.",
        "In VidTrackr: Enhanced .card hover state with elevated drop-shadows and transformation physics.",
        "In VidTrackr: Applied universal glassmorphism properties to background card elements for enhanced depth."
    ]
},
    {
    version: "v15.115.0-alpha",
    date: "2026-06-15",
    changes: [
        "In HealthManagr: Updated global CSS variables to introduce expressive shadows and adaptive layered transparency (glassmorphism).",
        "In HealthManagr: Added tactile feedback animations (scale, translate, and box-shadow) to buttons, list items, stats boxes, and calendar days.",
        "In HealthManagr: Upgraded modal windows with a pop-in keyframe animation and blurred backdrop overlay.",
        "In HealthManagr: Implemented custom WebKit scrollbars tinted to match the primary theme.",
        "In HealthManagr: Added glowing bottom borders to active navigation tabs.",
        "In HealthManagr: Converted standard details/summary elements into premium accordions with smooth slide-down animations.",
        "In HealthManagr: Completely redesigned the Grooming tab into a compact, responsive grid of premium widgets featuring floating icons, background blur blobs, and dedicated action buttons."
    ]
},
    {
    version: "v15.114.0-alpha",
    date: "2026-06-14",
    changes: [
        "In MoneyManagr: Completely revamped the CSV import mapping UI into an interactive, spreadsheet-like preview.",
        "In MoneyManagr: Added support for parsing separate Time and Date columns natively during import.",
        "In MoneyManagr: Improved the final data review table UI with better styling, explicit row numbers, and strike-throughs for duplicates.",
        "In MoneyManagr: Upgraded the pending transaction review inbox to feature quick inline delete buttons.",
        "In MoneyManagr: Enhanced the transaction categorization modal with a clearer, more prominent display of the transaction amount and details."
    ]
},
    {
    version: "v15.113.0-alpha",
    date: "2026-06-14",
    changes: [
        "In TaskTrackr: Added 'Day Plan' (Timebox) view to the navigation tabs and routing system.",
        "In TaskTrackr: Implemented renderTimebox function to display a visual 24-hour intra-day timeline for today's tasks.",
        "In TaskTrackr: Added Quick-Start Focus Templates (15m, 25m, 60m, 90m) to the Pomodoro widget UI and underlying timer logic.",
        "In TaskTrackr: Added Daily Focus Goal progress bar and Streak tracking to the Pomodoro widget, utilizing localStorage to persist daily metrics."
    ]
},
    {
    version: "v15.112.0-alpha",
    date: "2026-06-13",
    changes: [
        "In Account Settings: Added an 'Appearance' card under the General tab to toggle automatic system theme syncing.",
        "In AppNavigation: Added matchMedia listeners to seamlessly sync the app's dark/light mode with device OS preferences when enabled.",
        "In AppNavigation: Manual theme overrides via the header toggle will now purposefully disable the auto-sync setting."
    ]
},
    {
    version: "v15.111.0-alpha",
    date: "2026-06-13",
    changes: [
        "In Dashboard: Added a 3-way view mode toggle to switch between 'Live' (Today's data), 'Latest' (Last recorded data for each widget), and 'History' (Specific date view).",
        "In Dashboard: Updated Mood, Dailies, Meds, Logs, Water, Calories, and Doses widgets to fully support the new 3-way view modes.",
    ]
},
    {
    version: "v15.110.0-alpha",
    date: "2026-06-13",
    changes: [
        "In RecipeManagr: Swapped the positions of the 'Add' and 'Plan' tabs in the navigation bar.",
        "In RecipeManagr: Added 'Collection' and 'Source' as filtering options in the UI and updated search logic to support them.",
        "In RecipeManagr: Improved 'Timeline' load speed by concurrently fetching history logs using Promise.all instead of sequential requests.",
        "In RecipeManagr: Fixed instruction strikeout logic to visually strike out the entire row and reliably toggle the struck-out status on linked ingredients."
    ]
},
    {
    version: "v15.109.0-alpha",
    date: "2026-06-12",
    changes: [
                "In PlantTrackr: Changed the default Progress Update frequency to 14 days (2 weeks) and automatically doubled it to 4 weeks during Winter Mode.",
                "In PlantTrackr: Added a 'Total Harvests' tracking function, displaying accumulated harvest yields directly on the plant details view.",
                "In PlantTrackr: Added the ability to upload and display custom photos for Spaces/Locations.",
                "In PlantTrackr: Upgraded the Garden Layout map with a visible grid overlay, snap-to-grid movement toggle, and free draw/drag modes.",
                "In PlantTrackr: Added new circular shapes to the Garden Layout map."
    ]
},
    {
        version: "v15.108.0-alpha",
        date: "2026-06-12",
        changes: [
            "In FoodTrackr: Fixed an issue where the Edit Item modal was getting trapped inside hidden tab containers.",
            "In FoodTrackr: Redesigned the Detailed Breakdown on the Insights page from a hidden table into an always-visible, colorful micronutrient card grid.",
            "In Analyser: Expanded the Insights statistics grid to show Minimum and Maximum values alongside Averages.",
        ]
    },
    {
    version: "v15.107.0-alpha",
    date: "2026-06-10",
    changes: [
        "In RecipeManagr: Fixed a z-index bug causing the history log modal to render underneath the main recipe details modal.",
        "In RecipeManagr: Streamlined the user interface by combining the 'Log' and 'View History' buttons into a single 'Log / History' action.",
        "In RecipeManagr: Added a 'Clear Search' (X) button to the main search bar that automatically toggles based on input.",
        "In RecipeManagr: Overhauled the History modal to support attaching and viewing photo uploads for each cooking log.",
        "In RecipeManagr: Added functionality to edit past recorded cooking logs, including updating dates, ratings, notes, and photos.",
        "In SharedNav: Updated names of quick links to reflect their main area of usage for better readability (e.g. RecipeManagr is now simply Recipe)."
    ]
},
    {
    version: "v15.106.0-alpha",
    date: "2026-06-08",
    changes: [
        "In FoodTrackr: Implemented advanced filtering in the search interface, adding toggles to isolate products missing serving sizes and those with nutrient-to-package serving discrepancies.",
        "In FoodTrackr: Completely redesigned the Composite Food UI in the daily log; meals now feature a prominent, styled 'Composition' card that clearly displays all nested ingredients and their individual quantities.",
        "In FoodTrackr: Overhauled the Meal Editor to allow real-time management of composite foods, including the ability to add new ingredients via live search and update existing item quantities.",
    ]
    },
    {
    version: "v15.105.0-alpha",
    date: "2026-06-08",
    changes: [
                "In FoodTrackr: Redesigned the action buttons on logged items into a sleek, compact, space-saving format.",
                "In FoodTrackr: Added a 'Composite Ingredients' inline editor to the main log form. When editing a composite meal from the log, you can now adjust quantities or delete ingredients, dynamically recalculating the base macros.",
                "In FoodTrackr: Added a live inline search directly into the 'Composite Ingredients' editor, allowing you to instantly find and append new ingredients to an existing composite meal on the fly.",
                "In FoodTrackr: Fixed the Product Details modal to correctly add items to the Composite Food Builder when the builder is active, instead of navigating away.",
                "In FoodTrackr: Dynamically updated the 'Select This Product' and 'Quick Log Options' text in the Product Details modal to reflect when the Composite Food Builder is capturing the input.",
                "In FoodTrackr: Implemented 1-click ingredient adding. When the Composite Builder is active, clicking a search result card immediately adds the ingredient and drops you back into the builder view.",
                "In FoodTrackr: Added highly visible 'Composite Meal' indicator badges across the Daily Log, History Table, and Search Results to easily distinguish them from single-ingredient items."
    ]
},
    {
version: "v15.104.0-alpha",
date: "2026-06-07",
changes: [
"In Dashboard: Added specific icons and colors for 'energy' (lightning bolt) and 'mainactivity', 'productivity', or 'work' (briefcase) in the Recent Activity log widget.",
]
},
    {
    version: "v15.103.0-alpha",
    date: "2026-06-06",
    changes: [
        "In PlantTrackr: Added Rain vs Hose manual watering options to the 'Bulk Water' and 'Water Room' functionality.",
        "In PlantTrackr: Transformed the 'Infirmary' and 'Potting Shed' sections into native accordion tabs set to close by default.",
        "In PlantTrackr: Introduced a toggle to dynamically filter New Arrivals in and out of the active view.",
        "In PlantTrackr: Fixed the 'Action Required' layout so its filters wrap cleanly on smaller mobile displays.",
        "In PlantTrackr: Added a new 'Given Away' status option so gifted plants can be successfully archived without marking them as dead.",
        "In PlantTrackr: Corrected the 'Basic Info' section of the Edit Plant modal to optimize its 3-column layout and prevent wasted space on desktop views.",
    ]
},
    {
    version: "v15.102.0-alpha",
    date: "2026-06-06",
    changes: [
        "In HealthManagr: Added ability to log partial or temporary dosage amounts, which accurately adjust stock counts.",
        "In HealthManagr: Added 'Brush Head' tracking to Grooming tab for replacing electric toothbrush heads."
    ]
},
    {
    version: "v15.101.0-alpha",
    date: "2026-06-04",
    changes: [
        "In FoodTrackr: Exposed 'showToast' to the global window object to resolve reference errors triggered by inline HTML event handlers.",
        "In FoodTrackr: Added type-safety checks to 'renderDashboard', 'renderRecentFoods', and 'handleSaveSectionAsMeal' to prevent crashes when accessing '.toDate()' on invalid or missing date formats.",
        "In FoodTrackr: Updated Firebase fetch listeners to properly convert legacy string dates into Firestore Timestamp objects upon retrieval."
    ]
},
    {
    version: "v15.100.0-alpha",
    date: "2026-06-03",
    changes: [
        "In FoodTrackr: Added 'Per Serving' column alongside 'Per 100g' and 'Total Pack' in the product modal's nutrition table to easily review single-serving nutrients.",
    ]
},
    {
    version: "v15.99.0-alpha",
    date: "2026-06-02",
    changes: [
                "In PlantTrackr: Expanded the progress and health rating options to include Great, Fair, Poor, and Bad (Emergency).",
                "In PlantTrackr: Added 'Has Photo' and 'No Photo' filters to the Garden tab.",
                "In PlantTrackr: Added the ability to sort the Garden view and Action Required feed by Plant Health / Latest Progress Update rating.",
                "In PlantTrackr: Upgraded the Dashboard 'Action Required' widget with a task-specific filter dropdown (e.g., Needs Water, Needs Lawn Care, Needs Progress Update).",
                "In PlantTrackr: Elevated the Lawn Care and Compost Tracker to prominent Dashboard cards and fully expanded their modals to include custom logs, tracking features (cut height, temperature, moisture), and viewable history.",
                "In PlantTrackr: Added 'Plant Type' (e.g., Bush, Runner, Tree, Climber) and 'Facing Direction' (e.g., North, South-West) to plant profiles and the view modal.",
                "In PlantTrackr: Clarified the UI regarding 'Outside/Sheltered' locations and fixed bugs preventing 'Outside (Exposed)' plants from properly syncing with Bulk Water, Rain Delays, and Weather Alerts.",
    ]
},
    {
    version: "v15.98.0-alpha",
    date: "2026-06-02",
    changes: [
                "In PlantTrackr: Moved the History and Task Forecast panels inside the main View Plant Details modal.",
                "In PlantTrackr: Added a '+ New Plant' button to the Quick Log modal to allow fast plant creation.",
                "In PlantTrackr: Nested the Family Tree section directly within the View Plant Details modal.",
                "In PlantTrackr: Refreshed the Quick Log modal layout, changing constrained grids to flexible rows and removing wasted space around the Cloche toggle.",
                "In PlantTrackr: Fixed spacing, line breaks, and column break issues in the Edit Plant modal (Placement & Space, Potting & Soil, Routines & Care, and Parent/Origin grids).",
                "In PlantTrackr: Fixed the broken 'Save Plant' button location in the Edit Plant modal, moving it back to a sticky footer.",
                "In PlantTrackr: Reorganized the View Plant Details layout to use a side-by-side grid on desktop to save vertical space and reduce visual clutter.",
                "In PlantTrackr: Cleaned up Plant Cards by removing individual action buttons, routing interactions through the unified View Plant Details modal."
    ]
},
    {
    version: "v15.97.0-alpha",
    date: "2026-06-02",
    changes: [
                "In Analyser: Fixed a bug preventing the date field from autofilling correctly inside the Data Modal editor.",
                "In Loggr: Resolved an issue resulting in duplicate records syncing to the database upon restoring a flaky network connection.",
                "In Loggr: Fixed a bug preventing the editing and undoing of logs made in offline mode during the active session."
    ]
},
    {
    version: "v15.96.1-alpha",
    date: "2026-06-02",
    changes: [
        "In FoodTrackr: Fixed a TypeError crashing the search results when Open Food Facts API returned numeric quantities instead of strings by safely casting parameters to strings before regex matching."
    ]
},
    {
    version: "v15.96.0-alpha",
    date: "2026-06-01",
    changes: [
        "In RecipeManagr: Enhanced ingredient scaling to format decimal values back into readable fractions (e.g., 1/2, 1/8) and support fractional text inputs.",
        "In RecipeManagr: Redesigned the 'Source & Origin' metadata flow, consolidating it into the Basic Details section for a cleaner UI experience.",
        "In RecipeManagr: Reordered the recipe form.",
        "In PlantTrackr: Fixed a memory allocation issue causing photo uploads to fail on mobile by clamping canvas dimensions.",
        "In PlantTrackr: Added a warning badge to the Garden view for plants that haven't had a photo recorded in over 30 days.",
        "In PlantTrackr: Added the 'Acquired' date to the plant overview modal."
    ]
},
    {
    version: "v15.95.0-alpha",
    date: "2026-05-31",
    changes: [
        "In VidTrackr: Implemented dynamic background tinting on detail pages to create an immersive colored glow based on the specific media's fanart or poster.",
    ]
},
    {
    version: "v15.94.0-alpha",
    date: "2026-05-31",
    changes: [
        "In FoodTrackr: Added data discrepancy warnings in the product modal to highlight inconsistencies between serving size and package size, including logic for uneven/fractional servings.",
        "In FoodTrackr: Abstracted data discrepancy logic into a reusable global helper function and injected visual warning badges directly into immediate search results.",
        "In FoodTrackr: Added a global fullscreen image viewer functionality and made product images inside the product details modal clickable to expand.",
        "In FoodTrackr: Redesigned the quick log menu buttons in the entry form and product details modal to provide visual distinction between serving and package options, adding active toast confirmations.",
        "In FoodTrackr: Expanded Quick Serving Logic to dynamically calculate and display valid whole integer servings (1, 2, 3 servings) strictly constrained by the total package size.",
        "In FoodTrackr: Added generated fractional pack amounts (25%, 50%, 75%) alongside a toast warning if selecting these fractional amounts deviates from the manufacturer's recommended serving size."
    ]
},
    {
    version: "v15.93.0-alpha",
    date: "2026-05-30",
    changes: [
                "In Analyser: Fixed a bug where the 'Planner & Triage' tab would remain visible on all screens after being opened.",
                "In Analyser: Wrapped floating heatmap CSS variables inside a :root selector to resolve console syntax errors.",
    ]
},
    {
    version: "v15.92.0-alpha",
    date: "2026-05-30",
    changes: [
        "In HydrationTrackr: Updated database logic to parse and save dates as UTC ISO strings (matching Loggr) instead of Firestore Timestamps.",
        "In HydrationTrackr: Fixed invisible text on the History view buttons by correcting the Tailwind dark mode prefix.",
        "In HydrationTrackr: Updated detailed history logs to display dates in the full dd/mm/yyyy hh:mm format.",
        "In HydrationTrackr: Added missing logic to calculate and display the Daily Average volume for the selected time period.",
        "In HydrationTrackr: Fixed the history chart displaying dates backwards by chronologically sorting the X-axis labels."
    ]
},
    {
    version: "v15.91.0-alpha",
    date: "2026-05-30",
    changes: [
                "In FoodTrackr: Optimized Smart Copy with parallel API fetches to significantly improve batch copying speed.",
                "In FoodTrackr: Added debounce to history search to prevent UI freezing on rapid keystrokes.",
                "In FoodTrackr: Capped default history and database listeners to the past 3 months to prevent DOM lag, with a new 'Load Older History' override."
    ]
},
    {
    version: "v15.91.0-alpha",
    date: "2026-05-30",
    changes: [
        "In VidTrackr: Updated the episode director extraction logic to gracefully handle and display multiple co-directors."
    ]
},
    {
    version: "v15.90.0-alpha",
    date: "2026-05-30",
    changes: [
        "In VehicleManagr: Migrated save functionality to use true UTC times while preserving localized UI times.",
        "In VehicleManagr: Updated the history table to format dates as DD/MM/YYYY.",
        "In PlantTrackr: Standardized time handling to convert and display local times while saving in true UTC."
    ]
},
    {
    version: "v15.89.0-alpha",
    date: "2026-05-30",
    changes: [
        "In FoodTrackr: Applied the standardized UTC timezone offset logic across the local time parsing handlers to prevent cross-timezone drifting on date inputs.",
        "In FoodTrackr: Fully redesigned the Product Details modal to be far more readable.",
        "In FoodTrackr: The Product Details modal now clearly distinguishes between 'Consumed At' (when you ate the food) and 'System Recorded' (when the entry was actually saved to the database).",
        "In FoodTrackr: The Product Details modal now beautifully renders Brands and Shops as highly visible UI tags.",
        "In FoodTrackr: The Product Details modal now displays the crossed-out Original Name if you have custom-renamed an item."
    ]
},
    {
    version: "v15.88.0-alpha",
    date: "2026-05-30",
    changes: [
        "In JournalTrackr: Updated the timestamp logic to log actual UTC moments in time so timezone changes don't shift your true moment of logging.",
        "In JournalTrackr: Refactored the UI, calendar grid, flashbacks, and heatmap to accurately display entries in the local time they are currently being viewed in.",
        "In JournalTrackr: Updated logo through system from journal to newspaper.",
        "In Loggr: Transitioned to storing all newly logged dates (Quick Log, Manual Log) in UTC ISO format to prevent cross-timezone drifting.",
        "In Loggr: Updated display logic to parse stored UTC times and show them accurately in the current local timezone.",
        "In Loggr: Updated the Session Log and Unsynced Log display format to show full dates (dd-mm-yyyy hh:mm) instead of just the time."
    ]
},
    {
    version: "v15.87.0-alpha",
    date: "2026-05-29",
    changes: [
        "In FoodTrackr: Fixed API search and caching logic to be completely case-insensitive.",
        "In Loggr: Added a session counter to track how many items have been logged in the current session."
    ]
},
    {
  version: "v15.86.0-alpha",
  date: "2026-05-29",
  changes: [
    "In PlantTrackr: Added a default feeding frequency of 14 days for new plants.",
    "In PlantTrackr: Implemented a toggle to enable or disable feeding reminders for individual plants.",
    "In PlantTrackr: Improved outside location type by explicitly separating 'Outside (Exposed)' and 'Outside (Sheltered / Covered)'.",
    "In PlantTrackr: Reorganized the Garden tab to integrate propagations into the 'Active' view, adding a 'Show Props' toggle to hide or show them on demand.",
  ]
},
    {
    version: "v15.85.0-alpha",
    date: "2026-05-28",
    changes: [
        "In FoodTrackr: Fixed the 'Edit on Open Food Facts' button in the product details modal for older log items by safely extracting and passing the product code reference.",
        "In FoodTrackr: Conditionally hid the Open Food Facts edit button for manual entries or items without a valid product code to prevent broken links.",
        "In FoodTrackr: Added the Open Food Facts barcode/ID reference directly to the search result product cards and the modal's detailed information section.",
        "In FoodTrackr: Added robust fallback checks safely parsing product IDs to handle Open Food Facts API response inconsistencies.",
        "In FoodTrackr: Replaced hard deletion confirmation modals with global non-blocking 'Undo' toast notifications across the log, favorites, meals, and leftovers.",
        "In FoodTrackr: Added a 'Legacy' visual indicator badge in the daily log and history tables to clearly identify older items lacking metadata or proper Open Food Facts links."
    ]
},
    {
    version: "v15.84.0-alpha",
    date: "2026-05-27",
    changes: [
        "In FoodTrackr: Added full ingredient editing capabilities to Grouped Meals within the Edit modal, allowing removal of specific items.",
        "In FoodTrackr: Overhauled the 'Pack' quick-select logic to log accurate custom units (e.g., '0.5 Pack') and retain conversion ratios across the app.",
        "In FoodTrackr: Synchronized portion and unit display across Manage Foods, History, and Log lists to prevent UI clutter and duplicate unit strings.",
        "In FoodTrackr: Improved the re-logging function to accurately restore historically selected custom units rather than defaulting back to 100g.",
        "In FoodTrackr: Polished the UI of the Manage Foods/Meals tab to align with standard design components.",
        "In FoodTrackr: Upgraded the quantity parser to accurately calculate total weights from multi-item strings (e.g., parsing '4 x 60g' as 240g).",
        "In FoodTrackr: Resolved an 'Uncaught TypeError' crash caused by mismatching custom unit names in the quick-select buttons.",
        "In FoodTrackr: Ensured quick fraction buttons (e.g., 1/4 Pack, Half Pack) correctly persist and render when editing an existing log entry."
    ]
},
    {
    version: "v15.83.0-alpha",
    date: "2026-05-26",
    changes: [
        "In RouteTrackr: Implemented dynamic API endpoints to respect the user's selected speed profile (e.g., routing via bicycle networks instead of footpaths).",
        "In RouteTrackr: Improved the elevation API payload generator to grab the maximum 100 points evenly spaced across the entire route, fixing accuracy drops on longer trails.",
        "In RouteTrackr: Replaced the basic pop-array undo feature with a true Undo/Redo stack for Waypoint management.",
        "In RouteTrackr: Added a Live Tracking mode button to the map overlay to continuously follow the user's geolocation on the trail.",
        "In RouteTrackr: Added a Right-Click Context Menu to the map allowing users to quickly set a location as Start, Destination, or add a Waypoint.",
        "In RouteTrackr: Implemented draggable route lines by adding interactive midpoint markers between waypoints that, when dragged, seamlessly reroute and insert a new point.",
        "In RouteTrackr: Updated waypoint markers to display clear start and end flags, and replaced generic intermediate pointers with numbered waypoints for better route clarity."
    ]
},
    {
    version: "v15.82.0-alpha",
    date: "2026-05-26",
    changes: [
        "In TaskTrackr: Implemented nested project hierarchies, allowing lists to be assigned a parent project visually in the sidebar, modals, and grid views.",
        "In TaskTrackr: Built a local Firebase storage bridge to save custom project colors and parent-child hierarchy relationships.",
        "In TaskTrackr: Introduced 'Local-Only Lists' as an automatic fallback, allowing lists to be created and stored purely in the local database.",
        "In TaskTrackr: Updated the Task Creation modal to auto-detect local-only projects, lock the save destination to 'Local', and display a visual warning to the user.",
        "In TaskTrackr: Updated the Add Task and Bulk Action modals to display projects in a native, indented tree structure.",
        "In TaskTrackr: Fixed a bug where moving an existing TickTick cloud task into a local-only project caused the task to duplicate instead of migrating.",
        "In TaskTrackr: Resolved an issue where selecting a project from the sidebar or dropdown failed to properly filter the tasks in the main view."
    ]
},
    {
    version: "v15.81.0-alpha",
    date: "2026-05-26",
    changes: [
        "Launched JournalTrackr: A private, markdown-supported daily journaling application integrated into the Hub.",
        "In Hub: Added JournalTrackr to the 'Daily & Tracking' section of the main dashboard.",
        "In SharedNav: Appended JournalTrackr to the global Hub dropdown menu for quick access across the ecosystem."
    ]
},
    {
    version: "v15.80.0-alpha",
    date: "2026-05-25",
    changes: [
        "In FoodTrackr: Implemented percentage of total package calculation on Daily Log, History, and Leftovers for new logs.",
        "In FoodTrackr: Added Product Code persistence to database entries for all logs, meals, and favorite foods.",
        "In FoodTrackr: Added 'Re-Log' prompt on History/Favorites: User can now choose to fetch fresh data from Open Food Facts or use original saved data.",
        "In FoodTrackr: Added robust error handling and timeout for API re-log fetching to prevent UI hangs during service outages.",
        "In FoodTrackr: Fixed 'Identifier parseQty already declared' console error by consolidating helper functions."
    ]
},
    {
    version: "v15.79.0-alpha",
    date: "2026-05-25",
    changes: [
        "In PlantTrackr: Enhanced the Spaces and Garden Layout tools to properly support, track, and visually differentiate Propagation stations and propagating plants.",
        "In PlantTrackr: Added a new feature to generate, print, and scan unique QR codes for individual plants to quickly access their profiles and log care."
    ]
},
    {
    version: "v15.79.0-alpha",
    date: "2026-05-25",
    changes: [
                "In MoneyManagr: Redesigned the main dashboard to be much more compact and moved the Action Needed review pane to the absolute top.",
                "In MoneyManagr: Updated the Net Balance calculation so bank/investment accounts and the personal ledger no longer falsely count towards 'Owed to you' or 'You owe' debt totals.",
                "In MoneyManagr: The currency setting now automatically syncs across all devices.",
                "In MoneyManagr: Clarified transaction timestamps by tracking three distinct dates: Original Bank Date, Import Date, and Categorisation Date."
    ]
},
    {
    version: "v15.78.0-alpha",
    date: "2026-05-24",
    changes: [
        "In PlantTrackr: Redesigned the Potting & Environment section in the Add/Edit Plant form into a cohesive, icon-driven grid for better data entry.",
"In PlantTrackr: Overhauled the View Details modal, replacing vertical text lists with a sleek mini-dashboard grid for Location, Pot Setup, Soil Setup, and Health.",
"In PlantTrackr: Enhanced Garden Card badges to display subtle, space-saving visual indicators for specialized soil types and saucers.",
"In PlantTrackr: Updated JavaScript mapping logic to seamlessly support the new modular UI widgets and improved soil/pot relationship data.",
    ]
},
    {
    version: "v15.77.0-alpha",
    date: "2026-05-24",
    changes: [
        "In FoodTrackr: Revamped the UI for single-item actions (Move, Copy, Split, Delete) removing bulky button rows in favor of sleek, compact ghost buttons.",
        "In FoodTrackr: Overhauled the Bulk Action dock into a floating rounded glass-morphism style pill, improving UX for multi-item management.",
        "In FoodTrackr: Completely redesigned the Move/Copy and Edit Item modals to match the modern application aesthetic.",
        "In FoodTrackr: Redesigned the Log Details form to be more compact and card-based, reducing vertical clutter and grouping Portion/Macros into a unified dashboard-style card.",
    ]
},
    {
    version: "v15.76.1-alpha",
    date: "2026-05-23",
    changes: [
        "In LightManagr: Bug fix."
    ]
},
    {
    version: "v15.76.0-alpha",
    date: "2026-05-23",
    changes: [
        "In TaskTrackr: Updated callback.html to use initializeAuth with browserLocalPersistence for consistent authentication sessions.",
        "In VidTrackr: Updated callback.html to use initializeAuth with browserLocalPersistence for consistent authentication sessions.",
        "In LightManagr: Updated callback.html to use initializeAuth with browserLocalPersistence for consistent authentication sessions."
    ]
},
    {
    "version": "v15.75.0-alpha",
    "date": "2026-05-23",
    "changes": [
        "In MoneyManagr: Fixed a ReferenceError by hoisting 'getGroupedPotsHTML' to global scope.",
        "In MoneyManagr: Patched 'openPotDetails' crash by restoring missing 'detail-pot-name' and 'detail-pot-progress' IDs in the modal.",
        "In MoneyManagr: Standardized modal button sizing and iconography across the app.",
        "In MoneyManagr: Restructured account assignment dropdowns to nest Bank/Investment accounts under the 'Personal Ledger' optgroup.",
        "In MoneyManagr: Redesigned the transaction review/categorization modal UI for a cleaner, grouped input layout."
    ]
},
    {
    version: "v15.74.0-alpha",
    date: "2026-05-23",
    changes: [
        "In PlantTrackr: Rebuilt the Garden tab header to separate view toggles and filters into logical rows.",
        "In PlantTrackr: Overhauled the Bulk Actions UI, converting inline tools into a sticky, floating banner at the bottom of the screen.",
        "In PlantTrackr: Clarified spatial terminology by renaming 'Spaces & Locations' to 'Spaces & Zones'.",
        "In PlantTrackr: Redesigned the Add Space modal to visually separate 'Broad Space Name' from 'Specific Zones' inputs."
    ]
},
    {
    version: "v15.73.0-alpha",
    date: "2026-05-21",
    changes: [
        "In MoneyManagr: Streamlined the Review Inbox and Categorize Transaction UI by merging multi-tab layouts into a unified, space-efficient single-view form.",
        "In MoneyManagr: Rewrote the action modal JS logic (openActionModal, openBulkActionModal, and applyCategorization) to drop tab switching and dynamically treat bank accounts, investments, and people as selectable assignment options.",
        "In MoneyManagr: Condensed large toggle buttons in the Deposit ('I Paid'/'They Paid') and Import ('Simple CSV'/'Midata') modals into slimmer, compact layouts.",
    ]
},
    {
    version: "v15.72.0-alpha",
    date: "2026-05-20",
    changes: [
        "In MoneyManagr: Fixed bug where 'originalDate' from bank CSV imports was being overwritten or ignored in the transaction details modal.",
        "In MoneyManagr: Resolved an Uncaught TypeError preventing new accounts/pots from being saved by properly checking for the 'pot-target' element.",
        "In MoneyManagr: Overhauled the Net Balance header into a frosted-glass gradient card UI.",
        "In MoneyManagr: Adjusted dashboard typography, making section headers sleeker and more modern.",
    ]
},
    {
    version: "v15.71.0-alpha",
    date: "2026-05-20",
    changes: [
        "In HealthManagr: Refactored lens logging to support direct date overrides, enabling one-click logging from calendar views.",
"In HealthManagr: Updated Weekly and Monthly views to allow quick-logging of missing lens entries directly from the calendar interface.",
"In HealthManagr: Improved lens stock validation logic to be more resilient with expiry dates and added improved visual feedback for logged vs. missed status.",
        "In HealthManagr: Redesigned the Dashboard cards (Dashboard, Adherence, Medication Breakdown, All Logs Overview) to use the new modern, flush, full-width header aesthetic.",
        "In HealthManagr: Upgraded the Lenses tab cards (Weekly Overview, Left Eye, Right Eye, Eye Health Records, Lens Usage History) with color-coordinated flush headers (e.g., Blue for Left Eye, Green for Right Eye).",
        "In HealthManagr: Updated all dynamic Grooming elements (Hair, Nails, Beard, Ears, etc.) to use the flush header design, featuring distinct, vibrant header colors for each grooming category to improve visual consistency and scannability."
    ]
},

    {
    version: "v15.70.0-alpha",
    date: "2026-05-19",
    changes: [
                "In MoneyManagr: Redesigned the Dashboard cards (This Week, Personal Ledger, Action Needed, Import & Export) to use the new modern, flush, full-width header aesthetic.",
                "In MoneyManagr: Upgraded all tools and settings cards (App Settings, Budgets, Spending Breakdown, Subscriptions, Random Round Up, Time Machine) with color-coordinated flush headers.",
                "In MoneyManagr: Updated dynamic account and person elements to use the flush header design, improving visual consistency across the entire application suite."
    ]
},
    {
    version: "v15.69.0-alpha",
    date: "2026-05-19",
    changes: [
                "In VehicleManagr: Overhauled the entire application UI to use modern, flush, full-width header bars on all data cards.",
                "In VehicleManagr: Redesigned the Log tab entry cards (Fuel, Service, Consumables, Expense, Health & Tyres, and Trips) with color-coordinated flush headers.",
                "In VehicleManagr: Upgraded the Trusted Parts Inventory and Virtual Glovebox with matching flush headers for better visual hierarchy.",
                "In VehicleManagr: Extended the aesthetic overhaul to the Tyre Status, Vehicle Stats, and Chart cards on the Dashboard.",
                "In VehicleManagr: Unified the remaining Settings and History elements by applying the flush header UI to the Activity Log, My Vehicles, Danger Zone, and Data Management cards."
    ]
},
    {
    version: "v15.68.0-alpha",
    date: "2026-05-18",
    changes: [
                "In Printing Label Generator: Added an independent 'Margin Bottom' control to separate top and bottom padding.",
                "In Printing Label Generator: Updated the layout UI to a 3-column grid to fit the new Margin Bottom input alongside Top and Left margins.",
                "In Printing Label Generator: Updated the CSS variables, JavaScript math calculations, and Firebase preset saving logic to fully support the new bottom margin."
    ]
},
    {
    version: "v15.67.0-alpha",
    date: "2026-05-18",
    changes: [
                "In HydrationTrackr: Added a settings toggle to include or exclude FoodTrackr drinks, and introduced a visual circular progress display towards the daily goal on the dashboard.",
    ]
},
    {
    version: "v15.66.0-alpha",
    date: "2026-05-18",
    changes: [
        "In PetManagr: Added dynamic calculation and display of pet age based on Date of Birth.",
        "In PetManagr: Implemented empty state UI for the Pet List when no pets are added.",
        "In PetManagr: Implemented empty state UI for the Dashboard Weight Trends chart when no weights are logged.",
    ]
},
    {
    version: "v15.65.0-alpha",
    date: "2026-05-18",
    changes: [
                "In Account Settings: Added a 'Social Links' configuration section supporting Website, Twitter, Instagram, GitHub, LinkedIn, YouTube, and Facebook URLs.",
                "In Account Settings: Implemented an auto-sync function that captures the user's account creation date and saves it to their public Firestore profile document upon loading.",
                "In Public Profile: Added dynamic rendering to display the user's saved social media links as interactive icons beneath their verified badge.",
                "In Public Profile: Fixed the 'Member since unknown' display bug by fetching and rendering the synced account creation date from the database."
    ]
},
    {
    version: "v15.64.0-alpha",
    date: "2026-05-17",
    changes: [
        "In MoneyManagr: Added 'Transfer', 'Savings (General)', 'Savings (ISA)', 'Pension', and 'Investments' to default categories to allow more granular tracking.",
        "In MoneyManagr: Split the main dashboard UI into 'My Accounts & Savings' and 'Who Owes What' with dedicated lists.",
        "In MoneyManagr: Expanded the account creation modal to include dropdown types for 'Person', 'Bank Account', and 'Investment / Pension'.",
        "In MoneyManagr: Added a 'Fulfill Sub' tab and 'Transfer' button to the inbox review screen.",
        "In MoneyManagr: Updated categorization logic to handle internal 'Transfers' (moving money directly to/from accounts without double-counting) and manual 'Subscriptions'.",
        "In MoneyManagr: Disabled automatic background logging of subscriptions to enforce manual reconciliation and prevent duplicate entries.",
        "In MoneyManagr: Added the 'currency-symbol' class to the 'This Week' total, target amounts, and Pot Details balance to ensure dynamic currency updates work universally.",
        "In MoneyManagr: Removed hardcoded 'Target: $' from the Pot Details Modal to fix the '$Unlinked spending & income' text glitch."
    ]
},
    {
    version: "v15.63.0-alpha",
    date: "2026-05-17",
    changes: [
        "In PlantTrackr: Added 'Companion Plants' selection to the Plant Modal to track and display plants that grow well together.",
        "In PlantTrackr: Added a 'Sheltered' status and a Frost Blanket/Cloche toggle in the Quick Log, which automatically pauses frost alerts for covered plants.",
        "In PlantTrackr: Introduced Harvest Tracking in the Quick Log to record specific harvested amounts (e.g., weights or quantities)."
    ]
},
    {
    version: "v15.62.0-alpha",
    date: "2026-05-17",
    changes: [
                "In FoodTrackr: Added 'Leftover' as a first-class source type in the logging form for clearer history records.",
                "In FoodTrackr: Refined the leftover restoration flow to automatically toggle the new Leftover radio button.",
                "In FoodTrackr: Implemented a Debounced Live Search on the search input to automatically fetch results after 600ms of inactivity.",
                "In FoodTrackr: Replaced empty loading states with Tailwind CSS skeleton loaders for smoother UX during API calls.",
                "In FoodTrackr: Added a 'Quick Add Raw Macros' button to bypass search and instantly open an editable log form for fast entry.",
                "In FoodTrackr: Completely redesigned the Search tab UI, bundling the search input, barcode scanner, filters, and quick actions into a cohesive, modern 'Action Card' and removing the redundant search button.",
                "In FoodTrackr: Redesigned the 'Meal & Time' section into a modern, responsive segmented control panel.",
                "In FoodTrackr: Restructured meal selection buttons to display as stacked icon tiles using CSS grid for superior mobile tapability.",
                "In FoodTrackr: Promoted the Date & Time picker to a distinct header element within the Meal card for better visual hierarchy.",
    ]
},
    {
    version: "v15.61.0-alpha",
    date: "2026-05-16",
    changes: [
        "In MoneyManagr: Introduced a dual-mode CSV import system with support for both Standard CSV and Midata (UK Standard) formats.",
        "In MoneyManagr: Added an interactive import preview table allowing users to review, edit descriptions, and toggle inclusion of transactions before committing to the inbox.",
        "In MoneyManagr: Implemented a 3-tier duplicate detection system (New, Potential Duplicate, Exact Duplicate) that compares strict hashes as well as soft date/amount pairs.",
        "In MoneyManagr: Added inline UI warnings in the import preview that display the exact description of existing transactions when a potential duplicate is flagged.",
        "In MoneyManagr: Promoted the Pending Transactions flow into a prominent 'Action Needed' dashboard card with an active transaction count.",
        "In MoneyManagr: Added a bulk categorization feature to the review inbox, allowing multiple transactions to be selected and assigned to a person/category simultaneously.",
        "In MoneyManagr: Added 'Skip for Now' and 'Delete All' actions to the transaction review modal for better inbox management.",
    ]
},
    {
  version: "v15.60.0-alpha",
  date: "2026-05-16",
  changes: [
    "In VidTrackr: Added 'Up Next Episode' display module directly to show detail pages.",
    "In VidTrackr: Updated the episode fallback image logic to intelligently use the parent show's fanart via the global getImage function.",
    "In VidTrackr: Transformed the watch history list on detail pages into a user-friendly, collapsible accordion.",
    "In VidTrackr: Introduced a dynamic loading limit to the watch history, including a 'Force Load Rest' button to fetch records beyond the standard 100-item cap.",
  ]
},
    {
    version: "v15.59.0-alpha",
    date: "2026-05-13",
    changes: [
        "In Hub: Implemented dynamic time-based greetings (e.g., Good morning, Good afternoon) based on the user's local time.",
        "In AppNavigation: Added dynamic time-based greetings to the user avatar hover tooltip across all applications.",
        "In Service Worker: Bumped cache version to v2.0.10.",
        "In Service Worker: Added Last.fm (ws.audioscrobbler.com) and TickTick (api.ticktick.com) APIs to the cache bypass list to prevent stale data and ensure live fetching on desktop browsers."
    ]
},
    {
    version: "v15.58.0-alpha",
    date: "2026-05-13",
    changes: [
        "In RecipeManagr: Fixed a bug preventing image uploads on mobile devices by replacing 'hidden' classes with 'sr-only' on file inputs.",
        "In RecipeManagr: Added live visual image previews for the main recipe image immediately after selection.",
        "In RecipeManagr: Added live thumbnail previews for step images, replacing the generic 'Set' text feedback.",
        "In RecipeManagr: Ensured the main image preview is properly cleared and hidden upon form reset.",
        "In PlantTrackr: Added a customizable minimum rain threshold (mm) input to the 'Auto-Log Rain as Water' setting.",
        "In PlantTrackr: Added an initialization prompt to ask for a rain threshold on load if the auto-log feature is enabled but no value is set.",
        "In PlantTrackr: Fixed CSS alignment issues on the Settings toggle switches (Winter Mode & Auto-Rain) so the toggle thumb stays within the track.",
        "In PlantTrackr: Added dark mode background colors to the Settings toggle tracks.",
    ]
},
    {
    version: "v15.57.0-alpha",
    date: "2026-05-12",
    changes: [
                "In PlantTrackr: Added the ability to apply multiple bulk actions (Water, Feed, Mist) to multiple plants simultaneously.",
                "In PlantTrackr: Added 'Sowing Method' tracking to the Seed Storage modal (e.g., Indoors, Directly Sown, Propagator)."
    ]
    },
    {
    version: "v15.56.0-alpha",
    date: "2026-05-12",
    changes: [
        "In PDF Tools: Unified the application into a central 'Workspace Suite'—the active file is now held in memory and seamlessly carried over when switching between tools in the sidebar.",
        "In PDF Tools: Removed the legacy 'Continue Editing' dropdown menu, replacing it with an automatic workflow and a sticky 'Active Workspace File' banner.",
        "In PDF Tools: Added 'Undelete' functionality to the Organise tool. Deleted pages can now be instantly restored by clicking the undo icon.",
        "In PDF Tools: Introduced a true 'Full Screen' mode for the Organise tool to maximize screen real estate when sorting large documents.",
        "In PDF Tools: Dynamically injected the visual PDF Document Viewer into 9 core tools (Watermark, Page Numbers, Extract, Split Half, Recreate, Remove Blanks, ADF Fixer, Flatten, and PDF to Images) so users can verify the active document visually.",
        "In PDF Tools: Fixed a UI bug where single-file tools failed to hide their dropzones when receiving a file from the global workspace.",
        "In PDF Tools: Implemented an interactive 'Action History' logger in the bottom right corner.",
        "In PDF Tools: Users can now see a granular log of exact edits made across the app and instantly 'Undo' these changes. Support includes undoing cross-tool workspace updates and individual page drags/rotations in the Organise panel."
    ]
    },
    {
    version: "v15.55.0-alpha",
    date: "2026-05-12",
    changes: [
                "In VidTrackr: Increased the watch history fetch limit from 20 to 100 for both full series/movies and individual episodes.",
                "In VidTrackr: Fixed the status badge logic so that total series plays no longer calculate a misleading 'rewatch' badge for an entire show.",
                "In VidTrackr: Removed the inaccurate 'Watch Count' and plays text from the main show overview page.",
                "In VidTrackr: Overhauled Cast & Guest rendering on episode pages to correctly identify guests. The app now strictly checks the episode's native 'guest_stars' array, uses the top 30 billed actors from the parent show to catch hidden guests within the standard cast array, sorts guests to the front of the list, and visually highlights them."
    ]
},
    {
    version: "v15.54.0-alpha",
    date: "2026-05-09",
    changes: [
        "In RecipeManagr: Converted the 'Add Recipe' tab panel into an isolated, self-scrolling flex column ('flex: 1; min-height: 0;') to eliminate flexbox scroll clipping.",
        "In RecipeManagr: Reorganized the massive 'Add Recipe' form into semantic, collapsible -details- accordions to reduce mobile scroll fatigue.",
        "In RecipeManagr: Converted the 'Add Recipe' save controls into a fixed floating action bar safely pinned to the bottom of the viewport.",
        "In RecipeManagr: Updated the 'Edit Recipe' auto-scroll behavior to target the specific tab container instead of the locked main window.",
        "In RecipeManagr: Elevated the Recipe Details Modal z-index and added specific mobile bottom padding to clear the app's navigation bar.",
        "In RecipeManagr: Completely overhauled the Details Modal desktop grid layout: Meta/Details as a full-width top accordion, Ingredients as a sticky left sidepane, and Instructions occupying the main right content body."
    ]
},
    {
    version: "v15.53.0-alpha", // adjust to current
    date: "2026-05-09",
    changes: [
        "In PlantTrackr: Added a new 'Mulched' tracking routine and action log.",
        "In PlantTrackr: Rearranged the 'Edit Details' modal to prioritize Specific Zone next to Location.",
        "In PlantTrackr: Improved the 'In Ground' pot type selection to dynamically hide irrelevant inputs like 'Pot Size' and 'Saucer'."
    ]
},
    {
    version: "v15.52.0-alpha",
    date: "2026-05-09",
    changes: [
                "In PlantTrackr: Added a unified dismiss function to allow dismissing any overdue care reminders (like Fertilizer or Water), automatically logging them as 'Skipped' and resetting the timer.",
                "In PlantTrackr: Added a Dismiss ('X') button directly to the action alerts on the Dashboard.",
                "In PlantTrackr: Enhanced the Garden tab plant cards to prominently display the specific Zone/Micro-spot alongside the general Space.",
                "In PlantTrackr: Improved the Spaces tab to clearly list all available zones as pill tags, cleanly format environmental stats, and display the active plant count per space.",
                "In PlantTrackr: Introduced a new 'Zone' filter on the Garden tab that dynamically populates based on the currently selected Space.",
                "In PlantTrackr: Journal entries marked as 'Skipped' or 'Dismissed' now have distinct visual styling (grayed out) to quickly differentiate them from completed care tasks.",
                "In PlantTrackr: Added a new Bulk 'Move Space' action to the Bulk Select mode, allowing multiple plants to be relocated to a new Space and Zone simultaneously."
    ]
},
    {
    version: "v15.51.0-alpha",
    date: "2026-05-09",
    changes: [
                "All: Implemented basis of a Global Command Palette (Cmd/Ctrl+K) in shared-nav.js to allow Quick Add commands (/water, /task, /log) from anywhere in the ecosystem in a future update.",
    ]
    },
    {
    version: "v15.50.0-alpha",
    date: "2026-05-09",
    changes: [
                "In TaskTrackr: Added a global Quick Add popup, triggered by the '/' keyboard shortcut or the mobile Add button.",
                "In TaskTrackr: Added a Layout Toggle button to seamlessly switch the app between a 'Standard' container width and a 'Full Spread' 100% monitor width view.",
                "In TaskTrackr: Fixed a mobile layout bug where the bottom navigation Quick Add button was pushed below the screen due to flexbox clipping by switching to an explicit style offset (-24px).",
    ]
},
    {
    version: "v15.49.0-alpha",
    date: "2026-05-08",
    changes: [
        "In FoodTrackr: Fixed RecipeManagr subtab UI to improve image sizing and spacing.",
        "In FoodTrackr: Intercepted Recipe card clicks to show the Product Details modal (with ingredients) before dumping into the log form.",
        "In FoodTrackr: Reordered main navigation tabs to Log, Insights, Foods, History.",
        "In FoodTrackr: Addressed UI spacing issues and hidden scrollbars in the log subtabs for a cleaner layout.",
    ]
    },
    {
    version: "v15.48.1-alpha",
    date: "2026-05-07",
    changes: [
        "In TaskTrackr: Auth flow bug fix.",
    ]
    },
    {
    version: "v15.48.0-alpha",
    date: "2026-05-07",
    changes: [
        "In PlantTrackr: Expanded bulk selection tools on the Garden tab to support multiple actions including Water, Fertilize, Mist, and Delete.",
        "In PlantTrackr: Removed 'The Potting Shed' as a general environmental location type and transformed it into a dedicated 'Potting Shed' dashboard widget for actively tracking young plants, seeds, and propagations.",
        "In PlantTrackr: Overhauled layout terminology across the app. 'Locations' are now called 'Rooms & Spaces'.",
        "In PlantTrackr: Renamed 'Positions' to 'Specific Zones / Micro-Spots' to create a clearer, more obvious hierarchy for plant placement."
    ]
    },
    {
  version: "v15.47.0-alpha",
  date: "2026-05-06",
  changes: [
    "In LightManagr: Added standard token login mechanism to callback and index pages, bringing it in line with other apps' Firestore-based token sync logic.",
    "In LightManagr Callback: Implemented the robust `unsubscribe` auth timeout logic to prevent hanging loading screens."
  ]
},
    {
    version: "v15.46.0-alpha",
    date: "2026-05-06",
    changes: [
                "In HealthManagr: Beautified accordion sections (details/summary elements) with custom CSS and animated FontAwesome chevron indicators.",
                "In HealthManagr: Fixed a bug where the dashboard adherence chart was tethered to the 'Record Meds' tab's week view; it now automatically calculates and displays the last 7 days independently.",
                "In HealthManagr: Resolved a desync issue where edited medication names wouldn't update in historical logs and charts, by dynamically fetching the current name via medId.",
                "In HealthManagr: Added four new detailed personal grooming and hygiene tracking categories: Skincare, Teeth/Floss, Body Hair, and Eyebrows.",
    ]
},
    {
    version: "v15.45.0-alpha",
    date: "2026-05-06",
    changes: [
        "In VidTrackr: Updated the Cast & Guests display to explicitly label 'Regular' or 'Guest' roles under actor names, and updated missing character default text to 'Unknown'.",
    ]
},
    {
    version: "v15.44.0-alpha",
    date: "2026-05-05",
    changes: [
        "In PlantTrackr: Added an 'Automatically count rain as watered' setting in General Settings.",
        "In PlantTrackr: Added 'The Potting Shed' as a new location space type.",
        "In PlantTrackr: Improved the Seasonal Planting Guide section styling to make it more pronounced.",
        "In PlantTrackr: Enhanced 'Repot' quick logs to capture new pot size, material, and soil type, automatically updating the plant's profile directly.",
    ]
},
    {
    version: "v15.43.0-alpha",
    date: "2026-05-05",
    changes: [
        "In FoodTrackr: Displayed custom logged quantities (e.g. '1 Serving') alongside raw grams in Daily Log, History, and Copy views.",
        "In FoodTrackr: Renamed 'Dashboard' tab to 'Insights' and moved it to the end of the navigation bar.",
        "In FoodTrackr: Fixed layout spacing issues in subtabs by applying auto-sizing and items-start to grid containers."
    ]
},
    {
    version: "v15.42.0-alpha",
    date: "2026-05-05",
    changes: [
                "In VehicleManagr: Updated the lifetime MPL calculation to use the 'Full-to-Full' method, preventing artificial efficiency spikes on the chart caused by missing or partial fuel logs.",
    ]
},
    {
    version: "v15.41.0-alpha",
    date: "2026-05-04",
    changes: [
        "In RecipeManagr: Added nutritional macro inputs (Calories, Protein, Carbs, Fat per serving) to the recipe builder, saving to the baseNutrients object in Firestore.",
        "In FoodTrackr: Introduced a new 'RecipeManagr' sub-tab within the 'Log Food' view to fetch and display custom recipes.",
        "In FoodTrackr: Implemented one-way sync allowing users to log custom recipes as food items, automatically carrying over recipe images and locking macro fields to prevent manual overrides."
    ]
},
    {
    version: "v15.40.0-alpha",
    date: "2026-05-04",
    changes: [
        "In PlantTrackr: Optimized modal padding to better fit mobile and smaller screens.",
        "In PlantTrackr: Converted the Garden tab top controls into a responsive CSS grid layout for easier mobile navigation.",
        "In PlantTrackr: Clarified and logically grouped the 'Status & Location' dropdown to explicitly link propagation statuses with the Props tab.",
        "In PlantTrackr: Implemented sticky 'Save Plant' and 'Delete Plant' buttons at the bottom of the plant modal so they remain visible while scrolling.",
        "In PlantTrackr: Refined the floating action button (Quick Log) to stand out more and avoid bottom navigation collisions.",
        "In PlantTrackr: Overhauled the Propagations tab UI to match the clean, uniform look of the Active Garden tab, including text truncation and consistent photo logic.",
        "In PlantTrackr: Built a granular Diff Checker into the plant save function to automatically track and log exact field edits (e.g., Name, Space, Light, Frequencies) directly into the plant's history.",
        "In PlantTrackr: Added 'whitespace-pre-wrap' CSS classes to global and plant-specific history viewers to properly render line breaks in automated diff notes."
    ]
},
    {
    version: "v15.39.0-alpha",
    date: "2026-05-04",
    changes: [
                "In Dashboard: Added cache-busting timestamp and 'no-store' fetch parameter to the Last.fm widget to prevent stale now-playing data on desktop browsers.",
    ]
},
    {
    version: "v15.38.0-alpha",
    date: "2026-05-04",
    changes: [
                "In Loggr: Implemented Optimistic UI updates in the addLogData function so logs appear instantly on the screen without waiting for server confirmation.",
                "In Loggr: Changed the ensureCollectionExists check to a background fire-and-forget task to stop blocking the network request.",
                "In Loggr: Removed input disabling during the initial app load and converted tag and collection fetching to asynchronous background tasks, allowing Quick Log buttons to be clicked instantly upon loading."
    ]
},
    {
    version: "v15.37.0-alpha",
    date: "2026-05-03",
    changes: [
        "In PlantTrackr: Added a new 'Brand/Source' input field to the Add/Edit and View Plant modals.",
        "In PlantTrackr: Fleshed out the Propagations view and added a 'Pot Up' button to easily move cuttings to the Active garden.",
        "In PlantTrackr: Redesigned the Basic Info section in the Add/Edit Plant modal for a more compact, responsive grid layout.",
    ]
},
    {
    version: "v15.36.1-alpha",
    date: "2026-05-03",
    changes: [
        "In Hub: Mobile bug fix.",
    ]
    },
    {
    version: "v15.36.0-alpha",
    date: "2026-05-03",
    changes: [
        "In Loggr: Removed Firebase read/write logic for saving open/closed UI pane states.",
        "In Loggr: Hardcoded 'Quick Log' and 'Data Added This Session' to be open by default, and 'Manual Entry' to be closed.",
        "In Loggr: Fixed an issue where the activity/location combo buttons wouldn't register clicks due to a DOMContentLoaded race condition in the module scope.",
        "In Loggr: Fixed a Firebase query error ('Expected type Query') where a Promise was incorrectly passed to fetchWithTimeout instead of a Query reference, restoring the Recent Activity Combos functionality."
    ]
},
    {
    version: "v15.35.0-alpha",
    date: "2026-05-03",
    changes: [
                "In VehicleManagr: Implemented high-visibility MOT expiry alerts on the Dashboard with one-click redirection to log cards.",
                "In VehicleManagr: Added 'Smart Sync' logic that automatically updates legal expiry dates (MOT, Road Tax, and Car Insurance) in the Virtual Glovebox when their corresponding events are logged.",
                "In VehicleManagr: Enhanced MOT entry visibility in the History table with a unique red 'file-shield' icon and dedicated 'Legal' badge.",
                "In VehicleManagr: Fixed notification overlap issues by repositioning the message box to 100px from the top to clear the SharedNav bar.",
                "In VehicleManagr: Hardened the History table renderer with data fallbacks to prevent UI crashes caused by malformed or missing historical records.",
                "In VehicleManagr: Improved input validation and date-time fallbacks, ensuring consistent data structures and requiring Provider/Station names for legal logs.",
    ]
},
    {
version: "v15.34.0-alpha",
date: "2026-05-03",
changes: [
            "In PlantTrackr: Added a 'variety' feature to the plant details and view modals alongside the species entry.",
            "In PlantTrackr: Restructured the 'Add/Edit Plant' modal by grouping fields logically into specific sections (Placement & Space, Potting & Environment, Status & Alerts, and Routines & Care) for a cleaner UI.",
            "In PlantTrackr: Renamed 'Health Status' to 'Plant Health' in the Add/Edit modal.",
            "In PlantTrackr: Removed duplicate 'Light Condition' and 'Position Details' input fields from the Edit modal."
]
},
    {
    version: "v15.33.0-alpha",
    date: "2026-04-29",
    changes: [
                "In HealthManagr: Merged the 'Meds' tab management sections into the 'Record' page.",
                "In HealthManagr: Renamed the 'Record' tab to 'Record Meds' and the 'Lenses' tab to 'Record Lenses' in the navigation.",
                "In HealthManagr: Added an on-demand 'All Logs Overview' calendar to the Dashboard to view all logged items (medications, lenses, and grooming) in one place.",
    ]
},
    {
    version: "v15.32.0-alpha",
    date: "2026-04-29",
    changes: [
                "In Loggr: Changed the default behavior for Screen Time and Activity @ Location quick entries to inherently use the current time, separating them from the manual entry time field.",
                "In Loggr: Fixed an issue causing Recent Activity Combos for 'MainActivity' to fail by making the tag check case-insensitive.",
    ]
},
    {
    version: "v15.31.0-alpha",
    date: "2026-04-29",
    changes: [
        "In PlantTrackr: Added a new Seed Storage feature to the Garden tab to track seed brand, variety, name, color, size, spacing, sowing/harvesting months, and expiration dates.",
        "In PlantTrackr: Added Quantity and Purchase Date tracking to Seed Storage.",
        "In PlantTrackr: Added a 'Sow Seed' button to easily deduct from seed quantities and generate a new tracking entry in the Propagations tab.",
        "In PlantTrackr: Fixed the 'Fix' button in Data Validation so it correctly navigates directly to the plant's edit modal.",
        "In PlantTrackr: Linked Seed Storage to the Family Tree. Sown seeds now automatically set the seed as the origin, and you can manually link plants to origin seeds in the Edit Plant modal."
    ]
},
    {
    version: "v15.30.0-alpha",
    date: "2026-04-29",
    changes: [
                "In PDF Tools: Fully fleshed out the Redact feature, allowing customizable block colours and colour matching using the EyeDropper API.",
                "In PDF Tools: Upgraded the Redact feature to perform 'True Redaction' by rasterizing the selected pages, permanently removing text and making it uncopyable.",
                "In PDF Tools: Added a 'Fit Screen' toggle to all Canvas-based editor modes so the whole PDF page can be visible without scrolling.",
                "In PDF Tools: Added an 'Enlarged Grid / Toggle Size' option to the Organise and Split Multiple tools for a clearer view of documents.",
                "In PDF Tools: Updated Firebase authentication to use the new initializeAuth logic with local persistence.",
                "In HealthManagr: Fixed dose status logic so moving a dose out of the 'taken' status correctly un-links it from stock batches."
    ]
    },
    {
    version: "v15.29.0-alpha",
    date: "2026-04-28",
    changes: [
        "In TaskTrackr: Fixed the mobile view scaling by updating the meta viewport tag (`viewport-fit=cover`).",
        "In TaskTrackr: Added a distinct light box outline style specifically to the task title field inside the Side Pane.",
        "In PlantTrackr: Clarified text on the 'Spaces & Locations' tab.",
        "In PlantTrackr: Reorganized the Edit Plant form to group Space, Light, and Position under a cleaner 'Placement & Space' block.",
        "In PlantTrackr: Introduced a brand new 'View Plant Details' modal that displays plant info cleanly instead of jumping straight into Edit/Log modes.",
        "In PlantTrackr: Updated Garden view plant cards to open the new View Modal on click."
    ]
},
    {
    version: "v15.28.0-alpha",
    date: "2026-04-27",
    changes: [
        "In PlantTrackr: Added an Action Type filter to the Journal tab to easily sort between Watering, Fertilizing, Progress, Repotting, and Notes.",
        "In PlantTrackr: Added dynamic plant counters to the Garden sub-tabs (Active, Props, Graveyard).",
        "In PlantTrackr: Fixed a bug where legacy plants without a defined status property were hidden from the Garden tabs but visible elsewhere.",
        "In PlantTrackr: Removed the hardcoded height limit on the 'Next 7 Days' dashboard widget so it utilizes the full vertical space of its container."
    ]
    },
    {
    version: "v15.27.0-alpha",
    date: "2026-04-26",
    changes: [
                "In RecipeManagr: Added a 'Make Public' toggle to the recipe creation/edit form to allow sharing recipes to the Public Profile.",
                "In RecipeManagr: Updated the 'Share' button logic to generate a direct link to the public profile if the recipe is marked as public.",
                "In RecipeManagr: Added a 'Public Only' checkbox toggle to the main filter bar to quickly isolate recipes visible on the public profile.",
                "In Public Profile: Added a dedicated 'Recipes' section that fetches and displays user recipes specifically marked as public.",
                "In Public Profile: Implemented a recipe details modal to view public ingredients, instructions, and metadata directly from the hub.",
    ]
    },
    {
    version: "v15.26.0-alpha",
    date: "2026-04-26",
    changes: [
                "In PlantTrackr: Added a new Seasonal Planting Guide to the dashboard that provides tailored advice and frost warnings based on hemisphere, calendar month, and local weather forecasts.",
                "In PlantTrackr: Fixed a bug where the dashboard weather banner and planting guide would get stuck 'Fetching daily overview' if saved coordinates evaluated to 0 or used differing key names (lat/lng).",
                "In PlantTrackr: Added robust console debugging, fail-safes, and try-catch error boundaries directly into the Dashboard HTML generator to prevent incomplete Open-Meteo API responses from halting dashboard generation.",
                "In PlantTrackr: Fixed a Service Worker caching collision where the app was being served corrupted/incorrect weather data meant for a different widget. Added cache-busting parameters to the fetch call.",
                "In PlantTrackr: Updated the UI theme CSS to use neutral background colors, aligning it with the rest of the LifeBlogging ecosystem instead of the previous heavy green tint."
    ]
},
    {
    version: "v15.25.0-alpha",
    date: "2026-04-26",
    changes: [
        "In SharedNav: Redesigned the notifications modal to display as a centered, floating dialog with rounded corners and a max height, rather than a full-screen takeover.",
        "In SharedNav: Added a click-outside event listener allowing users to dismiss the notifications modal by clicking the background backdrop.",
        "In Loggr: Adjusted the top padding of the main container to sit perfectly flush with the SharedNav bar."
    ]
},
    {
    version: "v15.24.0-alpha",
    date: "2026-04-26",
    changes: [
        "In SharedNav: Added a dedicated full-screen Notifications modal for a broader view of active alerts, accessible via a new expansion button in the notifications dropdown.",
        "In SharedNav: Upgraded the notifications layout design within the modal, featuring larger text scaling, padded interaction areas, and refined styling for action buttons.",
        "In SharedNav: Toned down the dark mode header gradient to a subtler opacity, maintaining visual consistency with the lighter gradients used in light mode.",
        "In Loggr: Restructured the main interface layout to auto-fit the viewport dynamically (using 100dvh).",
        "In Loggr: Trapped vertical scrolling internally within the panes container so the main header stays permanently locked at the top."
    ]
    },
    {
    version: "v15.23.0-alpha",
    date: "2026-04-25",
    changes: [
                "In Loggr: Implemented a robust `fetchWithTimeout` wrapper for Firestore queries using `getDocsFromCache()` to prevent the app from hanging on flaky connections and safely fall back to local data.",
                "In Loggr: Added a mock snapshot fallback to prevent hard crashes when loading entirely offline with an empty local cache.",
                "In sw.js: Rewrote offline routing to use a cache key iterator, ensuring the correct HTML files are successfully matched and served offline regardless of absolute paths or trailing slashes."
    ]
},
    {
    version: "v15.22.0-alpha",
    date: "2026-04-25",
    changes: [
        "In PlantTrackr: Added a 'Bulk Select' mode to the Garden view, allowing users to select multiple specific plants and log a batch watering action at once."
    ]
},
    {
    version: "v15.21.0-alpha",
    date: "2026-04-25",
    changes: [
        "In Loggr: Transitioned the UI to match the standard Dashboard style and layout, utilizing standard Tailwind classes.",
        "In Loggr: Replaced the legacy top navigation bar with the unified shared-nav architecture.",
        "In Loggr: Resolved flexbox layout bugs that were preventing the SharedNav sidebar from properly aligning to the edge of the viewport.",
    ]
},
    {
    version: "v15.20.0-alpha",
    date: "2026-04-23",
    changes: [
        "In Loggr: Removed the Daily Plan, Calendar, and Data Triage features to streamline the logging interface.",
        "In Loggr: Converted the 'Data Added This Session' section from a collapsible panel to a permanently open view.",
        "In Analyser: Migrated and fully integrated the Daily Plan, Calendar, and Data Triage features.",
        "In Analyser: Made the Data Triage list fully interactive, allowing users to click entries to open them directly in the Data Editor modal.",
    ]
},
    {
    version: "v15.19.0-alpha",
    date: "2026-04-23",
    changes: [
                "In FoodTrackr: Added the ability to log pictures of foods when manually logging generic items.",
                "In FoodTrackr: OpenFoodFacts original product names are now retained and displayed alongside custom names.",
                "In FoodTrackr: Implemented a network retry mechanism for OpenFoodFacts searches to eliminate 'failed to connect' errors."
    ]
    },
    {
version: "v15.18.0-alpha",
date: "2026-04-23",
changes: [
            "In VidTrackr: Added watch count and last watched dates to movie and episode detail pages.",
            "In shared-nav: Updated header and mobile navigation bars to feature a subtle bottom-to-top gradient tint for dark modes.",
]
    },
    {
    version: "v15.17.0-alpha", // Replace with your next version number
    date: "2026-04-22",
    changes: [
                "In Text/Merge Generator: Upgraded 'Copy Body' functionality to support and retain rich-text HTML formatting (bold, italics, hyperlinks) alongside plain text.",
                "In Text/Merge Generator: Converted the generated text area to render HTML instead of raw text strings.",
                "In Text/Merge Generator: Improved the UI for adding custom fields in the Manage Templates tab by replacing the small text button with a large, full-width dashed button.",
                "In Text/Merge Generator: Added a rich-text formatting toolbar to the Manage Templates tab allowing users to quickly insert HTML tags for bold, italic, underline, and hyperlinks.",
                "In Text/Merge Generator: Added specific CSS styling to ensure hyperlinks are distinctively colored and underlined in both the Use tab generated output and the Manage tab Live Preview.",
    ]
    },
    {
    version: "v15.16.0-alpha",
    date: "2026-04-22",
    changes: [
        "In FoodTrackr: Added the ability to upload and attach photos to Sourdough feeding logs, including options to mark them as 'Before' or 'After' feeding."
    ]
    },
    {
    version: "v15.15.0-alpha",
    date: "2026-04-21",
    changes: [
        "In PlantTrackr: Enhanced logic for 'In Ground' plants to disable irrelevant fields (Pot Size, Has Saucer, Repot Frequency) in the UI.",
        "In PlantTrackr: Completely excluded 'In Ground' plants from receiving Repotting tasks in the dashboard and forecasts.",
        "In PlantTrackr: Added 'Ceramic' pot material to watering calculations (+1 day moisture retention).",
        "In PlantTrackr: Increased the base water retention bonus for 'In Ground' plants (+4 days) and disabled saucer calculations for them."
    ]
    },
    {
    version: "v15.14.0-alpha",
    date: "2026-04-21",
    changes: [
                "In Text/Merge Generator: Updated Firebase Authentication to use `initializeAuth` with `browserLocalPersistence` to prevent IndexedDB database locks on mobile WebViews.",
    ]
    },
    {
    version: "v15.13.0-alpha",
    date: "2026-04-19",
    changes: [
        "In VidTrackr: Added the ability to locally hide specific episodes or movies directly from the 'Up Next' queue.",
        "In VidTrackr: Added a 'Reset Hidden Items' option in the Settings page to clear the hidden 'Up Next' queue.",
        "In VidTrackr: Improved the user interface to dynamically display 'Log Rewatch' instead of 'Log Watch' on buttons for content you've already seen.",
        "In VidTrackr: Enhanced the Watch History section on detail pages to pull show-specific history and display the rating given to previous watches.",
        "In VidTrackr: Improved the History tab UI by adding dynamic Date Dividers to group viewing history by day (e.g., 'Today', 'Yesterday', or full dates).",
        "In VidTrackr: Enhanced history items with cleaner badges, specific check-in/scrobble indicators, and better rating displays.",
        "In VidTrackr: Upgraded the history filter buttons to be more visually distinct and organized.",
    ]
    },
    {
    version: "v15.12.0-alpha",
    date: "2026-04-19",
    changes: [
                "In Dashboard: Added custom light mode banner configuration via Tailwind safelist to match the Analyser app's UI styling.",
                "In VehicleManagr: Resolved an app crash by removing a duplicate 'auth' constant declaration.",
                "In VehicleManagr: Fixed a 404 error by correcting the root path to manifest.json.",
                "In VehicleManagr: Added custom light mode banner configuration via Tailwind safelist to match the Analyser app's UI styling."
    ]
    },
    {
    version: "v15.11.0-alpha",
    date: "2026-04-19",
    changes: [
        "In SharedNav: Updated light mode styles to dynamically inject the app's themeColor into backgrounds, borders, and active tabs instead of defaulting to plain white.",
        "In Service Worker: Bumped version number to force a global cache refresh for PWAs so UI updates apply to all apps immediately.",
        "In Various: Added specific Tailwind config safelists to index.html files to prevent dynamic themeColor light-mode classes from being purged during compilation.",
        "In MoneyManagr: Swapped Firebase 'getAuth' for 'initializeAuth' with 'browserLocalPersistence' to match the authentication logic used in other newer apps.",
        "In Analyser: Fixed a race condition crashing the app by ensuring Firebase configuration and initialization fires before the AppNavigation module is instantiated.",
        "In Analyser: Fixed an 'auth/already-initialized' error by removing redundant Firebase auth initializations.",
        "In Analyser: Reworked the Global Loader script to prevent it from dismissing prematurely. It now accurately waits until all Firestore collection data has finished downloading in the background before revealing the app UI."
    ]
    },
    {
    version: "v15.10.0-alpha",
    date: "2026-04-19",
    changes: [
        "In Hub: Fixed a sequence bug causing 'auth/already-initialized' and 'no-app' Firebase crash errors on startup.",
        "In Hub: Updated the login page to display friendly, human-readable error messages for incorrect passwords, invalid emails, and unrecognized accounts.",
        "In Hub: Fixed a bug on the login screen where pressing the 'Enter' key failed to submit the form.",
        "In Changelog: Completely redesigned the interface to match the ecosystem, including the shared AppNavigation bar, a card-based UI, and standardized dark mode syncing."
    ]
    },
    {
    version: "v15.9.0-alpha",
    date: "2026-04-19",
    changes: [
        "In SharedNav: Restored Firebase database syncing for the theme toggle so Dark Mode preferences persist across multiple devices.",
        "In SharedNav: Added a window storage event listener to instantly sync Dark Mode state across all currently open live tabs.",
    ]
    },
    {
    version: "v15.8.0-alpha",
    date: "2026-04-19",
    changes: [
                "In SharedNav: Fixed dark mode toggling and default system preference checking across devices.",
                "In SharedNav: Added global redirect for unauthenticated users, routing back to the Hub index.",
                "In TaskTrackr: Removed forced dark mode class and implemented dynamic inline script for theme resolution.",    ]
    },
    {
    version: "v15.7.0-alpha",
    date: "2026-04-18",
    changes: [
        "In TaskTrackr: Removed the glass frosting effect from the new task popup and settings page overlays, while keeping the modal backgrounds solid.",
        "In VidTrackr: Added director, studio, and expanded cast information (up to 20 items) to movie and show pages.",
        "In VidTrackr: Added cast, guest stars, and director information to episode pages, positioned below the action buttons.",
        "In VehicleManagr: Fixed Firebase login token session persistence to match the other apps."
    ]
},
    {
    version: "v15.6.0-alpha",
    date: "2026-04-17",
    changes: [
                "In WarrantyTrackr: Updated Firebase Auth initialization to explicitly use browserLocalPersistence to prevent login tokens from dropping.",
                "In Timestamp Converter: Updated Firebase Auth initialization to explicitly use browserLocalPersistence to prevent login tokens from dropping.",
                "In RouteTrackr: Updated Firebase Auth initialization to explicitly use browserLocalPersistence to prevent login tokens from dropping.",
    ]
},
    {
    version: "v15.5.0-alpha",
    date: "2026-04-17",
    changes: [
                "In FoodTrackr: Added openfoodfacts.org to the Service Worker bypass list in sw.js to prevent offline/CORS fetch crashes.",
                "In FoodTrackr: Improved error handling in the searchFood function to gracefully inform the user when the Open Food Facts API is unavailable.",
    ]
},
    {
    version: "v15.4.0-alpha",
    date: "2026-04-16",
    changes: [
        "In TaskTrackr: Converted the quick-add input field to use a native form submit handler rather than keyup events, restoring reliable 'Enter' key functionality on mobile virtual keyboards.",
        "In TaskTrackr: Removed the duplicate toggleSourceVisibility function to ensure calendar and source visibility settings are permanently saved and persist across sessions.",
        "In TaskTrackr: Updated the Agenda view to use window.sectionStates.agendaOverdue, preventing overdue tasks from unhiding or resetting whenever a change is made.",
    ]
    },
    {
    version: "v15.3.0-alpha",
    date: "2026-04-15",
    changes: [
                "In Loggr: Switched Firebase offline persistence from single-tab to multi-tab (`enableMultiTabIndexedDbPersistence`) to prevent database locking across the app and Service Worker.",
                "In Service Worker: Broadened the network bypass rules to explicitly ignore all `googleapis.com` and `firebaseapp.com` requests, ensuring push notifications and real-time database syncs are not intercepted or broken.",
    ]
},
    {
    version: "v15.2.0-alpha",
    date: "2026-04-15",
    changes: [
                "In Loggr: Re-enabled the Service Worker to restore offline functionality.",
                "In Loggr: Re-enabled Firebase IndexedDB offline persistence to allow reading historical data without a network connection.",
                "In Service Worker: Fixed offline route matching to correctly map directory requests (e.g., '/log/') to their corresponding 'index.html'.",
                "In Service Worker: Added explicit pre-caching for Tailwind CSS to ensure the app layout and styling render correctly when offline."
    ]
},
    {
    version: "v15.1.0-alpha",
    date: "2026-04-15",
    changes: [
        "In all: Further service worker & CSS bug fixes/adjustments.",
    ]
    },
    {
    version: "v15.0.0-alpha",
    date: "2026-04-15",
    changes: [
        "In all: Improved offline caching & service worker deployment.",
    ]
    },
    {
    version: "v14.30.7-alpha",
    date: "2026-04-14",
    changes: [
        "In Hub: Bug fix on mobile devices - 5.",
    ]
    },
    {
    version: "v14.30.6-alpha",
    date: "2026-04-14",
    changes: [
        "In Loggr: Bug fix on mobile devices - 4.",
    ]
    },
    {
    version: "v14.30.5-alpha",
    date: "2026-04-14",
    changes: [
        "In Loggr: Bug fix on mobile devices - 3.",
    ]
    },
    {
    version: "v14.30.4-alpha",
    date: "2026-04-14",
    changes: [
        "In Loggr: Bug fix on mobile devices - 2.",
    ]
    },
    {
    version: "v14.30.3-alpha",
    date: "2026-04-14",
    changes: [
        "In Loggr: Bug fix on mobile devices.",
    ]
    },
    {
    version: "v14.30.2-alpha",
    date: "2026-04-14",
    changes: [
        "In Service Worker: Bug fix.",
    ]
    },
    {
    version: "v14.30.1-alpha",
    date: "2026-04-14",
    changes: [
        "In Hub: Bug fix.",
    ]
    },
    {
    version: "v14.30.0-alpha",
    date: "2026-04-14",
    changes: [
        "In Hub: Improved the login screen by adding a progress spinner to authentication buttons, locking input fields during login attempts, and enabling the 'Enter' key to submit credentials.",
    ]
    },
    {
    version: "v14.29.1-alpha",
    date: "2026-04-14",
    changes: [
                "In Service Worker: Bug fix.",
    ]
    },
    {
    version: "v14.29.0-alpha",
    date: "2026-04-13",
    changes: [
                "In Lifeblogging Hub: Replaced Tailwind CSS CDN script with compiled static output.css for improved mobile performance.",
                "In Lifeblogging Hub: Updated Service Worker (sw.js) to cache output.css, shared-nav.js, and manifest.json for offline reliability.",
                "In Lifeblogging Hub: Removed Tailwind CDN script from external cache in sw.js.",
    ]
},
    {
    version: "v14.28.1-alpha",
    date: "2026-04-13",
    changes: [
                "In Service Worker: Bug fix.",
    ]
    },
    {
    version: "v14.28.0-alpha",
    date: "2026-04-13",
    changes: [
                "In Loggr: Added an instant CSS loading overlay to significantly improve perceived speed during initial background data fetches.",
                "In Loggr: Enabled native Firestore IndexedDbPersistence, allowing full access to history and calendar features even when completely offline.",
                "In Loggr: Implemented lazy-loading for the Triage pane and restricted attribute fetching to the last 30 days to heavily optimize bandwidth.",
                "In SharedNav: The active Service Worker version is now exposed alongside the app version in the top-right header for easier ecosystem debugging.",
                "In Service Worker: Fixed fatal offline crashes by gracefully intercepting unhandled Promise rejections and ignoring opaque Firebase API calls.",
                "In Service Worker: Split the caching system to separate permanent external assets (Tailwind, Fonts) from versioned app files, preventing offline style loss during updates.",
                "In Service Worker: Implemented automated cache-busting by tying the Service Worker installation URL directly to the active version in the Changelog."
    ]
    },
    {
    version: "v14.27.0-alpha",
    date: "2026-04-13",
    changes: [
                "In Loggr: Optimized data fetching by restricting initial loads to the last 7 days of logs and last 30 days of attributes.",
                "In Loggr: Implemented lazy-loading for the Triage pane to prevent unnecessary background processing when closed.",
                "In Loggr: Calendar navigation now dynamically fetches historical log data when browsing backwards in time.",
                "In Loggr: Changed 'Frequent Activity Combos' in the Quick Log to display the last 5 unique recent combos instead of the top 5 all-time.",
                "In Service Worker: Fixed an offline crashing issue by instructing the cache to ignore API requests and non-GET methods.",
                "In Service Worker: Prevented cache-misses by ignoring query parameters when checking for cached app files.",
    ]
    },
    {
    version: "v14.26.0-alpha",
    date: "2026-04-13",
    changes: [
                "In VidTrackr: Added a prominent 'Log / Rate in Past' button under movie posters to allow easier manual backlogging.",
                "In VidTrackr: Introduced quick-rate editing stars to both the global History tab and the item-specific Watch History display to quickly modify ratings.",
    ]
    },
    {
    version: "v14.25.0-alpha",
    date: "2026-04-13",
    changes: [
                "In TaskTrackr: Added a new 'Agenda' view to organize scheduled tasks sequentially by date, rolling up overdue tasks into a collapsible banner.",
                "In TaskTrackr: Added URL hash routing for tabs so the selected view is preserved on reload.",
                "In TaskTrackr: Fixed layout constraints in Agenda view to remove empty horizontal space.",
                "In TaskTrackr: Added a Tag dropdown filter to the top bar allowing filtering by custom labels.",
                "In TaskTrackr: Upgraded Google Calendar integration to fetch all available calendars with granular toggles.",
                "In TaskTrackr: Allowed Google Calendar events to be checked off locally without affecting the upstream event.",
                "In TaskTrackr: Fixed overdue tasks missing date text in compact mode.",
                "In TaskTrackr: Upgraded Lists & Calendars filter to support multiple selections.",
                "In TaskTrackr: Synced filter preferences and visible sources across devices via Firebase.",
                "In TaskTrackr: Added a 'Hide/Unhide' feature to manually tuck away tasks, with a dedicated 'Hidden' sidebar filter.",
                "In TaskTrackr: Reorganized the Settings modal into columns to clearly distinguish Task Syncing from Calendar Integrations.",
                "In TaskTrackr: Added visual warning icons to tasks that are displaying cached/offline data due to expired connection tokens.",
                "In TaskTrackr: Added descriptive explanations within the Settings modal to clarify how local caching and read-only calendars work."
    ]
    },
    {
    version: "v14.24.0-alpha",
    date: "2026-03-28",
    changes: [
                "In Core & Core (functions): Implemented true background push notification support via Firebase Cloud Messaging, allowing HealthManagr reminders to be delivered even when the app is fully closed.",
                "In HealthManagr: Fixed 'todayStr is not defined' error on the dashboard caused by scope constraints inside the rendering loop.",
                "In Core: Cleaned up old cache URLs (e.g., /medicine, /timestamp) that were causing the Service Worker installation to throw 404 network errors.",
                "In Core: Removed Tailwind CDN from the cache array as it intentionally blocks Service Worker fetching via CORS."
    ]
},
    {
    version: "v14.23.0-alpha",
    date: "2026-03-28",
    changes: [
                "In Core: Added support for priority notifications that cannot be manually dismissed or removed via 'Clear All' or 'Clear App' buttons.",
                "In Core: Added the ability to pass and render specific app theme colors directly inside the notification tray.",
                "In HealthManagr: Integrated priority notifications with custom app coloring for Low Medication Stock and Expiring Medications.",
                "In HealthManagr: Added priority notifications for Missed Scheduled Doses.",
                "In HealthManagr: Added a daily priority reminder that triggers if Contact Lenses haven't been logged by 8:00 PM."
    ]
    },
    {
    version: "v14.22.0-alpha",
    date: "2026-03-27",
    changes: [
        "In RecipeManagr: Introduced arbitrary yield scaling, replacing fixed multipliers with a dynamic 'Target Servings' input that auto-calculates ratios.",
        "In RecipeManagr: Fleshed out Meal Planner mode to group items explicitly by meal slots (Breakfast, Lunch, Dinner, Snacks).",
        "In RecipeManagr: Added structured Ingredient Builder UI in the recipe editor to prep for FoodTrackr integration.",
        "In RecipeManagr: Added a direct 'Plan' button to the recipe details modal for faster meal slot assignment.",
        "In RecipeManagr: Enabled drag-and-drop recipe transfers between meal slots within the Meal Planner view.",
        "In RecipeManagr: Updated Shopping List aggregation logic to accurately traverse nested meal slots in the weekly plan."
    ]
},
    {
    version: "v14.21.0-alpha",
    date: "2026-03-26",
    changes: [
        "In FoodTrackr: Added the ability to mark meal ingredients as 'Optional' in the Composite Food Builder.",
        "In FoodTrackr: Updated the Log Meal modal to present a checklist of all meal ingredients, with optional items unchecked by default."
    ]
    },
    {
    version: "v14.20.0-alpha",
    date: "2026-03-26",
    changes: [
        "In TaskTrackr: Added a dedicated standalone PWA manifest to allow installing the tool directly to the home screen.",
        "In Lifeblogging Hub: Added App Shortcuts to the main manifest.json to enable quick-launching TaskTrackr directly from the main app icon."
    ]
    },
    {
    version: "v14.19.0-alpha",
    date: "2026-03-25",
    changes: [
        "In TaskTrackr: Implemented a unified Ultra-Compact Mode across all views (Kanban, Matrix, Timeline, and List) with a strict 36px row height.",
        "In TaskTrackr: Stripped hidden margin-top spacing to eliminate double-spacing between compact tasks in the Kanban and Matrix bodies.",
        "In TaskTrackr: Hid metadata badges in Kanban and Matrix compact views to prioritize horizontal space so task titles remain visible and truncate correctly."
    ]
    },
    {
    version: "v14.18.0-alpha",
    date: "2026-03-24",
    changes: [
        "In RecipeManagr: Updated the Shopping List mode featuring a visual grid of tap-to-toggle tiles, integrated recipe badges, and a Quick Add bar.",
        "In RecipeManagr: Flattened the UI by extracting layout, display toggles, and multi-select actions from the options cog directly into the main filter area.",
        "In RecipeManagr: Removed the hardcoded redundant version number link in the top navigation to prevent conflicts with the AppNavigation component.",
        "In RecipeManagr: Implemented the V1 Meal Planner tab, featuring a Monday-Sunday drag-and-drop interface, mobile-friendly assign buttons, and a 'Send Week to Shopping List' aggregator.",
    ]
},
    {
  version: "v14.17.0-alpha",
  date: "2026-03-24",
  changes: [
    "In Loggr: Made Dark Mode the default theme.",
    "In Loggr: Implemented synchronous localStorage checks to prevent theme 'flashing' while Firebase initializes.",
    "In Loggr: Updated theme state management to sync seamlessly between localStorage and Firestore."
  ]
},
    {
    version: "v14.16.0-alpha",
    date: "2026-03-23",
    changes: [
        "In PlantTrackr: Changed the default progress update frequency to 30 days and default watering frequency to 7 days.",
        "In PlantTrackr: Added a text search input to the Garden view to instantly filter plants by name or species.",
        "In PlantTrackr: Added dynamic styling to plant cards in the Garden view to highlight sick or unhealthy plants with a red tint."
    ]
},
    {
        version: "v14.15.0-alpha",
        date: "2026-03-24",
        changes: [
            "In BookTrackr: Added a new 'Bulk Manage' mode to the Library tab, enabling users to select multiple books at once.",
            "In BookTrackr: Implemented bulk deletion and bulk tagging capabilities to easily organize or clean up the library.",
            "In BookTrackr: Upgraded the StoryGraph CSV Importer to automatically parse the ISBN/UID column.",
            "In BookTrackr: Books imported via CSV now automatically search the OpenLibrary API to fetch high-resolution covers and correct internal linking IDs.",
            "In BookTrackr: Supercharged the CSV Importer to extract rich metadata including Star Ratings, Reviews/Notes, Tags, and Book Formats.",
            "In BookTrackr: Implemented a 'Fallback Search' for the CSV importer. If a book is missing an ISBN, it now smartly searches OpenLibrary via Title and Author to rescue missing covers.",
            "In BookTrackr: Added a live UI progress counter to the importer to provide feedback during long API fetching processes."
        ]
    },
    {
        version: "v14.14.0-alpha",
        date: "2026-03-23",
        changes: [
            "In PlantTrackr: Added an image preview and icon display when selecting a plant in the Quick Log modal.",
            "In PlantTrackr: Expanded propagation status options to include specific methods (Water, Runner, Air Root, and Soil).",
            "In PlantTrackr: Added a new Family Tree modal to visualize plant lineage, parent plants, and cuttings.",
            "In PlantTrackr: Implemented local image compression to prevent low memory crashes when taking photos directly from the camera.",
            "In PlantTrackr: Fixed a UI crashing bug in the Quick Log modal caused by missing select elements."
        ]
    },
    {
        version: "v14.13.0-alpha",
        date: "2026-03-23",
        changes: [
            "Global: The SharedNav header now dynamically pulls and displays the latest version number directly from the changelog data.",
            "In VehicleManagr: Added a tri-way auto-calculator to the Quick Fuel modal (calculates Total Cost, Litres, or Price/L automatically based on the other two).",
            "In VehicleManagr: Added strict pre-save validation to the Quick Fuel modal to ensure required fields (like Station and Cost) are filled before closing.",
            "In VehicleManagr: Fixed a data transfer bug where clearing a field in the Quick Log modal failed to clear the underlying main form.",
            "In VehicleManagr: Fixed a save crash caused by empty optional numeric fields parsing as NaN.",
            "In VehicleManagr: Added previously missing fields to the History Edit modal (Volume (L), Paid/L, Std Price/L, Driver, and Volume Estimate).",
            "In VehicleManagr: Updated all numeric inputs in the History Edit modal to support decimal values."
        ]
    },
    {
    version: "v14.12.0-alpha",
    date: "2026-03-22",
    changes: [
                "In FoodTrackr: Changed the default feeding measurement mode from 'Exact (g)' to 'Approximate' (approx) in the Sourdough Tracker.",
    ]
    },
    {
  version: "v14.11.0-alpha",
  date: "2026-03-22",
  changes: [
    "In PlantTrackr: Added a Plant Data Check tool to quickly identify plants missing crucial care metrics for smarter forecasting.",
    "In PlantTrackr: Introduced a Propagations Tracker with a dedicated 'Props' view and a new 'Propagating' plant status.",
    "In PlantTrackr: Added Bulk Watering tools allowing users to water all exposed outside plants or bulk-water specific rooms at once.",
    "In PlantTrackr: Upgraded the Photo Viewer to a full Gallery Slider to scroll through a plant's chronological photo history.",
    "In PlantTrackr: Added new sorting options to the Garden tab to sort by Name, Most Urgent (Needs Water), or Newest additions."
  ]
    },
    {
    version: "v14.10.0-alpha",
    date: "2026-03-22",
    changes: [
        "In Hub: Reverted the experimental Skiff theming back to the classic/standard design across the main dashboard interface.",
        "In LightManagr: Added intuitive error handling that prompts users to re-connect/authenticate with Philips Hue in Settings if the cloud proxy fails.",
        "In LightManagr: Update browser icon.",

    ]
    },
    {
    version: "v14.9.0-alpha",
    date: "2026-03-21",
    changes: [
        "In FoodTrackr: Added a new 'Filter by Shop' option to Advanced Filters, with preferences persisting in LocalStorage.",
        "In FoodTrackr: Dramatically improved barcode and product number lookups by directly querying the Open Food Facts API for 6-14 digit numbers.",
        "In FoodTrackr: Improved standard search relevance by sorting results by scan popularity (unique_scans_n) to provide more leeway.",
        "In FoodTrackr: Added shop and store data visibility to search results cards, product details modals, frequent foods, and recent foods lists.",
        "In FoodTrackr: Shop and store information is now actively saved to Firebase when logging daily entries or saving favorite foods.",
        "In FoodTrackr: The History table and associated modals now display the shop/store data for previously logged items."
    ]
    },
    {
        version: "v14.8.0-alpha",
        date: "2026-03-20",
        changes: [
            "In Shared Nav: Updated the user avatar button to link directly to the user's Public Profile instead of the Account Page.",
            "In Account: Added the ability to specify a custom FontAwesome profile icon for the Public Profile.",
            "In Public Profile: The page now dynamically displays the user's custom FontAwesome icon if one is set, falling back to their initial."
        ]
    },
    {
    version: "v14.7.0-alpha",
    date: "2026-03-20",
    changes: [
        "In HealthManagr: Streamlined the main navigation by merging the standalone 'History' tab directly into the 'Record' tab.",
        "In HealthManagr: Repositioned the toast notification popup to the bottom of the screen to prevent it from obstructing navigation elements.",
        "In HealthManagr: Converted the Dose History section within the Record tab into a space-saving collapsible accordion panel that is closed by default.",
        "In HealthManagr: Redesigned the 'Meds' tab layout by converting all main sections, including 'Manage Medications' and 'Stock Management', into click-to-expand accordions to reduce visual clutter."
    ]
    },
    {
        version: "v14.6.0-alpha",
        date: "2026-03-20",
        changes: [
            "Launched BookTrackr: A brand new digital reading hub to track book progress, personal ratings, and library collections.",
            "In Dashboard: Added a new dynamic 'Reading' widget that automatically syncs and displays your active book progress or total books read.",
            "In BookTrackr: Integrated the OpenLibrary API to automatically fetch high-res covers, author tags, and page counts when searching for books.",
            "In BookTrackr: Built a StoryGraph CSV importer allowing users to instantly migrate their existing reading history.",
            "In BookTrackr: Created a comprehensive 'Log Progress' modal featuring an interactive page slider, 5-star rating system, and personal note logging.",
        ]
    },
    {
        version: "v14.5.0-alpha",
        date: "2026-03-17",
        changes: [
            "In FoodTrackr: Upgraded the bulk manage bar with new 'Delete Selected' and 'Save as Meal' functionality.",
            "In FoodTrackr: Enhanced the dashboard date selection UX by replacing the dashed text link with a dedicated calendar picker button.",
            "In FoodTrackr: Introduced a 'Preview Meal' modal allowing users to inspect the individual ingredients and macros of saved meals before logging them.",
            "In FoodTrackr: Enabled the detailed product preview modal to open when clicking on favorite foods in the manage list and quick-log tabs.",
        ]
    },
    {
        version: "v14.4.0-alpha",
        date: "2026-03-17",
        changes: [
            "In Hub: Launched the new Public Profile page, allowing users to share their profile and collections via a public URL.",
            "In Account: Added a 'Public Profile Preview' card to preview how your profile appears to others.",
            "In Account: Introduced a master privacy setting to toggle profile visibility between public and private.",
            "In Account: Added granular visibility toggles to individually show or hide your Garden, Pets, and Recipes collections on your public profile.",
        ]
    },
    {
        version: "v14.3.0-alpha",
        date: "2026-03-17",
        changes: [
            "In FoodTrackr: Fixed an issue where editing a log item unintentionally dropped metadata such as ingredients, allergens, original app source, and restaurant name.",
            "In FoodTrackr: Ensured the original app source (uploadedApp) is preserved when saving or updating an existing food log entry.",
            "In FoodTrackr: Updated 'Save as Meal' functionality to correctly copy detailed metadata (source, restaurant name, app source, ingredients, allergens) into the child meal items.",
            "In FoodTrackr: Fixed the leftovers split action to properly carry over product metadata to the newly created leftover item.",
            "In FoodTrackr: Updated the 'Save Favorite' action to correctly store and preserve restaurant name and original app source metadata."
        ]
    },
    {
        version: "v14.2.0-alpha",
        date: "2026-03-16",
        changes: [
            "In VidTrackr: Adjusted episode banner max-height to ensure action buttons are visible on mobile and iPad screens.",
            "In VidTrackr: Constrained movie and show poster container widths on mobile devices to prevent action buttons from being pushed off-screen.",
            "In VidTrackr: Updated the 'Log & Rate' modal to be vertically scrollable, preventing UI cut-offs on smaller screens or in landscape orientation.",
            "In VidTrackr: Implemented custom scrollbar styling to hide bulky native web scrollbars, maintaining a clean and immersive UI across devices."
        ]
    },
    {
        version: "v14.1.0-alpha",
        date: "2026-03-16",
        changes: [
            "In Account: Added a new 'Public Profile' tab to preview how the user's profile appears to others.",
            "In Account: Implemented dynamic data initialization for the public profile, displaying Account Age and a placeholder email.",
            "In Account: Mapped the user's Display Name to the public profile preview with real-time visual updates upon saving.",
            "In Account: Updated the navigation configuration to include the new Public Profile tab and 'id-card' icon."
        ]
    },
    {
        version: "v14.0.0-alpha",
        date: "2026-03-16",
        changes: [
            "In Hub: Removed the 'Enable Notifications' button from the main dashboard to declutter the UI (relocating to Account/Settings).",
            "In HealthManagr: Renamed the application from 'MediManagr' to 'HealthManagr', including updated icons and navigation references.",
            "In HealthManagr: Added a new Monthly Calendar View to track contact lens usage history.",
            "In HealthManagr: Implemented a Weekly Overview calendar to visualize left and right contact lens logging at a glance."
        ]
    },
    {
        version: "v13.12.0-alpha",
        date: "2026-03-15",
        changes: [
            "In Dashboard: Added a date picker allowing you to view historical data and widget states for specific past days.",
            "In Dashboard: Implemented a 'Live' toggle mode to easily switch between real-time recent activity and specific historical day views.",
            "In Dashboard: Updated Firebase query listeners to dynamically filter Logs, Dailies, Medications, and Hydration data based on the selected mode and date.",
            "In Dashboard: Added dedicated icons for Phone Screen Time (PST) and Laptop Screen Time (LST) within the Recent Activity timeline."
        ]
    },
    {
        version: "v13.11.0-alpha",
        date: "2026-03-14",
        changes: [
            "In PlantTrackr: Added a dedicated Plant History modal to view past journal entries directly from a plant's card.",
            "In PlantTrackr: Implemented robust data validation checks on the plant creation and edit forms.",
            "In PlantTrackr: Added the ability to capture photos directly with the device camera when logging quick care updates.",
            "In PlantTrackr: Added an 'Outside (Sheltered)' location type and refined the smart rain-delay logic to ensure covered plants are not skipped for watering."
        ]
    },
    {
        version: "v13.10.0-alpha",
        date: "2026-03-14",
        changes: [
            "In MediManagr: Added a comprehensive Lens Usage History log to the contact lens tracker with full edit and delete capabilities.",
            "In MediManagr: Added the ability to edit contact lens stock batches after they have been initially recorded.",
            "In MediManagr: Added a convenient 'Log Both Lenses Used' button for quick daily tracking.",
        ]
    },
    {
    version: "v13.9.0-alpha", 
    date: "2026-03-13",
    changes: [
        "In LightManagr: Fixed Philips Hue authentication by explicitly setting the redirect URI to the custom domain in the Firebase cloud function.",
        "In LightManagr: Corrected the frontend OAuth callback to properly redirect users to /lightmanagr instead of the nonexistent /huemanagr route."
    ]
    },
    {
    version: "v13.8.0-alpha", 
    date: "2026-03-12",
    changes: [
        "In PlantTrackr: Overhauled mobile UX by converting centered modals into native-feeling bottom sheets with slide-up animations and drag handle indicators.",
        "In PlantTrackr: Replaced the clunky horizontal-scrolling table in the Journal tab with a responsive, card-based flex layout for mobile devices.",
        "In PlantTrackr: Added the ability to edit existing Journal entries directly from the Journal list, reusing the Quick Log modal for seamless updates.",
        "In PlantTrackr: Redesigned the Dashboard Weather Banner to be significantly more compact on mobile, saving vertical screen real estate while keeping the hourly forecast scrollable.",
        "In PlantTrackr: Implemented sticky headers across Add Plant modal ensuring the Close button remains accessible when scrolling.",
        "In PlantTrackr: Improved responsive form grids inside modals to prevent input fields from squishing together on smaller phone screens.",
        "In PlantTrackr: Redesigned the Garden and Spaces sub-navigation tabs to act as full-width segmented controls on mobile devices.",
        "In PlantTrackr: Added native touch feedback (scale-down press animations) to buttons, interactive plant cards, and floating action buttons.",
        "In PlantTrackr: Adjusted the position of the Quick Log Floating Action Button (FAB) to prevent overlap with iOS swipe bars and system bottom navigation."
    ]
    },
    {
    version: "v13.7.0-alpha", 
    date: "2026-03-12",
    changes: [
        "In FoodTrackr: Prevented drinks synced from HydrationTrackr from being copied to other days by excluding them from the 'Copy History' and 'Copy Yesterday' modals.",
        "In FoodTrackr: Disabled the selection of HydrationTrackr entries in 'Bulk Manage' mode, replacing the checkbox with a lock icon to prevent unintended bulk moving or copying.",
        "In FoodTrackr: Removed the 'Log This Again' button from the product details modal for HydrationTrackr items to enforce native logging in the hydration app.",
        "In FoodTrackr: Fixed a unit display bug where hydration items incorrectly showed 'g' (grams) instead of 'ml' (milliliters) in the Daily Log and History table views.",
        "In FoodTrackr: Updated icon to display utensils in orange.",

    ]
    },
    {
        version: "v13.6.0-alpha", 
        date: "2026-03-11",
        changes: [
            "In SharedNav: Added the ability to expand notifications for more details, delete individual alerts, and clear all notifications from a specific app. Also added dates to timestamps.",
            "In MediManagr: Implemented automated notifications for low medication stock, expiring batches, and missed scheduled doses (including a 1-hour grace period to prevent spam).",
            "In TaskTrackr: Integrated the Web Share Target API, allowing users to share text and URLs directly from other apps straight into the TaskTrackr quick-add input.",
        ]
    },
    {
    version: "v13.5.0-alpha", 
    date: "2026-03-11",
    changes: [
        "In PlantTrackr: Integrated 'Action Required' tasks with the global notification system, triggering a daily alert if plants need attention.",
        "In PlantTrackr: Added a 'Magic Auto-Fill' feature that automatically generates tailored care routines (watering, feeding, pruning, repotting, misting frequencies) using Perenual and Growstuff API data.",
        "In PlantTrackr: Fixed a search bug where the Growstuff API fallback would incorrectly default to 'Tomato' by implementing direct slug queries and strict manual filtering.",
        "In PlantTrackr: Improved UI clarity for weather and environmental features by adding a 'Weather & Location' card in Settings and a quick link in the dashboard banner, directing users to the central Account page."
    ]
    },
    {
        version: "v13.4.0-alpha",
        date: "2026-03-11",
        changes: [
            "Global: Resolved a Firebase version mismatch preventing real-time notifications from syncing to VidTrackr and other individual apps.",
            "VidTrackr: Reverted the Stremio link logic to strictly use the native app protocol (stremio://) instead of falling back to the web client on mobile devices."
        ]
    },
    {
    version: "v13.3.0-alpha", 
    date: "2026-03-09",
    changes: [
        "Global: Upgraded the notification system to sync in real-time across all your devices using cloud storage instead of local browser cache.",
        "Global: Actions taken on notifications (like marking as read or clearing all) will now instantly update the notification bell on all other active devices and tabs.",
        "Global: Fixed a race condition where the navigation bar would sometimes crash on the Hub page if it tried to load notifications before the app fully initialized."
    ]
    },
    {
    version: "v13.2.1-alpha", 
    date: "2026-03-09",
    changes: [
        "In LightManagr: Secured Philips Hue API credentials by removing hardcoded keys from the repository.",
        "In LightManagr: Migrated the Hue login and token exchange endpoints to securely retrieve client IDs and secrets at runtime using Firebase Secret Manager."
    ]
    },
    {
    version: "v13.2.0-alpha", 
    date: "2026-03-08",
    changes: [
        "In All: Upgraded the notification bell to persist alerts across page reloads and apps using local storage, complete with instant cross-tab synchronization.",
        "In All: Introduced actionable notifications that support clickable links and routing, allowing alerts to direct users to specific apps to resolve issues.",
        "In TaskTrackr: Added actionable alerts that trigger when TickTick or Google Tasks sessions expire, providing a direct link to reconnect the services."
    ]
    },
    {
    version: "v13.1.0-alpha", 
    date: "2026-03-08",
    changes: [
        "In PDF Tools: Added a new 'Split to Multiple' tool, allowing users to visually split a PDF into multiple files using an interactive thumbnail grid and click-to-cut scissors.",
        "In PDF Tools: Added a new 'Remove Blank Pages' tool that automatically detects and deletes empty pages by analyzing both text content and visual pixel noise.",
        "In Text/Merge Generator: Introduced an 'Archive' button to the template manager, enabling users to easily toggle the archived status of their templates directly from the list."
    ]
    },
    {
    version: "v13.0.0-alpha", 
    date: "2026-03-07",
    changes: [
        "In HydrationTrackr & FoodTrackr: Unified the Core database collection (`foodLog`) to allow seamless real-time data syncing between both apps.",
        "In HydrationTrackr: Upgraded the water logging payload to include zeroed macro fields and `drinks` categorizations to ensure strict compatibility with FoodTrackr.",
        "In FoodTrackr & HydrationTrackr: Implemented dynamic UI badges and icons in the history tables to clearly identify which app a log originated from.",
        "In FoodTrackr & HydrationTrackr: Re-engineered database listeners to dynamically normalize legacy timestamps (`date`) into the modern format (`eatenAt`), preventing crashes and restoring missing historical data.",
        "In FoodTrackr & HydrationTrackr: Locked cross-app editing to protect data and macro integrity, directing users to the original app to make modifications.",
        "In HydrationTrackr: Fixed a Service Worker registration bug that was preventing background caching and offline support."
    ]
    },
    {
    version: "v12.0.0-alpha", 
    date: "2026-03-06",
    changes: [
        "In Hub: Integrated Firebase Cloud Messaging to request notification permissions and generate unique FCM device tokens.",
        "In Shared Nav: Added a global Notification Bell with a dropdown interface to view, clear, and manage active notifications.",
        "In Shared Nav: Implemented a live unread counter and pulse animation for the Notification Bell.",
        "In Service Worker: Updated the offline caching logic to strictly ignore POST requests, fixing cache errors caused by Firebase database syncs.",
        "In Service Worker: Re-engineered the installation process to cache files individually, ensuring the Service Worker installs successfully even if a single asset 404s.",
    ]
    },
    {
    version: "v11.45.1-alpha", 
    date: "2026-03-05",
    changes: [
        "In LabelGenerator: Bug fix.",
    ]
    },
    {
    version: "v11.45.0-alpha", 
    date: "2026-03-04",
    changes: [
        "In VidTrackr: Renamed 'Local Watchlist' to 'VidTrackr Watchlist' across the entire application for better brand consistency.",
        "In VidTrackr: Redesigned the 'Continue Watching' dashboard cards to use a compact horizontal layout, preventing excessive empty space on desktop screens.",
        "In VidTrackr: Updated the 'Up Next' cards to properly fetch and display 16:9 episode screenshot artwork.",
        "In VidTrackr: Added smart image fallbacks to automatically use the main show's fanart when specific episode screenshots are missing from Trakt."
    ]
    },
    {
    version: "v11.44.0-alpha",
    date: "2026-03-04",
    changes: [
        "In TaskTrackr: Grouped the Focus Timer and Brain Notes (Scratchpad) buttons together in the top right main toolbar.",
        "In TaskTrackr: Upgraded the sync status indicator to be permanently visible in the sidebar, displaying a persistent cloud icon when idle.",
        "In TaskTrackr: Removed the floating side-toggle button for the Brain Dump drawer, as it is now accessible from the top toolbar."
    ]
    },
    {
        version: "v11.43.0-alpha",
        date: "2026-03-04",
        changes: [
            "In MoneyManagr: Updated primary colour themeing to blue from emerald.",
            "In Loggr: Update name of 'Logger' to 'Loggr' to match existing naming convention throughout app.",
        ]
    },
    {
        version: "v11.42.0-alpha",
        date: "2026-03-02",
        changes: [
            "In PlantTrackr: Added new environmental attributes to plant profiles, including Soil Type, Distance to Window, and Saucer/Water Reservoir presence.",
            "In PlantTrackr: Enhanced the dynamic watering schedule logic to automatically adjust based on soil drainage, window proximity, and saucer water retention.",
            "In PlantTrackr: Updated the Task Forecast modal to display the mathematical breakdown for the new soil, window, and saucer watering modifiers.",
            "In PlantTrackr: Introduced a new Compost Care tracking feature to the Dashboard to log and remind about compost barrel turning/aeration frequency."
        ]
    },
    {
    version: "v11.41.0-alpha",
    date: "2026-03-01",
    changes: [
        "In PlantTrackr: Added pot material (Plastic, Terracotta, Ceramic, In Ground) and pot size attributes to plant profiles.",
        "In PlantTrackr: Rewrote watering schedule logic to dynamically adjust based on pot material, pot size, sunlight exposure, and ambient humidity.",
        "In PlantTrackr: Updated repotting schedule calculations to automatically shorten intervals for plants housed in smaller pots.",
        "In PlantTrackr: Merged the Wishlist and Graveyard screens into the main Garden tab via a new sub-navigation toggle.",
        "In PlantTrackr: Combined the Locations list and the Map Builder into a single, unified 'Spaces' tab.",
        "In PlantTrackr: Introduced a 'Task Forecast' modal on plant cards that provides a mathematical breakdown explaining exactly how upcoming care schedules are calculated."
    ]
    },
    {
    version: "v11.40.0-alpha",
    date: "2026-02-28",
    changes: [
        "In MoneyManagr: Introduced a 'Gifts (Write Off)' category that logs transactions with a $0.00 impact on a person's balance.",
        "In MoneyManagr: Updated transaction editing and deletion logic to correctly recalculate and refund balances when switching to or from a Gift.",
        "In MoneyManagr: Added the ability to create custom transaction categories with personalized icons.",
        "In MoneyManagr: Enhanced the CSV importer with duplicate detection against existing ledgers and pending inboxes, including a new modal to review ignored duplicates.",
        "In MoneyManagr: Added an optional Bank Name input during CSV imports to automatically prefix transaction descriptions.",
        "In MoneyManagr: Added X (Years) and Y (Projected Savings) axis labels to the Time Machine projection chart."
    ]
    },
    {
    version: "v11.39.0-alpha",
    date: "2026-02-28",
    changes: [
        "In PlantTrackr: Implemented weather-aware watering logic that automatically delays watering frequencies by 2 days for outdoor plants when rain is detected.",
        "In PlantTrackr: Redesigned the dashboard to be more compact by merging 'Action Required' lists into a single view.",
        "In PlantTrackr: Added a sticky Floating Action Button (FAB) for instant access to care logging from anywhere in the app.",
        "In PlantTrackr: Converted the Quick Log system from an inline form into a dedicated, globally accessible popup modal.",
        "In PlantTrackr: Made plant cards across the Garden, Dashboard, and Infirmary views fully clickable to instantly open the Quick Log modal pre-filled with that plant's data.",
        "In PlantTrackr: Fixed an issue where the 'Log' button on Garden cards was unresponsive.",
    ]
    },
    {
    version: "v11.38.0-alpha",
    date: "2026-02-28",
    changes: [
        "In Analyser: Upgraded the Data Table UI to match the modernized styling and functionality of the FoodTrackr history table.",
        "In Analyser: Added a custom scrollbar to the Data Table for improved visual aesthetics and usability.",
        "In Analyser: Implemented sticky headers with a backdrop blur effect for a better scrolling experience in the Data Table.",
        "In Analyser: Added visual sort indicator icons to column headers to clearly display the active sorting column and direction.",
        "In Analyser: Improved row hover styling and implemented sticky bulk-action checkboxes for easier large-scale data management.",
        "In Analyser: Cleaned up redundant legacy CSS in favor of responsive Tailwind utility classes."
    ]
    },
    {
    version: "v11.37.0-alpha",
    date: "2026-02-28",
    changes: [
        "In TaskTrackr: Added Google Calendar integration to seamlessly pull events from the next 3 months directly alongside existing tasks.",
        "In TaskTrackr: Upgraded the Calendar tab UI to display Google Calendar items as distinct, full-width text bars with start times instead of standard task dots.",
        "In TaskTrackr: Added Google Calendar as a distinct, color-coded source in the Settings/Connections modal and the project sidebar for easy filtering.",
        "In TaskTrackr: Enforced read-only protection on calendar events to prevent accidental completions or schedule modifications.",
        "In TaskTrackr: Fixed a keyboard shortcut conflict where pressing 'n' while typing in the task description box incorrectly triggered the 'New Task' modal.",
        "In TaskTrackr: Improved Google API permission handling to gracefully catch 403 Forbidden errors and prompt the user to reconnect for missing scopes.",
        "In TaskTrackr: Smartly hid the subtasks UI section in the side pane when viewing Google Calendar events.",
        "In TaskTrackr: Disabled drag-and-drop functionality for calendar events in the Kanban and Calendar views to prevent read-only API errors.",
    ]
},
    {
        version: "v11.36.0-alpha",
        date: "2026-02-28",
        changes: [
            "In MoneyManagr: Fixed a critical logic error where imported and manual transaction amounts were incorrectly inverted, resulting in reversed 'Owed to you' and 'You owe' balances.",
            "In MoneyManagr: Relocated the CSV Import & Export tools from the secondary Tools tab to the main Home dashboard for quicker access.",
            "In MoneyManagr: Upgraded the Personal Ledger to be fully interactive, allowing users to tap it to view a dedicated transaction history modal.",
            "In MoneyManagr: Transactions displayed inside individual Pot histories or the Personal Ledger are now clickable, opening the edit/move transaction modal.",
            "In MoneyManagr: Clarified the manual transaction UI by renaming the deposit/withdrawal toggles to 'I Paid (They Owe)' and 'They Paid (I Owe)'.",
            "In MoneyManagr: Added a bypass to the account deletion safeguard, allowing users to forcefully delete a person with a non-zero 'ghost' balance and automatically sweep orphaned logs.",
            "In MoneyManagr: Improved the reliability of updating and moving existing transactions by adding safe promise execution and preventing double-clicks via loading states."
        ]
    },
    {
        version: "v11.35.0-alpha",
        date: "2026-02-28",
        changes: [
            "In LightManagr: Fixed an authentication issue where the Philips Hue callback URL was incorrectly routing to a legacy directory path.",
            "In LightManagr: Resolved 500 Internal Server Errors during cloud syncing by implementing proper Firebase HttpsError handling in the proxy cloud functions.",
            "In LightManagr: Introduced intelligent device mapping to automatically assign specific UI icons and labels based on the Hue room class (e.g., Living Room, Bedroom) and device type (e.g., Smart Plug, Lightstrip).",
            "In LightManagr: Cleaned up the interface by automatically hiding unsupported controls, such as brightness and color sliders, for smart plugs and basic bulbs.",
            "In LightManagr: Added an 'Offline' badge and disabled interactive controls for unreachable devices (such as when the physical wall switch is turned off)."
        ]
    },
    {
        version: "v11.34.0-alpha",
        date: "2026-02-27",
        changes: [
            "In RecipeManagr: Improved responsive layout for tablets and iPads, allowing the recipe details modal to stack cleanly in portrait mode while utilizing the full 3-column layout in landscape.",
            "In RecipeManagr: Increased touch target sizes globally for checkboxes, selection dropdowns, and buttons to improve touch usability on mobile and tablet devices.",
            "In RecipeManagr: Optimized the Cook Mode and Shopping Planner sidebars to proportionally scale down on portrait tablets, preventing the main content from being squished.",
            "In RecipeManagr: Adjusted the advanced filters menu to use a 2-column grid on tablets to prevent text clipping.",
            "In RecipeManagr: Increased the size of the floating 'Add to Meal Plan' button on recipe cards for easier tapping."
        ]
    },
    {
    version: "v11.33.0-alpha",
    date: "2026-02-27",
    changes: [
        "In PlantTrackr: Integrated the global account location setting to fetch live local weather data via the Open-Meteo API.",
        "In PlantTrackr: Added a dynamic Weather Overview banner to the Dashboard displaying daily High/Low temperatures, total precipitation, UV index, and wind speed alongside contextual warning badges.",
        "In PlantTrackr: Integrated live weather alerts (Frost Warning, Heat Warning, Heavy Rain) into the 'Upcoming Tasks' list for outdoor plants.",
        "In PlantTrackr: Redesigned the 'Quick Log Care' widget into a collapsible accordion to improve Dashboard space management and consistency."
    ]
    },
    {
    version: "v11.32.0-alpha",
    date: "2026-02-26",
    changes: [
        "In MoneyManagr: Introduced 'MoneyManagr' to the Lifeblogging suite for tracking personal finances, shared expenses, and budgets.",
        "In Dashboard: Added a new 'Finance' widget to display the overall net balance calculated from all active money pots.",
        "In Hub: Integrated MoneyManagr into the main hub grid, shared app navigation, and Service Worker for offline caching."
    ]
    },
    {
    version: "v11.31.0-alpha",
    date: "2026-02-26",
    changes: [
        "In PlantTrackr: Added a new 'Lawn & Grass Care' widget to the Dashboard to track mowing frequency, monitor upcoming cuts, and easily log when the grass was last cut.",
        "In PlantTrackr: Integrated a 'Plant Database' auto-fill feature into the Add/Edit Plant modal, allowing users to search for a plant and automatically apply sunlight, watering, and background advice.",
        "In PlantTrackr: Added dual API support for the database search, utilizing the free Growstuff API by default, with an option to connect a custom Perenual API key via the Settings tab for expanded houseplant coverage."
    ]
},
    {
    version: "v11.30.0-alpha",
    date: "2026-02-25",
    changes: [
        "In FoodTrackr: Redesigned the bulk action bar into a floating pill shape at the bottom of the screen to match the TaskTrackr aesthetic.",
    ]
    },
    {
    version: "v11.29.0-alpha",
    date: "2026-02-25",
    changes: [
        "In TaskTrackr: Redesigned the bulk action project and priority selector dropdowns with explicit styling to resolve contrast and readability issues in both light and dark modes.",
        "In TaskTrackr: Added a 'No Date' button to the bulk edit toolbar allowing users to easily remove due dates from multiple selected tasks at once."
    ]
    },
    {
    version: "v11.28.0-alpha",
    date: "2026-02-25",
    changes: [
        "In Template Generator: Added a 'Use template' play button to the Manage tab to quickly load a specific template into the Use workspace.",
        "In Template Generator: Fixed an issue where the generated text would automatically copy to the clipboard on every single keystroke.",
        "In Template Generator: Added a 'Clear Fields' button to quickly reset all manual inputs, pronouns, and time presets.",
        "In Template Generator: Introduced a live placeholder validation panel that counts tag usage and warns users about unused fields or undefined {{tags}} in the text.",
        "In Template Generator: Added a real-time word and character counter to the bottom of the generated text window.",
        "In Template Generator: Updated the template initialization so default placeholder templates are hidden once a user creates their own custom templates.",
    ]
    },
    {
    version: "v11.27.0-alpha",
    date: "2026-02-24",
    changes: [
        "In LabelGenerator: Added a direct 'Export as PDF' feature using html2pdf.js to generate high-quality label sheets natively without routing through the browser print dialog.",
        "In LabelGenerator: Upgraded the data import panel with a dedicated drop-zone, allowing users to drag and drop CSV files directly to load variables.",
        "In LabelGenerator: Added the Montserrat web font to the typography module options.",
        "In LabelGenerator: Integrated live dynamic layout thumbnails into the Settings and Manual Grid panels to provide real-time visual feedback on layout density.",
        "In LabelGenerator: Added a 'Reset to Default' failsafe button to safely clear customized layout constraints and restore standard sheet defaults.",
        "In LabelGenerator: Fixed a visual bug where the right and bottom grid lines were missing by converting conditional boundaries to CSS outlines.",
        "In LabelGenerator: Updated the initialization sequence to default to calculating layout dimensions by Grid (Rows/Columns) rather than arbitrary Label Sizes."
    ]
    },
    {
    version: "v11.26.0-alpha",
    date: "2026-02-24",
    changes: [
        "In TaskTrackr: Secured OAuth credentials by completely removing the exposed TickTick Client Secret from the frontend code and migrating it to Google Cloud Secret Manager.",
        "In Core: Created a new secure 'tickTickProxy' Firebase Cloud Function with explicit CORS handling to safely route all TaskTrackr API requests and bypass browser/adblocker restrictions.",
    ]
    },
    {
    version: "v11.25.0-alpha",
    date: "2026-02-24",
    changes: [
        "In FoodTrackr: Fixed an issue where logging foods or meals would default to the current day instead of inheriting the currently selected date on the dashboard.",
        "In FoodTrackr: Introduced a 'Log Meal' modal allowing users to specify the exact date, time, and meal section when logging saved meals (includes smart auto-guessing based on the current time).",
        "In FoodTrackr: Added a 'Delete Grouped Meal' modal that prompts users with options to either delete an entire meal group, delete a single item, or break the meal apart into standalone items.",
    ]
    },
    {
    version: "v11.24.0-alpha",
    date: "2026-02-23",
    changes: [
        "In PlantTrackr: Added a 'Plant Background/History' text field to the plant modal to record origin stories and notes for individual plants.",
        "In PlantTrackr: Introduced a 'Status' toggle allowing users to mark a plant as 'Alive & Kicking' or 'Dead / Archived'.",
        "In PlantTrackr: Added a new 'Plant Graveyard' tab to respectfully display all plants that have been marked as dead.",
        "In PlantTrackr: Updated the Dashboard, Garden list, and Layout views to automatically hide plants that are marked as dead.",
        "In PlantTrackr: Implemented automatic Journal/History logging that records an 'Archived' entry with the exact date a plant is moved to the Graveyard."
    ]
    },
    {
    version: "v11.23.0-alpha",
    date: "2026-02-22",
    changes: [
        "In VidTrackr: Fixed an issue where opening special episodes (Season 0) in the Stremio mobile app would crash or fail to load.",
        "In VidTrackr: Implemented dynamic user-agent detection for Stremio links, routing mobile users through the Stremio Web portal to gracefully bypass native intent bugs.",
        "In VidTrackr: Maintained direct native app launch behavior (stremio:///) for desktop users clicking 'Open in Stremio'."
    ]
    },
    {
        version: "v11.22.0-alpha",
        date: "2026-02-22",
        changes: [
            "In FoodTrackr: Added a new 'Grams/Unit' override field to allow users to quickly redefine custom serving sizes on the fly without needing to edit the base food.",
            "In FoodTrackr: Introduced bold, color-coded source badges (e.g., Home Cooked, Takeaway, Composite) in the Daily Log, History views, and Food Details Modal for easy visual scanning.",
            "In FoodTrackr: Upgraded the 'Copy Logs' functionality to flawlessly retain deep metadata, including custom food sources and serving unit definitions.",
            "In FoodTrackr: Fixed a bug that prevented custom food sources like 'Home Cooked' or 'Takeaway' from saving correctly to the database during log entry.",
            "In FoodTrackr: Fixed an issue where the Confirmation Modal would fail to display when deleting items from the History tab due to HTML structure constraints.",
        ]
    },
    {
    version: "v11.21.0-alpha",
    date: "2026-02-21",
    changes: [
        "In VidTrackr: Fixed a critical bug that caused a 'Failed to load seasons' error on show detail pages by correctly defining the showProgress variable scope.",
        "In VidTrackr: Added a new toggle button on the Seasons grid to allow users to seamlessly show or hide special episodes (Season 0).",
        "In VidTrackr: Updated the 'Continue Watching' queue and 'Series Progress' statistics to automatically respect the user's show/hide specials preference.",
        "In VidTrackr: Introduced color-coded visual badges to easily identify significant episode types like 'Series Premiere', 'Midseason Finale', and 'Series Finale'.",
        "In VidTrackr: Integrated the new episode type badges into the Episode Detail View, 'Continue Watching' Dashboard cards, and 'Recently Watched' Dashboard cards."
    ]
    },
    {
    version: "v11.20.0-alpha",
    date: "2026-02-21",
    changes: [
        "In PlantTrackr: Relocated the 'Log Care' form directly onto the Dashboard tab for quicker access and removed the standalone Log tab.",
        "In PlantTrackr: Added new Location and Plant dropdown filters to the Journal tab to easily narrow down past care logs.",
        "In PlantTrackr: Updated image handling throughout the app (Dashboard, Garden, and Infirmary) to automatically display the most recent photo of a plant from its care logs.",
        "In PlantTrackr: Added automatic 'Progress Update' log generation to the Journal whenever a new photo is uploaded during plant creation or editing.",
        "In PlantTrackr: Added a 'Remove' button inside the Edit Plant modal to allow users to easily delete a plant's custom photo.",
        "In PlantTrackr: Fixed a JavaScript initialization bug that prevented the application from loading by correcting the execution order of helper functions."
    ]
    },
    {
    version: "v11.19.0-alpha",
    date: "2026-02-21",
    changes: [
        "In FoodTrackr: Added bulk move and copy functionality for grouped meals, allowing users to transfer entire meals at once from the daily log.",
        "In FoodTrackr: Redesigned the log food entry form into a cleaner, card-based layout separated by Food Details, Meal & Time, Portion Size, and Macronutrients.",
        "In FoodTrackr: Made the 'Log Food' and 'Save Favorite' action buttons sticky at the bottom of the screen to eliminate excessive scrolling.",
        "In FoodTrackr: Wrapped the Brand and Country search filters into a collapsible 'Advanced Filters' dropdown to save vertical space on mobile devices.",
        "In FoodTrackr: Fixed a routing bug where direct URL hash links (like #log-food or #history) would be incorrectly overridden by the dashboard on initial load."
    ]
    },
    {
    version: "v11.18.2-alpha",
    date: "2026-02-20",
    changes: [
        "In PlantTrackr: Bug fix 2 - Android Gallery/Camera fixes.",
    ]
    },
    {
    version: "v11.18.1-alpha",
    date: "2026-02-20",
    changes: [
        "In PlantTrackr: Bug fix.",
    ]
    },
    {
    version: "v11.18.0-alpha",
    date: "2026-02-20",
    changes: [
        "In PlantTrackr: Implemented client-side image compression to drastically reduce mobile photo file sizes before uploading, improving speed and preventing browser crashes.",
        "In PlantTrackr: Added the HTML5 'capture' attribute to photo inputs, allowing mobile users to open their device's rear-facing camera directly instead of navigating the file gallery.",
        "In PlantTrackr: Upgraded the notification system to display a persistent 'Saving...' message during image uploads, preventing the illusion of failed/faded uploads on slower mobile networks."
    ]
    },
    {
    version: "v11.17.0-alpha",
    date: "2026-02-20",
    changes: [
        "In PlantTrackr: Introduced a standalone 'Locations' manager to define environments (e.g., greenhouse, patio) with specific attributes like seasonal temperatures, humidity, and light sources.",
        "In PlantTrackr: Added 'Positions/Zones' to Locations (e.g., Window Sill vs. Kitchen Island), which dynamically populate the dropdown when adding or editing a plant.",
        "In PlantTrackr: Plants now automatically inherit and display environmental conditions (like light levels) from their assigned Location by default.",
        "In PlantTrackr: Expanded care routines and dashboard reminders to include Misting, Pruning, and Repotting, as well as seasonal Overwintering prep and Weather alerts.",
        "In PlantTrackr: Revamped Progress logging by making photos, notes, and sizing optional, refining plant health statuses, and adding 'Worth Noticing' tags (e.g., New Leaves, New Flowers).",
        "In PlantTrackr: Renamed the 'History' tab to 'Journal' and streamlined the workflow to allow creating new Locations directly from the Add Plant modal."
    ]
    },
    {
    version: "v11.16.1-alpha",
    date: "2026-02-20",
    changes: [
        "In Dashboard: Bug fix - updated Trakt API url request to use new secure proxy.",
    ]
    },
    {
    version: "v11.16.0-alpha",
    date: "2026-02-20",
    changes: [
        "In VidTrackr: Implemented a custom Firebase Cloud Function proxy to route all Trakt API requests, completely eliminating persistent CORS errors.",
        "In VidTrackr: Bypassed aggressive ad-blockers and browser shields (like Brave) that were falsely blocking Trakt synchronization data.",
        "In VidTrackr: Updated internal routing and OAuth redirect URIs to properly support the new /www/ directory structure.",
    ]
    },
    {
    version: "v11.15.0-alpha",
    date: "2026-02-19",
    changes: [
        "In Analyser: Fixed a critical HTML layout bug where a missing closing tag trapped modals inside a hidden section, preventing them from appearing on screen.",
        "In Analyser: Restored the visibility of the individual 'Delete Data Point' button when entering Edit Mode inside the data modal.",
        "In Android Widget: Restored the logged at and refreshed time displays on Mood Widget."
    ]
    },
    {
    version: "v11.14.0-alpha",
    date: "2026-02-19",
    changes: [
        "In PlantTrackr: Fixed the 'Log' shortcut on individual plant cards to properly trigger internal tab-switching and auto-select the plant instead of just changing the URL hash.",
        "In PlantTrackr: Added a 'Progress Every (Days)' field to the Add/Edit Plant modal, allowing users to set a recurring schedule for progress photos and growth measurements.",
        "In PlantTrackr: Enhanced the Dashboard to automatically track the last 'Progress Update' or 'Growth Check' and display upcoming or overdue progress checks in the 'Upcoming Tasks' list."
    ]
    },
    {
    version: "v11.13.0-alpha",
    date: "2026-02-19",
    changes: [
        "In Hub: Added an edit mode (pen icon) to the main grid that allows users to seamlessly toggle the visibility of individual apps, saving these preferences locally.",
        "In Dashboard: Enhanced the layout editing mode to include a visibility toggle (eye icon) on each widget's header, allowing individual widgets to be hidden or shown alongside the drag-and-drop functionality.",
        "In Dashboard: Fixed a bug in the Kitchen widget where a conflicting background listener was aggressively overwriting display logic; it now correctly shows recent meals if cooked within the last 3 days, or suggests a random recipe if it has been longer.",
        "In RecipeManagr: Fixed a critical synchronization issue where logging a cook only saved to the sub-history and failed to update the main recipe file's 'lastCooked' date, ensuring it now immediately syncs with the Dashboard Kitchen widget.",
        "In RecipeManagr: Resolved a CSS layout conflict with Tailwind's flexbox classes that caused the 'Add Recipe' and 'Timeline' tabs to incorrectly stack at the absolute bottom of the page instead of properly hiding the main recipe list.",
    ]
    },
    {
    version: "v11.12.0-alpha",
    date: "2026-02-19",
    changes: [
        "In TaskTrackr: Added subtask progress indicators to task cards, displaying a dynamic completion badge (e.g., 1/3) that turns green when all subtasks are finished.",
        "In TaskTrackr: Fixed an edge-clipping bug where the blue focus ring on the Quick Add input was being cut off by the main container.",
        "In TaskTrackr: Adjusted main application window padding so the side pane and task lists float properly above the OS desktop taskbar.",
        "In TaskTrackr: Implemented a negative margin layout fix to seamlessly integrate the app with the external SharedNav bar without leaving dead space."
    ]
    },
    {
    version: "v11.11.0-alpha",
    date: "2026-02-19",
    changes: [
        "In LightManagr: Implemented 'Live Polling' to automatically fetch and update light statuses every 1 second, ensuring the UI stays in sync with manual switch changes.",
        "In LightManagr: Added 'Fade / Sleep' functionality. Users can now set a specific duration (in minutes) to gradually transition lights to a target brightness and color.",
        "In LightManagr: Connected the application version number to the global changelog system."
    ]
    },
    {
    version: "v11.10.0-alpha",
    date: "2026-02-19",
    changes: [
        "In Lifeblogging Hub: Tightened the dashboard layout with reduced padding, smaller gaps, and compact cards to ensure all applications fit on a single screen without scrolling.",
        "In Lifeblogging Hub: Fixed the authentication screen layout to ensure the login card is perfectly centered vertically and horizontally within the viewport."
    ]
    },
    {
    version: "v11.9.0-alpha",
    date: "2026-02-19",
    changes: [
        "In RecipeManagr: Refactored the application layout to a fixed-height structure with a dedicated scrollable content area, ensuring the search bar and toolbars remain permanently sticky at the top.",
        "In RecipeManagr: Fixed a race condition in the routing logic, ensuring that deep links (hashed URLs) correctly open the specific recipe modal immediately upon page load.",
        "In RecipeManagr: Added a version number link to the top-right header that navigates directly to the global changelog."
    ]
    },
    {
    version: "v11.8.0-alpha",
    date: "2026-02-19",
    changes: [
        "In FoodTrackr: Implemented Sourdough feeding modes, allowing users to toggle between 'Exact (g)' for weighed measurements and 'Approx' for estimated entries.",
        "In FoodTrackr: Added a visual 'Grouped' badge and an expandable ingredient list to log entries, making it easy to identify items comprised of multiple ingredients from 'My Foods'.",
        "In FoodTrackr: Synchronized the initial app loading screen with the user's Dark/Light mode theme preference to provide a seamless visual experience from the first paint.",
    ]
    },
    {
    version: "v11.7.0-alpha",
    date: "2026-02-18",
    changes: [
        "In RecipeManagr: Overhauled the Shopping List logic to allow selecting individual ingredients directly from recipe details (without adding the full recipe) and added recipe source badges to list items.",
        "In RecipeManagr: Upgraded the Instruction Builder in the recipe editor to support reordering steps (move up/down) and inserting new steps between existing ones.",
        "In RecipeManagr: Fixed the Search Bar positioning to ensure it remains visible while scrolling, with specific logic to prevent it from obscuring the main navigation bar on Desktop.",
    ]
    },
    {
    version: "v11.6.0-alpha",
    date: "2026-02-18",
    changes: [
        "In TaskTrackr: Consolidated the authentication and data fetching logic to prevent double-loading on startup, resolving the 'double error' toast notifications.",
        "In TaskTrackr: Optimized the main content container padding using responsive modifiers to remove excessive vertical whitespace on Desktop while preserving Mobile navigation clearance.",
        "In TaskTrackr: Updated the application layout to use dynamic viewport height (dvh) correctly, fixing the top gap and layout shifting issues during browser zoom."
    ]
},
    {
    version: "v11.5.0-alpha",
    date: "2026-02-17",
    changes: [
        "In Lifeblogging Hub: Implemented an immediate authentication and theme check in the page head to prevent the 'white flash' and layout shift on initial load.",
        "In LightManagr: Updated the hub connection logic to handle offline states gracefully, preventing the UI from flashing empty by preserving cached data.",
        "In LightManagr: Added a 3-second timeout to local hub requests to prevent interface hanging during connection issues.",
        "In VidTrackr: Implemented a 'lazy load' mechanism for the Stremio button to ensure IMDb IDs are fetched before generating links, fixing broken deep links.",
        "In VidTrackr: Added external service links (Trakt, IMDb, TMDB, TVDB) to the Movie, Show, and Episode detail views.",
        "In VidTrackr: Fixed the grid layout on the Episode Details page to utilize the full screen width, removing the previous 2/3 width constraint."
    ]
    },
    {
    version: "v11.4.0-alpha",
    date: "2026-02-17",
    changes: [
        "In RecipeManagr: Relocated the search bar from the navigation menu to the main content area, making it larger and more accessible on mobile devices.",
        "In RecipeManagr: Implemented a sticky search header that remains pinned to the top of the screen while scrolling through the recipe list.",
    ]
    },
    {
    version: "v11.3.0-alpha",
    date: "2026-02-17",
    changes: [
        "In PlantTrackr: Added a full-screen photo viewer (lightbox). Clicking on plant thumbnails in the Garden, Dashboard lists, or Recent Activity now opens the image in full resolution.",
    ]
    },
    {
    version: "v11.2.0-alpha",
    date: "2026-02-16",
    changes: [
        "Fix GitHub Pages deployment path and CNAME location",     
    ]
    },
    {
    version: "v11.1.0-alpha",
    date: "2026-02-16",
    changes: [
        "GitHub pages re-direct fix.",     
    ]
    },
    {
    version: "v11.0.0-alpha",
    date: "2026-02-16",
    changes: [
        "In All: Migrated all web assets into a dedicated 'www' directory to implement a unified Capacitor-based project structure.",
        "In Android: Formally integrated the native Android project into the main repository, enabling single-source-of-truth version control for both the web app and native components.",
        "Mood Widget: Complete overhaul of the Android home screen widget with a new layout featuring dynamic background colors mapped to mood levels.",
        "Mood Widget: Added a manual synchronization button to the widget interface for instant data refreshing.",
        "Mood Widget: Implemented emoji mapping and 'Last Updated' timestamps for improved visual feedback on the home screen.",
        "Core: Enhanced the 'getLatestMood' Cloud Function to return dynamic hex color codes and implemented a 5-minute client-side caching strategy.",
        "Build System: Configured Android Gradle Plugin compatibility and corrected XML syntax errors to support modern Android Studio environments."
    ]
    },
    {
    version: "v10.75.0-alpha",
    date: "2026-02-16",
    changes: [
        "In Account: Updated the Project Credits section to include RouteTrackr, acknowledging Leaflet, OpenStreetMap, and Open-Meteo as core data providers.",
        "In Account: Added a dedicated privacy notice for PDF Tools, clarifying that all document processing occurs locally within the browser and no files are uploaded to the server.",
    ]
    },
    {
    version: "v10.74.0-alpha",
    date: "2026-02-16",
    changes: [
        "In LightManagr: Added support for Rooms & Groups, allowing users to control brightness and toggle power for entire rooms at once alongside individual lights.",
        "In LightManagr: Implemented live UI feedback for brightness sliders; the percentage value now updates instantly while dragging for a smoother experience.",
        "In Account: Added a dedicated Philips Hue integration section, enabling users to connect or disconnect their Hue Bridge directly via the cloud.",
    ]
    },
    {
    version: "v10.73.0-alpha",
    date: "2026-02-16",
    changes: [
        "In VehicleManagr: Added a 'Log as Cost' checkbox to the Inventory form, allowing users to instantly record the purchase price to their history log while saving the part.",
        "In VehicleManagr: Implemented smart category mapping for inventory purchases; items like 'Bulbs' or 'Wipers' are automatically logged as Consumables, while 'Tools' become Expenses.",
        "In VehicleManagr: Version number now displays correctly in the top-right hand side of the screen.",
    ]
    },
    {
    version: "v10.72.0-alpha",
    date: "2026-02-16",
    changes: [
        "In PlantTrackr: Added the ability to upload custom photos for plants, allowing users to replace default icons with real images.",
        "In PlantTrackr: Updated the Dashboard widgets (Thirsty, Hungry, Infirmary) and Recent Activity feed to display custom plant photos.",
        "In PlantTrackr: Fixed a critical bug where the 'Delete Plant' button was non-responsive; deleting a plant now works correctly.",
    ]
    },
    {
    version: "v10.71.0-alpha",
    date: "2026-02-16",
    changes: [
        "In TaskTrackr: Resolved a bug preventing the project sidebar from collapsing correctly on desktop devices.",
        "In TaskTrackr: Updated Data Source branding; TaskTrackr is now represented by a Blue Double-Tick, TickTick by an Orange Single-Tick, and Local tasks by a Green Hard Drive icon.",
        "In TaskTrackr: Updated icon.",

    ]
    },
    {
    version: "v10.70.0-alpha",
    date: "2026-02-16",
    changes: [
        "In Hub: Introduced 'LightManagr', a new application for controlling smart lights directly from the dashboard.",
        "In LightManagr: Features local network discovery and remote cloud connection for seamless control.",
        "In LightManagr: Includes a full dashboard to toggle all lights, adjust brightness, color (Hue), and temperature."
    ]
    },
    {
    version: "v10.69.0-alpha",
    date: "2026-02-15",
    changes: [
        "In Hub: Added 'RouteTrackr' to the main dashboard application grid.",
        "In Hub: Reorganized the dashboard layout into distinct categories: 'Daily & Tracking', 'Media', and 'Management' for better navigation.",
        "In Shared Nav: Added 'RouteTrackr' to the global navigation dropdown menu.",
        "In Shared Nav: Redesigned the Hub dropdown menu to separate primary applications from utilities.",
        "In Shared Nav: Compacted the 'Utilities' section in the dropdown into a streamlined row of icon-only buttons."
    ]
    },
    {
    version: "v10.68.0-alpha",
    date: "2026-02-15",
    changes: [
        "In Dashboard: Replaced the 'Account' button with a direct 'Hub' home button in the main header.",
        "In TaskTrackr: Implemented a full-screen 'Syncing Tasks' loading overlay with a bouncing icon to mask the initial data fetch.",
        "In MediManagr: Added a branded 'Opening Cabinet' full-screen loading sequence to prevent unstyled content flashes on startup."
    ]
    },
    {
    version: "v10.67.1-alpha",
    date: "2026-02-15",
    changes: [
        "In RouteTrackr: Bug fix.",
    ]
    },
    {
    version: "v10.67.0-alpha",
    date: "2026-02-15",
    changes: [
        "In RouteTrackr: Initial release of the RouteTrackr App.",
        "In RouteTrackr: Smart Routing Engine toggles seamlessly between 'Snap-to-Road' for precise turn-by-turn navigation and 'As-the-Crow-Flies' for off-grid plotting.",
        "In RouteTrackr: Interactive Elevation Analysis visualizes terrain with a dynamic grade chart that highlights the exact corresponding location on the map when hovered.",
        "In RouteTrackr: Amenity Radar scans the visible map area to instantly locate essential POIs like drinking water, restrooms, cafes, and fuel stations.",
        "In RouteTrackr: Live Weather Intelligence fetches real-time temperature, wind speed, and sky conditions for the route's starting location.",
        "In RouteTrackr: Turn-by-Turn Cue Sheet generates a detailed list of navigation maneuvers and distances for road-based routes.",
        "In RouteTrackr: Adaptive Pace Estimator calculates estimated completion times based on specific activity profiles including Hiking, Running, and Cycling.",
    ]
    },
    {
    version: "v10.66.0-alpha",
    date: "2026-02-14",
    changes: [
        "In Dashboard: Added new 'Pets' widget to track upcoming flea and worming treatments based on PetManagr schedules.",
        "In Dashboard: Upgraded 'Garden' widget to list specific thirsty plants and overdue watering tasks instead of a generic count.",
        "In Dashboard: Upgraded 'Inbox' widget to sync and display the top 3 active tasks from TickTick.",
        "In Dashboard: Upgraded 'Kitchen' widget to display the last cooked meal with images or offer a random recipe suggestion.",
        "In Dashboard: Enhanced 'VidTrackr' widget to include 1-10 rating badges and precise 'watched at' timestamps.",
        "In Dashboard: Enhanced 'PodTrackr' widget to display 5-star user ratings for the most recent listen.",
    ]
    },
    {
    version: "v10.65.0-alpha",
    date: "2026-02-14",
    changes: [
        "In Timestamp Converter: Integrated Firebase Authentication and Firestore to enable real-time cloud syncing across devices.",
        "In Timestamp Converter: Added 'Cloud Alarms' feature, allowing users to set and manage synchronized alarms.",
        "In Timestamp Converter: Added 'Cloud Timers', a shared countdown timer system that persists active states.",
        "In Timestamp Converter: Implemented 'Sync Stopwatch' which tracks the exact start time and timezone, ensuring continuity across sessions.",
        "In Timestamp Converter: Renamed Timestamp Converter to simply 'Time Tool' in preparation for future updates."
    ]
    },
    {
    version: "v10.64.0-alpha",
    date: "2026-02-14",
    changes: [
        "In Hub: Updated the descriptions of some apps.",
        "In Account: Updated the Data Export configuration to include previously missing applications: TaskTrackr, VehicleManagr, PlantTrackr, PetManagr, and Palette Generator.",
        "In Account: Expanded export definitions for VidTrackr (Notes, Custom Lists) and RecipeManagr (Recipe Books) to ensure comprehensive data backups."
    ]
    },
    {
    version: "v10.63.0-alpha",
    date: "2026-02-14",
    changes: [
        "In Text/Merge Generator: Enabled the description field in the template editor, allowing users to add custom notes to their templates.",
        "In Text/Merge Generator: Overhauled the main layout to use a fluid width (95%), removing wasted screen space on larger displays.",
        "In Text/Merge Generator: Widened the sidebar panels and optimized vertical height calculations to make better use of the available screen space."
    ]
    },
    {
    version: "v10.62.0-alpha",
    date: "2026-02-13",
    changes: [
        "In Account: Added 'Weather Location' settings to allow saving a fixed global location, including a new City Search tool.",
        "In Account: Added duration controls to allow setting temporary locations (e.g., 1h, 4h, 24h) that auto-expire.",
        "In Dashboard: Updated weather widget to prioritize saved account location, eliminating the need for repetitive browser permission prompts.",
        "In Dashboard: Implemented logic to automatically revert to default behavior once a temporary location expires."
    ]
    },
    {
    version: "v10.61.0-alpha",
    date: "2026-02-12",
    changes: [
        "In TaskTrackr: Enabled Markdown rendering in the Task Details side pane description using `marked.js`.",
    ]
    },
    {
    version: "v10.60.0-alpha",
    date: "2026-02-11",
    changes: [
        "In Hub: Added a direct 'Account' shortcut card to the Utilities grid for quick profile access.",
        "In Hub: Updated icon.",
        "In IconGenerator: Updated icon.",
        "In Shared Nav: Updated the navigation bar to include 'PetManagr' and refined the search input styling."
    ]
    },
    {
    version: "v10.59.0-alpha",
    date: "2026-02-11",
    changes: [
        "In HydrationTrackr: Added a fully customizable 'Quick Add' manager in Settings, allowing users to create, color-code, and delete personalized cup sizes.",
        "In HydrationTrackr: Implemented global Unit preferences, enabling seamless toggling between Milliliters (ml) and Fluid Ounces (oz) across the entire app.",
        "In HydrationTrackr: Added 'Day Reset' configuration, allowing late-night hydration logs (e.g. up to 04:00 AM) to count towards the previous day's goal.",
        "In HydrationTrackr: Added 'Week Start' preference (Monday, Sunday, Saturday) to correctly align the History charts and weekly totals.",
        "In HydrationTrackr: Enhanced the History tab with dynamic drink-type icons (Coffee, Tea, Water) and improved smart-date formatting.",
    ]
    },
    {
    version: "v10.58.0-alpha",
    date: "2026-02-11",
    changes: [
        "In Logger: Fixed a critical issue where Quick Log buttons bypassed data validation, allowing empty entries to be created; implemented strict input checking within the core logging function.",
        "In Logger: Standardized the 'Back to Hub' button styling to match the unified slate theme used across the Hub and other apps."
    ]
    },
    {
    version: "v10.57.0-alpha",
    date: "2026-02-11",
    changes: [
        "In Analyser: Implemented a global loading screen to prevent unstyled content flashes while Firebase initializes.",
        "In Analyser: Enhanced the Data Table to show a specific 'Fetching data...' spinner row while sources are loading, preventing the misleading 'No data' state.",
        "In Analyser: Fixed a critical bug in the Edit Modal where custom attribute fields remained disabled; all fields are now correctly editable."
    ]
    },
    {
    version: "v10.56.0-alpha",
    date: "2026-02-11",
    changes: [
        "In Hub: Overhauled the dashboard layout with a professional, sectioned grid design, separating 'Applications' and 'Utilities' for better organization.",
        "In Hub: Integrated the unified `SharedNav` system for consistent authentication handling and mobile navigation.",
        "In Hub: Optimized grid responsiveness to maximize screen real estate, reducing the need for scrolling on desktop devices."
    ]
    },
    {
    version: "v10.55.0-alpha",
    date: "2026-02-10",
    changes: [
        "In Account: Added a new 'Regional Preferences' section to the General tab for setting Locale, Date/Time formats, and First Day of Week.",
        "In Account: Restored 'pulse' animations for expired tokens or error states on Service integrations (Google Tasks, Trakt).",
    ]
    },
    {
    version: "v10.54.0-alpha",
    date: "2026-02-09",
    changes: [
        "In VidTrackr: Added a new 'Local Watchlist' feature.",
        "In VidTrackr: Implemented dedicated toggle buttons on detail pages to quickly add or remove items from both Trakt and Local watchlists.",
        "In VidTrackr: Improved the 'Add to List' modal to automatically check existing list membership and provide a 'Remove' option.",
    ]
    },
    {
    version: "v10.53.0-alpha",
    date: "2026-02-09",
    changes: [
        "In HydrationTrackr: Overhauled the History tab with new view selectors, allowing users to switch between Day, Week, Month, Year, and All Time modes.",
        "In HydrationTrackr: Implemented date navigation controls to easily browse through previous and next time periods.",
        "In HydrationTrackr: Added 'Total Intake' and 'Daily Average' summary cards that dynamically update based on the selected date range.",
        "In HydrationTrackr: Refined the History Chart logic to adapt axis labels to the specific view (e.g. showing hours for Day view vs. months for Year view)."
    ]
    },
    {
    version: "v10.52.0-alpha",
    date: "2026-02-09",
    changes: [
        "In FoodTrackr: Updated the Sourdough Tracker to support custom dates and times, allowing users to backdate feedings or record specific times.",
        "In FoodTrackr: Implemented full editing capabilities for Sourdough logs, enabling users to modify flour, water, starter amounts, and notes for historical entries.",
        "In FoodTrackr: Refined the search logic to prioritize API Numbers (Barcodes); numeric queries now bypass active filters (Brand/Country) to directly fetch the specific product.",
        "In FoodTrackr: Added a 'Cancel' action to the Sourdough log form to easily exit edit mode without saving changes."
    ]
    },
    {
    version: "v10.51.0-alpha",
    date: "2026-02-08",
    changes: [
        "In Account: Added a dedicated 'Credits' tab to the Settings interface, explicitly acknowledging all external libraries, APIs, and services powering the Lifeblogging ecosystem (e.g., Open Food Facts, Trakt, TickTick).",
    ]
    },
    {
    version: "v10.50.0-alpha",
    date: "2026-02-08",
    changes: [
        "In Logger: Enabled Firestore offline persistence, allowing users to view the calendar, historical logs, and daily plans without an internet connection.",
        "In Logger: Implemented a 'flaky connection' safety mechanism that automatically saves logs locally if the network request takes longer than 3 seconds.",
        "In Logger: Updated the Service Worker to explicitly cache critical external assets (Google Fonts, FontAwesome, Firebase SDKs) to prevent broken UI when offline.",
        "In Logger: Added a proactive UI warning to alert users if offline persistence cannot start because the app is open in multiple tabs.",
        "In Logger: Fixed a critical issue where the 'Log Data' button would freeze the application indefinitely on unstable networks.",
    ]
    },
    {
    version: "v10.49.0-alpha",
    date: "2026-02-08",
    changes: [
        "In PlantTrackr: Introduced a 'Dream Garden' Wishlist tab, allowing users to track desired plants with priority levels (High/Med/Low) and price estimates.",
        "In PlantTrackr: Implemented 'Promote to Garden' functionality, allowing one-click conversion of wishlist items into active plants with an automatic history log.",
        "In PlantTrackr: Fixed a bug in the Layout tab where the location dropdown would not trigger a canvas update when changed.",
        "In PlantTrackr: Refactored the layout rendering engine to resolve function conflicts between 'Move' and 'Draw' modes.",
    ]
    },
    {
    version: "v10.48.0-alpha",
    date: "2026-02-07",
    changes: [
        "In PlantTrackr: Introduced 'Layout Mode' (Birds-eye View), allowing users to visually drag and position plants on a specific location canvas.",
        "In PlantTrackr: Updated the 'Add Plant' logic to asutomatically create a 'Welcome home' history log entry and timestamp when a new plant is added.",
        "In PlantTrackr: Resolved a layout issue where modals were not centering correctly on the screen.",
        "In PodTrackr: Connected the navigation bar version display to the global changelog data, ensuring it always reflects the latest release."
    ]
    },
    {
    version: "v10.47.0-alpha",
    date: "2026-02-06",
    changes: [
        "In Account: Migrated the application to the unified `SharedNav` system, replacing the legacy manual header with the standard Hub navigation.",
        "In Account: Refactored the long scrolling layout into four distinct tabs: General, Services, Data, and Security for improved organization.",
        "In Account: Centralized third-party integrations (Trakt, Last.fm, Google Tasks, TickTick) into a dedicated 'Services' tab.",
        "In Account: Moved sensitive actions (Change Password/Email, Delete Account) to a protected 'Security' tab."
    ]
    },
    {
    version: "v10.46.0-alpha",
    date: "2026-02-06",
    changes: [
        "In VidTrackr: Overhauled the Rating slider CSS to improve mobile usability, increasing the touch target size significantly.",
        "In VidTrackr: Added visual tick marks (dots) to the rating slider track to clearly indicate the 1-10 scale intervals."
    ]
    },
    {
    version: "v10.45.0-alpha",
    date: "2026-02-06",
    changes: [
        "In PodTrackr: Redesigned the Episode Detail page to match the styling of VidTrackr episodes.",
        "In PodTrackr: Fixed a critical routing bug that caused URL hashes (deep links like #episode/123) to be overwritten during navigation.",
        "In PodTrackr: Updated browser icon."
    ]
    },
    {
    version: "v10.44.0-alpha",
    date: "2026-02-05",
    changes: [
        "In Dashboard: Added real-time weather data (temperature, condition icon, and text summary like 'Partly Cloudy') directly to the main header next to the date.",
        "In Dashboard: Implemented 'Smart Greeting' logic that automatically adjusts the welcome message (Good Morning/Afternoon/Evening/Late Night) based on the user's local time.",
        "In Dashboard: Refined the header layout to cleanly separate date, time, and weather information with visual dividers."
    ]
    },
    {
    version: "v10.43.0-alpha",
    date: "2026-02-05",
    changes: [
        "In VidTrackr: Updated the Episode Detail view to strictly prioritize episode screenshots, removing the automatic fallback to Show Fanart to ensure specific episode imagery is displayed.",
        "In VidTrackr: Implemented a 'smart retry' for episode images that attempts to fetch a specific screenshot if the initial load returns a placeholder, preventing 'No Image' states without reverting to generic show art.",
        "In VidTrackr: Overhauled the 'Custom Lists' detail view with a new rich header design displaying list description, item count, likes, and privacy status.",
        "In VidTrackr: Added a 'Create List' button directly to the main Library tab for easier list management.",
        "In VidTrackr: Added sorting functionality to Custom Lists, allowing users to order items by Rank, Date Added, Title, or Year.",
        "In VidTrackr: Added a 'Remove Item' button (trash icon) to individual cards in Custom Lists for quick content management.",
    ]
    },
    {
    version: "v10.42.0-alpha",
    date: "2026-02-04",
    changes: [
        "In FoodTrackr: Fixed critical mobile layout issues by enforcing viewport constraints to prevent horizontal scrolling.",
        "In FoodTrackr: Optimized the 'History' table for mobile by hiding non-essential columns and stacking date/time information vertically.",
        "In FoodTrackr: Converted the 'Log Food' sub-tabs (Search, Recent, etc.) into a responsive dropdown menu for better usability on small screens.",
        "In FoodTrackr: Reduced vertical scrolling by reducing the height of empty log sections and making them collapsible (accordion style).",
        "In FoodTrackr: Updated the Mobile Navigation bar to be strictly sticky to the screen width, preventing it from scrolling off-view on wide tables.",
        "In FoodTrackr: Set the Dashboard 'Detailed Breakdown' table to be hidden by default on mobile to save screen space."
    ]
    },
    {
    version: "v10.41.1-alpha",
    date: "2026-02-04",
    changes: [
        "In TaskTrackr: Fixed a critical mobile bug where pressing 'Enter' in the Quick Add input failed to submit tasks on certain Android/iOS keyboards.",
        "In TaskTrackr: Updated the Quick Add input logic to use `onkeyup` and added a `keyCode` fallback check to ensure reliable submission across all devices."
    ]
    },
    {
    version: "v10.41.0-alpha",
    date: "2026-02-04",
    changes: [
        "In WarrantyTrackr: Added file attachment support, allowing users to upload and save receipts or photos with their warranties.",
        "In WarrantyTrackr: Implemented a category filter dropdown to easily sort warranties by type (e.g., Electronics, Kitchen).",
    ]
    },
    {
    version: "v10.40.0-alpha",
    date: "2026-02-04",
    changes: [
        "In PetManagr: Migrated to the unified `SharedNav` system for consistent header, mobile navigation, and theme management.",
        "In PetManagr: Complete UI overhaul using Tailwind CSS, featuring refined stat cards, improved modals, and a cleaner dashboard layout.",
        "In PetManagr: Enhanced UX with sortable/filterable history tables and context-aware edit modals.",
        "In Hub: Added PetManagr to the main dashboard apps list and global navigation menu."
    ]
    },
    {
    version: "v10.39.0-alpha",
    date: "2026-02-03",
    changes: [
        "In VehicleManagr: Added new 'Inventory' tab for tracking trusted parts and purchase links.",
        "In VehicleManagr: Added detailed fields (Position & Model) for Light Bulb replacements in Consumables.",
        "In VehicleManagr: Updated History log to display specific bulb details.",
    ]
    },
    {
    version: "v10.38.1-alpha",
    date: "2026-02-02",
    changes: [
        "In LabelGenerator: Updated favicon.",
        "In FoodTrackr: Bug fix.",
    ]
    },
    {
    version: "v10.38.0-alpha",
    date: "2026-02-02",
    changes: [
        "In VidTrackr: Implemented 'Stale-While-Revalidate' caching strategy for instant dashboard loading with silent background updates.",
        "In VidTrackr: Added a visual 'Sync Status' indicator in the header (Cached/Syncing/Updated) to display real-time data states.",
        "In VidTrackr: Updated Service Worker configuration to fully cache VidTrackr application files (App Shell) for offline support.",
        "In VidTrackr: Refactored 'Up Next' and 'History' modules to decouple data fetching from rendering logic.",
    ]
    },
    {
  version: "v10.37.0-alpha",
  date: "2026-02-02",
  changes: [
    "In TaskTrackr: Converted the main task grid to a responsive Flexbox layout, allowing columns to stack vertically on screens narrower than 768px.",
    "In TaskTrackr: Implemented a collapsible 'Hamburger' navigation menu to replace the sidebar on mobile viewports.",
    "In TaskTrackr: Increased minimum touch target sizes to 44px for all primary action buttons (Complete, Edit, Delete).",
    "In TaskTrackr: Added a sticky Floating Action Button (FAB) for 'Add New Task' on mobile to improve accessibility.",
    "In TaskTrackr: Hidden non-essential columns (Created Date, Tags) on mobile views to eliminate horizontal scrolling.",
    "In TaskTrackr: Fixed modal overflow issues preventing the 'Save' button from being visible on smaller iOS screens."
  ]
    },
    {
    version: "v10.36.0-alpha",
    date: "2026-02-02",
    changes: [
        "In PlantTrackr: Added 'Hospital Mode' to isolate sick or quarantined plants in a dedicated 'Infirmary' dashboard section.",
        "In PlantTrackr: Implemented a 'Health Status' dropdown (Healthy, Sick, Quarantine) for better plant state management.",
        "In PlantTrackr: Added 'Custom Snooze' functionality allowing snoozes of 1, 2, 7, or custom days.",
        "In PlantTrackr: Fixed 'Winter Mode' logic to correctly apply a 1.5x multiplier to watering frequencies when enabled.",
        "In PlantTrackr: Updated 'Upcoming Tasks' to display snoozed plants that are scheduled to wake up within the next 7 days.",
        "In PlantTrackr: Added an 'Unsnooze' button to manually wake up plants and added history logging for all snooze/unsnooze actions."
    ]
    },
    {
    version: "v10.35.0-alpha",
    date: "2026-02-02",
    changes: [
        "In Converter: Added a new 'String Utilities' section to the converter hub.",
        "In Converter: Implemented a Binary Converter to translate text to binary strings and vice versa.",
        "In Converter: Added Base64, Hexadecimal, and URL Encode/Decode tools for quick string manipulation.",
        "In Converter: Added a 'Use Result' swap button to easily move output data back into the input field for chained conversions."
    ]
    },
    {
    version: "v10.34.0-alpha",
    date: "2026-02-01",
    changes: [
        "In FoodTrackr: Redesigned 'Today's Log' cards with a dedicated action button row, wrapping text for readability, and visual source icons (e.g., Restaurant, Home Cooked).",
        "In FoodTrackr: Updated the History tab to display source icons alongside food names, aligning the design with the Dashboard.",
        "In FoodTrackr: Improved Bulk Mode UX by showing a helpful toast notification when attempting to edit items, rather than silently disabling buttons.",
        "In FoodTrackr: Added `inputmode=\"decimal\"` to nutrient inputs to ensure the correct numeric keypad appears on mobile devices."
    ]
    },
    {
    version: "v10.33.0-alpha",
    date: "2026-01-30",
    changes: [
        "In VehicleManagr: Redesigned the login experience to be vertically and horizontally centered for better visual balance on initial load.",
        "In VehicleManagr: Implemented a brand-matched loading page with a pulsed vehicle icon and 'Fueling up...' status message to improve feedback during app initialization.",
    ]
    },
    {
    version: "v10.32.0-alpha",
    date: "2026-01-29",
    changes: [
        "In MediManagr: Expanded the Grooming tab to include tracking for 'Beard', 'Ears', and 'Shower', featuring 'Log Now' buttons and history tracking.",
        "In MediManagr: Added a 'Grooming Status' widget to the Dashboard, displaying a 'Days Since' counter for all grooming activities (Hair, Nails, Beard, Ears, Shower).",
    ]
    },
    {
    version: "v10.31.0-alpha",
    date: "2026-01-29",
    changes: [
        "In FoodTrackr: Eliminated the initial 'content flash' on load by implementing a dedicated loading screen and ensuring main application containers remain hidden until authentication is verified.",
        "In FoodTrackr: Corrected the default date logic in Bulk Manage mode to automatically default to 'Yesterday' instead of 'Tomorrow' for easier retroactive logging.",
        "In FoodTrackr: Added a real-time status indicator during food searches to display live progress (e.g., 'Contacting API...', 'Processing results...') to the user.",
        "In FoodTrackr: Implemented aggressive search caching to store API results, allowing previously searched terms to load instantly without re-fetching network data.",
        "In FoodTrackr: Improved the 'Selected Product' card by adding an explicit 'View Full Details' button, making it easier to re-open the product modal after selection.",
        "In FoodTrackr: Introduced a 'Recent Searches' dropdown menu that saves search history to local storage, allowing for quick access to previous queries."
    ]
    },
    {
    version: "v10.30.0-alpha",
    date: "2026-01-29",
    changes: [
        "In VidTrackr: Optimized the Progress Page loading speed by replacing slow sequential fetching with a batched parallel strategy (fetching 3 shows at a time) to prevent rate-limiting.",
        "In VidTrackr: Improved image handling on Episode Detail pages to automatically fall back to high-quality Show Fanart when specific episode screenshots are missing.",
        "In VidTrackr: Enhanced Watch Status badges by adding a distinct 'Full Watch' indicator for single plays and dynamic 'Rewatch' counters to better track repeat viewings."
    ]
    },
    {
    version: "v10.29.0-alpha",
    date: "2026-01-29",
    changes: [
        "In TaskTrackr: Overhauled the main layout for higher density, featuring a unified 'Command Bar' that merges Quick Add and View Controls to save vertical space.",
        "In TaskTrackr: Integrated the Task Count and Sync Status indicators directly into the Sidebar header to declutter the interface.",
    ]
    },
    {
    version: "v10.28.0-alpha",
    date: "2026-01-29",
    changes: [
        "In VidTrackr: Added 'Skip / Filler' functionality, allowing users to mark episodes as skipped to remove them from 'Up Next' while visually tagging them as ignored.",
        "In VidTrackr: Introduced 'Rewatch' tracking to identify and badge 2nd, 3rd, and subsequent viewings of episodes.",
        "In VidTrackr: Improved image handling to automatically fall back to Show Art when specific episode screenshots are missing.",
        "In VidTrackr: Implemented intelligent API throttling and sequential fetching to prevent rate-limiting (CORS) errors on the Progress and History tabs."
    ]
    },
    {
    version: "v10.27.0-alpha",
    date: "2026-01-28",
    changes: [
        "In FoodTrackr: Updated 'Quick Star' functionality to search results, allowing users to instantly toggle favourites.",
        "In PDF Tools: Implemented a 'Continue Editing' workflow, allowing users to pass a processed file directly to another tool without downloading and re-uploading.",
    ]
    },
    {
    version: "v10.26.0-alpha",
    date: "2026-01-27",
    changes: [
        "In Analyser: Fixed the 'Filter, Sort & Search' accordion functionality by restructuring HTML to ensure inputs are inside the collapsible container.",
        "In Analyser: Removed unnecessary top body padding to eliminate the gap above the navigation bar.",
        "In Analyser: Modernized UI components by replacing legacy fieldsets with card styling and updating stats boxes with gradients.",
    ]
    },
    {
    version: "v10.25.0-alpha",
    date: "2026-01-27",
    changes: [
        "In PodTrackr: Redesigned Dashboard to match the 'VidTrackr' aesthetic with a vibrant gradient banner and background iconography.",
        "In PodTrackr: Added personalized 'Welcome Back' greeting integrated with user profile settings.",
        "In PodTrackr: Implemented 'Quick Stats' overlay displaying total podcasts, episodes listened, and total hours.",
    ]
    },
    {
    version: "v10.24.0-alpha",
    date: "2026-01-26",
    changes: [
        "In TaskTrackr: Migrated navigation to the unified 'SharedNav' system for consistent Hub styling and behavior.",
        "In PDF Tools: Bug fix.",
    ]
    },
    {
    version: "v10.23.0-alpha",
    date: "2026-01-26",
    changes: [
        "In Palette Generator: Added 'Reverse Colour Search' to Saved Palettes, allowing users to filter by visual color match, Hex code, RGB values, or Tailwind names.",
        "In Palette Generator: Implemented 'Reverse Tailwind Search'; users can now type names like 'green-600' into the Base Color input or Search bar to instantly retrieve the corresponding Hex code.",
    ]
    },
    {
    version: "v10.22.0-alpha",
    date: "2026-01-26",
    changes: [
        "In PlantTrackr: Added an 'Upcoming Tasks' dashboard widget to forecast watering and feeding needs for the next 7 days.",
        "In PlantTrackr: Introduced 'Winter Mode' in settings, a global toggle that automatically extends watering schedules by 50% during colder months.",
        "In PlantTrackr: Added 'Light Condition' (Low/Medium/High) and 'Position Details' fields to track specific sun exposure and placement for each plant.",
        "In FoodTrackr: Implemented drag-and-drop functionality for Bulk Manage mode, allowing multiple selected items to be moved between sections simultaneously.",
        "In Text/Merge Generator: Updated the template loader to automatically sort and select the latest version by default when opening a template."
    ]
    },
    {
    version: "v10.21.0-alpha",
    date: "2026-01-25",
    changes: [
        "In PlantTrackr: Initial release of the application fully integrated into the Lifeblogging ecosystem.",
        "In PlantTrackr: Implemented `AppNavigation` (SharedNav) for standardized authentication, sidebar navigation, and mobile bottom-tabs.",
        "In PlantTrackr: Added bi-directional Dark Mode synchronization to read/write theme settings to Firestore in real-time.",
        "In PlantTrackr: Standardized CSS variables (bg, card, primary) to fix desktop layout visibility and ensure consistent theming with VidTrackr/Analyser.",
        "In PlantTrackr: Added dashboard widgets for 'Thirsty Plants' and 'Needs Fertilizer' with quick-action logging buttons."
    ]
    },
    {
    version: "v10.20.0-alpha",
    date: "2026-01-25",
    changes: [
        "In IconGenerator: Added transparency support to color pickers, allowing for transparent backgrounds, icons, and borders."
    ]
    },
    {
    version: "v10.19.0-alpha",
    date: "2026-01-25",
    changes: [
        "In VidTrackr: Fixed navigation buttons on touch devices (iPad) to ensure they are visible and clickable without hovering.",
        "In VidTrackr: Updated navigation logic to automatically jump to the next season (e.g., S1 finale to S2E1) when clicking next.",
        "In Dashboard: Replaced text links in card headers with icons (e.g., HydrationTrackr -> Droplet Icon) for a cleaner layout.",
        "In Dashboard: Added a Sourdough Widget to display starter age and last feeding status directly on the dashboard.",
    ]
    },
    {
    version: "v10.18.0-alpha",
    date: "2026-01-25",
    changes: [
        "In FoodTrackr: Added Sourdough Tracker feature to log feedings, calculate hydration %, and track starter health/activity.",
        "In FoodTrackr: Added Starter Stats to track starter age and set a specific birthday.",
        "In FoodTrackr: Updated the Search Bar to a compact, inline layout to save vertical space.",
        "In FoodTrackr: Converted Bulk Actions to a sticky bottom bar that slides up, improving usability on mobile.",
        "In FoodTrackr: Moved Toast Notifications to the bottom of the screen to prevent overlapping with top navigation.",
    ]
    },
    {
    version: "v10.17.0-alpha",
    date: "2026-01-23",
    changes: [
        "In VehicleManagr: Migrated navigation to the unified 'SharedNav' system for consistent Hub styling and behavior.",
        "In VehicleManagr: Updated color palette to match the Hub's Slate theme (Zinc buttons, Slate backgrounds) and standardized Dark Mode implementation.",
    ]
    },
    {
    version: "v10.16.0-alpha",
    date: "2026-01-22",
    changes: [
        "In IconGenerator: Added 'Text & Emoji Mode' to support text-based avatars and emojis with multiple font options.",
        "In IconGenerator: Implemented 'Pattern Overlays' (Polka Dots, Diagonal Lines, Grid) to add texture to backgrounds.",
        "In IconGenerator: Added SVG export functionality for scalable icon downloads.",
        "In IconGenerator: Added advanced controls for Gradient Angle, Gradient Type (Linear/Radial), Icon Rotation, and Offsets.",
        "In IconGenerator: Added new visual effects including Icon Drop Shadow, Opacity, and extended Border Styles (Dashed, Dotted, Double)."
    ]
    },
    {
    version: "v10.15.0-alpha",
    date: "2026-01-22",
    changes: [
        "In PDF Tools: Changed the default active tool to 'Organise' instead of 'Unlock' for faster access to page management features."
    ]
    },
    {
    version: "v10.14.0-alpha",
    date: "2026-01-21",
    changes: [
        "In Analyser: Refactored the entire application interface into a tabbed layout (Insights, Data Editor, Settings) and integrated the unified `AppNavigation` system.",
    ]
    },
    {
    version: "v10.13.0-alpha",
    date: "2026-01-21",
    changes: [
        "In SharedNav: Added support for an `onThemeChange` callback, enabling apps to execute custom logic (like saving to Firestore) when the theme is toggled.",
        "In WarrantyTrackr: Replaced the legacy header and sidebar with the unified `SharedNav` system, including user authentication state synchronization.",
        "In WarrantyTrackr: Connected dashboard statistic counters to live data and restored the 'Sort By' dropdown which was missing after the navigation migration.",
        "In VehicleManagr: Updated icon in App, Dashboard, and Shared Nav menu to car-tunnel."
    ]
    },
    {
    version: "v10.12.0-alpha",
    date: "2026-01-21",
    changes: [
        "In TaskTrackr: Implemented a fully collapsible left navigation sidebar with persistent state, allowing users to toggle between expanded and compact icon-only modes.",
        "In TaskTrackr: Fixed a UI bug causing a massive vertical gap to appear below the task title when opening the details pane by optimizing the height calculation timing.",
        "In TaskTrackr: Added dedicated 'Copy Title' and 'Copy Description' buttons to the task details action bar for quick clipboard access.",
    ]
    },
    {
    version: "v10.11.1-alpha",
    date: "2026-01-21",
    changes: [
        "In FoodTrackr: Search bug fix.",
    ]
    },
    {
    version: "v10.11.0-alpha",
    date: "2026-01-20",
    changes: [
        "In RecipeManagr: Migrated the application to the unified `shared-nav` system, replacing the legacy hardcoded header and mobile navigation bar.",
        "In RecipeManagr: Relocated the 'Options' menu (cog icon) to the Filter & Sort section to maintain accessibility after removing the custom header.",
        "In RecipeManagr: Integrated the search functionality directly into the SharedNav bar, updating filtering logic to listen to the new global input.",
    ]
    },
    {
    version: "v10.10.0-alpha",
    date: "2026-01-20",
    changes: [
        "In PodTrackr: Migrated the entire application header and navigation to the unified 'shared-nav' system, replacing the manual HTML/CSS implementation.",
    ]
    },
    {
    version: "v10.9.0-alpha",
    date: "2026-01-20",
    changes: [
        "In FoodTrackr: Introduced Goal Tracking to the Dashboard. Users can now set custom daily targets for Calories, Protein, Carbs, and Fat via a new 'Edit Goals' modal.",
        "In FoodTrackr: Updated Dashboard summary cards with visual progress bars that track consumption against goals, automatically turning red when limits are exceeded.",
        "In FoodTrackr: Overhauled the History Table with a unified toolbar combining search and date filtering, plus a new 'Clear Filters' button.",
        "In FoodTrackr: Added 3-state sorting (Desc/Asc/Default) to all history table columns including Date, Name, and Nutrients.",
        "In FoodTrackr: Implemented a sticky footer in the History view that calculates live totals for Calories and Macros based on the currently filtered results."
    ]
    },
    {
    version: "v10.8.0-alpha",
    date: "2026-01-20",
    changes: [
        "New App: Released 'IconGenerator', a standalone designer for creating, styling, and exporting custom icons directly within the Hub.",
        "In IconGenerator: Added multi-library support for FontAwesome 6, Phosphor, Bootstrap Icons, Remix Icons, and Boxicons.",
        "In IconGenerator: Added a 'Reverse Search' import tool that parses pasted HTML, CSS, or SVG code to auto-configure the designer.",
        "In IconGenerator: Enabled multiple export modes including HTML, CSS (Base64), SVG Favicon tags, and high-res PNG downloads."
    ]
    },
    {
    version: "v10.7.0-alpha",
    date: "2026-01-20",
    changes: [
        "In VidTrackr: Fixed critical API 405 errors and 'undefined' routing crashes by implementing null-checks in `createCardHtml`, `handleRoute`, and `loadUpNext`.",
        "In VidTrackr: Resolved a navigation conflict that caused deep links (e.g., Movie Details) to flicker or reset to the dashboard by updating the `tab-changed` event listener logic.",
        "In VidTrackr: Restored the 'Friends Recently Watched' feed using a new manual fetching workaround and repositioned the section to appear below 'Airing This Week'.",
    ]
    },
    {
    version: "v10.6.1-alpha",
    date: "2026-01-20",
    changes: [
        "In FoodTrackr: Restored functionality to the Dashboard navigation buttons (Back, Next, Today) which were previously unresponsive due to the script initialization failure."
    ]
    },
    {
    version: "v10.6.0-alpha",
    date: "2026-01-19",
    changes: [
        "In MediManagr: Migrated the application to the unified `shared-nav` system, replacing the legacy hardcoded header and mobile navigation bar.",
        "In MediManagr: Updated the dark mode implementation to use the standard `.dark` class strategy, ensuring compatibility with the SharedNav theme toggle.",
        "In MediManagr: Overhauled the 'Record Doses' mobile layout, switching from a horizontal scroll to a vertical 'Agenda View' for better usability on small screens.",
        "In MediManagr: Redesigned the 'History' tab on mobile to use a compact vertical stack, hiding empty days and headers to maximize screen efficiency."
    ]
    },
    {
    version: "v10.5.0-alpha",
    date: "2026-01-19",
    changes: [
        "In LabelGenerator: Enabled full manual editing capabilities, allowing users to type text or paste images directly into any label on the grid, overriding the default template.",
        "In LabelGenerator: Added interactive on-label controls to 'Deselect' specific labels or 'Clear' manual overrides individually.",
        "In LabelGenerator: Improved text editing UX by isolating content layers to prevent UI controls from interfering with typing or cursor focus.",
        "In LabelGenerator: Added a 'Clear Manual Edits' button to the Print tab to globally reset all manual changes."
    ]
    },
    {
    version: "v10.4.0-alpha",
    date: "2026-01-19",
    changes: [
        "In Text/Merge Generator: Migrated to use the new SharedNav system for consistent styling and mobile menu support.",
        "In Text/Merge Generator: Re-added 'Duplicate as New' and 'Edit Master Template' quick action buttons to the workspace header.",
        "In Text/Merge Generator: Added a mobile sidebar toggle to easily show/hide the template list on smaller screens.",
        "In Text/Merge Generator: Fixed bugs related to the sync status indicator and theme initialization."
    ]
    },
    {
    "version": "v10.3.0-alpha",
    "date": "2026-01-19",
    "changes": [
        "In FoodTrackr: Migrated the entire application to use the unified 'shared-nav' system, replacing the legacy hardcoded header and mobile navigation bar.",
        "In FoodTrackr: Updated dark mode implementation to use the Tailwind 'class' strategy (:root.dark), ensuring consistent theming with the new navigation.",
        "In Shared Nav: Added vertical spacing (margin-bottom) to the sticky header on desktop screens to better separate navigation from app content."
    ]
    },
    {
    version: "v10.2.0-alpha",
    date: "2026-01-18",
    changes: [
        "In MediManagr: Added a new 'Grooming' tab to track haircuts and nail trims, featuring 'Log Now' buttons and a history view.",
        "In MediManagr: Introduced an 'Eye Health' section within the Lenses tab to track the last full eye exam and contact lens check, complete with due date reminders."
    ]
    },
    {
    version: "v10.1.0-alpha",
    date: "2026-01-18",
    changes: [
        "In HydrationTrackr: Migrated to the new `shared-nav.js` system, standardizing the header, 'Hub' dropdown, and mobile navigation bar.",
        "In HydrationTrackr: Updated the Dark Mode implementation to use the standard `.dark` class, ensuring consistent theming with the rest of the ecosystem.",
    ]
    },
    {
    version: "v10.0.1-alpha",
    date: "2026-01-18",
    changes: [
        "In PodTrackr: Updated icon to match the new SharedNav dropdown menu.",
        "In RecipeManagr: Updated icon to match the new SharedNav dropdown menu."
    ]
    },
    {
    version: "v10.0.0-alpha",
    date: "2026-01-18",
    changes: [
        "Global: Introduced `shared-nav.js`, a unified navigation component that standardizes the header, tabs, and mobile menu across all apps.",
        "Global: Implemented a 'Hub' dropdown with hover-activation (desktop) to allow quick switching between apps.",
        "Global: Upgraded the UI with Glassmorphism (backdrop blur) and injected custom 'thin' scrollbar styling globally.",
        "Global: Replaced the static email text with a circular User Avatar (initials) and added a 'Current App' indicator to the Hub drawdown.",
        "Global: Enhanced the Dark/Light mode toggle with a 360° spin animation and state persistence.",
        "In VidTrackr: Migrated to the new SharedNav system while dynamically preserving the Search Bar and Watch Status indicator.",    ]
    },
    {
    version: "v9.149.0-alpha",
    date: "2026-01-17",
    changes: [
        "In VidTrackr: Replaced the dashboard icon with a bold 'border-all' icon to match the style of PodTrackr.",
        "In VidTrackr: Enhanced Person profiles to display the number of episodes an actor has appeared in within their credits list.",
        "In VidTrackr: Upgraded the Seasons view to include visual progress bars and watched counts for each season.",
        "In VidTrackr: Made the show title clickable in the episode detail header for quick navigation to the show page.",
        "In VidTrackr: Separated the season/episode badge to make the Season number clickable, linking directly to that season's view.",
        "In VidTrackr: Implemented spoiler protection that automatically blurs the overview text for unwatched episodes.",
        "In VidTrackr: Added a 'Friends Activity Feed' to the dashboard, displaying the recent watching habits of Trakt mutuals."
    ]
    },
    {
    version: "v9.148.0-alpha",
    date: "2026-01-17",
    changes: [
        "In TaskTrackr: Implemented full Create and Edit functionality for Google Tasks, allowing users to add or modify tasks directly via the Google API.",
        "In TaskTrackr: Added 'Google Tasks' as a specific option in the 'Save Location' dropdown, enabling explicit task assignment.",
        "In TaskTrackr: Implemented automatic data mirroring for Google Tasks; all Google items are now strictly backed up to Firebase for permanent records.",
        "In TaskTrackr: Enabled Side Pane quick-editing for Google Tasks, allowing title and description updates to sync immediately."
    ]
    },
    {
    version: "v9.147.0-alpha",
    date: "2026-01-17",
    changes: [
        "In FoodTrackr: Fixed a critical bug where clicking items in 'Recent', 'Frequent', or 'My Foods' lists would fail to load the item.",
        "In FoodTrackr: Updated search results to open a detailed product modal upon click, preventing accidental immediate selection.",
        "In FoodTrackr: Added a visual 'No Serving' warning badge directly to search result cards to quickly identify incomplete data.",
        "In FoodTrackr: Enhanced the Product Details modal to display a 'More Information Recommended' warning if key data (Serving Size, Macros, Fiber, Salt) is missing.",
        "In FoodTrackr: Improved modal usability by allowing the background overlay to be clicked to close the window."
    ]
    },
    {
    version: "v9.146.0-alpha",
    date: "2026-01-17",
    changes: [
        "In VehicleManagr: Added 'Direct Debit' / 'Auto-Renew' scheduling checkboxes and specific Cost input fields for Road Tax and Insurance in the Virtual Glovebox.",
        "In VehicleManagr: Updated Dashboard Compliance cards to display a blue 'Scheduled' status instead of expiry warnings when items are set to auto-renew.",
        "In VehicleManagr: Implemented 'Virtual' pending history entries that automatically appear for future scheduled payments based on Glovebox dates and costs.",
        "In VehicleManagr: Added 'Direct Debit' as a selectable payment method for Expenses, and added a visual 'DD' badge to relevant history rows."
    ]
    },
    {
    version: "v9.145.0-alpha",
    date: "2026-01-16",
    changes: [
        "In FoodTrackr: Fixed critical layout bug where History and Foods/Meals tabs were rendering empty or hidden due to a premature closing div in the Entry Form section.",
        "In FoodTrackr: Fixed Search Bar visibility: The search interface now correctly hides when switching to Frequent, Recent, or My Meals sub-tabs.",
    ]
    },
    {
    version: "v9.144.0-alpha",
    date: "2026-01-16",
    changes: [
        "In Text/Merge Generator: Overhauled 'Manage' tab layout: Implemented a responsive split-pane design with a collapsible sidebar and toggleable live preview for better editing screen UX.",
        "In Text/Merge Generator: Overhauled 'Use' tab layout: Replaced accordion steps with a modern split-pane workspace, featuring a searchable sidebar list and instant template selection.",
        "In Text/Merge Generator: Implemented Real-Time Preview: Removed the 'Generate' button in the Use tab; templates now update instantly as fields are modified.",
        "In Text/Merge Generator: Enhanced Placeholder System: Fixed missing pronouns, updated placeholder tags to be compact and draggable, and moved the toolbar to full-width above the editor.",
        "In Text/Merge Generator: UI Improvements: Added 'Target Audience' and 'Purpose' metadata badges to both the Template Header and the Sidebar list for easier identification.",
        "In Text/Merge Generator: Refined Navigation: Added pill-style folder filtering and consolidated the Pronoun/Time/Version controls into a unified toolbar."
    ]
    },
    {
    version: "v9.143.0-alpha",
    date: "2026-01-16",
    changes: [
        "In PDF Tools: Fixed the 'Re-create Scanned Book' tool which was outputting blank pages; implemented logic to correctly copy, split landscape pages into two portrait pages, and re-order them from booklet format (e.g., 20-1) to linear order.",
        "In PDF Tools: Implemented the previously missing 'Flatten PDF' functionality to merge form fields and annotations into the document content.",
        "In PDF Tools: Implemented the 'PDF to Images' tool, allowing users to render and download PDF pages as high-quality images using PDF.js.",
        "In PDFTools: Refined the 'ADF Tablet to Booklet Scan Fixer' to specifically rotate every second page by 180 degrees to correct common ADF scanning errors."
    ]
    },
    {
    version: "v9.142.0-alpha",
    date: "2026-01-15",
    changes: [
        "In MediManagr: Fixed a crash when saving edited doses by updating the tab detection logic to check the `tab-content-history` container instead of the deprecated `.tab-button` class.",
    ]
    },
    {
    version: "v9.141.0-alpha",
    date: "2026-01-15",
    changes: [
        "In FoodTrackr: Added 'Bulk Manage' mode to the Dashboard, enabling multi-select for moving or copying log entries to different dates.",
    ]
    },
    {
    version: "v9.140.0-alpha",
    date: "2026-01-14",
    changes: [
        "In VehicleManagr: Replaced Miles Per Gallon (MPG) with Miles Per Litre (MPL) as the primary efficiency metric across the Dashboard, charts, and statistics.",
        "In VehicleManagr: Updated the 'Quick Fuel Mode' interface to include dedicated Date and Time selectors, defaulting to 'Now' for instant logging while allowing manual adjustments.",
        "In VehicleManagr: Updated the Virtual Glovebox settings to define Tank Size in Litres (L) instead of Gallons, ensuring accurate Real Range projections."
    ]
    },
    {
    version: "v9.139.0-alpha",
    date: "2026-01-14",
    changes: [
        "In VehicleManagr: Introduced 'Quick Fuel Mode', a streamlined, full-screen interface designed for rapid logging at the pump with large, touch-friendly inputs.",
    ]
    },
    {
    version: "v9.138.0-alpha",
    date: "2026-01-12",
    changes: [
        "In FoodTrackr: Replaced the manual 'Origin' text filter with a dropdown selector containing common countries for easier filtering.",
        "In FoodTrackr: Implemented local storage persistence for search filters, ensuring Brand and Origin preferences are remembered between sessions.",
        "In FoodTrackr: Updated the logging form to respect the currently viewed Dashboard date, defaulting new entries to the active day (e.g., Yesterday) instead of always resetting to 'Now'."
    ]
    },
    {
    version: "v9.137.0-alpha",
    date: "2026-01-12",
    changes: [
        "In VidTrackr: Replaced the compact hover rating menu with a large, touch-friendly 1x10 full-screen modal for easier quick logging.",
        "In VidTrackr: Fixed a UI bug where toast notifications would stack on top of each other; they now list vertically in a dedicated container.",
    ]
    },
    {
    version: "v9.136.0-alpha",
    date: "2026-01-11",
    changes: [
        "In VehicleManagr: Overhauled Dashboard layout for better hierarchy and introduced a new 'Miles Driven' ownership statistic.",
        "In VehicleManagr: Implemented 'Include Purchase Cost' toggle, dynamically updating Total Cost, Daily Cost, and Monthly Spending charts to reflect vehicle acquisition price.",
        "In VehicleManagr: Updated 'Projected Annual Mileage' logic to calculate based on total ownership duration rather than just the logging window.",
    ]
    },
    {
    version: "v9.135.0-alpha",
    date: "2026-01-11",
    changes: [
        "In Hub: Added SEO metadata to drive traffic increases.",
        "In RecipeManagr: Introduced 'Cook Mode', a distraction-free step-by-step cooking interface featuring wake lock, integrated text-to-timers, and step navigation previews.",
        "In RecipeManagr: Implemented 'Smart Ingredients' in Cook Mode, utilizing a sidebar (desktop) or slide-up drawer (mobile) to automatically highlight and cross off items mentioned in the active step.",
        "In RecipeManagr: Fixed critical navigation bugs and ensured portion scaling and unit conversions correctly synchronize from the details view to Cook Mode."
    ]
    },
    {
    version: "v9.134.0-alpha",
    date: "2026-01-11",
    changes: [
        "In Dashboard: Enhanced the MediManagr widget to display dosage information and up to two tags (e.g., 'Take with food') for each scheduled medication.",
        "In Dashboard: Added a 'Latest Logs' section to the MediManagr widget, showing the two most recent history entries with timestamps for quick reference.",
    ]
    },
    {
    version: "v9.133.0-alpha",
    date: "2026-01-10",
    changes: [
        "In MediManagr: Overhauled the UI with a new Pink (#db2777) color scheme and adopted the 'VidTrackr' layout style, featuring a sticky desktop header and a fixed bottom navigation bar for mobile.",
        "In MediManagr: Refactored CSS structure by renaming the main container to '.app-wrapper' and removing conflicting visibility classes to fix layout alignment and navigation display issues.",
    ]
    },
    {
    version: "v9.132.0-alpha",
    date: "2026-01-10",
    changes: [
        "In TaskTrackr: Fixed a bug where the Google Token expiration check was unreachable, and added a 'Reconnect' button to the error toast for seamless, in-place session renewal.",
        "In Logger: Replaced the strict duplicate entry prevention with a confirmation dialog, allowing users to override the check and log duplicate data if desired."
    ]
    },
    {
    version: "v9.131.0-alpha",
    date: "2026-01-10",
    changes: [
        "In TaskTrackr: Streamlined the project sidebar by moving the 'Data Sources' toggles and 'Disconnect' button into a dedicated 'Connections' modal.",
        "In Hub: Implemented a Service Health Monitor that automatically checks for expired tokens or connection errors (Google Tasks, Trakt) and displays a notification badge on the Account button.",
        "In Account: Added full Google Tasks integration controls, allowing users to Connect and Disconnect directly from settings.",
        "In Account: Implemented smart re-authentication logic that flags Google tokens older than 55 minutes or error states, transforming the button into a 'Reconnect' action.",
        "In Account: Updated the Google sign-in flow to force the 'Select Account' prompt, ensuring a fresh token is retrieved during re-authentication."
    ]
    },
    {
    version: "v9.130.0-alpha",
    date: "2026-01-10",
    changes: [
        "In VehicleManagr: Added 'Driver' and 'Volume Estimated' fields to the fuel logging form for better record-keeping.",
        "In VehicleManagr: Split the single date-time input into separate Date and Time fields across all logging sections, making the time selection optional.",
        "In VehicleManagr: Implemented a 'Standard Price' comparison tool that automatically detects and flags 'Loyalty Used' if the calculated price per unit is lower than the standard market rate.",
        "In VehicleManagr: Enhanced the History tab to display fuel volume and unit cost details, and fixed a visual bug where empty odometer readings appeared as 'NaNmi'."
    ]
    },
    {
    version: "v9.129.0-alpha",
    date: "2026-01-09",
    changes: [
        "In FoodTrackr: Added a new 'Recent' sub-tab to the 'Log Food' section, giving users quick access to their 20 most recently logged items.",
        "In FoodTrackr: Implemented a search bar in the History tab, allowing users to filter past logs by food name, brand, or restaurant."
    ]
    },
    {
    version: "v9.128.0-alpha",
    date: "2026-01-09",
    changes: [
        "In Logger: Implemented a duplicate detection system to prevent adding identical entries (same attribute and value) within a 5-minute window.",
    ]
    },
    {
    version: "v9.127.0-alpha",
    date: "2026-01-09",
    changes: [
        "In TaskTrackr: Integrated Google Tasks API to allow read-only tasks alongside TickTick and Local tasks.",
        "In TaskTrackr: Added a 'Connections' modal to manage Google and TickTick authentications independently.",
        "In TaskTrackr: Implemented sidebar 'Data Source' toggles to filter the view by 'Google', 'TickTick', or 'TaskTrackr'.",
        "In TaskTrackr: Added distinct source badges to task cards with specific branding (Google Blue, TaskTrackr Green, TickTick Purple).",
        "In TaskTrackr: Added a 'Disconnect / Reset' button to the sidebar for full session clearing and logout.",
    ]
    },
    {
    version: "v9.126.0-alpha",
    date: "2026-01-08",
    changes: [
        "In Dashboard: Added a new 'Warranties' widget to display the top 5 soonest expiring or lifetime warranties from WarrantyTrackr.",
        "In Dashboard: Added a new 'Garage' widget to show upcoming vehicle events (MOT, Tax, Insurance) from VehicleManagr.",
    ]
    },
    {
    version: "v9.125.0-alpha",
    date: "2026-01-08",
    changes: [
        "In Hub: Reordered application shortcuts for better workflow. The new order is: Dashboard, TaskTrackr, Analyser, Logger, MediManagr, FoodTrackr, HydrationTrackr, VidTrackr, PodTrackr, RecipeManagr, VehicleManagr, WarrantyTrackr.",
        "In Analyser: Removed the 'Account & Data' menu from the navigation bar.",
        "In Analyser: Added a dedicated 'Import / Export' dropdown menu in the top right for quick data management.",
        "In Analyser: Removed user profile details (User ID, Member Since) and Sign Out controls; these are now centralized on the Account page.",
        "In Account: Added a 'Member Since' display below the user email to show account creation date.",
    ]
    },
    {
    version: "v9.124.0-alpha",
    date: "2026-01-07",
    changes: [
        "In TaskTrackr: Fixed the Calendar 'Back' button functionality and updated the styling for improved contrast in Light Mode.",
        "In TaskTrackr: Replaced the native browser alert with a custom dark-mode confirmation modal for the 'Delete Project' action.",
        "In TaskTrackr: Updated the 'Stop Repeating' workflow to use the standard custom confirmation modal instead of a browser popup."
    ]
    },
    {
    version: "v9.123.0-alpha",
    date: "2026-01-06",
    changes: [
        "In MediManagr: Redesigned the application header to include navigation tabs directly within the top bar, creating a more unified and compact layout.",
        "In MediManagr: Updated the application title branding to use the specific Pink (#db2777) color from the Hub index.",
    ]
    },
    {
    version: "v9.122.0-alpha",
    date: "2026-01-05",
    changes: [
        "In RecipeManagr: Implemented deep linking with hashed URLs (e.g., #recipe/id), enabling direct recipe sharing and proper browser back-button navigation.",
        "In RecipeManagr: Added 'Have vs. Need' status toggles to ingredients, allowing users to mark items for the shopping list directly within the recipe view.",
        "In RecipeManagr: Implemented smart auto-cross-out logic; marking an instruction step as done automatically detects and marks the used ingredients as 'Have'.",
        "In RecipeManagr: Introduced a dedicated 'Shopping Planner' modal that aggregates ingredients from multiple selected recipes, consolidates duplicates, and features a high-visibility 'Shop Mode' for in-store use.",
    ]
    },
    {
    version: "v9.121.0-alpha",
    date: "2026-01-05",
    changes: [
        "In VidTrackr: Implemented a new 'Person Detail' view displaying actor biographies and a combined timeline of their movie and TV credits.",
        "In VidTrackr: Made cast lists interactive, linking directly to the new Person Detail view for full filmography exploration.",
        "In VidTrackr: Added an embedded video player for trailers, allowing users to watch YouTube clips directly within the app without leaving.",
        "In VidTrackr: Added 'Open in Stremio' deep links to Movie, Show, and Episode detail views for quick external playback."
    ]
    },
    {
    version: "v9.120.0-alpha",
    date: "2026-01-05",
    changes: [
        "In RecipeManagr: Redesigned the header and navigation bar to strictly follow the VidTrackr layout style while maintaining the unique Teal branding.",
    ]
    },
    {
    version: "v9.119.0-alpha",
    date: "2026-01-04",
    changes: [
        "In Analyser: Fixed a layout bug where the data table expanded the page width instead of scrolling horizontally by properly constraining fieldset containers.",
        "In Analyser: Enhanced the data table with zebra-striped rows for better readability and a sticky first column to keep selection checkboxes visible during horizontal scrolling.",
        "In Analyser: Added dual Y-axis support to charts, enabling the comparison of two datasets with vastly different scales (e.g., step count vs. hours slept) on a single graph.",
    ]
    },
    {
    version: "v9.118.0-alpha",
    date: "2026-01-04",
    changes: [
        "In RecipeManagr: Implemented a 'Quick Access' tab bar within the recipe details modal, allowing users to keep multiple recipes open simultaneously and switch between them instantly.",
        "In RecipeManagr: Updated the recipe details sidebar to be sticky (pinned to the viewport), ensuring key stats like prep time and yields remain visible while scrolling through long instructions.",
        "In RecipeManagr: Enhanced the multi-select toolbar to include new bulk actions for 'Add Label' and 'Assign to Collection' (Book), replacing the delete-only restriction.",
    ]
    },
    {
    version: "v9.117.0-alpha",
    date: "2026-01-04",
    changes: [
        "In Text/Merge Generator: Overhauled the template selection list into a responsive grid of cards, featuring color-coded 'Target Audience' tags and hover effects.",
        "In Text/Merge Generator: Redesigned the 'Step 3' preview area to simulate a realistic email client window for better visualization of the generated output.",
        "In Text/Merge Generator: Added a mobile-specific toggle for the 'Manage Templates' sidebar to prevent layout stacking issues on smaller screens.",
        "In Text/Merge Generator: Implemented functional real-time search filtering in the Template Manager to allow finding templates by name.",
        "In Text/Merge Generator: Added a 'Generating...' loading state with a spinner to the main action button for better user feedback.",
    ]
    },
    {
    version: "v9.116.0-alpha",
    date: "2026-01-04",
    changes: [
        "In VidTrackr: Major overhaul of the 'Continue Watching' logic in the Dashboard. It now prioritizes 'Paused' items over 'Up Next' episodes and merges them into a single, cohesive list.",
        "In VidTrackr: Added precise progress tracking to the logging modal, featuring a synced percentage slider and minute input, plus a 'Mark 100% Watched' shortcut.",
        "In VidTrackr: Added a 'Drop / Remove Progress' button to resumable items, allowing users to clear 'Paused' status without deleting history.",
        "In VidTrackr: Updated the 'Up Next' cards with a new horizontal 1-10 rating bar that appears on hover, replacing the vertical dropdown for faster one-click rating.",
        "In VidTrackr: Added a dedicated 'In Progress / Paused' section to the top of the History tab.",
        "In VidTrackr: Enhanced the Detail View metadata to include interactive 'Finish', 'Update', and 'Drop' buttons directly within the Resume Watching status box.",
    ]
    },
    {
    version: "v9.115.0-alpha",
    date: "2026-01-04",
    changes: [
        "In FoodTrackr: Added a 'Move/Copy' button (clone icon) directly to items in the 'Today's Log' list, enabling quick date or section changes without navigating to the History tab.",
        "In FoodTrackr: Implemented 'Now', 'Today', and 'Yesterday' quick-action buttons in the Move/Copy modal to instantly set the target date/time.",
        "In FoodTrackr: Updated the 'Leftovers' sub-tab icon to a cookie symbol to match the 'Eat Portion' action and improve visual consistency."
    ]
    },
    {
    version: "v9.114.0-alpha",
    date: "2026-01-04",
    changes: [
        "In VidTrackr: Updated the 'Recently Watched' dashboard section to display the 3 most recent items by default, with a 'Show More' toggle to reveal the full history.",
        "In VidTrackr: Implemented a 'Show More' expansion feature for the 'Continue Watching' list to maintain a compact dashboard layout.",
        "In VidTrackr: Expanded the 'Continue Watching' logic to fetch and display up to 15 active shows (previously limited), ensuring a comprehensive list of in-progress content."
    ]
    },
    {
    version: "v9.113.0-alpha",
    date: "2026-01-04",
    changes: [
        "In TaskTrackr: Improved the subtask creation workflow; users can now press 'Enter' within an input field to immediately create a new subtask.",
        "In TaskTrackr: Renamed the 'Process Inbox' button to 'Review Tasks' in the project sidebar to better reflect its functionality."
    ]
    },
    {
    version: "v9.112.0-alpha",
    date: "2026-01-04",
    changes: [
        "In RecipeManagr: Enabled 'Screen Awake' (Wake Lock) by default when opening a recipe to prevent the device from sleeping while cooking.",
        "In RecipeManagr: Added the ability to close the recipe details modal by clicking the background overlay.",
        "In RecipeManagr: Made the Ingredients and Recipe Details sections collapsible (open by default) to allow for better screen space management.",
        "In RecipeManagr: Updated the 'Log Cook' button styling to be less visually prominent."
    ]
    },
    {
    version: "v9.111.0-alpha",
    date: "2026-01-04",
    changes: [
        "In WarrantyTrackr: Added the ability to mark items as 'Registered Online', including fields for who registered the device and a URL link to the registration portal.",
        "In WarrantyTrackr: Updated the dashboard cards to visually display registration status, providing a direct link to the manufacturer's portal if available."
    ]
    },
    {
    version: "v9.110.0-alpha",
    date: "2026-01-04",
    changes: [
        "In Text/Merge Generator: Renamed the tool from 'Work / Email Generator' to 'Text/Merge Generator' and overhauled the UI to match the standard dashboard style, merging navigation tabs into the sticky header.",
        "In Text/Merge Generator: Redesigned the 'Manage Templates' tab with a split-pane layout featuring a sidebar for template selection and a real-time live preview editor.",
    ]
    },
    {
    version: "v9.109.0-alpha",
    date: "2026-01-03",
    changes: [
        "In RecipeManagr: Merged navigation tabs into the main header bar, removing the separate navigation row for a more compact UI.",
        "In RecipeManagr: Refactored the search bar to be permanently sticky at the top of the view, ensuring visibility on all devices.",
        "In RecipeManagr: Implemented state persistence to retain the active tab and open recipe when switching apps or reloading.",
        "In RecipeManagr: Optimized mobile spacing by reducing padding in the main container and header."
    ]
    },
    {
    version: "v9.108.0-alpha",
    date: "2026-01-03",
    changes: [
        "In VehicleManagr: Merged navigation tabs into the main header bar, removing the separate navigation row for a more compact UI.",
        "In VehicleManagr: Refactored the top banner to match VidTrackr's full-width, sticky design style.",
    ]
    },
    {
    version: "v9.107.0-alpha",
    date: "2026-01-03",
    changes: [
        "In VidTrackr: Added 'Resume Watching' functionality; users can now log specific minutes watched, and a progress bar with percentage is displayed on Movie and Episode detail pages.",
        "In VidTrackr: Updated the browser favicon to a Red-to-Purple gradient ticket icon, matching the specific style of the header banner.",
    ]
    },
    {
    version: "v9.106.0-alpha", 
    date: "2026-01-03",
    changes: [
        "In FoodTrackr: Fixed Product Modal positioning in History tab to ensure it centers on screen regardless of scroll.",
        "In FoodTrackr: Updated 'Smart Copy' logic to preserve the original source (Brand/Restaurant) instead of overwriting it.",
        "In FoodTrackr: Added persistence for Ingredients and Allergens; these are now saved to the Log and Favorites.",
        "In FoodTrackr: Fixed UI bug in Search tab where placeholder text overlapped the magnifying glass icon."
    ]
    },
    {
    version: "v9.105.0-alpha",
    date: "2026-01-03",
    changes: [
        "In VidTrackr: Fixed critical bug in Search function where multi-word queries failed; split API calls for reliable movie/show results.",
        "In VidTrackr: Updated the 'Progress' dashboard with global lifetime stats.",
    ]
    },
    {
    version: "v9.104.0-alpha",
    date: "2026-01-02",
    changes: [
        "In HydrationTrackr: Overhauled the header and navigation, introducing a sticky top header and a dedicated mobile bottom navigation bar.",
    ]
    },
    {
    version: "v9.103.0-alpha",
    date: "2026-01-02",
    changes: [
        "In FoodTrackr: Changed the 'Hub' button color to Orange to match the application theme.",
        "In FoodTrackr: Relocated the Search input and Barcode scanner buttons to sit immediately below the sub-tabs for better accessibility.",
        "In FoodTrackr: Fixed a bug where the search results container would remain hidden on subsequent searches.",
        "In FoodTrackr: Added the version number display to the top-right corner of the screen.",
    ]
    },
    {
    version: "v9.102.0-alpha",
    date: "2026-01-02",
    changes: [
        "In FoodTrackr: Updated the Main Navigation Header to use a full-width background with centered content (max-w-7xl), matching the VidTrackr layout style.",
        "In FoodTrackr: Refined the 'Log Food' Search and Scan buttons to be 'pill-shaped' (reduced height to 40px, increased border-radius to 20px) to match the navigation tabs.",
    ]
    },
    {
  version: "v9.101.0-alpha",
  date: "2026-01-02",
  changes: [
    "In FoodTrackr: Overhauled banner UI to match VidTrackr/PodTrackr visual style while retaining original color scheme.",
    "In FoodTrackr: Added 'Takeaway' toggle and conditional 'Restaurant Name' input field to the Add Entry form.",
    "In FoodTrackr: Updated History list items to be clickable, opening the product detail modal."
    ]
    },
    {
    version: "v9.100.0-alpha",
    date: "2026-01-01",
    changes: [
        "In TaskTrackr: Overhauled recurrence UI to support custom frequencies and intervals (e.g., Every 2 Weeks).",
        "In TaskTrackr: Added automatic Due Date assignment (set to 'Today') for recurring tasks if left empty.",
        "In TaskTrackr: Corrected local 'Next Occurrence' calculation logic to respect custom intervals."
    ]
    },
    {
    version: "v9.99.0-alpha",
    date: "2026-01-01",
    changes: [
        "In TaskTrackr: Introduced custom delete button.",
        "In TaskTrackr: Custom right-click menu will no longer initiate with portions off-screen.",
    ]
    },
    {
    version: "v9.98.0-alpha",
    date: "2026-01-01",
    changes: [
        "In RecipeManagr: Added basic functions for light-mode compatibility.",
    ]
    },
    {
    version: "v9.97.0-alpha",
    date: "2026-01-01",
    changes: [
        "In PodTrackr: Unified the application header design with the Hub standard, introducing pill-shaped navigation tabs and a consistent 'Back to Hub' button.",
        "In PodTrackr: Added the version number watermark to the top-right corner.",
        "In VidTrackr: Updated the desktop header layout to match the unified Hub design while preserving the unique 'watch status' indicator.",
    ]
    },
    {
    version: "v9.96.1-alpha",
    date: "2026-01-01",
    changes: [
        "In VidTrackr: Bug fix.",
    ]
    },
    {
    version: "v9.96.0-alpha",
    date: "2026-01-01",
    changes: [
        "In TaskTrackr: Fixed a visual flicker when syncing completed tasks by removing redundant data fetching and relying on optimistic updates.",
        "In TaskTrackr: Fixed a critical bug where adding new subtasks would fail due to malformed payload IDs.",
        "In TaskTrackr: Fixed Light Mode styling issues, specifically resolving invisible text in the 'Quick Add' and 'Subtask' inputs.",
    ]
    },
    {
    version: "v9.95.0-alpha",
    date: "2026-01-01",
    changes: [
        "In RecipeManagr: Added 'Recipe Books & Collections', enabling users to create named collections and assign recipes to them via a new management modal.",
        "In RecipeManagr: Implemented 'Recipe Lineage' to track adaptations, allowing users to link a recipe to its original 'Parent' source.",
        "In RecipeManagr: Introduced 'Recipe Types' (Standard, Ingredient/Food Item, How-to/Guide) to categorize entries and dynamically adjust available fields (e.g. hiding cooking times for Guides).",
    ]
    },
    {
    version: "v9.94.0-alpha",
    date: "2026-01-01",
    changes: [
        "In Logger: Converted Manual Entry, Quick Log, Daily Plan, Calendar, and Triage sections into collapsible panes.",
        "In Logger: Implemented Firebase sync for UI state to persist open/closed pane preferences.",
    ]
    },
    {
    version: "v9.93.1-alpha",
    date: "2026-01-01",
    changes: [
        "In Dashboard: Fixed ISO 8601 date bug fix.",
    ]
    },
    {
    version: "v9.93.0-alpha",
    date: "2026-01-01",
    changes: [
        "In FoodTrackr: Fixed critical UI bugs including duplicate IDs for the 'Foods & Meals' tab and missing History tab HTML.",
        "In FoodTrackr: Implemented hashed navigation (e.g., #dashboard, #history) to preserve state on refresh and allow deep linking.",
        "In FoodTrackr: Relocated the Composite Food Builder to the 'Foods & Meals' tab while keeping a quick-access status bar in the Search view.",
    ]
    },
    {
    version: "v9.92.1-alpha",
    date: "2025-12-31",
    changes: [
        "In VehicleManagr: Bug fix.",
    ]
    },
    {
    version: "v9.92.0-alpha",
    date: "2025-12-31",
    changes: [
        "In VehicleManagr: Updated logging forms (Fuel, Service, Expense, etc.) to support specific times via 'datetime-local' inputs.",
        "In VehicleManagr: Implemented validation to prevent selecting future dates/times in logging forms.",
    ]
    },
    {
    version: "v9.91.0-alpha",
    date: "2025-12-31",
    changes: [
        "In VidTrackr: Optimized mobile layout by removing the top header/search and adding a sticky bottom navigation bar with a 'Hub' button.",
        "In VidTrackr: Fixed a critical bug where TV Shows were incorrectly logged and rated as Movies.",
        "In VidTrackr: Updated the Dashboard 'Recently Watched' section to display user ratings and auto-refresh after logging.",
    ]
    },
    {
    version: "v9.90.0-alpha",
    date: "2025-12-31",
    changes: [
        "In FoodTrackr: Added a new Source/Type Selector for manual entries (Brand, Generic, Restaurant, Home Cooked) to better categorize logs.",
        "In FoodTrackr: Implemented a 'Half Eaten' system to split logs (e.g., Eat 50%, Save 50%) with automatic calculation.",
        "In FoodTrackr: Added a 'Leftovers' tab to quickly manage, log, and auto-cleanup saved food portions.",
        "In FoodTrackr: Fixed UI bugs including duplicate sub-tab navigation and 'Today's Log' visibility issues on History pages.",
    ]
    },
    {
    version: "v9.89.0-alpha",
    date: "2025-12-31",
    changes: [
        "In TaskTrackr: Fixed infinite loading spinner when deleting tasks.",
        "In TaskTrackr: Major Light Mode overhaul (fixed invisible text, card contrast, and background colors).",
        "In TaskTrackr: Improved visual styling for Task Source badges."
    ]
    },
    {
    version: "v9.88.1-alpha",
    date: "2025-12-30",
    changes: [
        "In TaskTrackr: Bug fix.",
       
    ]
    },
    {
    version: "v9.88.0-alpha",
    date: "2025-12-30",
    changes: [
        "In VidTrackr: Added global check-in system with 'Check In Now' buttons, active watching banner, and header indicator.",
        "In VidTrackr: Implemented 'Unrated' history filter with expanded batch fetching to easily find unrated watches.",
        "In VidTrackr: Added community comments section to movie, show, and episode detail pages.",
        "In VidTrackr: Added 'Back to Hub' button to main navigation.",
        "In VidTrackr: Configured history page to auto-clear cache on load for instant updates.",
        "In VidTrackr: Fixed 'Rate Only' modal interaction and added graceful error handling for missing API data."
    ]
    },
    {
    version: "v9.87.0-alpha",
    date: "2025-12-30",
    changes: [
        "In TaskTrackr: Introduced first version of light-mode.",
        "In TaskTrackr: Introduced 'Local-Only' mode allowing tasks to be stored solely on the device/Firebase without syncing to TickTick.",
        "In TaskTrackr: Implemented 'Data Mirroring' so all TickTick tasks are automatically backed up to Firebase for future independence.",
        "In TaskTrackr: Added 'Save Location' selector to the task modal and distinct badges (Local/Synced) to task cards.",
    ]
    },
    {
    version: "v9.86.0-alpha",
    date: "2025-12-29",
    changes: [
        "In RecipeManagr: Fixed critical CORS policy and storage bucket configuration errors preventing recipe image uploads.",
        "In RecipeManagr: Added full functionality to edit and delete past cooking history logs.",
        "In RecipeManagr: Implemented synchronization logic to ensure the 'Last Cooked' date and image on the dashboard update immediately when logs are modified or removed.",
    ]
    },
    {
    version: "v9.85.0-alpha",
    date: "2025-12-29",
    changes: [
        "In RecipeManagr: Replaced single-select dropdown filters with granular multi-select checkbox groups for Flavor Profile, Meal Type, Cuisines, and Labels.",
    ]
    },
    {
    version: "v9.84.0-alpha",
    date: "2025-12-29",
    changes: [
        "In Dashboard: Added a 'Recently Cooked' widget to the grid, displaying the most recently prepared meal from RecipeManagr.",
        "In RecipeManagr: Updated the logging system to automatically sync the 'Last Cooked' date to the main recipe list, enabling dashboard integration.",
    ]
    },
    {
    version: "v9.83.0-alpha",
    date: "2025-12-29",
    changes: [
        "In VidTrackr: Added a 'Rate Only' option to the logging modal, allowing users to submit a rating to Trakt without adding a history entry.",
        "In VidTrackr: Implemented a personalized 'Welcome Back' greeting on the Dashboard using the display name from the user profile.",
        "In VidTrackr: Added the live version number watermark to the top-right corner of the interface.",
    ]
    },
    {
    version: "v9.82.0-alpha",
    date: "2025-12-29",
    changes: [
        "In TaskTrackr: Changed default project for new tasks to 'Inbox'.",
        "In TaskTrackr: Fixed Side Pane auto-save functionality.",
        "In TaskTrackr: Added version watermark to UI."
    ]
    },
    {
    version: "v9.82.1-alpha",
    date: "2025-12-29",
    changes: [
        "In FoodTrackr: Bug fix.",
    ]
    },
    {
    version: "v9.82.0-alpha",
    date: "2025-12-29",
    changes: [
        "In FoodTrackr: Added a 'Composite Food Builder' (Recipe Mode) to the Search tab, allowing users to build and save custom meals from multiple ingredients.",
        "In FoodTrackr: Implemented 'Quick Portion Buttons' (e.g., 1 Serving, 1/2 Pack) in the logging form that automatically calculate grams based on product data.",
        "In TaskTrackr: Updated icon to double ticks instead of a single tick in-line with the rest of the TaskTrackr app.",

    ]
    },
    {
    version: "v9.81.0-alpha",
    date: "2025-12-29",
    changes: [
        "In RecipeManagr: Added the ability to upload and view images for specific instruction steps.",
        "In RecipeManagr: Implemented 'Active Step Time' calculation, automatically summing up timers set within instructions.",
        "In RecipeManagr: Added an 'Ingredient/Food Mode' toggle to hide instructions and cooking times for simple items.",
        "In RecipeManagr: Added a 'Portions Cooked (Scale)' dropdown to the History Log to record the quantity cooked.",
        "In RecipeManagr: Changed recipe ratings to be read-only in the view modal; they can now only be modified in Edit Mode.",
        "In FoodTrackr: Added utensils icon to title bar in app and made red to match theme of app on Hub page.",
    ]
    },
    {
    version: "v9.80.0-alpha",
    date: "2025-12-28",
    changes: [
        "In TaskTrackr: Overhauled the 'Process Inbox' feature (Review Mode) to allow selecting any project via a new dropdown menu.",
        "In TaskTrackr: Fixed a UI bug in Review Mode where the task card blocked control buttons on smaller screens.",
        "In TaskTrackr: Implemented a 'Smart Scan' fallback that automatically suggests the busiest list if the main Inbox is empty.",
    ]
    },
    {
    version: "v9.79.0-alpha",
    date: "2025-12-28",
    changes: [
        "In RecipeManagr: Added a 'Resting Time' field to the Add/Edit form and displayed it in the Recipe Details modal.",
        "In RecipeManagr: Introduced 'Flavor Profile' checkboxes (Sweet/Savoury) to allow better categorization of recipes.",
        "In RecipeManagr: Updated the 'Date Discovered' field to automatically default to the current date when adding a new recipe.",
        "In RecipeManagr: Enhanced the Recipe Details modal to explicitly show the Source Name and link it to the Source URL if available."
    ]
    },
    {
    version: "v9.78.0-alpha",
    date: "2025-12-28",
    changes: [
        "In FoodTrackr: Implemented custom Serving Units (e.g., '1 Egg = 55g') in the Edit Item modal, allowing specific unit selection during logging.",
        "In FoodTrackr: Overhauled mobile navigation by moving the main tab bar to the bottom of the screen for easier one-handed use.",
        "In FoodTrackr: Replaced native browser alerts with high-visibility, non-blocking 'Toast' notifications positioned at the top of the screen.",
        "In FoodTrackr: Introduced custom Confirmation Modals for delete actions (Logs, Favorites, Meals), replacing standard browser prompts.",
        "In FoodTrackr: Fixed a bug where clearing the log form would unintentionally hide the search results list."
    ]
    },
    {
    version: "v9.77.0-alpha",
    date: "2025-12-27",
    changes: [
        "In FoodTrackr: Added a new 'Edit Item' modal allowing users to add custom photo URLs to Favorite Foods and Meals.",
        "In FoodTrackr: Improved Meal creation with a dedicated modal for naming and adding cover images, replacing the native browser prompt.",
        "In FoodTrackr: Added a clickable Date Picker to the Dashboard header for quick navigation to specific dates.",
    ]
    },
    {
    version: "v9.76.0-alpha",
    date: "2025-12-27",
    changes: [
        "In FoodTrackr: Reorganized the 'Log Food' interface into sub-tabs (Search, Recent, My Meals, My Foods, Manual) for a cleaner and faster workflow.",
        "In FoodTrackr: Added ability to filter Open Food Facts search results by Brand and Country of Origin.",
        "In FoodTrackr: Replaced the text-based 'Log To' dropdown with a visual tile selector featuring icons for Breakfast, Lunch, Dinner, etc.",
        "In FoodTrackr: Redesigned the search bar area to clearly distinguish between text search and barcode scanning buttons.",
    ]
    },
    {
    version: "v9.75.0-alpha",
    date: "2025-12-27",
    changes: [
        "In Dashboard: Added a customizable drag-and-drop layout. Users can now rearrange widgets into their preferred order, with settings automatically saved to the browser.",
        "In Dashboard: Introduced a live 'Inbox' widget that syncs with TaskTrackr/TickTick to display the number of active tasks remaining.",
        "In Dashboard: Updated the live clock to display seconds for more precise timekeeping.",
        "In Hub: Added a direct link to the Dashboard for quicker access."
    ]
    },
    {
    version: "v9.74.0-alpha",
    date: "2025-12-27",
    changes: [
        "In FoodTrackr: Overhauled the visual interface with a modern 'Glassmorphism' aesthetic, featuring translucent containers, smoother animations, and Skeleton Loading states for search results.",
        "In FoodTrackr: Introduced a 'Smart Copy' modal, allowing users to visually browse history and selectively copy specific items or entire meals from previous days.",
        "In FoodTrackr: Upgraded 'My Foods' and 'My Meals' lists to use rich, card-based layouts with improved empty states.",
        "In FoodTrackr: Added the version number watermark to the top-right corner of the interface."
    ]
    },
    {
    version: "v9.73.0-alpha",
    date: "2025-12-26",
    changes: [
        "In Hub: Implemented a new, distinct colour palette for all apps and tools to improve visual separation, while preserving specific brand colours for VidTrackr, TaskTrackr, and MediManagr.",
        "In Hub: Added a 'Smart Welcome' header that personalizes the greeting by fetching the user's Display Name directly from their profile settings.",
        "In Hub: Introduced a real-time Search Bar at the top of the app list, allowing users to instantly filter tools by name.",
        "In Hub: Added a live Clock & Date widget to the main dashboard header."
    ]
},
    {
    version: "v9.72.0-alpha",
    date: "2025-12-26",
    changes: [
        "In TaskTrackr: Introduced a new 'Source' property to tasks, allowing users to distinguish between items created in TickTick, TaskTrackr, or Google Tasks.",
        "In TaskTrackr: Implemented 'Task Origins' persistence via Firebase. Tasks created within TaskTrackr now save a permanent record to the cloud, ensuring they retain their 'TaskTrackr' branding even after syncing with the TickTick API.",
        "In TaskTrackr: Updated the Task Card and Side Pane to display source badges (e.g., a purple lightning bolt for TaskTrackr) for immediate visual context.",
        "In TaskTrackr: Added a 'Source' dropdown to the Task Editor modal, defaulting to 'TickTick' but allowing explicit assignment.",
        "In TaskTrackr: Enhanced the Sync Indicator to show a green 'Saved to Cloud' success state after creating or editing tasks, providing better user feedback."
    ] 
},
    {
    version: "v9.71.0-alpha",
    date: "2025-12-26",
    changes: [
        "In FoodTrackr: Overhauled the 'Selected Product' display during logging; it now features a large hero image, bold typography, and is fully clickable to review product details.",
        "In FoodTrackr: Redesigned the Dashboard summary cards with a modern 'stat card' layout and visual icons for clearer nutrient tracking.",
        "In FoodTrackr: Updated Search Result and Frequent Food cards to a cleaner horizontal layout (Image Left, Text Right) for improved readability and faster scanning.",
        "In FoodTrackr: Fixed a critical bug in the Frequent Foods renderer where nested functions caused the application to crash.",
    ]
    },
    {
    version: "v9.70.0-alpha",
    date: "2025-12-26",
    changes: [
        "In FoodTrackr: Fixed critical Barcode Scanner bugs where the camera would not close or restart correctly by implementing proper instance cleanup and lifecycle management.",
        "In FoodTrackr: Implemented device detection for the scanner; mobile users get the camera UI, while desktop users now see a 'Upload Image' button to scan barcode files.",
        "In FoodTrackr: Updated the barcode scanning library version and added safety checks to prevent console errors when a code is not immediately detected."
    ]
    },
    {
    version: "v9.69.0-alpha",
    date: "2025-12-26",
    changes: [
        "In FoodTrackr: Implemented server-side pagination for food search queries to improve performance and reduce bandwidth usage.",
        "In FoodTrackr: Added visual loading indicators (spinners) during search and 'Load More' actions for better user feedback.",
        "In FoodTrackr: Redesigned search result cards with lazy-loading images and separated 'Select' and 'View Details' actions.",
        "In FoodTrackr: Added automatic serving size detection from Open Food Facts, allowing users to log by 'Serving' unit instead of just grams.",
        "In FoodTrackr: Improved the logging workflow by displaying a persistent 'Selected Product' card and allowing easy navigation back to search results without losing context."
    ]
    },
    {
    version: "v9.68.0-alpha",
    date: "2025-12-25",
    changes: [
        "In TaskTrackr: Implemented the ability to 'un-complete' tasks, allowing users to toggle a completed task back to active status.",
        "In TaskTrackr: Reinstated Shift+Click (and Ctrl/Cmd+Click) functionality for multi-selecting tasks, making bulk organization easier.",
        "In TaskTrackr: Updated the data syncing process to run in the background, preventing the UI from freezing or dimming while updating.",
        "In TaskTrackr: Fixed the recurrence calculation logic so that overdue repeating tasks correctly schedule the next occurrence based on the original due date instead of resetting to the current time."
    ]
    },
    {
    version: "v9.67.0-alpha",
    date: "2025-12-25",
    changes: [
        "In RecipeManagr: Replaced the plain text 'Instructions' input with a new interactive 'Instruction Builder', allowing users to easily add, remove, and organize steps and section headers.",
        "In RecipeManagr: Added the ability to attach specific timers (with custom values and units) to individual instruction steps within the editor.",
        "In RecipeManagr: Implemented interactive timer buttons in the Recipe Details view that feature live countdowns, visual status indicators (Running/Finished), audio alerts, and browser notifications.",
        "In RecipeManagr: Updated the import tools (URL and File) to automatically parse and populate the new structured instruction builder.",
        "In RecipeManagr: Fixed a bug where instruction steps from a previously viewed recipe would persist in the 'Add Recipe' form after resetting."
    ]
    },
    {
    version: "v9.66.0-alpha",
    date: "2025-12-25",
    changes: [
        "In RecipeManagr: Optimized the header and navigation for mobile devices, introducing compact titles, icon-only buttons, and full-width tabs.",
        "In RecipeManagr: Implemented a collapsible 'Filter & Sort' panel to save vertical screen space on small screens.",
        "In RecipeManagr: Updated Recipe, History, and Appliance modals to utilize full-screen layouts on mobile devices for better readability.",
        "In RecipeManagr: Reorganized the Recipe Details modal on mobile to prioritize Ingredients and Instructions at the top, moving metadata to a collapsible section at the bottom.",
        "In RecipeManagr: Added a 'Keep Screen On' (Wake Lock) toggle to the recipe view to prevent the device from sleeping while cooking.",
        "In RecipeManagr: Added a native 'Share' button to the recipe modal to easily send recipe links via system share sheets."
    ]
    },
    {
    version: "v9.65.0-alpha",
    date: "2025-12-24",
    changes: [
        "In VidTrackr: Implemented persistent, cross-device Trakt authentication by syncing OAuth tokens to the Firebase user profile (similar to TaskTrackr).",
        "In VidTrackr: Added a dedicated `callback.html` handler to intercept Trakt tokens and save them directly to the database.",
        "In Account: Added a 'Trakt Integration' section to centrally Connect/Disconnect the service and view connection status.",
        "In VidTrackr: Updated dashboard initialization to prioritize database tokens over local storage and gracefully handle 'logged in but not connected' states."
    ]
    },
    {
    version: "v9.64.0-alpha",
    date: "2025-12-24",
    changes: [
        "In RecipeManagr: Added Print functionality with a custom print-friendly CSS layout, ingredient checkboxes, and a branded timestamp footer.",
        "In RecipeManagr: Added Ingredient Scaling (0.5x - 4x) with smart parsing logic for fractions/decimals that works seamlessly with unit conversions."
    ]
    },
    {
    version: "v9.63.0-alpha",
    date: "2025-12-23",
    changes: [
        "In Account: Introduced a new 'Profile' section in settings, allowing users to set a custom 'Display Name' that is used system-wide.",
        "In Dashboard: The greeting message now dynamically uses the user's 'Display Name' (e.g., 'Hello, XYZ!') instead of the email address, with real-time updates."
    ]
    },
    {
    version: "v9.62.0-alpha",
    date: "2025-12-23",
    changes: [
        "In TaskTrackr: Added 'Project Color Picker' - Visual color grid in the project management modal for easier list identification.",
        "In TaskTrackr: Added 'Sync Indicator' - A 'Syncing...' badge now appears in the header to provide visual feedback during API activity.",
        "In TaskTrackr: Logic Fixes - Resolved a potential infinite loop/race condition in the `fetchAllData` function.",
        "In TaskTrackr: UX Improvement - Context menu now intelligently displays 'Session Done' for recurring tasks instead of a generic 'Complete'."
    ]
    },
    {
    version: "v9.61.0-alpha",
    date: "2025-12-23",
    changes: [
        "In TaskTrackr: Added 'Zen Mode' - A distraction-free, full-screen focus view with a large synced Pomodoro timer.",
        "In TaskTrackr: Added 'Brain Dump Scratchpad' - A persistent side drawer for quick notes with a 'Convert to Task' feature.",
        "In TaskTrackr: UI/UX Improvements - Fixed non-centre aligned Add New Task button in bottom right corner."
    ]
    },
    {
    version: "v9.60.2-alpha",
    date: "2025-12-22",
    changes: [
        "In Account: Callback auth bug fix 2."
    ]
    },
    {
    version: "v9.60.1-alpha",
    date: "2025-12-22",
    changes: [
        "In Account: Callback auth bug fix."
    ]
    },
    {
    version: "v9.60.0-alpha",
    date: "2025-12-22",
    changes: [ 
        "In TaskTrackr: Implemented a centralized `callback.html` to handle OAuth authentication redirects, ensuring consistent login behavior across the application.",
        "In TaskTrackr: Updated the login flow to preserve the user's session state, automatically redirecting them back to their previous page (Hub or Account) after connecting.",
        "In Account: Integrated the new authentication callback to allow users to connect or disconnect their TickTick account directly from the settings interface.",
        "In Account: Added logic to verify and display the TickTick connection status using the shared token stored in Firestore."
    ]
    },
    {
    version: "v9.59.0-alpha",
    date: "2025-12-22",
    changes: [
        "In TaskTrackr: Introduced a 'Review Mode' wizard that allows users to process Inbox tasks one-by-one with options to Delete, Skip, Schedule, or Complete.",
        "In TaskTrackr: Enhanced the right-click context menu to include quick actions for 'Complete', 'Move to Inbox', and a dedicated 'Priority' selection submenu.",
        "In TaskTrackr: Streamlined navigation by moving all filter chips (Today, Tomorrow, Overdue, etc.) from the top bar to the persistent left sidebar on desktop layouts.",
        "In TaskTrackr: Added a 'Process Inbox' button and a 'Clear Project Filter' option to the sidebar for improved workflow efficiency.",
        "In TaskTrackr: Fixed layout issues in Compact Mode for Kanban and Matrix views to ensure cards remain readable.",
        "In TaskTrackr: Optimized the Calendar view rendering for mobile devices and fixed the positioning logic of the context menu to prevent it from being cut off by the screen edge."
    ]
    },
    {
    version: "v9.58.0-alpha",
    date: "2025-12-22",
    changes: [
        "In TaskTrackr: Introduced a new persistent left-hand sidebar for seamless navigation between projects and filters, replacing the top-bar dropdown menu for faster access.",
        "In TaskTrackr: Implemented auto-save functionality in the Side Pane; task titles and descriptions now save automatically to the server when you click away or close the pane.",
        "In TaskTrackr: Fixed an issue where edits made in the side pane would sometimes be lost if the pane was closed without an explicit save action."
    ]
    },
    {
    version: "v9.57.0-alpha",
    date: "2025-12-22",
    changes: [
        "In TaskTrackr: Implemented a custom right-click context menu for tasks, offering quick actions to Edit, Delete, or reschedule to Today/Tomorrow without opening the full details pane.",
        "In TaskTrackr: Revamped the task card interaction design; the main left-hand strip is now a dedicated 'Complete' button for faster, one-click check-offs.",
        "In TaskTrackr: Relocated the 'Select' action to a discrete inner icon next to the task title, preventing accidental selections during normal workflow.",
        "In TaskTrackr: Improved visual cues with distinct hover states for the new completion strip and selection toggle."
    ]
    },
    {
    version: "v9.56.0-alpha",
    date: "2025-12-22",
    changes: [
        "In TaskTrackr: Implemented drag-and-drop rescheduling in the Classic view; users can now drag tasks between day sections (e.g., 'Today' to 'Tomorrow') to automatically update their due dates.",
        "In TaskTrackr: Made all list sections (Overdue, Today, Tomorrow, Later, No Date, Completed) fully collapsible, allowing for a cleaner and more focused workspace.",
        "In TaskTrackr: Enhanced task card visuals to clearly distinguish between 'All Day' items and time-specific tasks, which now display their scheduled time alongside a clock icon.",
        "In TaskTrackr: Added visual empty states to task groups when dragging, ensuring drop targets are always accessible even in empty sections."
    ]
    },
    {
    version: "v9.55.0-alpha",
    date: "2025-12-22",
    changes: [
        "In TaskTrackr: Restored the 'Completed' section by integrating a Firebase Firestore query to fetch and display historical tasks ordered by completion date.",
        "In TaskTrackr: Improved the Side Panel UI with an auto-expanding title text area, allowing full visibility of long task names without scrolling.",
        "In TaskTrackr: Updated the application logic to differentiate between active tasks and history items, ensuring completed tasks can be viewed in detail from the side pane.",
        "In TaskTrackr: Refined the task completion handler to prevent duplicate logging of history items and ensure smoother state transitions.",
        "In TaskTrackr: Fixed the 'Completed' filter behavior to trigger an immediate fetch of historical data, resolving the issue where completed tasks would disappear.",
        "In Account: Added ability to link & disconnect account to TickTick directly in the Account Page."
    ]
    },
    {
    version: "v9.54.0-alpha",
    date: "2025-12-21",
    changes: [
        "In TaskTrackr: Added a new 'Timeline' view, visualizing tasks sequentially along a vertical line based on their due dates.",
        "In TaskTrackr: Implemented sorting functionality in the Classic List view, allowing users to toggle between 'By Date' and 'A-Z' (Title) sorting.",
        "In TaskTrackr: Enhanced the Classic List view with distinct section headers (Overdue, Today, Tomorrow, Later) to clearly distinguish task urgency.",
        "In TaskTrackr: Added a fixed Floating Action Button (FAB) (+) in the bottom-right corner for quick task creation.",
        "In TaskTrackr: Overhauled the Side Panel UI with cleaner typography, better spacing, and an improved layout for task details.",
        "In TaskTrackr: Fixed an issue where the task list would refresh and interrupt drag-and-drop operations; drag interactions are now smoother and preserve selection state.",
        "In TaskTrackr: Renamed the 'Cal' navigation tab to 'Calendar' for better clarity."
    ]
    },
    {
    version: "v9.53.0-alpha",
    date: "2025-12-20",
    changes: [
        "In TaskTrackr: Implemented project color coding; task cards now display a visual color strip and tinted badges matching their project's theme.",
        "In TaskTrackr: Enhanced recurring task logic with a 'Complete Session' action that hides the task and automatically schedules the next occurrence.",
        "In TaskTrackr: Added smart toast notifications for recurring tasks, which now calculate and display the exact date and day count for the next scheduled session (e.g., 'Next: Jan 25 (in 5 days)').",
        "In TaskTrackr: Upgraded the Calendar view with drag-and-drop scheduling, allowing users to drag tasks directly onto calendar days to instantly update their due date.",
        "In TaskTrackr: Added a 'Completed' filter tab for viewing task history, a 'Today' jump button for the calendar, and a global 'Back to Hub' navigation button.",
        "In TaskTrackr: Improved general UX with relative date labels (Today, Tomorrow, Yesterday) and better visual feedback for empty lists."
    ]
    },
    {
    version: "v9.52.0-alpha",
    date: "2025-12-20",
    changes: [
        "In TaskTrackr: Launched a fully interactive Kanban Board view using SortableJS for drag-and-drop priority management.",
        "In TaskTrackr: Enhanced the 'Quick Add' input to be context-aware, automatically applying due dates based on the currently active view (e.g., adding a task while viewing 'Tomorrow' sets the due date automatically)."
    ]
    },
    {
    version: "v9.51.0-alpha",
    date: "2025-12-18",
    changes: [
        "Launched VehicleManagr: A comprehensive fleet management application accessible from the Hub.",
        "In VehicleManagr: Features a 'Virtual Glovebox' to store vital metadata like VIN, insurance expiry, and oil type.",
        "In VehicleManagr: Includes a full logging system for fuel, service, expenses, and trips, with automatic MPG calculation.",
        "In VehicleManagr: Implemented an interactive tyre health visualizer to track pressure and tread depth per wheel."
    ]
    },
    {
    version: "v9.50.0-alpha",
    date: "2025-12-15",
    changes: [
        "In TaskTrackr: Implemented cloud synchronization for TickTick authentication tokens, allowing single sign-on across multiple devices.",
        "In TaskTrackr: Integrated Firebase Firestore to securely store and retrieve TickTick session tokens linked to the user's Lifeblogging account.",
        "In TaskTrackr: Added automatic session restoration so logging in on one device (e.g., laptop) automatically logs you in on others (e.g., phone)."
    ]
    },
    {
    version: "v9.49.0-alpha",
    date: "2025-12-14",
    changes: [
        "Launched TaskTrackr: A new comprehensive task management application powered by the TickTick API, accessible directly from the Hub.",
        "In TaskTrackr: Features three distinct views: a Classic List, an interactive Calendar with daily dot indicators, and a Kanban board for visual priority management.",
        "In TaskTrackr: Implemented full task management capabilities, including creating, editing, completing, and deleting tasks, with support for subtasks and tagging.",
        "In TaskTrackr: Added advanced filtering options for Inbox, Today, Tomorrow, Overdue, and specific Projects to help focus your workflow.",
        "In TaskTrackr: Includes a 'Quick Add' feature for rapid task entry and bulk action tools to move or manage multiple tasks efficiently."
    ]
    },
    {
    version: "v9.48.0-alpha",
    date: "2025-12-14",
    changes: [
        "In Changelog: Added a new 'App Filter' dropdown, allowing users to isolate and view version history specific to a single application.",
        "In Changelog: Implemented dynamic grouping of entries; changes within each version are now categorized and visually separated by their respective app (e.g., 'VidTrackr', 'Hub').",
        "In Changelog: Added a search bar to filter the changelog history by version number or date.",
        "In Changelog: The app filter dropdown is dynamic and automatically populates based on the applications found in your data."
    ]
    },
    {
    version: "v9.47.0-alpha",
    date: "2025-12-13",
    changes: [
        "In HydrationTrackr: Split the logging interface into two distinct sections: 'Log a Drink Now' for immediate updates and a dedicated 'Log a Drink at Custom Time' card for historical entries.",
        "In HydrationTrackr: Added 'Quick Options (Historical)' buttons to the custom time section, allowing users to quickly log standard amounts (e.g., 250ml Water) for a specific past date and time."
    ]
    },
    {
    version: "v9.46.1-alpha",
    date: "2025-12-10",
    changes: [
        "In the Logger: The updated Daily Plan tab will no longer be open by default upon opening."
    ]
    },
    {
    version: "v9.46.0-alpha",
    date: "2025-12-10",
    changes: [
        "In the Logger: Implemented a new modal-based editing workflow, replacing the previous inline field editing for a smoother user experience.",
        "In the Logger: Reorganized the Dailies section into collapsible panels (Daily Plan, Calendar, Data Triage) to reduce visual clutter and improve page navigation."
    ]
    },
    {
    version: "v9.45.0-alpha",
    date: "2025-12-08",
    changes: [
        "In Account: Introduced last.fm account connection in account page for upcoming Dashboard feature release.",
        "In Account: Bug fix - Updated Account Page VidTrackr notes export to only include notes from VidTrackr when exporting."
    ]
    },
    {
    version: "v9.44.0-alpha",
    date: "2025-12-07",
    changes: [
        "In VidTrackr: Implemented database synchronization for the Trakt authentication token, resolving persistent 'Reconnect' errors on the Dashboard.",
        "In VidTrackr: Added a real-time duplicate check that queries the Trakt API before logging, warning users if they attempt to log an item watched within the last 5 minutes.",
        "In VidTrackr: Fixed a critical bug where the 'Delete' button in the history list was non-functional.",
        "In VidTrackr: The History page now auto-refreshes whenever the browser tab is reopened or focused to ensure data is strictly up-to-date."
    ]
    },
    {
    version: "v9.43.2-alpha",
    date: "2025-12-07",
    changes: [
        "In VidTrackr: Authentication bug fix."
    ]
    },
    {
    version: "v9.43.1-alpha",
    date: "2025-12-07",
    changes: [
        "In PDF Tools: Bug fix."
    ]
    },
    {
    version: "v9.43.0-alpha",
    date: "2025-12-07",
    changes: [
        "In PDF Tools: Added a dedicated 'Edit Metadata' tool to the sidebar, allowing users to view and edit standard PDF properties including Title, Author, Subject, Keywords, Creator, and Dates.",
        "In PDF Tools: Implemented a 'Filename (Save As)' feature within the Metadata tool, automatically populating with the original name (minus extension) to allow easy renaming before download.",
        "In PDF Tools: Enhanced the metadata saving logic to automatically default the 'Producer' field to 'SH's PDF Editing Tool' if it is missing or set to the library default.",
        "In PDF Tools: Added 'Download Updated PDF' functionality and UI feedback (loading spinners, status text) for the new metadata operations.",
        "In PDF Tools: Fixed a critical syntax error in the drag-and-drop event listeners (dragleave) that was preventing the script from executing."
    ]
    },
    {
    version: "v9.42.0-alpha",
    date: "2025-12-06",
    changes: [
        "In Account: Added a comprehensive 'Data Export' tool allowing users to back up their entire account lifetime data.",
        "In Account: Implemented granular export controls, letting users select specific apps (e.g., VidTrackr, MediManagr) via checkboxes to export only the data they need.",
        "In Account: Added smart file handling where single-source exports download as timestamped JSON files, while multi-source selections are automatically bundled into a structured ZIP file using JSZip.",
        "In Account: Configured specific export paths for the entire suite of apps, including FoodTrackr, WarrantyTrackr, RecipeManagr, Label Generator, and Email Templates.",
        "In Account: Enhanced the exporter to intelligently include shared dependencies, such as the 'notes' collection when exporting VidTrackr or PodTrackr."
    ]
    },
    {
    version: "v9.41.0-alpha",
    date: "2025-12-03",
    changes: [
        "In VidTrackr: Fixed episode navigation buttons (left/right arrows) to correctly load the previous or next episode, handling season boundaries automatically.",
        "In VidTrackr: Overhauled the History tab with new filters for 'Movies' and 'Episodes', and added date-based grouping headers (e.g., 'Today', 'Yesterday') for better readability.",
        "In VidTrackr: Added an 'Add to List' button to Movie and Episode detail pages, allowing users to quickly save content to their custom lists via a new selection modal."
    ]
    },
    {
    version: "v9.40.0-alpha",
    date: "2025-12-02",
    changes: [
        "In VidTrackr: Fixed critical authentication loop by switching to Implicit Grant flow, eliminating '401 Unauthorized' errors.",
        "In VidTrackr: Added a 'Stream Now' button to details pages, linking directly to Trakt's 'Watch Now' service to find available streaming platforms.",
        "In VidTrackr: Merged separate Watchlist and Custom Lists pages into a single, unified 'Library' tab with sub-navigation.",
        "In VidTrackr: Implemented local token persistence to ensure users remain logged in across sessions even if database connectivity lags.",
        "In VidTrackr: Updated mobile navigation bar to point to the new Library section."
    ]
    },
    {
        version: "v9.39.1-alpha",
        date: "2025-12-01",
        changes: [
            "In VidTrackr: Added date watched next to time watched on recently watched media (Dashboard page).",
            ]
    },
    {
        version: "v9.39.0-alpha",
        date: "2025-11-30",
        changes: [
            "In VidTrackr: Fixed the Cast images in the Detail view. The API call now includes `extended=images`, and the renderer uses actual headshots instead of generic icons.",
            "In VidTrackr: Resolved a bug where Genres displayed as 'undefined'. The logic now correctly handles the plain string array returned by the API.",
            "In VidTrackr: Expanded the Movie/Show Detail metadata to include a 'Production Info' box, displaying Director/Creator, Studio, Language, and Revenue data.",
            "In VidTrackr: Updated title icon to match the one used in the header ribbon.",
            "All: Updated service worker."
        ]
    },
    {
    version: "v9.38.0-alpha",
    date: "2025-11-30",
    changes: [
        "In VidTrackr: Implemented a comprehensive mobile UI overhaul, introducing a fixed bottom navigation bar and a dedicated mobile search input for better small-screen accessibility.",
        "In VidTrackr: Enhanced routing capabilities to support deep linking directly to specific seasons (e.g., `#detail/show/:id/season/:num`) and added 'View Season' navigation buttons to episode detail pages.",
        "In VidTrackr: Improved image handling in detail views by switching to an `object-contain` layout, preventing cropping and ensuring full posters/backdrops are visible on all device aspect ratios.",
        "In VidTrackr: Increased touch target sizes for 'Up Next' actions and renamed the primary button to 'Rate & Mark Watched Now' for clearer interaction.",
        "In VidTrackr: Updated viewport settings to disable user scaling (`user-scalable=no`), giving the interface a more native, app-like feel on mobile devices."
    ]
},
    {
        version: "v9.37.0-alpha",
        date: "2025-11-29",
        changes: [
            "In VidTrackr: Completely refactored the 'Up Next' logic. It now pulls from the 'watched shows' endpoint instead of raw history, ensuring a diverse list of shows and preventing a single binged show from displacing others.",
            "In VidTrackr: Updated the 'Up Next' card UI on the dashboard. Replaced the standard 'Check In' button with a 'Rate & Watch' dropdown, allowing for quicker 1-click rating and logging.",
            "In VidTrackr: Added the 'First Aired' date to the metadata header on the Episode Detail page.",
        ]
    },
    {
        version: "v9.36.2-alpha",
        date: "2025-11-28",
        changes: [
            "In VidTrackr: Bug fix 2.",
            ]
    },
    {
        version: "v9.36.1-alpha",
        date: "2025-11-27",
        changes: [
            "In VidTrackr: Bug fix.",
            ]
    },
    {
        version: "v9.36.0-alpha",
        date: "2025-11-27",
        changes: [
            "Launched VidTrackr: A comprehensive new movie and TV show tracking application integrated into the Hub, powered by the Trakt.tv API.",
            "In VidTrackr: Users can now manage their viewing habits with a dashboard featuring 'Up Next' queues, 'Recently Watched' history, and a 7-day airing calendar.",
            "In VidTrackr: Implemented a full scrobbling system allowing users to log content, assign ratings (1-10), and save private notes to specific watch history entries.",
            "In VidTrackr: Added a 'Progress' section with visual charts for weekly activity and percentage-based completion tracking for TV shows.",
        ]
    },
    {
    version: "v9.35.0-alpha",
    date: "2025-11-24",
    changes: [
        "Introduced a central Dashboard page to provide a unified overview of existing standalone apps (HydrationTrackr, PodTrackr, FoodTrackr, MediManagr).",
        "Created widgets to display real-time summaries of daily stats (Mood, Water, Calories, Meds) in a single grid view, pulling data from the existing app sources.",
    ]
    },
    {
    "version": "v9.34.0-alpha",
    "date": "2025-11-13",
    "changes": [
        "In MediManagr: Re-architected the 'Contact Lenses' tab to support separate stock management for the left and right eye, including new UI and database collections.",
        "In MediManagr: Implemented a visual icon picker modal for adding or editing medicines, replacing the previous manual text input for Font Awesome classes.",
        "In MediManagr: Added data export functionality to the 'Settings' tab, allowing users to download all their data as a JSON file or their dose history as a CSV file.",
    ]
},
    {
  "version": "v9.33.0-alpha",
  "date": "2025-11-13",
  "changes": [
    "In LabelGenerator: Overhauled the UI, replacing the long list of settings with a clear 4-step 'wizard' interface (Template, Layout, Content, Print).",
    "In LabelGenerator: Clarified layout controls by replacing the 'Maximize' checkbox with 'Define by Grid' and 'Define by Label Size' radio buttons.",
    "In LabelGenerator: Replaced the grid alignment dropdown with a 3x3 visual icon grid for more intuitive control.",
    "In LabelGenerator: Added direct label editing. Users can now type directly into the first label in the preview grid, with content syncing to the main template box.",
    "In LabelGenerator: Improved selection logic. Users can now select or deselect any label, and the print function will print *only* the selected labels.",
    "In LabelGenerator: Fixed a bug where the first label in the grid could not be deselected.",
  ]
},
    {
  "version": "v9.32.0-alpha",
  "date": "2025-11-12",
  "changes": [
    "In FoodTrackr: Overhauled quantity logging. Replaced the single 'grams' input with a dynamic 'Amount' and 'Unit' system (e.g., '2', 'slices').",
    "In FoodTrackr: Implemented 'Serving Units' for Favorite Foods. The app now learns custom units (like '1 slice' = 35g) when you save a new favorite, making future logging much faster.",
    "In FoodTrackr: Streamlined the logging GUI. Clicking a search result or favorite food now shows an inline logging form directly on the page, removing the extra modal step.",
    "In FoodTrackr: Search result cards now have a 'View Details' button to open the full product modal, separating the 'viewing' and 'logging' actions.",
    "In FoodTrackr: Added a barcode scanner. Users can now tap the barcode icon to use their camera, scan a product, and instantly search for it.",
    "In FoodTrackr: Enhanced Manual Entry. The form now includes a collapsible section for detailed nutrients (Fiber, Sugar, Sodium, Saturated Fat, Salt) for more accurate manual logging.",
    "In FoodTrackr: The Dashboard's 'Detailed Nutrients' table has been updated to correctly calculate and display all new nutrients (Fiber, Sugar, etc.).",
    "In FoodTrackr: Updated the 'Edit' flow for logs and favorites to correctly populate all new quantity, unit, and detailed nutrient fields.",
  ]
},
    {
  "version": "v9.31.0-alpha",
  "date": "2025-11-10",
  "changes": [
    "In Template Generator: Implemented live preview; the generated subject and body now update instantly as you type in the fields, without needing to press the 'Generate' button.",
    "In Template Generator: Reworked template versioning. The 'Edit' button on old versions is now 'View/Restore'. Saving a restored version always creates a new version, preserving template history and preventing accidental overwrites.",
    "In Template Generator: The template list is now grouped into collapsible folder sections, making it easier to navigate large libraries.",
    "In Template Generator: Significantly refined the Dark Mode theme for better consistency and fixed visual bugs in the template list. Added `color-scheme` support for native browser dark mode elements (e.g., scrollbars).",
    "In Template Generator: Fixed a visual bug where generated email bodies lacked padding and did not respect line breaks.",
    "In Template Generator: The folder list in Step 1 now has a border and a scrollbar if the list is long, improving layout.",
  ]
},
    {
    "version": "v9.30.0-alpha",
    "date": "2025-11-04",
    "changes": [
      "In LabelGenerator: Custom preset saving upgraded to use your Firebase account for cloud storage.",
      "In LabelGenerator: Fixed printing alignment issue; labels now correctly honor vertical/horizontal alignment.",
      "In LabelGenerator: Fixed manual data input bug; manual text now only fills selected labels in the grid.",
      "In LabelGenerator: Fixed visual bug for the right and bottom borders of the preview grid, restoring the complete grid.",
      "In LabelGenerator: Advanced content features added, including Field Mapping for CSV columns, Barcode/QR Code generation, and Serial Number Auto-Increment.",
    ]
  },
    {
  "version": "v9.29.0-alpha",
  "date": "2025-10-31",
  "changes": [
    "In Converter: Major refactor of the page from a simple converter to a comprehensive 'Data Tools' hub.",
    "In Converter: Added a new 'CSV Viewer & Editor' tool to load, edit, and save CSV data in a table.",
    "In Converter: Added a 'Transpose CSV' tool to swap the rows and columns of CSV data.",
    "In Converter: Added a 'Pivot CSV' tool to summarize data with field selection and aggregation functions (COUNT, SUM, AVG, etc.).",
    "In Converter: Implemented a new tabbed interface to organize the original converter and the new CSV tools.",
    "In Converter: Replaced the generic download button with specific 'Download CSV' and 'Download JSON' buttons.",
  ]
},
    {
    "version": "v9.28.0-alpha", 
    "date": "2025-10-31",
    "changes": [
        "In FoodTrackr: Added day navigation to the Dashboard, allowing users to view summaries for previous days or return to 'Today' using new 'Previous'/'Next' buttons.",
        "In FoodTrackr: Upgraded the Dashboard's 'Nutrients' table. It now sums all available data from `baseNutrients` (e.g., Fiber, Sugar, Sodium, Saturated Fat) for items logged via search, providing a much more detailed breakdown beyond the four main macros.",
        "In FoodTrackr: The Dashboard now maintains its state, remembering which day you were viewing when switching between tabs.",
        "In FoodTrackr: Re-organized the Dashboard layout to place the macro chart alongside the new detailed nutrients table for a better comparison.",
        "In FoodTrackr: Streamlined the 'Log Food' workflow; the entry form is now hidden by default and appears only when an item is selected for logging or editing.",
        "In FoodTrackr: Made the main app layout wider (1200px) for a more spacious, 'flush' feel on larger screens.",
        "In FoodTrackr: Fixed a bug where the product details modal would fail to load an image, even if one was visible in the search results. The modal now correctly gathers all available images.",
        "In FoodTrackr: Improved image rendering logic to robustly handle old log items with invalid `imageUrl` data (e.g., a 'null' string), defaulting to a placeholder to prevent broken image icons."
    ]
    },
    {
    "version": "v9.27.0-alpha", 
    "date": "2025-10-28",
    "changes": [
        "In FoodTrackr: Implemented a new 'Copy/Move' feature, allowing log items from 'Today's Log' or 'History' to be duplicated or moved to a new date, time, and section via a modal.",
        "In FoodTrackr: Added product photos to all relevant locations, including 'Today's Log', the 'History' table, 'Frequently Logged' list, and 'Foods & Meals' management tab for a richer visual experience.",
        "In FoodTrackr: Overhauled the 'Log Food' tab layout, re-introducing the multi-column grid (Breakfast, Brunch, Lunch, etc.) and a centered 'Drinks' section.",
        "In FoodTrackr: Added a dedicated 'Add Food' section with quick-access buttons for Search, Frequent, Meals, Foods, and Manual Entry.",
        "In FoodTrackr: Streamlined meal creation by removing the manual 'Create a Meal' builder. Users can now save all items in a daily log section (e.g., 'Lunch') directly as a new meal using a 'Save' icon.",
        "In FoodTrackr: Added a 'Today's Nutrients' summary table to the Dashboard tab for an at-a-glance view of daily totals.",
        "In FoodTrackr: Renamed the 'My Foods' tab to 'Foods & Meals' to clarify its purpose as a management area for saved favorites and meals.",
    ]
    },
    {
    "version": "v9.26.1-alpha", 
    "date": "2025-10-27",
    "changes": [
        "In the Logger: Added a distinct visual indicator when editing a log entry for better clarity.",
        "In the Logger: Changed 'Frequent Activity Combos' to dynamically display the top 5 most logged 'Activity @ Location' combinations based on user data.",
        "In the Logger: Clicking a 'Frequent Activity Combo' button now immediately logs the entry instead of just pre-filling the form."
    ]
    },
    {
    "version": "v9.26.0-alpha",
    "date": "2025-10-27",
    "changes": [
        "In FoodTrackr: Re-categorized log sections into 'Breakfast', 'Lunch', 'Dinner', 'Brunch', 'Afternoon Tea', 'Puddings', and 'Drinks'.",
        "In FoodTrackr: Enabled drag-and-drop re-categorization of items between the new daily log sections.",
        "In FoodTrackr: Relocated the 'Today's Log' sections from 'History' to the 'Log Food' tab for a more intuitive logging workflow.",
        "In FoodTrackr: The 'History' tab is now dedicated to the full, filterable history table.",
        "In FoodTrackr: Added the application's SVG favicon.",
        "In FoodTrackr: Fixed a bug where a developer comment was visible on the page."
    ]
    },
    {
    "version": "v9.25.1-alpha",
    "date": "2025-10-22",
    "changes": [
        "In PDF Tools: Added option to edit another PDF on each mode.",
        "In PDF Tools: Fixed dark/night mode toggle sync."
    ]
    },
    {
    "version": "v9.25.0-alpha",
    "date": "2025-10-22",
    "changes": [
        "In the Template Generator: Redesigned the template selection on the 'Use Templates' page with a two-panel layout, featuring a folder list on the left and a template list on the right for easier navigation.",
        "In the Template Generator: Added a search bar to quickly filter templates by name.",
        "In the Template Generator: The three main steps on the 'Use Templates' page are now collapsible sections to improve focus and reduce clutter.",
        "In the Template Generator: Template list items now display the version description and target audience more clearly, aiding in faster template identification.",
        "In the Template Generator: Corrected low-contrast text elements across the application to ensure readability in dark mode.",
        "In the Template Generator: Improved the color contrast of the 'target audience' label to make it easily readable in light mode."
    ]
},
    {
        "version": "v9.24.1-alpha",
        "date": "2025-10-21",
        "changes": [
            "Complete visual overhaul of Dark Mode for the Email Template Generator, focusing on readability and a professional aesthetic.",
            "Live, real-time theme syncing added. Dark and light mode settings now sync instantly across all open tabs and devices without needing a page refresh.",
            "Theme toggle button has been updated with new SVG icons to match the design standard used across other LifeBlogging applications.",
            "Fixed major issues where headings and primary text were nearly invisible in dark mode.",
            "Addressed problems with both excessively high and low contrast areas in dark mode.",
            "When a pronoun or time preset is selected, the corresponding form fields are now correctly made read-only to prevent accidental edits.",
        ]
    },
    {
    "version": "v9.24.0-alpha",
    "date": "2025-10-20",
    "changes": [
        "Dark mode preference now syncs with your Firebase Account Page across the LifeBlogging hub.",
        "Added a 'Scheduled Time' input in the 'Use Templates' tab. This automatically populates the `{{Greeting}}` placeholder based on the time you enter, making it easy to prepare emails in advance.",
    ]
    },
    {
    "version": "v9.23.0-alpha",
    "date": "2025-10-20",
    "changes": [
        "In PDF Tools: Introduced the 'ADF Scan Fixer' tool to automatically correct PDFs where every second page is scanned upside down, a common issue with duplex scanning.",
    ]
    },
    {
    "version": "v9.22.0-alpha",
    "date": "2025-10-19",
    "changes": [
        "In FoodTrackr: Initial release of the FoodTrackr application for comprehensive food and macronutrient logging.",
        "In FoodTrackr: Added dashboard with daily nutritional summary and macro chart.",
        "In FoodTrackr: Implemented Open Food Facts API for barcode and product name search.",
        "In FoodTrackr: Enabled manual entry for custom foods and nutritional information.",
        "In FoodTrackr: Added ability to create, save, and edit custom meals and favorite foods.",
        "In FoodTrackr: Implemented 'Frequently Logged' section for quick-adding common foods.",
        "In FoodTrackr: Created a detailed product info popup with a full image scrollwheel, expanded nutritional data (Nutri-Score, Eco-Score, NOVA), and ingredient/allergen information.",
        "In FoodTrackr: Added 'Quick Quantity' buttons (e.g., Serving, Half, Whole) to the info popup for faster logging.",
        "In FoodTrackr: Favorites are now starred and prioritized at the top of API search results.",
        "In FoodTrackr: Fixed critical bugs related to package quantity calculations, service worker registration, and various JavaScript errors."
    ]
},
    {
    "version": "v9.21.0-alpha",
    "date": "2025-10-17",
    "changes": [
        "In the Template Generator: Added latest updated time to Conflict Sync Modal. ",
        "In the Template Generator: Bug fix to Pronoun presets auto-fill detection feature.",
        "In PDF Tools: Added a crop PDF feature.",
        "In PDF Tools: Added a stitch/cut PDF page tool.",
    ]
    },
    {
    "version": "v9.20.0-alpha",
    "date": "2025-10-15",
    "changes": [
        "In the Label Generator: Added a 'Maximize layout from label size' option to automatically calculate the most efficient grid.",
        "In the Label Generator: Added a 'Grid Alignment' control for positioning the entire block of labels on the page.",
        "In the Label Generator: The Suspension File Tab template now defaults to 54x14mm with cut lines enabled for a faster workflow.",
        "In the Label Generator: Fixed a visual bug to ensure the on-screen preview's label borders perfectly match the final print output for clean cutting.",
    ]
    },
    {
    version: "v9.19.0-alpha",
    date: "2025-10-14",
    changes: [
    "In LabelGenerator: Added multi-page printing capability to handle large CSV imports across all templates.",
    "In LabelGenerator: Introduced an 'Envelope' template for printing directly onto standard envelope sizes.",
    "In LabelGenerator: Added a dedicated 'Suspension File Tab' template with presets for plain card and pre-punched sheets.",
    "In LabelGenerator: Included a 'Print Cut Lines' option for the Suspension File Tab template.",
    "In LabelGenerator: Added a 'First row is a header' checkbox to ignore header rows in CSV imports.",
    "In LabelGenerator: The UI now dynamically shows/hides controls relevant to the selected template type.",
    "In LabelGenerator: Reorganized presets into logical groups for easier navigation.",
    "In LabelGenerator: In Envelope mode, the label is now selected by default to streamline workflow.",
    "In LabelGenerator: Fixed a critical issue that prevented multi-page printing from CSV data.",
    "In LabelGenerator: Ensured the print output is correctly centered, matching the on-screen preview.",
    "In LabelGenerator: Resolved a bug causing incorrect margins on all pages after the first.",
    "In LabelGenerator: Corrected print styles to ensure top and bottom margins are equal.",
    "In LabelGenerator: Fixed a CSS issue to prevent the main UI from appearing on printed pages.",
    "In LabelGenerator: Adjusted presets to prevent extra blank pages from being printed.",
    ]
    },
    {
        version: "v9.18.6-alpha",
        date: "2025-10-05",
        changes: [
            "In PDF Tools: Fixed the core functionality for the 'Organize PDF' tool. Users can now upload a PDF to see page thumbnails.",
            "In PDF Tools: Fixed a critical 'detached ArrayBuffer' error that occurred when saving changes in the 'Organize PDF' tool, ensuring the file can be processed and saved correctly.",
        ]
    },
    {
        version: "v9.18.5-alpha",
        date: "2025-10-03",
        changes: [
            "In the Email Template Generator: Added quick-edit functionality; selecting a template now loads it in the editor.",
            "In the Email Template Generator: Now displays the target audience in brackets within the template selection dropdown.",
            "In the Email Template Generator: Enhanced template management with options to duplicate a template or add a new blank version.",
            "In the Email Template Generator: Fixed a bug that incorrectly allowed placeholders to be dragged into the subject line.",
        ]
    },
    {
        version: "v9.18.4-alpha",
        date: "2025-10-02",
        changes: [
            "In the Hub: Re-ordered the apps to more accurately represent frequency of each app accessed.",
        ]
    },
    {
    version: "v9.18.3-alpha",
    date: "2025-10-01",
    changes: [
        "In the Email Template Generator: Enhanced the Pronoun Presets to include a wider range of pronoun types (subjective, objective, possessive, and reflexive).",
        "In the Email Template Generator: Moved the 'How to use Pronoun Presets' guide to the 'Manage Templates' tab for better contextual relevance.",
        "In the Email Template Generator: Fixed a visibility issue where the pronoun guide was unreadable in light mode.",
        "In the Email Template Generator: Improved the layout by relocating the Pronoun Presets to Step 1 for a more logical workflow.",
    ]
    },
    {
        version: "v9.18.2-alpha",
        date: "2025-09-29",
        changes: [
            "In the Timestamp Converter: Added a function to convert Excel & Google Sheet serial numbers (e.g. 45956) into readable dates (26 October 2025).",
        ]
    },
    {
        version: "v9.18.1-alpha",
        date: "2025-09-29",
        changes: [
            "In the Label Generator: Added separate controls for vertical and horizontal gaps between labels for more precise layout adjustments.",
            "In the Label Generator: The 'Auto-fit to page' options for label width and height are now enabled by default for a more intuitive user experience.",
        ]
    },
    {
        version: "v9.18.0-alpha",
        date: "2025-09-28",
        changes: [
            "In the Email Template Generator: Enhanced Folder Management: The folder input field now suggests existing folders and allows for the creation of new ones seamlessly.",
            "In the Email Template Generator: Improved Template Organization: The 'Manage Templates' view now groups templates by folder, making them much easier to navigate.",
            "In the Email Template Generator: Quick 'Use Latest' Access: Added a 'Use Latest' button directly to each template in the management list, allowing for one-click use of the most recent version without needing to expand the version history.",
            "In the Email Template Generator: Intuitive Collapse/Expand Icons: Replaced text links with rotating triangle icons for a clearer visual cue on expandable sections.",
            "In the Email Template Generator: Consistent Dark Mode Toggle: Updated the dark mode switcher to match the style and functionality of other applications in the Lifeblogging hub.",
            "In the Email Template Generator: Fixed Placeholder Saving: Resolved an issue where a newly added placeholder would not save correctly without a workaround.",
            "In the Email Template Generator: Resolved Sync Loop: Corrected the Firebase synchronization logic to eliminate the infinite loop of 'checking for conflicts' messages that spammed the developer console.",
        ]
    },
    {
    version: "v9.17.0-alpha",
    date: "2025-09-28",
    changes: [
        "In the Color Palette Generator: Added the ability to create and save custom palettes from individual colors.",
        "In the Color Palette Generator: Users can now edit saved custom palettes, including adding, removing, or changing colors.",
        "In the Color Palette Generator: Implemented a feature to add descriptive labels to saved palettes and a filter to search by those labels.",
        "In the Color Palette Generator: Added a full range of default Tailwind CSS colors for more comprehensive palette generation.",
    ]
    },
    {
        version: "v9.16.0-alpha",
        date: "2025-09-28",
        changes: [
            "All: Update links to apps and tools to be more accurate to their official title.",
        ]
    },
    {
        version: "v9.15.2-alpha",
        date: "2025-09-28",
        changes: [
            "In the MediManagr: Added basic contact lens tracking features.",
            "All: Updated favicons."
        ]
    },
    {
        version: "v9.15.1-alpha",
        date: "2025-09-27",
        changes: [
            "Added the WarrantyTrackr app to manage product warranties, with RecipeManagr integration for importing appliances."
        ]
    },
    {
    version: "v9.15.0-alpha",
    date: "2025-09-25",
    changes: [
        "In Email Template Generator: Users can now generate drafts and load directly into Gmail once authorized.",
        "In Email Template Generator: Improved folder layout, dark mode toggle, and latest template updated time is now readily available.",
        
    ]
    },
    {
        version: "v9.14.0-alpha",
        date: "2025-09-23",
        changes: [
        "In MediManagr: Fixed a layout issue on the 'Record Doses' page where the schedule would overflow on mobile devices.",
        "In MediManagr: Added clearer visual feedback when logging a dose from the schedule modal to confirm the action was successful.",
        "In MediManagr: Corrected a bug where the reminder time for scheduled doses was not being saved, causing it to display as 'N/A' in the history table.",
        "In MediManagr: Implemented a check to prevent users from logging more scheduled doses than required for a given day from the calendar view.",
        "In MediManagr: Users can now edit the stock batch of a previously logged dose directly from the history tab's edit modal.",
    ]
    },
    {
        version: "v9.13.0-alpha",
        date: "2025-09-23",
        changes: [
            "In the Hub: Introduced a new 'Color Palette Generator' tool.",
            "In the Color Palette Generator: The color picker now displays detailed information about the selected color, including the closest Tailwind CSS class, HEX code, RGB values, and HSL values.",
        ]
    },
    {
        version: "v9.12.2-alpha",
        date: "2025-09-19",
        changes: [
        "In the Email Template Generator: Added Conflict Resolution UI: When a sync conflict is found, a new modal now appears, allowing users to compare versions and choose whether to keep the local or cloud data.",
        "In the Email Template Generator: Implemented Live Syncing: Changes to templates (creating, editing, archiving) are now automatically saved to the cloud in real-time while signed in.",
        "In the Email Template Generator: Added Live Sync Status Indicator: The main UI now includes a status badge that provides instant feedback on the current sync state (e.g., 'Synced', 'Syncing...', 'Unsynced Changes').",
        "In the Email Template Generator: Fixed Critical Sync Bug: Resolved a recurring issue where the conflict modal would reappear after being resolved. The fix ensures the comparison logic is deterministic by ignoring timestamps and unstable object property order, focusing purely on content.",
        "In the Email Template Generator: Fixed Sync Race Condition: The 'Apply Resolutions' button now enters a disabled, loading state to prevent page reloads before the cloud save is complete, which previously caused conflicts to reappear.",
    ]
    },
    {
        version: "v9.12.1-alpha",
        date: "2025-09-16",
        changes: [
        "In PDF Tools: Improved the unlocking engine to successfully process files with non-standard or slightly corrupted structures.",
        "In PDF Tools: Fixed a bug where incorrect 'wrong password' errors were shown for corrupted files.",
        "In PDF Tools: Added a new alert with instructions on how to repair corrupted PDFs using the 'Print to PDF' method.",
        ]
    },
    {
        version: "v9.12.0-alpha",
        date: "2025-09-16",
        changes: [
            "In the Email Template Generator: The notification for copying generated text is now clearer and more prominent.",
            "In the Email Template Generator: Added smarter template saving logic to prevent accidental creation of duplicate templates with the same name.",
            "In the Email Template Generator: Users can now define custom options for dropdown placeholders.",
            "In the Email Template Generator: Fixed a bug that caused an error when saving templates that included dropdown placeholders.",
        ]
    },
    {
        version: "v9.11.1-alpha",
        date: "2025-09-15",
        changes: [
            "In the Mergetool: Added ability to reorder placeholder descriptions.",
            "In the Mergetool: Added placeholder descriptions.",
        ]
    },
    {
        version: "v9.11.0",
        date: "2025-09-15",
        changes: [
            "In the Merge Generator: Saving an existing template now creates a new version instead of overwriting, preserving the template's history.",
            "Added a version dropdown in the 'Use Templates' tab to select and load any version of a template.",
            "Added the ability to edit the content of any past version in-place (with confirmation).",
            "Added 'Duplicate as New Version' to branch from any past version.",
            "Added 'Duplicate as New Template' to create an entirely new template from a single version.",
            "Added a '+ Add Blank New Version' button to start a fresh revision within a template.",
            "Added 'Duplicate Template' to clone an entire template and its full version history.",
            "Overhauled the 'Manage Templates' view with an expandable version history and granular action buttons for each version.",
            "Added a 'Use' button to quickly load any specific version directly from the management tab.",
            "The application will now automatically migrate older, non-versioned templates to the new versioned format.",
            "Fixed a critical bug in the template replacement engine, making it more robust. It can now correctly handle placeholders that include special characters (e.g., parentheses, brackets) in their names.",
        ]
    },
    {
        version: "v9.10.0-alpha",
        date: "2025-09-15",
        changes: [
            "In the Hub: Added a new 'PDF Tools' suite, accessible from the main hub.",
            "In PDF Tools: Added features to organize, merge, and extract pages from PDF files.",
            "In PDF Tools: Added capabilities for signing, adding text, redacting, and watermarking PDFs.",
            "In PDF Tools: Implemented tools to convert PDFs to images and vice-versa.",
            "In PDF Tools: Added options for flattening, protecting, and unlocking PDF files.",
        ]
    },
    {
    version: "v9.9.2-alpha",
    date: "2025-09-14",
    changes: [
        "In MediManagr: Fixed a significant layout issue on the 'Record Doses' page where the 'Scheduled Doses' calendar would overflow both horizontally and vertically on mobile devices, making it difficult to use. The calendar is now properly constrained to the screen.",
    ]
    },
    {
        version: "v9.9.1-alpha",
        date: "2025-09-14",
        changes: [
            "In the Text/Merge Generator: Renamed the tool to 'Email Template Generator' to better reflect its purpose.",
            "In the Email Template Generator: Implemented automatic syncing of templates with Firebase when a user is logged in.",
            "In the Email Template Generator: Updated the Firebase data structure to be consistent with the Analyser app for better data integration.",
            "In the Email Template Generator: Fixed a bug that was preventing templates from being loaded from Firebase.",
        ]
    },
    {
        version: "v9.9.0-alpha",
        date: "2025-09-12",
        changes: [
            "In HydrationTrackr: The dashboard now shows your daily intake as a percentage of your goal, and also displays the remaining amount needed to drink to reach your goal.",
            "In HydrationTrackr: You can now export your entire hydration history to a CSV file from the Settings > Data Management section.",
            "In HydrationTrackr: When importing data from a WaterMinder CSV, the specific daily goal from the file is now correctly imported for each entry.",
            "In HydrationTrackr: Generic CSV imports now support a 'dailyGoal' column to allow for historical goals to be imported.",
            "In HydrationTrackr: The internal status for a logged drink has been updated from 'taken' to 'drank' for better clarity and consistency.",
            "In HydrationTrackr: The 'fileSource' for all data logged within the app is now consistently set to 'HydrationTrackr', making it easier to distinguish from imported data in the Analyser App.",
        ]
    },
    {
        version: "v9.8.0-alpha",
        date: "2025-09-12",
        changes: [
            "In the Hub: Added a new 'Label Generator' tool, accessible from the main hub.",
            "In the Text/Merge Generator: Implemented auto-syncing to Firebase whenever a new template is created.",
            "In the Text/Merge Generator: Fixed a bug that was preventing the navigation tabs from working correctly.",
            "In the Text/Merge Generator: Removed the Google Drive sync option.",
            "In the Text/Merge Generator: Added a 'Back to Hub' button and the current version number for consistency with other apps.",
        ]
    },
    {
        version: "v9.7.4-alpha",
        date: "2025-09-10",
        changes: [
            "In the Text/Merge Generator: Bug fix.",
        ]
    },
    {
        version: "v9.7.3-alpha",
        date: "2025-09-10",
        changes: [
            "In the Text/Merge Generator: Bug fix.",
        ]
    },
    {
        version: "v9.7.2-alpha",
        date: "2025-09-09",
        changes: [
            "In the Text/Merge Generator: Bug fix."
        ]
    },
    {
        version: "v9.7.1-alpha",
        date: "2025-09-09",
        changes: [
            "Released Text/Merge Generator: The tool is now integrated into the main Lifeblogging Hub with a new icon and category for simple text merges."
        ]
    },
    {
        version: "v9.7.0-alpha",
        date: "2025-09-09",
        changes: [
            "In RecipeManagr: Users can now link recipes to each other. A new multi-select option in the recipe editor allows for creating relationships between recipes, which are then displayed in the recipe detail view.",
            "In RecipeManagr: Fixed a bug where the theme toggle was unresponsive, and implemented local storage persistence for the user's light/dark mode preference.",
            "In RecipeManagr: Inline comments (tips) for ingredients and instructions are now editable directly from the recipe detail modal by clicking on the note.",
            "In RecipeManagr: Introduced a new 'Timeline' tab that displays a complete, reverse chronological history of all cooked recipes, conveniently grouped by year."
        ]
    },
    {
    version: "v9.6.0-alpha",
    date: "2025-09-09",
    changes: [
        "In HydrationTrackr: Introduced a dual streak system on the dashboard, now tracking both consecutive days of meeting the hydration goal (Goal Streak) and consecutive days of logging any amount (Log Streak).",
        "In HydrationTrackr: Users can now add notes to custom hydration entries, and these notes are visible in the history table.",
        "In HydrationTrackr: The history table now also displays any tags associated with an entry, providing more context at a glance.",
        "In HydrationTrackr: Fixed a UI bug where the multi-selection bar in the history view had poor contrast in dark mode.",
        "In HydrationTrackr: Corrected the streak calculation logic to ensure the log streak starts at 1 on the first day data is entered.",
        ]
     },
     {
        version: "v9.5.0-alpha",
        date: "2025-09-07",
        changes: [
            "In HydrationTrackr: Fixed a critical bug where dates from WaterMinder CSV imports were incorrectly parsed as MM/DD/YYYY, causing entries to be logged in the future. The importer now correctly handles the DD/MM/YYYY format.",
            "In HydrationTrackr: Added the ability for users to edit past hydration entries. From the history table, users can now modify the date, time, drink type, and amount of any log.",
            "In HydrationTrackr: Implemented entry deletion, allowing users to remove individual logs from their history via the new edit modal.",
            "In HydrationTrackr: Introduced a bulk actions bar on the history page, allowing users to select multiple entries at once and perform actions, starting with bulk deletion."
        ]
    },
    {
        version: "v9.4.0-alpha",
        date: "2025-09-06",
        changes: [
            "In HydrationTrackr: Overhauled the data model to be consistent with other apps, now writing to a dedicated 'hydrationtrackr' collection and including detailed metadata for both the collection and each individual entry (e.g., `attributeName`, `attributeValue`, `status`, `uploadedBy`).",
            "In HydrationTrackr: Improved mobile accessibility by replacing top tabs with a more user-friendly bottom navigation bar.",
            "In HydrationTrackr: Added a CSV import feature and the ability to log entries with a custom date and time, which now defaults to the current time.",
            "In HydrationTrackr: Implemented backward compatibility to ensure older data entries remain visible and functional.",
        ]
    },
    {
        version: "v9.3.1-alpha",
        date: "2025-09-06",
        changes: [
            "In HydrationTrackr: Added the project version number to the top-right corner of the page for consistency with other hub applications."
        ]
    },
    {
        version: "v9.3.0-alpha",
        date: "2025-09-06",
        changes: [
            "In the Hub: Integrated the new HydrationTrackr app, accessible from the main hub.",
            "In the Hub: Updated the Service Worker to dynamically use the latest version from the changelog for caching, improving update reliability.",
            "In the HydrationTrackr: Added a 'Back to Hub' link for consistent navigation across all applications.",
            "In the Hub: Added HydrationTrackr to the list of cached applications for offline use in the service worker."
        ]
    },
    {
        version: "v9.2.0-alpha",
        date: "2025-09-06",
        changes: [
            "In RecipeManagr: Fixed a critical bug that caused ingredients to display as 'undefined' when importing recipes with special characters or from certain JSON-LD formats.",
            "In RecipeManagr: Improved the recipe import logic to correctly identify section headings (e.g., `[Sauce]`) in various formats, preventing them from being misinterpreted as recipe steps.",
            "In RecipeManagr: Added the ability for users to click on ingredients and instructions in the recipe detail view to strike them through, useful for tracking progress while cooking.",
            "In RecipeManagr: Implemented a new feature allowing users to add and manage an 'Approved By' list for each recipe to keep track of who enjoyed the meal.",
            "In RecipeManagr: Fixed a visual bug where using 'Select all in Label' would not update the selection count display.",
        ]
    },
    {
    version: "v9.1.0-alpha",
    date: "2025-09-05",
    changes: [
        "In the Analyser: Fixed a critical bug where dates in DD/MM/YYYY format were not being sorted chronologically in the data table.",
        "In the Analyser: Resolved an issue where clicking on a table column header did not correctly toggle between ascending and descending sort order.",
        "In the Analyser: Added a new feature allowing users to select the number of entries displayed per page in the data table for better navigation of large datasets.",
    ]
    },
    {
        version: "v9.0.0-alpha",
        date: "2025-09-02",
        changes: [
            "Hub: Introduced RecipeManagr, a powerful new app for managing your digital recipe collection.",
            "In RecipeManagr: Store detailed recipes with ingredients, instructions, and metadata like cooking times and ratings.",
            "In RecipeManagr: Import recipes in bulk from services like RecipeSage via URL or file upload (.txt and .jsonld).",
            "In RecipeManagr: Includes features like a shopping list generator, appliance management, and unit conversion.",
        ]
    },
    {
        version: "v8.11.0-alpha",
        date: "2025-09-01",
        changes: [
            "In the Hub: Introduced a dedicated Account page, replacing the previous dropdown menu for a more robust user management experience.",
            "In Account: Implemented Dark Mode on the new Account page, ensuring theme consistency across the hub.",
            "In Account: Added a comprehensive Data Management section, allowing users to export all their data from every app into a single JSON file, and import it back.",
            "In Account: Introduced a secure account deletion feature, allowing users to permanently remove their account and all associated data.",
            "In Account: Added functionality for linking and unlinking third-party accounts, starting with Google.",
        ]
    },
    {
        version: "v8.10.0-alpha",
        date: "2025-08-31",
        changes: [
            "In MediManagr: The 'Record Doses' page is now optimized for mobile devices, featuring a swipeable single-day view for scheduled doses on smaller screens.",
            "In MediManagr: Dose entries in the full-month calendar on the 'History' tab are now clickable, opening the edit modal.",
            "In MediManagr: The history table now correctly displays the scheduled time for doses logged via the calendar in the 'Dose Reminder Sent At' column.",
            "In MediManagr: Added a note to the data import guide clarifying that ISO 8601 dates use UTC time.",
        ]
    },
    {
    version: "v8.9.3-alpha",
    date: "2025-08-30",
    changes: [
        "In the Logger: Data now refreshes automatically in the Dailies section after adding entries via quick log.",
        "In the Logger: Users can now mark Reviewed Days as not reviewed after submission, and other visual improvements.",
    ]
    },
    {
    version: "v8.9.2-alpha",
    date: "2025-08-30",
    changes: [
        "In PodTrackr: Fixed a critical bug where the 'View History' buttons for specific podcasts and episodes incorrectly displayed the entire listening history instead of a filtered view.",
        "In PodTrackr: Resolved an issue that caused long loading times for podcast episode pages and fixed a related console error.",
        "In PodTrackr: Corrected a bug that showed 'No history for undefined' for episodes that had not been listened to yet.",
        "In PodTrackr: On a podcast's detail page, episodes that have been listened to are now highlighted with an italicized title and a green 'listened' button for better visibility.",
        "In PodTrackr: Users can now add a podcast to their Listenlist directly from the podcast's main page.",
        ]
    },
    {
        version: "v8.9.1-alpha",
        date: "2025-08-30",
        changes: [
            "In the Analyser: Fixed an issue where importing data from CSV or JSON files would not apply the correct metadata. Imports now correctly include the 'imported' tag, the file source, and the original file name.",
        ]
    },
    {
        version: "v8.9.0-alpha",
        date: "2025-08-29",
        changes: [
            "In the Analyser: Added a note to the importer recommending users import no more than 500 entries at a time to ensure stability.",
            "In the Analyser: Implemented data pagination in the data table to improve performance with large datasets.",
            "In the Analyser: Users can now select which columns to display for each collection, and these preferences are saved.",
        ]
    },
    {
        version: "v8.8.0-alpha",
        date: "2025-08-29",
        changes: [
            "In the Hub: Re-organized the main page into 'Apps' and 'Tools' sections.",
            "In the Hub: Introduced a new CSV to JSON (and vice-versa) converter tool.",
            "In the Hub: Added a new Timestamp Converter tool for handling timezones and various time formats.",
        ]
    },
    {
    version: "v8.7.1-alpha",
    date: "2025-08-28",
    changes: [
        "All: Updated the icon(512x512) for the entire application.",
        "In the Analyser: It is now possible to import more than 500 entries at one time."
        ]
    },
    {
    version: "v8.7.0-alpha",
    date: "2025-08-28",
    changes: [
        "In the Logger: Merged the 'Dailies' app functionality directly into the Logger page for a more streamlined experience.",
        "In the Logger: The separate '/dailies' page has been deprecated and is no longer needed.",
        "In the Logger (Dailies): Fixed an issue where the triage view incorrectly stated a log was 'Moved from' a date when it was the original log date.",
        "In the Logger (Dailies): The calendar heatmap now displays a checkmark icon for reviewed days, preserving the color gradient for completion status.",
        "In the Logger: Restored the original narrower layout and styling for a more focused user interface.",
        "In the Logger: Added app icons to the 'Logger' and 'Dailies' section headers for better visual identification.",
        "In the Logger: The 'Back to Hub' button has been restyled to be consistent with other applications in the hub.",
        ]
    },
    {
        version: "v8.6.0-alpha",
        date: "2025-08-28",
        changes: [
            "In PodTrackr: Implemented a routing system, allowing tabs to function as separate pages and enabling browser back/forward navigation.",
            "In PodTrackr: Added an option to log an episode with an 'unknown' listen date.",
            "In PodTrackr: The Listenlist now displays more detailed information, including the date an episode was added, its original publishing date, and its duration.",
        ]
    },
    {
        version: "v8.5.0-alpha",
        date: "2025-08-27",
        changes: [
            "In Dailies: Manual entries from the Logger/Analyser can now be assigned a specific day, improving daily overviews without altering original data.",
            "In Dailies: Visual improvements in dark mode.",
           ]
    },
    {
        version: "v8.4.1-alpha",
        date: "2025-08-27",
        changes: [
            "In Dailies: Added dark mode, current version information, and the favicon.",
            "In the Hub: Updated MediManagr link.",
           ]
    },
    {
        version: "v8.4.0-alpha",
        date: "2025-08-27",
        changes: [
            "Hub: Introduced Dailies, a new app for tracking daily task completion with a heatmap-style calendar view.",
            "In Dailies: Users can define a daily plan with required tasks and track their completion percentage.",
            "In Dailies: The app provides year, month, and week views of your daily task history.",
        ]
    },
    {
        version: "v8.3.0-alpha",
        date: "2025-08-25",
        changes: [
            "In the MediManagr: Updated name of app from 'MediManager' to 'MediManagr' in line with the other apps.",
            "In the MediManagr: Updated streak calculation logic - imported doses are now included as part of the streak, assuming it meets criteria.",
            "In the MediManagr: Added bar charts and pie charts to visualise overall spread of different medicines on the Dashboard.",
        ]
    },


    {
        version: "v8.2.2-alpha",
        date: "2025-08-25",
        changes: [
            "All: Added favicons to every page.",
        ]
    },
    {
        version: "v8.2.1-alpha",
        date: "2025-08-25",
        changes: [
            "In PodTrackr: Added a meta field for SEO.",
        ]
    },
    {
        version: "v8.2.0-alpha",
        date: "2025-08-25",
        changes: [
            "All: Updated the frequency of data refreshes in the Mood Widget in release v1.1.0-dev.",
            "In the Logger: Visual update to Activity & Location.",
            "In the MediManager: Bugfix with scheduled doses not appearing as taken if it was not taken on time.",
        ]
    },
     {
        version: "v8.1.0-alpha",
        date: "2025-08-25",
        changes: [
            "In the MediManager: The 'Record Doses' page is now optimized for mobile devices, featuring a swipeable single-day view for scheduled doses on smaller screens.",
            "In the MediManager: Fixed a bug where the dose logging modal would not appear for future scheduled doses. The modal will now correctly appear for any scheduled dose that has not yet been logged.",
        ]
    },
    {
        version: "v8.0.1-alpha",
        date: "2025-08-25",
        changes: [
            "In PodTrackr: Added a link back to the Hub page for consistency.",
            "In PodTrackr: Updated dark mode logic to align with user settings across the hub.",
        ]
    },
    {
        version: "v8.0.0-alpha",
        date: "2025-08-25",
        changes: [
            "Hub: Introduced PodTrackr, a new app for tracking podcast listening history.",
            "In PodTrackr: Users can now search for any podcast via the Podcast Index API and add them to a personal library.",
            "In PodTrackr: View detailed podcast pages, including full episode lists and descriptions.",
            "In PodTrackr: Log listened episodes with specific dates/times and add a star rating.",
            "In PodTrackr: View personal listening history and statistics, filterable by podcast or episode.",
            "In PodTrackr: Added a 'Listenlist' to save both podcasts and individual episodes for later.",
        ]
    },
    {
        version: "v7.19.0-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Imported data with a reminder time but no 'taken' status/date will now appear as unknown in the history calendar.",
            "In the MediManager: Added a 'Stock will run out on' view on dashboard, assuming taking at correct times all the time.",
            "In the MediManager: Added 'Unknown expiry date' option (choosing this will default to the expiry date in either 1 month, or the date the supply is calculated to run out, whichever is sooner).",
            "In the MediManager: You can no longer edit imported data. You can still apply tags to doses.",
        ]
    },
    {
        version: "v7.18.1-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Fixed import bug where any value in the taken column was written as 'Taken'.",
        ]
    },
    {
        version: "v7.18.0-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Users can now specify a One-off dosage (does not affect scheduled doses).",
            "In the MediManager: Users can now specify dosage sizes from specific days without creating a new Medicine ie. it may decrease/increase from a certain day.",
            "In the MediManager: Updated the importing data guide.",
        ]
    },
    {
        version: "v7.17.0-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: The importer now imports 'Reminders' column from apps that may record this data.",
            "In the MediManager: Imported data now has updated metadata and tags. 'Tags' on Medicines are now called 'Labels'.",
            "In the MediManager: Added a guide to the import process.",
            "In the MediManager: Users can now review the data being imported before confirming.",

        ]
    },
    {
        version: "v7.16.0-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Made improvements to the Import Data function.",
            "Updated .gitignore file.",
        ]
    },
    {
        version: "v7.15.1-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Stock count bug fix v2.",
        ]
    },
    {
        version: "v7.15.0-alpha",
        date: "2025-08-24",
        changes: [
            "In the MediManager: Stock count bug fix.",
            "In the MediManager: The 'skip' dose button has been re-instated.",
            "In the MediManager: The log dose menu now shows which medicine stock the dose will be taken from.",
            "In the MediManager: The Batch field is now disabled in the edit dose menu.",
        ]
    },
    {
        version: "v7.14.0-alpha",
        date: "2025-08-23",
        changes: [
            "In the MediManager: Fixed issue with schedule logging calendar being off-set by 1 day, and 1 hour.",
            "In the MediManager: Updated the stock counting logic.",
            "In the MediManager: Introduced more dose logging options: when you log a past-due dose from the schedule, you can now choose to log the dose as 'Taken on Time' or 'Taken Now' with a single click, or at a custom date and time.",
            "In the MediManager: Introduced a new full-calendar view in the History tab for a better visual overview of past doses.",
            "In the MediManager: Users can now edit existing medicine re-stocks.",
            "In the MediManager: Batch number is now displayed on each logged dose.",
        ]
    },
    {
        version: "v7.13.1-alpha",
        date: "2025-08-23",
        changes: [
            "In the MediManager: Medicine icon choices have been made clearer with a link to the Font Awesome library.",
            "In the MediManager: Tag filtering has been made easier with option to click existing tags.",
            "In the MediManager: Moved 'Stock Management' under Medicines and moved Schedule and Log one-off doses under 'Record Doses'.",
        ]
    },

    {
        version: "v7.13.0-alpha",
        date: "2025-08-23",
        changes: [
            "All: 1st release of the .apk with Mood widget for android devices.",
        "In the MediManager: Improved the stock tracking features - stock tab, view all current/expired stocks, log from specific stock, stock disposal visual reminders.",
        "In the MediManager: Last restocked data added.",
        "In the MediManager: Introduced notes to logging doses.",
        "In the MediManager: Introduced archive medicine feature.",
        "In the MediManager: Improved metadata handling.",
        "In the Analyser: Updated title heading of Analyser App to 'Lifeblogging & Self-Quantifying Analyser App'.",
        ]
    },
    {
        version: "v7.12.0-alpha",
        date: "2025-08-22",
        changes: [
            "In MediManager: Introduced feature - users can now select an icon and pick a colour for each medicine.",
            "In MediManager: Users can now filter medicines by applied tags.",
        ]
    },
    {
        version: "v7.11.1-alpha",
        date: "2025-08-22",
        changes: [
            "Bug fix.",
        ]
    },
    {
        version: "v7.11.0-alpha",
        date: "2025-08-22",
        changes: [
            "Updated manifest.json.",
        ]
    },
    {
        version: "v7.10.0-alpha",
        date: "2025-08-22",
        changes: [
            "In the Logger: Introduced new Energy item in the Quick Log section.",
        ]
    },
    {
        version: "v7.9.0-alpha",
        date: "2025-08-22",
        changes: [
            "In the Analyser: Introduced ability to display a second attribute on the Chart.",
            "In the Analyser: Moved the sort, search, and filter options to their own section to unify the analysis process.",
        ]
    },
    {
        version: "v7.8.1-alpha",
        date: "2025-08-21",
        changes: [
            "Moved live site from 'lifeblogging.hubblenet.uk' to simply 'lifeblogging.app'.",
            "In the App: Renamed App to Analyser for clearer identification and URL purposes.",
        ]
    },
    {
        version: "v7.8.0-alpha",
        date: "2025-08-21",
        changes: [
            "In the App: New function where users can select their own colour for the attribute name bubbles in the table.",
            "In the App: Users can sort by the data created time.",
            "In the App: Data points with the same data and time should now take data created time into consideration when loading.",
            "In the App: The data table headings now displays which column is currently being sorted.",
        ]
    },
    {
        version: "v7.7.0-alpha",
        date: "2025-08-20",
        changes: [
            "In the Logger: To ensure data accuracy, users can no longer enter data before page/elements have fully loaded.",
            "In the Logger: Activity and Location have been swapped around (visual change only).",
            "In the Logger: To improve data accuracy when adding lots of data at once, the time and date input field automatically refreshes after each entry.",
        ]
    },
    {
        version: "v7.6.0-alpha",
        date: "2025-08-20",
        changes: [
            "The MediManager title bar now displays with better formatting in line with the existing pages.",
            "Users can no longer log or edit data in the future.",
            "Added link to GitHub project to the Hub.",
        ]
    },
    {
        version: "v7.5.0-alpha",
        date: "2025-08-19",
        changes: [
            "Updated PWA files so the entire project is now covered, not just the logger, in preparation for further development.",
        ]
    },
    {
        version: "v7.4.0-alpha",
        date: "2025-08-19",
        changes: [
            "Launched MediManager: Create medicines, schedule, track and log medicine, restock and expiry dates. Export functions for full data control.",
        ]
    },
    {
        version: "v7.3.0-alpha",
        date: "2025-08-19",
        changes: [
            "Specific attribute names now display as colourful tags for easy visual identification.",
            "Chart filters time filters now apply to the Data Table.",
            "Introduced lots more specific options to the date filters in the Charts and Table.",
        ]
    },
    {
        version: "v7.2.0-alpha",
        date: "2025-08-18",
        changes: [
            "Introduced a basic table filtering system to the App - filter by date, value, or tag. ",
            "Added icons to the App in line with the other pages."
        ]
    },
    {
        version: "v7.1.0-alpha",
        date: "2025-08-18",
        changes: [
            "Changed sleep quality and productiveness to display as descriptions (visual change only).",
            "Created retainer yes/no quick log buttons.",
            "Created total tasks remaining number box.",
            "Shuffled quick log section into correct order.",
            "Data added via Quick Log section is now assigned to collection 'dailies'.",
            "Fixed issue where adding lots of data at once made the data added during this session section become large and cause issues with displaying all the content on the page.",
        ]
    },
    {
        version: "v7.0.0-alpha",
        date: "2025-08-18",
        changes: [
            "Changed structure of user light/dark mode setting for future scalability purposes.",
            "Created initial .gitignore file."
        ]
    },
    {
        version: "v6.4.1-alpha",
        date: "2025-08-17",
        changes: [
            "Added icons from Font Awesome to the Hub and the Log Tool."
        ]
    },
    {
        version: "v6.4.0-alpha",
        date: "2025-08-17",
        changes: [
            "When in bulk edit mode in the App, you can now click anywhere on the datapoints to select them.",
            "When in bulk edit mode in the App, clicking the select all tick box now shows when all points have been selected and if not every point is selected it will not show as all selected.",
            "Fixed an issue where the table heading appeared over the Data Info modal in the App.",
            "In the App, selecting anywhere outside the Data Info modal now closes it.",
        ]
    },
    {
        version: "v6.3.0-alpha",
        date: "2025-08-17",
        changes: [
            "The App and the Log now display pre-existing tags to help quickly auto-fill the tags entry field.",
            "Updated Log PWA service worker logic to always use the latest changelog version as the cache name.",
        ]
    },
    {
        version: "v6.2.1-alpha",
        date: "2025-08-16",
        changes: [
            "Updated icon of the Log PWA.",
        ]
    },
    {
        version: "v6.2.0-alpha",
        date: "2025-08-16",
        changes: [
            "The correlate data section now has a button to click on to open so it is less prominent and more reflective of user usage. Charts now display every day for the selected Data Collection and Data Attributes, including those with no data points. Users can delete tags added to individual data points within the modal display.",
        ]
    },
    {
        version: "v6.1.0-alpha",
        date: "2025-08-16",
        changes: [
            "Added bulk edit mode shift-select for to select multiple data points at once. Updated table source display/collection name for data added via Log through offline-sync. Added version number display to top right in line with other apps.",
        ]
    },
    {
        version: "v6.0.1-alpha",
        date: "2025-08-16",
        changes: [
            "Replaced the Go to Logger button with a return to Hub button on the App. Each box now has a container outline, identical to the one around Manage Collections.",
        ]
    },
    {
        version: "v6.0.0-alpha",
        date: "2025-08-16",
        changes: [
            "Updated import data function to define key attributes (for analysis). Users can now select the key attribute name and values to be duplicated as new fields. The original data is not modified.",
        ]
    },
    {
        version: "v5.2.0",
        date: "2025-08-16",
        changes: [
            "Updated import data function to define key attributes (for analysis). Users can now select the key attribute name and values to be duplicated as new fields. The original data is not modified.",
        ]
    },
    {
        version: "v5.1.0",
        date: "2025-08-16",
        changes: [
            "Linked latest log tool (imported_log) to the Hub and removed existing deprecated version.",
        ]
    },
    {
        version: "v5.0.0",
        date: "2025-08-16",
        changes: [
            "Merged thenoizee/log at v2.10.1-dev into this repository project into imported_log.",
        ]
    },
    {
        version: "v4.0.1",
        date: "2025-08-16",
        changes: [
            "Updated link back to Hub on changelog with cleaner root page.",
        ]
    },
    {
        version: "v4.0.0",
        date: "2025-08-16",
        changes: [
            "Updated project file structure for cleaner URLs in preparation for full log tool merge.",
            "Updated name and title of app.",
            
        ]
    },
    {
        version: "v3.3.0",
        date: "2025-08-16",
        changes: [
            "Added this changelog page to track updates.",
            "Linked the changelog from the main hub page.",
            
        ]
    },
    {
        version: "xyz",
        date: "2025-08-16",
        changes: [
            
            "Fixed multiple dark mode styling issues in the Analyser.",
            "Corrected tag styling to be consistent across the app.",
        ]
    },
    {
        version: "v1.1.0",
        date: "2025-08-15",
        changes: [
            "Implemented dark mode across the Hub and Analyser pages.",
            "Theme preference is now saved per user account.",
            "Added account management features (change password/email).",
        ]
    },
    {
        version: "v1.0.0",
        date: "2025-08-14",
        changes: [
            "Initial release of the Lifeblogging Hub.",
            "Includes the Analyser and Logger tools.",
            "Firebase authentication and data storage implemented.",
        ]
    }
]; 