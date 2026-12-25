---
id: digits
title: Digits of a number
prerequisites: []
kinds: [bits, column]
picture: 40
solver: [bits, enumerate]
questions: [form, largest-left, smallest-left, move, largest-number, smallest-number, only-number, times-written]
read_off: []
answer: number
limits: {"asks:largest-left": {most: 0, until: 1}, "asks:smallest-left": {most: 0, until: 2}, "asks:move": {most: 0, from: 3}, "asks:only-number": {most: 0, until: 2}, "asks:times-written": {most: 0, until: 1}}
told:
  - {says: "ends in 0 or (in )?5", until: 2}
---

## Idea
The first place decides how large a number is, but a second rule may speak about the last place, and
then the last place is chosen first. From the cards 8, 3, 5 and 7, all of them used, the largest
number is 8753; the largest even one is 7538, for the 8 is the only even card and has to stand at the
end. Where two digits may stand there, each is tried: 0, 1, 5 and 6 make 6510 or 6105 when the number
must be shared equally by 5, and the first is larger. A sum works the same way: the smallest four-digit
number whose digits add up to 25 is 1699, the smallest even one 1798, since an even last digit is 8 at
most and the others must hold more. The olympiad step is this order: what is forced first, then the
places from the front, each time with a look at what must still fit behind. It also strikes digits out:
from 4 7 1 6 three digits are to be left, so the first of them is 4 or 7, and the largest is 716.
Digits are counted as well as chosen: the numbers from 1 to 250 take 9 + 180 + 453 = 642 of them. Grade
3 has the largest and the smallest number of three digits from more cards than places, and three clues;
here all is four digits, and the last place speaks before the first. A test by the sum of the digits,
for 3 and 9, and two tests of sharing at once are divisibility's; how many numbers there are is
enumeration's; a column with holes is missing-digits'.

## The learner can
- lay all of four cards, or four of five, as the largest or the smallest number that is even, odd or
  can be shared equally by 5 or by 10;
- try each digit that may end the number and compare the two best numbers;
- take the smallest such number from the largest;
- strike out one to three cards of a row so that the largest or the smallest number is left;
- say which place a bead must go to when the rod of the thousands is full or empty;
- find the largest or the smallest four-digit number with a given sum of digits and a rule for its end;
- find the one number of three to five clues, where two digits are told by two others;
- count how often a digit is written, or how many digits are written, from one number to another.

## Harder
- four cards, one of them even and not the smallest (1) → an end of 0 or 5, told in the
  task (2) → five cards, or two alike, and two ends to compare (3) →
  the largest such number less the smallest (4)
- a bead moved with an empty rod (1) → with a full rod, which takes no more (2)
- one card struck out of five (2) → two out of six (3 and 4) → the smallest left, with a 0 that may not
  come first (3 and 4) → what is left must be even too (5)
- a sum of digits (1 and 2) → a sum and an even or odd end (3) → a sum, an end and all digits
  different (4)
- the one number of three clues, one place told by another (3) → of four clues (4) → two places told by
  two others, and a list of cases (5)
- how many digits number the pages of a book of 150 to 300 (2) → how often one digit is written from 1 to
  400 or more (3) → from one number to another past 1000, or how many 0s up to 1000 (4)
- stories: a gate or a locker, tickets, house numbers, bibs of runners, pages of an album, a counter of
  steps, seats in a hall, a kite with a number, a row of tins with digits, stamps, a scoreboard

## Examples
1. **Difficulty 1.** "Zuri lays these four cards side by side. She uses every card once. What is the largest
   even number she can make?"
   Picture: bits — look cards, every card face up: 3, 6, 1, 9. Solution picture: the cards 9, 3, 1, 6.
   Answer: 9316 (only 6 is even, so it goes last; then 9, 3, 1 from the front). Options: 1396, 3196, 3916,
   9316, 9631.
   Trap: 1396 (last-place-first: puts 6 last, then the largest card next to it, and goes on from the end); 3196
   (last-place-first: lays the cards as they come, with the even one last); 3916 (swapped-digits: changes the
   thousands and the hundreds round); 9631 (ignored-condition: the largest of all, but it is odd).
   Given: `{"ask": "form", "to": "largest", "digits": 4, "parity": "even"}` (bits), no givens; number options.
2. **Difficulty 2.** "A garden gate opens with a four-digit number. It is made of the digits 0, 2, 5 and 7,
   each used once. It can be shared equally by 5, so it ends in 0 or 5. It is the smallest such number. What is
   the number?"
   No picture. Hidden scene: bits — look cards, every card face up: 5, 0, 7, 2. Solution picture: the cards 2,
   0, 7, 5.
   Answer: 2075 (with 0 last the smallest is 2570; with 5 last the first place takes 2, then 0 and 7). Options:
   275, 2057, 2075, 2570, 2705.
   Trap: 275 (leading-zero: puts the 0 first, 0275); 2057 (ignored-condition: the smallest of all, but it ends
   in 7); 2570 (missed-case: tries only the end 0, never the end 5); 2705 (swapped-digits: changes the hundreds
   and the tens round).
   Given: `{"ask": "form", "to": "smallest", "digits": 4, "keep": [{"leaves": {"by": 5, "left": 0}}]}` (bits),
   no givens; number options.
3. **Difficulty 3.** "A machine prints four-digit numbers on tickets. On a lucky ticket the digits add up to
   25, and the number is even. What is the smallest number on a lucky ticket?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 1, 7, 9, 8.
   Answer: 1798 (1 first leaves 24 for three digits; the last one is even, so at most 8, and 16 is left: 7 and
   9). Options: 1699, 1789, 1798, 1888, 2698.
   Trap: 1699 (ignored-condition: the smallest with that sum, but it is odd); 1789 (swapped-digits: changes the
   tens and the ones round); 1888 (last-place-first: puts 8 last and 8 again before it, and leaves more than it
   must for the hundreds); 2698 (missed-case: never tries 1 in the first place).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"places": 4, "keep": [{"digit-sum": 25},
   {"parity": "even"}]}`; number options.
4. **Difficulty 4.** "Six cards lie in a row. Take away two of them and push the others together. The cards
   stay in their order. What is the largest four-digit number you can leave?"
   Picture: bits — look cards, every card face up: 3, 8, 2, 9, 1, 5. Solution picture: the cards 8, 9, 1, 5.
   Answer: 8915 (four cards must be left, so the first is 3, 8 or 2: take 8; the next is 2 or 9: take 9).
   Options: 915, 3895, 8295, 8915, 9853.
   Trap: 915 (digits-over-length: starts with 9 and has only three cards left); 3895 (last-place-first: takes
   away the two smallest cards, though the first place decides); 8295 (missed-case: keeps the 2 and never looks
   at the 9 behind it); 9853 (ignored-condition: puts the cards in a new order).
   Given: `{"ask": "largest-left", "strike": 2}` (bits), no givens; number options.
5. **Difficulty 5.** "Hugo forgot the four-digit number of his locker. He knows that its digits add up to 21.
   The last digit is twice the second digit. The first digit is 3 more than the third digit. The number is less
   than 8000. What is the number?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 6, 4, 3, 8.
   Answer: 6438 (second and last digit 1 2, 2 4, 3 6 or 4 8 leave 18, 15, 12 or 9 for the first and the third,
   3 apart: 9 and 6 or 6 and 3; so 9264 or 6438, and only 6438 is less than 8000). Options: 3468, 6438, 6834,
   7346, 9264.
   Trap: 3468 (swapped-digits: makes the third digit 3 more than the first); 6834 (swapped-digits: makes the
   second digit twice the last); 7346 (ignored-condition: its digits add up to 20); 9264 (ignored-condition: it
   is not less than 8000).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"places": 4, "keep": [{"digit-sum": 21}, {"place":
   "ones", "times": 2, "of": "hundreds"}, {"place": "thousands", "more": 3, "of": "tens"}, {"less-than":
   8000}]}`; number options.

## Mistakes
- last-place-first: puts the cards down as they come, or builds from the end, where the first place decides; or strikes out the smallest cards wherever they lie.
- leading-zero: starts the number with 0, as 0275 for 2075.
- swapped-digits: has the right digits and changes two places round, or reads "twice the last" the other way round.
- ignored-condition: drops "even", "shared by 5", "all different" or "less than", or lays the cards of a row in a new order.
- missed-case: never tries the second digit that may stand last, leaves out a card, or a place where the digit is written.
- digit-for-value: takes the digits or the beads for what they are worth, or counts numbers where digits are asked: 250 pages, so 250 digits.
- digits-over-length: takes 915 for more than 8915, because it starts with 9.

## Ways
- last-digit-first: asks which digits may stand at the end, puts one there, and only then builds from the front. The goal of the topic.
- first-place-first: chooses the best digit that may stand first, then the next, and checks each time that enough is left for the places behind. The goal for the largest and the smallest number, and for cards struck out.
- list-in-order: lists the cases of one clue in order, 1 and 2, 2 and 4, 3 and 6, or the ones, the tens and the hundreds for a digit that is written many times. The goal for clues.
- try: builds the best number for each end that is allowed, and compares them. Good for two ends.
- mark-off: crosses out the digits that are used or struck out. Good for cards.

## How to explain
Look first for the place that has a rule of its own. If the number must be even, ask which cards may
stand at the end. Put one there. Now build the rest from the front: the best digit first, then the next
best. Can another digit stand at the end too? Then build that number as well, and compare the two. When
cards are taken out of a row, count how many must be left. Choose the best first card that still has
enough cards behind it. With a sum, make the first place as small as you can. Then ask whether the
other places can still hold the rest.

## Pictures
- bits, look `cards`: four or five cards of one digit to lay, five to seven in a row to strike out, all
  face up (`on` left out), with no `total` and no `dots`. Two to four cards are left, so of seven at
  least three go. Cards to lay never lie from the largest down
  or from the smallest up. The scene takes eight cards at most; on a phone seven keep a digit large.
- bits, look `rods`: four rods worth 1000, 100, 10 and 1, 0 to 9 beads each, every rod showing its beads
  and no `total`. Nine beads fill a rod: the statement says that a rod holds nine beads.
- Ten or eleven of the 26 tasks show a picture: about five of cards to lay, three or four of cards to
  strike out, two of rods. Other tasks on cards tell the digits in words and keep the hidden scene.
- `largest-number`, `smallest-number`, `only-number` and `times-written` read no scene, and go without a
  picture in the statement.
- column is for the solution alone: the smallest taken from the largest, or the digits of the pages
  added. Other solutions lay the cards of the answer.
- No read-off question. The picture's words name the cards or the beads, never the number they make.

## Questions
- `form` (bits): the largest or the smallest number of `digits` digits from the cards, or the largest less the smallest; members `{"to": "largest" | "smallest" | "difference", "digits": 1 to 4, "parity"?: "even" | "odd", "keep"?: [one or two tests]}`; no givens; reads every card, each used at most once in a number, 0 never first; the answer {number}; refused where the cards make no such number, and for cards with a total, dots or a state.
- `keep` stands in `form`, `largest-left` and `smallest-left`: tests of the whole number, `{"leaves": {"by": 5, "left": 0}}`, `{"parity": "even" | "odd"}`, `{"more-than": n}`, `{"less-than": n}`, `{"ends-in": d}` or `{"has-digit": d}`; a sum of digits and a clue of a place are refused there. The largest, the smallest and both numbers of the difference pass every test. Beside `keep` a `parity` of its own is refused: it stands among the tests. Example: the cards 0, 1, 5, 6 with `leaves` by 5 and left 0 give 6510 for the largest, and 5445 for the difference. A test that every number passes is not refused: the writer sees that it rules something out.
- `leaves` is a test and a clue: `{"leaves": {"by": b, "left": r}}`, b from 2 to 100, r from 0 to b − 1: the number, shared equally by b, leaves r over. Here only b 5 and 10 with `left` 0; for 2 take `parity`.
- `largest-left` (bits): the largest number left when `strike` cards are taken out of the row and the others keep their order; members `{"strike": 1 to 5, "keep"?: [one or two tests]}`; no givens; reads three to eight digit cards, every one face up, from left to right; two to four cards are left, never a 0 first; the answer {number}; refused for cards above 9, a total, dots or a state, where one card or more than four would be left, and where no such number is left. Example: the cards 3, 8, 2, 9, 1, 5 and `strike` 2 give 8915.
- `smallest-left` (bits): the smallest such number, the same members and refusals; the same cards and `strike` 2 give 2915.
- `move` (bits): the largest or the smallest number once one bead has moved to another rod, never to a full one; member `{"to": "largest" | "smallest"}`; no givens; reads the beads; the answer {number}. The rods 9, 5, 0, 4 give 9603 for the largest. At most two tasks.
- `largest-number` (enumerate): the largest number of `places` digits, 0 never first, that keeps every clue; givens `{"places": 1 to 4, "keep": [one to five clues]}`. A clue is a test of `keep` above, n of `more-than` and `less-than` up to 10 000 and not included, or `{"digit-sum": 0 to 36}`, `{"different": true}`, `{"place": p, "is": d}`, `{"place": p, "times": 2 to 9, "of": q}`, neither digit 0, `{"place": p, "more": 0 to 9, "of": q}` or `turned`; p and q are "thousands", "hundreds", "tens" or "ones". It reads no scene; it refuses a clue every such number keeps and two clues that keep the same numbers. The answer {number}.
- `smallest-number` (enumerate): the smallest such number, the same givens and refusals.
- `only-number` (enumerate): the one number that keeps every clue, the same givens and refusals; not proved where two or more do.
- `turned` is a clue of enumerate alone, refused in the `keep` of bits: `{"turned": {"more": n}}`, n from 1 to 8999: the digits read from the end make a number larger by n; a number that ends in 0 does not keep it. A number of two digits changes by nines, 9, 18, 27 …, one of three by 99, 198 …; any other n leaves no number and no answer. Example: `{"places": 2, "keep": [{"turned": {"more": 27}}, {"digit-sum": 9}]}` gives 36.
- `times-written` (enumerate): how many times `digit` is written in all the whole numbers from `from` to `to`, both of them written; with no `digit`, how many digits in all; givens `{"from": 1 to 10 000, "to": from to 10 000, "digit"?: 0 to 9}`; reads no scene; the answer {number}. From 1 to 250 it is 642; the digit 0 from 1 to 1000 is written 192 times.
- The solver takes a rule and never sees its words: say in the statement that all the cards are used, that each is used once, and that the row keeps its order. To the child 0 is twice 0: see that such a pair makes no second number.

## Not allowed
- a test of sharing by 3, 4, 6 or 9, or two tests of sharing at once: that is divisibility; something left over: that is remainders;
- how many numbers the cards or the clues make: that is enumeration; a hidden digit in a column or letters for digits: that is missing-digits;
- a task of three cards or of three-digit numbers from cards with no second rule: grade 3 has them;
- fewer than 150 numbers for a count of the digits written: grade 3 has it;
- a rule for the end that changes nothing, because the best number ends so already;
- a number above 10 000, a key that starts with 0, more than seven cards, a card of two digits, or a row told as one long number: name the cards one by one;
- striking out at difficulty 1, the smallest number left below 3, the one number of several clues below 3, how often a digit is written at 1, a bead moved past 2;
- a clue that rules nothing out, or two numbers that keep every clue of a task that asks for the one;
- "numbers" where digits are meant: say how many digits, or how many 3s;
- a real telephone number, address or bank code: a gate, a locker, a page or a ticket will do.
