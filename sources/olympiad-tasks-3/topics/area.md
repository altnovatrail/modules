---
id: area
title: Area on squares
prerequisites: []
kinds: [dotgrid, shade, grid]
picture: 100
solver: [dotgrid, shade, grid, countfig]
questions: [area, largest-area, larger-by, largest-piece, count-squares]
read_off: []
answer: both
limits: {board-side: 6, key: 60, largest-option: 100, "asks:larger-by": {most: 0, until: 1}, "asks:largest-piece": {most: 0, from: 3}}
told:
  - {says: "halves .*(make|makes) (one|a) whole", until: 2}
---

## Idea
The area of a shape is how much of the paper it covers, and small squares measure it. The learner counts
whole squares row by row; the new step is that a slanting side cuts squares, and the parts must be put
together. Two halves make one whole: a boat with 8 whole squares and 6 halves covers 8 + 3 = 11. Where
the parts are no halves, the learner draws a rectangle round the shape and takes off its corners: a corner
1 wide and 3 long is half of 3 squares. A line from corner to corner cuts a rectangle into two equal
halves, so a triangle that reaches across a rectangle covers just as much as the white corners beside it.
The learner compares shapes by their squares and not by their look: a long thin shape may cover less than a
small fat one. The learner says how much larger one is, and how much of the paper stays white. From the
topic of shapes to count come the squares of all sizes on a grid: small squares, squares that cover four,
squares that cover nine. A 4 × 4 grid with one corner gone holds 15 + 8 + 3 = 26. The topic measures and
compares; dividing a shape into equal parts is cutting's, and the way round it belongs to lengths.
Counting the whole squares of one shape stays in grade 2; triangles and rectangles in a figure of lines are
matchsticks'.

## The learner can
- count the whole squares a shape covers, row by row, and tick each one;
- see which parts are halves, and join them in twos;
- find half of a rectangle of 2, 4, 6 or more squares cut from corner to corner;
- draw a rectangle round a slanting shape and take off the corners that are not covered;
- choose the largest of four or five shapes by count, whatever its length or its slant;
- find how many more squares one shape covers than another, or how many squares stay white;
- count the squares of 1, 4, 9 and 16 small squares on a grid with a corner or an edge square gone.

## Harder
- a sheet parted by thick lines, the biggest part looked for (1 and 2) → shapes with halves (2) → shapes with
  halves on every side (3)
- sides from corner to corner of a square, halves that go in twos (1 to 3) → a triangle half as big as a rectangle
  of 1 by 3 or 2 by 4 squares (3 and 4) → a tilted square or a four-sided shape in a rectangle (4 and 5)
- one shape → the largest of four, a long thin one among them (2) → the largest of five, two only half a
  square apart (3) → how much larger A is than B (3 to 5)
- the squares inside → the white squares round the shape (3) → white squares between two shapes (4)
- squares of all sizes on a 3 × 5 grid with a corner gone (2) → on 4 × 4 with one square gone (3) → on 4 × 5 with
  two gone (4)
- no small squares drawn: the white corners of a rectangle are known, the triangle is asked, first with equal corners (3),
  then with two unlike ones (4) → a tilted square between the middles of the sides (4) → a corner asked from the shape in the middle (5)

## Examples
1. **Difficulty 1.** "A garden has four beds with thick lines between them. How many squares does the biggest bed cover?"
   Picture: `grid` — 4 rows of 6 empty cells, walls along the edges of four beds; row by row the beds lie
   as AAABBB, ACCCBB, ACCCBB, ADDDDD. No letters stand in the picture. Solution picture: the biggest bed coloured.
   Answer: 7 (the beds cover 6, 7, 6 and 5).
   Options: 7, 6, 8, 12, 24.
   Trap: 6 (judged-by-look: takes the bed in the middle, which looks the fattest); 8 (double-count: counts the
   square at the bend twice); 12 (perimeter-for-area: counts the sides round the bed); 24 (stopped-early:
   counts the whole garden and does not go on to the beds).
   Given: solver `grid`, `{"ask": "largest-piece"}`, givens none.
2. **Difficulty 2.** "Eva drew a house on squared paper. Two halves of a square make one whole. How many squares does the house cover?"
   Picture: `dotgrid` — `lattice` square, `look` lines, 8 columns and 7 rows of points, one orange shape with
   corners [1, 3], [3, 1], [5, 3], [5, 5], [1, 5]. Solution picture: the halves of the roof in a second colour.
   Answer: 12 (10 whole squares, 4 halves make 2).
   Options: 12, 14, 10, 8, 13.
   Trap: 14 (halves-as-wholes: 10 and 4); 10 (halves-left-out: the whole squares alone); 8 (stopped-early:
   the walls without the roof); 13 (off-by-one: counts one square too many).
   Given: solver `dotgrid`, `{"ask": "area"}`, givens none.
3. **Difficulty 3.** "One square at the edge of the board is missing. How many squares of all sizes can you find on the board?"
   Picture: `grid` — 4 rows of 4 empty cells, the second cell of the first row `null`. Solution picture: the
   same board with one of the two squares of nine coloured.
   Answer: 24 (15 of one small square, 7 of four, 2 of nine).
   Options: 24, 15, 22, 25, 30.
   Trap: 15 (only-small: counts the small squares alone); 22 (stopped-early: leaves the squares of nine out);
   25 (off-by-one: counts one square of nine too many); 30 (judged-by-look: counts as if the board were whole).
   Given: solver `countfig`, `{"ask": "count-squares"}`, givens none.
4. **Difficulty 4.** "A red triangle reaches across a sheet. The numbers tell the paper in each white corner, measured in squares. How much paper is in the red triangle, measured in squares?"
   Picture: `shade` — `frame` rectangle [12, 4]; point P on A–B at 5/12; regions A, P, D white with label 10,
   P, B, C white with label 14, and P, C, D red with label "?"; no letters. Solution picture: a line from P
   straight down, which cuts the rectangle into two, each halved by a side of the triangle.
   Answer: 24 (the left part of the triangle is as big as its white corner, 10, the right part as its own, 14).
   Options: 24, 48, 14, 28, 20.
   Trap: 48 (double-count: takes the white corners twice, the whole rectangle); 14 (stopped-early: finds
   one part of the triangle); 28 (judged-by-look: takes both parts for the big corner); 20 (judged-by-look:
   takes both parts for the small corner).
   Given: solver `shade`, `{"ask": "area"}`, givens none.
5. **Difficulty 5.** "Shapes A and B are cut from squared paper. How much more paper is in shape A than in shape B, measured in squares?"
   Picture: `dotgrid` — `lattice` square, `look` lines, 10 columns and 6 rows of points; A red with corners
   [3, 0], [4, 3], [1, 4], [0, 1]; B blue with corners [6, 1], [8, 1], [8, 3], [6, 3]. Solution picture: a
   green band 4 by 4 squares round A, with A's letter left out, for which the band leaves no room.
   Answer: 6 (the box round A has 16 squares; each corner is half of 3 squares, all four make 6; 16 − 6 = 10,
   and 10 − 4 = 6).
   Options: 6, 10, 12, 8, 4.
   Trap: 10 (stopped-early: gives A alone); 12 (halves-as-wholes: counts all 16 squares A touches, then takes
   4); 8 (halves-left-out: takes each corner for 1 square and drops the half); 4 (stopped-early: gives B alone).
   Given: solver `dotgrid`, `{"ask": "larger-by", "a": "A", "b": "B"}`, givens none.

## Mistakes
- halves-as-wholes: counts every square the shape touches, a half as a whole one.
- halves-left-out: counts the whole squares alone, or drops the half that is left when it takes corners off.
- perimeter-for-area: counts the sides round the shape, not the squares inside.
- judged-by-look: takes the longest or the fattest shape for the largest, two parts for equal, or a board with a gap for a whole one.
- off-by-one: loses a square or counts one too many in a long row or at the last corner.
- double-count: counts a square at a bend twice, or a part of the picture together with its twin.
- stopped-early: gives one shape, one part or one size, and does not add or take away.
- only-small: counts the small squares of a grid and none of the bigger ones.

## Ways
- halves-to-wholes: counts the whole squares first, then joins the halves in twos. The goal for slanting sides from corner to corner.
- box-round: draws a rectangle round the shape and takes off its corners, each half of a small rectangle. The goal for a tilted shape.
- count-in-order: counts row by row, or size by size for squares of all sizes, and writes each count.
- mark-off: ticks a square once it is counted, and both halves once they are joined.

## How to explain
Think of small square tiles. How many would you need to cover the shape? First tick every tile that fits
whole. Then look at the slanting edges, where tiles are cut. Take one half and look for its partner:
together they make one tile. If the pieces are longer than that, draw a box round the shape. A corner of
the box is half of a small rectangle: count that rectangle and halve it. Take the corners away from the
box, and the shape is left. A long shape is not always the bigger one, so count both before you choose.

## Pictures
- `dotgrid` draws squared paper, `lattice` square, `look` lines, or dots from difficulty 3: one to five
  shaded shapes, each with 3 to 8 corners, covering at most 30 squares, at most 13 points across and 11 down.
  Shapes lie apart, with a label where the question names them. `facts` stays out.
- `shade` draws a square or a rectangle to scale with lines inside it and no small squares: up to 5 regions,
  the known ones white with their number, the asked one coloured with "?". The numbers are whole. No circles, no
  arcs, no lengths and no letters: with a length the task would need a formula.
- `grid` draws a sheet of at most 6 by 6 empty squares, parted by walls that run right across or join, or a
  board of at most 5 by 5 with one or two squares left out at its edge.
- Every task shows its picture; the statement never says how many whole squares or halves there are.
- The solution's picture colours the halves, draws the box as a `band` or colours a square
  of one bigger size. It is one scene, never two side by side; a shape in a band carries no label.
- Nothing is read off: the words name the corners of a shape or the walls, never an area that is asked.

## Questions
- `area` (dotgrid): how many small squares a shape covers. Question members `{"shape"?, "outside"?}`: `shape` its
  index or label, left out when the scene has one; `outside` true asks instead for the squares of the paper that no
  shape covers, (columns − 1) × (rows − 1) less every shape, and stands without `shape`. Givens none. Reads the one
  shape; with `outside`, every shape, `columns` and `rows`. Answers `{number}`. Refused: a triangular lattice, no
  shape, an answer that is no whole number, such as 4 and a half, two shapes and neither member, shapes that touch,
  cross or lie one in another. A second shape is a fact the answer does not need, and the gate refuses it: the paper of
  `area` has one shape, that of `outside` one or more. The house of the examples gives 12, and with `outside`, on its
  paper of 7 by 6 squares, 30.
- `largest-area` (dotgrid): the shape that covers the most. Question members none; givens none; reads every shape.
  Answers `{text}`, its label: the options are five labels, or four and "They all cover the same". An area may end in
  a half here. Refused: a triangular lattice, fewer than two shapes, a shape with no label or with another's, shapes
  that touch, cross or lie one in another, a tie for the largest. Shapes with corners A [0, 0], [7, 0], [7, 1], [0, 1];
  B [9, 0], [11, 2], [9, 4], [7, 2]; C [0, 2], [3, 2], [3, 3], [1, 3], [1, 5], [0, 5] cover 7, 8 and 5: the answer is "B".
- `larger-by` (dotgrid): how many more squares shape `a` covers than shape `b`. Question members `{"a", "b"}`, two
  labels or indexes; givens none; reads these two shapes alone, so the paper has two and no third. Answers
  `{number}`. Refused: a triangular lattice, one shape named twice, `a` not larger than `b`, shapes that touch, cross or
  lie one in another, a difference that is no whole number. The two shapes of the last example give 6.
- `area` (shade): the area of the region marked "?", or of `of`; question members `{"of"?}`, a region's index or
  letter; givens none; reads the whole figure and the numbers in it; answers `{number}`. Refused: no number that
  fixes the size. A square with the middles of its sides joined, one corner 8, has 32 in the tilted square.
- `largest-piece` (grid): how many squares the biggest part of a sheet covers; question members none; givens none;
  reads every cell and wall; answers `{number}`. Refused: a wall on the edge of the sheet, a wall that parts
  nothing, doors, anything in a cell. One part must be larger than all others, which the solver does not check.
- `count-squares` (countfig): how many squares of all sizes a figure of cells holds; question members none;
  givens none; reads every cell; answers `{number}`. Refused: walls, labels, a cell left out inside the board.

## Not allowed
- a formula: "length times width", a height or a base; an area in square centimetres;
- an area above 60, an option above 100, or an answer with a half in it;
- one shape of whole squares alone, with nothing to compare, to join or to take away: grade 2's;
- a shape whose parts are neither halves of a square nor halves of a small rectangle along the lines;
- circles and curved sides, a hole inside a shape, shapes that overlap;
- the question into how many equal parts, where to cut or which cut is right: that is cutting's;
- the way round a shape as the question: that is lengths'; pieces to fit into a hole: that is pieces';
- triangles or rectangles of all sizes, or squares in a figure of sticks: that is matchsticks';
- a statement that says two halves make one whole above difficulty 2, or that names the box round the shape;
- `larger-by`, or `area` of a shape with slanting sides above difficulty 2, asked as "how many squares does it cover": a child
  may count whole squares alone, or every square touched. Ask for the amount of paper, "measured in squares";
- `larger-by` at difficulty 1, and `largest-piece` above difficulty 2;
- two shapes that tie for the largest, or two parts of a sheet that do.
