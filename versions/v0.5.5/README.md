# Binary Intelligence v0.5.5 — high-resolution visual-line regression

**Status:** separate candidate; not promoted.  
**Base:** v0.5.4 commit e8890ccd9860d1cfb1161503a98766ba5e8492f7.  
**App/package:** 0.5.5; iOS build 21; Expo SDK 58.

## Included
- Carries forward the 512-side default sampling grid from v0.5.4, with a 512-side cap and 1024-pixel decoded-raster cap.
- Adds a high-resolution synthetic portrait regression using a 473 × 512 analysis raster.
- Verifies that chart-region geometry proposals and horizontal/vertical line candidates remain available at the higher resolution.
- Verifies that line candidates remain unconfirmed, candidate-only and confidence null, with source coordinates bounded to the original image size.
- Verifies that candle, body, wick and grid-line recognition fields remain null and trade signals disabled.
- Removes the duplicate `src/versionConsistency.test.js` argument from the `npm test` script; the version test now runs once.
- Synchronizes package/app versions to 0.5.5 and iOS build to 21.

## Exclusions
- No candle body/wick/direction classification.
- No OHLC extraction, price/time scale reading, label/indicator/instrument/timeframe recognition.
- No Binary Indicator Lab / Интеллект700 integration and no signal output.
- No change to image storage or external data transfer.

See VERIFICATION.md and PUBLICATION.md.
