---
id: missing-digits
title: Missing digits and letters
prerequisites: [digits, number-puzzles]
kinds: [column, codes]
picture: 70
solver: [column, codes]
questions: [digit, letter, number, hidden-sum, fillings, decode, readings]
read_off: []
answer: both
limits: {"asks:fillings": {most: 0, until: 2}, "asks:readings": {most: 0, until: 2}}
---

## Idea
A column hides some of its digits under a star, a box or a letter, and a letter is the same digit wherever it
stands. Grade 3 finds them in sums and differences of three places by the ten that is carried; here a
number of up to four places is multiplied by one digit, and the last digit speaks first. In 4? × 3 = 1★4 the ones say
that 3 times the hidden digit ends in 4, and only 8 does it: the last digit of a product names the factor. Some
factors leave a choice: 6 times a digit ends in 2 for 2 and for 7, 5 times a digit ends in 5 for every odd one.
Then the front decides: 42 × 6 is 252 and 47 × 6 is 282. The hidden digit may be the number we multiply by: 8 times it
ends in 6, so it is 2 or 7, and the size of the answer tells which. The olympiad step is to join the two ends: the
last digit gives two or three candidates, the ten carried from it and the first digits leave one. Letters
bring one tool more: a letter that stands three times in a column is known by the last digit, for 3 times a digit
ends in a different digit each time, while twice a digit leaves two choices, and the rule that two letters are never the same
digit removes one. Codes go on with words of four letters. A number told by clues on its digits, such as "the sum of
the digits is 12", is digits; a shape that is a whole number is shape-sums; whether a number can be shared by 3 or 9 is
divisibility.

## The learner can
- list the digits that give a wanted last digit when multiplied by 3, 6, 8 or another number;
- find a hidden digit of a product, or the hidden number it was multiplied by, and check it from the front;
- carry more than one ten: 7 × 8 = 56, 5 goes on;
- find hidden digits of a sum or a difference of four places, also when a ten is taken over a 0;
- find letters that stand two or three times in a column, and drop a digit another letter has;
- tell the first letter from the size of the answer;
- match three words of four letters to their codes and read a new one;
- count the ways to fill the stars, or say that the clues do not tell.

## Harder
- a product with one hidden digit in the ones (1) → in the tens, with a carry (1, 2) → the factor and a digit of the
  number (2, 3) → three stars, the whole number asked (3)
- the last digit leaves one candidate (1) → two, the front decides (1 to 3) → three to five, as with 5 or 8 (3, 4)
- a number of three equal digits, told in words, times 6, 7, 8 (2, 3)
- a sum or a difference of four places with one hidden digit (1), with two or three (2, 3); three numbers added (3)
- one letter (1, 2) → two letters, one thrice in a column (3) → three letters (4) → a product in letters, the
  front beside the end (5)
- "It cannot be told", as in AAA × 6 = ★★★4, where 4 and 9 both serve (3, 4); how many ways the stars can be
  filled (3, 4)
- words of four letters in signs, out of order (2 to 4); a note with no gaps that reads in several ways (3)
- a spread of the 21: 9 products with stars, 4 sums and differences, 5 with letters, 3 codes
- stories: rain on a chalk sum, a torn page of a workbook, a lamp out on a scoreboard, a stamp that is worn, a
  robot's label, a note between friends

## Examples
1. **Difficulty 1.** "Rain washed one digit off this multiplication on the playground. Which digit stood at the question mark?"
   Picture: column — operator "×", operands "4?" and "6", result "282". Solution picture: 47 × 6 = 282.
   Answer: 7 (6 times the digit ends in 2, so it is 2 or 7; 42 × 6 = 252, 47 × 6 = 282). Options: 2, 4, 6, 7, 8.
   Trap: 2 (half-checked: 6 × 2 ends in 2, but the front of the answer is 25); 4 (stopped-early: gives the tens that
   are carried, 28 − 24); 6 (times-slip: takes 6 × 6 for 42); 8 (times-slip: takes 6 × 8 for 42).
   Given: `{"ask": "digit"}`, no givens; number options.
2. **Difficulty 2.** "Femi writes one digit three times in a row to make a three-digit number. He multiplies this number
   by 8. The answer has four digits. It starts with 2 and ends in 4. Which digit did Femi write?"
   No picture. Hidden scene: column — operator "×", operands "AAA" and "8", result "2**4". Solution picture: 333 × 8 =
   2664.
   Answer: 3 (8 times the digit ends in 4, so it is 3 or 8; 888 × 8 = 7104 starts with 7, 333 × 8 = 2664 with 2).
   Options: 2, 3, 7, 8, It cannot be told.
   Trap: 8 (half-checked: the answer ends in 4 and starts with 7); 2 (stopped-early: gives the tens carried from 8 × 3
   = 24); 7 (times-slip: takes 8 × 7 for 54); It cannot be told (half-checked: sees that 3 and 8 both end it in 4 and
   does not look at the front).
   Given: `{"ask": "letter", "letter": "A"}`, no givens; number options and `{"undecided": true}`.
3. **Difficulty 3.** "Each star in this multiplication hides one digit. The hidden digits need not be the same. What is
   the whole number on top?"
   Picture: column — operator "×", operands "6*8" and "*", result "47*6". Solution picture: 678 × 7 = 4746.
   Answer: 678 (8 times the lower star ends in 6: 2 or 7, and 2 gives less than 1400; 7 × 8 = 56, 5 is carried; 7 times
   the upper star and 5 must make fifty-something for 47 in front, so 7 × 7 + 5 = 54). Options: 7, 658, 668, 678, 688.
   Trap: 658 (half-checked: 658 × 7 ends in 6 and starts with 46); 668 (half-checked: 668 × 7 = 4676 also starts with
   46); 688 (missed-carry: leaves out the 5 carried, 7 × 8 = 56 in the fifties); 7 (stopped-early: gives one hidden
   digit).
   Given: `{"ask": "number", "row": 0}`, no givens; number options.
4. **Difficulty 4.** "Each letter is one digit. The same letter is always the same digit, and different letters are
   different digits. What number is ABC?"
   Picture: column — operator "+", operands "ABC", "BC" and "C", result "504". Solution picture: 398 + 98 + 8 = 504, 2
   carried to the tens and 2 to the hundreds.
   Answer: 398 (3 × C ends in 4, so C = 8 and 2 is carried; B + B + 2 ends in 0, so B is 4 or 9; with B = 4 the A would
   be 4 too; so B = 9, 2 is carried, A = 3). Options: 98, 398, 448, 458, 498.
   Trap: 448 (letter-two-ways: 448 + 48 + 8 is 504, but A and B are both 4); 458 (missed-carry: leaves out the 2 carried
   from the ones and makes B + B = 10); 498 (missed-carry: carries 1, not 2, to the hundreds); 98 (stopped-early:
   gives BC).
   Given: `{"ask": "number", "row": 0}`, no givens; number options.
5. **Difficulty 5.** "Each letter is one digit. The same letter is always the same digit, and different letters are
   different digits. What number is AAB?"
   Picture: column — operator "×", operands "AAB" and "9", result "ACAB". Solution picture: 225 × 9 = 2025.
   Answer: 225 (9 × B ends in B: 0 or 5. With 0, 9 × A ends in A, so A = 5, and 550 × 9 = 4950 starts with 4. With 5,
   4 is carried; 9 × A + 4 ends in A for 2 and 7; 775 × 9 = 6975 starts with 6; 225 × 9 = 2025 fits).
   Options: 225, 550, 555, 775, 2025.
   Trap: 550 (half-checked: the last two digits fit, the first does not); 775 (half-checked: the same); 555
   (letter-two-ways: gives A and B one digit); 2025 (stopped-early: gives the number under the line).
   Given: `{"ask": "number", "row": 0}`, no givens; number options.

## Mistakes
- half-checked: finds a digit that makes the last digit right and does not look at the front, or makes one word of a code right and not the others.
- times-slip: takes the table fact next to the right one: 6 × 8 for 42, 8 × 7 for 54.
- missed-carry: leaves out what is carried or taken, or carries 1 where 2 or 5 go over.
- letter-two-ways: gives two letters the same digit, or one letter two digits.
- stopped-early: gives a digit carried, one hidden digit where the number is asked, or another row of the column.
- smaller-from-larger: takes the smaller digit from the larger in each column: 5203 − 2467 as 3264.
- guessed-undecided: picks one of two digits that both fit, instead of saying that it cannot be told.
- swapped-digits: reads the right letters of a code in another order: MATE for TEAM.

## Ways
- last-digit-first: asks which digits give the last digit of the answer, writes them all down, then tests them from the front. The goal for products.
- ones-first: works from the ones, writes small what is carried, then goes on place by place. The goal for sums, differences and letters in columns.
- try: takes each digit still possible and does the whole sum with it. Good for the last two or three.
- mark-off: writes a digit or a letter found under every copy of its sign and crosses it out for the others.
- work-backwards: finds a hidden number by the opposite sum: 282 ÷ 6. Good when the whole answer is shown.
- list-in-order: lists the ways to fill the stars, the smallest first. The goal for how many ways.

## How to explain
Look at the last digit of the answer. Only the ones made it, so ask your times table: which digits give that ending?
Write down all of them, there may be two. Now carry the tens and look at the front of the answer. Is it too small or too
large with your first digit? Then take the other. When the number you multiply by is hidden, do the same: the last digit
gives a short list, and the size of the answer chooses. With letters, find a letter that stands alone in the ones, or three
times. Write its digit under every copy, and remember that no other letter may have it.

## Pictures
- column: "×" of a number of two to four places by one digit; "+" of two or three operands and "−" of two, up to four
  places; no row above 10 000. A cell is a digit, "_" a box, "*" a star, "?" the one digit asked, or a capital letter.
  The operands hold at most six letters and hidden cells together: keep to four in all, but a sum of letters at
  difficulty 4 may use all six, as ABC + BC + C does. Keep to three different letters (four at difficulty 5). `masks` may draw a letter as a fruit. No `partials`, and no `carries` in a statement: the
  carry is the step, and the solver refuses both.
- codes: a table of three or four words of three or four letters by "letter", `shuffled`, and a `strip` of one word; or a
  table of digits with codes of one and two signs and a strip with no gaps. At most seven signs, told apart by shape as
  well as by colour; short, kind words known to a child of nine.
  List a `shuffled` table out of the order of the alphabet, or the scene is refused.
- 15 of the 21 tasks of the pool show the picture: every code, every sum with two letters or more, and most stars. The
  others are told in words, one digit written several times or one digit forgotten; the hidden scene is the column.
- The solution's picture is the column filled in, with `carries` in a sum, or the table of words in its right order.
- No read-off question. The picture's words name every cell and sign, never a hidden digit or the note.

## Questions
- `digit` (column): the digit under the one "?"; no members, no givens; reads every row; the answer {number}; not proved when two digits fit.
- `letter` (column): the digit of a letter; member `{"letter": "A"}`; no givens; reads every row; the answer {number}, or "It cannot be told" as the key where two digits or more fit, at most twice in the topic and never below difficulty 3. Two letters are never one digit, but a letter may be a digit the column shows. "AAA" × "6" = "***4" allows 4 and 9.
- `number` (column): the whole number of one row; member `{"row": "result"}` or the operand's index from 0; no givens; the asked row has a hidden cell or a letter; the answer {number}.
- `hidden-sum` (column): what the digits under every star and box add up to; no members, no givens; refuses letters and a "?"; the answer {number}, not proved when it can be two sums. "5*03" − "24*7" = "2736" gives 8.
- `fillings` (column): in how many ways the hidden cells can be filled; no members, no givens; the answer {number}, at most 6; refused when nothing fits. "7*" × "6" = "4*2" has 2.
- `decode` (codes): what the note says; no members, no givens; reads the words, out of order or not, and the strip; the answer {text}, in capitals; not proved when it reads in two ways. With r, b, g, y, s for five signs, the words TEAM, MEAT and SEAT, the codes rbgy, ybgr and sbgr, the strip srby says STEM.
- `readings` (codes): how many different numbers a note with no gaps can be read as; no members, no givens; reads the table and the strip; the answer {number}, at most 6.
- A row of two cells or more never starts with 0, and the solver holds to it; where it decides, the statement says so. That "the hidden digits need not be the same" the solver takes for granted, the statement says it.

## Not allowed
- a number above 10 000, a number multiplied by two digits, a division written in a column, more than three numbers added;
- a sum or a difference of three places with one digit or one letter hidden, or a code of words of three letters alone: grade 3's;
- letters without the two rules in the statement: the same letter is the same digit, different letters are different digits;
- a product that one division answers at once above difficulty 1: hide a digit of the answer too;
- a number told by clues on its digits, or built from cards: digits; "can be shared by 9" as a tool: divisibility;
- `fillings` or `readings` below difficulty 3, or "It cannot be told" as a wrong option that is in truth right;
- the famous word sums and numbers that turn round when multiplied by 4 or 9;
- a shape that stands for a whole number: shape-sums; an unkind word in a note, a price.
