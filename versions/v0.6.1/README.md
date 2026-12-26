# Binary Intelligence v0.6.1 — Super Vision Scanner candle geometry

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.0-super-vision-scanner-foundation at 99fa960f080d5b0d278e6d007c380c46876c4da8.
Candidate: candidate/v0.6.1-candlestick-geometry-recognition.

This immutable snapshot contains the exact mobile app source, dependencies, configuration, scanner tests and verification record for v0.6.1.

## Added visual perception
- Full-frame pairing of horizontal body-edge runs.
- Left/right side-support measurements.
- Filled versus hollow/outline body appearance estimates.
- Body and interior sampled RGB means.
- Possible upper and lower wick continuity from the body centerline.
- Separate normalized and original-source coordinates for full form, body and wick regions.
- Duplicate suppression using body-rectangle overlap.
- App display of body appearance, bounds, wick lengths, sampled color and evidence score.

## Explicit limits
- Every item is an unconfirmed geometric candidate, not a confirmed candle.
- Direction and OHLC are not inferred.
- The shape score is geometric evidence, not a probability.
- OCR, chart/time/price scale recognition, indicator identity, instrument and timeframe remain unimplemented.
- Trade analysis and entry decisions are outside scanner scope.
