# Binary Intelligence — master journal

Last updated: 2026-12-26  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.4.7 AsyncStorage Base64 screenshot storage

- Candidate branch: candidate/v0.4.7-asyncstorage-base64-screenshot
- Baseline branch: candidate/v0.4.6-snack-preloaded-dependency-manifest
- Baseline commit: 2d946ee117b25a8fb3e7da5c900dd5f98e13cbea
- App/package version: 0.4.7; iOS build number 13; bundle ID com.yull77.binaryintelligence
- Plan: journal 5100, Stage 2 — reliable screenshot intake and local persistence.
- User opened v0.4.6 on a physical iPhone and again received Unable to resolve module 'expo-file-system.js'; app UI did not start.
- v0.4.5 and v0.4.6 remain preserved unchanged with their device failures documented.
- v0.4.7 removes the app's FileSystem import and dependency. ImagePicker supplies JPEG Base64 and AsyncStorage stores the image and metadata locally.
- Screenshot replacement uses two slots and a verified active-pointer switch. Failed staging or pointer switching should preserve the previous active screenshot.
- Image recognition and both analytical engines remain unimplemented. BUY / SELL / WAIT remain disabled.
- Mobile validation: PASS — workflow 51849035308; 29 tests passed, 0 failed; iOS export passed (606 modules).
- Snack dependency-state validation/publication: PASS — workflow 51849035333; https://snack.expo.dev/ZREfpHM3vs9GOETd7ieqQ.
- Physical iPhone: PASS for launch, image selection, preview, current-session save/read-back, full restart restore, replacement with a different image followed by full restart restore, and a 4.86 MB large-image smoke test. New image `chart-1798233846483.jpg`, 2268 × 4032 JPEG, 4.86 MB, reappeared after restart without reselection. Clear across a full restart remains pending.
- main: unchanged; candidate is not promoted.

## Preserved v0.4.6 candidate

- Branch: candidate/v0.4.6-snack-preloaded-dependency-manifest
- Automated validation: 20/20 tests and 625-module iOS export passed; Snack save passed.
- Physical iPhone: user reproduced Unable to resolve module 'expo-file-system.js'; runtime correction unsuccessful.
- Snapshot and publication preserved under versions/v0.4.6/.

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
- v0.4.5: preserved; user reproduced a FileSystem resolution error on physical iPhone because the preloaded dependency entries were omitted from its saved Snack manifest.

## Journal 5100 progress

- Main plan: [journals/5100.md](5100.md)
- Stage 1 source map: [5100-stage-1-source-map.md](5100-stage-1-source-map.md), branch `research/5100-stage-1-source-map`.
- Stage 1 static source mapping: recorded.
- Stage 2 app foundation: v0.4.0–v0.4.6 local persistence candidates are preserved. v0.4.5 and v0.4.6 failed to start on the physical iPhone because FileSystem could not be resolved. v0.4.7 removes that runtime dependency; mobile CI and Snack publication passed; physical iPhone verification pending.
- Stage 2 physical iPhone/Expo Go: launch, selection, preview, save/read-back, restore, replacement, and restore of the replacement after full close/reopen confirmed. A 4.86 MB image also restored. Only clear-after-restart remains pending.
- Next: press «Убрать скриншот», confirm the app reports removal, fully close/reopen Expo Go and verify that no image returns. This is the final outstanding Stage 2 persistence test.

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
- v0.4.5 — SDK58 preloaded FileSystem/AsyncStorage correction; user reproduced runtime error on iPhone.

- v0.4.7 — AsyncStorage Base64 screenshot persistence candidate; mobile CI (29 tests, 606-module iOS export) and Snack publication passed; physical iPhone verification pending.
