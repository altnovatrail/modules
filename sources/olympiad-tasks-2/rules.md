# Olympiad Maths, grade 2: the rules a writer obeys

For the agent that writes or mends a task of `novatrail/olympiad-tasks-2`. A task is an item of
`topics/<topic>.tasks.json`, valid against `tools/tasks/schema/task-source.schema.json`. Read first
the course's rules, `../olympiad-tasks/course.md`, this module's `module.md`, the topic's idea
`topics/<topic>.md` and its reference tasks. The idea's "Not allowed" binds as these rules do. The
gates hold a task to the figures of `gates.json`; where a figure here differs, `gates.json` is in
force.

## Reading
- The child reads the statement alone. At most 15 words in a sentence and 50 in the statement, the
  question among them; a Flesch–Kincaid grade of at most 4, the words of the topic's `words` in
  `gates.json` counted as easy.
- Plain words a child of seven says. One idea in a sentence; the question last, on its own.
- Every number of the statement, the facts and the options at most 100, in digits or in words; a
  topic's own limit only where `gates.json` gives it.
- No word that reads two ways ("next Friday", "a pair"); say what is meant.

## The answer
- Exactly five options, all different as the child reads them, and one key. Numbers are five
  numbers; a thing named in one word is that thing; options that only a picture tells apart are
  scenes, drawn as the letters A to E; "it cannot be told" only where the clues do not decide.
- The topic's solver proves the key from the scene and the givens: exactly one option matches it,
  whatever the order of the options, and the solver reads every fact the scene draws. A fact the
  task does not need is left out of the scene.
- Every wrong option has a trap of the topic's idea, one its section Mistakes lists, which the
  module's catalogue, `traps.yaml`, holds, and words to the child who taps it: at most 8 words, no
  digit, kind, naming what to look at, not the child. The same trap may serve two options, but not
  all four.
- The key stands at each place about as often as at any other: no place above 30 % of a topic.
- `leak_phrases` give the answer in words — "six chicks", "D is heavier" — and any phrase that
  gives it away; never a phrase the statement or the picture's words already hold.

## The picture
- Every task has its scene. `show_picture: true` shows it; false gives every fact in the statement's
  words and draws the scene in the solution. The topic keeps within 10 points of its idea's share.
- The picture shows the facts, never the key step: no balance that answers the question, no clock
  already turned, no count already made. The statement does not repeat what the picture shows.
- The picture's words, which `picture-kit` writes, name every fact the solver reads, and never the
  key, but for a question of the idea's `read_off`, where reading the picture is the skill. A
  number key may stand as a fact the learner reads — a domino's half, a label, a given —, never as
  the count the question asks for: no "4 triangles" when it asks how many triangles. Such
  tasks are at most a quarter of a topic's.
- Only the kinds of the idea's header, and only objects a child of seven knows by sight.

## The rest of the task
- `id`: the topic, then a few words of what the task is about, as `balance-duck-chicks`; new, and
  never one of `retired.json`.
- `difficulty` from 1 to 5, as the idea's "Harder" climbs; the pool of a topic holds every one.
- `solution`: the steps a child would take, in short sentences, ending with the answer; digits are
  allowed here.
- `unknown`, what is to be found; `facts`, when the statement gives facts to tick, each a few words;
  `leading_question`, a question that breaks the task down and holds no answer; `simpler_case`, a
  smaller task of the same idea with another answer.
- `techniques`, from `techniques.yaml`, the ways that really help here.
- `made`, the agent, the sha256 of its prompt and of the idea, and the date; the gates that AI runs
  record their results in `gates`.

## What a task never holds
- A real person, a brand, a film, a book, a game, a real place, school, shop, holiday or date.
  Children have short made-up first names of many origins.
- Anything unkind or frightening: nobody hurt, mocked, left out, sorted by sex or looks; no weapons,
  no food shaming, no money worries; no animal on a balance in a way that looks unkind.
- Words, numbers or pictures copied from MathTrail, from a contest such as Kangaroo, or from another
  task: take the idea, never its text. The duplicates gate compares every task with the pool, the
  reference tasks, the other modules and MathTrail.
- A unit of weight or of volume, a real currency, pence, a minute that is not a multiple of five, a
  leap year, a sign × or ÷, or a sum that needs the times tables rather than adding: they belong to
  later grades. Centimetres and metres, the months in order and a child's age in years are grade 2's.
- American words and spelling: the module writes British English — biscuit, sweets, ladybird,
  lorry, colour, grey. `american_words` of `gates.json` lists the American words with the British
  one for each, and the reading gate refuses one in the statement, a fact or an option.
