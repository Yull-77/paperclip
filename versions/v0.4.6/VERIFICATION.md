# Binary Intelligence v0.4.6 verification

**Candidate branch:** `candidate/v0.4.6-snack-preloaded-dependency-manifest`  
**Base branch:** `candidate/v0.4.5-snack-preloaded-expo-modules`  
**Base commit:** `c05199c1984eacba237079b455a5dfbd898c68c8`  
**App/package version:** 0.4.6  
**iOS build number:** 12  
**Expo SDK:** 58  
**Bundle identifier:** `com.yull77.binaryintelligence`

## User-reported failure being corrected

The user tested the v0.4.5 Snack on a physical iPhone and received `Unable to resolve module 'expo-file-system.js'` while evaluating `src/storage/screenshotStorage.js`. The app UI did not start.

## Root cause from Snack SDK implementation

The Snack SDK 58 registry marks FileSystem and AsyncStorage as bundled/preloaded modules. The dependency resolver skips external Snackager bundling for those entries. However, Snack's save implementation serializes dependencies from the SDK state into the published manifest.

v0.4.5 omitted FileSystem and AsyncStorage from that state entirely. The saved Snack therefore did not declare the modules imported by the app, even though the SDK registry recognized them as preloaded.

## v0.4.6 correction

The Snack workflow now supplies all three dependency entries:
- `expo-image-picker@58.0.10` — external bundle required.
- `expo-file-system@58.0.18` — SDK 58 preloaded; manifest entry required; no external bundle expected.
- `@react-native-async-storage/async-storage@2.2.0` — SDK 58 preloaded; manifest entry required; no external bundle expected.

Before publication, the workflow asserts that all entries exist in Snack SDK state at exact versions and have no errors. It also checks ImagePicker's external handle and confirms the two preloaded dependencies have no external handles. It then publishes that exact validated state.

The screenshot storage implementation is carried forward unchanged.

## Automated checks

- Mobile unit tests: PENDING.
- Expo iOS JavaScript export: PENDING.
- Snack dependency-state validation: PENDING.
- Snack source publication: PENDING.

## Physical iPhone / Expo Go

NOT YET VERIFIED:
1. Open the v0.4.6 Snack.
2. Confirm the red FileSystem resolution error is gone and the app UI appears.
3. Grant Photos permission and select a screenshot.
4. Confirm preview and local save.
5. Force-close and reopen; confirm restoration.
6. Replace the screenshot and repeat restart/restore.
7. Clear the screenshot and confirm it stays absent after restart.

A successful Snack save or automated export does not prove physical-device runtime/persistence.

## Explicit exclusions

- Screenshot recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data provider, cloud upload or paid AI services.
- Any change to the source Pine Script.

Candidate only. `main` remains unchanged. User approval is required for promotion.
