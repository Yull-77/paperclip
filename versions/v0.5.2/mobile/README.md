# Binary Intelligence mobile v0.5.2

Expo SDK 58 / React Native 0.88 / iPhone-first.

Screenshot Vision stages carried forward:
- Stage 3.1: bounded local JPEG decode, pixel luminance/contrast/edge metrics and unconfirmed visual-detail regions.
- Stage 3.2: geometric proposals for large connected pixel-detail regions that may correspond to a chart plot area.
- Stage 3.3 foundation: thin horizontal and vertical contrast-line candidates inside the first chart-region geometry proposal.

Line candidates are based on local contrast support across a long run. Each remains `unconfirmed_visual_line_candidate`, `candidate_only`, with `confidence: null`. They are not identified as grid lines, axes, candle wicks or candle bodies. The algorithm does not infer candle direction, OHLC, price/time scales, labels, visible indicators, instrument or timeframe. No market-analysis engine is connected; trade outputs remain disabled.

All image processing remains local and transient. Screenshot persistence is carried forward from the physically verified v0.4.7 implementation.

Dependencies: Expo SDK 58; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1.
