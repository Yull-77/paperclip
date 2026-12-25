# Binary Intelligence v0.4.2 — persistent screenshot foundation

**Status:** candidate; not promoted to main.  
**Previous candidates:** v0.4.0 and v0.4.1 are retained as separate versions.  
**Base:** candidate/v0.4.1-persistent-screenshot.  
**Plan:** journals/5100.md, Stage 2 — app foundation.

## Included

- Expo SDK 58 / React Native 0.88.
- Local screenshot persistence using app-private Documents storage and AsyncStorage.
- Startup restore, verified save, replace and clear operations.
- Tests for storage success, failure handling and managed-path safety.
- Local analysis-history storage scaffold.
- Explicit SDK 58 FileSystem and AsyncStorage dependencies in the Expo Snack workflow.
- Correct v0.4.2 package/app version, iOS build number 8 and Snack workflow version guard.

## Change from v0.4.1

The v0.4.1 Snack workflow failed before Snack save because its package-version assertion still expected 0.4.0. v0.4.2 updates the workflow guard to require 0.4.2, with matching package, app, UI and iOS build metadata. The persistence implementation is retained.

## Excluded

- Chart recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market data feeds, cloud upload and paid AI services.
- Any modification of the source Pine Script.

## Verification

See VERIFICATION.md. The v0.4.0 implementation passed 20 unit tests and Expo iOS export; v0.4.1 repeated the mobile validation successfully. The v0.4.2 Snack guard correction must pass its own publication run before acceptance. Physical iPhone/Expo Go verification remains mandatory.
