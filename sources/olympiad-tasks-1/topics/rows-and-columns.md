---
id: rows-and-columns
title: Rows and columns
prerequisites: [number-puzzles, positions]
kinds: [puzzlegrid, grid]
picture: 100
solver: [puzzlegrid, grid]
questions: [in-cell, at-crossing]
read_off: []
answer: both
limits: {board-side: 4}
---

## Idea
A table of squares holds fruit, shapes or the digits 1, 2 and 3, and a rule
holds in every row and every column: each fruit once in each row and once in
each column. The learner finds what goes in the square with "?", and finds
what lies where the row of one thing meets the column of another. The olympiad
steps are to check both the row and the column of the "?", to start from a
line where only one square is empty, and, at the top, to use a sum written in a
frame round some squares. Lines of circles that add up alike are
number-puzzles; finding a thing beside another is positions.

## The learner can
- say which squares make a row and which a column;
- check that a row, or a column, holds each fruit once;
- find the one fruit a row is missing, and check it against the column;
- start from the line with one empty square, then fill the next;
- find the square where the row of one thing meets the column of another;
- use a sum in a frame: two squares that make 4 hold 1 and 3.

## Harder
- 3 by 3 with one empty square → with three → with five
- the "?" told by its row alone → by its row and its column together
- fruit → shapes → the digits 1, 2 and 3
- 3 by 3 → 4 by 4
- a square where a row meets a column of a 3 by 3 table → of a 4 by 4 table
- a sum in a frame tells a square (difficulty 5)

## Examples
1. Difficulty 1. "Every row and column has an apple, a pear and a kiwi. What goes in the square with ?"
   Picture: puzzlegrid — 3 by 3: row 1 apple, pear, kiwi; row 2 pear, kiwi,
   apple; row 3 kiwi, apple, "?".
   Given: `{"ask": "in-cell"}`, givens none; thing options.
   Answer: pear. Options: apple, pear, kiwi, banana, It cannot be told.
   Trap: apple (last-seen: repeated the fruit beside the "?"); kiwi
   (missed-case: missed the kiwi already in the row); It
   cannot be told (ignored-condition: forgot that a row holds each fruit once); banana
   (ignored-condition: a fruit the rule does not take).
2. Difficulty 2. "Each row and each column has each shape once. Which shape goes in the square with ?"
   Picture: puzzlegrid — 3 by 3 of a red circle, a blue square and a green
   triangle; three squares empty, one of them "?", whose row has one shape and
   whose column has another.
   Given: `{"ask": "in-cell"}`, givens none; thing options.
   Answer: the green triangle. Options: circle, square, triangle, star, It cannot be told.
   Trap: circle (half-checked: right for the row, not for the column); square
   (half-checked: right for the column, not for the row); It cannot be told
   (one-clue-only: looked at one line); star (ignored-condition).
3. Difficulty 3. "Find the row of the cat and the column of the ball. What lies where they meet?"
   Picture: grid — 3 by 3 squares: row 1 kite, ball, drum; row 2 cat, doll,
   car; row 3 duck, teddy, bell.
   Given: `{"ask": "at-crossing", "row": "animal.cat", "column": "toy.soccer-ball"}`,
   givens none; thing options.
   Answer: doll. Options: doll, car, teddy, kite, cat.
   Trap: car (wrong-part: the next column); teddy (wrong-part: the next row);
   kite (reversed-relation: the row of the ball and the column of the cat); cat
   (answered-other-question: named a thing the question starts from).
4. Difficulty 4. "Each row and each column has each animal once. Which animal goes in the square with ?"
   Picture: puzzlegrid — 4 by 4 of cat, dog, rabbit and mouse; seven squares
   empty, the "?" in a row with two empty squares, found once its column is filled.
   Given: `{"ask": "in-cell"}`, givens none; thing options.
   Answer: rabbit. Options: cat, dog, rabbit, mouse, It cannot be told.
   Trap: mouse (half-checked: kept the row, not the column); cat (one-clue-only:
   looked at the column alone); dog (missed-case: missed the dog in the row); It
   cannot be told (stopped-early: did not fill the other line first).
5. Difficulty 5. "Each row and each column has 1, 2 and 3 once. Two squares in a frame add up to 4. What goes in the square with ?"
   Picture: puzzlegrid — 3 by 3 with two digits given, a dashed frame round two
   squares with 4 in its corner, the "?" in the frame.
   Given: `{"ask": "in-cell"}`, givens none; number options.
   Answer: 1. Options: 1, 2, 3, 4, 5.
   Trap: 3 (wrong-part: gave the other square of the frame); 2 (ignored-condition:
   two 2s make 4, but a row has each digit once); 4 (number-from-text: gave the
   sum); 5 (wrong-operation: added a digit to the sum).

## Mistakes
- half-checked: fills the "?" by its row and not its column, or the other way round.
- one-clue-only: looks at one line, a row or a column, and leaves the other out.
- last-seen: repeats the thing beside the "?".
- wrong-part: takes the next row or column, or the other square of a frame.
- reversed-relation: takes the row of one thing for its column.
- missed-case: misses a thing already in the line.
- ignored-condition: puts a thing the rule does not take, or the same digit twice in a line.
- stopped-early: gives up before filling the line that tells the "?".
- answered-other-question: names a thing the question starts from.
- number-from-text: gives the sum in the frame.
- wrong-operation: adds a digit to the sum where it takes away.

## Ways
- make-a-table: writes in the table the things each empty square can still take, and crosses out as lines fill. The goal for 4 by 4.
- point: runs a finger along the row of the "?", then down its column, and says what each holds. Good for every task.
- mark-off: crosses out each thing already in the row and the column; what is left goes in. Good for 3 by 3.
- try: puts a thing in the "?" and checks the row and the column. Good with few options.

## How to explain
Put one finger on the "?" and run another along its row: say each fruit you
meet. Now run it down the column. The fruit you have not met is the one. When
two are still possible, fill another empty square first, the one whose line
has only one gap. For where a row meets a column, put one finger on the cat and
slide it along its row, another on the ball and slide it down its column: they
meet at the answer.

## Pictures
- puzzlegrid draws a Latin square, `rule` "latin", 3 by 3 or 4 by 4: `cells`
  row by row, each "" or `{thing}` or a digit, one `{ask: true}`; `symbols` the
  fruit, shapes or animals it holds; at difficulty 5 `cages`, dashed frames
  with their sum, the digits 1 to 3.
- grid draws squares of at most 4 by 4 with a thing in every square, for
  `at-crossing`; no walls, no path, no "?".
- The alt names every square row by row and every frame with its sum; never
  what goes in the "?" or where a row meets a column. No question is read off.
- Never drawn: the filled table, a line along a row, a mark on the answer. The
  solution picture draws the table filled, the "?" in another colour, or the row
  and the column that meet, each shaded.
- Every task shows its picture.

## Questions
- `in-cell` (puzzlegrid): what stands at the one "?" in every filling of the Latin square that keeps every given and every frame; question members none; givens none; reads every square, the symbols and the frames; where the fillings differ there, the answer is "it cannot be told", which the topic does not ask; the answer {thing} for fruit, shapes or animals, {number} for digits.
- `at-crossing` (grid): what stands in the square where the row of the thing `row` meets the column of the thing `column`; question members `row`, `column`; givens none; reads every square; each thing named stands once; the answer {thing}.

## Not allowed
- a table larger than 4 by 4, or digits above 4;
- a table that fills in two ways at the "?", or no way;
- a rule other than each thing once in each row and each column, or a sum in a frame above 6;
- a frame below difficulty 5;
- the same thing twice in the grid of `at-crossing`;
- adding a whole row or column, which is number-puzzles.
