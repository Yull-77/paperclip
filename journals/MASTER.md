# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.3.4 iPhone installer

- Candidate branch: `candidate/v0.3.4-ios-module-scan-fix`
- Baseline: `candidate/v0.3.3-iphone-installer` at `8ba528295d38a0fad92be942ef93893c1118d9f9`
- Purpose: build a standalone iOS app package with Xcode 27 module scanning workaround.
- App version: 0.3.4; bundle ID: `com.yull77.binaryintelligence`.
- Build setting: `SWIFT_ENABLE_EXPLICIT_MODULES=NO`.
- v0.3.3 CI: unit tests, Expo config, prebuild, and workspace detection passed; Xcode build failed on missing `EXConstants.modulemap`. No IPA artifact produced.
- v0.3.4 retry: pending.
- Windows installation path after successful build: Sideloadly with user's own Apple ID.
- Physical iPhone install/runtime: pending.
- No Apple credentials or signing certificates are stored in repository.
- `main`: unchanged; no candidate is promoted.

## Preserved prior candidates

- v0.3.3: initial standalone IPA workflow; preserved with failed build evidence.
- v0.3.2: session-only Expo Go preview; preserved.
- v0.3.0: persistent screenshot storage source; preserved separately and physical verification pending.

The v0.3.4 app retains the session-only screenshot-preview behavior. It does not implement persistent storage, screenshot recognition, either analytical engine, or BUY / SELL / WAIT outputs.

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
- v0.3.3 — initial standalone iPhone unsigned IPA candidate; native build failed.
- v0.3.4 — Xcode module-scanning workaround candidate; build pending.
- project documentation foundation v1.0.0 — governance and documentation baseline.

## Immediate next actions

1. Verify v0.3.4 native iOS build and obtain IPA artifact.
2. Install the IPA through Sideloadly on the user's iPhone.
3. Verify first launch, Photos permission, screenshot selection, preview, and removal on physical iPhone.
4. Continue investigating the preserved v0.3.0 persistent-storage blocker.
5. Keep both engines, visual recognition, and signal output disabled until source adapters and tests are independently implemented and verified.
