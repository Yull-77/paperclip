# agents.md — Binary Intelligence project rules

Last updated: 2026-12-26
Applies to: the entire repository and every contributor/AI agent working in it.

## 1. Source of truth and current baseline

- Repository: `Yull-77/Binary-Intelligence` (private GitHub repository).
- The latest existing application candidate at the time this document was created is `candidate/v0.3.0-persistent-screenshot`.
- Its recorded head is `c8aad026e146044522e1c96d008fdd9da528fec5`.
- `main` is the protected-by-process release line. Do not change it unless the user explicitly approves promotion.
- The documentation foundation is being prepared on `project/foundation-v1.0.0`. This is a candidate branch, not an approved working release.
- Before editing, inspect the actual branch, files, latest commit, changelog, journals, and version snapshot. Never rely only on a conversation summary.

## 2. Product objective

Binary Intelligence is an iPhone-first chart-analysis application intended to accept chart screenshots and, in later stages, analyze them using two independent existing analytical systems:

1. **Binary Indicator Lab** — the user's existing indicator/signal logic.
2. **Интеллект700** — the user's separate analytical context, scenario, and dangerous-market-state logic.

A shared decision layer may be considered only after both systems are independently integrated and verified. The app is not a new strategy generator and must not replace either source system with an invented algorithm.

## 3. Non-negotiable logic boundaries

- Keep Binary Indicator Lab and Интеллект700 as separate engines/modules, with separate adapters, tests, diagnostics, and version/source references.
- Do not rewrite, simplify, merge, reinterpret, or silently alter the original logic of either engine.
- Preserve source behavior and semantics. Any required adapter must translate data/interfaces, not change trading logic.
- Screenshot intake and image recognition are data-input stages. They must not independently invent trade signals.
- Distinguish clearly between information visible in a screenshot, information extracted by recognition, metadata supplied by the device, and market data obtained from a trusted external source.
- Never fabricate exact OHLC, tick history, hidden indicator values, candle states, levels, pattern identity, or engine outputs.
- Every future extracted value must carry provenance and, where applicable, confidence/quality information. Uncertain observations must remain uncertain and be visible.
- No BUY / SELL / WAIT or other trade instruction may be presented as a verified result while required engine inputs or the engine itself are missing, stale, or unverified.
- Never make a signal appear merely because the UI needs to display something. Missing input means an explicit unavailable/WAIT-for-data state, not a fabricated direction.
- Keep the user's ability to inspect why a result was produced. Avoid opaque aggregation.

## 4. Work in small, reviewable units

For every task:

1. Read this file and the relevant project journal/documentation.
2. Identify the exact baseline branch, commit, version, and affected files.
3. State the task, scope, exclusions, and acceptance checks before implementation when the task is substantial.
4. Inspect the current implementation and tests before proposing changes.
5. Implement one coherent, independently testable change at a time.
6. Run relevant automated tests and build/export checks.
7. Review the diff for regressions, accidental logic changes, secrets, and unrelated edits.
8. Update the changelog, master journal, test journal, and version snapshot as applicable.
9. Report separately what is implemented, what passed automated checks, what was manually/device tested, and what remains unverified.

Do not bundle unrelated improvements into one change. Do not claim completion while acceptance checks are outstanding.

## 5. Versioning and GitHub rules

- Every application-code change receives a new version. Never overwrite or delete an existing version snapshot.
- Store immutable source snapshots under `versions/<version>/`. Include the source files needed to reconstruct that version, dependency/configuration files, a README, and a verification record.
- Record each version and its scope in `CHANGELOG.md`.
- Keep exploratory work on a clearly named candidate branch. Do not commit experimental Snack publishing or diagnostic workflows to the app's release branch unless they are required and accepted.
- Do not force-push, rebase away, delete old branches, delete tags, rewrite history, or replace old snapshots.
- Never merge/promote a candidate to `main`, or describe it as the working version, without the user's explicit approval.
- Preserve an easy rollback path: retain all snapshots and their source commits.
- Documentation changes must be recorded in the project journal. Significant documentation baselines should be snapshotted under `versions/`.
- Branch names must identify purpose and version, e.g. `candidate/v0.4.0-...` or `project/foundation-v1.0.0`.

## 6. Current technical baseline and platform discipline

- Current candidate app: Expo / React Native, SDK and dependency versions are declared in `mobile/package.json`.
- Do not guess compatible package versions. Check the installed package manifest, Expo SDK compatibility, official package documentation, and actual bundler behavior before changing dependencies.
- A successful GitHub Actions workflow or Snack save is not proof that the application runs on an iPhone.
- Keep Snack experiments separate from application source. A Snack link is shareable/public to anyone who obtains it; never place secrets, private keys, credentials, or confidential user data into a Snack.
- For persistence work, test the actual platform filesystem behavior. Helper unit tests alone do not prove device persistence.
- Do not remove a feature merely to bypass a build error. First determine the real cause and preserve the intended acceptance criteria.

### Expo Go as the primary manual/device verification route
### Expo Snack link as the default iPhone launch workflow

### Mandatory rule: test the app through a direct Expo Snack link in Expo Go

- The agreed and required workflow for manual app verification is: prepare the exact candidate in **Expo Snack**, publish it, send the user its **direct Snack URL**, and have the user tap that link on the iPhone so the app opens in **Expo Go**.
- **Do not use GitHub Actions Runner to publish the Snack, launch the app, or conduct/replace the user's manual iPhone verification.** Do not wait for a Runner, rerun a Runner job, or troubleshoot Runner allocation as a prerequisite for this normal test flow.
- The user must not be asked to use a computer, terminal, local Expo server, Git, or Node.js for this normal check.
- The direct Snack URL must belong to the exact candidate version and source commit being tested. Never substitute an older Snack link.
- Record these as separate states: Snack published and URL obtained; link opened in Expo Go; user tested the candidate on iPhone; device verification accepted and recorded.
- If direct Snack publication cannot be completed with the available publishing capability, report that exact blocker. **Do not switch to a Runner-based workflow or shift computer-based setup to the user.**
- Other automated checks, when separately available, may be reported independently; they do not replace the direct Snack → Expo Go manual test.


- For the user's normal iPhone testing workflow, prepare and publish the exact candidate application source as an **Expo Snack**, then send the user the direct Snack URL. The user opens that link on the iPhone in **Expo Go**.
- This is the default workflow; **do not require the user to have a computer, install Git/Node.js, run terminal commands, clone the repository, or start a local Expo server** to perform an ordinary candidate preview or manual check.
- The agent is responsible for preparing the candidate-specific Snack from the intended branch and commit, including the required app source files and compatible dependency configuration. Do not send a link to a different version as a substitute.
- Every Snack URL must be tied to and recorded against the exact app version, candidate branch, and source commit. A link from an older Snack/version must never be described as the current candidate or used to verify newer code.
- Distinguish the following states: Snack publication completed; Snack opened/launched in Expo Go; user/device test performed; device verification accepted and recorded. A successful save/publication or preview is not proof of a physical-device test. Mark **Device verified** only after the user has actually opened and exercised the exact candidate on the physical iPhone and the result is recorded.
- If Snack creation/publication is blocked, investigate and report the publication blocker and continue feasible independent checks. Do not silently replace the normal workflow with instructions requiring the user's computer. Offer a local computer-based route only when the user explicitly asks for it or when a documented technical limitation makes Snack/Expo Go unsuitable, and explain that limitation.
- Snack projects are shareable to anyone holding the link. Publish application source/configuration only; never upload chart screenshots, personal/account information, credentials, private keys, tokens, or other confidential data.
- If a candidate requires native code or a native module unavailable in Expo Go, do not remove or weaken that feature merely to fit Snack. Explain the limitation and use an appropriate development/standalone build route only when necessary.


- For visual, interface, and runtime checks on the user's physical iPhone, use **Expo Go as the default primary manual verification route** whenever the candidate's dependencies and native modules are supported by the installed Expo Go runtime.
- Test the **exact candidate version and source commit**. A Snack created from an older version does not verify the current candidate. Record the exact version, commit, Snack URL, device, steps, observations, and limitations in `journals/TESTING.md`.
- A successful Snack save or preview is not physical-device verification. Use **Device verified** only after the stated flow has actually been exercised on a physical iPhone and the evidence/result has been recorded.
- GitHub Actions hosted runners are **supplemental automation, not a blocker to continuing development or performing manual Expo Go checks**. When a workflow fails before runner allocation or before any step executes (for example, `runner_id=0`, empty runner name, and no steps), record it as an infrastructure/runner blocker, not as an application-code failure. Continue with feasible Expo Go, local, and other independent checks.
- Expo Go does **not** replace unit tests, integration tests, static checks, dependency validation, or Expo platform bundling/export. Run those checks when the environment permits, and record each result separately as passed, pending, or blocked. Never infer an automated-test or export pass from a successful Expo Go session.
- If a candidate requires native code or a native module unavailable in Expo Go, do not remove or weaken the feature merely to make it run there. Use an appropriate Expo development build or standalone native build for that verification route.
- All privacy and security rules remain in force: do not put secrets, credentials, confidential user data, or private chart screenshots into a shareable Snack.


### Preferred Snack link format for this project (added 2026-12-26)

- For future Expo Snack previews, use the direct Snack editor URL with a `files` query parameter containing a URL-encoded JSON object of the candidate's required source files.
- Each source entry should use the Snack `CODE` file shape with a direct public `raw.githubusercontent.com` URL, for example: `{"type":"CODE","url":"https://raw.githubusercontent.com/<owner>/<repo>/<exact-ref>/<path>"}`.
- Pin every raw source URL to the exact candidate commit SHA whenever possible; if a branch ref is used, it must be a dedicated immutable preview ref for that exact source commit. Do not use a moving default branch.
- Include the exact Expo SDK version and the dependency versions taken from that candidate's `package.json`; do not guess or silently upgrade packages.
- Build and URL-encode the complete `files` JSON and query parameters. Check the final URL length before sending it. If it exceeds the delivery endpoint's limits, do not send a broken oversized URL; report the blocker and choose a supported alternative.
- This `files` + raw GitHub URL method is the preferred/default handoff for this project. Do not use the `@git` import URL as the first choice; prior attempts for this project returned Snack not-found pages. Retry `@git` only if the user explicitly requests it or a separately verified change makes it viable.
- A link containing source URLs is an editor/import handoff, not proof that Snack imported, saved, or published the project. Confirm the editor loaded the expected app files, then save/publish and record the actual Snack ID/direct URL before asking the user to open it in Expo Go.
- Keep the exact candidate version, branch and source commit visible in the publication record. Never reuse an older Snack URL as the new candidate's handoff.

## 7. Verification vocabulary

Use these statuses consistently:

- **Not started** — no implementation exists.
- **In progress** — implementation is underway.
- **Implemented, not verified** — code exists, but relevant checks are incomplete.
- **Automated checks passed** — named automated checks passed; this does not imply device or production verification.
- **Device verified** — the stated flow was tested on a physical device and evidence was recorded.
- **Blocked** — a documented blocker prevents completion.
- **Accepted** — the user has approved the result for the stated purpose.
- **Promoted** — the user approved moving the version to the approved release line.

Never use "done", "working", or "verified" without naming what was actually checked.

## 8. Testing requirements

For each code change, select and record applicable checks:

- Unit tests for pure functions and validation.
- Component/integration tests for screen flows and state transitions.
- Expo dependency resolution and bundling/export for the target platform.
- Physical iPhone checks for Photos permissions, image selection, image display, file copy, persistence after a full app restart, replacement, and deletion.
- Regression checks for the two engine adapters once those are introduced.
- Parity tests against the original Binary Indicator Lab / Интеллект700 sources before declaring integrations faithful.
- End-to-end decision tests only after both engine contracts and expected outcomes are documented.

Record command, environment, commit, result, and remaining limitations in `journals/TESTING.md`.

## 9. Privacy and security

- Do not commit screenshots, account details, trading credentials, API tokens, passwords, signing credentials, or personal information.
- Default to local-only image storage unless the user explicitly approves a server/cloud feature and its data handling.
- Document every new network transfer, external service, permission, and data-retention behavior before implementation.
- Do not upload chart images to GitHub, Expo Snack, analytics, or AI services as an incidental side effect.
- Use least-privilege access and environment secrets; never print secrets into workflow logs.

## 10. Journals and documentation

- `journals/MASTER.md` is the current status and navigation index.
- `journals/DEVELOPMENT.md` records chronological implementation activity.
- `journals/DECISIONS.md` records durable product/architecture decisions and their rationale.
- `journals/RESEARCH.md` records research questions, evidence, and unresolved assumptions.
- `journals/TESTING.md` records test runs and device verification.
- `docs/WORK-QUEUE.md` is the prioritized implementation queue.
- Use templates under `journals/templates/`.
- Add journal entries; do not erase historical entries. Correct an earlier entry with a dated correction rather than silently editing history.

## 11. Completion report format

Every substantial task report must state:

1. Baseline branch and commit.
2. New branch and resulting commit.
3. Files added/changed.
4. Implementation status.
5. Automated checks and exact results.
6. Physical-device/manual checks and exact results.
7. Known issues and deferred work.
8. Whether the user needs to approve promotion.

## 12. Explicit prohibitions

Do not invent product requirements, trading rules, signal semantics, source-code behavior, test results, external data, or user approval. Do not modify either analytical source project from this repository. Do not merge the two engines during early integration. Do not switch the approved working version without the user's explicit approval.
