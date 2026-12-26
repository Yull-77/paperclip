# Binary Intelligence mobile v0.5.3

Expo SDK 58 / React Native 0.88 / iPhone-first.

Screenshot Vision foundations:
- Stage 3.1: bounded local JPEG decode, pixel metrics and unconfirmed visual-detail regions.
- Stage 3.2: unconfirmed chart-region geometry proposals.
- Stage 3.3 foundation: unconfirmed long horizontal/vertical contrast-line candidates inside the first chart-region geometry proposal.

v0.5.3 refines line thickness measurement. The neighboring-contrast response band may extend beyond the true thin fragment, so a one-sample border is trimmed when the response band is at least three samples thick. The resulting candidate thickness must be 1–3 samples. The detector retains response-band size as separate evidence. This is only a geometric refinement; line classes remain unknown.

Every line remains `unconfirmed_visual_line_candidate`, `candidate_only`, and `confidence: null`. No fragment is classified as grid, axis, candle wick/body or market structure. Candle direction, OHLC, scales, labels, visible indicators, instrument and timeframe are not recognized. Both analytical engines remain disconnected and trade outputs disabled.

All image processing is local and transient. Screenshot persistence is carried forward from the physically verified v0.4.7 implementation.

Dependencies: Expo SDK 58; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1.
