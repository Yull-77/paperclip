## KI-0001 investigation update — 2026-12-25

Status: investigation only; no application release/version created and no mobile app source code changed.

Findings:
- Official Expo SDK 58 documentation recommends `expo-file-system ~58.0.18`, lists Expo Go support, and documents the modern `File`, `Directory`, and `Paths` import used by v0.3.0.
- Snack SDK documentation says `getStateAsync()` waits for dependency resolution. The resolved dependency state can expose a package `handle`; `missingDependencies` separately reports missing peer dependencies.
- Therefore, an empty `missingDependencies` object alone does not prove the app runtime can import the module.

Diagnostic tooling:
- Added an isolated SDK 58 FileSystem smoke-test workflow and README on `candidate/diagnostic-snack-sdk58-filesystem`.
- A separate draft diagnostic PR #1 was opened against `main`; it is not merged.
- No workflow run or successful Snack runtime result has yet been observed. The original app branch and v0.3.0 snapshot remain unchanged.
- KI-0001 remains open. No dependency downgrade, API replacement, or persistence removal was made.

Sources:
- https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/
- https://github.com/expo/snack/blob/main/docs/snack-sdk.md
- https://github.com/expo/snack/blob/main/docs/snack-sdk-api/README.md

## Project documentation foundation v1.0.0 — 2026-12-25

Status: candidate documentation baseline on `project/foundation-v1.0.0`; not promoted to `main`. No application behavior or engine logic was changed.

Added:
- Repository-wide `agents.md` with non-negotiable source-preservation, testing, privacy, versioning, and approval rules.
- Project charter and staged development roadmap.
- Provisional separate interface contracts for Binary Indicator Lab and Интеллект700.
- Work queue, known-issue register, test strategy, privacy/data policy, and release/versioning process.
- Master, development, decision, research, and testing journals.
- Journal entry templates and a version directory index.
- Immutable documentation snapshot under `versions/project-foundation-v1.0.0/`.

Important recorded limitations:
- v0.3.0 physical iPhone persistence remains unverified.
- The user-reported Expo Snack `expo-file-system` runtime resolution error remains open.
- Screenshot recognition, market-data augmentation, both engine integrations, combined decisions, and trading signals remain unimplemented.
- The documentation foundation does not promote an application candidate or modify `main`.

## KI-0001 diagnostic refinement — 2026-12-25

The first isolated Snack diagnostic runs passed environment setup and Snack SDK installation but remained in the combined resolver/publication step without a result. The workflow now applies a five-minute step timeout and logs immediately before/after `getStateAsync()` and `saveAsync()`. This only improves observability; KI-0001 remains open. No application source or version was changed.
# Changelog

All project changes are recorded here. Version snapshots are retained under `versions/`.

## v0.2.0 — 2026-12-25 — Structured screenshot intake

Status: candidate; not promoted to `main`. Device verification is pending.

Added:
- Local structured screenshot observation record with filename, MIME type, dimensions, and file size when the platform provides them.
- Conservative dimension checks that only flag missing/small dimensions for manual review; they do not claim to measure visual quality.
- UI card showing available file metadata and explicit data limitations.
- Unit tests for metadata construction and size formatting.
- Version snapshot under `versions/v0.2.0/`.

Not included:
- OCR, computer vision, candle/level recognition, market-data retrieval, either analysis engine, combined decisions, or BUY / SELL / WAIT output.

Verification:
- Source review completed.
- Four metadata-helper test cases passed in an isolated Node test run.
- GitHub Actions cloud validation is configured; its first run is pending.
- Physical iPhone verification remains pending.

## v0.1.0 — 2026-12-25 — Initial mobile foundation

Status: candidate; not promoted to the working branch.

Added:
- Expo / React Native mobile application scaffold using stable Expo SDK 58.
- Screenshot selection from the device photo library.
- Screenshot preview and removal.
- Separate placeholders for Binary Indicator Lab and Интеллект700.
- Explicit guardrail: no BUY / SELL / WAIT signal is produced before the two engines are integrated and verified.
- Initial architecture notes and immutable version snapshot.

Not included:
- image recognition, candle extraction, market-data processing, analysis engines, combined decision logic, or trading signals.


## v0.3.0 — 2026-12-25 — Persistent screenshot storage

Status: candidate; not promoted to `main`. Physical iPhone verification is pending.

Added:
- Copy of the selected screenshot into the app's persistent Documents directory.
- Local storage of the saved file URI and metadata in AsyncStorage.
- Automatic restoration of the last saved screenshot when the app is reopened.
- Explicit status text for restoration, save success, and save failure.
- Removal of the app-managed image copy together with its saved metadata when the user clears the screenshot.
- Helper tests for supported file extensions, managed-storage path safety, and saved-record validation.
- Expo FileSystem and AsyncStorage dependencies pinned to SDK 58-compatible versions.
- Immutable source snapshot under `versions/v0.3.0/`.

Not included:
- Cloud upload or sync, OCR, computer vision, candle/level recognition, either trading engine, combined decisions, or BUY / SELL / WAIT output.

Verification:
- Source reviewed against Expo SDK 58 FileSystem and AsyncStorage documentation.
- GitHub Actions run completed successfully: dependency installation, all 9 unit tests passed, and iOS JavaScript bundling/export succeeded.
- Physical iPhone save/restart/restore/delete test is pending.
