# v0.5.5 verification record

Branch: `candidate/v0.5.5-high-res-line-regression`  
Base: `candidate/v0.5.4-higher-resolution-vision-grid` at e8890ccd9860d1cfb1161503a98766ba5e8492f7.  
App/package: 0.5.5; iOS build 21; Expo SDK 58.

## Implemented
- Added synthetic high-resolution regression for a 473 × 512 portrait analysis raster.
- Checks chart-region proposal availability and both horizontal/vertical candidate families.
- Checks line candidate class/status/confidence and original-image coordinate bounds.
- Checks that candle/candle body/candle wick/grid-line recognition remains unavailable and trade signals disabled.
- Removed the duplicate version-consistency test path in `package.json`.
- Updated app/package/Expo version metadata and visible labels to 0.5.5; iOS build 21.
- Updated the Snack workflow to target the exact v0.5.5 candidate branch and workflow file.

## Local Node.js verification
Environment: Node.js v22.16.0 on the local Linux container.

- Local Screenshot Vision Core test harness: **12/12 passed**.
- Tested: raster validation, pixel metrics, region coordinate mapping, unconfirmed chart-region geometry, horizontal/vertical line candidates, no-chart negative case, 512-side default sampling, explicit 512 cap, and 473 × 512 high-resolution line-candidate preservation.
- The core source file was copied from GitHub blob SHA `56da1f0515efc2d896b71de4bfdb07b630de6a3d`; local Git blob SHA-1 matched exactly.
- The local test harness reproduced the relevant test cases; this is separate from the GitHub workflow and is not reported as a full mobile suite pass.

Synthetic 473 × 512 scenario:
- 242,176 analysis samples.
- 1 unconfirmed chart-region geometry candidate.
- 8 horizontal and 8 vertical line candidates.
- All lines remained candidate-only with null confidence.
- Trade signal status remained disabled.

Desktop synthetic processing time after warm-up: approximately 18–28 ms for the constructed 473 × 512 sample. This is not an iPhone benchmark and says nothing about real screenshot accuracy.

## GitHub Actions / runner diagnosis
- v0.5.4 mobile and Snack workflows: runner allocation failed before any steps.
- Diagnostic `ubuntu-latest` probe: run 51912083323, job 160499469818; runner_id=0, no steps.
- Diagnostic `ubuntu-24.04` probe: run 51912198047, job 160499831823; runner_id=0, no steps.
- Therefore the blocker is not specific to the application dependency installation or Expo test commands; even a workflow containing only echo could not allocate a runner.
- The full mobile suite, Expo iOS export and Snack publication remain pending.

## Physical-device checks
- v0.5.5 launch on iPhone: pending.
- Sampling performance and memory on iPhone: pending.
- Stage 2 screenshot persistence regression: pending for this candidate.
- Labelled real chart/non-chart sample evaluation: pending.

No market objects or trade signals are claimed. Candidate only; `main` unchanged.
