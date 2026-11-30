---
id: patterns
title: What comes next
prerequisites: []
kinds: [necklace, line, tiles, choices]
picture: 100
solver: pattern
questions: [next-in-row, missing-in-row, at-place, how-many-of, part-of-ring]
read_off: []
answer: both
---

## Idea
Things in a row, beads on a string or round a necklace, and tiles in a row repeat a part again and again, or grow by the same step each time. The learner finds the part that repeats, or the step, and uses it. That answers what comes next, what hides under the "?", which bead stands at a place the picture does not reach, how many beads of one colour a longer string holds, and which short string can be found on a closed necklace. The olympiad step is to see the whole part rather than the last thing seen. Red, red, blue is a part of three, not red and blue in turn. A tile that turns and changes colour changes two things at once. On a closed necklace the pattern runs on across the top.

## The learner can
- say the repeating part aloud and show where each copy of it begins;
- continue a row by one place: the thing after the last, or the thing under a "?" in the middle;
- find the step of a growing row (one more dot, two more dots) and take one more step;
- follow two changes at once, such as a mark that moves one side round a tile while its colour changes;
- continue a pattern past the picture: the bead at the 12th place, or how many blue beads a string of 12 holds;
- read a pattern round a closed necklace, across its top and in either direction.

## Harder
- a part of two (A B) → a part of three (A A B, A B C) → a part of four (A B B C)
- the next thing → the "?" in the middle → a place the picture does not show (up to the 16th)
- one thing changes (a colour, or where a mark sits) → two things change at once (a turn and a colour)
- a row that grows by one → by two → a step the child finds from three terms, never past 20
- the answer one step away → a count of one colour in a continued string → a string that is part of a closed necklace
- an open string → a closed necklace read from the top → a closed necklace whose pattern runs across the top
- wrong options far from the pattern (a thing the row never has, difficulty 1 only) → wrong options that each break it in one small way

## Examples
1. **Difficulty 1.** "The animals stand in a row. Who comes next?"
   Picture: `line`, style `row`, things cat, dog, rabbit, cat, dog, rabbit, cat, `ask`.
   Given: `{"ask": "next-in-row"}`, no givens; thing options `animal.cat`, `animal.dog`, `animal.rabbit`, `animal.mouse`, `animal.horse`.
   Answer: dog. Options: cat, dog, rabbit, mouse, horse (two animals the row never has, as difficulty 1 allows).
   Trap: cat (last-seen: says the animal just before the "?" again); rabbit (off-by-one: lands one place too far along the part).
2. **Difficulty 2.** "The dots grow the same way from tile to tile. How many dots go on the last tile?"
   Picture: `tiles`, shape `square`, layout `row`, `apart`; dots 1, 3, 5, 7, then a tile `ask`.
   Given: `{"ask": "next-in-row"}`, no givens: a row of dots alone answers by its number; number options.
   Answer: 9. Options: 7, 8, 9, 10, 11.
   Trap: 8 (wrong-rule: adds one, as in counting); 7 (last-seen: gives the last tile again).
3. **Difficulty 3.** "The triangle moves round the tile, one side each time. Its colour changes too. Which tile comes next?"
   Picture: `tiles`, shape `square`, layout `row`, `apart`: a red `wedge` to the top edge, a blue one to the right edge (`turn` 1), a red one to the bottom edge (`turn` 2), a blue one to the left edge (`turn` 3), then a tile `ask`: the colours show their part, red and blue, twice. Options: `choices` of five single tiles: (A) blue triangle to the top edge, (B) red triangle to the bottom edge, (C) red triangle to the top edge, (D) blue triangle to the left edge, (E) red triangle to the right edge.
   Given: `{"ask": "next-in-row"}`, no givens; picture options (A)–(E), each a `tiles` scene of one square tile.
   Answer: (C).
   Trap: (A) (half-checked: moves the triangle on and forgets the colour); (B) (wrong-way-turn: turns the triangle back the way it came).
4. **Difficulty 4.** "A string has 12 places for beads. The beads go on the same way to the end. How many blue beads will the string have?"
   Picture: `necklace`, one string, `open`, `clasp`: red, red, blue, red, red, blue, then six `empty` places.
   Given: `{"ask": "how-many-of", "of": {"ball": "blue"}}`, no givens: the empty places draw the length; number options.
   Answer: 4. Options: 2, 3, 4, 6, 8.
   Trap: 2 (counted-the-picture-not-the-question: counts only the blue beads drawn); 6 (wrong-rule: takes every other bead for blue).
5. **Difficulty 5.** "Pick four beads that sit next to each other on the necklace. Which string can they make?"
   Picture: `necklace`: a closed necklace of 9 beads, clockwise from the top red, blue, blue, red, blue, blue, red, blue, blue; then, `newRow`, five open strings of four beads labelled A to E: (A) red, blue, red, blue; (B) blue, blue, blue, red; (C) red, red, blue, blue; (D) blue, red, blue, blue; (E) red, blue, blue, blue.
   Given: `{"ask": "part-of-ring"}`, no givens; text options "A" to "E", the labels of the strings drawn in the scene, no `choices`.
   Answer: (D). The strings of four the necklace holds are red, blue, blue, red; blue, blue, red, blue; and blue, red, blue, blue, each read either way. No other option is one of them, read forwards or backwards.
   Trap: (A) (wrong-rule: sees red and blue in turn); (E) (off-by-one: puts one blue too many in a group).

## Mistakes
- last-seen: gives the thing just before the "?" again.
- wrong-rule: continues by a rule the row does not have: red and blue in turn for red, red, blue, or one more where it is two more.
- off-by-one: lands one place too far or too short along the repeat, or miscounts the places up to the one asked.
- half-checked: follows one change, such as the turn, and forgets the other, such as the colour.
- wrong-way-turn: moves a mark the wrong way round the tile.
- counted-the-picture-not-the-question: counts only what is drawn, not the whole row the statement names.

## Ways
- look-for-pattern: says the repeating part aloud and marks where each copy starts. Good for every task; the goal of the topic.
- point: points at each thing in turn and says the part in rhythm, "red, red, blue; red, red, blue". Good for the next thing and for a "?" in the middle.
- draw: draws the rest of the string as dots or letters (R R B R R B …) up to the place asked, then counts. Good for a far place and for how-many-of.
- try: on a closed necklace, puts a finger on one bead, reads four from there and checks each option, then moves one bead on, all the way round. Good for part-of-ring.

## How to explain
Clap the pattern: clap, clap, stamp; clap, clap, stamp. "Red, red, blue" is one clap, clap, stamp, so the next one starts again with red. Put a finger under each copy of the part and say aloud where the next copy begins. For a place far along, keep going on paper: draw a dot for each bead until you reach the place. For a turning tile, turn your own hand one side at a time and say the colour each time. On a necklace, walk your finger round and round, because the beads do not stop at the top.

## Pictures
- `line`, style `row`: `things` in a row (up to 12; object ids, balls, shapes, or number cards as `{"card": "7"}`), `{ "ask": true }` at the asked place, `{ "empty": true }` places for how-many-of. No `labels`, `gaps`, `total`, `jumps` or `unseen` on the row: the solver reads only its things, so the gate refuses any of them, and a row whose middle is not shown is refused.
- `necklace`: `beads` (up to 16 a string; balls by colour, shapes, emoji). Use `open` for a string laid flat, with `clasp` halves at its ends, and a closed necklace for beads read clockwise from the top. A closed necklace with a `clasp` is read from the clasp as a string; one without goes round, so its part must fit it a whole number of times, and it has no last place: a "?" on it is asked by missing-in-row, never next-in-row or at-place. `{ "empty": true }` places show the part the child continues (at-place, how-many-of). The necklace of a row question is the scene's only necklace and has no `label` or `cut`. Strings labelled A to E after a necklace marked `newRow` are the options of part-of-ring; six necklaces at most.
- `tiles`, shape `square`, layout `row`, `apart`: a mark that moves (`parts` of `wedge`, `quarter` or `half`, the colour of each its own rule, and `turn` 0 to 3 changed tile by tile for a turn rule) or dots that grow (`dots.count`, at most 9); the last tile `ask`. A row of tiles with dots alone answers by its number; every other row of tiles answers only by picture options. Layout `ring` goes round, as a closed necklace does, with no `centre`; a `grid` is refused.
- `choices`: the picture options (A) to (E) of a row of tiles, each a `tiles` scene of one tile of the row's shape, no two drawn alike (a tile turned so that it looks like another is the same tile). A row of things, beads or number cards answers by its thing or number, and the solver refuses picture options for it; the strings of part-of-ring are drawn in the scene itself, not as `choices`.
- Never drawn: the asked thing itself, which is only a "?" or an empty place; the bead at a far asked place; the count asked for. Dots stop at 9, so a dots row asks for 9 at most.
- Read-off: the topic has no read-off question. The alts list the things, beads and tiles as drawn, never the part that repeats or the step, so every question keeps its key step out of both the picture and the alt. A read-off question, where one comes, is at most a quarter of a topic's tasks.
- Every task shows its picture: the solver answers no task without a scene. A pattern told only in words is another topic.
- The solution picture is the same scene with the "?" or the empty places filled with the right things. For a far place it is the whole string drawn out, up to 16 beads. For part-of-ring it is the necklace with only the right string under it.

## Questions
- `next-in-row` (pattern): what stands at the "?" that ends a row, by a part of 1 to 4 that repeats or by a steady step, each feature of a tile — its mark, its colours, its turn, its dots — by a rule of its own; question `{"ask": "next-in-row"}`, no members; givens none; reads every place of the row — a `line` of style `row`, the one string or necklace (from its first bead, or from its clasp), or `tiles` in a row — with exactly one "?", at its end, and no empty place; refuses a ring (ask missing-in-row); the answer is a {thing} for things and beads, so thing options written as the scene writes them; a {number} for number cards or a row of dots alone, so number options from 0 to 20; and for any other row of tiles a {letter} of a picture option, so picture options (A)–(E) in `choices`. A row no rule tells, or two rules continue differently, proves no answer.
- `missing-in-row` (pattern): what stands at a "?" in the middle of a row, or anywhere round a closed necklace or a ring of tiles; question `{"ask": "missing-in-row"}`, no members; givens none; reads the row as next-in-row does, and refuses a "?" that ends a row (ask next-in-row); the answer and the options as for next-in-row.
- `at-place` (pattern): what stands at a place counted from the start, past what the row draws; question `{"ask": "at-place"}`, no members; givens `{"place": 12}` (1 to 20); reads the row and its empty places, the place an empty place, a place after the row, or a "?" that ends the row and stands for it; refuses a ring, a place the row draws, and a tile whose number label names another place; the answer and the options as for next-in-row.
- `how-many-of` (pattern): how many places of a row hold a thing, once its empty places are filled by its part, or once it runs on to a length; question `{"ask": "how-many-of", "of": {"ball": "blue"}}`, `of` the thing counted, written as the scene writes it, one the row shows; givens `{"length": 12}` (up to 20, more than the places drawn; not for a ring), or none where `empty` places draw the length; reads a row of things or beads, not of tiles, with no "?", that has empty places or a length; the answer is a {number}, so number options. Alternation asks it by the same solver.
- `part-of-ring` (pattern): which labelled string can be read on the closed necklace, from any bead, in either direction; question `{"ask": "part-of-ring"}`, no members; givens none; reads the first necklace of the scene, closed and with no clasp, and two or more `open` strings after it, each with a `label` of its own, no longer than the necklace, with no "?" or empty place; the answer is a {text}, the label of the one string that fits, so text options "A" to "E"; two strings that fit prove no one answer.

## Not allowed
- a row that two different patterns continue in two different ways, or that no part or step tells (the solver proves no answer for it);
- a repeating part longer than four things, or fewer than two whole copies of it shown. The solver takes less, a part shown once whole and again but for its last place (red, blue, red), but a child trusts a part only once they have seen it come back whole: red, blue, red could still be a part of three;
- a growing row past 20, or one whose step changes;
- things the child cannot tell apart at a glance, such as two near shades or two similar animals;
- wrong options that a child would never pick, but at difficulty 1, where up to two options may be things the row never has: from difficulty 2 each wrong option breaks the pattern in a way a child might.
