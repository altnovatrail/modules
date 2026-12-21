---
id: cutting
title: Equal parts and squares
prerequisites: [figure-counting, pieces]
kinds: [cut, shade, dotgrid, grid, choices]
picture: 100
solver: [cut, grid, dotgrid, shade]
questions: [pieces-after-cuts, largest-piece, right-cut, part-size, area, count-ways, compare]
read_off: []
answer: both
limits: {board-side: 6, asks:count-ways: {most: 0, until: 4}}
---

## Idea
A sheet of squared paper, a cake or a shape on dot paper is cut along lines. The
learner says how many pieces the cuts make and how big the biggest is, picks the
cut that gives two, three or four equal parts, counts the squares of each equal
part, counts the squares a shape covers when two half squares make one, and says
which colour covers more of a square cut into parts. Grade 2 raises it: sheets up
to 6 by 6, four equal parts as well as two, a quarter found by halving twice, half
squares, cuts along the diagonals on dot paper, and things that each part must
hold. The olympiad steps are that equal parts must match in shape and not only in
squares, that a part turned round is the same part, that the pieces of a cut are
counted and not its lines, and that a quarter of 20 squares is half of half of
20. Putting separate pieces together is pieces; cutting a log or a rope in a line
is posts-and-gaps.

## The learner can
- count the pieces a sheet falls into when it is cut along thick lines;
- count the squares of a piece, up to 36, by rows, and find the biggest piece;
- tell two parts that are the same shape from two that only have as many squares;
- see that a part turned round is still the same part;
- check that equal parts hold as many strawberries or stars each;
- halve a number of squares for two parts, and halve it again for four: 20, 10, 5;
- count two half squares as one whole square;
- see that two small triangles of a square cover as much as one big one, or as a square half their size.

## Harder
- a strip or a rectangle → a shape with steps → a shape with half squares
- count the pieces → find the biggest → pick the cut that gives equal parts → count the squares of each part
- two parts → three parts → four parts
- parts with as many squares → the same shape → the same shape and the same things on each
- parts lying the same way → one part turned round → cuts along the diagonals on dot paper
- a sheet of 8 squares → of 20 → of 36
- in how many ways a small shape cuts into two equal parts (difficulty 5 only)

## Examples
1. **Difficulty 1.** "Ella cuts this sheet along every thick line. How many pieces does she get?"
   Picture: grid — a sheet of 4 rows by 5 columns, every cell ""; walls cut it into four pieces: a line down between columns 2 and 3 in rows 1 and 2, a line across under row 2, and a line down between columns 3 and 4 in rows 3 and 4. The pieces have 4, 6, 6 and 4 squares.
   Answer: 4.
   Options: 3, 4, 5, 6, 20.
   Trap: 3 (points-for-gaps: counts the three cut lines, not the pieces); 20 (counted-the-picture-not-the-question: counts the squares).
   Given: `{"ask": "pieces-after-cuts"}`, givens none; number options.
2. **Difficulty 2.** "Which picture shows the square cut into four equal parts?"
   Picture: dotgrid — square lattice of 5 by 5 dots, look dots, one yellow shape, the square (0, 0), (4, 0), (4, 4), (0, 4). Options: choices of five dotgrid scenes of the same lattice, each the square cut into parts shaded yellow and blue in turn: A two triangles, cut on one line from corner to corner; B two squares of 2 by 2 down the left half and two triangles in the right half; C four triangles, cut on both lines from corner to corner; D four rectangles, 2 by 1, 2 by 3, 2 by 3 and 2 by 1; E a cut on one line from corner to corner and one line down the middle, two small triangles and two big pieces.
   Answer: C.
   Options: A, B, C, D, E.
   Trap: B (half-checked: four parts as big as each other, but of two shapes); A (stopped-early: two equal parts, not four).
   Given: `{"ask": "right-cut", "k": 4}`, givens none; picture options (A)–(E), each a `dotgrid` scene of the same lattice whose shapes cover the square.
3. **Difficulty 3.** "Max cuts this shape along the lines into four equal parts. How many squares does each part have?"
   Picture: cut — a shape of 20 squares in two steps, `cells` "#####.", "#####.", ".#####", ".#####"; no cut drawn.
   Answer: 5 (half of 20 is 10, half of 10 is 5).
   Options: 4, 5, 6, 10, 20.
   Trap: 10 (wrong-operation: halves once, as for two parts); 20 (answered-other-question: the squares of the whole shape).
   Given: `{"ask": "part-size", "k": 4}`, givens none; number options.
4. **Difficulty 4.** "Two half squares make one whole square. How many squares does the little house cover?"
   Picture: cut — a house of 10 whole squares and 2 half squares, `cells` "./###.\#", "####", "####": a roof row of a half square, two squares and a half square, and two rows of four.
   Answer: 11.
   Options: 9, 10, 11, 12, 14.
   Trap: 12 (counted-items-not-values: counts each half as a whole square); 10 (missed-case: leaves out the two halves).
   Given: `{"ask": "area"}`, givens none; number options.
5. **Difficulty 5.** "Cut the cake into four parts of one shape, each with one strawberry. Which cut is right?"
   Picture: cut — a square cake of 4 by 4 squares, a strawberry (`fruit.strawberry`) at [1, 1], [0, 2], [1, 0] and [2, 2]. Options: choices of five cut scenes of the cake, each with its cut as `parts`: A four rows, "AAAA", "BBBB", "CCCC", "DDDD"; B four squares of 2 by 2, "AABB", "AABB", "CCDD", "CCDD"; C four corner shapes, "ABBB", "ABCC", "AADC", "DDDC"; D four corner shapes turned round the middle, "AABB", "CADB", "CADB", "CCDD"; E a row of four, two corner shapes and a square, "AAAA", "BCCC", "BCDD", "BBDD".
   Answer: D.
   Options: A, B, C, D, E.
   Trap: B (ignored-condition: cuts four equal squares and forgets the strawberries, two of which share one); E (half-checked: a strawberry and four squares in each part, but the parts have different shapes).
   Given: `{"ask": "right-cut", "k": 4}`, givens none; picture options (A)–(E), each a `cut` scene of the cake with its cut.

## Mistakes
- points-for-gaps: counts the cut lines where the question counts the pieces.
- off-by-one: counts one piece or one square too many or too few.
- ignored-condition: leaves out the cuts, or the strawberries each part must have.
- counted-the-picture-not-the-question: counts the squares where the question counts the pieces.
- half-checked: takes parts with as many squares but another shape, or the same shape but other things on them.
- wrong-shape: takes parts of different sizes for equal parts.
- turned-is-different: does not take a part turned round for the same part.
- judged-by-look: takes the piece that looks biggest, or parts that look even, without counting.
- answered-other-question: gives the squares of the whole shape, or the number of parts, or the number of pieces where the question asks for squares.
- reversed-relation: gives the smallest piece for the biggest, or the colour that covers less.
- missed-case: misses a piece, a part with no strawberry, the half squares, or one way of cutting.
- wrong-operation: halves once where four parts need halving twice, or doubles where it should halve.
- counted-items-not-values: counts each half square as a whole square, or each part of a colour as one whatever its size.
- stopped-early: cuts into two equal parts where the question asks for four.

## Ways
- count-in-order: counts the squares of each piece row by row. Good for the biggest piece and for a shape's squares.
- mark-off: colours each piece in its own colour as it is counted. Good for the pieces after cuts.
- act-it-out: draws the shape on squared paper, cuts it out, and lays one part on the other. Good for equal parts.
- try: checks each cut: the squares first, then the shape, then the things on each part. Good with picture options.
- draw: draws a cut on the shape and counts each part, or pairs up the half squares. Good for squares of each part and for half squares.
- halve-twice: finds a quarter of a number by halving it and halving the half: 20, then 10, then 5. The goal for four equal parts.

## How to explain
Colour each piece in its own colour, then count the colours: that is how many
pieces there are, however many lines were cut. For equal parts, count the squares
of each part first; if they differ, the cut is wrong. If they match, cut them out
in your head and lay one on the other: turn it if you must. Each part must also
have its strawberry. For four equal parts of 20 squares, share them in two, 10
and 10, then share each 10 in two: 5 each. Two half squares put together make one
whole square, so count the halves in pairs.

## Pictures
- grid draws a sheet of squares, at most 6 by 6: `cells` all "" (or `null` for a
  place left out at the edge) and `walls`, each `{cell, side}`, the thick lines
  of the cut, every wall running on until it parts the sheet, never on its edge;
  no doors, things, texts, "?" or path. For `right-cut` on a grid, the statement
  draws the sheet with no walls and each picture option draws the same cells
  with the walls of its cut.
- cut draws a shape on squared paper, `cells` of whole squares and, for `area`
  only, half squares cut along a diagonal ("./#", ".\#"), at most 6 rows by 6
  columns; `marks`, a thing such as a strawberry or a star in a square; no cut
  for `part-size`, `area` and `count-ways`; and for `right-cut` five picture
  options, each the same shape with its cut drawn as `parts`. Grade 2 needs
  these scenes in picture-kit's gallery: a shape of 16 to 36 squares in steps
  cut into four equal parts, a cake of 4 by 4 with a thing in four squares, and
  a house with half squares on its roof.
- dotgrid draws a shape on dot paper, a square lattice: the statement shows one
  shape, the figure to cut (a square, a rectangle or a shape with steps, with
  corners on the dots, its sides even so that it halves on dots); each picture
  option of `right-cut` shows the same lattice with shapes in style fill that
  together cover the figure exactly, cut along the lines of the dots and along
  the lines from corner to corner, each part shaded, two colours in turn. No
  labels on the shapes.
- shade draws a square cut into parts by straight lines — the lines across,
  down and from corner to corner —, each part a colour, for `compare`; no
  length, no number and no letter on it. Grade 2 needs the scenes of a square
  cut into halves and quarters, and quarters of those, two or three colours.
- The picture options of `right-cut` are drawn as a picture of choices, one
  scene of the statement's kind for each letter (A)–(E).
- Never drawn: the pieces in their colours, a count of squares, the right cut,
  a knife or scissors near a child or an animal. The solution picture draws the
  pieces each in its own colour, the right cut with its parts laid side by side,
  or the half squares paired.
- Read-off: the topic has no read-off question. The alts name every square,
  thick line, part, mark and colour; the cut alt counts the whole squares and
  the half squares of the shape, so `area` is asked only of a shape with half
  squares, whose key is no count in the alt. No alt says how many pieces there
  are, which part is biggest, which cut gives equal parts, or how big a part is.
- Every task shows its picture. A task the author turns to
  `show_picture: false` says the sheet and each cut in words, and keeps its
  scene, which the solver reads.

## Questions
- `pieces-after-cuts` (grid): how many pieces the sheet falls into when it is cut along its walls; question members none; givens none; reads every square and wall of a sheet of empty cells; a wall on the sheet's edge or one the sheet holds together across is refused, and so are doors; answers `{number}`.
- `largest-piece` (grid): how many squares the biggest piece holds; question members none; givens none; reads every square and wall, as `pieces-after-cuts`; two biggest pieces of one size are allowed, as the count is the same; answers `{number}`.
- `right-cut` (cut): the letter of the one picture option whose parts are equal — each another turned, turned over too only with `flip` — and `k` of them, each holding the same things; question members `k`, `flip`; givens none; reads the figure, its marks and every option, each a `cut` scene of the same figure with its `parts`, the statement's figure drawn uncut; answers `{letter}`. Two options alike, or none or two right, prove nothing.
- `right-cut` (grid, a question picture-kit is to build): the letter of the one picture option whose walls cut the sheet into pieces all of one shape — each another turned, turned over too only with `flip` — and `k` of them when the question names `k`. Question members `k` (2 to 9), `flip`; givens none. Reads the statement scene — a `grid` sheet of cells "" or `null` (a place left out reaching the edge), with no walls, doors, path, labels, texts or things — and the picture options (`choices`), each a `grid` scene of the same cells whose `walls` are its cut, every wall parting the sheet as `pieces-after-cuts` requires. Answers `{letter}`. Refused: a statement sheet with walls, which would draw a cut; an option whose cells differ from the statement's, or with doors, things or texts; a wall on an option's edge or one its sheet holds together across; two options with the same walls; none or two options that are right. A scene-less task is refused.
- `right-cut` (dotgrid, a solver picture-kit is to build): the letter of the one picture option whose shapes cut the statement's figure into `k` equal parts — each part another turned by a quarter or a half turn and moved, turned over too only with `flip`, so of one shape and one size; when `k` is left out, into equal parts of any number from 2. Question members `k` (2 to 8), `flip`; givens none. Reads the statement scene — a `dotgrid` of `lattice` square with exactly one shape, the figure, in style fill or band, no label — and the picture options (`choices`), each a `dotgrid` scene of the same `lattice`, `columns`, `rows` and `look`, its shapes in style fill, no labels, that together cover the figure exactly: no gap, no overlap, nothing outside it. The colours of the parts are never compared. Answers `{letter}`. Refused: a `triangle` lattice; a statement with more or fewer than one shape; an option whose shapes do not cover the figure exactly, or with a label; two options with the same set of shapes, whatever their colours and order; none or two options that are right. A scene-less task is refused.
- `part-size` (cut): how many squares each of `k` equal parts covers; question members `k`, `flip`; givens none; reads the figure, drawn uncut; a figure no such cut exists for has no answer and is refused, so the writer checks that the cut exists; answers `{number}`.
- `area` (cut): how many squares the figure covers, a half square counting a half; question members `of` (left out in this topic); givens none; reads the figure; answers `{number}`. In this topic the figure has an even number of half squares, so the key is a whole number.
- `count-ways` (cut): in how many ways the figure cuts into `k` equal parts along its lines, with `alike: true` counting once the cuts that a turn or a flip of the whole figure lays on each other; question members `k`, `flip`, `alike`; givens none; reads the figure, drawn uncut; answers `{number}`; only at difficulty 5, and the statement says whether cuts that are mirror images or turns of each other count once.
- `compare` (shade): which of two colours, `of`, covers more of the square, its word, or "the same"; question members `of`, the two colours' words; givens none; reads every part; answers `{text}`, so text options of colour words, "the same", and "It cannot be told" as a wrong option.

## Not allowed
- a sheet or a shape of more than 6 by 6 squares, or more than four parts;
- half squares outside `area` and the cuts of dot paper; a diagonal cut on squared paper (`cut` with `lines` diagonals) in this topic;
- `area` of a shape of whole squares only, whose count the alt says;
- a part that must be turned over to match the other, unless the statement says the parts may be turned over (`flip: true`, difficulty 4 and 5);
- two cuts among the options that are both right, or none;
- `count-ways` before difficulty 5, or a key of it over 10;
- a cut of a line, a log or a rope, which is posts-and-gaps;
- a number, a length or a letter on a picture of `compare`;
- a knife or scissors near a child or an animal.
