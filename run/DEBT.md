# DEBT.md — technical debt of `modules`

Table 4 of [RUN.md](../RUN.md): what was put off on purpose, its risk, when to return.

- Never read whole: take the rows the task and its sections name — `grep -n '^| Д9 ' run/DEBT.md` — and those `grep -n` finds by the paths and parts it changes (RUN.md rule 2).
- A row is what a task leaves open (RUN.md rule 9) and holds only what is open: drop a closed part, delete the row once closed. A closed row's text is in the archive of the epic it closed in.

## Table 4. Technical debt

Numbers are not reused: next — Д18.

| ID | Debt | From | Risk while open | When to return |
|---|---|---|---|---|
| Д12 | Links to the gate of `sim` name its README — R37, architecture 3.2, the comment of `test/gate-inputs.test.mjs` —, which `sim` moved to its `docs/README.md` (R21 spec); row 3.14 of COORDINATION.md spec | T90 | small: the link leads to a README without the call form | the next task that touches the gate, or the move to a new tag of `sim` |
| Д16 | No program gate checks a task against its idea: the limits of "Not allowed" (cubes in a building, gears in a row, arrows in a repeat frame, the length of a line), a rule the Harder ladder tells only at low difficulty, the topic's own Mistakes for traps, and whether the solution's words agree with its picture. A read-only sweep of AI agents found 42 such problems in the pools of grade 1 | T114 | a task that breaks its idea passes every program gate, and only an agent or the author catches it | the next task that writes tasks of a module from ideas, or grade 2 |
| Д17 | G8 misses a copy of a short MathTrail task (fig-12-d5-1, fig-12-d1-1 and the like): trigrams and counts in order find too little in a statement of a few words, and G11 caught several retellings by eye | T114 | a near copy of a MathTrail task (MIT) passes the program gates | with Д16 |
