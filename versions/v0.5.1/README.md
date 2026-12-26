# Binary Intelligence v0.5.1 — version synchronization correction

**Status:** separate candidate; not promoted.  
**Base:** v0.5.0 at 690870df42ef810c357e0e00c6f367d1ddf9b01c.  
**App/package:** 0.5.1; iOS build 17; Expo SDK 58.

## Included
- Updated the app header version badge and footer to v0.5.1.
- Synchronized package.json and app.json version metadata.
- Incremented the iOS build number to 17.
- Added a Node.js regression test that checks metadata parity and both visible labels.
- Carried forward v0.5.0 Screenshot Vision geometry proposals without changing their behavior.
- Preserved the separate, disconnected Binary Indicator Lab and Интеллект700 placeholders and disabled trade outputs.

## Exclusions
- No candle/body/wick/OHLC recognition.
- No price/time scale, grid, text, indicator, symbol or timeframe recognition.
- No engine integration, signal generation or cloud image upload.

See VERIFICATION.md and PUBLICATION.md. This snapshot is immutable and reconstructable independently of later candidate work.
