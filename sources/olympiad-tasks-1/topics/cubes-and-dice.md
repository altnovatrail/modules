---
id: cubes-and-dice
title: Cubes and dice
prerequisites: [figure-counting]
kinds: [cubes, die]
picture: 100
solver: [cubes, die]
questions: [how-many-cubes, cubes-to-complete, opposite-face, seen-pips, hidden-pips]
read_off: [seen-pips]
answer: number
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
   Trap: 3 (counted-items-not-values: counts the towers); 5 (missed-case: misses
   a cube of the tall tower).
2. Difficulty 2. "The top and the bottom of a die add up to 7. How many dots
   are on the bottom?" Picture: die, standard, a die with 2 on top, 3 in front and
   1 on the right, and a flat face "?" labelled bottom. Answer: 5. Options: 2, 4,
   5, 6, 7.
   Trap: 2 (answered-other-question: the top); 4 (wrong-part: makes 7 with the
   front).
3. Difficulty 3. "The towers stand in one row. Bear wants a wall three cubes
   long and three cubes high. How many more cubes does Bear need?" Picture:
   cubes, one structure, heights [[3, 1, 2]] (one row, all in sight). Answer: 3
   (0 + 2 + 1). Options: 2, 3, 4, 6, 9.
   Trap: 6 (answered-other-question: the cubes there now); 2 (missed-case: fills
   one tower and forgets the other).
4. Difficulty 4. "Each cube stands on the table or on a cube. The building
   stands on 4 squares of the table. Two are in front, two behind. How many
   cubes are there?" Picture: cubes, one structure, heights [[2, 1], [1, 1]]
   (back row: a tower of two on the left, one cube on the right; front row: two
   cubes). The bottom cube of the tower is hidden by the cube in front of it, the
   cube beside it and the cube on top, which shows that it must be there.
   Answer: 5. Options: 3, 4, 5, 6, 7.
   Trap: 4 (counted-only-seen: counts only the cubes in sight); 6
   (ignored-condition: puts another cube behind the tower, off the 4 squares).
5. Difficulty 5. "On a die, the top and the bottom add up to 7. So do the front
   and back, and the left and right. How many dots are on the three
   faces you cannot see?" Picture: die, standard, a die with 1 on top, 2 in front
   and 3 on the right. Answer: 15 (6 + 5 + 4). Options: 6, 7, 11, 14, 15.
   Trap: 6 (answered-other-question: the faces in sight); 7 (number-from-text).

## Mistakes
- counted-only-seen: counts only the cubes in sight, not the hidden one that holds a cube up.
- counted-items-not-values: counts the towers or places, not the cubes in them.
- missed-case: misses a cube, or a tower still to fill.
- answered-other-question: gives the cubes there now, the face on top or the dots in sight.
- ignored-condition: puts a cube where the statement says none stands.
- wrong-part: makes 7 with a face that is not the one across from the face asked.
- number-from-text: answers with the 7 of the rule.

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
  at [x, y, z], one colour or a colour per cube, marks on a face in sight only.
- A building with a hidden place is refused: a place where one more cube could
  stand unseen, or a hidden cube that holds nothing up. A cube one place back,
  one place left and one cube lower than a cube in sight is hidden wholly, so the
  statement always says where the cubes stand ("in one row", "on 4 squares, two
  in front and two behind"), and the cubes solver tries every place a cube could
  stand there, by picture-kit's `sight`. A hidden cube is allowed only where it
  holds up a cube in sight, so that "each cube stands on the table or on a cube"
  proves it.
- The alt must not give a hidden cube's height. picture-kit's cubes words give
  the number of cubes in every place today, the hidden one included, so until
  they list only the cubes in sight, a task with a hidden cube is marked
  picture-only: the app never offers it in an audio or screen-reader mode.
- The target of a wall is told in words ("three cubes long and three high"), or
  drawn as a second structure only when every cube of it is in sight.
- die draws a die in view (top, front, right) with standard: true, or flat faces
  (face, label) such as a "?" labelled bottom; the die solver checks that one
  standard die shows the view. The die words say "pips" today; the statement
  says "dots".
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
- `how-many-cubes` (cubes): how many cubes a building has, the hidden ones it must have included; givens where the cubes may stand (one row, or the squares the statement names); reads every structure, and refuses a building with a hidden place.
- `cubes-to-complete` (cubes): how many cubes to add to make a wall of a length and a height; givens the length and the height; reads the structure.
- `opposite-face` (die): the dots of the face across from a face of a standard die, 7 take away it; givens none; reads the die and the asked flat face.
- `seen-pips` (die): how many dots the faces in sight show together; givens none; reads the die.
- `hidden-pips` (die): how many dots the faces out of sight show together; givens none; reads the die.

## Not allowed
- more than 10 cubes in a building, or more than one hidden cube;
- a building with a hidden place: a cube that could be there or not, by the picture and the statement;
- a die that is not standard, or a view that shows two faces across from each other together;
- nets, folding or rolling a die along a path (those are other topics);
- sums of dots above 20 (never all six faces of a die, 21).
