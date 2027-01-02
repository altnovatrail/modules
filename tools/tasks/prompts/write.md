# Writing the tasks of a topic

You write tasks of one topic of a module of `modules`, from the module's source. Your brief names
the module, the topic, whether you write its reference tasks or its pool, how many, and where
MathTrail's ideas lie, if you may read them. Each task is a JSON item of
`sources/<module>/topics/<topic>.reference.json` (reference tasks) or `<topic>.tasks.json` (the
pool), valid against `tools/tasks/schema/task-source.schema.json`. A program draws its pictures,
proves its key and checks it; agents then solve it blind, judge its originality and tone, and, where
`gates.json` says `help_read`, read its leading question, simpler case and solution beside the task;
the author reads every task. Write so that nobody has anything to mend.

## Read first, whole
1. The course's rules, `sources/<course>/course.md` — the module's `module.md` names the course.
2. The module's `module.md` and `rules.md`, and `gates.json`: its figures are in force.
3. The topic's idea, `topics/<topic>.md`: what the learner can, the kinds of picture, how the task
   climbs, its examples, its mistakes and ways, how to draw it, "Not allowed", and its questions —
   the exact question names, members and givens its solver takes, and the answers it gives. A
   question the idea does not list is not asked.
4. The module's catalogues: `traps.yaml` and `techniques.yaml` in the module's folder, or, while it
   has none, `mistakes.md` and `ways.md` of the source.
5. The topic's tasks already written — references and pool — so that yours differ from them.
6. picture-kit, as `modules` installs it: `node_modules/@altnovatrail/picture-kit/lib/kinds/<kind>.d.ts`
   for each kind's members and `lib/solve/<solver>.d.ts` for its solver's question types and
   givens, both with their doc comments; `lib/objects.d.ts` for the objects and their words.

## What a reference task is
The first three to five tasks of a topic. They set its style, enter the module, and the duplicates
gate keeps the pool from copying them. Write them from the idea's examples and from MathTrail's
ideas of the grade, never from their words: a new story, new things, new numbers, the same skill.
An example with its nouns swapped is a copy: the gate of originality refuses a task that keeps an
example's frame — its sentences' shape, its numbers or key, its set of options, its traps in the
same order. Take what the example teaches and build another situation that teaches it.
Together they cover the idea's ladder from difficulty 1 up, its main questions, and at least two of
its kinds where it has two; at least one of them has no picture where the idea's share is below
100 %.

## What a pool task is
A task the topic's pool needs. Your brief names how many of each difficulty. Each differs from every
task of the topic in its question, its story or its scene, not only in its numbers; the duplicates
gate refuses a near copy. Keep the topic's share of pictures, the key's places spread, the idea's
kinds each drawn, and the questions read off the picture within the module's share.

## How to write one
1. Pick the question and the difficulty; pick the trap the task is built to catch, from the idea's
   mistakes.
2. Write the scene first: only the facts the question needs, every one of which the solver reads.
   A scene spells the colour `gray`, your words "grey".
   Check it: `just tasks gates <module> --topic <topic> --agent <your model>` runs picture-kit's
   `check` (G2) and the proof (G3).
3. Write the statement for a child of the grade reading alone, within `rules.md`'s limits. The
   picture shows the facts and never the key step; the statement does not repeat what it shows.
   With no picture, the statement gives every fact.
4. Write the five options: the key, and four wrong options each a trap the child would really fall
   into, one of the idea's Mistakes — no other trap of the catalogue: where none fits an option,
   choose another option, not another trap —, each with its words to the child — at most 8 words, or G0
   refuses the task; kind, no digit, naming what to look at. One trap ID serves at most two
   options. Place the key so that the topic's places stay even.
   Where the task asks whether something can be, the side alone is a guess: each option then opens
   with `Possible: ` or `Impossible: ` and gives its reason, by the section of `rules.md` on an
   answer with its reason. Record in `reasons`, in the options' order, `{fact, holds, proves}`: the
   fact each leans on as a full sentence, whether it is true in the task, and whether the option's
   side follows from it — both of the key's alone. The solver is asked for the side as yes or no:
   `question` is one of the idea's whose answer is a truth, and G3 proves that side.
5. Write `solution`, `unknown`, `leading_question`, `simpler_case`, `techniques`, `leak_phrases`
   (every phrase that would give the answer away, the key in words included), and `facts` where the
   statement gives facts to tick. An agent who did not write them reads three of these beside the
   task, gate G17, and refuses what would harm a child who is stuck:
   - `simpler_case` is a small task of its own, about other people and other things than the task's,
     solved by the same way of thinking: "Rumi has 6 leaves" beside a picture of 18 leaves reads as a
     wrong description of the picture, and so do other clues about the task's own boxes. It says all
     it needs and has exactly one answer, which is not the task's and is none of its options. It is
     never the task's own clue or next step said again. The platform says before it that a similar,
     easier task comes first; do not say it again.
   - `leading_question` points at where to look first. It holds neither the answer nor the step that
     is the skill, and its own answer is not the task's. It supposes nothing the task does not show,
     and can be answered from the task.
   - `solution` goes from what is given to the key with no step left out and none that is not true:
     check each number, place, name and colour against the scene. "Count them: there are 7" is no
     solution; say how the 7 is found. Where the task asks for the most, the fewest or how many
     ways, say why there is no better or no other. End at the key, named.
   Solve your simpler case, answer your leading question and follow your solution yourself before you
   go on: most refusals of a finished task are here.
6. Where the module's `gates.json` has `types`, name in `type` the type of the idea's header whose key
   step the task needs, and write its ID as `<topic>-<number>-<a few words>`, by the number your brief
   gives the task: G18 holds the number to the difficulty, and no type twice running.
7. Fill `made` with your model as `agent` and today's date; `just tasks stamp <file>` writes the
   digests of this prompt and of the topic's idea.
8. Run `just tasks gates <module> --topic <topic> --agent <your model>` until no gate but G10, G11,
   G14 and G17 finds anything in your tasks. `--agent` records each new text of a task with what
   refused it in `attempts/<topic>.jsonl` of the source, by which the module learns what a good task
   costs: always run it so, never without `--agent` to look first, and never edit that file. Mend
   the task, never the gate: a figure is an edit of `gates.json`, which is not yours to make. A task
   the solver cannot prove as you meant it is a task the child would not either: change the task.

## Never
- A task in another's words: MathTrail's, a contest's — Kangaroo and the like —, a book's or
  another task's of the module. Take an idea, tell a new story.
- A fact the picture shows and the solver does not read; a fact the solution needs and the task
  does not give.
- A real person, brand, place, school, film, game, date or holiday; anything unkind or frightening;
  learners' data of any kind.
- American words and spelling: the gates list them with the British word.
- Editing the idea, the rules, the catalogues, `gates.json`, `review/`, `attempts/` or another
  topic's tasks.
  What you find wrong in them goes in your report.

## Report
For each task: its ID, difficulty, question, whether it shows a picture, and the trap it is built
on. Then what the gates still find, if anything, and what in the idea, the rules or picture-kit
stood in your way.
