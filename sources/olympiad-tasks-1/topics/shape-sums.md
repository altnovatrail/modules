---
id: shape-sums
title: Shapes stand for numbers
prerequisites: [balance]
kinds: [shapes]
picture: 100
solver: shapes
questions: [value, row-value]
read_off: []
answer: number
limits: {shape-kinds: 3, shape-rows: 4}
---

## Idea
Rows of coloured shapes with plus signs and a total, like "▲ + ▲ = 8": the same
shape always stands for the same number. The learner finds what one shape is
worth, then uses it in the next row to find another, takes the same shape away
from both sides, and puts a number in place of a shape. The olympiad step is
seeing each row as a level balance: the row with one kind of shape gives that
shape first, and a shape on both sides of "=" can be taken off both. All numbers
stay within 20.

## The learner can
- find a shape that appears twice from its total: ▲ + ▲ = 8, so ▲ is 4;
- find a shape that appears three times, by trying: ♥ + ♥ + ♥ = 9, so ♥ is 3;
- start from the row with one kind of shape, then use it in the next row;
- take the shapes it knows away from a total to find the one left;
- take the same shape away from both sides of "=";
- swap a shape for what it equals: if ● is ★ + ★, then ● + ★ is three stars.

## Harder
- one row → two rows → three rows
- one kind of shape → two kinds → a third that comes from the second
- a shape twice → three times
- the rows in the order they are used → the row to start from placed last
- only numbers after "=" → a shape on both sides of "=" → a shape as the total of a row
- totals up to 10 → up to 20
- the shape asked is the last found → the question asks for a row of shapes ("● + ▲ = ?")

## Examples
1. Difficulty 1. "The same shape always stands for the same number. Which number
   is the triangle?"
   Picture: shapes — row 1: red triangle + red triangle = 8; row 2: red triangle = ?.
   Facts: the triangle is 4.
   Answer: 4. Options: 2, 4, 6, 8, 16.
   Given: `{"ask": "value"}`, givens none; number options.
   Trap: 8 (number-from-text: took the total); 16 (wrong-operation: doubled 8
   instead of halving it).
2. Difficulty 2. "The same shape always stands for the same number. Which number
   is the square?"
   Picture: shapes — row 1: blue circle + blue circle = 6; row 2: blue circle +
   green square = 8; row 3: green square = ?. Facts: the circle is 3, the square 5.
   Answer: 5. Options: 2, 3, 5, 8, 14.
   Given: `{"ask": "value"}`, givens none; number options.
   Trap: 3 (stopped-early: gave the circle); 2 (wrong-operation: took 6 from 8).
3. Difficulty 3. "The same shape always stands for the same number. Which number
   is the star?"
   Picture: shapes — row 1: pink heart + pink heart + pink heart = 9; row 2: pink
   heart + pink heart + yellow star = 10; row 3: yellow star = ?. Facts: the heart
   is 3, the star 4.
   Answer: 4. Options: 1, 3, 4, 7, 10.
   Given: `{"ask": "value"}`, givens none; number options.
   Trap: 7 (missed-case: took only one heart from 10); 1 (wrong-operation:
   took 9 from 10).
4. Difficulty 4. "The same shape always stands for the same number. Which number
   is the circle?"
   Picture: shapes — row 1: orange circle + orange circle + 3 = orange circle + 8;
   row 2: orange circle = ?. Facts: the circle is 5.
   Answer: 5. Options: 2, 3, 5, 8, 11.
   Given: `{"ask": "value"}`, givens none; number options.
   Trap: 11 (wrong-operation: added 3 and 8); 3 (number-from-text: took a number
   of the row).
5. Difficulty 5. "The same shape always stands for the same number. Which number
   is the circle?"
   Picture: shapes — row 1: yellow star + yellow star = blue circle; row 2: blue
   circle + yellow star = 9; row 3: blue circle = ?. Facts: the star is 3, the
   circle 6.
   Answer: 6. Options: 2, 3, 6, 9, 12.
   Given: `{"ask": "value"}`, givens none; number options.
   Trap: 3 (stopped-early: gave the star); 2 (counted-items-not-values: read "two stars" as 2).

## Mistakes
- number-from-text: gives a total or a number of a row as the answer.
- wrong-operation: doubles where it should halve, adds two totals, or takes one row's total from another's when the rows do not differ by just that shape.
- stopped-early: gives the first shape it found, not the one asked.
- missed-case: leaves out one of the same shapes when adding or taking away.
- counted-items-not-values: counts a shape as 1, or reads two shapes as the number 2, instead of using its number.
- answered-other-question: uses another shape's number than the one asked, or gives a row's total for the shape's number.
- off-by-one: misses or adds one when it shares a total into equal parts, as 6 for half of 14.

## Ways
- try: tries 1, 2, 3… for the shape until the row adds up. Good for a shape twice or three times.
- chain: finds the shape of the row with one kind first, writes its number on every copy of it, then reads the next row. The goal for two and three rows.
- swap: makes an easier row that is just as true: crosses out the same shape on both sides of "=", as on a level balance, or puts two stars in place of the circle they make. The goal for a shape on both sides or a shape as a total.
- draw: draws each shape as dots, as many as its number, and counts the dots. Good for checking.

## How to explain
Think of each row as a level balance: what is before "=" weighs as much as what
is after it. Two triangles make 8, so share 8 into two equal piles: 4 and 4.
Write the 4 inside every triangle you see, then read the next row with numbers.
When the same circle is on both sides, take it off both pans: the balance stays
level, and what is left is easier.

## Pictures
- shapes draws every picture: `rows` (1–4 for this topic), each with `items` of
  at most 10: pieces `{shape, color}`, ops `{"op": "+"}` and `{"op": "="}`,
  numbers `{"number": "8"}`, a whole number written in digits, and the asked
  place `{"ask": true}`. The scene's `facts.values` may give each shape's number
  (`{shape, color, value}`), and the kind's check then proves that every row
  holds; the solver never reads them: it finds the numbers from the rows alone.
- The solver tries every whole number from 1 to 20 for each kind of shape (up to
  the largest number shown, if that is larger), so a shape never stands for 0.
  The rows must fix the number of every shape they show, not only the one
  asked: a shape the rows leave two numbers makes the gate refuse the task,
  since that row says what the task does not need.
- Each kind of shape has its own shape and its own colour (a red triangle, a
  blue circle), and the statement names it by its shape alone. Use plain shapes a
  child names: circle, square, triangle, star, heart; never "diamond", which a child of six takes for a turned square.
- The last row asks, its `{"ask": true}` alone on one side of its "=": `shape = ?`
  for `value`, or for `row-value` a short row of shapes and numbers joined by +,
  at least two of them and a shape among them, `= ?`. Exactly one place of the
  rows asks. Every row the solution needs is drawn; the statement repeats no
  row and gives only the rule that the same shape stands for the same number.
- Never draw a number inside a shape (`label`) in the statement picture, nor
  sizes, towers, piles or a table: here every piece is a large plain shape, and
  the solver refuses a labelled shape, a tower, a pile and a table.
- The solution picture draws the rows again with each shape's number written on
  it (`label`), in the order the solution finds them.
- Read-off: the topic has no read-off question. The alt reads each row as drawn
  ("a red triangle plus a red triangle equals 8"), never a shape's number, so
  every question keeps its key step out of both the picture and the alt. A
  read-off question, where one comes, is at most a quarter of a topic's tasks.

## Questions
- `value` (shapes): the number of the shape in the asked row, `shape = ?`; question members `{"ask": "value"}`; givens none; reads every row of the scene's `rows` (never `facts`), and refuses rows that are not equations of shapes and whole numbers, a labelled shape, a tower, a pile or a table; rows that leave any shape two numbers, or none, have no answer; the answer {number}, so number options.
- `row-value` (shapes): the total of the asked row of shapes, `circle + triangle = ?`; question members `{"ask": "row-value"}`; givens none; reads every row as `value` does; the answer {number}, so number options.

## Not allowed
- a shape whose number is not a whole number from 1 to 20, or a total above 20;
- a shape the rows leave open, even one the question does not ask: the solver must fix every shape;
- a task the child cannot start; one row always holds a single kind of shape, or becomes one when the same shape is taken off both sides or a shape is swapped for the row it equals;
- minus, times, < or >; only + and =;
- two kinds of shape with the same look but different colours in one task;
- more than three kinds of shape or more than four rows.
