# Binary Intelligence v0.4.1 — persistent screenshot foundation

**Status:** candidate; not promoted to main.  
**Previous candidate:** v0.4.0, retained unchanged.  
**Base:** candidate/v0.4.0-persistent-screenshot.  
**Plan:** journals/5100.md, Stage 2 — app foundation.

## Included

- Expo SDK 58 / React Native 0.88.
- Local screenshot persistence using app-private Documents storage and AsyncStorage.
- Startup restore, verified save, replace and clear operations.
- Tests for storage success, failure handling and managed-path safety.
- Local analysis-history storage scaffold.
- Explicit SDK 58 FileSystem and AsyncStorage dependencies in the Expo Snack workflow.
- Version/package/app metadata 0.4.1 and iOS build number 7.

## Change from v0.4.0

This follow-up is a separate immutable candidate because the app footer/version label was corrected and the app/package/build identifiers were synchronized. The underlying persistence implementation is retained from v0.4.0.

## Excluded

- Chart recognition/OCR.
- Binary Indicator Lab and Интеллект700 integration.
- BUY / SELL / WAIT outputs.
- Market data feeds, cloud upload and paid AI services.
- Any modification of the source Pine Script.

## Verification

See VERIFICATION.md. The v0.4.0 storage implementation already passed 20 unit tests and Expo iOS export. v0.4.1 has its own CI run; record its actual result before acceptance. Physical iPhone/Expo Go verification remains mandatory.
