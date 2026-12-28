---
id: lengths
title: Lengths and perimeters
prerequisites: []
kinds: [rects, plane, bars]
picture: 85
solver: [rects, plane, bars]
questions: [parts-perimeter, perimeter, outline, width, height, value, bar, side-length]
read_off: []
answer: number
limits: {"asks:width": {most: 0, until: 1}, "asks:height": {most: 0, until: 1}}
told:
  - {says: "(counts?|counted) twice|both sides of (the|a|each|every) cut", until: 1}
---

## Idea
A straight cut makes two new edges, one on each side of it. So the perimeters of ALL the parts together are the way
round the whole and every cut twice: that is the new step. A sheet of 26 by 10 cm goes round in 72 cm; one cut across it
adds 2 × 10, and the two parts have 92 cm of edge together, wherever the cut lies. The same step runs back: the
parts have 248 cm together, take off what is known, and the rest is so many equal widths. It also joins:
two mats that lie partly over each other have an edge as long as both ways round, less the way round of the place they share.
The second new thing is a rectangle put together from squares of many sizes, where no side is told and
every side is said by the smallest square: with 1 and 5 beside each other the next is 6, and one length written in
two ways gives what is missing. Grade 4 keeps the perimeter of one part or of the whole, a side as so
many short sides, one notch in a card, a stair and two ways that overlap; this topic builds on them. From
posts and gaps, which has no topic now, it takes only that 3 cuts make 4 strips. What lies inside is area's; which cut to make, and the fewest pieces, are
cutting's; the smallest perimeter of all is largest-smallest's.

## The learner can
- add up the perimeters of all the parts of a sheet as the way round the sheet and twice every cut;
- see that it does not matter where a cut lies, only how long it is and how many there are;
- go back from the perimeters of all the parts to a side of the sheet, or to how long the cuts are;
- find the edge of two shapes that lie partly over each other, or that are glued along a side;
- say each side of a rectangle made of squares by the smallest square, and check it across the other way;
- compare a row that lies with a row that stands, "3 long sides are 4 short ones";
- find the way round a cross, a comb or a stair from a few sides, by all that goes right and all that goes down;
- work with lengths to 10 000 and change centimetres and metres, or metres and kilometres, once.

## Harder
- one cut, both sides of the sheet told, all the parts together (1) → a square with two cuts that cross, or two one way
  and one the other (2) → the parts' perimeters told, a side asked (3) → the same with a square, where the cuts are sides of it too (4)
- two equal mats partly over each other, the shared place found first (2) → two mats of unlike sizes (3) → three strips each over the next, the way round told and a strip asked, by `width` (4)
- pieces glued along their sides: the perimeters of the pieces told, the way round the figure asked (2 and 3)
- a rectangle of five squares, the smallest told, its perimeter asked (1 and 2) → six or seven squares, the perimeter told, one square asked (3 and 4) →
  seven squares where the smallest and the next have to be compared first (5)
- equal tiles, one row lying and one standing, 2 over 3 (2) → 3 over 4, or three rows, 3 over 5 over 3 (4)
- a cross or a comb with equal steps (1 and 2) → a stair, the perimeter told, one side asked (3)
- three ribbons glued in a row, each over the next (1 and 2, no picture)
- all the cuts of a sheet into equal strips, "how many metres of edge", no picture (3 and 4)
- a spread for the 26 tasks: `parts-perimeter` 6, a side or a perimeter from the parts' perimeters 4, `outline` 4, squares of many
  sizes 5, tiles in two rows 2, `plane` 3, `bars` 2

Stories: a baking tray of dough, felt for a banner, a stamp sheet, a pane of coloured glass, hedges in a park,
edging tape round shelves, two paper sheets on a wall, a jigsaw frame, a raft of crates, a quilt of squares, a garden
parted by paths of string, a comb, a paper crown, ribbon round boxes, a window with bars.

## Examples
1. **Difficulty 1.** "Nadia cuts this sheet of card into two rectangles. She puts tape once round each of them, along the whole edge. How many centimetres of tape does she need for both parts together?"
   Picture: `rects` — unit cm, `frame` [10, 4], a yellow part at [0, 0, 4, 4] and a green one at [4, 0, 6, 4]; marks along the top "26 cm" and on
   the left "10 cm"; facts widths 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, heights 2, 2, 3, 3. Solution picture: the same with the cut's two edges named in the words.
   Answer: 92 (the sheet goes round in 26 + 10 + 26 + 10 = 72; the cut is 10 cm long and is an edge of both parts, 72 + 10 + 10).
   Options: 92, 72, 82, 144, 36.
   Trap: 72 (missed-case: leaves out the cut); 82 (shared-once: gives the cut to one part alone); 144
   (inner-sides-counted: takes the whole sheet for each part); 36 (two-sides-only: adds one length and one width).
   Given: solver `rects`, `{"ask": "parts-perimeter"}`, givens none.
2. **Difficulty 2.** "Two equal square mats lie partly one over the other. Sami lays a cord once along the outer edge of the whole shape. The cord does not go across the mats. How many centimetres long is the cord?"
   Picture: `rects` — unit cm, `overlap` true, no frame, two yellow `square` parts with `twin` "a", A at [0, 0, 5, 5] and B at [3, 2, 5, 5];
   marks "40 cm" along the top of A, "15 cm" on the right of A above B, "25 cm" along the bottom of A left of B; facts widths 10, 10, 5, 5, 10, 10, 10, 5,
   heights 5, 10, 10, 5, 10, 5, 10. Solution picture: `whole` perimeter 240.
   Answer: 240 (each mat goes round in 160, both in 320; the shared place is 40 − 25 = 15 wide and 40 − 15 = 25 high, 80 all round, and its edge
   lies inside: 320 − 80. Or push the steps out: a rectangle of 65 by 55).
   Options: 240, 320, 280, 120, 160.
   Trap: 320 (shared-once: adds both mats as if nothing lay over); 280 (two-sides-only: takes off one width and one height of the shared place); 120
   (two-sides-only: 65 + 55 once); 160 (stopped-early: gives one mat).
   Given: solver `rects`, `{"ask": "outline"}`, givens none.
3. **Difficulty 3.** "Marek cuts a rectangle of felt along three straight lines. The picture shows how long the felt was. The perimeters of all six parts add up to 248 centimetres. How many centimetres wide was the felt?"
   Picture: `rects` — unit cm, `frame` [8, 5], six pink parts from one cut along at row 2 and two cuts across at columns 2 and 5; a mark along the
   top "32 cm"; facts widths 4 each, heights 4 each. Solution picture: the left side marked "20 cm".
   Answer: 20 (lengths: top, bottom and both sides of the cut along, 4 × 32 = 128; 248 − 128 = 120 is left for the widths: left, right and
   both sides of two cuts, 6 of them; 120 ÷ 6).
   Options: 20, 30, 38, 92, 120.
   Trap: 30 (shared-once: counts each cut across once, 120 ÷ 4); 38 (shared-once: counts every cut once, 248 − 96 = 152, 152 ÷ 4); 92
   (missed-case: leaves out all the cuts, 124 − 32); 120 (stopped-early: gives all the widths together).
   Given: solver `rects`, `{"ask": "height", "of": "whole"}`, givens `{"parts-perimeter": 248}`.
4. **Difficulty 4.** "A doorstep is laid with seven equal stones, and they do not all lie the same way. P is the perimeter of one stone. How many centimetres is it once round the whole doorstep?"
   Picture: `rects` — unit cm, `frame` [12, 7], seven green parts with `twin` "a": three lying at [0, 0, 4, 3], with `perimeter` 56,
   [4, 0, 4, 3] and [8, 0, 4, 3], four standing at [0, 3, 3, 4], [3, 3, 3, 4], [6, 3, 3, 4] and [9, 3, 3, 4]; facts every width and height 4.
   Solution picture: the top marked "48 cm" and the right side "12 cm" and "16 cm".
   Answer: 152 (3 long sides are as long as 4 short ones, so a long side is 4 equal bits and a short one 3; one stone goes round in 14 bits, 56 ÷ 14 = 4;
   the sides are 16 and 12, the rectangle is 48 by 28, and 2 × 76).
   Options: 152, 392, 76, 28, 1344.
   Trap: 392 (inner-sides-counted: adds the ways round of all seven stones); 76 (two-sides-only: 48 + 28 once); 28 (stopped-early: gives the short side of the doorstep);
   1344 (area-for-perimeter: 48 × 28, the squares inside).
   Given: solver `rects`, `{"ask": "perimeter", "of": "whole"}`, givens none.
5. **Difficulty 5.** "This stained glass window is a rectangle made of seven squares. The small marks show that each square has four equal sides. Squares of different colours are not the same size. How many centimetres long is one side of square A?"
   Picture: `rects` — unit cm, `frame` [9, 7], `whole` perimeter 160; `square` parts: yellow [0, 0, 2, 2], [2, 0, 2, 2] and [4, 0, 2, 2], green
   [6, 0, 3, 3], blue A [0, 2, 5, 5], orange [5, 2, 1, 1], pink [5, 3, 4, 4]; facts every width and height 5. Solution picture: the
   top marked "10 cm" three times and "15 cm", the bottom "25 cm" and "20 cm".
   Answer: 25 (let the smallest side be x. Three yellow sides are A and x; pink is A less x, and green is yellow and x. The bottom, A and pink, is as long as three
   yellow and green, so A is 5x and yellow 2x; the window is 9x by 7x, 32x all round, 160 ÷ 32 = 5, and 5 × 5).
   Options: 25, 5, 45, 50, 30.
   Trap: 5 (stopped-early: gives the smallest square); 45 (stopped-early: gives the long side of the window); 50 (two-sides-only: takes 160
   for one length and one width, so x is 10); 30 (missed-case: sets three yellow squares above A and leaves out the small one beside it).
   Given: solver `rects`, `{"ask": "width", "of": "A"}`, givens none.

## Mistakes
- inner-sides-counted: adds the ways round of the parts where the edge of the whole is asked, or takes the whole for every part.
- shared-once: counts a cut once though it is an edge of two parts, or adds two mats as if nothing lay over.
- missed-case: leaves out a cut, a step of a stair, a side in a corner, or a small square beside a large one.
- two-sides-only: takes one length and one width for the way round, or the way round for one of each.
- stopped-early: gives a side, a cut, the smallest square, one mat or the widths together, a step before the answer.
- area-for-perimeter: multiplies the two sides and gives the squares inside.
- units-mixed: works with 2 metres as 2 beside centimetres.
- points-for-gaps: takes as many strips as cuts, or as many places glued as ribbons.

## Ways
- side-in-parts: says every side by the smallest square, or a row of long sides by the short ones across, and writes the same length in two ways. The goal for squares and tiles.
- draw: draws each cut as two lines close together, then counts the edges that go along and those that go across.
- mark-off: ticks every edge of every part, all that go along first, and sees that each cut gets two ticks.
- work-backwards: takes the lengths that are known off the perimeters of all the parts, and shares the rest by how many widths there are.
- point: runs a finger round the outer edge from one corner, and says each side aloud.

## How to explain
Cut a sheet of paper and pull the parts away from each other. The cut is now an edge of the part on the
left, and an edge of the part on the right. Before, there was no edge there. So every cut gives its
length two times, and the old edge is still there. Count all the edges that go along, then all that go
across. If the sum of the parts is known, take away what you can count and share the rest. For
squares, begin with the smallest one, and call its side x. Write it on its neighbours, step by step. Where one line
can be read in two ways, the two must be equal.

## Pictures
- `rects` draws a sheet with its cuts inside a `frame`, not to scale, at most 12 parts, on a grid of at most 16 squares across and 12 down. A part with
  a label "P = 56 cm" takes a third of the width or more on a phone. A `square` part is drawn as many squares across as down, so squares of
  many sizes are drawn to their true shares: 9 by 7 with sides 2, 2, 2, 3, 5, 1, 4; 8 by 5 with 5, 3, 2, 1, 1; 13 by 11 with 7, 6, 5, 4, 4, 1; 13 by 8 and 14 by
  11 also hold. Every square has one tick on each side, whatever its size, so equal ticks do not mean equal lengths here: a statement of squares of many
  sizes says that the marks show each square's four equal sides, and that squares of different colours are not the same size. A part too small for its label is refused: mark the outline, or give the `whole` its perimeter.
- A sheet that is a square says so by `whole`, `"square": true`: ticks on its four sides and "The whole is a square." beneath. Without it the solver takes the two
  sides for unlike, however the frame is drawn.
- Equal parts have one `twin` and one `fill`; two of them have names, A and B, since without names the words read "All 2 rectangles".
- `rects` with `overlap` and no frame draws two or three see-through mats. A mark runs along the outer edge only, and two marks whose numbers would touch
  are refused: put one above and one beside or below.
- `plane` draws a cross, a comb or a stair, at most 12 corners, on places from 0 to 40 each way, sides across and up and down, equal steps with one tick.
- `bars` draws ribbons glued in a row as one bar: the places that lie double in another colour with their number, a brace over each ribbon, the second brace `below`.
- Never shown or said: that a cut has two edges, how many edges go across, the smallest square of a set, the size of a shared place.
- About 4 tasks of the 26 have no picture: ribbons, a sheet cut into strips told in words, a stair told by its perimeter. The hidden scene is
  the `bars`, `rects` or `plane` of the story.
- The solution's picture marks the sides found. Nothing is read off: the words name the marked lengths and the grid of the cuts.

## Questions
- `parts-perimeter` (rects): the perimeters of ALL the parts added up; question members none; givens none. The scene is a `frame` cut into 2
  to 12 parts, or 2 to 12 parts that touch in a figure with no frame; it reads what `perimeter` reads: the grid, the squares, the twins, every
  number shown. Answers `{number}`. Refused: `overlap`, `folds`, one part, a "?" in the picture, labels that do not fix it, a number the answer does not need. A frame marked 26 by 10
  with one cut across: 92. A square frame, `whole` with `"square": true`, marked 24 with a cut each way: 192.
- the given `parts-perimeter` (rects): `{"parts-perimeter": 248}`, a whole number from 4 to 10 000, for `perimeter`, `width` and `height` of a part or of
  `"whole"`, in the same scenes: the statement tells the sum of all the parts' perimeters, one more equation beside the labels. Refused: a sum
  the facts do not make, one the labels do without, any other question. A frame marked 32 across, one cut along and two across: the height of `"whole"` is 20.
- `perimeter`, `width`, `height` (rects): of a part, by its index or name, or of `"whole"`; question member `{"of"}`; givens none; reads the parts,
  squares, twins and every number shown; answers `{number}`. Refused: a "?", a number the answer does not need, marks that leave it open. Five squares, 8 by 5, with the whole
  perimeter 156: the largest has the width 30.
- `outline` (rects): the outer edge of parts that lie over one another, or that touch in a figure with no frame; question members none;
  givens none; answers `{number}`. Two unlike mats need a side of each marked, two equal ones a `twin`. Refused: a `frame` with no `overlap`: ask `perimeter` of `"whole"`.
- `value` (rects): the number behind the one "?", a perimeter or a mark. A sheet in two parts of 50 and "?" with the height 16 and the whole 80: 62.
- `perimeter` (plane): the way round one shape; question member `{"shape"?}`; givens none; reads the sides' labels and ticks. A cross with arms 14 and 9 long at their ends and
  every step 6: 94. Refused: letters, angle marks, two units, marks that do not fix the sum.
- `side-length` (plane): the side marked "?"; givens none or `{"perimeter": 130}`, to 10 000. A stair with the bottom 40 and that perimeter is 25 high.
- `bar` (bars): how long the whole bar is; question member `{"of": 0}`; givens none; reads the braces and the numbers. Three ribbons of 90, each 30 over the next: 210.
  `total` is refused for one bar.
- The solver does not prove a change of units: the statement tells it, and the scene holds the changed number.

## Not allowed
- one part from the whole or the whole from one part, where all the parts together play no role and the tiles lie in one way: grade 4's;
- a notch, a stair or a corner cut out as the only step, two known ways on a road: grade 4's too;
- an area asked: area's; which cut to make, or the fewest pieces: cutting's; the shortest or longest edge there can be: largest-smallest's;
- "largest equal squares" of a sheet: gcd-lcm's; posts, trees or lamps along a length;
- a statement that says a cut is counted twice above difficulty 1, or `width` and `height` at difficulty 1;
- a cut that is not straight from edge to edge without the picture that shows where it stops;
- mats of which one lies wholly under the other, or three mats that leave a hole;
- a side that is no whole number, a length above 10 000, more than one change of units;
- a sum shared by a number of two digits that leaves a rest;
- a letter for a side in the statement; x may stand in the solution, and the solution says what it is;
- a picture that asks which side is longer, since it is not to scale.
