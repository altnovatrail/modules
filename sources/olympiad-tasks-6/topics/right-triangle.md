---
id: right-triangle
title: The right triangle
prerequisites: [angles, area]
types: [pinwheel, three-four-five, half-of-equilateral, area-told-twice, other-diagonal]
kinds: [shade]
picture: 65
solver: shade
questions: [area, shaded, length, perimeter]
read_off: []
answer: number
told:
  - {says: "squares? on (the|its) (two )?(short|longest)", until: 1}
  - {says: "half as long as the longest", until: 1}
---

## Idea
A right angle ties lengths and areas together, so a slanted length that nobody can measure comes out by counting. There are five ways to it. The topic is new in grade 6: grade 5 took corners off a box on squared paper and found a height from an area that was told.
Here there is no squared paper, and the slanted length itself is asked or is used.

`pinwheel`: a slanted square and four equal right triangles belong together. They lie in it round a square hole, or round it in a larger frame. With short sides 1 and 3 each triangle covers 1 and a half, the four cover 6, and the hole has the side 3 − 1 = 2, so the slanted square covers 6 + 4 = 10. Its side
is no whole number, and nobody needs it. The sign: a square stands on the longest side of a right triangle, and an area is asked or told. In `three-four-five` the same fact is used as a rule, to get a length.

`three-four-five`: push all pieces that run one way together, and all that run the other way. They make the two short sides of one right triangle, and the squares on them together are the square on the straight way: 3 and 4 give 9 + 16 = 25, so 5. The sign: a way with turns of a right angle, or a
difference of heights and a distance, and the straight way asked. Where a box has to be opened first, it is `unfold-and-go-straight`, of the topic views.

`half-of-equilateral`: a right triangle with an angle of 30° is half of a triangle with three equal sides. So the side across from 30° is half of the longest: 8 gives 4. The sign: an angle of 30°, 60° or 150° and one slanted side; the height is not told. If no angle is named, it is `three-four-five`.

`area-told-twice`: count one area on two bases, and a length comes out that no other way gives. Short sides 3 and 4 and the longest 5: 3 × 4 = 5 × h, so h = 12/5. The sign: the shortest way from a point to a slanted line whose length is known. The area is not told: one finds it on the other base first. In
`two-rectangles-one-triangle`, of the topic area, one triangle links two shapes; here there is one shape.

`other-diagonal`: a rectangle has two diagonals, and they are equal. Instead of the one that is hard to find, take the other, which is known already. A rectangle with one corner in the centre of a circle of radius 5 and the corner across on the circle: the line between its other two corners is 5, whatever its sides
are. The sign: two lines that meet a right angle's sides at right angles, and the line between their feet asked. In `equal-distances-right-angle`, of the topic isosceles, one joins the middle of the longest side to the corner; here the point lies anywhere, and the whole diagonal is taken. In `rectangle-by-diagonals`, of
figure-counting, one counts rectangles.

## The learner can
- put a slanted square together from four equal right triangles and a hole, or take them off a frame;
- go back from the slanted square and the hole to one triangle;
- push the pieces of a way with turns together to two sides of one right angle;
- find the straight way from the squares on the two sides, and a short side from the longest one;
- see half of a triangle with three equal sides where an angle is 30°, 60° or 150°, and draw the height that is missing;
- count an area on two bases and find the shortest way to a slanted line;
- see a rectangle where two lines meet the sides of a right angle, and change one diagonal for the other;
- use two of these steps one after the other.

## Harder
- `pinwheel`: four triangles and the hole put together (1) → a frame whose corners are cut off by four equal triangles, the square in the middle asked; the slanted square and one triangle told, the side of the hole asked (2) → the slanted square 65 and the hole 9 told, one triangle asked; the frame has the side
  17 and the slanted square the side 13, one triangle asked (3) → four equal rectangles round a hole make a square of 121, the hole is 9, and the four diagonals make the square that is asked, 65 (4)
- `three-four-five`: a walk round one corner of a field, and how much the straight way saves, with the rule told (1) → a way of four pieces; three squares of unlike sizes in a row, as 4, 3 and 5, and a line from the low outer corner of the first to the high outer corner of the last, 13 (2) → two poles of different heights and a rope between their tops (3) → a ladder whose foot is moved
  nearer to the wall, and how much higher it reaches; a zigzag with right angles from corner to corner of a square, the area of the square asked (4)
- `half-of-equilateral`: a ramp that rises at 30°, with the rule told (1) → a pole and a rope at 60° to the ground, the distance on the ground asked (2) → an angle of 150° between two sides, the height falls outside; a shape with four equal sides and an angle of 30° (3) → two straight strips of paper cross at 30°, and the area where they
  lie one over the other is asked (4) → a shape with twelve equal sides and corners on a circle, cut from the centre (5)
- `area-told-twice`: two sides of a triangle and one height told, the other height asked (1) → a right triangle with three sides told, the way from the right angle to the longest side (2) → a shape with two pairs of parallel sides, its two heights and the way round told; the way from a corner of a rectangle to its diagonal, and what is left
  between the two feet (3) → a rectangle with a slanted path in it (4) → the largest square in the corner of a right triangle; a point equally far from three sides told (5, one of the two)
- `other-diagonal`: a rectangle in a quarter of a circle; a rectangle in a half circle, one corner in its centre, where that line is told and how wide the half circle is asked (2) → the way round the triangle that this line cuts off, where the rectangle's way round and the radius are told; the middles of the sides of a rectangle joined to a ring, each side a diagonal of a small rectangle (3) → a point on one
  diagonal of a square, its distance to a corner off that diagonal told; the line between the two feet on the sides that meet in the corner across is asked (4) → the shortest such line in a right triangle (5)
- stories: a wooden tile, a paper pinwheel, a robot on a floor, a field with a fence, a kite, a tent, a ramp, a roof, a lawn with three paths, a yard, a quarter-round stage, a garden gate, a flower bed, a window of coloured glass

## Examples
1. **Difficulty 1, `pinwheel`.** "Four equal right triangles of wood lie round a square tile. Together they make one large square. The picture shows how long the short sides are. What is the area of the large square in square centimetres?"
   Picture: shade — unit cm, `frame` {"polygon": [[4, 0], [10, 4], [6, 10], [0, 6]]}, its corners A to D; K [4, 4], L [6, 4], M [6, 6], N [4, 6]; orange regions A B K, B C L, C D M, D A N, a yellow region K L M N; lengths B to K 6, C to M 4.
   Solution picture: shade with `sheet`, `frame` {"rectangle": [18, 4]} — two triangles pushed together to a rectangle of 6 by 4, twice, and the tile of 2 by 2.
   Answer: 52 (two triangles make a rectangle of 4 × 6 = 24, four make 48; the tile has the side 6 − 4 = 2 and covers 4; 48 + 4).
   Options: 52, 100, 48, 50, 4.
   Trap: 100 (legs-added: takes 4 + 6 for the side of the large square); 48 (stopped-early: leaves the tile out); 50 (judged-by-look: takes the large square for half of a square of 10 by 10 round it); 4 (stopped-early: gives the tile).
   Given: `{"ask": "shaded"}` (shade), no givens; number options.
2. **Difficulty 2, `three-four-five`.** "A robot rolls over the floor of a large hall. It goes 6 m east, then 5 m north, then 3 m east again and 7 m north. How many metres is it in a straight line from its start to its end?"
   No picture. Hidden scene: shade — unit m, `frame` {"rectangle": [12, 9]}, line A–C, one white region A C D, lengths D to C 12, A to D 9, A to C "?". Solution picture: the way with its four pieces, and the same pieces pushed together to one corner.
   Answer: 15 (6 + 3 = 9 m east and 5 + 7 = 12 m north, with a right angle between them; 9 × 9 + 12 × 12 = 81 + 144 = 225 = 15 × 15).
   Options: 15, 21, 225, 12, 9.
   Trap: 21 (legs-added: adds all four pieces); 225 (square-not-undone: gives the square on the straight way); 12 (judged-by-look: takes the longer side for the straight way); 9 (stopped-early: gives how far east it is).
   Given: `{"ask": "length"}` (shade), no givens; number options.
3. **Difficulty 3, `half-of-equilateral`.** "Lena cuts an orange wing for a paper plane out of a sheet. The wing is the triangle PQR. Its angle at Q is 150°. What is the area of the wing in square centimetres?"
   Picture: shade — unit cm, `frame` {"rectangle": [26, 8]}, `sheet` true, `letters` P, Q, R; P [0, 6], Q [16, 6], R round Q, radius 10, angle 30; one orange region P R Q "?"; lengths P to Q 16, Q to R 10.
   Solution picture: the side PQ made longer beyond Q, the height from R dashed, and the same small triangle below the line, so that three equal sides show.
   Answer: 40 (beyond Q the side PQ makes an angle of 180° − 150° = 30° with QR; the height from R is across from 30°, so it is half of QR, 5; 16 × 5 ÷ 2).
   Options: 40, 80, 64, 160, 5.
   Trap: 80 (slanted-for-height: half of 16 × 10); 64 (wrong-side-halved: takes half of PQ for the height, 16 × 8 ÷ 2); 160 (triangle-not-halved: multiplies the two sides); 5 (stopped-early: gives the height).
   Given: `{"ask": "area"}` (shade), no givens; number options.
4. **Difficulty 4, `area-told-twice`.** "ABCD is a yard in the form of a rectangle, and E is the middle of the side CD. A straight path of 25 m runs from A to E. What is the shortest way from B to this path, in metres?"
   Picture: shade — unit m, `frame` {"rectangle": [30, 20]}, `letters` true; E the middle of C to D, F on A to E at 18/25; line A–E, dashed line B–F; one green region A B C D; lengths A to B 30, B to C 20, B to F "?". The 25 m stands in words, for beside the line it would read as the way from A to F. The statement may say that the dashed line meets the path at a right angle. Solution picture: the triangle A B E coloured.
   Answer: 24 (the triangle ABE stands on AB, and E lies on the side across, so its area is 30 × 20 ÷ 2 = 300; on the base AE it is 25 × h ÷ 2, so h = 600 ÷ 25).
   Options: 24, 12, 48, 20, 30.
   Trap: 12 (triangle-not-halved: writes 300 = 25 × h); 48 (triangle-not-halved: takes the whole yard for the triangle); 20 (judged-by-look: thinks B is as far from the path as from C); 30 (slanted-for-height: gives the side AB).
   Given: `{"ask": "length"}` (shade), givens `{"known": [{"ask": "length", "of": ["A", "E"], "is": 25}]}`; number options.
5. **Difficulty 5, `other-diagonal`.** "A flower bed is a right triangle with sides of 15 m, 20 m and 25 m. From a point P on the longest side, two straight paths run to the two short sides. They meet them at right angles, in K and L. A string is stretched from K to L. P can be anywhere on the longest side. How short can the string be, in metres?"
   No picture. Hidden scene: shade — unit m, `frame` {"triangle": [25, 12], "apex": "9/25"}; P on C to B at 9/25, K on C to A at 9/25, L on A to B at 9/25; lines P–K, P–L, K–L; one white region A K L; lengths A to B 20, K to L "?". Solution picture: the same with letters, the rectangle A L P K coloured, a dashed line A–P and no lengths.
   Answer: 12 (there are right angles at K, at L and in the corner A of the bed, so AKPL is a rectangle, and KL = AP; the shortest way from A to the longest side is the height; 15 × 20 = 25 × h, so h = 300 ÷ 25).
   Options: 12, 15, 6, 24, 35.
   Trap: 15 (judged-by-look: puts P in the end of the longest side, where the string lies along the short side); 6 (triangle-not-halved: writes 150 = 25 × h); 24 (triangle-not-halved: takes the whole rectangle of 15 by 20 for the bed); 35 (legs-added: adds the two short sides).
   Given: `{"ask": "length"}` (shade), no givens; number options.

## Mistakes
- stopped-early: gives a step on the way: the four triangles without the hole, the height in place of the area, the way one way only.
- judged-by-look: takes the slanted side for as long as a straight one, or a place for the nearest one, because it looks so.
- triangle-not-halved: leaves out the half of a triangle, or divides its area by the base and gives that as the height.
- legs-added: adds the two short sides for the slanted way.
- square-not-undone: gives the square on a side as the side, or the side as its square.
- longest-as-leg: takes the longest side for one of the two at the right angle, and adds where it should take away: the ladder, the rope.
- slanted-for-height: takes a slanted side for the height, or the slanted way for the shortest one.
- wrong-side-halved: halves a side that is not the one across from 30°.

## Ways
- squares-on-the-sides: puts a square on each side of the right triangle; the two small ones together are the large one. The topic's own way.
- cut-and-move: pushes the pieces of a way, or two triangles, together.
- add-a-line: draws the height that is missing, makes a side longer, or draws the other diagonal.
- say-it-two-ways: writes one area on two bases and sets the two equal.
- box-round: lays the frame round the slanted square and takes the four corners off.

## How to explain
Look for the right angle first, and if there is none, draw one. Is the way full of turns? Push all the pieces that run one way together, then all the others: now there is one corner and one straight way. Put a square on each side: the two small squares fill the large one. Is an angle of 30° told? Lay a second triangle like a
mirror picture beside it, and you see three equal sides. Is it a shortest way to a slanted line? Count the same area twice, each time on another side. And where two lines meet the sides of a corner at right angles, there is a rectangle: try its other diagonal.

## Pictures
- shade: a figure to scale, with points, lines, coloured regions and marked lengths. Every scene holds at least one region, white if need be, and a list of points that is not empty or is left out; at most 16 points, 10 lines, 10 regions and 8 lengths; on a phone at most seven letters, six lines and four lengths. The corners of the frame take the letters A to D, A to C for a triangle, clockwise from the top; other
  points have other letters. O is the centre of every frame but a triangle and a polygon; in a triangle no point is named O.
- `frame` {"polygon": [[4, 0], …]} is a shape of three to eight corners told in order round it, its least across and least down 0, lettered from A in that order: a slanted square stands alone in it. A corner takes two decimals or a part "p/q", so one at 30° is never exact there: it stands round a centre, on a sheet.
- `sheet`: true beside a frame "rectangle" or "square" leaves the frame undrawn; its corners have no names, so A to D are free, and O is its centre. For a wing, a roof, strips, a quarter or a half circle with a rectangle in it.
- 17 to 22 of the 30 tasks show a picture. `pinwheel` nearly always needs one. A way with turns, a ladder and example 5 are told in words.
- Any other frame is drawn. So no slanted square stands in a box that just fits, unless the frame is the task's own: it gives the way by its corners away.
- A length has no line of its own from end to end: with a point between its ends it reads as one of its parts. Mark it where no point lies between, or say it in words and give it in `known`. In the pinwheel of example 1 no harm is done: read either way, the short sides are 6 and 4.
- Never shown: the height that the child is to draw, the triangle with three equal sides, the other diagonal, the pieces pushed together. The solution shows them. In `three-four-five` a picture shows the turns and no right triangle.
- A region is coloured as a whole, or so that no triangle of the solution stands out. The picture marks no angle: the statement tells 30° or 150°, and right angles where they do not belong to a rectangle.
- The picture's words say where a point stands. In example 4 they say that F is 18/25 of the way: no harm, but no point of the key's own size is named so.

## Questions
- `area` (shade): the region marked "?", or `of`, by index or letter; for `pinwheel` and `half-of-equilateral`. {number}. Two regions never lie one over the other: the area of a whole that is cut is `shaded`.
- `shaded` (shade): all coloured regions together, or those of `color`; for the large square of example 1. {number}.
- `length` (shade): the length marked "?", along a line that is drawn, or `of`, two points with or without a line between them, which answers a number alone and is refused where it holds a root; for the other three types. {number}. The kind writes only lengths that are whole, a fraction or such a number of roots of 3 or 2, so the numbers are chosen that the slanted side is whole. Points round a centre stand at whole 30° or, in a figure with no 30°, at 45°.
- `perimeter` (shade): the way round a region whose sides are all whole or parts; for `other-diagonal`, the ring through the middles of a rectangle and the triangle that the line cuts off. {number}.
- Givens of all four: none, or `known`, one to four facts that the statement tells in words and the picture does not write: a question of `area`, `shaded`, `perimeter`, `length` or `path-length` with its members, and `is`, a number or "p/q". A label or `known` must tell the size, else the question is refused, and so is a fact that does not hold in the figure or that tells what is asked. The slanted square of 65 with the hole
  marked 9: `{"known": [{"ask": "shaded", "is": 65}]}`, and `area` of one triangle is 14. A rectangle AKPL of 34 m round in a quarter circle of radius 13: `{"ask": "path-length", "path": ["A", "K", "P", "L", "A"], "is": 34}`, and `perimeter` of the triangle AKL is 30.
- The solver measures the figure as it is drawn, and does not see what the statement leaves out: without `known` it answers 14 just the same. So every number told in words alone goes into `known`.
- What no solver proves: that the line from K to L is shortest where AP is the height, for the scene draws it there already; that the key is the same for every rectangle in the quarter circle; that an angle told in words is the one drawn. The writer proves these by hand, and checks the angle told against the one in the scene.

## Not allowed
- "Pythagoras", "hypotenuse", "leg", "equilateral", "square root", "sine", "altitude" in a statement; say "the longest side", "the two short sides", "three equal sides", "the shortest way";
- a slanted length that is no whole number as the key; a root in any option or solution;
- a slanted shape on squared paper whose box gives the area: grade 5's; a height from an area that is told: grade 5's;
- the right triangle with the sides 3, 4 and 5 themselves in a statement of difficulty 3 or more, for many know it by heart; take 8 and 15, 7 and 24, 20 and 21, or a many-times larger one;
- a way over the sides of a box: views; the middle of the longest side as the step: isosceles; π and the area of a round piece: circles; two shapes of one area: area; a copy made larger: area-ratios;
- a decimal in a statement or an option; a product of two numbers of two digits beyond squares up to 30 × 30;
- a ladder on which someone stands while it slides; a walk beside deep water; anybody who falls.
