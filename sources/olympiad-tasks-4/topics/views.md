---
id: views
title: Cubes, views and paint
prerequisites: []
kinds: [blocks, views, choices]
picture: 100
solver: [blocks, views]
questions: [count-painted, surface, fill-count, most-cubes, fewest-cubes, which-building, spare]
read_off: []
answer: both
limits: {"asks:fill-count": {most: 0, from: 4}, "asks:most-cubes": {most: 0, until: 1}, "asks:which-building": {most: 0, until: 2}, "asks:fewest-cubes": {most: 0, until: 2}, "asks:spare": {most: 0, until: 3}}
---

## Idea
A block of small cubes is painted and then sawn apart, and the question is how much paint each little
cube carries. The place of a cube tells it: a corner cube has three painted faces, a cube along an edge
two, a cube in the middle of a face one, and a cube inside none. So the child sorts by place and does not
count by sight. In a cube 3 by 3 by 3 there are 8 corners, 12 edges with 1 cube between their corners, 6
faces with 1 cube in the middle and 1 cube inside: 8 + 12 + 6 + 1 = 27, and the sum checks the count. In
a block 5 by 4 by 3 the inside is what stays when a layer goes from both ends of each side: 3 by 2 by 1.
The olympiad step is a face that gets no paint. When the block stands on a table, its bottom stays plain;
then the lowest corner cubes have only two painted faces, and the inside goes down to the table. The same
thought serves cubes glued together: each join hides two faces, one of each cube. The third step is a
building known by its pictures alone, now with the picture from above, which says where a stack stands:
every filled square holds at least one cube, and one high stack may serve the front and the side.
Grade 3 counted the cubes of a building, of a box and of a block with tunnels, and found the most and the
fewest cubes by two pictures; paint, joins and the fewest by three pictures are new here. Cubes unfolded, rolled and dice are nets'; the
squares inside a flat shape are area's.

## The learner can
- say for each place of a sawn block how many painted faces its cubes have;
- count the cubes along an edge without the two corners, and multiply by the edges of that length;
- find the inside of a block by taking one layer off at both ends of each side;
- change the count when the bottom, or a face against a wall, has no paint;
- check the four counts: together they make all the cubes of the block;
- find how many small faces show on a glued shape: 6 for each cube, less 2 for each join;
- read three pictures of a building, and put one cube at least on every square filled from above;
- let one stack stand for the highest column of the front picture and of the side picture at once.

## Harder
- a glued shape of 3 to 5 cubes painted all over (1) → 6 to 8 cubes in two layers (2) → a stair of three steps (3)
- a painted cube of side 3: corners, or two faces (1, 2) → side 4: two faces, one face (2) → a block of three different sides: two faces, one face, none (3)
- all six faces painted (1 to 3) → the bottom plain (3 for "no paint", 4 for "two faces") → a block in the corner of a room, paint on the three free faces (4) → such a block with sides of 5 and 6, "exactly one" (5)
- one painted block → two blocks of different sizes painted apart, the cubes of both counted together (3, 4)
- how many cubes are missing to a whole cube of side 3 (1) → of side 4, with two blocks in it (2, 3)
- the most cubes by three pictures (2) → which of five buildings gives three pictures (3, 4) → the fewest by three, on two rows (3) → on three rows and four columns (4, 5) → cubes that can go with all three pictures the same (4)
- a spread of the 21: twelve on paint, three on glued shapes, five on pictures of buildings, one on a cube to complete

## Examples
1. **Difficulty 1.** "Nadia glues four small cubes together. Then she paints the whole shape blue, the bottom too. How many small square faces are blue?"
   Picture: `blocks`, a blue block `at` [0, 0, 0], `size` [3, 1, 1], and a blue one `at` [0, 0, 1], `size` [1, 1, 1], both ruled into `cubes`. Solution: the same shape.
   Answer: 18 (4 cubes have 6 × 4 = 24 faces; 3 joins hide 2 faces each: 24 − 6).
   Options: 9, 15, 18, 21, 24.
   Trap: 9 (counted-only-seen: counts the faces in sight alone); 15 (missed-case: leaves out the 3 faces under the shape); 21 (missed-case: takes off one face for each join, not both); 24 (double-count: counts the glued faces with the blue ones).
   Given: `{"ask": "surface"}`, givens none.
2. **Difficulty 2.** "Ilya paints a big cube red on every side. The bottom is red too. Then he saws it into small cubes, as the lines show. How many small cubes have exactly two red faces?"
   Picture: `blocks`, a red block `at` [0, 0, 0], `size` [4, 4, 4], ruled into `cubes`, `painted` on all six faces. Solution: the same cube.
   Answer: 24 (they lie along the edges, between the corners: 12 edges with 2 cubes each).
   Options: 12, 18, 24, 32, 48.
   Trap: 12 (stopped-early: counts the edges, one cube for each); 18 (counted-only-seen: takes the 9 edges in sight); 32 (edge-with-corners: adds the 8 corner cubes); 48 (edge-with-corners: takes all 4 cubes of every edge).
   Given: `{"ask": "count-painted", "faces": 2}`, givens none.
3. **Difficulty 3.** "A wooden block is painted red on all six sides and then sawn into small cubes along the lines. How many small cubes have no red face at all?"
   Picture: `blocks`, a red block `size` [5, 4, 4], ruled and `painted` on all six faces. Solution: a plain block `size` [3, 2, 2], ruled: the inside alone.
   Answer: 12 (one layer goes from both ends of each side: 3 × 2 × 2).
   Options: 0, 12, 18, 32, 36.
   Trap: 0 (inside-forgotten: thinks the paint reaches every cube); 18 (missed-case: takes off the top layer and forgets the bottom one, 3 × 2 × 3); 32 (stopped-early: gives the cubes with one red face); 36 (missed-case: takes a layer off one end of each side only, 4 × 3 × 3).
   Given: `{"ask": "count-painted", "faces": 0}`, givens none.
4. **Difficulty 4.** "A block stands on the table. Omar paints its top and its four sides green, but not the bottom. Then he saws it into small cubes. How many of them have exactly two green faces?"
   Picture: `blocks`, a green block `size` [5, 3, 3], ruled, `painted` on top, front, back, left and right. Solution: the same block.
   Answer: 16 (along the top edges, between the corners, 3 + 3 + 1 + 1 = 8; down the four upright edges the 2 lower cubes of each, 8 more).
   Options: 8, 12, 14, 16, 20.
   Trap: 8 (stopped-early: counts the top edges alone); 12 (missed-case: leaves out the four lowest corner cubes, which have two green faces now); 14 (counted-only-seen: misses the upright edge at the back); 20 (ignored-condition: paints the bottom too).
   Given: `{"ask": "count-painted", "faces": 2}`, givens none.
5. **Difficulty 5.** "Here is one building of cubes from the front, from the left and from above. The picture from above shows which squares of the floor have cubes on them. What is the smallest number of cubes it can have?"
   Picture: `views`, no building, `views` from the front [3, 2, 2, 1], from the left [3, 2, 2] (the back row first) and from the top [[1, 0, 0, 1], [0, 1, 0, 1], [1, 1, 1, 0]]. Solution: the building as its `plan`, `heights` [[3, 0, 0, 1], [0, 2, 0, 1], [1, 1, 2, 0]], with the three views.
   Answer: 11 (7 squares hold one cube at least; the back left stack needs 2 more, and one stack of 2 in the second column and one in the third need 1 more each: 7 + 2 + 1 + 1).
   Options: 7, 8, 11, 13, 15.
   Trap: 7 (stopped-early: counts the squares filled from above); 8 (missed-case: builds the front picture alone and leaves filled squares empty); 13 (missed-case: makes every stack as high as it may go, and does not look for a lower one); 15 (double-count: adds the squares of the front and the left pictures).
   Given: `{"ask": "fewest-cubes"}`, givens none.

## Mistakes
- edge-with-corners: counts the corner cubes, with three painted faces, among the cubes along an edge.
- inside-forgotten: forgets the cubes inside, or thinks the paint reaches them.
- counted-only-seen: counts only the edges, faces or cubes that the picture shows.
- missed-case: takes a layer off one end of a side and not the other, forgets the faces underneath, or leaves a square empty that the picture from above fills.
- double-count: counts the two glued faces as painted, or one stack once for each picture.
- stopped-early: gives the edges for the cubes on them, one kind of place for all, or the squares from above for the cubes.
- ignored-condition: paints the bottom, or a face against the wall, though the task says it stays plain.
- wrong-side-view: takes the picture from the left for the one from the right, or the front for the back.

## Ways
- sort-by-place: writes four lines — corner, edge, middle of a face, inside — and counts the cubes of each. The goal for a painted block.
- layer-by-layer: draws every layer as a plan and writes in each square how many painted faces the cube has. Good when the bottom has no paint.
- draw: draws the floor of the building, the front picture below it and the side picture beside it, and writes the height on each square.
- count-in-order: counts all the faces of the glued cubes, then goes from join to join and takes two off for each.
- act-it-out: builds the block of real cubes and puts a sticker on every painted face.
- point: touches one little cube and asks from which sides the brush can reach it.

## How to explain
Do not count what you see. Ask where a little cube sat before the saw came. At a corner the brush met it
from three sides, along an edge from two, in the middle of a face from one. Deep inside the brush never
came. So count each kind of place by itself. An edge is shorter than it looks, for its two ends are
corners. If the block stood on a table, look at the lowest layer again: nothing is painted from below. At
the end add all your counts; they must make the whole block. For a building in three pictures, first put
one cube on every square that is filled from above, and then add only what the other pictures still need.

## Pictures
- `blocks`: one block to paint and saw, sometimes two side by side, ruled into cubes, on a table or in the corner of a `room`; sides of 2 to 6, at most 100 cubes in one block. `painted` names the faces with paint; a painted block needs a colour, since white paint does not show, and a face without paint is drawn white. The bottom, the back and the left are never in sight, so the statement always says which faces have paint.
- `blocks` for a glued shape: up to four blocks of one colour, each showing two of its faces whole, at most 12 cubes; for `fill-count` a glass `box` that is a cube of side 3 or 4, with blocks in it.
- `views`: a floor of at most 5 by 5 squares, stacks of at most 4, the pictures from the front, from a side and from above in one row. A building drawn too stands alone above the three, and all four stay large enough on a phone: so `spare` shows the building with all three pictures. The options of `which-building` are `views` scenes of `heights`, with no view; a stack that hides behind higher ones is refused there.
- Left out: a number beside an edge, the inside drawn apart, a cube lifted out, small cubes coloured by their kind, a building that fits the pictures. The solution may show them. The kind's words name the sides of the block and its painted faces, never a count of cubes by paint.
- Every task shows its picture. Read-off: none.

## Questions
- `count-painted` (blocks): how many of the small cubes that the painted blocks are sawn into have exactly `faces` painted faces; question member `faces`, 0 to 6; givens none; reads every block, its size and `painted`; answers `{number}`; refuses a block not painted, not ruled into `cubes`, or with fewer than two of its faces whole in sight. Two blocks are painted each by itself and their cubes counted together: blocks that touch are not glued, so stand them apart.
- `surface` (blocks): how many small squares cover the solid the blocks make, glued where they touch, its bottom too; question members and givens none; reads every block; answers `{number}`. The solver always counts the bottom, so the statement says that it is painted too.
- `fill-count` (blocks): how many cubes fill the `box` to its top with the `blocks` in it; question members and givens none; answers `{number}`; refuses a block out of the box.
- `most-cubes`, `fewest-cubes` (views): the most and the fewest cubes a building can hold and show the views drawn; question members and givens none; reads every view, one from the front or back and one from a side at the least, and in this grade always the one from above; answers `{number}`. The views of example 5 give 11 and 13, and 8 for the fewest without the one from above.
- `which-building` (views): which picture option is the one building that gives every view drawn; question members and givens none; the scene is views alone; answers `{letter}`; none or two that fit are not proved.
- `spare` (views): the most cubes that can be taken off the tops of the stacks with every view drawn unchanged; question members and givens none; reads the building and its views; answers `{number}`: for `heights` [[3, 2, 3], [2, 2, 1], [1, 1, 1]] with the views from the front, the left and above, 2.
- What no solver proves: cubes with "at least one" painted face, a glued shape painted and sawn, and a block found from the number of its plain cubes. They are not asked.

## Not allowed
- a block of more than 100 cubes, a side above 6, a glued shape of more than 12 cubes, or a building of more than 40;
- a painted block without the words which faces have paint, above all the bottom;
- "how many are painted" without the number of faces and the word exactly;
- a cube painted in two colours, or with stripes; a block with a hole or a corner missing that is painted;
- most-cubes at difficulty 1, which-building and fewest-cubes below 3, spare below 4, fill-count above 3;
- the most, the fewest or the spare cubes by the front and the side alone: grade 3 asks them; or a picture from above without the words that tell what it means;
- the plain count of a building in sight, tunnels, and missing corners alone: grade 3 asks them;
- the words surface, volume, vertex and cube number: say small faces, small cubes, corner;
- dice, nets and a cube that rolls (nets); a frame or a path of flat squares (area);
- cubes that fall on somebody, or a building knocked down in anger.
