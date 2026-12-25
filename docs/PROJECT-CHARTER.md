# Binary Intelligence — project charter

Version: project documentation foundation v1.0.0  
Date: 2026-12-25  
Status: candidate baseline for user review

## 1. Purpose

Create an iPhone-first application that allows the user to provide a chart screenshot, prepares a traceable and quality-aware representation of the available chart information, and eventually runs two existing analytical systems independently:

- Binary Indicator Lab.
- Интеллект700.

The application will later present their separate analytical outputs and, only after both have been faithfully integrated and tested, a transparent combined assessment.

## 2. Product principles

1. **Preserve the originals.** Neither analytical engine is replaced by a newly invented strategy.
2. **Separate before combining.** The two engines retain separate code, inputs, outputs, tests, logs, and source-version references.
3. **Evidence before conclusions.** A screenshot is not treated as complete market data. Unknown values remain unknown.
4. **No invented signals.** The app does not output BUY / SELL / WAIT as an actionable result while the required analysis is unavailable or unverified.
5. **Explainability.** The user can see which data was available, which checks were run, which engine contributed, and what remains uncertain.
6. **Incremental delivery.** Each version has a narrow scope, acceptance criteria, tests, and a rollback path.
7. **User-controlled release.** Candidate code is not promoted to the approved working version without explicit approval.

## 3. Intended workflow

1. The user captures or selects a chart screenshot on iPhone.
2. The app retains the selected image locally and records safe file metadata.
3. A separate image-processing stage will later detect visible chart elements and create structured observations.
4. A data-quality stage will identify missing, ambiguous, low-resolution, or stale observations.
5. Independent adapters will prepare inputs for Binary Indicator Lab and Интеллект700.
6. Each engine will run independently and return its own result with provenance.
7. A shared decision layer may reconcile verified results, conflicts, and missing data. Its rules must be documented and tested before implementation.
8. The application will present the result, rationale, input quality, and diagnostics.
9. The user may keep a local analysis history and export a report.

Steps 3–9 are future work unless explicitly recorded as implemented and verified in the journals.

## 4. In scope

- iPhone-first UI and screenshot intake.
- Local screenshot storage and lifecycle management.
- Structured image observations with provenance and quality flags.
- Market-data acquisition only where required and explicitly designed.
- Faithful, separately testable adapters for the two existing engines.
- Transparent combined assessment after independent verification.
- Local analysis history, diagnostics, export, and regression test coverage.
- A documented release/version/approval process.

## 5. Out of scope until separately approved

- Inventing a new trading strategy to replace either engine.
- Changing signal semantics in Binary Indicator Lab or Интеллект700.
- Automatically placing trades or connecting to a broker for execution.
- Claiming that a screenshot alone reveals exact OHLC or tick history.
- Cloud image storage, cross-device sync, or third-party image processing without explicit privacy/design approval.
- Publishing private source, credentials, or user chart screenshots into public demos.
- Promoting candidates to the release line without user approval.

## 6. Current baseline

The latest existing app candidate is v0.3.0 on `candidate/v0.3.0-persistent-screenshot`. It includes the app shell, image picking, metadata observation, and a local persistence implementation. The two trading engines are represented only by disconnected UI placeholders. Screenshot recognition, market-data retrieval, engine integration, combined decisions, and signal generation are not implemented.

Automated checks previously recorded for v0.3.0 include 9 passing unit tests and successful iOS bundle/export in GitHub Actions. This does not prove that file persistence or the app has been verified on a physical iPhone. The user also reported a Snack runtime error resolving `expo-file-system`; this remains an open issue until an actual runtime test passes.

## 7. Success criteria

The project is progressing successfully when:

- The screenshot intake and local persistence flow behaves reliably on a physical iPhone.
- Visual observations can be traced back to image regions and are clearly marked as uncertain when appropriate.
- The two engines produce outputs that match their original implementations for the same supported input conditions.
- Missing inputs and disagreements are handled transparently.
- Every output is reproducible from recorded input, engine versions, and configuration.
- Automated and device tests cover the declared scope of every release.
- The user can roll back to any previously saved version.
