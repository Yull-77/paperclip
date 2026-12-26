# v0.6.6 verification record

Date: 2026-12-27
Baseline commit: 86d115d1aea78b8b5bc58aea6106502923db0441
Candidate branch: candidate/v0.6.6-chart-region-monochrome-compat

## Implemented
- Supports mixed red/green chart features.
- Supports mixed neutral/chromatic chart features when at least three bright-neutral vertical components and four total vertical features are present.
- Retains narrow-shape, distinct-X, horizontal-coverage and vertical-coverage requirements.
- Keeps candle geometry scoped to the selected chart-region candidate.
- Corrects scanner processingMode test and makes the monochrome candle assertion non-vacuous.
- App/package version 0.6.6; iOS build 29.
- Full 27-file mobile snapshot.

## Previous version result
v0.6.5 CI: 70 passed, 2 failed. Causes and step outcome are preserved in journals/TESTING.md. The iOS export did not run after the failed test step.

## v0.6.6 verification
- Focused scanner regression suite: pending CI.
- Full mobile npm test suite: pending CI.
- Expo SDK 58 iOS JavaScript export: pending CI.
- Snack exact-candidate editor import/publication: pending.
- Physical iPhone scan: pending.
- Real chart-region and candle precision/recall: pending.

Candidate only; v0.6.5 remains immutable; v0.6.4 and main remain unchanged. No device-verification or chart-recognition-accuracy claim is made.
