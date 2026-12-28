---
id: largest-smallest
title: The largest and the smallest
prerequisites: [averages, number-puzzles]
kinds: [rects, coins, pyramid, line]
picture: 30
solver: [enumerate, rects, coins, pyramid]
questions: [least-largest, most-smallest, most-largest, least-smallest, most-count, fewest-count, largest-product, smallest-sum, best-of-cards, largest-by-perimeter, fewest-coins, least-cost, cannot-pay, largest-top]
read_off: []
answer: number
limits: {"asks:least-largest": {most: 0, until: 1}, "asks:most-smallest": {most: 0, until: 1}, "asks:least-cost": {most: 0, until: 2}, "asks:cannot-pay": {most: 0, until: 3}, "asks:best-of-cards": {most: 0, until: 2}}
---

## Idea
"How small can the largest one be?" has an answer in two halves, and neither will do alone. Six different numbers make 47.
First the bound: were the largest only 10, the six would make 10 + 9 + 8 + 7 + 6 + 5 = 45 at most, and that is too little,
so the largest is 11 or more. Then the example: 5, 6, 7, 8, 10 and 11 make 47, so 11 can be. A bound with no example may be
wrong, for perhaps nothing reaches it; an example with no bound may not be the best. The bound comes from pressing the
numbers together: for the least largest they stand as close as they can, for the most that one can have the others are as
small as they can be, 1, 2, 3 and so on. The same two halves find how many different numbers make 50 at most: 1 + 2 + … + 9
= 45, ten would need 55, and 1 to 8 with a 14 are nine. A product grows as its parts come closer: 9 × 10 is the best of a
length and a width that make 19, so equal ways round do not hold equal areas. With coins and packs the bound comes from
the best coin or the cheapest pack: 17 lemons at 5 each would cost 85, but packs of four do not make 17, so more than 85,
and 88 is reached. New in grade 5; from grade 4 it takes up the largest rectangle of a given way round and the cheapest
packs, and asks for the reason too. The largest sum of a line in a figure is number-puzzles', the mean averages', "surely"
sure-to-get's, the largest number with a rule on its digits digits', the fewest pieces of a shape cutting's.

## The learner can
- press different numbers of a given sum together, and say how small the largest or how large the smallest can be;
- say how large the largest can be, with the others as small as the task lets them;
- do the same for the two or three largest together;
- find how many different numbers a sum can be made of at most, or how few when none may pass a bound;
- split a sum into two or three parts with the largest product, and find two factors with the smallest sum;
- find the largest area for a fence, also with a wall for one side;
- find the fewest coins or the least money when the best coin or pack does not come out;
- lay cards as two numbers with the largest or the smallest product;
- give the example that reaches the bound, and go on when none does.

## Harder
- a fence or two parts with a whole number of each (1) → three parts, or parts that must differ (2, 3) → a wall for one side (4)
- the largest one can have (1) → the least the largest can be, the numbers in a row but for a rest of 1 or 2 (2) → a rest of
  3 or more, or a number told (3) → the two or three largest together (4, 5)
- how many at most (1, 2) → how few, none above a bound (3) → a sum got from a mean first (4)
- numbers that may be equal, none above a bound: how small can one be (2) → the two smallest together (3)
- fewest coins where the largest first is not best (3) → packs with prices, a bound for one thing (4) → the largest price no coins make (5)
- cards as two numbers: the least sum (3) → the largest product (4)
- cards at the bottom of a wall, the largest top (3)
- a spread of the 21: 8 different numbers of a sum, 3 parts and products, 3 fences, 4 coins and packs, 2 cards, 1 wall
- stories: books on shelves, shells, a relay, points of a quiz, stamps on pages, a ribbon round a lid, a jetty, a toy till,
  lemons at a market, rows of a choir, marbles in jars, a kite tail, steps of a week, seeds in pots

## Examples
1. **Difficulty 1.** "Dina glues 46 centimetres of ribbon once round the edge of a lid, with no gap and no overlap. The lid is a
   rectangle, and each side is a whole number of centimetres. What is the largest area the lid can have, in square centimetres?"
   No picture. Hidden scene: rects — unit cm, no frame, one part, `facts` 8 wide and 15 high, no number shown. Solution picture:
   one part 12 cm by 11 cm, area 132.
   Answer: 132 (a length and a width make 23; 11 × 12, and 10 × 13, 9 × 14 and every other pair cover less). Options: 22, 126,
   130, 132, 144.
   Trap: 22 (same-perimeter-same-area: takes 1 × 22, as if every lid with this ribbon were as large); 126 (first-found-not-best:
   tries 9 × 14 and stops); 130 (first-found-not-best: tries 10 × 13 and does not come closer still); 144 (ignored-condition:
   makes a square of side 12, which needs 48 centimetres).
   Given: `{"ask": "largest-by-perimeter"}` (rects), givens `{"perimeter": 46}`; number options.
2. **Difficulty 2.** "Zoe puts 47 books on six shelves. No two shelves have the same number of books. What is the smallest
   number of books that can stand on the fullest shelf?"
   No picture and no scene. Solution picture: line — style row, the cards 5, 6, 7, 8, 10, 11.
   Answer: 11 (with 10 on the fullest there are 10 + 9 + 8 + 7 + 6 + 5 = 45 at most, too few; 5, 6, 7, 8, 10 and 11 make 47).
   Options: 8, 10, 11, 12, 13.
   Trap: 8 (ignored-condition: shares 47 as evenly as it goes, and shelves have the same number); 10 (bound-without-example:
   takes six numbers in a row, 5 to 10, which make only 45); 12 (first-found-not-best: puts the two books left on the
   fullest shelf); 13 (first-found-not-best: finds 4, 5, 7, 8, 10 and 13 and stops).
   Given: `{"ask": "least-largest"}` (enumerate), givens `{"count": 6, "sum": 47, "different": true}`; number options.
3. **Difficulty 3.** "Nadia's toy till takes only the three kinds of coin in the picture, and it gives no change. She has
   plenty of each kind. She pays exactly 60. What is the smallest number of coins that she can use?"
   Picture: coins — one group with no holder, a coin of 21, a coin of 15 and a coin of 1. Solution picture: four coins of 15.
   Answer: 4 (two coins make 42 at most; three make 63, 57 or less, never 60; four coins of 15 do). Options: 3, 4, 6, 12, 20.
   Trap: 3 (bound-without-example: sees that two are too few and does not look whether three can make 60); 6 (greedy-coin:
   two of 21, one of 15 and three of 1); 12 (first-found-not-best: one of 21, two of 15 and nine of 1); 20
   (first-found-not-best: two of 21 and eighteen of 1).
   Given: `{"ask": "fewest-coins", "price": 60, "any": true}` (coins), no givens; number options.
4. **Difficulty 4.** "A cook needs exactly 17 lemons, and not one more. The picture shows the three ways in which the market sells
   them. The prices are in coins. What is the least that the cook can pay?"
   Picture: coins — goods: a lemon, price 9; three lemons, price 16; four lemons, price 20. Solution picture: coins, one group with
   no holder, two coins of 20 and three of 16, one for the price of each pack.
   Answer: 88 (a lemon costs 5 at the least, so 17 cost 85 or more; a pack of three costs 1 over that and a single lemon 4 over;
   with no pack of three, with one or with two, the lemons left are no full fours; three of them and two packs of four cost 48 + 40).
   Options: 85, 88, 89, 94, 100.
   Trap: 85 (bound-without-example: takes 5 for each lemon, though packs of four do not make 17); 89 (greedy-coin: four packs of
   four and a single lemon); 94 (first-found-not-best: three packs of four, one of three and two single lemons); 100
   (ignored-condition: five packs of four, three lemons too many).
   Given: `{"ask": "least-cost", "things": 17}` (coins), no givens; number options.
5. **Difficulty 5.** "Eight children fold 95 paper boats in all. No two of them fold the same number. The three who fold the
   most put their boats on the pond. What is the smallest number of boats that can be on the pond?"
   No picture and no scene. Solution picture: line — style row, the cards 8, 9, 10, 11, 12, 14, 15, 16.
   Answer: 45 (with 44 on the pond the third largest is 13 at most, the other five make 12 + 11 + 10 + 9 + 8 = 50 at most, and
   94 are too few; 14, 15 and 16 beside 8 to 12 make 95). Options: 36, 42, 44, 45, 47.
   Trap: 36 (ignored-condition: shares evenly, twelve for each of the three); 42 (stopped-early: takes 8 to 15, which make 92,
   and forgets the three boats left); 44 (bound-without-example: gives 13, 15 and 16, but then one boat has no place); 47
   (first-found-not-best: finds 6, 9, 10, 11, 12 and 14, 16, 17 and stops).
   Given: `{"ask": "least-largest"}` (enumerate), givens `{"count": 8, "sum": 95, "different": true, "together": 3}`; number options.

## Mistakes
- bound-without-example: gives a bound that nothing reaches: numbers in a row that do not make the sum, the price of the best pack times the things.
- first-found-not-best: takes a way that keeps every rule and does not ask whether a better one is left.
- stopped-early: gives a step on the way: the row of numbers before the rest is shared out, one side for the area, the parts for their product.
- ignored-condition: lets two numbers be equal, uses more than there is, buys too many, or goes past the bound told.
- same-perimeter-same-area: thinks that every rectangle with one way round holds as much, or that a longer one holds more.
- greedy-coin: takes the largest coin or pack first and never tries one fewer.
- off-by-one: starts the numbers at 0 where each has at least 1, or gives the count of numbers one too many or too few.

## Ways
- bound-then-example: shows first that it cannot be less, or more, and then an example that reaches it. The topic's own way.
- boxes-evenly: puts the numbers as close together as the rule lets them, and then finds a place for what is left, from the top down.
- list-in-order: writes the pairs or the packs in order, the best first, and stops when nothing better can come.
- make-a-table: writes a length, a width and their product side by side, and sees where it is largest.
- try: moves one from a number to another and looks whether it gets better.

## How to explain
You are looking for two things, not one. The first is a wall: why can it not go further? Press the numbers together as closely
as the rule lets you, or give everybody else as little as you may, and add up. Is it too much, or not enough? Then you know what
is impossible. The second is an example. Write down real numbers that keep every rule and stand right at the wall. If you find
them, you are done, and nobody can do better. If you cannot, the wall stands one step further on: move it and look again. With
a product, take from the larger part and give to the smaller one, and watch what happens.

## Pictures
- coins: one group with no holder, a coin of each kind, for "plenty of each"; or `goods` on a shelf, one thing sold in two or three
  ways, `count` 1 to 4 on a tag, no more: a pack of six is not drawn. One, three and four things
  fill the shelf; a shelf with every pack bought is refused, so the solution shows their prices as coins. Prices are whole numbers with no unit.
- pyramid: three to five rows, `rule` "sum", `showRule` true, every brick empty (`null`); the cards are told in the statement, not drawn.
- rects: for a fence the picture shows a rectangle with no number, which carries no fact, so it stays hidden; the solution marks both sides.
- line, style row: number cards, up to 12, for the solution alone.
- 7 to 9 of the 26 tasks show a picture: about six of coins and goods, one or two walls.
- Never drawn: the best rectangle, a row of numbers that are close together, the best coin alone.
- `bins` and `cuts` speak English alone, so no lorry, box or pancake is drawn. No read-off question.

## Questions
- `least-largest` (enumerate): the least that the largest of some whole numbers can be; no members; givens `count` 2 to 12, `sum` 1 to 10 000, `different`, true when no two are equal, left out when they may be, `from`, the least a number may be, 1 when left out, 0 to 10 000, `to`, the most it may be, not below `from`, and `together`, 1 when left out, below `count`: how many of the largest are added up. Reads no scene and refuses one; the answer {number}, by counting, not by a list of every way; no answer where no numbers fit. `{"count": 6, "sum": 47, "different": true}`: 11; `{"count": 8, "sum": 95, "different": true, "together": 3}`: 45.
- `most-smallest` (enumerate): the most that the smallest can be, or the smallest `together` of them; the same givens. `{"count": 5, "sum": 62, "different": true}`: 10.
- `most-largest` (enumerate): the most that the largest can be, the same givens. `{"count": 5, "sum": 62, "different": true}`: 52.
- `least-smallest` (enumerate): the least that the smallest can be, the same givens; refused without `to`. `{"count": 5, "sum": 90, "to": 20}`: 10.
- `most-count` (enumerate): of how many different whole numbers a sum can be made at most; no members; givens `sum`, 1 to 10 000, and `from`, 0 to 10 000, 1 when left out; reads no scene and refuses one; the answer {number}. `{"sum": 50}`: 9. And `fewest-count` (enumerate), of how few at least; givens `sum`, `from` and `to`, 0 to 10 000, refused without `to`. `{"sum": 40, "to": 9}`: 7. The numbers are always different, and one number alone counts as one; no answer where none make the sum.
- `largest-product` (enumerate): the largest product of whole numbers, each 1 or more, with a given sum; no members and no scene; givens `count` 2 to 4, `sum` 2 to 200, `different`; the answer {number}, none where the sum is too small for so many. `{"count": 3, "sum": 20}`: 294, 6 × 7 × 7; with `"different": true` 280, 5 × 7 × 8.
- `smallest-sum` (enumerate): the smallest sum of whole numbers with a given product; no members and no scene; givens `count`, 2 or 3, and `product`, from 2 to 10 000. `{"count": 2, "product": 96}`: 20, 8 + 12.
- `best-of-cards` (enumerate): digit cards laid as two numbers, the largest or the smallest product, sum or difference; members `which`, "most" or "least", and `does`, "product", "sum" or "difference"; givens `digits`, three to six cards from 0 to 9, two of which may be alike, all used, and `places`, how many each number has, as [2, 2], no number starting with 0 nor a 0 alone; a difference is the larger less the smaller. No scene; the answer {number}. Digits 2, 3, 5, 8, places [2, 2], product: most 4346, 53 × 82, least 950, 25 × 38.
- `largest-by-perimeter` (rects): the largest area of a rectangle of whole sides; no members; givens `{"perimeter": n}`, even, 4 to 10 000; the scene is one part, no frame, with that perimeter in its `facts` and no number shown; the answer {number}.
- `largest-by-perimeter` by a wall: givens `{"fence": n, "wall": true}` in the place of `perimeter`, n 3 to 10 000, odd or even: a wall is one side and the fence makes the other three. The scene is one part whose width and two heights make the fence; it shows no wall, so the statement tells it. Refused: `fence` without `wall` or beside `perimeter`. `{"fence": 32, "wall": true}`: 128, 8 by 16; 34: 144.
- `fewest-coins` (coins): the fewest coins that make a price; members `price`, and `any` true for plenty of each value shown; no givens; the answer {number}. The solution says why one coin fewer cannot be.
- `least-cost` (coins): the least money for exactly `things`, 2 to 100, of one thing sold in two or three ways; no givens; the answer {number}. No answer where more things cost the same or less. With packs of 1 to 4 only two rests are no trivial step, and grade 4, example 4 and the reference task have both, so a new task's story adds a step of its own.
- `cannot-pay` (coins): the largest price that the coins cannot make, `{"of": "largest", "any": true}`; no givens; the answer {number}. Coins of 7 and 9: 47. Refused where all values stand in one times table.
- `largest-top` (pyramid): the largest or the smallest number at the top of a wall of sums when cards are laid in its bottom row; member `which`, "most" or "least"; givens `cards`, three to five whole numbers, 0 to 1000, one for each brick of the bottom row, all used, not all alike; the scene has one brick at the top, three to five in the bottom row, the rule "sum" and every brick empty; the answer {number}, none above 10 000. Four rows, cards 3, 5, 6, 9: most 53, least 39.
- No solver proves what a story adds: that a shelf may not be empty stands in the words, or `from` is 0.

## Not allowed
- a task whose bound is not reached unless the words lead the child to look further, below difficulty 3;
- the largest or smallest sum of a line of a figure: number-puzzles; "surely", "at least two of them have the same": sure-to-get;
- a mean told and one number asked exactly: averages; the largest number with a sum of digits, or digits struck out: digits;
- the largest square a sheet is cut into, the most equal bouquets: gcd-lcm; the fewest pieces of a figure: cutting; "in how many ways": enumeration;
- a "largest" with no end, as the largest sum of any two numbers: the task always holds what bounds it;
- ten different numbers or more, a product of more than four parts, sides or parts that are no whole numbers;
- a fence round a run or a wire bent into a rectangle with nothing more to it, and packs of three and four with two things over:
  grade 4 has them;
- words that give the way: "closest together", "as even as can be", "a square is best";
- "at least" and "at most" both in one question: say "the smallest number that … can be";
- the sum 50 of five different numbers, or 100 of seven with the three largest asked: they stand in many books;
- anyone who gets too little to eat, a race for who is best, real money or its names.
