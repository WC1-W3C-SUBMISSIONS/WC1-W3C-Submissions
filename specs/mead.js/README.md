# Mead.js — Specification (Deterministic Projection)

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Role (Normative)

**Mead.js** defines the deterministic projection phase. Given a manifest (or patch set), Mead produces DOM output and applies updates in a stable, replayable order.

Mead MUST render from an empty document OR reconcile against an existing DOM, but reconciliation MUST be deterministic and MUST NOT depend on hidden runtime state.

## Public API (Normative)

- **render(manifest, targetRoot, options) → RenderResult** Node creation order MUST follow manifest record order; attribute setting MUST be canonical; styles injected stable.
- **applyPatches(patches, targetRoot, options) → ApplyResult** Patch ordering MUST be stable; conflicts resolved by deterministic policy.
- **hydrate(targetRoot, manifest) → HydrationResult** Hydration MUST map DOM nodes to node IDs deterministically; mismatches MUST emit error records.
- **serialize(targetRoot, options) → Serialized** Serialization MUST be stable; used for audit/replay hashes.

## Projection Rules (Normative)

- DOM output MUST be derived exclusively from records and allowed runtime options.
- Mead MUST NOT fetch external resources unless represented as records and permitted by policy.
- Style application MUST be token-first: declarations SHOULD use CSS variables; raw literals MAY exist only when explicitly marked as primitive-layer constants.
- Event binding MUST reference task IDs and be installed deterministically.

## Links

- WC6 Core: ../wc6/README.md
- Pollen.js: ../pollen.js/README.md
- Nectar.js/NeutroJS: ../nectar.js/README.md
- Conformance: ../conformance/README.md
