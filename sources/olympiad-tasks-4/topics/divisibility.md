---
id: divisibility
title: Divisibility
prerequisites: [digits, fractions]
kinds: [venn, branches, bits, column]
picture: 40
solver: [enumerate, bits, venn, branches]
questions: [which-keeps, only-number, smallest-number, largest-number, how-many-numbers, form, misplaced, goes-to, count-at, which-question]
read_off: []
answer: both
limits: {"asks:how-many-numbers": {most: 0, until: 1}, "asks:misplaced": {most: 0, until: 1}, "asks:which-question": {most: 0, until: 2}}
told:
  - {says: "sum of its digits can", until: 2}
---

## Idea
Some questions about sharing need no sharing at all. A number can be shared equally by 2 when its last
digit is even, by 5 when it ends in 0 or 5, by 10 when it ends in 0. For 3 and 9 the last digit says
nothing, 13 and 23 end in 3 and cannot be shared by 3; the sum of the digits does: 471 gives 4 + 7 + 1
= 12, so three children share 471 beads with none left. The reason fits a child: of each ten, one is
left over when nines are taken away, and of each hundred one too. The olympiad step puts two such tests
together. A number that passes both the test of 2 and the test of 3 can be shared by 6; the digit that
ends 47★ so is found by the last digit first, then by the sum: 474. For two rules a small list helps
too: rows of 4 and rows of 6 come out even for 12 children, 24, 36, so the smallest is 12 and not 4 × 6.
And in a count the numbers that pass both tests are met twice: from 1 to 60 there are 15 for 4, 10 for
6 and 5 for both, so 20 for one or the other. This topic has nothing left over; a number told by what
is left over, and two things that come together again as time goes by, are remainders'. The largest or
the smallest number with a rule for the last digit alone is digits'. Grade 3 shared inside the times
tables; the tests are new here, and the words factor, prime and divisible stay out.

## The learner can
- test a number of up to four digits for 2, 5 and 10 by its last digit, for 3 and 9 by its sum;
- test for 6 by the tests of 2 and 3, for 15 by those of 3 and 5, for 18 by those of 2 and 9;
- find the digit that ends or begins a number so that it passes one test or two;
- build the largest or the smallest number from cards that can be shared by 3, 9 or 6;
- find the smallest number, or the one in a range, that can be shared by two or three numbers;
- count the numbers up to a bound that pass one test, one of two, just one, or none;
- find into how many equal groups two amounts can both be parted;
- sort numbers by two or three tests into circles or down a tree, and find the one that stands wrong.

## Harder
- one test on five numbers, its rule told (1) → the rule not told, numbers of four digits (3)
- the last digit hidden, one test told (1 and 2) → two tests (3) → the first digit hidden, two tests (4)
- the largest number from cards for 9, told (2) → for 3 with more cards than places (3) → for 6, or the
  smallest with a 0 (4) → four digits, all different, two tests, with no cards (5)
- equal rows of 6 and of 8 in a range (2) → the smallest number for three lengths of row (3 and 4)
- how many up to 50 for one number (2) → for one of two, or both (3 and 4) → for just one, or none (4)
- a number down a tree of two questions (1 and 2) → how many of eight cards reach a box (3) → which
  question stands in the empty box (3 and 4)
- one number wrong in two circles (2 and 3) → in three circles (4)
- one amount parted into equal bags within a range (2) → the most bags for two amounts (4)
- stories: beads in jars, chairs in rows, dancers in threes and fours, bags with the same in each, team
  shirts, ribbons on hooks, seats with a gift, boxes of eggs, seedlings in beds, sheets of stamps,
  lanterns on a rope, a sorting robot, parcels on a belt

## Examples
1. **Difficulty 1.** "Five jars hold 215, 241, 342, 413 and 529 beads. Three children want to share one whole
   jar equally, with no bead left. A number can be shared equally by 3 just when the sum of its digits can. How
   many beads are in the right jar?"
   No picture. No scene: the options are the numbers of the statement. Solution picture: column — 3 and 4 and 2
   make 9.
   Answer: 342 (3 + 4 + 2 = 9; the others give 8, 7, 8 and 16). Options: 215, 241, 342, 413, 529.
   Trap: 215 (stopped-early: adds only the last two digits, 1 + 5); 241 (stopped-early: adds only the first two
   digits, 2 + 4); 413 (ones-digit-decides: it ends in 3); 529 (ones-digit-decides: it ends in 9).
   Given: `{"ask": "which-keeps"}` (enumerate), givens `{"keep": [{"leaves": {"by": 3, "left": 0}}]}`; number
   options, which the solver reads.
2. **Difficulty 2.** "Three of these cards make a three-digit number. A number can be shared equally by 9 just
   when the sum of its digits can. What is the largest number the cards make that can be shared equally by 9?"
   Picture: bits — look cards, each place its `value` alone: 7, 2, 9, 6. Solution picture: the cards 9, 7, 2.
   Answer: 972 (three cards make 9 + 7 + 2 = 18, or 22, 17 and 15; so 9, 7 and 2, the largest first). Options:
   762, 769, 927, 972, 976.
   Trap: 762 (half-checked: its digits add up to 15, which can be shared by 3 and not by 9); 769
   (ones-digit-decides: it ends in 9); 927 (missed-case: has the right cards and never tries 7 before 2); 976
   (ignored-condition: the largest of all, and its digits add up to 22).
   Given: `{"ask": "form", "to": "largest", "digits": 3, "keep": [{"leaves": {"by": 9, "left": 0}}]}` (bits),
   no givens; number options.
3. **Difficulty 3.** "A number stands in a circle when it can be shared equally by the number on the label. One
   number stands in the wrong place. Which one is it?"
   Picture: venn — two sets, "shared by 3" and "shared by 5", a box; 471 in the first alone, 715 and 285 in the
   second alone, 630 in both, 523 outside. Solution picture: the same, with 285 in both.
   Answer: 285 (it ends in 5, and 2 + 8 + 5 = 15 can be shared by 3 too). Options: 285, 471, 523, 630, 715.
   Trap: 471 (ones-digit-decides: thinks that a number that ends in 1 cannot be shared by 3); 523
   (ones-digit-decides: it ends in 3, so it seems to belong in the circle of 3); 630 (half-checked: sees the 0
   at the end and tests 5 alone); 715 (stopped-early: adds only the last two digits, 1 + 5).
   Given: `{"ask": "misplaced"}` (venn), givens `{"tests": [{"leaves": {"by": 3, "left": 0}}, {"leaves": {"by":
   5, "left": 0}}]}`; text options, the numbers.
4. **Difficulty 4.** "The hooks on a long wall are numbered from 1 to 60. Ali ties a red ribbon to each hook
   whose number can be shared equally by 4. Zoe ties a blue ribbon to each hook whose number can be shared
   equally by 6. How many hooks have a ribbon?"
   No picture. No scene: the givens hold the numbers. Solution picture: venn — two sets, "red" and "blue", each
   with its `color`: 10 in the first alone, 5 in both, 5 in the second alone.
   Answer: 20 (15 red ribbons and 10 blue ones; the hooks 12, 24, 36, 48 and 60 have both, so 25 − 5). Options:
   5, 15, 20, 23, 25.
   Trap: 5 (stopped-early: gives the hooks with two ribbons); 15 (stopped-early: gives the red ribbons alone);
   23 (product-not-least: takes only 24 and 48 for the hooks with two ribbons, 25 − 2); 25 (double-count:
   counts a hook with two ribbons twice, 15 + 10).
   Given: `{"ask": "how-many-numbers"}` (enumerate), givens `{"from": 1, "to": 60, "keep": [{"leaves": {"by":
   4, "left": 0}}, {"leaves": {"by": 6, "left": 0}}], "match": "any"}`; number options.
5. **Difficulty 5.** "Kira paints a four-digit number on her toy rocket. All its digits are different. The number
   can be shared equally by 2 and also by 9. It is the smallest number of this kind. What is the number?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 1, 0, 2, 6.
   Answer: 1026 (1 and 0 first; the other two add up to 8, since the digits must add up to 9, and the last is
   even: 2 and 6). Options: 1008, 1024, 1026, 1035, 1062.
   Trap: 1008 (ignored-condition: two digits are alike); 1024 (half-checked: can be shared by 2 and not by 9);
   1035 (half-checked: can be shared by 9 and not by 2); 1062 (missed-case: has the right digits and never
   tries 2 before 6).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"places": 4, "keep": [{"different":true},
   {"leaves": {"by": 2, "left": 0}}, {"leaves": {"by": 9, "left": 0}}]}`; number options.

## Mistakes
- ones-digit-decides: tells by the last digit whether 3 or 9 can share the number: 413, since it ends in 3.
- half-checked: passes one test of two, or takes a number that 3 can share for one that 9 can.
- stopped-early: adds only some of the digits, or gives the numbers of one kind for all of them.
- missed-case: leaves out a digit that may stand there, a number of the list or a pair of cards.
- ignored-condition: drops "largest", "all different", "one or the other", or the ends of the range.
- product-not-least: multiplies the two numbers, 4 × 6, though 12 can be shared by both.
- double-count: counts a number that passes both tests twice: 15 + 10 for 20.

## Ways
- add-the-digits: adds the digits and shares the small sum by 3 or by 9. The goal for 3 and 9.
- last-digit-first: settles the test of 2, 5 or 10 at the last digit, and then looks at the sum. The goal for two tests at once.
- list-in-order: lists the numbers that the larger of the two can share, and tests each for the other: 8, 16, 24 for 8 and 6. The goal for equal rows and for the smallest number.
- mark-off: crosses out the numbers that fail the first test, then those that fail the second. Good for five numbers or cards.
- draw: draws two circles and writes the count of both in the middle first. Good for how many.
- try: puts each digit in the empty place and tests it. Good for one hidden digit.

## How to explain
You do not have to share to know that it works out. Can it be shared by 2, 5 or 10? The last digit
tells you. For 3 and 9 the last digit tells you nothing. Add all the digits: can the sum be shared? Then
the number can be too. When there are two rules, start with the one about the last digit, because few
digits pass it. Then test the sum. When two lengths of row must both come out, write the numbers for the
longer row and test each for the shorter one. When you count for two rules, look for the numbers that
pass both, since you have counted them twice.

## Pictures
- bits, look `cards`: three to five cards of one digit, each place its `value` alone, for a card with `on`
  is refused by `form`, and so are a `total` and `dots`; not in the order of the answer.
- venn: two circles or three, with a `box`, each label the words of its test, "shared by 3", 16
  characters at most; the numbers stand as `texts`, five to eight of them, of two to four digits. The
  statement says what a label means. Every option is a number that stands in the picture.
- branches: a tree of two or three questions, "Shared by 3?", and end boxes named by one word or
  letter, "red" with that `color`, since a key of two words, as "red box", stands in the picture's words and is
  refused; a label of 16 characters at most; for `which-question` two number cards under each end box, of one or two
  digits, since a card in a tree takes no more. A tree of three questions still fits a phone.
- Ten or eleven of the 26 tasks show a picture: about four of cards, three of circles, four of trees.
- The other questions of enumerate read no scene, and go without a picture in the statement.
- column is for the solution alone. The solution's picture is the circles with the counts or with the number moved, the cards of the
  answer, or a column that adds the digits.
- No read-off question. The picture's words name the numbers, the labels and the parts they stand in,
  never whether a test holds.

## Questions
- The clue `leaves`, a test of a number that enumerate, `form`, venn and branches share: `{"leaves": {"by": b, "left": r}}`, b from 2 to 100, r from 0 to b − 1: the number, shared equally by b, leaves r over; here `left` is always 0. The label of a circle is then "shared by 3", that of a box of a tree "Shared by 3?", letter for letter, in Russian «делится на 3» and «Делится на 3?»; a circle and a tree refuse a `left` above 0.
- `which-keeps` (enumerate): the one option that keeps every clue; no members; givens `{"keep": [one to three clues]}`; the solver reads the numbers from the task's options, never from the givens; the answer {number}; reads no scene; refused where an option is no whole number from 1 to 10 000, "it cannot be told" among them; not proved where two options keep the clues, or none. Of 215, 241, 342, 413 and 529, `{"keep": [{"leaves": {"by": 3, "left": 0}}]}` gives 342. The statement names the five numbers.
- `only-number` (enumerate): the one number that keeps every clue; givens `places`, 1 to 4, and `keep`, one to five clues, `leaves` among them, or `{"place": "hundreds", "is": 4}` for a digit that is seen; the answer {number}; reads no scene; not proved where two or more numbers keep them. `{"places": 3, "keep": [{"place": "hundreds", "is": 4}, {"place": "tens", "is": 7}, {"leaves": {"by": 2, "left": 0}}, {"leaves": {"by": 3, "left": 0}}]}` gives 474, and the statement asks for the whole number.
- The givens `from` and `to` (enumerate, in `only-number`, `smallest-number`, `largest-number`, `how-many-numbers`): whole numbers 1 to 10 000, `to` above `from`, both counted, in the place of `places`: the numbers tried are those of the range; a clue of a digit's place is refused with them, and so are a clue every number of the range keeps and two that keep the same. Example: `{"from": 40, "to": 60, "keep": [{"leaves": {"by": 6, "left": 0}}, {"leaves": {"by": 8, "left": 0}}]}` gives 48.
- `smallest-number`, `largest-number` (enumerate): the smallest or the largest number that keeps every clue, the same givens. `{"from": 1, "to": 1000, "keep": [...]}` with `leaves` by 4, 6 and 9 gives 36. A bound the statement does not tell must be far above the answer.
- `how-many-numbers` (enumerate): with `from` and `to`, and no `digits`, `places` or `repeat`: how many of the numbers keep the clues of `keep`, one to three; the answer {number}, which may be 0.
- The given `match` (enumerate, `how-many-numbers` with a range): "all", which it means when left out, "any", "one" or "none": counted are the numbers that keep every clue, at least one, just one, or none; refused with one clue. From 1 to 60 with `leaves` by 4 and 6: "all" 5, "any" 20, "one" 15, "none" 40.
- The clue `goes-into` (enumerate alone): `{"goes-into": n}`, n from 2 to 10 000: n things can be parted into so many equal groups, nothing left over. `{"from": 1, "to": 36, "keep": [{"goes-into": 24}, {"goes-into": 36}]}` gives 12 for `largest-number`: the most bags with the same in each.
- `form` (bits): the largest or the smallest number from the cards, or the difference of the two; members `to`, `digits`, 1 to 4, and `keep`, one or two tests of the whole number in the place of `parity`, `"keep": [{"leaves": {"by": 9, "left": 0}}]`: `leaves`, `parity`, `ends-in`, `has-digit`, `more-than`, `less-than`; no givens; reads every card; the answer {number}. Refused where the cards make no such number. A test that every number of the cards passes is not refused: with three cards and three digits the sum is always the same, so a test of 3 or 9 needs a card too many. The cards 7, 2, 9, 6 and three digits give 972.
- `misplaced` (venn): the one number that stands in a part its tests do not put it in; no members; givens `{"tests": [the test of each circle, in order]}`; each label must be the words of its test; the answer {text}, the number as it stands; not proved with two numbers wrong, or none.
- `goes-to` (branches): the end box a number reaches; member `{"thing": {"card": "84"}}`, a card or a whole number; givens `{"tests": {"Shared by 3?": {"leaves": {"by": 3, "left": 0}}}}`, one for each question box by its label; the answer {text}, the label of the box.
- `count-at` (branches): how many of the numbers reach a box; member `{"box": "red"}`, an end box by its label; givens `tests` and `sort`, two to eight numbers the statement names; the answer {number}.
- `which-question` (branches): the test that belongs in the one "?" box, so that every card reaches the box it stands under; no members; givens `tests`, one for each question box shown and for each option; the answer {text}, an option's label; not proved where two options sort the cards alike: try each option on every card.

## Not allowed
- something left over in the number that is asked, or cycles of time that meet again: that is remainders;
- a task whose only test is even, 5 or 10 and asks for the largest or the smallest number: that is digits;
- the words divisible, factor, multiple and prime; a sign for "can be shared"; say "can be shared equally by";
- the rule of the digits' sum in the statement above difficulty 2; at 1 and 2 it is always told;
- how many numbers pass, or a number that stands wrong, at difficulty 1; the empty box of a tree below 3;
- a test for 4, 7, 8 or 11 by a rule: 4, 7 and 8 come only with numbers of the times tables, or as half of a half;
- a long division, or a check that needs one: a number for 7 stays below 100;
- numbers above 10 000; more than three tests in one task; two tests of which one says the other, as 3 beside 9;
- two circles with nothing in both, or a count with a list of more than 30 numbers to write;
- two right answers: with one hidden digit, 3 alone lets three or four digits stand, so say the largest or add a second test;
- how many numbers the cards make: that is enumeration.
