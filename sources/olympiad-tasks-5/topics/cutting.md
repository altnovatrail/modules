---
id: cutting
title: Cutting and covering
prerequisites: []
kinds: [cut, pieces, dotgrid, choices]
picture: 100
solver: [cut, pieces, dotgrid]
questions: [how-many-cover, right-cut, part-shape, makes-target, fewest-squares, most-copies, which-piece-covers]
read_off: []
answer: both
limits: {pieces: 6, piece-squares: 9, board-squares: 49, "asks:how-many-cover": {most: 0, from: 3}, "asks:makes-target": {most: 0, until: 2}, "asks:fewest-squares": {most: 0, until: 1}, "asks:most-copies": {most: 0, until: 1}}
told:
  - {says: "count (all )?the (small )?squares", until: 1}
---

## Idea
Count the squares before you cut or lay anything: the count says what can be, and only a drawing shows that it is.
A sheet of 7 by 7 has 49 squares, a sticker takes 6, and 49 ÷ 6 is 8 with 1 left over, so nobody can cut out 9; four pairs turned
round one square in the middle show that 8 can be done. This is the new step: first a bound, then an example that reaches it. The count
also forbids. Pieces of 5 squares never cover a board of 24, and a figure of 18 squares can only fall into 2, 3, 6, 9 or 18 equal
parts, never into 4. But the count only allows and never promises: a T of 4 squares does not cover a board of 4 by 6, though 24
can be shared by 4, so what the count leaves has to be tried in a corner. For the fewest squares in a rectangle the corners give the bound. In a rectangle of 6 by 7
no square but one of 6 by 6 holds two corners, so there are four squares, one at each corner, or more; four alone would need the same
sums along both pairs of sides, 7 + 7 = 6 + 6, which is false, so 5 is the least. Last, a figure is cut in three
parts, not two, that make a square whose side the count gives. Grade 4 keeps parts turned over, two parts for a square, up to four equal parts and cuts
through a stack. How many squares a shape covers is area; cuts and perimeters are lengths'; largest equal squares are gcd-lcm's; how many ways
is enumeration's.

## The learner can
- count the squares of a board and of a piece, share, and say how many pieces there can be at most;
- cross out the pieces and the numbers of parts that the count forbids;
- begin in a corner or in a narrow place, where a piece fits in one way only;
- show by a drawing that the bound is reached, or move on when a try leaves holes;
- cut a rectangle into the fewest squares, and not begin with the largest one blindly;
- cut a figure into five, six or more equal parts;
- find the side of a square from the count, and cut a figure in three to make it.

## Harder
- copies of one piece cover a board with a step, how many (1 and 2)
- the right cut into equal parts: 5 parts (1) → 6 parts, one count that lies, one cut of equal counts and unlike shapes (2) → half
  squares, or a thing in each part (3) → 8 parts (4)
- the shape of each of 5 or 6 equal parts (2 and 3)
- which piece covers the board: the count leaves two of five (2) → it leaves three (3) → a board with a hole or a narrow end (4)
- the fewest squares: 4 by 6, 4 by 7, 5 by 7, where the largest square first is best (2) → 5 by 6 and 6 by 7, where it is not, both used up by the example and a reference task, so for the pool a figure with a step
  that takes 3: 1 row of 2 over 3 rows of 5, 2 rows of 3 over 4 rows of 7, 2 rows of 7 over 3 rows of 8 (3) → a figure with a step: 2 rows of 4 over 3 rows of 6 take 4 and
  not 8, 2 rows of 5 over 4 rows of 7 take 4 and not 8, the reason by the corners and by which three squares could make the count (4)
- the most copies cut out of a sheet: strips of 3 from 5 by 5 (2 and 3) → 2 by 3 from 7 by 7 (4) → a sheet with a square already gone (4)
- three parts for a square: straight cuts (3) → a stair (4) → a figure with a hole (5)
- a spread for the 26 tasks: `how-many-cover` 2, `right-cut` 4, `part-shape` 3, `which-piece-covers` 5, `fewest-squares` 5, `most-copies` 4, `makes-target` 3

Stories: a stage with mats, dough and biscuit cutters, a sheet of stickers, a cork board, felt for badges, a patio, glass for
a greenhouse, a raft, a quilt, a garden cut into beds, cardboard for boxes, turf, a slab of toffee, a mosaic, a banner. The back of
the thing says whether a piece may be turned over: plain wood, dough and felt may, a glazed tile and printed paper may not.

## Examples
1. **Difficulty 1.** "Dancers cover this whole stage with mats like the green one. A mat may be turned round or turned over. No mat lies on another, and none sticks out. How many mats do they need?"
   Picture: `pieces` — one green piece by rows "###", "#..", and a board, `cells` of the rows "####..", "####..", "######", "######", "######", "######". Solution picture: the
   board as a `cut` with `parts` "AAAB..", "ABBB..", "CCCDEE", "CDDDFE", "GGGHFE", "GHHHFF".
   Answer: 8 (the stage has 2 × 4 + 4 × 6 = 32 squares, a mat has 4, 32 ÷ 4; the drawing shows that they fit).
   Options: 8, 9, 5, 32, 10.
   Trap: 9 (judged-by-look: takes the stage for a full square of 6 by 6); 5 (turned-is-different: lays all the mats one way, so
   that no more than these fit); 32 (squares-not-counted: gives the squares, not the mats); 10 (squares-not-counted: gives a mat 3 squares).
   Given: solver `pieces`, `{"ask": "how-many-cover", "flip": true}`, no givens; number options.
2. **Difficulty 2.** "Bruno cuts this board of plain wood along the lines into six parts. All six must have the same shape and size. A part may lie turned round or turned over. Which picture shows the right cut?"
   Picture: `cut` — `cells` ".####", "#####", "#####", "####.", no cut drawn. Options: five `cut` scenes of the board, each with its `parts`: A ".AABB", "CCABD", "CEFDD", "EEFF."; B ".ABBB",
   "AACCD", "EECDD", "EFFF."; C ".AABB", "AACBB", "DDCEE", "DFFE."; D ".AABB", "AAABB", "ACCBB", "CCCC."; E ".ABBC", "AABCC", "DDEEE",
   "DFFF.". Solution picture: cut A.
   Answer: A (18 squares, 18 ÷ 6 = 3 in each part; in A every part is a corner of three squares).
   Options: A, B, C, D, E.
   Trap: B (unequal-parts: three squares in each, but two parts are straight strips); C (squares-not-counted: parts of 4, 3 and
   2 squares); D (half-checked: the parts are equally large, but there are only three); E (unequal-parts: two strips again).
   Given: solver `cut`, `{"ask": "right-cut", "k": 6, "flip": true}`, no givens; picture options (A)–(E).
3. **Difficulty 3.** "Yara cuts this sheet of glass along the lines into squares. The squares may have different sizes, and no glass is left over. What is the smallest number of squares she can get?"
   Picture: `cut` — `cells` "#######" six times, no cut drawn. Solution picture: the same with `parts` "AAAABBB" three times, "AAAACCC", "DDEECCC", "DDEECCC".
   Answer: 5 (one of 4 by 4, two of 3 by 3 and two of 2 by 2: 16 + 9 + 9 + 4 + 4 = 42. A square of 6 by 6 leaves a strip that needs 6 more. Without it each corner has its own square, and
   four alone cannot do, since 7 + 7 is not 6 + 6).
   Options: 5, 7, 10, 4, 42.
   Trap: 7 (first-found-not-best: cuts off the largest square, 6 by 6, and then six of one); 10 (first-found-not-best: four of 3 by 3 and six of one); 4
   (bound-without-example: one for each corner, but no four fit); 42 (squares-not-counted: gives the small squares of the paper).
   Given: solver `cut`, `{"ask": "fewest-squares"}`, no givens; number options.
4. **Difficulty 4.** "Orla cuts badges like the orange one out of this sheet of felt. She cuts along the lines, and a badge may be turned round. Some felt may be left over. What is the largest number of badges she can cut out?"
   Picture: `pieces` — one orange piece by rows "###", "###", and a board of 7 `rows` and 7 `cols`. Solution picture: a `cut` of the sheet with `parts` "AAABBCC", "AAABBCC", "DDDBBCC", "DDDIEEE",
   "FFGGEEE", "FFGGHHH", "FFGGHHH", the small square I left over.
   Answer: 8 (49 squares, 6 in a badge: 8 badges take 48 and 9 would take 54, so there cannot be more; the drawing shows 8 round one square in the middle).
   Options: 8, 6, 7, 9, 14.
   Trap: 6 (turned-is-different: lays every badge the same way, 2 in a row and 3 rows); 7 (first-found-not-best: stops when the felt left lies in bits);
   9 (squares-not-counted: 9 badges would need 54 squares); 14 (squares-not-counted: two in each of the 7 rows, as if a badge were one square high).
   Given: solver `pieces`, `{"ask": "most-copies"}`, no givens; number options.
5. **Difficulty 5.** "Emre's model village stood on the figure, a board of plain wood. The gap in the board was a lake. Now he wants a square board with no gap, the target. The wood is cut along the lines into three parts, and he glues them together. A part may be turned round or turned over. Which cut gives him the square?"
   Picture: `cut` — `cells` "########", "##....##", and "########" three times, `target` "######" six times. Options: five `cut` scenes of the figure, each with its `parts`: A "AAAAAABB",
   "CC....BB", "CCBBBBBB" three times; B "AAAABBBB", "AA....BB", "AACCCCBB" three times; C "AAAAAAAA", "BB....CC", "BBBBCCCC" three times; D
   "AAAAAABB", "CC....BB", "CCCCBBBB" three times; E "AAAABBBB", "CC....BB", "CCCBBBBB" three times. Solution picture: a `cut`, the square, `parts` "CCCCBB" twice, "BBBBBB" three times, "AAAAAA".
   Answer: A (40 − 4 = 36 squares make a square of 6 by 6. The part on the right is 6 wide and 5 high with a gap of 2 by 4; the small block on the left fills the gap, and the strip of 6 from the top is the last row).
   Options: A, B, C, D, E.
   Trap: B (judged-by-look: three parts of 12 squares, but they do not close to a square); C (squares-not-counted: a strip of 8, too long for a side of 6); D
   (half-checked: the strip fits, but the two others leave holes); E (half-checked: no two of its parts make a side of 6 all along).
   Given: solver `cut`, `{"ask": "makes-target", "flip": true}`, no givens; picture options (A)–(E), each a `cut` scene.

## Mistakes
- squares-not-counted: takes a piece, a number or a part whose squares cannot make the board, or gives squares for pieces.
- first-found-not-best: cuts off the largest square first, or stops at the first way that works, and does not ask for a better one.
- bound-without-example: takes what the count allows for the answer, though no drawing reaches it.
- turned-is-different: lays every piece one way, or throws out a piece that fits when it is turned.
- unequal-parts: takes parts with equal counts of squares for equal parts, though their shapes differ.
- judged-by-look: takes an even-looking cut, or a figure with a step for a full rectangle, without counting.
- half-checked: gets one thing right and not the other: the count and not the shape, one part and not the next, equal parts and not how many.
- few-tries-enough: says that no piece covers the board after a few tries, though the count allows one.

## Ways
- count-in-order: counts the squares by rows, shares by the squares of a piece, and so knows the most there can be. The goal of the topic.
- find-the-side: finds the side of the square to be made from the count, and looks which row of the figure is too long for it.
- draw: draws the pieces on squared paper from a corner, or the squares from the corners, until the bound is reached.
- try: tries what the count leaves, always in the same corner first, and gives a piece up only when every way to fill that corner fails.
- act-it-out: cuts the parts from squared paper, turns them and lays them on the board.

## How to explain
Do not cut yet. Count the squares of the board and the squares of one piece. How often does one go into the other? You can never
lay more pieces than that. Now try to reach it. Begin in a corner, and turn a piece when it
leaves a hole. If you reach your number, nobody can do better. If the count does not come out
whole, the piece cannot cover the board at all, and you need not try. For squares of many sizes look at the four corners of the sheet:
who can sit there? For three parts that make a square, count, find the side, and cut the row that is too long first.

## Pictures
- `cut` draws the figure uncut in the statement, and for `makes-target` the square beside it as its `target`; the picture writes "Figure" and "Target". The kind holds 10 rows by 12
  columns; keep to 8 columns and 40 places with their hole where the options are cuts, which stand three in a row and two below, small on a phone, and to 8 by 8 for `fewest-squares`.
- `pieces` draws one piece or five with a letter each, at most 6 squares long, at most 9 squares, and the board below them: at most 36 squares for a board to be covered, 49 for most
  copies, no side over 8. A board takes no label: its word would need a Russian one.
- `dotgrid` draws a figure with half squares, at most 7 by 7 points, for `right-cut`; `choices` puts five cuts together.
- The parts of a cut bear no letters, and `labels`, which writes them, stays out, for they would mix with the options (A) to (E): a solution names a part by its look and place.
- Never drawn in the statement: a cut, a piece on the board, a count, a mark on the corners.
- The solution's picture shows the board covered, the cut that reaches the bound with the squares left over as parts of their own, or the square made.
- Every task shows its picture. Read-off: none. The words name the squares of the figure and of the pieces row by row, and the count of both is only the first step; so a
  task where the number of squares itself is the answer stays out.

## Questions
- `how-many-cover` (pieces): how many copies of the one piece cover the `board` with no gap and no overlap; question member `flip`; no givens; a board of at most 36 squares; answers `{number}`.
  A board the piece cannot cover has no answer, though the count comes out whole: 28 squares in 5 rows and a bent piece of 4 have none.
- `right-cut` (cut, dotgrid): the letter of the one picture option that cuts the figure into `k` parts of one shape; question members `k`, 2 to 16, always given, and `flip`; no givens; on `cut` every part holds
  the same `marks` too; answers `{letter}`.
- `part-shape` (cut): the letter of the one picture option, a `pieces` scene of one piece and no board, that is the shape of each of `k` equal parts; question members `k` and `flip`; no givens; answers `{letter}`.
- `makes-target` (cut): the letter of the one picture option whose parts, any number of them, each used once, cover the scene's `target`; question member `flip`; no givens; every option has the
  scene's `cells` and `parts`, and no `target`; answers `{letter}`. Refused: two options of one cut. That each option has three parts is the writer's to see.
- `fewest-squares` (cut): the fewest squares, of any whole sides, into which the figure falls when it is cut along the grid lines with nothing left over; question members none; no givens. The
  scene is `cells` alone: whole squares, one figure with no hole, at most 8 rows and 8 columns, not a square itself. Answers `{number}`, by a search of every way. Refused: any other figure, half squares, `lines` along diagonals, `parts`, `piece`, `target`, `marks`, `shaded`.
  6 rows of 7: 5. 5 by 6: 5, 4 by 6: 3, 3 by 5: 4, 7 by 8: 7. "####..." three times over "#######" three times: 4.
- `most-copies` (pieces): the most copies of the one piece that lie on the `board` along its lines with no overlap, squares left bare allowed; question member `flip`; no givens; one piece and a
  board of at most 49 squares. Answers `{number}`: the squares of the board shared by those of the piece, the rest dropped, is the bound, and a search tries that number, then one fewer, and so on until one fits.
  A search that stops at its limit proves nothing. Refused: no board, two pieces, half squares, a piece that fits the board in no place. 7 by 7 and a piece of 2 by 3: 8; 5 by 5 and a strip of 3: 8; 6 by 6 and a strip of 4: 8, though the bound is 9.
- `which-piece-covers` (pieces): of three to six labelled pieces, the one whose copies cover the `board` with no gap and no overlap; question member `flip`; no givens; a board of at most
  36 squares. Answers `{text}`, a label, so an option may be a text no label is, "None of them". Where no piece covers it there is no answer, so "None of them" is never the key; where two or more do, there is no proof. 4 rows of 6 and the pieces A ".#.", "###", ".#."; B "###", ".#."; C "###", "#..", "#.."; D "###", "#.#", "#..";
  E "###.", ".###", with `flip`: D, for A and C have 5 squares, and B and E, which the count allows, leave holes.
- The solver does not prove a reason: the solution gives the bound by the count or by the corners, and shows the example.

## Not allowed
- a task whose bound a child cannot reach by a count, the corners or the sums of the sides: strips of 4 from 6 by 6 need a colouring, which is grade 6's, and 7 by 8, which takes 7 squares, needs a long list of cases;
- the words "bound", "proof" and "colouring" in a statement;
- one part of a figure, two parts for a square, a hole closed by one piece, the fewest cuts through a stack: grade 4's;
- a statement that does not say whether a piece may be turned over, where that decides;
- two right options, two boards or cuts that differ only by letters, a figure in two pieces;
- `how-many-cover` from difficulty 3, `makes-target` before it, `most-copies` and `fewest-squares` at difficulty 1;
- `fewest-squares` of a rectangle where the largest square first is already the best at difficulty 3 or above;
- in how many ways a figure can be cut (enumeration), the area as the answer (area), the length of the cuts (lengths), largest equal squares (gcd-lcm);
- scissors, a knife or a saw beside a child or an animal; a food that a child is told not to eat.
