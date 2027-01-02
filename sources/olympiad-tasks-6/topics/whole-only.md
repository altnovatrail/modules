---
id: whole-only
title: Whole numbers only
prerequisites: [name-the-unknown, remainders]
types: [squeeze-between, two-unknowns-whole, largest-impossible-sum, share-must-be-whole, missing-from-a-sum]
kinds: [coins, line, bars]
picture: 15
solver: [enumerate, coins, pattern]
questions: [amounts, cannot-pay, impossible-price, only-number, largest-number, missing-from-row]
read_off: []
answer: both
---

## Idea
The story seems to tell too little: one equality for two unknowns, a few "more than", a share with no number. But people, cards and packets come whole, and that is the fact nobody says aloud. It leaves one case, or two. The child knows remainders and a letter for an
unknown; grade 5 gave as many facts as there were unknowns. Here "it must be whole" takes the place of the fact that is missing.

`squeeze-between`: every "more than" becomes the smallest whole number that keeps it, and each bound pulls the next. At least 4 foxes, more than twice as many hares, more than twice as many mice: at least 4, 9 and 19, so 32 animals or more. If there are 33, one
is free, and it can only be a mouse, for one fox more would pull hares and mice behind it. The sign: several "more than" and a total, or one number between two bounds. In `two-unknowns-whole` an equality is told, and a remainder decides, not the size.

`two-unknowns-whole`: one equality, two kinds of things. Look at it through one of the prices: 7 × a + 5 × b = 41 says that 7 × a leaves 1 by five; 7 leaves 2, so a is 3, and the next a would be 8, too many. So b is 4. The step is the remainder, or the last digit; to
try every number is no task of the type, so the numbers are large enough that a list is long. In `largest-impossible-sum` the sum is not told: one asks which sums there are.

`largest-impossible-sum`: packets of two or three sizes. Sort the numbers by what they leave by the smallest packet. In each such row the first number that comes out opens the way to all behind it, for one adds the smallest packet again and again. With 3 and 7 the rows begin at 0, 7 and 14; so 11, just
before 14, is the last that fails. As many good numbers in a row as the smallest packet holds prove the rest. Grades 4 and 5 asked it for two coins and by trying; here are three sizes, the count of all that fail, and large numbers.

`share-must-be-whole`: a share of people is a whole number, so the number under the line goes into the whole. Exactly 15 % is 3/20, so 20 goes into it; exactly a sixth, so 6 does. Together 60 goes into it, and a bound picks one. No number of people is told. In
`one-short-everywhere`, of remainders, rests are told; where the whole is known, it is the topic percents'.

`missing-from-a-sum`: the numbers 1, 2, 3 … are added, but something is missing, and the last number is not known. The full sum is a little more than the told one, so write the full sums near it. What is missing must be able to be missing: a number not above the last, two neighbours with an odd sum. 50 from 1, 2, 3 … with
one missing: 55 is full, 5 is missing; 66 would lack 16, and there is no 16 in it. In `mean-tells-the-count`, of decimals, the mean is told, and its tail gives the count.

## The learner can
- turn "more than twice as many" into the smallest whole number that keeps it;
- put bounds into one another, add them, and say where the things left over may go;
- find the one whole number between two bounds, or the smallest group that has a share between two percents;
- look at an equality through one of its numbers, and find one unknown by a remainder or a last digit;
- say how many pairs of whole numbers keep an equality, and choose by one fact more;
- find the largest amount that packets cannot make, and show why all after it can be made;
- count all the amounts that cannot be made;
- find a number of people from shares alone;
- mend a sum with something missing or counted twice, and check that it could be so.

## Harder
- `squeeze-between`: two kinds and a total (1) → three equal bags over 50 kilograms, four below 70: 17; three kinds, at least 3, each more than twice or three times the one before, 35 together (2) → between 40 % and 50 % of 13 children; the smallest class in which more than 45 %
  and fewer than half sing, 11 (3) → can 25 shells lie in four heaps, each more than twice the one before, with the reason: 1, 3, 7 and 15 need 26 (4)
- `two-unknowns-whole`: 31 eggs in boxes of 4 and of 9 (1) → two prices and a sum; the last digit decides, one price ends in 0 (2) → a quiz of 20 questions, 7 points for a right answer, 5 off for a wrong one, 62 in all: how many were left out, 6 (3) → three kinds, the count and the money told,
  two bounds more; in how many ways (4)
- `largest-impossible-sum`: packets of 3 and 5 (1) → how many amounts cannot be made with 4 and 7, 9 of them (2) → three sizes; which of five large numbers cannot be made with 7 and 12 (3) → 6, 10 and 15, where every two share a divisor, 29 (4) → 8, 12 and 15, 49 (5)
- `share-must-be-whole`: exactly 5/8 and exactly 3/5, fewer than 50 (1) → a percent and a third (2) → three sevenths go, then five ninths of the rest; the largest number below a bound (3) → some leave, and a new percent is exact (4) → half, a quarter and a seventh, and
  the rest told by two bounds: fewer than 8 and more than 4, so 56 (5)
- `missing-from-a-sum`: one card lost, 100 left: 5; one number added twice, 200: 10 (2) → a leaf out of a book with an even number of pages; the odd numbers 1, 3, 5 …, one missing, 129 left: 15 (3) → three in a row missing (4) → two neighbours missing, and the nearest full sum is wrong (5)
- one or two tasks with reasons, of `squeeze-between` or `two-unknowns-whole`, at difficulty 4 or 5.
- stories: stickers, shells in heaps, bags of sand, a school choir, a ticket machine, tins in packs, a quiz, a camp, pages of an old book, lockers in a row, a tear-off calendar, raffle cards, buses with two sizes

## Examples
1. **Difficulty 1, `squeeze-between`.** "Ines has 23 stickers. Each shows a star or a moon. At least 7 show a moon. There are more than twice as many stars as moons. How many stickers show a star?"
   No picture and no scene. Solution picture: bars — moons 7, stars 7, 7, 1 and 1.
   Answer: 16 (with 7 moons there are 15 stars or more, 22 stickers; one is free; with 8 moons there would be 17 stars or more, 25 in all, too many; so the free one is a star). Options: 7, 14, 15, 16, 17.
   Trap: 7 (stopped-early: gives the moons); 14 (bound-included: takes just twice as many); 15 (bound-without-example: takes the fewest stars, and one sticker has no place); 17 (half-checked: takes 8 moons and does not add up).
   Given: `{"ask": "amounts", "want": ["stars"]}` (enumerate), givens `{"names": ["moons", "stars"], "facts": [{"times": [1, 1], "is": 23}, {"times": [1, 0], "least": 7}, {"times": [-2, 1], "least": 1}]}`; number options.
2. **Difficulty 2, `two-unknowns-whole`.** "A pen costs 13 coins and a pad costs 9 coins. Omar buys some pens and some pads and pays exactly 150 coins. How many things does he buy in all?"
   No picture and no scene. Solution picture: line — style row, the cards 78 and 72.
   Answer: 14 (150 leaves 6 by nine, and a pen leaves 4; 6 pens leave 24, so 6; they cost 78, and 72 is 8 pads; the next number of pens that fits is 15, too dear; 6 + 8). Options: 6, 8, 12, 14, 16.
   Trap: 6 (stopped-early: gives the pens); 8 (stopped-early: gives the pads); 12 (not-whole-accepted: 10 pens and 2 pads make 148, and two coins are spent on nothing); 16 (not-whole-accepted: 1 pen and 15 pads make 148
   too).
   Given: `{"ask": "amounts", "want": ["pens", "pads"]}` (enumerate), givens `{"names": ["pens", "pads"], "facts": [{"times": [13, 9], "is": 150}]}`; number options.
3. **Difficulty 3, `largest-impossible-sum`.** "A ticket machine takes only the three kinds of coin in the picture. It gives no change, and Lena has plenty of each kind. What is the largest whole price that she cannot pay exactly?"
   Picture: coins — one group with no holder, a coin of 4, a coin of 10 and a coin of 11. Solution picture: line — style row, the cards 18, 19, 20, 21.
   Answer: 17 (by four the first prices that come out are 4, 21, 10 and 11, one for each remainder; the last row to begin, 1, 5, 9, 13, 17, begins at 21; 18, 19, 20 and 21 can all be paid, and then every price by one coin of 4 more). Options: 6, 13, 17, 21, 29.
   Trap: 6 (missed-case: looks at even prices alone); 13 (first-found-not-best: finds a price that fails and does not look four further); 21 (stopped-early: gives the first price of the last row, 10 and 11 together); 29 (missed-case: uses
   the coins of 4 and 11 and forgets the 10).
   Given: `{"ask": "cannot-pay", "of": "largest", "any": true}` (coins), no givens; number options.
4. **Difficulty 4, `share-must-be-whole`.** "Fewer than 200 children came to a camp, and exactly 5/9 of them came by bus. On Monday three children went home. Of those who stayed, exactly 45 % can swim. How many of them can swim?"
   No picture and no scene. Solution picture: bars — one bar of 63 in three parts, 27, 33 and 3.
   Answer: 27 (9 goes into the number that came, and 20 into that number less three, for 45 % is 9/20; so it is 3 more than 20, 40, 60 …: 23, 43, 63, and 63 is the first that 9 goes into; the next is 180 further; 60 stayed, and 9/20 of 60 is 27).
   Options: 27, 54, 60, 63, 81.
   Trap: 60 (stopped-early: gives those who stayed); 63 (stopped-early: gives those who came); 54 (half-checked: takes 123 children, right for the swimmers, and 9 does not go into 123); 81 (ignored-condition: takes 180, into which 9 and 20 both go, as if
   nobody had left).
   Given: `{"ask": "amounts", "want": ["swim"]}` (enumerate), givens `{"names": ["came", "bus", "swim"], "facts": [{"times": [5, -9, 0], "is": 0}, {"times": [-9, 0, 20], "is": -27}, {"times": [1, 0, 0], "most": 199}]}`; number options.
5. **Difficulty 5, `missing-from-a-sum`.** "Lockers stand in a row and are numbered 1, 2, 3 and so on. Two lockers side by side have lost their number plates. The numbers on all the other plates add up to 796. What is the smaller of the two lost numbers?"
   No picture and no scene. Solution picture: line — style row, the cards 31, 32, 33, 34, with 32 and 33 yellow.
   Answer: 32 (1 to 40 make 820, so 24 would be missing, but two neighbours have an odd sum; 1 to 41 make 861, 65 is missing, 32 and 33; 1 to 42 make 903, and 107 is more than 41 and 42). Options: 12, 32, 41, 53, 65.
   Trap: 12 (not-whole-accepted: halves the 24 that 40 lockers lack, though two neighbours cannot make it); 41 (stopped-early: gives the number of lockers); 53 (half-checked: takes 42 lockers, which have no number 53); 65 (stopped-early: gives both
   lost numbers together).
   Given: `{"ask": "missing-from-row", "want": "changed"}` (pattern), givens `{"sum": 796, "change": "out", "many": 2}`; number options.

## Mistakes
- bound-included: takes "more than twice" as just twice, or "fewer than 50" as 50 too.
- bound-without-example: adds up the smallest numbers and does not place what is left over.
- not-whole-accepted: shares and drops the rest, or takes half a person, as if the answer were whole.
- half-checked: keeps one share, one bound or the sum, and not the other fact.
- stopped-early: gives the other kind, the people who stayed, the full count or the first number that can be made.
- missed-case: leaves out a coin, a row of remainders or a second number that fits.
- first-found-not-best: finds an amount that cannot be made and does not ask for a larger one.
- ignored-condition: forgets that some left, or that both kinds were bought.

## Ways
- squeeze: writes the least and the most each number may be, puts one bound into the next, and adds. The topic's own way.
- work-with-rests: puts remainders by one price in place of the numbers, and finds the other unknown by them.
- last-digit-first: looks at the last digit of the sum where one price ends in 0 or 5.
- count-in-steps: writes the numbers in rows, as many columns as the smallest packet, and marks where each column begins to come out.
- bound-then-example: shows that no larger amount fails, and that this one does.
- make-a-table: writes the full sums 1 + 2 + 3 + … near the told one, and beside each what would be missing.
- try: puts the number found into every fact of the story.

## How to explain
Ask first what must be whole: people, plates, pens. Then use it. Does the story say "more than"? Write the smallest whole number that is enough, and let it push the next one. Add them all up. How much is left over, and who can take it? Is there one equality and two unknown numbers? Share everything
by one of the prices and look only at what is left over. Is there a share and no number? Then the number below the line goes into the whole. And if a sum has a hole in it, fill it up to the next full sum. Could just that be missing? If not, go one further.

## Pictures
- coins: one group with no holder, a coin of each kind, two or three of them, each up to 999; the statement says that there is plenty of each. All four to six pictures of the 30 tasks are of `largest-impossible-sum`. Goods with prices are not drawn: no question reads them for a count.
- bars, and line in style row with up to eight cards, for more come out small on a phone: for solutions. A card holds three characters, or a whole number up to 10 000; its colour is not said in the picture's words, so the solution's text names the cards too.
- Never drawn: a row of numbers with the good ones marked, a bar with its smallest length, a group cut into 20 parts, the full row with its gap. They are the steps.
- No read-off question.

## Questions
- `amounts` (enumerate), for `squeeze-between`, `two-unknowns-whole` and `share-must-be-whole`: one to four whole numbers, each 0 to 10 000, that keep told equalities and bounds. Givens: `names`, one to four different words of up to 12 characters; `facts`, 1 to 8 of `{"times": one whole number from −1000 to 1000 for each name, in their order, not all 0}` with just one of `"is"`, `"least"` or `"most"`, from −10 000 to 10 000; `from`, the least each of them may be,
  0 or 1, 1 when left out; `different`, true when no two are equal. "More than twice" is `least` 1 of `[-2, 1]`. Member `want`: a list of names, whose numbers are added; or "ways", how many different sets fit; or "can", whether one fits, a {truth}; `which`, "least" or "most", with a list alone, left out where one value fits. Facts that let a number pass 10 000 are refused, so a smallest group, and often "can", takes a `most` too;
  so are facts that leave more than 5 000 000 sets to try. Reads no scene and refuses one. {number}; not proved where sets give different values, the ten smallest its candidates; no answer where none fits, but for "can", then no, and "ways", then 0. Example 1: 16. Example 2: 14, and with `["pens"]` 6. Example 4: 27.
  Quiz: names right, wrong, left, `[1, 1, 1]` is 20, `[7, -5, 0]` is 62, from 0, want left: 6. Three kinds at 9, 5 and 2 coins, 40 things for 150: ways 3. Four heaps, each at least twice the one before and 1, 25 in all: can, no; 26: yes. One name, `[3]` least 51 and `[4]` most 69: 17.
  Two unknowns in a product are into-a-product's.
- `cannot-pay` (coins): of the whole prices from 1 on that the coins cannot make, the largest, `"of": "largest"`, or how many, `"how-many"`, with `any` true for plenty of each. No givens; reads every coin; {number}. Refused where one number above 1 goes into all the coins, and where goods stand in the scene; no answer above 10 000. 4 and 7: largest 17, how many 9. 6, 10, 15: 29. A packet is a coin of its size: hidden, with the packets told in words.
- `impossible-price` (coins): which of the five prices offered cannot be made, `any` true; five different whole numbers, just one of them impossible. 7 and 12, of 59, 64, 65, 66 and 67: 65. The step is to compare the remainders, so the largest impossible one is a good key.
- `only-number`, `largest-number` (enumerate): the number from `from` to `to`, up to 10 000, that keeps one to five clues; `leaves` with `left` 0 for a share, where the writer turns 45 % into 20 and 5/9 into 9; no scene; {number}. A bound that leaves two numbers is not proved. Where a part of the people is asked, not the whole, it is `amounts`. With the rest told by bounds, `more-than` and `less-than` of the whole are worked out by the writer.
- `missing-from-row` (pattern): the numbers 1, 2, 3 … to a last one that is not told are added, but for some, or with one twice, and the outcome is told. Givens: `sum`, 1 to 10 000, or in its place `mean`, a text as "13.68", exact; `change`, "out" or "twice", always told; `many`, how many side by side are left out, 1 to 10, 1 when left out, refused with "twice"; `leaf`, true for two pages of one leaf, an odd
  number and the next, with "out" and with no `many` and no `step`, and then the last number is even; `step`, 1 to 10, 1 when left out: with 2 the row is 1, 3, 5 … A mean is the outcome shared by the numbers that are there: those left, or with "twice" the cards, each once. Member `want`: "changed", the number left out or counted twice, the smallest of several; "together", what those left out make; "last", the last number of the row; "can", a {truth}.
  At least one number of the row is left. Every last number is tried until no row fits. Reads no scene and refuses one. {number}; not proved where rows give different values, the ten smallest its candidates; no answer where none fits, but for "can". Example 5: changed 32, last 41, together 65. The rest asked for "changed", with "out" but for the second: sum 100: 5; sum 200, "twice": 10; sum 129, step 2: 15; sum 603 with `leaf`: 31, and last 36. The topic decimals asks it with `mean`.
- Not proved by any solver: why all prices after the last one can be paid, and the reasons of an option beside its side.

## Not allowed
- a story in which the five options, put in one after another, give the answer sooner than the step: ask for a sum, a count or the other kind;
- two sets of numbers that fit, unless the question asks for the most, the least or how many;
- two equalities for two unknowns: name-the-unknown's; factors of a product: into-a-product's; rests told of one number: remainders';
- the least that the largest of some numbers can be: grade 5 has it; two coins with "the largest price" and nothing more, above difficulty 1: grades 4 and 5 have it;
- packets of 6, 9 and 20, a hundred birds for a hundred coins, and a leaf lost from a book whose sum is 1000 or 2027: they stand in many books;
- a share that is "about" so many percent: the statement says "exactly"; "some" where none may be meant: say "at least one of each";
- a leaf whose first page is even, or a book that ends on an odd page, without a word about it;
- a full sum above 10 000, a price above 300, more than three kinds of coin;
- children left behind or sent home for a fault, money worries, real money.
