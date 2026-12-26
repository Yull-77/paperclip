# Binary Intelligence v0.6.2 — Super Vision Scanner OCR

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.1-candlestick-geometry-recognition at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
Candidate: candidate/v0.6.2-on-device-ocr-and-label-mapping.

This immutable snapshot contains the full mobile application source, dependencies, configuration, scanner/OCR tests, README and verification record for v0.6.2.

## Added visual perception
- Local native OCR integration through expo-ocr-kit 0.1.4.
- Apple Vision backend on iOS and Google ML Kit backend on Android.
- OCR text blocks with source-image pixel coordinates and normalized bounds.
- Candidate mapping for numeric labels at image edges, time/date labels near the bottom, timeframe-like labels, symbol-like instrument labels and common indicator names.
- Explicit native-module-unavailable handling; existing pixel/geometric scanner remains usable in Expo Go.

## Explicit limits
- Expo Go does not include expo-ocr-kit. Actual OCR requires a development build.
- OCR output is not manually verified; selected public API does not expose confidence and confidence remains null.
- Category mapping is heuristic and candidate-only. It does not calibrate price/time axes or confirm instrument, timeframe or indicator identity.
- Candle direction, exact OHLC, market analysis and trading signals remain outside scanner scope.
