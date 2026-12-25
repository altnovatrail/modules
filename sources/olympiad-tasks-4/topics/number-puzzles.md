---
id: number-puzzles
title: Number figures
prerequisites: [digits]
kinds: [magic, pyramid]
picture: 90
solver: [magic, pyramid]
questions: [slot, brick, line-sum, largest-sum]
read_off: []
answer: number
limits: {wall-rows: 4, "asks:line-sum": {most: 0, until: 1}, "asks:largest-sum": {most: 0, until: 2}}
told:
  - {says: "cards make \\d+", until: 1}
---

## Idea
Numbers stand in a figure whose lines share places, and every line has its sum. Grade 3 finds the
middle of a small cross and fills walls and rings; here the whole figure is weighed at once: the sum of
ALL its numbers against the sums of ALL its lines. The cards 1 to 9 in a cross with arms of two make 45;
if the row and the column make 25 each, the lines make 50, and the 5 too many is the middle, which was
counted twice. The lines need not have equal sums: a row of 24 and a column of 28 make 52, so the middle is
7. In a wheel of three lines the middle is counted three times, two times too many; in a triangle the
three corners are counted twice. In a star of six points every circle lies on two lines, so the six lines
together make twice the cards, and one line is found with no card placed: 1 to 12 make 78, the lines 156,
one line 26. The olympiad step turns the same sum round: the larger the numbers in the shared
places, the larger the sum of a line, but it must share out equally and the other cards must
still fit. A wall of bricks goes on with numbers to 10 000 and a hole low down, reached from the top by
taking away. A square of rows, columns and diagonals is rows-and-columns; a shape that stands for a number
is shape-sums; a digit under a letter is missing-digits; darts are coins.

## The learner can
- add all the cards, by pairs that make a round number, and all the lines, and say what is too many;
- find the shared place from that: in a cross of 9 or 13 places, in a wheel, or the last corner of a triangle
  or a square;
- do it where the lines have different sums, and where the cards are whole tens or hundreds;
- find what each line adds up to from the cards alone, when every place lies on two lines or when the
  shared place is told;
- find the largest or the smallest sum the lines can have, and check that the cards left fit;
- fill a star of 5 or 6 points when some numbers and the sum are told;
- go down a wall of three or four rows by taking away, and find a circle or a box of a ring, to 10 000.

## Harder
- the sum of the cards told (1) → the child adds the cards (2 to 5)
- the shared place asked, both lines with one sum (1, 2) → lines with different sums (2, 3) → the middle told
  and the sum of a line asked (2, 3) → the sum asked in a star, nothing told (4) → the largest or the
  smallest sum, first where the largest cards fit at once (3, 4), then where they do not (5)
- cross of 9 places (1 to 3) → wheel of 3 or 4 lines (2, 3) → cross of 13 or wheel of 13 with four or five
  numbers shown (3, 4) → triangle or square of 4 a side, triangle of 5 a side (3, 4) → star of 6 (3 to 5)
- wall: one way down from the top in three rows (1, 2) → in four rows, five or six bricks on the way (3, 4)
- a ring of boxes to 10 000: one circle told, two steps round (2) → no circle told, the fourth box asked (3)
- a wall of times with a number of one digit in it, the top at most 10 000 (3), at most one in the topic
- cards in steps: 3, 6, 9 … 27; 50, 100 … 450; five numbers with a gap among them (2 to 5)
- a spread of the 21: 8 crosses and wheels, 4 triangles and squares, 3 stars, 4 walls, 2 rings
- stories: stops of two bus lines, lamps on a wheel, boats at round piers, players on the lines of a yard, tins
  stacked in a wall, seats of a round swing, flower pots on a star

## Examples
1. **Difficulty 1.** "Nine children stand in a row and a column that cross. Each child holds one of the nine
   cards. All the cards make 135 together. The row makes 72, and so does the column. Which card does the child
   at the question mark hold?"
   Picture: magic — shape cross, `arm` 2, the middle ?, the other eight empty; `pool` 3, 6, 9, 12, 15,
   18, 21, 24, 27. Solution picture: the row 27, 21, 9, 12, 3; the column 24, 18, 9, 15, 6.
   Answer: 9 (the two lines make 72 + 72 = 144; the cards make 135; 144 − 135, the middle counted twice).
   Options: 6, 9, 12, 15, 63.
   Trap: 6 (half-checked: 27, 24, 12 and 3 finish the row, the four cards left do not finish the column);
   12 (half-checked: 27, 24, 6 and 3 finish the row, the column makes 75); 15 (number-from-text: takes the
   card in the middle of the row of cards); 63 (stopped-early: takes one line from the cards, 135 − 72, and
   stops).
   Given: `{"ask": "slot"}`, givens `{"sum": 72}`; number options.
2. **Difficulty 2.** "A number wall has three rows. Two bricks side by side add up to the number on the brick
   that rests on them. Which number belongs on the brick with the question mark?"
   Picture: pyramid — `rule` "sum", `showRule` true; rows from the top: [7200], [empty, 3900], [1450,
   empty, ?]. Solution picture: 7200; 3300, 3900; 1450, 1850, 2050.
   Answer: 2050 (7200 − 3900 = 3300, 3300 − 1450 = 1850, 3900 − 1850). Options: 1850, 2050, 2150, 2450,
   3300.
   Trap: 1850 (stopped-early: gives the brick beside it, found on the way); 3300 (stopped-early: gives the
   brick of the middle row); 2150 (missed-carry: forgets the hundred taken in 3900 − 1850); 2450 (wrong-part:
   takes 1450 from 3900, though 3900 does not rest on it).
   Given: `{"ask": "brick"}`, no givens; number options.
3. **Difficulty 3.** "Two bus lines have five stops each, and they share one stop. The nine stops sold 100, 200,
   300 and so on up to 900 tickets. The five stops of one line sold 2700 tickets in all. The five stops of the
   other sold 2600. How many tickets did the shared stop sell?"
   No picture. Hidden scene: magic — shape cross, `arm` 2, the middle ?, the other eight empty; `sums` 2700,
   2600; `pool` 100, 200, 300, 400, 500, 600, 700, 800, 900. Solution picture: the row 900, 700, 800, 200,
   100; the column 600, 500, 800, 400, 300.
   Answer: 800 (the nine stops sold 4500; the lines make 2700 + 2600 = 5300; 5300 − 4500, the stop counted
   twice). Options: 200, 700, 800, 900, 1800.
   Trap: 700 (half-checked: 900, 800, 200 and 100 finish the first line, the second makes 2500); 900
   (half-checked: 800, 700, 200 and 100 finish the first line, the second makes 2700); 200 (missed-carry: adds
   the lines as 4300 and takes that from 4500); 1800 (stopped-early: gives the four stops that are not on the
   first line).
   Given: `{"ask": "slot"}`, no givens; number options.
4. **Difficulty 4.** "Put the twelve cards in the twelve circles of the star. Each straight line has four
   circles. All six lines add up to the same number. What does each line add up to?"
   Picture: magic — shape star, `points` 6, all twelve places empty; `pool` 2, 3, 4 … 13. Solution
   picture: the star filled.
   Answer: 30 (the cards make 90; every circle lies on two lines, so the six lines make 2 × 90 = 180; 180 ÷ 6).
   Options: 15, 30, 46, 90, 180.
   Trap: 15 (shared-once: shares 90 by the six lines, each circle counted once); 46 (one-clue-only: fills one
   line with the four largest cards and forgets the other five); 90 (stopped-early: adds the cards and stops);
   180 (stopped-early: gives the six lines together).
   Given: `{"ask": "line-sum"}`, no givens; number options.
5. **Difficulty 5.** "Put the six cards in the six circles. All three sides of the triangle must add up to the
   same number. What is the largest number that each side can add up to?"
   Picture: magic — shape triangle, `perSide` 3, all six places empty; `pool` 2, 3, 4, 5, 6, 8. Solution
   picture, clockwise from the top: 8, 2, 5, 6, 4, 3.
   Answer: 15 (the cards make 28 and the corners count twice; corners 8, 6 and 5 give 47, which three sides
   cannot share; 18 gives 46, no; 17, as 8, 5 and 4, gives 45, 15 a side). Options: 13, 15, 16, 17, 19.
   Trap: 19 (one-clue-only: puts the three largest cards on one side); 16 (ignored-condition: with 8, 6 and 5
   in the corners the third side needs the 5 again); 13 (stopped-early: finds a sum that works and does not
   look for a larger one); 17 (stopped-early: gives the three corners together).
   Given: `{"ask": "largest-sum", "which": "most"}`, no givens; number options.

## Mistakes
- shared-once: counts a place on two lines once only: shares the sum of the cards by the lines, or takes one line from the cards as if the other did not hold the middle.
- half-checked: makes one line right with the card it chose and does not finish the other lines with the cards left.
- one-clue-only: fills one line as it likes, with the largest cards, and never asks what the others need.
- ignored-condition: uses a card twice, or leaves one out, so that the last line comes out.
- stopped-early: gives the cards together, the lines together, one line's rest, a brick on the way or a first sum that works.
- wrong-part: finds the number of another empty place, or takes a brick from one that does not rest on it.
- number-from-text: copies a card or a number the figure shows, such as the middle card of the row below.
- missed-carry: loses a hundred or a thousand: 2700 + 2600 as 4300, 3900 − 1850 as 2150.

## Ways
- all-against-lines: adds all the numbers once and all the lines, and reads the shared places off the difference. The goal for crosses, wheels, triangles and stars.
- middle-first: puts the shared place in first and then finds the rest of each line. Good once the difference is known.
- work-backwards: starts from the top brick, or from the sum of a line, and takes away what is known. The goal for a wall with a hole low down.
- list-in-order: writes the sums that can be shared out equally, the largest first, and tries each. The goal for the largest sum.
- try: fills the lines with the cards left, to see that the sum found can really be made.
- mark-off: crosses out each card as it is placed. Good for every figure with cards.

## How to explain
Do not begin by trying cards. Add up all the cards first: that is everything in the figure, each number once.
Then add up the lines. Is it more? Look for the reason: some places lie on two lines, or on three, and were
counted each time. What is too many belongs to those places alone. In a star every place lies on two lines,
so the lines make the cards twice over. When you look for the largest sum, put large cards where they count
twice, and ask whether the whole can be shared out equally. Then place the other cards and cross each one out,
to be sure that it works.

## Pictures
- magic: cross of `arm` 1 to 3 (5, 9, 13 places); wheel of 2 to 4 `lines`, `perArm` 1 or 2; triangle of
  `perSide` 3 to 5, no `centre`; square of `perSide` 3 or 4; star of 5 or 6 points. `slots` hold numbers,
  empty places and at most one {"ask": true}. `sums` tags where the lines differ, never on a star; where
  they are equal the statement gives the sum.
- `pool` shows the cards, in order, all different, at most 12. A cross of 9 or a wheel of 9 is proved with every
  place empty. A cross or a wheel of 13 has one card too many for that and its search grows too long: show at
  least four numbers at the ends of the arms, so that nine cards are left.
- A star of 6 with twelve cards is the widest picture; a task may write it with cards 2 to 13, not with
  numbers of three digits. In every other figure a place shows a number to 10 000.
- magic with `rule` "neighbours", the ring: a triangle or a square of `perSide` 3, circles at the corners, a box
  in the middle of each side that is the sum of its two circles; no `sums`, no `pool`.
- pyramid: 3 or 4 rows, `rule` "sum", `showRule` at difficulties 1 and 2. At most two bottom bricks are open that
  the numbers shown do not fix one after another.
- 19 of the 21 tasks of the pool show the figure. The other two tell a cross or a wheel in words with its cards;
  the hidden scene is that figure.
- Never in the statement: the shared place marked or coloured, how many lines a circle lies on, the total of the
  cards but at difficulty 1. The solution's picture is the figure filled in, the shared places in a colour.
- No read-off question.

## Questions
- `slot` (magic): the number of the one asked place, every line adding up to its sum and every card used once; no members; givens `{"sum": n}` when the statement tells one sum for all lines, none when `sums` or a full line shows it; reads the places, the tags and the cards; the answer {number}; not proved when two numbers fit. In a ring of `rule` "neighbours" it asks a circle or a box, with no givens. Refused: no known sum and no cards.
- `brick` (pyramid): the number of the asked brick, each brick the sum, or with the rule product the product, of the two under it; no members, no givens; reads every row; the answer {number}; not proved when two numbers fit.
- lacks question `line-sum` (magic): what each line adds up to, all lines having one sum that nothing tells. No members, no givens. It reads the places and the cards. With `pool`, as many cards as open places, all numbers: every way to put them in so that all lines are equal gives the same sum, and that is the answer. With no `pool`: the lines as equations with one unknown sum give it one whole number, and some filling with whole numbers from 0 to 10 000 exists. The answer {number}; where fillings have different sums those are the candidates; where none exists there is no answer. Up to 12 open places where every place lies on the same number of lines, as in both stars: there the sum follows from the total of the cards and one filling is enough; else up to 9 open places, every filling tried. Refused: `sums`, `rule` "neighbours", an {"ask": true} in a place, a line of numbers alone, other counts of cards than of open places. Examples: star of 6 points, all empty, cards 2 to 13: 30. Wheel of 3 `lines`, `perArm` 1, the middle 4, cards 1, 2, 3, 5, 6, 7: 12.
- lacks question `largest-sum` (magic): the largest or the smallest sum that all the lines can have together. Member `{"which": "most"}` or `{"which": "least"}`; no givens. It reads the places and the cards; `pool` is needed, with as many cards as open places, at most 9; every way to make all lines equal is found. The answer {number}; no answer where there is none. Refused as `line-sum` is. Examples: triangle of `perSide` 3, all empty, cards 2, 3, 4, 5, 6, 8: most 15, least 13. Cross of `arm` 2, all empty, cards 1 to 9: most 27, least 23.
- lacks range (magic): on a narrow sheet a `pool` of more than 9 cards stands in two rows, as long cards do already; now twelve cards in one row make the star's picture so wide that its numbers shrink.
- The solver of `slot` does not read the total of the cards that a statement of difficulty 1 tells: the writer adds it up.

## Not allowed
- numbers above 10 000, a wall of more than four rows, more than 13 places;
- a cross of 5 places with one sum and its middle asked, a wall filled upwards, a line with one gap beside a full
  line and nothing more: they are grade 3's;
- the cards 1 to 9 in a cross with both sums 25, or 1 to 12 in a star with its sum asked: they stand in many books;
- a triangle of three boxes with no circle given: three things in pairs are shape-sums;
- a square of rows and columns, with or without diagonals: rows-and-columns;
- "how many ways can it be filled", darts and hoops, letters or shapes in the places: enumeration, coins,
  missing-digits and shape-sums;
- a statement that says the middle is counted twice;
- at difficulty 5, a largest sum that comes out with the largest cards in the shared places;
- a task whose asked place can hold two numbers.
