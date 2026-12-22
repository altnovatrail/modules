---
id: missing-digits
title: Missing digits and letter sums
prerequisites: [number-puzzles, shape-sums]
kinds: [column, codes]
picture: 70
solver: [column, codes]
questions: [digit, letter, number, hidden-sum, fillings, decode, could-be, readings, mend, length]
read_off: []
answer: both
limits: {asks:fillings: {most: 0, until: 4}, asks:mend: {most: 0, until: 3}, asks:readings: {most: 0, until: 2}}
---

## Idea
A sum or a difference is written in columns, the ones under the ones, and some
of its digits are hidden: an empty box, a star, a question mark, or a letter or
a fruit that stands for a digit. The learner finds a hidden digit, a whole
hidden number, the digits a letter stands for, what the hidden digits add up
to, or how many ways the boxes can be filled. Beside the column puzzles stand
secret codes, where a shape stands for a digit or a letter: the learner reads a
note, finds what a note with a smudged shape could say, mends a wrong shape,
and counts the shapes a code takes. The olympiad steps are starting from the
ones column, seeing when a ten was carried or taken, using that a number never
starts with 0, that the same letter is the same digit and different letters
are different digits, and trying the few digits that are left. Numbers stay
within 100.

## The learner can
- find a hidden digit in the ones column by counting on or back: ? + 4 ends
  in 1, so ? is 7 and a ten is carried;
- find a hidden digit in the tens column once the carry is known;
- find a whole number that was added or taken away, by taking away or adding
  back: 27 and a number make 63, so the number is 63 − 27;
- read letters and fruits as digits: the same letter is the same digit
  everywhere, different letters are different digits;
- use the start of a number: a two-digit number never starts with 0, and a sum
  of two numbers under 10 starts with 1 when it reaches ten or more;
- try the few digits left and check every column;
- add up the hidden digits once each is found, and count the ways to fill the
  boxes by listing them in order;
- read a note in a code of shapes, digit by digit or letter by letter, from the
  left;
- find which words or numbers a note with a smudged shape could be, and mend a
  code that is not in the key to the one code of the key it is one shape from.

## Harder
- one hidden digit in the ones → in the tens, after a carry → two hidden digits
  → a whole hidden number
- a sum → a difference that takes a ten from the tens
- digits hidden by boxes → by stars → by letters or fruits, the same letter
  the same digit
- the digit asked → a whole number asked → what the hidden digits add up to →
  how many ways the boxes can be filled (difficulty 5)
- two numbers added → three numbers alike added (A + A + A)
- read a note → count the shapes a code takes → a smudged shape → how many
  readings a smudged note has → a wrong shape to mend (difficulty 4 and 5)
- codes of one shape → of two or three shapes; digits → short words
- a picture → the same column told in words

## Examples
1. **Difficulty 1.** "Each shape stands for a digit. What number does the
   note say?"
   Picture: codes — a key: a red circle is 3, a green triangle is 8, a blue
   square is 5, a yellow star is 0, a pink heart is 6; the note: triangle,
   circle.
   Answer: 83. Options: 11, 38, 83, 86, 88.
   Trap: 38 (wrong-order: read the note from the right); 86 (wrong-part: took
   the heart's digit for the circle's); 11 (wrong-operation: added the two
   digits).
   Given: `{"ask": "decode"}`, no givens; text options "83", "38", …, written
   as the note reads.
2. **Difficulty 2.** "Which digit goes in place of the question mark?"
   Picture: column — operator "−", operands "6?" and 24, result 41.
   Answer: 5. Options: 1, 3, 5, 6, 7.
   Trap: 3 (wrong-operation: took 1 from 4 where the digit is 4 and 1 more);
   1 (number-from-text: copied the ones digit of the answer).
   Given: `{"ask": "digit"}`, no givens; number options.
3. **Difficulty 3.** "Kai adds 27 and a number. He gets 63. What is the
   number?"
   Picture: none: the statement gives every fact; hidden scene column —
   operator "+", operands 27 and "__", result 63. Solution picture: 27 + 36 =
   63, the carried ten written small over the tens.
   Answer: 36. Options: 34, 36, 44, 46, 90.
   Trap: 44 (missed-carry: took the smaller digit from the larger in each
   column and took no ten from the tens); 90 (wrong-operation: added 27 and 63).
   Given: `{"ask": "number", "row": 1}`, no givens; number options.
4. **Difficulty 4.** "Each fruit stands for a digit. The same fruit is the
   same digit. Different fruits are different digits. Which digit is the
   apple?"
   Picture: column — operator "+", operands "A", "A" and "A", result "BA",
   `masks` A an apple, B cherries: three apples add up to cherries and an
   apple. Facts: 5 + 5 + 5 = 15.
   Answer: 5. Options: 0, 1, 3, 5, 9.
   Trap: 0 (leading-zero: three zeros make 0, and the answer would start with
   0); 1 (answered-other-question: gave the cherries' digit).
   Given: `{"ask": "letter", "letter": "A"}`, no givens; number options.
5. **Difficulty 5.** "Each letter stands for a digit. The same letter is the
   same digit, and different letters are different digits. What number is AB?"
   Picture: column — operator "+", operands "AB" and "B", result "2A". Facts:
   21 + 1 = 22.
   Answer: 21. Options: 11, 12, 20, 21, 22.
   Trap: 12 (swapped-digits: wrote B in the tens); 22 (answered-other-question:
   gave the answer of the sum); 11 (ignored-condition: made A and B the same
   digit).
   Given: `{"ask": "number", "row": 0}`, no givens; number options.

## Mistakes
- missed-carry: leaves out a ten carried into the tens, or one taken from them: takes the smaller digit from the larger in each column, as 63 − 27 = 44.
- swapped-digits: writes the tens digit in the ones place, or the other way round: 12 for 21.
- leading-zero: lets a number of two digits or more start with 0, as 0 for a letter that begins the answer.
- wrong-operation: adds where the column takes away, or takes away where it adds.
- number-from-text: answers with a digit or a number the column or the note already shows.
- answered-other-question: gives another letter's digit, the whole answer of the sum, or a digit where a number is asked.
- ignored-condition: gives two letters the same digit, or one letter two digits.
- half-checked: makes the ones column right and not the tens, or the other way round.
- missed-case: leaves out a way to fill the boxes, or a reading of a smudged note.
- double-count: counts the same filling or reading twice.
- wrong-order: writes the right digits or letters of a note in another order, or reads it from the right.
- wrong-part: takes the digit or letter of the next line of the key, or of a shape that looks alike.
- counted-items-not-values: counts the letters or digits of a code where the question counts its shapes.
- guessed-undecided: picks one of two readings of a smudged note when both fit.

## Ways
- ones-first: starts from the ones column, finds what it carries or takes, then goes to the tens. The goal for every hidden digit.
- work-backwards: finds a number added by taking away, or a number taken away by adding back. Good for a whole hidden number.
- try: tries each digit still possible for a letter or a box and checks every column. The goal for letters and for the last few digits.
- list-in-order: lists the fillings or readings in order, the smallest digit first, so none is missed or doubled. The goal for how many ways.
- point: points at each shape of a note, finds it in the key and says its digit or letter. Good for every code.
- mark-off: writes each digit or letter under its shape as it is found, or crosses out the words a smudged note rules out. Good for notes.

## How to explain
Start with the ones column, on the right. Say what the ones add up to, and
whether it makes ten or more; if it does, a ten goes over to the tens column.
Then do the tens. A letter is a digit in disguise: write the digit under every
copy of the letter as soon as you know it. If you are stuck, try: a number
never starts with 0, and different letters are different digits, so only a few
digits are left. To read a code, find each shape in the key, from the left, and
write its digit or letter under it.

## Pictures
- column draws every column puzzle: `operator` "+" (two or three operands) or
  "−" (two); each operand of one or two cells, the result of up to two cells,
  or three for 100; a cell is a digit, "_" an empty box, "*" a star, "?" the
  one digit asked, or a capital letter. `masks` may draw a letter as a fruit or
  a shape, a different thing for each letter (an apple for A, cherries for B).
  A scene holds at most six letters and hidden cells together. `facts` may give
  every row in digits so the kind's check proves it; the solver never reads
  them. Never `carries` in the statement picture: the carry is the step asked.
- codes draws a key and a note: `glyphs`, shapes of the palette's colours,
  arrows or dots; `table`, the key, each `{value, code}`, a digit or a capital
  letter beside its code of one to three glyphs, at most eight lines; `strip`,
  the note, its codes with gaps, "?" for a smudged glyph. A note is a number of
  one or two digits, or a short real English word of three to five letters, in
  capitals. picture-kit holds no grade-2 scenes of codes yet: keys of digits,
  codes of two shapes, words of five letters.
- About three tasks in ten go without a picture: a story of a number added or
  taken away, told in words ("Kai adds 27 and a number. He gets 63."), whose
  hidden scene is the column with the unknown row in boxes; a letter sum is
  always drawn, and so is a code.
- Read-off: the topic has no read-off question. The alt names every cell of
  the column and every shape of the key and the note, never a hidden digit or
  what the note says.
- The solution picture draws the column with every hidden digit written in and
  the carried ten small over the tens, or the note with each digit or letter
  under its shape.

## Questions
- `digit` (column, to build): the digit of the one "?" cell, the same in every filling that makes the sum or the difference hold; question `{"ask": "digit"}`; givens none; reads `operator`, `operands` and `result` (never `facts`): a digit cell gives its digit, "_" and "*" are each any digit 0 to 9 on their own, a letter is one digit wherever it stands and different letters are different digits (a letter may equal a digit shown elsewhere), "?" is a digit 0 to 9, and a row of two cells or more never starts with 0; "+" holds when the operands add up to the result, "−" when the first less the second is the result; refuses no "?" or two, `partials`, `carries`, the operator "×", and more than six letters and hidden cells together; the answer {number}, not proved when fillings give "?" two digits, no answer when none holds.
- `letter` (column, to build): the digit the letter `letter` stands for, the same in every filling; question `{"ask": "letter", "letter": "A"}`; givens none; reads as `digit` does; refuses a letter no row holds, and a "?" in the scene; the answer {number}.
- `number` (column, to build): the whole number of one row, the same in every filling; question `{"ask": "number", "row": "result"}` or `"row": 0` to 3 for an operand, the top one 0; givens none; reads as `digit` does; the asked row holds at least one hidden cell or letter, and no row holds "?"; the answer {number}.
- `hidden-sum` (column, to build): what the digits of every "_" and "*" cell add up to, each cell once, the same in every filling; question `{"ask": "hidden-sum"}`; givens none; reads as `digit` does; refuses a scene with no "_" or "*", a "?" or a letter; the answer {number}, not proved when fillings give two sums.
- `fillings` (column, to build): how many fillings make the sum or the difference hold, two fillings different where any cell or letter differs; question `{"ask": "fillings"}`; givens none; reads as `digit` does; refuses a "?" in the scene and a scene that no filling makes hold; the answer {number}. Only at difficulty 5.
- `decode` (codes): what the note says, its codes looked up in the key one by one, a text; question `{"ask": "decode"}`; givens none; reads the key and the note; a note that reads two ways proves nothing; the answer {text}, so text options, digits or capitals as the note reads.
- `could-be` (codes): which option is one reading of a note with a smudged glyph; question `{"ask": "could-be"}`; givens none; reads the key, the note and the options; exactly one option must be a reading; the answer {text}.
- `readings` (codes): how many different texts a note with a smudged glyph can be; question `{"ask": "readings"}`; givens none; reads the key and the note; the answer {number}.
- `mend` (codes): the text the note says once its one code not in the key is mended to the one code of the key that differs from it in one glyph; question `{"ask": "mend"}`; givens none; reads a note with gaps and no smudge; the answer {text}. Only at difficulty 4 and 5.
- `length` (codes): how many glyphs the code of `text` takes, or with `of` how many of one glyph; question `{"ask": "length", "text": "47"}`; givens none; reads the key; the answer {number}.
- Every question reads a scene: a task with no picture keeps a hidden one.

## Not allowed
- a number above 100 anywhere, in a row, a note or an option;
- the operator ×, a product, or more than three numbers added;
- more than six letters and hidden cells in one column, or a column whose hidden digits have two answers to the question asked;
- a number of two digits that starts with 0, or a letter that begins a row standing for 0;
- the same letter for two digits, or two letters for one digit, in a key or in the facts;
- counting the ways to fill a column below difficulty 5, mending a note below difficulty 4, or counting a note's readings below difficulty 3;
- a key of more than eight lines, a code of more than three shapes, a note of more than five codes, or a word of more than five letters;
- a word a child of seven does not know, or any unkind word, in a note or an option;
- shapes that stand for numbers in sums with no columns: that is the topic shape-sums;
- a real secret code with a name, such as one of a film or a book.
