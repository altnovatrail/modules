---
id: digits
title: Digits of a number
prerequisites: []
kinds: [bits, column]
picture: 40
solver: [bits, enumerate]
questions: [form, shown, move, largest-number, smallest-number, only-number, times-written]
read_off: []
answer: number
limits: {"asks:shown": {most: 0, from: 3}, "asks:move": {most: 0, until: 2}, "asks:times-written": {most: 0, until: 1}, "asks:only-number": {most: 0, until: 2}}
---

## Idea
A three-digit number is hundreds, tens and ones, and its first digit weighs more than all the others
together: 400 is more than 399. So the largest number is built from the first place: the largest digit
that may stand there, then the largest of the rest. From 6, 0, 8 and 2 the largest is 862 and the
smallest is 206: the smallest card cannot go first when it is 0, but it goes second at once. A
condition changes the choice as late as it can: the largest even number from 7, 4 and 9 is 974. The
same step finds a number no card shows: three digits that add up to 20 and make the smallest number
start with 2, for 1 leaves 19 for two digits, and two nines are only 18; so it is 299. The second step
is counting digits, not numbers: from 1 to 100 the digit 7 is written 10 times in the ones and 10
times in the tens, 20 in all, and 77 holds it twice. The olympiad step is to ask what each place may
hold, the first place first. Two-digit numbers stay in grade 2: reading tens
and ones, two cards of a few, ten ones as a ten. How many numbers there are belongs to enumeration, and a sum in columns
with a digit missing to missing-digits.

## The learner can
- lay three of three to five cards as the largest or the smallest three-digit number, with a 0 or two
  cards alike among them;
- keep a condition while choosing: the largest odd number, the smallest even one;
- take the smallest such number from the largest, borrowing over a 0;
- turn ten tens into a hundred: 4 hundreds, 12 tens and 6 ones are 526;
- see what one bead moved to another rod does: from the tens to the hundreds the number grows by 90;
- find the largest or the smallest number whose digits add up to a sum, all different or not;
- find the one number that keeps three or four clues about its digits, by a list in order;
- count how many times a digit is written from one number to another, place by place.

## Harder
- largest from cards with no 0 (1) → smallest with a 0, or an even or odd one (2) → two cards alike
  and a condition (3) → the largest less the smallest (4)
- an empty rod in the middle (1) → ten beads or more on one rod (2) → one bead moved, the largest or the
  smallest after it (3)
- largest or smallest number with a digit sum (2) → digits all different, or even as well (3) → the only
  number of three clues, one digit told by another (4) → of four clues, two of them to be tried (5)
- a digit written from 1 to a number below 100 (2) → past 100 (3) → from one number to another, a 0,
  or all the digits of the page numbers of a book (4)
- cards and beads drawn (1 to 3) → the same told in words (2 to 5)
- stories: digit cards, an abacus, house and door numbers, a locker, pages, raffle tickets, seats in a
  hall, bibs of runners, a counter that turns

## Examples
1. **Difficulty 1.** "Three of these cards go side by side to make a number. What is the largest
   three-digit number they can make?"
   Picture: bits — look cards, every card face up: 4, 9, 2, 7. Solution picture: the cards 9, 7, 4.
   Answer: 974 (9 first, then 7, then 4). Options: 479, 492, 947, 972, 974.
   Trap: 479 (last-place-first: puts the largest card in the ones); 492 (last-place-first: takes the
   cards as they lie); 947 (swapped-digits: changes the tens and the ones round); 972 (missed-case:
   leaves out the card 4).
   Given: `{"ask": "form", "to": "largest", "digits": 3}`, no givens; number options.
2. **Difficulty 2.** "Ines lays three of these cards side by side. She wants the smallest even
   three-digit number. Which number does she make?"
   Picture: bits — look cards, every card face up: 5, 0, 3, 8. Solution picture: the cards 3, 0, 8.
   Answer: 308 (3 is the smallest card that may go first, then 0, then the only even card left).
   Options: 305, 308, 350, 358, 380.
   Trap: 305 (ignored-condition: 305 is odd); 350 (last-place-first: chooses 0 for the ones first);
   380 (swapped-digits: changes the tens and the ones round); 358 (missed-case: leaves out the card 0).
   Given: `{"ask": "form", "to": "smallest", "digits": 3, "parity": "even"}`, no givens; number options.
3. **Difficulty 3.** "The doors of a long hall are numbered from 1 to 130. Zuri makes every number out
   of brass digits. How many brass 3s does she need?"
   No picture. No scene: the givens hold the numbers. Solution picture: column — 13 and 11 make 24.
   Answer: 24 (in the ones 3, 13, 23 and so on to 123, that is 13; in the tens 30 to 39 and 130, that
   is 11). Options: 13, 14, 20, 23, 24.
   Trap: 13 (missed-case: counts only the ones); 14 (missed-case: counts only one 3 in the tens, that of
   30); 20 (ignored-condition: stops at door 100); 23 (missed-case: counts door 33 once, though it has
   two).
   Given: `{"ask": "times-written"}`, givens `{"from": 1, "to": 130, "digit": 3}`; number options.
4. **Difficulty 4.** "Emil has four cards: 5, 0, 5 and 1. With three of them he makes the largest
   three-digit number. Then he takes the cards back and makes the smallest one. How much larger is the
   first number than the second?"
   No picture. Hidden scene: bits — look cards, every card face up: 5, 0, 5, 1. Solution picture:
   column — 551 take away 105 is 446.
   Answer: 446 (551 − 105). Options: 401, 446, 451, 456, 536.
   Trap: 536 (leading-zero: takes 015 for the smallest, 551 − 15); 401 (last-place-first: takes 150 for
   the smallest); 456 (missed-carry: forgets the ten taken for the ones); 451 (ignored-condition: uses
   the card 0 twice, 551 − 100).
   Given: `{"ask": "form", "to": "difference", "digits": 3}`, no givens; number options.
5. **Difficulty 5.** "A locker number has three digits, all different. They add up to 15. The first
   digit is twice the last digit. The number is more than 500. What is the number?"
   No picture. No scene: the givens hold the clues. Solution picture: the cards 8, 3, 4.
   Answer: 834 (last digit 1, 2, 3, 4 gives first digit 2, 4, 6, 8 and leaves 12, 9, 6, 3 for the
   middle: 12 is no digit, 492 is too small, 663 has two alike). Options: 438, 492, 663, 834, 843.
   Trap: 492 (ignored-condition: it is not more than 500); 663 (ignored-condition: two digits are
   alike); 438 (swapped-digits: makes the last digit twice the first); 843 (swapped-digits: changes the
   tens and the ones round).
   Given: `{"ask": "only-number"}`, givens `{"places": 3, "keep": [{"different": true}, {"digit-sum":
   15}, {"place": "hundreds", "times": 2, "of": "ones"}, {"more-than": 500}]}`; number options.

## Mistakes
- last-place-first: chooses the ones first, or lays the cards as they come, though the first place decides: 350 for the smallest even number.
- leading-zero: lets a three-digit number start with 0, as 015.
- swapped-digits: has the right digits and changes two places round: 947 for 974.
- ignored-condition: drops "even", "all different" or "more than", uses one card twice, or stops counting before the last number.
- missed-carry: loses a ten or a hundred: 4 hundreds and 12 tens as 420, or 551 − 105 as 456.
- missed-case: leaves out a card, a place where the digit is written, or the second digit of 33.
- digit-for-value: adds the beads or the digits themselves: 4 hundreds, 12 tens and 6 ones as 22.

## Ways
- first-place-first: chooses the hundreds, then the tens, then the ones, each time the best digit that is left and may stand there. The goal for every largest and smallest number.
- list-in-order: lists the numbers that keep one clue, the first digit from 1 up, or the ones, then the tens, then the hundreds for a digit written many times. The goal for clues and for counting digits.
- try: puts the smallest digit first and asks if the other places can still make the sum. Good for a digit sum.
- ones-first: takes the smallest from the largest in a column, from the ones, and writes the ten or the hundred it borrows. Good for the difference.

## How to explain
Look at the first place, because the hundreds count for most. Ask: which digit is the best one that may
stand here? A number never starts with 0. Put that digit down, then ask the same about the next place
with the digits that are left. If the number must be even, look at the last place before you choose the
middle one. When the clue is what the digits add up to, make one place as small as you can, and check
that the other places can still make the rest. To count how many times a digit is written, count it in
the ones all the way, then in the tens, then in the hundreds.

## Pictures
- bits, look `cards`: three to five cards of one digit, all face up (`on` left out), in no order that
  gives the answer: never from the largest down or the smallest up. Two alike and a 0 are welcome. No
  `total`, no `dots`.
- bits, look `rods`: three rods worth 100, 10 and 1, 0 to 9 beads each; for `shown` the `total` is "?",
  and one rod may hold 10 to 12 beads with `most` 12, or none. For `move` every rod shows its beads and
  there is no `total`.
- Eight or nine of the 21 tasks show a picture, about five of cards and three of rods. Other card
  and bead tasks tell the digits or the beads in words and keep the hidden scene.
- `times-written`, `largest-number`, `smallest-number` and `only-number` read no scene: they go without a
  statement picture.
- column is for the solution alone: the difference worked out, or the counts of the places added.
- The solution's picture lays the cards of the answer, or shows the abacus after ten beads became one.
- No read-off question: an abacus shows ten beads or more on a rod, or an empty one, so that the
  number is still to be worked out. The picture's words name the cards and the beads, never the number.

## Questions
- `form` (bits): the largest or the smallest number of `digits` digits from the cards, or the largest less the smallest; members `{"to": "largest" | "smallest" | "difference", "digits": 3, "parity"?: "even" | "odd"}`; no givens; reads every card, each used at most once in a number; the answer {number}; refused where the cards make no such number. It serves every task on cards: no other question reads cards.
- `shown` (bits): the number the abacus shows; no members, no givens; reads the beads, each worth its rod; the answer {number}. At most 3 tasks, only at difficulty 1 and 2.
- `move` (bits): the largest or the smallest number once one bead has moved to another rod; member `{"to": "largest" | "smallest"}`; no givens; reads the beads; the answer {number}.
- lacks question `largest-number` (enumerate): the largest whole number of `places` digits, 0 never first, that passes every clue; question `{"ask": "largest-number"}`; givens `{"places": 1 to 3, "keep": [one to five clues]}`. A clue is one of: `{"digit-sum": 0 to 27}`; `{"different": true}`, all digits different; `{"parity": "even" | "odd"}`; `{"more-than": n}`, `{"less-than": n}`, n 0 to 999, the number itself not included; `{"has-digit": 0 to 9}`; `{"ends-in": 0 to 9}`; `{"place": p, "is": 0 to 9}`; `{"place": p, "times": 2 to 9, "of": q}`, digit p is so many times digit q, neither of them 0; `{"place": p, "more": 0 to 9, "of": q}`, digit p is so much more than digit q; p and q two different places of "hundreds", "tens", "ones". `more-than`, `less-than`, `has-digit` and `ends-in` are the tests `keep` has now, to 999, and `parity` is the one enumeration asks for too. It lists every number, at most 900. It reads no scene and refuses one; it also refuses a place the number has not, the same clue twice, and a clue every number of so many digits passes; no answer when no number passes. The answer {number}. Example: `{"places": 3, "keep": [{"digit-sum": 12}, {"different": true}, {"parity": "even"}]}` gives 930.
- lacks question `smallest-number` (enumerate): the same with the smallest number; `{"places": 3, "keep": [{"digit-sum": 20}]}` gives 299.
- lacks question `only-number` (enumerate): the one number that passes every clue, the same givens; not proved when two or more pass, and then they are its candidates, at most ten of them named; the givens of example 5 give 834, and without `{"more-than": 500}` it is not proved: 492 or 834.
- lacks question `times-written` (enumerate): how many times the digit `digit` is written in all the whole numbers from `from` to `to`, both of them written, a number that holds it twice counted twice; with no `digit`, how many digits are written in all; question `{"ask": "times-written"}`; givens `{"from": 1 to 1000, "to": from to 1000, "digit"?: 0 to 9}`; it reads no scene and refuses one, and refuses `to` below `from`; the answer {number}, which may be 0. Examples: `{"from": 1, "to": 130, "digit": 3}` gives 24; `{"from": 1, "to": 120}` gives 252.

## Not allowed
- a number above 1000, a number that starts with 0 in a key, more than five cards, or a card of two digits;
- how many numbers the cards, the beads or the clues make: that is enumeration;
- a column with a hidden digit or letters for digits: that is missing-digits;
- a task of two-digit numbers alone, or an abacus of two rods: grade 2 has them;
- counting how many times a digit is written at difficulty 1, a bead moved or the one number of several clues below difficulty 3, or an abacus only read above difficulty 2;
- a clue that rules nothing out, or two numbers that keep every clue of a task that asks for the one number;
- "how many numbers have a 3" beside "how many 3s are written" in one task: say digits, and what they are made of;
- a real phone number, a real address or a bank code: a locker, a door, a page or a ticket will do.
