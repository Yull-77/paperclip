# Binary Intelligence v0.5.2 — visual line primitive candidates

**Status:** separate candidate; not promoted.  
**Base:** v0.5.1 commit a9c587daa3ee3a1fb0ba5ec95045db43721abf33.  
**App/package:** 0.5.2; iOS build 18; Expo SDK 58.

## Included
- Carries forward local bounded JPEG decoding and pixel-quality metrics.
- Carries forward unconfirmed chart-region geometry proposals.
- Adds thin, long horizontal and vertical contrast-line candidates inside the highest-ranked chart-region proposal.
- Maps candidates to normalized and original screenshot pixel coordinates.
- Shows orientation, position, bounds, contrast support and mean contrast in the UI.
- Adds synthetic tests for horizontal/vertical lines and absence of candidates without a chart-region proposal.
- Adds version synchronization test and version 0.5.2 / iOS build 18 metadata.

## Strict limits
Line primitives are not classified as price grid, time grid, axes, candle wicks, candle bodies or other market structures. They may include unrelated image edges, separators or UI strokes. Every result remains `unconfirmed_visual_line_candidate`, `candidate_only`, and `confidence: null`.

The app still does not recognize confirmed candles, OHLC, scales, labels, indicators, instrument or timeframe. Binary Indicator Lab and Интеллект700 remain disconnected; BUY / SELL / WAIT are disabled. All image processing is local and transient.
