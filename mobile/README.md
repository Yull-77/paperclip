# Binary Intelligence mobile v0.6.6

Expo SDK 58 / React Native 0.88 / iPhone-first.

Carries forward the v0.6.5 chart-region-first Super Vision pipeline. The chart-band proposal accepts either mixed red/green structures, clusters of bright neutral structures (for white/hollow monochrome candles), or larger same-color clusters when they span enough independent x positions. Broad horizontal controls remain excluded.

Candle geometry runs only within a selected chart-region candidate. A missing chart candidate disables full-frame candle search. All chart and candle outputs remain unconfirmed candidates with null confidence; no market direction, OHLC, signal or entry decision is generated.

This version also updates scanner tests so the monochrome candle fixtures must produce a non-empty region and candle candidate set; tests can no longer pass vacuously on empty arrays.

Native OCR remains expo-ocr-kit 0.1.4 and is unavailable in Expo Go; use a development build for native OCR.
