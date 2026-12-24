---
id: matchsticks
title: Matchsticks
prerequisites: [digits]
kinds: [matchsticks, countfig]
picture: 100
solver: [matchsticks, countfig]
questions: [move-one, how-many-matches, count-squares, count-triangles, count-rectangles, fewest-taken]
read_off: []
answer: both
limits: {key: 61, largest-option: 100, "asks:fewest-taken": {most: 0, until: 3}}
told:
  - {says: '\bshares?\b.*\b(?:stick|side)s?\b', until: 1}
  - {says: '\bcount\b.*\b(?:big|small|all sizes)\b', until: 2}
---

## Idea
Digits, signs and squares are laid out of sticks, and one stick decides much. The first half of the topic
is one stick moved: a sum laid out is false, and one stick goes to another place to make it true. The
child does not try every stick; the child asks what can become what. Inside a digit a stick moves in few
ways only: 0, 6 and 9 change into one another, 2 into 3, 3 into 2 or 5, 5 into 3. Between two symbols one gives and
one takes: + gives its upright stick and becomes −, − takes one and becomes +; 7 gives one and becomes 1, 8 gives
one and becomes 0, 6 or 9, 9 becomes 3 or 5, 6 becomes 5; and the other way round 1 takes one and becomes 7, 5 becomes
6 or 9, 3 becomes 9, and 0, 6 or 9 becomes 8. So in 13 + 7 = 5 the + gives a stick to the 5: 13 − 7 = 6. The other half is what figures
share. A new square in a row takes 3 sticks, not 4, since a side lies between two squares; a stick taken away
breaks every square it is a side of, small and big. Counting goes by size, so that nothing is missed. Grade 1
moved a stick inside one digit and laid short rows; grade 3 moves it from symbol to symbol, over a ten, and asks
for the fewest. Shapes to count, which had a topic in grade 2, go on here where they are drawn in lines.

## The learner can
- say which sticks each digit has, and see which one is too many or missing;
- say what a digit or a sign can give or take, and what it then is;
- move one stick so that a false sum with numbers to 40 comes true, and work out the new sum;
- find the sticks of a long row of squares without laying it: one stick to start and 3 for each square;
- count the squares of a figure by size, 1 by 1, then 2 by 2, then 3 by 3, when sticks are missing;
- count the triangles or the rectangles of all sizes in a figure of lines, up to 40;
- find the fewest sticks to take away, and say why one fewer is not enough.

## Harder
Keep about 8 tasks of move-one, 3 of how-many-matches, 3 of count-squares, 2 of count-triangles, 2 of
count-rectangles and 3 of fewest-taken.
- one stick moves inside one digit, over a ten (1 and 2) → from one digit to another (2 and 3) → from a sign to a digit (3 and 4) → from a digit to a sign, or both numbers beside it need a look (5)
- a sum with + (1) → with − (2) → + becomes − or − becomes + (from 3)
- a row of squares 4 times as long as the one drawn (1 and 2) → a row of 20 (3)
- squares of all sizes, every stick there (2) → one inner stick taken (3) → two sticks taken that spoil different squares (4)
- triangles in a big triangle with 2 rows, 5 (1), with 3 rows, 13 (3), with 4 rows, 27, one of the large ones upside down (4)
- rectangles in a board of 2 by 4 squares, 30 (3) → of 3 by 3, 36 (4)
- the fewest sticks to take so that 1 or 2 squares are left of a board of 2 by 2, or 1 to 3 of one of 2 by 3 (4) → so that none is left of 2 by 3 (5)
- "count big and small ones" told (1 and 2) → left to the child, who reads "of any size" (from 3)
- Scenes, one a task: sticks on a picnic rug, a fence of twigs, a kite frame, a window with small panes, a
  board for a game, a sum a small brother pushed out of place, a beach hut, a lattice in a garden, a robot
  whose number plate has slipped, a puzzle on the back of a box.

## Examples
1. **Difficulty 1.** "This sum of sticks is not true. Move one stick to make it true. Which sum do you get?"
   Picture: `matchsticks`, text "17+6=33". Solution picture: the same text, the stick of the first 3 that moves coloured, its new place dashed.
   Answer: 17 + 6 = 23 (17 and 6 are 23; in the first 3 one stick goes from the lower right to the lower left, and it is a 2).
   Options: 17 + 6 = 23, 17 + 8 = 25, 27 + 6 = 33, 17 + 9 = 33, 17 + 0 = 33.
   Trap: 17 + 8 = 25 (not-one-move: true, but the 8 needs one stick more and the 25 two moves); 27 + 6 = 33 (not-one-move: true, but 1 cannot become 2 by one stick); 17 + 9 = 33 (half-checked: one stick moves, but 17 and 9 are 26); 17 + 0 = 33 (half-checked: one stick moves, but the sum is still false).
   Given: `{"ask": "move-one"}`, no givens; text options.
2. **Difficulty 2.** "Kofi lays a row of 3 squares with sticks. He goes on until the row has 12 squares. How many sticks are in the whole row?"
   Picture: `matchsticks`, square grid, the 10 sticks of 3 squares side by side. Solution picture: the same row, the first upright stick one colour, the 3 sticks of each square another.
   Answer: 37 (1 stick to start and 3 for each square: 1 + 12 × 3).
   Options: 24, 36, 37, 40, 48.
   Trap: 48 (double-count: 4 sticks for each square, the shared sides twice); 40 (double-count: takes the row of 3 four times, 4 × 10, the side where two rows meet twice); 36 (missed-case: forgets the stick that closes the row); 24 (missed-case: counts the top and the bottom alone).
   Given: `{"ask": "how-many-matches"}`, givens `{"length": 12}`; number options.
3. **Difficulty 3.** "Ida made a board of sticks. Then she took one stick away. The dashed line shows its place. How many squares of any size are still whole?"
   Picture: `matchsticks`, square grid, the 24 sticks of 3 by 3 squares, the stick `[1, 1, 2, 1]` marked ghost. Solution picture: the board with the small squares left; words count each size.
   Answer: 10 (7 of 1 by 1, 2 of 2 by 2, and the whole board; the stick was a side of 2 small and 2 middle squares).
   Options: 7, 8, 10, 12, 14.
   Trap: 7 (only-small: counts the small squares alone); 12 (missed-case: 14 less the 2 small ones, and misses the 2 middle ones that are broken too); 14 (wrong-shape: counts the squares with a side missing as whole); 8 (missed-case: counts the small ones and the whole board and leaves the middle size out).
   Given: `{"ask": "count-squares"}`, no givens; number options.
4. **Difficulty 4.** "This sum of sticks is not true. Move one stick to make it true. The signs may change too. Which sum do you get?"
   Picture: `matchsticks`, text "13 + 7 = 5". Solution picture: "13 − 7 = 6", the stick that came to the 6 coloured, its old place on the sign dashed: `marks` on symbols 9 and 3, for `char` counts from 0, spaces too.
   Answer: 13 − 7 = 6 (the upright stick of the + goes to the lower left of the 5).
   Options: 13 − 7 = 6, 13 − 8 = 5, 12 − 7 = 5, 13 − 7 = 9, 19 − 7 = 5.
   Trap: 13 − 8 = 5 (not-one-move: true, but 7 needs four sticks more to be an 8); 12 − 7 = 5 (not-one-move: true, but one stick moves in the 3 and another leaves the +); 13 − 7 = 9 (half-checked: one stick moves, but 13 less 7 is not 9); 19 − 7 = 5 (half-checked: one stick goes from the + to the 3, but 19 less 7 is not 5).
   Given: `{"ask": "move-one", "across": true}`, no givens; text options.
5. **Difficulty 5.** "Zuri laid this board of sticks. She takes some sticks away. Now no square of any size is left. What is the fewest sticks she can take?"
   Picture: `matchsticks`, square grid, the 17 sticks of 3 squares across and 2 down. Solution picture: the board with the sticks `[0, 0, 1, 0]`, `[1, 1, 2, 1]`, `[2, 1, 3, 1]` and `[1, 1, 1, 2]` marked ghost.
   Answer: 4 (one stick breaks at most 2 small squares, so 6 small ones need at least 3; but 3 sticks that each lie between two small squares always leave a square of 2 by 2 whole; 4 do it).
   Options: 2, 3, 4, 5, 6.
   Trap: 3 (only-small: breaks the 6 small squares and leaves a big one); 6 (double-count: takes a stick for each small square, though one stick is a side of two); 5 (first-found-not-best: finds a way with 5 and looks no further); 2 (missed-case: breaks the 2 big squares and leaves small ones).
   Given: `{"ask": "fewest-taken"}`, givens `{"left": 0}`; number options.

## Mistakes
- not-one-move: takes a true sum that needs two sticks moved, or a stick added or taken away.
- half-checked: moves one stick well but does not work the new sum out, or finds a true sum and does not check the move.
- double-count: counts a side that two squares share twice, or a shape again from another corner.
- only-small: counts, or breaks, the smallest shapes alone and forgets those made of several.
- missed-case: leaves out a size, a shape that lies over another, the whole figure, the stick that closes a row, or a square a missing stick breaks.
- wrong-shape: counts a long rectangle for a square, a piece with four corners for a triangle, or a square with a side missing for a whole one.
- first-found-not-best: takes the first number of sticks that does it and does not ask whether fewer do.

## Ways
- act-it-out: lays the sum or the figure with real sticks or pencils and moves one. Good for a first try and to check an answer.
- list-in-order: goes through the symbols one by one and writes what each can become when it gives a stick, takes one, or moves one inside. The goal for a stick moved.
- count-in-order: counts one size after another, 1 by 1, 2 by 2, 3 by 3, and adds. The goal for squares, triangles and rectangles.
- mark-off: marks each side a stick shares, or crosses out each shape a missing stick breaks. Good for a stick taken away.
- try: puts an option in place of the false sum and asks two things: is it true, and did one stick move? Good for the last two or three options.

## How to explain
Work out both sides first: which side is too big? Then ask each digit what it can do. Can it give a stick and
still be a digit? Can it take one? Can a stick move inside it? A plus can give its upright stick and is a
minus. One stick leaves one place and comes to one place: count both. When you have a new sum, work it out again.
For squares, count the small ones, write the number down, and go on to the next size, up to the whole board. Two
squares side by side have one stick between them, so take care that you do not count it twice.

## Pictures
- `matchsticks`, `text`: a sum or a difference of two numbers, digits, +, − and =. A picture has room for
  spaces round the signs only where one number alone has two digits and one of them is a 1, "13 + 7 = 5"; else the
  text is written "17+6=33", and three numbers of two digits need a 1 among them. The options keep their spaces. No `marks` in the statement, for they show the stick that moves.
  `wide: true` gives every 1 of a text a full cell; it is refused where the text has no 1.
- `matchsticks`, `sticks` on the square grid: a row of 2 to 4 squares for how-many-matches; a board of at most 3
  by 3, or a figure of squares with steps, for count-squares and fewest-taken. A stick taken away is a `ghost`,
  at most two of them, and the statement says that a dashed line is an empty place.
- `countfig`: big triangles cut into 2 to 4 rows, a shape with three or four lines inside, boards for
  rectangles, every crossing a point, no letters, no dots, no `highlight` in the statement.
- Every task shows its picture. Its words list the sticks of each symbol, or the lines, never a shape or a count.
- The solution's picture colours the stick that moves and dashes its old place, or shades one size after another.
- Nothing is read off: the sticks of a picture are never the whole question.

## Questions
- `move-one` (matchsticks): which option one stick moved makes; question member `across`; no givens; reads the text, and the options, each a {text}, "17 + 6 = 23"; a true sum is meant when the text has "="; the answer is the one option reached. Without the member it proves a stick that moves inside one number alone, also from one digit of it to the other.
- `move-one` with `"across": true` (matchsticks), for a text with "=" alone: proves a stick that goes from any digit or sign to any other too, + to − and − to + among them; "=" keeps its two sticks. A reached option that is false, "13 − 7 = 9", is a wrong one and no reason to refuse. No proof when no option or two options are reached and true, or when another true sum is reached that is no option, one with a number such as 07 among them; a text or an option with such a number is refused. "13 + 7 = 5": "13 − 7 = 6". "9 − 2 = 8": "8 − 2 = 6". "5 + 5 = 4": "9 − 5 = 4".
- `how-many-matches` (matchsticks): the sticks of a longer row of squares than the one drawn; givens `{"length": k}`, up to 20; reads the row; the answer is a {number}, 3 for each square and 1 more. Never without `length` here.
- `count-squares` (matchsticks): the whole squares of all sizes in a figure of sticks; no givens; reads each stick and each empty place; the answer is a {number}.
- `count-squares`, `count-triangles`, `count-rectangles` (countfig): how many of them, of all sizes, the lines of a `countfig` hold; no givens; reads every point and segment; the answer is a {number}. A square is a rectangle too, and the statement says so.
- `fewest-taken` (matchsticks): the fewest sticks to take away so that exactly so many squares, of all sizes, are left; no members; givens `{"left": n}`, 0 or more; reads every stick of a square grid, at most 24; the solver tries one stick, then every two, up to 5; the answer is a {number}. A stick left that is a side of no square does not matter. Refused with an empty place in the picture, or with a `left` that is not fewer than the squares there are; no proof when 5 are not enough, as for 3 by 3 with none left. 2 by 2 squares with 2 left: 2. 3 across and 2 down with none left: 4.

## Not allowed
- a row of figures 1, 2, 3 that grow by a rule, and "which figure has so many sticks": patterns';
- coloured cells to count or compare: area's; letters or holes for digits: missing-digits';
- a stick counted in one digit, or moved in a lone digit: grade 1's;
- two sticks moved, a stick added or taken away in a sum, a stick laid across the = or broken;
- a sum with two true answers by one stick, whether offered or not; numbers over 40 in it; 07 for 7; a simpler case that is a
  stick sum has one true answer too, and no gate looks: a script tries every move, for 5 + 3 = 6 has two;
- a move that turns a 1 inside a number into a 7, as 31 into 37, unless the scene has `wide: true`: without it the new stick has no clear place beside the digit
  before it;
- an option that one stick also reaches and that is true;
- "diamond", or a lone stick left in the figure that the statement does not speak of;
- a shape count over 40, more than 12 small pieces but for a triangle of 4 rows, a board over 3 by 3;
- fewest-taken before difficulty 4, or with a key over 5;
- matches that burn, or fire at all: the statement says "sticks".
