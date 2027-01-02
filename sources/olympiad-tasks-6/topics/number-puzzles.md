---
id: number-puzzles
title: Numbers in cells
prerequisites: [primes-and-factors]
types: [overlap-drops-out, cover-by-known-sums, one-from-each-row, strictest-clue-first, exponents-add]
kinds: [grid, magic, puzzlegrid, pyramid]
picture: 80
solver: [grid, magic, puzzlegrid, pyramid]
questions: [from-windows, one-from-each, asked-sum, slot, line-sum, largest-sum, in-cell, brick]
read_off: []
answer: number
limits: {"asks:largest-sum": {most: 0, until: 3}, "wall-rows": 4}
---

## Idea
Numbers stand in the cells of a table or a figure, and each of the five types looks at the same cells in another way. Grade 5 added all the lines, counted the shared places twice, and bounded the sum of a line; that is known here. Grade 6 no longer asks what
is shared, but which pieces to compare, to put together or to take apart, so that nearly everything falls away.

`overlap-drops-out`: two windows with equal sums lie partly over one another. Cross out the common part, and what is left of the one equals what is left of the other. In a row where any three neighbours make the same, the first and the fourth are equal, then the
second and the fifth: the row repeats. The sign: "any three side by side". Two pieces are compared here; in `cover-by-known-sums` pieces are put together. In `rule-runs-round`, of the topic remainders, a rule is told and the repeat is seen; here it has to be found from equal sums.

`cover-by-known-sums`: choose pieces with known sums so that they cover the whole figure once, all but the cell that is asked, or cover it twice in one place, which is then taken off. In a row of seven where any three neighbours make 10 and all make 24, two pieces cover six cells,
and the one that is left holds 4. The child finds the pieces; no frame is drawn. The sign: many known sums, one of them of a large part.

`one-from-each-row`: a table in which one cell is taken from each row and each column. Each number is a part that belongs to its row and a part that belongs to its column. Every row and every column is used once, so the total is always the same. In the table 1, 2 / 11, 12 it is 13 both ways. The sign: "no two in the same row or
column". In `sum-is-a-product`, of the topic into-a-product, all products are added; here one choice is made, and numbers are added, or multiplied in a table of products.

`strictest-clue-first`: the clues are not equally strong. Compare them before the first number is written, and begin with the one that leaves the least choice: a 7 or a 5 in a product, a zero, a full row, a line with one filling only. Its twins begin elsewhere: `few-neighbours-first` with a number that
fits beside few others, `through-every-room` with a place that has few ways in; both are of the topics where-to-start and paths. Here the strength of a clue is weighed.

`exponents-add`: where powers of one number are multiplied, count how often that number is a factor, and products turn into sums. Put 0, 1, 2, 3 for 1, 2, 4, 8: a figure with equal products becomes one with equal sums. Its twin `even-exponents`, of the topic primes-and-factors, asks whether such counts are even; here they
are added along the lines. Where a line can simply be divided out, the step is not needed.

## The learner can
- lay one window on another, strike out what both hold, and say which cells are equal;
- carry an equality of two cells along a whole row, or across a table of blocks;
- cover a figure with pieces of known sum, all but one cell, and take off what is covered twice;
- use rows and columns together, one kind added and the other taken away;
- split the numbers of a table into a part of the row and a part of the column, and find a total or a hidden number by it;
- compare the clues of a puzzle and begin with the one that allows the fewest numbers;
- work out a square of products by the numbers that only one row and one column can hold;
- put the count of equal factors in place of a number, solve the figure with sums, and turn back at the end.

## Harder
- `overlap-drops-out`: a row of eight with three numbers shown, the sum of a window asked (1) → two long windows with different sums, 31 and 27, that share their middle; a row whose windows hold four (2) → every block of 2 by 2 in a square of 3 makes the same, three corners 9, 4 and 7 are shown; five cells where any three make 12 and any four 17 (3) → blocks
  of 2 by 2 in a table of 3 by 5, the far corner (4)
- `cover-by-known-sums`: ten cells, any three neighbours 14, the first 5, all together asked (1) → two rows and a column that crosses them; a square of 3 by 3 whose 2 by 2 blocks make 20, all 47, its middle 5 shown, two opposite corners together: two blocks that share the middle (2) → a square of 4 by 4 where any strip of three makes 12 and all make 67, a corner asked; or the four corners of a square whose 2 by 2 blocks and whose middle row and column are told (3) → a square of 4 by 4 with every row, column and diagonal 30, the corners
  together; a square of 5 by 5 whose 3 by 3 blocks, middle row, middle column and whole are told: four blocks, less the two lines, less the whole, leave the middle (4)
- `one-from-each-row`: a block of 3 by 3 days of a calendar (1) → the numbers 3, 6, 9 … 48 in four rows (2) → only the first row and the first column shown; one number smudged (3) → a table of products, where the chosen numbers are multiplied (4) → a table of 1 to 16 in which the 1 and the 16 have changed places, the largest total (5)
- `strictest-clue-first`: six cards in two rows, products at the edges (1) → eight cards in two rows; a square with each number once and two cages, one of which has one filling (2) → signs or towers, where a tower row seen in full comes first (3) → nine cards (4) → twelve cards 1 to 12 in three rows, with 11, 7 and the two fives (5)
- `exponents-add`: a cross with 1, 4, 8, 16, 64 where only equal products are told; a wall of bricks that are multiplied, 8192 at the top (2) → nine powers of two in a square with diagonals, two at the sides shown, a corner asked; the numbers 1, 2, 3, 4, 6, 9, 12, 18, 36, where twos and threes are counted apart (3) → a triangle with 1 to 32, the largest product of a side (4) →
  a square frame with eight cards, where the best total does not share out (5)
- stories: baskets, lockers, lamps of a corridor, seats of a boat, a page of a calendar, drawers of a cupboard, tiles with holes, plates round a table, a board of a game, a wall of drums, stalls of a market

## Examples
1. **Difficulty 1, `overlap-drops-out`.** "Eight boxes stand side by side. Any three boxes next to each other hold the same number of marbles together. The picture shows how many marbles are in three of the boxes. How many marbles do three boxes next to each other hold together?"
   Picture: grid — one row of eight cells "7", "", "2", "", "", "", "", "5". Solution picture: the row filled, 7, 5, 2, 7, 5, 2, 7, 5.
   Answer: 14 (boxes 2 to 4 and boxes 3 to 5 share two boxes, so box 2 and box 5 are equal, and box 8 too; 7 + 5 + 2). Options: 5, 9, 12, 14, 16.
   Trap: 5 (stopped-early: gives the second box); 9 (stopped-early: adds 7 and 2 and leaves the box between them out); 12 (one-clue-only: adds 7 and 5 and forgets the 2); 16 (one-clue-only: puts a second 7 in the empty box and never looks at the last one).
   Given: `{"ask": "from-windows", "want": "window"}` (grid), givens `{"windows": [{"size": [1, 3]}]}`; number options.
2. **Difficulty 2, `cover-by-known-sums`.** "Nine baskets stand in a square. The numbers at the edge tell how many apples each row and each column of baskets holds. One basket shows how many apples lie in it. How many apples are in the four corner baskets together?"
   Picture: magic — shape grid, 3 by 3, the corners asked, the middle 5, the others empty; `sums` rows 20, 18, 24 and columns 21, 17, 24. Solution picture: the same, the corners empty on yellow.
   Answer: 32 (the top and the bottom row make 44; the middle column without its middle is the part to take off, 17 − 5 = 12). Options: 27, 30, 32, 44, 57.
   Trap: 27 (shared-once: takes off the whole middle column, 44 − 17); 30 (stopped-early: gives the five baskets of the cross); 44 (stopped-early: gives the two rows); 57 (one-clue-only: takes only the middle basket from all 62 apples).
   Given: `{"ask": "asked-sum"}` (magic), no givens; number options.
3. **Difficulty 3, `one-from-each-row`.** "A card for a trick has 16 numbers, but 9 of them are covered. Choose four cells so that no two are in the same row or the same column. Add their numbers. The trick is that the sum is the same for every such choice. What is this sum?"
   Picture: grid — 4 by 4, the first row "7", "12", "9", "14", the first column "7", "12", "4", "15", the other nine cells empty. Solution picture: the table filled, its rows 7, 12, 9, 14; 12, 17, 14, 19; 4, 9, 6, 11; 15, 20, 17, 22.
   Answer: 52 (two cells against the two that cross them show that each row is the first row and a fixed number more: 5, 3 less, 8; so the cells from corner to corner are 7, 17, 6 and 22). Options: 38, 42, 52, 73, 80.
   Trap: 38 (one-clue-only: adds the first column); 42 (one-clue-only: adds the first row); 73 (shared-once: adds all the numbers that are shown, and the 7 should be taken off three times more); 80 (stopped-early: adds the row and the column).
   Given: `{"ask": "one-from-each", "want": "total"}` (grid), givens `{"same": "sum"}`; number options.
4. **Difficulty 4, `strictest-clue-first`.** "Put the nine cards into the nine cells, one card in each. Multiply the three numbers of a row or of a column, and you get the number at its edge. Which number belongs in the marked cell?"
   Picture: magic — shape grid, 3 by 3, `rule` "product", all cells empty, the last of the middle row asked; `sums` rows 80, 270, 168 and columns 84, 160, 270; `pool` 2, 3, 4, 5, 6, 7, 8, 9, 10. Solution picture: the rows 2, 4, 10; 6, 5, 9; 7, 8, 3, the 9 on yellow, no cards.
   Answer: 9 (7 goes into 168 and 84 alone, so it stands bottom left; the other two of its row make 24, and the middle one must go into 160: 8 or 4; with 4 the 5 would be needed twice, so 8 and 3; then 3 × 9 × 10 is the last column, and the 10 belongs in the row of 80, which 9 does not go into). Options: 3, 5, 6, 9, 10.
   Trap: 3 (one-clue-only: 3, 9 and 10 fill the column, and the row of 168 is not asked where the 3 goes); 5 (one-clue-only: looks at the row of 270 alone); 6 (half-checked: 5, 6 and 9 make the row, but 6 does not fit the column beside 7); 10 (half-checked: 10, 9 and 3 make the column, but the row then needs the 9 and the 3 again).
   Given: `{"ask": "slot"}` (magic), no givens; number options.
5. **Difficulty 5, `exponents-add`.** "Eight cards show 1, 2, 4, 8, 16, 32, 64 and 128. Lay them round a square: one on each corner and one in the middle of each side. Multiply the three numbers along each side. All four products must be equal. What is the largest product that you can get?"
   No picture. Hidden scene: magic — shape square, `perSide` 3, `rule` "product", eight empty places, `pool` the eight cards. Solution picture: clockwise from the top left 4, 8, 128, 1, 32, 2, 64, 16.
   Answer: 4096 (instead of each number write how many twos make it: 0 to 7, in all 28; the corners count twice, and at the most they add 7 + 6 + 5 + 4 = 22; 50 does not share by four, 48 does: 12 twos a side; 4 × 8 × 128). Options: 12, 512, 2048, 4096, 8192.
   Trap: 12 (stopped-early: gives how many twos are in a product); 512 (first-found-not-best: lays small numbers on the corners, 9 twos a side); 2048 (first-found-not-best: stops at 11 twos a side); 8192 (bound-without-example: takes 13 twos a side, for which the corners would need 24).
   Given: `{"ask": "largest-sum", "which": "most"}` (magic), no givens; number options.

## Mistakes
- stopped-early: gives a cell or a sum found on the way, or the pieces before the overlap is taken off.
- one-clue-only: answers from one window, one row or one side, and does not ask the others.
- shared-once: forgets that a cell lies in two pieces, and takes too much off or too little.
- half-checked: makes a row right and not the column that crosses it.
- first-found-not-best: takes the first filling for the one with the largest product or sum.
- bound-without-example: gives a product that no laying of the cards reaches.
- diagonal-forgotten: makes the rows and the columns right and leaves out a diagonal.
- powers-multiplied: multiplies the counts of twos where they are added.

## Ways
- cross-out-the-same: lays one window over another and strikes out the cells that both hold. The topic's own way.
- all-against-lines: puts pieces of known sum together until they cover the figure, and takes off what lies there twice.
- fewest-choices-first: weighs the clues and begins with the one that leaves the fewest numbers.
- count-each-prime: writes for each number how often two, or three, is a factor of it, and adds along the lines.
- bound-then-example: shows how large it can be at most, and then lays cards that reach it. The goal for the largest product.
- start-where-one-fits: fills a cell in which one number can stand, and looks again.

## How to explain
Do not fill in numbers yet. Look at the figure as if the cells were covered. Do two pieces lie over one another? Strike out what both hold: what remains must be equal. Do you know the sums of many pieces? Try to cover everything
with them, and see which cell stays free, or which lies under two pieces. Is one number taken from each row and column? Then ask what the row gives to its numbers and what the column gives. Are the lines multiplied? Look for a
number that goes into few products, or write down how many twos are in each. And when the last cell is filled, go along every line once more.

## Pictures
- grid: a row of at most eight cells, a table of at most 5 by 5, a number of at most three digits in a cell, an empty cell for an unknown one, a "?" for the asked one; labels to the right and below for sums of rows and columns. The kind has ten columns, but with nine or ten the numbers come out small on a phone: such a row is told in words.
- magic: a grid of 3 by 3, 2 by 4 or 3 by 4 with the sums or products at its edges, a cross, a triangle or a square frame; at most 12 cards in `pool`. A search of `slot` and `asked-sum` stops after a million tries: 4 by 4 with sums alone is too much, and goes to `from-windows`.
- puzzlegrid, rule latin: 4 by 4 or 5 by 5, with cages, signs or towers. pyramid: three or four rows, `rule` "product".
- 22 to 26 of the 30 tasks show the figure; the others tell a short row or a frame in words.
- Never drawn: a window, a cover, an overlap, a cell that equals another, the part of a row or a column, the counts of twos, and a mark at the strictest clue. The statement tells that the lines are multiplied, for the picture's words do not. The solution's picture is the figure filled in.
- Read-off: none.

## Questions
- `from-windows` (grid): cells whose sums are told for windows, proved by the equalities alone. Member `want`: "asked", what the cells with "?" make together, one to six of them; "window", the sum of the one entry of `windows` that has no `sum`, no "?"; "all", what all the cells make, no "?". Reads every cell, a whole number from 0 to 10 000, "" or a "?", and `rightLabels` and
  `bottomLabels` as the sums of the rows and the columns; 1 to 10 rows, 2 to 10 columns; a cell left out, a thing, walls and a path are refused. Givens, one at least unless labels are there: `windows`, 1 to 3 of `{"size": [rows, columns], "turned": true, "sum": n}`: every place where such a block fits, and with `turned`, refused for a square block, the block lying the other way too; without `sum` all the windows of the entry make one sum that
  nothing tells; `diagonals`, a number, both diagonals of a square grid; `parts`, 1 to 8 of `{"from": [row, column], "to": [row, column], "sum": n}`, blocks by two corners; `all`, the sum of everything. {number}: proved where the equalities fix it and whole numbers from 0 fill the cells; no answer where none do; not proved where only the cells' being whole would settle it.
  Example 1: 14. 3 by 3, [2, 2], corners 9, 4 and 7, the last asked: 2. 1 by 5, [1, 3] 12 and [1, 4] 17, the middle: 2. 1 by 10, [1, 3] 14, first 5, all: 47. 4 by 4, [1, 3] turned 12, all 67, a corner: 7. 4 by 4, [1, 4] turned 30, diagonals 30, the corners: 30. 3 by 3, [2, 2] 20, all 47, the middle 5 shown, [1, 3] and [3, 1] asked: 12. 5 by 5, [3, 3] 51, `parts` the third row 35 and the third column 29, all 133, the middle: 7.
- `one-from-each` (grid): one cell from every row and every column of a square table of 3 to 8 rows. Member `want`: "total", what every choice makes, no "?"; "cell", the number at the one "?"; "most" or "least", the largest or the smallest sum of a choice. Given `same`, "sum" or "product": the statement tells that every choice gives one total; then cells may be empty, and the table is taken as a part of the row
  and a part of the column, added or multiplied; needed for total and cell, refused for most and least, where every cell shows a number. Cells hold whole numbers from 0 to 10 000, from 1 for a product; sums beside the table are refused. {number}; not proved where the numbers shown leave the answer open; no answer where they contradict the trick.
  Example 3: 52. The same table, a "?" at [2, 3]: cell 14. 1 to 16 in rows, 16 and 1 changed: most 49.
- `asked-sum` (magic): what two to six marked cells make together; reads the cells and `sums`; {number}; refused for a figure of products and for one line whose sum is told.
- `slot` (magic): the number of the one marked cell; `rule` "product" with `sums` and `pool`; givens `{"sum": n}` where the statement tells one product of all lines; {number}. A tag on a grid is 99 999 at most. 2 by 3, cards 1 to 6, rows 30, 24, columns 10, 18, 4, the middle of the first row: 6. 3 by 4, cards 1 to 12, rows 792, 840, 720, columns 10, 756, 880, 72, the second of the second row: 7. The cross 1, 4, 8, 16, 64
  with equal products: 8. The nine powers from 2 to 512 with diagonals, 128 in the middle of the first row, 512 at the start of the second, the first corner: 4; the two shown are left out of `pool`.
- `line-sum` (magic): the one product, or sum, that all lines have: the numbers 1, 2, 3, 4, 6, 9, 12, 18, 36 with diagonals: 216. At most nine open places with products.
- `largest-sum` (magic): the largest or the smallest product that all lines can have, `which`; needs `pool`, at most nine open places; a product is 1 000 000 at most. The triangle with 1 to 32: 512.
- `in-cell` (puzzlegrid): what stands at the one "?" of a square with each number once; cages, signs and towers as the kind has them.
- `brick` (pyramid): the asked brick of a wall with products: bottom 8, ?, 4, 2 under 8192 at the top: 2.
- Not proved by any solver: that the cells may be crossed out or covered so, and in which order the clues are best taken. The writer shows it in the solution.

## Not allowed
- the sum of all lines against the sum of all numbers, a square of 3 by 3 with sums and a middle found as a third of a line, a wall of sums, a figure of sums with the largest line: grade 5's;
- exponents outside a figure: primes-and-factors'; what a digit is worth: digits'; a number of fillings: enumeration's;
- the words "window", "cover", "overlap" or "exponent" in a statement; say "any three side by side", "how many twos";
- a line of products that is full but for the asked cell, where it is simply divided out;
- a table whose rule is told, or a trick for which the child may add any choice it sees: cover cells so that no whole choice is shown;
- a magic square of 1, 2, 4 … 256 with its middle asked, strips of three in a square of 5 by 5 with its middle asked, the numbers 1 to 9 in a magic square, 1 to 25 in a table, 1 to 64 on a chessboard: they stand in many books;
- two numbers that fit the asked cell; a strictest clue that is not stricter than the others;
- a number below zero in a cell, which equal sums may ask for: fill the figure first; a fraction in a cell.
