---
id: primes-and-factors
title: Prime factors at work
prerequisites: []
types: [prime-needs-a-partner, neighbours-share-nothing, even-exponents, divisors-by-exponents, repeated-block]
kinds: [line, branches]
picture: 15
solver: [enumerate]
questions: [put-aside, factors-of, smallest-number, only-number, largest-number, how-many-numbers, which-keeps, divisor-count, any-number]
read_off: []
answer: both
limits: {"asks:any-number": {most: 0, until: 3}}
---

## Idea
A number is a bag of primes, and the answer can be read from which primes lie in it and how often. Grade 5 splits a number into primes by a tree,
lists its divisors in pairs, and puts primes together to ages; that is known here. Grade 6 no longer builds the number: it asks what the
primes allow.

`prime-needs-a-partner`: where two products are to be equal, every prime must stand on both sides equally often. Look at the large primes first. Of
the cards 2, 3, 5 and 6, five goes into one card alone, so that card can lie in no heap, and 2 × 3 = 6 is left. One prime decides; where every
prime must be looked at, and one chooses how often it stands, it is `even-exponents`.

`neighbours-share-nothing`: nothing but 1 goes into both of two numbers that follow one another. So a prime with all its copies goes to one of the two. If a product of
neighbours can be shared by 12 = 4 × 3, then 4 goes into one of them, both twos together, and 3 goes into one: 3 and 4, 8 and 9, 11 and 12. The
sign of the step: two numbers in a row and their product. The type `one-of-a-row-divides`, of the topic impossible, says that some number of a row can be
shared; here it is told that only one can.

`even-exponents`: a square holds each prime an even number of times, a cube three, six or nine times. Two such conditions act on one number, and each prime
is settled by itself. Twice a number is a square and three times it is a cube: the twos stand 1, 3 or 5 times by the first and 0, 3 or 6 times by the second, so 3 times;
the threes stand twice; 8 × 9 = 72. Its twin `exponents-add`, of the topic number-puzzles, puts the small numbers of the powers into cells and adds them; here nobody adds them,
each only has to be even or to go by threes.

`divisors-by-exponents`: a divisor is made by choosing how many times to take each prime, no time at all among the choices. 2³ × 5² has 4 × 3 = 12
divisors. The way back is the harder half: from the number of divisors to the powers. Where the list of pairs is shorter than the count, it is
grade 5's.

`repeated-block`: a block written twice or three times is the block times a number of ones and zeros: 52 52 is 52 × 101, 347 347 is 347 × 1001, 52 52 52 is
52 × 10101. And 1001 = 7 × 11 × 13, 10101 = 3 × 7 × 13 × 37, while 101 is a prime. These primes are in every such number, whatever the block. Where the
block goes into an equation and moves, it is `block-as-one-letter`, of the topic digits.

## The learner can
- find the prime that goes into one number of a set alone, also when it hides in 14 or 26, and say what follows;
- test whether numbers can fall into heaps with equal products;
- give each prime with all its copies to one of two neighbours, and find the neighbours;
- say from the primes of a number whether it, its half or its third is a square or a cube;
- find the smallest number that keeps two such conditions, one prime after another;
- count the divisors of a product from how often each prime stands in it, without a list;
- find a number from how many divisors it has;
- write a repeated block as a product, and use the primes of 101, 1001 and 10101.

## Harder
- `prime-needs-a-partner`: seven cards, one too many (1) → a set where a second large prime has a partner and misleads; three heaps (2) → how few cards must go so that
  two heaps are possible; two cards put aside, their sum asked (3) → possible or impossible, with the reason (4)
- `neighbours-share-nothing`: the first neighbours whose product ends in two zeros (1) → a product told by its primes; a product that 7 and 13 go into (2) → stairs of 1, 2, 3 … boxes, where
  the sum is half a product of neighbours (3) → the first neighbours for 675 or 2000; how many such pairs there are up to a bound (4)
- `even-exponents`: a square that is a cube as well (1) → twice it, and three times it (2) → half and a fifth of it; how many squares go into a number (3) → a third
  and a quarter of it, and the largest below a bound (4) → how many numbers up to 10 000 make a square when doubled or a cube when taken three times, but not both (5)
- `divisors-by-exponents`: a product of five small primes (1) → only the odd divisors, or those that are squares (2) → a power of a number that is no prime; the smallest odd number with so
  many divisors (3) → the number of divisors and a number that goes into it (4) → divisors of a large power that are squares and cubes at once (5)
- `repeated-block`: the largest prime that goes into every number of this kind; which of five numbers goes into all of them (2) → the smallest block for which 49 goes into the long number;
  how many divisors 1001 times a prime has (3) → possible or impossible: three numbers in a row whose product is a block written twice (4) → can it be a square (5)
- a task with reasons stands at difficulty 4 and 5 alone, one or two a topic; about half of them have a key on the side of "Possible".
- stories: cards in two heaps, lockers side by side, a box of cubes, a stair of bricks, a machine that stamps a number twice, tiles of a hall, a code of
  primes, stickers for an album, a robot that multiplies, beads in equal strings, a ribbon with a number printed again and again

## Examples
1. **Difficulty 1, `prime-needs-a-partner`.** "Nina has the seven cards of the picture. She puts one card aside. She lays all the others in two heaps and
   multiplies the numbers in each heap. The two products are equal. Which card did she put aside?"
   Picture: line — style `row`, `things` the cards 3, 5, 8, 12, 14, 18, 20. Solution picture: branches — 14, under it 2 and 7.
   Answer: 14 (7 goes into 14 alone, so the heap with the 14 would have a product that 7 goes into, and the other not; 3 × 12 × 20 = 5 × 8 × 18 = 720).
   Options: 3, 5, 8, 14, 20.
   Trap: 3 (factor-lost: does not see the 3 in 12 and in 18); 5 (factor-lost: does not see the 5 in 20); 8 (odd-exponent-square: sees the three twos of
   the 8 and forgets the twos in the other cards); 20 (stopped-early: finds the prime 5 in the 20 and does not look for its partner).
   Given: `{"ask": "put-aside", "want": "number"}` (enumerate), givens `{"heaps": [1, 1], "does": "product"}`; number options.
2. **Difficulty 2, `neighbours-share-nothing`.** "The numbers of two lockers follow one another, like 14 and 15. Tariq multiplies the two numbers and splits the
   product into primes. He finds the 2 six times, the 3 twice and the 7 once. What is the larger number?"
   No picture and no scene. Solution picture: branches — 4032, under it 64 and 63.
   Answer: 64 (no prime goes into both, so all six twos are in one number, 64, and the 9 and the 7 make 63). Options: 32, 63, 64, 72, 84.
   Trap: 32 (factor-lost: takes the 2 only five times); 63 (stopped-early: gives the smaller number); 72 (both-share-prime: 56 × 72 has the right primes, but both are
   even); 84 (both-share-prime: 48 × 84 has the right primes, but 2 and 3 go into both).
   Given: `{"ask": "factors-of", "want": "largest"}` (enumerate), givens `{"product": 4032, "count": 2, "in-a-row": true}`; number options.
3. **Difficulty 3, `even-exponents`.** "Zuri has a box of small cubes, all alike. With exactly half of them she can lay one flat square. With exactly a fifth
   of them she can build one large cube with no hole in it. What is the smallest number of cubes in the box?"
   No picture and no scene. Solution picture: branches — 5000, under it 8 and 625.
   Answer: 5000 (the half needs the twos 1, 3, 5 … times and the fives an even number of times; the fifth needs the twos by threes and the fives 1, 4, 7 … times; so
   2³ × 5⁴; the half is 50 × 50, the fifth 10 × 10 × 10). Options: 40, 50, 1000, 1250, 5000.
   Trap: 40 (odd-exponent-square: the fifth is a cube, but the half, 20, has the 5 only once); 50 (stopped-early: minds the square alone; the fifth is
   10); 1000 (stopped-early: gives the cubes in the large cube); 1250 (odd-exponent-square: the half is a square, but the fifth, 250, has the 2 only once).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"square": {"times": 2}}, {"cube": {"times": 25}}]}`; number options.
4. **Difficulty 4, `divisors-by-exponents`.** "A number can be shared by 42 with nothing left over. Exactly 30 whole numbers go into it, and 1 and the number itself
   are among them. What is the smallest such number?"
   No picture and no scene. Solution picture: branches — 1008, under it 16 and 63.
   Answer: 1008 (2, 3 and 7 are in it; 30 is a product of three numbers above 1 in one way, 5 × 3 × 2, so the primes stand 4, 2 and 1 times and no other
   prime is there; the smallest prime is taken most often: 16 × 9 × 7). Options: 720, 1008, 2268, 2352, 42336.
   Trap: 720 (factor-lost: has 30 divisors, but the 7 is lost); 2268 (missed-case: takes the 3 four times and never tries the 2); 2352 (missed-case: takes
   the 7 twice and never tries the 3); 42336 (exponents-multiplied: takes the primes 5, 3 and 2 times).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"leaves": {"by": 42, "left": 0}}, {"divisors": 30}]}`; number options.
5. **Difficulty 5, `repeated-block`.** "Ines writes a number of two digits three times in a row: 47 becomes 474747. She would like the long number to be a square, which is
   a whole number times itself. Can she find such a number of two digits? Choose the answer with the right reason."
   No picture and no scene. Solution picture: branches — 10101, under it 21 and 481, under them 3, 7, 13 and 37.
   Answer: Impossible: 3, 7, 13 and 37 would all go into the two-digit number (the long number is the short one × 10101, and 10101 = 3 × 7 × 13 × 37 has each
   prime once; for a square the short number must bring each of them again, so it would be 10101 at least).
   Options:
   - Impossible: 3, 7, 13 and 37 would all go into the two-digit number
   - Impossible: whatever the digits are, 3 goes into the long number only once
   - Impossible: 10101 is not a square itself
   - Possible: 494949 is a square, because 49 is one
   - Possible: 10101 is a product of four primes, and four is even
   Facts:
   - A: if the long number is a square, each of 3, 7, 13 and 37 goes into the two-digit number; true; the side follows, for these primes multiplied make more than any number of two digits
   - B: 3 goes just once into every number of two digits written three times; false, 12 brings a second 3 in 121212; the side does not follow
   - C: 10101 is not a square; true; the side does not follow, for 8 is no square and 2 × 8 is one
   - D: 494949 is a square because 49 is one; false, it is 49 × 10101; the side does not follow
   - E: 10101 is a product of four primes; true; the side does not follow, for a square needs each prime twice, not an even count of them all
   Trap: B (factor-lost: does not see the 3 that the block can bring); C (stopped-early: does not ask what the block can add); D (odd-exponent-square: looks at the block
   alone); E (odd-exponent-square: counts all the primes together, not each by itself).
   Given: `{"ask": "any-number"}` (enumerate), givens `{"from": 10, "to": 99, "keep": [{"written": {"times": 3, "keeps": {"square": true}}}]}`, the answer no.

## Mistakes
- factor-lost: does not see a prime in one of the numbers, as the 5 in 20, or takes one too few times.
- both-share-prime: gives a prime to both of two neighbours, or splits its copies between them.
- odd-exponent-square: takes a number for a square or a cube though one of its primes stands in it the wrong number of times.
- exponents-multiplied: multiplies how often the primes stand, and forgets that a divisor may take a prime no time at all.
- missed-case: does not try which prime is best taken most often, or leaves out a divisor, a pair or a square.
- stopped-early: gives the half, the fifth or the smaller neighbour, or stops at the first prime or the first condition.
- block-as-double: takes 3737 for 37 + 37 or for 37 × 2, not for 37 × 101.
- one-counted-as-prime: takes 1, 9, 51 or 91 for a prime, or forgets that 1001 can be split.

## Ways
- count-each-prime: writes the number as primes and asks of each prime alone how often it stands there and how often it must. The topic's own way.
- factor-tree: splits each number until only primes are left. The goal where a prime hides in a card, and for 1001 and 10101.
- name-the-block: calls the repeated block x and writes the long number as x × 101, x × 1001 or x × 10101.
- multiply-by-places: counts the choices for each prime, no time among them, and multiplies. The goal for the number of divisors.
- try: checks the number that came out: builds the two heaps, the square and the cube.

## How to explain
Take every number apart into primes, and then look at the primes, not at the numbers. Is there a large one that stands in one place alone? It has no partner, and
that settles much. Are two numbers neighbours? Then no prime goes into both, and equal primes stay together. Shall it be a square? Then every prime
must come in pairs. Ask one prime at a time, and do not mix them. And when a block is written again and again, ask first by which number it was multiplied. That number
brings primes of its own, and they are always there.

## Pictures
- line, style `row`: three to seven number cards, `things` `{"card": "14"}`, for `prime-needs-a-partner`. Seven are the most that can be read on a phone. The
  cards stand in the order of their size, never sorted into heaps.
- Two to five of the six tasks of this type show their cards, and so 2 to 5 of the 30; a task for `fewest` tells a run of numbers in words. No other type shows a picture.
- branches is for solutions: one number split into its primes, three levels at most, a number of five digits at most.
- No read-off question: the picture's words name the cards, never a prime in them.

## Questions
- lacks question `put-aside` (enumerate): some numbers are put aside, and all the others fall into heaps, none empty, whose sums or products go together as told. Member `want`: "number", the one number put aside; "sum", what those put aside add up to; "first" or "last",
  the total of that heap;
  "fewest", the fewest that must be put aside so that the heaps are possible; "can", whether it is possible at all, a truth. Givens: `numbers`, 3 to 12 whole numbers from 1 to 1000, left out where a scene shows them; `heaps`, 2 to 4 whole numbers from 1 to 9, how the heaps
  compare, `[1, 1]` two equal ones, `[1, 3]` the second three times the first; `does`, "sum" or "product", with "product" every heap 1; `aside`, how many are put aside, 0 to 3, 1 where it is left out, refused with "fewest". Reads the givens, or a scene of line of style row whose things are 3 to 12
  number cards, every one of them, and refuses both together. The answer {number}, and {truth} for "can". Every way to part the numbers counts; where they give different answers it is not proved, the ten smallest its candidates; where none fits it has no answer, "can" is then no. The cards of
  example 1: 14. `{"numbers": [2, 3, 4, 6, 7, 9], "heaps": [1, 1], "does": "product"}` gives 7. "fewest" of 1 to 12: 3. "can" with `aside` 0 of 1 to 8: no. The topic remainders asks it with sums.
- lacks kind line in the scenes that `enumerate` reads, for `put-aside` alone, as said there.
- `factors-of` (enumerate): numbers by their product; givens `product`, 2 to 10 000, `count`, `in-a-row`; member `want`; the answer {number}. The product told by its primes is worked out by the writer.
- `smallest-number`, `largest-number`, `only-number`, `how-many-numbers` (enumerate): the numbers from `from` to `to`, 1 to 10 000, that keep one to five clues, three for how many; no members; read no scene; the answer {number}; a clue that every number keeps, and two that keep the same, are refused. Clues
  that exist: `goes-into`, `divisors` up to 100, `prime`, `leaves`, `parity`, `square` with true, `times`, `plus` or `less`. How many squares go into 7200: `goes-into` 7200 with `square` true, 12. The smallest odd number with 15 divisors: 2025.
- `which-keeps` (enumerate): the one option that keeps the clues; `{"goes-into": 1001}` for a block of three digits written twice: of 17, 21, 33, 39 and 91 only 91. The largest prime there is `largest-number` with `goes-into` 1001 and `prime`: 13. The clue takes 10 000 at most, so not 10101.
- lacks clue `cube` (enumerate): `{"cube": true}` or one of `times`, `plus`, `less`, 1 to 10 000, as `square` has them: the number, or so many times it, is a whole number from 1 on taken three times as a factor. On numbers up to 10 000, with every question that takes `keep`. `{"square": {"times": 2}}` with `{"cube": {"times": 3}}`: the smallest is 72, and
  `how-many-numbers` to 10 000 with `match` "one" gives 76.
- A half, a third or a fifth needs no clue of its own: for a prime p the p-th part is a square just where p times the number is one, and a cube just where p × p times the number is one. So example 3 asks `times` 2 and `times` 25, and gives 5000. A quarter is a cube where twice the number is one.
- lacks clue `with-next` (enumerate): `{"with-next": m}`, m 2 to 10 000: the number times the next one can be shared by m with nothing left. On numbers up to 10 000, with every question that takes `keep`. `smallest-number` from 2: 675 gives 324, 91 gives 13. Stairs 1 + 2 + … + n that 100 goes into: 200 gives 24. Up to 60, 21 keeps 10 numbers.
- lacks question `divisor-count` (enumerate): how many numbers go into a product of powers. Member `of`, left out for all, "odd", "square", "cube" or "both" for those that are a square and a cube. Givens `terms`, 1 to 4 products of equal factors, `{"factor": 2 to 10 000, "count": 1 to 100}`, multiplied together, as in `last-digit`. Worked from the primes; reads no scene; the answer {number}, up to 10 000, above it none.
  `{"terms": [{"factor": 18, "count": 4}]}` gives 45, with `of` "square" 15. 1001 times 113: `[{"factor": 1001, "count": 1}, {"factor": 113, "count": 1}]` gives 16.
- lacks question `any-number` (enumerate): whether some number keeps every clue, a {truth}; givens and refusals of `only-number`, but that none keeping them is the answer no. `from` 1, `to` 100, `square` true and `prime` true: no. For every task with reasons here but `put-aside` with "can".
- lacks clue `written` (enumerate): `{"written": {"times": t, "keeps": clue}}`, t 2 to 4: the number, 1 to 999, written t times in a row makes a long number that keeps the clue, one of `{"square": true}`, `{"cube": true}`, `{"leaves": …}`, `{"in-a-row": 2 or 3}`, a product of so many numbers in a row. The long number is worked exactly, up to 12 digits. From 100 to 999, t 2, `leaves` by 49 nothing: the smallest is 105.
  t 2 with `in-a-row` 3 keeps 456 and 474, for 474474 is 77 × 78 × 79. Example 5: none.
- What the solver does not prove: each reason of an option but the side. In example 5 these are the primes of 10101 and that 49 × 10101 is no square; the writer works them out.

## Not allowed
- a tree with a hidden number, ages by a product, a list of fewer than 12 divisors, the smallest factor that makes one square: grade 5's;
- exponents or products in the cells of a figure: number-puzzles; a sum turned into a product: into-a-product;
- the words "exponent" and "coprime": say "how often the prime stands in it"; the rule "one more, and multiply" in a statement;
- a power with a small raised number in a statement of difficulty 1, unless it is also written out;
- heaps in which a second card does as well as the key; try every card;
- a prime above 13 that the child must find, but 37 in 10101, which 3, 7 and 13 uncover;
- "can it be" below difficulty 4; a reason that only says the side again;
- a number above 10 000 as a key; primes called by the word alone at difficulty 1 and 2, where the statement may say: only 1 and the number itself go into it.
