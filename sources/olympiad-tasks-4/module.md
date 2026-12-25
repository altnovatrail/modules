# Olympiad Maths, grade 4: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-4`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the fourth year of school, about nine or ten, who likes puzzles, and an adult who
  solves beside the child.
- The child reads a paragraph alone, and knows all that grade 3 knows: the times tables, sharing with
  something left over, centimetres, metres and kilometres, grams, kilograms and litres, a clock to the
  minute, the days of each month, tables, bars and plans. New in this grade: numbers to 10 000 in the
  head or in a column; multiplying and dividing by a number of one digit, and by whole tens, hundreds
  and thousands; the area of a rectangle as its length times its width; seconds, 60 to a minute; a leap
  year; any one part of a whole in words, and several such parts ("a fifth", "three quarters"); a way
  told for each unit of time ("20 metres each second").
- The child does not yet know percentages, decimals, numbers below zero, letters that stand for
  numbers in an equation, a part written with a line or added to another, the word ratio, a mean,
  dividing by a number of two digits that is not whole tens, factors, primes and the largest common
  divisor by name, the pigeonhole principle, or a proof by colouring or by an invariant in those words.
- An olympiad task of grade 4 asks for one or two ideas beyond the sum — the step of two parts undone,
  the odd and the even that never change, the three circles from the middle, the heap kept aside, the
  sum of all the numbers against the sums of the lines — and is solved on the sheet in two to five
  steps, with bars, a table, a tree or a list the child draws.

## What it holds
- The module is `modules/olympiad-tasks-4/`: the manifest, the skill graph, the trap catalog and
  the technique catalog, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-4` writes from the tasks found good; and the lessons with their
  classes, `classes.yaml`, and their tasks on a widget, `tasks/<topic>-<kind>-*.yaml`, each the twin
  of a task of the pool, written by hand. Their Russian is `translations/ru/` beside this file, which
  the build copies into the module. Grade 4 has no reading list.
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
  `just tasks techniques olympiad-tasks-4`.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them; within a tier the topics stand
in the order their pools are written.

- **Foundations**, needing no other topic: digits, Digits of a number; patterns, Rows that grow;
  compare-groups, How many times as many; lengths, Lengths and perimeter; cutting, Cuts and pieces;
  area, Area; equal-groups, Groups and the price of one; mirror-and-turn, Mirrors, folds and turns;
  views, Cubes, views and paint; paths, Routes and one stroke; attributes, Signs and three circles.
- **Rules**, needing a foundation: number-puzzles, Number figures; ordering, Order and who has
  what; shape-sums, Shapes for numbers; fractions, Parts of a whole; working-backwards, Back from the
  end; ratio-sharing, Sharing in parts; rows-and-columns, Rows, columns and magic squares; calendar,
  The calendar; ages, Ages; clocks, Clocks; posts-and-gaps, Posts and gaps; nets, Nets and cubes;
  matchsticks, Matchsticks.
- **Hard problems**, needing a rule: enumeration, How many ways; divisibility, Divisibility;
  remainders, Remainders and cycles; legs-and-ears, Two kinds together; motion, Moving and working
  together; missing-digits, Missing digits and letters; coins, Coins: how many ways; true-and-false,
  True and false; alternation, Taking turns and what can be; weighings, Weighings; pouring, Pouring
  and river crossings; games, Games with moves.

Four topics of grade 3 have no topic of their own here. Its pieces go on inside cutting, its rules
inside working-backwards, and its who-has-what inside ordering; its sure-to-get waits for grade 5. The
ages of its compare-groups are a topic here, ages.

The shares of pictures of the topics' headers come to about 66 % over equal pools, above the course's
55 % for grade 4 even where every topic keeps to the low end of its spread.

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
