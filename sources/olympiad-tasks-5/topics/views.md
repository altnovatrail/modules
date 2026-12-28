---
id: views
title: "Cubes: views, nets, paint"
prerequisites: []
kinds: [blocks, cubes, net, die, views, choices]
picture: 100
solver: [blocks, cubes, net, die, views]
questions: [count-painted, side-from-painted, surface, corner-sum, which-net, rolled, fewest-cubes, most-cubes]
read_off: []
answer: both
limits: {cubes-in-building: 30, "asks:surface": {most: 0, until: 1}, "asks:fewest-cubes": {most: 0, until: 2}, "asks:which-net": {most: 0, from: 4}, "asks:rolled": {most: 0, from: 5}, "asks:most-cubes": {most: 0, from: 4}}
---

## Idea
A painted cube is sawn into small cubes, and the task tells what came out of the saw, not how large the cube was. The way goes back: from one count of small cubes to the side of the whole, and from there to every other count. A corner cube has three painted faces, a cube along an edge two, a cube in the middle of a face one, a cube inside none. If 27 small cubes have no paint, the inside is 3 by 3 by 3. One layer lies round it on every side, so the big cube is 5 along an edge; each of its 6 faces has 3 × 3 = 9 cubes with one painted face, 54 in all. If 36 cubes have exactly two painted faces, each of the 12 edges holds 3 of them between its corners, and the side is 5 again. The olympiad step is this turn: first the size of the whole, then the count. The same care serves a cube with a hole right through it. The paint runs into the hole: a cube of 27 with one hole loses 2 squares of its outside and wins 12 walls, 54 − 2 + 12 = 64. A net asks for the way back too: on the flat sheet the child sees which faces can never meet, the ones that skip one square of a strip, and so finds which three can stand round a corner. Pictures from two sides ask for the fewest cubes, and one stack may serve both. Grade 4 counted the paint on a cube of a known size, glued shapes, towers of dice and the sixth square of a net; this topic goes back from the small cubes to the whole. It takes a net and a rolling die from grade 4's nets. How much a box holds is volume's, and flat shapes are cutting's.

## The learner can
- say how many painted faces a small cube has by its place: corner, edge, middle of a face, inside;
- go from the plain cubes, the edge cubes or the face cubes back to the side of the big cube;
- add the layer that lies round the inside, one cube at both ends of every side;
- say a block of centimetres as so many small cubes along each edge before counting;
- count the squares that a hole takes from the outside and the walls that it opens;
- find on a net the three pairs of opposite faces, and choose one of each pair for a corner;
- follow a die over its edges, or back the way it came, one square at a time;
- put one stack where two pictures both need it, and say why fewer cubes cannot do.

## Harder
- one count told, another asked: one plain cube (1) → 8 or 27 plain cubes, or 24 and 36 edge cubes (2, 3) → 96 or more, the side worked out by a division first (3, 4)
- what is asked: cubes along an edge (1, 2) → cubes with so many painted faces (1 to 4) → all the small cubes there were (3, 4) → two counts told only as equal (5)
- a block of centimetres sawn into cubes of a told edge: two faces (2), one face (3), none, with three different sides (4)
- a block 4 by 3 by 2 with the four corner cubes of its top layer gone (2), never the cube of 27 with its eight corners gone, a known puzzle → one hole (3) → two holes that cross (4) → three (5); a slab 5 by 3 by 2 with two holes side by side, the one such block of at most 30 cubes, so once (3, 4)
- the cubes left after a hole, sorted by their painted faces (4)
- the largest sum round a corner of a net with a row of four (2) → a net with no row of four, or the smallest sum (3) → numbers of two digits (4)
- which shape folds into a cube: a row of four (1, 2) → the longest row has three or two (3)
- a die rolled three or four squares with a corner in the track (2) → back from the last square to the first, with three turns or more, for the arrows drawn already lead back (3) → the faces it prints added on seven squares or more (4)
- the most cubes by the front and the left (2, 3) → the fewest by these two, on a floor of 4 by 3 (3) → on 5 by 4, with two rows that need a stack of their own (4) → the fewest by three pictures, on 5 by 4 (4, 5)
- a spread of the 26: ten back from the small cubes, three blocks of centimetres, five with holes or corners gone, three nets, two dice, three buildings
- Stories, one a task: a toffee block in cocoa, a cube of cheese in wax, a lantern with holes, a sponge, a bird house, a paper cube on a string, a sandstone tower, a bar of soap, crates in the rain

## Examples
1. **Difficulty 1.** "Ravi paints a wooden cube blue on every side, the bottom too. Then he saws it into small cubes, all the same. Only one small cube has no blue at all. How many small cubes have exactly two blue faces?"
   Picture: `blocks`, `cuboids`: one, `size` [3, 3, 3], blue, `painted`, `bare`, so that no length is written. Solution: `blocks`, one ruled blue block 3 by 3 by 3.
   Answer: 12 (one plain cube inside and a layer round it: 3 cubes along an edge; each of the 12 edges has 1 between its corners).
   Options: 0, 9, 12, 20, 36.
   Trap: 0 (inside-forgotten: leaves the plain cube out and thinks of a cube 2 by 2 by 2, all corners); 9 (counted-only-seen: takes the 9 edges in sight); 20 (edge-with-corners: adds the 8 corner cubes); 36 (edge-with-corners: takes all 3 cubes of every edge).
   Given: `{"ask": "count-painted", "faces": 2}`, givens `{"known": {"faces": 0, "count": 1}}`.
2. **Difficulty 2.** "Lena folds this net into a cube, with the numbers outside. A ladybird visits every corner of the cube. At each corner it adds the numbers on the three faces that meet there. What is the largest sum it gets?"
   Picture: `net`, `rows` [".#..", "####", ".#.."], the faces in reading order "5", "7", "2", "6", "3", "1". Solution: the same net, the opposite faces in one colour each.
   Answer: 15 (opposite are 7 and 6, 2 and 3, 5 and 1; a corner has one of each pair: 7 + 3 + 5).
   Options: 12, 13, 14, 15, 18.
   Trap: 12 (opposite-for-next: adds 7 and both its neighbours in the row, 2 and 3, though these two lie opposite); 13 (first-found-not-best: takes a corner that the flat net shows, 2 + 6 + 5); 14 (first-found-not-best: takes the best corner that the flat net shows, 7 + 2 + 5); 18 (opposite-for-next: adds the three largest numbers, though 7 and 6 never meet).
   Given: `{"ask": "corner-sum", "want": "largest"}`, givens none.
3. **Difficulty 3.** "Here is a building of cubes, seen from the front and from the left. Nobody drew it from above, so some squares of its floor may be empty. Every cube stands on the floor or on another cube. What is the smallest number of cubes that the building can have?"
   Picture: `views`, no building, from the front [4, 2, 2, 1], from the left [3, 4, 1]. Solution: a `plan`, `heights` [[3, 2, 0, 0], [4, 0, 2, 0], [0, 0, 0, 1]], with both views.
   Answer: 12 (the front needs 4 + 2 + 2 + 1 = 9; the row that is 3 high fits none of these stacks, so it needs 3 cubes more).
   Options: 8, 9, 12, 17, 21.
   Trap: 8 (stopped-early: builds the picture from the left alone); 9 (stopped-early: builds the picture from the front alone); 17 (first-found-not-best: gives each picture stacks of its own, 9 + 8); 21 (first-found-not-best: fills every square as high as it may go).
   Given: `{"ask": "fewest-cubes"}`, givens none.
4. **Difficulty 4.** "Zuri paints a big cube red on all six sides and saws it into equal small cubes. She finds 96 small cubes with exactly two red faces. How many small cubes have no red face?"
   Picture: `blocks`, `cuboids`: one cube, red, `painted`, `bare`; `size` [10, 10, 10]. Solution: the inside alone, a plain cuboid with 8 on each edge.
   Answer: 512 (96 ÷ 12 = 8 cubes between the corners of an edge; the inside is 8 × 8 × 8).
   Options: 64, 216, 488, 512, 1000.
   Trap: 64 (stopped-early: counts one layer of the inside); 216 (edge-with-corners: counts the two corner cubes among the 8 and takes 6 × 6 × 6); 488 (inside-forgotten: gives the cubes that the paint did reach, 1000 − 512); 1000 (stopped-early: gives all the small cubes).
   Given: `{"ask": "count-painted", "faces": 0}`, givens `{"known": {"faces": 2, "count": 96}}`.
5. **Difficulty 5.** "Tomas has a big cube glued out of 27 small cubes. He makes three straight holes right through its middle, each one small cube wide. One goes from front to back, one from side to side and one from top to bottom. Then he dips it all in green paint. How many small square faces turn green?"
   Picture: `cubes`, one green structure, 3 by 3 by 3 less the seven cubes on the three middle lines. Solution: the same.
   Answer: 72 (each of the 6 sides keeps 8 squares, 48; each of the 6 arms of the holes has 4 walls, 24; the empty middle has none).
   Options: 24, 48, 54, 72, 84.
   Trap: 24 (counted-only-seen: takes the three sides in sight); 48 (stopped-early: counts the outside and forgets the walls of the holes); 54 (inside-forgotten: paints a cube with no holes); 84 (inside-forgotten: gives each hole 12 walls, and forgets the empty middle where they cross).
   Given: `{"ask": "surface"}`, givens `{"size": [3, 3, 3], "out": [{"tunnel": "front", "at": [1, 1]}, {"tunnel": "right", "at": [1, 1]}, {"tunnel": "top", "at": [1, 1]}]}`.

## Mistakes
- edge-with-corners: counts the corner cubes among the cubes along an edge, or puts them into the count that the task gives.
- inside-forgotten: forgets the inside: the plain cubes, the walls of a hole or the empty place where two holes cross.
- counted-only-seen: counts only the edges, sides or faces that the picture shows.
- wrong-side-view: reads the picture from the left as the one from the front, or its back row as the front row.
- six-squares-enough: takes any six joined squares for a net, though two would land on one face.
- opposite-for-next: puts two opposite faces side by side at a corner, or gives the bottom of a die for a side.
- first-found-not-best: stops at the first corner or the first building that fits.
- stopped-early: gives a step on the way: the side for the count, one layer, one picture, the outside without the holes, the die one roll too soon.

## Ways
- work-backwards: starts from the count of small cubes, finds how long an edge is, and only then counts what is asked. The topic's own way.
- sort-by-place: writes four lines, corner, edge, middle of a face, inside, and what each one counts.
- layer-by-layer: draws each layer as a plan and marks the empty squares and the walls. Good for holes.
- round-the-base: makes one square of the net the bottom, folds the others up and sees which three meet.
- faces-in-twos: writes the three pairs of opposite faces and takes one of each. Good for a corner and for a die.
- act-it-out: builds the views out of real cubes, moves a stack and tries to take a cube away.

## How to explain
You do not know how big the cube was, but the small cubes tell you. Think where each kind sat before the saw came. The plain ones made a smaller cube deep inside. How long is its edge? Now put one layer round it, on both ends. That is the big cube. If you know the cubes with two painted faces, share them among the twelve edges first, and remember that both ends of an edge are corners. For a hole, walk through it with your finger: what did it take away outside, and which walls did it open? For a net, find who lies opposite whom. Opposite faces never meet.

## Pictures
- `blocks` with `cuboids`: one painted cube with no lengths, `bare`, for the way back; the picture then tells the colour and that all six sides are painted, and the statement every number. Or one block with its lengths in centimetres, sawn into cubes of an edge that the statement tells. The solution rules the block into cubes while it has at most 8 along an edge.
- `cubes`: one block of at most 30 cubes with holes or missing corners. A hole looks the same whether it ends inside or not, so the statement says that it goes right through.
- `net`: one net, each square with a number of one or two digits, or five shapes as options, three in a row and two below. `die`: one die on the first square of its track, at most eight rolls.
- `views`: two or three pictures of a building on a floor of at most 5 by 5, stacks of at most 5; the picture from the left has the back row first.
- Left out: the side of the big cube, "3 along an edge", the opposite faces in one colour, a building that fits the pictures. A cuboid with lengths never says how many small cubes stand along them.
- Every task shows its picture. Nothing is read off.

## Questions
- `count-painted` (blocks): how many small cubes have exactly `faces` painted faces, 0 to 3 here. The scene is `cuboids`, one painted. A `bare` cube takes givens `{"known": {"faces": 0, "count": 27}}`, one count told and another asked; it is proved when every cube that fits gives the same. A cuboid with lengths takes givens `{"cube": 4}`, the edge of the small cubes, which has to go into every edge: 20 by 16 by 12 cm in cubes of 4 cm has 22 with one painted face. Answers `{number}`. The solver paints all six sides, so the statement says that the bottom is painted too.
- `side-from-painted` (blocks): how large the painted cube was. Question member `want`: `"side"`, how many small cubes stand along an edge, or `"cubes"`, how many there are in all. The scene is one `bare` painted cuboid. Givens: `known`, as for `count-painted`; or `alike`, two different numbers of painted faces from 0 to 3, `[0, 1]`: there are as many small cubes of the one kind as of the other, and more than none. Tries 1 to 1000 cubes along an edge. Answers `{number}`; refused when no size fits or the count told is 0, not proved when several fit, as for `faces` 3, always 8. Only three pairs of `alike` have a cube: [0, 1] 8 along an edge, [0, 3] and [1, 2] 4, so at most three tasks use it. `known` {"faces": 2, "count": 168}: side 16, cubes 4096. `alike` [0, 1]: side 8, cubes 512. `count-painted` takes `alike` in place of `known` too: [0, 1] and `faces` 2 give 72.
- `surface` (cubes): how many squares of side 1 cover the block that is left when some cubes are taken out, its bottom and the walls of its holes too. No question members; givens `size` and `out`, exactly as `cubes-left` has them, and refused as there. Answers `{number}`: 3 by 3 by 3 with one hole through the middle 64, with three holes 72, with `"corners"` out 54.
- `count-painted` (cubes): how many of the cubes that are left have exactly `faces` faces in the open, 0 to 6, when the block is dipped in paint after the cubes are taken out; question member `faces`; givens and refusals as for `surface`; answers `{number}`: with one hole 8 cubes have 2 and 16 have 3; with three holes 8 have 3 and 12 have 4.
- `corner-sum` (net): the sum of the numbers on the three faces that meet at a corner of the folded cube; question member `want`: `"largest"` or `"smallest"` over the eight corners; givens none; the scene is one net, every face with a `text` that is a whole number from 1 to 99, or every face with pips. Answers `{number}`. Refused: a net with `maybe` or a "?", a face with no number. Example 2 gives 15, and 9 for the smallest.
- `which-net` (net): which picture option folds into the cube drawn, one white cube of `cubes`; each option one `net` with `maybe` and six blank faces, `{}` each; givens none; answers `{letter}`; refuses two options alike.
- `rolled` (die): the dots on one `face` when the die has rolled along its `track`, or with `sum` the dots that the top or the bottom shows on every square, added; answers `{number}`. For the way back the picture shows the die where its walk ended, and its arrows lead back to the start: the words say that the die now rolls back along them. The track never goes left and then back, nor back and then left, from the first square, and comes to no square twice. The words say that the die rolls over its edges and that opposite faces add up to 7.
- `fewest-cubes`, `most-cubes` (views): the fewest and the most cubes that show the views drawn; reads every view, and needs two of these three: one from the front or back, one from a side, the one from above; answers `{number}`. Example 3 gives 12 and 21.
- What no solver proves: that all the small cubes are alike, and that a building has no cube in the air. The words tell both.

## Not allowed
- the paint on a cube whose side the picture shows and nothing else, glued shapes, a block with a plain bottom, dots hidden in a tower of dice: grade 4 asks them;
- the plain count of the cubes left after a hole: grade 3 asks it;
- the fewest cubes by two pictures of less than four columns, which grade 3 asks, by three on a floor of 4 by 3 or smaller, which grade 4 asks, or where the front picture alone gives the answer;
- a painted cube without the words that every side is painted; "how many" without the word exactly;
- more than 30 cubes drawn one by one, a hole that ends inside, a hole wider than one cube in a drawing of cubes;
- a net with pictures or letters that have an up and a down; two cubes that are mirror images as options;
- surface before difficulty 2, fewest-cubes before 3, which-net and most-cubes after 3, rolled at 5;
- the words surface, vertex, cubic centimetre and volume; how much a box holds (volume);
- the rule "take two off the side" told in a statement; a power written with a small number.
