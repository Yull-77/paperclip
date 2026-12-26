# Binary Intelligence v0.6.0 — Super Vision Scanner foundation

Status: candidate snapshot; not promoted.
Baseline: candidate/v0.5.6-candle-line-interference-fix at 142f2a463abff7eaa802ad5efa1300983c860331.
Candidate branch: candidate/v0.6.0-super-vision-scanner-foundation.

This snapshot contains the exact mobile app source, dependency/configuration files, and version-specific verification record for v0.6.0.

Implemented local visual-perception foundation:
- Whole-frame uniform scan of the decoded screenshot, sampling capped at 512 × 512.
- Spatial tile maps at 16, 32 and 64 analysis pixels.
- Chromatic connected-component candidates.
- Full-frame horizontal and vertical contrast candidates.
- Text-like high-detail region candidates, without OCR claims.
- Geometric candidate relationships and source-coordinate mapping.
- Dedicated Scanner display in the app.

Scope boundary:
- OCR is not implemented; no text or numbers are returned as recognized.
- Semantic identity for candles, bodies/wicks, axes, indicators, instrument and timeframe is not implemented.
- Market analysis, trade reasoning, BUY/SELL classification and entry decisions are outside scanner scope.
- Existing Screenshot Vision pixel diagnostics remain available as a separate layer.
- No new package dependency or network transfer is introduced.
