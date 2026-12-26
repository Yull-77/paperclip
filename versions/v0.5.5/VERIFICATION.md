# v0.5.5 verification record

Branch: `candidate/v0.5.5-candle-shape-candidates`  
Base: `candidate/v0.5.4-higher-resolution-vision-grid` at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.  
App/package: 0.5.5; iOS build 21; Expo SDK 58.

## Implemented
- Sampled RGB arrays added alongside luminance samples; analysis raster remains bounded to 1024 × 1024 and sampling grid capped at 512 per side.
- Candidate detector operates only inside the top-ranked unconfirmed chart-region proposal.
- Candidate geometry uses narrow contiguous chromatic column groups, a multi-row body run with wider horizontal support, and optional upper/lower extensions.
- Full/body coordinates map to original screenshot pixels.
- Each result carries source, RGB body color, geometric measurements, `candidate_only`, `confidence: null`, and `direction: null`.
- App displays up to six candidates and explicitly says direction is not determined.
- Synthetic test cases added for colored candle-like shapes, monochrome grid rejection, and absent chart-region candidate.
- App/package version 0.5.5 and iOS build 21.

## Validation status
- Repository synthetic test execution: pending.
- Full mobile test suite: pending.
- Expo iOS export: pending.
- Snack dependency resolution/publication: pending.
- Physical iPhone/Expo Go runtime and latency/memory: pending.
- Labelled real chart/non-chart evaluation and candidate precision/recall: pending.
- Screenshot persistence regression: pending.

No automated or physical-device pass is claimed. GitHub runner allocation failures before workflow steps are infrastructure blockers, not evidence of an application-code test failure.

## Explicit limits
- These are proposals, not confirmed candlesticks or a validated chart.
- Monochrome/hollow candles may be missed; other narrow chromatic chart objects may be false positives.
- Color is not mapped to bullish/bearish direction; direction and recognition confidence remain null.
- No OHLC, scales, labels, indicators, instrument/timeframe, market structure, engine integration, or trading signals are produced.
- The original screenshot remains local; no screenshot upload or new network transfer is added.
