# Binary Intelligence v0.5.0 — Screenshot Vision chart-region candidates

**Status:** separate candidate; not promoted.  
**Base:** candidate/v0.4.9-purejs-jpeg-pixel-decoder at c631b4d27fe33fa66d76cc3f7fafb681b2473d6b.  
**App/package:** 0.5.0; iOS build 16; Expo SDK 58.

## Implemented
- Retains v0.4.9's bounded ImageManipulator JPEG copy and pure-JS jpeg-js/base64-js RGBA decode.
- Adds geometry-based proposals of large connected pixel-detail regions that may correspond to the chart plot area.
- Emits normalized coordinates and pixel coordinates mapped to the original screenshot.
- Adds size, aspect-ratio, tile-coverage and local-activity evidence.
- Ranks up to three geometry candidates for inspection in the app.

## Strict limitations
- Every region is `unconfirmed_candidate` and `candidate_only`; confidence remains null.
- `geometricScore` is a ranking heuristic, not a probability, recognition confidence or validated quality score.
- It does not confirm that a candidate is a chart; text panels, menus or other textured regions may also be proposed.
- No candle, body, wick, candle direction, OHLC, price/time axis, grid, label, visible indicator, instrument or timeframe recognition.
- No Binary Indicator Lab or Интеллект700 engine integration.
- BUY / SELL / WAIT / NO TRADE remain disabled.
- No screenshot pixels are uploaded or committed.

## Verification
See `VERIFICATION.md`. Automated validation and physical-device checks remain pending; v0.4.9 runner scheduling failed before commands ran.
