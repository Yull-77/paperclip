# v0.5.0 verification

Branch: candidate/v0.5.0-chart-region-candidates  
Base commit: c631b4d27fe33fa66d76cc3f7fafb681b2473d6b  
App/package: 0.5.0; iOS build 16; Expo SDK 58.

## Scope
Stage 3.2: propose broad chart-region geometry candidates from connected local pixel-detail regions. Each result carries normalized and source-image pixel coordinates, supporting geometric evidence and a non-probabilistic ranking score.

## Automated
- Pure vision core tests: PENDING.
- Full mobile tests: PENDING.
- Expo iOS export: PENDING.
- Snack dependency resolution/publication: PENDING.

Prior CI evidence: v0.4.9 run IDs 51896373474 and 51896373385 both terminated before job runner assignment (runner_id=0; no steps; no logs). Therefore this is an infrastructure blocker and no code-level test result can be inferred.

## Physical iPhone
- Pixel decoder on device: NOT VERIFIED.
- Candidate bounds inspected against known source chart: NOT VERIFIED.
- Non-chart false-candidate behavior: NOT VERIFIED.
- Stage 2 persistence regression: NOT VERIFIED.

## Semantic boundaries
- Chart region remains `not_confirmed`; proposals are `candidate_only`; confidence is null.
- Geometric score is not a recognition probability.
- Candle/OHLC/scale/grid/label/indicator/instrument/timeframe recognition is not implemented.
- No analytical engine integration and no trade signals.
- Candidate only; main unchanged; promotion requires user approval.
