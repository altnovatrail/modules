---
id: number-puzzles
title: Number figures
prerequisites: [digits]
kinds: [magic, pyramid]
picture: 90
solver: [magic, pyramid]
questions: [slot, brick]
read_off: []
answer: number
limits: {wall-rows: 4}
---

## Idea
In a number figure some places lie on two lines or more: the middle of a cross, the corner of a
triangle, the middle brick of a wall. Such a place is counted once for every line it lies on. The cards
1, 2, 3, 4 and 5 make 15 together; lay them as a cross whose row and column both make 8, and the two
lines make 16: the 1 too many is the middle, counted twice, so the middle is 1. In a triangle the
three sides hold every corner twice; in a wheel of three lines the middle stands in all three, so it is
counted two times too many. In a wall of three rows the top is the two outer bricks of the bottom and the
middle one twice. The olympiad step is this: compare what the lines make together with what the
places make together, and the difference tells the shared place. The other steps are to start from the
line with one empty place, and to try the few cards left on every line at once. Small walls,
tables of sums and squares filled line by line stay in grade 2; here the shared place comes first. A row of
shapes that stand for numbers, and three things weighed in pairs, are shape-sums; a digit under a letter
is missing-digits; darts and their totals belong to coins.

## The learner can
- find the sum all lines share from a full line, in hundreds too, and fill a line with one empty place;
- find the middle of a cross or a wheel, or the last corner of a triangle, from the sum of the cards and
  the sum of the lines;
- place the cards that are left so that every line is right, and see that a card is used once;
- fill a magic square from its full line, one line after another;
- fill a wall of three or four rows upwards and downwards, up to 1000, and see that a middle brick
  counts twice;
- find a number in a ring where each box is the sum of the two circles beside it, going round, or from
  the boxes across from each other.

## Harder
- a figure with one full line (1) → two lines to fill one after another (2) → the shared sum told and
  only the cards given (3) → the middle or the corner from all the cards (3 to 5)
- cross of 5 places (2, 3) → wheel of 3 or 4 lines (4) → cross of 9 places (4) → triangle of 4 a
  side, star of 5 points (4, 5)
- wall from the bottom up (1, 2) → a brick below by taking away (2, 3) → the middle brick of the bottom
  row from the top and the two outer ones (3, 4) → the same in four rows (5)
- a wall of times, its bricks products of the times tables (3)
- a ring with one circle given, going round (2) → two circles found on the way (3) → no circle given,
  the fourth box asked (4)
- magic square with a line full (2) → the nine cards told and the middle asked (4)
- scenes: bare figures, lanterns on a star, flower beds on a path, drums stacked in a wall, tables round a
  square yard, boats at a round pier, beads on a wheel

## Examples
1. **Difficulty 1.** "Each side of the triangle adds up to the same number. Which number goes in the
   circle with the question mark?"
   Picture: magic — shape triangle, `perSide` 3, clockwise from the top: 45, 30, 25, ?, 35, empty; no
   sums. Solution picture: the bottom middle 40, the left middle 20.
   Answer: 40 (the right side is 45 + 30 + 25 = 100; 100 − 25 − 35). Options: 20, 30, 40, 60, 75.
   Trap: 20 (wrong-part: fills the other empty circle); 60 (stopped-early: adds the two corners and
   stops); 75 (stopped-early: takes only one corner from 100); 30 (number-from-text: copies the circle
   across).
   Given: `{"ask": "slot"}`, no givens; number options.
2. **Difficulty 2.** "Each brick holds the sum of the two bricks under it. Which number goes on top?"
   Picture: pyramid — `rule` "sum", `showRule` true; rows from the top: [?], [empty, 240], [95, empty,
   130]. Solution picture: 445; 205, 240; 95, 110, 130.
   Answer: 445 (240 − 130 = 110, 95 + 110 = 205, 205 + 240). Options: 110, 205, 335, 345, 445.
   Trap: 110 (stopped-early: gives the brick in the bottom row); 205 (stopped-early: gives a brick of the
   middle row); 335 (shared-once: adds 95, 110 and 130, with the middle brick once); 345 (missed-carry:
   loses the hundred of 95 + 110).
   Given: `{"ask": "brick"}`, no givens; number options.
3. **Difficulty 3.** "Put each card in one empty box. The row and the column both add up to 20. Which
   card goes in the box with the question mark?"
   Picture: magic — shape cross, `arm` 1, the middle ?, the other four empty; `pool` 2, 4, 6, 8, 10.
   Solution picture: row 2, 10, 8; column 4, 10, 6.
   Answer: 10 (the cards make 30, the two lines 40; the middle is counted twice). Options: 2, 4, 6, 8,
   10.
   Trap: 2 (half-checked: 8 and 10 finish one line, 4 and 6 do not finish the other); 4 (half-checked: 6
   and 10 finish one line only); 6 (ignored-condition: needs the 6 again in the other line); 8
   (ignored-condition: needs the 8 again in the other line).
   Given: `{"ask": "slot"}`, givens `{"sum": 20}`; number options.
4. **Difficulty 4.** "Each box is the sum of the two circles beside it. The numbers in the circles are
   lost. Which number goes in the box with the question mark?"
   Picture: magic — shape square, `perSide` 3, `rule` "neighbours", clockwise from the top left corner:
   empty, 130, empty, 90, empty, 110, empty, ?. Solution picture: the same with the circles 70, 60, 30, 80
   as one way, and the box 150.
   Answer: 150 (the top and the bottom box hold all four circles, 130 + 110 = 240; so do the left and
   the right box, 240 − 90). Options: 40, 70, 90, 150, 240.
   Trap: 70 (wrong-part: puts 90 and 110 across from each other, 200 − 130); 90 (number-from-text:
   copies the box across); 240 (stopped-early: gives what all four circles make); 40 (stopped-early: gives
   how much more 130 is than 90).
   Given: `{"ask": "slot"}`, no givens; number options.
5. **Difficulty 5.** "Put each card in one empty circle. Each side of the triangle adds up to 24. Which
   number goes in the corner with the question mark?"
   Picture: magic — shape triangle, `perSide` 4, the top 6, the bottom right 8, the bottom left ?, the six
   places between empty; `pool` 2, 3, 4, 5, 7, 9, 10. Solution picture, clockwise from the top: 6, 3, 7,
   8, 2, 10, 4, 5, 9.
   Answer: 4 (the three sides make 72; the cards and the corners shown make 54; the 18 too many are
   the corners, counted twice, 18 − 6 − 8). Options: 2, 4, 7, 10, 18.
   Trap: 18 (stopped-early: gives the three corners together); 10 (ignored-condition: 24 − 6 − 8 leaves out
   the places between the corners); 7 (half-checked: the bottom and the left side can be made, the right
   side cannot); 2 (half-checked: the right and the bottom side can be made, the left side cannot).
   Given: `{"ask": "slot"}`, givens `{"sum": 24}`; number options.

## Mistakes
- shared-once: counts the place two lines share once only, as 95 + 110 + 130 for the top of a wall.
- half-checked: makes one line right and does not look at the other line through the same place.
- ignored-condition: uses a card twice, or leaves out the places of a line that are still empty.
- stopped-early: gives the shared sum, a brick on the way or the corners together instead of the place asked.
- wrong-part: finds the number of another empty place, or pairs boxes that are not across from each other.
- number-from-text: copies a number the figure shows, such as the box across or the sum of a line.
- missed-carry: loses a ten or a hundred: 95 + 110 as 105.

## Ways
- middle-first: adds the lines, adds the cards, and takes one from the other: what is too many is the shared place. The goal for crosses, wheels and the corners of a triangle.
- try: puts a card in the shared place and checks every line through it. Good for the last few cards.
- list-in-order: writes the pairs of cards that finish a line, the smallest first. Good for stars and wheels.
- mark-off: crosses out each card as it is placed. Good for every figure with cards.
- work-backwards: starts from the sum of a line or the top brick and takes away what is known. Good for a wall and for a full line.

## How to explain
Look for the place that two lines share, and draw a ring round it. Add up all the cards: every card is
in the figure once. Now add up the lines: the shared place is in there more than once. So the lines make
more than the cards, and what they make too much comes from the shared place alone. Put that number in
first. Then take each line, see what it still needs, and find two cards that make it. Cross out a card
when you have used it. In a wall, go up by adding and down by taking away.

## Pictures
- magic: triangle of `perSide` 3 or 4, no `centre`; square of `perSide` 3 or 4; star of 5 points; wheel of
  2 to 4 `lines`, `perArm` 1; cross of `arm` 1 or 2; grid of 3 × 3 with `diagonals`. `slots` hold
  numbers, empty places and one {"ask": true}. `sums` tags where the lines differ; where they are equal
  the statement gives the sum, or a full line shows it.
- `pool` shows the cards still to place, all different, at most 9; the solver finds the shared place even
  where the other places can be filled in several ways. The cards stand in order, so their place tells
  nothing. A figure with no cards and a sum above 100 shows a full line and leaves at most four places
  empty, or the solver's search grows too long.
- magic with `rule` "neighbours", the ring: a square, or a triangle, of `perSide` 3, four or three circles at the
  corners and a box in the middle of each side; no `sums`, no `pool`. The statement says that each box is the
  sum of the two circles beside it, and so do the picture's words.
- pyramid: 3 or 4 rows, `rule` "sum", `showRule` at difficulty 1 and 2; "product" at most twice, with
  products of the times tables, only one empty brick in the bottom row and no 0. A wall of sums leaves at
  most two bottom bricks empty, the asked one among them, and only one where the top passes 600.
- 19 of the 21 tasks show the figure. The other two tell a cross or a wheel in words with its cards ("The
  middle bed belongs to both paths"); the hidden scene is that figure.
- Never in the statement: a shared place marked or coloured, a sum the child has to find, an arrow, or
  the total of the cards. The picture's words name the numbers, the empty places and the cards.
- The solution's picture is the figure filled in, the shared place filled with a colour, as
  `{"value": 10, "fill": "yellow"}`.
- No read-off question.

## Questions
- `slot` (magic): the number of the asked place, every line adding up to its sum and every card used once; no members; givens `{"sum": n}` when the statement tells the sum of the lines, none when tags or a full line show it; reads the places, the tags and the cards; the answer {number}; not proved when the asked place can hold two numbers. With cards and no sum given, the lines only have to be equal. A place shows a number to 999. In a ring it asks a circle or a box, with no givens, as the next line says.
- `brick` (pyramid): the number of the asked brick, each brick the sum, or with the rule product the product, of the two under it; no members, no givens; reads every row; the answer {number}; not proved when two numbers fit.
- `slot` with the scene's member `"rule": "neighbours"` (magic): the ring; without the member the lines add up as above. It is for the shapes triangle and square with `perSide` 3, whose slots go round the outline from the top, or the top left, corner, a corner and the middle of a side in turn. The number in the middle of a side is the sum of the two corners beside it, the ring closing: the last slot's neighbours are the one before it and the first. Corners are drawn as circles and middles as boxes whatever `slot` says. The numbers are whole, from 0 to 1000. Refused: `sums`, `pool`, a `centre`, another shape or `perSide`, `sum` in the givens, and an empty or asked circle beside no box that shows a number. Proved when every filling gives the asked place one number, though the circles may have many; not proved when it can hold two. Examples: square [null, 130, null, 90, null, 110, null, {"ask": true}] gives 150; triangle [35, 80, null, 105, null, {"ask": true}] gives 95; the same square with the first corner asked, not the last box, is not proved.

## Not allowed
- a number above 1000, a wall of more than four rows, a cross of arm 3, a star of 6 points, a grid of more than 3 × 3;
- "each number is the sum of its two neighbours" all the way round a ring: only zeros keep that rule. The boxes are sums, the circles are not;
- a triangle of three boxes with no circle given: three things in pairs are shape-sums;
- a figure whose cards 1 to 9 make the well-known square and that asks for nothing but its middle 5: take other cards;
- darts, hoops and the totals they cannot make: they are coins;
- letters or shapes in the places, and each number once in every row: missing-digits, shape-sums and rows-and-columns;
- a task whose asked place can hold two numbers, or whose statement says that the middle is counted twice.
