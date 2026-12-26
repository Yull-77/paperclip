# Binary Intelligence

iPhone-first screenshot application with independent visual perception and separate analytical systems.

## Current development candidate

- v0.6.2 — Super Vision Scanner with native on-device OCR text blocks and candidate label mapping.
- Branch: candidate/v0.6.2-on-device-ocr-and-label-mapping.
- Base: v0.6.1 at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
- Carries forward full-frame multi-scale visual scanning and unconfirmed candle body/wick geometry.
- Adds on-device OCR using Apple Vision on iOS and Google ML Kit on Android through expo-ocr-kit 0.1.4.
- Returns text blocks with source-image coordinates, normalized bounds, provenance and unverified status.
- Adds candidate classification for numeric edge labels, bottom time/date labels, indicator names, instrument-like symbols and timeframe labels.
- OCR is native and unavailable in Expo Go; a development build is required for actual text recognition. The pixel/geometric scanner retains an explicit fallback.
- Label types remain candidates. Price/time scales are not calibrated, instrument/timeframe and indicator identities are not confirmed, OHLC is not reconstructed, and no trade analysis is performed.

## Separate systems

Binary Indicator Lab and Интеллект700 remain independent analytical engines. Neither is connected to Super Vision Scanner. The scanner returns visual evidence only and does not generate BUY / SELL / WAIT or choose entries.

## Verification status

Candidate-only implementation. Automated Node suite, Expo prebuild/export, native iOS build, Expo Go fallback, development-build OCR runtime and physical iPhone verification remain pending until executed. No real-chart OCR accuracy or text-classification precision is claimed. This candidate is not promoted to main.

## Project rules

Read agents.md before code changes. The detailed implementation plan is journals/5100.md. Every code change receives a new version and immutable snapshot under versions/; old versions are never overwritten or deleted. Candidate work is not promoted to main without explicit user approval.
