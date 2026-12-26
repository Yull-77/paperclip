# Binary Intelligence mobile v0.5.1

Expo SDK 58 / React Native 0.88 / iPhone-first.

Screenshot Vision currently contains two early recognition foundations:
- Stage 3.1: bounded local JPEG decoding and pixel metrics (luminance, contrast and edge activity), plus unconfirmed visual-detail regions.
- Stage 3.2: unconfirmed geometry proposals for large connected pixel-detail regions that may correspond to the chart plot area.

Every proposed chart region remains `unconfirmed_candidate` / `candidate_only`; geometric ranking is not confidence. No candle bodies/wicks/direction, OHLC, price/time scales, grid, labels, visible indicators, instrument or timeframe are recognized. Both analytical engines remain disconnected and trade outputs remain disabled.

v0.5.1 corrects the visible version badge/footer to match package and Expo metadata, sets iOS build 17, and adds a regression test for version synchronization. No screenshot-analysis or trading logic changed.

Original screenshot persistence is carried forward from v0.4.7 and remains local. Analysis pixels are transient.

Dependencies: Expo SDK 58; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1.
