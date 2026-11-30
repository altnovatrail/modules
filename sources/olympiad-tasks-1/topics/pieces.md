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
limits: {pieces: 5, piece-squares: 5, board-squares: 9}
---

## Idea
Pieces cut from squared paper, or the pieces of a tangram, are put together
into a board or a picture. The learner finds which piece fills a gap, how many
pieces of one kind cover a board, which piece is not the same as the others, or
which two pieces make a shape. The olympiad step is that a piece may lie turned
and is still the same piece, and that counting the squares first rules most
pieces out before anything is tried. In grade 1 pieces are only turned: a
task never needs a flip, and never punishes one, so no piece or option is the
mirror image of another unless the two are also one piece turned.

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
- options that differ in shape → in size → in the shape alone, every option with the gap's number of squares (never two options that are one piece turned: both would fit)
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
   Given: `{"ask": "fills-gap"}`, givens none; options text "A", "B", "C", "D", "E", the labels of the pieces apart (not picture options).
   Answer: D, the large triangle.
   Options: A, B, C, D, E (the pieces apart).
   Trap: A (wrong-shape: a triangle, but too small for the gap); E (judged-by-look: the gap has a slanting side, and so has the parallelogram).

2. Difficulty 2.
   Statement: "How many pieces like this one cover the whole board?"
   Picture: pieces: one piece of two squares side by side, red; board of 2 rows
   by 4 columns.
   Given: `{"ask": "how-many-cover"}`, givens none; number options.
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
   Given: `{"ask": "fills-gap"}`, givens none; picture options (A)–(E), each a `pieces` scene of one blue piece and no board.
   Answer: B.
   Options: A, B, C, D, E.
   Trap: A (half-checked: three squares, but in a line); E (wrong-shape: a corner shape, one square too long).

4. Difficulty 4.
   Statement: "Four of these pieces are the same piece, only turned. The colour does not count. Which piece is different?"
   Picture: pieces, five pieces labelled A–E, all red but D, which is blue:
   A an L of four squares, three down and one to the right at the bottom;
   B the same L turned half round; C a T of four squares, three in a row and
   one under the middle one; D the same L turned a quarter, in blue; E the same
   L turned three quarters.
   Given: `{"ask": "odd-one-out", "anyColor": true}`, givens none; options text "A", "B", "C", "D", "E", the labels of the pieces.
   Answer: C (every piece has four squares, three in a row and one more; only
   in C does the fourth sit by the middle of the three, so the others are one L
   turned).
   Options: A, B, C, D, E.
   Trap: B (turned-is-different: the upside-down L looks different until it is turned back); D (judged-by-look: picks the piece of another colour, though the colour does not count).

5. Difficulty 5.
   Statement: "Two of these pieces make the stairs, with no gap. Which two?"
   Picture: pieces labelled A–E, each its own colour: A three squares as a
   corner, red; B three squares in a line, blue; C a square of four, green;
   D two squares, yellow; E four squares in a zigzag (two on top, two under them
   moved one square to the left), purple; board label stairs, cells row 1
   column 1, row 2 columns 1–2, row 3 columns 1–3 (six squares).
   Given: `{"ask": "which-pair"}`, givens none; options text "A and B", "C and D", "D and E", "A and D", "B and C", each pair in the order of the scene.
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
  and "which pair" questions. "How many cover" shows one piece alone; "which
  pair" and "which is different" give every piece a label of its own; "which
  is different" gives every piece one colour, unless the statement says the
  colour does not count.
- tangram draws a figure of tangram pieces (`pieces`, each with `piece`, `at`,
  `turn`, exactly one of them `missing`) and the options `apart`, two or more,
  each with a `label` of its own: the pieces apart are the options, given as
  text options of their labels, never as picture options. A piece apart fits
  when it is the same tangram piece as the gap, however it is turned; the
  parallelogram must also lie the same way round, not flipped, so a
  parallelogram apart that is the gap's mirror image never stands beside the
  gap. The figures vary from task to task (a tree, a
  boat, a cat, a house); picture-kit's gallery house is used at most once in
  the topic.
- tiles draws a floor with a hole: tiles of `shape` "square" in `layout`
  "grid" of `columns`, the laid tiles with only a `fill` (the palette's "gray",
  never "grey"; several colours are allowed) and the hole as `empty` places; a
  tile with dots, parts or a "?" is refused. The options of a gap are then
  picture options (`choices`), each a pieces scene of one piece and no board.
- choices draws options that are pictures: one pieces scene each, for a gap in
  a floor of tiles.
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
  questions; it keeps its scene, for every question reads one.

## Questions
- `fills-gap` (pieces): which option covers the gap exactly, turned any way and flipped only when the question says `flip: true` (never in grade 1); question members `flip`; givens none (no `givens` member at all, not even `{}`); on a `tangram` figure it reads the figure's `pieces`, exactly one of them `missing`, and the pieces `apart`, two or more, each with its own `label`, and the answer is {text: "D"}, the label, so options text "A", "B", … and no `choices`; on a `tiles` floor of square tiles in a grid, each tile only a `fill` or `empty`, it reads every tile, the empty places being the gap, and the picture options (`choices`), each a `pieces` scene of one piece and no board, and the answer is {letter} of a picture option. None or two options that fit prove nothing. A scene-less task is refused.
- `how-many-cover` (pieces): how many copies of the one piece of a scene of pieces cover its `board` with no gap and no overlap, turned any way, flipped only with `flip: true`; question members `flip`; givens none; reads the piece and the board, by `rows` and `cols` or by `cells` (the solver takes at most 36 squares, the topic at most nine); the answer {number}, so number options. A board the copies cannot cover, though its squares divide by the piece's, proves nothing and the gate refuses it: no option says it cannot be done. A scene-less task is refused.
- `odd-one-out` (pieces): the one piece whose shape is not that of the others, a piece turned being the same piece; question members `flip`, `anyColor`; givens none — the shape is all it compares, never the colour or the size of the drawing; reads every piece, three or more, each with its own `label`; the answer {text: "C"}, the label, so options text "A", "B", …. The pieces must fall into exactly two shapes, one of them a single piece. Pieces of more than one colour are refused unless the question says `anyColor: true`, as the statement does when it says the colour does not count. A scene-less task is refused.
- `which-pair` (pieces): which two pieces together cover the board with no gap and no overlap, turned any way, flipped only with `flip: true`; question members `flip`; givens none; reads every piece, two or more, each with its own `label`, and the `board`; the answer {text: "A and B"}, the two labels in the order of the scene joined by "and", so each option is written that way, never "B and A". None or two pairs that cover it prove nothing. A scene-less task is refused.

## Not allowed
- a flip in grade 1: no question says `flip: true`, the right piece fits by
  turning alone, and no other piece or option is its mirror image (or the
  gap's, or the board's) unless the two are also one piece turned, so a child
  who turns a paper piece over finds the same answer; the task proves the
  same key with `flip: true`, which the writer checks;
- more than five pieces, a piece of more than five squares, or a board or a
  hole to cover of more than nine squares;
- two options that both fit, a gap no option fills, two pairs that cover the
  board, or a board the piece cannot cover: the solver proves one answer or
  none;
- pieces of another colour where the question is "which is different", unless
  the statement says the colour does not count (`anyColor: true`; without it
  the solver refuses the scene);
- picture options for a gap in a tangram, which the solver reads from its
  labelled pieces apart; a floor of tiles that are not square, not in a grid,
  or carry dots, parts or a "?";
- pieces of half squares outside tangram tasks, whose size a child cannot count;
- pieces drawn so small or close that their squares cannot be counted.
