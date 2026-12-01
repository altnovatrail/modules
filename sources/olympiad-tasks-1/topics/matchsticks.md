---
id: matchsticks
title: Matchstick shapes
prerequisites: [figure-counting]
kinds: [matchsticks]
picture: 100
solver: matchsticks
questions: [how-many-matches, count-squares, move-one]
read_off: [how-many-matches]
answer: both
limits: {asks:move-one: {most: 0, until: 3}}
told: [{says: '\bshares?\b.*\bsticks?\b', until: 2}]
---

## Idea
Sticks lie on a table as digits, like the numbers of a digital clock, or as
squares side by side. The learner counts the sticks of a number or a shape,
finds how many sticks a longer row of squares takes, counts the squares still
whole when a stick is taken away, and, at the top, moves one stick to make
another digit or a right sum. The olympiad step is that squares side by side
share a stick, so a new square takes three sticks, not four, and that one
stick taken away can break two squares at once. The picture draws matches; the
statement says "sticks".

## The learner can
- count the sticks of a digit, and know that 1 takes 2 and 8 takes 7;
- count the sticks of a row of squares, a shared side once;
- see that each new square in a row takes three more sticks;
- count the squares of a shape of sticks, small and big;
- see which squares lose a side when a stick is taken away;
- move one stick, keeping every stick, and check the new digit or sum.

## Harder
- one digit → a number of two digits → a sum
- one square → a row of two → a row of three or a square of four
- count what is drawn → count a longer row than the one drawn → count what is left after a stick goes
- the stick that goes is outside → it is shared by two squares → it is a side of the big square too
- the rule told ("squares side by side share one stick", difficulty 1–2) → the rule left for the child to see (from difficulty 3)
- count only (difficulty 1–3) → move one stick in a digit (4) → move one stick to fix a sum (5)
- answers up to 7 → up to 12 → up to 20

## Examples
1. Difficulty 1.
   Statement: "This number is made of sticks. How many sticks are there?"
   Picture: matchsticks, text "14". A read-off task.
   Answer: 6 (2 for the 1 and 4 for the 4).
   Options: 2, 4, 5, 6, 14.
   Trap: 14 (number-from-text: reads the number instead of counting sticks); 4 (missed-case: counts the sticks of the 4 only).
   Given: `{"ask": "how-many-matches"}`, no givens; number options.

2. Difficulty 2.
   Statement: "These two squares are made of sticks. Squares side by side share one stick. How many sticks make three squares in a row?"
   Picture: matchsticks, square grid, sticks of two squares in a row:
   [0,0,1,0], [1,0,2,0], [0,1,1,1], [1,1,2,1], [0,0,0,1], [1,0,1,1], [2,0,2,1]
   (7 sticks).
   Answer: 10 (7 and 3 more for the new square).
   Options: 7, 9, 10, 11, 12.
   Trap: 7 (counted-the-picture-not-the-question: counts the sticks drawn); 12 (double-count: four sticks for each square, the shared sides twice).
   Given: `{"ask": "how-many-matches"}`, givens `{"length": 3}`; number options.

3. Difficulty 3.
   Statement: "These squares are made of sticks. One stick was taken away. The empty place shows where it was. How many squares are still whole?"
   Picture: matchsticks, square grid, the ten sticks of three squares in a row,
   the upright stick [1,0,1,1] between the first and the second square a ghost.
   Answer: 1 (the first and the second square both lost a side; only the third is whole).
   Options: 0, 1, 2, 3, 4.
   Trap: 2 (missed-case: thinks the stick was a side of one square only); 3 (ignored-condition: counts the squares as if no stick had gone).
   Given: `{"ask": "count-squares"}`, no givens, the ghost `{"at": [1, 0, 1, 1], "mark": "ghost"}` among the sticks; number options.

4. Difficulty 4.
   Statement: "Move one stick of the 6. All the sticks must make a new digit. Which digit can you make?"
   Picture: matchsticks, text "6".
   Answer: 9 (the lower-left stick goes up to the right). A 0 can be made too,
   so 0 is never an option.
   Options: 2, 5, 7, 8, 9.
   Trap: 8 (not-one-move: adds a stick and moves none); 5 (not-one-move: takes a stick away and puts it nowhere).
   Given: `{"ask": "move-one"}`, no givens; number options, which the solver reads.

5. Difficulty 5.
   Statement: "The sum is wrong. Move one stick to make it right. Which sum do you get?"
   Picture: matchsticks, text "5+3=7".
   Answer: 5 + 2 = 7 (the lower-right stick of the 3 moves to the lower left).
   Options: 5 + 2 = 7; 5 + 3 = 8; 4 + 3 = 7; 6 + 1 = 7; 5 − 3 = 2.
   Trap: 5 + 3 = 8 (not-one-move: a right sum, but the 7 needs four more sticks to be an 8); 4 + 3 = 7 (not-one-move: the 5 loses two sticks and gains one).
   Given: `{"ask": "move-one"}`, no givens; options text "5 + 2 = 7", "5 + 3 = 8", "4 + 3 = 7", "6 + 1 = 7", "5 − 3 = 2", which the solver reads (spaces left out, "−" as "-").

## Mistakes
- number-from-text: reads the number the sticks show instead of counting them.
- missed-case: counts the sticks of one digit only, or misses a square that lost a side.
- counted-the-picture-not-the-question: counts the sticks drawn instead of those of the longer row asked.
- double-count: counts a side two squares share twice, four sticks for each square.
- ignored-condition: counts a square that has lost a side.
- not-one-move: adds or takes away a stick, or moves two, where one stick moves.
- wrong-shape: counts a long shape of two or three squares, or three squares round a corner, as one more square.
- off-by-one: stops one square short of the row asked, or goes one square past it.

## Ways
- count-in-order: counts the sticks lying across first, then those standing up. Good for every shape.
- look-for-pattern: one square takes 4, each square more takes 3: 4, 7, 10. The goal for rows of squares.
- act-it-out: lays real sticks and moves them. Good in grade 1, and for move-one tasks.
- try: for each option, says which sticks would have to move; keeps the one with a single move. The goal for difficulty 4–5.

## How to explain
Lay one square of four sticks. Now lay a second square beside it: it can use the
side that is already there, so you need only three new sticks. For a taken-away
stick, put your finger on its place and ask: which squares had this side? Every
one of them is broken now. To move one stick, pick it up with your fingers, and
put it down somewhere else: no new stick, none thrown away.

## Pictures
- matchsticks draws digits and signs from `text` (digits as on a digital
  clock, + − = and spaces), with `marks` on a symbol's places (top,
  upper-left, upper-right, middle, lower-left, lower-right, bottom) as a
  `ghost` or a colour; or `sticks` between neighbouring points of a square
  `grid`, each [x1, y1, x2, y2] or {at, mark}, a ghost for a stick taken away.
  picture-kit draws a ghost as a dashed outline, so the statement says "the
  empty place shows where it was", never "dashed" or "dotted".
- Never drawn: the stick that should move, marked in a colour or its new place
  shown, in a move-one task; a longer row than the one drawn, when the
  question asks for the longer row; a count. The solution picture draws the
  shape again with the moved stick in red and its old place as a ghost, or the
  longer row with its new sticks in a colour.
- A task's picture of a text carries no `marks`: no question reads a mark, so
  a coloured match or a ghost on a digit is refused. On a grid, a ghost is read
  only by `count-squares`; `how-many-matches` counts the sticks that lie there
  and refuses a picture with a ghost. A longer row is asked only of a picture
  that is a whole row of squares side by side (3 sticks for each square and 1
  more, no ghost), and only of a row longer than the one drawn.
- The triangular grid is kept for grade 2 and up: a grade-1 task uses squares
  and digits only.
- Read-off: the alt names every stick of every digit, so `how-many-matches` is
  read-off: counting the sticks is the skill. Such tasks are at most a quarter of
  the topic's tasks. `count-squares` and `move-one` keep their key step out of
  both the picture and the alt: the alt lists sticks, never squares or moves.
- Every task shows its picture. A task with `show_picture: false` would say the
  shape ("three squares side by side in a row") and suits only counting
  questions; the child lays it with sticks.

## Questions
- `how-many-matches` (matchsticks): how many sticks the picture shows — every stick of every digit and sign of a `text`, or every stick of a grid that lies there —, or, with givens `{"length": 3}` (2 to 20), how many a row of that many squares side by side takes, 3 for each square and 1 more; question members none; givens none, or `length` when the picture is a shorter whole row of squares; reads the text, or every stick of the grid; the answer `{number}`, so number options.
- `count-squares` (matchsticks): how many squares of a square grid are whole, small and big, counted as countfig counts the squares of a figure along the sticks that lie there, a ghost no stick; question members none; givens none; reads every stick and ghost of a square grid, and refuses a text or a triangular grid; the answer `{number}`, so number options.
- `move-one` (matchsticks): which of the task's options one stick moved within one number reaches — a digit or a number for a text of digits, a true sum for a text with "=" —; question members none; givens none; reads the `text` and the task's options, number options `{number: 9}` for a text of digits, text options `{text: "5 + 2 = 7"}` for a sum (number options are refused there), spaces left out and "−" read as "-"; the answer is the one option reached, the option itself. Every stick of every symbol is tried in every empty place of every symbol, signs too, so a move between two numbers or between a number and a sign that reaches another option makes two right options, and the task proves nothing; a key reached only by such a move proves nothing either. It refuses a grid of sticks and a task with no options.

## Not allowed
- a move-one task below difficulty 4, or one that moves a stick between two
  numbers or between a number and a sign;
- a move-one task with two right answers among the options (the solver checks
  every option, and the statement asks for "a" digit when more can be made),
  counting an option one stick moved between numbers or signs would reach;
- two options that read the same once spaces are left out, "5+2=7" and "5 + 2 = 7";
- more than 20 sticks, more than four small squares, or a sum over 10;
- removing more than one stick, or asking for the fewest sticks to take away;
- matches burning, or anything about lighting them.
