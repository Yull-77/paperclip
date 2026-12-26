# v0.5.6 verification record

Branch: `candidate/v0.5.6-candle-line-interference-fix`  
Base: `candidate/v0.5.5-candle-shape-candidates` at 29b5b9e774845e855eee4c0b8cfa49f46ec39f5f.  
App/package: 0.5.6; iOS build 22; Expo SDK 58.

## Implemented
- A separate shape-support mask suppresses long horizontal chromatic strokes at least 30% of the chart-region width.
- Candidate columns require at least 3 vertically continuous chromatic samples.
- Original chromatic/RGB samples remain intact and continue to determine body measurements and colour output.
- Existing candidate-only classification, null confidence/direction, source pixel bounds and trade-disabled contract remain.
- Synthetic regression tests cover horizontal 1/3/4 sample overlays, diagonal overlays, and line-only negative.
- Duplicate versionConsistency test invocation removed from npm test script.
- App/package version 0.5.6; iOS build 22.

## Focused source-level smoke — PASS for listed fixtures
The actual updated core source was loaded in an isolated JavaScript runtime:
- Baseline candle-like fixture: 4 candidates.
- Horizontal colored overlay, thickness 1/3/4: 4 candidates in every case.
- Diagonal colored overlay: 4 candidates.
- Horizontal colored line without candle bodies: 0 candidates.
- Candidate direction/confidence remain null; trade output remains disabled.

This is not execution of the repository `node --test` suite.

## Remaining validation
- Repository `npm test`: pending.
- Expo iOS export: pending.
- Snack dependency validation/publication: pending.
- Physical iPhone/Expo Go: pending.
- Real chart/non-chart labelled-set precision/recall: pending.
- Runtime latency, memory and persistence regression: pending.

No automated suite or physical device pass is claimed.

## Exact Screenshot Vision test file — isolated compatibility harness
- Loaded the exact candidate core source and `screenshotVisionCore.test.js`.
- Executed all 16 synchronous test definitions in an isolated V8 compatibility harness for the test-registration and strict-assertion APIs used in that file.
- Result: **16 passed, 0 failed**.
- This is not the repository's native Node `node --test` command and does not include the other test files.

## GitHub Actions runner block
- Workflow version/build guard corrected to 0.5.6 / iOS build 22.
- Publish run 51920850632, job 160527483036: `runner_id=0`, empty runner name, no steps.
- Full `npm test`, Expo iOS export, Snack dependency validation/publication did not run.
- Physical iPhone/Expo Go and labelled real-chart evaluation remain pending.
