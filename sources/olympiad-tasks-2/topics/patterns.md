---
id: patterns
title: What comes far along the row
prerequisites: []
kinds: [necklace, line, tiles, choices]
picture: 90
solver: pattern
questions: [next-in-row, missing-in-row, at-place, how-many-of, place-of, part-of-ring]
read_off: []
answer: both
limits: {asks:place-of: {most: 0, until: 3}, asks:part-of-ring: {most: 0, until: 2}, largest-option: 100}
---

## Idea
A row of things, beads on a string or round a necklace, number cards or tiles repeats a part again and again, or grows by the same step. Grade 1 continued such a row a few places. Grade 2 jumps far along it without drawing every place. The learner finds the part and how long it is, then counts on in whole copies of it: a part of 4 fills places 4, 8, 12 … 24, so place 27 is the third thing of the next copy. The same jump answers how many reds the first 30 beads hold, and at which place the 12th star stands. The olympiad steps are three. Count in copies, not one by one. Keep the places left after the last whole copy. And read the place as a whole number: place 27 is not place 7. A row that grows goes on by its step past a ten (19, 26, 33), within 99.

## The learner can
- say the repeating part aloud, count how many things it has, and show where each copy begins;
- continue a row by one place, or fill a "?" in the middle;
- count on in copies of the part, 4, 8, 12 … up to 100, and say which place of the part a far place is;
- count how many of one kind a long row holds: so many in each copy, then those among the places left over;
- find the place where the nth thing of one kind stands, counting on in copies;
- find the step of a growing row of numbers, 2 to 10, and go on past a ten, up to 99;
- follow two changes of a tile at once, a turn and a colour;
- read a pattern round a closed necklace, across its top and either way round.

## Harder
- a part of two or three → a part of four with one thing twice in it (red, blue, blue, yellow)
- the next place or a "?" in the middle → a far place up to 30 → a far place up to 100
- a far place inside a copy → a far place that ends a whole copy (place 24 of a part of 4 is its last thing)
- a count of one kind along 20 to 30 places → along up to 100 places that end part-way through a copy
- where the nth thing of one kind stands (place-of), from difficulty 4 only
- number cards that repeat → cards that grow by 2, 5 or 10 → by a step such as 7 or 9 that crosses a ten
- one change on a tile → two changes at once → a tile at a place past the picture, answered by picture options
- an open string → a closed necklace with a string of four read on it (from difficulty 3)
- wrong options of things the row never has (difficulty 1 only) → each wrong option a slip of the count or the rule

## Examples
1. **Difficulty 1.** "The fruit lie in a row that goes on the same way. Which fruit is under the "?"?"
   Picture: `line`, style `row`, things apple, pear, banana, apple, pear, `ask`, apple, pear, banana.
   Answer: banana. Options: banana, pear, apple, lemon, kiwi (two fruit the row never has, as difficulty 1 allows).
   Trap: pear (last-seen: says the fruit just before the "?" again); apple (off-by-one: lands one place too far along the part).
   Given: `{"ask": "missing-in-row"}`, no givens; thing options `fruit.banana`, `fruit.pear`, `fruit.apple`, `fruit.lemon`, `fruit.kiwi`.
2. **Difficulty 2.** "The numbers on the cards grow by the same step each time. Which number comes next?"
   Picture: `line`, style `row`, number cards 17, 22, 27, 32, then `ask`.
   Answer: 37. Options: 32, 33, 36, 37, 42.
   Trap: 33 (wrong-rule: adds one, as in counting); 42 (off-by-one: takes two steps); 32 (last-seen: gives the last card again).
   Given: `{"ask": "next-in-row"}`, no givens; number options.
3. **Difficulty 3.** "Lena writes 4, 9, 6, 4, 9, 6, and so on. She writes 25 numbers in all. Which number does she write last?"
   No picture. Hidden scene: `line`, style `row`, number cards 4, 9, 6, 4, 9, 6. Solution picture: `line`, style `row`, cards 4, 9, 6, 4 with `labels` "22", "23", "24", "25".
   Answer: 4 (8 copies of three fill 24 places; place 25 starts the next copy). Options: 4, 6, 8, 9, 25.
   Trap: 9 (ones-digit-only: finds the 5th number, not the 25th); 6 (off-by-one: stops at the end of the 8th copy); 8 (answered-other-question: gives the number of whole copies); 25 (number-from-text).
   Given: `{"ask": "at-place"}`, givens `{"place": 25}`; number options.
4. **Difficulty 4.** "The beads go on the same way to the end. The string will have 30 beads. How many of them will be blue?"
   Picture: `necklace`, one string, `open`, `clasp`: blue, red, red, yellow, blue, red, red, yellow.
   Answer: 8 (7 copies of four hold 7 blue beads in 28 places; places 29 and 30 are blue and red). Options: 2, 7, 8, 15, 22.
   Trap: 7 (stopped-early: counts the whole copies and forgets the two beads left over); 15 (wrong-rule: takes every other bead for blue); 2 (counted-the-picture-not-the-question: counts the blue beads drawn); 22 (answered-other-question: counts the beads that are not blue).
   Given: `{"ask": "how-many-of", "of": {"ball": "blue"}}`, givens `{"length": 30}`; number options.
5. **Difficulty 5.** "Stars and moons are painted along a long strip. They go on the same way. Counting from the left, at which place is the 12th star?"
   Picture: `line`, style `row`, things star, moon, moon, star, moon, moon, star, moon, moon.
   Answer: 34 (a star opens each copy of three: 11 copies fill 33 places, and the 12th star opens the next). Options: 12, 24, 33, 34, 36.
   Trap: 36 (off-by-one: takes the end of the 12th copy, 12 threes, for its start); 24 (wrong-rule: takes every other place for a star); 33 (off-by-one: stops one place short); 12 (number-from-text).
   Given: `{"ask": "place-of", "of": "nature.star", "nth": 12}`, no givens; number options.

## Mistakes
- last-seen: gives the thing just before the "?" again.
- wrong-rule: continues by a rule the row does not have: red and blue in turn for red, red, blue, one more where the step is five, or every other place for a part of three.
- off-by-one: lands one place too far or too short along the part, gives the first thing of the part at a place that ends a whole copy, or takes the end of a copy for its start.
- ones-digit-only: reads a place by its ones digit alone, so place 25 becomes place 5, or the 27th the 7th.
- stopped-early: counts the whole copies and forgets the places left after the last one.
- missed-carry: crosses a ten and drops it, so 47 and 7 more makes 44, not 54.
- half-checked: follows one change of a tile, such as the turn, and forgets the other, such as the colour.
- wrong-way-turn: moves a mark the wrong way round the tile.
- counted-the-picture-not-the-question: counts only what is drawn, not the whole row the statement names.
- answered-other-question: gives the number of whole copies, or counts the other kind.
- number-from-text: answers with the place or the length the statement names.

## Ways
- look-for-pattern: says the repeating part aloud, counts its things, and marks where each copy starts. Good for every task; the goal of the topic.
- point: points at each thing in turn and says the part in rhythm, "red, red, blue; red, red, blue". Good for the next thing and a "?" in the middle.
- count-in-steps: counts on in copies of the part, "4, 8, 12 … 24", a finger for each copy, then counts the places left one by one. The goal for a far place, a long count and place-of.
- draw: writes the part as letters (R R B) under one another, a copy a line, and numbers the last place of each line. Good for checking a far place and for the places left over.
- try: on a closed necklace, puts a finger on one bead, reads four from there and checks each string, then moves on one bead, all the way round. Good for part-of-ring.

## How to explain
First find the part and count it: red, red, blue is a part of three. Now jump in whole copies, not one bead at a time. Say "3, 6, 9" and go on to the last copy before the place you want. If you stop at 24, the 24th bead is the last one of a copy, blue. The 25th starts a new copy, so it is red. Always look at the whole place number, 25, never just its 5. To count the reds in 30 beads, count the reds in one copy, then add them copy by copy. Last, look at the beads left after the last whole copy.

## Pictures
- `line`, style `row`: `things` in a row (up to 12): object ids, balls, shapes or number cards `{"card": "37"}` of one or two digits; `{"ask": true}` at the asked place of next-in-row and missing-in-row. No `labels`, `gaps`, `total`, `jumps` or `unseen` in the statement picture: the solver reads only the things, the gate refuses the rest, and a row whose middle is not shown is refused.
- `necklace`: `beads` (up to 16 a string). `open` with `clasp` halves for a string laid flat; a closed necklace read clockwise from the top. A closed necklace without a clasp goes round, so its part fits it a whole number of times, and it is asked only missing-in-row or part-of-ring. Strings labelled A to E after a necklace marked `newRow` are the options of part-of-ring, six necklaces at most.
- `tiles`, shape `square`, layout `row`, `apart`: a mark that moves (`parts`, `turn` 0 to 3) and changes colour, the last tile `ask`; or growing dots up to 9. A row of tiles but for dots answers only by picture options.
- `choices`: the picture options (A)–(E) of a row of tiles, each a `tiles` scene of one tile of the row's shape, no two drawn alike. A row of things, beads or cards answers by its thing or number, never by pictures.
- A far place: the picture draws at least two whole copies of the part and stops; the statement says the row "goes on the same way" and names the place or the length (givens `place`, `length`). The far place is never drawn, nor an empty place for it: empty places would count the length for the child.
- Never drawn: the asked thing, the count asked, the place asked, a copy numbered by its places.
- Read-off: the topic has no read-off question. The alt lists the things as drawn, never the part, its length or a place number, so every question keeps its key step out of the picture and the alt.
- About one task in ten goes without a picture: the statement lists two whole copies and "and so on", and the hidden scene is that row, exactly as listed.
- The solution picture fills the "?" of a near place. For a far place it draws the last whole copy before the place and the places after it, each labelled with its place number (`labels` "22" … "25" on a `line` row); for how-many-of, one copy with its kind marked and the places left over; for part-of-ring, the necklace with only the right string under it.

## Questions
- `next-in-row` (pattern): what stands at the "?" that ends a row, by a part of 1 to 4 that repeats or by a steady step, each feature of a tile by a rule of its own; question `{"ask": "next-in-row"}`, no members; givens none; reads every place of the row — a `line` of style `row`, the one string or necklace, or `tiles` in a row — with exactly one "?", at its end, and no empty place; refuses a ring (ask missing-in-row); the answer is a {thing} for things and beads, so thing options as the scene writes them; a {number} for number cards or dots, so number options; for any other row of tiles a {letter} of a picture option in `choices`. A row no rule tells, or two rules that continue differently, proves no answer. Grade 2 reads number cards and their step up to 99; picture-kit's limit of 20 for a number of a row is to be raised to 99 (a card holds two digits at most).
- `missing-in-row` (pattern): what stands at a "?" in the middle of a row, or anywhere round a closed necklace or a ring of tiles; question `{"ask": "missing-in-row"}`, no members; givens none; reads the row as next-in-row does, and refuses a "?" that ends a row; the answer and the options as for next-in-row.
- `at-place` (pattern): what stands at a place counted from the start, past what the row draws; question `{"ask": "at-place"}`, no members; givens `{"place": 25}`; reads the row, the place a place after the row (or a "?" that ends the row and stands for it); refuses a ring, a place the row draws, and a tile whose number label names another place; the answer and the options as for next-in-row. Grade 2 asks places from 1 to 100: picture-kit's limit of 20 for `place` is to be raised to 100.
- `how-many-of` (pattern): how many places of a row hold a thing once the row runs on by its part to a length; question `{"ask": "how-many-of", "of": {"ball": "blue"}}`, `of` a thing the row shows, as the scene writes it; givens `{"length": 30}`, more than the places drawn, or none where `empty` places draw the length (up to 16, rarely used here); reads a row of things or beads, not tiles, with no "?"; refuses a length on a ring; the answer is a {number}, so number options. Grade 2 asks lengths up to 100: picture-kit's limit of 20 for `length` is to be raised to 100.
- `place-of` (pattern, to build): the place, counted from the start, at which the `nth` copy of a thing stands once the row runs on by its part; question `{"ask": "place-of", "of": "nature.star", "nth": 12}`, `of` a thing the row shows, written as the scene writes it, and `nth` a whole number from 2 to 50; givens none; reads every place of a row of things or beads — a `line` of style `row` or one open string, or a necklace read from its clasp — with no "?" and no empty place, by the rules next-in-row finds; refuses a ring, tiles, number cards that grow, a row that shows `nth` copies of the thing or more (the picture would answer), and a place past 100; the answer is a {number}, so number options. A row whose rules put the thing at different places proves no answer.
- `part-of-ring` (pattern): which labelled string can be read on the closed necklace, from any bead, either way round; question `{"ask": "part-of-ring"}`, no members; givens none; reads the first necklace, closed with no clasp, and two or more `open` strings after it, each with a `label` of its own and no "?"; the answer is a {text}, the label of the one string that fits, so text options "A" to "E"; two strings that fit prove no answer.
- Every question reads a scene: a task with no scene is refused, so a task in words keeps its row as the hidden scene.

## Not allowed
- a row that two patterns continue in two ways, or that no part or step tells;
- a part longer than four things, or fewer than two whole copies shown;
- a growing row past 99 or below 0, a step other than 2 to 10, or a step that changes;
- a far place or a length past 100, or place-of whose answer is past 100;
- place-of below difficulty 4, part-of-ring below difficulty 3;
- multiplying as a fact the child must know: "8 copies of 3" is counted on, 3, 6, 9 … 24, never told as 8 × 3;
- things the child cannot tell apart at a glance, such as two near shades or two similar animals;
- wrong options of things the row never has, but at difficulty 1; from difficulty 2 each wrong option is a slip of Mistakes.
