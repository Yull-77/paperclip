# Binary Intelligence — architecture notes

## Product goal

Build an iPhone-first application that accepts a chart screenshot and, in later stages, analyzes it using two separately maintained analytical engines:

1. **Binary Indicator Lab** — the existing signal logic.
2. **Интеллект700** — analytical context, scenario analysis, and recognition of dangerous market states.

A future shared decision layer may combine the verified outputs. It must not silently rewrite or replace either engine.

## Core boundaries

- The two engines remain separate modules with separately testable inputs and outputs.
- Screenshot intake and visual extraction are data-input stages, not signal generators.
- The decision layer must not invent a BUY or SELL when required inputs are absent or unverified.
- A screenshot may not contain exact OHLC, tick history, or hidden indicator values. The app must distinguish visible-image observations from unavailable market data.
- Any future recognition confidence and data-quality warnings must be visible to the user.
- No working version is promoted without explicit user approval.

## v0.2.0 — structured screenshot intake

Implemented on the candidate branch:
- Local metadata observation record for the selected image (filename, MIME type, dimensions, file size when supplied).
- Preliminary dimension warning for manual review only; no automatic image-quality verdict.
- Explicit recognition state remains `not_implemented`; candle, level, and indicator values remain null.
- Explicit list of data not recoverable from image metadata alone: exact OHLC, tick history, and hidden indicator values.
- Unit tests for metadata handling and file-size formatting.

This stage does not add OCR, computer vision, either trading engine, or trade signals.

## Initial implementation — v0.1.0

Implemented:
- mobile shell;
- local image selection;
- local screenshot preview;
- separate UI placeholders for both engines;
- explicit "analysis not yet running" state.

Not implemented:
- OCR or computer vision;
- candle and price-level extraction;
- either analytical engine;
- combined BUY / SELL / WAIT decision;
- network backend or cloud storage.

## Planned development stages

1. Verify local app launch and screenshot import on iPhone.
2. Define a structured screenshot-observation format and image-quality checks.
3. Implement and test visual extraction independently of trading decisions.
4. Specify input/output contracts for Binary Indicator Lab and Интеллект700 without changing their original logic.
5. Integrate each engine independently and validate parity against its source implementation.
6. Add a combined decision layer only after both engine outputs are testable.
7. Add a local analysis journal and exportable diagnostics.
8. Run controlled tests and document limitations before any live-use consideration.

## Versioning

- Every code iteration gets a new version identifier.
- Each version has an immutable snapshot in `versions/<version>/`.
- `CHANGELOG.md` records the changes and verification status.
- Existing snapshots are never overwritten or deleted.
- Candidate work is kept off `main` until the user approves promotion.
