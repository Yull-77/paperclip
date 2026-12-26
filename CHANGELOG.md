## v0.5.5 — 2026-12-26 — RGB candle-shape geometry candidates

Status: separate candidate; not promoted to `main`.

- Base: v0.5.4 at 2e42f0929fdf38cd8ed5db3074ad6a6615333780.
- Adds sampled RGB channels to the bounded 512-side analysis grid, retaining luminance metrics and the 1024 × 1024 decoded-raster cap.
- Adds a local geometry proposal pass inside the first unconfirmed chart-region candidate. It looks for narrow colored column groups with a wider multi-row body and optional upper/lower extensions.
- Emits full-shape and body coordinates mapped to the original screenshot, sampled body color, geometry measurements, source provenance, `confidence: null`, `direction: null`, and `candidate_only` status.
- Displays up to six candidate shapes with an explicit unknown-direction disclaimer.
- Adds synthetic tests for colored candle-like geometry, monochrome grid rejection, no-chart-region behavior, and disabled trade output.
- Does not confirm candles, determine bullish/bearish direction, read OHLC/scales/labels/indicators, identify an instrument/timeframe, or connect either analytical engine.
- Automated suite, Expo export, Snack publication, physical iPhone runtime/performance, and labelled real-chart validation: pending. Runner failures before execution remain infrastructure blockers, not code-test results.

