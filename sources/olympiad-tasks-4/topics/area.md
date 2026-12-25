---
id: area
title: Area
prerequisites: []
kinds: [rects, plane, dotgrid]
picture: 85
solver: [rects, plane, dotgrid]
questions: [area, value, covered, largest-by-perimeter, largest-area]
read_off: []
answer: both
limits: {"asks:largest-by-perimeter": {most: 0, until: 2}, "asks:largest-area": {most: 0, until: 1}}
told:
  - {says: "times (the|its) width|length times width|rows of", until: 1}
  - {says: "two rectangles", until: 1}
---

## Idea
A floor of 8 by 6 metres holds 6 rows of 8 squares with sides of 1 metre, so its area is 8 × 6 = 48 square
metres: length times width, not a count one by one. From this one fact the topic builds. A shape with a
step is two rectangles, 6 × 8 and 5 × 4, together 48 + 20 = 68, or a large one with a corner taken off. The
olympiad step is the whole without its middle: a room of 8 × 6 with a carpet of 5 × 4 has 48 − 20 = 28 square metres
bare, and a path 1 metre wide round a pool of 10 × 6 is 12 × 8 − 60 = 36, for the path lies at both ends of each
side. The rule also runs back: 120 square metres and a length of 20 give a width of 6. And the way round does
not tell what lies inside: a fence of 30 metres holds 1 × 14 = 14 or 7 × 8 = 56, most when the sides are
as near to each other as they can be. A side twice as long makes four times the area, for there are twice as many rows, each
twice as long. Grade 3 counted squares and their halves and squares of all sizes on a board; that stays there. The way round, when it is asked,
is lengths'; the cut that is looked for and the pieces that fit are cutting's.

## The learner can
- find the area of a rectangle by length times width, and a side from the area and the other side;
- find a side from the perimeter first, and the area then;
- cut a shape with steps into rectangles, or take the missing corner off the whole;
- take a carpet, a pool or a window off the whole, and add a path's width at both ends;
- count a place that two strips or two carpets share once and not twice;
- list the rectangles with whole sides and one perimeter, and choose the one that covers the most;
- say what happens to the area when one side, or both, become two or three times as long;
- find a fourth area from three, when two cuts part a rectangle in four.

## Harder
- a shape in two rectangles with the cut drawn (1) → a step or a U with no cut drawn (2 and 3) → a shape with one side to be found first (4)
- a carpet in a room, both sizes told (1 and 2) → a path or a frame of one width all round, the inside told (3) → the
  outside told (3 and 4) → two beds with paths round and between them (5)
- a side from the area (1) → the area from the perimeter and one side (2) → three equal squares in a row, the perimeter of the row told (3)
- two rectangles side by side, both areas and one side told, a side of the other asked (3) → four in a rectangle, three areas told (4)
- shapes on squared paper with one perimeter, the largest asked (2) → a fence of a known length, the largest area with whole
  sides asked (3 and 4)
- a square with a side twice as long (2) → one side twice, the other three times as long (3)
- two carpets that overlap, the shared place told by its area (3) → two paths that cross in a garden (4)

Stories: a lawn and a pool, a patchwork, a poster with a border, a stage, a vegetable bed, a terrace, a wall with a
window, a flag with a cross, a tablecloth, a playground, a field with two crossing tracks, a mosaic, a kite tail of cards.

## Examples
1. **Difficulty 1.** "The picture shows a playroom floor in two parts. What is the area of the whole floor in square metres?"
   Picture: `rects` — unit m, two yellow parts at [0, 0, 3, 3] and [3, 1, 3, 2]; marks along the bottom "6 m" and "5 m", on the
   left "8 m", on the right "4 m"; facts widths 2, 2, 2, 2, 2, 1, heights 4, 2, 2. Solution picture: the parts with
   48 m² and 20 m².
   Answer: 68 (6 × 8 = 48, 5 × 4 = 20, 48 + 20).
   Options: 68, 48, 38, 88, 92.
   Trap: 48 (stopped-early: gives the first part alone); 38 (perimeter-for-area: adds the sides all the way round);
   88 (judged-by-look: takes the floor for one rectangle of 11 by 8); 92 (double-count: takes the low strip under the first
   part too, 48 and 11 × 4).
   Given: solver `rects`, `{"ask": "area", "of": "whole"}`, givens none.
2. **Difficulty 2.** "A fence goes once all the way round this vegetable bed. The bed is a rectangle. What is the area of the bed in square metres?"
   Picture: `rects` — unit m, one green part at [0, 0, 4, 3]; `whole` perimeter 46; a mark along the top "15 m"; facts
   widths 4, 4, 4, 3, heights 3, 3, 2. Solution picture: the left side marked "8 m".
   Answer: 120 (15 + 15 = 30, 46 − 30 = 16, 16 ÷ 2 = 8 is the width, 15 × 8).
   Options: 120, 46, 8, 465, 690.
   Trap: 46 (perimeter-for-area: gives the way round); 8 (stopped-early: gives the width); 465 (wrong-operation: takes 15
   off once and multiplies by 31); 690 (wrong-operation: multiplies the fence by the length).
   Given: solver `rects`, `{"ask": "area", "of": 0}`, givens none.
3. **Difficulty 3.** "A path 1 metre wide goes all round a pool. The pool is a rectangle. What is the area of the path in square metres?"
   Picture: `rects` — unit m, `overlap` true, `base` "yard", `frame` [7, 5], one blue part at [1, 1, 5, 3]; marks along the top "1 m", "10 m",
   "1 m" and on the left "1 m", "6 m", "1 m"; facts widths 1, 2, 2, 2, 2, 2, 1, heights 1, 2, 2, 2, 1. Solution picture: the pool
   with 60 m², `whole` area 96 and bare 36.
   Answer: 36 (with the path 10 + 2 = 12 by 6 + 2 = 8, 12 × 8 = 96; the pool 10 × 6 = 60; 96 − 60).
   Options: 36, 17, 32, 96, 60.
   Trap: 17 (frame-one-side: adds the path at one end only, 11 × 7 − 60); 32 (perimeter-for-area: goes round the pool,
   10 + 6 + 10 + 6); 96 (stopped-early: gives the pool with its path); 60 (stopped-early: gives the pool).
   Given: solver `rects`, `{"ask": "covered", "exactly": 0}`, givens none.
4. **Difficulty 4.** "Ravi has 30 metres of fence for a rabbit run. The run is a rectangle, and he uses all the fence. Each side is a whole number of metres. What is the largest area the run can have, in square metres?"
   No picture. Hidden scene: `rects`, unit m, one green part at [0, 0, 4, 3], no labels; facts widths 2, 2, 2, 2, heights 2, 2, 3.
   Solution picture: the same with the sides marked "8 m" and "7 m".
   Answer: 56 (length and width together are 30 ÷ 2 = 15; 5 × 10 = 50, 6 × 9 = 54, 7 × 8 = 56, and the areas grow as the sides come closer).
   Options: 56, 50, 49, 30, 225.
   Trap: 50 (same-perimeter-same-area: takes the first rectangle, as if all were alike); 49 (judged-by-look: takes a square of 7 by
   7, which leaves 2 metres of fence); 30 (perimeter-for-area: gives the fence); 225 (wrong-operation: multiplies 15 by 15).
   Given: solver `rects`, `{"ask": "largest-by-perimeter"}`, givens `{"perimeter": 30}`.
5. **Difficulty 5.** "A garden is a rectangle with two equal beds, A and B. A path 1 metre wide goes all round the beds and between them. What is the area of the path in square metres?"
   Picture: `rects` — unit m, `overlap` true, `base` "garden", `frame` [9, 5], two green parts with `twin` "a": A at [1, 1, 3, 3], B at [5, 1, 3, 3];
   marks "17 m" along the bottom, "8 m" on the left, "1 m" three times along the top and twice on the right; facts widths
   1, 2, 2, 3, 1, 2, 2, 3, 1, heights 1, 2, 2, 2, 1. Solution picture: the beds with 42 m² each, `whole` area 136 and bare 52.
   Answer: 52 (17 × 8 = 136; three strips of path leave 17 − 3 = 14 for both beds, two leave 8 − 2 = 6; 14 × 6 = 84; 136 − 84).
   Options: 52, 58, 84, 31, 50.
   Trap: 58 (double-count: adds two strips of 17 and three of 8, and counts the places where they meet twice); 84 (stopped-early:
   gives the beds); 31 (frame-one-side: takes the outer path off at one end only, 15 × 7); 50 (perimeter-for-area: goes round the garden).
   Given: solver `rects`, `{"ask": "covered", "exactly": 0}`, givens none.

## Mistakes
- perimeter-for-area: adds the sides round the shape, not the squares inside, or gives the fence for the area.
- stopped-early: gives one rectangle, a side, the whole or the inside, a step before the answer.
- double-count: counts the place where two strips, two rectangles or two carpets meet twice.
- wrong-operation: multiplies the way round by a side, takes a side off once where there are two, or adds a length and a width.
- judged-by-look: takes a shape with a step for a full rectangle, or a square for the best though its sides do not fit.
- frame-one-side: puts a path or a frame on a length at one end only.
- same-perimeter-same-area: thinks all shapes with one way round cover the same, and takes the first.
- double-side-double-area: gives twice the area for a square with sides twice as long.

## Ways
- length-times-width: puts the squares in rows, multiplies the squares of a row by the rows, and cuts a shape with a step into rectangles first. The goal of the topic.
- box-round: takes the whole with its path, its frame or its missing corner, and takes off what is not asked. The goal for a frame and for a hole.
- draw: draws the shape, writes each length on its side and marks both ends of every path.
- make-a-table: lists length, width and area of every rectangle with one way round, one line each.
- try: tries the pairs of sides one by one, or puts a found side back into the way round or into the area, and sees that it fits.

## How to explain
Fill the rectangle with squares in your mind, row by row. How many stand in one row? How many rows are
there? Multiply, and you need not count. When a shape has a step, draw one line that makes two rectangles of
it, or fill the corner in and take it off again. When something lies in the middle, do not cut the ring round it into
bits. Take the whole with the ring, then take the middle away. Look at both ends of each side: the path is there
twice. If you know how far it is round, find the sides before you multiply, for a long way round can hold
very little.

## Pictures
- `rects` draws parts that make a shape or tile a `frame`, not to scale, with the marked lengths outside and an area
  inside as "48 m²". At most 6 parts and 8 marks. The lines between parts are drawn: where the learner is to
  find the cut, the shape is a `plane`.
- `rects` with `overlap` and a `frame` draws a floor and see-through things on it, one or more; in a story with no floor `base` names what they lie on, `wall`, `garden`,
  `yard`, `field`, `board`, `sheet` or `stage`, and the words say "Bare area of the wall"; a mark along the floor's edge over the columns of a
  carpet gives its length. Two equal beds have names, A and B, for without them the words read "All 2 rectangles".
- `plane` draws one shape of 6 to 8 corners, every side across or up and down, with the marks that fix it, and no more; no letters.
  Two unmarked sides that go the same way are refused: the two top sides of a notch have one tick each and one of them its length.
- `dotgrid` draws squared paper, `lattice` square, `look` lines, at most 13 points across and 11 down, with five whole-square
  shapes, a label in each: only for shapes with one way round.
- Four tasks of 26 at most have no picture: a fence with whole sides, a square made larger, a room told in words. The hidden scene is the `rects` of the story.
- Shown never: an area that is a step, the width of a rectangle to be found, the outer size of a frame whose inside is told.
- The solution's picture writes the area in each part, or `whole` with area and bare. Nothing is read off: the words
  name lengths and corners, never an area that is asked.

## Questions
- `area` (rects): the area of a part, by its index or name, or of `"whole"`, the frame or the figure; question member
  `{"of"}`; givens none; reads every mark, area and perimeter shown; answers `{number}`. Refused: a "?" in the picture, a number the
  answer does not need, marks that do not fix it. Three equal squares in a row with the perimeter 72 cover 243.
- `value` (rects): the number behind the one "?", an `area` of a part or a mark. A part of 120 with the top 20 and "?" on the left: 6. Four parts by
  two cuts, 12 and 36 above, 20 and "?" below: 60, for the right part is 3 times the left one.
- `covered` (rects): with `overlap`, the area that lies under exactly `exactly` parts or under `least` of them; 0 is the bare floor;
  reads the marks; answers `{number}`. A garden of 20 by 12 with two crossing paths 2 wide leaves 180 with `{"exactly": 0}`.
  One part on a floor is enough, a carpet, a pool or a window, if it leaves some of the floor bare; it takes no `overlap` of `whole`. A floor of 8 by 6 with a carpet
  of 5 by 4 at [1, 1, 5, 4], every fact 1, the marks 8 and 6 along the floor's edge and 5 and 4 over the carpet: 28.
  Two carpets of 48 and 60 with `whole` `{"overlap": 12, "covered": "?"}` are the question `value`, 96.
- `area` (plane): the area inside one shape whose sides all run across or up and down; question member
  `{"shape"?}`, an index or label, left out when the scene has one; givens none. It reads the sides' labels and ticks,
  finds each unmarked side by the totals of its pair — the sides going right come to those going
  left, down to up —, one unknown length of a pair at a time, sides with the same ticks being one length, and adds up the
  area from the corners. Answers `{number}`. Refused: letters, angle marks, two units, a slanting side, a "?" on a side, marks that leave
  any side open, even one the area could do without, sides that do not close. A shape going round 10 across, 6 down, 8 across, 8 down, then back
  along the unmarked bottom and up the unmarked left side: 204.
- `largest-by-perimeter` (rects): the largest area of a rectangle whose sides are whole numbers and whose perimeter
  is given; question members none; givens `{"perimeter"}`, an even whole number from 4 to 10 000. The scene is a figure of one part with no `frame`, label, mark or
  `whole`, and not marked `square`, one of the rectangles of that perimeter by its facts, so that the solver reads its `at` and checks it. Answers `{number}`.
  Refused: an odd perimeter, a scene of two parts or with a number, facts of another perimeter. The perimeter 30: 56; the perimeter 36: 81.
- `largest-area` (dotgrid): the label of the shape that covers the most; question members none; givens none; reads every shape; answers `{text}`, so
  the options are five labels, or four and "They all cover the same". Refused: a tie, shapes that touch. The solver does not check that
  the shapes have one way round: the writer does, by `perimeter` of each. Five shapes of 12 sides, 1 × 5, 3 × 3, 2 × 4, a 3 × 3 without a corner and a bent
  one of 5 squares: the 3 × 3.

## Not allowed
- a plain rectangle with both sides told, or squares counted one by one, as the only step;
- halves of squares, triangles, circles and slanting sides; an area that is no whole number;
- the way round asked, or a missing side of a shape with no area told: lengths';
- which cut, how many pieces, or what closes a hole: cutting's;
- a change of square units, "100 square centimetres in …"; two units in one task; "m²" in a statement, which says "square metres";
- a product of two numbers of two digits, unless one is whole tens; an area shared by a side of two digits that is not whole tens;
- `largest-by-perimeter` below difficulty 3 or without the words "whole number of metres"; a wall in place of a fourth side;
- "length times width" told, or that a shape is two rectangles, above difficulty 1;
- a floor on which a carpet reaches past the edge; an animal shut in a run that is too small to be kind;
- areas above 10 000, and a picture of a carpet that lies wholly under another.
