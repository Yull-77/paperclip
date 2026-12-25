# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current candidate — v0.3.3 iPhone installer

- Candidate branch: `candidate/v0.3.3-iphone-installer`
- Baseline: `candidate/v0.3.2-expo-go-preview-fix` at `b3dde8ca6a251a1c535537fccbeb8a642745c972`
- Purpose: package the current session-only v0.3.2 UI into a standalone iOS app candidate.
- Build path: Xcode 27 macOS runner in GitHub Actions; Expo Prebuild creates the native iOS project; Xcode compiles an unsigned IPA.
- Installation path: download the IPA and install/sign it through Sideloadly on Windows using the user's own Apple ID.
- App version: 0.3.3; bundle ID: `com.yull77.binaryintelligence`.
- Automated build: pending at initial candidate commit; see `journals/TESTING.md`.
- iPhone install and physical runtime verification: pending.
- No Apple credentials or signing certificates are stored in the repository.
- `main`: unchanged; v0.3.3 is not promoted and requires user approval.

The v0.3.3 UI remains a session-only screenshot preview. It does not implement persistent storage, screenshot recognition, either analytical engine, or BUY / SELL / WAIT outputs. See `versions/v0.3.3/README.md`, `versions/v0.3.3/INSTALL-WINDOWS.md`, and `versions/v0.3.3/VERIFICATION.md`.

## Previous current state — v0.3.2 preview

The v0.3.2 preview remains preserved separately. Selected screenshot stays in app memory only; it is not restored after app closure. It remains available through the Snack preview. It is not replaced or deleted by the v0.3.3 installer candidate.

## Persistent-storage candidate — v0.3.0

The v0.3.0 persistent-storage implementation remains preserved. It has not been replaced by the session-only UI preview or the v0.3.3 IPA candidate. Physical persistence verification remains pending.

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
- v0.3.3 — standalone iPhone unsigned IPA packaging candidate; physical-device verification pending.
- project documentation foundation v1.0.0 — governance and documentation baseline.

## Immediate next actions

1. Verify v0.3.3 native iOS build and obtain IPA artifact.
2. Install the IPA through Sideloadly on the user's iPhone.
3. Verify first launch, Photos permission, screenshot selection, preview, and removal on the physical iPhone.
4. Continue investigating the preserved v0.3.0 persistent-storage blocker.
5. Keep both engines, visual recognition, and signal output disabled until source adapters and tests are independently implemented and verified.
