---
id: cutting
title: Cut into parts
prerequisites: []
kinds: [cut, shade, grid, choices]
picture: 100
solver: [cut, shade, grid]
questions: [pieces-after-cuts, largest-piece, right-cut, part-size, neighbours, compare, count-ways]
read_off: []
answer: both
limits: {board-side: 4, asks:count-ways: {most: 0, until: 4}}
---

## Idea
A sheet of squared paper, a bar of chocolate or a cake is cut along the lines
of its squares. The learner says how many pieces the cuts make and how big the
biggest is, picks the cut that gives equal parts — the same shape and the same
size, a part turned round still the same, and with as many cherries on each —,
counts the squares of each equal part, and says which colour covers more of a
square cut into parts. The olympiad steps are that equal parts must match in
shape and not only in squares, that a part turned round is the same part, and
that the pieces of a cut are counted, not its lines. Putting separate pieces
together is pieces; cutting a log or a rope in a line is posts-and-gaps.

## The learner can
- count the pieces a sheet falls into when it is cut along thick lines;
- count the squares of a piece and find the biggest one;
- tell two parts that are the same shape from two that only have as many squares;
- see that a part turned round is still the same part;
- check that equal parts hold as many cherries or stars each;
- see that two small triangles of a square cover as much as one big one.

## Harder
- a strip of squares → a rectangle → a shape with steps
- count the pieces → find the biggest → pick the cut that gives equal parts
- parts with as many squares → the same shape → the same shape and the same things
- two parts → three parts
- parts lying the same way → one part turned round
- in how many ways a small shape cuts into two equal parts (difficulty 5)

## Examples
1. Difficulty 1. "The sheet is cut along the thick lines. How many pieces are there?"
   Picture: grid — a sheet of 2 rows by 4 squares; thick lines cut it into three
   pieces, of 2, 2 and 4 squares.
   Given: `{"ask": "pieces-after-cuts"}`, givens none; number options.
   Answer: 3. Options: 1, 2, 3, 4, 8.
   Trap: 2 (points-for-gaps: counted the cuts, not the pieces); 4 (off-by-one);
   8 (counted-the-picture-not-the-question: counted the squares); 1
   (ignored-condition: took the sheet as whole).
2. Difficulty 2. "Which cut makes two parts of the same shape?"
   Picture: cut — a shape of 8 squares, `["####","###.","#..."]`: a row of 4,
   a row of 3 and 1 square below, which only one of the options cuts into two
   parts of one shape; five picture options A to E, each the shape with its cut
   drawn.
   Given: `{"ask": "right-cut", "k": 2}`, givens none; picture options (`choices`),
   five cut scenes of the shape.
   Answer: D, two T-shaped parts of 4 squares, one turned round: the left
   column with the square beside its middle, and the top row's last three with
   the square under their middle. Options: A to E.
   Trap: A (wrong-shape: parts of 3 and 5 squares); B and C (half-checked: 4
   squares each, different shapes — the top row against an L, an L against a
   zigzag); E (wrong-shape: parts of 5 and 3 squares that look about even).
3. Difficulty 3. "This shape is cut into two equal parts. How many squares are in each part?"
   Picture: cut — a shape of 10 squares in steps, with no cut drawn.
   Given: `{"ask": "part-size", "k": 2}`, givens none; number options.
   Answer: 5. Options: 2, 4, 5, 6, 10.
   Trap: 10 (answered-other-question: the squares of the whole shape); 2
   (answered-other-question: the number of parts); 4 and 6 (off-by-one).
4. Difficulty 4. "How many squares are in the biggest piece?"
   Picture: grid — a sheet of 3 rows by 4 squares; thick lines cut it into four
   pieces, of 2, 3, 3 and 4 squares; the long thin piece has 3.
   Given: `{"ask": "largest-piece"}`, givens none; number options.
   Answer: 4. Options: 2, 3, 4, 5, 12.
   Trap: 3 (judged-by-look: the long piece looks biggest); 2 (reversed-relation:
   the smallest piece); 12 (answered-other-question: the whole sheet); 5
   (off-by-one).
5. Difficulty 5. "Cut the cake into three parts of one shape. Each part needs one cherry. Which cut is right?"
   Picture: cut — a square cake of 3 by 3 squares with a cherry in three of its
   squares; five picture options A to E, each the cake with its cut.
   Given: `{"ask": "right-cut", "k": 3}`, givens none; picture options.
   Answer: B. Options: A to E.
   Trap: A (half-checked: three equal rows, two cherries in one); C (wrong-shape:
   a part of 4 squares); D (half-checked: a cherry each, parts of two shapes);
   E (missed-case: a part with no cherry).

## Mistakes
- points-for-gaps: counts the cut lines where the question counts the pieces.
- off-by-one: counts one piece or one square too many or too few.
- ignored-condition: leaves out the cuts, or the cherries each part must have.
- counted-the-picture-not-the-question: counts the squares where the question counts the pieces.
- half-checked: takes parts with as many squares but another shape, or the same shape but other things on them.
- wrong-shape: takes parts of different sizes for equal parts.
- turned-is-different: does not take a part turned round for the same part.
- judged-by-look: takes the piece that looks biggest, or two parts that look alike, without counting.
- answered-other-question: gives the squares of the whole shape, or the number of parts.
- reversed-relation: gives the smallest piece for the biggest.
- missed-case: misses a piece, a part with no cherry, or one way of cutting.

## Ways
- count-in-order: counts the squares of each piece row by row. Good for the biggest piece.
- mark-off: colours each piece in its own colour as it is counted. Good for the pieces after cuts.
- act-it-out: draws the shape on squared paper, cuts it out with scissors, and lays one part on the other. Good for equal parts.
- try: checks each cut: the squares first, then the shape, then the cherries. Good with picture options.
- draw: draws the cut on the sheet and counts each part. Good for how many squares in each part.

## How to explain
Colour each piece in its own colour, then count the colours: that is how many
pieces there are, however many lines were cut. For equal parts, count the
squares of each part first; if they differ, the cut is wrong. If they match,
cut them out in your head and lay one on the other: turn it if you must. Both
parts must also have their cherry.

## Pictures
- grid draws a sheet of squares, at most 4 by 4: `cells` all "" and `walls`,
  each `{cell, side}`, the thick lines of the cut. No thing, no "?" and no path
  in the statement's grid.
- cut draws a figure on squared paper, `cells` of whole squares only, with
  `marks`, a thing such as a cherry or a star in a square, and either no cut,
  for `part-size`, or a cut drawn as `parts`, for `neighbours`. No halves of
  squares and no diagonal cuts on squared paper.
- shade draws a square cut into parts by straight lines, each part of a
  colour, for `compare`; no length and no number on it.
- choices draws the picture options of `right-cut`: five cut scenes of the
  statement's figure, each with its cut.
- The alt names every square, thick line, cut part and cherry, but not how many
  pieces there are, which part is biggest, or which cut gives equal parts. No
  question is read off.
- Never drawn: the pieces in their colours, a count of squares, the right cut.
  The solution picture draws the pieces each in its own colour, or the cut
  with its parts laid side by side.
- Every task shows its picture.

## Questions
- `pieces-after-cuts` (grid): how many pieces the sheet falls into when it is cut along its walls; question members none; givens none; reads every square and wall; the answer {number}.
- `largest-piece` (grid): how many squares the biggest piece holds; question members none; givens none; reads every square and wall; two biggest pieces of one size are allowed, as the count is the same; the answer {number}.
- `right-cut` (cut): the letter of the one picture option whose parts are equal — turned, never turned over — and `k` of them, each holding the same things; question members `k`; givens none; reads the figure, its marks and every option; the answer {letter}.
- `part-size` (cut): how many squares each of `k` equal parts covers; question members `k`; givens none; reads the figure; a figure no such cut exists for has no answer and is refused; the answer {number}.
- `neighbours` (cut): how many parts share a side with the part of the letter `of`; question members `of`; givens none; reads the cut; the answer {number}.
- `compare` (shade): which of two colours, `of`, covers more of the square, its word, or "the same"; givens none; reads every part; the answer {text}, so text options of the colours' words and "the same".
- `count-ways` (cut): in how many ways the figure cuts into `k` equal parts along its lines, with `alike: true` counting once the cuts a turn of the whole lays on each other; question members `k`, `alike`; givens none; the answer {number}; only at difficulty 5.

## Not allowed
- a sheet of more than 4 by 4 squares, or more than four parts;
- halves of squares or diagonal cuts on squared paper, in `cut` or `grid`, whose size a child of six cannot count; the triangles of `shade` for `compare` are no squares to count;
- a part that must be turned over to match the other: in grade 1 parts are only turned;
- two cuts among the options that are both right;
- a cut of a line, a log or a rope, which is another topic;
- a number or a length on a picture of `compare`;
- a knife or scissors near a child or an animal.
