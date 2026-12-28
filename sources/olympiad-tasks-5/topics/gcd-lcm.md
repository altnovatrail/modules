---
id: gcd-lcm
title: Common divisors and multiples
prerequisites: [primes-and-factors]
kinds: [timeline, rects, branches]
picture: 30
solver: [enumerate, timeline, rects]
questions: [largest-number, smallest-number, only-number, how-many-numbers, next-together, count-together, equal-squares, largest-shared, first-shared]
read_off: []
answer: number
limits: {"asks:count-together": {most: 0, until: 1}, "asks:equal-squares": {most: 0, until: 1}, "asks:first-shared": {most: 0, until: 1}, "asks:largest-shared": {most: 0, until: 1}}
---

## Idea
Two numbers can share a divisor, and they meet at a multiple. 12 and 18 can both be shared by 1, 2, 3 and 6, so
6 is the largest number both can be shared by; and 36 is the first number both go into. The first question is
the one of cutting and packing: a sheet of 12 by 18 cut into equal squares, as large as can be, 12 figs and 18
nuts in bags all alike. The second is the one of "together again" and of building up: boats that
leave every 12 and every 18 minutes, tiles of 12 by 18 laid to a square. So the first thing to ask is whether
the number looked for goes INTO those told, and is no larger than the smallest of them, or they go into IT, and
it is no smaller than the largest. The trees of factors answer both: 12 is 2 × 2 × 3 and 18 is 2 × 3 × 3; what
stands in both trees, 2 × 3, is the shared divisor, and the shortest product that holds each whole tree, 2 × 2 ×
3 × 3, is the first multiple. The olympiad step goes on from there: not the side of the square but how many
squares, not when they meet but how often, and three numbers at once, as the three sides of a brick that
builds a cube. Grade 4 found the first meeting by two short lists, and the most bunches of two small amounts; here the
numbers are too large for a list alone, and the answer is one step past the divisor or the multiple. How many
divisors one number has is primes-and-factors'; a number told by what it leaves over is remainders', and here
a rest is only taken off, so that two amounts share a divisor. Grade 4's words serve: "the largest number both can
be shared by", "the first number both go into".

## The learner can
- say whether a story asks for a number that goes into those told or for one they go into;
- find the largest number that two or three numbers can be shared by, by their trees or by the divisors of the smallest;
- find the first number that two or three numbers go into, by their trees or by the multiples of the largest;
- go on to what is asked: how many squares, how many things in a bag, how many rounds, how many bricks;
- cut a rectangle, or a figure with a corner, into the largest equal squares;
- count the meetings within a time, with the start or without it;
- find the one common multiple in a range;
- take off what is left over before two amounts are shared, and keep the rest smaller than the number of children.

## Harder
- the longest equal pieces of two boards, the most bags of two kinds (1) → how many things in a bag, how many
  packs of each kind (2) → three kinds, or how many pieces three ropes give (3) → amounts with a rest (4)
- two boats that start together, their periods without a short list (1) → the first meeting after a told time
  (2) → three of them, or how often in a time (3) → how many times just one
  of the two leaves (4) → how many times at least one of three leaves (5)
- the side of the largest equal squares, told in words (1) → drawn (2) → how many squares (3) → a figure with
  a corner, or tiles laid to a square (4) → bricks built to a cube (5), used up by example 5
- the one number in a range that three numbers go into (2) → the largest below 1000 (3)
- rounds of two cogwheels until two marks meet again (3) → of three (4)
- one of two numbers, by the other, their largest shared divisor and their first common multiple (4)
- stories: bags of fruit and nuts, trays of buns, a sheet of card, a floor of square slabs, ropes and ribbons
  cut to equal pieces, boats and cable cars, lamps on two towers, walkers round a lake, cogwheels, buns in
  sixes and cheese in eights, steps of a father and a child, bricks, boxes stacked to equal heights, choirs in rows

## Examples
1. **Difficulty 1.** "Ada has two boards. One is 90 cm long, and the other is 126 cm long. She saws both into pieces
   that are all equally long, and nothing is left over. The pieces are as long as they can be. How many
   centimetres long is each piece?"
   No picture. No scene: the givens hold the numbers. Solution picture: branches — the tree of 90,
   down to 2, 3, 3 and 5.
   Answer: 18 (90 is 2 × 3 × 3 × 5 and 126 is 2 × 3 × 3 × 7; both hold 2 × 3 × 3). Options: 6, 12, 18, 36, 630.
   Trap: 6 (first-found-not-best: pieces that work, but not the longest); 12 (answered-other-question: how many
   pieces there are, 5 + 7); 36 (wrong-operation: takes 90 away from 126); 630 (factor-for-multiple: the first
   number both go into).
   Given: `{"ask": "largest-number"}` (enumerate), givens `{"from": 1, "to": 90, "keep": [{"goes-into": 90},
   {"goes-into": 126}]}`; number options.
2. **Difficulty 2.** "A ferry and a cable car set off together at 0 minutes. The picture shows how each goes on.
   Dina comes when 100 minutes have gone by. She waits until both set off together again. At how many minutes does
   she see it?"
   Picture: timeline — unit min, 0 to 66, step 6, rows "Ferry", first 0, every 18, and "Cable car", first 0,
   every 24. Solution picture: the same rows, first 72, on a line from 72 to 144.
   Answer: 144 (18 is 2 × 3 × 3 and 24 is 2 × 2 × 2 × 3, so they meet every 72 minutes; 72 is over, and 72 + 72
   comes next). Options: 72, 108, 120, 144, 432.
   Trap: 72 (answered-other-question: the first meeting, before Dina comes); 108 (half-checked: only the ferry sets
   off then); 120 (half-checked: only the cable car sets off then); 432 (product-not-least: multiplies 18 by 24).
   Given: `{"ask": "next-together", "after": 100}` (timeline), no givens; number options.
3. **Difficulty 3.** "Bram cuts the sheet in the picture into equal squares, with nothing left over. The squares
   are as large as they can be. How many squares does he get?"
   Picture: rects — one part and no frame, `at` 4 squares by 2, unit cm, a mark of 108 along the top and of 60 down
   the left side.
   Solution picture: the same sheet.
   Answer: 45 (the side goes into 108 and into 60, so 12 cm; 9 squares in a row and 5 rows). Options: 9, 12,
   14, 45, 180.
   Trap: 9 (answered-other-question: the squares in one row); 12 (answered-other-question: the side of a
   square); 14 (wrong-operation: adds 9 and 5); 180 (first-found-not-best: squares of 6 cm, which are not the
   largest).
   Given: `{"ask": "equal-squares", "want": "count"}` (rects), no givens; number options.
4. **Difficulty 4.** "A camp has 100 apples, 150 pears and 200 plums. Each kind is shared equally among all the
   children, as far as it goes. Then 4 apples, 6 pears and 8 plums are left over. What is the smallest number of
   children there can be?"
   No picture. No scene: the givens hold the clues. Solution picture: branches — the tree of 96.
   Answer: 12 (96 apples, 144 pears and 192 plums are given out; the number goes into all three, and it is above
   8, or the 8 plums would go round again). Options: 8, 12, 16, 48, 50.
   Trap: 8 (half-checked: goes into all three, but 8 children could share the 8 plums); 16 (missed-case: never
   tries 12); 48 (answered-other-question: the largest number of children); 50 (half-checked: shares all the
   fruit and drops what is left over).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 9, "to": 96, "keep": [{"goes-into": 96},
   {"goes-into": 144}, {"goes-into": 192}]}`; number options. The writer takes off the rests, and starts the
   range one above the largest of them.
5. **Difficulty 5.** "A brick is 20 cm long, 15 cm wide and 6 cm high. Zoe builds a solid cube from such bricks.
   They all lie the same way round. How many bricks does the smallest cube need?"
   No picture. No scene: the givens hold the sides. Solution picture: branches — the tree of 60.
   Answer: 120 (the edge is the first number that 20, 15 and 6 go into, 60 cm; 3 bricks long, 4 wide and 10
   high, 3 × 4 × 10). Options: 12, 17, 60, 120, 960.
   Trap: 12 (answered-other-question: the bricks of one layer); 17 (wrong-operation: adds 3, 4 and 10); 60
   (answered-other-question: the edge of the cube); 960 (first-found-not-best: a cube with an edge of 120 cm).
   Given: `{"ask": "first-shared", "want": "product"}` (enumerate), givens `{"numbers": [20, 15, 6]}`; number
   options.

## Mistakes
- factor-for-multiple: gives the largest number both can be shared by where the first both go into is asked, or the other way round.
- product-not-least: multiplies the numbers for their first meeting, 18 × 24, though they share a factor.
- first-found-not-best: takes a shared divisor that works and is not the largest, or a later meeting.
- missed-case: leaves out a divisor or a multiple of the list, or one of three numbers.
- off-by-one: leaves the start out of the meetings where the task counts it, or counts it where it does not.
- answered-other-question: gives the side for the number of squares, one kind for all, the largest for the smallest.
- wrong-operation: adds or takes away the numbers told, or adds the squares along the two sides.
- half-checked: finds a number right for one of two amounts, or one that is not above what is left over.

## Ways
- factor-tree: writes the primes of each number: those in both make the shared divisor; the fewest that hold each whole tree make the first multiple. The goal for large numbers.
- two-lists: writes the divisors, or the multiples, of the one number and, under them, those of the other. Good for small numbers.
- list-in-order: goes down the divisors of the smallest number, or up the multiples of the largest, and tests each for the others. The goal for a range.
- side-in-parts: says each long side by so many equal squares or bricks, and then multiplies. The goal for sheets and cubes.
- count-in-steps: counts on from one meeting to the next by the same step. The goal for how often.

## How to explain
First ask: is my number a piece of the numbers told, or are they pieces of mine? When you cut, share out or
pack, your number goes into them, so it is small. When things meet again, or you build something bigger, they go
into your number, so it is large. Now take each number apart into primes. For a piece, keep only what stands in
every tree. For a meeting, build the shortest product that holds each whole tree. Then read the question once
more. Do you know how many squares there are, or just how long a side is? One more step may be
waiting.

## Pictures
- timeline, style bars, unit min: two or three rows of departures, `first` and `every`, each starting at 0 or
  not. The line ends before the first meeting after the start, so it is no read-off. Every departure lies on a
  mark, and on a phone thirteen marks are the most, so the periods share a `step` of 5, 6, 10 or 12. A row's
  label is 12 characters at most and no colour. The words say "leaves", so what goes is a boat, a bus, a cable car.
- rects: a sheet or a floor as one part with no `frame`, for a frame of one part is refused, with a mark on two
  sides; or a figure with a corner, two parts with no frame, and as many marks as tell every side. Marks and
  no areas, unit cm or m. The facts give each column of the grid its width. The picture is not to scale and draws no small square. Take few squares of the grid, 4 by 2
  for a sheet: with more of them the marks come out small on a phone.
- branches: a tree of factors, for the solution alone; one scene holds one tree, of 6 levels at most, so a number with
  seven primes, as 192, is split first into two numbers, 12 and 16.
- Eight of the 26 tasks show a picture: four or five of a timeline, three or four of rects. The questions of
  enumerate read no scene, and go without a picture in the statement.
- Not drawn: the meeting, a cut, the length of a small square, a brick.
- The solution's picture is the line of time up to the meeting, or from the meeting before it, the sheet again, or the tree of one number.
- No read-off question. The picture's words name the first departure and the step, or the lengths of the
  sides, never the meeting or the squares.

## Questions
- The clues `goes-into` and `leaves` (enumerate): `{"goes-into": n}`, the number is a divisor of n, 2 to 10 000; `{"leaves": {"by": b, "left": 0}}`, b goes into the number, b from 2 to 10 000. The range is `from` and `to`, both counted, 1 to 10 000 here.
- `largest-number` (enumerate): with `goes-into` twice or three times, the largest number they can all be shared by; givens `from`, `to` and `keep`; reads no scene; the answer {number}. 36 and 60 give 12. With `leaves` it is the largest common multiple of a range: 24, 30 and 36 up to 1000 give 720.
- `smallest-number` (enumerate): with `leaves` and `left` 0, the first number they all go into, the range far past the answer; with `goes-into` and a `from` above what is left over, the fewest children. The same givens; the answer {number}.
- `only-number` (enumerate): the one common multiple of a range; `{"from": 301, "to": 500, "keep": [...]}` with 24, 30 and 36 gives 360; not proved where the range holds two.
- `how-many-numbers` (enumerate): how many numbers of a range one, two or three of the numbers go into; `match` "all", "any" or "one", as "how many times does just one of the two boats leave"; the answer {number}.
- `next-together` (timeline): the first time after `after` when all rows leave at once; members `after` and, for some rows alone, `of`; no givens; reads each row's `first` and `every`, and goes on past the line; the answer {number} of minutes. Rows of 10, 15 and 20 minutes give 60.
- `count-together` (timeline): how many times they all leave at once; members `from` and `until`, both counted; no givens; the answer {number}: the same three rows from 0 to 180 give 4, the start among them, and the statement says whether the start counts.
- `equal-squares` (rects): the largest squares, all equal, that a sheet or a figure can be cut into with nothing left over. Member `want`: "side", how long the side of a square is, or "count", how many squares there are. No givens. It reads the marks, areas and square signs shown, and they must fix every side of the outline, or it is not proved; the answer {number}, up to 10 000. The scene is a figure with no frame, of one part to four, or a frame cut into parts, whose outline alone counts. The side is the largest number that all the sides can be shared by, but larger where squares pass a step of the outline, as with two blocks shifted: take a plain sheet or a figure with one corner out. Refused: overlap, folds, a "?" in the picture, parts that leave a hole between them. A sheet of 108 by 60 gives the side 12 and the count 45; a figure of two parts, 45 by 75 and 60 by 30, with a common base of 105, gives 15 and 23.
- `largest-shared` (enumerate): from the largest number that all of `numbers` can be shared by, one step on. Member `want`: "one", how often it goes into the number at the place `of`; "sum", how often into all of them, added; "product", those counts multiplied. Member `of`, 1 to as many as there are, with "one" alone. Givens `{"numbers": [...]}`, two to four whole numbers, 2 to 10 000. Reads no scene; the answer {number}. Refused: an answer above 10 000. 36 figs and 60 nuts in the most bags all alike, "sum": 8 things in a bag; ropes of 48, 60 and 84 m cut to equal pieces as long as can be, "sum": 16 pieces; [48, 60, 84] with "one" and `of` 3: 7.
- `first-shared` (enumerate): from the first number that all of `numbers` go into, one step on; the same members, givens and refusals: "one", how often the number at the place `of` goes into it; "sum" and "product" of these counts. Bricks of 20, 15 and 6, "product": 120; buns in packs of 6 and cheese in packs of 8, as many of each, `of` 1: 4 packs of buns; tiles of 12 by 18 laid to a square, "product": 6.
- The clue `shares-with` of `keep` (enumerate): `{"shares-with": {"number": 18, "largest": 6, "first": 72}}`: the largest number that both the number and 18 can be shared by is 6, and the first both go into is 72; `number` 2 to 10 000, at least one of `largest` and `first`, 1 to 10 000; numbers up to 10 000. Refused: a `largest` that does not go into `number`, a `first` that `number` does not go into. `only-number` from 1 to 500 with this one clue gives 24.
- What the solvers do not prove and the words must tell: that bags are all alike and nothing is over, that the bricks lie the same way round, and the rests the writer takes off.

## Not allowed
- a number told by what it leaves over, the same rest by several, or a weekday: that is remainders;
- how many divisors ONE number has, or factors found by their product: that is primes-and-factors;
- a digit put in so that a number can be shared: that is divisibility;
- the fewest squares of different sizes that a rectangle is cut into: that is cutting;
- the volume of the cube, or how many cubic centimetres a brick has: that is volume;
- how often they meet, how many squares, or any step past the divisor or the multiple at difficulty 1;
- the names "greatest common divisor" and "least common multiple", or their short forms;
- two numbers that share only 1, or of which one goes into the other: then there is nothing to find;
- a first common multiple above 1000 in a story of time or of rows, or more than three numbers;
- a line of time that shows the meeting, or a drawing that shows the small squares;
- posts, trees or lamps along a length or round a field: this grade has no such topic;
- two boats and their first meeting from two short lists, or the most bunches of roses and tulips: grade 4 has them;
- bricks that may be turned, or squares with waste;
- lights that flash fast, an alarm, medicine at set times.
