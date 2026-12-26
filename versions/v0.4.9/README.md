# Binary Intelligence v0.4.9 — pure-JS Screenshot Vision decoder

**Status:** separate candidate; not promoted to main.  
**Base:** candidate/v0.4.8-screenshot-vision-pixel-foundation at 92a86c27a1caa9d4b079d3db4e164892895a7a42.  
**App/package:** 0.4.9; iOS build 15; Expo SDK 58.

## Implemented
- ImageManipulator bounded analysis copy (1024 px max).
- Pure-JS JPEG decode using jpeg-js 0.4.4 and base64-js 1.5.1; Skia removed.
- 1,048,576 decoded-pixel cap and RGBA buffer validation.
- Luminance, contrast, edge metrics and connected unconfirmed visual-detail candidates.
- Candidate source coordinates, provenance, null confidence, candidate_only status.
- No chart/candle/OHLC/scale/label/indicator/instrument/timeframe recognition.
- Trade signals disabled; engines remain disconnected.
- Screenshot clear guarded while pixel analysis is active.
- Coordinate test checks overlap rather than exact tile-boundary rounding.

v0.4.8 remains preserved unchanged. Its Snack preflight identified missing Skia peer modules react-native-worklets and react-native-reanimated. v0.4.9 uses pure JS instead.

## Verification
Full tests, Expo iOS export, Snack dependency validation/publication and physical iPhone decode/memory/latency remain pending. Candidate only.
