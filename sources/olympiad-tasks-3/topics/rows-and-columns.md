---
id: rows-and-columns
title: Once in every row
prerequisites: [number-puzzles, ordering]
kinds: [puzzlegrid]
picture: 100
solver: puzzlegrid
questions: [in-cell, asked-sum]
read_off: []
answer: both
limits: {"asks:asked-sum": {most: 0, until: 2}}
---

## Idea
A square of 4 by 4 places holds four things, or the numbers 1 to 4, and every row and every column
holds each of them once. The step of this grade is to begin where only one can go, which is seldom the
place with the question mark: fill that one, look again, and let each new number open the next. In a
row with 4, 1 and 3 the last place takes 2 at once; in a row with 1 and 4 a place takes 2 or 3, until
its column shows a 2. A place is decided by all its lines together, never by one. The olympiad step is
a clue that is not a number: thick lines that make four blocks of 2 by 2, each with 1 to 4 once; a
dashed frame with a sum, so that 6 in two places of a row is 2 and 4; signs < and > between places, so
that only 1, 2, 3, 4 grows all along a row; and towers, where a number at the edge says how many are seen
from there, 4 only for 1, 2, 3, 4 and 1 only where the tallest stands first. Such a clue tells which
numbers, and a line that crosses it tells where each stands. The four numbers of a row add up to 10,
so two places may have a sure sum though neither is sure alone. Lines of circles that only add up
alike are number-puzzles; a table of children and their things is who-has-what; how many ways a square
can be filled is enumeration. Squares of 3 by 3, and a place where the row of one thing meets the
column of another, were done in grade 1.

## The learner can
- say what a place can still take, from its row, its column and its block together;
- find the row, the column or the block where only one place is empty, or where one number has only one place left;
- write in a number, then look again at the lines it stands in;
- turn a sum of two places into the two numbers, 3 as 1 and 2, 7 as 3 and 4, 6 as 2 and 4 in one line;
- put the two numbers of a sum in their places by a line that crosses them;
- read a chain of signs from the smallest to the largest, whichever way they point;
- count the towers seen from an edge, a taller one hiding every lower one behind it;
- find the sum of two places when the rest of the line is known.

## Harder
- the "?" decided by its row and its column (difficulty 1) → after one other place (2) → after three to six others (3 and 4) → no place decided at the start without a clue at the edge (5)
- six to nine places given (1) → five to seven (2) → two to four, with other clues (3 and 4) → none, clues alone (5)
- toys, fruit, animals, shapes → the numbers 1 to 4
- rows and columns alone → with blocks of 2 by 2 (from 2) → with signs or frames with a sum (from 3) → with towers (from 4)
- a sum of two places made one way: 3 or 7, then 4 or 6, where 2 and 2 or 3 and 3 cannot stand → 5, which is 1 and 4 or 2 and 3 (from 4)
- one kind of clue → blocks with frames, or signs with a given number (4 and 5)
- one place asked → two places asked together, `asked-sum` (from 3)
- a spread of the 21: at 1 plain squares of things; at 2 plain squares of numbers and blocks; at 3
  signs, one frame, two places together; at 4 frames, blocks with frames, first towers; at 5 towers alone
- stories that change the square: beds of flowers, a box of biscuits, mats in a hall, flags on a wall, a town of towers, lockers with numbers

## Examples
1. **Difficulty 1.** "Each row has a kite, a football, a drum and a bell. Each column has them too. Which toy goes at the question mark?"
   Picture: `puzzlegrid`, rule latin, 4 by 4, symbols `toy.kite`, `toy.soccer-ball`, `toy.drum`, `toy.bell`; row 1 bell, "?", empty, kite; row 2 drum, empty, bell, empty; row 3 empty, bell, empty, empty; row 4 empty, football, empty, empty. Solution: the square filled.
   Answer: the drum (row 1 leaves the football and the drum; column 2 has the football).
   Options: kite, football, drum, bell, It cannot be told.
   Trap: football (half-checked: fits the row, not the column); kite (one-clue-only: looks down the column alone); bell (ignored-condition: is in the row and in the column already); It cannot be told (stopped-early: sees two toys left in the row, and does not go down the column).
   Given: `{"ask": "in-cell"}`, no givens; thing options and `{"undecided": true}`.
2. **Difficulty 2.** "Write 1, 2, 3 and 4 once in each row and each column. Each block with thick lines has all four too. Which number goes at the question mark?"
   Picture: `puzzlegrid`, 4 by 4, `regions` four blocks of 2 by 2; row 1 is 3 and three empty places; row 2 empty; row 3 is 4, empty, 1, 3; row 4 is "?", empty, empty, 4. Solution: the square filled, the 2 of row 3 first.
   Answer: 1 (row 3 lacks only 2; so the block has 4 and 2, column 1 has 3 and 4, and 1 is left).
   Options: 1, 2, 3, 4, It cannot be told.
   Trap: 2 (half-checked: fits the row and the column, but the block has its 2); 3 (one-clue-only: looks along the row alone); 4 (ignored-condition: puts a second 4 in the row); It cannot be told (stopped-early: does not fill row 3 first).
   Given: `{"ask": "in-cell"}`, no givens; number options and `{"undecided": true}`.
3. **Difficulty 3.** "Each row and each column has 1, 2, 3 and 4 once. A sign between two places points at the smaller number. Which number goes at the question mark?"
   Picture: `puzzlegrid`, 4 by 4; 3 at [1, 1], "?" at [3, 1], 4 at [4, 2]; `signs` "<" between [2, 1] and [2, 2], [2, 2] and [2, 3], [2, 3] and [2, 4]. Solution: the square filled, row 2 first.
   Answer: 4 (row 2 is 1, 2, 3, 4; column 1 lacks 2 and 4; row 4 has its 4, so 2 goes there and 4 at the "?").
   Options: 1, 2, 3, 4, It cannot be told.
   Trap: 1 (reversed-relation: reads row 2 as 4, 3, 2, 1); 2 (half-checked: fits the column, but then row 4 would have two 4s); 3 (ignored-condition: is in the column already); It cannot be told (stopped-early: sees 2 and 4 left in the column, and does not look at row 4).
   Given: `{"ask": "in-cell"}`, no givens; number options and `{"undecided": true}`.
4. **Difficulty 4.** "Each row and each column has 1, 2, 3 and 4 once. The small number in a dashed frame is the sum of its two places. Which number goes at the question mark?"
   Picture: `puzzlegrid`, 4 by 4; 3 at [1, 2], 1 at [4, 3], "?" at [3, 1]; `cages` 6 round [1, 3] and [1, 4], 6 round [2, 1] and [2, 2], 7 round [4, 1] and [4, 2]. Solution: the square filled.
   Answer: 2 (row 1 has 2 and 4 in its frame, so 1 stands at its start; column 2 has a 3, so row 4 starts 3, 4; then row 2 starts 4, 2; column 1 lacks 2).
   Options: 1, 2, 3, 4, It cannot be told.
   Trap: 4 (half-checked: starts row 2 with 2, 4, and does not see the 4 of column 2); 3 (one-clue-only: starts row 4 with 4, 3 by the sum alone); 1 (ignored-condition: forgets that column 1 starts with 1); It cannot be told (stopped-early: stops after the first frame).
   Given: `{"ask": "in-cell"}`, no givens; number options and `{"undecided": true}`.
5. **Difficulty 5.** "Towers of 1, 2, 3 and 4 floors stand once in each row and each column. A number outside tells how many towers you see from there. A tower hides every lower one behind it. How many floors has the tower at the question mark?"
   Picture: `puzzlegrid`, 4 by 4, all empty but "?" at [2, 2]; `seen` on the left 4 at row 1 and 1 at row 4, on top 3 at column 2. Solution: the square filled.
   Answer: 3 (row 1 is 1, 2, 3, 4, and row 4 starts with 4; column 2 starts with 2 and its 4 is not last; three are seen only in 2, 3, 4, 1).
   Options: 1, 2, 3, 4, It cannot be told.
   Trap: 4 (reversed-relation: counts the three towers of column 2 from below, 1, 3, 4); 1 (half-checked: makes 2, 1, 3, 4, three seen, but row 4 has its 4 at the start); 2 (ignored-condition: puts a second 2 in the column); It cannot be told (stopped-early: fills row 1 and does not use the 3 on top).
   Given: `{"ask": "in-cell"}`, no givens; number options and `{"undecided": true}`.

## Mistakes
- half-checked: a number right for two of its lines and wrong for the third, the row and the column but not the block, or the sum but not the column.
- one-clue-only: takes what one line or one sum allows, and does not look at the line that crosses it.
- wrong-part: gives the number of the other place of the frame, or of the next row or column.
- stopped-early: says it cannot be told, or gives the first number found, before the place that decides is filled.
- ignored-condition: puts a number a second time in a line or a block, or drops a sign or a sum.
- reversed-relation: reads < as >, or counts the towers from the other edge.

## Ways
- start-where-one-fits: looks for the line with one empty place, or the clue that can be met one way only, fills it, and looks again. The goal for every square.
- mark-off: writes small in a place what it can still take, and crosses out what its row, column and block hold. Good when no line has only one place left.
- chain: follows one sure number to the next, "1 here, so 2 there", and says each step. Good for signs, sums and towers.
- try: puts one of two numbers in and follows it until a line has something twice; then the other is right. Good for the last two.

## How to explain
Do not begin at the question mark. Begin where only one thing can go: a line with one empty place, or a
clue that can be met in one way only. Say why, write it in, and look again, for each new number helps
two lines. A sum tells you which two numbers stand there, not which comes first; ask the line that
crosses them. The point of a sign looks at the smaller number. For towers, put your eye at the edge
and walk along: count a tower only when it is taller than all before it. In the end run a finger along
the row and down the column of your answer.

## Pictures
- `puzzlegrid`, rule `latin`, 4 by 4, is in every task: `cells` with "", a digit, `{thing}` or `{"ask": true}`; `symbols`, four things that differ at a glance in shape and colour, or none for 1 to 4; `regions`, four blocks of 2 by 2, `["aabb", "aabb", "ccdd", "ccdd"]`; `cages`, at most four frames of two places, or one of three; `signs`, at most five; `seen`, at most five numbers, each side a list with `null` where none stands, `{"left": [4, null, null, 1], "top": [null, 3, null, null]}`.
- One "?" for `in-cell`, two for `asked-sum`. At most two kinds of clue in one picture, and the statement says each rule in one sentence, with "the numbers 1 to 4", for a list "1, 2, 3 and 4" reads as a copy to the gate of duplicates.
- From difficulty 2 every number, sign, frame and edge number has its use: a step of the solution rests on it, or the square would have two fillings without it. At 1 a few places given may be spare.
- Never drawn in a statement: small numbers of what a place can take, a place coloured as the one to begin with. The solution draws the square filled.
- Nothing is read off: the words list the places, the frames, the signs and the edge numbers, never what goes at the "?".

## Questions
- `in-cell` (puzzlegrid): what stands at the one "?" in every filling that keeps the rows, the columns and all clues; no question members, no givens; reads every place, `symbols`, `regions`, `cages`, `signs` and `seen`; answers {number} for digits, {thing} for things, {text} for letters; fillings that differ there give no key.
- `asked-sum` (puzzlegrid): what the places with "?" add up to. No question members, no givens. It reads a square of rule `latin` whose symbols are numbers, with two or three "?" and every clue that `in-cell` reads, tries every filling, and answers {number} when the sum is the same in all, though each place alone may differ. Where the sums differ those are the candidates; with no filling there is no answer. Refused: one "?" or more than three, things or letters as symbols, a rule other than `latin`. With row 1 3 and three empty places, row 2 and row 3 "?" and three empty places, and row 4 empty, 3, 1, 4, the two "?" are 1 and 4 in either turn, and the answer is 5.

## Not allowed
- a square of 3 by 3, or one larger than 4 by 4; numbers other than 1 to 4;
- a square with no filling, or with two, but for two "?" of `asked-sum`; "It cannot be told" is never the key;
- signs or frames below difficulty 3, towers below 4, blocks at 1, `asked-sum` below 3;
- a "?" in the one empty place of a row, a column or a block, but at difficulty 1;
- more than six places to fill before the "?", or a square that opens only by trying two numbers far ahead;
- three kinds of clue in one square, or a frame of more than three places;
- "how many ways can it be filled", sums of whole lines as the rule, diagonals as a rule;
- things alike but for a shade of colour.
