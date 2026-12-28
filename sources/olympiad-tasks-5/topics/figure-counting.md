---
id: figure-counting
title: How many figures
prerequisites: [patterns]
kinds: [countfig, grid, dotgrid]
picture: 100
solver: [countfig, enumerate]
questions: [count-segments, count-triangles, count-squares, count-rectangles, count-of-size, count-on-dots, group-from-pairs]
read_off: []
answer: number
limits: {key: 500, largest-option: 1000, board-side: 8, "asks:count-on-dots": {most: 0, until: 1}, "asks:group-from-pairs": {most: 0, until: 2}}
---

## Idea
How many rectangles are in a grid, the large ones too? Counting them one by one soon loses some and takes others twice. The step of this topic is to ask what MAKES a figure. A segment on a line is made by its two ends, so 5 points give 5 × 4 ÷ 2 = 10 segments: each point goes with 4 others, and each segment has been counted from both its ends.
A rectangle in a grid is made by two of the upright lines and two of the level lines. In a grid of 2 rows and 3 columns there are 3 level lines and 4 upright ones: 3 choices of two level lines, 6 choices of two upright ones, and each goes with each, 3 × 6 = 18 rectangles.
A triangle with its top in a common corner is made by two of the lines from that corner and one line across. With 4 lines from the corner and 2 lines across there are 6 × 2 = 12.
Squares need two sides alike, so they go by size: in a grid of 3 by 4 there are 12 of side 1, 6 of side 2 and 2 of side 3, 20 in all, and each size has one row and one column of places fewer.
The learner thus counts CHOICES and multiplies, and checks on a small case. Grade 2 counted such figures one by one, up to twenty, and grades 3 and 4 had no such topic: that listing is left to them, and nothing is absorbed. A figure that grows from stage to stage is patterns', how large a figure is area's, how many ways to choose people or digits enumeration's, and matches of teams tournaments'.

## The learner can
- count the segments between the points of a line by two ends, and halve;
- count the triangles that lines from one corner and lines across make, as pairs of lines times lines across;
- count the rectangles of a grid of up to 8 columns by two lines each way;
- count the squares of a grid by size, and say how many places each size has;
- take off the figures that would need a missing corner;
- count only the figures of one size, laid both ways, or only those that hold a coloured square;
- find the squares that slant on a field of dots, by the upright square round them;
- go back from the number of segments to the number of points.

## Harder
- segments on one line, 6 to 9 points (difficulty 1) → on two lines that cross (2) → in the lines of a grid, line by line (3) → how many points make so many segments (3 and 4)
- triangles from one corner, one line across, 5 to 7 lines from the corner, or two such fans (1) → two fans on one shared line, as a kite's frame (3) → two or three lines across (2 to 4)
- rectangles of a strip of one or two rows (1 and 2) → of a grid of 3 to 5 rows (3) → without a corner square, or in a stair or an L of squares (4 and 5)
- squares of a small grid by size (2) → of a long one, 4 by 7 (3) → of a grid with places left out (4)
- figures of one size, 2 by 3, laid both ways (2 and 3) → rectangles or squares that hold the coloured square (3 and 4) → that do NOT hold it, by the whole less those (5)
- squares on a field of dots, upright ones only (2) → slanting ones too, 4 by 4 dots (3) → 5 by 5 or a long field (4)
- triangles of every size on triangle paper, side 3 (2) → side 4 or 5, those that point down too (4)
- the pool and the reference tasks, about: 4 of segments, 4 of lines from a corner, 5 of rectangles in a whole grid, 3 of squares by size, 3 with places left out, 2 on dots, 2 with a coloured square, 1 of one size, 2 on triangle paper.
- stories, short ones: a window with panes, a chessboard's corner, a net of a fence, squared paper, stops on a bus line and the tickets between them, a fan, a kite's frame, pegs on a board, a tiled wall with a lamp in one tile, a garden trellis.

## Examples
1. **Difficulty 1.** "Look at the points on the line. Each two of them are the ends of a segment. How many segments are there in all?"
   Picture: `countfig`, `dots` true, no letters: points A (0, 0), B (2, 0), C (4, 0), D (6, 0), E (8, 0), F (10, 0) and G (12, 0), one segment A–G. Solution picture: the same with letters.
   Answer: 21 (7 × 6 ÷ 2; or 6 + 5 + 4 + 3 + 2 + 1). Options: 6, 11, 20, 21, 42.
   Trap: 6 (only-small: counts only neighbours); 42 (pairs-not-halved: counts each segment from both ends); 20 (missed-case: forgets the whole line); 11 (missed-case: counts those of one and of two parts, 6 + 5).
   Given: `{"ask": "count-segments"}` (countfig), no givens; number options.
2. **Difficulty 2.** "A square is a rectangle too. How many rectangles of every size are there in this grid?"
   Picture: `grid`, 2 rows of 5 cells, every cell "". Solution picture: the same grid as `countfig` with one rectangle of 2 by 3 shaded.
   Answer: 45 (3 choices of two level lines, 15 of two upright lines, 3 × 15). Options: 10, 31, 44, 45, 90.
   Trap: 10 (only-small: counts the small squares); 31 (kind-too-narrow: leaves out the 14 squares); 44 (missed-case: forgets the whole grid); 90 (pairs-not-halved: takes 6 × 5 for the pairs of upright lines).
   Given: `{"ask": "count-rectangles"}` (countfig), no givens; number options.
3. **Difficulty 3.** "Four of these dots can be the corners of a square. The square may stand straight or slant. How many different squares can be made?"
   Picture: `dotgrid`, lattice `square`, look `dots`, 4 columns and 4 rows, no shapes. Solution picture: the same dots with one slanting square, corners (1, 0), (3, 1), (2, 3) and (0, 2).
   Answer: 20 (upright 9 + 4 + 1 = 14; slanting 4 in the squares of side 2 and 2 in the one of side 3). Options: 9, 14, 18, 20, 36.
   Trap: 9 (only-small: counts the smallest squares); 14 (turned-is-different: leaves out all that slant); 18 (missed-case: misses the two large slanting ones); 36 (wrong-shape: counts every upright rectangle, 6 × 6).
   Given: `{"ask": "count-on-dots"}` (countfig), no givens; number options.
4. **Difficulty 4.** "Lines run down from the top corner of a big triangle, and other lines run across it. How many triangles of every size are there?"
   Picture: `countfig`, no letters: A (8, 0) at the top; five lines from A down to (0, 13), (4, 13), (8, 13), (12, 13) and (16, 13); three lines across at the heights 5, 9 and 13, with a point at each of the 15 crossings, as (4.92, 5), (6.46, 5), (8, 5), (9.54, 5), (11.08, 5). Solution picture: the same with one triangle shaded.
   Answer: 30 (two of the five lines from the corner, 10 choices, and one of three lines across). Options: 10, 12, 27, 30, 60.
   Trap: 12 (only-small: takes only neighbour lines, 4 for each line across); 10 (missed-case: counts only those that reach the bottom); 27 (missed-case: forgets the widest triangle at each line across); 60 (pairs-not-halved: takes 5 × 4 for the pairs of lines).
   Given: `{"ask": "count-triangles"}` (countfig), no givens; number options.
5. **Difficulty 5.** "One corner square is missing from this grid. A square is a rectangle too. How many rectangles of every size are there?"
   Picture: `grid`, 4 rows of 6 cells, the cell at row 1, column 6 left out (`null`), every other cell "". Solution picture: the same grid with the block of rows 2 to 4 and columns 4 to 6 in orange.
   Answer: 186 (the full grid holds 10 × 21 = 210; those that need the corner reach up to the top row, with 4 heights to choose, and out to the last column, with 6 widths, 4 × 6 = 24). Options: 23, 140, 186, 209, 210.
   Trap: 23 (only-small: counts the small squares); 210 (wrong-shape: counts those that would need the missing corner); 209 (missed-case: takes off the corner square alone and forgets the larger ones that need it); 140 (kind-too-narrow: leaves out the 46 squares).
   Given: `{"ask": "count-rectangles"}` (countfig), no givens; number options.

## Mistakes
- only-small: counts the smallest pieces, or the figures between neighbour lines, and none made of several.
- missed-case: forgets a size, the whole figure, or the larger ones that need the missing place.
- pairs-not-halved: takes each point with every other and forgets that every pair came twice.
- kind-too-narrow: counts the long rectangles and leaves out the squares, which are rectangles too.
- turned-is-different: leaves out squares that slant, triangles that point down, or a size laid the other way.
- wrong-shape: counts rectangles for squares, or a figure that would need a place that is not there.
- double-count: counts one figure again from another corner or in another size.

## Ways
- two-lines-each-way: chooses two lines across and two lines down, or two lines from a corner and one across, and multiplies. The goal for this topic.
- count-in-order: goes by size, the smallest first, and counts how many places each size has. The goal for squares and for triangle paper.
- list-in-order: all pairs with the first line, then with the second, and so on. Good for seeing why the pairs are halved.
- mark-off: shades one figure of each size and ticks the size when it is counted. Good for slanting squares.
- point: goes round one figure with a finger and names the lines it lies on. Good for a first look.

## How to explain
Show me one rectangle, any you like, and run your finger round it. Which lines did you walk along? Two that go down and two that go across, always. So you need not hunt for rectangles: choose the lines, and the rectangle is there. How many ways are there to choose two lines that go down? Take the first with each of the others, then the next, and do not take a pair twice. Now do the same for the lines across. Every choice here goes with every choice there. Try it on a tiny grid, where you can also count by hand. Do both ways give the same? If a corner is missing, ask which rectangles would have needed it.

## Pictures
- `countfig`: points, each a capital letter, perhaps with one digit, and a place, x to the right and y down, inside a square of 20 units; segments between named points. At most 30 points and 60 segments: a grid of 4 by 5 squares, triangle paper of side 6, or 7 lines from a corner with 3 lines across. Every crossing is a point, and every point lies on a line. Two lines leave a point at least 10 degrees apart.
- The places have at most 2 decimals and lie on their lines: a point rounded off its line is refused by name. Triangle paper has rows 2.6 apart and points 3 apart. Lines from a corner have it at (9, 0) and lines across at the heights 4, 8 and 12, with the seven lowest points 3 apart, or five of them 4.5 apart. A slanting square or rectangle whose corners are rounded can still be lost from the count without a word: give it whole places.
- `grid`: up to 8 rows and 8 columns here, `cells` "" for a square and `null` for a place left out, which must reach the edge; one cell may have a colour for the coloured square. It counts squares and rectangles only. On a phone seven or eight columns are the most.
- `dotgrid`: a field of dots, lattice `square`, look `dots` or `board`, 3 to 6 each way, no shape drawn; the solution alone draws one.
- Every task shows its picture, but for one or two that ask how many points make so many segments.
- Never drawn: a figure shaded as an example, letters that list the figures, two sizes in two colours, a slanting square.
- Read-off: none. The words of a picture name the points and lines, or the rows and columns, never a count of figures.
- The solution's picture shades ONE figure, by `highlight` of `countfig` or a block of coloured cells, and the solution's words tell the count by lines or by sizes.

## Questions
- `count-segments` (countfig): the segments between two points along the lines; reads a `countfig` scene, every point and line; answer {number}. Two lines of 5 and 4 points that cross in one of them give 16. The statement says that the ends are marked points.
- `count-triangles` (countfig): the triangles with sides along the lines; reads a `countfig` scene; answer {number}. Triangle paper of side 4 gives 27, of side 5 it gives 48. A `grid` is refused.
- `count-squares` and `count-rectangles` (countfig): reads a `countfig` scene, or a `grid`, every cell of it; answer {number}; a square is a rectangle too. Grid 8 by 8 gives 204 squares; a stair of 1, 2, 3 and 4 squares gives 35 rectangles. A place left out inside the grid, a thing, a text or a wall in it is refused. No members, no givens.
- `with` (a member of `count-squares` and `count-rectangles`): `"with": [2, 3]`, a row and a column of a `grid`, counted from 1 at the top left: only the figures that hold this cell are counted; with `"without": true` beside it, those that do not hold it. The cell is the one coloured cell of the grid, so that the picture shows it; without `with` a colour is a mark that counts nothing. Refused: a cell left out or outside the grid, one with no colour, a second coloured cell, `without` alone, a `countfig` or `dotgrid` scene. It reads every cell. Answer {number}. Example: 4 rows of 5, the coloured cell at [2, 3], rectangles: 6 choices of rows, 9 of columns, 54; without, 96.
- `count-of-size` (countfig): how many places a block of one size has in a `grid`; question `{"ask": "count-of-size", "size": [2, 3]}`, rows and columns of the block, each 1 to 8, and `"turned": true` where it may lie the other way too. No givens. It reads every cell; the block lies on cells of the figure alone, so places left out at the edge count against it. Answer {number}. Refused: a scene of another kind, a grid with walls, texts or things, a place left out inside it, `turned` for a square block, a block that fits nowhere. Example: 5 rows of 7, size [2, 3], turned: 4 × 5 + 3 × 6 = 38; without turned 20.
- `count-on-dots` (countfig): how many squares have their four corners on the dots of a field; question `{"ask": "count-on-dots"}`, with `"stand": "straight"`, its only value, where upright ones alone count, left out where slanting ones count too. No givens. It reads `columns` and `rows` of a `dotgrid` scene with lattice `square` and no shapes, each 2 to 7. Answer {number}. Refused: a field with shapes, a triangle lattice, another kind of scene. Examples: 4 by 4 dots give 20, straight 14; 5 by 5 give 50; 6 columns and 4 rows give 40.
- `group-from-pairs` (enumerate): how many points on a line make so many segments; question `{"ask": "group-from-pairs"}`; givens `{"pairs": 45}`; no scene, so no picture; answer {number}: 10. At most two tasks. No answer where no count makes just so many.

## Not allowed
- a grid of 3 by 4 with all its rectangles, which stands in the plan of this course;
- a key over 500, a grid over 8 by 8, rectangles of a grid over 6 by 6, more than 7 lines from a corner or 3 lines across;
- a question about rectangles that does not say a square counts too; "figures" with no word of which kind;
- a field of dots at difficulty 1, or how many points make so many segments below 3;
- slanting squares that the statement does not allow in words, or a field of dots over 5 by 5 with them;
- lines that nearly meet, a crossing that is no point, a figure too thin to see;
- counting two kinds at once, or parallelograms and other four-cornered shapes, whose name the child may not know;
- triangle paper of side over 5: too long to count by hand;
- a figure that grows by stages: patterns'; how many small squares lie inside: area's; pairs of people, digits or teams: enumeration's and tournaments';
- the rule "choose two lines each way" told in the statement; a formula, a factorial, or the word "combinations".
