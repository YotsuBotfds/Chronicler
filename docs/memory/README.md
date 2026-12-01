# Chronicler durable context

Index of existing context. Each file stays where it is; this page only says when
to read it. [docs/README.md](../README.md) is the full documentation map.

## Read when

- [RECOVERY.md](../RECOVERY.md) — before changing code: current source identity,
  safe restoration and open gates.
- [DEVELOPMENT.md](../DEVELOPMENT.md) — setting up, choosing a test lane, building
  the native extension or running a gate.
- [CONTINUATION.md](../CONTINUATION.md) — starting or handing off work: current
  state on top, dated handoffs below.
- [phase-6-progress.md](../superpowers/progress/phase-6-progress.md) — checking
  milestone status (newest first).
- [connected-world-rework-report.md](../superpowers/progress/connected-world-rework-report.md)
  — touching Connected World rework results, harms or limits.
- [local-simulate-view-resume.md](../local-simulate-view-resume.md) — running a
  simulation, opening it in the viewer, or resuming exactly.
- `docs/superpowers/plans/` — picking up a planned feature; plans are dated.
- `docs/integration/` — changing a simulation system; one reference per system,
  linked from code comments by path, so keep names stable.
- `docs/governance/` — touching detached governance/session kernels.

## Gotchas

- Dated records are evidence, not instructions; they describe the source and
  platform they tested. (`docs/README.md`; verified 2026-12-01)
- Held seeds 4101–4106 and 4201–4206 are recorded as used once; do not rerun
  them as fresh. (`docs/CONTINUATION.md`; verified 2026-12-01)
