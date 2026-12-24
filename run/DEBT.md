# DEBT.md — technical debt of `modules`

Table 4 of [RUN.md](../RUN.md): what was put off on purpose, its risk, when to return.

- Never read whole: take the rows the task and its sections name — `grep -n '^| Д9 ' run/DEBT.md` — and those `grep -n` finds by the paths and parts it changes (RUN.md rule 2).
- A row is what a task leaves open (RUN.md rule 9) and holds only what is open: drop a closed part, delete the row once closed. A closed row's text is in the archive of the epic it closed in.

## Table 4. Technical debt

Numbers are not reused: next — Д25.

| ID | Debt | From | Risk while open | When to return |
|---|---|---|---|---|
| Д19 | The solutions' pictures of `olympiad-tasks-1` — 337 PNG in `media/pictures/*-solution.png` — enter the package, yet no screen shows a task's solution: the platform decided to show none, `app` reads none of `SolvedTask.solution`. They stay: the author reads them on the review page | T116 | small: the package carries pictures no learner sees, a share of its 18 MB of media | when the platform decides to show a solution — to an adult, say —, or the package's size matters |
| Д21 | A cipher of `olympiad-tasks-1` keeps its code words and letters in Latin capitals in Russian — «слово BUS» —, which the picture and the widget draw: a Russian code word would be a new scene, a new picture and a new proof of its key (R56) | T785 | small: a child of grade 1 who reads Russian decodes Latin letters, which the text names one by one | when a cipher is written for a language of its own, with its scene and its proof |
| Д22 | `translation.gender` of `tools/tasks/wording.ts` is a heuristic: it finds a past tense or a short adjective after «ты», and a past tense alone before «!», and misses a form that gives away the learner's gender elsewhere in a sentence, as «Молодец, всё сделала верно.» | T785 | medium: nobody proofreads a translation, so a gendered form the heuristic misses reaches a child | when a morphological analyser of Russian with an Apache-compatible license can enter `tools/tasks`, or a translation is found with such a form |
| Д24 | Thirteen texts that help of `olympiad-tasks-2`, found by a trial of G17's reading on 60 of its 630 tasks, 2 a topic; the rest are not read. Simpler case: `clocks-fence-painting-how-long`, `figure-counting-bands-standing-on-corner`, `number-puzzles-wall-four-rows-middle`, `round-ball-passes-anticlockwise`, `round-puppet-show-cushions`, `cutting-card-strip-ways-in-two`. Leading question: `missing-digits-take-away-tens-hidden`, `missing-digits-birds-fly-off-roof`, `layers-postcards-fourth`. Solution: `equal-groups-sunflower-seeds-half`, `views-gita-draws-behind-and-left`, `paths-leaves-on-the-way`, `ordering-cards-biggest-left-swaps` | T953 | medium: a child stuck on the task is led to a wrong option or given the step; the keys and the verdicts are right; by the sample, one task in five of grades 1 and 2 may have such a text | when grade 2 is next edited: `help_read` true in its `gates.json`, every task read by `help.md`, both languages mended |
