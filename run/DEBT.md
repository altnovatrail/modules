# DEBT.md — technical debt of `modules`

Table 4 of [RUN.md](../RUN.md): what was put off on purpose, its risk, when to return.

- Never read whole: take the rows the task and its sections name — `grep -n '^| Д9 ' run/DEBT.md` — and those `grep -n` finds by the paths and parts it changes (RUN.md rule 2).
- A row is what a task leaves open (RUN.md rule 9) and holds only what is open: drop a closed part, delete the row once closed. A closed row's text is in the archive of the epic it closed in.

## Table 4. Technical debt

Numbers are not reused: next — Д23.

| ID | Debt | From | Risk while open | When to return |
|---|---|---|---|---|
| Д12 | Links to the gate of `sim` name its README — R37, architecture 3.2, the comment of `test/gate-inputs.test.mjs` —, which `sim` moved to its `docs/README.md` (R21 spec); row 3.14 of COORDINATION.md spec | T90 | small: the link leads to a README without the call form | the next task that touches the gate, or the move to a new tag of `sim` |
| Д18 | G15's measure `gears-in-chain` joins gears by `next` and belts only: gears that mesh because the layout puts them side by side are not joined, since picture-kit does not export its `trains`. | T124 | small: a chain of more than the idea's gears drawn by layout passes G15; the writers keep to `next`, and the blind solve sees the picture | when picture-kit exports the gears' trains, or a task of gears is written by layout |
| Д19 | The solutions' pictures of `olympiad-tasks-1` — 337 PNG in `media/pictures/*-solution.png` — enter the package, yet no screen shows a task's solution: the platform decided to show none, `app` reads none of `SolvedTask.solution`. They stay: the author reads them on the review page | T116 | small: the package carries pictures no learner sees, a share of its 18 MB of media | when the platform decides to show a solution — to an adult, say —, or the package's size matters |
| Д20 | Four tasks of `pieces` in `olympiad-tasks-1` — `pieces-garden-path-hole`, `pieces-picture-t-gap`, `pieces-play-mat-five-hole`, `pieces-wall-zigzag-hole` — draw their five options as a picture of its own, a tall column under the picture of the statement, up to 1089 px high: on a phone the paper that holds both is scaled so far that their text and details stay about 9 px, where the other tasks reach 16 px. Drawn in a row, the options would make the paper low enough | T450 spec | medium: on a phone a first-grader reads these four tasks with difficulty | the next edit of the topic `pieces`, or a complaint about these tasks on a phone |
| Д21 | A cipher of `olympiad-tasks-1` keeps its code words and letters in Latin capitals in Russian — «слово BUS» —, which the picture and the widget draw: a Russian code word would be a new scene, a new picture and a new proof of its key (R56) | T785 | small: a child of grade 1 who reads Russian decodes Latin letters, which the text names one by one | when a cipher is written for a language of its own, with its scene and its proof |
| Д22 | `translation.gender` of `tools/tasks/wording.ts` is a heuristic: it finds a past tense or a short adjective after «ты», and a past tense alone before «!», and misses a form that gives away the learner's gender elsewhere in a sentence, as «Молодец, всё сделала верно.» | T785 | medium: nobody proofreads a translation, so a gendered form the heuristic misses reaches a child | when a morphological analyser of Russian with an Apache-compatible license can enter `tools/tasks`, or a translation is found with such a form |
