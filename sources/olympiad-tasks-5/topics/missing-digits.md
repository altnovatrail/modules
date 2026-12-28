---
id: missing-digits
title: Missing digits and letters
prerequisites: [digits, divisibility]
kinds: [column, codes]
picture: 70
solver: [column, codes, enumerate]
questions: [digit, letter, number, hidden-sum, fillings, decode, mend, only-number]
read_off: []
answer: both
limits: {"asks:fillings": {most: 0, until: 2}, "asks:mend": {most: 0, until: 1}, "asks:only-number": {most: 0, until: 2}}
told:
  - {says: "111 (is|taken|times)|3 × 37|37 × 3|11 × 101|101 (taken|times)", until: 2}
---

## Idea
Two numbers are multiplied, and digits of BOTH are hidden. Trying every pair is long work; taking the product apart is
short. In ★7 × 2★ = 1081 the ends speak first: 7 times the lower star ends in 1, so it is 3; and 1081 ÷ 23 = 47. A number
written with one digit three times is that digit times 111, and 111 = 3 × 37. So AB × 9 = CCC means that nine ABs are 3 × 37 ×
C: 37 must go into AB, and AB is 37 or 74. But 37 × 9 = 333 gives A and C one digit, so it is 74, and 74 × 9 = 666. The
same key opens other locks: ABAB is AB × 101, and AAAA is 11 × 101 × A. A product by a number of two digits is written with its
two rows, and a row that is known gives a short list of factors: 392 is 49 × 8, 56 × 7 or 98 × 4. The olympiad step is this
order: first what the last digits allow, then the number taken apart, and the front as a check. A division
is the same column read from below: what is shared is the answer times the divisor. Grade 4 multiplies by one digit
and finds it from the last digit and the front; here a second factor or a whole number is hidden. A number
told by a test of sharing alone is divisibility's, one told by the sum of its digits is digits', and a letter that is a whole
number is shape-sums'.

## The learner can
- find a digit in a product by a number of two digits, from its rows;
- find two hidden digits, one in each factor, by the last digit and by sharing the product;
- list the factors of a row, a number of two digits and one digit, and choose among them by the other row;
- use that CCC is C × 3 × 37 and that ABAB is AB × 101;
- drop a digit another letter has, and say why;
- find letters in a sum of two or three rows, from the ones, with a 2 carried;
- say what two letters make together when nobody can tell which is which;
- fill the holes of a division that leaves nothing over;
- read a code by a table or a square, mend its one wrong sign, and find a code of three or four digits from tries.

## Harder
- a "?" in a product by two digits, both rows shown (1) → stars in the rows too (2) → one row shown and the other nearly
  hidden (4) → no digit of the factors shown at all (5)
- one star in each factor, the product shown (3) → the product with a star as well (4)
- one digit written three times, told in words, by 37 or 3 (2) → AB × 9 = CCC (3) → AB × C = BBB (4) → ABAB, or AB × BA (5)
- a sum of letters, two rows (1 and 2) → three rows (3) → a difference with a letter in all the rows (4)
- a division by one digit, the middle digit told (2) → by two digits, three stars (3 and 4)
- in how many ways the stars can be filled (3 and 4); "It cannot be told" where two ways hold (3 and 4)
- a note by a table of words out of order (1 and 2), by a square (2), with one wrong sign to mend (3); a code from three
  tries (3), of four digits (4 and 5)
- a spread of the 21: 8 products with stars, 5 with letters, 3 sums or differences, 2 divisions, 3 codes
- stories: a receipt that got wet, a mouse at an exercise book, a scoreboard with dead lamps, a jigsaw of number tiles, a
  parcel label, a quilt with sewn digits, a note in a bottle, a pavement of chalk, a lock with a memory

## Examples
1. **Difficulty 1.** "A wet snail crossed this multiplication on a garden slate. One digit is gone, and a question mark
   stands for it. Which digit did the snail wipe out?"
   Picture: column — operator "×", operands "6?" and "27", partials "448" and "128", result "1728". Solution picture: the
   same with 64 on top.
   Answer: 4 (the first row is 7 times the top number and ends in 8; only 7 × 4 = 28 does; 64 × 7 = 448 and 64 × 2 = 128).
   Options: 2, 3, 4, 6, 9.
   Trap: 2 (stopped-early: gives the ten carried from 28); 3 (times-slip: takes 7 × 3 for 28); 6 (times-slip: takes 7 × 6
   for 48); 9 (half-checked: 2 × 9 ends in 8 like the second row, but 7 × 9 ends in 3).
   Given: `{"ask": "digit"}` (column), no givens; number options.
2. **Difficulty 2.** "Eight friends share a heap of shells equally, and none is left over. The number of shells has three
   digits, and the middle one is 7. Each friend gets a number of shells that has two digits and starts with 4. How
   many shells are in the heap?"
   No picture. Hidden scene: column — operator "×", operands "4*" and "8", result "*7*". Solution picture: 47 × 8 = 376.
   Answer: 376 (8 × 40 = 320 and 8 × 49 = 392; from 320 on in eights only 376 has a 7 in the middle). Options: 47, 326,
   376, 378, 472.
   Trap: 47 (stopped-early: gives the shells of one friend); 326 (missed-carry: leaves out the 5 tens of 7 × 8 = 56); 378
   (times-slip: takes 7 × 8 for 58); 472 (half-checked: has a 7 in the middle, but each friend gets 59).
   Given: `{"ask": "number", "row": "result"}` (column), no givens; number options.
3. **Difficulty 3.** "Each star in this multiplication hides one digit. The two digits may be alike or different. What is the
   whole number on top?"
   Picture: column — operator "×", operands "*2" and "2*", result "1134". Solution picture: 42 × 27 = 1134.
   Answer: 42 (2 times the lower star ends in 4, so it is 2 or 7; 1134 cannot be shared equally by 22; 1134 ÷ 27 = 42). Options:
   4, 27, 32, 42, 52.
   Trap: 4 (stopped-early: gives the hidden digit alone); 27 (stopped-early: gives the lower number); 32 (times-slip: takes 27 ×
   3 for 108); 52 (half-checked: 52 × 22 = 1144 starts with 11 and ends in 4, and the tens are wrong).
   Given: `{"ask": "number", "row": 0}` (column), no givens; number options.
4. **Difficulty 4.** "Each letter is one digit. The same letter is always the same digit, and different letters are different
   digits. What number is AB?"
   Picture: column — operator "×", operands "AB" and "C", result "BBB". Solution picture: 74 × 6 = 444.
   Answer: 74 (BBB is B × 111, and 111 is 3 × 37; C is too small to hold the 37, so 37 goes into AB; AB is 37 or 74; 777 is 21
   times 37, and 21 is no digit; 444 is 6 times 74). Options: 37, 74, 75, 84, 444.
   Trap: 37 (letter-two-ways: 37 × 9 is 333, but B would be 7 on top and 3 below); 75 (half-checked: 75 × 7 = 525, right at
   both ends and not in the middle); 84 (half-checked: 84 × 6 = 504, only the last digit is right); 444 (stopped-early:
   gives the number under the line).
   Given: `{"ask": "number", "row": 0}` (column), no givens; number options.
5. **Difficulty 5.** "Two numbers are multiplied, and stars hide most of the digits. Hidden digits may be alike or different. No
   number starts with 0. What is the number in the bottom row?"
   Picture: column — operator "×", operands "**" and "**", partials "504" and "*9*", result "****". Solution picture: 56 × 79 =
   4424 with the rows 504 and 392.
   Answer: 4424 (504 is a number of two digits times one digit: 84 × 6, 72 × 7, 63 × 8 or 56 × 9; one digit times 84, 72 or 63
   never gives three digits with a 9 in the middle; 56 × 7 = 392 does; 56 × 79 = 4424). Options: 3424, 4424, 4484, 4914,
   6384.
   Trap: 3424 (missed-carry: leaves out the thousand carried from 5 + 9); 4484 (times-slip: takes 7 × 6 for 48, so the second
   row is 398); 4914 (half-checked: 63 × 78 has the row 504, but its other row is 441); 6384 (half-checked: 84 × 76 has the row
   504, but its other row is 588).
   Given: `{"ask": "number", "row": "result"}` (column), no givens; number options.

## Mistakes
- half-checked: makes the last digit or one row right and does not look at the front, the middle or the other row; in a code, looks at some of the signs only.
- times-slip: takes the table fact next to the right one: 7 × 6 for 48.
- missed-carry: leaves out what is carried in a product or a sum of the rows, or carries 1 where 2 go over.
- letter-two-ways: gives two letters the same digit, or one letter two digits.
- stopped-early: gives one hidden digit, a digit carried or another row where a whole number is asked, or a word cut short.
- guessed-undecided: picks one of two fillings that both hold, instead of saying that it cannot be told.
- swapped-digits: in a code, reads a sign as the letter beside the right one in the table, or puts two letters in each other's place.
- smaller-from-larger: takes the smaller digit from the larger in each column of a difference or a division.

## Ways
- last-digit-first: asks which digits give the last digit of the product, and writes them all down. The goal where the ones of both factors can be worked on.
- factor-tree: takes the number apart: 111 into 3 and 37, a row into a number of two digits and one digit, and looks which part fits where. The goal of the topic.
- ones-first: works a column from the ones and writes what is carried small. The goal for sums with letters.
- list-in-order: lists the pairs of factors, or the ways to fill the stars, the smallest first. The goal for a row that is known and for how many ways.
- work-backwards: finds the hidden factor by sharing the product, or what was shared by multiplying the answer. Good when one of the numbers is whole.
- try: does the whole sum with each candidate still left. Good for the last two or three.

## How to explain
Do not try every pair. Ask first what is known whole: the product, one row, or a number made of one digit. A
known number can be taken apart, and there are only a few ways. Three equal digits always hide the same two factors, so
look for them. Then use the last digits: which digits give that ending? Write them all down, there may be two. Put
each into the column and look at the front and at the other row. With letters, check at the end that no two
letters have the same digit, and that a letter means the same wherever it stands.

## Pictures
- column: "×" of a number of two or three places by one of one or two, with its two `partials` where a row is part of the
  puzzle; "+" of two or three rows and "−" of two, up to four places. A cell is a digit, "*" a star, "_" a box, "?" the one
  digit asked, or a capital letter. No row above four digits, so that all is large on a phone; the picture takes nine columns
  at most. At most four different letters. `masks` may draw a letter as a thing. No `carries` in a statement: the carry is the
  step, and the solver refuses them. "÷" stands on one line, "8★4 ÷ 12 = 7★", its three numbers of eight cells
  together at most, with the work written below or without it.
- codes: a `table` of three or four words of three to five letters by "letter", `shuffled`; a table of digits by code; or a
  `square` of three rows and three columns; with a `strip` of one word. At most seven signs, told apart by shape and by colour;
  short, kind words. The wrong words of a code are half-checked, swapped-digits and stopped-early, each at most twice. Four words stand two in a row and are large; three stand in one row and come out small, so take
  four, or three of three letters. A table of digits by code has three entries or six: four or five stand in one row and come out small. A `shuffled` table is listed out of the order of the alphabet.
- 18 of the 26 tasks show a picture: every product with stars, every sum and every code in signs. The others are told in
  words: a digit written three times, a sharing with a hidden digit, tries at a lock; the hidden scene is the column.
- The solution's picture is the column filled in with its rows, or the table of words in its right order.
- No read-off question. The words of the picture name each cell and sign, never a hidden digit or the note.

## Questions
- `digit` (column): the digit under the one "?"; no members, no givens; reads every row, the partials too; the answer {number}; not proved where two digits fit.
- `letter` (column): the digit of a letter; member `{"letter": "A"}`; no givens; reads every row; the answer {number}, or "It cannot be told" as the key where two digits fit, at most twice in the topic. Two letters are never one digit, but a letter may be a digit the column shows: the statement says so where it matters.
- `number` (column): the whole number of one row; member `{"row": "result"}` or the operand's index from 0; no givens; the row asked has a hidden cell or a letter; the answer {number}. A partial cannot be asked.
- `hidden-sum` (column): what the digits under every star and box add up to, those of the partials too; no members, no givens; refuses a "?", and letters without `of`; the answer {number}.
- `hidden-sum` with letters (column): with the member `{"of": ["A", "B"]}`, one to six different letters of the scene, what the digits of these letters add up to, each letter once; stars and boxes may stand beside them and are not added; the answer {number}, proved when every filling gives the same sum though the letters may change places; refused for a letter no row holds or one named twice, and beside a "?". Example: AB + BA = CDC with `of` A and B gives 11: C is 1 and D is 2, though A may be any digit from 3 to 8.
- `fillings` (column): in how many ways the hidden cells can be filled; no members, no givens; the answer {number}, at most 8; refused when nothing fits.
- The operator "÷" (column): a division written out that leaves nothing over: `operands` the number shared, two to six cells, and the divisor, one or two; `result` the answer, one to four cells and no more than the number shared; `partials`, if drawn, the products taken away, one for each digit of the answer from its FIRST; and beside them always `rests`, one fewer: what is left after each taking away, with the next digit brought down. Cells hide as in the other operators, and `digit`, `letter`, `number` — `row` 0 the number shared, 1 the divisor —, `hidden-sum` and `fillings` read them, a filling holding when the answer times the divisor is the number shared and every row is what the division gives. Of 864 ÷ 12 = 72 the partials are 84 and 24 and the one rest 24; the 0 at the end is not drawn. Where partials are drawn, a 0 in the answer is refused, and so is a scene in which any filling gives the answer a 0: show more cells then. Example: "8*4" ÷ "12" = "7*" gives 864 for `number`, row 0, with `partials` "84", "2*" and `rests` "*4" too. A sharing told in words may have the product for its hidden scene.
- `decode` (codes): what the note says; no members, no givens; reads the key and the strip; the answer {text}, in capitals; not proved when it reads in two ways.
- `mend` (codes): the note with one sign wrong, read once it is mended; no members, no givens; reads a table or a square of codes and a strip with gaps, just one of whose codes is not in the key; the answer {text}; not proved when two codes of the key differ from it in one sign.
- `only-number` (enumerate): the one number that keeps every clue; here only a code found from tries, with the clue below; givens `{"places": 3 or 4, "keep": [{"different": true}, two to four tries]}`; reads no scene, and its solution has no picture; the answer {number}.
- The clue `tried` of `keep` (enumerate), a try at a code: `{"tried": {"number": "986", "placed": 0, "moved": 2}}`: `number` a text of `places` digits, all different, the first not 0; `placed` how many of them stand in the hidden number at the same place, `moved` how many more stand in it at another place, each from 0, together at most `places`, `placed` less than `places`; refused with all but one placed and that one moved, for no code does it. Asked with `places` and beside `{"different": true}`, of three or four places. Example: places 3, different, and the tries 245 with 0 and 0, 986 with 0 and 2, 643 with 2 and 0 give 693. The number never starts with 0, and the statement says so.
- A row of two cells or more never starts with 0, and the solver holds to it; where it decides, the statement says so. That hidden digits may be alike the solver takes for granted, the statement says it.
- Two factors with a star each may hold in two ways, as ★1 × ★4 = 1134 does, 21 × 54 and 81 × 14: run the solver, and show one digit more, or ask how many ways.

## Not allowed
- a product by one digit with one digit hidden, a sum with one star, a code of three-letter words alone: grade 4's and grade 3's;
- letters without the two rules in the statement: the same letter is the same digit, different letters are different digits;
- a hole in ONE number with a test of sharing as the only clue: divisibility; a number told by the sum or the product of its digits: digits;
- the key 3 × 37 or 11 × 101 told in the statement above difficulty 2;
- a puzzle that only trying a hundred pairs can end: a known row, a known product or equal digits must give a short list;
- a product above 9999, more than two factors, a factor of three digits by three;
- the famous word sums, the number that is four times itself read from its end, a word that is unkind;
- a division with something left over; the sign "r"; two rows of partials with a 0 in the lower factor;
- `fillings` and a code from tries below difficulty 3, `mend` at difficulty 1, or "It cannot be told" as a wrong option that is in truth right;
- a real bank card, telephone or door code: a toy safe, a treasure box or a diary will do.
