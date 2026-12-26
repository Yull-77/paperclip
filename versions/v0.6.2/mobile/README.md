# Binary Intelligence mobile v0.6.2

Expo SDK 58 / React Native 0.88 / iPhone-first.

Super Vision Scanner remains a local, whole-image perception module. It carries forward the v0.6.1 full-frame visual maps and unconfirmed candle body/wick geometry, and adds:
- Native on-device OCR through expo-ocr-kit 0.1.4.
- Apple Vision on iOS and Google ML Kit Latin text recognition on Android.
- OCR text blocks with source-image pixel bounds, normalized coordinates, provenance and explicit unverified status.
- Candidate-only mapping for possible price-axis numbers, bottom time/date labels, instrument/symbol text, timeframe labels and indicator names.
- Explicit native-module-unavailable handling so the pixel/geometric scanner still runs in Expo Go.

OCR output is not manually validated and the package does not expose a confidence score through this adapter. A text label classification is a candidate, not a confirmed price scale, instrument, timeframe or indicator identity. No axis calibration, OHLC reconstruction, candle direction, market interpretation or trade signal is added.

The native OCR module is not supported by Expo Go. Full OCR runtime testing requires a development build that includes expo-ocr-kit. The dependency is pinned to 0.1.4. No screenshots are uploaded; OCR operates on the local image URI. The existing pixel scan remains available when the native module is absent.

Dependencies: Expo SDK 58; expo-image-picker 58.0.10; expo-image-manipulator 58.0.16; AsyncStorage 2.2.0; jpeg-js 0.4.4; base64-js 1.5.1; expo-ocr-kit 0.1.4.
