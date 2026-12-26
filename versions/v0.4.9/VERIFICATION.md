# v0.4.9 verification

Branch: candidate/v0.4.9-purejs-jpeg-pixel-decoder  
Base commit: 92a86c27a1caa9d4b079d3db4e164892895a7a42  
App/package: 0.4.9; iOS build 15; Expo SDK 58.

Scope: bounded ImageManipulator JPEG, pure-JS jpeg-js/base64-js decode, pixel metrics, unconfirmed visual-detail candidates, coordinate-test tolerance correction and clear-action guard.

Automated: full mobile suite, Expo iOS export, Snack dependency resolution/publication — PENDING.

Physical iPhone: JPEG decode, pixel metrics, chart/non-chart sample behavior, candidate coordinate inspection, 2268x4032 memory/latency, save/restore/replace/clear regression — NOT VERIFIED.

No chart/candle/OHLC/scale/label/indicator/instrument/timeframe recognition, no engine integration, no trade signals, no image upload. Candidate only; main unchanged.
