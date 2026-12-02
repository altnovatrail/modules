---
id: cubes-and-dice
title: Cubes and dice
prerequisites: [count-objects, views]
kinds: [cubes, die]
picture: 100
solver: [cubes, die]
questions: [how-many-cubes, cubes-to-complete, opposite-face, seen-pips, hidden-pips]
read_off: [seen-pips]
answer: number
limits: {cubes-in-building: 10}
---

## Idea
A small building of cubes stands on the table, or a die shows its top, front
and right faces. The learner counts the cubes, also one that hides under others
when the building must have it, finds how many more cubes make a wall, and uses
the rule that the top and the bottom of a die add up to 7 to find a face that
cannot be seen. The aha is that a cube high up must stand on something, so it
tells of a cube you cannot see, and that the top of a die tells its bottom
without turning it over. The statement says where the cubes stand ("in one row",
"on 4 squares"), since behind a tower a cube could hide anywhere else.

## The learner can
- count the cubes of a row of towers, tower by tower;
- see that a cube in the air must stand on another cube, and count that one too;
- count how many more cubes make a wall of a given size;
- name the bottom of a die from its top: together they make 7;
- find the faces of a die that are hidden from the ones in sight;
- add the dots of the faces in sight, or of the hidden ones, within 20.

## Harder
- one row of towers, all in sight → two rows on squares the statement names, one cube hidden under others
- count the cubes → how many more to make a wall → how many more to make a taller wall
- one tower → three towers → two rows of two
- one face of a die → the bottom from the top → the three hidden faces from the three in sight
- dots of one face → a sum of faces in sight → a sum of faces hidden, within 20
- the rule of 7 for the top and the bottom → the same rule for the front and the back, the left and the right

## Examples
1. Difficulty 1. "The towers stand in one row. How many cubes are there?"
   Picture: cubes, one structure, heights [[2, 3, 1]] (one row of three towers,
   all in sight). Answer: 6. Options: 3, 4, 5, 6, 7.
   Given: `{"ask": "how-many-cubes"}`, givens `{"on": "row"}`; number options.
   Trap: 3 (counted-items-not-values: counts the towers); 5 (missed-case: misses
   a cube of the tall tower).
2. Difficulty 2. "The top and the bottom of a die add up to 7. How many dots
   are on the bottom?" Picture: die, standard, a die with 2 on top, 3 in front and
   1 on the right, and a flat face "?" labelled bottom. Answer: 5. Options: 2, 4,
   5, 6, 7.
   Given: `{"ask": "opposite-face", "face": "bottom"}`, givens none, the scene
   `standard: true`; number options.
   Trap: 2 (answered-other-question: the top); 4 (wrong-part: makes 7 with the
   front).
3. Difficulty 3. "The towers stand in one row. Bear wants a wall three cubes
   long and three cubes high. How many more cubes does Bear need?" Picture:
   cubes, one structure, heights [[3, 1, 2]] (one row, all in sight). Answer: 3
   (0 + 2 + 1). Options: 2, 3, 4, 6, 9.
   Given: `{"ask": "cubes-to-complete"}`, givens `{"length": 3, "height": 3}`;
   number options.
   Trap: 6 (answered-other-question: the cubes there now); 2 (missed-case: fills
   one tower and forgets the other).
4. Difficulty 4. "Each cube stands on the table or on a cube. The building
   stands on 4 squares of the table. Two are in front, two behind. How many
   cubes are there?" Picture: cubes, one structure, heights [[2, 1], [1, 1]]
   (back row: a tower of two on the left, one cube on the right; front row: two
   cubes). The bottom cube of the tower is hidden by the cube in front of it, the
   cube beside it and the cube on top, which shows that it must be there.
   Answer: 5. Options: 3, 4, 5, 6, 7.
   Given: `{"ask": "how-many-cubes"}`, givens
   `{"on": [[0, 0], [1, 0], [0, 1], [1, 1]]}` (the 4 squares, [place from the
   left, row from the back], from 0); number options.
   Trap: 4 (counted-only-seen: counts only the cubes in sight); 6
   (ignored-condition: puts another cube behind the tower, off the 4 squares).
5. Difficulty 5. "On a die, the top and the bottom add up to 7. So do the front
   and back, and the left and right. How many dots are on the three
   faces you cannot see?" Picture: die, standard, a die with 1 on top, 2 in front
   and 3 on the right. Answer: 15 (6 + 5 + 4). Options: 6, 7, 11, 14, 15.
   Given: `{"ask": "hidden-pips"}`, givens none, the scene `standard: true`;
   number options.
   Trap: 6 (answered-other-question: the faces in sight); 7 (number-from-text).

## Mistakes
- counted-only-seen: counts only the cubes in sight, not the hidden one that holds a cube up.
- counted-items-not-values: counts the towers or places, not the cubes in them.
- missed-case: misses a cube, or a tower still to fill.
- answered-other-question: gives the cubes there now, the face on top or the dots in sight.
- ignored-condition: puts a cube where the statement says none stands.
- wrong-part: makes 7 with a face that is not the one across from the face asked.
- number-from-text: answers with the 7 of the rule.
- double-count: counts a cube twice, as where two towers stand side by side.

## Ways
- count-in-order: counts tower by tower, top to bottom, and says each tower's height. The goal for counting.
- act-it-out: builds the picture with real cubes, or turns a real die over. Good in grade 1.
- draw: draws the wall's empty places and counts them. Good for cubes-to-complete.
- look-for-pattern: pairs each face in sight with the face across from it: 1 with 6, 2 with 5, 3 with 4. The goal for dice.

## How to explain
Point at each tower and count down from its top cube to the table. Ask: could
this cube float in the air? No, so there is a cube under it, even where other
cubes hide it. For a wall, count the empty places in each tower until it is as
high as asked. For a die, hold up fingers: the top and the bottom together make
7, so 2 on top needs 5 below. Turn a real die over to check.

## Pictures
- cubes draws the building: structures (one, or two side by side with a label
  each), each with heights (rows from the back, places from the left) or cubes
  at [x, y, z], one colour or a colour per cube. No marks: a mark on a face is a
  fact no count reads, so the gate refuses the task. Colours carry no fact.
- A building with a hidden place is refused: a place where one more cube could
  stand unseen, or a hidden cube that holds nothing up. A cube one place back,
  one place left and one cube lower than a cube in sight is hidden wholly, so the
  statement always says where the cubes stand ("in one row", "on 4 squares, two
  in front and two behind"), and the cubes solver tries every place a cube could
  stand there: the givens' `on` is that ground, `"row"` or the squares, each
  of which holds at least one cube. A hidden cube is allowed only where it holds
  up a cube in sight, so that "each cube stands on the table or on a cube"
  proves it. A cube in the air, on no cube, is refused too.
- The cubes words give each place's height from the table, so a hidden cube
  that holds one up is in the alt as part of its tower's height; they leave out
  only a hidden cube that holds nothing up, which the solver refuses anyway.
  Since the alt so tells the hidden cube that is a task's aha, a task with a
  hidden cube is marked picture-only: the app never offers it in an audio or
  screen-reader mode.
- The target of a wall is told in words ("three cubes long and three high"),
  the givens' `length` and `height`, or drawn as a second structure, every
  cube of it in sight, which the question names as `to`, with no givens. The
  statement always says that the towers stand in one row: `cubes-to-complete`
  reads one row of cubes, no longer and no higher than the wall.
- die draws a die in view (top, front, right) with standard: true, or flat faces
  (face, label) such as a "?" labelled bottom; the kind checks that one
  standard die shows the view, and the die words say "dots". `opposite-face`
  and `hidden-pips` read only a scene with `standard: true`. A die or a flat
  face that shows dots and that the question does not read is refused: a
  scene for `opposite-face` holds its one die in view and at most flat "?"
  faces; `hidden-pips` and `seen-pips` add every die in view (`seen-pips`
  every flat face with dots too), and with `die` read that die alone, so then
  no other die shows dots. A face the question adds, or the face across from
  the one asked, never shows "?".
- The picture never draws the cubes still to add, never writes a count on the
  building, and never shows a face the question asks for.
- Read-off: `seen-pips` (how many dots are in sight) is read-off: the alt says
  every face in sight. Such tasks are at most a quarter of the topic's tasks.
  Every other question keeps its key step out of both the picture and the alt.
- Every task shows a picture. The solution picture draws the building with the
  cubes to add in another colour, or the hidden cube brought out beside it as a
  second structure, or the die's hidden faces as flat faces labelled bottom,
  back and left.

## Questions
- `how-many-cubes` (cubes): how many cubes a building has, the hidden ones it must have included; question members `{"ask": "how-many-cubes", "of"?: <structure index or label>}` (without `of`, every structure together); givens `{"on": "row"}` or `{"on": [[x, y], …]}`, the squares the statement names, x the place from the left and y the row from the back, from 0, each holding a cube and no cube elsewhere; reads the building's `heights` or `cubes`, and refuses a building where a cube could hide or a hidden one be missing, a cube in the air, a building on a "row" of more than one row, or one with more than 100 000 buildings to try; the answer {number}, so number options.
- `cubes-to-complete` (cubes): how many cubes to add to a row of towers to make a wall of one height; question members `{"ask": "cubes-to-complete", "of"?: <structure>, "to"?: <structure>}`; givens `{"length": n, "height": n}`, or none when `to` names a wall drawn beside it; reads the structure, and the wall `to`; refuses a building on more than one row, or longer or higher than the wall; the answer {number}, so number options.
- `opposite-face` (die): the dots of the hidden face across from a face in sight of a standard die, 7 take away it; question members `{"ask": "opposite-face", "face": "bottom" | "back" | "left", "die"?: <die index or label>}` (with two dice in view it is refused: it reads one die, and the other's dots are a fact it does not read); givens none; reads the die (the scene must be `standard: true`); the answer {number}, so number options.
- `seen-pips` (die): how many dots the faces in sight show together; question members `{"ask": "seen-pips", "die"?: <die>}` (without `die`, every die in view and every flat face that shows dots; with it, that die alone, and no other may show dots); givens none; reads those dice; the answer {number}, so number options.
- `hidden-pips` (die): how many dots the three faces out of sight of a die in view show together, 21 take away the faces in sight; question members `{"ask": "hidden-pips", "die"?: <die>}` (without `die`, every die in view; a flat face with dots is refused, as a fact it does not read); givens none; reads the dice in view (the scene must be `standard: true`); the answer {number}, so number options.

## Not allowed
- more than 10 cubes in a building, or more than one hidden cube;
- a building with a hidden place: a cube that could be there or not, by the picture and the statement;
- a die that is not standard, or a view that shows two faces across from each other together;
- a mark on a cube, a die that shows dots the question does not read, or a "?" on a face the question adds;
- `cubes-to-complete` on towers not in one row, or a statement that does not say they stand in one row;
- nets, folding or rolling a die along a path (those are other topics);
- sums of dots above 20 (never all six faces of a die, 21).
