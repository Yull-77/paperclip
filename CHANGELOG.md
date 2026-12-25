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
- The committed `npm test` command has not yet been run inside the mobile project; Expo launch and physical iPhone verification remain pending.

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
