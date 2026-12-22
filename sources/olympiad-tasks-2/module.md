# Olympiad Maths, grade 2: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-2`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the second year of school, about seven or eight, who likes puzzles, and an adult who
  solves beside the child.
- The child reads a few sentences alone and counts, adds and takes away within 100, by tens and ones,
  with and without crossing a ten. The child counts on in twos, threes, fives and tens, doubles and
  halves a number up to 20 and a whole number of tens, and knows a half and a quarter of a shape. The
  child measures in centimetres and metres, reads a clock to five minutes, names the days of the
  week and the months in order, and reads a short table or a row of bars.
- The child does not yet know the times tables as facts or the signs × and ÷ — a task says "3 bags of
  5" and the child adds 5 three times —, numbers above 100, fractions other than a half and a quarter,
  minutes that are not a multiple of five, grams, kilograms and litres, leap years, or money with
  pence.
- An olympiad task of grade 2 asks for one idea beyond the sum — read a balance through a swap, count
  the gaps, go back from the end, try the unluckiest case, tell which clue decides — and is solved on
  the sheet in a few steps, some of them sums within 100.

## What it holds
- The module is `modules/olympiad-tasks-2/`: the manifest, the skill graph, the trap catalog, the
  technique catalog and the solving steps, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-2` writes from the tasks the author found good; the memo, and the
  lessons with their classes, `classes.yaml`, and their tasks on a widget, `tasks/<topic>-<kind>-*.yaml`,
  each the twin of a task of the pool, written by hand. Their Russian is `translations/ru/` beside this
  file, which the build copies into the module. Grade 2 has no reading list.
- A skill for each topic, by the topic's ID. A topic that carries a topic of grade 1 on keeps its ID:
  the two modules' skills are apart, and a learner's progress in one never moves to the other. Its idea
  is `topics/<topic>.md`: the header — title, prerequisites, kinds of picture, share of pictures,
  solvers, questions, `read_off`, `limits`, `told` — and what the child can, what makes a task harder,
  five examples, the mistakes, the ways, how to explain it, the pictures, the questions and what is
  not allowed. The skill graph takes the titles and the prerequisites from the headers, and the two
  are kept the same.
- `read_off` names the questions whose answer the child reads off the picture, where reading it is
  the skill: G4 lets their key stand in the picture's words, and G13 holds them to a quarter of the
  topic's tasks. A question stands by its name when every task that asks it is read off, as
  `read-time` of clocks; with its condition, `read_off: [{how-many: alt-counts-key}]`, a task of it is
  read off only where the picture's words count the thing the key counts. `alt-counts-key` is the one
  condition the gates know; a new one is a change of the gates, `tools/tasks/gates/idea.ts`.
- `limits` gives the gates, G15, the numbers "Not allowed" bounds in words: a mapping of each measure
  of `tools/tasks/gates/limits.ts` to the most it may be, `{balances: 3}`, or to `{most, from, until}`
  within those difficulties; `asks:` and a question of the topic counts 1 where a task asks that
  question, so `{asks:how-long: {most: 0, until: 2}}` keeps it to difficulties 3 to 5. `told` lists the
  rules the ladder tells in the statement only up to a difficulty, each a regular expression of the
  rule's words and the highest difficulty that may tell it. The words of the idea stay what the
  writer reads; the header holds the same limits for the gates, and the two are kept the same.
- A topic's solvers and questions are `picture-kit`'s, at the version `package.json` pins. Where an
  idea's section Questions names a solver or a question `picture-kit` does not have yet, that section
  is what `picture-kit` is to build, and no task of the topic is written until it has.
- The mistakes of every topic are one catalogue, `mistakes.md`, and the ways one, `ways.md`; the
  module's `traps.yaml` and `techniques.yaml` carry the same IDs in the module's own words, a trap's
  `skills` the topics of its line in `mistakes.md`. A topic's idea lists in its section Mistakes the
  traps its tasks may use, and G1 holds each wrong option to them: a mistake the topic's children
  really make goes into the idea and the catalogue first. A task names only their IDs. The pictures of
  the techniques are drawn from `techniques.json` by `just tasks techniques olympiad-tasks-2`.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them; within a tier the topics stand
in the order their pools are written.

- **Foundations**, needing no other topic: balance, Balances and swaps; digits, Tens, ones and
  digits; patterns, What comes far along the row; attributes, Sorting by signs; lengths, Lengths, rulers and
  perimeter; figure-counting, Shapes to count; pieces, Pieces that fit; layers, What lies on top;
  mirror-and-turn, Mirrors, folds and turns; views, Cube buildings and views; paths, Mazes, routes and
  arrows.
- **Rules**, needing a foundation: compare-groups, More, fewer, make it equal; equal-groups, Equal
  groups, doubles and halves; ordering, Places, order and swaps; shape-sums, Shapes stand for numbers;
  number-puzzles, Walls, magic and equal sums; rules, Number chains, forwards and back; clocks, Clock
  times and durations; calendar, Dates and days of the week; cutting, Equal parts and squares;
  posts-and-gaps, Posts, gaps and cuts.
- **Hard problems**, needing a rule: coins, Prices, coins and points; legs-and-ears, Heads, legs and
  wheels; who-has-what, Who has what; missing-digits, Missing digits and letter sums; enumeration, How
  many ways; alternation, Even and odd, taking turns; true-and-false, Who tells the truth; ages, How
  old; round, Places round a circle.

The shares of pictures of the topics' headers come to about 74 % over equal pools, above the
course's 70 % for grade 2.

## How many tasks
- About 20 tasks a topic, some 600 in all, each difficulty from 1 to 5 present in a topic, most of
  them at 2 and 3.
- First three to five reference tasks a topic, `topics/<topic>.reference.json`, written from the
  idea's examples in the agent's own words. The author reads them first: they set the style, they
  enter the module, and the duplicates gate keeps the other tasks from copying them.
- Then the topic's tasks, `topics/<topic>.tasks.json`, a few more than the pool needs, since some will
  not pass.

## The author's verdict
- The author reads every task on the review page: what the child sees, the key, the words of each
  trap, the solution and its picture, what the solver read, and the gates' notes.
- A verdict is `good`, `fix` with a note, or `drop`, in `review/<topic>.json`, on the task's text by
  its digest. Only a good task on its present text enters the module; a fixed task waits for a new
  verdict; a dropped one leaves the source and its ID is retired, `retired.json`.
- A topic whose tasks fail more than about a third of the time has its idea mended first.
