# Concurrent Web (Web Concurrency) — W3C Submission Repository

**Status:** Submission-ready repository scaffold (documentation-first)  
**Generated:** 2025-12-21T11:31:06Z (UTC)  
**Author:** Jason Alexander Chase · Baker City, Oregon · Independent Researcher · Combat Veteran, U.S. Army  

---

## Purpose

This repository is a W3C-reviewable, navigation-first submission package for **Concurrent Web / Web Concurrency 6.0 (WC6)** — a deterministic web runtime architecture where complete web surfaces are represented as normalised, ID-addressed records and rendered as a deterministic projection.

This repo currently contains:
* Full Markdown documentation (submission-style) for WC6 and each module (Pollen.js, Nectar.js/NeutroJS, Mead.js, Polymorphis.css, Tooling).
* Blank implementation file placeholders (intentionally empty today; documentation is the normative surface in this submission scaffold).
* An interlinked HTML "IO" site for W3C reviewers to browse (`docs/` + root `index.html`).

---

## Quick Navigation

* **HTML IO Home:** [./index.html](./index.html)
* **Submission Package:** [./submission/README.md](./submission/README.md)
* **Core Specification (WC6):** [./specs/wc6/README.md](./specs/wc6/README.md)
* **Pollen.js:** [./specs/pollen.js/README.md](./specs/pollen.js/README.md)
* **Nectar.js / NeutroJS:** [./specs/nectar.js/README.md](./specs/nectar.js/README.md)
* **Mead.js:** [./specs/mead.js/README.md](./specs/mead.js/README.md)
* **Polymorphis.css:** [./specs/polymorphis.css/README.md](./specs/polymorphis.css/README.md)
* **Tooling / Compiler:** [./specs/tooling/README.md](./specs/tooling/README.md) and [./tooling/compiler/README.md](./tooling/compiler/README.md)
* **Conformance/Security/Privacy:** [./specs/conformance/README.md](./specs/conformance/README.md)
* **Implementations (blank placeholders):** [./implementations/README.md](./implementations/README.md)

---

## Repository Contract (W3C Review)

1.  **Documentation-first:** Markdown is the canonical narrative surface in this scaffold.
2.  **Determinism-first:** All normative language uses MUST/SHOULD/MAY.
3.  **Navigation-first:** Every section links back to Home and to related modules.
4.  **No legacy internal naming:** WC6 terminology only (Executive Function, Atomic Controller, Manifest, Records, deterministic projection).

---

## Usage & Implementation Guide

This repository serves as the authoritative source for the WC6 standard. Usage is divided into **Review** (for W3C members) and **Implementation** (for runtime developers).

### 1. For W3C Reviewers
* **Start at the Root:** Open `index.html` in any standard browser to navigate the submission as a connected hypermedia graph.
* **Trace the Data Flow:** Begin with the [Core Specification](./specs/wc6/README.md) to understand the *Executive Function*, then proceed to [Pollen.js](./specs/pollen.js/README.md) for the atomic state definition.
* **Verify Conformance:** Use the [Conformance Suite](./specs/conformance/README.md) checklists against the normative text.

### 2. For Implementers
* **Scaffold Structure:** Clone this repository to establish the required directory structure for a WC6-compliant engine.
* **Populate Implementations:** Use the blank placeholders in `./implementations/` to map your language-specific drivers (e.g., Rust, C++, Go) to the WC6 interfaces defined in the `specs/` directory.
* **Compile Manifests:** Utilizing the [Tooling](./specs/tooling/README.md) section, configure your build pipeline to consume `lik.nls` and generate the requisite ID-addressed records.

```bash
# Example: Cloning and initializing the documentation viewer
git clone [https://github.com/jason-alexander-chase/wc6-submission.git](https://github.com/jason-alexander-chase/wc6-submission.git)
cd wc6-submission
open index.html

Downloads & Artifact Resources
Below are direct links to the source specifications, archival formats, and distribution packages.
Core Architecture (WC6)
 * Download Specification (PDF)
 * Source Archive (ZIP)
Pollen.js (State Atomicity)
 * Distribution Build (Minified)
 * API Reference (JSON)
Nectar.js / NeutroJS (Routing & Binding)
 * Module Package (NPM-style)
 * Integration Guide (HTML)
Mead.js (Hydration & Projection)
 * Runtime Driver (WASM)
 * Debug Symbols (MAP)
Polymorphis.css (Style Encapsulation)
 * Stylesheet Core (CSS)
 * Variable Definitions (SCSS)
System Manifest (lik.nls)
The Link Index Kernel (Normalized Link Set) acts as the central registry for the submission. It defines the deterministic relationships between documentation nodes.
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
SPEC_CONFORMANCE|contains|./specs/conformance/README.md|Conformance & Security|text/markdown|normative
IMPL_ROOT|contains|./implementations/README.md|Implementations|text/markdown|informative

License
See LICENSE (copyright, all rights reserved, submission evaluation only).

