---
id: equal-groups
title: Equal groups, doubles and halves
prerequisites: [digits, patterns]
kinds: [groups, fraction]
picture: 70
solver: [groups, fraction]
questions: [how-many, total-in-groups, in-each, how-many-groups, double, half, quarter, which-figure-share, parts-to-colour]
read_off: []
answer: both
limits: {things-in-all: 40, colours: 2, asks:quarter: {most: 0, until: 2}, asks:parts-to-colour: {most: 0, until: 2}}
---

## Idea
Things come in equal groups: 3 plates with 4 strawberries on each, 5 boxes of 10 crayons, rows of
eggs in a tray. The learner finds how many there are in all by adding the same number again and
again ("4, 8, 12"), shares things out equally, finds how many groups some things make, and doubles,
halves and quarters a number of things. The learner also finds the figure that is a half or a
quarter coloured. There are no times tables and no signs × and ÷: "3 bags of 5" is 5 and 5 and 5.
The olympiad steps are three. Count the groups and the things in a group apart, and never mix the
two numbers. A half or a quarter means equal parts, not just two or four parts. The things left
over need one more box, or none, as the question says.

## The learner can
- see equal groups and add the size of a group once for each group: 3 groups of 4 is 4, 8, 12;
- count on in twos, fives and tens to find the things in rows or boxes;
- find how many things are in all when the picture shows one group and the statement says how
  many groups there are;
- share things equally by giving one to each in turn, and say how many each one gets;
- put things into groups of a size and count the groups, with a last group that is not full where
  the question asks for it;
- double a number up to 50 and halve an even number up to 100, and find a quarter as a half of a
  half;
- tell a half or a quarter of a shape from parts that are not equal.

## Harder
- groups drawn whole → one group drawn and the number of groups told → told in words only
- two or three groups → five or six groups → rows in a box
- all in → sharing equally → how many groups → how many boxes are needed, with things left over
- double → half → a quarter (from difficulty 3)
- one step → two steps (boxes of crayons, then shared among friends)
- a figure that is a half coloured → which of five figures is a quarter coloured, one with
  unequal parts → how many more parts to colour to make a half (from difficulty 3)
- totals up to 20 → up to 100, the groups of 2, 5 and 10 first, then of 3, 4 and 6

## Examples
1. **Difficulty 1.** "Each plate has the same number of strawberries. How many strawberries are
   there in all?"
   Picture: `groups` — three plates, each with 4 strawberries.
   Answer: 12. Options: 12, 4, 7, 3, 16.
   Trap: 7 (wrong-operation: added the 3 plates and the 4 strawberries); 3 (groups-for-things:
   counted the plates).
   Given: solver `groups`, `{"ask": "how-many", "of": "fruit.strawberry"}`, givens none; number
   options.
2. **Difficulty 2.** "Nadia gives half of the tangerines to her brother. How many tangerines does
   she give him?"
   Picture: `groups` — one basket with 14 tangerines.
   Answer: 7. Options: 7, 6, 8, 14, 28.
   Trap: 28 (wrong-operation: doubled the 14 instead of halving it); 14 (number-from-text: gave all
   the tangerines in the basket).
   Given: solver `groups`, `{"ask": "half", "of": "fruit.tangerine"}`, givens none; number options.
3. **Difficulty 3.** "Kofi has 3 boxes with 8 crayons in each. He shares all the crayons equally
   among 4 friends. How many crayons does each friend get?"
   Picture: none: the statement gives every fact; hidden scene `groups`, three boxes, each with 8
   crayons.
   Answer: 6. Options: 6, 2, 8, 12, 24.
   Trap: 24 (stopped-early: found the crayons in all and did not share them); 2 (missed-case:
   shared the crayons of one box only).
   Given: solver `groups`, `{"ask": "in-each", "of": "thing.crayon", "among": 4}`, givens none;
   number options. Solution picture: `groups`, four groups with no holder, each with 6 crayons.
4. **Difficulty 4.** "Which flag is a quarter red?"
   Picture: `fraction` — five figures in a row, labelled A to E: A a square cut along both
   diagonals, one of its four triangles red; B a rectangle cut into four columns of sizes 2, 2, 2
   and 1, the small one red; C a circle cut into two halves, one red; D a bar cut into three equal
   pieces, one red; E a square cut into four equal columns, two of them red.
   Answer: A. Options: A, B, C, D, E.
   Trap: B (unequal-parts: took one of four parts for a quarter, though the parts are not equal);
   D (judged-by-look: took one red piece of a short bar for a quarter).
   Given: solver `fraction`, `{"ask": "which-figure-share", "share": "1/4", "color": "red"}`,
   givens none; text options "A" to "E".
5. **Difficulty 5.** "Eggs go into boxes. A box holds 6 eggs. How many boxes are needed for all
   the eggs?"
   Picture: `groups` — one group with no holder, 22 eggs.
   Answer: 4. Options: 4, 3, 5, 6, 22.
   Trap: 3 (rest-left-out: counted only the full boxes and left the last 4 eggs without one);
   5 (off-by-one: counted one box too many after the last full one).
   Given: solver `groups`, `{"ask": "how-many-groups", "of": "food.egg", "size": 6, "round": "up"}`,
   givens none; number options. Solution picture: `groups`, four boxes, three with 6 eggs and one
   with 4.

## Mistakes
- wrong-operation: adds the number of groups and the number in a group, or doubles where it halves, or halves where it doubles.
- groups-for-things: gives the number of groups, or the things in one group, where the question asks for the things in all, or the other way round.
- stopped-early: finds the things in all and does not share them, or gives a half where the question asks for a quarter.
- missed-case: leaves a group out of the sum, or shares the things of one group only.
- number-from-text: gives a number the picture or the statement shows, such as all the things or the size of a box.
- off-by-one: adds the group one time too many or too few, or counts one group too many after the last full one.
- unequal-parts: takes one of two or four parts for a half or a quarter, though the parts are not equal.
- rest-left-out: counts only the full groups when the things left over need one more, or counts the part-full group when the question asks for full ones.
- judged-by-look: picks a figure by how its coloured part looks, not by equal parts counted.

## Ways
- count-in-steps: counts on by the size of a group, a finger for each group: 4, 8, 12. The goal for equal groups.
- act-it-out: deals the things out one to each friend in turn, with counters, until none is left, then counts one pile. Good for sharing.
- mark-off: rings each group of the size asked in the picture until no thing is left, then counts the rings and the things left over. Good for how many groups.
- draw: draws the groups the statement tells, a box with its number in it for each. Good for a task with no picture and for two steps.
- try: tries a number for each share and adds it once for each friend to see if it makes the total. Good for checking a share.
- point: touches each part of a figure, checks that the parts are the same size, then counts the coloured ones. Good for halves and quarters.

## How to explain
Equal groups are the same number again and again. Say the number once for each group: 4, 8, 12.
Keep two numbers apart: how many groups, and how many in each group.
To share fairly, give one to each friend, then one more to each, until none is left. Each pile is
the share. To make groups of 6, ring 6 things, then 6 more, until you cannot. If some are left and
everything must go in a box, they need one more box.
Double means two lots of the same: double 14 is 14 and 14. Half means two equal parts: half of 14
is 7, because 7 and 7 make 14. A quarter is a half of a half.
A half of a shape is one of two parts that are the same size. A quarter is one of four parts that
are the same size. Four parts that are not the same size are not quarters.

## Pictures
- `groups` draws the statement picture: one to six groups, each a holder — plate, basket, box,
  jar, bush, tree — or none, with one or two kinds of thing and at most 24 things in a group;
  things with no holder or in a box may stand in equal `rows`, "3 rows of 6". Equal groups hold the
  same thing in the same number. A group the question names has a `label`.
- `total-in-groups` shows one group and the statement says how many groups like it there are; the
  other questions show every thing they count. `in-each` and `how-many-groups` show the things to
  share in one group or more, never the friends or the empty boxes, which the question tells by
  `among` and `size`. Never draw a group of the answer: no plate already holding the share.
- `fraction` draws one figure, or up to five labelled A to E for `which-figure-share`: a square, a
  rectangle, a circle or a bar, cut into two to eight parts — columns, rows, a grid or along the
  diagonals —, equal unless the scene gives `sizes`, some of them in one colour and the rest white.
  No cut inside a part, no `facts`.
- The statement names the things and the groups' size where the picture does not show it: "A box
  holds 6 eggs".
- Read-off: the topic has no read-off question. The alt names each group and how many of each
  thing it holds, and each part of a figure and its colour, never the total, a share or the
  fraction asked.
- About three tasks in ten have no picture: equal groups told in words. They keep a hidden `groups`
  scene with the groups the words tell (at most six groups of at most 24); the solution draws it.
  A `fraction` task always shows its figures.
- The solution picture draws what the solution reaches: the shares in piles, the things ringed in
  groups with the last group part-full, the double as two groups alike, the figure with the parts
  to colour coloured.

## Questions
- `how-many` (groups): how many things of a selection there are in all; question members
  `{"of"?, "not"?, "in"?}`, the thing or things counted and the holder by label or index, all
  holders when left out; givens none; reads every item of its holders; answers `{number}`, so
  number options.
- `total-in-groups` (groups, new): how many things there are in `groups` groups, each holding as
  many of the selection as the holder `in` shows; question members `{"in", "groups", "of"?,
  "not"?}`, `in` a holder by label or index (left out when the scene has one group), `groups` a
  whole number from 2 to 10; givens none; reads every item of that holder; answers `{number}`, the
  holder's count added `groups` times. Refused: a scene with more than one group and no `in`, a
  total above 100.
- `in-each` (groups, new): how many things of the selection each of `among` friends, plates or
  bags gets when all of them are shared equally; question members `{"among", "of"?, "not"?,
  "in"?}`, `among` a whole number from 2 to 10; givens none; reads every item of its holders;
  answers `{number}`. Refused: a count that `among` does not share equally (things left over).
- `how-many-groups` (groups, new): how many groups of `size` the things of the selection make;
  question members `{"size", "round"?, "of"?, "not"?, "in"?}`, `size` a whole number from 2 to 10,
  `round` "up" to count a last group that is not full (boxes needed for all), "down" to count full
  groups only; givens none; reads every item of its holders; answers `{number}`. Refused: things
  left over when `round` is left out.
- `double` (groups, new): twice the things of the selection; question members `{"of"?, "not"?,
  "in"?}`; givens none; reads every item of its holders; answers `{number}`. Refused: a double
  above 100.
- `half` (groups, new): half the things of the selection; members as `double`; givens none; reads
  as `double`; answers `{number}`. Refused: an odd count.
- `quarter` (groups, new): a quarter of the things of the selection; members as `double`; givens
  none; reads as `double`; answers `{number}`. Refused: a count that four does not share equally.
- `which-figure-share` (fraction, new): the one figure whose coloured part is exactly `share` of
  it; question members `{"share", "color"?}`, `share` "1/2" or "1/4", `color` a colour of the scene,
  every part that is not white when left out; givens none; reads every part of every figure and
  its label; every figure needs a label of its own; answers `{text}` of its label, so text options
  "A" to "E". Refused: no figure, or two, with that share; fewer than two figures.
- `parts-to-colour` (fraction, new): how many more parts of a figure to colour so that the coloured
  parts make `share` of it; question members `{"share", "figure"?, "color"?}`, `figure` an index or
  label, left out when the scene has one; givens none; reads every part of the figure; answers
  `{number}`. Refused: parts that are not all equal, a figure already coloured more than the share,
  a share that no whole number of its parts makes.
- Every question reads a scene: a task with no scene is refused, and a task told in words keeps a
  hidden scene.

## Not allowed
- the signs × and ÷, the words "times" and "divided", or a times-table fact the child cannot add up;
- a total, a double or a starting number above 100, or more than 24 things in one group;
- more than 40 things drawn in all, or more than two kinds of thing in the groups;
- groups that are not equal where the question treats them as equal;
- fractions other than a half and a quarter, and the signs "1/2" and "1/4" in a statement or an option: say "a half" and "a quarter";
- a quarter, or `parts-to-colour`, before difficulty 3;
- a share with things left over, unless the question asks for boxes needed or full boxes;
- a picture that shows the answer, such as plates already holding the shares;
- sharing that leaves someone out or makes someone sad: every share is fair.
