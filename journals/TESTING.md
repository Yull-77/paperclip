# Testing journal

Append-only test evidence. Include exact command, branch/commit, platform, environment, result, and limitations.

## TEST-0006 — v0.3.2 automated validation and Snack publication

**Date:** 2026-12-25  
**Source branch:** `candidate/v0.3.2-expo-go-preview-fix`  
**App validation workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51822933941  
**Snack publication workflow:** https://github.com/Yull-77/Binary-Intelligence/actions/runs/51823041987  
**Snack:** https://snack.expo.dev/VvDUWsq01ncuyfDKAMaxH  
**Result:** AUTOMATED CHECKS PASSED; PHYSICAL DEVICE CHECK PENDING.

App validation:
- Dependency installation: passed.
- Unit test step: passed.
- Expo iOS JavaScript export: passed.

Snack publication:
- Installed Snack SDK.
- Saved the v0.3.2 source with `saveAsync({ ignoreUser: true })`.
- Returned Snack ID `VvDUWsq01ncuyfDKAMaxH` and URL above.
- This path avoided waiting on the dependency-resolution `getStateAsync()` call that had hung in earlier diagnostics.

Not verified:
- Opening the Snack in Expo Go on a physical iPhone.
- iOS Photos permission and image picker interaction.
- Image preview/removal on the physical device.
- Screenshot persistence is intentionally not provided by this preview; the permanent-storage implementation remains v0.3.0.

The app and Snack source contain no connected analytics engine and do not generate BUY / SELL / WAIT signals.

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

