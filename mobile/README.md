# Binary Intelligence — mobile app

Candidate version: **v0.4.8**  
Framework: **Expo SDK 58 / React Native 0.88**  
Target: **iPhone / iOS**  
Bundle identifier: com.yull77.binaryintelligence

## Stage 3.1 — initial Screenshot Vision pixel foundation

- Creates a separate downsampled analysis copy (maximum 1024 × 1024) using Expo ImageManipulator.
- Decodes the bounded copy to RGBA pixels using React Native Skia.
- Measures sampled luminance, luminance spread, P90–P10 contrast and edge density.
- Finds connected areas with elevated local texture/edge activity.
- Maps candidate-region rectangles back to original screenshot coordinates.
- Reports candidates only as unconfirmed_candidate/candidate_only; no chart classification or confidence score is assigned.
- Explicitly leaves chart region, candles, bodies/wicks, OHLC, price/time scales, grid lines, labels, indicators, instrument and timeframe unavailable.
- Keeps trade signal fields disabled/null.

The original screenshot stored by v0.4.7 is not modified. The reduced raster exists only in memory during analysis; pixel arrays are not persisted or uploaded.

## Dependencies
- expo-image-picker@58.0.10
- expo-image-manipulator@58.0.16
- @react-native-async-storage/async-storage@2.2.0
- @shopify/react-native-skia@2.14.0

ImageManipulator uses bounded decode options to avoid decoding the full original-resolution image for analysis. The original asset is unchanged.

## Not implemented
Confirmed chart-area detection; candle/body/wick or OHLC extraction; price/time scale or tick-label OCR; indicator names/values; instrument/timeframe inference; market structure; either analytical engine; trading signals; network upload/cloud sync/remote AI.

## Checks
Run npm test and npx expo export --platform ios. Native Skia pixel decoding and memory behavior still require physical iPhone verification.

Version snapshots are immutable. Candidate only; no main promotion without user approval.
