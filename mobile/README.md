# Binary Intelligence mobile v0.5.4

Expo SDK 58 / React Native 0.88 / iPhone-first.

Screenshot Vision foundations carried forward:
- Stage 3.1: bounded local JPEG decode, pixel metrics and unconfirmed visual-detail regions.
- Stage 3.2: unconfirmed chart-region geometry proposals.
- Stage 3.3: unconfirmed horizontal/vertical contrast-line primitives with response-band thickness trimming.

v0.5.4 raises the default image-analysis sampling grid from a maximum side of 256 to 512. The decoded analysis raster remains capped at 1024 pixels per side, and the sampling grid remains capped at 512 per side. For a tall 473 × 1024 analysis raster, the default grid becomes 473 × 512 instead of 256 × 256. The actual grid dimensions are shown in the app.

The higher-resolution grid preserves more local edge/line detail for later candle-body/wick research. It does not itself recognize candles or market structures. All line/region observations remain unconfirmed candidates with null confidence. No OHLC, scales, labels, indicators, instrument or timeframe are inferred. Binary Indicator Lab and Интеллект700 remain disconnected; trade outputs remain disabled.

All image processing is local and transient. Screenshot persistence is carried forward from the physically verified v0.4.7 implementation.

Dependencies: Expo SDK 58; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1.
