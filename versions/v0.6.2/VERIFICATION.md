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
- Pure-JavaScript OCR report tests: **8/8 passed** in isolated Node.js v22.16.0. The executed helper and test files match the committed Git blob SHA-1 values.
- Full repository Node test suite (`npm test`): pending.
- Expo prebuild / iOS export: pending.
- Native iOS development build: pending.
- Expo Go fallback runtime: pending.
- Physical iPhone OCR and performance: pending.
- Real-chart OCR/category precision and recall: pending.

No automated test pass, Expo build pass, physical-device test or recognition-accuracy claim is made. Candidate only; main and approved working version unchanged.
