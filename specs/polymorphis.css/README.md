# Polymorphis.css — Specification (Token Library / Token-First Styling)

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Role (Normative)

**Polymorphis.css** is a token library for the web substrate: styling is expressed as references to **token IDs** rather than uncontrolled raw literals.

Tokens are delivered as CSS custom properties: `var(--t-...)`. Tokens may be derived from primitive layers (including an ASCII-primitive framing) and composed into semantic layers (components, roles, states).

## Token Model (Normative Layers)

- **Primitive:** direct constants; smallest addressable values (glyphs, units, base colors, timing quantum).
- **Sub-Primitive:** composed primitives with canonical meaning (spacing step, radius step, shadow step).
- **Semantic:** role-based tokens (button.bg, card.border, text.muted).
- **Programmatic:** generated tokens from stable rules (scale(n), tone(n), depth(n)).

## Token Rules (Normative)

- Tokens MUST have stable IDs and MUST map to exactly one CSS variable name within a namespace.
- Token values SHOULD be immutable once published; if values must change, publish a new token ID.
- Components MUST reference tokens; components SHOULD NOT embed raw literals.
- Implementations SHOULD provide a deterministic token resolver mapping semantic → primitive tokens.
- Implementations SHOULD provide an audit surface that finds raw literals and emits audit records.

## Surfaces

- CSS: `--t-` CSS variables
- JS: resolve(tokenId) → cssVar
- JS: bind(root, map) → theme application
- JS: audit(root) → raw literal detection

## Links

- WC6 Core: ../wc6/README.md
- Mead.js: ../mead.js/README.md
- Tooling/Compiler: ../tooling/README.md
