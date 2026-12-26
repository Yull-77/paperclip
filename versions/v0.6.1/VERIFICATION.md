# v0.6.1 verification record

Date: 2026-12-27
Baseline commit: 99fa960f080d5b0d278e6d007c380c46876c4da8
Candidate branch: candidate/v0.6.1-candlestick-geometry-recognition

## Implemented
- Full-frame candle-body geometric candidates.
- Filled, monochrome and hollow/outline appearance estimates.
- Separate upper/lower wick extension geometry.
- Source-pixel and normalized coordinate reporting.
- UI display of candle candidate information.
- Updated scanner schema and semantic recognition status to mark candle geometry as partial and unconfirmed.

## Source-level checks
- 9/9 source-level synthetic test cases passed in an isolated V8 harness.
- 4/4 synthetic candle fixtures detected as one candidate each.
- Flat-image negative control: zero candle candidates.
- 512 × 512 synthetic full scan: 487 ms in isolated V8; not a device benchmark.

## Pending
- Actual repository Node test execution.
- Expo iOS export and bundling.
- Expo Snack publication.
- Physical iPhone runtime/performance.
- Labelled real-chart validation with precision/recall and false-positive measurements.
- OCR and semantic recognition of scales, labels and indicators.

No accuracy claim is made for real screenshots. No working release or main branch was modified.
