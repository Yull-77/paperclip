# Binary Intelligence v0.5.3 — line response-band correction

**Status:** separate candidate; not promoted.  
**Base:** v0.5.2 commit 39dd567e6740e6f39fa1c016ed5031bd1faa0627.  
**App/package:** 0.5.3; iOS build 19; Expo SDK 58.

## Change
- Refines the v0.5.2 unconfirmed horizontal/vertical contrast-line primitive candidates.
- The local adjacent-contrast response may span one sample outside each side of a thin two-pixel line. For runs of three or more response samples, one border sample is trimmed from each side before applying the line thickness gate.
- The output line thickness is now limited to 1–3 grid samples; untrimmed response-band size is retained separately as `responseBandSamples`.
- Adds assertions for 1–3-sample candidate thickness and expected two-sample synthetic lines.
- Synchronizes visible version labels and metadata to v0.5.3 / iOS build 19.

## Limits
Every line remains `unconfirmed_visual_line_candidate`, `candidate_only`, `confidence: null`. No classification as grid, axis, candle wick/body or other market structure. No candle/OHLC/scale/label/indicator/instrument/timeframe recognition. No engine integration or signals. Processing remains local.

See VERIFICATION.md and PUBLICATION.md.
