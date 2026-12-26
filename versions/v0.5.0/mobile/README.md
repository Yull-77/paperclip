# Binary Intelligence mobile v0.4.9

Expo SDK58 / React Native 0.88 / iPhone-first.

Stage 3.1 pixel foundation uses ImageManipulator to create a separate <=1024px JPEG analysis copy, then jpeg-js + base64-js for pure-JS RGBA decoding. It measures luminance, contrast and edge activity and finds connected visual-detail candidate regions. Candidates are unconfirmed and confidence is null.

Original screenshot persistence is unchanged. Analysis pixels remain transient and local. Chart/candle/OHLC/scale/label/indicator/instrument/timeframe recognition and trade signals are not implemented.

Dependencies: expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1. Skia intentionally removed due to missing SDK58 Snack peer dependencies.


## v0.5.0 — chart-region geometry candidates

This candidate adds unconfirmed chart-region geometry proposals based on local pixel-detail components. Candidate score is a geometric ranking only, not recognition confidence. No chart, candle, OHLC, scale, label, indicator, symbol, or timeframe is confirmed; trade signals remain disabled.
