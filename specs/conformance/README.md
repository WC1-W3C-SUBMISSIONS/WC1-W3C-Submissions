# Conformance, Security, Privacy

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Normative Language

The words **MUST**, **SHOULD**, and **MAY** are to be interpreted as normative requirements.

## Conformance (Normative)

A conforming WC6 implementation MUST implement:

1. Manifest record model
2. ID discipline
3. Executive Function admission/termination
4. Task state machine
5. Deterministic Mead projection
6. Token-first styling surface

A conforming module implementation MUST pass:

- Determinism tests (repeat runs yield identical output hashes)
- Integrity tests (invalid IDs rejected)
- Scheduling tests (policy-consistent ordering)
- Audit tests (raw literals detected where disallowed)

## Security (Normative)

- Implementations MUST provide a policy boundary for side-effects (network, storage, timers). Forbidden side-effects MUST trigger termination.
- Manifests MUST be validated before execution; schema violations MUST not be executed.
- Event dispatch MUST not execute arbitrary strings; handlers MUST be task IDs referencing declared tasks.
- Optional encryption MUST not hide auditability: manifest IDs and output hashes MUST remain visible.

## Privacy (Normative)

- Extraction SHOULD default to excluding private user data unless explicitly requested.
- Manifests SHOULD not contain raw PII; if included, it MUST be marked and governed by policy.
- Snapshots/logs SHOULD be minimised and controllable.

## Links

- WC6 Core: ../wc6/README.md
- Pollen.js: ../pollen.js/README.md
- Nectar.js/NeutroJS: ../nectar.js/README.md
- Mead.js: ../mead.js/README.md
- Polymorphis.css: ../polymorphis.css/README.md
- Tooling: ../tooling/README.md
