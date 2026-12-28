---
id: digits
title: Digits of a number
prerequisites: []
kinds: [bits, column]
picture: 15
solver: [enumerate, bits]
questions: [only-number, smallest-number, largest-number, how-many-numbers, times-written, written-to, form, largest-left, smallest-left]
read_off: []
answer: number
limits: {"asks:how-many-numbers": {most: 0, until: 1}, "asks:times-written": {most: 0, until: 1}, "asks:written-to": {most: 0, until: 2}, "asks:largest-left": {most: 0, until: 2}, "asks:smallest-left": {most: 0, until: 2}}
---

## Idea
A digit is worth what its place says: a number with the digits A and B is ten times A and B more, and
with A, B and C it is 100 × A + 10 × B + C. Written so, a rule about the whole number becomes an
equality of its digits, and a small list ends it. Is a number of two digits 7 times the sum of its
digits? Ten As and one B are as much as seven As and seven Bs. Take seven As and one B from both sides:
three As are six Bs, so the first digit is twice the second, and the numbers are 21, 42, 63 and 84.
Turned round, a number of two digits changes by nine for each step between its digits: 52 and 25 are 27
apart, for 5 and 2 are 3 apart. With three digits it changes by 99 for each step between the first and the
last, and the middle digit does not count. A sum and a product tell a number together: the product gives
the few sets of digits, the sum chooses one of them. When the task does not tell how many digits there are,
that is the first question: the smallest number whose digits add up to 20 is 299, for two digits hold 18
at most. When the last digit is struck out, a number loses nine times what is left, and that digit too.
Grade 4 lays cards, puts a rule on the last place, and finds one number by clues that compare its
digits; here the clue compares the whole number with its digits. A digit chosen so that the number can be
shared equally is divisibility's; a written sum with holes or letters is missing-digits'; how many
numbers there are, by multiplying the choices, is enumeration's; a number taken apart into primes, or told
by the product of its digits alone, is primes-and-factors'.

## The learner can
- write a number of two or three digits as so many hundreds, tens and ones of its digits, A, B and C;
- find a number that is so many times the sum of its digits, or so much more than that sum;
- say from the change what the digits are when a number is turned round, and the other way about;
- find a number by the sum and the product of its digits and one clue more;
- find the smallest or the largest number of a given sum of digits when the number of places is not told;
- say what a number was before its last or its first digit was struck out;
- strike cards out of a row of eight so that the best number is left that keeps two rules;
- count the digits written from one number to another, and go back from the count to the last number.

## Harder
- a turned number of two digits and the sum of its digits (1) → so many times the sum of its digits, two
  digits (2) → three digits (4) → three digits turned, with a product (5)
- the sum and the product of two digits (1) → of three digits, and the largest or the smallest such number (2 and 3) → with
  one digit told by another, four digits (4)
- the smallest number of a sum, all digits different (2) → the largest one below a bound (3) → even too (4)
- a 0 written behind a number makes it so much larger (1) → a digit struck out at the end, how much smaller (3)
  → the first digit struck out, how many times smaller (4)
- the next number of a counter with all its digits different (1 and 2), or the last one before it (3)
- how many digits number the pages of a book of 300 to 1000 (2) → how often one digit is written up to
  2000 (3) → from the count of the digits back to the pages (3 and 4)
- four cards struck out of eight with two rules (3) → the smallest left, with a 0 in the row (4)
- "how many such numbers", a handful found from one equality (2 to 4)
- stories: a locker, a bib, a boat, a counter on a bicycle or at a gate, a wall of tiles, a raffle ticket,
  a stamp that prints page numbers, a typing robot, a row of flags, a torn label, seats in a hall, a kite

## Examples
1. **Difficulty 1.** "The number on Kofi's running bib has two digits, and they add up to 9. Kofi turns the
   two digits round. Now he has a number that is 27 larger. What is the number on his bib?"
   No picture. No scene: the givens hold the clues. Solution picture: column — 63 − 36 = 27.
   Answer: 36 (each step between the digits changes the number by 9, and 27 = 3 × 9; 3 and 6 are 3 apart and add
   up to 9). Options: 18, 27, 36, 45, 63.
   Trap: 18 (ignored-condition: its digits add up to 9, but 81 is 63 larger); 27 (answered-other-question: gives
   how much larger the new number is); 45 (ignored-condition: 54 is only 9 larger); 63 (swapped-digits: the
   turned number is smaller).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"places": 2, "keep": [{"digit-sum": 9}, {"turned":
   {"more": 27}}]}`; number options.
2. **Difficulty 2.** "Leila paints a number on her little boat. All the digits of the number are different.
   Together they add up to 26. There is no smaller number of this kind. What number does Leila paint?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 2, 7, 8, 9.
   Answer: 2789 (three different digits give 9 + 8 + 7 = 24 at most, so there are four; 1 first leaves 25 for three, too
   much; 2 first leaves 24: 7, 8 and 9 in order). Options: 899, 1799, 2789, 2798, 3689.
   Trap: 899 (ignored-condition: the smallest with this sum, but two digits are alike); 1799 (ignored-condition: two
   digits are alike here too); 2798 (swapped-digits: changes the tens and the ones round); 3689 (missed-case: never
   tries 2 in the first place).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"digit-sum": 26},
   {"different": true}]}`; number options.
3. **Difficulty 3.** "Eight cards lie in a row. Take four of them away and push the others together. They stay in
   their order. The number you leave must be odd and less than 6000. What is the largest number you can leave?"
   Picture: bits — look cards, every card face up: 5, 2, 8, 4, 7, 3, 1, 6. Solution picture: the cards 5, 8, 7, 3.
   Answer: 5873 (5, 2 or 4 may stand first: 5; three must follow: 8 is the best, then 7; of 3, 1 and 6 the best
   odd one is 3). Options: 5783, 5847, 5873, 5876, 8731.
   Trap: 5783 (swapped-digits: changes 8 and 7 round, though the cards stay in order); 5847 (missed-case: keeps the
   4 after the 8 and never looks at the 7 behind it); 5876 (ignored-condition: it is even); 8731
   (ignored-condition: it is not less than 6000).
   Given: `{"ask": "largest-left", "strike": 4, "keep": [{"less-than": 6000}, {"parity": "odd"}]}` (bits), no
   givens; number options.
4. **Difficulty 4.** "Ravi collects raffle tickets. He adds up the three digits on one ticket. The number on the
   ticket is just 11 times as large as this sum. What is the number on the ticket?"
   No picture. No scene: the givens hold the clue. Solution picture: the cards 1, 9, 8.
   Answer: 198 (100 As, 10 Bs and one C are 11 As, 11 Bs and 11 Cs; take away what both sides have, and 89 As are one B
   and ten Cs; one B and ten Cs are 99 at most, so A is 1, C is 8 and B is 9). Options: 18, 187, 189, 198, 891.
   Trap: 18 (answered-other-question: gives the sum of the digits); 187 (ignored-condition: it is 11 × 17, but its digits
   add up to 16); 189 (swapped-digits: changes the tens and the ones round); 891 (swapped-digits: reads the number from
   its end).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"places": 3, "keep": [{"times-digit-sum": 11}]}`; number
   options.
5. **Difficulty 5.** "Nadia forgot the three-digit number of her locker. She knows that its digits add up to 15. Multiplied
   together, they make 96. When she writes the digits from the last to the first, the number is 396 larger. What is the
   number of the locker?"
   No picture. No scene: the givens hold the clues. Solution picture: column — 834 − 438 = 396.
   Answer: 438 (turning changes the number by 99 for each step between the first and the last digit, and 396 = 4 × 99; so
   they are 1 and 5, 2 and 6, 3 and 7, 4 and 8 or 5 and 9; only 2 × 6 × 8 and 4 × 8 × 3 make 96, and only 4 + 3 + 8 is
   15). Options: 286, 348, 357, 438, 834.
   Trap: 286 (ignored-condition: the product and the turning are right, but the sum is 16); 348 (swapped-digits: has
   the right digits, but turned round it is 495 larger); 357 (ignored-condition: the product is 105); 834
   (answered-other-question: gives the turned number).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"places": 3, "keep": [{"digit-product": 96}, {"digit-sum": 15},
   {"turned": {"more": 396}}]}`; number options.

## Mistakes
- swapped-digits: has the right digits and changes two places round, or gives 63 where the turned number is to be larger.
- ignored-condition: drops one clue of several: the product, "odd", "all different", "less than".
- answered-other-question: gives the sum of the digits, how much larger, the turned number, or the pages for the digits.
- missed-case: leaves out a set of digits, a first digit such as 2, or a place where the digit is written.
- digit-for-value: takes a digit for what it is worth, 5 for the 5 of 52, so that 52 is 5 + 2; or counts numbers where digits are asked: 350 pages, so 350 digits.
- last-place-first: builds from the end where the first place decides, or strikes out the smallest cards wherever they lie.
- leading-zero: leaves a number that starts with 0, or puts the 0 first in the smallest one.

## Ways
- split-tens-ones: says the number by its digits, ten times the first and the second more, and compares both sides place by place. The goal of the topic.
- list-in-order: lists the few digits that keep the equality, or the sets of digits with the given product, the smallest first. The goal for a sum and a product.
- first-place-first: asks how many places there must be, then takes the best first digit, and checks each time that the rest can still hold the sum. The goal for the smallest and the largest number and for cards struck out.
- try: puts each candidate back into the story and adds, multiplies or turns it round. Good for the last two or three.
- mark-off: counts pages of one digit, of two and of three apart, and crosses off each part of the count. The goal for digits that are written.

## How to explain
Say the number by its places. With the digits A and B it is ten As and one B. What does the story say it is as large
as? Write that in As and Bs too. Now take away what stands on both sides, and look at what is left: it tells how
the two digits go together. List the few digits that fit. For three digits begin with a hundred As. When you
have a product, list the sets of digits that make it, and let the sum choose. When nobody tells how many digits
there are, ask first how much one, two or three digits can hold. At the end put your number back into the
story.

## Pictures
- Four of the 26 tasks show a picture, three to six at most: two or three rows of cards to strike out, one or two of cards to
  lay. All the other tasks are read, and their hidden facts are the givens.
- bits, look `cards`: seven or eight cards of one digit to strike out, five to lay, all face up (`on` left out), with
  no `total` and no `dots`. Eight cards are the most of the scene, and two to four are left. Cards never lie in the order of the
  answer, from the largest down or from the smallest up.
- `only-number`, `smallest-number`, `largest-number`, `how-many-numbers`, `times-written` and `written-to` read no scene here and
  go without a picture in the statement.
- column is for the solution alone: the turned number less the number, or the digits of the pages added. Other
  solutions lay the cards of the answer.
- No read-off question. The words of the picture name the cards, never the number they make.

## Questions
- `only-number` (enumerate): the one number that keeps every clue; no question members; givens `{"places": 1 to 6, "keep": [one to five clues]}`, or in the place of `places` `from` and `to`, 1 to 1 000 000; reads no scene; the answer {number}; not proved where two numbers keep them, refused for a clue every number keeps and two clues that keep the same numbers. The clues used here: `{"digit-sum": n}`, `{"different": true}`, `{"parity": "even" | "odd"}`, `more-than` and `less-than`, `has-digit`, `ends-in`, a clue of a place, `turned`, and the three that follow.
- lacks member `digit-product` (enumerate): a clue of its own, as `digit-sum` is: `{"digit-product": n}`, n a whole number from 0 to 531 441: the digits of the number, multiplied together, make n; with a digit 0 the product is 0. Judged by digits too, so it serves numbers of up to six. Example: places 3, `digit-product` 96, `digit-sum` 15, `turned` more 396 give 438.
- lacks member `times-digit-sum` (enumerate): a clue that ties the number to its digits: `{"times-digit-sum": k}` or `{"times-digit-sum": k, "more": m}`, k from 1 to 1000, m from 1 to 9999, left out for nothing more: the number is k times the sum of its digits, and m more. It reads the whole number, so it is refused, as `turned` is, where numbers above 10 000 are tried; k 1 without `more` is refused. Examples: places 3, k 11 give 198; places 2, k 7 give the four numbers 21, 42, 63 and 84; places 2, k 1, more 45 give 50 to 59.
- lacks member `struck` (enumerate): a clue of a digit struck out at an end: `{"struck": {"place": "first" | "last", "less": n}}` or `{"struck": {"place": …, "times": k}}`, n from 1 to 9999, k from 2 to 100, just one of the two: without that digit the number is smaller by n, or k times smaller; a number of one digit, and one whose rest would start with 0, does not keep it. It reads the whole number, up to 10 000. Examples: "last", less 1759 give 1954 of all numbers to 10 000; places 3, "first", times 9 give 225, 450 and 675, so a clue more is needed. For a 0 written behind a number ask the longer one, with `ends-in` 0: "last", less 342 give 380, and 379 without that clue.
- `turned` is a clue: `{"turned": {"more": n}}`, n from 1 to 8999: the digits in turned order make a number larger by n; a number that ends in 0 does not keep it; asked of numbers up to 10 000. Two digits change by 9, 18, 27 …, three by 99, 198, 297 …
- lacks range (enumerate): `turned` with `more` 0, now from 1: a number that reads the same from both ends; one that ends in 0 still does not keep it. For a counter: from 2333 to 9999 the smallest is 2442.
- `smallest-number`, `largest-number` (enumerate): the smallest or the largest number that keeps every clue, the same givens and refusals. With `from` and `to` a task need not tell how many digits there are: the bound the statement leaves out lies far above the answer. The next number of a counter is the smallest from the one after it.
- `how-many-numbers` (enumerate): how many numbers keep the clues; givens `places`, 2 to 6, and `keep`, one or two clues, or `from`, `to` and one to three; reads no scene; the answer {number}. Here only for a handful that an equality of the digits gives, 2 to 10 of them.
- `times-written` (enumerate): how many times `digit` is written in all the whole numbers from `from` to `to`, both written, or with no `digit` how many digits in all; givens to 1 000 000; reads no scene; the answer {number}.
- lacks question `written-to` (enumerate): the last number written, when the count of all the digits written is told; no members; givens `{"from": 1 to 10 000, "count": 1 to 100 000}`: the whole numbers are written one after another from `from`, each of their digits counted; reads no scene; the answer {number}; no answer where no number ends just at the count. Example: from 1, count 423 give 177, for 9 + 180 digits are written up to 99, and 234 more make 78 numbers of three digits.
- `form` (bits): the largest or the smallest number of `digits` digits from the cards, or the `difference` of the two; members `{"to": "largest" | "smallest" | "difference", "digits": 1 to 4, "keep"?: [one or two tests]}`; no givens; reads every card, each used at most once, 0 never first; the answer {number}. The tests are `parity`, `more-than`, `less-than`, `ends-in`, `has-digit`; a sum of digits is refused there. Always two tests, or the difference with one.
- `largest-left`, `smallest-left` (bits): the largest or the smallest number left when `strike` cards, 1 to 5, are taken out of the row and the others keep their order; members `{"strike": n, "keep"?: [one or two tests]}`; no givens; reads three to eight cards, two to four of them left, never a 0 first; the answer {number}; refused where no such number is left.
- The solver never sees the words: the statement says that the cards keep their order, that all digits are different, and that turning round means the last digit first.

## Not allowed
- a test of sharing, or "can be shared by 9" as a clue: divisibility; something left over: remainders;
- a number told by its factors or its divisors, or by the product of its digits and nothing more: primes-and-factors;
- more than ten numbers in a "how many": enumeration; a hole or a letter in a written sum: missing-digits;
- grade 4's steps alone: four cards laid with a rule for the last place, one to three cards struck out for the largest or the smallest with no rule more, a bead moved, a count of the digits of fewer than 300 pages;
- an equation solved by moving terms: the solution takes the same off both sides, in words; A, B and C stand in the solution, and a statement uses them only where it says what each stands for;
- striking out and `written-to` below difficulty 3, how many numbers and digits written at difficulty 1;
- a turned number that ends in 0 or whose turning starts with 0;
- a number above 10 000 as an option, a row of cards told as one long number: name the cards one by one;
- a clue that rules nothing out; two numbers that keep all the clues where the task asks for the one;
- a real telephone number, address, date of birth or bank code: a locker, a bib or a ticket will do.
