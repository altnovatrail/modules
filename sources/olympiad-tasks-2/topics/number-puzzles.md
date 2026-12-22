---
id: number-puzzles
title: Walls, magic and equal sums
prerequisites: [digits]
kinds: [pyramid, magic, target]
picture: 90
solver: [pyramid, magic, target]
questions: [brick, slot, score, impossible-total, which-holder-most, which-holder-fewest]
read_off: []
answer: both
limits: {wall-rows: 4, boards: 4, darts: 4}
---

## Idea
Three kinds of number puzzle with numbers up to 100. A wall of bricks where two
bricks side by side add up to the brick on top of them. A magic figure — a
triangle, a cross, a square of 3 by 3 boxes, or a table of boxes with a total
at the end of each row and column — whose lines add up to their sums. And a
target whose rings score points for the darts that hit them, or pegs that score
for each hoop on them. The learner fills a brick, a box or a circle, adds up
the darts or hoops, compares the boards, and finds the total that darts cannot
make. The olympiad steps are working down a wall as well as up, seeing that a
middle brick is used twice, filling first the line with one empty place, finding
the shared sum from a full line, adding a ring once for each dart in it, and
listing every total in order.

## The learner can
- add two bricks to get the brick above, with a ten carried, and fill a wall of
  three or four rows from the bottom up;
- find a brick below by taking away: 40 is 32 and something;
- try a number in a bottom brick and check it in every brick above;
- find the shared sum of a magic square from the one line that is full, then
  fill the line that has one empty box, then the next;
- fill a table whose every row and column ends in its total, one line at a
  time, starting from the line with one empty box;
- place number cards in a magic triangle or cross, each card once;
- add the points of up to four darts, two darts in one ring counted twice, and
  the hoops on a peg, 3 hoops on the 5 peg being 5 + 5 + 5;
- compare up to four boards by their scores;
- list every total some darts can make, small rings first, and find the one an
  option offers that is missing.

## Harder
- a wall of 3 rows → 4 rows
- the top from the bottom → a middle brick from the top → a bottom brick from
  the top, by trying
- one empty line of a magic figure → a line filled after another → a 3 by 3
  square with its sum not shown, found from a full line
- a table of 2 by 2 boxes with totals → 2 by 3 → 3 by 3
- cards to place: none → three → four, each once
- one board, two or three darts → four darts, two in one ring → pegs with
  hoops → four boards to compare (the most, then the fewest)
- the score of the darts → the one total of the options two darts cannot make
  → the same for three or four darts
- totals up to 20 → up to 50 → up to 100, with carries

## Examples
1. **Difficulty 1.** "Two bricks side by side add up to the brick above them.
   Which number goes on top?"
   Picture: pyramid — rows from the top: [?], [empty, empty], [12, 25, 14];
   rule sum, the key shown (`showRule: true`).
   Answer: 76. Options: 37, 39, 51, 66, 76.
   Trap: 51 (skipped-a-step: added the bottom row, 12 + 25 + 14); 37
   (stopped-early: gave a middle brick); 66 (missed-carry: added 37 and 39
   and lost the ten).
   Given: `{"ask": "brick"}`, no givens; number options.
2. **Difficulty 2.** "Each dart scores the points of the ring it hits. How
   many points do the darts score in all?"
   Picture: target — one board of rings scoring, from the centre out, 25, 10
   and 5; hits [1, 1, 2, 3]: two darts in the centre, one in the ring of 10,
   one in the ring of 5; `total` "ask".
   Answer: 65. Options: 4, 40, 55, 65, 75.
   Trap: 40 (missed-case: counted the centre once for two darts); 4
   (counted-items-not-values: counted the darts).
   Given: `{"ask": "score"}`, no givens; number options.
3. **Difficulty 3.** "Each row, each column and each long diagonal adds up to
   the same number. Which number goes in the box with a question mark?"
   Picture: magic — shape grid, 3 rows, 3 columns, `diagonals: true`, boxes
   row by row: 3, ?, empty; empty, 6, empty; 7, empty, 9; no sums shown.
   Facts: 3, 10, 5; 8, 6, 4; 7, 2, 9; every line adds up to 18.
   Answer: 10 (the diagonal 3, 6, 9 gives 18; the other diagonal gives the top
   right corner, 18 − 6 − 7 = 5; then the top row, 18 − 3 − 5).
   Options: 5, 9, 10, 15, 18.
   Trap: 5 (wrong-part: gave the corner the other diagonal tells); 15
   (stopped-early: took only 3 from 18).
   Given: `{"ask": "slot"}`, no givens (the figure has no `sums`, and the full
   diagonal gives the sum); number options.
4. **Difficulty 4.** "Three darts all hit this target. Which total can they
   not score?"
   Picture: target — one board of rings scoring, from the centre out, 10, 5
   and 2; no darts drawn.
   Answer: 18. Options: 6, 15, 18, 22, 30.
   Trap: 30 (ignored-condition: thought two darts cannot hit the same ring, so
   not 10 + 10 + 10); 6 (ignored-condition: so not 2 + 2 + 2).
   Given: `{"ask": "impossible-total"}`, givens `{"darts": 3}`; number options:
   the solver tries each, and exactly one is a total three darts cannot make.
5. **Difficulty 5.** "Two bricks side by side add up to the brick above them.
   Which number goes in the brick with the question mark?"
   Picture: pyramid — rows from the top: [72], [empty, empty], [empty, empty,
   empty], [6, ?, 10, 12]; rule sum, no key. Facts: [72], [34, 38], [14, 20,
   22], [6, 8, 10, 12].
   Answer: 8 (the top holds 6 and 12 once, and 10 and the asked brick three
   times each: 6 + 12 + 30 = 48, and 72 − 48 = 24 is three times the brick).
   Options: 4, 8, 12, 24, 44.
   Trap: 44 (skipped-a-step: took the top as the sum of the bottom row,
   72 − 6 − 10 − 12); 24 (stopped-early: found the 24 that the asked brick
   gives the top three times over, and stopped).
   Given: `{"ask": "brick"}`, no givens; number options.

## Mistakes
- skipped-a-step: adds the whole bottom row to get the top, leaving out the rows between.
- wrong-part: completes a line or a pair of bricks other than the one with the question mark, or gives another empty box.
- missed-case: leaves out a dart, a hoop, or a total some darts can make.
- counted-items-not-values: counts the darts, hoops or bricks instead of adding their numbers.
- half-checked: makes one line or one brick above right and does not check the other line or brick that uses the same number.
- ignored-condition: drops a fact of the task, such as that two darts may hit one ring, or that each card is used once.
- stopped-early: gives a part of the work, such as a middle brick or the sum less one number, instead of finishing.
- judged-by-look: picks a board by where its darts sit, not by adding their points.
- reversed-relation: names the board with the fewest points when the most is asked, or the other way round.
- number-from-text: gives a number the picture shows, such as the sum of a line, as the answer.
- missed-carry: loses a ten when adding two bricks or the darts, as 37 + 39 = 66.
- off-by-one: counts on one too few or one too many when adding.

## Ways
- point: puts two fingers on two bricks side by side and says their sum for the brick above. Good for every wall.
- count-in-order: fills the wall row by row from the bottom, adds the darts ring by ring, or the hoops peg by peg. Good for walls and targets.
- try: tries a number in the empty place and checks every line or brick that uses it. The goal for a bottom brick and for cards.
- list-in-order: lists the totals some darts make in order, small rings first, and ticks the options found. The goal for the impossible total.
- work-backwards: starts from the top brick or a line's sum and takes away what is known. Good for a brick below and a box in a table.
- ones-first: adds two-digit numbers from the ones, carrying a ten. Good for every sum above 20.

## How to explain
Every brick sits on two bricks: its number is theirs added together. Fill the
wall from the bottom up, two bricks at a time; to go down, take the brick you
know away from the one above. In a magic square, find the line that is full and
add it: every other line makes the same. Then look for a line with only one
empty box, and count up from what it has to the sum. For darts, say the ring of
each dart aloud and add as you go; two darts in one ring count that ring twice.
To find a total no darts make, list every way, small rings first.

## Pictures
- pyramid draws walls: `rows` from the top down, each one brick longer, 3 or 4
  rows; an entry is a number, `null` for an empty brick, or `{"ask": true}`;
  `rule` "sum"; `showRule: true` draws the key, which tasks of difficulty 1 and
  2 show. The solver tries every whole number from 0 up to the largest number
  the wall shows in each bottom brick that shows none, and proves the asked
  brick only when every wall that fits gives it one number; so a wall of 4 rows
  shows at least two of its bottom bricks, or the search grows too long.
- magic draws figures: `shape` "triangle" (`perSide` 3 or 4), "cross" (`arm` 1
  or 2), "square" (`perSide` 3), or "grid" (`rows` and `columns` 2 or 3, with
  `diagonals: true` for a magic square of 3 by 3); `slots` with numbers,
  `null` and one `{"ask": true}`; `sums`, one tag per line in the figure's
  order — for a grid the rows from the top, then the columns from the left,
  then the diagonals —, null where the statement gives the sum, or no `sums`
  when every line adds up to one sum that a full line shows or the statement
  gives (`givens.sum`); `pool`, number cards to place, each once. Without a
  pool, every empty place lies on a line whose sum is known.
- target draws boards: one to four `targets`, each `rings` (2 or 3 scores from
  the centre out) and `hits` (ring numbers from 1, the centre; at most 4 darts),
  or `pegs` (2 to 4 pegs, each a `score` and up to 4 `hoops`); no `hits` for a
  task about totals; a `label` on every board, a child's name, when boards are
  compared, four boards so that the five options are the four names and "It
  cannot be told". A board whose score is asked shows `"total": "ask"`.
- About one task in ten goes without a picture, darts told in words ("Two darts
  hit the 25 ring and one hits the 10 ring"); its hidden scene is that board.
- The statement says only the rule ("two bricks add up to the brick above
  them", "each side adds up to 50"), never a number the picture shows.
- Never draw the answer: no filled brick, box or score where the question asks,
  no number `total` under a board whose score is asked, no dart in a ring whose
  score is "?".
- Read-off: the topic has no read-off question. The alts give the numbers, the
  darts and the hoops, never a sum, so every question keeps its key step out of
  both the picture and the alt.
- The solution picture draws the puzzle filled in: every brick, every box with
  its number, the board with each dart's points, or the list of totals.

## Questions
- `brick` (pyramid): the number of the asked brick, every brick the sum of the two under it; question `{"ask": "brick"}`; givens none; reads every row of the wall (`rule: "sum"`, one `{"ask": true}`, at least one number shown); a wall that leaves the brick two numbers, or none, has no answer; the answer {number}.
- `slot` (magic): the number of the asked place, every line adding up to its sum and each card of the pool used once; question `{"ask": "slot"}`; givens `{"sum": n}` when `sums` holds null or the figure has no `sums` and the statement names the sum, none otherwise; reads the places, the sums shown and the pool; a figure that leaves the place two numbers, or none, has no answer; the answer {number}.
- `score` (target): the points of the darts or hoops on a board; question `{"ask": "score", "board"?: <index or label>}`, `board` needed when there are two boards or more; givens none; reads the board's rings or pegs and its darts or hoops, and refuses a board with nothing on it, a number `total`, or a dart in a ring whose score is "?"; the answer {number}.
- `impossible-total` (target): which of the totals the options offer the darts cannot score all together, each dart hitting the board, two in one ring allowed; question `{"ask": "impossible-total", "board"?: <board>}`; givens `{"darts": n}`, 1 to 4; reads the board's rings and the task's number options; exactly one option must be a total the darts cannot make; the answer {number}.
- `which-holder-most` (target): the board whose darts or hoops score the most; question `{"ask": "which-holder-most"}`; givens none; reads every board, each with a label of its own; a tie has no answer; the answer {text: "<label>"}, so text options written as the labels, and the fifth option "It cannot be told", `{"undecided": true}`, never the key.
- `which-holder-fewest` (target): the board whose darts or hoops score the fewest; as `which-holder-most` in every other way.

## Not allowed
- a number above 100 anywhere, a wall of more than 4 rows, a figure beyond a triangle of 4 a side, a cross of arm 2 or a grid of 3 by 3;
- a wall of 4 rows that shows fewer than two of its bottom bricks;
- the product rule, a times sign, or any rule but adding;
- a puzzle with two answers: the solver must find exactly one number for the asked place;
- a board with darts in a task about totals, a board without a label when boards are compared, or more than four boards;
- more than 4 darts on a board, more than 4 hoops on a peg, or rings scoring 0;
- darts aimed at anything but a board (no animals, no people).
