# Pollen.js — Specification (Extraction / Normalisation)

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Role (Normative)

**Pollen.js** defines the **extraction phase**. It reads an existing web surface (DOM + CSSOM + declared bindings + runtime hints) and emits a **Normalised Manifest** composed of **ID-addressed records**.

Pollen MUST operate in two modes:

- **Snapshot:** one-time extraction producing a manifest.
- **Stream:** incremental extraction producing patches (diffs) deterministically.

## Public API (Normative Surface)

- **extractDOM(rootNode, options) → NodeRecord[]** Traversal MUST be stable. Attribute ordering MUST be canonical. Text nodes MUST be preserved as records.
- **extractCSS(styleSheets, options) → StyleRecord[]** Rules MUST be emitted in stable order. Declarations MUST be normalised. Raw literals SHOULD be tokenised where possible.
- **extractEvents(rootNode, options) → EventRecord[]** Only declared bindings are emitted; handlers referenced by task IDs.
- **buildManifest({nodes, styles, events, tokens, meta}) → Manifest** Record arrays MUST be stable-sorted by ID then order fields.
- **diff(prevManifest, nextManifest) → Patch[]** Diff MUST be deterministic; patch ordering stable.

## Record Structures (Simplified)

- NodeRecord = { id, tag, attrs, children, text? }
- StyleRecord = { id, selector, decl, order }
- EventRecord = { id, target, type, handler, options? }
- Manifest = { wc6, meta, records:{nodes,styles,events,tasks,schedules}, tokens }

## Normalisation Rules (Normative)

- DOM nodes MUST become records with stable id/tag/attrs/children/text.
- Attribute names MUST be lowercased where HTML defines case-insensitivity.
- Attribute order MUST be canonical (lexicographic).
- Whitespace policy MUST be explicit and configurable; default preserve.
- CSS rules MUST be canonicalised (property name lowercase, last-wins duplicates resolved).
- Event records MUST reference target node IDs and task IDs; inline JS strings SHOULD NOT be emitted as handlers.

## Links

- WC6 Core: ../wc6/README.md
- Nectar.js/NeutroJS: ../nectar.js/README.md
- Mead.js: ../mead.js/README.md
- Conformance: ../conformance/README.md
