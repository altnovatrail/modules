---
id: area-ratios
title: How many times larger?
prerequisites: [area]
types: [carry-the-areas, share-of-both-sides, areas-across, scale-area, small-copy]
kinds: [shade]
picture: 55
solver: shade
questions: [area, shaded, fraction, length, scaled]
read_off: []
answer: both
---

## Idea
Nobody works out a base or a height: areas and lengths are only compared, and a ratio of lengths becomes a ratio of areas, or the other way round. The topic is new in grade 6 and stands on the topic area. Grade 5 cut a shape into equal small parts and counted them; here the parts are unlike, and one passes from one to the next.

`carry-the-areas`: two triangles with one tip and equal bases on one line are equally large. So draw the line that is missing and pass the area on from neighbour to neighbour. A side of a triangle of 5 is made longer by its own length: the new triangle beside it covers 5 too, and one on a piece twice as long covers 10. The sign:
middles, thirds or a side made longer, and one area. Each step uses ONE base. In `share-of-both-sides` both sides of a corner are cut, and two shares are multiplied; in `slide-the-vertex`, of the topic area, the base stays and the tip moves.

`share-of-both-sides`: a corner of a triangle takes up the product of the two shares of its sides. Half of one side and a third of the other give 1/2 × 1/3 = 1/6 of the whole. The sign: points on two or three sides, each told by a share, and no size. Where only one side is cut, it is `carry-the-areas`.

`areas-across`: two straight lines from corner to corner cut a shape with four corners into four triangles, and the products of the areas across from each other are equal. With 2, 3 and 6 in a row round the crossing the fourth is 4, for 2 × 6 = 3 × 4. One sees it by two ratios: 2 : 3 is how the crossing cuts one line, and 4 : 6 is the same cut. The
sign: a crossing and three areas. In `areas-show-the-ratio`, which the course does not ask, one goes on to a length.

`scale-area`: if every length grows 3 times, every area grows 3 × 3 times and every volume 3 × 3 × 3 times, whatever the form. A tile three times as long and wide needs 9 times the paint. The sign: two things of one form, large and small, and what covers them or fills them. In `sizes-do-not-matter`, of the topic wheels, only lengths
are added, and nothing is multiplied twice; in `small-copy` lengths are compared with lengths.

`small-copy`: a line parallel to a side cuts a smaller copy off a triangle, and two parallel sides make two copies round the crossing of the diagonals: all lengths are smaller the same number of times. Sides of 4 and 6 across from each other make copies as 2 : 3. The sign: parallel lines, poles, shadows, and a LENGTH asked, with a distance that
nobody tells. In `three-four-five`, of right-triangle, squares give the length.

## The learner can
- draw the missing line, so that two triangles stand on one line with one tip;
- pass an area on over several triangles, and add up what comes out;
- say what part of a triangle a corner takes up, from the shares of two sides;
- take three corners off a triangle and find the middle piece as a part;
- find the fourth area at a crossing from three;
- say how an area and a volume grow when all lengths grow, and go back from an area to a length;
- find a smaller copy in a figure and the one number that all its lengths are multiplied by;
- find a height or a width without the distance that is missing.

## Harder
- `carry-the-areas`: a triangle cut in half, and one half cut again (1) → a side made longer twice, the new triangle asked; three lines from the corners to the middles and one of the six small pieces (2) → all three sides of a triangle made longer by their own length, the large triangle asked, 7 times; a part of a part with middles and thirds, the coloured part asked (3) → the
  four sides of a shape with unlike sides made longer, 5 times (4)
- `share-of-both-sides`: half of one side and half of the other, the part asked (1) → two shares told, the corner as a part; the corner's area told, the whole asked (2) → the band between two lines that cut off the same corner (3) → three corners taken off; the share of one side asked, from the other share and the part (4)
- `areas-across`: three small areas told, and that the crossing cuts one path as 1 : 2 (1) → three areas told, two of them beside each other as 1 : 3, and no word of the path (2) → any three areas told, the fourth asked; a line from the tip of a triangle to its base and a point on it joined to the other two corners, three of the four pieces told (3) → two sides parallel, so that the left and the right triangle are equal: the top one 4 and the bottom one 9 told, the whole asked, 25 (4) → two lines from
  two corners of a triangle: three triangles of 5, 10 and 8 told, the piece with four corners asked, 22; one joins the two points on the sides first (5)
- `scale-area`: a square tile with a side 3 times as long, how much paint (1) → the price of a large round pizza told by a small one (2) → sand in two pails of one form; the areas of two maps told, a length asked (3) → both an area and a volume in one story (4) → two volumes told, the paint asked, by way of the length (5)
- `small-copy`: a line beside the base at a told share of the side; a stick and a tree with their shadows (2) → two poles with ropes crossed, the height of the crossing; the largest square that stands on the base of a triangle (3) → a line across a shape with two parallel sides, at a told share of the way (4) → the line through the crossing of the diagonals (5)
- stories: a patchwork, a flag, a flower bed, a sail, a pizza, a statue and its small copy, cheeses, candles, a map, tiles, pails of sand, poles and ropes, shadows in the sun, a slide, a field with two paths

## Examples
1. **Difficulty 1, `carry-the-areas`.** "M is the middle of the side BC of a triangle. N is one third of the way from A to M. The yellow part covers 30 square centimetres. How many square centimetres does the blue part cover?"
   Picture: shade — `frame` {"triangle": [12, 10], "apex": "1/3"}, `letters` A, B, C, M, N; M the middle of C to B, N on A to M at 1/3; line B–N; regions A M C yellow 30, N B M blue "?"; no lengths. Solution picture: the white triangle A B N marked 10 as well, and one tick each on C to M and M to B.
   Answer: 20 (the triangle AMB has the same tip as the yellow one and an equal base, so it covers 30; in it the base AM is cut in 1 part and 2 parts with the tip B, so white is 10 and blue 20).
   Options: 20, 10, 15, 30, 45.
   Trap: 10 (stopped-early: gives the white part); 15 (unequal-parts: cuts 30 in two equal parts); 30 (stopped-early: gives the whole right half); 45 (judged-by-look: thinks blue is larger than yellow).
   Given: `{"ask": "area"}` (shade), no givens; number options.
2. **Difficulty 2, `share-of-both-sides`.** "A triangular flag has one orange corner. The point K is two thirds of the way from A to B. The point L is three fifths of the way from A to C. What part of the flag is orange?"
   Picture: shade — `frame` {"triangle": [12, 10], "apex": "1/3"}, `letters` A, B, C, K, L; K on A to B at 2/3, L on A to C at 3/5; one orange region A K L; no number. Solution picture: the same with the line from K to C.
   Answer: 2/5 (draw KC: the triangle AKC is 2/3 of the flag; the orange part is 3/5 of that, for L cuts AC; 2/3 × 3/5 = 6/15).
   Options: 2/5, 2/3, 3/5, 1/2, 2/15, all texts.
   Trap: 2/3 (one-side-share: takes the share of AB for the part); 3/5 (one-side-share: takes the share of AC); 1/2 (judged-by-look: orange and white seem equal); 2/15 (part-to-part: multiplies what is left of the sides, 1/3 and 2/5).
   Given: `{"ask": "fraction"}` (shade), no givens.
3. **Difficulty 3, `areas-across`.** "A patch of cloth has four straight sides. Two straight seams run from corner to corner and cut the patch into four triangles. The numbers are areas in square centimetres. What is the area of the pink triangle?"
   Picture: shade — unit cm, `frame` {"polygon": [[0, 4], [5, 0], [10, 4], ["11/4", 9]]}, P where A–C meets B–D; regions A B P yellow 8, B C P blue 12, C D P green 15, D A P pink "?"; no letters, no lengths. Solution picture: the same with 10.
   Answer: 10 (yellow and blue have the tip B, so the seam AC is cut at the crossing as 8 : 12 = 2 : 3; pink and green have the tip D and the same two bases, so pink is 2/3 of 15; across from each other 8 × 15 = 12 × 10).
   Options: 10, 11, 12, 15, 35.
   Trap: 11 (added-for-scaled: 4 less than 15, as 8 is 4 less than 12); 12 (judged-by-look: takes the triangles across from each other for equal); 15 (judged-by-look: takes it for as large as the green one); 35 (stopped-early: adds the three).
   Given: `{"ask": "area"}` (shade), no givens; number options.
4. **Difficulty 4, `scale-area`.** "A large cheese and a small one have the same round form. The large one is twice as wide and twice as high. It has a coat of 120 g of wax. The large cheese is melted and made into small ones, and nothing is lost. Each small one gets a coat of wax that is just as thick. How many grams of wax do all the small ones need together?"
   No picture. No scene. Solution picture: shade — `frame` {"square": 2} with its two middle lines, one small square coloured, for one side that is twice as long both ways.
   Answer: 240 (the coat follows the area, so a small one needs 120 ÷ 4 = 30 g; the cheese follows the volume, 2 × 2 × 2 = 8 small ones come out; 8 × 30).
   Options: 240, 120, 480, 60, 30.
   Trap: 120 (judged-by-look: thinks the same cheese needs the same wax); 480 (double-side-double-area: gives each small one half of the wax, 60, and takes 8 of them); 60 (double-side-double-area: takes 2 small ones in place of 8); 30 (stopped-early: gives the wax of one).
   Given: `{"ask": "scaled", "want": "area"}` (shade), givens `{"sizes": [2, 1], "amount": 120, "copies": "as-much"}`; number options.
5. **Difficulty 5, `small-copy`.** "A field has four straight sides. Two of them are parallel, which means that they never meet, however long they are made. They are 20 m and 30 m long. Two paths run from corner to corner and cross. Through the crossing runs a straight hedge, parallel to these two sides. It goes from one edge of the field to the other. How many metres long is the hedge?"
   No picture. Hidden scene: shade — unit m, `frame` {"polygon": [[3, 0], [23, 0], [30, 15], [0, 15]]}; G on A to D at 2/5, H on B to C at 2/5; lines A–C, B–D, G–H; one white region A B C D; lengths A to B 20, D to C 30, G to H "?". Solution picture: the two triangles at the crossing in two colours, and the left half of the hedge.
   Answer: 24 (the triangles on the two parallel sides are copies, as 20 : 30 = 2 : 3, so the crossing cuts each path as 2 : 3; the left half of the hedge cuts a copy off the triangle between the side of 20, the left edge and one path, and this copy is 3/5 as large in length, 12; the right half is 12 in the same way).
   Options: 24, 25, 12, 16, 26.
   Trap: 25 (judged-by-look: takes the hedge for the line half way, the middle of 20 and 30); 12 (stopped-early: gives one half of the hedge); 16 (part-to-part: takes 2/5 in place of 3/5, 8 and 8); 26 (part-to-part: takes 3/5 in place of 2/5 of the way from the side of 20, and adds 6).
   Given: `{"ask": "length"}` (shade), no givens; number options.

## Mistakes
- one-side-share: takes the share of one side for the share of the area, and forgets the other side.
- double-side-double-area: lets an area or a volume grow only as many times as the lengths.
- unequal-parts: takes a piece for a half or a third because there are two or three pieces.
- part-to-part: takes the rest of a side for the piece, or sets a piece against the other piece where the whole is meant.
- added-for-scaled: keeps a difference where the ratio stays: 8 to 12, so 11 to 15.
- judged-by-look: takes two triangles for equal, or a line for the middle one, by its look.
- stopped-early: gives one of the pieces, one copy or one half, a step before the answer.

## Ways
- pass-it-on: cuts the figure into triangles with one tip in common and passes the area on by the parts of their bases. The topic's own way.
- add-a-line: joins a point on a side to the corner across.
- scale-it: finds how many times longer all lengths are, and takes that twice for an area and three times for a volume.
- draw-bars: draws the parts of a base as equal bars, and finds what one part is worth.
- cut-and-move: cuts the large figure into copies of the small one and counts them.

## How to explain
Do not look for a height. Look for two triangles that stand on one line and have the same tip: then the one with the longer base is larger by just as many times. If there is no such tip, draw a line to a corner. So the area walks from one triangle to the next. Is a corner cut off? Take the share of one side first, and then the share of the other side
out of that. Is a whole thing made larger? Think of a square tile: it grows to the right and up, so you multiply twice, and a cube also grows in height, so three times. And where lines are parallel, look for a small triangle that has the same form as a large one.

## Pictures
- shade: a figure to scale with lines, coloured regions, areas in the regions and ticks for equal lengths. At least one region; an empty list of points, lines or lengths is refused, so leave it out; at most 16 points, 10 lines, 10 regions, 8 lengths; on a phone at most seven letters, seven regions, four lengths. The corners of the frame take the letters A to D, or A to C for a triangle, clockwise from the top.
- A shape with unlike sides, or with two parallel ones, is the frame itself, a `polygon`: 3 to 8 corners in order round it, x to the right and y down, the least of each 0; they are A, B, C … in that order. Refused: three neighbouring corners on one line. Two figures apart, or sides made longer, may stand on a `sheet`: `"sheet": true` beside a square or rectangle as `frame`, which is then not drawn and whose corners have no names.
- 14 to 19 of the 30 tasks show a picture. `carry-the-areas` and `areas-across` need one; `scale-area` has none in the statement, nor have the poles, the shadows and a hedge told in words.
- The picture's words say where a point stands on its line, as "two fifths of the way". So a picture that holds the point that is asked for, as the ends of the hedge, gives the share away: such a task has no picture. In `share-of-both-sides` the points are told from the corner that is cut off, and the key is never one of the shares told.
- Equal parts are shown by ticks or told in words, never both; thirds and fifths are told in words. It shows no length that would let the child count base by height.
- Never shown: the line to the corner that is missing, a mesh of equal small triangles, a small figure drawn inside the large one as often as it fits.

## Questions
- `area` (shade): the region marked "?", or `of`, by index or letter; for `carry-the-areas`, `areas-across`, and a corner whose whole is told. Givens `known`, or none; {number}. Refused where no area and no length is shown or `known`.
- `shaded` (shade): all coloured regions together, or those of `color`; for a whole asked from one piece, every piece a region of its own, for two regions never lie one over the other. Givens as for `area`; {number}. A corner of 24 that is 2/5 of the triangle, and the rest in another colour: 60.
- `fraction` (shade): what part of the frame the coloured regions, those of `color` or the region `of` cover; for `share-of-both-sides` and a part of a part. No givens; {text} in lowest terms, "2/5"; five such texts, no two of one value. Refused on a `sheet`.
- `length` (shade): the length marked "?", along a line that is drawn, or how far apart the two points `of` stand, with no line between them; for `small-copy`. Givens as for `area`; {number}. A pole A to D of 12 and one of 6 at the other end of a rectangle 15 wide, the ropes crossed: the crossing stands 4 high, and no distance is marked.
- `scaled` (shade): two things of one form, and what goes with them; for `scale-area`. It reads no scene, and a scene is refused: the picture of such a task is its solution's alone. Member `want`: "length", "area" or "volume", as what the amount grows. Givens: `sizes`, two different whole numbers from 1 to 1000, for the first thing and for the second; `of`, what these two are, "length" when left out, "area" or "volume"; `amount`, 1 to 10 000, what goes
  with the first thing, 1 when left out; `copies`, how many things like the second, 1 to 1000, 1 when left out, or "as-much", as many as what fills the first one fills. {number}, whole, at most 10 000. Refused where how many times longer the second is comes to no fraction, and where `as-much` comes to no whole number. `want` "area", sizes 20 and 50, amount 40: 250. `want` "length", `of` "area", sizes 4 and 9, amount 10: 15. `want` "area", `of` "volume", sizes 8 and 27, amount 12: 27.
- `known`, a given of every question but `scaled`: 1 to 4 facts told in words, as `{"ask": "area", "of": 0, "is": 60}`; `shaded` and `length` tell one too. Where no label gives the size, the first fact does; each of the others, and each one beside a label, has to hold in the figure. Refused where a fact tells what is asked.
- What no solver proves: that an area does not depend on the form of the triangle, for the scene draws one; that a coat as thick follows the area. The writer makes sure that the numbers shown fix the answer.

## Not allowed
- "similar", "proportional", "scale factor", "median", "trapezium" in a statement; say "the same form", "a smaller copy", "as many times", "two parallel sides";
- a base and a height told together, for then no ratio is needed; a triangle in a rectangle: grade 5's;
- an area that stays while a tip slides: the topic area; a slanted length from squares: right-triangle; lengths of ways and of round edges: wheels; the area of a circle by π: circles; lengths on a grid: coordinates;
- two things called alike that are not of one form, as a wider pizza that is also thicker, without saying so;
- a ratio of lengths that is no whole number or simple part, its parts above 10; a cube root of more than 1000;
- `scaled` with both an area and a volume below difficulty 4; a product of more than three shares;
- a decimal, π, a change of square or cubic units; food that is wasted, or a statue of a real person.
