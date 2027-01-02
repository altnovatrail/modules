---
id: into-a-product
title: The hidden rectangle
prerequisites: [primes-and-factors, name-the-unknown]
types: [hidden-product, add-one-and-factor, difference-of-squares-factors, middle-times-count, sum-is-a-product]
kinds: [rects, net]
picture: 45
solver: [enumerate, rects, pattern, net]
questions: [factors-of, how-many-numbers, smallest-number, largest-number, any-number, two-numbers, whole-sides, row-from-sum, corner-products, long-value]
read_off: []
answer: both
limits: {"asks:any-number": {most: 0, until: 3}, "asks:corner-products": {most: 0, until: 2}}
---

## Idea
Two or three whole numbers are unknown, and only one equality is told. That looks like too little. But once the equality says "this product is that number", there
are few cases, for a whole number has few factors. So the child first looks for the product, or builds it, and then tries the factors against the story. Grade 5 was given the product and
split it; that is known here. New is that the product hides: in a story, in a sum, in a difference, in a row of numbers.

`hidden-product`: the story counts something for every pair of two groups, so the told number is one group times the other, perhaps times a small number that the story tells.
Each of some girls gives each of some boys 3 shells, 105 in all: 35 pairs, so 5 and 7. The sign: "every one to every other", "in each row as many as". Nothing has to be added to get the product; where something has to, it is `add-one-and-factor`.

`add-one-and-factor`: a product and its two factors are added. A rectangle of x by y with a strip along two sides lacks only the small corner to be a larger rectangle: x × y + x + y and 1 more is
(x + 1) × (y + 1). From 20 comes 21 = 3 × 7, so the sides are 2 and 6. With strips 2 and 3 wide the corner is 6. The sign: the two numbers stand alone beside their product. In `difference-of-squares-factors` nothing is added:
a square is taken away.

`difference-of-squares-factors`: what is left of a square when a smaller square is cut out is the difference of the sides times their sum. Both factors are even or both odd, for they differ by twice the smaller side. 24 is 2 × 12 or 4 × 6, never
3 × 8: the sides are 7 and 5, or 5 and 1. Its near twin `difference-of-squares`, of the topic clever-counting, uses the same equality to work out a value fast; there no factors are listed.

`middle-times-count`: the sum of numbers in a row is the middle one times how many there are. So a told sum is taken apart into factors: an odd count with a whole middle, or an even count, whose middle lies between two
numbers, half-way. 27 is 3 × 9, so 8, 9, 10; and 2 × 13 and a half, so 13 and 14; and 6 × 4 and a half, so 2 to 7. Every count must be tried. Where the count is told, it is a mean, and grade 5's.

`sum-is-a-product`: one number is taken from each group in every possible way, the chosen ones are multiplied, and all the products are added. That is the sum of the first group times the sum of the second, and so on.
With 2 and 3 on one side and 4 and 6 on the other, 8 + 12 + 12 + 18 is 5 × 10. So the one total tells the sums of the groups by its factors. In `hidden-product` the factors count people or rows; here they are sums of numbers.
In `one-from-each-row`, of the topic number-puzzles, the chosen numbers are added, not multiplied.

## The learner can
- find two groups in a story whose numbers are multiplied, and take off a small factor first;
- list the factors of a number in pairs, in order, and cross out the pairs that the story forbids;
- complete a rectangle with two strips by its corner, and take the strips off again at the end;
- do the same where the strips are 2 or 3 wide, or where the product is taken twice;
- turn a square with a square cut out into the difference of the sides times their sum;
- keep only the pairs of factors that are both even or both odd, and find the two sides from them;
- take a told sum apart into a count and a middle number, and check that no number of the row falls below the first one allowed;
- see that the sum of all products of one from each group is a product of sums, and use it both ways.

## Harder
- `hidden-product`: ropes and bells (1) → a square rug beside a runner of the same width, 95 squares together; two halls with equal rows, one with more rows and 143 seats more (2) → every child gives a
  card to each other child and three to the trainer, 143 cards; a game of fewer than ten rounds, each with the same points for its winner and for its loser, 31 and 26 at the end: 57 is 3 × 19 (3) → each child of one team gives a badge to everyone else
  in the club, 133 in all: 7 of 20 children, for 19 of 8 cannot be (4)
- `add-one-and-factor`: a picture with two strips, 34 squares (1) → a wider one; letters between two teams and one from each child to the coach, 54 (2) → strips 2 and 3 wide, 43 squares, one pair only (3) → two cards for
  each pair and one from each child, 45; a floor whose edge has as many tiles as its inside, the larger of the two floors (4)
- `difference-of-squares-factors`: 13 squares left of a sheet (1) → 28 squares left, one pair of even factors (2) → 96, how many sizes; 60 more tiles make a larger square, the most there were (3) → can 50 more tiles make a full square again, with the reason (4) → a
  number times the number 16 larger is a square: how many such numbers (5)
- `middle-times-count`: 49 in more than two heaps, each one larger than the last (1) → odd numbers in a row that make 85 (2) → in how many ways 45 is made; rows that begin with 5 and hold 110 (3) → the most rows for 90 (4) → can 128 be made, with the reason (5)
- `sum-is-a-product`: twelve products of a red and a blue card, 2, 5, 8 and 1, 4, 6, 9; a table with the headings on the left shown, 4 and 7, and its products 143 in all (2) → numbers on the corners of a square, the products of its sides 91 together; all the numbers that go into 500 added up (3) →
  a cube laid flat with three numbers hidden (4) → three boxes, and a condition that decides between several splits (5)
- two tasks with reasons, one of difficulty 4 and one of 5; one of the two may turn on a number for which it is possible.
- stories: a loom, ropes of a climbing net, letters between camps, badges, a yard with a pool, tiles on a floor, a garden bed with grass beside it, a choir on steps, jars on shelves, cans in a shop window, a cube to be folded, cards in boxes

## Examples
1. **Difficulty 1, `hidden-product`.** "A climbing net is made of red ropes and blue ropes. Every red rope crosses every blue rope once. At each crossing hang three small bells. There are 231 bells. The net has more red ropes than blue ropes, and more than one of each. How many red ropes are there?"
   No picture and no scene. Solution picture: rects — one rectangle, its sides marked 11 and 7, its area 77.
   Answer: 11 (231 ÷ 3 = 77 crossings, red ropes times blue ropes; 77 = 7 × 11 is the only split with more than one of each). Options: 7, 11, 18, 21, 77.
   Trap: 7 (answered-other-question: gives the blue ropes); 18 (answered-other-question: gives all the ropes together); 21 (half-checked: splits the bells, 231 = 11 × 21, and never thinks of three at a crossing); 77
   (stopped-early: gives the crossings).
   Given: `{"ask": "factors-of", "want": "largest"}` (enumerate), givens `{"product": 77, "count": 2, "from": 2, "different": true}`; number options.
2. **Difficulty 2, `add-one-and-factor`.** "The yellow part of the picture is a flower bed. Two strips of grass lie along two of its sides. All the lengths are whole metres. The drawing is not exact. A low fence goes all round the flower bed alone. How many metres long is the fence?"
   Picture: rects, no frame — the bed at [0, 1, 5, 3], yellow, a strip at [0, 0, 5, 1] and one at [5, 1, 1, 3], green; the width of each strip marked 1; `whole.area` 132; unit m; the facts' widths come to 18 and 1, the heights to 1 and 6.
   Solution picture: the same with the corner at [5, 0, 1, 1] in another colour and the area 133.
   Answer: 48 (bed and strips lack one square metre to be a rectangle; 132 + 1 = 133 = 7 × 19, so the bed is 6 by 18, and 2 × 24). Options: 24, 46, 48, 50, 52.
   Trap: 24 (stopped-early: adds one long side and one short one); 46 (wrong-operation: takes 132 itself for the product, 11 × 12); 50 (shift-not-undone: takes the strip off one of the two sides only); 52
   (shift-not-undone: gives the fence round the larger rectangle, 7 by 19).
   Given: `{"ask": "whole-sides", "tell": "perimeter", "of": 0}` (rects), no givens; number options.
3. **Difficulty 3, `difference-of-squares-factors`.** "The picture shows a square yard with a square pool in one corner. Each side of the yard and of the pool is a whole number of metres. The drawing is not exact. How many different sizes can the pool have?"
   Picture: rects, `overlap` on a frame [5, 5], `base` yard, `whole.square` true, `whole.bare` 96, unit m; the pool at [0, 3, 2, 2], `square`, blue; no length is shown. Solution picture: the yard without the pool, cut into two rectangles.
   Answer: 4 (the difference of the sides times their sum is 96, and both are even: 2 × 48, 4 × 24, 6 × 16, 8 × 12; the pool's side is 23, 10, 5 or 2). Options: 1, 3, 4, 6, 12.
   Trap: 1 (missed-case: finds one pool and stops); 3 (missed-case: leaves out 8 × 12); 6 (parity-unchecked: counts 1 × 96 and 3 × 32 too, which give no whole sides); 12 (stopped-early: counts the numbers that go into 96).
   Given: `{"ask": "whole-sides", "tell": "width", "of": 0, "which": "count"}` (rects), no givens; number options. The same count is proved without the picture by `{"ask": "how-many-numbers"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"square": true}, {"square": {"plus": 96}}]}`.
4. **Difficulty 4, `middle-times-count`.** "A choir of 90 singers stands in rows on wide steps. Each row has exactly one singer more than the row in front of it. There are at least two rows, and every row has at least one singer. What is the largest number of rows they can make?"
   No picture and no scene. Solution picture: rects — one rectangle marked 12 and 15, its area 180: the choir twice, one of the two turned round.
   Answer: 12 (twice the choir is the number of rows times the first and the last row together, and of these two one is odd and one even; 180 = 12 × 15 gives rows of 2 to 13; 15 × 12 would begin below 1). Options: 9, 10, 12, 13, 15.
   Trap: 9 (missed-case: tries only odd numbers of rows, with a whole number in the middle); 10 (half-checked: 10 × 9 is 90, but ten rows have their middle between two whole numbers); 13 (answered-other-question: gives the singers in the last row); 15
   (half-checked: 15 × 6 is 90, but the rows in front would have fewer than one singer).
   Given: `{"ask": "row-from-sum", "want": "count", "which": "most"}` (pattern), givens `{"sum": 90}`; number options.
5. **Difficulty 5, `sum-is-a-product`.** "Three boxes hold two cards each. On every card stands a whole number greater than 3. Juno takes one card out of each box, multiplies the three numbers and writes down the product. She does this for all eight ways to choose. Her eight products add up to 1287. What is the sum of the numbers on all six cards?"
   No picture and no scene. Solution picture: rects — one rectangle, 9 by 11, its area 99: the first two boxes.
   Answer: 33 (every card of one box meets every card of the others, so 1287 is the product of the three sums; each sum is 8 or more; 1287 = 3 × 3 × 11 × 13 splits so only as 9 × 11 × 13). Options: 24, 33, 49, 53, 112.
   Trap: 24 (stopped-early: adds two of the boxes); 49 (half-checked: 3 × 13 × 33 is right, but no two such cards make 3); 53 (half-checked: 3 × 11 × 39, with the same slip); 112 (stopped-early: splits 1287 into two factors only, 13 and 99, and adds them).
   Given: `{"ask": "factors-of", "want": "sum"}` (enumerate), givens `{"product": 1287, "count": 3, "from": 8}`; number options.

## Mistakes
- missed-case: leaves out a pair of factors, a size, or the even counts of a row.
- stopped-early: gives the product, a factor of it, or a part of the sum that is asked.
- answered-other-question: gives the other group, the other side, or the last number of a row where its count is asked.
- half-checked: finds factors of the right product and does not hold them against the story: a row that begins below 1, a sum too small for two cards.
- wrong-operation: takes a sum for a product and splits it as it stands.
- choices-added: adds the two groups where every one of the one meets every one of the other.
- shift-not-undone: gives the side with its strip for the side alone, or takes the strip off one side only.
- parity-unchecked: takes an even and an odd factor for the difference and the sum of two whole numbers.

## Ways
- make-a-product: turns the told sum or difference into the area of a rectangle and lists the factors. The topic's own way.
- add-what-is-missing: adds the corner that makes the rectangle whole, and takes its strips off at the end.
- factor-tree: splits the number into primes, so that no pair of factors is missed.
- pair-the-ends: writes the row twice, once turned round: every pair gives the same. The goal for a sum of numbers in a row.
- name-it: calls the two unknowns x and y and writes what the story counts.
- try: holds each pair of factors against the story, and builds the row or the square to check.

## How to explain
You are told one number, and two are hidden. Draw a rectangle: may the hidden numbers be its sides? If every one meets every other, the rectangle is there already. If the two
numbers are also added, they are strips along its sides, and only a little corner is missing. Fill it. If a square was cut out of a square, cut what is left and lay the pieces
together to one rectangle. Now write down all the ways to split its area, from the smallest factor on, and leave none out. Then go back to the story with each pair. Which ones
can be true? And do not forget to take away again what you added.

## Pictures
- rects: a figure of two or three parts, or a square on a square yard, sheet or garden, with the area of the whole or the bare area beneath, and the widths of strips marked. At most two columns and two rows of lengths, and no length of the answer. `facts` holds a whole number from 1 on for every square of the grid, so a side drawn 3 squares long is 3 or more. It is
  never to scale, and the statement says so where a side is asked. A figure's empty corner stays empty: it is the step.
- net: a cube laid flat with three numbers, one of each two opposite faces, and three blank squares. At most one or two tasks.
- 12 to 14 of the 30 tasks show a picture: four of `add-one-and-factor`, four of `difference-of-squares-factors`, two or three of `hidden-product`, one or two of `sum-is-a-product`; `middle-times-count` none.
- Never drawn: the completed rectangle, a cut across a yard, a list of factors, a row of numbers with its middle marked. The solution's picture draws them.
- Read-off: none.

## Questions
- `factors-of` (enumerate): numbers by their product; givens `product`, 2 to 10 000, `count` 2 to 6, `from` and `to` for all alike, `different`; member `want`: smallest, largest, sum, ways; {number}; not proved where several splits give different answers. For `hidden-product` and for sums of groups. The writer turns the story into the product.
  Where the groups have different bounds, choose a product whose other splits fall out by one bound.
- `how-many-numbers`, `smallest-number`, `largest-number` (enumerate): square numbers that make another square with so many `plus` or `less`, {number}, up to 10 000: 60 more tiles, the most at first: 196.
- `any-number` (enumerate): whether some number keeps every clue, a {truth}; givens `from`, `to` and `keep`, one to five clues; refuses a clue that every number tried keeps. `{"from": 1, "to": 10000, "keep": [{"square": true}, {"square": {"plus": 50}}]}`: no; with 60: yes. For the task with reasons. That 50 always splits into an odd and an even factor is for the writer to show.
- `two-numbers` (enumerate): two whole numbers x and y that keep one equality. Members: `want`, "x", "y", "sum", "difference", the larger less the smaller, "product" or "ways", how many pairs; `which`, "most" or "least", left out where one value fits, refused with ways. Givens: `terms`, 1 to 6 of
  `{"times": t, "x": p, "y": q}`, t from −100 to 100 and not 0, p and q 0 to 2, p + q 1 or 2; `total`, 0 to 10 000; `from` and `to`, 1 to 10 000 for both, 1 and 10 000 when left out; `order`, "x-larger", "not-smaller" or "different". With no `to` it refuses an equality that a pair with a number from 10 001 to 100 000 keeps too.
  Reads no scene. {number}; not proved where pairs give different values and no `which` is told; no answer where none fits. x × y + x + y = 54, x larger: 10 and 4. 2 × x × y + x + y = 45: sum 9. x² + 16 × x − y² = 0: ways 2, x most 9. 4 × x + 4 × y − x × y = 8, x not smaller, the floor: product most 60.
- `whole-sides` (rects): all widths of columns and heights of rows are whole numbers, 1 to 10 000, and the labels hold. Members: `tell`, "width", "height", "area" or "perimeter"; `of`, a part by name or index, or "whole"; `which`, left out where one value fits, "most", "least", or "count", how many different values there are. No givens.
  Reads every label, mark, `square` and `whole`; refuses folds, a "?", and a scene where more than two lengths stay unknown once those shown and equal ones are put in, or two that no area ties. {number}; not proved where several values fit and `which` is left out; "most" and "count" have no answer where nothing bounds the lengths. Example 2: 48. Example 3: 4. A blue square and a yellow part beside it, area 95 together, the width of the yellow one least: 14.
- `row-from-sum` (pattern): whole numbers, each `step` more than the one before, two or more of them, with a told sum. Members: `want`, "count", "first", "last", "ways" or "can", a {truth}; `which`, "most" or "least", not with ways or can. Givens: `sum`, here 1 to 10 000; `step`, 1 to 100, 1 when left out; `least`, the smallest the first may be, 1 when left out, 0 allowed;
  `first`, its number where it is told, refused beside `least`, `parity` and want first; `parity` of the first, "odd" or "even"; `count`, [fewest, most], from 2. Reads no scene. 90: ways 5, count most 12. 45: ways 5. 85 with step 2 and odd: first 13. `first` 5 and 110: count 11. 128: can, no.
- `corner-products` (net): the numbers at each corner of the folded cube are multiplied, and the eight products added. Member `want`: "hidden", what the blank faces add up to, "all", what all six do, or "total", the sum itself, with no blank face and no givens. Given `total`, 8 to 10 000. Faces hold a text that is a whole number from 1 on, or nothing, a colour allowed;
  a "?" and pips are refused. A blank face is such a number too. {number}; refused where no filling makes the total, not proved where fillings differ in what is asked. Rows `.#..`, `####`, `.#..` with 4, 2 and 6 on the first three squares, opposite each a blank one, and total 1001: hidden 19.
- `long-value` (pattern): the sum of at most twelve products as the statement writes them: the red and blue cards 300, the numbers that go into 500 added up 1092. No picture.
- Not proved by any solver: the reasons of an option beside its side, and that a story means this product.

## Not allowed
- a product that the statement names as one, with its factors asked: grade 5's; which primes a number holds: primes-and-factors';
- the value of a long sum or product: clever-counting's, but for a sum of products by groups; a count that is told with its sum: averages';
- an equality that a bound or a share settles sooner than factors: whole-only's; products in the cells of a figure: number-puzzles';
- a question that the five options answer when they are put in: ask for a fence, a sum or a number of sizes, not for one side, where the numbers are small;
- two splits that fit the story, unless the question asks for all, the most or the least;
- the words "add one", "complete the rectangle" or "difference times sum" in a statement;
- a told number above 10 000, or a prime factor above 50 that the child must find;
- "can it be" below difficulty 4; a side of 0, or a strip as wide as the bed.
