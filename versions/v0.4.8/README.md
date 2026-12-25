# Binary Intelligence v0.4.8 — Screenshot Vision pixel foundation

**Status:** separate candidate; not promoted to main.  
**Base branch:** candidate/v0.4.7-asyncstorage-base64-screenshot.  
**Base commit:** 1b2107ad62a09410119590cb42f8fd9d37a2586a.  
**Plan:** journal 5100, Stage 3 — Screenshot Vision Engine.  
**Increment:** Stage 3.1 — bounded pixel decoding, image metrics and unconfirmed visual-detail candidates.

## Implemented
- Downsampled analysis copy via Expo ImageManipulator (maximum dimension 1024 px).
- RGBA pixel decode via React Native Skia.
- Average luminance, luminance spread, P90–P10 contrast and edge density.
- Connected regions with local texture/edge activity; candidate boxes mapped to original screenshot pixels.
- Each region has source, coordinates, null confidence and candidate_only status.
- Chart/candle/scale/label/indicator/OHLC/instrument/timeframe fields remain null/not implemented.

## Boundaries
Candidates are not classified as charts. Photos and UI images can also contain high-detail regions. Metrics are not a readability score or recognition confidence. No engines or trade signals are connected.

Original screenshot and v0.4.7 AsyncStorage persistence remain unchanged. Analysis pixels exist in memory only; no upload or pixel persistence.

## Required verification
Pure tests, Expo iOS export, Snack dependency validation/publication, physical iPhone decoding, chart/non-chart examples and memory/performance testing.

See VERIFICATION.md. v0.4.8 is a candidate only.
