# v0.6.3 verification record

Date: 2026-12-27
Baseline commit: 07424bbe646925e3498baa0eec9edec93c839b6c
Candidate branch: candidate/v0.6.3-independent-ocr-pipeline

## Implemented
- Independent asynchronous OCR task helper.
- Visual scan no longer awaits OCR.
- Separate OCR busy/result/error UI state.
- Stale-request suppression.
- App/package version 0.6.3 and iOS build 26.
- Immutable snapshot with complete mobile source.

## Checks
- Focused task runner tests: **4/4 passed** in Node.js v22.16.0; executed file hashes match committed blobs.
- Full repository npm test: pending.
- Expo SDK 58 prebuild / iOS export: pending.
- Native development build with expo-ocr-kit: pending.
- Expo Go visual-only fallback: pending.
- Physical iPhone visual-before-OCR UI behavior: pending.
- Native OCR performance and real chart accuracy: pending.

No Expo/native compatibility or device verification is claimed. Candidate only; main and approved working version unchanged.
