---
id: views
title: Cube buildings and views
prerequisites: []
kinds: [cubes, views, solids]
picture: 100
solver: [cubes, views, solids]
questions: [how-many-cubes, cubes-to-complete, which-view, side, which-building, stack, which-solid, which-tower, flat-faces]
read_off: []
answer: both
limits: {cubes-in-building: 20, asks:which-building: {most: 0, until: 3}, asks:which-tower: {most: 0, until: 3}, asks:stack: {most: 0, until: 4}}
---

## Idea
Towers of cubes stand on a table, or a plan gives the cubes on each square, or solids — cubes,
cuboids, cylinders, cones, pyramids, spheres — stand alone or in a tower. The learner counts the
cubes, hidden ones too, and how many more make a wall; says what a building or a tower looks like
from the front, behind, a side or above; finds the side a view was seen from, the building or the
tower of two views, the stack of a plan the views decide, the solid that looks like a circle or a
triangle from one side, and the flat faces of a solid. The olympiad steps: a cube high up stands
on a cube you cannot see; a column of a view is as high as its tallest stack, never the stacks
added; from behind left and right change places; a cone and a cylinder both look round from above;
a solid has faces at its back and underneath. Dice are not drawn in this topic.

## The learner can
- count the cubes of a building stack by stack, and add the cube a cube in the air must stand on;
- count how many more cubes make a wall of a given length and height, stack by stack;
- draw the view from the front or from a side, each column as high as its tallest stack;
- draw the view from above, one square for every stack, tall or low;
- turn the front view over, left for right, for the view from behind;
- read a plan: the number on a square is the stack that stands there;
- name a cube, a cuboid, a cylinder, a cone, a pyramid and a sphere, and say what each looks like from the front and from above;
- count the flat faces of a solid, the hidden ones included;
- check a building or a tower against two views, one view at a time.

## Harder
- one row of towers → two rows → three rows, or a plan of three by three
- up to 10 cubes → up to 15 → up to 20; no hidden cube → one → two
- the front → above → a side → behind
- find the view → find the side → find the building or the tower of two views
- a building drawn → its plan with numbers → a plan with one stack "?" the front view decides
- one solid → a row of solids → a tower of two or three solids
- the flat faces of a cube or a cuboid → of a pyramid or a prism → of two solids together
- options far apart → options that differ in one column, one square or one solid

## Examples
1. **Difficulty 1.** "Nell builds four towers in one row. How many cubes does she use?"
   Picture: `cubes`, one structure, heights [[4, 2, 5, 3]], one row, every cube in sight.
   Answer: 14. Options: 4, 5, 13, 14, 15.
   Trap: 4 (counted-items-not-values: counted the towers); 13 (off-by-one: missed a cube of the tallest tower).
   Given: `{"ask": "how-many-cubes"}`, givens `{"on": "row"}`; number options.
2. **Difficulty 2.** "Kit made this pyramid with a square base. How many flat faces does it have?"
   Picture: `solids`, one green pyramid, size [4, 3] (a square base 4 wide, 3 tall), no panels.
   Answer: 5. Options: 2, 3, 4, 5, 6.
   Trap: 2 (counted-only-seen: counted the faces in sight); 4 (missed-case: counted the sloping sides and left out the square it stands on); 6 (solid-mixed-up: counted the faces of a cube).
   Given: `{"ask": "flat-faces"}`, givens none; number options. A proposed question of the new solver `solids`.
3. **Difficulty 3.** "Omar walks round to the back of the building. What does he see?"
   Picture: `views`, a building of two rows, heights [[3, 2, 4], [1, 1, 2]], the arrow at the front; beside it one view from the back, `ask`.
   Answer: B, columns 4, 2 and 3 squares high. Options: picture options A to E, each a `views` scene of one view with no side named: (A) columns 3, 2, 4; (B) columns 4, 2, 3; (C) two rows of three squares; (D) columns 2 and 4; (E) columns 6, 3, 4.
   Trap: (A) (back-not-swapped: kept left and right as the front shows them); (E) (added-the-column: added the two stacks of each column); (C) (wrong-side-view: the view from above); (D) (wrong-side-view: the view from a side).
   Given: `{"ask": "which-view"}`, givens none; picture options (A)–(E).
4. **Difficulty 4.** "These are pictures of Zara's tower from the front and from above. Which tower did she build?"
   Picture: `solids` drawn as views alone (`viewsOnly: true`): a red cube with edges of 3 with a blue upright cylinder 2 across and 3 tall on it; panels from the front (a square, on it a rectangle) and from the top (a square, inside it a circle).
   Answer: A. Options: picture options A to E, each a `solids` scene of one tower: (A) the cube with the cylinder on it; (B) the cube with a cone 2 across and 3 tall on it; (C) the cube with a cuboid 2 wide, 2 deep and 3 tall on it; (D) a cylinder 3 across and 3 tall with the cylinder 2 across on it; (E) a cuboid 4 wide, 3 deep, 3 tall with the cylinder on it.
   Trap: (B) (half-checked: right from above, not from the front, where a cone is a triangle); (C) (half-checked: right from the front, not from above); (D) (solid-mixed-up: took the round bottom for the cube).
   Given: `{"ask": "which-tower"}`, givens none; picture options (A)–(E). A proposed question of the new solver `solids`.
5. **Difficulty 5.** "The plan shows how many cubes stand on each square. One number is hidden. The picture beside it is the view from the front. How many cubes stand on the square with a question mark?"
   Picture: `views`, `plan: true`, heights [[2, "?", 1], [1, 3, 2]] (back row, then front row); beside it one view from the front, columns 2, 4 and 2 squares high.
   Answer: 4. Options: 1, 2, 3, 4, 7.
   Trap: 3 (wrong-part: read the stack in front of the hidden one); 7 (added-the-column: took the column of 4 as the two stacks added); 1 (wrong-operation: took 3 from 4).
   Given: `{"ask": "stack"}`, givens none; number options.

## Mistakes
- counted-items-not-values: counts the towers or the squares of a plan, not the cubes on them.
- counted-only-seen: counts only the cubes in sight and leaves out the cube a cube in the air must stand on; or counts only the faces of a solid that face the reader.
- missed-case: leaves out a cube, a stack still to fill, a low tower behind a tall one, or the face a solid stands on.
- off-by-one: draws a column one square too high or too low, or counts one cube too many or too few.
- answered-other-question: gives the cubes there now where the question asks how many more, or the number of a plan's square where it asks for the building.
- wrong-side-view: gives the view from another side: from above for from the front, a side for the back.
- back-not-swapped: gives the view from behind with left and right as the front shows them.
- added-the-column: makes a column of a view as high as all the stacks of that column added, not as high as the tallest.
- wrong-part: reads the stack or the face next to the one asked, as the stack in front of the "?".
- wrong-operation: takes one number of the plan from another where the view tells the stack itself.
- half-checked: picks a building or a tower that gives one of two views and not the other.
- one-clue-only: looks at one row of a building, or one view, and leaves the other out.
- solid-mixed-up: takes one solid for another — a cylinder for a cone, a cube for a cuboid, a pyramid for a prism — and gives its view or its faces.

## Ways
- act-it-out: builds the building with real cubes, or holds a real box, can or cone, and looks from each side. Good for every first try.
- count-in-order: counts stack by stack, from the back row to the front, saying each height. The goal for counting cubes and for plans.
- draw: draws the view on squared paper, one column for each column of stacks, as high as its tallest. Good for the front, the sides and the back.
- point: touches each stack and says "one square" for the view from above, or each face of a solid, front, back, sides, top and bottom. Good for the top and for faces.
- try: checks each option against each view drawn, one view at a time. Good for which building and which tower.
- work-backwards: from the column of the front view, finds the one stack in it that must be that high. The goal for a plan with "?".

## How to explain
Put your eye low at the front of the table: each column shows as high as its tallest stack, and a
low stack behind a tall one hides. Never add the stacks of a column. Look down from above: every
stack is one square. Walk round to the back: what was on your left is now on your right. On a plan
the number on a square is its stack; the front view tells the tallest stack of each column. For a
solid, turn it in your hands: a box has a top and a bottom, a front and a back, a left and a right,
six flat faces, and you never see more than three at once. A can and a cone look round from above,
but from the front a can is a rectangle and a cone a triangle.

## Pictures
- `cubes` draws a building to count: one structure, heights (rows from the back, places from the
  left), one colour. The statement says where the cubes stand ("in one row", "on 6 squares, three
  in front and three behind"), the givens' `on`. A hidden cube stands only under a cube in sight;
  a place where a cube could hide or not is refused. For `cubes-to-complete` the towers stand in
  one row and the wall is told in words or drawn beside it as the structure `to`.
- `views` draws a building, an arrow at its front, beside up to two views, one of them `ask` (a box
  with "?"), or a view with no side that `shows` a stamp, for `side`. With `plan: true` it draws
  the plan, a number on each square, the front at the bottom, a stack "?" for `stack`. A building
  drawn with a stack hidden behind higher ones is refused: draw its plan instead.
- `solids` draws one to five solids on a table, side by side or stacked by `on`, with an optional
  row of panels: a view `{from}` the kind computes, an outline `{shape}` by name, or `{from, ask:
  true}`. Pick sizes so each view has the outline meant: a cylinder 2 across and 2 tall is a square
  from the front, 2 across and 3 tall a rectangle. From the left or right only one tower stands.
- `which-tower` and `which-view` of solids need a scene that draws its panels alone, its solids
  unseen: the proposed member `viewsOnly: true`, whose words name the panels only. No task asks
  either question until picture-kit draws it.
- Picture options: `views` scenes of one view with no side (which-view of a building); buildings,
  `views` scenes of heights and no view or `cubes` scenes of one structure (which-building); towers,
  `solids` scenes with no panels (which-tower); `viewsOnly` scenes of one panel (which-view of solids).
- Read-off: none. The words give each stack's height, each solid with its size and each panel's
  outline; never what an asked view shows, which solid or tower matches, or how many faces a solid
  has.
- Never drawn: a die or dots, a mark on a face, the view asked, a count on a building, a solid's
  hidden edges. The solution picture draws the building with the view and the hidden stacks
  lighter, the cubes to add in another colour, or the solid with its panels from every side.
- Every task shows its picture.

## Questions
- `how-many-cubes` (cubes): how many cubes the building holds, hidden ones included; question members `{"of"?}`, a structure, all when left out; givens `{"on": "row"}` or `{"on": [[x, y], …]}`, x the place from the left, y the row from the back, from 0; refuses a place where a cube could hide or not, and a cube in the air; answers {number}.
- `cubes-to-complete` (cubes): how many cubes to add to a row of towers to make a wall; question members `{"of"?, "to"?}`; givens `{"length": n, "height": n}`, or none when `to` names a wall drawn beside it; refuses towers in more than one row, or longer or higher than the wall; answers {number}.
- `which-view` (views): which picture option is the building's view from the side of its asked view; question members none; givens none; options alike are refused; answers {letter}.
- `side` (views): from which side the view `view` (its index or label), drawn with no side named, was seen; question members `view`; givens none; answers {text}, one of "front", "back", "left", "right", "top", so these are the options; a view two sides give is refused.
- `which-building` (views): which picture option, each one building, gives every view of the scene, which draws views alone, each from a side it names; question members none; givens none; none or two that fit prove nothing; answers {letter}.
- `stack` (views): how many cubes stand on the square marked "?" of a plan, the views drawn deciding it; question members `{"at"?: [row, place]}`, from 0, left out when one square alone is marked; givens none; reads the plan and every view; a stack the views leave open is refused; answers {number}.
- `which-solid` (solids, proposed): which solid of the scene looks like the outline of the scene's one panel when seen from the side `from`; question `{"ask": "which-solid", "from": "front" | "back" | "left" | "right" | "top", "view": <panel index or label>}`; givens none; the scene holds two to five solids, each standing alone on the table (no `on`) with a label A to E, and exactly one panel, an outline `{shape}` by name with no `from`; reads every solid's shape, size, sides and lying, and the panel; for each solid it takes the outline the kind draws from `from` and its name as the kind's words give it — square, rectangle, circle, triangle, and the other outlines of the kind — sizes and inner lines aside (a cone seen from above is a circle, its dot aside; a pyramid a square); answers {text}, the label of the one solid whose outline has that name, so text options "A" to "E". Refused: no solid or two that fit, a solid with no label, a solid on another, a panel with `from` or more than one panel.
- `which-view` (solids, proposed): which picture option is the view of the scene's solids from the side of its one asked panel `{from, ask: true}`; question members none; givens none; the scene holds one tower or up to three solids side by side; each option a `solids` scene drawn `viewsOnly` with one panel `{from}`; reads every solid and the asked panel, and compares each option's view with the scene's as the kind computes them — the same outlines of the same sizes in the same places, nested as they stand; answers {letter} of the one option that matches. Refused: two options alike, none or two that match, a panel that is not asked.
- `which-tower` (solids, proposed): which picture option, each a `solids` scene of one tower or row with no panels, gives every view the scene draws; question members none; givens none; the scene is drawn `viewsOnly`, one or two panels `{from}` of front, back or top, none asked; reads the panels and every option's solids, and compares each option's computed views from those sides with the scene's, outline, size and place; answers {letter} of the one option that gives them all. Refused: none or two options that fit, two options alike, a scene with no panel or with a left or right panel.
- `flat-faces` (solids, proposed): how many flat faces the solid `of` has, or all the solids of the scene together without `of`; question `{"ask": "flat-faces", "of"?: <solid index or label>}`; givens none; reads each solid's shape and sides: a cube and a cuboid have 6, a prism of an n-sided base n + 2, a pyramid of an n-sided base n + 1, a cylinder 2, a cone 1, a sphere 0 — a curved face is no flat face, and two solids stacked keep their own faces; answers {number}. Refused: a scene with panels, which this question does not read.

## Not allowed
- more than 20 cubes in a building, more than two hidden cubes, a tower more than five high, or more than three rows of four places;
- a building with a place where a cube could hide or not, by the picture and the statement;
- two stacks on one line of the picture's diagonal — a stack and another one place to the right and one row nearer: the drawing sets the back one straight above the front one, so it reads as standing on it;
- adding the stacks of a column, or any rule but "the tallest stack", for a view;
- which-building and which-tower below difficulty 4, and a plan with "?" (stack) below difficulty 5;
- which-view and which-tower of solids until picture-kit draws a scene of solids by its panels alone;
- a view from below, a shadow, a mirror, a net or folding a box (other topics);
- a die, dots or a mark on a cube, and a solid other than a cube, cuboid, cylinder, cone, pyramid, prism or sphere;
- two options that show the same view, or two buildings or towers that both fit;
- a sum of faces above 20, or the words edge and vertex (later grades).
