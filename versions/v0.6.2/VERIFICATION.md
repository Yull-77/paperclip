# v0.6.2 verification record

Date: 2026-12-27
Baseline commit: 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18
Candidate branch: candidate/v0.6.2-on-device-ocr-and-label-mapping

## Implemented
- Pinned native OCR adapter dependency expo-ocr-kit 0.1.4.
- Added OCR result normalization with source-pixel and normalized coordinates.
- Added candidate text classification for numeric edge labels, bottom time/date labels, timeframe-like strings, symbol-like labels and indicator-name tokens.
- Added explicit local-only provenance, null confidence and unverified status.
- Added Expo Go native-module-unavailable fallback without disabling existing pixel/geometric scan.
- Synchronized app/package version 0.6.2 and iOS build 25.
- Added eight pure-JavaScript OCR report tests.
- Added immutable source snapshot.

## Checks
- Source assertions and test cases added: 8.
- Repository Node test suite: pending.
- Expo prebuild / iOS export: pending.
- Native iOS development build: pending.
- Expo Go fallback runtime: pending.
- Physical iPhone OCR and performance: pending.
- Real-chart OCR/category precision and recall: pending.

No automated test pass, Expo build pass, physical-device test or recognition-accuracy claim is made. Candidate only; main and approved working version unchanged.
