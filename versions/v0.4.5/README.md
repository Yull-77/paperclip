# Binary Intelligence v0.4.5 — Expo SDK 58 preloaded modules

**Status:** candidate; not promoted to main.  
**Base:** candidate/v0.4.4-snackager-prebundle-verification.  
**Plan:** journals/5100.md, Stage 2 — app foundation and local screenshot persistence.

## Included

- Expo SDK 58 / React Native 0.88 app.
- Local screenshot persistence using app-private Documents storage and AsyncStorage.
- Startup restore, verified save, replace and clear operations.
- Local analysis-history storage scaffold.
- Snack publishing workflow uses the SDK 58 runtime's preloaded \`expo-file-system\` and AsyncStorage modules, instead of requesting these packages from Snackager as separate external bundles.
- Snackager preflight resolves the external \`expo-image-picker@58.0.10\` dependency and verifies its bundle handle before source publication.
- App/package version 0.4.5 and iOS build number 11.

## Root-cause correction

The user observed \`Unable to fetch module expo-file-system@~58.0.18 for ios\` in Snack v0.4.2. The package itself is valid for SDK 58. Inspection of the official Snack SDK 58 module map showed that FileSystem and AsyncStorage are preloaded by the SDK 58 Snack runtime. v0.4.2 explicitly listed them as external Snackager dependencies, causing an unnecessary package fetch. v0.4.5 omits those preloaded modules from Snackager dependencies and resolves only ImagePicker externally.

## Explicitly excluded

- Chart recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market data feeds, cloud upload or paid AI services.
- Any change to the source Pine Script.

## Verification

See VERIFICATION.md. Mobile validation passed (20 tests, 0 failures; iOS JS export), and Snack dependency preflight plus source publication passed. Physical iPhone runtime/persistence verification remains pending.
