# Binary Intelligence v0.6.5 — chart-region localization

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.4-aspect-preserving-sampling at 1bdce8fa6d4d2b7972b205af06c7b8b06e179362.
Candidate: candidate/v0.6.5-chart-region-localization.

This immutable snapshot contains the complete mobile application source, dependency/configuration manifests, test suite, README and verification record for v0.6.5.

## Change
Super Vision Scanner first proposes a chart band by clustering narrow, elongated red/green or bright neutral vertical structures at distinct horizontal positions. Broad horizontal colored controls are filtered out by shape. The proposal is mapped to source-image pixels and remains unconfirmed.

Candlestick body/wick geometry is then searched only inside the selected chart-band candidate. If no band is located, the full-frame candle search is not run. This prevents the scanner from treating UI controls as chart candles by default.

## Limits
The chart band and candle geometries remain candidate-only with null confidence. The geometric score is not a probability. This version does not read OCR, price/time axes, instrument or timeframe, infer direction, calculate OHLC, connect either analytical engine, or issue BUY/SELL. Real-image accuracy, Expo Go and physical-device verification are still required.
