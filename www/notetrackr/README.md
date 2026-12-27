# NoteTrackr Architecture & Design Principles

1. **Device-First / Offline-First**: All note reads, writes, edits, and deletions execute synchronously against `localStorage` first (`notetrackr_history`, `notetrackr_draft`, `notetrackr_draft_title`, `notetrackr_current_note_id`, `notetrackr_pending_deletes`). Never block typing, navigation, or note creation on network requests or auth state.
2. **Instant Load & Performance First**: Boot the UI synchronously with zero loading spinners. Lazy-load Firebase and non-critical assets after initial render.
3. **Background Cloud Sync After**: Cloud sync (`pushSingleNoteToCloud`, `syncAllNotes`) always runs asynchronously in the background after local state is persisted.
