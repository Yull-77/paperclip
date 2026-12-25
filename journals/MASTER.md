# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current status

The project is at the mobile foundation/prototype stage. The latest application implementation candidate is **v0.3.0 — persistent screenshot storage**.

- Baseline branch: `candidate/v0.3.0-persistent-screenshot`
- Baseline commit recorded at foundation start: `c8aad026e146044522e1c96d008fdd9da528fec5`
- Documentation/governance branch: `project/foundation-v1.0.0`
- Approved release status: not promoted; `main` remains unchanged.
- Binary Indicator Lab integration: not implemented.
- Интеллект700 integration: not implemented.
- Screenshot visual recognition: not implemented.
- Combined decision logic: not implemented.
- BUY / SELL / WAIT outputs: disabled/not implemented.

## Current app capability

Recorded in the candidate source:
- Expo/React Native mobile UI.
- Select chart screenshot from iPhone photo library.
- Preview and clear selected screenshot.
- Record device-provided file metadata.
- Attempt to persist the screenshot in app Documents and metadata in AsyncStorage, restoring the most recent item on app open.

Do not interpret "implemented" as physical-device verified. See `journals/TESTING.md` and `docs/KNOWN-ISSUES.md`.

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

## Version history at repository baseline

- v0.1.0 — initial mobile foundation and screenshot intake.
- v0.2.0 — structured screenshot metadata observation.
- v0.3.0 — persistent screenshot storage implementation; physical iPhone verification remains pending.
- project documentation foundation v1.0.0 — this governance/documentation baseline, held on a separate candidate branch and not an app release.

## Immediate next action

Resolve KI-0001 and then complete the physical iPhone persistence test matrix. Do not start engine integration until the user and team have reviewed the roadmap and authoritative source versions for both engines.
