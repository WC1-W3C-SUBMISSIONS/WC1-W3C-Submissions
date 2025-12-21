# Nectar.js / NeutroJS — Specification (Transformation + Executive Function)

**Home:** ../../README.md · **Specs Index:** ../README.md · **HTML IO:** ../../index.html

## Role (Normative)

**Nectar.js (NeutroJS)** defines the transformation and control plane. It hosts:

- **Executive Function** (single entry/exit for runtime)
- **Atomic Controller** (admission/commit/termination, cancellation, scheduling integrity)

Nectar admits manifests and tasks, schedules execution deterministically, enforces policies, and commits outputs atomically.

## Conceptual Alignment (Non-normative explanatory note)

Nectar maps concurrency patterns (explicit states, executors, atomic admission, cancellation, completion) to the web substrate. This is a translation to browser execution constraints; the normative definition is WC6 semantics, not a dependency on any external library.

## Types & Classes (Normative)

- **Executor** — owns execution loop; mediates schedule and runnable tasks. constructor(manifest); submit(task); shutdown(); awaitQuiescence();
- **AtomicController** — validates IDs; atomic admit/commit; enforces termination policy. admit(record|task); commit(patch); terminate(reason); snapshot();
- **Task** — unit of work; produces patches; explicit state machine. run(ctx); cancel(reason); toRecord();
- **Schedule** — policy + concurrency limits. enqueue(taskId); dequeue(); next();

## Public API (Normative)

- **Nectar.bootstrap(manifest)** → runtime handle
- **Nectar.admit(manifestOrPatch)** → validates/admit atomically
- **Nectar.dispatch(eventRecord)** → event → task; enqueue
- **runtime.run()** → READY→RUNNING; begins scheduling
- **runtime.halt(reason)** → HALTED; cancels runnable/running tasks
- **runtime.snapshot()** → deterministic snapshot record for audit/replay

## Admission / Commit Rules (Normative)

- Admission MUST validate schema, ID format, uniqueness, and reference integrity.
- Commit MUST be atomic (all patches apply or none; on failure emit failure record).
- Cancellation MUST be monotonic: once CANCELLED, MUST NOT re-enter RUNNABLE.
- Scheduling MUST respect maxConcurrency and MUST be deterministic under equal queues/time slices.
- Termination MUST be enforceable: invalid ID, schema violation, forbidden side-effect MUST force HALTED and emit termination record.

## Links

- WC6 Core: ../wc6/README.md
- Pollen.js: ../pollen.js/README.md
- Mead.js: ../mead.js/README.md
- Tooling/Compiler: ../tooling/README.md
- Conformance: ../conformance/README.md
