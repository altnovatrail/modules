---
id: divisibility
title: Tests of divisibility
prerequisites: [digits]
kinds: [bits, venn]
picture: 15
solver: [enumerate, bits, venn]
questions: [which-digit, which-keeps, only-number, smallest-number, largest-number, how-many-numbers, form, misplaced]
read_off: []
answer: both
limits: {"asks:how-many-numbers": {most: 0, until: 2}, "asks:misplaced": {most: 0, until: 1}}
told:
  - {says: "last (two|three) digits make|first digit and the third|every second digit|sum of its digits can", until: 2}
---

## Idea
The end of a number, or a sum of its digits, tells whether it can be shared equally, and nobody has to share. A hundred
can be shared by 4 and by 25, so for these two only the last two digits count: 7316 can be shared by 4, for 16 can. A
thousand can be shared by 8, so for 8 the last three digits decide: 5120 can, for 120 is 15 eights. For 11 the
digits are added by turns, the first, the third and so on, and then the others: the number can be shared by 11 just when the
two sums are equal or 11 or 22 apart. In 8294 they are 8 + 9 = 17 and 2 + 4 = 6, 11 apart, and 8294 is 754 elevens. The
reason fits a child: 10 is one less than 11, 100 is one more than 99, so the places count for and against by turns. The
olympiad step joins two tests: by 36 means by 4 and by 9, by 45 by 5 and by 9, by 72 by 8 and by 9, by 99 by 9
and by 11. The test of the end comes first, for it leaves few digits, and the sum chooses among them. The two numbers
must share nothing but 1: by 4 and by 6 is not yet by 24, as 12 shows. A sum can be shared when each of its parts can, so 7200 +
45 can be shared by 9 at a look. Grade 4 has the tests of 2, 5, 10, 3 and 9, and 6, 15 and 18 out of them; its equal rows
of two lengths and its bags of two amounts are gcd-lcm's here. How many divisors a number has, and which primes make
it, is primes-and-factors'; what is left over is remainders'.

## The learner can
- test a number of up to six digits for 4 and 25 by its last two digits, for 8 by its last three;
- test it for 11 by the two sums of every second digit, also where they are 11 apart;
- take 12, 36, 45, 72, 75, 88 or 99 apart into two tests, and use the one on the end first;
- find one hidden digit by a test, and two hidden digits by two tests;
- build the largest or the smallest number from cards that passes two tests;
- find the largest or the smallest number of four digits with a rule on its digits and two or three tests;
- count how many digits may stand at a star;
- say of a sum or a difference whether it can be shared, by its parts;
- sort numbers by two such tests into circles and find the one that stands wrong.

## Harder
- one test on five numbers, its rule told: 4, 25 (1) → 8 (2) → 11, or two tests, no rule told (3)
- a hidden digit, one test, its rule told: 4 or 9 (1), 11 or 8 (2) → two tests, one hidden digit in a number of six
  digits (3) → the same digit hidden twice (3) → two hidden digits (4)
- cards: the largest number by 4 (1 and 2) → by 36 or 75 with one card too many (3) → by 72, or the smallest with a 0 (4)
- how many digits fit at a star by 4 or 8 (3) → how many numbers 58★★ pass two tests, 4 and 11 (4);
  how many pass just one of two tests is primes-and-factors'
- which of five sums can be shared by 9 or by 11 (2 and 3)
- a number that stands wrong in circles of 4 and 9 (2) → of 8 and 11, or of three tests (3 and 4)
- the smallest five-digit number by 25 and by 9, all digits different (4) → three tests at once and a rule on the digits (5)
- the pool's 21, about: 5 `which-keeps`, two of them over sums (1 to 3), 5 `which-digit` (1 to 3), 3 `form` (1 to 3), 1 `misplaced` (2), 3 `how-many-numbers`
  (3 and 4), 2 `only-number` with two hidden digits (4), 2 `smallest-number` (4 and 5). No reference task asks a sum, how many,
  the smallest number or two hidden digits, so these are the pool's to bring
- stories: a stained delivery note, tins in a store, tiles for a floor, a code on a treasure box, wagons of a
  toy train, seats in blocks of 25, an egg farm with boxes of 12, the number of a balloon, a torn poster, coloured lamps
  numbered along a pier, a robot that lets only some numbers through, stamps in sheets of 25

## Examples
1. **Difficulty 1.** "Five lorries carry 1627, 2736, 3518, 4822 and 5234 bricks. Only one load can be shared equally by 4
   workers. A number can be shared equally by 4 just when its last two digits make a number that can. How many bricks
   does this lorry carry?"
   No picture. No scene: the options are the numbers of the statement. Solution picture: the cards 2, 7, 3, 6.
   Answer: 2736 (36 = 9 × 4; 27, 18, 22 and 34 are no fours). Options: 1627, 2736, 3518, 4822, 5234.
   Trap: 1627 (wrong-part: tests 16, the first two digits); 3518 (ones-digit-decides: it ends in 8); 4822 (wrong-part:
   tests 48, the first two digits); 5234 (ones-digit-decides: it ends in 4).
   Given: `{"ask": "which-keeps"}` (enumerate), givens `{"keep": [{"leaves": {"by": 4, "left": 0}}]}`; number options,
   which the solver reads.
2. **Difficulty 2.** "A stain hides one digit of the number 9★71 on a box of nails. All the nails can be shared equally
   by 11. For 11, add the first digit and the third. Then add the second and the fourth. The two sums must be
   equal or 11 apart. Which digit does the stain hide?"
   No picture. No scene: the givens hold the number. Solution picture: the cards 9, 4, 7, 1.
   Answer: 4 (9 + 7 = 16; the digit and 1 make 16, which no digit does, or 5; 9471 = 861 × 11). Options: 1, 4, 5, 6, 9.
   Trap: 1 (answered-other-question: adds all the digits and finds the digit for sharing by 9); 5 (stopped-early: gives
   the second sum, 16 − 11, and not the digit); 6 (wrong-operation: adds the 1 to the 5 and does not take it off); 9
   (missed-case: thinks that only equal sums will do, and takes the digit that comes nearest).
   Given: `{"ask": "which-digit"}` (enumerate), givens `{"number": "9?71", "keep": [{"leaves": {"by": 11, "left":
   0}}]}`; number options.
3. **Difficulty 3.** "Four of these cards make the number of a balloon. The number can be shared equally by 4 and also by
   9. It is the largest number of this kind. What is the number of the balloon?"
   Picture: bits — look cards, every card face up: 4, 1, 7, 2, 6. Solution picture: the cards 7, 4, 1, 6.
   Answer: 7416 (all five cards add up to 20, so 2 must stay out to leave 18; of 7, 6, 4 and 1 the numbers that begin with
   76 end in 41 or 14, which are no fours; after 74 comes 16). Options: 7164, 7416, 7624, 7641, 7642.
   Trap: 7164 (missed-case: finds the end 64 and never tries the end 16); 7624 (one-clue-only: can be shared by 4,
   but its digits add up to 19); 7641 (one-clue-only: can be shared by 9, but it is odd); 7642 (ignored-condition: the
   largest number the cards make at all).
   Given: `{"ask": "form", "to": "largest", "digits": 4, "keep": [{"leaves": {"by": 4, "left": 0}}, {"leaves": {"by": 9,
   "left": 0}}]}` (bits), no givens; number options.
4. **Difficulty 4.** "Paint covers two digits on a poster. It now says that 5★2★ people came to the kite show. The two
   hidden digits may be alike or different. The people sat in 72 equal rows, and every seat was taken. How many people
   came?"
   No picture. No scene: the givens hold the digits. Solution picture: the cards 5, 3, 2, 8.
   Answer: 5328 (72 = 8 × 9; for 9 the hidden digits add up to 2 or 11; for 8 the last digit is even, so they are 0 and 2,
   2 and 0, 3 and 8, 5 and 6, 7 and 4 or 9 and 2; of the ends 022, 220, 328, 526, 724 and 922 only 328 = 41 × 8). Options:
   38, 5128, 5328, 5526, 5724.
   Trap: 38 (answered-other-question: gives the two hidden digits); 5128 (one-clue-only: can be shared by 8 and not by
   9); 5526 (one-clue-only: can be shared by 9 and not by 8); 5724 (wrong-part: passes for 9, and tests only the last two
   digits, 24, for 8).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"places": 4, "keep": [{"place": "thousands", "is": 5}, {"place":
   "tens", "is": 2}, {"leaves": {"by": 8, "left": 0}}, {"leaves": {"by": 9, "left": 0}}]}`; number options.
5. **Difficulty 5.** "A treasure box opens with a number of four digits. The digits are all different. The number can be shared
   equally by 4, by 9 and by 11. No larger number is like this. What is the number?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 9, 5, 0, 4.
   Answer: 9504 (for 9 the digits add up to 9, 18 or 27; for 11 the two sums are equal or 11 apart, so they are 9 and 9;
   9 first makes the third digit 0; the last two are 04 or 08 for 4, since 00 has two alike; so 5 or 1 is second, and 5
   is more). Options: 9108, 9504, 9801, 9876, 9900.
   Trap: 9108 (missed-case: finds the end 08 and never tries 04); 9801 (one-clue-only: passes for 9 and 11 and not
   for 4); 9876 (one-clue-only: passes for 4 alone); 9900 (ignored-condition: two digits are alike, twice).
   Given: `{"ask": "largest-number"}` (enumerate), givens `{"places": 4, "keep": [{"different": true}, {"leaves": {"by": 4,
   "left": 0}}, {"leaves": {"by": 9, "left": 0}}, {"leaves": {"by": 11, "left": 0}}]}`; number options.

## Mistakes
- ones-digit-decides: tells by the last digit alone: 3518 by 4 or by 8, since it ends in 8.
- one-clue-only: passes one of two tests, and never makes the other.
- wrong-part: tests the first two digits for 4 or 25, or the last two for 8.
- missed-case: leaves out an end that fits, a digit, or the sums that are 11 apart.
- ignored-condition: drops "all different", "largest", or a card that must stay out.
- answered-other-question: gives the hidden digits for the number, or finds the digit for another sharing.
- stopped-early: gives a sum on the way for the digit that makes it.
- wrong-operation: adds where the digit that stands there must come off the sum.

## Ways
- last-digit-first: settles the last two digits for 4 and 25, the last three for 8, and lists the few ends that fit. The goal for two tests at once.
- add-the-digits: adds all the digits for 9, and every second digit for 11, and asks what is missing. The goal for a hidden digit.
- list-in-order: lists the pairs of hidden digits, or the numbers from the largest down, and tests each. The goal for the largest and for how many.
- try: puts each digit that is left at the star and tests the whole number. Good for one star.

## How to explain
You need not share to know that it works out. For 4 and for 25 look at the last two digits, for 8 at the last
three: all that stands before them can be shared anyway. For 11 add every second digit, then add the others, and
compare the two sums. They may be equal, and they may be eleven apart. When the number to share by is large, take it apart
into two tests you know. Begin with the test on the end, because few ends pass it. Then let the sum of the
digits choose. Write down every end that fits before you take one.

## Pictures
- Five or six of the 26 tasks show a picture, three or four of them in the pool: cards, and circles once or twice. The other
  tasks are read, and a hole stands in the statement as a star, 9★71.
- bits, look `cards`: four or five cards of one digit, all face up (`on` left out), with no `total` and no `dots`, never in the
  order of the answer.
- venn: two circles or three, with a `box`; each label is the words of its test, "shared by 4", "shared by 11", and
  the numbers stand as `texts`, five to seven of them, of three or four digits. The statement says what a label means. Every
  option is a number that stands in the picture. No two circles where one lies in the other, as 4 and 8.
- The questions of enumerate read no scene, and go without a picture in the statement.
- The solution's picture lays the cards of the answer, or draws the circles with the number moved.
- No read-off question. The words of the picture name the numbers, the labels and their parts, never whether a test holds.

## Questions
- The clue `leaves`, a test of a number: `{"leaves": {"by": b, "left": r}}`: shared equally by b, 2 to 10 000, the number leaves r over; `left` is 0 but for the digits behind a star, below. A circle's label for it is "shared by 4", letter for letter, in Russian «делится на 4».
- `which-digit` (enumerate): the digit that stands at the "?" of a number so that it keeps every clue; no question members; givens `{"number": "9?71", "keep": [one to three clues]}`, up to nine digits, six here, more than one "?" only for one and the same digit, and then the statement says so; the statement writes a star; reads no scene; the answer {number}; not proved where two digits fit: then add a test, or ask how many fit.
- `which-keeps` (enumerate): the one option that keeps every clue; no members; givens `{"keep": [one to three clues]}`; the solver reads the numbers from the task's options, 1 to 1 000 000; the answer {number}; reads no scene; not proved where two options keep them; refused with "It cannot be told" among the options.
- `which-keeps` over sums (enumerate): the five options are all texts of a sum or a difference of two or three whole numbers, "7200 + 45" or "9900 − 33", the sign + or − with a space on each side, a number of four digits with no space and of five or more with its space, 12 600; the clues are tried on what the text comes to, from the left; the answer {text}, the option as it is written; refused where one option is not such a text, a number is above 1 000 000, the text goes below 0 on the way or comes to less than 1 or more than 1 000 000, and for a clue of a place. Example: of "7200 + 45", "8100 + 32", "6300 + 55", "5409 + 19" and "9000 + 60" only the first keeps `leaves` by 9, left 0.
- `only-number` (enumerate): the one number that keeps every clue; givens `{"places": 1 to 6, "keep": [one to five clues]}`; a digit that is seen is a clue, `{"place": "tens", "is": 5}`, so a number with three seen digits has room for two tests; the answer {number}; not proved where two numbers keep them.
- `smallest-number`, `largest-number` (enumerate): the smallest or the largest number that keeps every clue, the same givens, or `from` and `to` in the place of `places`, up to 1 000 000, with no clue of a place; the answer {number}. For two stars that may be filled in several ways ask the largest or the smallest number.
- `how-many-numbers` (enumerate): how many numbers keep the clues of `keep`; givens `from` and `to` with one to three clues, and `match`, "all", "any", "one" or "none"; the answer {number}. From 1 to 1000, by 4 and by 25, "one" gives 270.
- How many digits may stand at one star is `how-many-numbers` too: the range holds the digits before the star, and a clue `leaves` by 10, 100 or 1000 those behind it. For 7★12 by 8: from 7000 to 7999, `keep` `[{"leaves": {"by": 100, "left": 12}}, {"leaves": {"by": 8, "left": 0}}]` gives 5, for 1, 3, 5, 7 and 9 may stand there.
- `form` (bits): the largest or the smallest number of `digits` digits from the cards, or the difference of the two; members `to`, `digits`, 1 to 4, and `keep`, one or two tests of the whole number; no givens; reads every card, each used at most once; the answer {number}; refused where the cards make no such number. Two tests are the most, so 36 stands as 4 and 9.
- `misplaced` (venn): the one number that stands in a part its tests do not put it in; no members; givens `{"tests": [the test of each circle, in order]}`; the answer {text}, the number as it stands; not proved with two numbers wrong, or none.
- The solver tests the whole number and never sees how the statement says it: "by 72" may be given as 8 and 9.

## Not allowed
- the largest number both can be shared by, the first number both go into, rows of two lengths: gcd-lcm; how many divisors, a prime: primes-and-factors;
- something left over in the number that is asked: remainders; a sum, a product or a division written out with stars: missing-digits;
- grade 4's steps alone: a task whose only tests are of 2, 3, 5, 9 and 10, but for a digit hidden by 9 at difficulty 1
  and sums shared by 9;
- the rule of a test in the statement above difficulty 2; at 1 and 2 a test for 4, 8, 11 or 25 is always told;
- a question "how many" below difficulty 3, a number that stands wrong at difficulty 1;
- a test for 7 or 13, or a check that needs a long division; more than three tests in one task;
- two tests of which one says the other, 4 beside 8, 3 beside 9; "by 24" told as by 4 and by 6;
- two digits that fit where one is asked; a star at the front that could be 0;
- "is divisible by" in a statement: say "can be shared equally by", or tell the rows, boxes or teams;
- an option above four digits, but where the hidden number itself has more.
