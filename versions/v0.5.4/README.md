# Binary Intelligence v0.5.4 — higher-resolution Screenshot Vision grid

**Status:** separate candidate; not promoted.  
**Base:** v0.5.3 commit a8f8f46002ab1c8e302d09d258d06f1bd796aca4.  
**App/package:** 0.5.4; iOS build 20; Expo SDK 58.

## Change
- Raises the default screenshot analysis sampling side from 256 to 512.
- Preserves the 512 maximum sampling-side cap and existing 1024-pixel decoded-raster cap.
- Adds a regression test for a tall 473 × 1024 analysis image; expected default sampling grid is 473 × 512.
- Displays actual sampling-grid dimensions in the app.
- Carries forward the existing unconfirmed chart-region and horizontal/vertical line candidates without changing their classification or decision behavior.

## Expected effect
For a 473 × 1024 portrait analysis raster:
- v0.5.3 default grid: 256 × 256 = 65,536 samples.
- v0.5.4 default grid: 473 × 512 = 242,176 samples.

This retains about 3.7× as many samples for that example, improving the spatial detail available to later candle-body/wick recognition work. This is a sampling-density improvement, not proof of recognition accuracy.

## Limits
- No candle body/wick/direction classification.
- No OHLC extraction, axis/scale reading, label/indicator/instrument/timeframe identification.
- No market structure, engine integration or trade signals.
- All existing geometry and line candidates remain unconfirmed with null confidence.
- Processing remains local; screenshots are not uploaded.

See VERIFICATION.md and PUBLICATION.md.
