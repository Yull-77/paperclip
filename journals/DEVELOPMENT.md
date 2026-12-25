# Development journal

Append-only chronological record. New entries go at the top. If a past entry needs correction, add a dated correction; do not silently erase history.

## 2026-12-25 — Snack resolver timeout safeguard

**Branch:** `candidate/diagnostic-snack-sdk58-filesystem`  
**Commit:** `c43300b1a5e410a7ac452871bf3c864ed846165f`

The first diagnostic Actions attempts passed checkout, Node setup and Snack SDK installation, then remained in the resolver/publish step. Added a five-minute step timeout and explicit before/after logs around dependency resolution and publication. This is an observability improvement only. No mobile app source, dependency manifest, storage implementation, or engine logic changed. The resulting run has not yet been observed to completion; KI-0001 remains open.

## 2026-12-25 — KI-0001 SDK/API compatibility check and isolated test preparation

**Investigation branch:** `candidate/diagnostic-snack-sdk58-filesystem`  
**Application baseline inspected:** `candidate/v0.3.0-persistent-screenshot` at `c8aad026e146044522e1c96d008fdd9da528fec5`  
**Scope:** Research and diagnostic tooling only; mobile application source was not changed.

Findings:
- Expo SDK 58 FileSystem documentation recommends `~58.0.18`, lists Expo Go support, and documents the exact `File`, `Directory`, and `Paths` API used by v0.3.0.
- Snack SDK documentation says `getStateAsync()` waits for pending dependency resolution. Resolved dependencies can expose a `handle`; `missingDependencies` is a separate report of missing peer dependencies.
- The earlier empty missing-dependency check was therefore insufficient evidence that the runtime bundle could import FileSystem.

Created an isolated diagnostic workflow and README that publish a minimal Snack importing only the three FileSystem exports. The diagnostic does not read or write personal files and does not include application or trading logic.

**Execution status:** No workflow run or physical iPhone runtime result has been observed yet. The diagnosis remains open. No app version was incremented because no application source code changed. A separate draft PR #1 was opened against `main` and remains unmerged.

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
- Master, development, decision, research, and testing journals.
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
- Several isolated experiment branches were used to compare dependency declarations and SDK-preloaded modules. These experiments are not authoritative app source and must not be merged into the v0.3.0 application branch without evidence and review.
- Current blocker remains KI-0001. No new Snack link should be described as fixed until the user verifies the runtime and the actual iPhone flows.

## 2026-12-25 — v0.2.0 structured screenshot intake

Added a structured metadata observation record, conservative image-dimension flag, metadata display, and unit tests. Recognition fields remain explicitly unimplemented/null.

## 2026-12-25 — v0.1.0 initial mobile foundation

Created initial Expo/React Native scaffold, screenshot selection/preview/removal, separate UI placeholders for both analytical engines, and a guardrail preventing unverified signals.
