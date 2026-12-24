# Olympiad Maths, grade 3: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-3`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the third year of school, about eight or nine, who likes puzzles, and an adult who
  solves beside the child.
- The child reads a short paragraph alone. The child adds and takes away within 1000, in the head or
  in a column, knows the times tables and the signs × and ÷, shares with something left over ("3 each
  and 2 left over"), and knows a half, a third and a quarter of a shape or of an amount. The child
  measures in centimetres, metres and kilometres, in grams and kilograms and in litres, reads a clock
  to the minute, knows how many days each month has, and reads a table, a row of bars and a plan.
- The child does not yet know fractions in general — another part than a half, a third or a quarter,
  two thirds, a part written with a line, parts added —, speed as a formula ("4 metres each minute" is
  a fact the child counts on with; "4 m/min" and distance divided by time are not), numbers below
  zero, decimals, long multiplication and division, brackets, or the area of a shape by a formula.
- An olympiad task of grade 3 asks for one idea beyond the sum — the part of what is left, the shared
  middle, the unluckiest case, the gap that closes, the remainder that decides — and is solved on the
  sheet in two to four steps, with a table, bars or a tree the child draws.

## What it holds
- The module is `modules/olympiad-tasks-3/`: the manifest, the skill graph, the trap catalog and
  the technique catalog, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-3` writes from the tasks found good; the memo, and the lessons
  with their classes, `classes.yaml`, and their tasks on a widget, `tasks/<topic>-<kind>-*.yaml`,
  each the twin of a task of the pool, written by hand. Their Russian is `translations/ru/` beside
  this file, which the build copies into the module. Grade 3 has no reading list.
- A skill for each topic, by the topic's ID. A topic that carries a topic of a lower grade on keeps
  its ID: the modules' skills are apart, and a learner's progress in one never moves to another. Its
  idea is `topics/<topic>.md`: the header — title, prerequisites, kinds of picture, share of
  pictures, solvers, questions, `read_off`, `limits`, `told` — and what the child can, what makes a
  task harder, five examples, the mistakes, the ways, how to explain it, the pictures, the questions
  and what is not allowed. The skill graph and the headers hold the same titles and prerequisites.
- `read_off` names the questions whose answer the child reads off the picture, where reading it is
  the skill: G4 lets their key stand in the picture's words, and G13 holds them to a quarter of the
  topic's tasks. A question stands by its name, or with its condition,
  `read_off: [{how-many: alt-counts-key}]`, read off only where the picture's words count the thing
  the key counts. `alt-counts-key` is the one condition the gates know.
- `limits` gives the gates, G15, the numbers "Not allowed" bounds in words: each measure of
  `tools/tasks/gates/limits.ts` with the most it may be, or `{most, from, until}` within those
  difficulties; `asks:` and a question counts 1 where a task asks it. `told` lists the rules the
  ladder tells in the statement only up to a difficulty, each a regular expression of the rule's words
  and the highest difficulty that may tell it. The header and the words say the same.
- A topic's solvers and questions are `picture-kit`'s, at the version `package.json` pins. Where an
  idea's section Questions names one that `picture-kit` does not have yet, that section is what
  `picture-kit` is to build, and no task of that question is written until it has.
- The mistakes of every topic are one catalogue, `mistakes.md`, and the ways one, `ways.md`; the
  module's `traps.yaml` and `techniques.yaml` carry the same IDs in the module's own words, a trap's
  `skills` the topics of its line in `mistakes.md`. G1 holds each wrong option to the traps its idea
  lists: a mistake the topic's children really make goes into the idea and the catalogue first. A task
  names only their IDs. The pictures of the techniques are drawn from `techniques.json` by
  `just tasks techniques olympiad-tasks-3`.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them; within a tier the topics stand
in the order their pools are written.

- **Foundations**, needing no other topic: equal-groups, Groups, times and sharing; digits, Digits
  of a number; patterns, Rows that grow; attributes, Signs and circles; lengths, Lengths and
  perimeter; area, Area on squares; pieces, Pieces that fit together; mirror-and-turn, Mirrors,
  folds and layers; views, Cube buildings; paths, Routes and commands.
- **Rules**, needing a foundation: nets, Nets and cubes; compare-groups, How many times as many;
  ordering, Order from clues; shape-sums, Balances and shape numbers; number-puzzles, Number
  figures; rules, Rules and the way back; clocks, Clock times; calendar, Dates across months;
  cutting, Cutting into equal parts; fractions, Parts of a whole; matchsticks, Matchsticks;
  posts-and-gaps, Posts and gaps.
- **Hard problems**, needing a rule: remainders, Remainders and cycles; coins, Coins and prices;
  legs-and-ears, Two kinds together; who-has-what, Who has what; missing-digits, Missing digits and
  letters; enumeration, How many ways; true-and-false, True and false; sure-to-get, Sure to get;
  rows-and-columns, Once in every row; motion, Moving and meeting; pouring, Pouring.

Six topics of grade 2 have no topic of their own here and go on inside another: balances in
shape-sums, shapes to count in area and matchsticks, layers in mirror-and-turn, turns and places round
a circle in remainders, ages in compare-groups.

The shares of pictures of the topics' headers come to about 66 % over equal pools, above the course's
55 % for grade 3 even where every topic keeps to the low end of its spread.

## How many tasks
- 21 tasks a topic, 693 in all: 5 reference tasks and a pool of 16.
- The reference tasks, `topics/<topic>.reference.json`, are one of each difficulty from 1 to 5,
  written from the idea's examples in the agent's own words. They set the style, they enter the
  module, and the duplicates gate keeps the other tasks from copying them.
- The pool, `topics/<topic>.tasks.json`, has 2 tasks of difficulty 1, 5 of 2, 5 of 3, 3 of 4 and 1 of
  5. A task that is dropped is written anew, so that a topic keeps its 21.

## The verdict
- The author reads no sample before the release. An agent that did not write a task solves it blind,
  another reads it as the child sees it — the picture, the key, the words of each trap, the
  solution — and the session that leads the work gives the verdict. The author then walks the grade in
  the app.
- A verdict is `good`, `fix` with a note, or `drop`, in `review/<topic>.json`, on the task's text by
  its digest. Only a good task on its present text enters the module; a fixed task waits for a new
  verdict; a dropped one leaves the source and its ID is retired, `retired.json`.
- A topic whose tasks fail more than about a third of the time has its idea mended first.
