# Binary Intelligence — master journal

Last updated: 2026-12-26  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.4.5 Snack SDK 58 preloaded modules

- Candidate branch: `candidate/v0.4.5-snack-preloaded-expo-modules`
- Base: `candidate/v0.4.4-snackager-prebundle-verification`
- App/package version: 0.4.5; iOS build number 11; bundle ID `com.yull77.binaryintelligence`
- Plan: journal 5100, Stage 2 — app foundation and local screenshot persistence.
- Local screenshot save, restore, replacement and clear remain wired to app-private Documents storage and AsyncStorage.
- SDK 58 Snack runtime's preloaded FileSystem and AsyncStorage modules are used; these are not requested as external Snackager bundles.
- Snackager externally resolved `expo-image-picker@58.0.10` and returned a valid bundle handle before publication.
- Mobile validation: PASS — 20 tests, 0 failures, iOS JS export passed (625 modules).
- Snack dependency preflight and source publication: PASS — https://snack.expo.dev/hJzLRU_BEkrYYoBnASatx.
- Physical iPhone / Expo Go verification: NOT YET RUN. KI-0001, KI-0002 and KI-0007 remain open until the user confirms runtime and persistence on the device.
- Screenshot recognition and both analytical engines remain unimplemented. BUY / SELL / WAIT remain disabled.
- `main`: unchanged; candidate is not promoted.

## Preserved prior candidates

- v0.3.0: original persistent screenshot implementation, retained.
- v0.3.1 and v0.3.2: session-only Expo Go previews, preserved.
- v0.3.3: initial standalone IPA workflow; failed Xcode compile, preserved.
- v0.3.4: Swift module scan workaround; wrong workspace selection, preserved.
- v0.3.5: top-level CocoaPods workspace detection correction, preserved.
- v0.4.0: persistent screenshot foundation, preserved.
- v0.4.1: version synchronization candidate; stale Snack version guard failure, preserved.
- v0.4.2: explicit external dependency manifest candidate; user reproduced FileSystem fetch failure, preserved.
- v0.4.3: dependency-resolution diagnostic; workflow/control-script issues, preserved.
- v0.4.4: preflight incorrectly required an external handle for SDK58-preloaded FileSystem; preserved.
- v0.4.5: uses SDK58-preloaded FileSystem/AsyncStorage, external ImagePicker preflight passes; physical iPhone check pending.

## Journal 5100 progress

- Main plan: [journals/5100.md](5100.md)
- Stage 1 source map: [5100-stage-1-source-map.md](5100-stage-1-source-map.md), branch `research/5100-stage-1-source-map`.
- Stage 1 static source mapping: recorded.
- Stage 2 app foundation: persistence implementation, automated tests and SDK58 Snack dependency correction passed.
- Stage 2 physical iPhone/Expo Go verification remains pending.
- Next: open the v0.4.5 Snack on the iPhone; confirm the red FileSystem fetch error is gone, then test Photos permission, save, force-close/reopen/restore, replace and clear. Record iOS and Expo Go versions plus results.

## Main project constraints

1. Binary Indicator Lab and Интеллект700 remain separate.
2. Preserve original engine logic and source provenance.
3. Screenshot/recognition layers do not invent trade signals.
4. Missing or uncertain data remains explicit.
5. New code receives a new version and immutable snapshot.
6. Candidate work is not promoted without explicit user approval.
7. Keep journals chronological and correct history with dated addenda rather than erasing it.

## Navigation

- Rules: `agents.md`
- Project scope: `docs/PROJECT-CHARTER.md`
- Roadmap: `docs/DEVELOPMENT-ROADMAP.md`
- Architecture: `docs/ARCHITECTURE.md`
- Engine contracts: `docs/INTERFACE-CONTRACTS.md`
- Work queue: `docs/WORK-QUEUE.md`
- Known issues: `docs/KNOWN-ISSUES.md`
- Storage design: `docs/SCREENSHOT-STORAGE-v0.4.0.md`
- Tests: `docs/TEST-STRATEGY.md`, `journals/TESTING.md`
- Privacy: `docs/PRIVACY-AND-DATA.md`
- Release/versioning: `docs/RELEASE-AND-VERSIONING.md`
- Chronological development: `journals/DEVELOPMENT.md`
- Decisions: `journals/DECISIONS.md`

## Version history

- v0.1.0 — initial mobile foundation and screenshot intake.
- v0.2.0 — structured screenshot intake metadata.
- v0.3.0 — persistent screenshot-storage candidate.
- v0.3.1 — separate session-only UI preview.
- v0.3.2 — corrected session-only Expo Go preview.
- v0.3.3 — initial standalone IPA candidate; native build failed.
- v0.3.4 — Swift module scan workaround; wrong workspace selection.
- v0.3.5 — top-level CocoaPods workspace detection correction.
- v0.4.0 — persistent screenshot foundation.
- v0.4.1 — version synchronization; Snack version guard failure.
- v0.4.2 — Snack version-guard correction; runtime FileSystem fetch error reproduced by user.
- v0.4.3 — dependency-resolution diagnostic; preserved.
- v0.4.4 — false assumption about preloaded module bundle handles; preserved.
- v0.4.5 — SDK58 preloaded FileSystem/AsyncStorage correction; automated checks and Snack publication passed; physical device pending.
