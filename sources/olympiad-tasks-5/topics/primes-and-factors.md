---
id: primes-and-factors
title: Primes and factors
prerequisites: [digits]
kinds: [branches]
picture: 15
solver: [enumerate, branches]
questions: [which-keeps, only-number, smallest-number, largest-number, how-many-numbers, factors-of, tree-number]
read_off: []
answer: number
limits: {"asks:factors-of": {most: 0, until: 1}}
---

## Idea
A prime number is shared equally by 1 and by itself alone: 2, 3, 5, 7, 11, 13. 1 is no prime, and 51 is
none either, for it is 3 × 17. Every other whole number above 1 is a product of primes, and however it is
split, the same primes come out: 60 is 6 × 10 or 4 × 15, and both end in 2 × 2 × 3 × 5. The olympiad step is
to take a number apart so far and to put the parts together again as the story wants them. Three ages in a
row have the product 210: the primes are 2, 3, 5 and 7, so 7 stays alone, 2 × 3 and 5 stand beside it, and the
ages are 5, 6 and 7. A prime that is large leaves few choices, so it is placed first. The divisors of a
number are put together from its primes too: 12 is 2 × 2 × 3, and 1, 2, 3, 4, 6 and 12 go into it, six
numbers in three pairs, 1 × 12, 2 × 6 and 3 × 4. An even prime there is only one, so when two primes add up to
an odd number one of them is 2. Grade 4 tested by the last digit or the sum of the digits whether a number
can be shared; here the number is taken apart, and the words prime, factor, divisor and product are used.
One test on one number, and a digit to be put in, stay divisibility's; a number told by its digits, by their
product too, is digits'; two numbers that share a divisor or meet at a multiple are gcd-lcm's.

## The learner can
- tell a prime below 100 from a product such as 51, 57, 87 or 91, by trying 2, 3, 5 and 7;
- split a number up to 10 000 into primes by a tree, and find a number that is hidden in the tree;
- list all the divisors of a number in pairs, and count those between two bounds;
- count the divisors of one number that are not divisors of another;
- put the primes together to two, three or four factors with a rule: in a row, all different, none above a
  bound, of a given sum;
- find two or three primes by their sum, by asking which of them is 2;
- find the smallest number with exactly so many divisors.

## Harder
- rows of up to 40 chairs, how many ways (1) → the row between two bounds (2) → children fewer than the
  things each gets, primes of two digits (3) → row lengths that serve one number and not another (4)
- which of five numbers is prime (1) → the only prime, or the largest, between two bounds (2) → the largest
  prime that goes into a number above 1000 (3)
- one number hidden in a tree, one step (1) → two steps, down and up again (2) → three steps, the top
  hidden too (3)
- two whole numbers in a row by their product (2) → three in a row (3) → three with a bound (4) → four with a sum
  (5)
- two primes with an odd sum, their product or the larger one (2 and 3) → three different primes with an
  even sum (4)
- the smallest number with exactly 4 or 6 divisors (3) → with 10 or 12, or how many numbers up to 100 have
  exactly 3 (4)
- which number can not be the product of numbers up to 10 (3) → how many sets of three number cards from 1
  to 10 have a told product (4)
- stories: chairs in a hall, tiles in a strip, stickers shared in a club, ages of cousins, eggs in trays,
  a box of beads split again and again, number cards multiplied, floors and doors of a tower, a code made of
  three primes, trees in an orchard, dice rolled and multiplied, stamps on the pages of an album

## Examples
1. **Difficulty 1.** "Forty chairs must stand in equal rows. There are at least 2 rows, and at least 2 chairs in
   each row. In how many ways can the chairs stand? Five rows of 8 and eight rows of 5 are two ways."
   No picture. No scene: the givens hold the number. Solution picture: branches — 40 at the top, under it 8 and
   5, under 8 the primes.
   Answer: 6 (the rows can be 2, 4, 5, 8, 10 or 20). Options: 3, 4, 6, 7, 8.
   Trap: 3 (missed-case: stops at 5 rows and forgets the partners 8, 10 and 20); 4 (missed-case: lists 2, 4, 5
   and 8 and stops); 7 (half-checked: lets one row of 40 stand, and minds the 2 chairs in a row alone); 8
   (half-checked: makes the rows equal and drops both "at least").
   Given: `{"ask": "how-many-numbers"}` (enumerate), givens `{"from": 2, "to": 39, "keep": [{"goes-into": 40}]}`;
   number options.
2. **Difficulty 2.** "In this tree each number is the product of the two numbers just under it. The letter A
   hides a number. Which number stands in the place of the question mark?"
   Picture: branches — 504 at the top, under it 12 and A; under 12 the numbers 3 and 4, under 4 the numbers 2
   and 2; under A the "?" and 6, under 6 the numbers 2 and 3. Solution picture: the same tree with 42 and 7.
   Answer: 7 (504 ÷ 12 = 42, and 42 ÷ 6 = 7). Options: 7, 14, 21, 36, 42.
   Trap: 14 (factor-lost: takes only the 3 out of 42 and leaves the 2 in); 21 (factor-lost: takes only the 2 out
   of 42 and leaves the 3 in); 36 (wrong-operation: takes 6 away from 42); 42 (stopped-early: gives A).
   Given: `{"ask": "tree-number"}` (branches), no givens; number options.
3. **Difficulty 3.** "A club shares 357 stickers equally among its children, and no sticker is left. There are
   more than 10 children. Each child gets more stickers than there are children. How many children are there?"
   No picture. No scene: the givens hold the clues. Solution picture: branches — 357, under it 3 and 119, under
   119 the numbers 7 and 17.
   Answer: 17 (357 = 3 × 7 × 17; the products are 3 × 119, 7 × 51 and 17 × 21, and only 17 is above 10 with the
   larger number beside it). Options: 7, 17, 21, 51, 119.
   Trap: 7 (half-checked: each gets more, 51, but there are not more than 10 children); 21
   (answered-other-question: the stickers each child gets); 51 (half-checked: more than 10 children, but each
   gets only 7); 119 (stopped-early: takes out the 3 and stops).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"from": 11, "to": 18, "keep": [{"goes-into": 357}]}`;
   number options. The upper bound is the writer's: 19 × 19 is above 357, so with more than 18 children each
   gets fewer stickers than there are children.
4. **Difficulty 4.** "Rina lays 360 tiles in equal rows, and Omar lays 120 tiles in equal rows. Each uses all
   the tiles. A row may be as short as 1 tile and as long as all of them. How many row lengths can Rina choose
   that Omar cannot?"
   No picture. No scene: the givens hold the numbers. Solution picture: branches — 360 split down to 2, 2, 2, 3,
   3 and 5.
   Answer: 8 (360 has one 3 more than 120, so these lengths need both threes: 9 times 1, 2, 4, 8, 5, 10, 20 or
   40). Options: 3, 7, 8, 16, 24.
   Trap: 3 (wrong-operation: shares 360 by 120); 7 (missed-case: leaves out one row of all 360 tiles); 16
   (answered-other-question: Omar's row lengths); 24 (answered-other-question: all of Rina's row lengths).
   Given: `{"ask": "how-many-numbers"}` (enumerate), givens `{"from": 1, "to": 360, "keep": [{"goes-into": 360},
   {"goes-into": 120}], "match": "one"}`; number options.
5. **Difficulty 5.** "Four cousins multiply their ages, and the product is 2310. Then they add their ages, and the
   sum is 29. How old is the youngest cousin?"
   No picture. No scene: the givens hold the clues. Solution picture: branches — 2310 split down to 11, 7, 5, 2
   and 3.
   Answer: 5 (2310 = 2 × 3 × 5 × 7 × 11. With an age of 22 only 7 is left for three ages whose product is 105, so
   one age is 11. The other three make 210 and add up to 18. With 14 only 4 is left for two ages whose product is
   15, so one is 7. The last two make 30 and add up to 11, so 5 and 6). Options: 2, 3, 5, 6, 11.
   Trap: 2 (stopped-early: gives the smallest prime of the tree); 3 (half-checked: 3, 7, 10 and 11 have the right
   product and the sum 31); 6 (answered-other-question: the second youngest); 11 (answered-other-question: the
   eldest).
   Given: `{"ask": "factors-of", "want": "smallest"}` (enumerate), givens `{"product": 2310, "sum": 29, "count":
   4}`; number options.

## Mistakes
- one-counted-as-prime: takes 1 for a prime, or an odd number such as 51, 57 or 91 that nobody shared by 3 or 7.
- factor-lost: leaves a prime out, or takes one that stands twice only once: 60 as 2 × 3 × 5, so 30.
- missed-case: lists the divisors and leaves some out: the partners of the small ones, 1, or the number itself.
- order-counted: counts 3 × 8 and 8 × 3 as two ways where the task asks for the pairs of numbers alone.
- half-checked: gets the product right and not the sum, or minds one bound and not the other.
- stopped-early: stops at a number that can still be split, or gives a prime of the tree for the factor asked.
- wrong-operation: takes away or adds where the tree multiplies, or shares the two numbers by each other.
- answered-other-question: gives the larger factor for the smaller, the eldest for the youngest, or all the divisors.

## Ways
- factor-tree: splits the number in two factors, and each again, until only primes are left. The goal of the topic.
- list-in-order: writes the divisors in pairs from 1 on, 1 × 40, 2 × 20, 4 × 10, 5 × 8, until the pairs meet. The goal for how many ways.
- two-lists: writes the divisors of both numbers one under the other, and keeps those of one list alone. Good for two people with two numbers.
- try: tries 2, 3, 5, 7 and 11 in turn, or puts a prime to one factor or another and checks the sum. The goal for "is it prime" and for ages.
- mark-off: crosses out of a range the even numbers, then those that 3, 5 and 7 share. Good for the primes between two bounds.

## How to explain
A large number is easier to handle in pieces. Split it into two factors, any two you see. Split each of
them again, until nothing can be split: now you have its primes. It does not matter where you began, the
same primes always come out. Then look at the story. Which prime is so large that it must stand alone? Put it
down first. Share out the small ones after it, and check each rule. If you want all the divisors, write them
in pairs, each small one with its partner. When the partners meet in the middle, you have them all. And
remember that 1 is no prime.

## Pictures
- branches, growing down: a tree of factors. A node shows its number, or a capital letter for a number the
  child has to find on the way, and just one node is the "?". Each node has two nodes under it or none; three
  or four levels, seven to eleven nodes, a number of four digits at most, so that it fits a phone.
- A node cannot be empty: it takes a number, a letter or the "?".
- The picture shows the split, never the hidden numbers, and the statement says the rule of the tree. It
  does not say that the ends are primes where an option that is no prime would then fall out by itself.
- Four of the 26 tasks show a picture, all of them trees with a hidden number. Every other question reads no
  scene and stands without a picture.
- The solution's picture is the tree of the number, split down to its primes, or the statement's tree with
  the letter and the "?" filled in.
- No read-off question. The picture's words name every number of the tree, and the "?" only as "?".

## Questions
- The clue `goes-into` (enumerate): `{"goes-into": n}`, n from 2 to 10 000: the number is a divisor of n, 1 and n among them.
- The givens `from` and `to` (enumerate): the first and the last number tried, both counted; a story that asks for all the divisors has `from` 1 and `to` the number itself.
- `how-many-numbers` (enumerate): how many numbers of the range keep one to three clues; givens `from`, `to`, `keep` and `match`: "all", which it means when left out, "any", "one", just one of them, or "none"; reads no scene; the answer {number}. The divisors of 60 are `{"from": 1, "to": 60, "keep": [{"goes-into": 60}]}`, 12. Two rows and columns turned round are two ways here, and the statement says so.
- `only-number`, `smallest-number`, `largest-number` (enumerate): the one, the smallest or the largest number that keeps one to five clues; givens `from` and `to`, or `places`, and `keep`; read no scene; the answer {number}. `only-number` is not proved where two numbers keep them.
- `which-keeps` (enumerate): the one option that keeps the clues of `keep`; reads the options, whole numbers, and no scene; the answer {number}; not proved where two keep them. "Which can not be the product of numbers up to 10?" among 66, 75, 84, 96 and 98 is asked as `{"keep": [{"leaves": {"by": 11, "left": 0}}]}`, 66: the solver proves that 11 goes into 66 alone, and the writer checks by hand that each other option is such a product, as 98 is 2 × 7 × 7. The other options need a mistake each: 3 × 25 and 3 × 32 are given up at 25 and 32 (stopped-early), 4 × 21 and 2 × 49 at an odd number (one-counted-as-prime).
- lacks member `prime` (enumerate): a clue of `keep`, `{"prime": true}`, only true: the number is above 1 and only 1 and itself go into it. It goes with every question that takes `keep`, on numbers up to 10 000, alone or beside other clues; refused with a larger range or option. `which-keeps` among 51, 57, 59, 77 and 91 gives 59: 51 and 57 only look prime (one-counted-as-prime), 77 and 91 are left by a child who never tries 7 (missed-case); `only-number` from 84 to 96 gives 89; `largest-number` from 1 to 2310 with `goes-into` 2310 gives 11.
- lacks member `divisors` (enumerate): a clue of `keep`, `{"divisors": 6}`, a whole number from 1 to 100: just so many numbers go into the number, 1 and itself among them; numbers up to 10 000. `smallest-number` from 1 to 100 with 6 gives 12, with 12 it gives 60; `how-many-numbers` from 1 to 100 with 3 gives 4, for 4, 9, 25 and 49.
- lacks question `factors-of` (enumerate): whole numbers found by their product or their sum. Member `want`: "smallest" or "largest", of the numbers found; "sum" or "product", of all of them; "ways", how many different sets there are, the order not counted. Givens: `count`, 2 to 5, how many numbers; `product`, 2 to 10 000, or `sum`, 2 to 10 000, or both; and, each left out when the statement does not tell it, `least` and `most`, the bounds of each number, 1 to 10 000, `least` being 1 when left out; `different`, true; `in-a-row`, true, each 1 more than the one before; `prime`, true, each a prime. Reads no scene; the answer {number}. Refused: neither product nor sum; a sum with no product and no `prime`; more than three numbers with no product; "sum" wanted and `sum` given, "product" wanted and `product` given; `in-a-row` beside `different` or `prime`; `most` below `least`. It tries every set, and is proved where all the sets give the same answer; else it is not, and the answers, the ten smallest at most, are the candidates; with no set it has no answer. `{"product": 2310, "sum": 29, "count": 4}` has the one set 5, 6, 7, 11: "smallest" gives 5; with `most` 12 in the place of `sum` 3, 7, 10, 11 is a second one. `{"product": 120, "count": 3, "most": 10}`, "ways": 4. `{"product": 2184, "count": 3, "in-a-row": true}`, "largest": 14. `{"sum": 45, "count": 2, "prime": true}`, "product": 86.
- lacks question `tree-number` (branches): the number at the one node with `ask`, in a tree where each number is the product of the numbers just under it; no members, no givens. A label of digits, 1 to 10 000, is that number; a label of one capital letter is a number to find, the same letter the same number. It reads every node, and works up and down until nothing new follows; the answer {number}, up to 10 000. Refused: a node with one node under it, a thing, a word on a line, a bracket, any other label, no `ask` or two, shown numbers that disagree. Not proved where the "?" stays open. The tree of 504 above gives 7, and a tree whose top is asked, over 12 and 15, gives 180.
- What the solvers do not prove and the words must tell: that turned rows are two ways, that a prime is asked for, the bound of children by "each gets more than there are".

## Not allowed
- a digit put in so that a number can be shared, or which number can be shared by 9: that is divisibility;
- a number told by its digits, by their sum or by their product: that is digits;
- the largest number both can be shared by, or the first both go into: that is gcd-lcm;
- the largest sum or product of two numbers: that is largest-smallest; how many orders the factors have: that is enumeration;
- factors found by their product at difficulty 1;
- a power written with a small number: write 2 × 2 × 2; the rule "add one to each count and multiply" for the divisors;
- 1 as an answer or an option of "which is prime" where the statement does not say that it is none;
- a prime above 100 that the child has to test, or a prime factor above 40 that no smaller sharing uncovers;
- a tree in which a "?" can be told without sharing or multiplying, or a tree that shows the answer elsewhere;
- a list of more than 24 divisors to write out;
- two sets of ages that both fit: try every set, a set with 1 among them;
- an age above 18 of a child, and money as the thing that is shared.
