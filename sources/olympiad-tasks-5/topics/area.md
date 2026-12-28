---
id: area
title: Area
prerequisites: []
kinds: [shade, dotgrid, rects, plane]
picture: 90
solver: [shade, dotgrid, rects, plane]
questions: [shaded, area, fraction, length, covered, larger-by]
read_off: []
answer: both
limits: {"asks:length": {most: 0, until: 1}, "asks:larger-by": {most: 0, until: 2}}
told:
  - {says: "half (of )?(the|a|its|this) (rectangle|square)", until: 1}
---

## Idea
Draw a triangle in a rectangle so that it stands on one side and its tip touches the side across. Cut it by
its height: each piece is half of a smaller rectangle, so the triangle is half of the whole one, wherever the tip
lies. With a base of 16 and a height of 10 that is 16 × 10 ÷ 2 = 80: this is the new step. From it come two more. A shape that slants
on squared paper lies in a box, and the corners round it are halves of rectangles too: a box of 48 less 12,
8 and 6 leaves 22. A point inside a rectangle, joined to its four corners, makes four triangles; the two
that lie across from each other are always half of it together, 60 + 100 = 64 + 96. The second new
thing is a part of a shape: cut it into equal small parts, count the coloured ones and write 3/8. The third is two
shapes that share a piece: the shared piece is taken off both, so the gap between what is left is the gap between the
whole shapes, though nobody knows how large the shared piece is. Grade 4 keeps the rectangle, the shape with steps, the path round a pool
and the cut into four rectangles; they are a step here, never the task. The way round is lengths'; how many triangles there are is
figure-counting's; water and boxes are volume's; the largest area of all is largest-smallest's.

## The learner can
- see a triangle as half of the rectangle with the same base and height, also where its tip leans far to one side;
- find the area of a triangle, and its height or its base from the area;
- draw the box round a slanting shape on squared paper and take the corners off;
- use that triangles with one base and tips on one line across from it are equally large;
- see two triangles that lie across from each other as half of the rectangle;
- cut a square or a rectangle into equal small triangles and say what part is coloured, as 3/8;
- compare two shapes that share a piece without knowing the piece;
- move a piece of a shape to where it fills a gap and see an easy rectangle.

## Harder
- a triangle in its rectangle, both sides told (1) → a triangle with its height drawn, one length from the area (2) → the rectangle's area
  told, two triangles in it coloured (2 and 3) → a point inside joined to the ends of two sides (3)
- a right triangle on squared paper (1) → any triangle, three corners taken off its box (2) → a shape of four or five corners (3)
- what part is coloured: a square with its middles joined (1 and 2) → a triangle between two middles and a corner (3) → a part of a part, a square in a square in a square (4)
- four triangles round a point, three areas told (4) → two large triangles that cross (5)
- a zigzag of triangles between two parallel sides, all their bases on one side, the coloured part asked (3 and 4)
- a square on a square: two shapes that share a piece, how much more one has left (3 and 4)
- a room with a rug that is a square put on its corner (2 and 3); a slanting strip across a field that closes up when it is cut out (4)
- a lawn with two paths that cross, or a bed with a path round it, with a triangle in the answer: the lawn is cut from corner to corner, and one half is mown (3)
- a spread for the 26 tasks: a triangle and its rectangle 7, squared paper 5, a part as 3/8 6, triangles round a point or crossing 4,
  `larger-by` 2, a rectangle with something taken off 2

Stories: a sail, a pennant, a roof end, a kite, a slice of toast, a window of coloured glass, a flower bed, a tent
wall, a napkin folded over, a paper boat, a mosaic, a stage curtain, a ramp, a garden with straight strings, a patchwork.

## Examples
1. **Difficulty 1.** "Mina cuts an orange sail for a toy boat out of a rectangle of cloth. The rest of the cloth is white. How many square centimetres does the sail cover?"
   Picture: `shade` — unit cm, `frame` {"rectangle": [16, 10]}, a point E on A to B at 3/8; one orange region E, C, D; lengths D to C 16 and B to C 10.
   Solution picture: a dashed line from E straight down.
   Answer: 80 (the height cuts the cloth into two rectangles, and the sail has half of each: 16 × 10 = 160, 160 ÷ 2).
   Options: 80, 160, 40, 52, 26.
   Trap: 160 (triangle-not-halved: gives the whole cloth); 40 (wrong-operation: halves both sides, 8 × 5); 52 (perimeter-for-area:
   goes round the cloth); 26 (perimeter-for-area: adds the two sides).
   Given: solver `shade`, `{"ask": "shaded"}`, givens none.
2. **Difficulty 2.** "Ilan draws a blue triangle on squared paper. All three corners lie where two lines cross. Each small square is 1 square centimetre. How many square centimetres does the triangle cover?"
   Picture: `dotgrid` — `lattice` square, `look` lines, 9 `columns`, 8 `rows`, one blue shape with corners [3, 1], [7, 5], [1, 6]. Solution
   picture: `shade` of the box 6 by 5 with the three corners in three colours, marked 8, 3 and 5.
   Answer: 14 (the box round the triangle is 6 × 5 = 30; the corners outside are halves of rectangles, 4 × 4 ÷ 2 = 8, 6 × 1 ÷ 2 = 3 and 2 × 5 ÷ 2 = 5; 30 − 16).
   Options: 14, 15, 30, 16, 22.
   Trap: 15 (judged-by-look: takes half of the box, though no side of the triangle lies along it); 30 (stopped-early: gives the whole
   box); 16 (stopped-early: gives the corners outside); 22 (halves-as-wholes: counts every square the triangle touches as a whole one).
   Given: solver `dotgrid`, `{"ask": "area"}`, givens none.
3. **Difficulty 3.** "A square window has one green triangle. One corner of the triangle is a corner of the window. The other two are the middles of two sides. What part of the window is green?"
   Picture: `shade` — `frame` {"square": 12}, M the middle of A to B, N the middle of B to C, one green region D, M, N, no length marked. Solution picture: the same with
   the two middle lines dashed and the white triangles marked by letters.
   Answer: 3/8 (the middle lines make 4 small squares, each 2 eighths of the window. Each of the two large white triangles is half of two small squares, 2 eighths; the
   small one is half of one, 1 eighth. White is 5 eighths, so 3 are green).
   Options: 3/8, 5/8, 1/2, 1/4, 1/3, all texts.
   Trap: 5/8 (stopped-early: gives the white part); 1/2 (judged-by-look: the triangle seems to fill half); 1/4 (unequal-parts:
   one of four triangles); 1/3 (unequal-parts: one green against three white).
   Given: solver `shade`, `{"ask": "fraction"}`, givens none.
4. **Difficulty 4.** "Four straight paths run from the corners of a rectangular garden to a fountain. They part the garden into four beds. The picture gives the areas of three beds in square metres. What is the area of the green bed?"
   Picture: `shade` — unit m, `frame` {"rectangle": [20, 16]}, a point P at [8, 6]; regions A, B, P yellow 60; B, C, P green "?"; C, D, P pink 100;
   D, A, P blue 64; no length marked. Solution picture: the green bed marked 96.
   Answer: 96 (the yellow and the pink bed stand on the two long sides, and their heights together are the garden's width, so they are half of the garden;
   the blue and the green are the other half: 60 + 100 = 160, 160 − 64).
   Options: 96, 160, 104, 224, 64.
   Trap: 160 (stopped-early: gives half of the garden); 104 (wrong-operation: takes neighbours for a pair, 64 + 100 − 60); 224
   (wrong-operation: adds all three); 64 (judged-by-look: takes the bed across for an equal one).
   Given: solver `shade`, `{"ask": "area"}`, givens none.
5. **Difficulty 5.** "Two large glass triangles lie in a rectangular frame. One stands on the long side below, the other hangs from the long side above. Each tip touches the side across. The part they share is blue. The two yellow parts lie in neither triangle. The numbers are areas in square centimetres. What is the area of the blue part?"
   Picture: `shade` — unit cm, `frame` {"rectangle": [12, 10]}, E the middle of A to B, F on D to C at 1/4, G where D to E meets A to F, H where E to C meets F to B; four
   lines D–E, E–C, A–F, F–B; regions A, G, D yellow 10; B, C, H yellow 18; E, H, F, G blue "?". Solution picture: the same with 28.
   Answer: 28 (each large triangle is half of the frame, so the two together are as large as the whole frame. Laid in it, they cover the blue part
   twice and the yellow parts not at all; so blue is as large as both yellow parts, 10 + 18).
   Options: 28, 8, 14, 36, 18.
   Trap: 8 (wrong-operation: takes one yellow part from the other); 14 (wrong-operation: shares the two yellow parts out evenly); 36
   (judged-by-look: twice the larger yellow part); 18 (judged-by-look: as large as the larger yellow part).
   Given: solver `shade`, `{"ask": "area"}`, givens none.

## Mistakes
- triangle-not-halved: multiplies the base by the height and gives the rectangle.
- perimeter-for-area: adds the sides, or gives the way round.
- stopped-early: gives the box, the corners outside, the white part or half of the whole, a step before the answer.
- wrong-operation: halves both sides, adds where a part is to be taken off, or pairs triangles that lie side by side.
- judged-by-look: takes a slanting shape for half of its box, or two shapes for equal, because they seem so.
- unequal-parts: says 1/4 for one of four parts that are not equal, or sets the coloured part against the white, not against the whole.
- halves-as-wholes: counts every square the shape touches as a whole one.
- frame-one-side: takes the width of a path or a border off a length at one end only.

## Ways
- half-the-rectangle: draws the rectangle round the triangle, or cuts the triangle by its height, and halves. The goal of the topic.
- box-round: draws the box round a slanting shape and takes the corners off, each a rectangle or half of one.
- halves-to-wholes: cuts the shape into equal small triangles, puts them in twos, and counts parts of one size. The goal for "what part".
- draw: draws the height, the middle lines or a line to a corner, so that equal pieces show.
- length-times-width: finds the rectangle first, and a side back from its area.
- side-in-parts: says the two heights over a point as one side of the rectangle.
- count-in-order: counts the small equal parts row by row, first all, then the coloured ones.

## How to explain
Put the triangle in a rectangle, with one side below and the tip on the side above. Draw a line from the tip straight
down. You see two smaller rectangles, and a slanting side cuts each of them exactly in two. So the coloured
half is as large as the white half, and it does not matter where the tip stands. If a shape slants on every side, draw a box round it
and look at the corners left over: each is a rectangle or half of one. If you are asked for a part, look for the smallest piece and cut
everything into pieces like it. If two shapes share a place, take it off both in your mind: the gap between them stays.

## Pictures
- `shade` draws a square, a rectangle or a triangle to scale, with lines and coloured regions; at most 16 points, 10 lines, 10 regions and 8 marked lengths. The frame's corners are A to D
  from the top left, clockwise; no letters are drawn unless `letters` asks for them. A number in a region is its area and has no unit: the statement names it.
- The answer of `shade` comes from the figure itself, not from the numbers shown: the writer proves by hand that the numbers of the picture fix it, and marks no
  length that would give the areas another way. The picture's words say where a point stands: put it at a part of a side or
  where two lines meet, use `xy` only for a point inside, and never let that part be the key: a point "three eighths of the way" in a task whose answer is 3/8.
- `dotgrid` draws squared paper, `look` lines or dots, at most 13 points across and 11 down; for a phone at most 9 by 8. A shape has 3 to 12 corners. The paper is larger than the box round the shape, or its edge
  gives the box away: with an empty square all round, 9 by 8 points leave a box of at most 6 by 5 squares. The writer chooses corners outside the shape that are whole numbers of squares each, 6 × 4 and not 5 × 3, since a half square in a sum is no whole number.
- `rects` with `overlap` draws a floor and what lies on it, and two shapes that share a piece; `plane` a shape with steps, here for a solution alone. Where yellow lies over blue the picture is grey, not green.
- Never shown: the height of a triangle where it is the step, the box round a slanting shape, the size of a shared piece, how many small parts there are.
- Two or three tasks of the 26 have no picture: a triangle told by its base and height, a strip cut in triangles. The hidden scene is the `shade` of the story.
- Circles, arcs, hexagons and triangles with three equal sides, which `shade` draws too, stay out. Nothing is read off.

## Questions
- `shaded` (shade): the area of the coloured regions together, or of those of one colour; question member `{"color"?}`; givens none; reads the whole figure;
  answers `{number}`. Refused: no length and no area shown. A rectangle 18 by 10 with a point inside joined to the ends of both long sides, two triangles coloured: 90.
- `area` (shade): one region, by its index or letter, else the one marked "?"; question member `{"of"?}`; the same refusals.
- `fraction` (shade): what part of the frame the coloured regions cover, or one of them; question members `{"of"?, "color"?}`; givens none; needs no length or area shown; answers `{text}` in
  lowest terms, "3/8". The options are five such texts, no two of one value.
- `length` (shade): the length marked "?"; question members none; reads the figure. A marked length runs along a line that is drawn, so the height is a line
  of `curves`, dashed. A triangle frame [15, 8] marked 60 inside, its base 15 marked and the height "?": 8.
- `area` (dotgrid): how many small squares one shape covers, its sides slanting any way; question members `{"shape"?, "outside"?}`; givens none; answers `{number}`.
  Refused: an area with a half left over, shapes that touch.
- `larger-by` (dotgrid): how many squares more the shape `a` covers than `b`; question members `{"a", "b"}`; two shapes that do not touch.
- `larger-by` (rects): how much more of part `a` lies outside part `b` than of `b` outside `a`; question members `{"a", "b"}`, two parts by index or name;
  givens none. The scene is `overlap` with exactly two parts that share a place, on a floor (`frame`) or on none; the marks, squares and areas shown have to fix the area of each part, and the size
  of the shared place is never needed, since the answer is the area of `a` less the area of `b`. Answers `{number}`. Refused: a part named twice, `a` not larger than `b`, no shared place, one part
  wholly inside the other, a "?" in the picture. Labels that leave either area open prove nothing. Squares with sides 9 and 7, partly one over the other: 32.
- `area` (rects): a part or `"whole"`; question member `{"of"}`; givens none; reads marks, areas and perimeters. Refused: a "?", marks that do not fix it.
- `covered` (rects): with `overlap`, the area under exactly `exactly` parts or at least `least`; 0 is the bare floor.
- `area` (plane): one shape whose sides run across and up and down; question member `{"shape"?}`; a slanting side is refused, so it never holds a triangle.

## Not allowed
- a rectangle, a shape with steps, a carpet, a path round a pool or four rectangles from two cuts as the only step: grade 4's;
- the rule "half of the rectangle" told above difficulty 1; the words "base times height" or a formula with letters;
- a side or an area that is no whole number, also on the way, such as 7 squares and a half;
- two parts of unlike size added by a rule: cut the shape into equal small parts instead;
- a part that is not in lowest terms, or an answer such as "half" beside options with a line;
- circles, a slanting length asked, a triangle with three equal sides, angles in degrees;
- the way round asked: lengths'; how many triangles: figure-counting's; a cut that is looked for: cutting's; the largest area: largest-smallest's;
- a change of square units; a product of two numbers of two digits unless one is whole tens or both are under 25;
- an area above 10 000; `length` at difficulty 1, `larger-by` before difficulty 3;
- four areas round a point of which the picture shows a length too, for that gives the answer another way.
