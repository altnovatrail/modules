---
id: patterns
title: Rows that grow
prerequisites: []
kinds: [growth, line]
picture: 70
solver: [growth, pattern]
questions: [count, added, stage-of, most, total, at-place, place-of-number]
read_off: []
answer: number
limits: {"asks:added": {most: 0, until: 1}, "asks:stage-of": {most: 0, until: 1}, "asks:most": {most: 0, until: 2}, "asks:place-of-number": {most: 0, until: 2}, "asks:total": {most: 0, until: 3}, largest-option: 400}
---

## Idea
A figure or a number grows from stage to stage by a rule. A cross of 5 tiles becomes one of 9, then one of 13: four more each time, one on each arm. The child who sees the rule need not draw stage 20: the middle tile stays, and each of the 20 stages gives 4 tiles, so 1 + 80 = 81. That is the first olympiad step: ask how many times the step was added, which is one time fewer than the number of the stage when the count starts from stage 1. The second is that the step may grow too. A staircase of 1, 3, 6, 10 squares takes 2, then 3, then 4 more, so stage 6 has 1 + 2 + 3 + 4 + 5 + 6 = 21, and not 10 + 4 + 4 = 18. The third is to go back: a row of hexagons takes 6 matches and then 5 for each new one, so 41 matches are 6 and seven fives, stage 8. Double the stage is not double the count: stage 5 of the cross has 21 tiles, stage 10 has 41, not 42. Grade 2 found the next thing of a row and a far place of a row that repeats; grade 3 finds the rule of growth, goes far by it and comes back from a count to its stage. No topic of grade 2 is absorbed here. A row that repeats the same part is remainders', a chain of operations with a way back is rules', and matches moved or taken from one drawn figure are matchsticks'.

## The learner can
- compare neighbouring stages and say how many are added, and where in the figure they go;
- tell a step that stays the same from one that grows by the same amount each time;
- find a far stage of a steady row: the first count and the step so many times, 4 + 9 × 6;
- find a stage of a row whose step grows, by a table with the step written between the counts;
- split a figure into a part that stays and a part that grows, or into its rows;
- go back from a count to its stage: take off the first count, then share the rest by the step;
- find the last stage that can be built from so many tiles, and see that some are left over;
- add the first five or six stages together, in pairs that make tens.

## Harder
- stage 5 or 6 of a drawn figure with a steady step (difficulty 1) → stage 10 to 20 (2) → stage 30 to 50 by the part that stays and the part that grows (3)
- a row of numbers told in a story, the 10th place (2) → the 20th to 40th (3) → a row whose step grows, the 8th to 12th place (4)
- how many are added from one stage to the next, when the step grows: `added` for stage 5 (2) → for stage 10 (3 and 4)
- a step that stays (1 to 3) → a step that grows by one or two, stage 6 to 8 (3) → a step that grows by three or more (4)
- which stage has exactly so many (2 and 3) → the last stage so many tiles can build, some left over (3 and 4)
- one stage → all the stages up to one together (4 and 5)
- the coloured tiles of a bordered square, 8, 12, 16: of stage 6 (2) → the 36 white ones of a stage told, its coloured ones asked (4)
- stages 1, 2 and 3 drawn → stages 2, 3 and 4 drawn, so that the first count, which every far stage starts from, is found by going one step back (3 to 5)
- the figure drawn → told in words, with its first three counts (2 to 4)

The rules of growth to draw from, so that no two tasks of the 21 share one with the same question: a steady step — `tile-crosses`, `tile-ells`, `dot-frames`, `dot-ells`, `dot-crosses`, `stick-triangles`, `stick-hexagons`, `stick-ladders`, the border of `tile-borders`; a growing step — `tile-stairs`, `dot-triangles`, `tile-pyramids`, `tile-rectangles`, `dot-rectangles`, `dot-hexagons`, `stick-stairs`, `stick-big-triangles`, `card-houses`. Some hold the same counts, so they are one rule here: the two crosses; the two ells and `stick-triangles`; `tile-stairs` and `dot-triangles`; the two of rectangles. Stories for a row of numbers: seats in the rows of a tent, pages read each day, steps of a training plan, shells put down each morning, candles lit each evening.

## Examples
1. **Difficulty 1.** "The crosses grow in the same way each time. How many tiles does stage 6 have?"
   Picture: `growth`, rule `tile-crosses`, colour green, stages 1, 2 and 3 (5, 9 and 13 tiles), `ask` 6. Solution picture: the same rule, stages 4, 5 and 6.
   Answer: 25 (the middle tile and 4 more for each stage: 1 + 6 × 4). Options: 21, 24, 25, 26, 29.
   Trap: 26 (doubled-the-place: doubles the 13 of stage 3); 24 (wrong-rule: gives every stage 4 tiles and no middle one); 21 (off-by-one: stops at stage 5); 29 (off-by-one: goes on to stage 7).
   Given: `{"ask": "count", "stage": 6}` (growth), no givens; number options.
2. **Difficulty 2.** "The front row of a circus tent has 4 seats. Every row behind it has 6 seats more than the row before. How many seats does row 10 have?"
   No picture. Hidden scene: `line`, style `row`, number cards 4, 10, 16. Solution picture: `line`, style `row`, cards 4, 10, 16, 22, 28.
   Answer: 58 (row 10 is nine steps after row 1: 9 × 6 = 54, 4 + 54). Options: 52, 56, 58, 60, 64.
   Trap: 64 (off-by-one: adds the step ten times); 60 (wrong-rule: gives 6 seats to each of the 10 rows); 56 (doubled-the-place: doubles the 28 of row 5); 52 (off-by-one: gives row 9).
   Given: `{"ask": "at-place"}` (pattern), givens `{"place": 10}`; number options.
3. **Difficulty 3.** "The rows of matches grow in the same way each time. One stage has exactly 51 matches. Which stage is it?"
   Picture: `growth`, rule `stick-hexagons`, stages 1, 2 and 3 (6, 11 and 16 matches), no `ask`. Solution picture: the same picture.
   Answer: 10 (6 for the first; 51 − 6 = 45, and 45 ÷ 5 = 9 more hexagons). Options: 5, 8, 9, 10, 11.
   Trap: 9 (off-by-one: counts the nine steps and forgets the first stage); 11 (off-by-one: counts the first stage twice); 8 (wrong-rule: gives 6 matches to every hexagon, 48 for eight); 5 (answered-other-question: gives the matches added each time).
   Given: `{"ask": "stage-of", "count": 51}` (growth), no givens; number options.
4. **Difficulty 4.** "The houses of cards grow in the same way each time. How many cards does the house of stage 6 need?"
   Picture: `growth`, rule `card-houses`, stages 1, 2 and 3 (2, 7 and 15 cards), `ask` 6. Solution picture: the same rule, stages 3 and 4.
   Answer: 57 (5, then 8 are added, so 11, 14 and 17 come next: 15, 26, 40, 57). Options: 30, 39, 40, 47, 57.
   Trap: 39 (wrong-rule: adds 8 each time from stage 3 on); 30 (doubled-the-place: doubles the 15 of stage 3); 47 (missed-carry: takes 26 + 14 as 30); 40 (off-by-one: stops at stage 5).
   Given: `{"ask": "count", "stage": 6}` (growth), no givens; number options.
5. **Difficulty 5.** "Sami builds the staircases one by one, from stage 1 to stage 6. He keeps them all. How many tiles does he use altogether?"
   Picture: `growth`, rule `tile-stairs`, colour orange, stages 1, 2 and 3 (1, 3 and 6 tiles), `ask` 6. Solution picture: the same rule, stages 3, 4, 5 and 6.
   Answer: 56 (1 + 3 + 6 + 10 + 15 + 21). Options: 20, 21, 35, 46, 56.
   Trap: 21 (stopped-early: gives stage 6 alone); 35 (off-by-one: adds only the first five); 46 (wrong-rule: goes on by three each time, 1, 3, 6, 9, 12, 15); 20 (doubled-the-place: doubles the 10 of the three stages drawn).
   Given: `{"ask": "total", "upto": 6}` (growth), no givens; number options.

## Mistakes
- wrong-rule: adds the same each time where the step itself grows, or gives every stage the full step and forgets the part that stays.
- doubled-the-place: doubles the count of a stage for the stage twice as far.
- off-by-one: adds the step once too often or once too seldom, or stops a stage too early or too late.
- answered-other-question: gives how many are added, or how many the stage holds, where the other is asked.
- stopped-early: gives the last stage where all the stages together are asked, or what is left after the first stage is taken off.
- missed-carry: drops a ten or a hundred when the step is added: 26 and 14 as 30.

## Ways
- look-for-pattern: looks for what stays and what is added from one stage to the next, and says it in one sentence. The goal of the topic.
- make-a-table: writes the stage above and the count below, and the step between two counts. The goal where the step grows.
- count-in-steps: counts on by the step, a finger for each stage. Good for a near stage and for checking a far one.
- draw: draws the next stage and colours what is new. Good for finding the rule, never for a far stage.

## How to explain
Lay stage 2 on top of stage 1 and look at what is new. Then do the same with stage 3 and stage 2. Is the new part as big each time, or does it grow? If it stays the same, count how many times it is added. From stage 1 to stage 5 there are only four steps, for the first stage is there already. If the new part grows, make a table and write what is added between the counts. Those numbers make a row of their own, and it is easy to go on. To go back, take off the first stage and share what is left by the step.

## Pictures
- `growth`: a `rule`, two to four `stages` from 1 to 8 side by side, and `ask` for the stage in question, a "?" in a dashed box; `color` for tiles, dots and cards. The picture writes "Stage 1" under each figure, so the statement says "stage", never "figure 6" for it. The rules asked with a growing step draw three stages at least, so that both steps are seen.
- `line`, style `row`: number cards for a row told in a story, the first three where the step stays, the first four where it grows. It is mostly the hidden scene; no `labels`, `gaps` or `jumps` in it, for the solver reads only the cards.
- Never drawn: the stage asked, a stage next to it, the step written between two stages, and for `stage-of` and `most` a "?" of any stage, which the solver refuses.
- The picture's words name each drawn stage's count and shape, "Stage 2: 9 tiles, a cross", which are facts, never the rule in numbers or the count of the stage asked.
- Read-off: none. A drawn stage's count is never the answer.
- Six or seven of the 21 tasks have no picture: the statement tells the first count and the step, or the first three or four counts. Their hidden scene is the row of cards, or the `growth` figure the story describes.
- The solution's picture draws the later stages that fit, or the row of cards as far as five or six places.

## Questions
- `count` (growth): how many tiles, dots, matches or cards a stage holds; question `{"ask": "count", "stage": 6}`, with `"part": "coloured"` or `"white"` for `tile-borders` alone; no givens; reads `rule`, and `ask`, which must be the stage asked; answer {number}; refuses a `part` of another rule. Stages up to 50 where the step stays, up to 12 where it grows.
- `added` (growth): how many more a stage holds than the one before; question `{"ask": "added", "stage": 5}`, `stage` at least 2, `part` as above; no givens; reads the same; answer {number}. Asked only where the step grows.
- `stage-of` (growth): which stage holds exactly so many; question `{"ask": "stage-of", "count": 51}`; no givens; reads `rule`; answer {number}; no answer where no stage does; refuses a scene with `ask`.
- `most` (growth): the last stage that so many can build; question `{"ask": "most", "count": 60}`, which is stage 7 of `tile-pyramids`, 49 tiles; no givens; reads `rule`; answer {number}; refuses a scene with `ask`. The statement says one stage is built, not all of them.
- `total` (growth): how many the stages from 1 to `upto` hold together; question `{"ask": "total", "upto": 6}`; no givens; reads `rule`, and `ask`, which must be `upto`; answer {number}. `upto` 5 or 6, so that a stage not drawn comes before it.
- `at-place` (pattern): the number at a far place of a row of number cards; question `{"ask": "at-place"}`; givens `{"place": 10}`, 1 to 100, past what the row draws; reads every card; answer {number}. It reads a steady step from three cards of one or two digits, and an answer up to 99.
- lacks range (pattern): numbers of a row up to 1000, now 99, in `at-place`: a card of one to three digits is read as a number, and the answer may be from 0 to 1000; past that there is none, as now past 99. Example: cards 5, 14, 23, place 40, answer 356.
- lacks range (pattern): a step that itself grows, in `at-place`: from four numbers shown or more, where the differences between neighbours are not all equal and grow or shrink by one same whole number, the row goes on by that rule, beside the rules there are. With three numbers shown it is not tried, and an answer below 0 or above 1000 is none. Example: cards 2, 3, 5, 8, place 10, answer 47, for 1, 2, 3 … 9 are added.
- lacks question `place-of-number` (pattern): at which place of a growing row a number stands; question `{"ask": "place-of-number"}`, no members; givens `{"number": 66}`, a whole number from 1 to 1000; reads every card of a `line` of style `row`, by the steady or the growing step `at-place` finds; answer {number}, the place counted from the start, up to 100; no answer where the row steps over the number; refuses a row that shows the number, one with a "?" or an empty place, and one that repeats a part. Example: cards 3, 10, 17, number 66, answer 10.

## Not allowed
- a row or a string that only repeats a part: that is remainders';
- a machine or a rule with × or ÷ run on a number, and any way back through several operations: that is rules';
- a row that doubles each time, or whose steps repeat, such as 1 more, 2 more, 1 more;
- a row told by fewer than three numbers and no rule in words, or by three numbers where the step grows;
- `stick-squares` as a figure: squares of matches in a row are matchsticks' own; and the length round a figure, which is lengths';
- the rule in letters, a formula, or "the nth stage";
- `total` below difficulty 4, `most` and `place-of-number` below difficulty 3, `stage-of` and `added` at difficulty 1;
- an option or a count above 400, a stage above 50, or a growing step past stage 12;
- a multiplication outside the times tables and whole tens: 29 × 4 is told as 30 × 4 less 4;
- the words "easy pattern" or a hint in the statement that the step grows.
