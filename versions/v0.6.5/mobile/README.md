# Binary Intelligence mobile v0.6.5

Expo SDK 58 / React Native 0.88 / iPhone-first.

Super Vision Scanner now performs a chart-region proposal pass before its candlestick-geometry pass. It clusters narrow, elongated red/green or bright neutral vertical structures, rejects broad horizontal colored controls, and proposes a full-width chart band with source-image coordinates. Candle geometry is searched only inside that candidate band. If no chart band is found, no full-frame candle candidates are emitted.

The chart-region proposal and all candle shapes remain unconfirmed candidates with null confidence. Geometric scores are not probabilities. This stage does not determine market direction, BUY/SELL, OHLC, scale values, or trade entries. The separate Screenshot Vision scan, OCR adapter and both future analytical engines retain their independent roles.

Sampling retains the v0.6.4 aspect-preserving scale correction. Native OCR uses expo-ocr-kit 0.1.4 and still requires a development build; Expo Go reports native_module_unavailable and continues local pixel/geometric processing.

Dependencies remain unchanged from v0.6.4.
