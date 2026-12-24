---
id: views
title: Cube buildings
prerequisites: []
kinds: [cubes, blocks, views, choices]
picture: 100
solver: [cubes, blocks, views]
questions: [how-many-cubes, fill-count, cubes-left, most-cubes, fewest-cubes, which-building, spare]
read_off: []
answer: both
limits: {cubes-in-building: 30, "asks:cubes-left": {most: 0, until: 1}, "asks:which-building": {most: 0, until: 2}, "asks:most-cubes": {most: 0, until: 2}, "asks:fewest-cubes": {most: 0, until: 3}, "asks:spare": {most: 0, until: 4}}
---

## Idea
A building of small cubes is counted in layers, and what is not there is counted as carefully as what
is. The new step is to reason about cubes nobody sees: a layer is a rectangle, so its cubes are a times
table fact, and the layers are added. A box 4 long, 3 wide and 3 high holds 3 layers of 12, that is 36;
with 14 cubes in it, 22 more fill it. A big cube 3 long, 3 wide and 3 high has 27 small cubes; without
its 8 corners it has 19. Two tunnels of 3 cubes through its middle take out 5 cubes, not 6, for they
cross in one cube. Two flat pictures of a building leave it partly open: a square of the floor can carry
a stack only as high as the lower of its column in the front picture and its row in the side picture,
which gives the most cubes; the fewest come where one tall stack serves both pictures. The olympiad step
is to count by layers and never by sight, to take off what two tunnels share once, and to hold two
pictures at the same time. Grade 2 counts a small building stack by stack and picks one view of it;
this topic starts from there. Faces of a cube unfolded and dice are nets; flat sheets are mirror-and-turn.

## The learner can
- count the cubes of one layer as rows of equal length, and add the layers from the bottom up;
- see that a cube high up stands on cubes out of sight, and count them too;
- find how many cubes a box holds, and how many are still missing, layer by layer;
- count what is left of a whole block when its corners, an edge or a tunnel are taken out;
- see that a tunnel goes through to the far side, and that two tunnels may share a cube;
- read a front picture as columns and a side picture as rows, each as high as its tallest stack;
- find the highest stack a square may carry, and use one stack for both pictures.

## Harder
- count a building: 9 squares, 14 to 17 cubes (1) → 18 to 22 cubes in three or four layers (2) → a plan with two hidden numbers which the pictures tell (3)
- fill a box: one layer full and a little more (2) → blocks of different heights, the floor in sight (3) → a box of four layers (4)
- take cubes out: one corner or the 4 upper corners (2) → all corners, or one tunnel through (3) → two tunnels that cross, or do not, or all corners and one tunnel in a block of two layers (4) → three tunnels, or corners and a tunnel in a block of three layers (5)
- two pictures: the most cubes on 2 rows (3) → which of five buildings gives both pictures (3, 4) → the fewest cubes (4, 5) → cubes that can go with the pictures unchanged (5)
- blocks 3 long, 3 wide and 3 high → 4, 3 and 2 → 5, 2 and 3

## Examples
1. **Difficulty 1.** "Ravi builds on 9 squares of a table, in 3 rows of 3. A stack of cubes stands on every square. How many cubes does he use?"
   Picture: `cubes`, one blue structure, `heights` [[3, 3, 2], [2, 2, 2], [1, 1, 1]], 11 cubes in sight. Solution: the three layers side by side as three structures.
   Answer: 17 (9 + 6 + 2, the layers from the bottom up).
   Options: 9, 11, 15, 16, 17.
   Trap: 9 (stopped-early: counts the bottom layer alone); 11 (counted-only-seen: counts the cubes in sight); 15 (missed-case: leaves out the 2 cubes of the top layer); 16 (off-by-one: misses one cube).
   Given: `{"ask": "how-many-cubes"}`, givens `{"on": [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]]}`.
2. **Difficulty 2.** "Sofia packs equal cubes into a glass box. The picture shows the cubes she has put in. How many more cubes does she need to fill the box to the top?"
   Picture: `blocks`, `box` [4, 3, 3]; a blue block `at` [0, 0, 0], `size` [4, 3, 1], and an orange one `at` [0, 0, 1], `size` [2, 1, 1], both ruled into `cubes`. Solution: the same box.
   Answer: 22 (3 layers of 12 are 36; 12 + 2 = 14 are in; 36 − 14).
   Options: 10, 14, 21, 22, 24.
   Trap: 10 (stopped-early: fills the middle layer and stops); 14 (stopped-early: gives the cubes in the box now); 21 (off-by-one: misses one cube); 24 (missed-case: takes off the bottom layer and leaves out the 2 orange cubes).
   Given: `{"ask": "fill-count"}`, givens none.
3. **Difficulty 3.** "Priya's building stands on a board 3 squares wide and 2 squares deep. Here it is from the front and from the left. What is the largest number of cubes it can have?"
   Picture: `views`, no building, `views` from the front [2, 3, 1] and from the left [3, 1] (the back row first). Solution: the building, `heights` [[2, 3, 1], [1, 1, 1]], with both views.
   Answer: 9 (the back row may be as high as the front picture, 2 + 3 + 1; the front row only 1 high, 1 + 1 + 1).
   Options: 6, 8, 9, 10, 12.
   Trap: 6 (counted-only-seen: counts the squares of the front picture); 8 (off-by-one: misses one cube of the low row); 10 (double-count: adds the squares of both pictures); 12 (half-checked: builds both rows by the front picture and forgets the left one).
   Given: `{"ask": "most-cubes"}`, givens none.
4. **Difficulty 4.** "Tomas glues 27 small cubes into one big cube. Then he pushes out two straight tunnels. One goes from front to back, one from side to side. How many small cubes are left?"
   Picture: `cubes`, one yellow structure of `cubes`, the places of a cube 3 by 3 by 3 less those with x 1 and z 1 and those with y 1 and z 1; both holes in sight in the middle of their faces. Solution: the same block and, beside it, the 5 cubes taken out as an orange cross, `heights` [[0, 1, 0], [1, 1, 1], [0, 1, 0]].
   Answer: 22 (each tunnel is 3 cubes long and they share the cube in the centre: 3 + 3 − 1 = 5; 27 − 5).
   Options: 21, 22, 23, 24, 25.
   Trap: 21 (double-count: takes the centre cube out twice); 23 (off-by-one: takes one cube too few); 24 (missed-case: leaves out one of the tunnels); 25 (counted-only-seen: takes out only the cube at the mouth of each hole).
   Given: `{"ask": "cubes-left"}`, givens `{"size": [3, 3, 3], "out": [{"tunnel": "front", "at": [1, 1]}, {"tunnel": "right", "at": [1, 1]}]}`.
5. **Difficulty 5.** "Eli's building stands on a board 4 squares wide and 3 squares deep. Some squares may be empty. The pictures show it from the front and from the left. What is the smallest number of cubes it can have?"
   Picture: `views`, no building, `views` from the front [3, 1, 2, 2] and from the left [3, 2, 1]. Solution: the building, `heights` [[3, 0, 0, 2], [0, 0, 2, 0], [0, 1, 0, 0]], drawn as its plan, with both views.
   Answer: 8 (every column needs its stack, 3 + 1 + 2 + 2; put in the right rows, the same stacks give the left picture).
   Options: 6, 8, 11, 14, 19.
   Trap: 6 (half-checked: builds the left picture alone); 11 (double-count: builds the stacks of 2 and 1 of the left picture once more); 14 (double-count: adds the squares of both pictures); 19 (missed-case: fills every square as high as it may go and does not see that it may be empty).
   Given: `{"ask": "fewest-cubes"}`, givens none.

## Mistakes
- counted-only-seen: counts the cubes in sight, or takes out only the cube at the mouth of a tunnel, or takes the squares of one picture for the cubes.
- missed-case: leaves out a layer, a tunnel, a corner at the back, or the squares that may stay empty.
- double-count: takes the cube that two tunnels share out twice, or counts a stack once for each picture.
- stopped-early: gives one layer, the cubes in the box now, or the cubes taken out.
- off-by-one: loses or adds one cube while counting a layer.
- half-checked: makes one of the two pictures right and not the other.
- wrong-side-view: takes the picture from the left for the one from the right, or from the front for the one from behind.
- added-the-column: makes a column of a picture as high as all its stacks added, not as high as the tallest.

## Ways
- layer-by-layer: counts the bottom layer as rows of equal length, then the next one, and adds them. The goal for buildings, boxes and cubes taken out.
- draw: draws each layer as a small square plan and crosses out what is taken; or draws the floor of the building and writes on each square how high it may go.
- count-in-order: goes along the rows from the back to the front, saying each stack.
- act-it-out: builds it with real cubes, and takes out the tunnels one after the other.
- point: touches a column of the front picture, then a row of the side picture, and the square where they meet.

## How to explain
Do not count what you see: most cubes hide. Look at one layer at a time. A layer is made of rows, so
you can multiply. Write the count of each layer, then add. When cubes are taken out, draw every layer
as a small plan and cross out what is gone. A tunnel in the middle crosses out a whole line, and where
two lines cross there is only one cube. For two flat pictures, draw the floor. Above it write the
front picture, beside it the side picture. A square can go as high as the smaller of its two numbers.
To save cubes, let one tall stack stand where two equal numbers meet.

## Pictures
- `cubes`: one building of at most 30 cubes, one colour, seen from the front, the right and above. A building to count stands on at most 9 squares of the table, and the statement says which, "3 rows of 3", for the givens' `on`: without it a cube could hide behind; a block with cubes taken out is drawn with them gone, the mouth of each tunnel in sight, and the picture's words name the tunnels. In the solution, up to four structures: the layers beside one another. A structure whose cubes do not hold together face to face is refused, as the middle layer of example 4 would be: where a tunnel splits a layer, the cubes taken out stand beside the block instead, in another colour.
- `blocks`: a glass box up to 5 long, 4 deep and 4 high, 48 cubes at the most, with one to four blocks ruled into cubes, each showing two of its faces whole.
- `views`: the front view and one from a side, sometimes the one from above, alone or beside a plan with one or two "?"; for `spare`, the building drawn with its views. For `which-building` the options are buildings, `views` scenes of `heights` with no view.
- Never drawn: a number of cubes beside a building or a layer, a layer lifted off, the hidden cubes, a building that fits the two pictures. A floor told in words is the views' own size. Read-off: none.
- Every task shows its picture.

## Questions
- `how-many-cubes` (cubes): the cubes of a building, the hidden ones too; question members `{"of"?}`; givens `{"on": [[x, y], …]}`, the squares it stands on, or "row"; reads the structure; answers `{number}`; refuses a building where a cube could hide, and a ground that leaves more than 100 000 buildings to try: keep to 9 squares.
- `how-many-cubes` (views): the cubes of the building of a `plan` with one to four stacks "?", which its views tell; question members and givens none; reads the plan and the views; answers `{number}`; stacks the views leave open are not proved.
- `fill-count` (blocks): how many cubes fill the `box` to its top with the `blocks` in it; question members and givens none; reads the box and every block; answers `{number}`; refuses a block out of the box, or one that shows fewer than two faces whole.
- `cubes-left` (cubes): how many cubes are left of a whole block when some are taken out. Question members `{"of"?}`, a structure by index or label, needed where the scene has more than one. Givens `{"size": [w, d, h], "out": [item, …]}`: w along a row, d from the back to the front, h up, each 2 to 6, at most 30 cubes in the whole block; one to eight items, each `"corners"`, all eight corner cubes; or `{"tunnel": "front" | "right" | "top", "at": [a, b]}`, every cube of the line that goes through from that face to the one opposite, `at` from 0 the places [x, z] for front, [y, z] for right, [x, y] for top; or `[x, y, z]`, one cube, as `at` of the kind has it. Reads the structure, its `cubes` or its `heights`, the whole block standing with its back left bottom corner at [0, 0, 0]: they must be that block less every cube of `out`, a cube named twice taken once. Unlike how-many-cubes it lets a cube hang over an empty place, for the cubes are glued. Answers `{number}`, the cubes left. Refused: a structure that is not that block less those cubes; `at` outside the block; a single cube not on the top, the front or the right face of the whole block, which the picture could not show; nothing left. The kind refuses a block that falls apart: the corners with both tunnels of example 4 cannot be drawn, the corners with one of them can, and leave 16; nor can a block 5 by 3 by 2 without its corners and with a tunnel from the top at [1, 1], though with one at [2, 1] it can, and leaves 20. Example 4 gives `{"number": 22}`; with `"out": ["corners"]` and `"size": [4, 3, 2]`, `{"number": 16}`.
- `most-cubes`, `fewest-cubes` (views): the most and the fewest cubes a building can hold and show the views drawn; question members and givens none; reads every view, one from the front or back and one from a side at the least; answers `{number}`.
- `which-building` (views): which picture option is the one building that gives every view drawn; question members and givens none; the scene is views alone, each from a side it names; answers `{letter}`; none or two that fit are not proved.
- `spare` (views): the most cubes that can be taken off the tops of the stacks with every view drawn unchanged; question members and givens none; reads the building and its views; answers `{number}`: for `heights` [[3, 2, 3], [2, 2, 1], [1, 1, 1]] with the views from the front and the left, 7.

## Not allowed
- more than 30 cubes in a building or a block to cut from, more than 48 in a glass box, or a count above 48;
- a building to count on more than 9 squares, or with a place where a cube could hide unseen;
- a tunnel that stops inside, or one that the statement does not say goes right through;
- cubes-left at difficulty 1, which-building and most-cubes below 3, fewest-cubes below 4, spare below 5;
- a word such as "volume" or a formula: layers and rows say it;
- the words "front" and "left" without the board or the picture that shows them;
- the fewest cubes without the words that a square may be empty;
- painted faces, sawn cubes with coloured sides, dice, a net or a folded box (nets);
- a picture alone of one view to pick, which is grade 2's;
- cubes that fall, a child under a tower, or a building knocked down by a friend in anger.
