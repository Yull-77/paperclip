# Binary Intelligence — development roadmap

Document baseline: v1.0.0  
Date: 2026-12-25  
Status labels are governed by `agents.md`.

## Stage 0 — Repository and project governance

**Goal:** Establish rules, journals, architecture records, versioning, test policy, and a prioritized queue.

Acceptance:
- `agents.md` exists and defines non-negotiable boundaries.
- Master, development, decisions, research, and testing journals exist.
- Roadmap, interface contracts, privacy, test strategy, release process, and known issues are documented.
- This documentation baseline is retained under `versions/`.

## Stage 1 — Make the current mobile foundation reliable

**Goal:** Run the existing v0.3.0 app reliably on a physical iPhone before adding more functionality.

Tasks:
- Resolve the reported Snack bundler error for `expo-file-system` without silently dropping persistence.
- Confirm SDK, package, and module compatibility.
- Verify launch, Photos permission, image selection, preview, metadata display, and clear action.
- Verify persistent save, full app close/reopen, restoration, replacement, and deletion.
- Handle cancellations, unsupported image URIs, missing files, storage errors, and repeated taps.
- Record iPhone model/iOS version, Expo Go version, Snack/app build ID, test steps, and results.

Acceptance:
- No unresolved bundler/runtime error.
- All required image workflows pass on physical iPhone.
- UI never reports persistence success when save fails.
- Evidence and limitations are recorded in `journals/TESTING.md`.

## Stage 2 — Screenshot recognition research and observation pipeline

**Goal:** Convert visible image evidence into structured observations without producing trade signals.

Tasks:
- Define chart screenshot types, supported layouts, and required visible elements.
- Research image geometry, chart area detection, candle-body/wick recognition, axes, grid, time labels, price labels, and overlays.
- Compare OCR/computer-vision approaches on a labelled screenshot set.
- Establish per-object confidence, coordinate mapping, and source-region references.
- Create explicit states for unreadable, cropped, occluded, compressed, and ambiguous screenshots.
- Keep raw observations separate from inferred/derived observations.
- Build a labelled validation set and measure precision/recall or appropriate error rates for each observation type.

Acceptance:
- A versioned schema exists.
- Every extracted observation can be traced to its source image and region.
- Ambiguous observations are not silently converted into facts.
- Recognition is evaluated against labelled examples before being used as engine input.
- No BUY / SELL signal is generated in this stage.

## Stage 3 — Market-data completeness and augmentation

**Goal:** Determine which inputs can be reliably extracted from screenshots and which require an independent market-data source.

Tasks:
- Catalogue each engine's required input fields by timeframe and source.
- Identify exact OHLC, volume/tick, spread, timestamps, symbol, broker/feed, and indicator values that are unavailable or unreliable from pixels alone.
- Define symbol/timeframe/timezone identification and user confirmation when uncertain.
- Research permissible and reliable market-data providers and their licensing, latency, and historical limits.
- Align image time/price coordinates with sourced candles only when the alignment can be verified.
- Track timestamp, timezone, source, freshness, and gaps.

Acceptance:
- Each required field has a declared source and quality status.
- Missing or stale market data blocks dependent computations.
- No synthetic value is mislabeled as observed market data.

## Stage 4 — Binary Indicator Lab integration

**Goal:** Integrate the existing Binary Indicator Lab without changing its original signal logic.

Tasks:
- Locate and review the exact approved source version, documentation, and journal in its own source project.
- Record source repository, branch/tag/commit, version, license/ownership assumptions, dependencies, and build environment.
- Create an adapter contract and an independently testable module.
- Establish test fixtures with known inputs and expected outputs from the original implementation.
- Compare adapter output with the original engine over edge cases and historical samples.
- Keep all original engine logic intact; isolate any platform/data translation in the adapter.

Acceptance:
- Source provenance is explicit.
- Golden/parity tests pass for the defined supported conditions.
- Unsupported or missing inputs return an explicit unavailable/error state.
- The engine remains independently runnable and diagnosable.

## Stage 5 — Интеллект700 integration

**Goal:** Integrate the existing Интеллект700 logic independently and faithfully.

Tasks:
- Locate and review the authoritative source code, plan/journal, and latest approved baseline in its own source project.
- Record source repository, branch/commit/version, dependencies, and assumptions.
- Define an input/output adapter without altering the source algorithm.
- Create fixtures and parity/regression tests for every agreed output type.
- Preserve scenarios and danger-state information as distinct evidence rather than flattening them into a signal.

Acceptance:
- Source provenance is explicit.
- Expected output parity is demonstrated.
- Scenario and danger-state outputs remain inspectable and separate.
- Missing inputs are surfaced, not guessed.

## Stage 6 — Shared decision layer

**Goal:** Reconcile independent engine results only after Stages 4 and 5 meet their acceptance criteria.

Tasks:
- Document decision policy, precedence, disagreement handling, stale-data handling, and no-trade conditions.
- Define how each engine's confidence/status is represented without conflating incompatible scales.
- Preserve references to each engine's version and result.
- Add deterministic tests for agreement, conflict, missing output, stale output, and degraded data quality.
- Make the explanation reproducible from stored evidence.

Acceptance:
- Decision rules are explicit and user-approved.
- No rule silently modifies either engine.
- Every final status has an auditable explanation.
- Signals remain disabled until the user approves the validated integration.

## Stage 7 — Analysis journal and diagnostics

**Goal:** Create a reproducible local record of analysis sessions.

Tasks:
- Record timestamp, symbol/timeframe where known, screenshot reference, observation schema/version, data sources, engine versions, parameters, outputs, errors, and decision explanation.
- Define local retention, deletion, and export behavior.
- Make logs safe: never store credentials or unnecessary personal information.
- Add exportable diagnostics for reproducible bug reports.

Acceptance:
- History survives app restart within declared retention.
- User can inspect and delete records.
- An exported record is enough to reproduce the software path, subject to data licensing and privacy constraints.

## Stage 8 — Release readiness

**Goal:** Evaluate a candidate release for reliability and safe use.

Tasks:
- Complete regression, physical-device, performance, privacy, and security testing.
- Document platform support and known limitations.
- Review version snapshots and rollback instructions.
- Prepare a release summary with test evidence.
- Obtain explicit user approval before promotion to the approved working branch.

Acceptance:
- No critical unresolved defects in the declared release scope.
- All claimed features have evidence.
- User explicitly approves promotion.

## Dependency order

Stage 1 precedes Stages 2–3. Engine input requirements must be inspected before finalizing recognition schemas. Stages 4 and 5 can proceed independently once data contracts are understood. Stage 6 depends on both. Stages 7–8 build on the verified pipeline.

A stage may be researched in parallel, but implementation must not skip its prerequisites or acceptance criteria.
