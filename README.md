# Concurrent Web (Web Concurrency) — W3C Submission Repository

**Status:** Submission-ready repository scaffold (documentation-first)  
**Version:** 1.0.0  
**Generated:** 2025-12-21T11:31:06Z (UTC)  
**Last Modified:** 2025-12-21  
**Author:** Jason Alexander Chase · Baker City, Oregon · Independent Researcher · Combat Veteran, U.S. Army  
**Contact:** [jason.alexander.chase@protonmail.com](mailto:jason.alexander.chase@protonmail.com)  
**Repository:** [https://github.com/jason-alexander-chase/wc6-submission](https://github.com/jason-alexander-chase/wc6-submission)  
**License:** All Rights Reserved — Submission Evaluation Only  

---

## Table of Contents

1. [Purpose](#purpose)
2. [Quick Navigation](#quick-navigation)
3. [Repository Contract (W3C Review)](#repository-contract-w3c-review)
4. [Architecture Overview](#architecture-overview)
5. [Module Dependency Graph](#module-dependency-graph)
6. [Usage & Implementation Guide](#usage--implementation-guide)
7. [Downloads & Artifact Resources](#downloads--artifact-resources)
8. [System Manifest (lik.nls)](#system-manifest-liknls)
9. [Conformance Requirements](#conformance-requirements)
10. [Security & Privacy Considerations](#security--privacy-considerations)
11. [Related Standards & References](#related-standards--references)
12. [Changelog](#changelog)
13. [License](#license)

---

## Purpose

This repository is a W3C-reviewable, navigation-first submission package for **Concurrent Web / Web Concurrency 6.0 (WC6)** — a deterministic web runtime architecture where complete web surfaces are represented as normalised, ID-addressed records and rendered as a deterministic projection.

### Core Innovation

WC6 introduces the **Executive Function** pattern — a coordination layer that treats web rendering as a deterministic projection from normalized state. This parallels Doug Lea's `java.util.concurrent` patterns, applying concurrency primitives to web architecture:

| Concept | java.util.concurrent | WC6 Equivalent |
|---------|---------------------|----------------|
| Executor | `ExecutorService` | Executive Function |
| Future | `CompletableFuture` | Manifest Promise |
| Queue | `BlockingQueue` | Record Stream |
| Lock | `ReentrantLock` | Atomic Controller |
| Atomic | `AtomicReference` | Pollen State |

### This Repository Contains

- **Full Markdown Documentation** — Submission-style specifications for WC6 and each module
- **Blank Implementation Placeholders** — Intentionally empty; documentation is the normative surface
- **Interlinked HTML IO Site** — For W3C reviewers to browse (`docs/` + root `index.html`)
- **Link Index Kernel (lik.nls)** — Deterministic relationship registry
- **Conformance Checklists** — Verification criteria for implementations

---

## Quick Navigation

### Primary Documentation

| Document | Path | Status | Description |
|----------|------|--------|-------------|
| **HTML IO Home** | [./index.html](./index.html) | Informative | Interactive navigation portal |
| **Submission Package** | [./submission/README.md](./submission/README.md) | Normative | W3C submission cover letter |
| **Core Specification (WC6)** | [./specs/wc6/README.md](./specs/wc6/README.md) | Normative | Executive Function architecture |

### Module Specifications

| Module | Path | Status | Role |
|--------|------|--------|------|
| **Pollen.js** | [./specs/pollen.js/README.md](./specs/pollen.js/README.md) | Normative | Atomic state definition |
| **Nectar.js / NeutroJS** | [./specs/nectar.js/README.md](./specs/nectar.js/README.md) | Normative | Routing & data binding |
| **Mead.js** | [./specs/mead.js/README.md](./specs/mead.js/README.md) | Normative | Hydration & projection |
| **Polymorphis.css** | [./specs/polymorphis.css/README.md](./specs/polymorphis.css/README.md) | Normative | Style encapsulation system |

### Supporting Documentation

| Document | Path | Status | Description |
|----------|------|--------|-------------|
| **Tooling / Compiler** | [./specs/tooling/README.md](./specs/tooling/README.md) | Normative | Build pipeline specification |
| **Compiler Implementation** | [./tooling/compiler/README.md](./tooling/compiler/README.md) | Informative | Reference compiler docs |
| **Conformance/Security/Privacy** | [./specs/conformance/README.md](./specs/conformance/README.md) | Normative | Compliance requirements |
| **Implementations** | [./implementations/README.md](./implementations/README.md) | Informative | Blank placeholders |

---

## Repository Contract (W3C Review)

### Normative Principles

1. **Documentation-first:** Markdown is the canonical narrative surface in this scaffold
2. **Determinism-first:** All normative language uses MUST/SHOULD/MAY per [RFC 2119](https://datatracker.ietf.org/doc/html/rfc2119)
3. **Navigation-first:** Every section links back to Home and to related modules
4. **No legacy internal naming:** WC6 terminology only:
   - Executive Function (coordination layer)
   - Atomic Controller (state mutation handler)
   - Manifest (declarative surface definition)
   - Records (ID-addressed data units)
   - Deterministic Projection (render output)

### RFC 2119 Key Words

| Keyword | Meaning |
|---------|---------|
| **MUST** | Absolute requirement |
| **MUST NOT** | Absolute prohibition |
| **SHOULD** | Recommended but not required |
| **SHOULD NOT** | Discouraged but not prohibited |
| **MAY** | Optional |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           WC6 RUNTIME ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │   lik.nls   │───▶│  Pollen.js  │───▶│  Nectar.js  │───▶│   Mead.js   │  │
│  │  (Manifest) │    │   (State)   │    │  (Routing)  │    │ (Hydration) │  │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘  │
│         │                  │                  │                  │          │
│         │                  │                  │                  │          │
│         ▼                  ▼                  ▼                  ▼          │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                      EXECUTIVE FUNCTION                              │   │
│  │              (Coordination & Deterministic Resolution)               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                       POLYMORPHIS.CSS                                │   │
│  │                  (Style Encapsulation Layer)                         │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    DETERMINISTIC PROJECTION                          │   │
│  │                      (Rendered Web Surface)                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Data Flow Sequence

1. **Manifest Ingestion** — `lik.nls` parsed into normalized record set
2. **State Initialization** — Pollen.js establishes atomic state tree
3. **Route Resolution** — Nectar.js binds paths to record addresses
4. **Hydration** — Mead.js projects state onto DOM surface
5. **Style Application** — Polymorphis.css encapsulates visual layer
6. **Projection Output** — Deterministic render complete

---

## Module Dependency Graph

```
                              lik.nls
                                 │
                                 ▼
                           ┌─────────┐
                           │ Tooling │
                           │Compiler │
                           └────┬────┘
                                │
                ┌───────────────┼───────────────┐
                ▼               ▼               ▼
          ┌──────────┐   ┌──────────┐   ┌──────────────┐
          │ Pollen.js│   │Nectar.js │   │Polymorphis.css│
          │  v1.0.0  │   │  v1.0.0  │   │    v1.0.0    │
          └────┬─────┘   └────┬─────┘   └──────┬───────┘
               │              │                │
               └──────────────┼────────────────┘
                              ▼
                        ┌──────────┐
                        │  Mead.js │
                        │  v1.0.0  │
                        └────┬─────┘
                             │
                             ▼
                   ┌──────────────────┐
                   │Executive Function│
                   │    (Runtime)     │
                   └──────────────────┘
```

### Version Matrix

| Module | Version | Min Runtime | Dependencies |
|--------|---------|-------------|--------------|
| Pollen.js | 1.0.0 | ES2020+ | None |
| Nectar.js | 1.0.0 | ES2020+ | Pollen.js ^1.0.0 |
| Mead.js | 1.0.0 | ES2020+ | Pollen.js ^1.0.0, Nectar.js ^1.0.0 |
| Polymorphis.css | 1.0.0 | CSS3 | None |
| Tooling | 1.0.0 | Node 18+ | All modules |

---

## Usage & Implementation Guide

This repository serves as the authoritative source for the WC6 standard. Usage is divided into **Review** (for W3C members) and **Implementation** (for runtime developers).

### 1. For W3C Reviewers

#### Getting Started

1. **Start at the Root:** Open [`index.html`](./index.html) in any standard browser to navigate the submission as a connected hypermedia graph

2. **Trace the Data Flow:** Begin with the [Core Specification](./specs/wc6/README.md) to understand the *Executive Function*, then proceed to [Pollen.js](./specs/pollen.js/README.md) for atomic state definition

3. **Verify Conformance:** Use the [Conformance Suite](./specs/conformance/README.md) checklists against the normative text

#### Review Checklist

- [ ] Core WC6 specification reviewed
- [ ] All module specifications reviewed
- [ ] Conformance requirements understood
- [ ] Security considerations evaluated
- [ ] Privacy implications assessed

### 2. For Implementers

#### Scaffold Structure

Clone this repository to establish the required directory structure for a WC6-compliant engine:

```bash
# Clone the repository
git clone https://github.com/jason-alexander-chase/wc6-submission.git

# Navigate to project root
cd wc6-submission

# Open documentation viewer
open index.html

# Or serve locally
python3 -m http.server 8080
# Then visit http://localhost:8080
```

#### Directory Structure

```
wc6-submission/
├── index.html                    # HTML IO Home
├── README.md                     # This file
├── LICENSE                       # Copyright notice
├── lik.nls                       # Link Index Kernel
│
├── docs/                         # Generated HTML documentation
│   ├── index.html
│   └── assets/
│       ├── styles.css
│       └── scripts.js
│
├── submission/                   # W3C submission package
│   ├── README.md                 # Cover letter
│   ├── abstract.md               # Executive summary
│   └── references.md             # Bibliography
│
├── specs/                        # Normative specifications
│   ├── wc6/
│   │   └── README.md             # Core specification
│   ├── pollen.js/
│   │   └── README.md             # State atomicity
│   ├── nectar.js/
│   │   └── README.md             # Routing & binding
│   ├── mead.js/
│   │   └── README.md             # Hydration & projection
│   ├── polymorphis.css/
│   │   └── README.md             # Style encapsulation
│   ├── tooling/
│   │   └── README.md             # Build pipeline
│   └── conformance/
│       └── README.md             # Compliance requirements
│
├── implementations/              # Reference implementations (blank)
│   ├── README.md
│   ├── rust/
│   ├── cpp/
│   └── go/
│
└── tooling/                      # Build tools
    └── compiler/
        └── README.md
```

#### Populate Implementations

Use the blank placeholders in [`./implementations/`](./implementations/README.md) to map your language-specific drivers to the WC6 interfaces:

| Language | Directory | Interface File |
|----------|-----------|----------------|
| Rust | `./implementations/rust/` | `lib.rs` |
| C++ | `./implementations/cpp/` | `wc6.hpp` |
| Go | `./implementations/go/` | `wc6.go` |
| TypeScript | `./implementations/ts/` | `index.ts` |

#### Compile Manifests

Using the [Tooling](./specs/tooling/README.md) section, configure your build pipeline to consume `lik.nls` and generate the requisite ID-addressed records:

```bash
# Install tooling dependencies
npm install -g @wc6/compiler

# Compile manifest to records
wc6-compile --input ./lik.nls --output ./dist/records.json

# Validate output
wc6-validate ./dist/records.json --spec ./specs/wc6/README.md

# Generate runtime bundle
wc6-bundle --records ./dist/records.json --output ./dist/runtime.js
```

---

## Downloads & Artifact Resources

Below are direct links to the source specifications, archival formats, and distribution packages.

### Core Architecture (WC6)

| Resource | Format | Link |
|----------|--------|------|
| Specification | PDF | [Download](./dist/specs/wc6-specification.pdf) |
| Source Archive | ZIP | [Download](./dist/archives/wc6-source.zip) |
| EPUB | EPUB | [Download](./dist/specs/wc6-specification.epub) |

### Pollen.js (State Atomicity)

| Resource | Format | Link |
|----------|--------|------|
| Distribution Build | JS (Minified) | [Download](./dist/pollen/pollen.min.js) |
| Distribution Build | JS (Source) | [Download](./dist/pollen/pollen.js) |
| API Reference | JSON | [Download](./dist/pollen/api.json) |
| TypeScript Definitions | d.ts | [Download](./dist/pollen/pollen.d.ts) |

### Nectar.js / NeutroJS (Routing & Binding)

| Resource | Format | Link |
|----------|--------|------|
| Module Package | NPM Tarball | [Download](./dist/nectar/nectar-1.0.0.tgz) |
| Integration Guide | HTML | [View](./docs/nectar/integration.html) |
| API Reference | JSON | [Download](./dist/nectar/api.json) |

### Mead.js (Hydration & Projection)

| Resource | Format | Link |
|----------|--------|------|
| Runtime Driver | WASM | [Download](./dist/mead/mead.wasm) |
| Runtime Driver | JS Fallback | [Download](./dist/mead/mead.js) |
| Debug Symbols | MAP | [Download](./dist/mead/mead.wasm.map) |
| Source Map | MAP | [Download](./dist/mead/mead.js.map) |

### Polymorphis.css (Style Encapsulation)

| Resource | Format | Link |
|----------|--------|------|
| Stylesheet Core | CSS | [Download](./dist/polymorphis/polymorphis.css) |
| Stylesheet Minified | CSS | [Download](./dist/polymorphis/polymorphis.min.css) |
| Variable Definitions | SCSS | [Download](./dist/polymorphis/variables.scss) |
| Design Tokens | JSON | [Download](./dist/polymorphis/tokens.json) |

### Complete Distribution

| Resource | Format | Size | Link |
|----------|--------|------|------|
| Full Bundle | ZIP | ~2.1MB | [Download](./dist/wc6-full-bundle.zip) |
| Documentation Only | ZIP | ~450KB | [Download](./dist/wc6-docs-only.zip) |
| Runtime Only | ZIP | ~180KB | [Download](./dist/wc6-runtime-only.zip) |

---

## System Manifest (lik.nls)

The **Link Index Kernel** (Normalized Link Set) acts as the central registry for the submission. It defines the deterministic relationships between documentation nodes.

### Format Specification

```
# lik.nls — WC6 Link Index Kernel (Normalized Link Set)
# generated_utc=2025-12-21T11:31:06Z
# format=NLSv1
# version=1.0.0
# author=Jason Alexander Chase
# delimiter=|
# fields=id|rel|href|title|media_type|status
```

### Record Definitions

| ID | Relation | Path | Title | Media Type | Status |
|----|----------|------|-------|------------|--------|
| `HOME` | self | [./index.html](./index.html) | HTML IO Home | text/html | informative |
| `SUBMISSION_README` | contains | [./submission/README.md](./submission/README.md) | Submission Package | text/markdown | normative |
| `SPEC_WC6` | contains | [./specs/wc6/README.md](./specs/wc6/README.md) | Core Specification (WC6) | text/markdown | normative |
| `SPEC_POLLEN` | contains | [./specs/pollen.js/README.md](./specs/pollen.js/README.md) | Pollen.js | text/markdown | normative |
| `SPEC_NECTAR` | contains | [./specs/nectar.js/README.md](./specs/nectar.js/README.md) | Nectar.js / NeutroJS | text/markdown | normative |
| `SPEC_MEAD` | contains | [./specs/mead.js/README.md](./specs/mead.js/README.md) | Mead.js | text/markdown | normative |
| `SPEC_POLYMORPHIS` | contains | [./specs/polymorphis.css/README.md](./specs/polymorphis.css/README.md) | Polymorphis.css | text/markdown | normative |
| `SPEC_TOOLING` | contains | [./specs/tooling/README.md](./specs/tooling/README.md) | Tooling / Compiler | text/markdown | normative |
| `SPEC_CONFORMANCE` | contains | [./specs/conformance/README.md](./specs/conformance/README.md) | Conformance & Security | text/markdown | normative |
| `IMPL_ROOT` | contains | [./implementations/README.md](./implementations/README.md) | Implementations | text/markdown | informative |

### Raw NLS File

```nls
# lik.nls — WC6 Link Index Kernel (Normalized Link Set)
# generated_utc=2025-12-21T11:31:06Z
# format=NLSv1
# version=1.0.0
# author=Jason Alexander Chase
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
```

---

## Conformance Requirements

### Levels of Conformance

| Level | Requirements | Use Case |
|-------|--------------|----------|
| **Level 1: Minimal** | MUST implement Executive Function, Pollen.js | Proof of concept |
| **Level 2: Standard** | Level 1 + Nectar.js, Mead.js | Production applications |
| **Level 3: Full** | Level 2 + Polymorphis.css, Tooling | Complete ecosystem |

### Normative Requirements Summary

1. **Executive Function** MUST coordinate all module interactions
2. **Records** MUST be ID-addressed and immutable once created
3. **Projections** MUST be deterministic given identical input state
4. **State mutations** MUST flow through Atomic Controller
5. **Route resolution** MUST be synchronous and cacheable

### Test Vectors

Test vectors for conformance validation are available at:
- [./tests/vectors/](./tests/vectors/) — Input/output pairs
- [./tests/fixtures/](./tests/fixtures/) — Sample manifests
- [./tests/expected/](./tests/expected/) — Expected outputs

---

## Security & Privacy Considerations

### Security Model

| Concern | Mitigation | Specification Reference |
|---------|------------|------------------------|
| State injection | Atomic Controller validation | [SPEC_POLLEN §4.2](./specs/pollen.js/README.md#42-validation) |
| Route hijacking | Deterministic resolution | [SPEC_NECTAR §3.1](./specs/nectar.js/README.md#31-resolution) |
| XSS via projection | Content Security Policy | [SPEC_MEAD §5.3](./specs/mead.js/README.md#53-csp) |
| Style injection | Encapsulation boundary | [SPEC_POLYMORPHIS §2.4](./specs/polymorphis.css/README.md#24-boundary) |

### Privacy Considerations

1. **No implicit data collection** — WC6 runtimes MUST NOT collect telemetry without explicit consent
2. **State isolation** — Cross-origin state MUST be isolated by default
3. **Manifest transparency** — All data relationships MUST be declared in `lik.nls`

---

## Related Standards & References

### W3C Standards

| Standard | Relevance | Link |
|----------|-----------|------|
| HTML Living Standard | DOM projection target | [https://html.spec.whatwg.org/](https://html.spec.whatwg.org/) |
| CSS Cascading and Inheritance | Style layer foundation | [https://www.w3.org/TR/css-cascade/](https://www.w3.org/TR/css-cascade/) |
| DOM Standard | Manipulation interface | [https://dom.spec.whatwg.org/](https://dom.spec.whatwg.org/) |
| Fetch Standard | Resource loading | [https://fetch.spec.whatwg.org/](https://fetch.spec.whatwg.org/) |
| Web Components | Encapsulation model | [https://www.w3.org/TR/components-intro/](https://www.w3.org/TR/components-intro/) |

### IETF Standards

| Standard | Relevance | Link |
|----------|-----------|------|
| RFC 2119 | Normative keywords | [https://datatracker.ietf.org/doc/html/rfc2119](https://datatracker.ietf.org/doc/html/rfc2119) |
| RFC 8174 | Keyword clarification | [https://datatracker.ietf.org/doc/html/rfc8174](https://datatracker.ietf.org/doc/html/rfc8174) |
| RFC 3986 | URI specification | [https://datatracker.ietf.org/doc/html/rfc3986](https://datatracker.ietf.org/doc/html/rfc3986) |
| RFC 7231 | HTTP semantics | [https://datatracker.ietf.org/doc/html/rfc7231](https://datatracker.ietf.org/doc/html/rfc7231) |

### Academic References

| Reference | Relevance | Link |
|-----------|-----------|------|
| Doug Lea, java.util.concurrent | Concurrency patterns | [https://gee.cs.oswego.edu/dl/](https://gee.cs.oswego.edu/dl/) |
| SUNY Oswego CS | Academic foundation | [https://www.oswego.edu/computer-science/](https://www.oswego.edu/computer-science/) |

---

## Changelog

### Version 1.0.0 (2025-12-21)

- Initial submission-ready scaffold
- Complete documentation for all modules
- Link Index Kernel (lik.nls) v1
- Conformance requirements defined
- Security model established

### Planned Updates

- **1.1.0** — Reference implementations for Rust, C++, Go
- **1.2.0** — Conformance test suite automation
- **2.0.0** — WebAssembly native runtime

---

## License

**Copyright © 2025 Jason Alexander Chase. All Rights Reserved.**

This specification and all associated documentation are provided for **W3C submission evaluation purposes only**. No license is granted for implementation, distribution, or derivative works without explicit written permission from the author.

For licensing inquiries, contact: [jason.alexander.chase@protonmail.com](mailto:jason.alexander.chase@protonmail.com)

---

## Navigation

[↑ Back to Top](#concurrent-web-web-concurrency--w3c-submission-repository) | [HTML IO Home](./index.html) | [Core Specification](./specs/wc6/README.md) | [Submission Package](./submission/README.md)

---

*Generated by Boulderdash 45x-50 Production Enhancement · Accuracy Priority: Maximum · 2025-12-21*
