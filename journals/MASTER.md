# Binary Intelligence — master journal

Last updated: 2026-12-25  
Repository: `Yull-77/Binary-Intelligence` (private)

## Current status

The persistent screenshot-storage candidate remains **v0.3.0**. The current UI preview candidate is **v0.3.2**, a session-only Expo Go build created to inspect the iPhone interface and screenshot-picker flow while the FileSystem runtime issue in v0.3.0 remains unresolved.

- Persistent-storage candidate: `candidate/v0.3.0-persistent-screenshot`
- Preview candidate: `candidate/v0.3.2-expo-go-preview-fix`
- Expo Snack preview: https://snack.expo.dev/VvDUWsq01ncuyfDKAMaxH
- Historical preview v0.3.1: preserved separately.
- Preview limitation: selected screenshot is held in app memory only; it is not restored after the app closes.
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

## v0.3.2 preview capability

The separate preview candidate contains:
- Screenshot selection from iPhone photo library, preview, metadata display, and remove action.
- Correctly rendered current-session status message.
- Both engines shown separately as disconnected.
- No analysis or trading signal output.
- Session-only screenshot state; no permanent copy or automatic restore.
- Snack saved successfully; automated iOS bundle export and unit-test workflow passed.
- Physical iPhone runtime check remains pending.

Do not treat the preview as a replacement for v0.3.0. Do not interpret implementation or automated CI as physical-device verification. See `journals/TESTING.md` and `docs/KNOWN-ISSUES.md`.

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
- v0.3.1 — separate session-only UI preview; preserved historical candidate.
- v0.3.2 — session-only Expo Go preview with live status text correction; Snack saved and CI passed, physical verification pending.
- project documentation foundation v1.0.0 — governance and documentation baseline.

## Immediate next actions

1. Verify the v0.3.2 preview opens on the user's physical iPhone in Expo Go and that image picking/preview/removal works.
2. Continue investigating KI-0001 and restore the persistent v0.3.0 storage flow.
3. Keep both engines, visual recognition, and signal output disabled until their source adapters and tests are independently implemented and verified.


## Журнал 5100 — исследование исходной логики, этап 1

- Статус: статическая карта исходной логики подготовлена.
- Документ: [5100-stage-1-source-map.md](5100-stage-1-source-map.md).
- Источник: Binary Indicator Lab v3.0.228.9.8, blob SHA 4e4707fe944daa22151b8790dad89827e5609ed8.
- Результат: описаны механизмы исходника, независимые семейства REACTION / CONTINUATION / MEMORY-DRIVEN, жизненные циклы зон и сценариев, Market Space, Decision Core и ограничения переноса по скриншотам.
- Важное ограничение: один скриншот не содержит исходный realtime feed, внутрисвечные наблюдения и точную цену в будущий момент экспирации. Неизвестные данные должны оставаться неизвестными.
- Код приложения и Pine Script не менялись; рабочая версия не переключалась.
- Следующий этап по журналу 5100: этап 2 — подготовка и проверка основы приложения.
- Исследовательская ветка: `research/5100-stage-1-source-map`.
