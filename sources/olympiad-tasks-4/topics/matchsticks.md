---
id: matchsticks
title: Matchsticks
prerequisites: [digits]
kinds: [matchsticks, countfig]
picture: 100
solver: [matchsticks, countfig]
questions: [move-one, largest-by-moving, fewest-taken, fewest-laid, count-squares, count-triangles, count-rectangles]
read_off: []
answer: both
limits: {"asks:fewest-taken": {most: 0, until: 1}, "asks:count-rectangles": {most: 0, from: 4}, "asks:count-triangles": {most: 0, from: 4}}
told:
  - {says: '\bsigns?\b.*\b(?:changes?|becomes?|gives?|takes?)\b', until: 3}
  - {says: '\bcount\b.*\b(?:big|small|all sizes|every size)\b', until: 1}
---

## Idea
Digits, signs and squares are laid out of sticks. The new step is that TWO sticks move at once, so trying every
place is hopeless and the learner keeps a balance: what is given must be taken. A digit has a price for each
change. 5 takes one stick and is 6 or 9; 6 or 9 gives one and is 5; 0, 6 or 9 takes one and is 8; 1 takes one and
is 7; 3 takes one and is 9; 0, 6 and 9 change into one another by a stick that moves inside. The + gives its upright
stick and is −, and the − takes one and is +. So in 55 + 11 = 65 the + gives one, the 6 gives one and is 5, and
the two sticks make each 5 of 55 a 6: 66 − 11 = 55. The learner first works out how far the sum is wrong, then
asks which stick is to spare, a sign among them, and only then where it goes. For the largest number the first digit
decides before the second: 602 becomes 992, one stick moved in the 6 and one in the 0. The other half is about sides that squares share. A row
of 6 squares takes 19 sticks, but two rows of 3 take 17, for more sides are shared. A stick inside a board
breaks two small squares, a stick of the rim only one, and big squares must be broken too. Grade 3 moves one
stick, counts the sticks of a long row, and breaks boards of 6 small squares; grade 4 moves two and takes boards of 8 and 9.
Shapes counted in a drawing of lines belong here; pieces of paper are cutting's, coloured squares area's, letters for digits missing-digits'.

## The learner can
- say which sticks each digit has, and what it is when one stick is given, taken or moved inside;
- say by how much a sum is wrong, and whether a sign must change to mend it;
- move two sticks and check three things: two left, two came, and the sum is true;
- make the largest or the smallest number, deciding the first digit first;
- lay squares close together so that they share sides, and count the sticks;
- count squares of every size on a board of up to 4 by 4 or a figure with steps, some sticks gone;
- say how many small squares one stick can break, and so why fewer sticks are not enough.

## Harder
- two sticks move: both inside digits or from digit to digit, signs kept, numbers to 40 (difficulty 2) → numbers to 99 (3) → a + gives or a − takes a stick (4) → the same, and both sides change (5)
- the largest number: one stick (1) → two sticks, three digits (2 and 3) → four digits, or the smallest number (3 and 4)
- sticks taken: 2 rows of 4 with 4 to 6 squares left (2) → with 2 or 3 left (3) → 3 by 3 with 4 left, or 2 rows of 4 with none (4) → 3 by 3 with 1 left (5)
- the fewest sticks for so many squares: 4 or 5 (2) → 6 to 8 (3) → 10 to 12 (4)
- squares of all sizes: a board of 3 rows of 4 (1) → 4 by 4, or a cross or a stair (2) → two or three sticks gone (3 and 4)
- triangles: crossed squares in a row, 18 (2) → a star or a big triangle with lines from two corners (3); rectangles: a board with a step, up to 40 (2 and 3)
- "count big and small ones" told (1) → left to the child, who reads "of any size" (from 2); that a sign may change is told up to 3
- a spread for the 26 tasks: `move-one` with two sticks 8, `largest-by-moving` 4, `fewest-taken` 5, `fewest-laid` 3, `count-squares` 3, `count-triangles` 2, `count-rectangles` 1
- stories: a scoreboard at a puppet race, a house number that slipped, a robot's chest, a riddle on a biscuit tin, a pen for toy goats, a garden trellis, a window frame, a raft of twigs, a game with a grandparent, a puzzle on a picnic rug

## Examples
1. **Difficulty 1.** "Ama lays a board for a game with sticks. It has small squares and bigger ones, and they may lie over each other. How many squares of all sizes are there?"
   Picture: `matchsticks`, square grid, the 31 sticks of 3 rows of 4 squares. Solution picture: the same board, the sticks of one square of 2 by 2 coloured; words count each size.
   Answer: 20 (3 × 4 = 12 small squares, 2 × 3 = 6 of 2 by 2, and 2 of 3 by 3).
   Options: 12, 13, 18, 20, 26.
   Trap: 12 (only-small: counts the small squares alone); 13 (wrong-shape: adds the whole board, which is a rectangle but no square); 18 (missed-case: forgets the two of 3 by 3); 26 (double-count: counts the squares of 2 by 2 twice, from two corners).
   Given: `{"ask": "count-squares"}`, no givens; number options.
2. **Difficulty 2.** "Two crossed squares side by side make the tail of Kofi's kite. How many triangles of any size can he find in the picture?"
   Picture: `countfig`, points A [0, 0], B [4, 0], C [8, 0], D [0, 4], E [4, 4], F [8, 4], G [2, 2], H [6, 2]; lines A–C, D–F, A–D, B–E, C–F, A–E, D–B, B–F, E–C; no letters. Solution picture: the same, one of the two largest shaded.
   Answer: 18 (each square has 4 small triangles and 4 made of two, so 8 and 8; and 2 large ones lie across both squares).
   Options: 8, 10, 16, 18, 19.
   Trap: 8 (only-small: counts the small triangles alone); 10 (missed-case: leaves out the size made of two small ones); 16 (missed-case: counts inside each square, and misses the two that lie across); 19 (wrong-shape: counts the piece in the middle, a square on its tip).
   Given: `{"ask": "count-triangles"}`, no givens; number options.
3. **Difficulty 3.** "The number on Rosa's toy bus is laid with sticks. She moves two sticks and makes the largest number she can. It still has three digits. Which number is it?"
   Picture: `matchsticks`, text "602". Solution picture: "992", the two sticks that came coloured, their old places dashed.
   Answer: 992 (the first digit counts most: in the 6 one stick goes from the lower left to the upper right, a 9; the same in the 0, from the lower left to the middle; no stick is left for the 2).
   Options: 902, 903, 962, 992, 999.
   Trap: 902 (wrong-number-moved: moves one stick only); 999 (wrong-number-moved: the last 9 needs sticks that are not there); 903 (first-found-not-best: mends the last digit before the middle one); 962 (first-found-not-best: makes the 0 a 6, though a 9 costs the same).
   Given: `{"ask": "largest-by-moving", "moves": 2}`, no givens; number options.
4. **Difficulty 4.** "This sum of sticks is false. Zuri moves two sticks to other places, and it comes true. It still has three numbers of two digits each. Which sum does she get?"
   Picture: `matchsticks`, text "55+11=65". Solution picture: "66−11=55", the two sticks that came coloured, their old places dashed.
   Answer: 66 − 11 = 55 (the + gives its upright stick, the 6 of 65 gives one and is a 5; each 5 of 55 takes one and is a 6).
   Options: 66 − 11 = 55, 69 − 11 = 55, 55 + 11 = 66, 55 + 10 = 65, 54 + 11 = 65.
   Trap: 69 − 11 = 55 (half-checked: two sticks move, but 69 less 11 is 58); 55 + 11 = 66 (sign-forgotten: keeps the plus, and the last 6 gets a stick from nowhere); 55 + 10 = 65 (wrong-number-moved: true, but the 0 needs four sticks more); 54 + 11 = 65 (wrong-number-moved: true, but one stick moves and one is taken away).
   Given: `{"ask": "move-one", "across": true, "moves": 2}`, no givens; text options.
5. **Difficulty 5.** "Idris laid this board. He takes some sticks away until just one whole square is left. It may be small or big. What is the fewest sticks he can take?"
   Picture: `matchsticks`, square grid, the 24 sticks of 3 by 3 squares. Solution picture: the board with the sticks `[1, 2, 2, 2]`, `[3, 2, 3, 3]`, `[2, 1, 3, 1]`, `[0, 1, 1, 1]` and `[0, 3, 1, 3]` marked ghost.
   Answer: 5 (to break 8 of the 9 small squares takes at least 4 sticks, each between two of them; then the whole board still stands, so a stick of its rim must go too, and that one breaks one small square only; to keep a big square, all 9 small ones must be broken, 5 sticks again).
   Options: 3, 4, 5, 6, 8.
   Trap: 4 (only-small: breaks eight small squares and leaves the whole board standing); 8 (double-count: takes a stick for each small square, though one stick is a side of two); 6 (first-found-not-best: finds a way with 6 and looks no further); 3 (missed-case: breaks the big squares and leaves small ones).
   Given: `{"ask": "fewest-taken"}`, givens `{"left": 1}`; number options.

## Mistakes
- half-checked: moves two sticks well and does not work the new sum out, or finds a true sum and does not count the sticks.
- wrong-number-moved: moves one stick or three, or adds one or takes one away where sticks only move.
- sign-forgotten: looks for the sticks in the digits alone, never in the plus or the minus.
- first-found-not-best: takes the first way to a large number, or to so many squares, and does not ask for a better one.
- only-small: counts, or breaks, the smallest shapes alone and forgets those made of several.
- missed-case: leaves out a size, a shape that lies across others, or a square that still stands.
- double-count: counts a side that two squares share twice, or a shape again from another corner.
- wrong-shape: counts a long rectangle for a square, or a piece with four corners for a triangle.

## Ways
- spare-stick-first: finds how far the sum is wrong, then the digits and signs that can give a stick, and only then where the sticks go. The goal of the topic.
- list-in-order: writes under each symbol what it is when it gives one, takes one, or moves one inside, and joins two changes that balance.
- mark-off: marks the sides two squares share, or crosses out each square a taken stick breaks.
- count-in-order: counts one size after another, 1 by 1, 2 by 2, 3 by 3, and adds.
- try: puts an option in place of the sum and asks two things: is it true, and did just two sticks move?
- act-it-out: lays the sum or the board with real sticks. Good for a first try and to check.

## How to explain
Work out both sides: which is too big, and by how much? If they are far apart, look at the sign: a plus that gives
its upright stick is a minus. Now look for sticks to spare. Which digit can give one and still be a digit? Which one
is waiting for a stick? Two leave and two come, no more and no fewer. For the largest number, mend the first digit
before the others. For squares, see which sticks have a square on both sides: such a stick breaks two at once when
you take it, and saves one when you lay it. Do not forget the big squares, and the whole board.

## Pictures
- `matchsticks`, `text`: a sum or a difference of two numbers, digits, +, − and =, or a number of three or four digits. The
  picture is at most 640 wide: "55+11=65" fits with no spaces, for a 1 is narrow; three numbers of two digits need a 1 among
  them, and spaces round the signs go only where two of the numbers have one digit and the third has a 1, as in "9 + 6 = 15". The options keep their spaces. No `marks`
  in the statement. `wide: true` gives every 1 a full cell, for a 1 that becomes a 7; three numbers of two digits do not fit then.
- `matchsticks`, `sticks` on the square grid: boards up to 3 by 3 or 2 rows of 4 for `fewest-taken`, which reads 24 sticks at the most; up to 4 by 4 for
  `count-squares`; a row of 4 to 12 squares for `fewest-laid`: rows of 2 and 3 have the fewest sticks already. A stick gone is a `ghost`, three at most, and the statement says that a dashed line is an empty place.
- `countfig`: crossed squares, a star, a big triangle with lines, a board with a step; every crossing a point, no letters, no dots, no `highlight` in the statement.
- Every task shows its picture. Its words list the sticks of each symbol, or the lines, never a shape or a count.
- The solution's picture colours the two sticks that came and dashes their old places, or marks the sticks taken as ghosts.
- Nothing is read off.

## Questions
- `move-one` (matchsticks), here always `{"ask": "move-one", "across": true, "moves": 2}`: which option two sticks moved at once make. `moves` is 2 or left out, for one stick, and never stands without `across`; no givens. Reads the text, with "=", and the options, each a {text}. A text is reached when exactly two sticks leave their places and lie in two others, all four places different, in any digits and signs; the "=" keeps its two, and no symbol comes or goes. The answer is the one option reached and true. An option reached that is false is a wrong one and no reason to refuse. No proof when no option or two are reached and true; when another true sum is reached that is no option, one with a number such as 07 among them; and when one stick alone makes the sum true. It keeps each sign a sign and the "=" an "=", so it does not see a + laid as = with the = laid as +, a = b + c, nor a − and an = that change places by one stick, as 16 − 89 = 94 and 16 = 89 − 94. A text that is true already, and a text or an option with such a number, are refused. "55+11=65": "66 − 11 = 55", the only one. "37+11=40": "57 − 17 = 40", the only one.
- `largest-by-moving` (matchsticks): the largest number that so many sticks moved make of a text of 2 to 4 digits. Question members `moves`, 1 or 2, always given, and `least`, true for the smallest number; no givens. Reads the text, digits alone; exactly `moves` sticks leave their places and lie in as many others, the number keeps as many digits, and one with a 0 in front does not count. Answers `{number}`. Refused: a sign or a space in the text, a 0 in front; no proof when nothing is reached, or when fewer sticks, or none, make as large a number, or as small a one. "602" with 2: 992; "5320" with 2: 9728; "602" with 1: 902.
- `fewest-taken` (matchsticks): the fewest sticks to take away so that exactly so many squares, of all sizes, are left; no members; givens `{"left": n}`, 0 or more; reads every stick of a square grid, at most 24; tries up to 5; answers `{number}`. A stick left that is a side of no square does not matter. No proof when 5 are not enough, as for 3 by 3 with none left; refused with an empty place in the picture. 2 rows of 4: none left 5, 1 left 4, 2 or 3 left 3. 3 by 3: 1 left 5, 2 or 3 left 4, 4 to 6 left 3.
- `fewest-laid` (matchsticks): the fewest sticks that lay so many small squares, each side one stick. No members; givens `{"squares": n}`, 2 to 20, or none for as many as the picture has, then 2 to 20 too. Reads every stick of a square grid, a figure of whole small squares joined by sides, laid with more sticks than need be. Answers `{number}`: 4 × n less the most sides that n squares can share; it comes to 2 × n plus the least whole number not under twice the square root of n. Refused: an empty place, a stick that is a side of no small square, squares that hold together by a corner alone, a figure that has the fewest already for the number asked, and so shows the key. A row of 6 squares, 19 sticks: 17. 5 squares: 15; 9 squares: 24; 12 squares: 31.
- `count-squares` (matchsticks): the whole squares of all sizes in a figure of sticks; no members, no givens; reads each stick and each empty place; answers `{number}`.
- `count-triangles`, `count-rectangles` (countfig): how many of them, of all sizes, the lines of the figure hold; no members, no givens; reads every point and segment; answers `{number}`. A square is a rectangle too, and the statement says so.

## Not allowed
- one stick moved in a sum, the sticks of a long row of squares, a board of 2 by 2 or 2 rows of 3 to break: grade 3's;
- a sum that one stick mends, or that two mend in two ways, 07 for 7 among them; numbers over 99 in a sum;
- a statement that does not say how many numbers the new sum has, and of how many digits: two sticks can also lay a new 1 or a new plus, and one a new minus, as 55 − 1 + 1 = 55 or 65 + 1 = 66 from 55 + 11 = 65;
- a stick laid across the =, broken, or left out; an option that two sticks also make and that is true;
- a true sum of those forms, with the = in another place, beside the key: a script counts them for every task, and tries every pair of moves in a simpler case, which the solver does not prove;
- `fewest-taken` at difficulty 1, or with a key over 5; `count-triangles` and `count-rectangles` from difficulty 4;
- a shape count over 40, a board over 4 by 4, more than three empty places;
- a row of figures that grow by a rule (patterns), cells to count or compare (area), paper cut into squares (cutting), letters for digits (missing-digits);
- "diamond" for a square on its tip; matches that burn, or fire at all: the statement says "sticks".
