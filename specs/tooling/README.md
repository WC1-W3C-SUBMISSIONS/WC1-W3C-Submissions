# Tooling — Nectar Compiler (Specification)

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Role (Normative)

**Nectar Compiler** is a tooling surface that compiles an input web document into an ID-indexed (optionally encrypted) token sequence and emits a self-unlocking output artifact.

This is tooling, not runtime: runtime conformance remains Pollen/Nectar/Mead.

## Pipeline (Normative)

1. **Parse** — HTML / DOM snapshot → candidates
2. **Normalize** — candidates + rules → stable records with IDs
3. **Tokenize** — style literals + token registry → token references + token map
4. **(Optional) Encrypt** — token sequences + key policy → encrypted payload records
5. **Emit** — records + payload → self-unlocking HTML artifact + manifest

## Tooling Rules (Normative)

- Encryption is optional and MUST be explicit; when used, it MUST be represented as records and MUST NOT change determinism under a fixed key policy.
- Output MUST be auditable: MUST include manifest ID and output hash.
- UI and documentation MUST use WC6 terminology only.

## Implementation Layout (This Repo)

- Compiler IO HTML page: ../../tooling/compiler/index.html
- Compiler docs: ../../tooling/compiler/README.md
