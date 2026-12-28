---
id: patterns
title: Rows and figures that grow
prerequisites: []
kinds: [growth, line]
picture: 55
solver: [pattern, growth]
questions: [at-place, place-of-number, first-past, count, added, stage-of, most, total, perimeter]
read_off: []
answer: number
limits: {"asks:first-past": {most: 0, until: 1}, "asks:most": {most: 0, until: 2}, "asks:total": {most: 0, until: 2}}
---

## Idea
A row such as 5, 7, 11, 17, 25 has no one step, but its STEPS have a rule: 2, 4, 6, 8. So the child stops looking at the row and looks at the row of the steps. Any far number is the first number and all the steps before it: number 12 is 5 and the eleven steps 2 + 4 + … + 22. That is 5 + 132 = 137, and nobody has to write the twelve numbers.
Two rows of steps come back so often that they have a figure of their own. The steps 2, 3, 4, 5 build triangles: 1, 3, 6, 10. The steps 3, 5, 7, 9 build squares: 1, 4, 9, 16, for each new layer goes along two sides of the square and round its corner. So 1 + 3 + 5 + 7 is 4 rows of 4, and the first 12 odd numbers make 12 rows of 12.
The same thought turned round finds the place: which stage takes so many tiles, and which is the largest that a box of tiles can build.
The olympiad step is that move from the row to its steps, and seeing a square or a triangle hidden in them: 2, 5, 10, 17 is each square and one more.
Left to grade 4 are a row that multiplies, two steady rows in one, a sum by pairs from its ends and the middle number of a row; nothing is absorbed here. The value of one long sum is clever-counting's, all the figures inside ONE drawing are figure-counting's, a row that repeats a part is remainders', and what can never come is alternation's.

## The learner can
- write the steps between the numbers of a row and find their rule;
- find a far number, places 12 to 40, as the first number and all the steps before it;
- count those steps: one fewer than the place;
- see square numbers and triangle numbers in a row, also with one more or one less each time;
- say how many pieces a growing figure takes at a far stage, and how many are new at that stage;
- find the stage that takes so many pieces, or the last one a given heap can build;
- find the first number of such a row above a bound, and its place;
- part two rows that take turns when one of them has growing steps.

## Harder
- how many tiles are new at a far stage (difficulty 1) → a far stage that is a square or a triangle (1 and 2) → a figure with a first piece and growing layers, hexagons or houses of cards (3 and 4)
- a row with steps 1, 2, 3 … at place 12 to 15, the steps told in words (1) → steps by the same amount, found from the numbers, place 15 to 25 (2 and 3) → steps that start at any number and grow by 3, 4 or 5, place 20 to 40 (4)
- the stage that takes exactly so many, a square (2) → at which place a number stands (3) → the first number above a bound (3 and 4) → the last stage a heap can build (3 to 5)
- the border and the middle of a square, each by its own rule: the stage with so many border tiles (2), how many white tiles a far stage has (3)
- the way round a far staircase, which grows by the same each time though the tiles do not (3)
- two rows that take turns, one with growing steps, place 18 to 30 (3 and 4)
- all the stages up to a far one built together (4 and 5)
- the pool and the reference tasks, about: 5 far numbers of a row, 5 places or first numbers above a bound, 3 of two rows in one, 5 far stages, 5 stages found from a count, 3 of new pieces, the way round or all the stages.
- stories, each with numbers of its own: a mosaic laid round a stone, towers of tins, houses of cards, seats of a round theatre whose rows grow faster and faster, a snowflake of beads, a flower bed with rings, a frame of tiles round a pool, a game that gives more points each level, a cake with layers, matches laid in triangles.

## Examples
1. **Difficulty 1.** "Oskar lays a square of tiles. At each stage he adds tiles until the next larger square is full. How many new tiles does he add to turn stage 9 into stage 10?"
   Picture: `growth`, rule `tile-squares`, colour blue, stages 1, 2 and 3 (1, 4 and 9 tiles), `ask` 10. Solution picture: the same rule, stages 3 and 4.
   Answer: 19 (10 × 10 − 9 × 9; one new row of 9, one new column of 9 and the corner). Options: 17, 18, 19, 21, 100.
   Trap: 17 (off-by-one: gives what turns stage 8 into stage 9); 21 (off-by-one: gives what turns stage 10 into stage 11); 18 (doubled-the-place: doubles the 9 new tiles of stage 5); 100 (answered-other-question: gives all the tiles of stage 10).
   Given: `{"ask": "added", "stage": 10}` (growth), no givens; number options.
2. **Difficulty 2.** "The tile towers grow in the same way each time. Which stage takes exactly 225 tiles?"
   Picture: `growth`, rule `tile-pyramids`, colour orange, stages 1, 2 and 3 (1, 4 and 9 tiles), no `ask`. Solution picture: the same rule, stages 3 and 4.
   Answer: 15 (the rows hold 1, 3, 5 … tiles, which make a square: 15 × 15 = 225). Options: 14, 15, 16, 29, 113.
   Trap: 14 (off-by-one: 14 × 14 is 196, one stage short); 16 (off-by-one: 16 × 16 is 256, one stage too far); 29 (answered-other-question: gives the tiles of the bottom row); 113 (answered-other-question: gives the stage whose bottom row alone holds 225).
   Given: `{"ask": "stage-of", "count": 225}` (growth), no givens; number options.
3. **Difficulty 3.** "Ivo writes a row of numbers: 4, 6, 10, 16, 24 and so on. He goes on by the same rule. What number stands at place 20?"
   No picture. Hidden scene: `line`, style `row`, number cards 4, 6, 10, 16, 24. Solution picture: the row of the steps, cards 2, 4, 6, 8, 10, 12.
   Answer: 384 (nineteen steps, 2 + 4 + … + 38 = 380, and the first number 4). Options: 144, 188, 346, 380, 384.
   Trap: 144 (wrong-rule: goes on by 8 each time, 24 + 15 × 8); 188 (doubled-the-place: doubles the 94 of place 10); 346 (off-by-one: adds only eighteen steps); 380 (stopped-early: adds the steps and leaves out the first number).
   Given: `{"ask": "at-place"}` (pattern), givens `{"place": 20}`; number options.
4. **Difficulty 4.** "Suri writes 1, 60, 4, 57, 9, 54, 16, 51, 25 and goes on in the same way. What number stands at place 25?"
   No picture. Hidden scene: `line`, style `row`, number cards 1, 60, 4, 57, 9, 54, 16, 51, 25. Solution picture: cards 1, 4, 9, 16, 25, 36.
   Answer: 169 (place 25 is the thirteenth odd place; that row is 1 × 1, 2 × 2, 3 × 3 …, so 13 × 13). Options: 97, 144, 169, 196, 625.
   Trap: 144 (off-by-one: gives the twelfth number of the right row); 196 (off-by-one: gives the fourteenth); 625 (two-rows-as-one: counts all 25 places in one row, 25 × 25); 97 (wrong-rule: goes on from 25 by 9 each time, eight times).
   Given: `{"ask": "at-place", "turns": 2}` (pattern), givens `{"place": 25}`; number options.
5. **Difficulty 5.** "Look at the houses of cards. They get taller by the same rule. Nadia wants one house only, the tallest that 500 cards can make. Which stage will it be?"
   Picture: `growth`, rule `card-houses`, stages 1, 2 and 3 (2, 7 and 15 cards), no `ask`. Solution picture: the same rule, stages 3 and 4.
   Answer: 18 (each new storey takes 3 cards more than the last: 2 + 5 + 8 + … + 53 is 9 pairs of 55, 495 cards; the next storey needs 56). Options: 5, 17, 18, 19, 63.
   Trap: 19 (off-by-one: takes the stage that needs 551 cards); 17 (off-by-one: stops one storey early); 5 (answered-other-question: gives the cards left over); 63 (wrong-rule: adds 8 cards for every storey after the third).
   Given: `{"ask": "most", "count": 500}` (growth), no givens; number options.

## Mistakes
- wrong-rule: goes on by the last step it sees, the same each time, though the steps themselves grow.
- doubled-the-place: takes twice the number for twice the place, as if the row grew evenly.
- off-by-one: adds as many steps as the place says, not one fewer, or gives the stage before or after.
- stopped-early: adds up the steps and leaves out the first number, or gives one step for the whole.
- answered-other-question: gives the place for the number, all the pieces for the new ones, one layer for the figure, or what is left over.
- two-rows-as-one: counts every place in one row, though two rows take turns.

## Ways
- look-for-pattern: writes the steps under the row and looks for THEIR rule, or for squares and triangles. The goal for this topic.
- pair-the-ends: adds the steps up by the first and the last, the second and the last but one. The goal for a far number.
- make-a-table: writes the stage above, the pieces below, and the new pieces between. Good for a place or a last stage.
- draw: draws the new layer in another colour, or moves the rows of a figure into a square. Good for seeing why the steps grow.
- count-in-steps: goes on from a near stage by its next steps. Good for the last two or three stages.

## How to explain
Do not stare at the row. Write under it what is added each time, and read that second row by itself. Does it stay the same, or does it grow by a rule of its own? Now think of a far number as a tower: at the bottom the first number, and on it every step up to there. How many steps are that? Count the gaps, not the numbers. Then add the steps the short way, from both ends. With a figure, colour only what is new at each stage. Where does the new layer lie? Sometimes the pieces can be moved into a full square, and then no adding is needed at all.

## Pictures
- `growth`: a `rule`, two to four `stages` from 1 to 8 side by side, and `ask`, up to 1000, for the stage in question. On a phone three stages; with `ask` never four, for the figures and their names get small. The picture writes "Stage 1" under each figure, so the statement says "stage".
- Rules with growing steps: `tile-squares`, `dot-squares` and `tile-pyramids` are squares; `tile-stairs` and `dot-triangles` add 2, 3, 4 …; `tile-rectangles` and `dot-rectangles` add 4, 6, 8 …; `stick-big-triangles` add 6, 9, 12 …; `stick-stairs` add 6, 8, 10 …; `stick-grids` add 8, 12, 16 …; `dot-hexagons` add 6, 12, 18 …; `dot-pentagons` add 4, 7, 10 …; `card-houses` add 5, 8, 11 …; `stick-rhombi` add 11, 17, 23 …, and are drawn without `ask`, for beside its box their matches crowd too closely to be counted.
- Rules with a steady step — `dot-frames`, `dot-crosses`, `stick-squares` and the like — serve only beside a growing part: `tile-borders` has a border by the same 4 more each time and a middle that is a square.
- `line`, style `row`: number cards, each a text of digits, whole numbers to 10 000. Five cards for one row. Two rows in one take nine, or ten where the growing row has the even places, so that five of its numbers stand there. A row holds at most 12 cards, at most 8 with a card of four digits; more than 8 are small on a phone, so two rows in one are told in words, and their cards are the hidden scene. No `labels`, `gaps` or `jumps`: the solver reads the cards alone.
- About eleven or twelve of the 26 tasks have no picture: the statement writes the first five numbers, nine or ten of two rows in one, or tells the first number and how the steps grow. Their hidden scene is the row of cards.
- Never drawn: the steps between the cards, the stage asked or the one beside it, a new layer in another colour, the two rows apart.
- Read-off: none. The words of a picture name each drawn stage's count and rows, never the rule or a far stage.
- The solution's picture shows two neighbour stages, or the row of the steps.

## Questions
- `at-place` (pattern): the number at a far place of a row of cards; question `{"ask": "at-place"}`; givens `{"place": 20}`, past what the row draws; reads every card; answer {number}. A growing step is told by four cards side by side whose steps grow or shrink by one same whole number. Refused by its proof where each card is also the sum of the two before it: 4, 6, 10, 16 tells nothing, 4, 6, 10, 16, 24 does. So a row shows five cards. No answer above 10 000 or below 0.
- `turns` (pattern), a member of `at-place`, `"turns": 2`: two rows in one, the odd places one and the even places the other; the solver takes four cards for the row with growing steps and three for a steady one, but a task shows five of the growing one, so nine cards at least, ten where that row has the even places. Refused where one rule tells the whole row.
- `place-of-number` (pattern): at which place a number stands; question `{"ask": "place-of-number"}`; givens `{"number": 383}`; reads every card; answer {number}: 3, 5, 9, 15, 23 gives 20. Refused where a card shows it; no answer where the row steps over it.
- `first-past` (pattern): the first number of the row above a bound; question `{"ask": "first-past", "tell": "place"}`, or `"tell": "number"`; givens `{"past": 1000}`; reads every card; answer {number}: 3, 7, 13, 21, 31 gives place 32. "Above" is more than the bound.
- `count` (growth): how many pieces a far stage takes; question `{"ask": "count", "stage": 20}`, and of `tile-borders` `"part": "coloured"` or `"white"`; reads `rule` and `ask`, which must be the stage asked; answer {number}: `dot-hexagons`, stage 20, gives 1141.
- `added` (growth): how many more pieces a stage takes than the one before; question `{"ask": "added", "stage": 10}`, `part` as above; reads `rule` and `ask`; answer {number}.
- `stage-of` and `most` (growth): the stage that takes exactly so many, or the last one so many can build; question `{"ask": "most", "count": 500}`, `part` as above; reads `rule`; answer {number}; both refuse a scene with `ask`, and `stage-of` has no answer where no stage takes just so many. `tile-borders` with 60 coloured tiles gives stage 14. The statement of `most` says that ONE figure is built.
- `total` (growth): how many pieces the stages from 1 to a far one take together; question `{"ask": "total", "upto": 10}`; reads `rule`; answer {number}: `dot-triangles` up to 10 gives 220. Here only for a figure whose steps grow; frames, whose step stays, are clever-counting's.
- `perimeter` (growth): the way round the tiles of a stage, in sides of a tile; question `{"ask": "perimeter", "stage": 25}`; reads `rule` and `ask`, of a tile rule alone; answer {number}: `tile-stairs`, stage 25, gives 100.
- The solver does not prove that the adding can be done the short way, nor that "the same rule" is the only one a child can see: the writer watches both.

## Not allowed
- a row with one steady step alone, a row that multiplies, a sum of a row asked for itself, or a number from the sum: grade 4's or clever-counting's;
- a row that repeats a part: remainders'; two kinds in turn, or what can never be: alternation's; a figure to be searched for smaller ones: figure-counting's;
- a place below 10 or a stage below 8 asked, which a child reaches by writing on; the first number above a bound at difficulty 1, the last stage or all the stages together below 3;
- a row whose steps multiply, or in which each number is the sum of the two before it;
- a row told by four cards or fewer with growing steps, or a rule that two readings fit;
- all the stages together where more than twelve must be added one by one;
- a bound that a number of the row meets exactly, where "more than" could be misread;
- the row 2, 5, 10, 17, 26 with place 20, which stands in the plan of this course; the big triangles of matches at stage 20 and the last staircase of tiles that a heap builds, which grade 4 asks;
- a number, an option or a count above 10 000; the rule in letters, a formula, "the nth", a small raised 2, or the words "square number" with no picture or words of what it is.
