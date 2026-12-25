# v0.4.5 verification record

**Candidate branch:** candidate/v0.4.5-snack-preloaded-expo-modules  
**Base candidate:** candidate/v0.4.4-snackager-prebundle-verification  
**Package/app version:** 0.4.5  
**iOS build number:** 11  
**Expo SDK:** 58  
**Bundle identifier:** com.yull77.binaryintelligence

## User-reported failure

The v0.4.2 Snack produced the red runtime error:

\`Unable to fetch module expo-file-system@~58.0.18 for ios\`

The stack failed while evaluating \`src/storage/screenshotStorage.js\`, before UI startup and before screenshot selection.

## Root cause and correction

- \`expo-file-system@58.0.18\` is the official SDK 58 package version; the package version itself is not invalid.
- The official Snack SDK 58 module map includes \`expo-file-system\` and \`@react-native-async-storage/async-storage\` as bundled/preloaded modules.
- v0.4.2's Snack workflow explicitly requested both as external Snackager dependencies.
- v0.4.5 no longer requests those preloaded modules from Snackager. The publishing workflow resolves \`expo-image-picker@58.0.10\` externally, checks for a successful bundle handle, and then saves the Snack source.

## Mobile validation

Workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51845425272

- Dependency installation: PASS.
- Unit tests: PASS — 20 tests, 0 failures.
- Expo iOS JavaScript bundle/export: PASS — 625 modules.

## Snack dependency resolution and publication

Workflow: https://github.com/Yull-77/Binary-Intelligence/actions/runs/51845521777

- Snack SDK install: PASS.
- External ImagePicker resolution: PASS — version 58.0.10, bundle handle present.
- SDK 58 preloaded FileSystem: confirmed by Snack SDK module map; not requested as external dependency.
- SDK 58 preloaded AsyncStorage: confirmed by Snack SDK module map; not requested as external dependency.
- Snack source saveAsync: PASS.
- Published Snack: https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx

## Physical iPhone / Expo Go

Not yet verified:
- Open the v0.4.5 Snack on the user's iPhone.
- Confirm the red module-fetch error no longer appears.
- Verify Photos permission and image picker.
- Select and preview a screenshot.
- Force-close and reopen; confirm restore.
- Replace the screenshot; confirm the new one is restored.
- Clear the screenshot; confirm it does not return after restart.

A successful Snack save and CI export do not substitute for physical-device verification.

## Analytical functionality

- Screenshot recognition: NOT IMPLEMENTED.
- Binary Indicator Lab adapter: NOT IMPLEMENTED.
- Интеллект700 adapter: NOT IMPLEMENTED.
- BUY / SELL / WAIT output: DISABLED.
- TradingView dependency: NONE.
- External market-data provider: NONE.

Candidate only. main unchanged. User approval required for promotion.
