# W3C Member Submission — Concurrent Web / Web Concurrency 6.0 (WC6)

**Home:** ../README.md · **HTML IO:** ../index.html  
**Generated:** 2025-12-21T11:31:06Z (UTC)

## Submission Statement

This submission proposes **Concurrent Web / Web Concurrency 6.0 (WC6)**: a deterministic runtime architecture that renders complete web surfaces as projections from **normalised JSON manifests** composed of **immutable, ID-addressed records**.

## Stack (Normative Modules)

- **Pollen.js** — Extraction/normalisation: DOM + CSSOM + bindings → normalised manifest records. See: ../specs/pollen.js/README.md
- **Nectar.js / NeutroJS** — Transformation + control plane: Executive Function + Atomic Controller; admission, scheduling, cancellation, commit. See: ../specs/nectar.js/README.md
- **Mead.js** — Deterministic projection: manifest/patches → DOM output with stable ordering. See: ../specs/mead.js/README.md
- **Polymorphis.css** — Token-first styling surface: CSS variables mapped from stable token IDs; audit for raw literals. See: ../specs/polymorphis.css/README.md
- **Tooling (Nectar Compiler)** — Compile web surfaces → records + optional encrypted payload; emits self-unlocking artifacts; determinism preserved under fixed policy. See: ../specs/tooling/README.md

## Determinism Definition (Normative)

Given equivalent inputs, outputs MUST be byte-for-byte equivalent except for explicitly permitted nondeterministic surfaces marked as such. By default, nondeterminism is disallowed.

## Conformance

See: ../specs/conformance/README.md

## Implementation Status (This Repository)

This repository is intentionally structured as a documentation-first W3C review scaffold:

- Implementation files are present as **blank placeholders** (see ../implementations/README.md).
- Markdown documents contain the normative explanations and cross-links.
