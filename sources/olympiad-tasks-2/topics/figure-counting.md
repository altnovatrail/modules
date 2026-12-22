---
id: figure-counting
title: Shapes to count
prerequisites: []
kinds: [countfig, dotgrid, grid]
picture: 100
solver: countfig
questions: [count-triangles, count-squares, count-rectangles]
read_off: []
answer: number
limits: {key: 20, largest-option: 25, board-side: 4}
---

## Idea
A picture is drawn with straight lines, with square cells, or with rubber bands
on a board, and the learner counts the triangles, the squares or the rectangles
in it. Not only the small pieces the lines cut count: so do the bigger shapes
made of two, three or more pieces, the whole picture among them, and the shapes
that hide inside one another. The learner also reads the question's word first,
as when counting things in a picture: "rectangles" takes in the squares, since a
square is a rectangle too; "squares" leaves out a long rectangle and a slanted
shape; a turned square is still a square. The olympiad step is the order of the
count: by size, smallest first, or by the lines a shape starts from, so that no
shape is missed and none is counted twice. Every answer is at most 20.

## The learner can
- name a triangle, a square and a rectangle, upright or turned, thin or fat;
- say that a square is a rectangle too, and that a long rectangle is no square;
- count the small pieces the lines cut a picture into, up to 12;
- find the shapes made of two, three and four pieces, and the whole picture;
- see that two big shapes may overlap and share a piece;
- count by size, smallest first, and add the counts of each size within 20;
- count the rectangles of a strip by its lines: the strips of one, of two, of three, then the whole;
- count only the bands of the kind asked among bands of other shapes.

## Harder
- one line inside the shape → two lines → three lines, crossing
- only small pieces → small pieces and the whole → shapes of one, two, three and four pieces
- shapes that do not overlap → two big shapes sharing a piece → a big triangle made of a triangle and a four-cornered piece
- triangles → squares → rectangles, the statement saying that a square counts too
- upright shapes → a turned square among them → a long rectangle or a slanted four-cornered shape among the squares, not to be counted
- a picture of lines → a shape of cells with places left out → bands on a board, some of them not the kind asked
- answers up to 6 → up to 12 → up to 20

## Examples
1. **Difficulty 1.** "Mia stretched rubber bands on a board. A square is a rectangle too. How many bands make a rectangle?"
   Picture: dotgrid — a board of 11 pegs across and 6 down, look board, five bands, each a colour of its own, no labels: a long red rectangle (0, 0), (3, 0), (3, 1), (0, 1); a blue square (5, 0), (7, 0), (7, 2), (5, 2); a tall green rectangle (9, 0), (10, 0), (10, 3), (9, 3); an orange triangle (0, 3), (3, 3), (1, 5); a purple four-cornered band with slanting sides (5, 3), (7, 3), (8, 5), (4, 5). No band touches another.
   Answer: 3 (the red, the blue and the green band).
   Options: 1, 2, 3, 4, 5.
   Trap: 2 (kind-too-narrow: leaves out the blue square, which is a rectangle too); 4 (wrong-shape: counts the purple band, whose sides slant).
   Given: `{"ask": "count-rectangles"}`, givens none; number options.
2. **Difficulty 2.** "Lena drew a big triangle and two lines inside it. How many triangles can you find?"
   Picture: countfig — points A (5, 0) at the top, B (0, 8), C (3, 8), D (7, 8) and E (10, 8) along the bottom; segments A–B, A–E, B–E, A–C and A–D, two lines from the top corner to the bottom side. No letters, no highlight.
   Answer: 6 (three small triangles, two of two pieces, and the whole).
   Options: 3, 4, 5, 6, 7.
   Trap: 3 (only-small: counts the three small triangles only); 5 (missed-case: misses the whole triangle, or one of the two made of two pieces).
   Given: `{"ask": "count-triangles"}`, givens none; number options.
3. **Difficulty 3.** "Kofi laid square tiles on the floor. How many squares can you find in his shape?"
   Picture: grid — 3 rows by 3 columns, the place at row 1, column 3 left out (`null`), every other cell "" (eight cells).
   Answer: 11 (eight small squares and three squares of four cells; the corner left out spoils the fourth).
   Options: 8, 9, 11, 12, 14.
   Trap: 8 (only-small: counts the small squares only); 12 (wrong-shape: takes the four cells round the missing corner, or the whole shape, for a big square).
   Given: `{"ask": "count-squares"}`, givens none; number options.
4. **Difficulty 4.** "A square window has four panes. A square is a rectangle too. How many rectangles can you find?"
   Picture: countfig — points at every crossing of 3 lines across and 3 lines down, A (0, 0), B (3, 0), C (6, 0), D (0, 3), E (3, 3), F (6, 3), G (0, 6), H (3, 6), I (6, 6); segments A–C, D–F, G–I, A–G, B–H, C–I.
   Answer: 9 (four small squares, four rectangles of two panes, and the whole window).
   Options: 4, 5, 8, 9, 10.
   Trap: 4 (kind-too-narrow: counts only the long rectangles of two panes and leaves out every square); 8 (missed-case: misses the whole window).
   Given: `{"ask": "count-rectangles"}`, givens none; number options.
5. **Difficulty 5.** "Ravi drew three lines inside a square. How many triangles can you find?"
   Picture: countfig — points A (0, 0), M (4, 0), B (8, 0), C (8, 8), N (4, 8), D (0, 8), and O (4, 4) where the lines cross; segments A–B, B–C, C–D, D–A, A–C, B–D and M–N: both lines from corner to corner and one line down the middle, through O.
   Answer: 12 (six small triangles, two of two pieces at the top and the bottom, and four halves of the square).
   Options: 6, 8, 10, 12, 14.
   Trap: 6 (only-small: counts the six small pieces only); 8 (missed-case: misses the small triangles the middle line cuts at the top and the bottom).
   Given: `{"ask": "count-triangles"}`, givens none; number options.

## Mistakes
- only-small: counts the smallest pieces the lines cut and no shape made of several, such as the whole.
- missed-case: misses a shape, most often one that overlaps another, crosses a line, or is the whole picture.
- double-count: counts the same shape twice, starting again from another corner or another line.
- wrong-shape: counts a shape of another kind: a long rectangle or a slanted four-cornered shape as a square or a rectangle, a four-cornered piece as a triangle, cells round a missing corner as a square.
- turned-is-different: does not count a turned square or an upside-down triangle as one.
- kind-too-narrow: counts only part of the kind asked: the long rectangles and not the squares, which are rectangles too; the upright squares and not the turned one.
- counted-the-picture-not-the-question: counts every band or every piece drawn when the question asks for one kind of shape.

## Ways
- count-in-order: counts by size, the shapes of one piece first, then of two pieces, then of three and four, then the whole, and adds. The goal from difficulty 3.
- list-in-order: lists the shapes by the lines they start from: for a strip, the shapes from its first line, then from its second, and so on; for triangles from one corner, each pair of lines from it. Good for difficulty 4–5.
- mark-off: shades each shape found on a copy of the picture, a new copy for each size, so none is counted twice. Good up to 8, slow beyond.
- point: runs a finger round a shape and counts its corners, and checks its sides: three corners make a triangle, four equal sides and square corners a square. Good for telling shapes apart.

## How to explain
Put your finger on a corner and run it along the lines: three corners and back to
the start make a triangle; four corners with square corners make a rectangle, and
if its four sides are equal it is a square as well. First count the little pieces
and write the number. Then put two pieces side by side with your hands and ask:
do they make the shape together? Then three, then four, then the whole picture,
writing a number for each size. Add the numbers at the end. When the question
says rectangles, count the squares too. Turn the page round: a square on its
corner is still a square.

## Pictures
- countfig draws every picture of lines: points, each with a name and a place
  `at` (every crossing of two lines is a point), and segments between named
  points. Every point lies on a segment: a point on none is a fact the solver
  does not read, and the gate refuses the task. `letters` and `dots` stay off,
  and `highlight` is never used in the statement. Keep the picture within 12
  small pieces and within three lines inside its outline.
- grid draws shapes of cells, with places left out: `cells` row by row, "" (or
  a `{"fill"}` colour and nothing else) for a cell of the shape and `null` for a
  place left out, at most 4 rows and 4 columns. Its squares are the blocks of 1
  by 1, 2 by 2 or 3 by 3 cells all on the shape, its rectangles every block of
  cells all on it. A grid counts squares and rectangles, never triangles. The
  solver refuses walls, doors, a path, labels, a text or a thing in a cell, and
  a place left out inside the shape: every place left out reaches the edge of
  the grid.
- dotgrid draws rubber bands on a board or shapes on dot paper: a square
  lattice of at most 13 by 11 pegs, look `board` or `dots`, shapes with
  corners, a colour each and style `band`, for "how many of the bands are
  triangles (squares, rectangles)". Each band counts by its corners: three make
  a triangle, four with square corners a rectangle, and with equal sides too a
  square, turned or not. Bands never touch, cross or lie one inside another: the
  solver refuses them, for their lines would make shapes of their own. Up to
  eight bands, two or three of them of another kind than the one asked.
- No picture options: every question answers a number.
- Never drawn: a count, a shape shaded or outlined in the statement, letters
  that list the shapes. The solution picture draws the same picture again with
  the counted shapes shaded, one picture for each size (countfig `highlight`),
  or the found squares of a grid filled in colour.
- Never written in a statement: "diamond", which a child takes for a turned
  square; the statement says "square", "rectangle" or "shape".
- Read-off: the topic has no read-off question. The alt lists the points and the
  lines, the cells and the places left out, or the corners of each band, never a
  shape or a count, so every question keeps its key step out of both the picture
  and the alt.
- Every task shows its picture. A task the author turns to
  `show_picture: false` says the picture in words — the outline and each line
  inside it and where it goes — and the child draws it; it keeps the same hidden
  scene, which the solver reads.

## Questions
- `count-triangles` (countfig): how many triangles the picture holds, with sides along its lines and corners at its points; question members none; givens none; reads a `countfig` scene, every point on a line and every segment, or a `dotgrid` scene, every shape, a shape of three corners being a triangle; a `grid` is refused, and so is a task with no scene; answers `{number}`, so number options.
- `count-squares` (countfig): how many squares the picture holds, a turned square too; question members none; givens none; reads a `countfig` scene, every point on a line and every segment; a `grid` scene, every cell of the shape, a square being an n-by-n block of cells all on it; or a `dotgrid` scene, every shape, a square being a shape of four equal sides and square corners; no scene is refused; answers `{number}`, so number options.
- `count-rectangles` (countfig): how many rectangles the picture holds, every square among them; question members none; givens none; reads a `countfig` scene, every point on a line and every segment; a `grid` scene, every block of cells all on the shape; or a `dotgrid` scene, every shape of four corners with square corners, turned or not; no scene is refused; answers `{number}`, so number options. The statement says that a square is a rectangle too wherever the picture holds a square.

## Not allowed
- a key over 20, or an option over 25;
- a grid of more than 4 rows or 4 columns, or a picture of more than 12 small pieces;
- a picture whose lines nearly meet or cross at a place that is no point, so that a shape may or may not be there;
- counting shapes of two kinds at once ("triangles and squares together");
- a question about rectangles over a picture with a square in it that does not say a square counts too;
- shapes so thin or so small that a child cannot see them as triangles or squares;
- a grid with a hole inside its shape, or with anything in its cells but a colour;
- bands on a board that touch, cross or lie one inside another;
- counting segments, or counting things that are not shapes: the topic counts triangles, squares and rectangles.
