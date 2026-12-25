# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current status

The project is at the mobile foundation/prototype stage. The persistent screenshot-storage candidate remains **v0.3.0**. A separate **v0.3.1 Expo Go preview** has been created solely to inspect the UI and screenshot-picker flow while the Snack FileSystem issue is unresolved.

- Persistent-storage candidate: `candidate/v0.3.0-persistent-screenshot`
- Separate UI preview: `candidate/v0.3.1-expo-go-preview`
- Preview limitation: selected screenshot is held in memory for the current app session only.
- Documentation/governance baseline: `project/foundation-v1.0.0`
- Approved release status: not promoted; `main` remains unchanged.
- Binary Indicator Lab integration: not implemented.
- Интеллект700 integration: not implemented.
- Screenshot visual recognition: not implemented.
- Combined decision logic: not implemented.
- BUY / SELL / WAIT outputs: disabled/not implemented.

## v0.3.0 persistent app capability

The preserved v0.3.0 candidate contains:
- Expo/React Native mobile UI.
- Select chart screenshot from iPhone photo library.
- Preview and clear selected screenshot.
- Record device-provided file metadata.
- App-managed persistent Documents copy with AsyncStorage metadata and startup restoration (implementation exists; physical iPhone test remains pending).

## v0.3.1 preview capability

The separate preview candidate contains:
- Same visible application sections and screenshot selection / preview / remove flow.
- Metadata-only observation card.
- Both engines shown separately as disconnected.
- No analysis or trading signal output.
- Session-only screenshot state; no permanent copy or automatic restore.

Do not treat the preview as a replacement for the v0.3.0 persistent-storage candidate. Do not interpret any implementation status as physical-device verified. See `journals/TESTING.md` and `docs/KNOWN-ISSUES.md`.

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
- Research: `journals/RESEARCH.md`

## Version history

- v0.1.0 — initial mobile foundation and screenshot intake.
- v0.2.0 — structured screenshot metadata.
- v0.3.0 — persistent screenshot storage candidate; physical verification pending.
- v0.3.1 — separate session-only Expo Go UI preview; physical verification pending.
- project documentation foundation v1.0.0 — governance and documentation baseline.

## Immediate next actions

1. Verify the v0.3.1 preview opens on the user's physical iPhone in Expo Go and that image picking/preview/removal works.
2. Continue investigating KI-0001 and restore reliable Expo Go testing for the persistent v0.3.0 storage flow.
3. Keep both engines, visual recognition, and signal output disabled until their source adapters and tests are independently implemented and verified.
