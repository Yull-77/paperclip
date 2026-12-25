# Binary Intelligence v0.4.7 verification

**Candidate branch:** candidate/v0.4.7-asyncstorage-base64-screenshot  
**Base branch:** candidate/v0.4.6-snack-preloaded-dependency-manifest  
**Base commit:** 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea  
**App/package version:** 0.4.7  
**iOS build number:** 13  
**Expo SDK:** 58  
**Bundle identifier:** com.yull77.binaryintelligence

## User-reported v0.4.6 failure

The user opened the v0.4.6 Snack on a physical iPhone and again received Unable to resolve module 'expo-file-system.js' while evaluating src/storage/screenshotStorage.js. The app UI did not start.

## v0.4.7 storage design

- The app does not import or declare expo-file-system.
- Expo ImagePicker requests a Base64 JPEG representation (base64: true) at maximum quality with no crop and the iOS Compatible representation.
- AsyncStorage persists the Base64 string and versioned metadata locally.
- The preview uses the data:image/jpeg;base64, URI form documented by Expo.
- A two-slot design writes and verifies the inactive slot before switching the active pointer. Only after pointer verification is the inactive slot cleaned.
- If staging or pointer switching fails, the storage core attempts to restore the previous active pointer and does not remove the previous slot.

## Automated checks

- Local isolated storage-core tests: PASS — 9/9.
- Full mobile unit suite: PASS — 29 passed, 0 failed; [workflow 51849035308](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51849035308).
- Expo iOS JavaScript export: PASS — 606 modules; [workflow 51849035308](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51849035308).
- Snack dependency-state validation: PASS — ImagePicker 58.0.10 external bundle handle present; AsyncStorage 2.2.0 present as SDK 58 runtime module; no FileSystem dependency or import detected.
- Snack source publication: PASS — [workflow 51849035333](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51849035333); [published Snack](https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ).

## Automated workflow evidence

**Mobile validation:** [PASS — workflow 51849035308](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51849035308)
- Dependency installation: PASS.
- Unit tests: 29 passed, 0 failed.
- Expo iOS JavaScript export: PASS — 606 modules.
- Workflow conclusion: success.

**Snack dependency validation and publication:** [PASS — workflow 51849035333](https://github.com/Yull-77/Binary-Intelligence/actions/runs/51849035333)
- App/package version 0.4.7; iOS build 13: PASS.
- FileSystem package/import absent from app manifest and storage adapter: PASS.
- ImagePicker 58.0.10 external handle: PASS.
- AsyncStorage 2.2.0 SDK58 runtime module: PASS.
- Snack saveAsync: PASS.
- Published Snack: https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ

## Physical iPhone / Expo Go

**First-session result: PASS (user-provided iPhone screenshots, 2026-12-26).**
- The v0.4.7 app interface opened; the previous red `expo-file-system.js` module-resolution error was absent.
- ImagePicker selection and in-app image preview were visible.
- Selected image metadata shown by the app: JPEG, 1170 × 2532 px, 1.42 MB.
- The UI displayed the successful local-save confirmation. The v0.4.7 storage core sets this status only after writing the staged Base64 record, reading it back, verifying its data, switching the active-slot pointer and confirming that pointer in the current session.

**Restore after full close/reopen: PASS (user-provided iPhone screenshots, 2026-12-26).**
- The user fully closed Expo Go and reopened the same v0.4.7 Snack.
- The previously saved image automatically reappeared.
- The user did not select the image again.
- The app showed the status text: "Сохранённый скриншот восстановлен из памяти приложения."
- The restored image retained the same filename and metadata: 1170 × 2532 px, 1.42 MB JPEG.

**Replacement and restore of the replacement: PASS (user-provided iPhone screenshots, 2026-12-26).**
- The user selected a different image (a motorcycle wheel) and the app displayed the local-save success message.
- New record shown by the app: `chart-1798233846483.jpg`, JPEG, 2268 × 4032 px, 4.86 MB.
- After a full Expo Go close/reopen, the motorcycle-wheel image reappeared automatically with the same filename and dimensions and the restore status message.
- The previous 1170 × 2532 image was no longer the active image.
- This confirms replacement and persistence of the replacement on this physical iPhone.

**Larger-image smoke test: PASS for the tested sample.**
- A 4.86 MB JPEG at 2268 × 4032 px was saved and restored after restart.
- This does not establish an upper file-size limit or behavior under low-storage/memory pressure.

**Still pending:**
1. Clear the screenshot, fully close/reopen Expo Go, and confirm the screenshot stays absent.

Current physical-device status: startup, picker, preview, save/read-back, full restart restore, replacement and restore of the replacement are confirmed. Clear across a full restart remains unverified. The entire Stage 2 device acceptance is therefore still open.

Passing automated tests, JavaScript export or Snack save does not substitute for these physical-device checks.

## Explicit exclusions

- Screenshot recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data provider, cloud upload or paid AI services.
- Any change to source Pine Script.

Candidate only. main remains unchanged. User approval is required for promotion.
