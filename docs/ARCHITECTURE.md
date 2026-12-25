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

## v0.4.5 — Snack SDK58 preloaded modules

The user reproduced a red Expo Snack runtime error fetching `expo-file-system@~58.0.18` for iOS before the app UI rendered.

Source-level investigation confirmed:
- Expo SDK58 Snack runtime preloads `expo-file-system` and `@react-native-async-storage/async-storage`.
- These modules should be consumed from the SDK58 runtime rather than explicitly requested from Snackager as separate external dependencies.
- v0.4.5's Snack workflow resolves only `expo-image-picker@58.0.10` externally and confirms its bundle handle before publishing.

Verification:
- Mobile CI passed: 20 tests, 0 failures; iOS JS export (625 modules).
- Snackager ImagePicker preflight and source publication passed.
- New Snack: https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx.
- Physical iPhone runtime and persistence flow are not yet device-verified.

This change only corrects the Expo Snack dependency configuration. It does not add screenshot recognition, trading engines or signals.

## v0.4.0 — restored local persistence foundation

Implemented on the separate candidate branch:
- The main app screen now calls the persistent screenshot storage adapter rather than holding the selected image only in React state.
- App startup validates and restores the saved metadata and local image file.
- Save and replacement copy into app-private Documents storage, verify the copy and metadata write, then attempt cleanup of the previous managed file.
- Clear removes the saved metadata and only deletes a file inside the app-managed screenshot directory.
- Storage core is separated from Expo/AsyncStorage adapters for deterministic unit testing.
- Local analysis-history storage core and AsyncStorage adapter are scaffolded for future analysis sessions.

Verification:
- 20 automated unit tests passed.
- Expo iOS JavaScript export passed.
- Expo Snack source was saved with explicit SDK 58 FileSystem and AsyncStorage dependencies.
- Physical iPhone runtime and restart/restore remain unverified.

No screenshot recognition or analytical engine was added. The Binary Indicator Lab and Интеллект700 remain disconnected; signal output stays disabled.

## v0.3.0 — persistent screenshot storage

Implemented on the candidate branch:
- The selected image is copied from the image-picker URI into the app's private Documents directory.
- The persistent file URI and descriptive metadata are stored in AsyncStorage.
- The app restores the latest saved screenshot when it opens.
- Clearing the selected screenshot removes the saved metadata and only deletes files inside the app-managed screenshot directory.
- Save/restore failures are surfaced in the UI; a failed save is not represented as a persistent success.

This is local device storage only. It does not upload screenshots to a server, provide cross-device sync, or implement visual recognition.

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
