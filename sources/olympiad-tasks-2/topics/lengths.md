---
id: lengths
title: Lengths, rulers and perimeter
prerequisites: []
kinds: [gauges, plane, map, dotgrid]
picture: 80
solver: [gauges, plane, map, dotgrid]
questions: [length, longer-by, longest, shortest, perimeter, side-length, route-length, shortest-length, road-length, longest-perimeter]
read_off: []
answer: both
limits: {asks:shortest-length: {most: 0, until: 2}, asks:side-length: {most: 0, until: 2}, asks:road-length: {most: 0, until: 2}}
---

## Idea
A length is how far it is from one end to the other, in centimetres or in metres. The learner
measures a thing on a ruler that does not start at 0, or on a broken piece of one, and says which
of two things is longer and by how much. The learner walks all the way round a figure and adds its
sides: a rectangle, a figure with equal sides marked alike, a staircase, a shape on squared paper.
The learner adds the roads of a route on a map and finds the shorter way. The olympiad steps are
three. A length is the gaps between the marks, not the number at the end. The perimeter is the
sides all the way round, not the squares inside. The steps of a staircase, moved out, make the
sides of a rectangle, so two marked sides are enough.

## The learner can
- read the marks at both ends of a thing on a ruler and take the smaller from the bigger, on a
  whole ruler or a broken piece;
- count centimetres as the gaps between marks: from 5 to 13 is 8, not the 9 marks;
- compare two things that start at different marks by their lengths, not by where they end;
- add the sides of a figure all the way round, sides with the same ticks being equal, and the
  opposite sides of a rectangle equal;
- count the sides of the small squares all round a shape on squared paper;
- see that the steps of a staircase going across add up to the long side, and those going down to
  the tall side;
- add the roads of a route, compare two routes, and find a missing road or side from a total by
  taking away.

## Harder
- a whole ruler that starts at a mark other than 0 → a broken piece of a ruler → two things on one
  ruler, or on two rulers
- one length → which is longer and by how much → the longest of three that start at different marks
- a rectangle with two marked sides → a figure with equal sides marked by ticks → a staircase with
  only its two outer sides marked
- the perimeter of one shape on squared paper → which of three shapes has the longest perimeter,
  where the biggest shape is not the key
- the highlighted route → the shorter of two routes → the shortest of three, two routes sharing a
  road
- find a length → find a missing side or road from a perimeter or a route's length (difficulty 3
  to 5)
- with a picture → told in words, a garden bed or a walk, at difficulty 3 to 5
- lengths up to 20 → up to 100, adding and taking away across a ten

## Examples
1. **Difficulty 1.** "The pencil lies on a broken piece of a ruler. How long is the pencil?"
   Picture: `gauges` — a ruler broken off at the left end, in cm, its numbers from 4 to 15; a red
   pencil from the mark 5 to the mark 13.
   Answer: 8. Options: 8, 9, 13, 5, 18.
   Trap: 13 (number-from-text: read the end mark as on a ruler from 0); 9 (points-for-gaps: counted
   the marks from 5 to 13).
   Given: solver `gauges`, `{"ask": "length"}`, givens none; number options.
2. **Difficulty 2.** "The shape is drawn on squared paper. Each small square has sides of 1 cm.
   How long is the line all the way round the shape?"
   Picture: `dotgrid` — square lattice, `look` lines, 5 columns and 5 rows of points; one blue
   L-shape with corners [0,0], [3,0], [3,1], [1,1], [1,3], [0,3].
   Answer: 12. Options: 12, 5, 10, 8, 14.
   Trap: 5 (area-for-perimeter: counted the squares inside); 10 (missed-case: left out the two
   short sides of 1 cm at the ends).
   Given: solver `dotgrid`, `{"ask": "perimeter"}`, givens none; number options.
3. **Difficulty 3.** "Zara walks along the roads from her house to the tent. She takes the
   shortest way. How many metres does she walk?"
   Picture: `map` — a house H at [0,1], circles A at [2,0] and B at [2,2], a tent T at [4,1]; roads
   H–A "25 m", A–T "38 m", H–B "40 m", B–T "16 m".
   Answer: 56. Options: 56, 63, 16, 41, 119.
   Trap: 63 (first-found-not-best: took the way through A, which starts with the shorter road);
   119 (counted-the-picture-not-the-question: added every road on the map).
   Given: solver `map`, `{"ask": "shortest-length", "from": "H", "to": "T"}`, givens none; number
   options.
4. **Difficulty 4.** "An ant walks once all the way round the step shape. How many centimetres
   does it walk?"
   Picture: `plane` — one orange staircase with corners [0,0], [3,0], [3,2], [6,2], [6,4], [9,4],
   [9,6], [0,6]; only the bottom side is marked "9 cm" and the left side "6 cm".
   Answer: 30. Options: 30, 15, 24, 27, 36.
   Trap: 15 (stopped-early: added the two marked sides and stopped); 24 (missed-case: counted the
   steps going across as the bottom again, and left out the steps going down).
   Given: solver `plane`, `{"ask": "perimeter"}`, givens none; number options. Solution picture:
   the same staircase beside a rectangle 9 cm by 6 cm, every side marked.
5. **Difficulty 5.** "A garden bed is a rectangle. Its long side is 14 m. A fence goes all the way
   round it. The fence is 40 m long. How long is a short side of the bed?"
   Picture: none: the statement gives every fact; hidden scene `plane`, a rectangle with corners
   [0,0], [14,0], [14,6], [0,6], its top side marked "14 m" and its right side "?".
   Answer: 6. Options: 6, 12, 26, 13, 54.
   Trap: 26 (stopped-early: took away one long side and stopped); 12 (stopped-early: took away
   both long sides and gave the two short sides together).
   Given: solver `plane`, `{"ask": "side-length"}`, givens `{"perimeter": 40}`; number options.
   Solution picture: the rectangle with every side marked, 14 m, 6 m, 14 m, 6 m.

## Mistakes
- number-from-text: gives the number at the end of a thing on a ruler, or a length the picture marks, not the length worked out.
- points-for-gaps: counts the marks from one end of a thing to the other, one too many, instead of the centimetres between them.
- wrong-operation: adds the two end marks, or a side and the perimeter, where it takes one from the other.
- stopped-early: adds only the marked sides, or takes away one side and stops before the side asked.
- missed-case: leaves a side or a road out of the sum, such as the steps going down or the short sides at the ends.
- area-for-perimeter: counts the small squares inside a shape instead of the sides all the way round it.
- judged-by-look: takes the thing that reaches furthest, the biggest shape or the road that looks shortest, not the one the numbers give.
- first-found-not-best: takes the first route it finds, not the shortest.
- counted-the-picture-not-the-question: adds every road of the map, not those of one route.
- reversed-relation: gives the shortest for the longest, or the longer for the shorter.

## Ways
- point: puts a finger on each end of a thing and says the two marks, then hops from mark to mark counting the hops. Good for every ruler.
- count-in-order: walks a finger round a figure from one corner, saying each side's length and adding as it goes. Good for every perimeter.
- mark-off: ticks each side or road once it is added, so none is left out or added twice. Good for staircases, shapes on squared paper and routes.
- swap: puts the long side in place of the steps going across, and the tall side in place of the steps going down. The goal for a staircase.
- list-in-order: lists every way from the start to the end, one road after another, and the length of each. The goal for the shortest route.
- work-backwards: takes the known sides or roads from the total to find the missing one. Good for side-length and road-length.
- draw: draws the figure or the route told in words and marks each length on it. Good for a task with no picture.

## How to explain
A ruler counts the steps between its marks, like the gaps between fence posts. Put a finger on
the mark where the pencil starts and hop to the mark where it ends: each hop is one centimetre.
Or take the start from the end: 13 take away 5 is 8. A broken ruler works the same way.
All the way round a figure means every side once. Start at a corner, walk round with your finger
and add each side, ticking it off. Sides with the same marks are as long as each other. In a
rectangle the side across from a side is as long as it.
On a staircase, push the little steps going across down to the bottom: together they are as long
as the bottom. Push the steps going down to the side: together they are as tall as the left side.
So the way round is the bottom twice and the side twice.
On a map, add the roads of each way, then choose the smaller sum.

## Pictures
- `gauges` draws rulers only, `instrument` "ruler": one or two rulers, `unit` "cm", every
  centimetre a numbered mark (`step` 1, `tick` 1), at most 21 numbers a ruler, `from` 0 or more and
  `to` at most 100. A piece of a ruler is `broken` "left", "right" or "both". Things lie along it
  as `objects` — pencil, crayon, ribbon, stick, nail or caterpillar —, each from a mark to a mark,
  at most five on a ruler, each with a `label` A to E when the question names it. A thing whose
  length is asked never lies from the mark 0: its end mark would be the key.
- `plane` draws one figure, or up to three labelled A to C for `perimeter` of one of them: corners
  on whole numbers, sides marked with a `label` "9 cm" or "9 m", with `ticks` for equal sides, and
  "?" on the one side `side-length` asks. A staircase or an L-shape has every side across or up and
  down. No angle marks, no letters at the corners, no text inside: the solver reads none of them.
- `map` draws three to six places — a house, a tent, a castle, or a circle with a letter — and the
  roads between them, each `label` a length, "25 m", and "?" on the one road `road-length` asks.
  `route` highlights the route `route-length` reads. No arrows, no sea, and no road the question
  does not read.
- `dotgrid` draws squared paper (`lattice` "square", `look` "lines" or "dots") with one to five
  shapes, each side along a line of the paper, each labelled A to E when the question names it.
  No `facts`, no rubber bands, no shapes that touch.
- The statement says the size of a small square ("each small square has sides of 1 cm") and the
  unit; the picture shows the lengths.
- Read-off: the topic has no read-off question. The alt names the marks at both ends of a thing,
  every marked side and road, and each corner of a shape, never a length worked out, a perimeter
  or a route's sum.
- About one task in five has no picture: a rectangle, a square or a walk told in words. Its hidden
  scene is the `plane` figure or the `map` the words tell; the solution draws it.
- The solution picture draws what the solution reaches: the thing with its centimetres counted
  off, the figure with every side marked, the shortest route highlighted.

## Questions
- `length` (gauges): how long a thing on a ruler is, the mark at its right end take the mark at its
  left end, in the ruler's unit; question members `{"object"?}`, the thing's label, left out when the
  scene shows one thing; givens none; reads the thing (`gauges[i].objects[j]`) and its ruler's
  numbers; answers `{number}`, so number options. Refused: an instrument other than a ruler, a label
  that no thing or two things have.
- `longer-by` (gauges): how much longer thing `a` is than thing `b`; question members `{"a", "b"}`,
  two labels, on one ruler or on two; givens none; reads both things and their rulers; answers
  `{number}`. Refused: `a` not longer than `b`, rulers of different units.
- `longest`, `shortest` (gauges): the thing that is the longest or the shortest; question members
  none; givens none; reads every thing of every ruler; every thing needs a label of its own;
  answers `{text}` of its label, "B", so text options of the labels, up to five, or four beside which "They are all as
  long" stands as a wrong option. A tie at the top (or bottom) is refused.
- `perimeter` (plane): the length all the way round a figure, the sum of its sides; question members
  `{"shape"?}`, a figure's index or label, left out when the scene has one; givens none; reads every
  side's marks of that figure. A side's length is its label; an unlabelled side with ticks is as
  long as a labelled side with the same ticks; and in a figure whose every side runs across or up
  and down, the sides going right add up to the sides going left, and those going down to those
  going up, which fixes the two totals the perimeter needs (it is twice their sum) when one side of
  each pair is all labelled. Answers `{number}`. Refused: a side the marks do not fix where the
  totals need it, labels that break the rule above, two units, a "?" side, angle marks or letters.
- `side-length` (plane): the length of the one side marked "?"; question members `{"shape"?}` as
  for `perimeter`; givens none, or `{"perimeter": 40}`, the perimeter the statement tells; reads
  every side's marks of that figure; finds the side by ticks or by the rule of sides across and up
  and down, or, with the perimeter, by taking every other side from it (each of them fixed, the
  side opposite "?" counted as equal to it in a rectangle); answers `{number}`. Refused: no "?" or
  two, a side the marks and the perimeter do not fix, a length that is not a whole number from 1.
- `route-length` (map): how long a route is, the sum of its roads' lengths; question members
  `{"through"?}`, the ids of its places in order, at least two, left out for the scene's highlighted
  `route`; givens none; reads each road of the route and the places it joins; answers `{number}`.
  Refused: two places of the route with no road between them, a road of it with no length or "?",
  lengths in two units.
- `shortest-length` (map): the length of the shortest way along the roads from one place to another,
  no place passed twice; question members `{"from", "to"}`, place ids; givens none; reads every
  road and place; answers `{number}`. Refused: a road with no length, "?", or two units; no way
  from `from` to `to`; more than 12 ways.
- `road-length` (map): the length of the one road marked "?", when the route through it is as long
  as a total; question members `{"through"?, "total"}`, the route's place ids in order (or the
  highlighted `route`) and the total the statement tells; givens none; reads every road of the
  route; answers `{number}`. Refused: the "?" road not on the route, another road of the route with
  no length, a length that is not a whole number from 1.
- `perimeter` (dotgrid): how many sides of small squares go all the way round a shape on squared
  paper; question members `{"shape"?}`, its index or label, left out when the scene has one; givens
  none; reads the shape's corners; answers `{number}`. Refused: a triangular lattice, a side that
  slants, shapes that touch or cross.
- `longest-perimeter` (dotgrid): the shape with the longest perimeter; question members none;
  givens none; reads every shape; every shape needs a label of its own; answers `{text}` of its
  label, so text options of the labels, up to five, or four and "They are all as long". A tie at the top is refused.
- Every question reads a scene: a task with no scene is refused, and a task told in words keeps a
  hidden scene.

## Not allowed
- a length, a perimeter, a route or a number on a ruler above 100;
- millimetres, kilometres, two units in one task, or changing metres into centimetres;
- a thing laid from the mark 0 whose length is asked;
- thermometers, kitchen scales and jugs: grams, kilograms and litres are not grade 2's;
- a figure with a side the marks do not fix, a slanting side on squared paper, a hole, or shapes that touch;
- angle marks, letters at the corners or a text inside a figure, arrows on roads: the solver reads none of them;
- an area asked: how many squares a shape covers belongs to another topic;
- `shortest-length`, `side-length` and `road-length` before difficulty 3;
- two routes, or two things, that tie for the answer.
