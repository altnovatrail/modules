---
id: number-puzzles
title: Number figures
prerequisites: [digits]
kinds: [magic, pyramid, puzzlegrid]
picture: 90
solver: [magic, pyramid, puzzlegrid]
questions: [line-sum, largest-sum, slot, asked-sum, brick, in-cell]
read_off: []
answer: number
limits: {"wall-rows": 5, "asks:largest-sum": {most: 0, until: 1}, "asks:brick": {most: 0, until: 1}}
told:
  - {says: "cards make \\d+", until: 1}
---

## Idea
Numbers stand in a figure whose lines share places. A place on two lines is counted twice when all the lines are added,
and this one fact tells almost everything. In a triangle with three numbers on a side the corners are shared: with 5, 8
and 2 in the corners and the cards 4, 7 and 10 between them, all the numbers make 36, the corners come once more, 36 + 15 =
51, and each side has 17, though no card is placed yet. Turned round, the sum of a side tells what the corners make
together. The olympiad step has two halves. First a bound: the sides are largest when the largest cards stand where they
count twice, but the whole must also share out equally. Then an example: the cards left must really fit, and if they do
not, the next smaller sum is tried. The same count works elsewhere. In a wall of four rows the two middle bricks at the
bottom reach the top three times each and the end bricks once, so 14, ?, 9, 21 under a top of 110 give 62 and three times
the brick. In a square with the numbers 1 to 5 once in each row, a row makes 15, so frames that cover two rows and one
place more tell that place. And lines may be multiplied: 2 × 12 and 4 × 6 are equal, so 3 stands in the middle of a cross
whose lines each multiply to 72. This topic leaves to grade 4 the shared place found from the sum of the cards, a wall with a way
down from the top, and a gap of a magic square from two lines that cross; it takes from rows-and-columns the magic square and the square with each thing once, with frames that
are added up. Every largest and smallest but the sum of a line is largest-smallest's; a digit under a letter is
missing-digits', a thing that stands for a number shape-sums'.

## The learner can
- say on how many lines each place of a triangle, a square, a star, a wheel or a cross lies;
- find the sum of a line from all the numbers and the shared places, and the shared places from the sum of a line;
- find the largest or the smallest sum of a line: the bound, what shares out equally, and a filling that reaches it;
- find a number when only this is told, that all the lines are equal;
- do the same with products: find the pairs of cards with one product, and what stands where they meet;
- say how often each bottom brick of a wall is counted in the top one, up to five rows;
- find a place that sticks out of a row, a column or a block by adding the frames;
- find a number of a magic square whose lines are multiplied, or from the two ends of a diagonal, which make two middles.

## Harder
- the shared numbers shown and a line's sum asked (1) → a line's sum told, what the shared places make together asked (2)
  → only the equal lines told, one number asked (3) → two figures' worth of steps: the sum first, then a place (4)
- the largest or smallest sum where the best cards fit at once (2) → where the first total does not share out (3) → where
  one total shares out and the cards still do not fit (4) → with two shared places already filled (5)
- products: a cross with the product told (2) → a triangle with one product told (3) → only equal products told (4)
- wall: two bricks beside each other known in no row (2) → four rows, only the bottom and the top (3) → five rows (4)
- each thing once: a square of 5 with a frame that sticks out of one row (2, 3) → out of two rows or a block (4)
- magic squares: the sum told by the two ends of a diagonal (2) → products, with a line full or the product told (3) → products,
  only the nine cards told (4)
- a spread of the 21: 7 figures with sums, 4 with products, 3 magic squares, 4 squares with each number once, 3 walls
- stories: flower beds round a park, drums on two paths, lamps on a star, tents, boats at piers, lamps in a wall, plates
  round a table, lockers, windows, stalls of a market, bells on a frame, stepping stones

## Examples
1. **Difficulty 1.** "Six flower beds lie round a park with three sides. The beds at the corners have their tulips
   already. The cards tell how many tulips the other three beds get. Every side must have the same number of tulips. How
   many tulips does each side have?"
   Picture: magic — shape triangle, `perSide` 3, clockwise from the top 5, empty, 8, empty, 2, empty; `pool` 4, 7, 10.
   Solution picture: 5, 4, 8, 7, 2, 10, the corners in a colour.
   Answer: 17 (all six beds make 36; the corners stand on two sides, 36 + 15 = 51; 51 ÷ 3). Options: 12, 17, 23, 36, 51.
   Trap: 12 (shared-once: shares 36 by the three sides, the corners counted once); 23 (one-clue-only: puts the largest
   card between 5 and 8 and never looks at the other sides); 36 (stopped-early: adds the six beds and stops); 51
   (stopped-early: gives the three sides together).
   Given: `{"ask": "line-sum"}` (magic), no givens; number options.
2. **Difficulty 2.** "Put the five cards in the five places of the cross. Multiply the three numbers of the row, and the
   product is 72. Multiply the three numbers of the column, and the product is 72 again. Which card goes in the middle?"
   Picture: magic — shape cross, `arm` 1, `rule` "product", the middle ?, the other four empty; `pool` 2, 3, 4, 6, 12.
   Solution picture: the row 4, 3, 6; the column 2, 3, 12.
   Answer: 3 (the ends of the row and the ends of the column have one product; 2 × 12 = 4 × 6 = 24, and 24 × 3 = 72; the
   other such pairs, 2 × 6 = 3 × 4, leave the 12 and make 144). Options: 2, 3, 4, 6, 12.
   Trap: 2 (ignored-condition: 3 × 12 finishes one line, and the other would need the 6 twice); 4 (ignored-condition: 3 and 6
   finish one line, and it uses them for the other too); 6 (half-checked: 3 × 4 × 6 is 72, but
   2 × 12 × 6 is 144); 12 (half-checked: 2 × 3 × 12 is 72, but 4 × 6 × 12 is 288).
   Given: `{"ask": "slot"}` (magic, `rule` "product"), givens `{"sum": 72}`; number options.
3. **Difficulty 3.** "Every brick of this wall holds a lamp. A lamp above the bottom row blinks as many times as the two
   lamps just under it blink together. The numbers tell how often some of the lamps blink. How many times does the lamp with the
   question mark blink?"
   Picture: pyramid — `rule` "sum", `showRule` true, rows from the top [110], two empty, three empty, [14, ?, 9, 21].
   Solution picture: 110; 55, 55; 30, 25, 30; 14, 16, 9, 21.
   Answer: 16 (the end lamps count once in the top one, the two in the middle three times: 14 + 27 + 21 = 62; 110 − 62 =
   48 is three times the lamp). Options: 16, 22, 24, 48, 66.
   Trap: 22 (shared-once: counts the 9 only once, and shares 66 by three); 24 (shared-once: shares 48 by two, since the
   lamp has two others over it); 48 (stopped-early: gives the lamp three times over); 66 (stopped-early: takes 14, 9 and 21
   from the top and stops).
   Given: `{"ask": "brick"}` (pyramid), no givens; number options.
4. **Difficulty 4.** "A sheet has 25 places. Every row and every column has each of the numbers 1 to 5 once. A small number
   in a dashed frame tells what the places in this frame make together. Which number goes at the question mark?"
   Picture: puzzlegrid, rule latin, 5 by 5; 1 at [3, 5], 3 at [4, 4], 5 at [5, 4], ? at [3, 4], all others empty; `cages`
   [1, 1], [1, 2]: 5; [2, 1], [2, 2], [3, 2]: 11; [1, 3], [2, 3]: 5; [1, 4], [1, 5], [2, 4], [2, 5]: 11. Solution picture:
   the square filled, 23415, 45123, 32541, 51234, 14352.
   Answer: 4 (the frames make 5 + 11 + 5 + 11 = 32; rows 1 and 2 make 30, so 2 stands at [3, 2], the place that sticks out;
   the "?" cannot be 1 or 2, of its row, nor 3 or 5, of its column). Options: 1, 2, 3, 4, 5.
   Trap: 1 (one-clue-only: looks down the column alone, and the row has its 1); 2 (stopped-early: gives the number of the
   place that sticks out, or never adds the frames); 3 (ignored-condition: puts a second 3 in the column); 5
   (ignored-condition: puts a second 5 in the column).
   Given: `{"ask": "in-cell"}` (puzzlegrid), no givens; number options.
5. **Difficulty 5.** "Eight plates with numbers go round the edge of a square table, three along every side. Two plates are
   in their corners already. The cards show the numbers of the other six. Every side of the table must come to the same sum. How
   large can this sum be at most?"
   Picture: magic — shape square, `perSide` 3, clockwise from the top left 3, empty, empty, empty, 4, empty, empty, empty;
   `pool` 8, 9, 10, 14, 15, 16. Solution picture: 3, 9, 16, 8, 4, 14, 10, 15.
   Answer: 28 (all cards make 79, and with 3 and 4 once more 86; the two corners left add to that, and the whole is shared
   by four; 16 and 15 give 117, no; 16 and 14 give 116, 29 a side, but 4 and 14 then need an 11; 16 and 10 give 112, 28 a
   side, and all cards fit). Options: 27, 28, 29, 33, 35.
   Trap: 27 (first-found-not-best: finds a filling with 14 and 8 in the corners and does not look for a larger sum); 29
   (bound-without-example: 116 shares out, but no cards finish the sides); 33 (stopped-early: gives the four corners
   together); 35 (one-clue-only: puts the two largest cards on one side beside the 4).
   Given: `{"ask": "largest-sum", "which": "most"}` (magic), no givens; number options.

## Mistakes
- shared-once: counts a corner, a crossing or a middle brick only once, though it lies on two lines or carries more than one brick.
- half-checked: makes one line right, the row or one side, and does not see that the others fail.
- one-clue-only: fills one line as it likes, or looks at one row or column, and never asks what the others need.
- first-found-not-best: takes the first filling with equal lines for the one with the largest or the smallest sum.
- bound-without-example: gives a sum that shares out equally, though no cards finish the lines.
- ignored-condition: uses a card twice, or puts a number a second time in a row, a column or a block.
- stopped-early: gives all the numbers together, all the lines together, the shared places, or a place found on the way.
- diagonal-forgotten: makes the rows and the columns of a magic square equal and never adds or multiplies a diagonal.

## Ways
- all-against-lines: adds all the numbers once, then all the lines, and reads the shared places off the difference. The topic's own way, for figures, walls and frames.
- middle-first: starts with what the lines share, the corners or the middle, and finishes each line after it.
- bound-then-example: puts the largest numbers in the shared places, sees which totals share out equally, and tries each from the top until the cards fit.
- start-where-one-fits: looks for the place where only one number can still go. Good for squares with each number once.
- mark-off: crosses out each card as it is placed.
- try: finishes the lines with the cards left, to see that a sum can really be made.

## How to explain
Do not place a card yet. Ask of every place: on how many lines does it lie? Add all the numbers once. Now think of all the
lines added together: the corners are in there twice. So the lines hold everything, and the corners once more. If the lines
are to be large, put large numbers where they count twice. But stop and ask: can this whole be shared out equally among the
lines? If not, take a little less. And when it can, you are not done. Lay the cards, side by side, and cross each one out.
Only a figure you have finished shows that the sum can be reached.

## Pictures
- magic: triangle of `perSide` 3 or 4, square of 3 or 4, star of 5 or 6 points, cross of `arm` 1 or 2, wheel of 2 to 4 `lines`,
  grid of 3 by 3 with `diagonals`. A place shows a number to 10 000; keep below 1000. `pool` holds 12 cards at most.
- `largest-sum` tries at most 9 open places, `line-sum` 9, or 12 where the lines are added and fix the sum; with more places, show some numbers.
- pyramid: three to five rows, the bottom row of five bricks; four digits a brick at most. `showRule` up to difficulty 3.
- puzzlegrid, rule latin: 5 by 5 is the largest a phone shows well. At most six frames, each of 2 to 6 places that touch
  along a side; `regions` beside frames only where the frames make a block and one place. Two or three numbers shown at least:
  the solver stops after 1000 fillings and then proves nothing.
- 23 or 24 of the 26 tasks show the figure; two or three tell a triangle, a cross or a wall in words, and the hidden scene is that figure.
- Never drawn: a shared place in a colour, how often a brick counts, the total of the cards, the product or sum of a line that
  the task does not tell. The words of a triangle and a square say that a corner is on two sides; that is no more than the
  picture shows. The solution's picture is the figure filled in, the shared places in a colour.
- No read-off question.

## Questions
- `line-sum` (magic): what each line adds up to, all lines being equal and nothing telling the sum; no members, no givens; reads the places and the cards; `pool` holds as many cards as open places; the answer {number}. Refused: `sums`, a "?" in a place, a line of numbers alone. Not proved where fillings have different sums.
- `largest-sum` (magic): the largest or the smallest sum all lines can have; member `which`, "most" or "least"; no givens; reads the places and the cards; the answer {number}; `pool` as in `line-sum`, at most 9 open places, and some places may show a number.
- `slot` (magic): the number of the one asked place; no members; givens `{"sum": n}` when the statement tells one sum of all lines, none when only their equality is told; reads the places, `sums` and the cards; the answer {number}. It exists for lines that are only told to be equal, with cards — star of 5, 2, empty, 3, 5, 12, empty, ?, 4, empty, 10, cards 6, 8, 11, 14: 14 — and without cards in a grid. Not proved when two numbers fit, as in a triangle with too few numbers and no cards.
- the member `rule: "product"` (magic): every line is multiplied, not added, and all products are equal, to `givens.sum`, to the line's tag in `sums`, or to each other. For `slot`, `line-sum` and `largest-sum`, with the refusals they have for sums, and for every shape. Places and cards hold whole numbers 1 to 10 000, a 0 is refused; a product is at most 1 000 000, a tag in `sums` of a grid at most 99 999, and nothing is proved where the cards could make a larger one on every line. Refused too: `slot` with no cards, no product told and no full line, and `line-sum` with no cards. The picture and its words say nothing of the product: the statement does. Examples: cross of `arm` 1, middle ?, cards 2, 3, 4, 6, 12, `{"sum": 72}`: 3. Triangle of `perSide` 3, all empty, cards 1, 2, 3, 4, 6, 12, `largest-sum` most: 72, least: 24.
- `asked-sum` (magic): what two to six places with {"ask": true} make together, as puzzlegrid's question of this name does; no members; givens `{"sum": n}` or none; reads the places, `sums` and the cards; the answer {number}, proved when every filling gives one total, though each place alone may differ. Refused: one "?" alone, which is `slot`'s, and a figure of any `rule`, product too. Example: triangle of `perSide` 3, the corners asked, the rest empty, cards 2 to 7, `{"sum": 13}`: 12.
- `brick` (pyramid): the number of the asked brick; no members, no givens; reads every row; the answer {number}; up to five rows, sums or, with `rule` "product", products. Bottom 5, 8, ?, 10, 7 under a top of 150, all else empty: 11. A wall whose numbers do not decide the brick is not proved.
- `in-cell` (puzzlegrid): what stands at the one "?" in every filling; no members, no givens; reads the places, `regions` and `cages`; the answer {number}. `asked-sum` (puzzlegrid): what two or three "?" make together, the same way.
- The solver does not prove what the words must tell: that the cards are used once each, and that all lines are equal.

## Not allowed
- numbers above 10 000, a wall of more than five rows, more than 13 places, a square with each number once above 5 by 5;
- a cross or a wheel with its lines' sum and the total of the cards told and the middle asked: grade 4 has it;
- a wall with a way down from the top by taking away, one brick after another, and a magic square of sums whose gap two lines that
  cross tell: grade 4 has them;
- the cards 1 to 6 on a triangle with the largest or the smallest sum asked, the magic square of 1 to 9, 1 to 12 on a star:
  they stand in many books;
- "in how many ways can it be filled": enumeration; the largest number, product, area or top brick: largest-smallest;
- a statement that says that a corner is counted twice, or how often a brick is;
- the word factor or prime: a product is taken apart by pairs of cards;
- two numbers that fit the asked place, or a largest sum given with no filling in the solution.
