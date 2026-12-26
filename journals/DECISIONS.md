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
