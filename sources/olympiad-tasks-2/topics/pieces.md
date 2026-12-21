---
id: pieces
title: Pieces that fit
prerequisites: []
kinds: [pieces, tangram, tiles, choices]
picture: 100
solver: pieces
questions: [fills-gap, how-many-cover, odd-one-out, which-pair]
read_off: []
answer: both
limits: {pieces: 6, piece-squares: 6, board-squares: 16}
---

## Idea
Pieces cut from squared paper, or the pieces of a tangram, are put together
into a board, a floor or a picture. The learner finds which piece fills a gap,
how many pieces of one kind cover a board, which piece is not the same as the
others, or which two pieces make a shape. Grade 2 raises the count — boards up
to 16 squares, pieces up to six squares, five or six pieces to choose from — and
adds the step a grade-2 olympiad asks: a piece turned over. A piece turned round
on the table is always the same piece; a piece turned over, its mirror image,
counts as the same only where the statement says the pieces may be turned over.
The olympiad steps are to count the squares first, which rules most pieces out,
then to check the shape by turning the last pieces in the mind, and to see that
a piece drawn another way round may still be the one.

## The learner can
- count the squares of a piece, a gap and a board, up to 16;
- see that a piece turned round is the same piece, a quarter or half turn;
- see that a piece turned over is its mirror image, and use it only when the statement allows;
- tell two pieces of the same number of squares but another shape apart;
- match a piece to a gap by its squares and its shape, never by its colour;
- cover a board with pieces in the mind, row by row, and count them, adding on in twos, threes or fours;
- rule pieces out by counting first, then check the last ones by shape;
- pick two pieces whose squares add up to the board's, then check that they fit together.

## Harder
- a gap of one tangram piece → a gap of four squares in a floor → a pair of pieces for a whole shape
- the right piece drawn the same way round → turned a quarter → turned half round → turned over, where the statement allows it (difficulty 4 and 5)
- options that differ in size → in shape → in shape alone, every option with the gap's number of squares
- a board of 6 squares → of 9 or 12 → of 16
- pieces of three squares → of four → of five or six
- one colour → pieces of many colours, the statement saying the colour does not count
- three or four pieces to choose from → five → six

## Examples
1. **Difficulty 1.** "Aiko is laying a fish from tangram pieces. One place is still empty. Which piece fits it?"
   Picture: tangram — name fish: a large triangle at [1, 0]; a large triangle at [1, 2], `turn` 90; the medium triangle at [0, 1], `turn` 225, marked missing ("?"); a small triangle at [1, 0], `turn` 180; a small triangle at [1, 3], `turn` 270. Apart, five grey pieces: A small triangle (`turn` 90), B medium triangle (`turn` 45), C square, D parallelogram, E large triangle (`turn` 180).
   Answer: B, the medium triangle.
   Options: A, B, C, D, E (the labels of the pieces apart).
   Trap: A (wrong-shape: a triangle, but too small for the gap); E (wrong-shape: a triangle, but too big).
   Given: `{"ask": "fills-gap"}`, no givens; options text "A", "B", "C", "D", "E", the labels of the pieces apart (not picture options).
2. **Difficulty 2.** "Pavel has many green pieces like this one. He covers the whole board with them, with no gap. How many pieces does he use?"
   Picture: pieces — one green piece of three squares in a line; a board of 2 rows by 6 columns.
   Answer: 4.
   Options: 2, 3, 4, 6, 12.
   Trap: 12 (answered-other-question: counts the squares of the board); 2 (stopped-early: covers one row and stops).
   Given: `{"ask": "how-many-cover"}`, no givens; number options.
3. **Difficulty 3.** "Some tiles came off the bathroom floor. Which piece closes the hole with no gap?"
   Picture: tiles — square tiles in a grid of 5 columns and 4 rows, every tile `fill` gray, but for four empty places: row 2, columns 2, 3 and 4, and row 3, column 3, a shape like a T. Options: choices of five pieces scenes, one blue piece each, no board: A four squares in a line; B three squares down and one to the right of the bottom one; C a zigzag of four, two on top and two under them moved one to the right; D three squares in a row and one on top of the middle one (the hole turned half round); E three squares in a row and two under the middle one.
   Answer: D.
   Options: A, B, C, D, E.
   Trap: B (half-checked: four squares, but the shape does not fit); E (wrong-shape: the right look, but one square too many).
   Given: `{"ask": "fills-gap"}`, no givens; picture options (A)–(E), each a `pieces` scene of one piece and no board.
4. **Difficulty 4.** "Nadia builds the bench from exactly two of these pieces. Which two does she need?"
   Picture: pieces — five pieces, each its own colour, labelled A–E: A four squares, one on top and three in a row under it, starting below it; B five squares, three in a row and two under the first two; C five squares, two in a row and three in a row under them, moved one square to the right; D five squares in a line; E four squares in a zigzag, one, two side by side under it, one under the right one. Board label bench: cells row 1 columns 1–4, row 2 columns 1–4, row 3 column 1 (nine squares).
   Answer: A and B.
   Options: A and B; B and E; A and C; C and D; D and E.
   Trap: B and E (half-checked: nine squares, but the zigzag leaves a gap); C and D (off-by-one: ten squares, one too many).
   Given: `{"ask": "which-pair"}`, no givens; options text "A and B", "B and E", "A and C", "C and D", "D and E", each pair in the order of the scene.
5. **Difficulty 5.** "You may turn these pieces round and turn them over. Four pieces are then the same. Which piece is different?"
   Picture: pieces — five orange pieces of five squares, labelled A–E: A a corner, three squares down and two more to the right of the bottom one; B two on top, one under the right one, two under that going right (a zigzag); C the zigzag of B turned a quarter; D the zigzag of B turned over; E the zigzag of D turned a quarter.
   Answer: A (B, C, D and E are one zigzag, turned or turned over).
   Options: A, B, C, D, E.
   Trap: D (turned-is-different: D is B turned over, which the statement allows); B (turned-is-different: B looks different from E until one of them is turned over).
   Given: `{"ask": "odd-one-out", "flip": true}`, no givens; options text "A", "B", "C", "D", "E", the labels of the pieces.

## Mistakes
- half-checked: counts the squares right but does not check that the shape fits.
- wrong-shape: picks a piece of another shape, or of the right shape but bigger or smaller than the gap.
- turned-is-different: rejects the right piece, or picks a wrong one as different, because it is drawn turned, or turned over where the statement allows it.
- judged-by-look: picks by a look, such as another colour or a slanting side, not by the squares and the shape.
- answered-other-question: counts the squares of the board, or of the piece, when asked how many pieces.
- stopped-early: covers part of the board, or one row, and answers from it.
- off-by-one: picks two pieces that make one square too few or too many, or lays one piece too few.

## Ways
- count-in-order: counts the squares of the gap or board first, then of each piece, and crosses out every piece with the wrong count. The goal for difficulty 3–5.
- try: lays the piece on the gap in the mind, turning it a quarter at a time, and turning it over too where the statement allows, until it fits or every way fails. Good for the last two candidates.
- draw: draws the pieces' squares on the board, one piece after another, in pencil. Good for covering a board.
- act-it-out: cuts the pieces from squared paper, lays them, and turns them over. Good for the solution and for a piece turned over.

## How to explain
Take a paper piece of four squares and turn it on the table: it is still the same
piece, it only looks different. Now turn it over, face down: sometimes it is the
same piece, sometimes it is its mirror image, and the statement says whether that
is allowed. First count the squares of the hole or the board with your finger,
then count the squares of each piece, and cross out every piece with too many or
too few. Then lay the last pieces on the hole in your mind, a quarter turn at a
time, and see which one covers it with no gap. For two pieces, first find two
whose squares add up to the board's.

## Pictures
- pieces draws pieces of squared paper in a row, each with `cells` as [row,
  column] from 0, a `color` and a `label` A–F, and a `board` below them, by
  `rows` and `cols` or by its `cells`, with a `label` such as bench. It draws
  the board empty, with no piece on it. "How many cover" shows one piece alone;
  "which pair" and "which is different" give every piece a label of its own;
  "which is different" gives every piece one colour, unless the statement says
  the colour does not count.
- tangram draws a figure of tangram pieces (`pieces`, each with `piece`, `at`,
  `turn`, exactly one of them `missing`) and the pieces `apart`, three to five,
  each with a `label`: the pieces apart are the options, given as text options
  of their labels, never as picture options. A piece apart fits when it is the
  same tangram piece as the gap, however it is turned; the parallelogram must
  also lie the same way round, not turned over. The free set (`set` free, with
  rectangles and trapezoids) may be used. The figures vary from task to task (a
  fish, a boat, a rocket, a bird); picture-kit's gallery house is not used.
- tiles draws a floor with a hole: square tiles in `layout` "grid" of
  `columns`, the laid tiles with only a `fill` (the palette's "gray", never
  "grey"; several colours are allowed, as a chequered floor) and the hole as
  `empty` places, four to six of them; a tile with dots, parts or a "?" is
  refused.
- choices draws the picture options of a gap in a floor of tiles: five pieces
  scenes, each one piece of one colour and no board.
- Never drawn: the right piece inside the gap, the lines of a covering on the
  board, a count of squares, a highlight on the right option. The solution
  picture lays the pieces on the board in their colours, as a tiles grid with
  each piece's squares filled in its colour, or the tangram figure whole.
- Read-off: the topic has no read-off question. The alts list each piece's
  squares and the gap's places, never which piece fits, so every question keeps
  its key step out of both the picture and the alt.
- Every task shows its picture. A task with `show_picture: false` would say
  each piece in words ("three squares in a line"), and suits only how-many-cover;
  it keeps its scene, for every question reads one.

## Questions
- `fills-gap` (pieces): which option covers the gap exactly, turned any way, and turned over too only when the question says `flip: true`; question members `flip`; givens none (no `givens` member at all, not even `{}`); on a `tangram` figure it reads the figure's `pieces`, exactly one of them `missing`, and the pieces `apart`, two or more, each with its own `label`, and the answer is `{text}`, the label, so options text "A", "B", … and no `choices`; on a `tiles` floor of square tiles in a grid, each tile only a `fill` or `empty`, it reads every tile, the empty places being the gap, and the picture options (`choices`), each a `pieces` scene of one piece and no board, and the answer is `{letter}` of a picture option. None or two options that fit prove nothing. A scene-less task is refused.
- `how-many-cover` (pieces): how many copies of the one piece of a scene of pieces cover its `board` with no gap and no overlap, turned any way, turned over only with `flip: true`; question members `flip`; givens none; reads the piece and the board, by `rows` and `cols` or by `cells` (the solver takes at most 36 squares, the topic at most 16); answers `{number}`, so number options. A board the copies cannot cover proves nothing, and the gate refuses it: no option says it cannot be done. A scene-less task is refused.
- `odd-one-out` (pieces): the one piece whose shape is not that of the others, a piece turned being the same piece, and a piece turned over too with `flip: true`; question members `flip`, `anyColor`; givens none — the shape is all it compares; reads every piece, three or more, each with its own `label`; answers `{text}`, the label, so options text "A", "B", …. The pieces must fall into exactly two shapes, one of them a single piece. Pieces of more than one colour are refused unless the question says `anyColor: true`, as the statement does when it says the colour does not count. A scene-less task is refused.
- `which-pair` (pieces): which two pieces together cover the board with no gap and no overlap, turned any way, turned over only with `flip: true`; question members `flip`; givens none; reads every piece, two or more, each with its own `label`, and the `board`; answers `{text}`, the two labels in the order of the scene joined by "and", "A and B", so each option is written that way, never "B and A". None or two pairs that cover it prove nothing. A scene-less task is refused.

## Not allowed
- `flip: true` before difficulty 4, or without a statement that says the pieces may be turned over; without it, no piece or option is the mirror image of the right piece (or of the gap or the board) unless the two are also one piece turned, so a child who turns a paper piece over finds the same answer — the writer checks that the task proves the same key with `flip: true`;
- more than six pieces in a scene, a piece of more than six squares, or a board or a hole of more than 16 squares;
- two options that both fit, a gap no option fills, two pairs that cover the board, or a board the piece cannot cover;
- pieces of another colour where the question is "which is different", unless the statement says the colour does not count (`anyColor: true`; without it the solver refuses the scene);
- picture options for a gap in a tangram, which the solver reads from its labelled pieces apart; a floor of tiles that are not square, not in a grid, or carry dots, parts or a "?";
- pieces of half squares outside tangram tasks, whose size a child cannot count;
- the word "parallelogram" in a statement: the statement says "piece" or names its label;
- pieces drawn so small or close that their squares cannot be counted.
