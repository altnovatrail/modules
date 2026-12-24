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
limits: {"asks:fillings": {most: 0, until: 3}, "asks:readings": {most: 0, until: 2}}
---

## Idea
A sum or a difference stands in columns of up to three places, and some digits are hidden: a box, a
star, or a letter that is the same digit wherever it stands. The ones column is worked out first, for
nothing is carried into it: 8 and a hidden digit that end in 3 need a 5, and a ten goes on to the tens.
What goes on decides the next column, and it may go on twice: 7 + 5 with 1 carried is 13, so a hundred
goes over too. In a difference a ten is taken from the next place, and over a 0 from the one after it.
With letters the same digit must fit two or three columns at once: in AB + BA = 99 the two make 9 and
nothing more is known, but in AB + BA = 121 they make 11. The front column often tells the most: two
numbers below 100 make less than 200, so a third place can only be 1. The olympiad step is to use the
carry and the same letter in two columns together. In the codes the step is alike: a sign is the same
letter in every word, so two words tell which is which. Two places, one carry and notes read with a
full key stay in grade 2. Numbers from cards and clues are digits; a shape that is a whole number is
shape-sums.

## The learner can
- find a hidden digit in the ones, the tens or the hundreds of a sum or a difference of three places,
  with a carry in one column or in two;
- find a whole hidden number, taking away over a 0;
- find hidden digits one after another and say what they add up to;
- find the digit of a letter that stands in two or three columns: AA + A ends in the double of A;
- start from the front when a sum has one place more, or when one letter stands alone there;
- try the two or three digits left and check every column, different letters being different digits;
- match words to their codes by what repeats and by which word starts as another ends, then read a new word;
- say how many ways a note with no gaps can be read, or that the clues do not tell.

## Harder
- one digit hidden (1) → two in different columns, what they add up to (2, 3) → in all three rows (4) →
  how many ways to fill the boxes (4, 5)
- a carry in one column (1) → in two, or a difference over a 0 (2) → three numbers added, 2 carried (3)
- a whole hidden number in a story (1, 2)
- one letter (2, 3) → two letters (3, 4) → three letters, the whole number asked (5)
- the letter in the ones and the tens (2) → the front letter found first (4, 5) → "It cannot be told",
  as in AB + BA = 99 (3)
- a square of letters, each named by its row and its column (1, 2) → words and codes out of order (3, 4) → a note with no gaps
  that reads in several ways (4)
- stories: ink on a page, a torn receipt with no money on it, a scoreboard with lamps out, a sum on a wet
  slate, a diary, a note between friends, a robot's label

## Examples
1. **Difficulty 1.** "A drop of ink fell on this sum. Which digit is under the question mark?"
   Picture: column — operator "+", operands "3?7" and "285", result "652". Solution picture: 367 + 285 =
   652 with the carried tens and hundreds.
   Answer: 6 (7 + 5 = 12, 1 goes on; ? + 8 + 1 ends in 5, so 15). Options: 3, 4, 6, 7, 8.
   Trap: 7 (missed-carry: finds 7 + 8 = 15 and leaves out the ten carried); 8 (missed-carry: puts the
   carried 1 on instead of taking it off); 3 (smaller-from-larger: takes 5 from 8); 4
   (smaller-from-larger: takes 4 from 8).
   Given: `{"ask": "digit"}`, no givens; number options.
2. **Difficulty 2.** "Snow fell on this take-away and hid two of its digits. Each star is one hidden digit.
   Find them both and add them together. What do you get?"
   Picture: column — operator "-", operands "6*2" and "34*", result "278". Solution picture: 622 − 344 =
   278.
   Answer: 6 (12 − 4 = 8; then 12 − 1 − 4 = 7, so the tens digit is 2; 2 + 4). Options: 2, 4, 5, 6, 9.
   Trap: 5 (missed-carry: forgets the ten taken for the ones, 1 and 4); 9 (smaller-from-larger: writes 8
   − 2 and 7 − 4, 6 and 3); 4 (stopped-early: gives the hidden digit of the ones); 2 (stopped-early: gives the
   hidden digit of the tens).
   Given: `{"ask": "hidden-sum"}`, no givens; number options.
3. **Difficulty 3.** "Omar thinks of a digit. He writes it twice, side by side, to make a two-digit
   number. Then he adds the digit to this number, and adds it once more. He gets 91. What is his digit?"
   No picture. Hidden scene: column — operator "+", operands "AA", "A" and "A", result "91". Solution
   picture: 77 + 7 + 7 = 91, 2 carried.
   Answer: 7 (three times the digit ends in 1, so 21; 7 + 2 = 9 in the tens). Options: 1, 3, 7, 8, 9.
   Trap: 9 (missed-carry: takes the 9 of the tens, as if nothing were carried); 8 (missed-carry: carries 1
   of 21, not 2); 3 (half-checked: 3 + 3 + 3 makes the 9 of 91, and the 1 is not looked at); 1
   (half-checked: makes the ones end in 1 with one digit, not with three added).
   Given: `{"ask": "letter", "letter": "A"}`, no givens; number options.
4. **Difficulty 4.** "Three words are written in secret signs. Each sign is one letter. The same three
   words are listed in plain letters too, but in another order. What does the note say?"
   Picture: codes — `by` "letter", `shuffled` true; r red circle, b blue square, g green triangle, y yellow
   star, s red heart; table TOP rbg, SIT syr, POT gbr; strip ["srbg"]. Solution picture: the same table
   with `shuffled` left out.
   Answer: STOP (words 1 and 3 are each other backwards, so TOP and POT, and word 2 is SIT; it ends in
   the red circle, so the circle is T and word 1 is TOP). Options: POST, POTS, SPOT, STOP, TOPS.
   Trap: SPOT (half-checked: takes word 1 for POT and does not try it on SIT); TOPS (swapped-digits: puts
   the first sign last); POST (swapped-digits: has the four letters in another order); POTS (half-checked:
   reads word 1 as POT and puts the first sign last).
   Given: `{"ask": "decode"}`, no givens; text options.
5. **Difficulty 5.** "Each letter is one digit. The same letter is the same digit, and different letters
   are different digits. What number is ABC?"
   Picture: column — operator "+", operands "ABC", "AC" and "B", result "400". Solution picture: 362 + 32 +
   6 = 400, with 1 carried to the tens and 1 to the hundreds.
   Answer: 362 (a hundred goes over from the tens, so A = 3; then B and 3 with the carry make 10, so B is 7,
   6 or 5 for a carry of 0, 1 or 2; C + C + B makes 0, 10 or 20, and only B = 6, C = 2 does).
   Options: 326, 362, 367, 372, 462.
   Trap: 372 (missed-carry: takes 7 + 3 = 10 in the tens and leaves out the ten carried); 462 (missed-carry:
   leaves out the hundred carried and takes A for 4); 367 (half-checked: 7 + 7 + 6 ends in 0, the tens do
   not); 326 (swapped-digits: changes B and C round).
   Given: `{"ask": "number", "row": 0}`, no givens; number options.

## Mistakes
- missed-carry: leaves out a ten or a hundred carried or taken, or carries 1 where 2 go over.
- smaller-from-larger: takes the smaller digit from the larger in each column, whichever stands on top: 403 − 257 as 254.
- letter-two-ways: gives one letter two digits, or two letters the same digit.
- missed-case: leaves out a way to fill the boxes, or a way to read the note.
- half-checked: makes one column, or one word of a code, right and does not try the others.
- swapped-digits: finds the right digits or letters and writes them in another order.
- stopped-early: gives one hidden digit where the task asks what they add up to, or a letter where it asks the number.
- guessed-undecided: picks one of the digits that fit when the column does not decide.

## Ways
- ones-first: starts from the ones, writes small what goes over to the tens, then does the tens and the hundreds. The goal for every hidden digit.
- try: takes the two or three digits a letter can still be and checks every column. The goal for letters.
- mark-off: writes a digit or a letter found under every copy of its sign, and crosses it out for the others. Good for letters and codes.
- work-backwards: finds a hidden number by taking away or adding back. Good for a whole number.
- list-in-order: lists the ways to fill the boxes, or to cut a note into codes, the smallest first. The goal for how many ways.

## How to explain
Begin with the ones: nothing is carried into them. Say what they make, write the ones and put the ten,
small, above the tens. Then do the tens with that ten, and look again if a hundred goes over. When a
letter is found, write its digit under every copy of the letter. Then look at the front: how large can
the first digit be, so that the answer is not too large? If two or three digits are left, try each one in
every column. For a secret word, look for a sign that stands in two words, and see which letter the
words share there.

## Pictures
- column: "+" of two or three operands or "−" of two, up to three places, the result up to 1000. A cell is
  a digit, "_" a box, "*" a star, "?" the one digit asked, or a capital letter. At most six letters and
  hidden cells; three different letters at most. `masks` may draw a letter as a fruit, a different one for
  each. No `carries`, `partials` or `facts` in the statement: the carry is the step asked.
- codes: a table of three or four words of three or four letters by "letter", `shuffled`, and a strip of one
  or two words; or a `square` of 3 × 3 or 4 × 4 letters; or a table of digits with codes of one and two
  signs and a strip with no gaps. Words are short, real, kind and known to a child of eight. At most
  seven different signs, told apart by shape as well as by colour.
- 14 or 15 of the 21 tasks show a picture: a letter sum with two letters or more and every code always do.
  Without one go a story of a hidden number and one digit written twice; the hidden scene is the column.
- The solution's picture is the column filled in with its `carries`, or the key in its right order.
- No read-off question. The picture's words name every cell and sign, never a hidden digit or the note.

## Questions
- `digit` (column): the digit under the one "?"; no members, no givens; reads every row; the answer {number}; not proved when two digits fit.
- `letter` (column): the digit of a letter; member `{"letter": "A"}`; no givens; reads every row; refuses a "?"; two letters are never one digit, but a letter may be a digit the column shows; the answer {number}, or "It cannot be told" as the key where two digits or more fit, at most twice in the topic and never below difficulty 3.
- `number` (column): the whole number of one row; member `{"row": "result"}` or the operand's index from 0; no givens; reads every row, the asked one with a hidden cell or a letter; the answer {number}.
- `hidden-sum` (column): what the digits under every box and star add up to; no members, no givens; refuses letters and a "?"; the answer {number}, not proved when it can be two sums.
- `fillings` (column): in how many ways the boxes can be filled so that the sum holds; no members, no givens; the answer {number}, at most 10. Example: "_7" + "_8" = "_05" has 8.
- `decode` (codes): what the note says; no members, no givens; reads the key — words by letters, out of order or not, or a square — and the strip; the answer {text}, in capitals; not proved when the note reads in two ways.
- `readings` (codes): how many different numbers a note with no gaps can be read as; no members, no givens; reads the table and the strip; the answer {number}, at most 6.

## Not allowed
- a number above 1000, more than three numbers added, a product, or a row that starts with 0;
- a column of two places with one hidden digit, or a key of one sign for each digit or letter, read sign by sign: grade 2 has them;
- letters without the two rules in the statement: the same letter is the same digit, different letters are different digits;
- a column whose hidden digits decide nothing, unless "It cannot be told" is the key;
- counting ways to fill below difficulty 4, or the readings of a note below difficulty 3;
- AA + A with nothing more, and the famous word sums of puzzle books;
- a shape that stands for a whole number, or a digit made of sticks: shape-sums and matchsticks;
- an unkind or frightening word in a note, a real cipher's name, or a price on a receipt.
