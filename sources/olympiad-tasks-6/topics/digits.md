---
id: digits
title: Digits and their weight
prerequisites: []
types: [digits-with-weights, weight-of-place, carry-in-front, block-as-one-letter, digits-keep-remainder-nine]
kinds: [column]
picture: 15
solver: [column, enumerate]
questions: [number, hidden-sum, best-of-places, rest-of, which-digit]
read_off: []
answer: number
---

## Idea
A digit is worth what its place says, and it may stand in several places at once. A good solver asks of each digit, or of a
whole block of digits, how much it gives to the total; and asks too what does not depend on the places at all. Grade 5 wrote
one number as tens and ones and compared it with the sum of its digits or with the turned number; that is known here.

`digits-with-weights`: a story adds a number and its own digits, or what is left of it when digits are struck out. Each digit
then counts several times with different weights. A number AB and both its digits make 37: A counts 10 and once more, B counts
twice, so 11 × A + 2 × B = 37. Begin with the heaviest weight: one eleven leaves 26, too much for two Bs, two leave 15, which is odd, and
three leave 4, so B is 2 and the number is 32. The sign of the step: the total is told and the digits are asked. Where the digits are told
and the best total is asked, it is `weight-of-place`.

`weight-of-place`: cards are to be laid on places, and the places go into the total with weights that one has to count first. In a
row of three cards read as two numbers, the first two and the last two, the places weigh 10, 11 and 1: the middle one is the
heaviest, for it is the ones of one number and the tens of the other. The largest card goes there. It is no task of the type where the
heaviest place is seen at once, as the first place of one number.

`carry-in-front`: in a sum of letters a new place in front comes from a carry alone. Two numbers of two digits never make 200, so
the sum begins with 1. From this 1 the carries are compared column by column: AB + A = BCC gives B = 1, then only 9 tens and a carry
make 10, so A is 9 and C is 0. The key stands in front; where the last column alone starts the search, it is a task of grade 5.

`block-as-one-letter`: digits that stand together and move together are one number. A number begins with 1, and the 1 goes from
the front to the end: with x for the three digits behind it, the number was 1000 + x and is 10 × x + 1. Nobody has to find
the digits one by one. In `digits-with-weights` each digit has a weight of its own; here they are never parted.

`digits-keep-remainder-nine`: a number and the sum of its digits leave the same rest when they are shared by nine, for 10, 100
and 1000 each leave 1. So the cards 2 and 3 leave 5 whether they lie as 23 or as 32, and the rest of a sum of hidden numbers is known from their
cards. It is this step when the order of the digits is hidden and a digit of the result, or a card, is asked. Its twin `digits-change-places`, of the topic
invariants, follows a number from move to move and asks what can never come; here nothing moves, and the rest gives a digit.

## The learner can
- say how often, and with which weight, each digit of a number goes into a told total;
- find the digits from a sum such as 11 × A + 2 × B, the heaviest weight first, and use even and odd;
- count the weight of each place of a row that is read more than once, and lay the cards by it;
- see why a sum of two numbers that is one digit longer begins with 1, and of three with 1 or 2;
- go from the front digit through the carries to the other letters;
- call a block of digits one letter, and say what the number is before and after the block moves;
- find the rest by nine of a number from its digits, whatever their order;
- find a hidden digit or a lost card from the rest by nine.

## Harder
- `digits-with-weights`: a number of two digits and its digits (1) → a year on a ship's bell, where the ship is 3 years older than the sum of its digits; a
  number struck out from its end, all that is left each time added (2) → three digits and their sum; a number and twice the number turned
  round, 12 × A + 21 × B (3) → two numbers that share a digit (4)
- `weight-of-place`: three cards read as two numbers, the middle one twice (1) → a row of four, its first two and its last three; read two by two, its smallest sum
  (2) → a row read from both ends, where the outer places win (3) → a number taken away from another that shares its cards; a 0 among the cards, which may not
  stand in front (4)
- `carry-in-front`: two letters in front of a round sum (1) → a number added to itself (2) → a front letter that stands in
  the other number too (3) → three numbers, where the front may be 1 or 2; a difference read as a sum (4) → five letters, two carries to
  compare (5)
- `block-as-one-letter`: the front digit goes to the end, so much more (1) → the last digit goes to the front, so much less (2) → a digit written in
  front and the same digit behind, the two new numbers compared; the last two digits struck out and what is left added (3) → twice as large and a little more (4) → two
  blocks of two digits change places, twice as large and a little more (5)
- `digits-keep-remainder-nine`: one of the cards 1 to 9 is lost (2) → two numbers of the same cards taken from each other, one digit smudged
  (2 and 3) → all the numbers from 1 to 50 written in one row (3) → a product with a smudged digit (4) → several rows of the same cards added (5)
- From difficulty 3 on ask, where the story allows it, for what the five options cannot be put into at once: a sum of letters, an age, one digit.
- stories: a locker, a bib, a toy printer, a torn ticket, a typing robot, a ship's bell, a smudged receipt, a code wheel, a shelf of
  jars with digits, a counter at a gate, magnets on a fridge, a stamp with loose digits

## Examples
1. **Difficulty 1, `digits-with-weights`.** "The number on Leo's locker has two digits. Leo adds three numbers: the number itself, its
   first digit and its second digit. He gets 60. What is the number on the locker?"
   No picture. Hidden scene: column — operator +, operands "AB", "A", "B", result "60". Solution picture: the same column with 48, 4 and 8.
   Answer: 48 (the first digit counts 11 times, the second twice; 11 × 4 = 44 leaves 16 = 2 × 8; 5 × 11 leaves 5, which is odd, and 3 × 11 leaves 27,
   too much for two ones). Options: 44, 48, 54, 55, 62.
   Trap: 44 (stopped-early: gives what the 4 is worth in both its places); 54 (digit-for-value: takes the digits of 60 away, not those of the
   number); 55 (place-counted-once: counts the first digit as tens alone, 10 × 5 + 5 + 5); 62 (missed-carry: 62 + 6 + 2 ends in 0, but it is
   70).
   Given: `{"ask": "number", "row": 0}` (column), no givens; number options.
2. **Difficulty 2, `weight-of-place`.** "Four digit cards, 2, 5, 7 and 9, are laid in a row in any order. A toy printer reads the first two
   cards as one number. Then it reads the last three cards as another number, so one card is read twice. It adds the two numbers. What is the largest sum it can get?"
   No picture and no scene: the givens hold the cards and how they are read. Solution picture: column — 79 + 952 = 1031.
   Answer: 1031 (the places weigh 10, 101, 10 and 1; the 9 goes to the second place, the 2 to the end: 909 + 50 + 70 + 2). Options: 849, 952, 1004, 1021, 1031.
   Trap: 849 (place-counted-once: lays 9, 7, 5, 2, as if the first place were the heaviest: 97 + 752); 952 (stopped-early: gives the larger of the two
   numbers); 1004 (place-counted-once: makes the last three cards as large as it can, and only the 2 is left for the front: 29 + 975); 1021 (missed-carry:
   loses a ten in the sum).
   Given: `{"ask": "best-of-places", "which": "most"}` (enumerate), givens `{"digits": [2, 5, 7, 9], "numbers": [[1, 2], [2, 3, 4]]}`; number
   options.
3. **Difficulty 3, `carry-in-front`.** "In this sum each letter stands for one digit. The same letter is always the same digit, and different
   letters are different digits. No number begins with 0. Which number does ABB stand for?"
   Picture: column — operator +, operands "ABB", "CBB", result "CCCD". Solution picture: the same column in digits, with its carries.
   Answer: 955 (two numbers below 1000 make less than 2000, so C is 1; A + 1 and perhaps a carry are 11, so A is 9 and a carry comes from
   the tens; B + B and a carry end in 1 and pass ten, so B is 5; 955 + 155 = 1110). Options: 155, 900, 950, 955, 1110.
   Trap: 155 (stopped-early: gives CBB); 900 (letter-two-ways: 900 + 100 = 1000, where C is 1 and 0); 950 (letter-two-ways: 950 +
   160 = 1110, where B is 5 and 0 and 6); 1110 (stopped-early: gives the sum CCCD).
   Given: `{"ask": "number", "row": 0}` (column), no givens; number options.
4. **Difficulty 4, `block-as-one-letter`.** "A number has five digits, and the first is 3. Kim rubs out this 3 and writes it at the other end of
   the number. The new number is twice the old one and 11 more. What was the old number?"
   No picture. Hidden scene: column — operator +, operands "3ABCD" twice and "11", result "ABCD3". Solution picture: the same column in digits.
   Answer: 37501 (x for the four digits behind the 3: the old number is 30 000 + x, the new one 10 × x + 3; twice the old one and 11 more is
   60 011 + 2 × x, so 8 × x = 60 008 and x = 7501). Options: 3751, 7501, 33751, 37501, 75013.
   Trap: 3751 (digit-for-value: gives the 3 the worth of 3000, which makes a number of four digits); 7501 (stopped-early: gives the block without the 3); 33751
   (place-counted-once: counts the 3 in front once, not twice, 8 × x = 30 008); 75013 (stopped-early: gives the number after the move).
   Given: `{"ask": "number", "row": 0}` (column), no givens; number options. Equal digits give no other number: 8 × x = 60 008 has one answer.
5. **Difficulty 5, `digits-keep-remainder-nine`.** "Four friends each have the same five cards: 1, 3, 4, 6 and 8. Each friend lays them in a row, and all
   four rows are different. They add their four numbers and get 219★29. The star hides one digit. Which digit is it?"
   No picture and no scene. Solution picture: column — 18643 + 46318 + 68134 + 86134 = 219229.
   Answer: 2 (the cards add up to 22, so each number leaves 4 by nine; four of them leave 16, that is 7; the digits in sight add up to 23 and leave 5, so the
   star adds 2). Options: 2, 4, 5, 7, 8.
   Trap: 4 (order-changes-rest: thinks the cards tell nothing in another order, and makes nine go into the sum); 5 (stopped-early: gives what the digits in
   sight leave); 7 (stopped-early: gives what the sum leaves); 8 (place-counted-once: counts the cards for one friend, not for four).
   Given: `{"ask": "which-digit"}` (enumerate), givens `{"number": "219?29", "keep": [{"leaves": {"by": 9, "left": 7}}]}`; number options.

## Mistakes
- stopped-early: gives one part of the sum, the block without its front digit, the other number of a column, or a rest on the way.
- place-counted-once: counts a digit, a place or a block once where it goes into several numbers of the sum.
- digit-for-value: adds the digits where their worth is asked, gives a digit the worth of another place, or takes the digits of the total for those of the number.
- missed-carry: leaves out a ten of a column, or the carry that makes the front digit.
- letter-two-ways: gives one letter two digits, or two letters the same one.
- block-as-double: takes a block that moves, or is written again, for the same number added, and forgets what its new place makes of it.
- leading-zero: begins a number with the card 0 to make it small, or gives the front letter a 0.
- order-changes-rest: thinks that the rest by nine changes when the digits change places.

## Ways
- add-the-worth: writes what each digit is worth in all its places, puts the same digits together, and begins with the heaviest. The topic's own way.
- name-the-block: calls the digits that stay together x, and writes the number before and after the move. The goal for blocks.
- first-place-first: asks what the front digit of a sum can be, or which card belongs in the heaviest place, and goes on from there.
- add-the-digits: adds the digits and takes off all the nines; what is left is the rest of the number. The goal for hidden digits and lost cards.
- ones-first: checks a filled column from the ones, with what is carried.
- try: puts the last one or two candidates back into the story.

## How to explain
Do not look at the whole number yet. Take one digit and ask: where does it stand, and how much does it bring each time? Add that
up for each digit. Now you see which one weighs most. Start with it, for it leaves the fewest choices. If some digits always stay
together, do not pull them apart: give the whole block one letter and say how large the number is before and after. If a sum is
longer than its parts, ask where the new front digit comes from. And if you cannot know the order of the digits, ask what the
order does not change: add the digits and take off the nines.

## Pictures
- column: the letter sums of `carry-in-front`, three to six of its tasks with the puzzle shown; no other type shows a picture, so 3 to 6 tasks of the 30.
  Two or three numbers of at most four cells on a phone; carries are left out of the statement, for they are the step, and drawn in the solution.
- The column takes two to four numbers for a sum and two else; a number holds at most 8 cells, the result 9. Letters A to F alone, so that
  the key is the same in English and in Russian; never a word as a puzzle.
- Hidden scenes of `digits-with-weights` and `block-as-one-letter` are columns too: a shown one would give the sum away, so `show_picture` is false.
- No read-off question: the picture's words name the letters, never a digit they stand for.

## Questions
- `number` (column): the whole number of one row, `row` 0 for the top one or "result"; no givens; reads every row; the answer {number}. For `digits-with-weights`, `carry-in-front`
  and `block-as-one-letter`. Different letters are different digits to the solver: the statement says so, "all its digits are different", or the writer tries the
  equal ones by hand, as in example 1, where two equal digits would count 13 times and 13 does not go into 60. The year on the bell is `"20AB" + "A" + "B" + "5"` = 2043: 2028.
  A number struck out from its end is `"ABC" + "AB" + "A"` = 388: 350. Blocks that change places are `"ABCD" + "ABCD" + "35" = "CDAB"`: 2143. Refused: a row with no letter, and a column with more than two million digits to try. Not proved
  where two fillings hold.
- `hidden-sum` with `of` (column): what the digits of one to six letters add up to, each once; `{"ask": "hidden-sum", "of": ["A", "B", "C", "D"]}` of example 4 gives 13. The answer {number}.
- `best-of-places` (enumerate): cards of one digit are laid on the places of a row, one on each, and several numbers are read from the places and added: the largest or the smallest
  total. Members: `which`, "most" or "least"; `at`, left out, or a place, 1 to the count of cards: then the answer is the digit there. Givens: `digits`, 3 to 7 digits from 0 to 9, some
  of which may be alike but not all, as many as the row has places; `numbers`, 2 to 8 lists of places, each list one number read from its first digit on, 1 to 6 different places, a place in as many lists as it
  likes; `less`, left out, or 1 to 4 such lists, whose numbers are taken away, and with it `numbers` may be one list alone. Every order is tried; an order that begins a number of two places or more with a 0 is left out. Reads no scene and refuses
  one; the answer {number}. Refused: a place that stands in no list, cards that are all alike. No answer where every order begins a number with 0, or the best total is below 0. With `at` not proved where two best orders
  put different digits there. `{"digits": [2, 5, 7, 9], "numbers": [[1, 2], [2, 3, 4]]}` gives 1031 for "most", 331 for "least"; "most" `at` 2 gives 9, `at` 1 is not proved. Read two by two, `[[1, 2], [2, 3], [3, 4]]`, the same cards give 228 and 156. `{"digits": [2, 4, 7], "numbers": [[1, 2, 3]], "less": [[3, 2]]}` gives 718. For `weight-of-place`.
- `which-digit` (enumerate): the digit at every "?" of `number`, a text of two to nine digits with no 0 first, so that it keeps the clues of `keep`, here `{"leaves": {"by": 9, "left": r}}`; reads no scene; the answer {number}. The writer finds r from the
  cards, and the solver proves the digit from it. Not proved where 0 and 9 both fit: choose the sum so that the digit is neither.
- `rest-of` (enumerate): the rest of a sum, a product or a difference; givens `by` 9, `rests`, one to eight numbers 0 to 10 000, `does`; reads no scene; the answer {number}, 0 to 8. A lost card of the ten 0 to 9: all make 45, three numbers of three cards add up to 1517,
  `{"by": 9, "rests": [45, 1517], "does": "difference"}` gives 4 (102 + 536 + 879); a rest of 0 leaves 0 and 9 open, so it is not asked where both cards are there. All numbers from 1 to 50 in a row: `{"by": 9, "rests": [1275], "does": "sum"}`.
- What the solvers do not prove: that the rows of cards can really make the total told. The writer finds such rows by trying, and the solution shows them.

## Not allowed
- a number that is so many times the sum of its digits, or turned round, with nothing more: grade 5's;
- "can it be" with a rest by three or nine: impossible; digits moved again and again: invariants; letters in the cells of a figure: number-puzzles;
- a test of sharing by nine alone, with no hidden number;
- a letter sum that the last column opens, or one that comes out by trying a single letter;
- a word of a language as a letter sum; the letters O and I; a sum of letters where two fillings hold;
- a card 6 that could be read as a 9 when it is turned: the statement says that the cards stay upright where both would serve;
- cards whose best place is the same for every weight, so that laying them from the largest down is right;
- a block of digits found faster one digit after another from the end, where the statement does not ask for the whole number;
- a hidden digit that may be 0 or 9, or that is the same as a rest found on the way: a child who stops early would be right;
- a real telephone number, code or date of birth; an age above 100.
