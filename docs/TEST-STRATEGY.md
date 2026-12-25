# Binary Intelligence — test strategy

## 1. Test philosophy

A green unit-test suite proves only the tested units. A successful bundle/export proves only that the build pipeline produced a bundle. Neither proves physical-device behavior, algorithm parity, image-recognition accuracy, or trading performance.

Every verification claim must specify the test, build/commit, platform, environment, result, and remaining limitations.

## 2. Test levels

### Level A — Static review
- Inspect the diff and affected code paths.
- Check TypeScript/JavaScript syntax, imports, dependencies, and configuration.
- Check for secrets, accidental data collection, and changes outside declared scope.
- Review engine code for unintended logic changes.

### Level B — Unit tests
- Pure metadata and schema helpers.
- URI/path validation and storage-record validation.
- Recognition geometry and parsing functions once implemented.
- Each engine adapter with fixed fixtures.
- Decision-layer rules only after approved specification.

### Level C — Integration tests
- Image picker result to observation record.
- Observation record to image-processing pipeline.
- Market-data provider response to normalized series.
- Each adapter to its source engine.
- Each independent engine output to presentation state.
- Decision layer to transparent result and diagnostics.

### Level D — Build and runtime
- Install dependencies from the committed lockfile when present.
- Resolve dependencies for the declared Expo SDK.
- Run the app's automated test command.
- Export/bundle for iOS and Android where supported.
- Test the actual Expo Go/native runtime rather than relying only on Snack project save success.

### Level E — Physical iPhone
For screenshot intake and v0.3.0 storage:
1. Fresh launch.
2. Photos permission allow/deny/restricted behavior.
3. Select an image.
4. Confirm preview, dimensions, filename, and status.
5. Confirm persistent copy is actually written.
6. Force-close the app completely.
7. Reopen the same app/build and confirm restoration.
8. Select a different image and confirm correct replacement.
9. Clear the screenshot.
10. Force-close and reopen; confirm no old screenshot is restored.
11. Test cancel, unsupported URI, large image, low storage, and interrupted save where feasible.

Record device model, iOS version, Expo Go/app version, build or Snack ID, test date, and evidence.

### Level F — Recognition validation
- Use a labelled dataset with ground truth.
- Separate training/development images from held-out validation images.
- Report per-element accuracy and failure cases.
- Include different platforms, chart themes, zoom levels, overlays, symbol/timeframe labels, and screenshot quality.
- Do not use a high-confidence output threshold without measured calibration.
- Keep uncertain or occluded data unknown.

### Level G — Engine parity and regression
- Compare each adapter against its original engine for the same inputs.
- Include normal cases, boundary cases, missing fields, invalid values, warm-up periods, and historical samples.
- Any unexplained mismatch blocks declaring parity.
- Test engines independently before testing the shared decision layer.

## 3. Current recorded evidence

For v0.3.0, the repository records a successful GitHub Actions run with 9 passing unit tests and iOS bundle/export. Physical iPhone persistence remains unverified. A runtime error was observed by the user in Expo Snack: the bundler could not resolve `expo-file-system`. See `docs/KNOWN-ISSUES.md` and `journals/TESTING.md`.

## 4. Result statuses

Use:
- PASS — all stated checks for this test passed.
- FAIL — one or more stated checks failed.
- BLOCKED — the test could not be completed for a documented reason.
- NOT RUN — no evidence exists that the test was executed.
- NOT APPLICABLE — explain why the test does not apply.

Do not convert BLOCKED or NOT RUN into PASS.
