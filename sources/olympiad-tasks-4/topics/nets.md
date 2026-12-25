---
id: nets
title: Nets and cubes
prerequisites: [views]
kinds: [die, blocks, net, cubes, choices]
picture: 90
solver: [die, blocks, net]
questions: [rolled, stack-hidden, pips-hidden, surface, which-net, which-cube]
read_off: []
answer: both
limits: {"asks:pips-hidden": {most: 0, until: 2}, "asks:which-net": {most: 0, until: 1}, "asks:which-cube": {most: 0, until: 2}, "asks:surface": {most: 0, from: 4}}
---

## Idea
On a die the dots of opposite faces add up to 7, and every hidden face is found by its partner. This
topic uses the partners in three new places. A die rolls over its edge from square to square. A roll to
the right turns four faces like a wheel, top to right, right to bottom, bottom to left and left to top,
while the front and the back stay where they are. So after two rolls one way the top and the bottom have
changed places, and after four the die lies as at the start. When the way turns a corner, another ring of
four faces turns, and the child writes the die down after every roll. In a tower of dice the lying faces
go in twos: each die has a top and a bottom that make 7, so four dice have 28 dots on them, and with 3 on
the top of the tower 25 are left. No sides are needed, though the picture shows them. A closed box, a cube
or not, has its faces in twos as well: a box 4 by 2 by 3 needs 2 × (8 + 12 + 6) = 52 small squares of
paper. Last comes the net that is not finished: five squares are there, and the sixth must land on the one
face still open. The olympiad step is to follow a cube through a chain of moves, one at a time, and to add
partners in place of single faces. Grade 3 folded whole nets, found opposite faces and counted the hidden
dots of dice that stand apart; that is known here and not asked alone. Painted cubes sawn apart and
glued shapes of cubes are views'; a flat sheet folded or turned is mirror-and-turn's.

## The learner can
- say which four faces move in a roll and which two stay;
- follow a die over a track with corners, one roll after another, and write top, front and right each time;
- use two rolls one way as "top and bottom change places", and four as "nothing has changed";
- name the face that lies on each square of a track, and add those faces;
- add the lying faces of a tower by sevens, and take off the one that is not asked;
- find all the dots nobody can see on dice glued together: 21 for each die, less those in sight;
- find the paper for a closed box by three faces, each twice;
- fold five squares and see which face of the cube is still open.

## Harder
- a die that rolls once or twice one way (1) → three to five rolls one way (2) → one corner in the track (2, 3) → two corners (3, 4) → six to eight rolls (4) → the dots of every square of the track added (4, 5)
- the face asked: on top (1, 2) → underneath (2, 3) → in front or behind (3, 4)
- a tower of two or three dice, the lying faces but the top (1) → four to six dice (2) → the dots that nobody can see in the tower, the lying ones and those behind (3) → dice glued in a step or in two rows (4, 5)
- paper for a box: a cube of side 2 or 3 (1) → a box with three different sides (2) → two such boxes glued into one long box (3)
- which square finishes the net: a row of four is there (2) → the longest row has three (3) → which finished net with colours makes the cube drawn (4)
- which cube a net makes: a row of four, two wrong cubes with opposite faces together (3) → no row of four, two wrong cubes with the right colours the other way round (4, 5)
- a spread of the 21: nine that roll, six with dice in towers and steps, three boxes, three nets; `pips-hidden` and `which-net` stand in no reference task, so the pool has two of the first and one or two of the second

## Examples
1. **Difficulty 1.** "Ines covers a closed box with small paper squares, as the lines show. No square lies on another, and the bottom is covered too. How many paper squares does she need?"
   Picture: `blocks`, a yellow block `at` [0, 0, 0], `size` [3, 2, 2], ruled into `cubes`. Solution: the same box; its steps name the faces two by two.
   Answer: 32 (top and bottom 6 each, front and back 6 each, the two ends 4 each: 2 × 16).
   Options: 16, 24, 26, 32, 36.
   Trap: 16 (counted-only-seen: covers the three faces in sight); 24 (wrong-part: takes the small end for every face, 6 × 4); 26 (skipped-a-step: leaves out the face the box stands on); 36 (wrong-part: takes the top for every face, 6 × 6).
   Given: `{"ask": "surface"}`, givens none.
2. **Difficulty 2.** "Four dice stand in a tower, one on another. The top face of the tower shows 3 dots. On every die the dots of opposite faces add up to 7. How many dots are there on the other tops and all the bottoms together?"
   No picture. Hidden scene: `blocks`, four dice at [0, 0, 0] to [0, 0, 3]; from the bottom up, front and right: 1 and 2; 5 and 4; 6 and 3; 1 and 2, with 3 on top. Solution: the same tower.
   Answer: 25 (four dice have 4 × 7 = 28 dots on their tops and bottoms; 28 − 3).
   Options: 4, 21, 24, 25, 28.
   Trap: 4 (wrong-part: gives only the face under the top die); 21 (skipped-a-step: adds the three lower dice and leaves out the bottom of the top one); 24 (wrong-part: takes off 4, the face opposite the one told); 28 (half-checked: makes the sevens and does not take off the top of the tower).
   Given: `{"ask": "stack-hidden"}`, givens none.
3. **Difficulty 3.** "Kaya wants a net of the white cube, but she has only five joined squares. She tries five places for the orange square. Which shape folds into a cube?"
   Picture: `cubes`, one white cube. Solution: the net of the answer.
   Answer: D (the five white squares leave one face open, and of the five places only the end of the lower row lands there).
   Options: `net` scenes with `maybe`, white squares and the sixth in orange, by `rows`, the orange square in reading order from 1: A ["####", "..##"], 4; B ["###.", ".###"], 4; C ["###.", "..##", "..#."], 6; D ["###..", "..###"], 6; E ["###.", "..##", "...#"], 6.
   Trap: A (half-checked: makes a row of four and does not see that two squares fold to one side of it); B (six-squares-enough: two squares land on one face); C (six-squares-enough: the orange square lands on the first white one); E (skipped-a-step: loses a fold at the corner, and the orange square lands on the first white one).
   Given: `{"ask": "which-net"}`, givens none; picture options.
4. **Difficulty 4.** "Yusuf glues four dice together. On every die opposite faces add up to 7, so each die has 21 dots. How many dots are on the faces we cannot see, the glued ones too?"
   Picture: `blocks`, four dice: at [0, 0, 0] front 2; at [0, 0, 1] top 2, front 4, right 6; at [1, 0, 0] top 6, front 3; at [2, 0, 0] top 3, front 5, right 1. Solution: the same dice.
   Answer: 52 (4 × 21 = 84 in all; in sight 2 + 12 + 9 + 9 = 32; 84 − 32).
   Options: 31, 32, 52, 54, 84.
   Trap: 31 (half-checked: adds only the partners of the nine faces in sight and forgets the glued ones); 32 (counted-only-seen: gives the dots in sight); 54 (skipped-a-step: leaves out the 2 on the die under the tower); 84 (half-checked: finds all the dots and takes nothing off).
   Given: `{"ask": "pips-hidden"}`, givens none.
5. **Difficulty 5.** "This die rolls from square to square over its edges and never slides. It prints its lowest face on every square, the first one too. Opposite faces add up to 7. How many dots are printed in all?"
   Picture: `die`, `standard`, one die with top 4, front 1, right 5 and the `track` right, front, front, right, right. Solution: `die`, `standard`, `same`: the die on its six squares, a row of six, top, front and right: 4, 1, 5; 2, 1, 4; 6, 2, 4; 5, 6, 4; 3, 6, 5; 2, 6, 3.
   Answer: 20 (3 + 5 + 1 + 2 + 4 + 5).
   Options: 15, 17, 20, 22, 25.
   Trap: 15 (skipped-a-step: leaves out the last square); 17 (skipped-a-step: leaves out the first square); 22 (wrong-part: adds the faces on top); 25 (wrong-way-turn: rolls the die to the back where the track comes to the front).
   Given: `{"ask": "rolled", "face": "bottom", "sum": true}`, givens none.

## Mistakes
- opposite-for-next: takes a face next to it for the opposite one, or shows two opposite faces side by side.
- wrong-way-turn: rolls the die the other way, or turns the faces that stay in this roll.
- skipped-a-step: leaves out a roll, a square of the track, a die of the tower or a fold.
- wrong-part: gives another face than the one asked: the top for the bottom, one face of a box for all six.
- counted-only-seen: counts only the faces in the picture.
- half-checked: does one of two things: makes the sevens and does not take off the top, or checks the long row and not the flaps.
- six-squares-enough: takes any six joined squares for a net, though two would land on one face.
- folded-inside-out: folds the net the other way, so that the colours go the other way round their corner.

## Ways
- faces-in-twos: puts every face with its partner: 7 for a die, two equal faces for a box. The goal for towers, glued dice and boxes.
- round-the-base: makes one square of the net the bottom, stands the others up and sees which side is still open. The goal for a net.
- act-it-out: takes a real die, sets it as in the picture and rolls it. Good for a first try and for checking.
- draw: draws a small cross for the die, top in the middle and the sides round it, and writes it anew after every roll.
- mark-off: ticks each square of the track, and each die of the tower, when it is done.

## How to explain
Roll the die with your hand. Two faces only spin on the spot: the ones at your left and right hand, if it
rolls away from you. The other four go round like a wheel. So after each roll ask four things: what was
on top, where is it now, what came up, and who stayed. Write it down before the next roll. When a face
hides, look at its partner across the die and think of seven. In a tower do not ask for each face alone.
Every die brings one whole seven, and only the face at the very top is not wanted. For a net with a square
missing, fold what you have and look into the open box: the last square must be its lid.

## Pictures
- `die`: one die, `standard`, seen from the front, the right and above, on the first square of its `track` of one to eight rolls. The start alone is drawn, never the die further on; in the solution a row of dice, `same`, shows it after every roll, with `arrows` up to four dice: with more they make the dots too small on a phone. A first roll to the right or to the front is the clearest: the square behind the die, or to its left, is half hidden. A row holds six dice at most, so a track of more than five rolls shows there its last six squares, and the steps name the ones before.
- `blocks`: dice in a tower of two to six, or up to six glued in steps, each with at least one face in sight; a face in sight must have its dots, and one that is hidden must not. The kind does not check that three faces go the right way round their corner, so the writer takes them from a die the kind `die` accepts with `standard`. Or one plain box, ruled, with sides of 2 to 6.
- `net` and `cubes`: as options, five shapes of one size in two columns; a finished net has colours for faces, never pictures, where a cube is shown. Orange and yellow look brown on the right side of a cube.
- Left out: the dots underneath, a "7", the faces on the squares of the track, the open side of a net. The words name the faces in sight and the ways of the track.
- One in ten shows no picture: a tower told by the number of its dice and its top, or a die that rolls one way. The scene is hidden and drawn in the solution. There the three faces are told by the die's sides, "Its top shows 3 dots, its front shows 2 and its right side shows 6": "3 dots on top, 2 dots in front" are the words of a picture, and the gates take a die of grades 1 to 3 with the same three numbers for a copy. Read-off: none.

## Questions
- The scene's `track` (die): `"track": ["right", "front", …]`, one to eight ways out of `"right"`, `"left"`, `"front"`, `"back"`, beside `dice`. The die in view stands on the first of a row of white squares on the table, each as large as its face, with a small arrow from each to the next. The words say it: "The die rolls over its edges from square to square: to the right, to the front, to the front." Refused: more than one die, a face laid flat, and so `same` and `arrows`; no `standard`; a "?" or a `label` on the die; a square the track comes to twice; the square behind and to the left of the first, which the die hides whole, so never left and then back, nor back and then left, at the start.
- `rolled` (die): the dots on one face of the die when it has rolled along its `track`; question members `face`, one of `"top"`, `"bottom"`, `"front"`, `"back"`, `"left"`, `"right"`, `"top"` when left out, and `sum`, true alone: the dots that this face, `top` or `bottom` only, shows on every square of the track added, the first and the last too; givens none; reads the die, `standard` and `track`; the faces out of sight are 7 less their partners. A roll to the right brings top to right, right to bottom, bottom to left, left to top; to the left the other way; a roll to the front brings top to front, front to bottom, bottom to back, back to top; to the back the other way. Answers `{number}`. Refused: a "?" on the die, a scene with no `track`, `sum` with a face at the side. Example: top 4, front 1, right 5 on the track right, front, front, right, right gives 2 on top, 6 in front, and 20 for `{"face": "bottom", "sum": true}`.
- `stack-hidden` (blocks): the dots on all the lying faces of a tower of dice but its top: 7 for each die, less the dots on top; question members and givens none; the scene is `blocks`, two to eight dice in one tower, `at` [x, y, 0], [x, y, 1] and so on, in any order; reads every die, the count of them and the dots on the top one; answers `{number}`. Refused: a block that is no die, a die beside the tower, a tower with no dots on its top, a box or a room, and a top die whose three faces are the mirror image of a standard die's, as the kind `die` refuses it. The bottom of the lowest die, on the table, is counted. Example 2 gives `{"number": 25}`.
- `pips-hidden` (blocks): how many dots lie on the faces of the dice not in sight, glued, underneath, behind and at the left; question members and givens none; reads every die; answers `{number}`, 21 for each die less those in sight; refuses a block that is no die.
- `surface` (blocks): how many small squares cover the block, its bottom too; question members and givens none; reads every block; answers `{number}`. Here it is one box, or two equal boxes glued into one, never a stair of cubes.
- `which-net` (net): which picture option folds into the cube drawn; question members and givens none; the scene is `cubes`, one structure of one cube, white or painted by `faces`; each option is one net with `maybe`; answers `{letter}`; refuses two options alike; none or two that are right are not proved. Five white squares and one orange fold into the white cube, since it shows only three faces, all white.
- `which-cube` (net): which picture option is a cube the net makes; question members and givens none; the scene is one net, each face a colour of its own; each option is one cube with top, front and right painted; answers `{letter}`; a mirror image is not counted.
- What the solver does not prove: that the die rolls and does not slide, and that opposite faces add up to 7. The statement says both.

## Not allowed
- a die without the words that opposite faces add up to 7; a rolling die without "over its edges" or "never slides";
- more than eight rolls, more than two corners in a track, or a track that comes to a square twice;
- more than six dice; a tower whose touching faces are asked without the bottom one, which the picture does not tell;
- pips-hidden below difficulty 3, which-net below 2, which-cube below 3, a box to cover above 3;
- a box without a lid, a net of a box that is no cube, or a net of a pyramid: no solver folds them;
- one die that stands still and its face opposite, the dots of dice apart, and a whole net's opposite faces alone: grade 3 asks them;
- a picture or a letter on a face where a cube is drawn; two faces of one colour on a net with colours;
- the words surface, edge length and "standard die"; the rule "two rolls change top and bottom" told in a statement;
- cubes painted and sawn, and shapes of cubes glued and painted (views); a sheet folded flat (mirror-and-turn);
- dice thrown for luck, for points or for money.
