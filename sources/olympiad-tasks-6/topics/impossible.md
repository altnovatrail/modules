---
id: impossible
title: It cannot be!
prerequisites: [remainders]
types: [the-total-must-be-even, remainders-of-squares, one-of-a-row-divides, what-the-largest-cannot, not-all-can-be-less]
kinds: [round, grid, line]
picture: 35
solver: [parity, enumerate, pigeonhole, neighbours]
questions: [sums-can-be, any-number, which-keeps, least-largest, sure-in-one, can-differ, most-places, sure-window]
read_off: []
answer: both
---

## Idea
Somebody says that a thing can be, and it cannot. Trying shows nothing: one reason is wanted that forbids all the cases at once. Grade 5 knew odd and even sums, and a square by its last digit. Here the child has to find what to add, what to share by, or whom to look at.

`the-total-must-be-even`: add up everything that is told. Each hidden number has gone in two times, or four, so the total is even. Three numbers added in twos give 7, 8 and 10? Together 25, which is odd: it cannot be. Where each number is counted four times, the total can be shared by 4. In `count-from-both-sides`, of the topic paths, two counts give a number; here they forbid one.

`remainders-of-squares`: a square does not leave every rest. Shared by three it leaves 0 or 1, by four 0 or 1, by five 0, 1 or 4. So 50 tiles make no square, for 50 leaves 2 by three. Two squares together leave 0, 1 or 2 by four, never 3. The child has to choose what to share by. In `even-exponents`, of primes-and-factors, a square is known by its primes; here by one small rest.

`one-of-a-row-divides`: take a number, and the same number with 10 and with 20 more. Shared by three, 0, 10 and 20 leave 0, 1 and 2, so the numbers leave all three rests, and one leaves nothing. If all three are primes, that one is 3 itself.

`what-the-largest-cannot`: a rule is told for everybody. Ask the largest of all: can it keep the rule? If everybody in a club had a friend there with more shells, who would be the friend of the child with the most? In `no-two-make-a-third` the largest puts the others in twos; here it breaks the rule.

`not-all-can-be-less`: suppose that every part is less than asked. Add the parts: the whole does not come out, so some part is as large as asked. Eight angles round a point make 360 degrees; were all less than 45, they would make less than 360. The child chooses which parts to add up to the whole. Grade 5 counted things in boxes; here lengths, times and sums are parts. Last, ask whether all can be just equal.

## The learner can
- say how many times each hidden number goes into the total, and what follows;
- find the rests that squares leave, and choose the number to share by;
- see that numbers with told gaps leave all the rests, so that one of them can be shared;
- say why no row of primes, or no other one, can have the told gaps;
- look at the largest or the smallest of all, and say why it cannot keep a rule;
- suppose that all parts are less, add them, and see that the whole is not reached;
- tell a reason that forbids from a true sentence that does not.

## Harder
- `the-total-must-be-even`: three cards added in twos (1) → five friends in a ring, the gaps between neighbours are 1, 2, 3, 4 and 5; the cards 1 to 9 in three heaps, in each one card the sum of the others (2) → the six sums of the rows and columns of a 3 by 3 table are 20 to 25; five strings with four beads each, every bead on two strings, and the sums 21 to 25 (3) → six faces of a cube and the sums at its eight corners, each face counted four times (4)
- `remainders-of-squares`: one square, a rest by three told (1) → a rest by twelve, and the child finds the three in it; the cards 2, 3, 4 and 5 laid as one number (2) → which of five numbers of tiles makes two squares (3) → three equal squares and 2 more tiles, laid as one square; five squares whose sides follow one another, laid as one (4)
- `one-of-a-row-divides`: n, n + 7 and n + 14, none to be shared by 3 (1) → which number can be the product of three in a row (2) → six primes, each 6 more than the last; 3, 13 and 19 are p, 2 × p + 7 and 4 × p + 7, are there other such primes? (3) → p, p + 8 and p + 22: three itself fails too (4) → the primes 5, 11, 13, 17 and 29: is there another row with these gaps? The child finds the five (5). Never ask for the prime itself: one tries 3 and 5, and has it
- `what-the-largest-cannot`: a ring in which everybody has fewer than the next (1) → different numbers in a ring, each goes into the next (2) → the most places of a board with a larger and a smaller neighbour; the most children in a ring with fewer than the mean of their neighbours (3) → a whole board of means (4) → a ring in which all but one are means (5)
- `not-all-can-be-less`: nine rays from a point, and the widest angle; the cards 1 to 9 in three heaps (2) → a film of 90 minutes, seven children each see 40 minutes, and some moment has 4 of them; 42 km round a lake in five stretches of whole km, and two stretches side by side: 17, for each counts twice (3) → 1 to 9 on a board of 3 by 3, and its squares of 2 by 2: 16 (4) → 1 to 8 in a ring, four side by side: 18 would have to come every time (5)
- one in four of the tasks with reasons comes out Possible, and the key tells the way: the cards 1 to 10 in twos with the gaps 1 to 5; boxes of 12 and 4 tiles left over; a ring in which all but two are means
- stories: cards face down, tiles for a terrace, beads on strings, house numbers, children with shells, a film, rays of a star, a round table

## Examples
1. **Difficulty 1, `the-total-must-be-even`.** "Three cards lie face down, and each has a whole number on it. Mila adds the numbers two at a time. She says that her three sums are 15, 18 and 22. Can that be, and why?"
   No picture and no scene. Solution picture: line — style `row`, the number cards 15, 18, 22.
   Answer: Impossible: the three sums together must make an even number (each card is in two sums, so the total is twice the cards; 15 + 18 + 22 = 55 is odd).
   Options:
   "Possible: the largest sum is smaller than the two others together"
   "Possible: for any three sums one can find three whole numbers"
   "Impossible: the three sums together must make an even number"
   "Impossible: two whole numbers never have an odd sum"
   "Impossible: the steps from one sum to the next are not equal"
   Facts:
   - A: 22 is less than 15 + 18; true; the side does not follow: the numbers need not be whole.
   - B: any three sums come from three whole numbers; false: 15, 18 and 22 would need halves.
   - C: every card is counted twice in the total; true; the side follows, for the total here is 55.
   - D: two whole numbers have no odd sum; false: 7 + 8 = 15.
   - E: the steps are 3 and 4; true; the side does not follow, for the cards 5, 10 and 13 give 15, 18 and 23, with unequal steps too.
   Trap: A (fits-so-possible: a true sentence, and no numbers shown); B (fits-so-possible: does not look for the three numbers); D (odd-for-even: mixes up odd and even sums); E (few-tries-enough: takes something unusual for a reason).
   Given: `{"ask": "sums-can-be"}` (parity), givens `{"numbers": 3, "of": "pairs", "sums": [15, 18, 22]}`; the side is no.
2. **Difficulty 2, `remainders-of-squares`.** "Bo has fewer than 1000 square tiles, all of one size. He packs them in boxes of 12, and 8 tiles are left over. Can he lay all his tiles as one full square, and why?"
   No picture and no scene. Solution picture: grid — a square of 4 by 4, five threes in colours and one tile left.
   Answer: Impossible: shared by three the tiles leave two, and no square does that (12 is four threes and 8 leaves 2; a side that can be shared by three gives a square that leaves 0, and any other side gives 1).
   Options:
   "Possible: shared by four they leave nothing, just as the square of six does"
   "Possible: with the right number of boxes the tiles do make a square"
   "Impossible: shared by three the tiles leave two, and no square does that"
   "Impossible: the twelve tiles of one box do not make a full square"
   "Impossible: the number of tiles is even, and no square is even"
   Facts:
   - A: the tiles can be shared by four, and so can 36; true; the side does not follow, for 8 and 20 can be shared by four too.
   - B: some number of boxes and 8 tiles make a square; false: none does.
   - C: the tiles leave 2 by three, and squares leave 0 or 1; true; the side follows.
   - D: 12 is no square; true; the side does not follow, for three such boxes make 36, a square.
   - E: no square is even; false: 16 is.
   Trap: A (fits-so-possible: one rest fits, so it must be a square); B (any-rest-for-square: thinks that a square leaves any rest); D (example-as-proof: looks at one box for all of them); E (odd-for-even: forgets the even sides).
   Given: `{"ask": "any-number"}` (enumerate), givens `{"from": 1, "to": 999, "keep": [{"square": true}, {"leaves": {"by": 12, "left": 8}}]}`; the side is no.
3. **Difficulty 3, `one-of-a-row-divides`.** "Nadia wants to lay six cards in a row, with a prime on each. A prime can be shared only by 1 and by itself. The number on each card must be 6 more than on the card before it. Can she do it, and why?"
   No picture and no scene. Solution picture: line — style `row`, the cards 5, 11, 17, 23, 29, 35.
   Answer: Impossible: one of the last five is above five and can be shared by five (the steps 0, 6, 12, 18 and 24 leave 0, 1, 2, 3 and 4 by five, so any five cards in a row leave all the rests; the second card is above 6).
   Options:
   "Possible: there are five such primes, so a longer search would find a sixth one"
   "Possible: there is no largest prime, so six of them must fit somewhere"
   "Impossible: one of the last five is above five and can be shared by five"
   "Impossible: of any two numbers that are 6 apart, one can be shared by three"
   "Impossible: the rows that begin with 5, 7, 11 and 13 all break off too soon"
   Facts:
   - A: 5, 11, 17, 23 and 29 are such primes; true; the side does not follow: five are not six.
   - B: there is no largest prime; true; the side does not follow: it says nothing of their gaps.
   - C: among the last five cards one can be shared by 5 and is not 5; true; the side follows, for it is no prime.
   - D: one of two numbers that are 6 apart can be shared by 3; false: 5 and 11.
   - E: they break off at 35 or 25; true; the side does not follow: other rows are not tried.
   Trap: A (example-as-proof: takes five cards for a sign of six); B (fits-so-possible: so many primes, and no way shown); D (example-as-proof: thinks of 3 and 9 alone); E (few-tries-enough: four rows are not all rows).
   Given: `{"ask": "any-number"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"prime": true}, {"moved": {"add": [6, 12, 18, 24, 30], "keeps": {"prime": true}}}]}`; the side is no.
4. **Difficulty 4, `what-the-largest-cannot`.** "Zoe wants to write a number in every square of this board. Each number must be the mean of all the numbers in the squares that share a side with it. Can two of her numbers be different, and why?"
   Picture: grid — 3 rows, 4 columns, every cell empty. Solution picture: the same board with 7 in every cell.
   Answer: Impossible: next to the largest number all the numbers are just as large (a smaller neighbour would pull the mean below it; so its neighbours are equal to it, then theirs, over the whole board).
   Options:
   "Possible: the numbers can grow by equal steps from the left to the right side"
   "Possible: each number depends only on the few numbers beside it"
   "Impossible: next to the largest number all the numbers are just as large"
   "Impossible: a corner has fewer neighbours than a square in the middle"
   "Impossible: the mean of two different numbers is never a whole number"
   Facts:
   - A: numbers that grow by equal steps keep the rule; false: in the first column the mean is larger than the number.
   - B: a number is the mean of its neighbours alone; true; the side does not follow: they have neighbours too.
   - C: every neighbour of the largest number equals it; true; the side follows, step by step over the board.
   - D: a corner has 2 neighbours, a middle square has 4; true; the side does not follow, for the rule holds with any number of neighbours.
   - E: the mean of two different numbers is not whole; false: 2 and 4 have the mean 3.
   Trap: A (missed-case: checks the middle and not the edge); B (fits-so-possible: looks at one square alone); D (few-tries-enough: takes something unusual for a reason); E (example-as-proof: thinks of 2 and 3 only).
   Given: `{"ask": "can-differ"}` (neighbours), no givens; the side is no.
5. **Difficulty 5, `not-all-can-be-less`.** "The cards 1 to 8 are put on the places of this ring, in any order. Tomas adds every four cards that lie side by side, and looks for his largest sum. Whatever the order, that sum is never below a certain number. What is the largest number we can promise?"
   Picture: round — `count` 8, `look` seats, no place listed. Solution picture: the same with the cards 8, 1, 3, 6, 7, 2, 4, 5.
   Answer: 19 (four and the four others make 36; were no sum above 18, all would be just 18; move one place on: a card goes out, another comes in, and the two would be equal; the order of the solution picture has no sum above 19). Options: 14, 18, 19, 20, 26.
   Trap: 14 (missed-case: leaves the 8 out of the total); 18 (bound-without-example: shares 36 by two, with no order that reaches it); 20 (few-tries-enough: has found no better order, and stops); 26 (example-as-proof: an order in which 5, 6, 7 and 8 lie together).
   Given: `{"ask": "sure-window"}` (neighbours), givens `{"window": 4}`; number options.

## Mistakes
- fits-so-possible: says that it can be because some counts fit, and shows no way.
- few-tries-enough: says "never" or "no better" after some tries, or takes something unusual for a reason.
- example-as-proof: takes one case, one box or one order for all of them.
- any-rest-for-square: thinks that a square may leave any rest.
- odd-for-even: mixes up when a sum or a square is odd and when it is even.
- missed-case: leaves out a number, a card, or the edge of the board.
- one-counted-as-prime: takes 1, or an odd number such as 25, for a prime.
- bound-without-example: gives the even share, though nothing can be shared out like that.

## Ways
- look-at-the-largest: asks what must hold for the largest or the smallest of all.
- odd-or-even: adds up all that is told, and asks how often each number is in it.
- work-with-rests: puts the rest in the place of the number. Good for squares and for numbers with told gaps.
- suppose-and-check: supposes that it is so, and goes on until two things cannot both be.

## How to explain
Do not try case after case. Add up everything: how often is each number in there? Or share by a small number: what is left over? Or ask the largest of all whether it can keep the rule. Or suppose that all are smaller, and add. When two things do not go together, you are done. But a true sentence is not yet a reason. Ask each time: does it follow from this?

## Pictures
- round, `look` seats or plate: an empty ring of 6 to 10 places; the picture's words say the count, so it is no key.
- grid: an empty board of at most 4 rows and 5 columns, 3 by 3 for the numbers 1 to 9.
- 8 to 13 of the 30 tasks have a picture, nearly all of the last two types. Sums, tiles and primes are told in words.
- Never drawn in a statement: a ring cut in parts, the place of the largest, a total, rests.
- The solution shows an order that reaches the number, or cards in a line, at most 6. No read-off question.

## Questions
- lacks question `sums-can-be` (parity): whether whole numbers, below 0 too, can give told sums; {truth}. No members, no scene. Givens:
  - `numbers`, 3 to 12 hidden numbers, or `cards`, the numbers 1 to so many, 4 to 15, each used once;
  - `of`: "pairs", every two of them; "ring", each two neighbours round a ring; "twos", the cards fall into twos; "heaps", they fall into heaps of `size` 3 to 5 in which one card is the sum of the others; or 3 to 12 lists of places, from 1 on, as rows and columns;
  - `does`, "sum", as when it is left out, or "difference", the larger less the smaller, for pairs, ring and twos;
  - `sums`, as many as there are, in any order, 0 to 10 000; or `from`, the first of numbers that follow one another; or `in-a-row` true, where that first is not told; none with heaps.
  - No is proved by the total, when a number goes into how often each place is added, for differences 2, and not into the total; or, with cards, by trying all ways. Yes is proved by numbers found. 3, pairs, 15, 18 and 22: no; with 23: yes. Ring of 5, difference, 1 to 5: no. Cards 9, heaps of 3: no. Cards 12, twos, difference, 1 to 6: no.
- lacks question `any-number` (enumerate), as primes-and-factors tells it: whether some number keeps every clue, {truth}. Examples 2 and 3: no.
- lacks clue `moved` (enumerate): `{"moved": {"times": 2, "add": 7, "keeps": clue}}`, `times` 1 to 10, 1 where left out, `add` −1000 to 1000, or a list of 2 to 6 such: so many times the number, with so much added, keeps the clue, with each one of a list; the clue: `prime`, `square`, `leaves` or `divisors`; below 1 none does. Numbers up to 10 000, moved ones larger, in every question with `keep`. Primes with 6, 8, 12 and 24 more: 5 alone; 2 × p + 7 and 4 × p + 7: 3 alone; 8 and 22 more: none. 3 × n and 2 a square, 5 × n and 10 a square, n a square: none.
- lacks clue `two-squares` (enumerate): `{"two-squares": true}`: the number is the sum of two squares, each of a side from 1 on. Of 2011, 2019, 2023, 2027 and 2029 `which-keeps` gives 2029: 45 and 2.
- `which-keeps` (enumerate): the one option that keeps the clues; {number}. The product of three numbers in a row: `{"leaves": {"by": 3, "left": 0}}`, of five options 39 270 alone, 33 × 34 × 35. Cards 2, 3, 4, 5: `digit-sum` 14 and `square`, for `any-number`.
- lacks solver `neighbours`: numbers on the places of a ring or a board, each judged by those beside it. It reads a scene of round with no place listed, its `count` 3 to 16, or of grid with empty cells, at most 20, null for none; or givens `ring`, a count, in its place. Its questions:
- lacks question `can-differ` (neighbours): every number is the mean of its neighbours; can two be different? {truth}. Given `but`, 0 to 3 places free of the rule, wherever they stand. Worked by equations. 3 by 4: no, with `but` 1 too; `but` 2: yes.
- lacks question `most-places` (neighbours): the most places that can keep a rule at once, all numbers different where `different` is true; {number}, or with `all` true whether every place can, {truth}. Given `rule`: "below-next", fewer than the next one clockwise, a ring alone; "goes-into-next", likewise; "between", at least one neighbour larger and one smaller; "below-mean", fewer than the mean of the neighbours. Ring of 7, below-next: 6, and all: no. Ring of 9, below-mean: 8. 3 by 4, between: 10. Proved by the largest and the smallest, and by numbers found.
- lacks question `sure-window` (neighbours): the numbers 1, 2, 3 … stand on the places, each once, 6 to 10 places; the largest sum of a window that no order avoids; {number}. Given `window`, 2 to 6 places side by side, or `[2, 2]` on a board; with `below`, whether all the sums can be less than it, {truth}. Every order is tried. Ring of 8, 4: 19. Ring of 10, 5: 28. 3 by 3, `[2, 2]`: 16.
- `least-largest` (enumerate): `{"count": 3, "sum": 45}`: 15, cards in heaps; 5 and 84: 17, the lake. `sure-in-one` (pigeonhole): 360 degrees in 9 angles: 40; 7 times 40 minutes in 90: 4. {number}. That the number is reached, the solution shows.
- Not proved: the facts of the options, and that no number above 10 000 fits: the rests tell it.

## Not allowed
- the words proof, parity, modulo, contradiction; a rest that is only worked out and forbids nothing: remainders; moves: invariants; squares that differ by so many: into-a-product; pieces on a board: colourings; points joined by lines, or people who know one another: paths;
- a "no" that the last digit alone tells, or one sum: grade 5's; a "yes" with no way shown;
- an option with a true fact from which the side does follow, beside the key: try each of the five;
- ten sums of five numbers, 2027 tiles, p + 4 and p + 14, twelve means in a ring, 1 to 9 or 10 in threes, five primes in steps of 6: every book has them;
- people sorted by size or age, a child who has least and is pitied.
