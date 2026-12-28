# Olympiad Maths, grade 5: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-5`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the fifth year of school, about ten or eleven, who likes puzzles, and an adult who solves
  beside the child.
- The child reads a page alone, and knows all that grade 4 knows: the four operations in columns, the
  area of a rectangle, seconds, leap years, several parts of a whole in words, a way told for each unit
  of time. New in this grade: numbers to a million in a text; multiplying and dividing by a number of
  two digits; a part written with a line, `3/4`, a part of an amount, the whole from its part, and two
  parts of ONE whole added; percents as hundredths, `20 %`, where every step is a whole number; a
  ratio, `3 : 5`; a letter in place of a digit or of a number in an equality; the mean; a prime number,
  a factor, a divisor, a multiple, a remainder, by these names; the area of a triangle as half of a
  rectangle; the volume of a box by its layers; tonnes, square and cubic centimetres; a part of a job
  done in an hour.
- The child does not yet know decimals, numbers below zero, adding parts of unlike names by a rule,
  equations solved by moving terms, powers written with a small number, factorials, coordinates, angles
  in degrees, probability, or a proof by colouring or by an invariant in those words. All of these are
  grade 6's.
- An olympiad task of grade 5 asks for two ideas joined, one of them new — a bound and an example that
  reaches it, the choices of the places multiplied, the things shared evenly and one more, the rests in
  place of the numbers, all the points of a tournament counted at once — and is solved on the sheet in
  three to six steps, with bars, a table, a tree of factors or a list the child draws.

## What it holds
- The module is `modules/olympiad-tasks-5/`: the manifest, the skill graph, the trap catalog and
  the technique catalog, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-5` writes from the tasks found good; and the lessons with their
  classes, `classes.yaml`, and their tasks on a widget, `tasks/<topic>-<kind>-*.yaml`, each the twin
  of a task of the pool, written by hand. Their Russian is `translations/ru/` beside this file, which
  the build copies into the module. Grade 5 has no reading list.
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
  `skills` the topics of its line in `mistakes.md`. The lessons use them too, so their words fit every
  task and lesson that names them. G1 holds each wrong option to the traps its idea lists: a mistake
  the topic's children really make goes into the idea and the catalogue first. A task names only their
  IDs. The pictures of the techniques are drawn from `techniques.json` by
  `just tasks techniques olympiad-tasks-5`.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them; within a tier the topics stand
in the order their pools are written.

- **Foundations**, needing no other topic: digits, Digits of a number; patterns, Rows and figures that
  grow; compare-groups, More, fewer, the same; lengths, Lengths and perimeters; area, Area; cutting,
  Cutting and covering; views, Cubes: views, nets, paint; attributes, Circles that overlap; averages,
  The mean; fractions, Parts, and a part of the rest; paths, Dots and lines.
- **Rules**, needing a foundation: number-puzzles, Number figures; ordering, Tables of clues;
  shape-sums, Equalities of shapes and letters; ratio-sharing, Ratios; divisibility, Tests of
  divisibility; primes-and-factors, Primes and factors; remainders, Remainders; excess-deficit, Too
  many, too few; figure-counting, How many figures; volume, Volume; clever-counting, Clever counting;
  clocks, Clocks; percents, Percents.
- **Hard problems**, needing a rule: enumeration, How many ways; gcd-lcm, Common divisors and
  multiples; squares-and-powers, Squares and powers; missing-digits, Missing digits and letters;
  largest-smallest, The largest and the smallest; sure-to-get, Sure to get; motion, Towards and after;
  work-rate, Working together; true-and-false, Knights and liars; alternation, Odd, even and what can
  be; weighings, Weighings; tournaments, Tournaments.

Some topics of grade 4 go on inside a topic here that has another name or a wider one: its equal-groups
and ages inside compare-groups, its nets inside views, its working-backwards inside fractions, its
rows-and-columns inside number-puzzles, its calendar inside remainders, its coins inside enumeration,
and its legs-and-ears inside excess-deficit. Five have none and are asked no more: mirror-and-turn,
posts-and-gaps, matchsticks, pouring and games. Grade 3's sure-to-get and grade 2's figure-counting go
on here after a grade without them.

The shares of pictures of the topics' headers come to 50 % over equal pools, above the 45 % of this
grade, so that a topic may keep to the low end of its spread and the grade still holds its share.

## How many tasks
- 26 tasks a topic, 936 in all: 5 reference tasks and a pool of 21.
- The reference tasks, `topics/<topic>.reference.json`, are one of each difficulty from 1 to 5,
  written from the idea's examples in the agent's own words. They set the style, they enter the
  module, and the duplicates gate keeps the other tasks from copying them.
- The pool, `topics/<topic>.tasks.json`, has 3 tasks of difficulty 1, 6 of 2, 7 of 3, 4 of 4 and 1 of
  5. A task that is dropped is written anew, so that a topic keeps its 26.

## The verdict
- The author reads no sample before the release. An agent that did not write a task solves it blind,
  another reads it as the child sees it — the picture, the key, the words of each trap, the
  solution — and the session that leads the work gives the verdict. The author then walks the grade in
  the app.
- A verdict is `good`, `fix` with a note, or `drop`, in `review/<topic>.json`, on the task's text by
  its digest. Only a good task on its present text enters the module; a fixed task waits for a new
  verdict; a dropped one leaves the source and its ID is retired, `retired.json`.
- A topic whose tasks fail more than about a third of the time has its idea mended first.
