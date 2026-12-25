---
id: rows-and-columns
title: Rows, columns and magic squares
prerequisites: [digits]
kinds: [puzzlegrid, magic]
picture: 100
solver: [magic, puzzlegrid]
questions: [slot, line-sum, in-cell, asked-sum]
read_off: []
answer: both
limits: {"asks:line-sum": {most: 0, until: 1}, "asks:asked-sum": {most: 0, until: 2}}
---

## Idea
In a magic square every row, every column and both diagonals add up to one number. When that number is told,
or a line is full, each gap follows by taking away; here nobody tells it. Two lines that cross share a
place. Whatever stands there is in both, so cross it out: what is left of one line equals what is left of
the other. A row of ?, 7 and 12 and a column of the same ?, 10 and a gap give 7 + 12 = 10 + gap, so the
gap is 9, though ? is never found. The olympiad step does this with many lines at once. The two diagonals and the
middle column are three lines, and they hold the top row, the bottom row and three middles; cross out two
lines on both sides, and one line is three middles; so the two ends of a diagonal are two middles. Nine numbers, each used once, tell the sum too: 3, 6 … 27
make 135, one of the three rows 45. The other half of the topic is the square in which each thing stands once in every row and
column. Grade 3 does it with four things, square blocks, small sums and signs; here the blocks have crooked
edges, the squares grow to 5 by 5, and the towers are counted from several sides. The step is the
same: a place is told by all its lines together, never by one. Crosses, stars and rings are number-puzzles; who
has which thing is ordering; how many ways a square can be filled is enumeration.

## The learner can
- cross out the place two lines share and find a gap from what is left, with no sum told;
- say that one line of a magic square of three is three times its middle, and use it both ways;
- find the middle as half of what the two ends of a diagonal make;
- find the sum of a line from all nine numbers, a third of their total;
- fill a magic square of three or four, one line after another, and check both diagonals;
- fill a square of 4 or 5 with crooked blocks, beginning where a thing has only one place left;
- see where a number must go in a row, a column or a block because every other place there sees it already;
- place towers by the numbers outside, 1 where the tallest stands first and all of them for a rising row;
- find the sum of two places when neither is sure.

## Harder
- magic squares: the shared place empty, one comparison (1) → a gap found by two comparisons, or the sum of a line
  from all nine numbers (2) → the nine numbers told and two of them placed, or the sum of a line from the middle
  alone (3) → a square of four with one line full and four gaps (3) → the middle and two numbers of one line shown,
  nothing told (4) → the two ends of a diagonal in place of the middle (5)
- numbers below 100 (1) → tens and hundreds, or a step of 3, 4 or 25 (2 to 5), the largest below 1000
- once in every line: 4 by 4 with crooked blocks, two steps (1, 2) → 5 by 5 with crooked blocks, three steps (3) →
  five steps, no place sure at first sight (4)
- towers in a square of 4 with one more clue (3) → in a square of 5, seen from two or three sides (4, 5)
- frames with a sum inside crooked blocks (3, 4); two places asked together (3)
- things → numbers from difficulty 2
- a spread of the 21: 10 magic squares, 7 squares with blocks, 3 of towers, 1 with two places asked
- stories: beds of a garden, numbered tiles of a floor, drawers of a chest, lockers in a hall, windows of a house, a
  town of towers, a tray of nine cups

## Examples
1. **Difficulty 1.** "This is a magic square: every row, every column and both diagonals add up to the same
   number. Which number goes in the place with the question mark?"
   Picture: magic — shape grid, 3 by 3, `diagonals` true; row by row: empty, 16, 9; 12, empty, empty; ?, empty,
   empty; no sums, no cards. Solution picture: 8, 16, 9; 12, 11, 10; 13, 6, 14.
   Answer: 13 (the top row and the first column share the corner; 16 + 9 = 25 is what 12 and ? make; 25 − 12).
   Options: 5, 8, 11, 13, 25.
   Trap: 5 (reversed-relation: 16 is 4 more than 12, so the other number must be 4 more than 9, not 4 less); 8
   (wrong-part: finds the corner the two lines share); 11 (wrong-part: finds the middle of the square); 25
   (stopped-early: gives what 16 and 9 make).
   Given: `{"ask": "slot"}`, no givens; number options.
2. **Difficulty 2.** "A class paints the 16 windows of a hall. Each row and each column gets a sun, a moon, a star
   and a snowflake. Each block with thick lines gets all four too. Which picture goes in the window with the question
   mark?"
   Picture: puzzlegrid, rule latin, 4 by 4, `symbols` `nature.sun`, `nature.moon`, `nature.star`,
   `nature.snowflake`; `regions` "aaab", "acbb", "ccbd", "cddd"; row 1 empty, star, snowflake, ?; row 2 empty,
   empty, star, empty; row 3 all empty; row 4 empty, empty, sun, empty. Solution: the square filled.
   Answer: the sun (column 3 lacks only the moon, in row 3; that window is in the block of the "?", so there the
   moon is taken; row 1 leaves the sun). Options: sun, moon, star, snowflake, It cannot be told.
   Trap: moon (half-checked: fits the row and the column, but the block has its moon); star (one-clue-only:
   looks down the last column alone); snowflake (ignored-condition: puts a second snowflake in the row); It cannot be
   told (stopped-early: sees two pictures left in the row and does not fill column 3).
   Given: `{"ask": "in-cell"}`, no givens; thing options and `{"undecided": true}`.
3. **Difficulty 3.** "The numbers 10, 15, 20 and so on up to 50 stand in this magic square, each once. Every row,
   every column and both diagonals add up to the same number. Which number goes in the place with the question
   mark?"
   Picture: magic — shape grid, 3 by 3, `diagonals` true; row 1 is 45, ?, 35, the other six empty; `pool` 10, 15, 20,
   25, 30, 40, 50. Solution picture: 45, 10, 35; 20, 30, 40; 25, 50, 15.
   Answer: 10 (all nine make 270; three rows hold each number once, so a row is 270 ÷ 3 = 90; 90 − 45 − 35).
   Options: 10, 15, 20, 30, 90.
   Trap: 15 (half-checked: the row makes 95, and 15 + 30 + 50 does too, but the other lines cannot); 20
   (half-checked: the row and the middle column can both make 100, the others cannot); 30 (wrong-part: gives the
   number of the middle place); 90 (stopped-early: gives the sum of a row).
   Given: `{"ask": "slot"}`, no givens; number options.
4. **Difficulty 4.** "A chest has 25 small drawers. Each row and each column has the numbers 1 to 5 once. Thick
   lines make five blocks, and each block has the numbers 1 to 5 once too. Which number belongs on the drawer with
   the question mark?"
   Picture: puzzlegrid, rule latin, 5 by 5; `regions` "aabbb", "aacbb", "acccd", "eecdd", "eeedd"; 3 at [1, 1], 4 at
   [2, 4], 5 at [4, 1], 5 at [5, 4], ? at [4, 3], all others empty. Solution: the square filled in one of its ways.
   Answer: 4 (the block with [2, 4] has its 4, so the 4 of row 1 is at [1, 2]; column 1 has a 5, so the 5 of the first
   block is at [2, 2]; so the 5 of row 3 is at [3, 3]; now the middle block has one place left for its 4).
   Options: 1, 2, 4, 5, It cannot be told.
   Trap: 1 (half-checked: fits the row and the column, but then the middle block has no place for its 4); 2
   (half-checked: the same, the block is not looked at); 5 (ignored-condition: puts a second 5 in the row); It cannot
   be told (stopped-early: finds nothing for the place itself and does not begin with the 4 of row 1).
   Given: `{"ask": "in-cell"}`, no givens; number options and `{"undecided": true}`.
5. **Difficulty 5.** "Only three numbers can still be read in a magic square on an old wall. Every row, every
   column and both diagonals added up to the same number. Which number stood at the question mark?"
   Picture: magic — shape grid, 3 by 3, `diagonals` true; row 1 is 31, ?, 26; row 3 ends in 17; the other five empty;
   no sums, no cards. Solution picture: 31, 15, 26; 19, 24, 29; 22, 33, 17.
   Answer: 15 (the two diagonals and the middle column hold the top row, the bottom row and three middles, so one line
   is three middles; the ends 31 and 17 of a diagonal make 48, two middles, so the middle is 24 and a line 72; 72 − 31 −
   26). Options: 15, 20, 24, 57, 72.
   Trap: 20 (diagonal-forgotten: rows and columns of 77 can be made with it, the diagonals not); 24 (wrong-part: finds
   the middle and stops there); 57 (stopped-early: gives what 31 and 26 make); 72 (stopped-early: gives the sum of a
   line).
   Given: `{"ask": "slot"}`, no givens; number options.

## Mistakes
- half-checked: a number right for two of its lines and wrong for the third: the row and the column but not the block, the row and one column but not the others.
- one-clue-only: takes what one row, one column or one number outside allows and does not look at the line that crosses it.
- wrong-part: finds the shared place, the middle or the place across, not the one asked.
- stopped-early: gives the sum of a line or of two numbers, or says it cannot be told before the first sure place is filled.
- ignored-condition: puts a thing a second time in a line or a block, or uses one of the nine numbers twice.
- reversed-relation: makes the gap smaller by the difference where it must be larger, or counts towers from the other side.
- diagonal-forgotten: makes the rows and the columns equal and never adds up a diagonal.

## Ways
- cross-out-the-same: finds two lines that share an empty place, crosses it out in both and compares what is left. The goal for a magic square with no sum told.
- start-where-one-fits: looks for the line or the block where one thing has only one place, fills it, and looks again. The goal for each thing once.
- mark-off: writes small what a place can still take and crosses out what its row, column and block hold, or crosses out the numbers already placed.
- chain: follows one sure number to the next and says each step. Good for blocks and towers.
- try: puts one of two numbers in and follows it until a line breaks its rule. Good for the last two, and for checking diagonals.

## How to explain
Nobody has told you the sum, and you may not need it. Find two lines that cross in an empty place. That place is in
both, so cover it with your finger: what is left of the first line must be as much as what is left of the second. If you
do need the sum, look at the lines through the middle. Where each thing stands once, do not begin at the question
mark. Take one number and ask where it can go in a row or in a block; the places that see it already are out. Write it in
when one place is left, and look again. At the end check the row, the column, the block and both diagonals.

## Pictures
- magic, shape grid with `diagonals` true: 3 by 3, or 4 by 4 with a full line and at most four gaps. `slots` hold
  numbers, empty places and one {"ask": true}, or none for `line-sum`. In a square of three at least three numbers are
  shown, two where the nine cards are named, and one or none where the sum is asked. A place
  shows a number to 10 000; keep below 1000.
- `pool` only where the statement names the nine numbers: the cards still to place, in order. No `sums` tags. A square
  of four may have its sum told in the statement in place of the full line, at most twice in the topic.
- puzzlegrid, rule latin: 4 by 4 or 5 by 5; `symbols`, four or five things that differ at a glance, or none for numbers;
  `regions`, as many blocks as rows, each in one piece, with crooked edges; `cages`, at most three frames of two places;
  `seen`, at most six numbers outside. At most two kinds of clue, and the statement says each rule in one sentence.
- A square of 5 is the largest a phone shows well; it holds numbers, not things.
- From difficulty 3 every number given in a square of blocks has its use: without it the "?" could be another.
- Never drawn: the sum of a line that is not told, small numbers of what a place can take, a place coloured as the first
  one. The solution's picture is the square filled. A magic square may colour the two lines compared, each place as
  `{"value": 16, "fill": "yellow"}`; a square of blocks takes no colour.
- No read-off question: the words name each place that holds something, never what goes at the "?".

## Questions
- `slot` (magic): the number of the one asked place, all lines equal; no members; givens `{"sum": n}` only when the statement tells the sum, for a square of four alone; reads the places and the cards; the answer {number}; not proved when two numbers fit. With a `pool`, every filling of the open places by the cards, each once, is tried.
- `slot` where nothing tells the sum: no line is full, and there are no `sums`, no `pool` and no givens. The lines are then equations with one unknown sum. Proved when they alone give the asked place one whole number from 0 to 10 000, and some filling of the other open places with whole numbers from 0 to 10 000 makes every line equal; the other places and the sum need not be decided. Not proved when the equations leave the asked place open: up to ten numbers it can take are then named; no answer when they contradict each other or the number is no whole one. Examples, grid of 3 by 3 with `diagonals`: [empty, 16, 9, 12, empty, empty, ?, empty, empty] gives 13; [31, ?, 26, empty, 24, empty, empty, empty, empty] gives 15, and so does [31, ?, 26, empty, empty, empty, empty, empty, 17]; [empty, 16, ?, 12, empty, empty, empty, empty, empty] is not proved.
- `line-sum` (magic): what each line adds up to, nothing telling it. Here it serves the grid: no members, no givens; from a `pool` of number cards, one for each open place, or, with no `pool`, from the lines as equations. The answer {number}. Refused: `sums`, a `sum` in the givens, an {"ask": true} in a place, a line of numbers alone, more or fewer cards than open places. Examples, grid of 3 by 3 with `diagonals`: only the middle shown, 24, gives 72; all empty with cards 10, 15 … 50 gives 90.
- `in-cell` (puzzlegrid): what stands at the one "?" in every filling that keeps the rows, the columns and all clues; no members, no givens; reads the places, `symbols`, `regions`, `cages`, `signs` and `seen`; the answer {number} for numbers, {thing} for things; fillings that differ there give no key. The search stops after 1000 fillings and then proves nothing, for `asked-sum` too, even where the row alone decides: a square of 5 with one row filled and no blocks is not proved. Put in more numbers, blocks or frames.
- `asked-sum` (puzzlegrid): what two or three places with "?" add up to, in a square of numbers; no members, no givens; reads what `in-cell` reads; the answer {number} when every filling gives one sum. It does not read a magic grid.

## Not allowed
- a cross, a star, a wheel or a ring: number-puzzles;
- a magic square of 1 to 9, or one of three with its sum told or a full line: grade 3 fills them;
- a square larger than 5 by 5, a magic square larger than 4 by 4, a number above 1000 in a square;
- a square of 4 by 4 with rows and columns alone, or with square blocks and nothing else: grade 3's;
- towers below difficulty 3, a square of 5 below 3, `asked-sum` below 3;
- a square with no filling, or a "?" that two fillings fill differently; "It cannot be told" is never the key;
- more than six places to fill before the "?", or one that opens only by trying far ahead;
- the rule "one line is three times the middle" told in the statement, or a letter for the unknown sum;
- a table of children and their things, "how many ways can it be filled": ordering and enumeration.
