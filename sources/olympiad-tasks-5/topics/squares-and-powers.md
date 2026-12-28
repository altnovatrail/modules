---
id: squares-and-powers
title: Squares and powers
prerequisites: [remainders, primes-and-factors]
kinds: [rects, round]
picture: 20
solver: [enumerate, rects]
questions: [last-digit, which-keeps, only-number, smallest-number, largest-number, how-many-numbers, value]
read_off: []
answer: number
limits: {"asks:how-many-numbers": {most: 0, until: 1}}
told:
  - {says: "last digits? (come|comes|repeat|go round)", until: 1}
---

## Idea
A square number is a number times itself: 1, 4, 9, 16, 25, 36, 49. It is what tiles laid in a full square make,
so 49 tiles give a side of 7, and the next larger square needs 15 more: 7 along one side, 7 along the other and 1 in the
corner. Squares have marks by which they are known. They end only in 0, 1, 4, 5, 6 or 9, so 1447 is none; and
in their tree of factors each prime stands an even number of times, so 72 = 2 × 2 × 2 × 3 × 3 is none, but 72 × 2
is, 12 × 12. A long product of one number is far too long to work out, yet its last digit is easy: only
the last digit is multiplied on. Sevens give 7, 9, 3, 1 and then 7 again, a ring of four; in a product of 30
sevens 28 are whole rounds, two are left over, and the last digit is 9. When nothing is left over, it is the last
of the ring, not the first. The olympiad step joins two such facts: the last digit of a sum of two long products, a number
that is 8 more than one square and 15 less than the next. Grade 4 asked for the last digit of one product of
equal digits as a cycle among others; here the topic is the power itself, of numbers with two digits too, and
sums and products of powers. What a sum or a product of two or three numbers leaves over is remainders';
figures that grow stage by stage, and the sum of the odd numbers, are patterns'; the parts of a product are
primes-and-factors'.

## The learner can
- say a square up to 30 × 30, find the side that belongs to it, and the squares on both sides of a number;
- tell by the last digit that a number is no square, and test one that may be;
- say how many tiles make a square one larger each way;
- find by what a number must be multiplied to give a square, from its primes;
- find the ring in which the last digits of a long product go, for any factor, and the place in it by what is left over;
- add or multiply two such last digits and take the last digit again;
- find a number that is so much more than one square and so much less than the next.

## Harder
- the last digit of a long product of 4s or 9s (1) → of 2s, 3s, 7s or 8s, or of a number of two digits, up to
  50 of them (2) → of a number of two digits, up to 1000 of them, whole rounds too, told as a story (3) → of a sum or a product of two long products (4) → of three (5)
- the side of a square bed by its area, two beds side by side (1) → a square in the corner of a square (2) →
  three squares in one figure (3)
- the largest square below a number, or the first above it (2) → how many squares lie between two numbers (3)
  → a square that can also be shared by 8 or by 12 (3)
- which of five numbers is a square, by the last digit and a test (3)
- the tiles missing to the next square, the tiles laid told and not the side (2 and 3) → the smallest number to multiply by, 72 → 2 (4)
- so many left over from one square and so many short for the next (5; the gap between two squares told, 4)
- stories: a square patio, tulips in a square bed, a choir in a square, a machine that multiplies by the same
  number each time, a quilt, a page of stamps, square rugs, chess pieces in a square, paper
  flowers that treble each day, a code that ends in the last digit of a power

## Examples
1. **Difficulty 1.** "Two square flower beds lie side by side. The picture shows the area of each bed. The side
   of a square times itself gives its area. How many metres long is the bottom edge of the two beds together?"
   Picture: rects — two parts and no frame, unit m: a square of area 64, `at` 3 squares by 3, and beside it, on
   the same base, a square of area 36, 2 by 2; a mark "?" along the whole base. Solution picture: the same figure, the marks 8 and 6 in the
   place of the "?".
   Answer: 14 (8 × 8 = 64 and 6 × 6 = 36, so 8 + 6). Options: 8, 10, 14, 50, 100.
   Trap: 8 (stopped-early: the side of the larger bed alone); 10 (wrong-operation: adds the areas first and takes
   the side of a square of 100); 50 (square-doubled: takes half of 64 and half of 36 for the sides); 100
   (wrong-operation: adds the areas).
   Given: `{"ask": "value"}` (rects), no givens; number options.
2. **Difficulty 2.** "The number 18 is taken as a factor 30 times: 18 × 18 × 18 × … × 18. What is the last digit
   of the product?"
   No picture. No scene: the givens hold the product. Solution picture: round — a ring of four places with 8,
   4, 2 and 6, clockwise.
   Answer: 4 (only the 8 of 18 matters; the last digits go 8, 4, 2, 6 and begin again; 28 factors are whole
   rounds, two are left over, so the second place). Options: 0, 2, 4, 6, 8.
   Trap: 0 (wrong-operation: takes 18 × 30, which is 540); 2 (off-by-one: goes one place too far); 6
   (stopped-early: gives the last digit after the 28 factors); 8 (wrong-rule: thinks that the product
   goes on ending in 8).
   Given: `{"ask": "last-digit"}` (enumerate), givens `{"factor": 18, "count": 30}`; number options.
3. **Difficulty 3.** "The number 1 stands on a machine. Each press of the button multiplies the number by 37. What
   is the last digit of the number after 100 presses?"
   No picture. No scene: the givens hold the product. Solution picture: round — a ring of four places with 7, 9,
   3 and 1, clockwise.
   Answer: 1 (only the 7 of 37 matters: 7, 9, 3, 1 and again; 100 presses are 25 whole rounds, nothing is left
   over, so the last of the ring). Options: 0, 1, 3, 7, 9.
   Trap: 0 (wrong-operation: takes 37 × 100, which is 3700); 3 (off-by-one: stops one place short); 7
   (no-rest-is-first: gives the first of the ring, though nothing is left over); 9 (wrong-rule: thinks that 7 and
   9 take turns).
   Given: `{"ask": "last-digit"}` (enumerate), givens `{"factor": 37, "count": 100}`; number options.
4. **Difficulty 4.** "Mina multiplies 45 twos together. Omar multiplies 31 threes together. Then they add their
   two products. What is the last digit of the sum?"
   No picture. No scene: the givens hold the products. Solution picture: round — a ring of four places with 3, 9,
   7 and 1.
   Answer: 9 (twos end in 2, 4, 8, 6: 45 is 44 and 1, so 2; threes end in 3, 9, 7, 1: 31 is 28 and 3, so 7; and
   2 + 7). Options: 2, 4, 5, 7, 9.
   Trap: 2 (stopped-early: the last digit of Mina's product); 4 (wrong-operation: multiplies 2 by 7, which is
   14); 5 (wrong-rule: adds 2 and 3, as if the last digits never changed); 7 (stopped-early: the last digit of
   Omar's product).
   Given: `{"ask": "last-digit"}` (enumerate), givens `{"terms": [{"factor": 2, "count": 45}, {"factor": 3,
   "count": 31}], "does": "sum"}`; number options.
5. **Difficulty 5.** "A gardener plants bulbs in a full square, and 8 bulbs are left over. So she wants a square
   that is one bulb longer each way. For that she is 15 bulbs short. How many bulbs does she have?"
   No picture. No scene: the givens hold the clues. Solution picture: rects — a
   `frame` in four parts, 121, a row of 11 along each of two sides, and the corner 1.
   Answer: 129 (the two squares are 8 + 15 = 23 apart; that is two sides and 1, so the side is 11, and 11 × 11 +
   8; 12 × 12 = 144 is 15 more). Options: 30, 113, 121, 129, 152.
   Trap: 30 (square-doubled: takes 11 twice and adds 8); 113 (wrong-operation: takes the 8 away from 121); 121
   (stopped-early: the bulbs of the first square); 152 (off-by-one: takes 12 for the side, and adds 8 to 144).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"from": 1, "to": 1000, "keep": [{"square": {"less": 8}},
   {"square": {"plus": 15}}]}`; number options.

## Mistakes
- square-doubled: takes a square for twice the number, 7 × 7 as 14, or half of the area for the side.
- off-by-one: goes one place too far or too short in the ring, or forgets the corner of the next square.
- wrong-rule: thinks the last digit never changes, or goes on with the ring by a step it does not have.
- no-rest-is-first: when the count is whole rounds, gives the first digit of the ring, not the last.
- wrong-operation: multiplies the factor by how many there are, 8 × 30, or adds where the products are multiplied.
- ones-digit-decides: takes any number that ends in 4, 6 or 9 for a square, and never tests it.
- stopped-early: gives the last digit of one of the two products, the side for the tiles, or one square of the two.

## Ways
- look-for-pattern: writes the first last digits, 7, 9, 3, 1, until one comes again. The goal for a long product.
- whole-parts-off: takes off the whole rounds of the ring and goes on by what is left over. The goal for how many factors there are.
- work-with-rests: multiplies on with the last digit alone, and adds or multiplies the last digits of two products. The goal for a sum of powers.
- last-digit-first: looks at the last digit first: one that ends in 2, 3, 7 or 8 is no square. The goal for "which can be a square".
- try: tries the numbers near it: 18 × 18, 19 × 19, 20 × 20. The goal for the side of a square and for the squares on both sides.

## How to explain
A very long product looks frightening, but you need only its last digit. Multiply on with the last digit
alone and write down what comes. Soon a digit comes again, and from there everything repeats. How many are in
one round? Take off all the whole rounds, and go on by what is left over. Nothing left over? Then you stand on
the last digit of the round, not on the first. For a square, think of tiles. What number times itself gives it?
Try one a little too small and one a little too large. To make a square bigger, lay one row, one column, and do
not forget the corner.

## Pictures
- rects: two or three squares side by side as one figure with no `frame`, each part with `square` true and its
  area; or a square in the corner of a square, a `frame` with `overlap` and one part, `whole` with its area and
  `square`; beneath it stands "The floor is a square.", or what `base` names: a garden, a yard, a board, a sheet.
  One mark "?" on a side of the outline. Areas are squares from 16 to 400; a part's name is a letter. The facts give
  each column of the grid its true width. A square takes one to four squares of the grid each way — with the unit cm two to five, or its area has no room —, six in a row at
  most: on a finer grid the areas come out small on a phone. The picture is not to scale, so no side can be measured.
- In a solution about things, buttons or children, the next larger square is a plain `frame` cut into four parts: the smaller
  square, a row along each of two sides, and the corner 1. A square in the corner of a square would write beneath it that the
  floor is a square of such an area, which is false of a count. One full square of things is one part marked `square`,
  its number inside, two sides marked, no unit. How many squares lie between two numbers has no picture.
- round: a ring of last digits, for the solution alone, four places with a label of one digit each, given by `at`
  and `label`. Never in the statement: it would show what has to be found. A ring has three places at least, so
  the digits 9 and 1 of a product of nines are written round it twice. A solution
  has one picture: of two long products it draws one ring, and its words tell the other.
- Five of the 26 tasks show a picture, all of rects: two beds, a square in a square, three squares, each of them
  at most twice. The other questions read no scene, and go without a picture.
- No read-off question. The picture's words name the areas and the "?", never a side.

## Questions
- `last-digit` (enumerate): the last digit of a product of equal numbers; no members; givens `{"factor": 2 to 1000, "count": 2 to 10 000}`; reads no scene and refuses one; the answer {number}, 0 to 9. A factor of 48 taken 63 times gives 2.
- `last-digit` of two to four products: in the place of `factor` and `count`, givens `{"terms": [{"factor": f, "count": n}, …], "does": "sum" or "product"}`, f from 2 to 1000, n from 1 to 10 000, so that a plain number is a term with `count` 1: the last digit of all the products added, or multiplied. Reads no scene; the answer {number}, 0 to 9. Refused: one term, `does` left out, `factor` or `count` beside `terms`. 45 twos and 31 threes give 9 as a sum and 4 as a product.
- The clue `square` of `keep` (enumerate). `{"square": true}`: the number is a whole number from 1 on times itself. `{"square": {"times": k}}`, `{"square": {"plus": k}}`, `{"square": {"less": k}}`, just one of the three, k from 1 to 10 000: the number times k, k more than the number, or k less than the number is such a square. It goes with every question that takes `keep`, on numbers up to 10 000, alone, twice, or beside other clues; refused with a larger range, an option above 10 000 or five `places`. From 1 to 1000, `less` 8 and `plus` 15 give the one number 129.
- `which-keeps` (enumerate): the one option that keeps the clues; reads the options, whole numbers, and no scene; the answer {number}. With `{"square": true}` 1332, 1434, 1444, 1459 and 1482 give 1444. Each other option needs a mistake: 1434 and 1459 end as squares do (ones-digit-decides), 36 × 37 and 38 × 39 are a number times the next one (off-by-one). A number that only ends in 2, 3, 7 or 8 is no option, for no mistake leads to it.
- `smallest-number`, `largest-number`, `only-number` (enumerate): with `from`, `to` and `keep`; read no scene; the answer {number}. The first square above 200 that can be shared by 8 is 256; 361 tiles want 39 more for the next full square, from 1 to 1000 with `{"square": {"plus": 361}}`; the smallest number that times 72 gives a square is 2, from 1 to 100 with `{"square": {"times": 72}}`; `only-number` is not proved where two fit. "A full square needs 23 more tiles to be one larger each way" is `{"square": true}` and `{"square": {"plus": 23}}`, 121.
- `how-many-numbers` (enumerate): how many squares a range holds, alone or with a second clue: from 200 to 900 there are 16.
- `value` (rects): the number the one "?" stands for; no members, no givens; reads the areas, the square signs and the marks shown; the answer {number}. Squares of 64 and 36 give the base 14; a square of 144 in the corner of one of 400 gives 8 for the rest of a side. Refused where the labels do not fix it.
- What the solvers do not prove and the words must tell: that the larger square is one longer each way, for a gap that is no prime number fits more than one pair of squares.

## Not allowed
- figures drawn stage by stage, the new tiles of a stage whose number is told, the largest figure that a pile of
  tiles makes, or the sum of the odd numbers: that is patterns;
- the rest of a sum or a product by a number other than 10, or a weekday after so many days: that is remainders;
- the way round a figure, or a coloured part of one: that is lengths and area; the edge of a cube: that is volume;
- a power written with a small number, the word power without "taken as a factor so many times", the word root;
- a product that is to be worked out: only its last digit is asked;
- the ring of last digits in the statement, in words above difficulty 1 or in a picture;
- a long product of a factor that ends in 0, 1, 5 or 6, for its last digit never changes; as one part of a sum of long products only from difficulty 4;
- a child who switches lamps after others, with the question which stay on: it stands in many books;
- how many squares lie between two numbers at difficulty 1;
- squares above 900 that the child has to find, but for those told among options; two squares told that both fit;
- a number below zero, as a difference of two last digits: only sums and products are asked;
- in "which is a square", more than two wrong options that the last digit leaves open, or a side above 40 to try.
