---
id: pieces
title: Which piece fits
prerequisites: []
kinds: [pieces, tangram, tiles, choices]
picture: 100
solver: pieces
questions: [fills-gap, how-many-cover, odd-one-out, which-pair]
read_off: []
answer: both
---

## Idea
Pieces cut from squared paper, or the pieces of a tangram, are put together
into a board or a picture. The learner finds which piece fills a gap, how many
pieces of one kind cover a board, which piece is not the same as the others, or
which two pieces make a shape. The olympiad step is that a piece may lie turned
and is still the same piece, and that counting the squares first rules most
pieces out before anything is tried. Pieces are only turned, never flipped
over, unless the statement says so.

## The learner can
- count the squares of a piece and of a board;
- see that a piece turned round is the same piece;
- tell two pieces of the same shape but different size apart;
- match a piece to a gap by its squares and its shape, not by its colour;
- cover a board with pieces in the mind, row by row, and count them;
- rule pieces out by counting first, then check the last ones by shape.

## Harder
- a gap of one piece of the tangram → a gap of three squares → a pair of pieces for a whole shape
- the right piece drawn the same way round → turned a quarter → turned half round
- options that differ in shape → in size → only in being turned
- a board of 4 squares → of 6 → of 8 or 9
- one piece kind to count over a board → two pieces for a shape → one piece left over from five
- distractions: none → pieces of other colours, the statement saying the colour does not count → a piece with the right number of squares and the wrong shape

## Examples
1. Difficulty 1.
   Statement: "A piece of the tree is missing. Which piece fits there?"
   Picture: tangram, name tree: a green large triangle on the left (`turn` 270,
   at [0, 0]) and the large triangle on the right (at [2, 0]) marked missing
   ("?"), the two making the top of the tree; a brown square under them as the
   trunk (at [1.5, 2]); apart, five gray pieces labelled A medium triangle,
   B small triangle, C square, D large triangle (turned like the gap),
   E parallelogram.
   Answer: D, the large triangle.
   Options: A, B, C, D, E (the pieces apart).
   Trap: A (wrong-shape: a triangle, but too small for the gap); E (judged-by-look: the gap has a slanting side, and so has the parallelogram).

2. Difficulty 2.
   Statement: "How many pieces like this one cover the whole board?"
   Picture: pieces: one piece of two squares side by side, red; board of 2 rows
   by 4 columns.
   Answer: 4.
   Options: 2, 3, 4, 6, 8.
   Trap: 8 (answered-other-question: counts the squares of the board); 2 (stopped-early: covers one row and stops).

3. Difficulty 3.
   Statement: "Some tiles are missing from the floor. Which piece fills the hole exactly?"
   Picture: tiles, square tiles in a grid of 4 columns and 3 rows, all filled
   gray, but for three empty places: row 2 column 2, row 3 column 2 and row 3
   column 3, a corner shape. Options: choices of five pieces scenes, one piece
   each: A three squares in a line; B three squares as a corner, two on top and
   one under the right one (the hole turned half round); C a square of four;
   D two squares; E a corner of four squares, three down and one to the right.
   Answer: B.
   Options: A, B, C, D, E.
   Trap: A (half-checked: three squares, but in a line); E (wrong-shape: a corner shape, one square too long).

4. Difficulty 4.
   Statement: "Four of these pieces are the same piece, only turned. The colour does not count. Which piece is different?"
   Picture: pieces, five pieces labelled A–E, all red but D, which is blue:
   A an L of four squares, three down and one to the right at the bottom;
   B the same L turned half round; C an L of five squares, four down and one to
   the right; D the same L of four turned a quarter, in blue; E the same L of
   four turned three quarters.
   Answer: C (it has five squares; every other piece has four).
   Options: A, B, C, D, E.
   Trap: B (turned-is-different: the upside-down L looks different until it is turned back); D (judged-by-look: picks the piece of another colour, though the colour does not count).

5. Difficulty 5.
   Statement: "Two of these pieces make the stairs, with no gap. Which two?"
   Picture: pieces labelled A–E: A three squares as a corner, B three squares in
   a line, C a square of four, D two squares, E four squares in a zigzag (two on
   top, two under them moved one square to the left); board label stairs, cells
   row 1 column 1, row 2 columns 1–2, row 3 columns 1–3 (six squares).
   Answer: A and B (the line along the bottom step, the corner on top of it).
   Options: A and B; C and D; D and E; A and D; B and C.
   Trap: C and D (half-checked: six squares, but the square of four leaves two single squares apart); A and D (off-by-one: five squares, one short).

## Mistakes
- half-checked: counts the squares right but does not check that the shape fits.
- wrong-shape: picks a piece of another shape, or of the right shape but bigger or smaller than the gap.
- turned-is-different: rejects the right piece, or picks a wrong one as different, because it is drawn turned.
- judged-by-look: picks by a look, such as another colour or a slanting side, not by the squares and the shape.
- answered-other-question: counts the squares of the board when asked how many pieces.
- stopped-early: covers part of the board, or one row, and answers from it.
- off-by-one: picks two pieces that make one square too few or too many.

## Ways
- count-in-order: counts the squares of the gap or board first, then of each piece, and crosses out every piece with the wrong count. The goal for difficulty 3–5.
- try: lays the piece on the gap in the mind, turning it a quarter at a time, until it fits or every turn fails. Good for the last two candidates.
- draw: draws the piece's squares on the board, one piece after another, in pencil. Good for covering a board.
- act-it-out: cuts the pieces from squared paper and lays them. Good in grade 1, for the solution.

## How to explain
Take a piece of paper with three squares and turn it on the table: it is still
the same piece, it only looks different. First count the squares of the hole
with your finger, then count the squares of each piece; cross out every piece
that has too many or too few. Then lay the last pieces on the hole in your mind,
turning them one quarter at a time, and see which one covers it with no gap.

## Pictures
- pieces draws pieces of squared paper in a row (each with `cells` as
  [row, column] from 0, a `color` and a `label` A–E) and a `board` below them,
  by `rows` and `cols` or by its `cells`, with a `label` such as stairs. It draws
  the board empty: it shows no piece on it, so it serves the "how many cover"
  and "which pair" questions.
- tangram draws a figure of tangram pieces (`pieces`, each with `piece`, `at`,
  `turn`, one of them `missing`) and the options `apart` with labels. The
  figures vary from task to task (a tree, a boat, a cat, a house); picture-kit's
  gallery house is used at most once in the topic.
- tiles draws a floor with a hole: square tiles in a `grid` of `columns`, the
  laid tiles with a `fill` (the palette's "gray", never "grey"), the hole as
  `empty` places. The options of a gap are then a choices scene whose options
  are pieces scenes of one piece each.
- choices draws options that are pictures: one pieces (or tangram) scene each.
- Never drawn: the right piece inside the gap, the lines of a covering on the
  board, a count of squares, a highlight on the right option. The solution
  picture lays the pieces on the board in their colours, as a tiles grid with
  each piece's squares filled in its colour, or the tangram figure whole.
- Read-off: the topic has no read-off question. The alts list each piece's
  squares and the gap's corners, never which piece fits, so every question keeps
  its key step out of both the picture and the alt. A read-off question, where
  one comes, is at most a quarter of a topic's tasks.
- Every task shows its picture. A task with `show_picture: false` would say
  each piece in words ("three squares in a line"), and suits only the counting
  questions.

## Questions
- `fills-gap` (pieces): asked of each option piece, whether it covers the gap exactly, turned but not flipped; exactly one answers yes; givens none; reads the gap of a `tangram` figure (its missing piece) or of a `tiles` floor (its empty places), and the option pieces, `apart` or pieces scenes.
- `how-many-cover` (pieces): how many copies of the one piece cover the board with no gap and no overlap; givens none; reads the piece and the board, and refuses a board the piece cannot cover.
- `odd-one-out` (pieces): the one piece that is not the same as the others when turned; exactly one differs, as in dominoes' `odd-one-out`, by the property the statement names, here the shape; givens the property; reads every piece, its colour left out.
- `which-pair` (pieces): asked of each option pair, whether the two pieces cover the board with no gap, turned but not flipped; exactly one answers yes; givens none; reads every piece and the board.

## Not allowed
- a piece flipped over as the right answer, or as "the same piece", unless the
  statement says pieces may be flipped;
- more than five pieces, a piece of more than five squares, or a board or a
  hole to cover of more than nine squares;
- two options that both fit, or a gap no option fills (the solver proves one);
- pieces of another colour where the question is "which is different", unless
  the statement says the colour does not count;
- pieces of half squares outside tangram tasks, whose size a child cannot count;
- pieces drawn so small or close that their squares cannot be counted.
