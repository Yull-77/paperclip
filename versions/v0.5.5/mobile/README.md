# Binary Intelligence mobile v0.5.5

Expo SDK 58 / React Native 0.88 / iPhone-first.

Screenshot Vision foundations carried forward:
- Stage 3.1: bounded local JPEG decode, pixel metrics and unconfirmed visual-detail regions.
- Stage 3.2: unconfirmed chart-region geometry proposals.
- Stage 3.3: unconfirmed horizontal/vertical contrast-line primitives with response-band trimming.
- v0.5.4: 512-side default analysis grid, still capped at 512 samples per side and 1024 pixels per decoded raster.
- v0.5.5: synthetic high-resolution regression test for 473 × 512 portrait raster; it checks that chart-region and horizontal/vertical line proposals remain available without candle or trade classification.

All visual lines and regions remain candidate-only with null confidence. No candle body/wick/direction, OHLC, price/time scales, confirmed grid, labels, indicators, instrument or timeframe recognition. Both analytical engines remain disconnected and all trade outputs disabled.

Also removes a duplicated `versionConsistency.test.js` entry from the npm test command; the test now runs once.

All screenshot handling remains local and transient. Screenshot persistence is carried forward from the physically verified v0.4.7 implementation.
