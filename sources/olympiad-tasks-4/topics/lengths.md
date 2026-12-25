---
id: lengths
title: Lengths and perimeter
prerequisites: []
kinds: [rects, plane, bars]
picture: 80
solver: [rects, plane, bars]
questions: [perimeter, value, width, height, side-length]
read_off: []
answer: number
limits: {"asks:value": {most: 0, until: 1}, "asks:width": {most: 0, until: 2}, "asks:height": {most: 0, until: 2}}
told:
  - {says: "sides? (lie |lies )?inside|inside sides?", until: 1}
  - {says: "(long side|side of the square) is (as long as )?(two|three|four|five|six) (short|strips|tiles)", until: 1}
---

## Idea
A side the task does not tell can often be said by the short sides across from it: that is the new step.
Cut a square into 3 equal strips. The long side of a strip is the side of the square, and that is 3 short
sides, so a strip goes round in 3 + 1 + 3 + 1 = 8 short sides. If one strip has a perimeter of 24 cm, a
short side is 3 cm, the square's side is 9 cm and its perimeter 36 cm, not 3 × 24. The same step reads a
stair: its small steps across add up to the one long side below, so the stair goes round just as far as the
rectangle about it. A small rectangle cut out of a corner leaves the perimeter as it was; a notch in the middle of a side
adds its two walls. A cut across a sheet is counted twice, once in each part: parts of 70 m and 50 m from a
sheet of 90 m have a cut of 30 ÷ 2 = 15 m. On a straight road two known ways that overlap give the piece they
share. Grade 3 keeps the first sight of inner sides: rows of equal squares, a rectangle's side from its
perimeter, a missing or shortest road. How many squares lie inside is area's; where to cut is cutting's;
trees, lamps and cuts of a log are posts and gaps'; the shortest way is paths'.

## The learner can
- say a long side as so many short sides, and count the way round in short sides;
- go from the perimeter of one equal part to the whole, and back from the whole to one part;
- add up the steps of a stair by the side across from them, though no step is told;
- say what the perimeter gains or loses when a corner or a notch is cut out or a piece is joined on;
- find a cut from the perimeters of the parts and of the whole;
- build the sides of a rectangle made of squares of different sizes, from the smallest square up;
- find a piece of a straight road that two known ways share;
- work with lengths to 10 000 and change metres and kilometres, or centimetres and metres, once.

## Harder
- four equal tiles, two by two, or nine, three by three, one tile's perimeter told (1) → the same back, from the whole to a tile (2) →
  one tile lying over two or three that stand, the whole's perimeter told (3) → four tiles round a small square (5)
- a square and its strips: the short side of a strip told, the way round the square or a strip asked (1) → the square's perimeter told, one strip asked (2) → a strip's perimeter told, the
  square asked (3) → a square cut into six equal tiles, two rows of three (4)
- a notch in a side (2) → two notches, or a small rectangle joined on (3)
- a stair of three steps or more, no step told: its perimeter and one long side told, the other asked (3)
- a road in three pieces, the whole told in kilometres, the middle piece told and the two others equally long, one of them asked (2) → two ways that overlap (4)
- a rectangle of four squares of three sizes, the smallest marked (3) → of six squares of five sizes (5)
- a rectangle in two parts with three perimeters, the cut asked (4) → in four parts, three perimeters told (4)
- a pool with a path all round it, the pool's perimeter and the path's width told, the outer edge asked (4)
- a sheet folded in half, its perimeter told before and after, a side asked (3 and 4)

Stories: tiles, a flag, a stair on a stage, a cake board, a stamp sheet, a pool, a garden with a hedge, a maze
wall, ribbon and lace round a cloth, wire round a figure, a notebook sheet folded, a road through a village, a
ski track, a river with three landing places.

## Examples
1. **Difficulty 1.** "Four equal tiles make one big rectangle. P is the perimeter of one tile. What is the perimeter of the big rectangle?"
   Picture: `rects` — unit cm, `frame` [6, 4], four yellow parts with `twin` "a" at [0, 0, 3, 2] with
   `perimeter` 26, [3, 0, 3, 2], [0, 2, 3, 2] and [3, 2, 3, 2]; facts widths 3 each, heights 2 each. Solution
   picture: the same, `whole` perimeter 52 in place of the tile's.
   Answer: 52 (each side of the big rectangle is two sides of a tile, so the way round is twice as long, 2 × 26).
   Options: 52, 104, 26, 39, 30.
   Trap: 104 (inner-sides-counted: adds four whole tiles); 26 (two-sides-only: adds one long and one short side
   of the big rectangle); 39 (missed-case: leaves out the two sides at one corner tile); 30 (wrong-operation:
   adds 4 for the four tiles).
   Given: solver `rects`, `{"ask": "perimeter", "of": "whole"}`, givens none.
2. **Difficulty 2.** "A small square is cut out of the edge of a card. All the corners are square corners. A ribbon goes once along the whole new edge of the card. How many centimetres long is the ribbon?"
   Picture: `plane` — one orange shape, corners [0, 0], [4, 0], [4, 2], [6, 2], [6, 0], [10, 0], [10, 6],
   [0, 6]; the floor of the notch has 1 tick and "4 cm", its two walls 1 tick each, the right side "12 cm",
   the bottom "20 cm". Solution picture: the walls marked "4 cm" too.
   Answer: 72 (the whole card had 20 + 12 + 20 + 12 = 64; the floor of the notch is as long as the gap above it, and
   the two walls are new: 64 + 4 + 4).
   Options: 72, 64, 80, 60, 224.
   Trap: 64 (missed-case: leaves out the two walls of the notch); 80 (inner-sides-counted: adds all four sides of
   the small square, the open one too); 60 (wrong-operation: takes 4 off for the piece that is gone); 224
   (area-for-perimeter: counts the squares inside the card).
   Given: solver `plane`, `{"ask": "perimeter"}`, givens none.
3. **Difficulty 3.** "A square flag is sewn from four equal strips. P is the perimeter of one strip. What is the perimeter of the whole flag?"
   Picture: `rects` — unit cm, `frame` [4, 4], four green parts with `twin` "a" at [0, 0, 4, 1] with
   `perimeter` 60, [0, 1, 4, 1], [0, 2, 4, 1] and [0, 3, 4, 1]; `whole` `{"square": true}`; every facts width and
   height 6. Solution picture: the top marked "24 cm" and the left side of one strip "6 cm".
   Answer: 96 (a strip goes round in 4 + 1 + 4 + 1 = 10 short sides, 60 ÷ 10 = 6; the flag's side is 4 × 6 = 24, and 4 × 24).
   Options: 96, 240, 24, 192, 576.
   Trap: 240 (inner-sides-counted: adds four whole strips); 24 (stopped-early: gives one side of the flag); 192
   (two-sides-only: takes 60 for one long and one short side, so 12 and 48); 576 (area-for-perimeter: 24 × 24 squares inside).
   Given: solver `rects`, `{"ask": "perimeter", "of": "whole"}`, givens none.
4. **Difficulty 4.** "A straight road starts at the school. It passes first the mill and then the pond, and it ends at the shop. From the school to the shop is 2500 metres. From the school to the pond is 1400 metres. From the mill to the shop is 1700 metres. How many metres is it from the mill to the pond?"
   No picture. Hidden scene: `bars`, unit m, one bar with `points` A, B, C, D and parts with no label, "?" and no
   label; braces A–D 2500 and A–C 1400 above, B–D 1700 below; facts values [[800, 600, 1100]]. Solution picture:
   the parts 800, 600 and 1100.
   Answer: 600 (1400 + 1700 = 3100 goes over the piece from the mill to the pond twice, and 3100 − 2500 = 600).
   Options: 600, 3100, 1100, 300, 5600.
   Trap: 3100 (stopped-early: adds the two ways and stops); 1100 (stopped-early: gives the way from the pond to the
   shop); 300 (wrong-operation: takes 1400 from 1700); 5600 (wrong-operation: adds all three).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Four blue tiles lie round a small yellow square. Together they make one big square. P is the perimeter of the yellow square. How many centimetres long is the long side of a blue tile?"
   Picture: `rects` — unit cm, `frame` [6, 6], four blue parts with `twin` "a" at [0, 0, 4, 2], [4, 0, 2, 4],
   [2, 4, 4, 2] and [0, 2, 2, 4], a yellow `square` part at [2, 2, 2, 2] with `perimeter` 12; `whole` perimeter 92;
   facts widths and heights 5, 5, 1, 2, 5, 5. Solution picture: the top marked "13 cm" and "10 cm".
   Answer: 13 (a big side is 92 ÷ 4 = 23, one long and one short side of a tile; the yellow side is 12 ÷ 4 = 3, and
   the long side is that much longer than the short one; 23 + 3 = 26 is two long sides).
   Options: 13, 23, 26, 10, 35.
   Trap: 23 (stopped-early: gives the side of the big square); 26 (stopped-early: gives two long sides); 10
   (wrong-operation: takes the 3 away and finds the short side); 35 (wrong-operation: adds the perimeter 12, not a side).
   Given: solver `rects`, `{"ask": "width", "of": 0}`, givens none.

## Mistakes
- inner-sides-counted: adds the perimeters of the parts for the whole, or shares the whole's perimeter among them, or counts the open side of a notch.
- two-sides-only: takes one length and one width for the whole way round, or the whole way round for one of each.
- area-for-perimeter: counts how many squares cover the shape, not how long its edge is.
- missed-case: leaves out sides of the edge: the walls of a notch, the steps of a stair, the two sides at one corner.
- stopped-early: gives a short side, the side of the whole, two sides together or a sum on the way.
- wrong-operation: takes off for a piece cut away where the edge grows, takes a gap away where it is to be added, or adds all the numbers.
- units-mixed: works with 2 kilometres or 3 metres as 2 or 3 beside metres or centimetres.

## Ways
- side-in-parts: says the long side as so many short sides, writes that count on each side and counts all the way round in short sides. The goal of the topic.
- draw: draws the shape or the road and writes each length where it lies; on a road, one known way above the line and the other below.
- point: runs a finger round the edge from one corner and says each side, up and down the walls of a notch too.
- work-backwards: shares the whole way round by the count of short sides, or takes the known sides off and halves what is left.
- mark-off: ticks each side of the edge once it is counted, so that no step is left out and no cut is counted.

## How to explain
Look at a long side and ask what lies across from it. If equal strips lie side by side there, the long side
is just as long as their short sides together. So let the short side be your measure. Go round one strip
and count the short sides: a long side counts for several of them. Share the way round by that count, and
you know the measure. Now build the side of the whole shape and go round that, for the lines inside are
not on the edge. For a stair, push every step out to the wall in your mind: the steps across are as long
together as the floor below them.

## Pictures
- `rects` draws tiles, strips and squares inside a `frame`, not to scale, at most 9 parts, so that a phone keeps
  a part wide enough for "P = 60 cm": a part with a label takes a third of the width or more. Equal parts have one
  `twin` and one `fill`, the only parts with that fill, and the words beneath say "The 4 blue rectangles are identical.";
  two equal parts have names, A and B, since without them the words read "All 2 rectangles". A square part is
  `square`. The statement says what P is. The grid is at most 16 squares across and 12 down, and a part too small for its
  label is refused: in a rectangle of six squares of five sizes mark a larger square than the smallest.
- A sheet that is a square has `whole` `{"square": true}`: a tick on each side and "The whole is a square." beneath; two ticks a side where a
  part is a square too. A pool with a path is `overlap` with a `frame` and one part, the path's width marked at both ends.
- A `rects` sheet with one of its `folds` in half shows the two stages side by side, each with its perimeter.
- `plane` draws a stair or a card with a notch, 6 to 12 corners, every side across or up and down. In a notch only
  the floor has a label and the walls have ticks: two labels on the walls run into each other.
- `bars` draws a straight road as one bar, its places the letters A to D as `points`, the known ways as braces
  above and below; a picture then speaks of places A, B, C and D, never of a school that it does not show.
- Never shown: a short side, or the side of the whole, where it has to be found; a number on the walls of a notch where they are
  the step. A change of units stands in the statement, and the picture keeps to one unit.
- About one task in five has no picture: a road, a ribbon, a stair told by its perimeter and one long side. The hidden scene is the
  `bars`, `rects` or `plane` of the story.
- The solution's picture marks the short side and the side of the whole. Nothing is read off: the words name the marked lengths.

## Questions
- `perimeter` (rects): the way round a part, by its index or name, or of `"whole"`, the frame; question member `{"of"}`;
  givens none; reads the parts, squares, twins and every number shown; answers `{number}`. Refused: a "?" in the
  picture, a number the answer does not need. Four equal tiles, one lying over three standing, the whole 140: 7 short sides are half of it, and a tile has 80.
  A pool of perimeter 32 with a path 1 wide all round: 40 for `"whole"`.
- Every question of `rects` reads `"square": true` of `whole`: the whole, or the floor of `overlap`, is as wide as high. Without it nothing
  says so, and a square and its strips have no proof. Three strips one under another, the first with `perimeter` 24, make a square of
  perimeter 36 and width 9. Refused: no `frame`, a frame drawn with more squares one way than the other, `folds`, facts that make no square.
- `width`, `height` (rects): a side of a part or of `"whole"`; the same members and refusals. Two parts of 70 and 50 side by
  side in a whole of 90 have the height 15. A sheet folded in half, `perimeters` [60, 44], has the width 16.
- `value` (rects): the number behind the one "?", here the `perimeter` of a part. Four parts from two cuts, 24 and 36
  above, 30 and "?" below: 42.
- `value` (bars): the length of the part "?" of a road; question members none; givens none; reads the braces and the
  labels; answers `{number}`. Two pieces equally long are parts of `units` 1, one of them with "?". Refused: no "?", numbers that do not fix it. One bar takes no `total`: the whole is a brace.
- `perimeter` (plane): the way round one shape; question member `{"shape"?}`; givens none; reads the sides' labels and
  ticks; two marks are enough for a stair; a notch needs its walls too. Answers `{number}`. Refused: letters, angle marks, two units.
- `side-length` (plane): the side marked "?"; givens none, or `{"perimeter": 100}`, a whole number to 10 000. A stair of
  eight sides with the bottom 30 cm and that perimeter has a left side of 20 cm.
- The solver does not prove a change of units: the statement tells it, and the scene holds the changed number.

## Not allowed
- a row of equal squares, or a side of one plain rectangle from its perimeter, as the only step: grade 3's;
- the way round a stair, or round a shape with a corner cut out, from its two longest sides, a step of a stair from two of its sides
  and the perimeter, a road whose pieces are all told but the one asked: grade 3's too;
- an area asked: that is area's; a figure to be cut by the learner, or pieces to be fitted: cutting's;
- posts, trees, lamps, cuts of a log or anything counted along a length: posts and gaps';
- the shortest of several ways, or a way with a closed street: paths';
- a side that is no whole number, a length above 10 000, or more than one change of units;
- a way round that must be shared by a number of two digits that is not whole tens, as 11 short sides;
- a letter for a side, "2 × (a + b)", brackets, or P for anything but a perimeter the picture shows;
- a statement that tells how many short sides a long side has, or that inner sides are left out, above difficulty 1;
- `value` at difficulty 1, and `width` or `height` before difficulty 3;
- a picture where a side looks longer than its number makes it and the statement asks which is longer;
- places on a road told in an order the words leave open;
- shapes that touch at a corner alone, or a hole in the middle of a shape.
