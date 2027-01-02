---
id: colourings
title: Colour it and prove it
prerequisites: [paths]
types: [paint-it-yourself, three-paints-and-stripes, odd-and-even-on-a-board, through-every-room, unroll-the-moves]
kinds: [chess, cut, pieces, trihex, puzzlegrid, graph, grid]
picture: 80
solver: [chess, cut, pieces, trihex, puzzlegrid, graph, grid]
questions: [most-dominoes, can-cut, most-copies, solvable, in-cell, can-tour, visit-all, odd-neighbours, fewest-moves, can-reach]
read_off: []
answer: both
told:
  - {says: '\b(?:paint|colour) (?:the|all|neighbouring) (?:squares|cells|triangles|rows)', until: 1}
---

## Idea
Can these pieces cover a board? Can a walk come to every square once? Trying never ends, and a good paint answers at once. Grade 5 was given a chessboard with its two colours. In grade 6 the board is white: the child chooses the paint, sees when it says nothing, and looks for another one, or draws the board anew.

`paint-it-yourself`: paint the figure in two colours so that every piece takes one cell of each. Then count the colours, not the cells. A sheet of 18 squares could hold 9 dominoes, but with 8 dark and 10 light squares it holds 8 at the most. The same works for triangles that point up and down, and for a walk, which changes colour at every step: from a
corner of 5 by 5 one can go over all 25 squares, from the square beside it one cannot. Here two colours in turn are enough; in `three-paints-and-stripes` they forbid nothing.

`three-paints-and-stripes`: the paint has to fit the piece. A strip of three takes one square of each of three colours, if they run slantwise over the board. An L of four squares takes three of one colour and one of the other, if the rows are painted in turn, so five L make an odd number of dark squares, and a board of 4 by 5 has 10. For plates of 2 by 2 one marks every second square of every second row: each plate covers one mark. The sign: the two colours are equally many, and still it does not work.

`odd-and-even-on-a-board`: nobody speaks of colours. Numbers stand in the cells, and two neighbours have an odd sum, or follow one another. So an odd number has only even neighbours, and the odd ones stand like the dark squares of a chessboard. Count both kinds of cells and both kinds of numbers, and you know which cells get which. In `paint-it-yourself` one counts pieces; here
the colour says what number may stand where. In `watch-the-marked-places`, of the topic invariants, things move; here nothing does.

`through-every-room`: a walk comes to every cell once, and the colours fit. Look for the cells with only two ways: the walk must use both. Write down all these forced pieces. Either they join into the way, or they close a ring too early and leave the rest outside. In `few-neighbours-first`, of the topic paths, a rule about numbers gives the neighbours; here the board shows them. In `strictest-clue-first` clues are weighed, here places.

`unroll-the-moves`: draw the board anew. Put a dot for each square and a line for each move: on a board of 3 by 3 the knight's moves make one ring of eight dots, and the middle stands alone. On a ring nobody can overtake, so one sees what is possible and counts the steps. The sign: pieces that jump and stand in each other's way. In `through-every-room` a few cells with two ways settle it; here the whole new drawing is needed.

## The learner can
- paint a white figure, of squares, triangles or crossings, in two colours so that each piece takes one cell of each, and give the largest number of pieces by the smaller colour;
- say from which cells a walk over the whole board can start;
- see that the chessboard forbids nothing, and paint stripes, slanting lines or single marks that fit the piece;
- say why a board cannot be covered although its squares can be shared out;
- find the cells for the odd numbers, and the largest or the smallest sum in marked cells;
- mark the cells with two ways, join the forced steps, and see a ring that closes too early;
- draw the moves of a piece as dots and lines, and count the steps of an exchange on that drawing.

## Harder
- `paint-it-yourself`: dominoes on a white sheet with two squares gone (1) → a triangle of 16 small ones, one of them taken; a walk over a floor of 5 by 5 from a given tile (2) → the most knobs of a net that a walk can visit, as the 8 corners and 6 faces of a cube: 13; a hexagon of triangles with three cut out (3) → T pieces of four squares on 6 by 6: eight, not nine (4)
- `three-paints-and-stripes`: five L on 4 by 5 (1) → strips of three round a missing square; the most plates of 2 by 2 on 5 by 7: 6 (2) → the most strips of three on 6 by 6 without two opposite corners: 10, though 34 squares are left (3) → the slanting paint one way forbids nothing, and its mirror image does: 5 by 5 without a corner; strips of four on 6 by 10 (4)
- `odd-and-even-on-a-board`: 1 to 9 in a square, the largest number that can stand between two corners: 8 (1) → the numbers 1 to 25 as a walk from cell to cell, two of them shown, possible or impossible (2) → a board with a missing corner, the largest sum in three cells; as many odd cells as even ones, and a shown number decides (3) → two boards that do not touch, the numbers shared out between them (4) → the same with a row of numbers that has gaps (5)
- `through-every-room`: a floor with narrow corners, which number of the walk falls on a tile (1) → where the walk must end (2) → possible or impossible, on a net of rooms; the most rooms on one round (3) → a knight's round (4) → the colours fit and the forced steps leave two walks, of which one fails (5)
- `unroll-the-moves`: the fewest jumps of one knight on a board with holes; with another knight in the way (2) → two knights of different colours change places; can the white ones come to opposite corners (3) → two white and one black knight (4) → two and two on a ring of ten (5)
- stories: a board that is sawn, a tray, a quilt, a mosaic, a floor robot, a museum guard, a mole, stepping stones, lockers, a climbing net, knights

## Examples
1. **Difficulty 1, `paint-it-yourself`.** "Omar saws this board along its lines. He needs blocks of exactly two squares that share a side. What is the largest number of such blocks that he can get?"
   Picture: chess — 4 rows, 5 columns, `shading` none, a1 and e1 `off`, no piece. Solution picture: the same with `shading` chess.
   Answer: 8 (painted like a chessboard, it has 8 dark and 10 light squares; a block takes one of each; two upright blocks in each middle column and one in each outer one make 8). Options: 6, 7, 8, 9, 10.
   Trap: 6, 7 (few-tries-enough: says after some tries that no more can be had); 9 (fits-so-possible: halves the 18 squares); 10 (squares-not-counted: halves the whole board of 20).
   Given: `{"ask": "most-dominoes"}` (chess), no givens; number options.
2. **Difficulty 2, `three-paints-and-stripes`.** "A tray has 5 rows of 5 squares, but a handle takes the place of one square. Zuri has eight paper strips, each as long as three squares. She wants to cover the tray along its lines, with no gap and no overlap. Can it be done, and why?"
   Picture: cut — `cells` "##.##" and four times "#####", `piece` "###". Solution picture: grid — the tray in three colours, slantwise.
   Answer: Impossible: three colours laid slantwise are not equally many (they come to 8, 9 and 7 squares, and each strip takes one of each).
   Options:
   "Possible: the squares make exactly eight strips of three"
   "Possible: painted like a chessboard, both colours are equally many"
   "Possible: five strips stand side by side, and three fit beside them"
   "Impossible: three colours laid slantwise are not equally many"
   "Impossible: a row of five squares is no whole number of strips of three"
   Facts:
   - A: 24 squares are eight times three; true; the side does not follow: the number says nothing of the places.
   - B: 12 dark and 12 light squares are left; true; the side does not follow, for a strip takes two of one colour and one of the other.
   - C: five upright strips fill three rows, and three more the other two; false: only one more finds a place.
   - D: along slanting lines there are 8, 9 and 7 squares of a colour; true; the side follows, for eight strips need 8 of each.
   - E: 3 does not go into 5; true; the side does not follow: a tray with the handle in the middle has such rows too, and can be covered.
   Trap: A (fits-so-possible: shares the squares and asks no more); B (one-colouring-only: takes the chessboard's silence for a yes); C (missed-case: does not lay the last three); E (missed-case: looks along the rows and forgets that strips may stand upright).
   Given: `{"ask": "can-cut"}` (cut), no givens; the side is no.
3. **Difficulty 3, `odd-and-even-on-a-board`.** "Each of the numbers 1 to 15 goes into one cell of this board. Any two cells that share a side must have an odd sum. What is the largest sum that the three cells with a question mark can have?"
   Picture: grid — 4 by 4, the first cell left out (null), "?" in the other three cells of that diagonal, the rest empty. Solution picture: the board in two colours, 14, 12 and 10 in the three cells.
   Answer: 36 (neighbours are one odd and one even, so the odd numbers lie like one colour of a chessboard; there are 8 odd and 7 even numbers, and the colour of the marked cells has only 7 cells; 14 + 12 + 10). Options: 32, 36, 39, 41, 42.
   Trap: 32 (first-found-not-best: takes the sum of the first board that works); 39 (odd-for-even: puts the three largest odd numbers there); 41 (odd-for-even: lets one of the three be odd, 15 + 14 + 12); 42 (ignored-condition: takes the three largest numbers and forgets the neighbours).
   Given: `{"ask": "odd-neighbours", "want": "most"}` (grid), givens `{"from": 1, "to": 15}`; number options.
4. **Difficulty 4, `through-every-room`.** "The middle square is cut out of this board. A knight jumps two squares along a row or a column and then one square across. It wants to visit every other square exactly once and come back to its own square with the last jump. Can it do so, and why?"
   Picture: chess — 5 by 5, `shading` none, c3 `off`, a black knight on b1. Solution picture: graph — the eight squares a1, b3, a5, c4, e5, d3, e1, c2 as a ring.
   Answer: Impossible: the jumps at the corners close a small ring of their own (a corner has two jumps, and a round needs both; these eight jumps join the corners with b3, c4, d3 and c2, and sixteen squares stay outside).
   Options:
   "Possible: painted like a chessboard, it has as many dark squares as light"
   "Possible: it goes round by the corners first and then over the others"
   "Impossible: the jumps at the corners close a small ring of their own"
   "Impossible: from a corner the knight can jump to one square only"
   "Impossible: with every jump the knight comes to the other colour"
   Facts:
   - A: 12 squares are dark and 12 light; true; the side does not follow: equal colours only do not forbid it.
   - B: after the ring through the corners it can go on and come home; false: to leave the ring it needs a jump that a corner needs too.
   - C: the two jumps of each of the four corners make one closed ring of eight squares; true; the side follows, for a round over 24 squares cannot hold a smaller ring.
   - D: a corner has one jump; false: it has two, from a1 to b3 and to c2.
   - E: a jump always changes the colour; true; the side does not follow, for 24 jumps lead back to the first colour.
   Trap: A (one-colouring-only: paints once and is content); B (ignored-condition: comes to a square twice); D (missed-case: sees one of the two jumps); E (odd-for-even: takes the change of colour for a ban, though the number of jumps is even).
   Given: `{"ask": "can-tour", "closed": true}` (chess), no givens; the side is no.
5. **Difficulty 5, `unroll-the-moves`.** "The white and the black knights want to change places, as the second board shows. A knight jumps two squares along a row or a column and then one square across. They jump one at a time, in any order, and never onto a taken square. What is the smallest number of jumps?"
   Picture: chess — 3 rows, 4 columns, `shading` none, a2 and d2 `off`, white knights on a1 and a3, black ones on d1 and d3, `goal` with the colours changed. Solution picture: graph — a ring of ten circles, a1, c2, a3, b1, c3, d1, b2, d3, c1, b3, those of the knights coloured.
   Answer: 20 (every square has just two jumps, so the board is one ring of ten; nobody can overtake, so all go the same way, five steps each). Options: 10, 12, 16, 20, 24.
   Trap: 10 (missed-case: counts the jumps of one colour only); 12 (ignored-condition: sends each knight its shortest way, three jumps, straight through the others); 16 (missed-case: leaves two squares out of the ring, so that four steps are half of it); 24 (first-found-not-best: finds a way with jumps there and back).
   Given: `{"ask": "fewest-moves"}` (chess), no givens, no `to`; number options.

## Mistakes
- fits-so-possible: shares the squares by the size of a piece and takes this for a proof that the pieces fit.
- one-colouring-only: paints the chessboard, finds as many of each colour, and stops, though another paint forbids it.
- few-tries-enough: says after a few tries that no more will fit, with no reason.
- odd-for-even: gives the odd numbers the cells of the wrong colour, or miscounts the changes of colour on the way.
- ignored-condition: forgets a hole, a square that is taken, the neighbours, or that no square comes twice.
- missed-case: overlooks a cell, a jump, or some of the pieces that have to move.
- squares-not-counted: reckons with the whole rectangle, not with what is left.
- first-found-not-best: takes the first way or the first filling, and looks for no better one.

## Ways
- paint-it: chooses a paint of which every piece takes the same amount, and counts the cells of each colour. The topic's own way.
- odd-or-even: asks which numbers may stand side by side, and which colour a walk has reached.
- fewest-choices-first: begins with the cells that have two ways only.
- pair-up: puts the cells in twos, one of each colour, and sees what is left.
- act-it-out: lays paper strips or moves coins on a drawn board, for the example that reaches the bound.

## How to explain
Do not try one covering after another. Ask what one piece takes, wherever it lies. Can you paint the board so that it always takes the same? Begin with two colours in turn. Are there more of one colour? Then you are done. Are they equally many? That is no "yes" yet: try stripes, or three colours slantwise, as many colours as
the piece has squares. For a walk, mark the cells that have only two ways, and draw those ways first. Do they close too early? And if pieces jump about, draw a dot for every cell and a line for every jump.

## Pictures
- chess, `shading` none: 3 to 6 squares a side; `off` at the edge or in the middle; at most four knights. With a `goal` a second board stands at the right, so at most 4 columns each, or a phone shows the squares too small.
- cut: a board of at most 10 rows and 12 columns with one `piece` beside it, for "can it be covered". On a phone at most 7 by 7; a larger one is told in words. pieces: the piece over its board, at most 49 squares, for the largest number.
- trihex, lattice triangle: a triangle of side 3 to 5 or a hexagon of side 2; the cell taken out is grey, which the statement says.
- puzzlegrid, rule tour: a floor of at most 25 cells, null for no cell. graph: rooms as circles with one letter, at most 16 points and 32 lines, 2 units apart. grid: a board for numbers, at most 5 by 5.
- 22 to 26 of the 30 tasks have a picture.
- Never drawn in a statement: a colour, a mark, a path, a ring of moves, a hint at the cells with two ways. The words of `cut` and `pieces` name how many squares there are, so no task asks for that number.
- The solution shows the paint, or the moves as a ring; a laying of blocks is told in words. No read-off question.

## Questions
- `most-dominoes` (chess): the most blocks of two squares on a board of 2 to 8 squares a side with no piece and no mark; no givens; {number}. Example 1: 8.
- lacks question `most-dominoes` (trihex): the most pieces of two cells that share a side and lie on the board at once. No members, no givens. Lattice triangle or hex; a cell with a `fill` or a thing is left out; refused with a rule, a text, a mark, a "?" or walls. Reads the shape and every listed cell; {number}. Triangles of side 3, 4 and 5: 3, 6 and 10; side 4 without the cells [2, 2] and [4, 4]: 4.
- `can-cut` (cut): whether copies of the `piece` cover the figure, {truth}, `flip` where pieces may be turned over; no `k` with a piece. 4 by 5 and an L: no; 6 by 10 and a strip of four: no; 5 by 5 without a corner and a strip of three: no, without the middle: yes.
- `most-copies` (pieces): the most copies on a board of at most 49 squares, squares left bare allowed; {number}. 6 by 6 and the T of four: 8; the L: 8; 5 by 7 and 2 by 2: 6; 6 by 6 without two opposite corners and a strip of three: 10.
- `solvable` (puzzlegrid, rule tour): whether a walk from side to side visits every cell once, its numbers counted from 1, the numbers shown kept, {truth}. 5 by 5 with 1 beside a corner: no, in the corner: yes; 8 in a corner and 13 in the middle: no. More than 25 cells stop the search.
- `in-cell` (puzzlegrid, rule tour): the number at the one "?", the same in every such walk; {number}. Rows "####", "##.#", "####", "##..", 1 at the start of the third, "?" in the third place of the first: 9. Not proved where two walks differ.
- `can-tour` (chess): whether the one knight or king comes to every other square once, `closed` for a round; {truth}; no givens.
- lacks question `visit-all` (graph): told in full in the idea of paths, one question for both topics. Here with a scene and no givens; `want` "can", "most" or "ends", with `from` or `closed`. The cube's 8 corners and 6 faces, a line from each face to its four corners: "most" 13, "can" no.
- lacks question `odd-neighbours` (grid): whole numbers stand in the cells, each once, and two cells that share a side have an odd sum. Givens: `from` and `to`, 1 to 100, or `numbers`, 2 to 64 different ones, 1 to 1000; as many as the cells of the board. Reads every cell: "", null for none, a whole number already placed, one to eight "?"; walls, things, a path and labels are refused.
  Member `want`: "most" and "least", the largest and the smallest sum of the cells with "?", {number}; "can", whether the numbers shown can stand so, with no "?", {truth}. Each connected part of the board is painted in both ways; a way counts where the odd and the even numbers are as many as their cells. No answer where none does, but for "can".
  Example 3: 36, "least" 12. 3 by 3, 1 to 9: "most" of the middle cell of a side 8; a 4 shown in a corner: "can" no.
- `fewest-moves` (chess): with a `goal` and no `to`, the fewest moves of all the pieces to it, those of one kind and colour alike, {number}; with `of` and `to`, those of one piece, the others standing still. Example 5: 20. The same board, a knight from a1 to b2: 4, with a black one on b3: 6; white a1 and a3 and black d1, the goal white d1 and d3, black a1: 15.
- `can-reach` (chess): with a `goal` and no `to`, whether moves, one piece at a time, lead to it at all, {truth}; `fewest-moves` has no answer where none does. 3 by 3, white knights on a1 and a3, black ones on c1 and c3, goal white a1 and c3, black a3 and c1: no.
- Not proved by any solver: why a paint forbids, and each fact of an option but the side. No wrong option with the right side may begin another proof, as the cells only an upright strip can cover do in example 2. The solution shows one way that reaches the bound.

## Not allowed
- a board drawn with its colours, grade 5's; the words colouring argument, parity, invariant, graph in a statement;
- a board whose squares the piece cannot share at all: impossible; the number of coverings: enumeration;
- a task of the second or the fourth type that two colours in turn settle already;
- a board of 8 by 8 without two corners, 10 by 10 and strips of four, a knight on 4 by 4, two and two knights on 3 by 3, a mouse in a cube of cheese, as whole tasks: every book has them;
- moves that change numbers: invariants; who knows whom, and rows by a rule: paths; two players: games;
- a knight that takes a piece.
