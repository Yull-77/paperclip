# Binary Intelligence v0.6.6 — monochrome chart-band compatibility

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.5-chart-region-localization at 86d115d1aea78b8b5bc58aea6106502923db0441.
Candidate: candidate/v0.6.6-chart-region-monochrome-compat.

This immutable snapshot contains the complete mobile application source, dependencies, config, tests, README and verification record for v0.6.6.

## Change
The chart-region feature-family gate now accepts:
- Mixed red/green vertical feature clusters.
- At least three bright-neutral vertical components with four or more vertical features in total, supporting white/hollow candle charts.
- Larger same-color clusters with at least eight vertical features.

Minimum distinct-X, horizontal-span, vertical-span and narrow-vertical geometry requirements remain. Broad horizontal controls are still filtered out. Candle geometry remains restricted to the selected region candidate.

## Tests and limits
The scanner-mode expectation is updated. The monochrome fixture now requires an actual chart-region candidate and exactly four candle candidates, so the test cannot pass vacuously with empty results. All region/candle identities remain unconfirmed, with null confidence. No trade direction, signals, OHLC, OCR, price/time scales or engine integration is added. Full CI, Expo export and real device/image accuracy remain pending.
