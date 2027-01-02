---
id: views
title: Secrets of the cube
prerequisites: [right-triangle]
types: [surface-by-six-views, count-through-corners, hide-the-large-faces, slice-a-cube, unfold-and-go-straight]
kinds: [views, blocks, sections, shade]
picture: 60
solver: [views, blocks, solids, sections, shade]
questions: [surface, from-faces, count, dice-outside, cut-sides, cut-shape, cut-angle, shortest-surface, length]
read_off: []
answer: both
---

## Idea
A solid is turned into flat pictures: what one sees from six sides, its faces one by one, the cut through it, its surface laid flat. The answer is found on them. Grade 5 went back from painted small cubes to the large one, folded nets, rolled a die and counted the fewest cubes behind two pictures; all that stays there. New here: the surface as six pictures, a count through what each edge and corner shares, dice that one places oneself, a cut, and the shortest way over a surface.

`surface-by-six-views`: every painted square looks up, down, to the front, the back, the left or the right. So the surface of a stepped tower is its six views added, and opposite views are equal. Stacks of 2, 1 in the back row and one cube in front of the 2: 3 squares from above, 3 from the front, 3 from the side, twice 9 = 18. Where a stack stands lower than its neighbours on both sides, the walls of the pit are seen from no side: they are added. In grade 5 one counted squares on a cube with holes; `what-a-hole-adds` asks only for the change.

`count-through-corners`: nobody can see the whole solid, but the faces are told. Add up their sides: each edge was counted twice, once from either face. Add up their corners: each corner of the solid was counted as often as faces meet there. Eight triangles have 24 sides, so 12 edges. The sign: a ball or a lantern of many faces, too many to draw. In `newcomers-add-pairs`, of paths, people are paired; here faces share edges.

`hide-the-large-faces`: dots on opposite faces of a die make 7. A die held between two others loses 7, whatever one does; a die held at two faces side by side can hide 6 and 5, or 1 and 2, and one held at three faces round a corner 6, 5 and 4. So first see how each die is held, then choose. Three dice in an L: the one in the middle can hide 1 and 2, the two others 1 each, so 63 − 5 = 58 dots stay outside at most. In `hide-the-colour` places in a cube are shared out among colours.

`slice-a-cube`: a flat cut crosses each face of a cube in one straight line at most. Join the points that lie on one face, and go on over the edges: the cut closes as a flat figure, and its sides are compared on the faces they cross. Two diagonals of neighbouring faces from one corner: the third side is a diagonal too, so all three are equal and the angle is 60°, not 90°. The sign: points on a solid, and a shape or an angle that the drawing bends. In `unfold-and-go-straight` the faces are laid flat; here the solid is cut.

`unfold-and-go-straight`: the shortest way over a surface is a straight line once the faces are laid flat. A box can be laid flat in several ways, and the ways are compared. Edges 1, 3 and 3: rectangles 3 by 1 + 3 and 1 by 3 + 3, so squares of 25 and 37, and the shortest way is 5. The sign: an ant, a wire or a ribbon that stays on the surface. In `unfold-the-bounces`, of symmetry, a table is turned over and there is no solid.

## The learner can
- count the squares of a tower by its views, and see when a pit asks for more;
- say how many painted squares are in none of the six views;
- find edges and corners of a solid from its faces, and a number of faces back from its edges;
- tell for each glued die whether opposite or neighbouring faces are held;
- find the largest and the smallest sum that stays outside;
- follow a cut from face to face and name its figure;
- find an angle between lines on a cube by the triangle they close;
- lay two faces flat in every way and choose the shortest line;
- lay a round wall flat as a rectangle.

## Harder
- `surface-by-six-views`: a tower of two rows (1) → three rows, painted but for the bottom; a tower told by its plan alone (2) → a pit between two towers, 3, 1, 3 over 1, 1, 1: 34 by the views and 4 in the pit, 38; a yard with one low place in the middle, 46 (3) → a yard with two low places, one of them open to a side, is photographed from all six sides: how many painted squares are in no photo (4)
- `count-through-corners`: a solid glued out of 8 triangles, its edges (1) → a cube with its corners cut off; 20 triangles, five at each corner, so 12 corners (2) → sticks and balls of clay: 12 five-sided faces, three at each corner, so 30 sticks and 20 balls (3) → back from the seams: 12 five-sided pieces and some triangles, 60 seams, so 20 triangles; back from the corners: 6 four-sided pieces and some six-sided, three at each of 24 corners, so 8 (4)
- `hide-the-large-faces`: two dice glued, the smallest sum outside, 30 (1) → a row of four, where the two in the middle lose 7 each, 58 (2) → a square of four, the largest sum; a letter T, where one die is held at three faces, two of them opposite, 53 (3) → a large cube of eight, 48 (4) → two rows of three, the smallest sum, 56 (5)
- `slice-a-cube`: a cut through the three neighbours of a corner, which figure (1) → how many faces the larger piece has, 7 (2) → two lines, each on a face, join the middles of three edges that meet at one corner, and the angle between them is asked, 60°; the cut through a corner and the middles of two upright edges, four equal sides (3) → a cut through two middles and a far corner (4) → a cut through the middles of three edges that goes on to three more: the angle at its corner, 120° (5)
- `unfold-and-go-straight`: a wire once round a square tower, 12 round and 5 high, so 13; an ant from the floor of a box up the next wall, both faces drawn (2) → a thread round a tin, 24 round and 7 high, 25; a ribbon twice round a post, 6 round and 9 high, 15 (3) → a box 3 by 5 by 15, where the way one tries first, over the front and the top as it stands, is not the shortest, 17 (4) → a box where all three ways have to be compared (5)
- stories: a tower of soap bars, a stand for a cup, a sugar castle, a stage of boxes, a lantern, sticks and clay, dice from a game box, a cheese cut by a wire, a block of ice, a glass cube, an ant on a tea box, a beetle on a tin, a ribbon, a lamp's wire

## Examples
1. **Difficulty 1, `surface-by-six-views`.** "This tower is glued out of equal cubes. No cube is hidden in the picture but those that hold others up. The whole tower is painted red, its bottom too. How many small squares are painted?"
   Picture: views — `heights` [[3, 2], [1, 1]], drawn. Solution picture: the same with its three `views`, from the top, the front and the right.
   Answer: 26 (4 squares from above, 3 + 2 = 5 from the front, 3 + 1 = 4 from the right; as many from below, from the back and from the left: 2 × 13). Options: 13, 18, 22, 26, 42.
   Trap: 13 (counted-only-seen: takes the three sides in the picture); 18 (stopped-early: takes the four sides round and leaves out the top and the bottom); 22 (stopped-early: leaves out the bottom); 42 (inside-forgotten: takes 7 cubes with 6 faces each, the glued ones too).
   Given: `{"ask": "surface"}` (views), no givens; number options.
2. **Difficulty 2, `count-through-corners`.** "A paper lantern is glued together from flat pieces. Six of them have eight sides each, and eight of them are triangles. Every side of a piece is glued to a side of just one other piece. How many glued edges has the lantern?"
   No picture and no scene. Solution picture: sections — a cube, `corners` at "1/3".
   Answer: 36 (the pieces have 6 × 8 + 8 × 3 = 72 sides; each edge joins two of them; 72 ÷ 2). Options: 12, 24, 36, 48, 72.
   Trap: 12 (judged-by-look: takes it for a cube, which has twelve edges); 24 (stopped-early: counts the sides of the triangles alone); 48 (stopped-early: counts the sides of the large pieces alone); 72 (pairs-not-halved: counts each edge from both pieces).
   Given: `{"ask": "from-faces", "want": "edges"}` (solids), givens `{"faces": [{"sides": 8, "count": 6}, {"sides": 3, "count": 8}]}`; number options.
3. **Difficulty 3, `hide-the-large-faces`.** "Four ordinary dice are glued together as in the picture. Their dots are not drawn. On each die the dots on opposite faces make 7 together. Zoe may choose how each die is turned. All the faces that are not glued count, those underneath too. What is the largest number of dots that can stay outside?"
   Picture: blocks — four white cubes at [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0]. Solution picture: the four pulled apart, at [0, 0, 0], [2, 0, 0], [0, 2, 0], [2, 2, 0], the first a `die` with 3 on top, 1 in front and 2 on the right.
   Answer: 72 (four dice have 4 × 21 = 84 dots; each die is glued on two faces side by side, and they can be 1 and 2; 84 − 4 × 3). Options: 40, 56, 72, 80, 84.
   Trap: 40 (first-found-not-best: hides 6 and 5 on each, which leaves the smallest number); 56 (opposite-for-next: takes the two glued faces for opposite ones, 7 on each die); 80 (stopped-early: takes one glued face off each die, though each is glued twice); 84 (inside-forgotten: counts the glued faces too).
   Given: `{"ask": "dice-outside", "want": "largest"}` (blocks), no givens; number options.
4. **Difficulty 4, `slice-a-cube`.** "Look at the cube. P is the middle of the edge AB, and Q is the middle of the edge BC. A straight cut goes through P, Q and H. How many sides has the cut?"
   Picture: sections — a cube with `letters`, `points` P on AB and Q on BC, each at "1/2", `cut` through P, Q, H, `hidden`. Solution picture: the same without `hidden`, so that the cut is drawn.
   Answer: 5 (on the bottom the cut runs from P to Q; H lies on the back and the left face, and from there the cut runs down over each of them to an edge, on AE and on CG; from these points it goes over the front to P and over the right side to Q: one side on each face but the top). Options: 3, 4, 5, 6, 10.
   Trap: 3 (judged-by-look: joins the three points and thinks that is the cut, though two of the lines run inside the cube); 4 (stopped-early: meets one of the edges AE and CG and misses the other); 6 (judged-by-look: lets the cut cross the top too, which it only touches at H); 10 (pairs-not-halved: counts both ends of each side).
   Given: `{"ask": "cut-sides"}` (sections), no givens; number options.
5. **Difficulty 5, `unfold-and-go-straight`.** "The picture shows a closed box and its edges in decimetres. It hangs on a string, so an ant can walk on all its faces. The ant sits at one corner. It wants to walk to the corner that is farthest from it, over the outside of the box. How many decimetres long is its shortest way?"
   Picture: blocks — `cuboids`, one of size [12, 5, 4], yellow, unit dm. Solution picture: shade — a rectangle 12 by 9 of two regions, 12 by 4 yellow and 12 by 5 orange, its diagonal drawn, lengths 12, 4, 5 and 15.
   Answer: 15 (two faces laid flat make a rectangle whose diagonal is the way; 12 by 4 + 5 gives 144 + 81 = 225; 5 by 12 + 4 gives 25 + 256 = 281; 4 by 12 + 5 gives 16 + 289 = 305; the smallest is 225 = 15 × 15). Options: 13, 15, 16, 17, 21.
   Trap: 13 (stopped-early: crosses one face, 12 by 5, and forgets the height); 16 (stopped-early: goes along two edges and is not there yet); 17 (first-found-not-best: goes up the edge of 4 and then straight over a face, 4 + 13); 21 (legs-added: goes along three edges).
   Given: `{"ask": "shortest-surface"}` (blocks), givens `{"from": [0, 0, 0], "to": [12, 5, 4]}`; number options.

## Mistakes
- counted-only-seen: counts the three sides in the picture and forgets those turned away.
- inside-forgotten: counts glued faces as if they were outside, or leaves out the walls of a pit.
- pairs-not-halved: counts each edge from both of its faces and does not halve.
- opposite-for-next: takes two glued faces side by side for opposite ones, or opposite ones for neighbours.
- first-found-not-best: takes the first way over the box, or turns the dice the wrong way for what is asked.
- stopped-early: leaves out one view, one kind of face, one glued face or one piece of the way.
- judged-by-look: believes the drawing: a right angle, a three-sided cut, a cube's twelve edges.
- legs-added: goes along the edges where a straight line over the flat faces is shorter.

## Ways
- unfold-it: lays the faces flat, in each way they can lie, and draws the straight line. The topic's own way.
- count-in-order: writes the six views, or the faces by their kinds, one under the other.
- faces-in-twos: takes opposite faces together, for the views and for the dots.
- squares-on-the-sides: compares the squares of the ways and needs only the smallest.
- layer-by-layer: reads the tower from the plan and marks each place lower than its neighbours.
- sort-by-place: sorts the dice by how many faces are held, and which.

## How to explain
A solid is hard to think about all at once, so make it flat. Look at the tower from each side in turn and count what you see, as in a photo. Is there a hole that nobody sees into? Count its walls too. For a ball of many pieces, count the sides of the pieces, and ask how many pieces share one edge. For dice, ask first which faces are held: opposite ones, or neighbours? For a cut, go from face to face. And when an ant walks, lay the walls down on the table and let it go straight. Then try another way to lay them.

## Pictures
- views: the towers. Drawn, a stack hidden behind higher ones is refused, so a yard with a low middle stands as a `plan`, where a pit is best seen; 3, 1, 3 over 1, 1, 1 can be drawn. At most 5 by 5, stacks up to 6, 40 cubes drawn. A view drawn beside the building gives the way away and is refused as a fact not needed: only in the solution.
- blocks: white cubes for dice, each a block with one face whole in sight at least, or one box, `cuboids`, with its three lengths. Eight dice in a cube are one block of size [2, 2, 2] with `cubes`, for a cube out of sight is refused; on a phone at most four in a row.
- sections: a cube with `letters`: A, B, C, D round the bottom from the front left, anticlockwise, E to H above them. At most four `points`, four `lines` and a `cut` with `hidden`, which the words tell as "a plane through P, Q and H, not drawn". Every other point, line and mark has to serve the question.
- shade: two faces laid flat. In a statement a hidden scene, for a wire or a thread; it needs a region, the whole rectangle `["A", "B", "C", "D"]`.
- 15 to 21 of the 30 tasks show a picture: all six of `surface-by-six-views`, four or five each of the dice and the cuts, three of the ways over a surface, none or one of `count-through-corners`.
- Left out: the views beside the tower, the numbers on glued faces, the cut, the third diagonal that closes a triangle, faces laid flat where laying them flat is the step.

## Questions
- `surface` (views): how many unit squares cover the building told by `heights`, drawn or as a plan, glued as it stands. Members: `bottom`, false where the squares beneath do not count; or `part`, "pits", for those squares alone that none of the six views shows; the two do not go together. {number}; no givens. Refused with a stack "?". [[3, 1, 3], [1, 1, 1]]: 38, with `bottom` false 32, `part` "pits" 4. [[2, 2, 2], [2, 1, 2], [2, 2, 2]]: 46.
- `surface` (blocks): the same for a tower of large flat blocks, ruled with `cubes`, its bottom always counted; no members. Refused where a block does not show two faces whole.
- `from-faces` (solids): a closed solid told by its faces alone; a scene is refused. Members `want`, "edges", "corners" or "faces", the last for the one `count` that is left out. Givens: `faces`, 1 to 3 of `{"sides": 3 to 12, "count": 1 to 200}`; `meet`, 3 to 5, how many faces meet at every corner, needed for corners; `edges` or `corners`, one of them, where a count is left out. {number}: edges are half of all the sides, corners all the corners by `meet`. Refused where one comes out not whole, or where no closed solid has such counts: corners and faces have to be two more than edges, so 10 triangles with `meet` 5 are refused. 20 triangles, `meet` 5: 30 edges, 12 corners. 12 with five sides and some with three, 60 edges: 20. 6 with four sides and some with six, `meet` 3, 24 corners: 8.
- `count` (sections), `of` "edges", "corners" or "faces": of a solid with its corners cut off, or with `piece`, a letter, of the piece of a cut that holds that corner: cut through B, D and E, the piece with G has 7 faces. {number}.
- `dice-outside` (blocks): the largest or the smallest sum of the dots outside. Members `want`, "largest" or "smallest"; `table`, true where the bottoms on the table do not count. The scene is 2 to 12 cubes of side 1 that hold together, single or in larger blocks ruled into `cubes`; a `die` with dots, paint, a box and a room are refused. Every die is a standard one; all 24 ways to turn each are tried, and the dice do not hinder one another. {number}. The scene is all there is, so where a die could stand out of sight, the statement says how many there are. Smallest and largest: two, 30 and 40. Three in an L: 40 and 58. Row of four: 58 and 68. Letter T: 53 and 73. Eight in a cube: 48 and 120. Two rows of three: 56 and 98.
- `cut-sides`, `cut-shape` (sections): how many sides the cut has, {number}, or its most particular name, {text}: "equilateral triangle", "rectangle", "rhombus", "regular hexagon". An option that is true too, as "rectangle" beside "square", is refused. A cut with `hidden` is read as one that is drawn; its solution picture is refused where the cut would be seen edge on, so draw that first.
- `cut-angle` (sections): the angle at `at`, the letter of a corner or of a point. With a `cut`, hidden or not, it is the angle of the cut figure at that corner of it; a point on its side is refused. With `lines` and no cut, it is the angle between the two lines that end at `at`: just two. {number} where it is 30°, 45°, 60°, 90°, 120°, 135° or 150° exactly; else refused. A cube cut through A, C and F, `at` A, or the lines AF and AC: 60. The middles P of AB, Q of BF and R of FG, cut through them or joined by PQ and QR, `at` Q: 120.
- `lines` are 1 to 4 pairs of corners or points, `["A", "F"]`, each drawn on the one face that holds both, or along their edge; a line on a face out of sight is dashed. Refused where no face holds both. Beside a cut only lines that lie in its plane may stand.
- `shortest-surface` (blocks): the shortest way over the outside of the one cuboid of `cuboids`, all six faces free. Givens `from` and `to`, each [x, y, z], from the left, from the back and from the bottom, points on its surface. The cuboid is laid flat along every row of faces that share edges, no face twice; a straight line counts where it crosses those edges themselves; the smallest wins. {number}; refused where the length is no whole number and no decimal. 3, 5, 15 from corner to far corner: 17. Example 5: 15. All three ways differ and the shortest is whole for 4, 8, 9: 15; 6, 10, 12: 20; 7, 9, 12: 20.
- `length` (shade): the length marked "?", the diagonal of a wall laid flat, a hidden scene with its two sides marked, for a tin, a tower or a post: 24 by 7, so 25. {number}. That this is the shortest way the solution says.
- What no solver proves: that a tower has no cube in the air, and that a lantern closes.

## Not allowed
- how much one cube taken out changes the surface, a football by its well-known 12 and 20 pieces;
- the paint on a large cube sawn up, holes right through a block, nets, a rolling die, the fewest cubes behind two pictures: grade 5 asks them;
- the well-known room 30 by 12 by 12 with its spider and fly;
- a tower with a pit where the statement does not say that paint gets in; "surface" with no word about the bottom;
- a die whose opposite faces do not make 7; dots on the faces that touch said to be equal;
- a cut whose figure has no name a child knows; the words section, polyhedron, vertex, trapezium unless the picture shows one;
- a shortest way whose square is no square of a whole number; a way where two faces only are free and the statement does not say so;
- the rule that corners and faces are two more than edges; volume, which grade 5 has.
