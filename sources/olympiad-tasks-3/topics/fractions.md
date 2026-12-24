---
id: fractions
title: Parts of a whole
prerequisites: [equal-groups, area]
kinds: [fraction, bars]
picture: 60
solver: [fraction, bars]
questions: [which-figure-share, parts-to-colour, value, left-after, whole-from-part, largest-share]
read_off: []
answer: both
limits: {"asks:which-figure-share": {most: 0, from: 3}, "asks:parts-to-colour": {most: 0, from: 4}, "asks:whole-from-part": {most: 0, until: 1}}
---

## Idea
A half, a third and a quarter are one of two, three or four equal parts of a whole: a third of 24 is
24 ÷ 3 = 8. The learner takes such a part of an amount or a shape, then a part of what is left, and goes
back from a part to the whole. The olympiad step is that the whole changes: a quarter of 24 pieces is 6,
18 are left, and a third of what is left is a third of 18, so 6 again, not 8. Going back works the same
way: when a third is gone, what is left is two of three equal parts, so 10 left means 5 in one part and
15 in the whole. A drawn bar shows it: cut the bar, cross out the part, and cut only what is left. More
parts make a smaller part, so a quarter of a cake is less than a third of it; but a quarter of 36 is 9
and a third of 24 is 8, so the whole counts too. The topic is new in grade 3. Grade 2, in its equal
groups, found a half and a quarter of a number and of a shape; a third, a part of what is left and the
way back to the whole are this grade's. The words "a half of", "a third of" and "a quarter of" are this
topic's. "3 times as many" with a sum or a difference is compare-groups; a
number that goes through ÷ 3 in a machine is rules; sharing out with some left over is equal-groups;
cutting a figure into parts of one shape is cutting.

## The learner can
- say that a half, a third and a quarter need two, three and four equal parts;
- find a half, a third or a quarter of an amount by the times tables;
- see a third in two of six equal parts, or a quarter in three of twelve;
- say what is left when a part is taken, as the other equal parts;
- take the next part of what is left, not of the whole;
- go back: from one part to the whole, and from what is left to the whole;
- tell that a third is more than a quarter of the same whole, and that of two wholes the amounts decide.

## Harder
- a figure that is a third red, its parts equal (difficulty 1) → its red parts apart, or parts not equal (2)
- how many more parts to colour: a third of 12 (1) → some coloured already (1 and 2) → a figure of 24 or more (3)
- one part taken and what is left (1) → two parts, each of the whole, and what is left (2) → the second part taken of what is left (3) → who took how many at the second step (3) → three parts (4 and 5)
- back to the whole: a part is known (2) → what is left is known (2 and 3) → after two parts (4) → after three (5)
- which is more: parts of one whole (2) → parts of five different amounts (3 and 4)
- two parts of one whole compared, a half and a quarter with the difference known (4) → a third and a quarter of twelve parts (4 and 5)
- a spread for the 21 tasks: `left-after` 6, two of them the second part; `whole-from-part` 5; `value` 4; `parts-to-colour` 2; `which-figure-share` 2; `largest-share` 2; drawn are four of `left-after`, two or three of `value` and five or six of the last three
- stories: a chocolate bar, a ribbon, a book read in three days, a walk with stops, beads on a string, a bed of tulips, a box of buttons, a tank of water, stickers, an hour of practice

## Examples
1. **Difficulty 1.** "Suki sews a blanket from square patches. A third of all the patches must be red. How many more red patches does she need?"
   Picture: fraction — one rectangle, a `grid` of 3 rows of 8 equal parts, all white but two red: row 1, column 1, and row 2, column 6. The solution's picture: eight red parts.
   Answer: 6 (3 × 8 = 24 patches; 24 ÷ 3 = 8 must be red; 8 − 2 = 6).
   Options: 2, 4, 6, 8, 22.
   Trap: 8 (stopped-early: all the red patches, those sewn already too); 2 (answered-other-question: the red patches there are now); 4 (wrong-operation: shares the patches by four, not by three); 22 (answered-other-question: all the patches that are not red).
   Given: `{"ask": "parts-to-colour", "share": "1/3"}`, no givens; number options.
2. **Difficulty 2.** "A third of the ribbon is red. The rest of it is blue. How long is the whole ribbon?"
   Picture: bars — one bar of a red part of 1 unit and a blue part of 2 units, a brace above the blue part with 18, a brace below the whole bar with "?", unit m, facts 9 and 18.
   Answer: 27 (the blue rest is two equal parts, 18 ÷ 2 = 9; the whole is 3 × 9 = 27).
   Options: 9, 24, 27, 36, 54.
   Trap: 9 (stopped-early: the red part alone); 24 (rest-taken-as-whole: adds a third of the blue part); 36 (wrong-operation: doubles the blue part, as if it were a half); 54 (wrong-operation: takes the blue part for a third, times three).
   Given: `{"ask": "value"}`, no givens; number options.
3. **Difficulty 3.** "Friends share this chocolate bar. First Mia takes a third of it. Then Leo takes a quarter of what is left. How many pieces are left now?"
   Picture: fraction — one rectangle, a `grid` of 4 rows of 6 equal parts, all brown. The solution's picture: Mia's two columns red, Leo's column yellow.
   Answer: 12 (24 ÷ 3 = 8, 24 − 8 = 16; 16 ÷ 4 = 4, 16 − 4 = 12).
   Options: 4, 8, 10, 12, 16.
   Trap: 10 (rest-taken-as-whole: gives Leo a quarter of the whole bar); 16 (stopped-early: what is left after Mia); 4 (answered-other-question: the pieces Leo takes); 8 (answered-other-question: the pieces Mia takes).
   Given: `{"ask": "left-after"}`, givens `{"takes": [{"share": "1/3"}, {"share": "1/4"}]}`; number options.
4. **Difficulty 4.** "Half of Zoe's stickers are animals, and a quarter are stars. The rest are flowers. There are 8 more animals than stars. How many stickers does she have?"
   No picture. Hidden scene: bars — three bars, all of 4 units, animals of 2 units and stars of 1 unit, a brace from the end of stars to the end of animals with 8, a brace over the bar all with "?", facts 32, 16 and 8. The solution draws it.
   Answer: 32 (a half is two quarters, so the 8 more are one quarter; 4 × 8 = 32).
   Options: 8, 14, 16, 24, 32.
   Trap: 16 (stopped-early: the animals alone); 8 (answered-other-question: the stars); 24 (answered-other-question: animals and stars, without the flowers); 14 (wrong-operation: adds a half of 8 and a quarter of 8 to the 8).
   Given: `{"ask": "value"}`, no givens; number options.
5. **Difficulty 5.** "Nia gives Omar a quarter of her shells. Then Pia gets a third of what is left. Then Raj gets half of what is still left. Now Nia has 9 shells. How many did she have at first?"
   No picture. Hidden scene: fraction — one bar, uncut, yellow. The solution's picture: bars, one bar of four equal units, one each for Omar, Pia, Raj and Nia.
   Answer: 36 (9 is half, so 18 before Raj; 18 is two of three parts, so 27 before Pia; 27 is three of four parts, so 36 at first).
   Options: 18, 27, 30, 36, 216.
   Trap: 18 (stopped-early: undoes Raj's part alone); 27 (stopped-early: undoes two parts of three); 30 (rest-taken-as-whole: adds a third and a quarter of what stayed, not of what was there before); 216 (wrong-operation: multiplies 9 by two, by three and by four).
   Given: `{"ask": "whole-from-part"}`, givens `{"takes": [{"share": "1/4"}, {"share": "1/3"}, {"share": "1/2"}], "left": 9}`; number options.

## Mistakes
- rest-taken-as-whole: takes the second part of the whole, not of what is left; or, going back, adds a third of what stayed.
- stopped-early: gives what is left after the first part, one part for the whole, or a half where a quarter is asked.
- answered-other-question: gives what was taken for what is left, one child's part for another's, or two parts without the rest.
- wrong-operation: multiplies by three where it shares, or takes what is left for the part named.
- bigger-name-bigger-part: takes a quarter for more than a third, as 4 is more than 3.
- unequal-parts: takes one of three parts for a third though the parts are not equal.

## Ways
- draw-bars: draws the whole as a bar, cuts it into equal parts, crosses out what is taken, and cuts only what is left for the next part. The goal of the topic.
- work-backwards: starts from what is left at the end and asks before each step how many equal parts that is. The goal for the whole from its part.
- draw: colours the parts on a squared copy of the figure, and rings equal groups of parts. Good for parts to colour.
- act-it-out: shares real beads or buttons into equal heaps and takes a heap away. Good for a first try at a part of what is left.
- try: tries an option as the whole and walks through the story. Good for checking.

## How to explain
Draw the whole as a long bar. For a quarter, cut it into four equal parts; for a third, into three. Cross
out the part that is taken and look at what is left: that is your new whole. The next part is cut from it
alone, never from the part that is gone. To go back, ask what is left in parts: when a third is gone, two
equal parts of three are left. Find one part, then put all three together. When two amounts are compared,
remember that more parts make each part smaller, but a big whole can still have the bigger part. Check your
answer by telling the story again from the start.

## Pictures
- fraction draws a circle, a bar, a square or a rectangle cut into equal parts, at most 48, some coloured.
  For `left-after` it is one figure all of one colour, a chocolate bar or a bed of flowers, and the child
  counts its parts; for `whole-from-part` it is hidden, or a bar uncut. For `which-figure-share` five small
  figures stand in a row, labelled A to E, at most 12 parts each, one or two of them cut unequally by
  `sizes`; for `largest-share`, five bars of one length one under another, labelled; with `wholes` they are
  hidden, since bars of one length would deny the different amounts. A label has at most 3 characters. Figures
  of one size are cut alike: a `grid` comes out smaller than a figure in columns, each cut into rows.
- bars draws at most three bars in equal units with one "?"; the units show the parts the statement names,
  so it is drawn at difficulties 2 and 3, where one part is still to be found and put together; from
  difficulty 4 it is hidden, for it would show that a half is two quarters. A second part of what is
  left is never drawn in the statement. A place on a bar is a letter or two, which the statement names, and the
  braces of such a bar stand above it.
- Never drawn: a part taken away, a number on a part that is asked, a part written with a line.
- A task with no picture gives every number in words or digits; its hidden scene is an uncut bar or bars.
- The solution's picture is the bar cut, its parts in colours, a name on each part of one unit, or on a
  brace over a longer one.
- Read-off: none. The words tell each part's colour and how a figure is cut, never which share it is; where
  a figure is a grid, the key is neither its rows nor the parts of a row.

## Questions
- `which-figure-share` (fraction): the one labelled figure whose coloured part is exactly `share` of it; question members `share`, "1/2", "1/3" or "1/4", and `color`; no givens; reads every figure and its label; answers `{text}`, a label. None or two such figures are refused.
- `parts-to-colour` (fraction): how many more parts of a figure of equal parts to colour so that the coloured ones make `share` of it; question members `share`, as above, `figure`, `color`; no givens; reads the figure; answers `{number}`. Parts that are not equal, or more coloured than the share, are refused. A bar of 12 equal parts, 1 red, `{"ask": "parts-to-colour", "share": "1/3"}`: `{"number": 3}`.
- `value` (bars): the number the one "?" of the picture stands for; no question members, no givens; reads every bar, brace and unit; answers `{number}`. Used where the statement names parts of one whole at once: a part and the rest, or two parts and their sum or difference.
- `left-after` (fraction): how many are left when shares are taken one after another. Question member `taken`, a step from 1 to the number of steps, or left out: with it the answer is how many that step takes. Givens `takes`, a list of one to three steps, each `{"share": "1/2" | "1/3" | "1/4", "of": "whole" | "rest"}`, `of` left out meaning "rest", what is left before that step, which for the first is the whole; and `whole`, a whole number from 2 to 1000, left out when the picture's parts are counted. Reads the scene's one figure, uncut or cut into equal parts, all of one colour; with no `whole`, the whole is the number of its parts, and it must be cut; with `whole`, it is uncut. Answers `{number}`. Refused: more than one figure, unequal parts or two colours; `whole` with a cut figure, or neither; a step that takes no whole number, or as many as are left or more; `taken` beyond the steps. Example: the third example's bar of 24 parts, a third, then a quarter of what is left: `{"number": 12}`; with `"taken": 2`, `{"number": 4}`.
- `whole-from-part` (fraction): how many there were at first. No question members. Givens `takes`, as for `left-after`, and exactly one of `left`, a whole number from 1 to 1000, what stays after all the steps, and `taken`, `{"step": 1, "count": 6}`, how many one step takes. Reads the scene's one figure, uncut, as the whole. Answers `{number}`, the one whole that the story makes true. Refused: a cut figure or more than one; both `left` and `taken`, or neither; steps that take the whole or more; a whole that is over 1000 or not a whole number, or a step on the way that takes no whole number. Example: the fifth example, a quarter, a third and a half with 9 left: `{"number": 36}`; `{"takes": [{"share": "1/3"}], "taken": {"step": 1, "count": 6}}`: `{"number": 18}`.
- `largest-share` (fraction): the label of the figure whose coloured part is the most. Question member `color`, as for `which-figure-share`. Givens none, when every figure is of one shape and the shares themselves are compared; or `wholes`, a whole number from 2 to 1000 for each figure in order, when the amounts are compared: the share times the whole, each a whole number. Reads two to six figures, their parts and labels. Answers `{text}`, a label. Refused: a missing or repeated label, a figure with nothing coloured, figures of different shapes, or rectangles of different grids and so of different sizes, with no `wholes`, `wholes` of another length, an amount that is no whole number. A tie for the most has no proof, the labels tied its candidates. Example: three bars A, B and C, a half, a third and a quarter red: `{"text": "A"}`; with `"wholes": [14, 24, 36]`, amounts 7, 8 and 9, `{"text": "C"}`.

## Not allowed
- a part other than a half, a third and a quarter, "two thirds" or "three quarters" in words: say "the rest"; a part written with a line, in signs or as a percent; parts added or taken as numbers;
- a half or a quarter of one amount, or a figure a half coloured, as the only step, which grade 2 taught;
- a step that is no whole number, or a product or quotient outside the times tables but for tens and hundreds;
- more than three steps; three only at difficulties 4 and 5; what is left in the first step drawn or told when the task asks for more;
- a second part that could be of the whole or of what is left: the statement says "of what is left" or "of all the beads";
- `which-figure-share` from difficulty 3, `parts-to-colour` from difficulty 4, `whole-from-part` at difficulty 1;
- parts that are not equal called a half, a third or a quarter; unequal parts stand only in wrong figures of `which-figure-share`;
- "times as many" with a sum or a difference (compare-groups), a chain with + and − between the parts (rules), equal parts of one shape to be cut (cutting);
- food as a prize or a worry about who gets less; money that runs out.
