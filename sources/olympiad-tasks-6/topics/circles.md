---
id: circles
title: Round parts cancel
prerequisites: [right-triangle]
types: [bulge-fills-hollow, square-of-the-radius, touching-circles, double-cover, moons]
kinds: [shade]
picture: 80
solver: [shade, enumerate]
questions: [area, shaded, fraction, perimeter, length, larger-by, amounts]
read_off: []
answer: number
told:
  - {says: "π (×|times) (the |its )?radius", until: 2}
  - {says: "as large as the (half circle|one) on the longest side", until: 2}
---

## Idea
Arcs, radii and petals look hard, but in each of these figures the round part goes away at the right look, or is left once, at the very end. The topic is new in grade 6. The child meets the radius and the number π here: a circle covers π × radius × radius. From right-triangle it brings that the squares on the two short sides of a right triangle are together as large as the square on the longest one. The work is never a long sum with 3.14; it is to see which pieces are equal, which are counted twice, and what one need not know.

`bulge-fills-hollow`: a piece that stands out fits a hollow of the same form. Move it, and the edge is straight. A strip 10 cm long has a half circle cut into its left end and the same half circle stuck out at its right end, 6 cm across: it is a rectangle, 10 × 6 = 60. The sign: two round edges of one radius, one bent out and one bent in. In `moons` the pieces differ in form and only their areas agree; in `slide-the-vertex`, of area, the piece itself changes its form.

`square-of-the-radius`: the area of a circle asks for radius × radius alone, and that is often an area one can find when the radius is no whole number and no fraction. A square stands in a circle and covers 14: its four parts are right triangles with two sides r, so 2 × r × r = 14 and the circle covers 7 × π. The sign: a length one tries to find does not come out. Where the radius is a whole number, it is no task of the type.

`touching-circles`: the centres of two circles that touch from outside are as far apart as the two radii together; where one lies inside the other, as far as the larger radius less the smaller. Go round the centres and add: a small radius that came with a plus comes again with a minus, and is gone. Two circles in one of radius 17 that touch it and each other: (17 − x) + (17 − y) + (x + y) = 34. The sign: circles that touch, and a radius that nobody tells. In `strips-and-a-corner` what links two sides is kept as a whole; here it vanishes.

`double-cover`: add the areas of the pieces and compare them with the whole. What lies under two pieces is counted twice, what lies bare not at all, so the surplus is the double part less the bare part. Two quarter circles of radius 6 in a square of 7 make 56.52, the square 49: the petal is 7.52 larger than the bare corners, though neither is known. The sign: pieces that overlap in a frame. In grade 5 two groups shared some children; the new step is the bare part. In `add-the-missing-piece` one adds a piece to both sides; here nothing is added.

`moons`: half circles on the two short sides of a right triangle are together as large as the one on the longest side, for so are the squares. So two moons outside the large half circle are as large as the triangle. Sides 6 and 8: both moons together 24, and no π. A rectangle in a circle has four moons, as large as the rectangle. The sign: half circles stand on the sides of a figure with right angles. `double-cover` compares pieces with a frame; here the round areas are equal among themselves.

## The learner can
- move a round piece into a hollow of the same radius and name the straight figure;
- say what part of a square is coloured when its edges are round;
- find radius × radius as an area, from a square, from a right triangle, from squared paper or a ring;
- go from a circle's area back to a square in it or round it;
- write the way between the centres of two circles that touch, from outside and from inside;
- go round three or four centres and see which radii vanish;
- compare what is covered twice with what is bare;
- exchange two half circles for one, and moons for a triangle or a rectangle.

## Harder
- `bulge-fills-hollow`: a strip with a hollow and a bulge (1) → a square that lost a quarter circle at two corners and got a half circle on top; what part of a square of four small ones is coloured (2) → a vase with two bulges and two hollows; the side of the square from the area (3) → two half circles on neighbouring sides of a square cross; what lies in just one of them is half the square (4)
- `square-of-the-radius`: the square on the radius is drawn and told (1) → a half circle over the slanted side of a right triangle; a circle round a square (2) → a circle on squared paper whose edge passes a crossing 1 across and 3 up from its centre (3) → a ring: a line 20 long touches the small circle and ends on the large one, so the ring covers 100 × π; from a circle of 62.8 back to the square round it, 80 (4)
- `touching-circles`: three coins that touch, the way round their centres from the radii (1) → two in a large one whose radius is told (2) → back from three distances to the large radius; four in a ring, 6, 4 and 3 apart, and the fourth distance, 5 (3) → three in a row inside a large one, the middle one does not touch it and its radius stays in the sum (4) → centres 6, 8 and 10 apart, all three radii and the area of the circles together, 175.84 (5)
- `double-cover`: round mats of 9 and 7 m² on a floor of 12 m², 1 m² stays bare, so 5 m² lie twice (1) → the petal of two quarter circles in a square, nothing bare (2) → four half circles that fill a square with four petals; two quarter circles and a bare piece, one of them told (3) → two sprinklers, neither part known (4) → half circles on the short sides of a right triangle, 6 and 8, turned inwards: the petal and what sticks out are together 15.25 (5)
- `moons`: triangle with sides 6 and 8, the rule of the half circles told; half circles of 18 and 32 on the short sides, how large the third (2) → four moons of a rectangle 5 by 12; from moons of 30 and a short side of 5 to the other, 12 (3) → moons of 150 on a triangle with the longest side 25, how far its corner is from that side, 12 (4) → from one moon of a square to the circle (5)
- stories: a stencil, biscuit cutters, a round pond with a square raft, coins on a table, plates on a tray, lawn sprinklers, mats, a clover, a jigsaw piece, a lid, pancakes in a pan

## Examples
1. **Difficulty 1, `bulge-fills-hollow`.** "Eva cuts a strip out of blue paper. Its two long edges are straight. On the left a half circle is cut in, on the right a half circle stands out. Each half circle is 6 cm across. How many square centimetres does the strip cover?"
   Picture: shade — a sheet, `rectangle` [18, 8]; K [2, 1], L [12, 1], M [12, 7], N [2, 7], U [2, 4], V [12, 4]; one blue region from K to L, round V clockwise to M, to N, round U anticlockwise to K, "?"; the line from N to M 10 cm.
   Solution picture: the same with the half circle on the right white and drawn in the hollow, a rectangle 10 by 6.
   Answer: 60 (the half circle on the right fits the hollow on the left; 10 × 6). Options: 30, 45.87, 60, 74.13, 120.
   Trap: 30 (judged-by-look: a strip with a piece bitten out looks like half a rectangle); 45.87 (stopped-early: takes off the hollow and does not add the bulge, 60 − 14.13); 74.13 (stopped-early: adds the bulge and does not take off the hollow); 120 (radius-for-diameter: takes 6 cm from the centre to the edge, so the strip is 12 cm high).
   Given: `{"ask": "area"}` (shade), no givens; number options.
2. **Difficulty 2, `square-of-the-radius`.** "A yellow half circle stands on the longest side of a right triangle. A whole circle covers π × radius × radius, where the radius goes from the centre to the edge. Take π = 3.14. What is the area of the half circle in square centimetres?"
   Picture: shade — a sheet, `rectangle` [9, 7]; P [2, 4], Q [2, 6], R [8, 6], S [5, 5]; the triangle P, Q, R drawn; one yellow region from P round S clockwise to R, "?"; the line from P to Q 2 cm, from Q to R 6 cm.
   Solution picture: the same with the line from S to R marked r.
   Answer: 15.7 (the square on the longest side is 4 + 36 = 40; that side is two radii, so 4 × r × r = 40 and r × r = 10; the circle covers 31.4, half of it 15.7; r itself is never found). Options: 14.13, 15.7, 25.12, 31.4, 62.8.
   Trap: 14.13 (judged-by-look: takes the longest side for 6 cm, as long as the one under it); 25.12 (legs-added: takes 2 + 6 = 8 for the longest side); 31.4 (radius-not-squared: half of the longest side, so half of its square, 20); 62.8 (radius-for-diameter: takes 40 for radius × radius).
   Given: `{"ask": "area"}` (shade), givens `{"pi": 3.14}`; number options.
3. **Difficulty 3, `touching-circles`.** "Two round tables stand on a round carpet with the centre O. The tables touch each other, and each just reaches the edge of the carpet from inside. The centres of the tables are P and Q. OP is 13 dm, OQ is 14 dm and PQ is 15 dm. What is the radius of the carpet in decimetres?"
   Picture: shade — a sheet, `square` 46, O its centre; P [19.8, 10.4], Q [34.2, 14.6], E [10.4, 39.8], T [15, 16.8], W [38.4, 20.2]; circles round O through E, round P through T, round Q through W; the yellow triangle O, P, Q; the line from O to E "?"; letters O, P, Q.
   Solution picture: the same, the radii of the tables dashed on the line PQ and on the lines from O.
   Answer: 21 (OP is the large radius less the radius of one table, OQ less that of the other, PQ both of them together; in 13 + 14 + 15 = 42 the tables vanish and two large radii are left). Options: 6, 14, 21, 27, 42.
   Trap: 6 (inside-as-outside: takes OP and OQ for sums of radii too, as if all three stood side by side, (13 + 14 − 15) ÷ 2); 14 (judged-by-look: takes the middle of the three distances); 27 (stopped-early: adds OP and OQ and leaves the small radii out); 42 (stopped-early: gives both large radii together).
   Given: `{"ask": "length"}` (shade), givens `{"known": [{"ask": "length", "of": ["O", "P"], "is": 13}, {"ask": "length", "of": ["O", "Q"], "is": 14}, {"ask": "length", "of": ["P", "Q"], "is": 15}]}`; number options.
4. **Difficulty 4, `double-cover`.** "The picture shows a lawn and its sides. A sprinkler stands at each end of one long side. Each of them waters a quarter of a circle with a radius of 10 m. Some grass is watered twice, and some stays dry. Take π = 3.14. By how many square metres is the part watered twice larger than the dry part?"
   Picture: shade — `rectangle` [12, 10], X [6, 2], E [2, 10], F [10, 10]; from E round C to X and round D to F, back to E, green; from D to A, round D to X, round C to E, blue, and so its mirror image on the right; from A to B, round C to X, round D to A, white; the lines from D to C 12 m and from A to D 10 m.
   Solution picture: the same with the two quarter circles apart beside the lawn.
   Answer: 37 (the two quarters are half a circle, 3.14 × 50 = 157; in 157 the double part is counted twice and the dry part not at all; the lawn is 120; 157 − 120). Options: 37, 41.5, 78.5, 80.75, 157.
   Trap: 41.5 (stopped-early: takes one quarter circle from the lawn); 78.5 (stopped-early: gives one quarter circle); 80.75 (radius-for-diameter: takes quarters with a radius of 5 m and sets them against the lawn); 157 (shared-once: adds both quarters as if nothing lay in both).
   Given: `{"ask": "larger-by", "a": "green", "b": "white"}` (shade), givens `{"pi": 3.14}`; number options.
5. **Difficulty 5, `moons`.** "A yellow circle passes through the four corners of a square. On each side of the square stands a half circle, turned outwards. The parts of these half circles outside the yellow circle are four blue moons. One of them has its area in it, in square centimetres. Take π = 3.14. What is the area of the yellow circle?"
   Picture: shade — a sheet, `square` 22, O its centre; P [6, 6], Q [16, 6], R [16, 16], S [6, 16] and the middles of its sides; four blue moons, each round the middle of a side clockwise and round O back, the first marked 25; the square and the four pieces between it and the circle yellow.
   Solution picture: the same with the diagonals of the square.
   Answer: 157 (the half circles on two neighbouring sides are as large as half the yellow circle, so the four moons are as large as the square: 4 × 25 = 100; its four parts are right triangles with two sides r, so 2 × r × r = 100 and r × r = 50; 3.14 × 50). Options: 78.5, 100, 157, 200, 314.
   Trap: 78.5 (radius-not-squared: takes the quarter of the square, 25, for radius × radius); 100 (stopped-early: gives the square); 200 (shared-once: adds the square and the four moons); 314 (radius-for-diameter: takes the side of the square, 10, for the radius).
   Given: `{"ask": "shaded", "color": "yellow"}` (shade), givens `{"pi": 3.14}`; number options.

## Mistakes
- radius-for-diameter: takes the way across a circle for the way from its centre, or the side of a square for a radius.
- radius-not-squared: takes half the length, so half the area, or multiplies by the radius once.
- round-for-area: takes the way round a circle, 2 × π × radius, for what it covers.
- inside-as-outside: adds the radii where one circle lies inside the other, or takes one from the other where they stand side by side.
- shared-once: adds two round pieces and does not see that they overlap, or adds the moons to the figure they are equal to.
- legs-added: takes the two short sides together for the longest side.
- stopped-early: moves only one of the pieces, gives the square, one quarter circle or two radii together.
- judged-by-look: says "about half" or "as long as that one" from the drawing.

## Ways
- cut-and-move: turns a bulge into the hollow of the same form, so that the edge is straight. The topic's own way.
- squares-on-the-sides: writes the square on the longest side as two squares, and gets radius × radius, or one half circle for two.
- add-a-line: draws the radii to the corners, or joins the centres of circles that touch.
- take-off-the-bad: adds the pieces, takes off the whole, and asks what the surplus is made of.
- box-round: takes the square round the figure and what is left of it.
- name-it: calls a radius nobody tells x, goes round the centres and sees it vanish.

## How to explain
Do not reach for π at once. Look at the round edges first. Does one bend out just as another bends in? Then move the piece. Do you need the radius, or only the radius times itself? That one is an area, and a square or a right triangle may tell it. Do circles touch? Join their centres, and write each way as radii added or taken off; those you do not know may go by themselves. Do pieces overlap? Add them all and ask what was counted twice and what was never counted. π comes last, if it is left at all.

## Pictures
- shade: a figure to scale in a frame. Half circles and circles that stand out need room, so the frame is then a sheet of paper round the figure, a unit or two wider on each side. The kind takes 16 points, 10 curves, 10 regions and 8 lengths; on a phone at most 6 regions beside the white ones, two lengths and one "?". A number beside a line needs room: not on the line between two centres, where the circles cross it; such distances stand in the statement, with letters at the centres.
- 21 to 27 of the 30 tasks show a picture: all of `bulge-fills-hollow` and most of each other type. Without one go the mats on a floor, three coins and a tray, the two half circles of 18 and 32.
- Left out: the piece already moved, the diagonals of a square in a circle, r, the centres joined where joining is the step, a region in two colours that gives the double part away where the words do not name it.
- The picture's words tell every point by its steps across and down and a circle by its radius. So draw a circle whose radius is not told `through` a point, and let no point stand at a number that is the key.

## Questions
- `area` (shade): the region `of`, or the one marked "?"; for `bulge-fills-hollow` and `square-of-the-radius`. Needs a length or an area written in the picture, or `known`; givens `pi`. {number}; with no `pi` and π in the answer a {text}, so give `pi`. Refused where the answer is no decimal: 800 × π ÷ 3.
- `shaded` (shade): all regions of `color`, or all that are not white; a whole circle with a square in it is the square and four pieces of one colour. {number}.
- `fraction` (shade): what part of the frame is coloured, for one or two tasks of `bulge-fills-hollow`, the frame then being the square itself. {text} "1/4".
- `perimeter` (shade): the way round a region, as the triangle of three centres or the shape of four. It reads the circles as they are drawn. That another size of the small ones gives the same, no solver proves: the solution says it.
- `length` (shade): the line marked "?". {number}.
- lacks range of `length` (shade): member `of`, two named points, for their distance with no line and no "?" in the picture: four coins with centres [0, 0], [6, 0], [3, 4], [0, 4], `of` the second and the third: 5. {number}; refused where the distance is no fraction.
- lacks member `known` (shade), a given of every question: a list of 1 to 4 facts the statement tells in words, each a question of `area`, `shaded`, `perimeter` or `length` with its members and `is`, a number above 0 up to 10 000. Where no label fixes the size, the first fact does: the drawn figure is taken so many times larger that it holds, an area by `is` over the area drawn, a length by the root of that; the further facts, and all of them where a label stands, have to hold in the figure, else the scene is refused. With `pi` an amount with π is read by it. Refused where the answer comes out as no decimal. A square in a circle drawn with an area of 20, known 40: the circle is 62.8. Half circles on sides 3, 4 and 5, the two small ones known 18 and 32: the third is 50. Example 3: 21.
- lacks question `larger-by` (shade): by how much the part `a` covers more than `b`, each a region by index or letter, a list of them, or a colour; `white` counts here. Givens `pi`, `known`. {number}; refused where `a` is not the larger or a region stands in both. Example 4: 37.
- lacks range (shade): an arc turns only by whole steps of 30° or 45° now. Let a region's edge run along an arc of any turn whose two ends are named points equally far from its centre. The area of such a region alone is no amount the kind can write, so a number as its label, and a question for it alone, are refused. `shaded` and `larger-by` first add, exactly, the turns of all arcs with the same radius × radius, those of a region taken off with a minus; where the sum is a whole number of steps, the area is exact, and else there is no answer. The moons of a triangle 6, 8, 10: 24. Needed by every moon but the square's, and by example 4.
- lacks member `sheet` (shade): `"sheet": true` beside a square or rectangle as `frame`: the frame is not drawn, its corners have no letters, and the words say "on a sheet of paper" in place of "a rectangle ABCD".
- lacks question `amounts` (enumerate), told in full in the idea of whole-only: for `double-cover` with areas told, as the mats: `names` ["twice", "bare"], `facts` [{"times": [1, −1], "is": 4}, {"times": [0, 1], "is": 1}], `want` ["twice"]: 5. Reads no scene.
- What no solver proves: that two pieces have the same form, and that a figure told in words is the one drawn.

## Not allowed
- the formula "π × radius × radius" told after difficulty 2; the word "radius" with no words for it at difficulties 1 and 2;
- the rule that two half circles make the third, told after difficulty 2; the names Hippocrates, lune, sector, segment, annulus, lens;
- a square root, or a radius told as a decimal found on a calculator; 3.14 multiplied twice in one solution, or by more than two digits;
- lengths of arcs, ropes and rolling: wheels; a mirror or a turn with no round edge: symmetry; straight figures alone: area and area-ratios;
- circles that cross where the type is the one of touching circles; a small circle whose size could be seen from the picture and would settle the answer;
- the area of one moon of a triangle whose short sides differ: it is no number a child can find;
- a drawing that is not to scale.
