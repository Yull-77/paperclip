# Decision journal

Append-only record of durable project decisions. Detailed rationale may also be maintained in architecture decision records.

## DEC-0001 — Preserve both analytical engines as independent systems

**Date:** 2026-12-25  
**Status:** Accepted project constraint

Binary Indicator Lab and Интеллект700 must remain separate analytical systems. The app must not merge or rewrite their original logic. Each gets its own adapter and verification.

## DEC-0002 — Screenshot intake is not itself a signal generator

**Date:** 2026-12-25  
**Status:** Accepted project constraint

Selecting a screenshot or extracting visual metadata must not directly generate BUY or SELL. Image evidence and sourced market data must be distinguished, and uncertain values remain unknown.

## DEC-0003 — No combined decision before independent engine verification

**Date:** 2026-12-25  
**Status:** Accepted project constraint

The shared decision layer is postponed until both engine adapters pass independent source-parity and regression testing. A disagreement or missing output must remain visible.

## DEC-0004 — Candidate branches and immutable version snapshots

**Date:** 2026-12-25  
**Status:** Accepted project constraint

Every code iteration receives a new version snapshot. Historical snapshots are never overwritten or deleted. Candidates remain separate from `main`; user approval is required for promotion.

## DEC-0005 — Local screenshot storage is the default for the prototype

**Date:** 2026-12-25  
**Status:** Accepted for current prototype

The v0.3.0 intent is app-private local storage. Remote upload and cloud sync are not included and require separate approval and privacy design.

## DEC-0006 — Resolve runtime persistence blocker before feature expansion

**Date:** 2026-12-25  
**Status:** Accepted priority

The reported Snack runtime resolution error for `expo-file-system` and the unverified physical-device persistence flow must be addressed before adding recognition or engine integration. Do not remove persistent storage to bypass the issue.

## DEC-0007 — Snack links are shareable, not private access control

**Date:** 2026-12-25  
**Status:** Accepted security rule

Snack projects can be opened by people who obtain the link. Do not publish credentials, private screenshots, or confidential data in a Snack project.

## DEC-0008 — Unsigned iOS package plus local free-account signing for the installer candidate

**Date:** 2026-12-25  
**Status:** Adopted for v0.3.3 candidate only

The repository may produce an unsigned iOS IPA on a GitHub-hosted macOS/Xcode runner. The user signs and installs that IPA locally through Sideloadly with their own Apple ID. No Apple password, certificate, or provisioning profile is collected or stored in the repository. This does not remove Apple's free Personal Team limits (including seven-day profile validity and a three-app limit). The IPA must not be described as directly installable by tapping it on the iPhone.


## DEC-0009 — Screenshot Vision starts with bounded local pixel metrics, not chart classification

**Date:** 2026-12-26  
**Status:** Adopted for v0.4.8 Stage 3.1 candidate; pending device verification.

Use a reduced local analysis copy and deterministic RGBA metrics. Connected regions remain unconfirmed visual-detail candidates with source coordinates and null confidence. This is not chart recognition. The original screenshot remains local and unchanged. Further candle/scale/label/indicator recognition must arrive in separate increments. No engine outputs or trade signals are allowed from this initial pixel layer.

## DEC-0010 — Prefer pure-JS JPEG decoding over Skia for SDK58 Snack compatibility

Adopted for v0.4.9 candidate pending verification. Avoid adding missing native peer dependencies speculatively; use ImageManipulator plus jpeg-js/base64-js. Revisit native decode only after compatibility and device performance evidence.

## DEC-0011 — Expo Go is the primary manual verification route

**Date:** 2026-12-26  
**Status:** Adopted project testing policy

For visual, interface, and runtime acceptance on the physical iPhone, Expo Go is the default primary manual verification route whenever the candidate is compatible with the native modules included in Expo Go. Each check must use the exact candidate version/source commit; an older Snack does not verify a newer candidate. Record the version, commit, Snack URL, device, steps, observations, and limitations in `journals/TESTING.md`.

GitHub Actions hosted runners remain useful as supplemental automation, but runner allocation or service failures before workflow steps execute must not stop implementation or manual Expo Go checks. Such failures are infrastructure blockers, not evidence that application code failed.

Expo Go does not replace unit/integration tests, static checks, dependency validation, or platform bundling/export. These checks remain separately tracked and must not be marked passed based on an Expo Go session. If a candidate requires native functionality unavailable in Expo Go, use an appropriate development build or standalone native build instead of removing the feature to fit Expo Go.

A Snack save or preview alone is not physical-device verification. Use the `Device verified` status only after the stated flow has been exercised on a physical iPhone and the result recorded. Existing privacy rules for shareable Snack projects continue to apply.



## DEC-0012 — Keep screenshot OCR on-device behind an optional native adapter

Date: 2026-12-27  
Status: Adopted for v0.6.2 candidate; runtime verification pending

Use a local native OCR engine rather than sending screenshots to a remote OCR service. The v0.6.2 candidate uses expo-ocr-kit 0.1.4 (Apple Vision on iOS; Google ML Kit on Android) behind an isolated adapter. OCR blocks retain source-image coordinates and provenance. Text, scale labels, instrument/timeframe names and indicator names remain unverified candidates until separately validated. Because the module is not supported by Expo Go, the app must explicitly fall back to the existing pixel/geometric scan there; actual OCR requires a development build. Do not remove native OCR merely to make a Snack preview appear complete.


## DEC-0013 — Visual perception and OCR use independent asynchronous lifecycles

Date: 2026-12-27  
Status: Adopted for v0.6.3 candidate; UI/device verification pending

The pixel/geometric visual map must not wait for OCR. A slow, failed or unavailable text-recognition backend must not suppress visual observations already computed. OCR has its own busy/result/error state. Each screenshot analysis has a request identity so late results from an earlier image cannot overwrite the current one. No trade interpretation is added to the scanner.

## DEC-0014 — Preserve source-image aspect ratio in all sampling grids

Date: 2026-12-27
Status: Adopted for v0.6.4 candidate; automated/device checks pending

Every screenshot-analysis grid must be derived from a single uniform scale factor based on the longest input side. Width and height must not be independently capped, because that alters candle proportions and distances. Source-coordinate mapping remains relative to the original raster. The maximum side remains a performance bound, not a semantic-resolution guarantee. This correction does not itself establish chart or candle recognition.

## DEC-0015 — Localize a chart band before producing candle-geometry candidates

Date: 2026-12-27
Status: Adopted for v0.6.5 candidate; real-image validation pending

The full screenshot remains available to the perception map, but candle-geometry search must be scoped to a proposed chart band. The proposal uses clusters of narrow, elongated vertical chromatic or bright-neutral structures; wide horizontal controls do not qualify as vertical features. The proposal and resulting candle shapes remain unconfirmed until checked against labelled real screenshots. If the chart band cannot be proposed, do not run candle detection across the entire UI. This prevents the interface from being silently treated as market structure.

## DEC-0016 — Permit neutral candle clusters in chart-band localization

Date: 2026-12-27
Status: Adopted for v0.6.6 candidate; full CI and real-image validation pending

Chart-region proposals may be supported by either mixed red/green vertical components, a group with at least three bright-neutral vertical components and at least four total structures, or a larger same-color group. Do not weaken minimum unique-X coverage, horizontal span, vertical span, or narrow-vertical shape constraints. This supports white/hollow candles without treating wide trading controls as candles.
