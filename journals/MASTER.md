# Binary Intelligence — master journal

Last updated: 2026-12-26  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.4.0 persistent screenshot foundation

- Candidate branch: `candidate/v0.4.0-persistent-screenshot`
- Baseline: `candidate/v0.3.5-cocoapods-workspace-fix` at `d87f4146456ae104ab160b671346cabce45c93b3`
- App/package version: 0.4.0; iOS build number 6; bundle ID `com.yull77.binaryintelligence`
- Scope: journal 5100, Stage 2 — local screenshot persistence and app foundation.
- Screenshot selection now calls the persistent storage layer.
- Startup restore, replacement and clear are wired to the screen.
- Screenshot bytes remain in app-private Documents storage; metadata remains in local AsyncStorage.
- A local analysis-history storage scaffold is present; no analysis records are produced yet.
- Expo SDK 58 storage dependencies are explicitly declared in both package.json and the Snack workflow.
- Mobile CI: PASS; 20 unit tests passed, iOS JS bundle exported (625 modules).
- Snack publication: PASS; https://snack.expo.dev/Sk8NQvN54OihPTVzQKlee
- Physical iPhone runtime and full persistence flow: NOT RUN; KI-0001, KI-0002 and KI-0007 remain open.
- Screenshot recognition and both analytical engines remain unimplemented. BUY / SELL / WAIT remain disabled.
- `main`: unchanged; candidate is not promoted.

## Preserved prior candidates

- v0.3.0: original persistent screenshot implementation, retained as historical snapshot.
- v0.3.1 and v0.3.2: session-only Expo Go previews, preserved.
- v0.3.3: initial standalone IPA workflow; failed Xcode compile preserved.
- v0.3.4: Swift module scan workaround; failed due wrong workspace selection; preserved.
- v0.3.5: top-level CocoaPods workspace detection correction; preserved.
- project documentation foundation v1.0.0: governance baseline.

v0.4.0 continues the standalone iPhone installer line while restoring persistent screenshot storage. No previous version or branch was overwritten or removed.

## Journal 5100 progress

- Main plan: [journals/5100.md](5100.md)
- Stage 1 source map: [journals/5100-stage-1-source-map.md](5100-stage-1-source-map.md) in branch `research/5100-stage-1-source-map`.
- Stage 1 static source mapping is recorded.
- Stage 2 app foundation is implemented in candidate v0.4.0 and passed automated tests/export.
- Stage 2 physical iPhone/Expo Go verification is still pending.
- Next: open the v0.4.0 Snack on the iPhone; test Photos permission, save, force-close/reopen, replace and clear. Record device/iOS/Expo Go versions and results.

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
- v0.3.4 — Swift module scan workaround; failed due wrong workspace selection.
- v0.3.5 — top-level CocoaPods workspace detection correction.
- v0.4.0 — persistent screenshot foundation restored and wired to app; automated checks passed, physical iPhone verification pending.
- project documentation foundation v1.0.0 — governance baseline.
