# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.3.5 iPhone installer

- Candidate branch: `candidate/v0.3.5-cocoapods-workspace-fix`
- Baseline: `candidate/v0.3.4-ios-module-scan-fix`
- Purpose: build standalone iOS package using the top-level CocoaPods workspace.
- App version: 0.3.5; bundle ID: `com.yull77.binaryintelligence`.
- Workspace discovery: top-level `ios/*.xcworkspace` only; the project-internal `.xcodeproj/project.xcworkspace` is rejected.
- Retains `SWIFT_ENABLE_EXPLICIT_MODULES=NO`.
- v0.3.3: Xcode compile failed when modulemap files were missing.
- v0.3.4: Xcode compile failed because the script selected the nested project workspace and omitted Pods dependencies; see TEST-0009.
- v0.3.5 native build: pending.
- Sideloadly installation and physical iPhone testing: pending.
- No Apple credentials or signing certificates are stored in repository.
- `main`: unchanged; no candidate is promoted.

## Preserved prior candidates

- v0.3.3: initial standalone IPA workflow; failed Xcode compile preserved.
- v0.3.4: explicit Swift module scanning workaround; actual root cause was workspace selection; preserved.
- v0.3.2: session-only Expo Go preview; preserved.
- v0.3.0: persistent screenshot storage; preserved and not replaced.

The v0.3.5 app retains the session-only screenshot-preview behavior. It does not implement persistent storage, screenshot recognition, either analytical engine, or BUY / SELL / WAIT outputs.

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
- Tests: `docs/TEST-STRATEGY.md`, `journals/TESTING.md`
- Privacy: `docs/PRIVACY-AND-DATA.md`
- Release/versioning: `docs/RELEASE-AND-VERSIONING.md`
- Chronological development: `journals/DEVELOPMENT.md`
- Decisions: `journals/DECISIONS.md`

## Version history

- v0.1.0 — initial mobile foundation and screenshot intake.
- v0.2.0 — structured screenshot metadata.
- v0.3.0 — persistent screenshot storage candidate.
- v0.3.1 — separate session-only UI preview.
- v0.3.2 — corrected session-only Expo Go preview.
- v0.3.3 — initial standalone IPA candidate; native build failed.
- v0.3.4 — Swift module scan workaround; failed due wrong workspace selection.
- v0.3.5 — top-level CocoaPods workspace detection correction; build pending.
- project documentation foundation v1.0.0 — governance baseline.

## Immediate next actions

1. Verify v0.3.5 uses the top-level CocoaPods workspace and includes Pods dependencies.
2. Complete Xcode Release build and generate unsigned IPA.
3. Verify IPA archive and SHA-256.
4. Install through Sideloadly on the user's iPhone.
5. Verify first launch, Photos permission, selection, preview, and removal.
6. Continue investigating preserved v0.3.0 persistence blocker.
7. Keep both engines, visual recognition, and signal output disabled until independently integrated and verified.
