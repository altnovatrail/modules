---
id: figure-counting
title: How many figures?
prerequisites: [enumeration]
types: [count-by-the-middle, count-by-turning, figures-by-points, rectangle-by-diagonals, gaps-round-a-circle]
kinds: [dotgrid, countfig, chords, graph, choices, grid, line]
picture: 70
solver: [countfig, chords, graph, enumerate]
questions: [count-on-dots, count-triangles, count-by-points, point-triangles, point-rectangles, different-shapes, same-shape, trips, how-many-numbers, group-from-pairs]
read_off: []
answer: both
limits: {key: 1000}
---

## Idea
How many figures are there, when nobody can point at them one by one? Grade 5 chose lines: two across and two down make a rectangle. That is known here. Grade 6 asks what else fixes a figure: its middle, one of its kind and a turn, three points, two diagonals, or the gaps between its corners. Whoever finds this counts short choices, not figures.

`count-by-the-middle`: every figure of the kind has just one middle: a corner, a digit, a road. Fix it, and the two ends no longer depend on each other, so multiply; then add over all middles. Numbers of three digits with the largest one in the middle: with 4 in the middle the first digit is 1, 2 or 3 and the last 0 to 3, 3 × 4 = 12. The step is wanted where the two ends have a rule with the middle and none with each other. A triangle with two equal sides has such a middle too, the tip: its ends are two dots equally far from it. In `figures-by-points` three points on a line are thrown out; here the middle is what one begins with.

`count-by-turning`: the drawing falls on itself when it is turned. So find one triangle of each kind, and multiply by the number of places it takes as it turns. A square with both diagonals: one small triangle and one of half the square, 4 places each, 8. A figure that falls on itself sooner, such as the whole, counts only as often as its places differ. The step is wanted where there are many sizes and a regular drawing. In `gaps-round-a-circle` turned figures count as one; here each of them counts.

`figures-by-points`: any three points are the corners of a triangle, but for those on one line. So count all threes, then take off the flat ones, line by line. Four points on one line and two beside it: 20 threes, 4 flat ones, 16 triangles. The step is wanted where points are given and the sides need not be drawn; the flat threes on slanting lines are easily missed.

`rectangle-by-diagonals`: the two diagonals of a rectangle are equally long and have the same middle, and any two such lines make one. On a circle they are two lines through the centre. So choose two of those, not four corners: six points at equal gaps, three lines through the centre, 3 rectangles. Half a rectangle is a right-angled triangle, and its longest side goes through the centre. The step is wanted where no lines run across and down. In `figures-by-points` bad threes are taken off; here the good ones are built.

`gaps-round-a-circle`: write a figure on a circle as the gaps between its corners. Their sum is known, and figures that fit on each other have the same gaps, read round from another corner or the other way. Triangles on six points: 1 + 1 + 4, 1 + 2 + 3 and 2 + 2 + 2, so three kinds. With four corners the order of the gaps matters too: 1, 1, 2, 2 is not 1, 2, 1, 2. The step is wanted where figures that fit on each other count once.

## The learner can
- fix the middle of a figure and multiply the choices for its two ends;
- add the counts of all middles, and group middles that have the same count;
- find one figure of each kind, and say how many places it takes as the drawing turns, sometimes only one;
- count all threes of points and take off those on one line, slanting lines too;
- build rectangles from two equal lines with one middle, and right-angled triangles from one line through the centre;
- write a figure on a circle by its gaps, and see whether two rows of gaps are the same;
- list all rows of gaps with a given sum.

## Harder
- `count-by-the-middle`: right-angled triangles on 3 by 3 dots: 36 (1) → three-digit numbers with the smallest digit in the middle: 285; trips of two roads on a map of nine villages, three by three, the village in the middle fixed: 22 (2) → numbers with the largest digit in the middle and three different digits: 204; triangles with two equal sides on 4 by 3 dots, the tip fixed: 68 (3) → trips of three roads on a map of eight villages, three roads at each, the road in the middle fixed: 48 (4)
- `count-by-turning`: a square with both diagonals and both middle lines: 16 triangles (1) → a square with a line from each corner to a side: 12; a five-pointed star: 10 (2) → a triangle with equal sides and a line from each corner to a third of the opposite side: 17, for two triangles stay where they are (3) → a square in a square, corners on the middles of its sides, and both diagonals: 20, where one kind and its mirror make eight; six points of a ring, each joined to the next and to the next but one: 32, and two of them turn into each other (4)
- `figures-by-points`: 4 points on one line and 3 on another beside it: 30 (1) → a corner with 4 points on one arm and 3 on the other, and the corner point too: 42 (2) → the ten points of a star: 100; 2, 3 and 4 points on the sides of a triangle, no corner marked: 79 (3) → the 15 points of triangle paper of side 4: 407, for three flat threes lie where no line is drawn (4) → a field of 4 by 4 dots, with long and short slanting lines: 516 (5)
- `rectangle-by-diagonals`: 8 points on a circle: 6 (1) → straight paths through the centre of a round park, a gate at both ends, and the gates are the corners of 28 rectangles: 8 paths (2) → 12 points without the squares: 12; a ring of twelve places, ten of them with a lamp: 10 (3) → right-angled triangles on 12 points: 60 (4) → rectangles on 4 by 4 dots, slanting ones too: 44 (5)
- `gaps-round-a-circle`: which of five drawn figures fits on the one in the picture; different triangles on 8 points: 5 (2) → bracelets of 3 red and 6 white beads: 7; triangles with two equal sides at least on 12 points: 5 (3) → bracelets of 4 red and 4 white beads: 8 (4) → figures with four corners on 9 points: 10 (5)
- stories: pegs on a board, a net of ropes, villages and roads, a paper star, a kite, a window with a pattern, hooks on a hoop, lamps round a pond, a bracelet, seats round a table, a wire star

## Examples
1. **Difficulty 1, `count-by-the-middle`.** "The dots in the picture stand in straight rows and columns. Three of them are the corners of a triangle with a right angle. One of its short sides lies along a row, and the other one lies along a column. How many such triangles are there?"
   Picture: dotgrid — lattice `square`, look `dots`, 3 columns and 3 rows, no shapes. Solution picture: the same with one triangle, its right angle at a corner dot.
   Answer: 36 (the dot with the right angle is the middle; in its row there are 2 other dots, in its column 2 as well, 2 × 2 = 4 triangles; there are 9 such dots, 9 × 4). Options: 9, 16, 32, 36, 72.
   Trap: 9 (missed-case: finds one triangle for each dot); 16 (only-small: counts only triangles with two sides of one step); 32 (missed-case: forgets the dot in the centre); 72 (order-counted: counts each pair of short sides in both orders).
   Given: `{"ask": "count-on-dots", "shape": "right-triangle", "stand": "straight"}` (countfig), no givens; number options.
2. **Difficulty 2, `count-by-turning`.** "In this square a line runs from each corner to the middle of a side. How many triangles of every size can you find in the drawing?"
   Picture: countfig, no letters — A (0, 0), B (14, 0), C (14, 14), D (0, 14), E (14, 7), F (7, 14), G (0, 7), H (7, 0), J (11.2, 5.6), K (8.4, 11.2), L (5.6, 2.8) and M (2.8, 8.4); the sides of the square and the lines A–E, B–F, C–G and D–H. Solution picture: the same with the triangle A, B, E shaded.
   Answer: 12 (a quarter turn brings the drawing onto itself; at one corner there are three kinds, a small, a middle and a large triangle, and each kind has 4 places: 3 × 4). Options: 3, 4, 8, 9, 12.
   Trap: 3 (missed-case: finds one of each kind and does not turn it); 4 (only-small: counts only the smallest pieces); 8 (missed-case: misses one of the three kinds); 9 (only-small: counts the nine pieces of the drawing, and those with four corners too).
   Given: `{"ask": "count-triangles"}` (countfig), no givens; number options.
3. **Difficulty 3, `figures-by-points`.** "The five lines of this star meet in ten points. Choose three of the ten points as the corners of a triangle. Its sides need not be drawn in the star. But the three points must not lie on one straight line. How many different triangles can you choose?"
   Picture: countfig, `dots` true, no letters — A (7.98, 0.04), B (12.75, 14.7), C (15.69, 5.64), D (3.22, 14.7), E (0.27, 5.64), F (10.93, 9.1), G (7.98, 11.24), H (5.04, 9.1), J (9.8, 5.64) and K (6.16, 5.64); the lines A–B, C–D, B–E, D–A and E–C. Solution picture: the same with letters.
   Answer: 100 (any three of ten points: 10 × 9 × 8 ÷ 6 = 120; on each of the five lines there are 4 points, so 4 flat threes, 20 in all; 120 − 20). Options: 10, 100, 115, 120, 600.
   Trap: 10 (kind-too-narrow: counts only the triangles whose sides are drawn); 115 (straight-three-counted: takes off one flat three for each line); 120 (straight-three-counted: takes off none); 600 (order-counted: counts each triangle once for every order of its corners).
   Given: `{"ask": "count-by-points"}` (countfig), no givens; number options. Today `count-triangles` proves the 10 drawn ones.
4. **Difficulty 4, `rectangle-by-diagonals`.** "Twelve lamps stand round a pond at equal gaps. Ropes join three of the lamps and make a triangle. How many different triangles with a right angle can be made in this way?"
   Picture: chords — 12 points, evenly spaced, no labels, no chords. Solution picture: the same with the chords of one rectangle and one of its diagonals.
   Answer: 60 (two lines through the centre make a rectangle, and half of a rectangle is a triangle with a right angle; its longest side is one of the 6 lines through the centre, and its third corner any of the 10 other lamps: 6 × 10). Options: 10, 30, 60, 120, 220.
   Trap: 10 (missed-case: takes only one line through the centre); 30 (missed-case: cuts each of the 15 rectangles along one diagonal only); 120 (pairs-not-halved: counts each line through the centre from both of its ends); 220 (ignored-condition: counts every triangle, with a right angle or without).
   Given: `{"ask": "point-triangles", "right": true}` (chords), no givens; number options. Today `point-triangles` proves the 220.
5. **Difficulty 5, `gaps-round-a-circle`.** "Nine hooks stand at equal gaps on a hoop, as in the picture. A thread is pulled tight round four of the hooks and makes a figure with four corners. Two figures count as the same if one fits exactly on the other. You may turn a figure or turn it over. How many different figures can be made?"
   Picture: chords — 9 points, evenly spaced, no labels, no chords. Solution picture: the same with the chords of the figure with the gaps 1, 2, 3 and 3.
   Answer: 10 (the four gaps add up to 9; they are 6, 1, 1, 1 or 3, 2, 2, 2, one figure each; or 5, 2, 1, 1 or 4, 3, 1, 1 or 4, 2, 2, 1 or 3, 3, 2, 1, two figures each, for the two gaps that are alike stand side by side or opposite; 2 + 4 × 2). Options: 6, 10, 14, 56, 126.
   Trap: 6 (missed-case: writes which gaps there are and forgets that their order makes another figure); 14 (turned-is-different: takes a figure that is turned over for a new one); 56 (order-counted: takes the same gaps for new ones when it starts at another corner); 126 (turned-is-different: counts every choice of four hooks).
   Given: `{"ask": "different-shapes", "corners": 4}` (chords), no givens; number options.

## Mistakes
- missed-case: leaves out a middle, a kind, a line through the centre, or another order of the same gaps.
- only-small: counts the smallest figures and none that is longer or made of several pieces.
- kind-too-narrow: counts only the figures whose sides are drawn, or takes a part of the kind for all of it.
- turned-is-different: counts a figure again when it has been turned or turned over, though it may be.
- pairs-not-halved: counts a line or a trip from both of its ends and does not halve.
- order-counted: counts the same corners, or the same gaps, once for every order.
- straight-three-counted: lets three points on one line be a triangle, often on a slanting line.
- ignored-condition: forgets "with a right angle", "not a square" or "three different digits".

## Ways
- fix-the-middle: begins with the middle, or with the diagonals, and then chooses the ends. The topic's own way.
- one-and-turn: looks for one of each kind in one place, and multiplies by the places it takes.
- take-off-the-bad: counts all threes of points and takes off the flat ones, line by line.
- halve-the-pairs: counts two lines, or two ends, from both sides and halves.
- list-in-order: writes the gaps from the largest to the smallest, and then their orders.
- multiply-by-places: multiplies the choices for the two ends of one middle.

## How to explain
Show me one of these figures. What would you have to tell me on the telephone, so that I can draw just the same one? Perhaps only its middle and two ends. Perhaps two lines through the centre. Perhaps the steps from corner to corner. That is what you count. Is the drawing the same when you turn the sheet? Then look only at one corner, and let the turn do the rest. Is a three of points flat? Take it away. And when two figures seem alike, do not trust your eyes: write the steps down and read them round.

## Pictures
- dotgrid: lattice `square`, look `dots` or `board`, 2 to 5 dots each way, no shape in a statement. A solution draws one shape.
- countfig: the points that the lines make, at most 30 and here at most 15, with at most 2 decimals inside a square of 20 units; each crossing is a point. A point rounded off its line is refused: change the size of the drawing a little until all fit, as in example 3. `dots` true where the points are chosen, false where drawn figures are counted.
- chords: 2 to 12 points on a circle, the kind takes no more, evenly spaced or on `steps`; no letters; no chords in a statement but those of the one figure that is compared.
- graph: eight or nine villages with a letter and the roads between them, no lengths, no arrows.
- choices: five small circles with one figure each, in two columns, for `same-shape`; one such task.
- Pictured are 20 to 23 of the 30: all of `count-by-turning`, most of the others. Told in words are the numbers of three digits, the bracelets, the paths through a park, and points on lines that a sentence describes.
- Never in a statement: a shaded figure, letters that list the corners, a diagonal through the centre, gaps with numbers. Nothing is read off.

## Questions
- `count-triangles` (countfig): the triangles whose sides run along the lines of a countfig scene; it reads every point and line; {number}. For `count-by-turning`.
- `count-on-dots` (countfig): how many squares have their corners on the dots of a dotgrid without shapes, 2 to 7 each way; {number}.
- lacks member `shape` of `count-on-dots` (countfig), "square" when left out: "triangle", any three dots that do not lie on one line; "right-triangle", only with `stand` "straight", the two short sides along a row and a column; "rectangle", squares among them, slanting ones too, with `stand` "straight" none that slants; "two-equal", a triangle with at least two sides equally long, refused with `stand`. The scene and the refusals of today. {number}.
  3 by 3 dots: triangle 76, right-triangle 36, rectangle 10, straight 9, two-equal 36. 4 columns and 3 rows: triangle 200, two-equal 68. 4 by 4: triangle 516, rectangle 44.
- lacks question `count-by-points` (countfig): how many triangles have their three corners at points of a countfig scene, whether their sides are drawn or not. Three points on one straight line make none, whether that line is drawn or not, and as near to it as the kind allows a rounded point. It reads every point, one on no line too, and every line. No members, no givens; {number}. Example 3: 100. Lines of 4 and 3 points: 30. Two arms of 4 and 3 points with their corner: 42. Triangle paper of side 4: 407.
- `point-triangles` (chords): how many triangles have their corners at points of a circle; no chords in the scene; {number}.
- lacks member `right` of `point-triangles` (chords): `true`, only the triangles with a right angle, which are those with two corners opposite each other. 12 points: 60; 10 points: 40; 0 where no two points stand opposite.
- lacks question `point-rectangles` (chords): how many rectangles have their corners at points of a circle; a scene with no chords, evenly spaced or with `steps` and `at`. Member `squares`, false where squares do not count, true when left out. {number}. 8 points: 6; 12 points: 15, without squares 12; `steps` 12, points at 0 to 4 and 6 to 10: 10.
- lacks question `different-shapes` (chords): how many different figures have `corners` corners, 3 to 6, at the evenly spaced points, when figures that fit on each other, turned or turned over, count once. Members `corners`, and `sides`, left out for all, or "two-equal", at least two sides alike, for three corners alone. It reads the points of a scene with no chords, or givens `points`, 3 to 20, with no scene, as for beads on a bracelet. Every choice of corners is turned and turned over. {number}.
  Three corners: 8 points 5, 9 points 7, 12 points 12, of these 5 with "two-equal". Four corners: 8 points 8, 9 points 10.
- lacks question `same-shape` (chords): the letter of the one picture option whose figure fits on the scene's, turned or turned over. The scene and each option are chords scenes of the same number of evenly spaced points, whose chords make one closed figure without crossings; {letter}; not proved where none or two fit. On 10 points: 1, 2, 3, 4 and 4, 3, 2, 1 fit, 1, 3, 2, 4 does not.
- lacks question `trips` (graph): how many different trips go along `roads` roads one after another, 2 or 3, and come to no point twice; a trip and the same trip back count once. It reads every node and edge; no arrows, no lengths, no two edges between one pair. {number}. Nine villages, three by three, 12 roads: 22 of two roads, 40 of three. Two squares of four villages, one in the other, each corner joined to the same one of the other: 24 of two, 48 of three.
- lacks Russian (chords): the kind has no words in Russian, and the gates refuse its scenes for the translation.
- `how-many-numbers` (enumerate): numbers told by their digits; no scene; {number}.
- `group-from-pairs` (enumerate): how many lines make `pairs` pairs, for the paths through a park; no scene; {number}. 28 pairs: 8.
- lacks member `above` (enumerate), in the clue of a place: told in full in the idea of count-in-groups. Here `{"place": "tens", "above": "hundreds"}` and `{"place": "tens", "above": "ones"}`, three places: 240, with `{"different": true}` beside them 204; for the smallest digit in the middle the two clues the other way round: 285.
- What no solver proves and the words must tell: that sides need not be drawn, that figures which fit on each other are one, that a right angle on a circle stands on a line through the centre.

## Not allowed
- grade 5's: rectangles and squares in a grid of lines, segments on a line, triangles from one corner with lines across, squares on dots;
- a field of more than 5 by 5 dots, more than 12 points on a circle that is drawn, a drawing with more than 15 points, an answer above 1000;
- a drawing in which two kinds are hard to tell apart, or a triangle so thin that it looks like a line;
- "figures" with no word of which kind; a rectangle without saying whether squares count; figures on a circle without saying whether a turned one is new;
- the rules told in a statement: "two diagonals", "through the centre" (but of a park), "turn the drawing", "the gaps add up to";
- all ways to paint a ring, or things that all differ round a table: this topic has beads of two colours alone, and asks for gaps;
- a figure with four corners by points in which three may lie on one line;
- how large a figure is, angles in degrees, trips that come back to a point.
