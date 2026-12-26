# Binary Intelligence

iPhone-first screenshot application with independent visual perception and separate analytical systems.

## Current development candidate

- v0.6.3 — Super Vision Scanner with independent visual scanning and background on-device OCR.
- Branch: candidate/v0.6.3-independent-ocr-pipeline.
- Base: v0.6.2 at 07424bbe646925e3498baa0eec9edec93c839b6c.
- Carries forward full-frame multi-scale visual scanning, candle body/wick geometry and local native OCR.
- Starts OCR independently from the pixel/geometric pass. The visual map is displayed as soon as its own scan completes and does not wait for native text recognition.
- OCR reports update separately; late results from an obsolete scan are ignored.
- OCR remains on-device through expo-ocr-kit 0.1.4. A development build is required for native OCR; Expo Go keeps the explicit fallback.
- Text and semantic labels remain candidates only. No axis calibration, confirmed instrument/timeframe/indicator identity, OHLC reconstruction or trade analysis is added.

## Separate systems

Binary Indicator Lab and Интеллект700 remain independent analytical engines. Neither is connected to Super Vision Scanner. The scanner returns visual evidence only and does not generate BUY / SELL / WAIT or choose entries.

## Verification status

Four isolated Node.js 22.16.0 tests for the independent OCR task runner passed against the exact committed helper/test blobs. Full repository npm test, Expo SDK 58 prebuild/native build, Expo Go fallback runtime, development-build OCR runtime and physical iPhone verification remain pending. No native build compatibility or real-chart recognition accuracy is claimed. This candidate is not promoted to main.

## Project rules

Read agents.md before code changes. The detailed implementation plan is journals/5100.md. Every code change receives a new version and immutable snapshot under versions/; old versions are never overwritten or deleted. Candidate work is not promoted to main without explicit user approval.
