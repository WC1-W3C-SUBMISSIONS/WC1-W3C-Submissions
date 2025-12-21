# Nectar Compiler — IO Page

**Home:** ../../README.md · **Tooling Spec:** ../../specs/tooling/README.md · **HTML IO:** ../../index.html

## What This Is

This folder contains:

- A single **HTML IO page** (index.html) used as the compiler surface entry point.
- A Markdown description of what the compiler does, how it is evaluated, and how it is audited.

## Compiler Contract (Normative Summary)

The compiler MUST:

- Parse a source document
- Normalise into stable, ID-addressed records
- Tokenise styles into token references
- Optionally encrypt payload under explicit policy
- Emit a self-unlocking artifact and its manifest
- Preserve determinism under equal inputs and fixed policies

## Files

- HTML IO page: ./index.html
