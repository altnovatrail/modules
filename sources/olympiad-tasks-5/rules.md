# Olympiad Maths, grade 5: the rules a writer obeys

For the agent that writes or mends a task of `novatrail/olympiad-tasks-5`. A task is an item of
`topics/<topic>.tasks.json`, valid against `tools/tasks/schema/task-source.schema.json`. Read first
the course's rules, `../olympiad-tasks/course.md`, this module's `module.md`, the topic's idea
`topics/<topic>.md` and its reference tasks. The idea's "Not allowed" binds as these rules do. The
gates hold a task to the figures of `gates.json`; where a figure here differs, `gates.json` is in
force.

## Reading
- The child reads the statement alone. At most 22 words in a sentence and 110 in the statement, the
  question among them; a Flesch–Kincaid grade of at most 7, the words of the topic's `words` in
  `gates.json` counted as easy.
- Plain words a child of ten says. One idea in a sentence; the question last, on its own. A hundred and
  ten words are room for a story with several clues, not for a long one: most statements need sixty at
  most.
- Every number of the statement, the facts and the options at most 1 000 000, in digits or in words;
  what a solver tries or a scene draws at most 10 000. A number of four digits is written with no space
  and no comma, "3600"; one of five or more with a space before each three digits from the end,
  "125 000". The app writes an option that is a number with no space, so keep an option to four digits
  where the task allows it.
- A part of a whole is written with a line, "3/4 of the beads", or in words, "three quarters"; one task
  keeps to one way. No whole number stands before it: "one and a half" is said in words, never "1 1/2".
  No two options name the same part, 2/4 beside 1/2.
- A percent is written with a space, "20 %", or as "20 percent", and a ratio with a space on each side,
  "3 : 5". A statement of difficulty 1 or 2 says what the sign means: "1 % is one of a hundred equal
  parts", "3 : 5 means 3 equal parts to 5 of the same parts".
- A hole in a number is a star, "7★32", one star a digit. A letter for a digit is a capital, "AB × 6 = CCC",
  and a letter for a number a small one, x, y, n or k, never a, i, l or o, which read as a word or a
  digit. The statement says what a letter stands for, that the same letter is the same number
  throughout, and, for digits, whether different letters are different digits. Where the options are
  pictures, which the app letters A to E, the letters of the puzzle are others.
- The new names, said once in a statement of difficulty 1 or 2: the mean is what each would have if all
  were shared out evenly; a prime number is shared equally by 1 and by itself alone, and 1 is no prime;
  a factor of a number and its divisor are the same number, a factor where numbers are multiplied, a
  divisor where one is shared; a multiple; a remainder is what is left over.
- No word that reads two ways ("next Friday", "a pair", "average" for "usual"); say what is meant.
- Of grade 4, all is used: the signs +, −, × and ÷, seconds, "length times width", a square metre as a
  square with sides of 1 metre, a way for each unit of time ("20 metres each second", "60 km in an
  hour"). New beside them: brackets round one sum, "3 × (4 + 5)".

## The answer
- Exactly five options, all different as the child reads them, and one key. Numbers are five
  numbers; a thing named in one word is that thing; options that only a picture tells apart are
  scenes, drawn as the letters A to E; "it cannot be told" only where the clues do not decide.
- The topic's solver proves the key from the scene and the givens: exactly one option matches it,
  whatever the order of the options, and the solver reads every fact the scene draws. A fact the
  task does not need is left out of the scene.
- Every wrong option has a trap of the topic's idea, one its section Mistakes lists, which the
  module's catalogue, `traps.yaml`, holds, and words to the child who taps it: at most 8 words, no
  digit, kind, naming what to look at, not the child. One trap serves at most two options.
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
- Only the kinds of the idea's header, and only objects a child of ten knows by sight.

## The rest of the task
- `id`: the topic, then a few words of what the task is about, as `balance-duck-chicks`; new, and
  never one of `retired.json`.
- `difficulty` from 1 to 5, as the idea's "Harder" climbs; the pool of a topic holds every one.
- `solution`: the steps a child would take, in short sentences, ending with the answer; digits are
  allowed here.
- `unknown`, what is to be found; `facts`, when the statement gives facts to tick, each a few words;
  `leading_question`, a question that breaks the task down and holds no answer; `simpler_case`, a
  smaller task of the same idea with another answer.
- A step of a solution is one sum or one thought, and every step gives a whole number, or a part
  of one whole such as 3/4; a sum with × or ÷ multiplies or divides by a number of one or two digits,
  or by whole hundreds or thousands ("24 × 36", "960 ÷ 40").
- `techniques`, from `techniques.yaml`, the ways that really help here.
- `made`, the agent, the sha256 of its prompt and of the idea, and the date; the gates that AI runs
  record their results in `gates`.

## What a task never holds
- A real person, a brand, a film, a book, a game, a real place, school, shop, holiday or date.
  Children have short made-up first names of many origins.
- Anything unkind or frightening: nobody hurt, mocked, left out, sorted by sex or looks; no weapons,
  no food shaming, no money worries; no animal on a balance in a way that looks unkind.
- Words, numbers or pictures copied from MathTrail, from an olympiad or a contest, or from another
  task: take the idea, never its text. The duplicates gate compares every task with the pool, the
  reference tasks, the other modules and MathTrail.
- What a later grade teaches: a decimal, also as the value of a percent or a mean; a number below zero,
  and points below zero in a quiz — say that a wrong answer takes points away, and let the score stay
  above zero —; two parts of unlike names added by a rule — choose the whole so that each part is a
  whole number of things —; an equation to be solved by moving terms; a power written with a small
  number — "7 taken as a factor 50 times", "7 × 7" —; a factorial; an angle in degrees; coordinates; a
  chance as a number; the words invariant, colouring, proof, pigeonhole, modulo, "greatest common
  divisor" and "least common multiple" — "the largest number both can be shared by", "the first number
  both go into".
- A speed as a formula or a unit: "60 km in an hour", never "60 km/h". "The mean speed" is said as "how
  many km in an hour, on the whole way", and always comes out whole.
- More than two changes of units, or one other than 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 tonne
  = 1000 kg, 1 day = 24 hours, 1 hour = 60 minutes and 1 minute = 60 seconds; a change of square or
  cubic units, but for litres where the statement says how many cubic centimetres one is. Millimetres,
  millilitres, a real currency and pence stay out: a price is in coins. A leap year is told as one in
  the task.
- A remainder in signs, "17 ÷ 5 = 3 r 2": say "3 each and 2 left over", or "the remainder is 2". A test
  of sharing is "can be shared equally by 4", not "is divisible by".
- A question that holds when something is sure answered by a lucky case: the statement says that it
  must be sure whatever comes. A liar is a player of a game on an island, never a person to be ashamed
  of.
- American words and spelling: the module writes British English — biscuit, sweets, ladybird,
  lorry, colour, grey. `american_words` of `gates.json` lists the American words with the British
  one for each, and the reading gate refuses one in the statement, a fact or an option.
