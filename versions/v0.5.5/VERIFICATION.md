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

## Isolated source-level smoke check — PASS for limited scenarios
- Loaded the actual Screenshot Vision core source in an isolated JavaScript runtime; source parsed.
- Colored synthetic chart-like fixture: 4 candle-shape candidates.
- Candidate status remained `candidate_only`; confidence and direction remained null; direction status unknown.
- Monochrome grid fixture: 0 candle-shape candidates.
- Non-chart fixture: no chart-region candidate; candle-shape status unavailable.
- Trade output remained disabled; BUY/SELL remained null.

This does not constitute execution of the repository Node test suite, Expo export, Snack publication, or a device test.

## GitHub Actions runner allocation — BLOCKED
- Mobile candidate validation: run 51919845675, job 160524269768; `runner_id=0`, empty runner name, zero steps.
- v0.5.5 publish workflow after branch/version correction: run 51919946642, job 160524587738; `runner_id=0`, empty runner name, zero steps.
- Therefore full tests, iOS export, and Snack publish commands did not execute. Snack publication and physical iPhone/Expo Go checks remain pending.
