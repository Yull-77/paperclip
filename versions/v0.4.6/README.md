# Binary Intelligence v0.4.6 — SDK 58 dependency manifest correction

**Status:** candidate; not promoted to main.  
**Base:** candidate/v0.4.5-snack-preloaded-expo-modules.  
**Plan:** journal 5100, Stage 2 — app foundation and local screenshot persistence.

## Included

- Expo SDK 58 / React Native 0.88 app.
- App-private screenshot persistence with startup restore, verified save, replace and clear.
- Local analysis-history storage scaffold.
- Corrected Snack SDK dependency manifest: FileSystem and AsyncStorage are explicitly included at exact versions, but are not bundled externally by Snackager.
- Pre-publication assertions for dependency entries, versions, missing dependencies and external bundle handles.
- App/package version 0.4.6 and iOS build number 12.
- Immutable source snapshot under `versions/v0.4.6/`.

## Root-cause correction

v0.4.5 omitted FileSystem and AsyncStorage from the Snack SDK dependency state. SDK 58 recognizes those packages as preloaded and skips external bundle resolution only when the dependency entries exist. Snack's saved manifest comes from this state, so omission left the app's imports undeclared.

v0.4.6 registers both modules in the manifest and validates the exact state before publishing. ImagePicker remains an externally resolved dependency.

## Explicitly excluded

- Chart recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market-data feeds, cloud upload or paid AI services.
- Any change to the source Pine Script.

## Verification

See `VERIFICATION.md`. Automated and physical-device results are recorded separately. Device verification is pending until Expo Go opens on the physical iPhone and the screenshot persistence flow passes.
