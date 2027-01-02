# Olympiad Maths, grade 6: the rules a writer obeys

For the agent that writes or mends a task of `novatrail/olympiad-tasks-6`. A task is an item of
`topics/<topic>.tasks.json`, valid against `tools/tasks/schema/task-source.schema.json`. Read first
the course's rules, `../olympiad-tasks/course.md`, this module's `module.md`, the topic's idea
`topics/<topic>.md` and its reference tasks. The idea's "Not allowed" binds as these rules do. The
gates hold a task to the figures of `gates.json`; where a figure here differs, `gates.json` is in
force.

## Reading
- The child reads the statement alone. At most 25 words in a sentence and 130 in the statement, the
  question among them; a Flesch–Kincaid grade of at most 8, the words of the topic's `words` in
  `gates.json` counted as easy.
- Plain words a child of eleven says. One idea in a sentence; the question last, on its own. A hundred
  and thirty words are room for a task with that many facts, not for a longer story: most statements
  need seventy at most.
- No number is too large for the text. What a solver tries or a scene draws is at most 10 000: a number
  past that stands in the words alone, and one of hundreds of digits is told by its rule, "a number
  written with 100 sevens". A long number is there to be seen through, never to be multiplied out.
- A number of four digits is written with no space and no comma, "3600"; one of five or more with a
  space before each three digits from the end, "125 000". The app writes an option that is a number with
  no space, so keep an option to four digits where the task allows it.
- A decimal is written with a point, "1.5", always with a digit before the point, and its tail without
  end with three dots after two whole turns of it, "0.2363636…". A number below zero takes the sign −,
  "−4", never a hyphen, and stands in brackets after another sign, "3 + (−4)". The Russian writes the
  decimal with a comma: the program turns an option by itself, the translator writes the words.
- A part of a whole is written with a line, "3/4 of the beads", or in words, "three quarters"; one task
  keeps to one way. No whole number stands before it: "one and a half" is said in words, never "1 1/2".
  No two options name the same part, 2/4 beside 1/2, and none the same number in two ways, 0.5 beside
  1/2.
- A percent is written with a space, "20 %", a ratio with a space on each side, "3 : 5", an angle with
  its degree sign at the number, "35°". A power is written with small raised digits, "2¹⁰", never with
  "^"; a square or cubic unit so too, "36 cm²", or in words. A point is "(3, −2)", and the first number
  goes right or left, as the statement says where the topic is not coordinates.
- Where the answer keeps the circle's number, the statement says "Take π = 3.14." before its question;
  where π falls out, it is not named.
- A chance is a part, "3/4", or a percent; a statement of difficulty 1 or 2 says what it means: "how
  many of all the equal cases are lucky".
- A hole in a number is a star, "7★32", one star a digit. A letter for a digit is a capital, "AB × 6 = CCC",
  and a letter for a number a small one, x, y, n or k, never a, i, l or o, which read as a word or a
  digit. A point of a drawing is a capital too: no task has both. The statement says what a letter
  stands for, that the same letter is the same number throughout, and, for digits, whether different
  letters are different digits. Where the options are pictures, which the app letters A to E, the
  letters of the puzzle are others.
- Words that grade 5 did not use — a decimal, a number below zero, the radius, the median of numbers, a
  chance — are said in a few words in a statement of difficulty 1 or 2 of their topic, and in every
  statement of another topic that needs one.
- No word that reads two ways ("next Friday", "a pair", "average" for "usual"); say what is meant.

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

## An answer with its reason
Where the task asks whether something can be, or why it cannot, the side alone is a guess of one in
two. So each of the five options gives a side and its reason, and the child chooses the reason.
- Every option opens with its side, "Possible: " or "Impossible: ", and goes on with the reason in a few
  words: two at least, and at most 80 characters with the side. At least two options stand on each side.
- The `question` is one the solver answers yes or no, a truth: the gates ask it for the side alone.
- `reasons` of the task records what each option leans on, in the options' order: `fact`, the reason
  said in full, as a sentence that is true or false by itself; `holds`, whether it is true here;
  `proves`, whether the option's side follows from it.
- One option is right: its side is right, its fact holds, and the side follows from the fact. No other
  option both holds and proves. Each other one leans on a fact that is false here, or on a true one
  that proves nothing: "I tried many ways", "there are enough pieces". An option with the right side
  and a wrong reason is the best of them, and every task has one at least.
- A reason for "Possible" says what is built, so that the child can build it: "cut along the middle line
  and turn one half". That nobody has found a way is no reason for "Impossible".
- No two options say one fact in other words. The five are of like length: the right one is never the
  longest, nor the only one with a number.
- The program checks the form: the sides, two at least on each, a reason after each, five different
  facts, one that holds and proves and that it is the key's, and that the key is neither the
  longest nor alone with a number. The solver proves the side.
  That a fact is true or false as recorded, that the side follows from the key's and from no other's,
  and that a child can tell them apart, is for those who read: the one who solves the task blind, and
  the one who checks it, judge each of the five.
- A number or a word is asked for instead wherever it shows that the step was made.

## The picture
- Every task has its scene. `show_picture: true` shows it; false gives every fact in the statement's
  words and draws the scene in the solution. The topic keeps within 10 points of its idea's share.
- The picture shows the facts, never the key step: no line already drawn that the child is to draw, no
  board already coloured, no unfolded box where unfolding is the step. The statement does not repeat
  what the picture shows.
- The picture is drawn for a phone: few large things in a row, labels of a few letters, and options
  that are pictures in two columns at most. An angle or a length that is not as the numbers say is a
  drawing that lies: where it cannot be drawn true, the statement says that the drawing is not exact.
- The picture's words, which `picture-kit` writes, name every fact the solver reads, and never the
  key, but for a question of the idea's `read_off`, where reading the picture is the skill. A
  number key may stand as a fact the learner reads — a label, a given —, never as the count the
  question asks for. Such tasks are at most a quarter of a topic's.
- Only the kinds of the idea's header, and only objects a child of eleven knows by sight.

## The rest of the task
- `id`: the topic, the number of the task's place and a few words of what it is about, as
  `remainders-07-lamps-in-the-park`; new, and never one of `retired.json`. The number gives the
  difficulty and the type: 01 to 04 are of difficulty 1, 05 to 12 of 2, 13 to 21 of 3, 22 to 27 of 4, 28
  to 30 of 5, and the types take turns.
- `type`, one of the five of the idea's header. The key step of the type must be needed: try to solve
  the task without it, by a plain sum, by putting in the five options, by a rule of grade 5. Where that
  is quicker, change the task, not the type. Within a type the six tasks differ in story and in the way
  the solution goes, not in numbers alone.
- `difficulty` from 1 to 5, as the idea's "Harder" climbs.
- `solution`: the steps a child would take, in short sentences, ending with the answer; digits are
  allowed here.
- `unknown`, what is to be found; `facts`, when the statement gives facts to tick, each a few words;
  `leading_question`, a question that breaks the task down and holds no answer; `simpler_case`, a
  smaller task of the same idea with another answer.
- A step of a solution is one sum or one thought. A sum with × or ÷ multiplies or divides by a number
  of one or two digits, or by whole hundreds or thousands ("24 × 36", "960 ÷ 40"). A decimal has at
  most two digits after the point, and is multiplied or divided only by a whole number; in the topic
  decimals, by a ten, a hundred or a thousand too. π = 3.14 is multiplied once, at the end.
- `techniques`, from `techniques.yaml`, the ways that really help here.
- `made`, the agent, the sha256 of its prompt and of the idea, and the date; the gates that AI runs
  record their results in `gates`.

## What a task never holds
- A real person, a brand, a film, a book, a game, a real place, school, shop, holiday or date.
  Children have short made-up first names of many origins.
- Anything unkind or frightening: nobody hurt, mocked, left out, sorted by sex or looks; no weapons,
  no food shaming, no money worries, no bets for money in a task on chance or on a game; no animal on
  a balance in a way that looks unkind.
- Words, numbers or pictures copied from MathTrail, from an olympiad or a contest, or from another
  task: take the idea, never its text. The duplicates gate compares every task with the pool, the
  reference tasks, the other modules and MathTrail.
- The name of a method or a theorem: invariant, colouring argument, parity argument, graph theory,
  similar triangles, Pythagoras, pigeonhole, modulo, factorial, "greatest common divisor", "least
  common multiple". Say the step: "the number of black squares is always even", "the largest number both
  can be shared by".
- What a later grade teaches: an equation with the letter on both sides solved by rules — the letter is
  carried through the story —, a letter in a denominator, a square root, a product of two numbers below
  zero outside the topic below-zero, the formula of a circle outside circles and wheels, a formula with
  letters for a thing the child does not know.
- One of the grade's five new things — a decimal, a number below zero, π, a point by two numbers, a
  chance — in a topic without it among the prerequisites, unless the statement says it in one sentence
  and the key step does not rest on it.
- A speed as a unit, "60 km/h": say "60 km in an hour". Millimetres, millilitres, a real currency and
  pence stay out: a price is in coins. A change of units is one of 1 m = 100 cm, 1 km = 1000 m, 1 kg =
  1000 g, 1 tonne = 1000 kg, 1 day = 24 hours, 1 hour = 60 minutes and 1 minute = 60 seconds; one of
  square or cubic units is told in the statement. A leap year is told as one in the task.
- A remainder in signs, "17 ÷ 5 = 3 r 2": say "3 each and 2 left over", or "the remainder is 2".
- A question that holds when something is sure answered by a lucky case: the statement says that it
  must be sure whatever comes. In a game both play as well as they can, and the statement says so. A
  liar is a player of a game on an island, never a person to be ashamed of.
- American words and spelling: the module writes British English — biscuit, sweets, ladybird,
  lorry, colour, grey. `american_words` of `gates.json` lists the American words with the British
  one for each, and the reading gate refuses one in the statement, a fact or an option.
