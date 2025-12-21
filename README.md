# Concurrent Web (Web Concurrency) — W3C Submission Repository

**Status:** Submission-ready repository scaffold (documentation-first)  
**Generated:** 2025-12-21T11:31:06Z (UTC)  
**Author:** Jason Alexander Chase · Baker City, Oregon · Independent Researcher · Combat Veteran, U.S. Army

## Purpose

This repository is a W3C-reviewable, navigation-first submission package for **Concurrent Web / Web Concurrency 6.0 (WC6)** — a deterministic web runtime architecture where complete web surfaces are represented as **normalised, ID-addressed records** and rendered as a **deterministic projection**.

**This repo currently contains:**
- **Full Markdown documentation** (submission-style) for WC6 and each module (Pollen.js, Nectar.js/NeutroJS, Mead.js, Polymorphis.css, Tooling).
- **Blank implementation file placeholders** (intentionally empty today; documentation is the normative surface in this submission scaffold).
- **An interlinked HTML "IO" site** for W3C reviewers to browse (docs/ + root index.html).

## Quick Navigation

- **HTML IO Home:** ./index.html
- **Submission Package:** ./submission/README.md
- **Core Specification (WC6):** ./specs/wc6/README.md
- **Pollen.js:** ./specs/pollen.js/README.md
- **Nectar.js / NeutroJS:** ./specs/nectar.js/README.md
- **Mead.js:** ./specs/mead.js/README.md
- **Polymorphis.css:** ./specs/polymorphis.css/README.md
- **Tooling / Compiler:** ./specs/tooling/README.md and ./tooling/compiler/README.md
- **Conformance/Security/Privacy:** ./specs/conformance/README.md
- **Implementations (blank placeholders):** ./implementations/README.md

## Repository Contract (W3C Review)

- Documentation-first: Markdown is the canonical narrative surface in this scaffold.
- Determinism-first: all normative language uses MUST/SHOULD/MAY.
- Navigation-first: every section links back to Home and to related modules.
- No legacy internal naming: **WC6 terminology only** (Executive Function, Atomic Controller, Manifest, Records, deterministic projection).

## License

# lik.nls — WC6 Link Index Kernel (Normalized Link Set)
# generated_utc=2025-12-21T11:31:06Z
# format=NLSv1
# delimiter=|
# fields=id|rel|href|title|media_type|status
HOME|self|./index.html|HTML IO Home|text/html|informative
SUBMISSION_README|contains|./submission/README.md|Submission Package|text/markdown|normative
SPEC_WC6|contains|./specs/wc6/README.md|Core Specification (WC6)|text/markdown|normative
SPEC_POLLEN|contains|./specs/pollen.js/README.md|Pollen.js|text/markdown|normative
SPEC_NECTAR|contains|./specs/nectar.js/README.md|Nectar.js / NeutroJS|text/markdown|normative
SPEC_MEAD|contains|./specs/mead.js/README.md|Mead.js|text/markdown|normative
SPEC_POLYMORPHIS|contains|./specs/polymorphis.css/README.md|Polymorphis.css|text/markdown|normative
SPEC_TOOLING|contains|./specs/tooling/README.md|Tooling / Compiler|text/markdown|normative
TOOLING_COMPILER|contains|./tooling/compiler/README.md|Compiler|text/markdown|normative
SPEC_CONFORMANCE|contains|./specs/conformance/README.md|Conformance / Security / Privacy|text/markdown|normative
IMPLEMENTATIONS|contains|./implementations/README.md|Implementations (placeholders)|text/markdown|informative
LICENSE|contains|./LICENSE|License|text/plain|normative
# graph — deterministic runtime surface ordering (high→low)
WC6|module|./specs/wc6/README.md|Deterministic Projection Runtime|text/markdown|normative
POLYMORPHIS|depends_on|./specs/wc6/README.md|CSS semantic surface for deterministic projection|text/markdown|normative
MEAD|depends_on|./specs/wc6/README.md|Records/manifest compilation and IO|text/markdown|normative
NECTAR|depends_on|./specs/wc6/README.md|Executive Function + Atomic Controller orchestration|text/markdown|normative
POLLEN|depends_on|./specs/wc6/README.md|Record ingestion + normalisation|text/markdown|normative
POLLEN|depends_on|./specs/nectar.js/README.md|Feeds deterministic controller pipeline|text/markdown|normative
NECTAR|depends_on|./specs/mead.js/README.md|Consumes compiled manifests and records|text/markdown|normative
NECTAR|depends_on|./specs/polymorphis.css/README.md|Applies semantic tokens during projection|text/markdown|normative


See LICENSE (copyright, all rights reserved, submission evaluation only).
