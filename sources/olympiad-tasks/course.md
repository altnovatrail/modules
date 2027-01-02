# The course Olympiad Maths: the rules of every grade

For the agents that write, check and mend the tasks of the course, and for the author. The course is
`novatrail/olympiad-tasks`, `courses/olympiad-tasks.yaml`: grades 1 to 6, at grade N the module
`novatrail/olympiad-tasks-N`, `modules/olympiad-tasks-N/`, written from its source,
`sources/olympiad-tasks-N/`. What a grade adds or holds tighter is in its own `module.md` and
`rules.md`; the thresholds the programs hold a task to are its `gates.json`, and where a figure here
and `gates.json` differ, `gates.json` is in force and this file is to be fixed. This folder holds no
task and no module.

## How a task is made
- An agent writes a task from the idea of its topic, `topics/<topic>.md` of the grade's source, and
  from the topic's reference tasks; never from the text of another task.
- Every task carries a scene of `picture-kit`, shown or not, and the topic's solver proves its key
  from the scene and the givens. No proof, no task.
- The gates check it — programs, then two agents, a blind solve and a check of originality and tone —
  and it gets a verdict. Only a task with the verdict good, on its present text, enters the module.
  An edit after the verdict takes it out until it gets a new one; a dropped task's ID is retired and
  never given again.
- Nobody may take a verdict for the author's own reading of the task. Grade 1's were given by one
  word of the author for all its tasks. Grade 2's tasks were read by agents that had not written
  them, the orchestrator of the epic set good, and the author then walked the grade on the stand.
  From grade 3 on the author reads no sample of a grade's tasks before its release: agents that did
  not write them solve and read every one, the session that leads the work gives the verdicts, and
  the author walks the grade in the app.

## Who learns
- Children of grades 1 to 6, about six to twelve years old, all under 13, and an adult who solves
  beside a child or alone. Every task is read before a learner meets it, by an agent that did not
  write it at the least, since the learners are children.
- A child of grade N knows what school teaches by the end of grade N − 1 and a little of grade N:
  a task needs no rule the grade has not met. The idea's "The learner can" says what that is.
- The child reads the statement alone, from grade 1 on. No task leans on an adult to read it out.

## Language
- English, with British spelling: colour, grey, centre, metre, neighbour, favourite, practise (the
  verb). One explanation language for every text of a module. A translation into another language
  is the source's `translations/` beside it, written after the verdict and held by the gate of
  translations alone, as `tools/tasks/prompts/translate.md` says; it never changes a task's text.
- Plain words a child of the grade uses. A word a topic needs that the grade may not know — balance,
  pan, domino — is in the topic's `words` in `gates.json`, and the idea says it.
- Numbers in digits in a statement, but for small counts said as words where the sentence reads
  better ("two ducks"). A number in words is still a number: the reading gate counts it, and the
  leak check needs it as a leak phrase ("six chicks").

## Reading, by grade

| Grade | Words in a sentence | Words in a statement | Largest number | Reading grade |
|---|---|---|---|---|
| 1 | 12 | 35 | 20 | 3 |
| 2 | 15 | 50 | 100 | 4 |
| 3 | 18 | 70 | 1000 | 5 |
| 4 | 20 | 90 | 10 000 | 6 |
| 5 | 22 | 110 | 1 000 000 | 7 |
| 6 | 25 | 130 | none | 8 |

- The reading grade is Flesch–Kincaid's, with the words of the topic's list counted as one syllable.
- The figures are decided, and the `gates.json` of each grade holds them. Where the largest number is
  none, a text may hold any; what a solver tries and a scene draws stays within 10 000.
- How many tasks a topic has is each grade's `module.md`: 21 in grade 3, 5 of them reference tasks,
  26 in grades 4 and 5, 5 and a pool of 21, and 30 in grade 6, 5 and a pool of 25. In grade 6 a topic
  has five types of task, each by its key step, with six tasks each.
- A topic may raise the largest number for a fact it reads off, as a calendar's dates up to 31, by
  its entry under `topics` of `gates.json`; never a count the child works out.

## Pictures fall with the grade
- At least this share of a grade's tasks shows a picture in the statement: grade 1 85 %, grade 2
  70 %, grades 3 and 4 55 %, grade 5 45 %, grade 6 40 %. A child learns to draw a task.
- Each topic's idea sets its own share, `picture:` of its header, and its tasks keep within
  `picture_spread` points of it; the module's share holds once every skill has tasks.
- A task with no picture keeps its scene: the solver reads it, the statement gives every fact in
  words, and the solution draws it.
- A picture never takes the key step for the child: it shows the facts, never the answer worked
  out. Where reading the picture is the skill itself, the idea names the question in `read_off`,
  and such tasks are at most a quarter of a topic's.
- `picture-kit` draws every picture from its scene; no picture is drawn by hand or by a model.

## Answers
- Every task has one answer slot and five options: the key and four wrong ones. A number answer is
  five numbers; a thing named in one word is that word; options that only a picture tells apart are
  the letters A to E of a picture of options.
- In grade 6 a task that asks whether something can be has five options each of which gives a side and
  its reason, "Possible: …" or "Impossible: …", as the grade's `rules.md` says: the side alone is a guess.
- Every wrong option is a mistake a child of the grade makes, with its trap from the module's
  catalogue and a few kind words to the child who taps it. Where no likely mistake is left, the
  option is one the statement rules out, and its words say why.
- The options are shuffled for each child; nothing in a task leans on their order.

## Tone
- Warm, calm and plain. The task is a puzzle, not a test: no hurry, no score, no "easy", no
  "everyone knows".
- Words to a wrong answer name what to look at, never the child: "Look at the second balance too",
  not "You are wrong".
- Animals, toys, fruit, children at play. Nobody is hurt, scared, mocked, left out, sorted by sex or
  looks, or on a diet; no weapons, no food shaming, no real money worries.
- Children are named by short made-up first names of many origins, never a real person, a brand, a
  film, a book or a game. No real school, shop, place, holiday or date of the news.

## Originality
- MathTrail's tasks and the olympiads' problems give ideas, never words, numbers and pictures
  together. A task that a known contest set, word for word or nearly, does not enter.
- No task repeats another of the course or of MathTrail: the duplicates gate compares their words
  and their scenes.
