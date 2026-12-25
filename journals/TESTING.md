# Testing journal

Append-only test evidence. Include exact command, branch/commit, platform, environment, result, and limitations.

## TEST-0005 — v0.3.2 Expo Go preview status correction

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**Result:** IMPLEMENTED, NOT VERIFIED at the time of this entry.

- Corrected empty-state interpolation to display the current screenshot status.
- Version label and package version set to 0.3.2.
- FileSystem and AsyncStorage are absent from the preview dependency manifest.
- Unit tests and iOS export: pending dedicated CI workflow.
- Physical iPhone / Expo Go, picker permission, selection, preview, and remove flow: pending.
- Persistent storage is intentionally not part of v0.3.2; remains under v0.3.0.

## TEST-0004 — v0.3.1 Expo Go UI preview

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.1-expo-go-preview`  
**Result:** IMPLEMENTED, NOT VERIFIED at the time of this entry.

- App source and dependency manifest updated for the preview-only build.
- `expo-file-system` and AsyncStorage are not included in this preview package.
- Screenshot picker uses `expo-image-picker ~58.0.10`.
- Automated CI test and iOS export: pending.
- Physical iPhone runtime, photo permission, selection, preview, and removal: pending user/device check.
- Persistence after closing app: intentionally not included in v0.3.1; remains part of v0.3.0 acceptance.

