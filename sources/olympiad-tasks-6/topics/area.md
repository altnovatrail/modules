---
id: area
title: The area that stays
prerequisites: []
types: [slide-the-vertex, strip-between-parallels, sum-of-heights, two-rectangles-one-triangle, midpoints-from-a-point]
kinds: [shade]
picture: 65
solver: shade
questions: [area, shaded, fraction, length, larger-by]
read_off: []
answer: both
told:
  - {says: "slides? along", until: 1}
---

## Idea
A figure moves or is cut in another way, and its area stays, or a sum of areas does. So the child looks for what does not change, and the numbers that are missing are not needed. Grade 5 taught that a triangle is half of the rectangle with its base and height, with the tip on the side across, and that two triangles across from each other in a
rectangle make half of it. Here the child finds the line beside the base, and the figures are no longer rectangles.

`slide-the-vertex`: a corner of a triangle may move along a line that runs parallel to the side across, and the area stays. So move it to where one can count. Two squares stand side by side: their diagonals are parallel, so the far corner of the second slides back to the first, and the triangle becomes half of a square of side 4,
which is 8. The sign: something is not told, as the size of the second square, and two lines are parallel. In `carry-the-areas`, of the topic area-ratios, the heights are the same and the bases are compared; here one base stays.

`strip-between-parallels`: a zigzag cuts a strip into triangles, and all have one height, the width of the strip. So add bases, not areas: those on the upper edge make the upper edge, those on the lower edge the lower one. Where the edges are equal, the triangles standing and those hanging cover the same: 2 + 5 + 3 = 4 + 6.
The sign: a zigzag between two parallel lines, with no width told. In `sum-of-heights` it is the other way round: the bases are equal, and the heights are added.

`sum-of-heights`: join a point with the corners of a shape whose sides are equal. The triangles stand on equal sides, so their areas follow their heights, and the heights together stay the same wherever the point is. In a triangle with three equal sides and the distances 2, 3 and 4 the height is 2 + 3 + 4 = 9. The sign: a point, its distances to the
sides, and sides that are equal. In `midpoints-from-a-point` no distance is told, and pieces are added.

`two-rectangles-one-triangle`: find the triangle that is half of one shape and half of another as well. Then the two shapes are equal, however unlike they look. A triangle of 6 in a rectangle of 12 gives 12 for the other one too. The sign: a corner of each shape lies on a side of the other, or one is built on a diagonal of the
other. In `area-told-twice`, of right-triangle, one shape is counted on two bases and a height comes out.

`midpoints-from-a-point`: cuts run from a point inside to the middles of the sides. Join the point to the corners too: on each side stand two triangles that are equal, one in each of two neighbouring pieces. So in a shape with four sides the two pairs of pieces across from each other are equal: 5 + 9 = 6 + 8. The sign: middles of sides, and pieces at the
corners. Where the point is joined to the corners from the start and the shape is a rectangle, it is grade 5's.

## The learner can
- find the line parallel to a side of a triangle, and move the corner along it to an easy place;
- say that an area does not depend on a length that is not told;
- turn a bent border between two fields into a straight one without changing an area;
- compare the triangles of a zigzag by their bases on the two edges;
- find the height of a shape, or its area, from the distances of one point to equal sides;
- find a triangle that is half of two shapes, and so see that they are equal;
- join a point to the corners and see equal triangles on the two halves of each side;
- go from pieces at the corners back to the triangle on one side.

## Harder
- `slide-the-vertex`: a window with a bar, and a triangle whose tip lies on a line parallel to its side (1) → a shape with two parallel sides and its two diagonals: one side triangle told, the other asked; the same, and the whole shape asked from three of the pieces (2) → two squares side by side, the second of unknown size; a bent fence between two
  fields made straight, so that both keep their area, and where it ends on the edge (3) → a shape with four corners made into a triangle of the same area by sliding one corner onto a side made longer, and the length of that triangle's base asked (4)
- `strip-between-parallels`: three triangles in a strip with slanted ends, two told (1) → five triangles, four told; all the standing triangles told, and the area of the whole strip asked (2) → a strip whose two edges have different lengths, as 10 and 14: the bases do not match, and the ratio helps (3) → two strips of one width, one on the other, where
  half of one is as much as half of the other; the whole strip and three of five triangles told, both missing ones to be found and their difference asked (4)
- `sum-of-heights`: a triangle with three equal sides, the three distances told, its height asked (1) → its height and two distances told, the third asked (2) → a point on the base of a triangle with two equal sides; a shape with four equal sides and a point inside, three distances told (3) → a shape with six equal sides that is not regular, the sum
  of the six distances and the side told, the area asked (4) → a point outside the triangle: two distances are added, one is taken away (5)
- `two-rectangles-one-triangle`: a slanted rectangle on the diagonal of another, one area told (1) → a rectangle and a shape with two slanting pairs of parallel sides that share a triangle (2) → a square with a side told and a rectangle on a line from its corner, whose area is asked; a chain of three shapes, each built on a line of the one before (3) → two sheets that
  share a corner, one side asked (4) → two sheets, equal by the triangle they share, lie partly one over the other: what hangs out of one is as large as what hangs out of the other, and one of these pieces is asked (5)
- `midpoints-from-a-point`: a shape with four unlike sides, three pieces told; the whole and one piece told, the piece across from it asked (2) → the point lies on one of the sides, so three cuts make four pieces, and three are told; a shape with six sides, five pieces told (3) → four unlike sides, each cut in three equal parts, with cuts to all eight points: two corner pieces across from each
  other told, which are a third of the whole (4) → five sides, where no pairs come out, and the triangle on one side asked (5)
- stories: a window of coloured glass, a flag, a kite, a ribbon cut in zigzag, a dam, a garden with a well, a field with a bent fence, two sheets of paper, a cake with straight sides, a quilt, a tent wall, a stage

## Examples
1. **Difficulty 1, `slide-the-vertex`.** "A window is a rectangle with an upright bar EF. The lines DE and FG are parallel: they never meet, however long they are made. The triangle DEG is made of orange glass. What is the area of the orange glass in square centimetres?"
   Picture: shade — unit cm, `frame` {"rectangle": [16, 8]}, `letters` D, E, F, G; E on A to B at 5/8, F on D to C at 5/8, G [14, "24/5"]; lines E–F, F–G; one orange region D E G "?"; lengths A to E 10, A to D 8. Solution picture: the triangle D E F coloured and marked 40 in place of D E G; the line F–G stays.
   Answer: 40 (G may slide along the line to F, for the line is parallel to the side DE, so the area stays; the triangle DEF is half of the part left of the bar: 10 × 8 ÷ 2).
   Options: 40, 80, 60, 50, 20.
   Trap: 80 (triangle-not-halved: gives the whole part left of the bar); 60 (judged-by-look: takes about half of the whole window); 50 (lean-changes-area: adds something for the tip that leans over the bar); 20 (wrong-operation: halves both sides, 5 × 4).
   Given: `{"ask": "area"}` (shade), no givens; number options.
2. **Difficulty 2, `strip-between-parallels`.** "A rectangular ribbon is cut in a zigzag from edge to edge into five triangles. The numbers are areas in square centimetres. What is the area of the last yellow triangle?"
   Picture: shade — unit cm, `frame` {"rectangle": [15, 8]}; E on D to C at 2/15, F on A to B at 9/15, G on D to C at 10/15; regions A E D yellow 8, A F E blue 36, E F G yellow 32, F B G blue 24, G B C yellow "?"; no length. Solution picture: the same with 20 in the last triangle.
   Answer: 20 (all five have one height; the yellow bases fill the lower edge and the blue ones the upper edge, which is as long; so yellow is as much as blue, 36 + 24 = 60, and 60 − 8 − 32).
   Options: 20, 24, 40, 60, 100.
   Trap: 24 (judged-by-look: takes it for as large as the triangle beside it); 40 (stopped-early: gives the two other yellow ones); 60 (stopped-early: gives all the yellow together); 100 (wrong-operation: adds all four numbers).
   Given: `{"ask": "area"}` (shade), no givens; number options.
3. **Difficulty 3, `sum-of-heights`.** "ABC is a meadow in the form of a triangle. Its sides AB and AC are both 25 m long. From the point P on the third side, two straight paths run to these two sides. They meet them at right angles. What is the area of the meadow in square metres?"
   Picture: shade — unit m, `frame` {"triangle": [30, 20]}, `letters` A, B, C, P; P on C to B at 1/3, F on C to A at 6/25, G on B to A at 12/25; lines P–F, P–G; one green region A B C "?"; lengths P to F 8, P to G 16; the base has no label, and the 25 stands in the statement alone. Solution picture: the line from A to P, and the two triangles in two colours.
   Answer: 300 (the line AP cuts the meadow into two triangles on the sides of 25; their heights are 8 and 16; 25 × 8 ÷ 2 = 100 and 25 × 16 ÷ 2 = 200).
   Options: 300, 600, 200, 100, 64.
   Trap: 600 (triangle-not-halved: 25 × 24); 200 (stopped-early: gives the larger triangle); 100 (stopped-early: gives the smaller one); 64 (wrong-operation: takes the two paths for base and height, 8 × 16 ÷ 2).
   Given: `{"ask": "area"}` (shade), no givens; number options.
4. **Difficulty 4, `two-rectangles-one-triangle`.** "Two rectangular sheets of paper have the corner H in common. The yellow sheet is HKLM, the white one is HEFG. The corner E lies on the side KL, and the corner M lies on the side FG. How many centimetres long is the side EF?"
   Picture: shade — unit cm, a `sheet`, `frame` {"rectangle": [26, 25]}, `letters` E, F, G, H, K, L, M; H [2, 11], K [2, 23], L [22, 23], M [22, 11], E [11, 23], F ["119/5", "67/5"], G ["74/5", "7/5"]; a line round H E F G; one yellow region H K L M; lengths H to K 12, H to M 20, H to E 15. No "?": inside the yellow sheet it would read as an area.
   Solution picture: both sheets as outlines, the triangle H E M coloured and marked 120, no lengths.
   Answer: 16 (the triangle HEM stands on HM, and E lies on the side across, so it is half of the yellow sheet; it stands on HE as well, and M lies on the side across, so it is half of the white one; both sheets cover 20 × 12 = 240, and 240 ÷ 15).
   Options: 16, 12, 20, 8, 17.
   Trap: 12 (judged-by-look: takes the two sheets for equally wide); 20 (judged-by-look: takes EF for as long as KL); 8 (triangle-not-halved: divides the triangle, 120, by 15); 17 (wrong-operation: keeps the way round and not the area, 32 − 15).
   Given: `{"ask": "length", "of": ["E", "F"]}` (shade), no givens; number options.
5. **Difficulty 5, `midpoints-from-a-point`.** "A garden has five straight sides, and its corners are A, B, C, D and E in this order. From a well P inside, straight paths run to the middles of all five sides. So there are five beds, one at each corner. The beds at A, B, C, D and E cover 26, 30, 39, 34 and 31 square metres. Strings from P to A and from P to B mark a triangle ABP. How many square metres does it cover?"
   No picture. Hidden scene: shade — unit m, `frame` {"polygon": [[0, 4], [2, 0], [12, 0], [16, 11], [4, 14]]}, whose corners are A to E; P [8, 8], and R, S, T, U, V the middles of the sides from A to B on; a green region A B P "?", white regions S C T P 39, T D U P 34, U E V P 31. The beds at A and B lie under the green one, so they stand in the words alone.
   Solution picture: the five beds with their numbers, those at A, B and D yellow, those at C and E blue, the lines from P to the corners dashed; letters A to E, for P finds no room.
   Answer: 20 (on each side stand two equal triangles; the beds at A, B and D together hold both triangles on AB and one on each other side; the beds at C and E together hold the second one on each of those four sides; so the first three cover more by the two triangles on AB, which are ABP: 26 + 30 + 34 = 90, 39 + 31 = 70, 90 − 70).
   Options: 20, 10, 28, 32, 56.
   Trap: 10 (stopped-early: gives one of the two halves on AB); 28 (wrong-operation: takes half of the beds at A and B); 32 (judged-by-look: shares the whole garden, 160, into five equal triangles); 56 (shared-once: takes the two beds whole, though each holds a part that belongs to the next side).
   Given: `{"ask": "area"}` (shade), no givens; number options.

## Mistakes
- lean-changes-area: thinks that a triangle covers more when its tip leans farther out.
- triangle-not-halved: gives the rectangle for the triangle, or the triangle for the whole sheet.
- slanted-for-height: takes a slanted side for the height or for the distance to a side.
- judged-by-look: takes two triangles or two sides for equal, or reads a length off the drawing.
- stopped-early: gives one triangle, one colour or one half, a step before the answer.
- wrong-operation: adds the pieces side by side where those across from each other belong together, or takes two heights for a base and a height.
- shared-once: counts a piece that two shapes or two sides share for one of them alone.

## Ways
- slide-along: moves the corner along the line beside the base to an easy place. The topic's own way.
- add-a-line: joins the point to the corners, or draws the diagonal that is parallel to another.
- half-the-rectangle: sees a triangle as half of a rectangle, and here of two at once.
- regroup: puts together the triangles on one edge, or the pieces across from each other.
- pass-it-on: goes from piece to piece over the halves of equal size.

## How to explain
Ask first what does not change. Hold the base still and let the tip run along a line beside it: the triangle grows thin and long, and covers as much as before. So stop where counting is easy. In a zigzag, look along the edges: the triangles of one colour fill one edge. If there is a point inside, join it to the corners, for then every piece
becomes triangles, and some of them are equal. And if two shapes lie across each other, look for one triangle that is half of both. Do not be afraid of a length that nobody tells: very often it does not matter.

## Pictures
- shade: a figure to scale with lines, coloured regions, areas in the regions and marked lengths. At least one region; an empty list of points, lines or lengths is refused, so leave it out; at most 16 points, 10 lines, 10 regions, 8 lengths; on a phone at most seven letters, seven regions and four lengths. The corners of the frame take the letters A to D, or A to C for a triangle, clockwise from the top: another shape in
  the frame has other letters, or none.
- The frame may also be a `polygon`: 3 to 8 corners in order round the shape, x to the right and y down, the least of each 0, as `{"polygon": [[0, 6], [4, 0], [10, 4], [6, 10]]}`. They are A, B, C … in that order. So a shape with slanting or unlike sides is the frame itself. Refused: three neighbouring corners on one line. Figures that stand out of one another go on a `sheet`:
  `"sheet": true` beside a square or rectangle as `frame`, which is then not drawn and whose corners have no names.
- 17 to 22 of the 30 tasks show a picture. A number in a region is its area and has no unit: the statement names it. Areas told in words, one a corner, need no picture.
- The answer of shade comes from the figure itself, not from the numbers shown. So the writer proves by hand that the numbers shown fix the answer, and marks no length that would give it another way: in example 1 the width of the window stays out.
- Never shown: the line that joins a point to the corners, the place to which the tip slides, the triangle that is half of two shapes. For `slide-the-vertex` the statement says which line is parallel to the base only at difficulty 1 and 2; that the edges of a strip or two sides of a shape are parallel is always said.
- Two regions never lie one over the other. Where two sheets do, one is the region and the other an outline, and the parts are regions of their own.
- The picture's words say where each point stands, as "two thirds of the way": no such part may be the key of a `fraction`.

## Questions
- `area` (shade): the region marked "?", or `of`, by index or letter; for all five types. Givens `known`, or none; {number}. Refused where no length and no area is shown or `known`.
- `shaded` (shade): all coloured regions together, or those of `color`; for one colour of a zigzag, or a whole garden. Givens as for `area`; {number}.
- `fraction` (shade): what part of the frame, a polygon too, the coloured regions, those of `color` or the region `of` cover; for a triangle in two squares or in a strip, where no number is told. No givens; {text} in lowest terms, "3/8"; the options are five such texts. Refused on a `sheet`.
- `length` (shade): the length marked "?", along a line that is drawn, or how far apart the two points `of` stand, with no line between them; for a height, a distance or the side of a second sheet. Givens as for `area`; {number}. A triangle with three equal sides and whole distances stands on a `sheet`: P at two numbers, the feet `around` P at 150°, 30° and 270° with the distances as radii, a second point round each foot at 60°,
  120° and 0°, and the corners where these lines `meet`. With 4, 8 and 3 the height, `of` the top and the point below it on the base, is 15.
- `larger-by` (shade): by how much `a` covers more than `b`, each a region by index or letter, a list of them, or a colour; for two missing triangles of a strip, each with a letter in place of its area. Givens `known`; {number}. Refused where `a` is not the larger, or a region stands in both.
- `known`, a given of every question here: 1 to 4 facts told in words, as `{"ask": "area", "of": 0, "is": 60}`; `shaded` and `length` tell one too. Where no label gives the size, the first fact does; each of the others, and each one beside a label, has to hold in the figure. Refused where a fact tells what is asked.
- What no solver proves: that the area is the same for every size that is not told, for the scene draws one of them; that two lines called parallel are so, which the writer checks by the numbers of the points; that areas told in words of pieces under another region are right, as the beds at A and B in example 5.

## Not allowed
- "parallelogram", "trapezium", "equilateral", "median", "invariant" in a statement; say "two parallel sides", "three equal sides", "the middle of a side"; "parallel" is said in a few words at difficulty 1 and 2: "never meet, however long they are";
- a triangle whose tip lies on a side of the rectangle that it stands in, as the only step; a point joined to the four corners of a rectangle: both grade 5's;
- areas compared by the ratio of two bases: area-ratios; a height from an area counted twice, with one shape: right-triangle; a slanted length from two squares: right-triangle;
- a triangle with three equal sides whose side is told beside its height or the distances: they are never both whole;
- a shape that the box round it and its corners give, for its box is told;
- a statement that says the area does not change, above difficulty 1;
- an area that is no whole number, on the way too; π; a field that is a real place;
- "Can this be told?" with reasons: a number shows the step here, so a number is asked; "it cannot be told" is no option where the surprise is that it can.
