---
id: figure-counting
title: How many triangles or squares
prerequisites: [count-objects, cutting]
kinds: [countfig, grid, dotgrid]
picture: 100
solver: countfig
questions: [count-triangles, count-squares]
read_off: []
answer: number
limits: {key: 8, largest-option: 12}
---

## Idea
A figure is drawn with a few straight lines, and the learner counts the
triangles or the squares in it: not only the small pieces the lines cut, but
also the bigger figures made of two or more pieces, the whole figure among
them. The olympiad step is to see that figures overlap and share pieces, that a
big triangle can be made of a triangle and a piece that is not one, that a big
piece is not always a square, and that a turned square is still a square. The
child counts in an order, smallest first, so that no figure is missed and none
is counted twice. Every answer is at most eight.

## The learner can
- name a triangle and a square, upright or turned, thin or fat;
- count the small pieces the lines cut a figure into;
- see the whole figure as one more figure;
- find a figure made of two pieces side by side, and of three;
- see that two big figures may overlap and share a piece;
- count by size, smallest first, and check that every figure was counted once.

## Harder
- one line inside the figure → two lines → three lines
- only small pieces to count → small pieces and the whole → figures of one, two and three pieces
- figures that do not overlap → two big figures sharing a piece → a big figure made of a triangle and a four-cornered piece
- upright squares → a turned square among them → a long rectangle or a squashed diamond (sides equal, corners not square) among the squares, not to be counted
- a figure of lines → a figure of cells, some places left out → shapes on a board, some of them not the kind asked
- answers up to 3 → up to 5 → up to 8

## Examples
1. Difficulty 1.
   Statement: "One line is drawn inside the big triangle. How many triangles can you see?"
   Picture: countfig. Points C (3, 0) at the top, A (0, 8) and B (9, 8) at the
   bottom, M (1.5, 4) halfway up the left side; segments A–B, B–C, C–A (through M)
   and B–M, a line from the bottom right corner to the middle of the left side.
   No letters, no highlight. Facts: triangles 3.
   Given: `{"ask": "count-triangles"}`, givens none; number options.
   Answer: 3 (the two parts and the whole triangle).
   Options: 1, 2, 3, 4, 5.
   Trap: 2 (only-small: counts the two parts and forgets the whole); 4 (double-count: counts the whole once more from another corner).

2. Difficulty 2.
   Statement: "Rubber bands are stretched on the board. How many bands make a square?"
   Picture: dotgrid, square lattice of 9 columns and 5 rows, look board, five
   shapes in style band, each a colour of its own and no labels:
   an upright square (0, 0), (2, 0), (2, 2), (0, 2);
   a turned square (4, 0), (5, 1), (4, 2), (3, 1);
   a long rectangle (6, 0), (8, 0), (8, 1), (6, 1);
   a triangle (0, 3), (2, 3), (0, 4);
   a four-cornered shape that is no square (4, 3), (6, 3), (7, 4), (3, 4).
   No band touches another.
   Given: `{"ask": "count-squares"}`, givens none; number options.
   Answer: 2 (the upright square and the turned one).
   Options: 1, 2, 3, 4, 5.
   Trap: 1 (turned-is-different: does not take the turned square for a square); 3 (wrong-shape: counts the long rectangle too).

3. Difficulty 3.
   Statement: "How many squares can you find in these steps?"
   Picture: grid of 3 rows and 3 columns, a staircase of six cells: row 1
   holds its first cell, row 2 its first two, row 3 all three; the other three
   places are left out (`null`). Every cell is empty, "".
   Given: `{"ask": "count-squares"}`, givens none; number options.
   Answer: 7 (six small squares, and the big square of four cells at the bottom left).
   Options: 5, 6, 7, 8, 9.
   Trap: 6 (only-small: counts the small squares only); 8 (wrong-shape: takes the three cells round the corner at the bottom right for a big square, though a cell of it is missing).

4. Difficulty 4.
   Statement: "A square has a line from corner to corner. Another line goes down its middle. How many triangles are there?"
   Picture: countfig. Points A (0, 0), M (2, 0), B (4, 0), C (4, 4), N (2, 4),
   D (0, 4), and O (2, 2) where the lines cross; segments A–B, B–C, C–D, D–A,
   A–C, M–N. Facts: triangles 4.
   Given: `{"ask": "count-triangles"}`, givens none; number options.
   Answer: 4 (the small ones A M O and O N C, and the big halves A B C and A D C, each a small triangle with a four-cornered piece).
   Options: 2, 3, 4, 5, 6.
   Trap: 2 (only-small: sees only the two small triangles); 6 (wrong-shape: counts the two four-cornered pieces as triangles too).

5. Difficulty 5.
   Statement: "How many squares are there in this picture?"
   Picture: countfig, the lines of 2 rows of 3 cells: points at every crossing,
   from (0, 0) to (3, 2), three lines across and four down. Facts: squares 8.
   Given: `{"ask": "count-squares"}`, givens none; number options.
   Answer: 8 (six small squares, and two big squares of four cells, the left one and the right one, which share the middle column).
   Options: 6, 7, 8, 9, 11.
   Trap: 7 (missed-case: finds one big square and misses the other, which overlaps it); 6 (only-small: counts the small squares only).

## Mistakes
- only-small: counts the smallest pieces the lines cut and no figure made of several.
- missed-case: misses a figure, most often one that overlaps another or crosses a line.
- double-count: counts the same figure twice, starting again from another corner.
- wrong-shape: counts a figure of another kind: a long rectangle or a squashed diamond as a square, a four-cornered piece as a triangle, three cells round a corner as a square.
- turned-is-different: does not count a turned square or an upside-down triangle as one.

## Ways
- count-in-order: counts by size, the figures of one piece first, then of two pieces, then of three, then the whole. The goal from difficulty 3.
- mark-off: colours each figure found on a copy of the drawing, a new copy for each, so none is counted twice. Good in grade 1, slow for eight.
- list-in-order: lists the figures by their corners, one corner fixed first, so none is missed. Good for difficulty 4–5.
- point: touches each corner of a figure while saying "one, two, three" to check that it is a triangle. Good for telling shapes apart.

## How to explain
Put your finger on a corner and run it along the lines: three corners and back
to the start make a triangle. First count the little pieces, one by one, and
write the number. Then put two pieces side by side with your hands and ask: do
they make a triangle, or a square, together? Last, look at the whole drawing: it
counts too. A square has four equal sides, so a long piece is not one, and a
big square of cells needs every one of its cells. Turn the page round: a square
on its corner is still a square.

## Pictures
- countfig draws every figure of lines: points (each with a name and a place
  `at`, crossings of lines included as points), segments between named points,
  and facts with the count the task asks (triangles or squares), which the
  check counts itself. Every point lies on a segment: a point on none is a fact
  the solver does not read, and the gate refuses the task. `letters` stays off
  unless the statement names corners; `highlight` is never used in the
  statement. A figure of lines counts its triangles and its squares, a turned
  square too.
- grid draws figures of cells, with places left out of them: `cells` row by
  row, "" (or a `{"fill"}` colour and nothing else) for a cell of the figure and
  null for a place left out of it, so a cross or a staircase of cells shows
  with all its inner lines. Its squares are every block of 1 by 1, 2 by 2 or 3
  by 3 cells all on the figure. A grid counts squares only, never triangles.
  The solver refuses a grid with walls, doors, a path, labels, a text or a thing
  in a cell, and a place left out inside the figure (a hole the figure goes all
  round, whose outline would draw a square of its own): every place left out
  reaches the edge of the grid.
- dotgrid draws rubber bands on a geoboard or shapes on dot paper (lattice
  square, look board or dots, shapes with corners, colour and style band), for
  "how many of the shapes are squares (triangles)". Each shape counts by its
  corners: three make a triangle, four with square corners and equal sides a
  square, turned or not. Bands never touch, cross or lie one inside another:
  the solver refuses such shapes, whose lines make figures of their own.
- Never drawn: a count, a figure shaded or outlined in the statement, letters
  that list the figures. The solution picture draws the same figure again with
  the counted figures shaded one at a time (countfig `highlight`, one picture per
  size), or the found squares of a grid filled in colour.
- Never written in a statement: "diamond", which a child of six takes for a
  turned square; the statement says "square" or "shape".
- Read-off: the topic has no read-off question. The alt lists the points and the
  lines, the cells and the places left out, or the corners of each band, never a
  figure, so every question keeps its key step out of both the picture and the
  alt. A read-off question, where one comes, is at most a quarter of a topic's
  tasks.
- Every task shows its picture. A task the author turns to `show_picture: false`
  says the figure in words: the shape, each line inside it and where it goes,
  ("a square with a line from the top-left corner to the bottom-right corner"),
  and the child draws it; it keeps the same hidden scene, which the solver reads.

## Questions
- `count-triangles` (countfig): how many triangles the figure holds; question members none; givens none; reads a `countfig` scene — every point on a line and every segment, triangles with sides along the lines and corners at the points — or a `dotgrid` scene, every shape, a shape of three corners a triangle; a `grid` is refused; no scene is refused; answers `{number}`, so number options.
- `count-squares` (countfig): how many squares the figure holds, a turned square too; question members none; givens none; reads a `countfig` scene, every point on a line and every segment; a `grid` scene, every cell of the figure, a square every n-by-n block of cells all on it; or a `dotgrid` scene, every shape, a square a shape of four equal sides and square corners; no scene is refused; answers `{number}`, so number options. matchsticks counts its squares by the same counting.

## Not allowed
- more than eight figures to count, or an option over twelve;
- a figure whose lines nearly meet or cross at a place that is no point, so
  that a figure may or may not be there;
- counting figures of two kinds at once ("triangles and squares together");
- a question about rectangles that does not say whether a square counts;
- figures so thin or so small that a child cannot see them as triangles;
- a grid with a hole inside its figure, or with anything in its cells but a colour;
- bands on a board that touch, cross or lie one inside another.
