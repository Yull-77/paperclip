# Binary Intelligence v0.5.6 — Candle line-interference correction

**Status:** separate candidate; not promoted.  
**Base:** v0.5.5 at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.  
**App/package:** 0.5.6; iOS build 22; Expo SDK 58.

## Change
- Corrects false negatives when a long horizontal coloured line makes every x-column appear occupied.
- Removes long horizontal chromatic strokes (at least 30% of the chart-region candidate width) from a separate column-support mask.
- Requires at least three vertically continuous chromatic samples for a column to participate in candle-shape grouping; thin diagonal traces are rejected as isolated line evidence.
- The original chromatic sample array remains unchanged and continues to drive body geometry and sampled body colour.
- Adds synthetic regression coverage for horizontal overlays of 1/3/4 samples, a diagonal overlay, and a horizontal line with no candle bodies.
- Removes duplicated version-consistency test invocation from the mobile test script.

## Evidence limits
A focused source-level smoke check retains four candidate shapes under the tested synthetic overlays and returns zero for a horizontal-line-only fixture. This is not real chart accuracy validation. Candidate status, null confidence and null direction remain unchanged.

## Not included
No confirmed candle classification, direction, OHLC, scales, labels, indicators, instrument/timeframe, engine integration or trade signal.
See VERIFICATION.md and PUBLICATION.md.
