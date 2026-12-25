---
id: cutting
title: Cuts and pieces
prerequisites: []
kinds: [cut, pieces, tiles, dotgrid, tangram, choices]
picture: 100
solver: [cut, dotgrid, pieces]
questions: [makes-target, right-cut, part-shape, fewest-cuts, fills-gap, which-pair, left-over]
read_off: []
answer: both
limits: {pieces: 6, piece-squares: 9, board-squares: 30, "asks:makes-target": {most: 0, until: 1}, "asks:part-shape": {most: 0, until: 1}, "asks:left-over": {most: 0, until: 2}, "asks:fills-gap": {most: 0, from: 3}}
---

## Idea
A flat figure is cut along the lines of squared paper, and its parts are laid together again; or the
parts lie ready, and the learner finds which of them make the board. The first step is a number, not a
cut: 25 squares in two parts can only make a square of 5 by 5, so no row of a part may be longer than 5.
Then the cut goes in steps, like a stair: a strip of 2 rows of 9 has 18 squares, a rectangle with 3 rows
has 18 ÷ 3 = 6 in a row, and a stair with one step, 3 squares deep, turns the one into the other. The
second new thing is the back of the paper. Where a part may be turned over, its mirror image is the same
part, and a figure that no turn cuts into two equal parts may fall into two that lie face to face. The
third is the fewest cuts. One piece cut at a time makes one piece more, so 12 squares need 11 cuts in any
order; but when pieces may lie on one another, one cut goes through them all, and every row is halved: 8
squares in a row need 3 cuts. Grade 3 keeps the count of squares in an equal part, parts and pieces that
may only be turned round, and squares made by cutting off a corner. From grade 3's pieces come the piece
that closes a hole, the two that make a board and the one left over, now with turning over allowed. How many squares a shape covers is area; a sheet
that is folded is mirror-and-turn; a log cut across is posts-and-gaps; matchsticks have sticks, not paper.

## The learner can
- count the squares of a figure by rows, up to 36, and say which square or rectangle they can make;
- rule out a cut that leaves a part longer than the side of the shape to be made;
- cut a rectangle in steps and slide one part along the stair;
- cut a figure into 2, 3 or 4 equal parts, some of them turned over;
- tell when a piece must be turned over to fit;
- add up the squares of all the pieces to know how big the one left over is;
- find the hard place of a board, a corner or a narrow end, and begin there;
- halve again and again, and say why one cut fewer is not enough.

## Harder
- a square or a rectangle put together: 2 rows of 9 made into 3 rows (difficulty 2) → a figure with steps and 16 or 25 squares, a part turned round (3) → 4 rows of 9 made into 6 by 6, or a part that must be turned over (4) → a hole inside, or a figure with steps and 36 squares (5)
- the right cut: 2 parts, one turned over (1 and 2) → 3 or 4 parts (3) → half squares on dot paper, or a thing in each part (3 and 4)
- the shape of each part: 2 or 3 parts (2) → 4 parts, one turned over (3) → a thing in each part rules out shapes that fit (4)
- the fewest cuts: a rectangle, one piece at a time, up to 20 squares (1 and 2) → a strip with pieces laid on one another (3) → a rectangle so (3 and 4)
- a hole closed by a piece turned over: 5 squares (1) → 6 squares, or a tangram figure (2)
- two pieces for a board of 12 squares (2) → six pieces to choose from (3 and 4)
- one left over: five pieces on a board of 22 squares with a step (3) → six pieces on 24 to 30, three of one size (4)
- a spread for the 26 tasks: `makes-target` 7, `right-cut` 4, `part-shape` 3, `fewest-cuts` 4, `fills-gap` 3, `which-pair` 2, `left-over` 3: a third of them give the pieces
- stories: a felt mat with a hole for a lamp, a slab of clay, a shelf board, a tent roof, a raft, a sheet of stickers, a quilt, a paper kite, a garden bed, a stage floor; the back of the thing says whether it may be turned over: felt and plain wood may, a glazed tile and printed paper may not

## Examples
1. **Difficulty 1.** "This floor of plain wooden squares has a hole. A new piece is the same on both sides, so you may turn it round or turn it over. Which piece closes the hole?"
   Picture: tiles — 25 square tiles, `layout` grid, 5 `columns`, each `fill` gray but for five `empty` places: row 2, columns 1 to 4, and row 3, column 4. Options: five `pieces` scenes, one blue piece each, no board, by rows: A "####", ".#.."; B "#.", "#.", "#.", "##"; C "###", "#..", "#.."; D "###", "#.."; E "####", "#..#". The solution's picture: the floor with the hole filled in blue.
   Answer: B (4 + 1 = 5 squares; the short end sits at the end of the long row, and B fits when it is turned over and laid on its side).
   Options: A, B, C, D, E.
   Trap: A (half-checked: five squares, but the short one is not at the end); C (half-checked: five squares, but no row of four); D (squares-not-counted: four squares, one place stays bare); E (squares-not-counted: six squares, one too many).
   Given: `{"ask": "fills-gap", "flip": true}`, no givens; picture options (A)–(E). Without `flip` nothing fits.
2. **Difficulty 2.** "This sheet of cork becomes two rafts for toy frogs. Both rafts must have the same shape and size. One of them may lie turned round or turned over. Which picture shows the right cut?"
   Picture: cut — `cells` "...#", "####", "####", "####", ".#..", no cut drawn. Options: five cut scenes of the same figure, each with its `parts`: A "...A", "AAAA", "AAAA", "BBBB", ".B.."; B "...A", "AAAA", "AABB", "BBBB", ".B.."; C "...B", "AABB", "AABB", "AABB", ".A.."; D "...B", "AABB", "ABBB", "AAAB", ".A.."; E "...B", "AABB", "AABB", "AABB", ".C..". The solution's picture: cut C.
   Answer: C (14 squares, 7 in each raft; each is a block of 3 rows of 2 with one square more, and one is the other turned over).
   Options: A, B, C, D, E.
   Trap: A (judged-by-look: a straight cut, but parts of 9 and 5 squares); B (half-checked: seven squares each, but two shapes); D (half-checked: seven squares each, and the steps do not match); E (missed-case: leaves the square at the bottom over).
   Given: `{"ask": "right-cut", "k": 2, "flip": true}`, no givens; picture options (A)–(E). Without `flip` no cut is right.
3. **Difficulty 3.** "Dancers cover a stage with four of these five mats. A mat is the same on both sides, so it may be turned round or turned over. No mat lies on another, and no part of the stage stays bare. Which mat do they not need?"
   Picture: pieces — labelled A–E: A red "##.", ".##", ".##"; B blue ".###", "##.."; C green "####", "..##"; D yellow "###", "##."; E orange ".#.", "###", ".#.", ".#."; a board labelled stage, `cells` of the rows "#####.", "#####.", "######", "######". The solution's picture: a tiles grid in four colours, rows "CCCCB.", "CCAAB.", "DDAABB", "DDDAAB".
   Answer: E (6 + 5 + 6 + 5 + 6 = 28 squares, the stage has 5 + 5 + 6 + 6 = 22, so the mat left over has 6: A, C or E; the four others fill the stage, C and D turned over).
   Options: A, B, C, D, E.
   Trap: B (squares-not-counted: five squares, then 23 stay for 22 places); D (squares-not-counted: five squares too); C (turned-is-different: it fits only turned over, so the child puts it aside); A (half-checked: the right count, but the others do not fit).
   Given: `{"ask": "left-over", "flip": true}`, no givens; options text "A", "B", "C", "D", "E". Without `flip` no piece can be left over.
4. **Difficulty 4.** "A baker cuts this slab of toffee along the lines into single squares. She may lay pieces on one another or side by side, and cut them all at once. What is the fewest cuts she needs?"
   Picture: cut — `cells` "######" four times, no cut drawn. The solution's picture: the slab with `parts` for the first cut, 3 columns and 3.
   Answer: 5 (6 squares in a row become 3, then 2 and 1, then 1: 3 cuts; 4 rows become 2, then 1: 2 cuts; follow the larger half each time: its length needs 3 cuts and its width 2, so fewer are not enough).
   Options: 4, 5, 6, 8, 23.
   Trap: 4 (missed-case: forgets the last cut, for 6 is no 4); 6 (first-found-not-best: halves the columns, but cuts the rows off one by one, 3 + 3); 8 (first-found-not-best: one cut for each inner line, 3 + 5); 23 (ignored-condition: cuts one piece at a time, though pieces may lie on one another).
   Given: `{"ask": "fewest-cuts", "stack": true}`, no givens; number options.
5. **Difficulty 5.** "This mat has a hole where a lamp stood. Ravi cuts the mat along the lines into two parts. Together they make the full square beside it, with no hole. Which cut does he make?"
   Picture: cut — `cells` "#######", "###...#", "#######", "#######", with the `target` "#####" five times. Options: five cut scenes of the mat, each with its `parts`: A "AAAAABB", "AAA...B", "AAAABBB", "AABBBBB"; B "AAAAABB", "AAA...B", "AAAAABB", "AAAAABB"; C "AAAAAAA", "AAA...A", "BBBBBBB", "BBBBBBB"; D "AAAABBB", "AAA...B", "AAABBBB", "AABBBBB"; E "AAAAAAB", "AAA...B", "AAAABBB", "AABBBBB". The solution's picture: cut — the square, `parts` "AAAAA", "AAABB", "AAAAB", "AABBB", "BBBBB".
   Answer: A (28 − 3 = 25 squares make a square of 5 by 5; the right part slides two squares left and one down, and its stair closes the hole and makes the fifth row).
   Options: A, B, C, D, E.
   Trap: B (half-checked: the left part is 5 wide, but the right one does not fill the hole and the last row); C (judged-by-look: a straight cut, and each part is still 7 long); D (half-checked: the steps do not meet when the part slides); E (squares-not-counted: a row of 6 stays, too long for a side of 5).
   Given: `{"ask": "makes-target"}`, no givens; picture options (A)–(E), each a `cut` scene. The key is the same with `flip: true`.

## Mistakes
- half-checked: gets the count of squares right and does not check the shape, or fits one part and not the other.
- squares-not-counted: takes a piece or a cut whose squares cannot make the board, or a row longer than its side.
- wrong-shape: makes a rectangle where a square is asked, or parts of different sizes.
- turned-is-different: throws out a part or a piece because it lies turned, or fits only turned over.
- judged-by-look: takes a straight or even-looking cut without counting.
- missed-case: leaves out a square of the figure or a last cut.
- first-found-not-best: takes the first number of cuts that works and does not ask whether fewer do.
- ignored-condition: forgets a thing each part must hold, or that pieces may lie on one another.

## Ways
- find-the-side: counts all the squares, finds the side of the shape to be made, and only then looks for the cut. The goal of the topic.
- try: tries each option: first the count, then the longest row, then the shape. Good with picture options.
- mark-off: crosses out the pieces whose count cannot be right, and ticks each square of the board as it is covered.
- draw: draws the part on squared paper, slides it or draws its mirror image, and sees what stays bare.
- act-it-out: cuts the figure from squared paper and turns the parts over. Good for checking and for halving a strip.

## How to explain
Count the squares first. The parts have just as many squares as the shape they make, so you know how long
its side must be. Now look at the figure: which row is too long, and which place is bare? The cut must
shorten the one and fill the other. A straight cut seldom does both; try a stair, and slide one part along
its steps. If a part does not fit, turn it round. May it be turned over? Then try its mirror image too. For
pieces that lie ready, cross out what the count forbids and begin in a corner. For the fewest cuts, lay the
pieces on one another and halve the longest one each time.

## Pictures
- `cut` draws the figure, uncut in the statement, and for `makes-target` the square or rectangle beside it as
  its `target`; each option is the same figure with its cut as `parts`, the `target` left out. The kind
  holds 10 rows by 12 columns. Keep to 36 squares, and to 9 columns where the options are cuts, for a phone shows three options
  in a row, and in a figure 9 across a square is then 10 pixels wide, at 12 across only 8; a strip for `fewest-cuts` may have 12. The picture writes "Target"
  over the shape to be made, and "Figure" over the figure when the two stand side by side: the statement says what each is. A hole is a
  place with no lines, and the statement says it is a hole. `marks`: one kind of thing, as many as the parts or twice as many.
- `pieces` draws four to six pieces of at most six squares, each its own colour and letter, and the board under them,
  no side over 6; and the options of `fills-gap` and `part-shape`, one piece each, of one colour. An option of `part-shape`
  may have up to nine squares.
- `tiles` draws a floor of at most 6 by 6 plain tiles, not white, with its hole; the solution's grid shows a board covered.
- `dotgrid` draws a figure with half squares, at most 7 by 7 points, and its parts in two colours, for `right-cut`.
- `tangram` draws a figure with one piece `missing` and five `apart`, the parallelogram the key, turned over.
- Never drawn in the statement: a cut, a piece on the board, a count, a knife or scissors.
- The solution's picture lays the parts as the shape made, or shows the first cut of the fewest.
- Read-off: none. The words give the squares of the figure, the first step at most, never a side worked out or a right cut.

## Questions
- `makes-target` (cut): the letter of the one picture option whose parts, each used once, cover the scene's `target` with no gap and no overlap, laid turned, and turned over too with `flip: true`; question member `flip`; no givens; the parts need not be equal. Reads the figure, uncut, and its `target`; every option is a `cut` scene of the same `cells` with `parts`; answers `{letter}`. Refused: a scene with `parts`, `piece`, `marks` or `shaded`, an option with a `target`, two options of one cut. The solver does not ask whether the parts must be turned: the words tell what is allowed.
- `right-cut` (cut, dotgrid): the letter of the one picture option that cuts the figure into `k` parts of one shape, each another turned, or turned over too with `flip: true`; on `cut` every part holds the same `marks` too. Question members `k`, 2 to 4, always given, and `flip`; no givens; reads the figure and every option, a scene of the same kind; answers `{letter}`.
- `part-shape` (cut): the letter of the one picture option whose piece is the shape of each of `k` equal parts; question members `k`, 2 to 4, always given, and `flip`; no givens; reads the figure, uncut, and its `marks`; every option is a `pieces` scene of one piece and no board; answers `{letter}`. With `flip: true` two options that are mirror images are one shape, and refused.
- `fewest-cuts` (cut): the fewest straight cuts along the lines that part a strip or a rectangle into its single squares; question member `stack`, false when left out; no givens. Reads `cells`, a full rectangle of 1 to 10 rows and 1 to 12 columns, 2 squares or more, uncut; answers `{number}`. Without `stack` each cut goes through one piece: the answer is the squares less 1. With `stack: true` a cut goes through as many pieces as one likes, laid on one another or side by side: each side takes as many cuts as it takes doublings from 1 to reach its squares or pass them, and the two sides add up. Refused: any other figure, half squares, `lines` "diagonals", `parts`, `piece`, `target`, `marks` or `shaded`. 4 rows of 6: 23, and 5 with `stack: true`; 1 row of 8: 7, and 3; 3 rows of 5: 14, and 5.
- `fills-gap` (pieces): which option covers the hole exactly, turned any way, turned over only with `flip: true`; question member `flip`; no givens. On a `tiles` floor it reads every tile and the picture options, one piece each, and answers `{letter}`; on a `tangram` figure it reads the figure, one piece missing, and the pieces `apart`, and answers `{text}`, a label.
- `which-pair` (pieces): which two labelled pieces together cover the `board`; question member `flip`; no givens; reads every piece and the board; answers `{text}`, the labels in the scene's order, "B and D". None or two pairs prove nothing.
- `left-over` (pieces): the one labelled piece that is not needed, when all the others, each used once, cover the board; question member `flip`; no givens; reads three to six pieces, each with a `label`, and the `board`, at most 36 squares; answers `{text}`, a label. Two pieces of one shape can always change places, so no two may have one, turned over or not.

## Not allowed
- a figure of more than 36 squares, more than four equal parts, more than six pieces, a board of more than 30 squares or with a side over 6;
- a statement that does not say whether a part may be turned over; where it may not, no option is a mirror image that would fit unless its trap says so;
- a rectangle that a straight cut turns into the asked one, as 3 rows of 8 into 4 rows of 6: check every straight cut;
- two right options, or a figure that cannot be cut as the statement says;
- `makes-target` and `part-shape` at difficulty 1, `left-over` before difficulty 3, `fills-gap` from difficulty 3;
- the fewest cuts without the words that say whether pieces may lie on one another; a cut that is not along a line;
  one row cut one piece at a time, which is a log (posts-and-gaps);
- how many squares an equal part has (grade 3's), how many copies of one piece cover a board, in how many ways a figure can be cut (enumeration), a count of squares or a side as the answer (area, lengths);
- the word "parallelogram"; a pattern on the pieces that must match, which the solver does not read;
- scissors, a knife or a saw beside a child or an animal.
