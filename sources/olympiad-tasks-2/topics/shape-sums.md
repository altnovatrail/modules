---
id: shape-sums
title: Shapes stand for numbers
prerequisites: [balance, digits]
kinds: [shapes, balance]
picture: 90
solver: [shapes, balance]
questions: [value, row-value, how-many]
read_off: []
answer: number
limits: {shape-kinds: 4, shape-rows: 5, balances: 2}
---

## Idea
Rows of coloured shapes with plus and minus signs and a total, like
"▲ + ▲ + ▲ = 30": the same shape always stands for the same number. Grade 2
works with numbers up to 100, with minus as well as plus, with up to four kinds
of shape over up to four rows, and with shapes on a balance. The learner finds
what a shape is worth, uses it in the next row, takes the same shape off both
sides of "=", swaps a shape for the row it equals, and adds up a row of shapes
once each is known. The olympiad steps are starting from the row that holds
one kind of shape, seeing each row as a level balance, and halving or sharing a
total into equal parts by adding, never by times tables.

## The learner can
- find a shape that appears two, three or four times from its total, by
  sharing it into equal parts or by trying: ▲ + ▲ + ▲ = 30, so ▲ is 10;
- start from the row with one kind of shape, write its number on every copy,
  then read the next row;
- take a known number away from a total to find the shape left: ● is 8, and
  ■ − ● = 9, so ■ is 17;
- take the same shape off both sides of "=": ★ + ★ + 12 = ★ + 40 leaves
  ★ + 12 = 40;
- swap a shape for the row it equals: if ● is ▲ + ▲, then ● + ▲ is three
  triangles;
- add up a row of shapes once every shape has its number;
- read a level balance of shapes as a row: a square weighs as much as two
  triangles, so ■ = ▲ + ▲, and count how many small shapes balance big ones.

## Harder
- one row → two rows → three or four rows
- one kind of shape → two kinds → three → four, each found from the one before
- a shape twice → three times → four times
- plus only → a row with minus → a shape on both sides of "="
- the rows in the order they are used → the row to start from placed last
- totals up to 20 → up to 50 → up to 100
- the shape asked → a row of shapes asked ("■ + ▲ = ?")
- rows of shapes → shapes on one balance → on two balances, swapped through

## Examples
1. **Difficulty 1.** "The same shape always stands for the same number. Which
   number is the triangle?"
   Picture: shapes — row 1: red triangle + red triangle + red triangle = 30;
   row 2: red triangle = ?.
   Answer: 10. Options: 10, 15, 27, 30, 33.
   Trap: 30 (number-from-text: gave the total); 15 (missed-case: shared 30
   between two triangles, not three); 27 (wrong-operation: took 3 from 30).
   Given: `{"ask": "value"}`, no givens; number options.
2. **Difficulty 2.** "The same shape always stands for the same number. Which
   number is the square?"
   Picture: shapes — row 1: blue circle + blue circle = 16; row 2: green square
   − blue circle = 9; row 3: green square = ?.
   Answer: 17. Options: 1, 8, 9, 17, 25.
   Trap: 8 (stopped-early: gave the circle); 1 (wrong-operation: took 8 from 9
   where the square is 9 more than the circle).
   Given: `{"ask": "value"}`, no givens; number options.
3. **Difficulty 3.** "The same shape always stands for the same number. Which
   number is the star?"
   Picture: shapes — row 1: yellow star + yellow star + 12 = yellow star + 40;
   row 2: yellow star = ?.
   Answer: 28. Options: 14, 26, 28, 40, 52.
   Trap: 14 (missed-case: forgot the star on the right side and halved 28); 52
   (wrong-operation: added 12 and 40).
   Given: `{"ask": "value"}`, no givens; number options.
4. **Difficulty 4.** "How many circles weigh as much as 2 squares?"
   Picture: balance — balance 1, level: a green square on the left, 2 red
   triangles on the right; balance 2, level: a red triangle on the left, 3 blue
   circles on the right.
   Answer: 12. Options: 5, 6, 7, 10, 12.
   Trap: 6 (stopped-early: swapped one square and stopped); 5
   (wrong-operation: added the 2 triangles and the 3 circles).
   Given: `{"ask": "how-many", "of": {"shape": "circle", "color": "blue"},
   "balance": [{"shape": "square", "color": "green"}, {"shape": "square",
   "color": "green"}]}`, no givens; number options.
5. **Difficulty 5.** "The same shape always stands for the same number. What
   do the square and the triangle make together?"
   Picture: shapes — row 1: red triangle + red triangle = blue circle; row 2:
   blue circle + red triangle = 36; row 3: green square − blue circle = 5;
   row 4: green square + red triangle = ?. Facts: the triangle is 12, the
   circle 24, the square 29.
   Answer: 41. Options: 12, 29, 36, 41, 53.
   Trap: 29 (answered-other-question: gave the square alone); 53
   (answered-other-question: used the circle's number for the triangle's);
   36 (number-from-text: gave the total of row 2).
   Given: `{"ask": "row-value"}`, no givens; number options.

## Mistakes
- number-from-text: gives a total or a number of a row as the answer.
- wrong-operation: adds two totals, takes one total from another where the rows do not differ by just one shape, or takes away where the row adds.
- stopped-early: gives the first shape found, or the count for one big shape, not the one asked.
- missed-case: leaves out one of the same shapes when sharing a total or taking a shape off both sides.
- counted-items-not-values: counts a shape as 1, or reads "two triangles" as the number 2.
- answered-other-question: gives another shape's number than the one asked, or uses one shape's number for another.
- off-by-one: misses or adds one when sharing a total into equal parts, as 13 for half of 28.
- misread-balance: reads a level balance of shapes as tipped, or the higher pan as the heavier.
- missed-carry: loses a ten when adding the numbers of a row, as 12 + 29 = 31.

## Ways
- try: tries a number for the shape, adds it as many times as the shape appears, and checks the total. Good for a shape two, three or four times.
- chain: finds the shape of the row with one kind first, writes its number on every copy of it, then reads the next row. The goal for three and four rows.
- swap: makes an easier row that is just as true: crosses out the same shape on both sides of "=", as on a level balance, or puts two triangles in place of the circle they make. The goal for a shape on both sides or a shape as a total.
- split-tens-ones: shares a total by its tens and ones, 30 into three is 10 each, 28 into two is 10 + 4 each. Good for totals above 20.
- draw: draws each shape as tens sticks and ones dots and counts them. Good for checking.

## How to explain
Think of each row as a level balance: what stands before "=" weighs as much as
what stands after it. Three triangles make 30, so share 30 into three equal
parts: 10, 10 and 10. Write 10 inside every triangle you see, then read the
next row with numbers. When the same star is on both sides, take one star off
each side: the balance stays level, and the row left is easier. When a circle
is two triangles, you may put two triangles where the circle was.

## Pictures
- shapes draws most statement pictures: `rows` (1 to 5, the asked row among
  them), each with `items` of at most 10: pieces `{shape, color}`, ops
  `{"op": "+"}`, `{"op": "-"}` and `{"op": "="}`, numbers `{"number": "30"}` in
  digits, and the asked place `{"ask": true}`. The scene's `facts.values` may
  give each shape's number, and the kind's check then proves every row; the
  solver never reads them.
- The solver tries every whole number from 1 up to the largest number shown
  (at least 20) for each kind of shape, kind after kind in the order they first
  appear, and stops after 200000 tries. So the first row holds at most two
  kinds of shape, and each later row brings at most one kind not met above it.
  A shape never stands for 0. The rows must fix the number of every shape they
  show, not only the one asked.
- Each kind of shape has its own shape and its own colour (a red triangle, a
  blue circle, a green square, a yellow star, a pink heart), and the statement
  names it by its shape alone. Never "diamond", which a child takes for a
  turned square.
- The last row asks, its `{"ask": true}` alone on one side of its "=":
  `shape = ?` for `value`, or for `row-value` a row of at least two terms joined
  by +, a shape among them. Exactly one place asks.
- balance draws a picture of one or two balances with shapes on the pans, each
  shape an object `{shape, color}`, for `how-many`. The same rules as the topic
  balance hold: level or tipped, up to 8 things a pan, the heaviest shape at
  most 12 of the lightest.
- About one task in ten goes without a picture, a balance told in words: "A
  square weighs as much as 2 triangles. A triangle weighs as much as 3
  circles." Its hidden scene is that balance; rows of shapes are always drawn.
- Never draw a number inside a shape (`label`) in the statement picture, nor
  towers, piles or a table: the solver refuses them.
- Read-off: the topic has no read-off question. The alt reads each row as drawn
  ("a red triangle plus a red triangle plus a red triangle equals 30") and
  each balance's pans, never a shape's number.
- The solution picture draws the rows again with each shape's number written on
  it (`label`), in the order the solution finds them, or the balance the swaps
  reach: 2 squares against 12 circles, level.

## Questions
- `value` (shapes): the number of the shape in the asked row, `shape = ?`; question `{"ask": "value"}`; givens none; reads every row of the scene's `rows` (never `facts`), and refuses rows that are not equations or comparisons of shapes and whole numbers, a labelled shape, a tower, a pile or a table; rows that leave any shape two numbers, or none, have no answer; the answer {number}, so number options.
- `row-value` (shapes): the total of the asked row, `■ + ▲ = ?`; question `{"ask": "row-value"}`; givens none; reads every row as `value` does; the answer {number}.
- `how-many` (balance): how many of one shape weigh as much as a set of shapes; question `{"ask": "how-many", "of": {"shape": "circle", "color": "blue"}, "balance": [ … ]}`, `of` the shape counted, `balance` the shapes on the other side (up to 8, repeats for "2 squares"), each on some balance; givens none; reads every balance; the answer {number}. A count that is no whole number, or differs between weighings, proves nothing.

## Not allowed
- a shape whose number is not a whole number from 1 to 100, or a total above 100;
- a shape whose number is above the largest number shown (or 20, where none is larger): the solver never tries it, so "■ − 18 = 25" cannot be proved; show the larger number in another row or ask it another way;
- a shape the rows leave open, even one the question does not ask;
- a task the child cannot start: one row always holds a single kind of shape, or becomes one when the same shape is taken off both sides or a shape is swapped for the row it equals;
- a first row with three kinds of shape, or a later row that brings two kinds not met above it;
- times, ×, ÷, < or >: only +, − and =; a shape four times is added, not multiplied;
- more than four kinds of shape, more than five rows with the asked one, or more than 10 items in a row;
- two kinds of shape with the same look but different colours in one task;
- more than two balances, or a balance of shapes whose answer is not a whole number.
