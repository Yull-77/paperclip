# Binary Intelligence v0.4.7 — AsyncStorage Base64 screenshot storage

**Status:** candidate; not promoted to main.  
**Base:** candidate/v0.4.6-snack-preloaded-dependency-manifest.  
**Baseline commit:** 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea.  
**Plan:** journal 5100, Stage 2 — reliable screenshot intake and local persistence.

## Why the storage adapter changed

The user opened v0.4.6 on a physical iPhone and again received Unable to resolve module expo-file-system.js before the app UI started. The v0.4.5/v0.4.6 manifest-only fixes did not resolve the module in the runtime used on the device.

v0.4.7 removes the application's FileSystem import and package dependency. Expo ImagePicker returns the selected image as JPEG Base64. The app stores that string and its metadata locally through AsyncStorage and uses a data URI for preview.

## Included

- Expo SDK 58 / React Native 0.88 app.
- JPEG Base64 selected at maximum ImagePicker quality with no crop.
- Local AsyncStorage persistence, startup restore, verified save, replacement and clear.
- Two-slot replacement: stage and verify the new record, switch the active pointer, then clear the inactive slot.
- Rollback to the previous active pointer if activation fails.
- Base64 validation and decoded byte-size calculation.
- Separate analysis-history storage scaffold.
- App/package version 0.4.7 and iOS build number 13.
- Immutable snapshot under versions/v0.4.7/.

## Tradeoffs and limits

Base64 adds roughly one-third to the stored payload size compared with binary JPEG and can increase memory use for large screenshots. If a storage write fails, the previous active screenshot is intended to remain available. Large-image and low-storage behavior still require device testing.

## Explicitly excluded

- expo-file-system is not imported or declared in v0.4.7.
- Chart recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data feeds, cloud upload or paid AI services.
- Any change to source Pine Script.

## Verification

See VERIFICATION.md. Mobile CI passed (29 tests, iOS export 606 modules), and Snack publication passed: https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ. Physical-device testing is separate; this candidate is not device-verified until it starts on the user's iPhone and the complete screenshot flow passes.

## Physical-device acceptance update — 2026-12-26

On the user's iPhone, the v0.4.7 screenshot lifecycle passed:
- initial image selection, preview and local save;
- restore after full Expo Go close/reopen;
- replacement with a different 2268 × 4032 / 4.86 MB JPEG and restore of that replacement after restart;
- clear, followed by full Expo Go close/reopen, with the empty state preserved and no screenshot restored.

The prepared local analysis-history storage scaffold and its tests are present. It is not yet populated with analysis results. Maximum image-size and low-storage/memory-pressure limits remain unmeasured.

Primary Stage 2 acceptance is complete for the v0.4.7 scope. The app remains a candidate and is not promoted to main.
