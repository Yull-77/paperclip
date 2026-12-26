## v0.6.2 — 2026-12-27 — Local native OCR and candidate label mapping

Status: separate candidate; not promoted to main.

- Base: v0.6.1 at 0bb3bb8c3314b165f30c2b4608b9c0df3b532f18.
- Adds pinned expo-ocr-kit 0.1.4 as an on-device OCR adapter (Apple Vision on iOS; Google ML Kit on Android).
- Adds OCR blocks, source-image pixel coordinates, normalized coordinates, provenance and explicit unverified status.
- Adds candidate categorization for price-edge numbers, bottom time/date labels, indicator-name tokens, symbol-like instrument labels and timeframe labels.
- OCR remains local; there is no screenshot upload or remote OCR service.
- Expo Go does not include this native module. The scanner reports native_module_unavailable and continues pixel/geometric processing; actual OCR requires a development build.
- The package API does not expose a confidence value through this adapter. No confidence is invented; label roles stay candidate-only.
- Adds eight pure-JavaScript text/OCR report tests and version/build-number synchronization to app 0.6.2 / iOS build 25; execution remains pending.
- Adds immutable versions/v0.6.2/ snapshot. v0.6.1 and main remain unchanged.

