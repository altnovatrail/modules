---
id: pieces
title: Pieces that fit together
prerequisites: []
kinds: [pieces, tangram, tiles, choices]
picture: 100
solver: pieces
questions: [fills-gap, how-many-cover, which-pair, left-over, odd-one-out]
read_off: []
answer: both
limits: {pieces: 6, piece-squares: 6, board-squares: 24, "asks:left-over": {most: 0, until: 2}, "asks:odd-one-out": {most: 0, from: 4}}
---

## Idea
Pieces cut from squared paper are laid on a hole or a board so that nothing is left bare and
nothing overlaps. The learner finds the piece that closes a hole, the two pieces that make a shape,
how many copies of one piece cover a board, and the one piece that stays over when all the others
make the board. The first step is always a count: the squares of the pieces used are the squares of
the board. The second is the shape: a piece may be turned a quarter at a time and is still the same
piece, but its mirror image is another piece. Grade 2 leaves this topic with a piece turned round, or
turned over where the statement allows it, on boards of 16 squares; grade 3's step is to refuse the
mirror image when a piece may not be turned over, and to reason about all the pieces at once. The
olympiad step is the count of everything: five pieces have 25 squares in all and the board has 20, so
the piece left over has 5, and only the pieces of 5 squares need trying. Then one hard place, a corner or a narrow end,
says which piece goes there. The shape always comes in pieces: where the child draws the cut, it is
cutting; a card mirrored or turned as a card, with its pattern, is mirror-and-turn; how many squares a
shape covers is area.

## The learner can
- count the squares of each piece and of a board, up to 24, and write the counts down;
- turn a piece in the mind a quarter, a half and three quarters round;
- tell a turned piece from its mirror image, which no turn gives;
- rule out pieces by the count first, then try the shape of those left;
- find two pieces whose squares add up to the board's, then check that they fit;
- add up all the pieces and take away the board to know how big the piece left over is;
- start from a corner or a narrow end, where only one piece can lie.

## Harder
- the count alone decides (difficulty 1) → two options have the right count (2) → every option has it (4 and 5)
- the piece drawn as it lies in the hole (1) → turned a quarter (1 and 2) → turned, its mirror image beside it (3 to 5)
- a hole of 4 squares (1) → of 5 (2 and 3) → of 6 (4)
- one kind covers a board: 12 squares (1) → 20 squares, a piece of 5 (2) → a board with steps or a hole in the middle (3)
- two pieces: 8 squares (2) → 10 squares, all five pieces of one size (3 and 4) → 12 squares, six pieces (4)
- one left over: four pieces on 12 squares (3) → five on 16 (4) → five or six on 20 to 24, three of one size (5)
- a spread for the 21 tasks: `fills-gap` 6, two of them a tangram figure; `how-many-cover` 4; `which-pair` 5; `left-over` 4; `odd-one-out` 2, a mirror image among turned copies
- stories: a floor, a jigsaw box, a quilt, a garden path, a stained window, a tray of biscuits, a stage floor, a toy raft; boards: a boat, a key, a stair, a letter, a robot, a plain rectangle

## Examples
1. **Difficulty 1.** "A jigsaw has one empty place. The last piece may lie turned round. Which piece is it?"
   Picture: tiles — square tiles in a grid of 5 columns and 5 rows, every tile `fill` gray, but for four empty places: rows 2, 3 and 4 of column 2, and row 4 of column 3. Options: choices of five `pieces` scenes, one blue piece each, no board, by rows from the top: A "##", "#."; B "##", "##"; C "###", ".#."; D "###", "#.."; E "####", "#...". The solution's picture: the jigsaw with the empty place filled in blue.
   Answer: D (the hole has 3 + 1 = 4 squares; D is the hole turned a quarter).
   Options: A, B, C, D, E.
   Trap: A (off-by-one: one square too few); E (off-by-one: one square too many); B (half-checked: four squares, but a block); C (half-checked: four squares, but the one below stands in the middle).
   Given: `{"ask": "fills-gap"}`, no givens; picture options (A)–(E).
2. **Difficulty 2.** "A quilt is sewn from patches of one shape, like the green one. A patch may be turned round. How many patches make the whole quilt?"
   Picture: pieces — one green piece of five squares, "##", "##", "#."; a board labelled quilt, 4 rows by 5 columns. The solution's picture: a tiles grid in four colours, rows "AABBB", "AAABB", "CCDDD", "CCCDD".
   Answer: 4 (the quilt has 4 × 5 = 20 squares, a patch has 5, and 20 ÷ 5 = 4).
   Options: 2, 3, 4, 5, 20.
   Trap: 2 (stopped-early: covers the top half of the quilt); 3 (off-by-one: leaves the last patch out); 5 (answered-other-question: the squares of one patch); 20 (answered-other-question: the squares of the quilt).
   Given: `{"ask": "how-many-cover"}`, no givens; number options.
3. **Difficulty 3.** "Wall tiles are shiny on one side, so a piece may be turned round but not turned over. Which piece closes the hole?"
   Picture: tiles — square tiles in a grid of 5 columns and 5 rows, every tile `fill` gray, but for five empty places: row 2, columns 3 and 4; row 3, columns 2 and 3; row 4, column 3. Options: five `pieces` scenes, one blue piece each: A "##.", ".##", ".#."; B ".#.", ".##", "##."; C "###", ".#.", ".#."; D ".##", "##.", ".##"; E "#..", "##.", ".##". The solution's picture: the floor with B laid in blue.
   Answer: B (five squares; B is the hole turned half round).
   Options: A, B, C, D, E.
   Trap: A (turn-for-mirror: the hole's mirror image, which no turn makes); C (half-checked: five squares, another shape); D (off-by-one: one square too many); E (judged-by-look: looks like the hole, but its squares go in steps).
   Given: `{"ask": "fills-gap"}`, no givens; picture options (A)–(E).
4. **Difficulty 4.** "Leo glues two of these pieces into a boat. He may turn a piece round, but not turn it over. Which two does he use?"
   Picture: pieces — five pieces of five squares, each its own colour, labelled A–E: A "###", ".#.", ".#."; B "##", "##", ".#"; C ".#", ".#", "##", "#."; D "#.", "#.", "##", ".#"; E ".#", ".#", ".#", "##"; a board labelled boat, `cells` of the rows ".###.", "#####", "..##.". The solution's picture: a tiles grid, rows ".DDD.", "DDBBB", "..BB.".
   Answer: B and D (the boat has 3 + 5 + 2 = 10 squares, so every two pieces have the right count; D lies along the top left, and B fills the rest).
   Options: B and D; B and C; A and B; C and E; D and E.
   Trap: B and C (turn-for-mirror: C is D turned over); A and B (half-checked: ten squares, but a gap stays); C and E (half-checked: ten squares, another shape); D and E (judged-by-look: two long pieces for a long boat).
   Given: `{"ask": "which-pair"}`, no givens; options text "B and D", "B and C", "A and B", "C and E", "D and E".
5. **Difficulty 5.** "Ines tips five pieces out of a box. Four of them cover the whole board, with no gap and no overlap. One piece is from another puzzle. Which piece is it?"
   Picture: pieces — labelled A–E: A red "#.", "#.", "##"; B blue ".#.", "###", "#.."; C green "####", ".#.#"; D yellow "###", "##."; E orange "#.", "##", ".#", ".#"; a board of 4 rows by 5 columns. The solution's picture: a tiles grid, rows "ADDDC", "ADDCC", "AAEEC", "EEECC".
   Answer: B (4 + 5 + 6 + 5 + 5 = 25 squares, the board has 4 × 5 = 20, so the piece left over has 5: B, D or E; only without B do the others fit).
   Options: A, B, C, D, E.
   Trap: A (off-by-one: leaves out four squares, and one too many stays); C (off-by-one: leaves out six squares, and one place stays bare); D (half-checked: the right count, but the others do not fit); E (judged-by-look: the longest piece looks as if it sticks out).
   Given: `{"ask": "left-over"}`, no givens; options text "A", "B", "C", "D", "E". The question is to be built; the answer was found by trying all four-piece sets on the board, and it is the same if pieces may be turned over.

## Mistakes
- off-by-one: takes a piece, or a set of pieces, with one square too many or too few, or counts one piece short.
- half-checked: gets the count of squares right and does not check that the shape fits.
- turn-for-mirror: takes the mirror image of the piece, which would have to be turned over.
- turned-is-different: rejects the right piece because it is drawn turned.
- wrong-shape: takes a piece of another shape or size, such as a long strip for a corner.
- judged-by-look: chooses the piece that looks long, big or alike, without counting or turning it.
- stopped-early: covers a part of the board and answers from it.
- answered-other-question: gives the squares of the board or of one piece for how many pieces.

## Ways
- count-in-order: counts the squares of the board and of every piece, row by row, and writes each count under its piece. The first step of every task here.
- mark-off: crosses out the pieces whose count cannot be right, then each piece as it is laid. Good for a piece left over.
- try: lays a piece in the hardest place, a corner or a narrow end, and turns it a quarter at a time. The goal for the last two or three pieces.
- draw: colours the pieces on a squared copy of the board. Good for a board of many pieces.
- act-it-out: cuts the pieces from squared paper and lays them, one side always up. Good for telling a turn from turning over.

## How to explain
Count first. The pieces you lay have just as many squares as the board, so count the board and write a
number under every piece. Cross out what cannot be right. If one piece is left over, add up all the
pieces and take the board away: that tells you how big the extra piece is. Now look at the shapes. Find
a corner or a narrow end where few pieces can lie, and turn a piece there a quarter at a time. Keep the
same side up: a piece turned over is its mirror image, and it is a different piece. When the board is
covered with nothing bare, you have it.

## Pictures
- pieces draws the pieces in a row with their inner lines, each with `cells`, a `color` and a `label`,
  and the board, empty, below them. At most six pieces of at most six squares, and a board of at most 24,
  no side longer than 6, so that the solution's grid can draw it covered.
- tiles draws a floor or a wall, a grid of at most 6 by 6 plain square tiles, one colour or two in
  turn, with a hole of four to six empty places in one piece; choices draws its five options, each a
  `pieces` scene of one piece, all of one colour.
- tangram draws a figure with one piece `missing` and five pieces `apart`, labelled; the parallelogram
  may be among them both ways round, for difficulty 2 and 3.
- Never drawn: a piece on the board, a line of the covering, a count of squares, a highlight.
- The solution's picture lays the pieces on the board as a tiles grid, a colour for a piece.
- Read-off: none. The picture's words give each piece's squares and the board's, never
  what fits or how many pieces a board takes.

## Questions
- `fills-gap` (pieces): which option covers the hole exactly, turned any way, turned over only with `flip: true`; question member `flip`; no givens. On a `tiles` floor it reads every tile and the picture options, and answers `{letter}`; on a `tangram` figure it reads the figure, one piece of it missing, and the pieces `apart`, and answers `{text}`, a label. None or two that fit prove nothing.
- `how-many-cover` (pieces): how many copies of the one piece cover the `board`; question member `flip`; no givens; reads the piece and the board; answers `{number}`. A board the copies cannot cover is refused.
- `which-pair` (pieces): which two labelled pieces together cover the `board`; question member `flip`; no givens; reads every piece and the board; answers `{text}`, the labels in the scene's order, "B and D". None or two pairs prove nothing.
- `odd-one-out` (pieces): the one labelled piece whose shape is not that of the others, turned any way; here the odd one is the mirror image of the rest. Question members `flip`, never used here, and `anyColor`, where the statement says the colour does not count; no givens; reads every piece; answers `{text}`, a label. More than two shapes, or no single odd one, prove nothing.
- lacks question `left-over` (pieces): the one labelled piece that is not needed, when all the others, each used once, cover the board with no gap and no overlap, turned any way, and turned over only with `flip: true`. Question member `flip`, true or left out; no givens. Reads every piece of a `pieces` scene, three to six, each with its own `label`, and its `board`, by `rows` and `cols` or by `cells`, at most 36 squares. Answers `{text}`, the label. Refused: another kind of scene, fewer than three pieces, a missing or repeated label, no board, a larger board. No answer when no piece can be left over; no proof, with the labels as candidates, when two or more can, two pieces of one shape among them. Example: the scene of the fifth example, pieces of 4, 5, 6, 5 and 5 squares and a board of 4 by 5; the answer is `{"text": "B"}`.

## Not allowed
- more than six pieces, a piece of more than six squares, a board of more than 24 squares or with a side over 6, or a hole of more than six;
- the mirror image of a right piece among the pieces or options without the statement's words that a piece may be turned round but not turned over; where those words are missing, the key is the same with `flip: true`;
- `flip: true`: no task of this grade lets a piece be turned over;
- two options that both fit, a board that cannot be covered, or a piece left over that could be either of two;
- a pattern or a picture on the pieces that must match, which the solver does not read; the statement never says the colours matter;
- `left-over` before difficulty 3, `odd-one-out` from difficulty 4;
- half squares outside a tangram; the word "parallelogram" in a statement;
- a cut the child has to find (cutting), a count of squares as the answer (area), in how many ways pieces cover a board (enumeration).
