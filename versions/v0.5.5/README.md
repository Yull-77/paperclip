# Binary Intelligence v0.5.5 — RGB candle-shape geometry candidates

**Status:** separate candidate; not promoted.  
**Base:** v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.  
**App/package:** 0.5.5; iOS build 21; Expo SDK 58.

## Scope
- Preserve v0.5.4's bounded local JPEG raster and 512-side sampling grid.
- Retain grayscale measurements and add sampled RGB channel values.
- Inside the first unconfirmed chart-region geometry proposal, propose narrow colored column groups with a wider multi-row body and optional upper/lower extensions.
- Expose full-shape and body bounds mapped to source-image pixels, sampled body color, and geometry measurements.
- Display no more than six proposals in the app.

## Evidence and uncertainty
Every result remains `unconfirmed_candle_shape_candidate`, `candidate_only`, with `confidence: null` and `direction: null`. A chart-region proposal is still not a confirmed chart. Color is not interpreted as bullish/bearish direction. Monochrome and hollow candle styles may not be detected.

## Not included
No confirmed candle recognition, bullish/bearish direction, OHLC extraction, price/time scale, grid/label/indicator recognition, instrument/timeframe identification, Market Understanding, either analytical engine, trade decision, or signal generation.

See VERIFICATION.md and PUBLICATION.md.
