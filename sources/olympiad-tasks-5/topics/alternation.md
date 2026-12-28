---
id: alternation
title: Odd, even and what can be
prerequisites: [paths, divisibility]
kinds: [line, chess]
picture: 40
solver: [parity, chess]
questions: [can-it-be, can-flip, fewest-flips, fewest-moves, moves-can-be, most-dominoes]
read_off: []
answer: both
limits: {"asks:most-dominoes": {most: 0, until: 2}, "asks:fewest-flips": {most: 0, until: 2}, "asks:fewest-moves": {most: 0, until: 1}}
told:
  - {says: "always (an )?(odd|even)", until: 2}
---

## Idea
Somebody makes moves, one after another, and may choose each of them freely. The question is what can come out in the end. Nobody can try every
way, so the child looks at ONE move and asks what it does not change. Grade 4 found that turning two things over leaves the number of the right ones
odd or even; two tasks take it up again with larger numbers. In grade 5 the child has to find the thing that stays.
Six numbers 1 to 6 stand on a board; two are wiped out and their difference is written. The sum of 5 and 2 is 7, and their difference is 3: the sum of
the board falls by 4, twice the smaller number. So the sum stays odd, as 21 is, and the last number is 1, 3 or 5, never 0. If the sum less 1 is written, the
sum of the board falls by exactly 1 at each move, and the last number is the same whatever one does: 21 − 5 = 16. Sheets cut into 4 pieces add 3 each time:
1, 4, 7, 10, so what stays is the remainder by 3, not odd and even.
Two colours are the other step. A knight goes from a grey square to a white one or back at each move, and a domino always covers one of each colour. If 14 grey
and 18 white squares are left of a board, no more than 14 dominoes can lie on it, though 32 squares are 16 twos. The board is always drawn with its colours.
The answer has two halves: the reason why the others cannot be, and one way that shows the key. Lines that meet at points, and who knows whom, are paths'; how
a row grows is patterns'; whether pieces of another shape can cover a figure is cutting's; the remainder of a sum or a product is remainders'.

## The learner can
- say what one move does to the sum, to the number of pieces, or to the colour of a square;
- tell by it whether the end is odd or even, or which remainder by 3 or 4 it keeps;
- say from an odd product that every number in it is odd, and what follows for their sum;
- find a last number that is the same for every way of moving;
- use the two colours of a drawn board for a knight's moves and for dominoes;
- find the fewest moves where odd or even rules out the numbers before it;
- show one way that reaches the answer, so that "it can be" is more than a guess.

## Harder
- cutting into 3 or 4 pieces, a machine that gives 5 small beads for a large one: which number can be (1) → two machines in one task, one adds 2 and one adds 4 (2)
  → which number can never be, by the remainder by 3 or 4 (3)
- an odd product and the sum (2) → an odd number of things at odd prices, the total (2 and 3) → how many of ten numbers can be odd when their sum is odd (3)
- numbers round a ring, each one more or one less than the next: how many can stand there (2 and 3)
- cards with numbers, two replaced by their difference: 5 or 6 numbers in a row (2) → up to 12 numbers (3) → numbers with gaps, where odd and even alone leave
  two options and the size decides (4)
- two replaced by their sum less 1, or their sum and 2 more: the last number (3 with 5 numbers, 4 with 9 to 12)
- add 1 to any two numbers of a row until all are alike: which number can they all be (4 and 5)
- a knight: the number of moves to come back to its square (2) → the fewest moves to a square near it (3) → which number of moves can take it there (4)
- dominoes on a board without two corners (3) → without three to five squares, more of one colour (4 and 5)
- things turned over: 14 to 25 of them told in words, some right at the start (3) → the fewest moves, or never (4)
- all 26, about: 6 of steps and sums, 7 of numbers on a board, 5 of the knight, 4 of dominoes, 2 of all made alike, 2 of things turned over; in the pool
  5, 6, 4, 3, 1 and 2, for no reference task turns things over.
- last numbers by differences: 1 to 6: 1, 3, 5; 1 to 9 and 1 to 10: 1, 3, 5, 7, 9; 1 to 11: 0, 2, 4, 6, 8, 10; 2, 3, 7, 9, 20: 1, 3, 5, 9, 13, 17, 19 and not 7, 11 or 15.
- fewest moves to turn all right: 20 with 3 right by 7 are 3; 18 with 4 right by 4 are 4; 24 with 3 right by 9 are 3; 20 with 5 right by 6, and 25 with none right by 10, never.
- stories: paper cut up, clay divided, a machine for beads, coins changed, cards on a table, a blackboard, a knight's walk, tiles on a terrace, lamps on a ship, seats.

## Examples
1. **Difficulty 1.** "Omar cuts a sheet of paper into 4 pieces. Then he takes one of the pieces and cuts it into 4 again. He goes on in this way as long as he likes.
   Which of these can be the number of pieces in the end?"
   No picture and no scene. Solution picture: `line`, style `row`, number cards 1, 4, 7, 10, 13, 16, 19, 22.
   Answer: 22 (one piece goes and four come, so each cut adds 3: 1, 4, 7, 10, 13, 16, 19, 22). Options: 20, 21, 22, 23, 24.
   Trap: 21 (wrong-rule: adds 4 at each cut and forgets the piece that goes: 1, 5, 9 and so on to 21); 24 (wrong-rule: counts four pieces for each cut and
   forgets that one of them is cut again); 20, 23 (off-by-one: starts from two sheets, not from one: 2, 5, 8 and so on).
   Given: `{"ask": "can-it-be"}` (parity), givens `{"start": 1, "by": [3], "way": "up"}`; number options.
2. **Difficulty 2.** "Priya thinks of six whole numbers. Some of them may be alike. She multiplies all six and gets an odd number. Which of these can be the sum of
   her six numbers?"
   No picture and no scene. Solution picture: `line`, style `row`, number cards 3, 5, 5, 5, 5, 5.
   Answer: 28 (one even number would make the product even, so all six are odd; six odd numbers are three twos, each even: the sum is even, and
   3 + 5 + 5 + 5 + 5 + 5 = 28). Options: 4, 25, 27, 28, 35.
   Trap: 27, 35 (odd-for-even: takes the sum for odd because the product is odd); 25 (off-by-one: adds up only five of the numbers); 4
   (ignored-condition: six numbers, none of them 0, make 6 at the least).
   Given: `{"ask": "can-it-be"}` (parity), givens `{"start": 0, "moves": 6, "by": [1, 3, 5, 7, 9, 11], "way": "up"}`; number options.
3. **Difficulty 3.** "A knight jumps two squares along a row or a column and then one square across. What is the smallest number of jumps that takes this knight to
   square B?"
   Picture: `chess`, a board of 5 by 5 shaded like a chessboard, a black knight on a2, the mark "B" on c4. Solution picture: the same board with the knight on c4 and its
   `path` a2, c3, b1, d2, c4.
   Answer: 4 (each jump changes the colour, and both squares have the same one, so the number is even; two jumps are not enough, since no square is a jump away from
   both; a2, c3, b1, d2, c4 is a way). Options: 2, 3, 4, 5, 6.
   Trap: 2 (ignored-condition: goes straight along the slanting line, which a knight cannot); 3, 5 (odd-for-even: gives an odd number of jumps between two squares
   of one colour); 6 (first-found-not-best: finds a longer way and looks for no shorter one).
   Given: `{"ask": "fewest-moves", "of": "a2", "to": "c4"}` (chess), no givens; number options.
4. **Difficulty 4.** "The numbers 1 to 9 stand on a board. In one move Goran wipes out any two numbers and writes one number in their place: their sum less 1. He goes on
   until a single number is left. Which number is it?"
   No picture; the numbers stand in words and in the givens. Solution picture: `line`, style `row`, number cards 2, 3, 4, 5, 6, 7, 8 and 9, the board after 1 and 2 have become 2.
   Answer: 37 (each move takes 1 off the sum of the board; the sum is 45 at the start, and nine numbers become one in 8 moves: 45 − 8). Options: 36, 37, 44, 45, 53.
   Trap: 36 (off-by-one: counts nine moves for nine numbers); 44 (wrong-rule: takes 1 off once, not at every move); 45 (ignored-condition: adds all the numbers and
   forgets the 1 taken off); 53 (wrong-rule: lets the sum grow by 1 at each move).
   Given: `{"ask": "can-it-be"}` (parity), givens `{"board": [1, 2, 3, 4, 5, 6, 7, 8, 9], "write": "sum", "less": 1}`; number options.
5. **Difficulty 5.** "Four squares are cut out of this board. Rosa lays dominoes on the squares that are left. Each domino covers two squares that share a side. No square is
   covered twice. What is the largest number of dominoes she can lay?"
   Picture: `chess`, a board of 6 by 6 shaded like a chessboard, a1, c1, f4 and f6 `off`. Solution picture: the same board; the words count its colours.
   Answer: 14 (18 grey and 18 white squares; all four cut out are grey, so 14 grey and 18 white are left; each domino takes one of each, and 14 do fit).
   Options: 13, 14, 15, 16, 18.
   Trap: 13 (few-tries-enough: says after a few tries that no more can lie there); 15 (off-by-one: counts one grey square too many); 16 (wrong-rule: halves the 32 squares and does
   not look at their colours); 18 (ignored-condition: halves the whole board and forgets the squares cut out).
   Given: `{"ask": "most-dominoes"}` (chess), no givens; number options.

## Mistakes
- odd-for-even: gives an odd number where only an even one can come, or the other way round, or looks for odd and even where the step is 3.
- wrong-rule: takes the wrong thing for the one that stays: adds as many as come and forgets the one that goes, or counts squares and not their colours.
- off-by-one: counts one move, cut or square too many or too few, such as nine moves for nine numbers.
- ignored-condition: drops a part of the task: the squares cut out, the way a knight jumps, the least the total can be, how many are turned at once.
- few-tries-enough: says that it cannot be, or that no more will do, after a few tries, with no reason.
- first-found-not-best: takes the first way that works, though a shorter one does.
- ring-as-line: forgets that a ring closes, so that its last number must differ from the first by 1 too.

## Ways
- odd-or-even: looks at one move, writes what it does to the sum, the count or the colour, and asks what stays. The goal of the topic.
- look-for-pattern: makes the first four or five moves, writes the counts in a row, and sees the step between them. Good for cuts and machines.
- pair-up: puts the things in twos, one of each colour or two odd numbers, and looks at what is left without a partner. The goal for dominoes and for sums of odd numbers.
- try: takes the options that are left and looks for a way that reaches one. Good for the second half of the answer.
- act-it-out: plays it with number cards, coins or a paper board. Good for a first try with three or four numbers.

## How to explain
You cannot try every way, so do not begin with that. Look at one move only. What goes, and what comes? Write down the sum, or the count, before the move and after it. By
how much did it change? Try another move and compare. Perhaps it always changes by the same number. Perhaps it always changes by an even number, and then an odd sum stays
odd to the end. That is what you were looking for: a thing no move can spoil. Now look at the options and cross out those that would spoil it. On a board
with two colours, ask which colours one move or one tile touches. Then find a way to the option that is left.

## Pictures
- `chess`: a board of 4 to 6 squares a side, 8 at the most, always with the shading `chess`, for the two colours are the fact of the task. A black knight, and the square it must reach with the mark
  "B", which the statement calls "square B", never by a letter and a number: the picture's words alone name a square "c4". Squares cut out are `off`, at most half of the board, and lie on its edge: a hole inside is
  drawn white and reads as a white square. A square inside that no domino may cover is `blocked`, which is hatched, and the statement calls it closed.
- `line`, style `row`: six to twelve cards with the numbers on a board, or up to 12 circles of two colours that are turned over. No labels, gaps, jumps or unseen middle in a scene that is asked.
- About ten of the 26 tasks have a picture: the five of the knight, three or four with dominoes, one or two rows of cards; seven or eight of them are the pool's. Cuts, sums, machines and more than 12 things stand in words and have no scene.
- The picture never counts the squares of each colour, marks a way or shows a domino laid; its words name the squares cut out, and never how many are left.
- The solution's picture shows the knight's path, which comes to no square twice, so a walk back home is drawn without its last jump, the board after one move, or one sum that comes out; a laid-out board of dominoes is told in words.
- Read-off: none.

## Questions
- `can-it-be` (parity): which of the numbers offered can come out, or with `"not": true` which one never can; no scene; it answers among two or more number options from 0 to 10 000, of which exactly one
  may fit; answer {number}. Givens of the forms it has: `start`, 0 to 1000, `by`, one to six different steps from 1 to 100, `way` "up" or "either", and `moves`, 1 to 100, which "up" may leave out.
  A count that falls, as things joined into one, is the same row read upwards from its smallest number.
  Paper cut into 3 is `{"start": 1, "by": [2], "way": "up"}`; the ring of numbers, as many steps up as down, is `{"start": 0, "by": [2], "way": "up"}`; two machines are `by` with two steps; `each`, a row of plus and minus, stays grade 4's.
- `can-it-be` with `board` (parity), a third form of its givens, `{"board": [1, 2, 3, 4, 5, 6], "write": "difference"}`: 3 to 12 whole numbers from 1 to 100, any two of which are replaced by one, until
  one number is left; `write` is "difference", the larger less the smaller, or "sum" with one of `less` and `more`, 1 to 9: their sum less or more so many. The solver finds every last number that can come; it answers as
  above, `not` too. With a scene, a `line` of style `row` of 3 to 12 cards that hold the numbers, `board` is left out, `write` stays, and every card is read.
  Refused: `less` larger than the smallest number, `less` or `more` beside "difference", "sum" with neither. Examples: 1 to 6 by difference with 0, 2, 3, 4, 7 gives 3; 1 to 9, sum less 1, gives 37.
- `can-it-be` with `add` (parity), a fourth form of its givens, with no scene, `{"board": [2, 3, 4, 5, 7], "add": {"each": 1, "to": 2}}`: 3 to 8 numbers from 1 to 50; each move adds `each`, 1 to 9, to exactly `to` different numbers,
  2 up to one fewer than there are; which number can all of them be at once. The number offered fits when the moves can bring every number up to it; a board already alike
  fits its own number. Example: with 6, 8, 9, 10, 12 it gives 9: 45 − 21 = 24 are twelve moves.
- `can-flip` (parity): how many things can stand right after some moves, each turning exactly `flip`; with no scene givens `{"things": 20, "up": 5, "flip": 6}`, things 2 to 30; with a `line` of 2 to 12 things of one kind or two
  `to`, the right side, and `flip` alone; `not` as above; answers {number} among the options.
- `fewest-flips` (parity): the fewest moves until all stand right; scene, `to` and givens as for `can-flip`; answers {number}, or {text}, "never". Example: 20 things, 3 right, 7 at a time: 3.
- `fewest-moves` (chess): the fewest moves of the piece `of` to the square `to`; question `{"ask": "fewest-moves", "of": "a2", "to": "c4"}`; no givens; reads the board and the piece; answers {number}. Example 3 gives 4.
- `moves-can-be` (chess): which of the numbers offered can be the number of moves that take the one piece on the board, a knight or a king, to the square `to`, its own square too; question
  `{"ask": "moves-can-be", "of": "a2", "to": "c4"}`, and `"not": true` for the one that never can; no givens; `of` may be left out; reads the board, the piece and the mark on `to`, and no other mark may stand there; squares may be entered again; number options from 1 to 100, exactly one of which fits; answers {number}. Example:
  on a board of 5 by 5 with a knight from a2 to c4, 2, 3, 5, 7, 8 gives 8, since 4, 6 and 8 can be and 2 cannot.
- `most-dominoes` (chess): the largest number of dominoes, each on two free squares that share a side, that lie on the board with no square covered twice; question `{"ask": "most-dominoes"}`; no givens; a board of 2 to 8
  squares a side with no piece, no mark and no goal; squares `off` or `blocked` are not covered; reads the board; answers {number}. Examples: 6 by 6 without a1, c1, f4 and f6 gives 14; 5 by 5 without b1, d5 and a4 gives 9.
- What the solvers do not prove the words must tell: that all numbers of an odd product are odd, that a cut adds one fewer than its pieces, and the reason itself, which is the solution's work.

## Not allowed
- the words invariant, parity, proof or colouring; a board with no colours that the child would have to colour;
- "Can it be?" with yes and no as options: ask which number can come, how few or how many, with "never" as one option at most;
- gears, a ring of two kinds in turn, swaps of neighbours, two or three things turned over out of a few: grade 4 has asked all of it;
- a wrong option that is out by its size alone, more than one in a task; a wrong rule that leads to the key too, as 1, 5, 9, 13 does to 13 pieces; the key out of reach of a way the solution can show;
- numbers on a board that could fall below 0; more than 12 numbers;
- `fewest-moves` at difficulty 1, `fewest-flips` and `most-dominoes` before difficulty 3; dominoes with dots; a knight that takes a piece, or two pieces on a board;
- one stroke, and an odd number of points with an odd number of lines: paths'; pieces of three squares or more: cutting's; two players: no topic's here;
- children sorted by looks or by sex; the task of the ten numbers with 0 as the last one word for word: it is known everywhere.
