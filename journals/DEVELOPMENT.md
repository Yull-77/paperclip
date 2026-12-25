# Development journal

Append-only chronological record. New entries go at the top. If a past entry needs correction, add a dated correction; do not silently erase history.

## 2026-12-25 — v0.3.1 Expo Go UI preview

**Branch:** `candidate/v0.3.1-expo-go-preview`  
**Baseline:** `project/foundation-v1.0.0`, containing the v0.3.0 application source and project governance baseline.  
**Purpose:** Create a separate preview candidate to inspect the iPhone UI in Expo Go while the v0.3.0 FileSystem module-resolution issue remains unresolved.

Changes:
- Retained screenshot selection from the iPhone photo library, preview, metadata display, and remove action.
- Removed the `expo-file-system` and AsyncStorage imports/dependencies from this preview bundle only.
- Marked the selected screenshot as session-only; it is not persisted after closing the app.
- Kept Binary Indicator Lab and Интеллект700 disconnected and separate.
- Kept all analysis/signal output disabled.
- Created immutable snapshot under `versions/v0.3.1/`.

The original v0.3.0 persistent-storage source and snapshot were not modified or deleted. This preview is not promoted to main and does not resolve KI-0001.

## 2026-12-25 — Project documentation foundation v1.0.0

**Branch:** `project/foundation-v1.0.0`  
**Baseline:** `candidate/v0.3.0-persistent-screenshot` at `c8aad026e146044522e1c96d008fdd9da528fec5`  
**Purpose:** Create durable project operating documentation before further implementation.

Created:
- Repository-wide agent rules.
- Product charter and staged development roadmap.
- Provisional engine interface contracts.
- Test strategy, privacy/data rules, release/versioning rules.
- Known-issue register and prioritized work queue.
- Master, development, decisions, research, and testing journals.
- Journal templates and version-snapshot index.

No application source code was changed by this documentation baseline. This branch is not promoted to `main`.

## 2026-12-25 — v0.3.0 persistent screenshot implementation

Source: `candidate/v0.3.0-persistent-screenshot`.

Added app-managed screenshot copy in Documents, metadata persistence in AsyncStorage, startup restoration, cleanup of managed screenshot files, and helper tests. The app continues to show both analytical engines as disconnected.

**Automated evidence:** GitHub Actions validation recorded 9 unit tests passing and successful iOS JavaScript bundling/export.

**Not verified:** physical iPhone save/reopen/restore/delete sequence.

## 2026-12-25 — Expo Snack publishing and runtime investigation

- An Expo Snack project was created from the v0.3.0 source.
- User reported a runtime bundler error resolving `expo-file-system`.
- Snack SDK diagnostics reported an empty missing-dependency list in a later publish attempt; the user-facing runtime error was not proven fixed by that diagnostic.
- Several isolated experiment branches were used to compare dependency declarations and SDK-preloaded modules. These experiments are not authoritative app source and must not be merged into the v0.3.0 application branch without evidence.
- Current blocker remains KI-0001. No new Snack link should be described as fixed until the user verifies the runtime and the actual iPhone flows.

## 2026-12-25 — v0.2.0 structured screenshot intake

Added a structured metadata observation record, conservative image-dimension flag, metadata display, and unit tests. Recognition fields remain explicitly unimplemented/null.

## 2026-12-25 — v0.1.0 initial mobile foundation

Created initial Expo/React Native scaffold, screenshot selection/preview/removal, separate UI placeholders for both analytical engines, and a guardrail preventing unverified signals.
