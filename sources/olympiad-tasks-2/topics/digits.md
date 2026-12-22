---
id: digits
title: Tens, ones and digits
prerequisites: []
kinds: [bits, column]
picture: 60
solver: [bits, column]
questions: [shown, make, totals, move, form, forms, digit, number]
read_off: []
answer: number
limits: {asks:totals: {most: 0, until: 2}, asks:forms: {most: 0, until: 2}, asks:move: {most: 0, until: 2}}
---

## Idea
A two-digit number is tens and ones: 53 is 5 tens and 3 ones, and the place of
a digit says what it is worth. The learner reads a number off an abacus with a
tens rod and a ones rod, turns ten ones into one ten, counts the numbers a few
beads can show, makes the largest or the smallest number from digit cards, and
adds or takes away in columns within 100, carrying a ten. The olympiad steps
are that the same digit is worth more in the tens place, that 0 can never
start a number, that twelve ones are a ten and two more, that a ten carried
must be written over, and that listing in order finds every number and no
number twice. Numbers stay within 100; there is no hundreds rod but for 100.

## The learner can
- read an abacus: the beads of the tens rod are tens, those of the ones rod
  ones: 5 beads and 3 beads show 53, not 35 and not 8;
- turn ten ones into one ten: 4 tens and 12 ones are 52;
- find the beads a rod needs to show a number, when the other rod is given;
- list every number a few beads can show, the tens rod from 0 beads up: 6
  beads show 6, 15, 24, 33, 42, 51 and 60;
- see what moving one bead does: from the ones rod to the tens rod the number
  grows by 9, the other way it falls by 9;
- make the largest two-digit number from cards by putting the largest card in
  the tens place, and the smallest by putting the smallest card that is not 0
  there;
- count the two-digit numbers some cards make, each card once in a number, the
  tens card fixed first;
- add and take away two-digit numbers in columns, the ones first, carrying a
  ten into the tens column or taking one from it.

## Harder
- tens and ones under ten each → ones of ten or more (4 tens and 12 ones)
- read the abacus → find the beads of one rod → count the numbers some beads
  show → the largest or smallest after moving one bead
- cards without 0 → with 0, which cannot start a number → two cards alike
- the largest or smallest number → the largest even or odd one → the largest
  less the smallest → how many numbers the cards make
- a column sum with no carry → with a carry → a difference that takes a ten
  from the tens → three numbers added
- the digit asked in the ones of the answer → in its tens, after a carry
- a picture of the abacus, the cards or the column → the same told in words

## Examples
1. **Difficulty 1.** "What number does the abacus show?"
   Picture: bits — look rods: the rod worth 10 has 5 beads, the rod worth 1
   has 3 beads; total "?".
   Answer: 53. Options: 8, 35, 50, 53, 58.
   Trap: 35 (swapped-digits: read the ones rod as the tens); 8
   (counted-items-not-values: counted the beads, one each).
   Given: `{"ask": "shown"}`, no givens; number options.
2. **Difficulty 2.** "What digit goes in place of the question mark?"
   Picture: column — operator "+", operands 46 and 27, result "?3".
   Answer: 7. Options: 2, 3, 6, 7, 8.
   Trap: 6 (missed-carry: added 4 and 2 and left out the ten from 6 + 7); 3
   (number-from-text: copied the ones digit of the answer).
   Given: `{"ask": "digit"}`, no givens; number options.
3. **Difficulty 3.** "Ben has 4 boxes of 10 crayons. He also has 12 loose
   crayons. How many crayons does he have?"
   Picture: none: the statement gives every fact; hidden scene bits — look
   rods, `most` 12: the rod worth 10 has 4 beads, the rod worth 1 has 12;
   total "?". Solution picture: the abacus with 5 tens and 2 ones.
   Answer: 52. Options: 16, 42, 52, 53, 62.
   Trap: 16 (counted-items-not-values: added the boxes to the crayons, 4 and
   12); 42 (missed-carry: kept only the 2 of the 12 ones and lost the ten).
   Given: `{"ask": "shown"}`, no givens; number options.
4. **Difficulty 4.** "Zoe has 6 beads. She puts every bead on an abacus with
   two rods, tens and ones. How many different numbers can she show?"
   Picture: none: the statement gives every fact; hidden scene bits — look
   rods: the rods worth 10 and 1, no beads shown. Solution picture: the seven
   numbers 6, 15, 24, 33, 42, 51, 60 in a column, each with its beads.
   Answer: 7. Options: 5, 6, 7, 8, 12.
   Trap: 6 (missed-case: left out 60 or 6, where one rod is empty); 5
   (missed-case: left out both).
   Given: `{"ask": "totals", "beads": 6}`, no givens; number options.
5. **Difficulty 5.** "Mia makes the largest two-digit number she can from these
   cards. Then she makes the smallest. A card goes once in a number. What is
   the largest take away the smallest?"
   Picture: bits — look cards, every card face up: 1, 0, 7.
   Answer: 61 (71 take away 10). Options: 54, 61, 64, 70, 81.
   Trap: 70 (leading-zero: took 01 for the smallest); 54 (missed-case: left
   the card 0 out and took 17); 81 (wrong-operation: added the two numbers).
   Given: `{"ask": "form", "to": "difference", "digits": 2}`, no givens;
   number options.

## Mistakes
- swapped-digits: writes or reads the tens digit in the ones place, or the other way round: 35 for 53.
- leading-zero: starts a number with 0, as 07 for a two-digit number, or takes 0 as the smallest tens digit.
- missed-carry: leaves out a ten made in the ones, or one taken from the tens: 4 tens and 12 ones as 42, 46 + 27 as 63.
- counted-items-not-values: counts beads or cards one each instead of their worth, or adds the count of tens to the ones.
- missed-case: leaves out a number of a list, such as one with an empty rod, or a card.
- double-count: counts the same number twice in a list, as 33 from two ways.
- reversed-relation: gives the smallest number when the largest is asked, or the other way round.
- ignored-condition: uses a card twice in one number, or drops "even" or "two-digit".
- number-from-text: answers with a digit or a number the picture or the statement shows.
- wrong-operation: adds where the task takes away, or takes away where it adds.
- off-by-one: lands one too high or too low when counting on or back.

## Ways
- split-tens-ones: says a number as tens and ones, 53 is 5 tens and 3 ones, and works with each part. Good for every abacus and every card task.
- ones-first: works a column from the ones, writes a ten carried small over the tens, then adds the tens. The goal for column sums and differences.
- list-in-order: lists numbers by their tens, 0 tens first, so none is missed or doubled. The goal for how many numbers.
- try: puts the largest card in the tens place and checks the next, or tries a digit in the "?" and adds. Good for cards and for checking.
- draw: draws tens as sticks and ones as dots, and bundles ten dots into a stick. Good for ones of ten or more.

## How to explain
Every two-digit number has a tens place and a ones place. A bead on the tens
rod is worth ten, a bead on the ones rod is worth one, so say the tens first:
"five tens and three ones make fifty-three". When the ones reach ten or more,
bundle ten of them into one more ten. For the largest number, the largest
card goes to the tens place, because tens are worth more. A number never
starts with 0. In a column sum, add the ones first; if they make ten or more,
write the ones and carry the ten over to the tens column.

## Pictures
- bits draws the abacus and the cards. Look `rods`: two rods, worth 10 and 1,
  each with its `beads` (0 to 9, or up to 12 with `most` 12 where a task needs
  ones of ten or more), one rod with "?" for `make`, or no beads at all for
  `totals`; `total` "?" for `shown`, the number to make for `make`, none for
  `totals` and `move`. A rod worth 100 only for the number 100 itself.
- Look `cards`: two to five digit cards, every card face up (`on` left out),
  each `value` a digit from 0 to 9, two cards alike allowed; no `total`, no
  `dots`. picture-kit draws no card worth 0 yet: this is a scene feature the
  topic needs.
- column draws sums and differences within 100: `operator` "+" (two or three
  operands) or "−" (two), each operand a whole number of one or two digits, the
  result of up to two digits, or 100. The cell asked is "?" for `digit`, in
  the result; for `number` the result is written as empty boxes "__". No
  letters, stars or `masks` here: hidden digits in the numbers added are the
  topic missing-digits. Never `carries` in the statement picture: the carry is
  the step asked.
- About four tasks in ten go without a picture: a story of boxes of ten and
  loose things, "6 beads on an abacus", "Mia's cards are 1, 0 and 7", "What is
  38 + 45?". Its hidden scene is the abacus, the cards or the column the
  statement tells, so the solver reads it.
- Read-off: the topic has no read-off question. The alt names each rod's beads,
  each card's digit and each cell of the column, never the number they make, so
  the key step — tens and ones together, the carry — stays out of both.
- The solution picture draws the abacus showing the answer, the card numbers
  made, the column filled with its carry written small above the tens, or the
  list of numbers in order.

## Questions
- `shown` (bits): the number the abacus shows, each bead worth its rod; question `{"ask": "shown"}`; givens none; reads both rods, the scene's `total` "?"; the answer {number}.
- `make` (bits): how many beads the rod with "?" holds so that the abacus shows the scene's `total`; question `{"ask": "make"}`; givens none; reads the rods and the total, exactly one rod "?"; the answer {number}, not proved when several bead counts make it.
- `totals` (bits): how many different numbers the rods show with exactly `beads` beads in all, a rod empty allowed; question `{"ask": "totals", "beads": 6}`; givens none; reads the rods, which show no beads and no total; the answer {number}.
- `move` (bits): the largest or smallest number the rods show once one bead moves from one rod to the other; question `{"ask": "move", "to": "largest"}` or `"smallest"`; givens none; reads the rods, every rod showing its beads; the answer {number}.
- `form` (bits, to build): the number made by laying `digits` of the cards side by side, each card at most once in that number, never starting with 0; question `{"ask": "form", "to": "largest" | "smallest" | "difference", "digits": 2, "parity"?: "even" | "odd"}`, `to` "difference" the largest such number take away the smallest, each formed on its own from the same cards; `parity` keeps only even or only odd numbers; givens none; reads every card of a scene of look `cards`, all face up (`on` left out), each `value` a digit 0 to 9; refuses another look, a card above 9, a card face down or "?", a `total`, `digits` other than 1 to 4 or more than the cards, and cards that make no such number; the answer {number}.
- `forms` (bits, to build): how many different numbers of `digits` digits the cards make, each card at most once in a number, none starting with 0, the same number made with two alike cards counted once; question `{"ask": "forms", "digits": 2, "parity"?: "even" | "odd"}`; givens none; reads every card as `form` does and refuses the same; the answer {number}.
- `digit` (column, to build): the digit of the one "?" cell, the same in every filling that makes the sum or the difference hold; question `{"ask": "digit"}`; givens none; reads `operator`, `operands` and `result` (never `facts`): a digit cell gives its digit, "_" and "*" are each any digit 0 to 9 on their own, a letter is one digit wherever it stands and different letters are different digits (a letter may equal a digit shown elsewhere), "?" is a digit 0 to 9, and a row of two cells or more never starts with 0; "+" holds when the operands add up to the result, "−" when the first less the second is the result; refuses no "?" or two, `partials`, `carries`, the operator "×", and more than six letters and hidden cells together; the answer {number}, not proved when fillings give "?" two digits, no answer when none holds.
- `number` (column, to build): the whole number of one row, the same in every filling; question `{"ask": "number", "row": "result"}` or `"row": 0` to 3 for an operand, the top one 0; givens none; reads as `digit` does; the asked row holds at least one hidden cell or letter, and no row holds "?"; the answer {number}.
- Every question reads a scene: a task with no picture keeps a hidden one.

## Not allowed
- a number above 100 anywhere, a hundreds rod but for 100, or more than 12 beads on a rod;
- a number that starts with 0, in a key or in a card number;
- more than five cards, or a card that is not one digit;
- times or the sign ×: "4 boxes of 10" is 4 tens;
- counting how many numbers some beads show, how many numbers the cards make, or moving a bead, below difficulty 3;
- hidden digits in the numbers added, stars, or letters for digits: those are the topic missing-digits;
- counting the digits written from 1 to some number, or how many times a digit is written: no solver answers it;
- a "two-digit numbers only" count on the abacus: `totals` counts every number the beads show, so a statement asks "how many numbers", which takes in 6 with the tens rod empty.
