# Web Concurrency 6.0 (WC6) — Core Specification

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Definition (Normative)

**Web Concurrency 6.0 (WC6)** is a deterministic web runtime architecture that renders a complete website as a projection from a **normalised JSON manifest**. The runtime is defined as a three-stage pipeline:

- **Pollen** → extraction/normalisation
- **Nectar** → transformation + Executive Function + Atomic Controller
- **Mead** → deterministic projection (manifest → DOM)

All runtime activity MUST enter through the **Executive Function** and exit through it.

## Terminology (Normative)

- **Manifest:** A JSON document describing DOM, styles, assets, events, schedules as normalised records.
- **Record:** Immutable, ID-addressed unit inside the manifest (node/style/event/task/schedule/token).
- **ID:** Stable identifier derived from normalisation rules; used for addressing and replay.
- **Executive Function:** The single controlling entry/exit; validates IDs, admits work, terminates invalid instances.
- **Atomic Controller:** Implements atomic admission, scheduling, cancellation, and commit semantics.
- **Determinism:** Equivalent inputs MUST yield byte-for-byte equivalent outputs, except permitted nondeterministic surfaces explicitly marked.

## Principles (Normative)

1. **One door:** all runtime activity MUST enter/exit through the Executive Function.
2. **No hidden state:** state MUST be representable as records (or derived from them).
3. **ID discipline:** any record without a valid ID MUST be rejected or normalised before admission.
4. **Replayability:** a manifest MUST be replayable into equivalent DOM output.
5. **Concurrency safety:** task lifecycles MUST be explicit; cancellation/termination first-class.
6. **Token-first styling:** style values SHOULD be expressed as tokens (CSS variables) rather than literals.

## Execution States (Normative)

### Runtime state machine

- **INIT** → **READY** → **RUNNING** → **QUIESCENT** → **HALTED** (HALTED is terminal)

### Task state machine

- **NEW** → **ADMITTED** → **RUNNABLE** → **RUNNING** → (**COMPLETED** | **FAILED** | **CANCELLED**) (terminal)

## Manifest Model (Simplified Schema)

A conforming manifest MUST include:

- **meta** (id, created, author)
- **records**: nodes, styles, events, tasks, schedules
- **tokens**: namespace + values (token id → cssVar → value/layer)

See module specs for details:

- Pollen.js: ../pollen.js/README.md
- Nectar.js/NeutroJS: ../nectar.js/README.md
- Mead.js: ../mead.js/README.md
- Polymorphis.css: ../polymorphis.css/README.md
