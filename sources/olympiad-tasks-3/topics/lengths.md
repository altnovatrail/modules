---
id: lengths
title: Lengths and perimeter
prerequisites: []
kinds: [rects, plane, map]
picture: 75
solver: [rects, plane, map]
questions: [outline, value, perimeter, side-length, road-length, shortest-length]
read_off: []
answer: number
limits: {"asks:value": {most: 0, until: 2}}
told:
  - {says: "sides? (lie |lies )?inside|inside sides?", until: 1}
---

## Idea
The perimeter of a shape is the length of its edge, once all the way round. When shapes are joined, the
sides where they touch lie inside and are no longer edge: that is the new step of this grade. Two squares
with sides of 5 m have perimeters of 20 m each, but the rectangle they make goes round in 30 m, not 40 m,
for one side of each square has gone inside. So the learner counts the sides that are left on the edge, or
finds the long and the short side of the new shape first. The step also runs backwards: a row of three
squares has 8 sides on its edge, so a perimeter of 40 cm makes each side 5 cm. The learner finds a side
from a perimeter too: take off the two known sides and halve what is left. In a pattern of equal
rectangles, one length seen two ways gives another: two long sides are as long as three short ones. On a
plan the learner adds roads, finds the shortest way through a side road, or a missing road from the whole.
At most one change of units comes in, 1 m as 100 cm or 1 km as 1000 m. Rulers, a perimeter counted on
squared paper and a figure with every side marked stay in grade 2. How many squares a shape covers is
area's question; anything told by posts, lamps or cuts is posts and gaps.

## The learner can
- say which sides of joined squares lie on the edge and which lie inside, and count those on the edge;
- find a square's side from its perimeter, and the perimeter from its side;
- find the long and the short side of a rectangle made of squares or of equal rectangles;
- find a side of a rectangle from the perimeter and the other side, by taking off two sides and halving;
- find a missing side of a shape with steps from the sides across from it;
- add and take away lengths within 1000, and compare the ways of a plan;
- change 1 m into 100 cm or 1 km into 1000 m before adding or taking away.

## Harder
- two squares in a row (1) → three or four in a row (2) → an L, a T, a plus or a step of four to six
  squares (3) → two different squares side by side, the smaller against part of a side (4)
- the side of a square is marked (1 and 2) → the perimeter of one square is told, so its side comes first (3)
- from the squares to the perimeter (1 to 3) → from the perimeter of the row back to one square (4)
- two or three equal rectangles joined by their long sides, then by their short sides (2 and 3) → a rectangle of
  equal tiles, some lying and some standing, with one length marked (5)
- a side of a rectangle from the perimeter (2) → the perimeter told in metres and the sides in
  centimetres (3) → a side of a shape with steps from its perimeter (4)
- a missing road of a way of three roads, the whole told as 1 km (2) → the shortest way where a small
  side road helps (3) → a round walk of four roads with one missing (3)
- with a picture → told in words, a ribbon, a mat, a frame or a garden bed (2 to 4)

## Examples
1. **Difficulty 1.** "Two square mats lie side by side. Together they make one long mat. What is the perimeter of the long mat?"
   Picture: `rects` — unit m, two squares side by side, parts at [0, 0, 2, 2] green and [2, 0, 2, 2]
   yellow, both `square`; a mark along the top of the first, "6 m"; every facts width and height 3.
   Solution picture: the same with a mark of 12 m along the bottom and 6 m on the right.
   Answer: 36 (12 + 6 + 12 + 6; or 6 sides on the edge, 6 × 6).
   Options: 36, 48, 24, 30, 72.
   Trap: 48 (inner-sides-counted: adds two whole squares of 24); 24 (stopped-early: goes round one mat);
   30 (missed-case: leaves one side of the edge out); 72 (area-for-perimeter: counts 12 × 6 squares inside).
   Given: solver `rects`, `{"ask": "outline"}`, givens none.
2. **Difficulty 2.** "Nia walks from the house to the tent. The whole way is 1 km. How many metres long is the last road?"
   Picture: `map` — a house H at [0, 1], circles A at [2, 0] and B at [4, 1], a tent T at [6, 0]; roads
   H–A "350 m", A–B "420 m", B–T "?"; `route` H, A, B, T. Solution picture: the last road marked "230 m".
   Answer: 230 (350 + 420 = 770, 1000 − 770 = 230).
   Options: 230, 770, 771, 580, 650.
   Trap: 770 (stopped-early: adds the two known roads and stops); 771 (units-mixed: adds the 1 of 1 km to
   metres); 580 (missed-case: takes only the second road from 1000); 650 (missed-case: takes only the first).
   Given: solver `map`, `{"ask": "road-length", "total": 1000}`, givens none.
3. **Difficulty 3.** "Five equal square tiles make a plus. P is the perimeter of one tile. What is the perimeter of the whole plus?"
   Picture: `rects` — unit cm, five orange squares: parts at [2, 0, 2, 2] with `perimeter` 24, [0, 2, 2, 2],
   [2, 2, 2, 2], [4, 2, 2, 2] and [2, 4, 2, 2]; every facts width and height 3. Solution picture: a mark
   of 6 cm on one side, the edge bold.
   Answer: 72 (a side is 24 ÷ 4 = 6; 4 arms with 3 sides on the edge, 12 sides, 12 × 6).
   Options: 72, 120, 96, 66, 180.
   Trap: 120 (inner-sides-counted: 5 whole tiles of 24); 96 (inner-sides-counted: 4 whole tiles, without
   the middle one); 66 (missed-case: counts 11 sides); 180 (area-for-perimeter: 5 tiles of 36 squares).
   Given: solver `rects`, `{"ask": "outline"}`, givens none.
4. **Difficulty 4.** "Three equal squares stand in a row and make a rectangle. The perimeter of the rectangle is 48 centimetres. What is the perimeter of one square?"
   No picture. Hidden scene: `rects`, unit cm, three blue squares, parts at [0, 0, 2, 2] with `perimeter`
   "?", [2, 0, 2, 2] and [4, 0, 2, 2]; `whole` perimeter 48; every facts width and height 3. Solution
   picture: the row with a side marked 6 cm.
   Answer: 24 (8 sides on the edge, 48 ÷ 8 = 6, 4 × 6 = 24).
   Options: 24, 16, 6, 12, 36.
   Trap: 16 (inner-sides-counted: shares 48 among 3 squares as if no side were inside); 6 (stopped-early:
   gives one side); 12 (missed-case: sees 4 sides on the edge, not 8, and stops at 48 ÷ 4);
   36 (area-for-perimeter: 6 × 6 squares inside).
   Given: solver `rects`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Five equal tiles make this big rectangle. Two tiles lie on their long side and three stand. What is the perimeter of the big rectangle?"
   Picture: `rects` — unit cm, `frame` [6, 5], five pink parts with `twin` "a": lying at [0, 0, 3, 2] and
   [3, 0, 3, 2], standing at [0, 2, 2, 3], [2, 2, 2, 3] and [4, 2, 2, 3]; a mark of 36 along the top;
   every facts width and height 6. Solution picture: a tile marked 18 cm by 12 cm.
   Answer: 132 (long side 36 ÷ 2 = 18, short side 36 ÷ 3 = 12, height 12 + 18 = 30, 36 + 30 + 36 + 30).
   Options: 132, 66, 300, 30, 108.
   Trap: 66 (missed-case: adds one long and one short side only); 300 (inner-sides-counted: five whole
   tiles of 60); 30 (stopped-early: gives the height); 108 (missed-case: leaves the lying row out of the
   height, 36 + 18 twice).
   Given: solver `rects`, `{"ask": "perimeter", "of": "whole"}`, givens none.

## Mistakes
- inner-sides-counted: adds the whole perimeters of the joined shapes, or shares the outer perimeter among them, as if no side lay inside.
- area-for-perimeter: finds how many small squares cover the shape, not how long its edge is.
- missed-case: leaves out a side of the edge, the two sides across from the marked ones, or a road of the way.
- first-found-not-best: takes the way it sees first, or the one with the fewest roads, not the shortest.
- stopped-early: gives one side, the height, one square or the known roads, a step before the answer.
- units-mixed: works with 1 km or 2 m as 1 or 2 beside metres or centimetres.
- wrong-operation: adds a known side to the perimeter, or doubles where it should halve.
- number-from-text: gives a length the picture or the statement names.

## Ways
- draw: draws the joined shapes and goes over the edge with a thick line; what is not thick is inside. The goal for every joined shape.
- point: runs a finger once round the edge from one corner and says each side.
- count-in-order: counts the sides on the edge in one direction, the top, the right, the bottom, the left, then multiplies or adds.
- work-backwards: takes the known sides or roads from the whole and halves or shares what is left. The goal for a missing side or road.

## How to explain
Imagine an ant that walks along the edge of the shape. It never goes along a line inside. Put your finger
on one corner, walk with the ant until you are back, and count the sides you pass. When two shapes are
pushed together, the sides that touch are hidden from the ant, one from each shape. So do not add whole
perimeters: look at the new shape and find its own sides. If you know the way all round and want one side,
count how many sides the ant passes, then share. If one number is in metres and the others in
centimetres, change it first.

## Pictures
- `rects` draws joined squares and rectangles, not to scale, with the outer edge bold. At most 6 parts.
  Every square is `square`; equal rectangles have one `twin` and one `fill`, three of them or more, since
  the picture then writes "All 5 rectangles are identical". Two equal rectangles have no `twin`: the
  statement says they are equal, and every row and column has its mark, or the marks do not fix the edge. A length is a mark, an inside perimeter "P = 24 cm": the
  statement then says what P is. The marks show no more than the task needs, never a side that must be
  found first. No `area`, no `overlap`, no `folds`.
- `plane` draws one rectangle or one shape with steps, 4 to 8 corners, sides across and up and down, with
  the known sides marked and "?" on the one side asked. No letters, angle marks or text inside.
- `map` draws 3 to 6 places and their roads, each marked in metres, with the way highlighted when a road is
  missing. No arrows and no sea. Every road is a straight line and not to scale, so two roads may be shorter than the one
  line beside them: the statement never says "straight" or "direct".
- About one task in four has no picture: a row of squares, a ribbon round a picture, a garden bed. The
  statement gives every length; the hidden scene is the `rects` or `plane` of the story.
- A change of units stands in the statement: the picture keeps to one unit.
- The solution's picture is the same scene with the found sides marked.
- Nothing is read off: the words name every marked length and never the sum.

## Questions
- `outline` (rects): the perimeter of the figure the parts make together; question members none; givens
  none; reads the parts, their squares and twins and every mark or part's `perimeter`; a figure with no
  `frame`, whose parts touch along their sides; answers `{number}`. Refused: a "?" in the picture, a number
  the answer does not need. Marks that do not fix the edge have no proof.
- `value` (rects): the number behind the one "?" of the picture, here the `perimeter` of a part, the
  `whole` perimeter or the length of a mark; question members none; givens none; reads the parts and the
  numbers shown; answers `{number}`. Refused: no "?".
- `perimeter` (rects): of a part by its name or index, or of `"whole"`, the frame the parts fill; question
  members `{"of"}`; givens none; answers `{number}`. Refused as for `outline`.
- `perimeter` (plane): the way round a figure with marked sides; question members `{"shape"?}`; givens none;
  answers `{number}`. Refused: marks that do not fix it, two units, angle marks, letters. Only for a shape with
  steps where two of its sides are enough.
- `side-length` (plane): the side marked "?"; question members `{"shape"?}`; givens none, or
  `{"perimeter": 200}`, a whole number to 1000 in the picture's unit: "a ribbon of 2 metres goes once round a
  picture 60 centimetres wide" has "60 cm" on the top side, "?" on the right side and the answer 40; answers
  `{number}`. Refused: a side the marks and the perimeter do not fix, or that is no whole number.
- `road-length` (map): the road marked "?" of the highlighted way, or of `through`, a list of places;
  question members `{"through"?, "total"}`, the whole way in the unit of the roads, 1000 for 1 km; givens
  none; answers `{number}`. Refused: another road of the way with no length, two units.
- `shortest-length` (map): the length of the shortest way; question members `{"from", "to"}`, places by
  their ids; givens none; reads every road; answers `{number}`. Roads H–A 270 m, A–T 310 m, H–B 180 m,
  B–T 390 m and A–B 60 m give 550 from H to T, by B and A. Refused: a road with no length, two units, over 12 ways.
- Every kind here draws and says its picture in English and in Russian, «Периметр фигуры: 48 см», «Все 5
  прямоугольников одинаковы.». P stays the letter P in both, "P = 24 см": so both statements call it P.

## Not allowed
- a perimeter or a road above 1000, or a side that is no whole number;
- an area asked, "how many squares inside": that is area's;
- posts, lamps, trees, cuts of a log or a ribbon, pieces laid end to end by their gaps: that is posts and gaps';
- more than one change of units, or one other than metres and centimetres, kilometres and metres;
- a formula, "2 × (a + b)" or a letter for a side; P only as the name of a perimeter the picture shows;
- a statement that tells the learner to leave the sides inside out, above difficulty 1;
- the question back from a perimeter to a square, `value`, before difficulty 3;
- a ruler, a perimeter counted on squared paper, or a rectangle with every side marked: grade 2's;
- shapes that touch at a corner alone, a hole in the middle, or a part whose place the picture leaves in doubt;
- two ways of the same shortest length.
