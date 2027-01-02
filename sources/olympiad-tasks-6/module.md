# Olympiad Maths, grade 6: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-6`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the sixth year of school, about eleven or twelve, who likes puzzles, and an adult who
  solves beside the child.
- The child reads a page alone, and knows all that grade 5 teaches and school adds: the four
  operations with whole numbers of any size, parts written with a line and added, percents, ratios,
  primes, factors and remainders, the mean, a letter in place of a number in an equality, areas and
  volumes in squares and cubes, an angle in degrees, a power as a product of equal factors. New in
  this grade, each in a topic of its own: a decimal; a number below zero; π and the circle; a point by
  its two numbers, and a graph; a chance as a number.
- Another topic uses one of these five only where its prerequisites hold that topic, or where the
  statement says it in one sentence and the key step does not rest on it.
- The child is never taken to know a theorem or a method by its name: an invariant, a proof by
  colouring, a graph, similar triangles, Pythagoras, a factorial, modulo. The step itself is what the
  topic teaches, and the statement speaks of things.
- An olympiad task of grade 6 asks for a step nobody has shown — a mirror laid by the child, a sum
  that stays whatever is done, one letter in place of a long block, the same thing counted in two ways —
  and then is short. Where the answer is that something cannot be, the child finds the reason too.

## What it holds
- The module is `modules/olympiad-tasks-6/`: the manifest, the skill graph, the trap catalog and
  the technique catalog, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-6` writes from the tasks found good; and the lessons with their
  classes, `classes.yaml`, and their tasks on a widget, each the twin of a task of the pool, written
  by hand. Their Russian is `translations/ru/` beside this file, which the build copies into the
  module. Grade 6 has no reading list.
- A skill for each topic, by the topic's ID, and no link to another grade: the modules' skills are
  apart, and a learner's progress in one never moves to another. A topic that carries a topic of
  grade 5 on keeps its ID and teaches the next step.
- A topic's idea is `topics/<topic>.md`: the header — title, prerequisites, `types`, kinds of picture,
  share of pictures, solvers, questions, `read_off`, `limits`, `told` — and what the child can, what
  makes a task harder, five examples, the mistakes, the ways, how to explain it, the pictures, the
  questions and what is not allowed. The skill graph and the headers hold the same titles and
  prerequisites.
- `types` names the topic's five types of task, each by its key step, in the order of the idea's
  examples, from difficulty 1 to 5. A task names its type in `type`, and is of that type only where
  the key step is needed: where a shorter way goes round the step, it is no task of the type. `plan`,
  where the header has one, gives the types of each difficulty in the order of their numbers.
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
  `just tasks techniques olympiad-tasks-6`.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them; within a tier the topics stand
in the order their pools are written.

- **Foundations**, needing no other topic: digits, Digits and their weight; primes-and-factors,
  Prime factors at work; remainders, Remainders tell; clever-counting, Never the long way;
  below-zero, Both sides of zero; angles, Angle hunt; area, The area that stays; true-and-false,
  Knights and liars; weighings, Clever tests; pouring, Buckets, glasses, crossings; paths, Dots and
  lines; enumeration, Choose or arrange?; name-the-unknown, Name it with a letter; motion, On the
  road!.
- **Rules**, needing a foundation: into-a-product, The hidden rectangle; whole-only, Whole numbers
  only; number-puzzles, Numbers in cells; isosceles, Equal sides, equal angles; right-triangle, The
  right triangle; area-ratios, How many times larger?; symmetry, Mirrors and turns; coordinates, A
  point and its two numbers; colourings, Colour it and prove it; impossible, It cannot be!;
  who-knows-what, Who knows what; where-to-start, Where to start counting?; count-in-groups, Count
  in groups; figure-counting, How many figures?; chance, What is the chance?; sure-to-get, Sure to
  be found; averages, Around the middle; percents, Percent of what?; chases, Chases and meetings;
  work-rate, Work and supply.
- **Hard problems**, needing a rule: decimals, Secrets of the point; circles, Round parts cancel;
  wheels, Wheels and traces; views, Secrets of the cube; invariants, What never changes; games, Who
  will win?.

Seventeen topics go on from a topic of grade 5 with the same ID; the others are new. What grade 5 asked
in a topic that has no namesake here — lengths, cutting, attributes, fractions, ordering, ratios,
divisibility, powers, hidden digits, tournaments and the rest — is used here as known, and no task asks
for it alone.

Each topic's idea sets its share of pictures. The shares of the headers come to about 48 % over equal
pools, above the 40 % of this grade, so that a topic may keep to the low end of its spread and the
grade still holds its share.

## How many tasks
- 30 tasks a topic, 1200 in all: 5 reference tasks and a pool of 25. Each of the topic's five types has
  six of them, one of the six a reference task, at three difficulties or more.
- The reference tasks, `topics/<topic>.reference.json`, are one of each difficulty from 1 to 5 and one
  of each type, written from the idea's examples in the agent's own words. They set the style, they
  enter the module, and the duplicates gate keeps the other tasks from copying them.
- The pool, `topics/<topic>.tasks.json`, has 3 tasks of difficulty 1, 7 of 2, 8 of 3, 5 of 4 and 2 of
  5; with the reference tasks a topic has 4, 8, 9, 6 and 3.
- An ID is the topic, a number of two digits and a few words: `remainders-07-lamps-in-the-park`. The
  numbers go up with the difficulty, from 01 to 30, and within one difficulty the types take turns: no
  type stands twice in a row. The app gives tasks of one difficulty in the order of their IDs, so a
  child meets no key step twice running. Gate G18 holds all of this.
- A task that is dropped is written anew with its number and its type and a new name, so that a topic
  keeps its 30.

## The verdict
- The author reads no sample before the release. An agent that did not write a task solves it blind,
  another reads it as the child sees it — the picture, the key, the words of each trap, the
  solution, and the reason of each option where the options give one — and the session that leads the
  work gives the verdict. The author then walks the grade in the app.
- A verdict is `good`, `fix` with a note, or `drop`, in `review/<topic>.json`, on the task's text by
  its digest. Only a good task on its present text enters the module; a fixed task waits for a new
  verdict; a dropped one leaves the source and its ID is retired, `retired.json`.
- A topic whose tasks fail more than about a third of the time has its idea mended first.
