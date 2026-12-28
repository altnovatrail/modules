---
id: volume
title: Volume
prerequisites: [views, area]
kinds: [blocks, tanks]
picture: 85
solver: [blocks, tanks]
questions: [volume, edge, fit-count, level, rise, fewest-stones]
read_off: []
answer: number
limits: {"asks:fewest-stones": {most: 0, until: 1}, "asks:rise": {most: 0, from: 5}}
told:
  - {says: "as large as the stone", until: 2}
---

## Idea
How much a box holds is counted in layers. In a box 5 cm long, 4 cm wide and 3 cm high one layer has 5 × 4 = 20 cubes of 1 cm, and 3 layers make 60 cubic centimetres. So the volume is the area of the bottom, taken as many times as there are centimetres of height. Everything else in the topic is this one thought, turned round. A box of 60 cubic centimetres on a bottom of 20 is 3 cm high. Water in a tank has the shape of a box too: when a stone sinks and the water rises by 3 cm, a layer 3 cm thick has come, and that layer is as large as the stone. Water poured into another tank keeps its volume and changes its bottom, so the depth changes. The first olympiad step is to see what stays the same: the water, when a closed box is turned on its side; the clay, when a cube is made into a bar. The second is a cube twice as long: it is twice as long, twice as wide and twice as high, so it holds 2 × 2 × 2 = 8 of the small ones, not 2. The third is a tall block that stands in the water and sticks out: the water keeps its volume, but its bottom is now smaller by the bottom of the block. The topic is new in grade 5. Grade 4 counted cubes that a picture ruled, their paint, and the area of rectangles; here the edges are only told, and nobody can count the cubes one by one. Painted cubes, holes with paint and nets are views'; the area of a flat shape is area's; a tap that needs so many hours is work-rate's.

## The learner can
- find the volume of a box: one layer, then as many as there are;
- find an edge from the volume and the two other edges, or how deep so much water stands;
- say how many small boxes fill a large one, edge by edge;
- find the volume of a stone by how far the water rises;
- say how deep the water is in another tank, or in a closed box on its side;
- take a hole, a corner or an empty part off the whole box;
- change metres into centimetres before multiplying, and litres where the task says how many cubic centimetres one is;
- see that a cube with twice the edge holds 8 times as much.

## Harder
- a box filled with cubes of 2 or 3 cm (1) → with bricks that lie one way (2) → with bricks that fit only when they are turned (3) → a box where a gap stays whatever one does (4, 5)
- the volume of a box (1) → an edge from the volume (1, 2) → two boxes of one volume, a clay cube made into a bar (3) → an edge from the areas of three faces, then the volume, or the height from the area of all six (4)
- a stone and how far the water rises (2) → how many equal stones bring the water to the top (2, 3) → how much spills over (3) → a block with its three edges told goes under, and then a second one, until some water spills (4)
- water poured into an empty tank (2, 3) → into a tank with water in it (3) → a closed box turned onto another face (3) → a tall block that sticks out (4, 5)
- a hole right through a box (2, 3) → a tray folded from a sheet with its corners cut out (3, 4) → a swimming pool with two depths (3)
- how many whole cubes can be sawn from a block, and wood is left (3, 4)
- all lengths in centimetres (1, 2) → one length in metres (2, 3) → litres (3, 4)
- a spread of the 26: six boxes filled with cubes or bricks, four edges, seven stones and blocks in water, four with water poured or turned, five of holes, trays, pools and blocks sawn
- No reference task asks `edge` or `rise`: the four of an edge are the pool's, drawn with a "?" on that edge
- Stories, one a task: tea boxes in a crate, a fish tank, a stone from the beach, a toy ship's cargo, soap, a sand pit, a carton of juice on its side, a bird bath, a clay cube, an ice block, a paddling pool

## Examples
1. **Difficulty 1.** "The picture shows a box and one wooden cube. All the cubes are like this one. How many of them fill the box to the top, with no gaps?"
   Picture: `blocks`, `unit` cm, `cuboids`: `size` [12, 8, 6] labelled "Box", and an orange [2, 2, 2] labelled "Cube". Solution: a glass `box` [6, 4, 3], each square one cube, with one layer [6, 4, 1] in it.
   Answer: 72 (6 cubes along the length, 4 along the width: 24 in a layer; 3 layers).
   Options: 13, 24, 72, 288, 576.
   Trap: 13 (wrong-operation: adds 6, 4 and 3); 24 (area-for-volume: counts one layer); 288 (double-side-double-area: takes a cube with an edge of 2 cm for 2 cubic centimetres, 576 ÷ 2); 576 (stopped-early: gives the cubic centimetres of the box).
   Given: `{"ask": "fit-count", "of": "Cube", "in": "Box"}`, givens none.
2. **Difficulty 2.** "Amina lets a stone down into a tank of water. The stone lies under the water, and no water runs out. The picture shows the tank before and after. What is the volume of the stone in cubic centimetres?"
   Picture: `tanks`, two panels: "Before", `size` [30, 20, 25], `water` 12, a `drop` of one stone "?"; "After", `after` true, `water` 15, the stone "?" among its `things`. Solution: the same, in words a layer 3 cm thick.
   Answer: 1800 (the water rose by 15 − 12 = 3 cm; 30 × 20 × 3).
   Options: 150, 600, 1800, 7200, 9000.
   Trap: 150 (wrong-operation: adds the length and the width, 50 × 3); 600 (area-for-volume: takes a layer 1 cm thick); 7200 (stopped-early: gives the water, 600 × 12); 9000 (stopped-early: gives the water and the stone together, 600 × 15).
   Given: `{"ask": "volume", "of": "stone"}`, givens none.
3. **Difficulty 3.** "The bottom of tank A is 40 cm long and 30 cm wide. The water in it is 6 cm deep. Tank B is empty and 30 cm high. Its bottom is 20 cm long and 15 cm wide. Bjorn pours all the water from A into B. How many centimetres deep is the water in B?"
   No picture. Hidden scene: `tanks`, "A" [40, 30, 20] with `water` 6, "B" [20, 15, 30] empty, `pour` from A to B. Solution: the same picture.
   Answer: 24 (the water is 40 × 30 × 6 = 7200 cubic centimetres; the bottom of B is 300; 7200 ÷ 300).
   Options: 4, 6, 10, 12, 24.
   Trap: 4 (stopped-early: finds that the bottom is 4 times smaller, and gives that); 6 (number-from-text: gives the depth in tank A, as if water kept its depth); 10 (wrong-operation: adds 4 to the depth, not 4 times the depth); 12 (double-side-double-area: thinks that sides half as long only double the depth).
   Given: `{"ask": "level", "tank": "B"}`, givens none.
4. **Difficulty 4.** "This glass box is closed on all sides. The areas of three of its faces are written on them. Every edge of the box is a whole number of centimetres long. How many cubic centimetres does the box hold?"
   Picture: `tanks`: `size` [8, 6, 4], `lid`, `show` "faces": 32 in front, 48 on top, 24 at the right side. Solution: the same box with its edges, 8, 6 and 4.
   Answer: 192 (the edge that the front and the top share goes into 32 and 48: with 8 the others are 4 and 6, and 6 × 4 = 24 fits; 48 × 4).
   Options: 8, 104, 192, 208, 1152.
   Trap: 8 (stopped-early: gives an edge); 104 (area-for-volume: adds the three areas); 208 (area-for-volume: adds the areas of all six faces); 1152 (wrong-operation: multiplies two of the areas, 48 × 24).
   Given: `{"ask": "volume", "of": "tank"}`, givens none.
5. **Difficulty 5.** "There is some water in a tank. Nils lets a tall stone block down until it stands on the bottom, just as it is drawn. Its top stays above the water, and no water runs out. How many centimetres deep is the water now?"
   Picture: `tanks`: `size` [40, 30, 40], `water` 12, a `drop` of a red block [20, 20, 30]. Solution: the same tank as "Before", then "After", `after` true, with the block among its `things` and `water` 18.
   Answer: 18 (the water is 40 × 30 × 12 = 14 400 cubic centimetres; round the block it has 1200 − 400 = 800 square centimetres of bottom; 14 400 ÷ 800).
   Options: 6, 16, 18, 24, 36.
   Trap: 6 (stopped-early: gives how far the water rises); 16 (stopped-early: counts only the 12 cm of the block that were under the old water, 400 × 12 ÷ 1200 = 4); 24 (double-side-double-area: the block is half as long as the tank, so it takes half of the bottom away); 36 (wrong-operation: shares by the bottom of the block, 14 400 ÷ 400).
   Given: `{"ask": "level"}`, givens none.

## Mistakes
- area-for-volume: counts one layer, or adds the faces, for the whole box.
- wrong-operation: adds the edges where they are multiplied, or shares by another bottom.
- units-mixed: multiplies metres by centimetres as if they were one unit.
- counted-only-seen: counts only the bricks or the faces that the picture shows.
- inside-forgotten: counts a box with a hole as if it were full, or takes the hole off one layer alone.
- stopped-early: gives a step on the way: one edge, the water before, the cubic centimetres for the bricks.
- double-side-double-area: thinks that twice the edge holds twice as much, or that sides half as long only halve the bottom.
- number-from-text: gives a depth or a length that the task tells, as if water kept its depth in another tank.

## Ways
- layer-by-layer: finds what one layer holds and takes it as many times as there are layers. The topic's own way.
- length-times-width: finds the bottom first, how many squares lie in it. Good for water, whose layer always covers the bottom.
- box-round: takes the whole box and then takes the hole, the corners or the empty part off.
- work-backwards: shares the volume by one layer to find the height, or starts from the faces and goes back to the edges.
- draw: draws the bottom with what stands on it, or the tank before and after, and writes the lengths.

## How to explain
Fill the box in your head with little cubes, one centimetre each way. First cover the bottom, row beside row. That is one layer. How many layers go on top of one another until the box is full? Water does the same, only its cubes cannot be seen. When the water goes up, a new layer has come, and it covers the whole bottom. When you pour, nothing is lost: ask how large a layer is now, and how many of them this water makes. If a block stands in the tank, the water has less room below, so its layers are smaller and it climbs higher.

## Pictures
- `blocks` with `cuboids`: one to three boxes with their lengths written on the edges, in `cm` or `m`, one of them "?" at most; a small brick beside a large box is drawn larger than it is, and the words say so. Labels have at most 8 characters. Edges to 1000, the longest at most 10 times the shortest, or the box is too flat to draw. A scene has one unit: where a length is told in metres and another in centimetres, the statement tells them, and the scene, in centimetres, stays hidden.
- A `hole` is drawn at its mouth, its two lengths beside the box, "4 cm × 4 cm"; keep each between a tenth and nine tenths of its edge, for one too narrow to see is refused. A pool of two flat boxes comes out small on a phone, so its lengths are told and it is drawn in the solution, or its depths are at least a fifth of its length.
- `blocks` with a ruled `box` of at most 8 along an edge and one brick beside it, ruled too (`cubes` true), its label of at most 3 characters, as "A": only for bricks that must be turned.
- `tanks`: one tank, or two side by side, before and after, or two labelled tanks with a pouring arrow. Three in a row are too small on a phone, and a tank much smaller than the one beside it is refused. Two panels each need a label of at most 8 characters. The panel `after` names in `things` all that lies in the tank, what fell in too. Edges to 500, water whole centimetres deep, at most 12 stones. "Before" holds the `drop` itself, or a panel after it is refused. "Before" and "After" with two blocks waiting are mostly too wide for a phone and refused, and what lies in a tank stands side by side on its bottom: of stones of 120 cubic centimetres three fit in a tank 20 cm long, not four. So the solution of two blocks draws the tank after alone, and that of many stones the empty space above the water, as one box of `blocks`. A tank shows its edges, or, with a `lid` and no water, the areas of its faces, never both. The picture writes "48 cm²" on a face and "50 cm³" at a stone, so the statement says in words that they are areas or volumes.
- Left out: the volume, the area of the bottom, the number of a layer, the level that is asked. The solution draws the tank after, or one layer in the box.
- Four or five of the 26 have no picture, every tray among them: the statement tells every edge, and the scene is drawn in the solution. Such a statement says length, width and height in this order.
- Nothing is read off: the picture's words tell lengths and levels, never a volume that is asked.

## Questions
- `volume` (blocks): the volume of the cuboid `of`, or of all the cuboids together when `of` is left out: a pool with two depths is two boxes side by side; answers `{number}`, in cubic units of the scene. Givens none, but for a tray, below. A cuboid may have a `hole`, right through its middle, `{"through": "width" | "depth" | "height", "size": [a, b]}`, a and b along the two other edges in the order width, depth, height; it is taken off: `size` [10, 10, 10] with a hole [4, 4] through the height is 1000 − 160 = 840. A box with a hole takes no other question here.
- `volume` (blocks) of a tray: givens `{"sheet": [30, 22], "corner": 4}`, a tray without a lid, folded from a sheet of paper after a square with that side is cut out of each corner. The scene's one cuboid is the tray, `size` [22, 14, 4], and is refused when the sheet does not make it. Its edges tell the first step, so the statement tells the sheet and the tray is drawn in the solution alone. Answers `{number}`: 22 × 14 × 4 = 1232.
- `volume` (tanks): question member `of`: `"stone"`, one stone "?", by the levels before and after; `"water"`; `"tank"`, all it holds, by its edges or its faces; `"room"`, the water still needed to fill it; `"spill"`, what runs over; and `tank`, a label, where there are two; givens none; answers `{number}`, in litres when the scene has `litres`. The solver also proves a decimal, 10.5, so the writer sees to it that the answer is whole; one of more than 3 places is refused.
- `edge` (blocks): the length at the "?" of a cuboid; its `ask` names that edge, "width", "depth" or "height", while `size` holds the true length for the drawing alone: the solver does not read it and the words say "a question mark for its height", so the picture is shown; exactly one of the givens `volume`, `surface`, the area of all six faces, and `as`, the label of another cuboid of the scene with the same volume; answers `{number}`; refused when they do not make the length drawn. `{"as": "Cube"}`: a cube with an edge of 12 made into a bar 24 wide and 9 deep, 8 high.
- `fit-count` (blocks): how many cuboids like `of` fill the cuboid `in`, all turned one way and with no gap; both by their lengths; refused when a gap stays. A CUBE alone may leave a gap: as many go along each edge as go whole, multiplied, so a block 23 by 16 by 11 gives 4 × 3 × 2 = 24 cubes of 5. The statement then says that the cubes are sawn along the edges or stacked in straight rows; a cube longer than an edge is refused. Or, with a ruled `box` and no `in`, how many blocks like `of` fit in it at most, turned any way: a box 5 by 4 by 3 takes 14 blocks 2 by 2 by 1, not 15.
- `level`, `rise` (tanks): how deep the water of `tank` is after a drop, after a pouring or in a closed tank turned onto another face, or how far it rose; blocks that stick out are counted by their bottom alone; water above the rim spills; givens none; answers `{number}`. A closed tank 10 by 8 by 24 with 15 cm of water, laid on its face 24 by 10, has 5 cm.
- `fewest-stones` (tanks): how many equal stones bring the water to `level`, or to the top; answers `{number}`: a tank 20 by 10 by 15 with 12 cm of water and stones of 50 cubic centimetres need 12.
- What no solver proves: that nothing runs out or soaks in, that the stone lies wholly under the water, and which way a block stands. The words tell it.

## Not allowed
- an answer that is no whole number of centimetres, cubic centimetres or litres, also on the way;
- cubic metres turned into cubic centimetres; litres without "1 litre is 1000 cubic centimetres"; millilitres;
- more than two units in one task; a factor of more than two digits that is no whole hundreds;
- a tap, a pump or a time to fill (work-rate); a mixture or a price for a litre (ratio-sharing, compare-groups);
- cubes counted one by one in a picture and the paper that covers a box, which grade 4 asks; painted cubes (views);
- a stone that floats, or water that soaks into it; somebody or an animal in the tank when a stone falls;
- the formula with letters; "cm³" in a statement; the words density and capacity;
- "the water that comes up is as large as the stone" told after difficulty 2; rise at 5, fewest-stones at 1.
