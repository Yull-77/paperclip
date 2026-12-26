# Binary Intelligence mobile v0.6.3

Expo SDK 58 / React Native 0.88 / iPhone-first.

Super Vision Scanner carries forward full-frame visual maps, unconfirmed candle body/wick geometry and local native OCR. v0.6.3 changes execution orchestration:
- Pixel metrics, multi-scale geometry and candle candidates run as the visual pass.
- Local native OCR starts independently and does not gate visual-result rendering.
- OCR has a separate busy state and reports its own success, no-text, missing-native-module or recognition-failure state.
- An incrementing request identity suppresses late results from an older screenshot.
- OCR errors remain isolated from visual scan results; a failed OCR pass does not discard the already-computed visual map.

OCR uses expo-ocr-kit 0.1.4: Apple Vision on iOS and Google ML Kit Latin recognition on Android. It remains on-device. Expo Go does not include the native module; actual OCR requires a development build. The existing visual scan remains available in Expo Go.

All extracted text and category mappings remain unverified candidates. The OCR package does not expose confidence through the selected API; confidence remains null. No axis calibration, OHLC reconstruction, market interpretation or trade signal is added.

Dependencies: Expo SDK 58; React Native 0.88; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1; expo-ocr-kit 0.1.4.
