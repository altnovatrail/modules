# Olympiad tasks, grade 1: the module

For the agents that write, check and mend the tasks of `novatrail/olympiad-tasks-1`, and for the
author. The rules of the whole course are `../olympiad-tasks/course.md`; the guard rails of this
grade are `rules.md` beside this file; the thresholds of its gates are `gates.json`.

## Who it is for
- A child in the first year of school, about six or seven, who likes puzzles, and an adult who
  solves beside the child.
- The child reads short sentences alone, counts to 20, and adds and takes away within 20. The child
  does not yet multiply or divide, tell minutes on a clock but o'clock and half past, name the months
  in order, or read a long text.
- An olympiad task of grade 1 asks for one idea beyond counting — read the lower pan, count the
  gaps, think of the unluckiest way — and is solved on the sheet in a few steps.

## What it holds
- The module is `modules/olympiad-tasks-1/`: the manifest, the skill graph, the trap catalog, the
  technique catalog and the solving steps, written by hand; `tasks/` and `media/pictures/`, which
  `just tasks build olympiad-tasks-1` writes from the tasks the author found good; the lessons,
  written by hand once the pools are steady.
- A skill for each topic, by the topic's ID. Its idea is `topics/<topic>.md`: the header — title,
  prerequisites, kinds of picture, share of pictures, solvers, questions, `read_off`, `limits`,
  `told` — and what the
  child can, what makes a task harder, five examples, the mistakes, the ways, how to explain it,
  the pictures and what is not allowed. The skill graph takes the titles and the prerequisites from
  the headers, and the two are kept the same.
- `read_off` names the questions whose answer the child reads off the picture, where reading
  it is the skill: G4 lets their key stand in the picture's words, and G13 holds them to a quarter
  of the topic's tasks. A question stands by its name when every task that asks it is read off, as
  `read-time` of clocks. Where the idea makes only some of them read-off, it stands with its
  condition: `read_off: [{how-many: alt-counts-key}]` makes a task of `how-many` read-off only where
  the picture's words count the thing asked by the key — "a tree: 9 apples and 3 birds" for how many
  apples, so `how-many` of one kind in one group —, and not where the key is a sum of kinds or
  groups that the words never say. `alt-counts-key` is the one condition the gates know so far; a
  new one is a change of the gates, `tools/tasks/gates/idea.ts`.
- `limits` gives the gates, G15, the numbers "Not allowed" bounds in words: a mapping of each
  measure to the most it may be, `{cubes-in-building: 10}`, or to `{most, from, until}` within those
  difficulties, `{repeat-frames: {most: 0, until: 4}}` — no repeat frame below difficulty 5. A
  measure is code, `tools/tasks/gates/limits.ts`, which says what each counts; `asks:` and a
  question of the topic counts 1 where a task asks that question, so `{asks:move-one: {most: 0,
  until: 3}}` keeps that question to difficulties 4 and 5. `told` lists the rules the ladder tells
  in the statement only up to a difficulty, each a regular expression of the rule's words and the
  highest difficulty that may tell it: `[{says: '\bshares?\b.*\bsticks?\b', until: 2}]`. The words
  of the idea stay what the writer reads; the header holds the same limits for the gates, and the
  two are kept the same.
- The mistakes of every topic are one catalogue, `mistakes.md`, and the ways one, `ways.md`; the
  module's `traps.yaml` and `techniques.yaml` carry the same IDs in the module's own words, a trap's
  `skills` the topics of its line in `mistakes.md`. A topic's idea lists in its section Mistakes the
  traps its tasks may use, and G1 holds each wrong option to them: a mistake the topic's children
  really make goes into the idea and the catalogue first. A task names only their IDs.

## The topics, by tier
The tiers come from the prerequisites, as the format computes them.

- **Foundations**, needing no other topic: count-objects, Counting in a picture; balance, Which is
  heavier; patterns, What comes next; pieces, Which piece fits; paths, Mazes, paths and commands;
  attributes, Find it by its signs; positions, Left, right, above, below; views, Seen from above,
  from behind; rules, Follow the rule; cutting, Cut into parts.
- **Rules**, needing a foundation: compare-groups, More, fewer, the same; posts-and-gaps, Posts and
  gaps; shape-sums, Shapes stand for numbers; number-puzzles, Pyramids, magic figures, targets;
  ordering, Who is first, who is taller; clocks, Clock times; calendar, Days of the week;
  figure-counting, How many triangles or squares; mirror-and-turn, Mirrors, folds and turns;
  dominoes, Dominoes and dots; cubes-and-dice, Cubes and dice; who-has-what, Who has what;
  legs-and-ears, Legs, ears and wheels.
- **Hard problems**, needing a rule: coins, Paying with coins; enumeration, How many ways;
  alternation, Taking turns; sure-to-get, Sure to get; matchsticks, Matchstick shapes; ciphers,
  Secret codes; rows-and-columns, Rows and columns.

The shares of pictures of the topics' headers come to about 90 % over equal pools, above the
course's 85 % for grade 1.

## How many tasks
- About 20 tasks a topic, some 600 in all, each difficulty from 1 to 5 present in a topic,
  most of them at 2 and 3.
- First three to five reference tasks a topic, `topics/<topic>.reference.json`, written from the
  idea's examples in the agent's own words. The author reads them first: they set the style, they
  enter the module, and the duplicates gate keeps the other tasks from copying them.
- Then the topic's tasks, `topics/<topic>.tasks.json`, a few more than the pool needs, since some
  will not pass.

## The author's verdict
- The author reads every task on the review page: what the child sees, the key, the words of each
  trap, the solution and its picture, what the solver read, and the gates' notes.
- A verdict is `good`, `fix` with a note, or `drop`, in `review/<topic>.json`, on the task's text by
  its digest. Only a good task on its present text enters the module; a fixed task waits for a new
  verdict; a dropped one leaves the source and its ID is retired, `retired.json`.
- A topic whose tasks fail more than about a third of the time has its idea mended first.
