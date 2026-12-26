# Binary Intelligence v0.6.3 — independent visual scan and background OCR

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.6.2-on-device-ocr-and-label-mapping at 07424bbe646925e3498baa0eec9edec93c839b6c.
Candidate: candidate/v0.6.3-independent-ocr-pipeline.

This immutable snapshot contains the full mobile application source, dependencies, configuration, scanner/OCR tests, README and verification record for v0.6.3.

## Added orchestration behavior
- Starts local OCR as an independent asynchronous task.
- Publishes pixel/geometric results without waiting for native OCR.
- Keeps visual scan and OCR busy/result states separate.
- Isolates native OCR failures so they do not discard a completed visual map.
- Uses a request identity to ignore stale OCR results from older screenshots.
- Preserves full-frame scan, candle geometry and local-only OCR behavior from prior candidates.

## Explicit limits
- The native OCR module still requires an Expo development build; it is not part of Expo Go.
- Expo SDK 58 native prebuild/build and physical-device verification remain pending.
- OCR confidence remains null; text/category output is unverified candidate data.
- No market interpretation or trading signals are created by the scanner.
