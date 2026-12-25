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

NOT YET VERIFIED:
1. Open the v0.4.7 Snack; confirm the app UI appears without a FileSystem module error.
2. Grant Photos access and select a screenshot.
3. Confirm preview appears and local save succeeds.
4. Force-close Expo Go completely and reopen; confirm restoration.
5. Replace the screenshot, restart and confirm only the new screenshot is restored.
6. Clear the screenshot, restart and confirm it does not return.
7. Test one large screenshot and record storage/memory behavior.

Passing automated tests, JavaScript export or Snack save does not substitute for these physical-device checks.

## Explicit exclusions

- Screenshot recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data provider, cloud upload or paid AI services.
- Any change to source Pine Script.

Candidate only. main remains unchanged. User approval is required for promotion.
