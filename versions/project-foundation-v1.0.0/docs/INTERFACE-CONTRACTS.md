# Analytical engine interface contracts

Status: provisional design only — no engine adapter is implemented by this document.

## 1. Purpose

Define how the mobile application may eventually exchange data with the two existing analytical systems without merging or changing their logic.

## 2. Separation rule

Maintain three distinct layers:

1. **Evidence/input layer** — screenshot, extracted observations, and sourced market data.
2. **Engine adapters** — independent translation to each engine's native input requirements and mapping of its native outputs.
3. **Presentation/decision layer** — displays each independent output; a shared decision layer is permitted only after both adapters are verified.

Do not introduce a shared "universal signal" type that discards source-specific semantics.

## 3. Provisional input envelope

A future engine invocation may need a common transport envelope containing:

- `requestId`: unique invocation identifier.
- `createdAt`: ISO-8601 timestamp.
- `instrument`: symbol and its source/confirmation status.
- `timeframe`: timeframe and source/confirmation status.
- `marketData`: data series with source, timestamp, timezone, freshness, and gap information.
- `visualEvidence`: screenshot reference and structured observations, clearly distinguished from authoritative market data.
- `engineReference`: engine name, source version/commit, and adapter version.
- `configurationReference`: validated configuration identifier; do not silently apply defaults that change original logic.

This is a design checklist, not a final JSON schema. Exact fields, units, ordering, candle indexing, and nullability must be determined from the original engine sources.

## 4. Independent output envelope

Each engine should return its native result plus an adapter wrapper recording:

- engine identity and exact source version;
- adapter version;
- input request identifier;
- native output without semantic reinterpretation;
- computation status (success, unavailable input, stale input, unsupported input, or error);
- diagnostic details and provenance;
- timestamps and data freshness.

Do not impose confidence values, thresholds, or status labels if the source engine does not define them. Any normalization must be documented separately and must not replace the native output.

## 5. Binary Indicator Lab

The authoritative source and expected input/output contract have not yet been imported into this repository. Before implementation:
- identify the approved source version and immutable commit;
- inspect its exact calculation and signal semantics;
- document every required input, unit, timeframe, and warm-up condition;
- create parity fixtures;
- keep the adapter independent from Интеллект700.

## 6. Интеллект700

The authoritative source and expected input/output contract have not yet been imported into this repository. Before implementation:
- locate its approved source and journal;
- inspect exact scenario and dangerous-state semantics;
- document required inputs and missing-data behavior;
- create parity fixtures;
- keep its outputs independent from Binary Indicator Lab.

## 7. Shared decision layer — not yet specified

Do not implement this layer until both engines are integrated and independently verified. Its later specification must define:
- engine agreement and disagreement;
- missing, stale, low-quality, and contradictory data;
- engine unavailable/error states;
- whether any conditions forbid a trade;
- provenance and reproducibility;
- how explanations are shown to the user.

The decision layer may not invent an engine result or silently override either engine.
