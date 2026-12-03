---
id: ciphers
title: Secret codes
prerequisites: [shape-sums]
kinds: [codes, choices]
picture: 100
solver: codes
questions: [decode, encode, length, could-be, mend]
read_off: []
answer: both
limits: {asks:mend: {most: 0, until: 4}}
---

## Idea
Friends send each other notes in a secret code. A key says which shape stands
for which letter or digit: a circle is C, a triangle is A. The learner reads a
note with the key, picks the strip that writes a word, counts the shapes a word
takes, finds which word a note with one smudged shape could be, and mends a
note with one wrong shape. The olympiad steps are to look each shape up in the
key and not guess it by its look, to keep the letters in the order of the note,
and to see that a smudged shape leaves only some words open. Words are short,
three or four letters, in capitals. Shapes that stand for numbers in sums are
shape-sums; here a shape stands for a letter or a digit and nothing is added.

## The learner can
- find a shape in the key and read the letter or digit beside it;
- read a note shape by shape, from the left, and write the word;
- write a short word in the code, letter by letter;
- count the shapes a word takes when a letter's code has one, two or three shapes;
- find the words a note could be when one shape is smudged, and rule out the others;
- find the one wrong shape in a note by a code the key does not have.

## Harder
- a key of three shapes → of five → of six
- one shape for each letter → codes of two or three shapes
- read a note → write a word → count the shapes → a smudged shape → a wrong shape (difficulty 5)
- words of three letters → of four
- options far apart → options with the same letters in another order

## Examples
1. Difficulty 1. "Use the key. What does the note say?"
   Picture: codes — a key: a red circle is C, a green triangle is A, a blue
   square is T, a yellow star is P; the note: circle, triangle, square.
   Given: `{"ask": "decode"}`, givens none; text options.
   Answer: CAT. Options: CAT, TAC, ACT, CAP, PAT.
   Trap: TAC (wrong-order: read the note from the right); ACT (wrong-order: mixed
   the letters); CAP (wrong-part: took the star's letter for the square's); PAT
   (wrong-part: took the star's letter for the circle's).
2. Difficulty 2. "Each letter has its own code. How many shapes does the word SUN take?"
   Picture: codes — a key: S is one star, U is two circles, N is three
   triangles, O is two stars.
   Given: `{"ask": "length", "text": "SUN"}`, givens none; number options.
   Answer: 6. Options: 3, 4, 5, 6, 7.
   Trap: 3 (counted-items-not-values: counted the letters, not their shapes); 4
   (missed-case: left out the code of U); 5 and 7 (off-by-one).
3. Difficulty 3. "Which strip writes the word DOG?"
   Picture: codes — a key: a circle is D, a triangle is O, a square is G, a star
   is S; five picture options A to E, each a strip of shapes.
   Given: `{"ask": "encode", "text": "DOG"}`, givens none; picture options
   (`choices`), five codes scenes of a strip alone.
   Answer: C, circle, triangle, square. Options: A to E.
   Trap: A, square, triangle, circle (wrong-order: wrote the word from the end);
   B, circle, square, triangle (wrong-order); D, circle, triangle, star
   (wrong-part: took the star for G); E, circle, square (missed-case: left a
   letter out).
4. Difficulty 4. "One shape of the note is smudged. Which word could it be?"
   Picture: codes — a key: a circle is C, a triangle is A, a square is T, a star
   is O, a heart is D; the note: circle, a smudged shape, square.
   Given: `{"ask": "could-be"}`, givens none; text options.
   Answer: COT. Options: COT, TOC, DOT, COD, ACT.
   Trap: TOC (wrong-order: read from the right); DOT (wrong-part: took the heart
   for the circle); COD (wrong-part: took the heart for the square); ACT
   (wrong-order: put the letters of the key in its own order).
5. Difficulty 5. "One shape of the note is wrong. Which word was meant?"
   Picture: codes — a key of six letters, D, O, G, I, F and T, each a code of two shapes; the note
   of three codes, the middle one in no line of the key, one shape off the code
   of O.
   Given: `{"ask": "mend"}`, givens none; text options.
   Answer: DOG. Options: DOG, DIG, GOD, FOG, DOT.
   Trap: DIG (half-checked: took a code that needs both shapes changed); GOD
   (wrong-order); FOG (wrong-part: misread the first code); DOT (wrong-part:
   misread the last code).

## Mistakes
- wrong-order: writes the right letters in another order, or reads the note from the right.
- wrong-part: takes the letter of the next line of the key, or of a shape that looks alike.
- missed-case: leaves out a shape, a letter or a code.
- counted-items-not-values: counts the letters of a word where the question counts its shapes.
- off-by-one: counts one shape too many or too few.
- half-checked: mends the wrong code to a code of the key that needs both its shapes changed, not one.
- judged-by-look: guesses a shape's letter by its look, not by the key.

## Ways
- point: points at each shape of the note, finds it in the key, and says its letter. Good for every task.
- mark-off: writes each letter under its shape as it is found, from the left. Good for reading a note.
- try: puts each option into the code and checks it against the note. The goal for a smudged or a wrong shape.
- count-in-order: counts the shapes of each letter's code in turn and adds. Good for how many shapes.

## How to explain
Read a note like a word, from the left. Put your finger on the first shape,
find the same shape in the key, and write its letter under it. Then the next.
To write a word, find each letter in the key and draw its shapes. When a shape
is smudged, try each word: write it in the code and see if it matches every
shape you can see.

## Pictures
- codes draws the key and the note: `glyphs`, each symbol a shape of the
  palette's colours, a dot, a dash or a digit; `table`, the key, each `{value,
  code}`, a capital letter or a digit beside its shapes, at most six lines;
  `strip`, the note, its codes drawn with gaps between them, "?" for a smudged
  shape. A word of the note or the options is a short real English word of
  three or four letters, in capitals.
- choices draws the picture options of `encode`: five codes scenes of a strip
  alone, in the key's shapes.
- The alt names every shape of the key and of the note, and never what the
  note says. No question is read off.
- Never drawn: the word under the note, a line from a shape to the key. The
  solution picture draws the note with each letter under its shape.
- Every task shows its picture.

## Questions
- `decode` (codes): what the note says, a text in capitals, the codes looked up in the key one by one; question members none; givens none; reads the key and the note; a note that reads in two ways proves nothing; the answer {text}, so text options of words.
- `encode` (codes): which picture option, each a strip alone, writes the word `text` in the code; question members `text`; givens none; reads the key and every option; the answer {letter}.
- `length` (codes): how many shapes the code of the word `text` takes, or, with `of`, how many of one shape; question members `text`, `of`; givens none; reads the key; the answer {number}.
- `could-be` (codes): which of the options is one reading of a note with a smudged shape; question members none; givens none; reads the key and the note; exactly one option must be a reading; the answer {text}.
- `mend` (codes): the word the note says once its one code not in the key is mended to the one code of the key that differs from it in one shape; question members none; givens none; reads the key and the note; the answer {text}. Only at difficulty 5.

## Not allowed
- a word of more than four letters, a word a child of six does not know, or any unkind word — in the options too: a wrong option is a short word the child knows (TIP for TOP), or the note's own letters in another order, a word or not (POT or PTO for TOP, TAC for CAT); never a rare word such as AMP, nor a made-up one that is not the note's letters reordered, such as NOTS for POTS;
- two tasks of the topic told the same way: each task has its own story — a note found, a label on a box, a card for a friend, a sign on a door — and its own sentences, not a reference task's with the name and the word swapped; the keys vary too — shapes, arrows, digits, colours that tell two circles apart, pairs of shapes — and a key whose pairs are mirrors (circle, square and square, circle) serves one task of the pool, not two;
- words to a wrong option that a child of six does not say, such as "differs": say "needs two shapes changed";
- a key of more than six lines, or a code of more than three shapes;
- a note with no gaps between its codes, a code square or a grid that reads in another order;
- two options that are both readings of a smudged note;
- adding or taking away the shapes' values, which is another topic;
- a real secret code with a name, such as one of a film or a book.
