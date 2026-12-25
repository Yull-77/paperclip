# Binary Intelligence — master journal

Last updated: 2026-12-26  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.4.2 persistent screenshot foundation

- Candidate branch: `candidate/v0.4.2-persistent-screenshot`
- Base: `candidate/v0.4.1-persistent-screenshot`
- App/package version: 0.4.2; iOS build number 8; bundle ID `com.yull77.binaryintelligence`
- Plan: journal 5100, Stage 2 — app foundation and local screenshot persistence.
- Local screenshot save, restore, replacement and clear are wired to app-private Documents storage and AsyncStorage.
- Safe replacement preserves the previous saved screenshot if the new copy or metadata commit fails.
- Analysis-history storage scaffold exists; no analysis records are generated until later analysis stages.
- Mobile validation: PASS — 20 tests, 0 failures, iOS JS export passed (625 modules).
- Snack publication: PASS — https://snack.expo.dev/PvYwyVhk4HRybJMvPnLlH.
- Physical iPhone / Expo Go verification: NOT RUN; KI-0001, KI-0002 and KI-0007 remain open.
- Screenshot recognition and both analytical engines remain unimplemented. BUY / SELL / WAIT remain disabled.
- `main`: unchanged; candidate is not promoted.

## Preserved prior candidates

- v0.3.0: original persistent screenshot implementation, retained as historical snapshot.
- v0.3.1 and v0.3.2: session-only Expo Go previews, preserved.
- v0.3.3: initial standalone IPA workflow; failed Xcode compile preserved.
- v0.3.4: Swift module scan workaround; wrong nested workspace selected; preserved.
- v0.3.5: top-level CocoaPods workspace detection correction; preserved.
- v0.4.0: persistent screenshot implementation; automated checks and Snack source publication passed; preserved.
- v0.4.1: version synchronization; mobile CI passed, Snack workflow failed on stale 0.4.0 version assertion; preserved.
- v0.4.2: corrected Snack workflow version guard; mobile CI and Snack publication passed.

## Journal 5100 progress

- Main plan: [journals/5100.md](5100.md)
- Stage 1 source map: [5100-stage-1-source-map.md](5100-stage-1-source-map.md), branch `research/5100-stage-1-source-map`.
- Stage 1 static source mapping: recorded.
- Stage 2 app foundation: implementation and automated verification passed in v0.4.2.
- Stage 2 physical iPhone/Expo Go verification remains pending.
- Next: open the v0.4.2 Snack on the iPhone; test Photos permission, save, force-close/reopen/restore, replace and clear. Record iOS and Expo Go versions plus results.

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
- v0.4.1 — version synchronization; Snack workflow guard failure preserved.
- v0.4.2 — corrected Snack version guard; automated checks passed, device verification pending.
- project documentation foundation v1.0.0 — governance baseline.
