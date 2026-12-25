# Development journal

Append-only chronological record. New entries go at the top. If a past entry needs correction, add a dated correction; do not silently erase history.

## 2026-12-25 — v0.3.2 Expo Go preview status fix

**Branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**Baseline:** `candidate/v0.3.1-expo-go-preview`.  
**Purpose:** Correct the empty-state status rendering discovered while checking the v0.3.1 Snack URL.

Changes:
- Render `{screenshotStatus}` as a state expression instead of literal text.
- Update package/application version label to v0.3.2.
- Retain the preview-only session memory behavior and image picker.
- Keep both analytical engines disconnected and signal output disabled.
- Create immutable snapshot under `versions/v0.3.2/`.

No change was made to v0.3.0 persistent storage. v0.3.1 remains preserved as a separate historical candidate.

## 2026-12-25 — v0.3.1 Expo Go UI preview

**Branch:** `candidate/v0.3.1-expo-go-preview`  
**Baseline:** `project/foundation-v1.0.0`, containing the v0.3.0 application source and project governance baseline.  
**Purpose:** Create a separate preview candidate to inspect the iPhone UI in Expo Go while the v0.3.0 FileSystem module-resolution issue remains unresolved.

Changes:
- Retained screenshot selection from the iPhone photo library, preview, metadata display, and remove action.
- Removed the `expo-file-system` and AsyncStorage imports/dependencies from this preview bundle only.
- Marked the selected screenshot as session-only; it is not persisted after closing the app.
- Kept Binary Indicator Lab and Интеллект700 disconnected and separate.
- Kept all analysis/signal output disabled.
- Created immutable snapshot under `versions/v0.3.1/`.

The original v0.3.0 persistent-storage source and snapshot were not modified or deleted. This preview is not promoted to main and does not resolve KI-0001.

