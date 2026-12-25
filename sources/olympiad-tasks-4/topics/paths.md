---
id: paths
title: Routes and one stroke
prerequisites: []
kinds: [graph, map, streets, choices]
picture: 90
solver: [graph, map, streets]
questions: [which-one-stroke, stroke-ends, odd-nodes, fewest-strokes, shortest-length, gathers-most, longest-route]
read_off: []
answer: both
limits: {"asks:odd-nodes": {most: 0, from: 3}, "asks:stroke-ends": {most: 0, until: 1}, "asks:fewest-strokes": {most: 0, until: 3}, "asks:gathers-most": {most: 0, until: 1}, "asks:longest-route": {most: 0, until: 2}}
told:
  - {says: "odd number of lines", until: 2}
---

## Idea
Can a figure be drawn in one stroke, the pencil never lifted and no line drawn twice? Trying does not
settle it, but counting does. Each time the pencil goes through a point it uses two lines there, one in
and one out. So a point where 3 or 5 lines meet can only be the start or the end. A figure all in one
piece can be drawn in one stroke when no point has an odd number of lines, or exactly two; then the
stroke starts at one of the two and ends at the other. With 4 odd points two strokes are needed, with 6
three, since each stroke has two ends. A new line between the only two odd points makes both even, and the
pencil comes home. The olympiad step is to look at the points and not at the lines, and to know where to
start before drawing. The other half of the topic is a way that must be best. On a map with lengths the
way with the fewest roads need not be the shortest, and a walk that calls at two or three places is
found by trying their orders and adding the shortest ways between them; a round trip is as long the other way
round, so three places give three orders, not six. In a town of blocks the child
also looks for the shortest walk that gathers the most, and for the longest walk that comes to no
crossing twice. Grade 3 gave a robot its commands and found shortest walks with one stop; both are known
here and not asked alone. How many ways there are is enumeration's; a length that is missing on a road is
lengths'; odd and even turns are alternation's.

## The learner can
- count how many lines meet at every point, and mark the points where the number is odd;
- tell that a figure can be drawn in one stroke by its odd points: none or two;
- name where the stroke must start and where it ends;
- see which new line lets the pencil come back to its start;
- find the fewest strokes for a figure with four or six odd points;
- add the roads of every sensible way, and not stop at the first one found;
- put the places to call at in the best order, and add the way home;
- write at each crossing the most that a shortest walk can have gathered there.

## Harder
- how many points are odd (1, 2) → which figure can, or cannot, be drawn (1 to 4) → where the stroke starts and ends (2, 3) → between which points a new line brings the pencil home (3, 4) → the fewest strokes, wires or pencils (4, 5)
- figures with 4 or 5 points → 6 to 8 points → a lattice of 9 or 12 points
- a rule in the statement, "an odd number of lines" (1, 2) → no rule told (3 to 5)
- lines of a drawing → paths of a garden swept once → bridges between islands crossed once
- the shortest way between two towns, 5 places (1) → 6 places, a road that looks straight and is long (2) → through one place (2, 3) → from one end to the other through two places, in the better order (3, 4) → a round trip with two places, where going back beats going round (4) → with three (5)
- the most things on a shortest walk, 5 by 4 crossings and a closed street (2) → a one-way street too (3) → the longest walk, no crossing twice (3, 4)
- a spread of the 21: six `which-one-stroke`, three `stroke-ends`, one `odd-nodes`, two `fewest-strokes`, five `shortest-length`, two `gathers-most`, two `longest-route`

## Examples
1. **Difficulty 1.** "The map shows the roads between five villages and how long they are. Bilal walks from village A to village E by the shortest way. How many metres does he walk?"
   Picture: `map`, circles A [0, 1], B [1, 0], C [1, 2], D [2, 1], E [3, 0]; roads A–B 300 m, A–C 200 m, B–C 150 m, B–D 150 m, C–D 350 m, B–E 500 m, D–E 250 m. Solution: the same map with the `route` A, B, D, E.
   Answer: 700 (300 + 150 + 250).
   Options: 450, 700, 750, 800, 1050.
   Trap: 450 (stopped-early: adds the way to D and leaves out the last road); 750 (first-found-not-best: starts with the shortest road, by C, and goes on from there); 800 (judged-by-look: takes the way with the fewest roads, by B); 1050 (first-found-not-best: goes from village to village by the letters, A, B, C, D, E).
   Given: `{"ask": "shortest-length", "from": "A", "to": "E"}`, givens none.
2. **Difficulty 2.** "Nia drew this flag in one stroke. She did not lift her pencil or draw a line twice. Four of the figures A to E can be drawn like that too. Which one cannot?"
   Picture: `graph`, `labels` false, dots 1 [0, 0], 2 [2.5, 1], 3 [0, 2], 4 [0, 4]; lines 1–2, 2–3, 1–3, 3–4. Solution: figure D with a name at each point.
   Answer: D (three lines meet at each of its four corners, and a stroke has only two ends).
   Options: `graph` scenes of dots, `labels` false: A a square 1 [0, 0], 2 [2.5, 0], 3 [2.5, 2.5], 4 [0, 2.5] with the line 1–3; B 1 [0, 0], 2 [3, 0], 3 [1.5, 1.5], 4 [0, 3], 5 [3, 3], the triangles 1–2–3 and 3–4–5; C 1 [1.5, 0], 2 [0, 1.5], 3 [3, 1.5], 4 [0, 4], 5 [3, 4], a square 2–3–5–4 with both lines across and the roof 1–2, 1–3; D the square of A with both lines across; E 1 [0, 0], 2 [3, 0], 3 [0, 2], 4 [3, 2], 5 [1.5, 4], a rectangle 1–2–4–3 and the triangle 3–4–5.
   Trap: A (started-at-even: starts at a corner with two lines and gets stuck); B (judged-by-look: takes two triangles that meet at one point for two figures); C (judged-by-look: thinks that the figure with the most lines must be the one); E (started-at-even: starts at a top corner, where two lines meet).
   Given: `{"ask": "which-one-stroke", "can": false}`, givens none; picture options.
3. **Difficulty 3.** "The lines are the paths of a garden. Tariq sweeps every path once and walks along no path twice. At which two points does his walk start and end?"
   Picture: `graph`, dots A [0, 0], B [2, 0], C [4, 0], D [0, 2], E [2, 2], F [4, 2]; lines A–B, B–C, D–E, E–F, A–D, C–F, A–E, C–E. Solution: the same garden; its steps say how many lines meet at each point.
   Answer: A and C (three paths meet at each of them; two or four at every other point).
   Options: A and B; A and C; B and E; C and F; D and F.
   Trap: A and B (off-by-one: counts one path too many at B); B and E (started-at-even: takes two points in the middle, both even); C and F (off-by-one: counts one path too many at F); D and F (started-at-even: takes the two lower corners, where two paths meet).
   Given: `{"ask": "stroke-ends"}`, givens none; text options.
4. **Difficulty 4.** "Oona starts at the post office P. She takes parcels to B and to D, in any order, and comes back to P. She may use a road twice. How long is her shortest round trip in metres?"
   Picture: `map`, circles P [0, 1], A [1, 0], B [3, 0], C [3, 2], D [1, 2]; roads P–A 300 m, A–B 500 m, B–C 400 m, C–D 600 m, D–P 200 m, A–D 400 m, A–C 700 m. Solution: the same map; its steps name the roads in order.
   Answer: 1900 (P to A to B, 800; back to A and on to D, 900; D to P, 200).
   Options: 1100, 1600, 1900, 2000, 2400.
   Trap: 1100 (stopped-early: brings both parcels and forgets the way home); 1600 (ignored-condition: goes to B and back and leaves out D); 2000 (judged-by-look: walks round the whole outside, though nobody waits at C); 2400 (first-found-not-best: passes A, brings D its parcel first and must come back over A twice).
   Given: `{"ask": "shortest-length", "from": "P", "to": "P", "via": ["B", "D"]}`, givens none.
5. **Difficulty 5.** "Jonas makes this window frame of wire. He may bend a wire, but no part of the frame may be double. What is the smallest number of wires he needs?"
   Picture: `graph`, `labels` false, twelve dots A to L in three rows of four, [0, 0] to [6, 4] in steps of 2, joined to their neighbours along the rows and the columns, 17 lines. Solution: the same frame, the lines of each wire in a colour of its own.
   Answer: 3 (six points have three lines each; each is the end of some wire, and a wire has two ends).
   Options: 2, 3, 4, 6, 7.
   Trap: 2 (line-twice: lays a wire over a part that is there already); 4 (first-found-not-best: bends wires as they come and is left with a short piece); 6 (double-count: takes a wire for each of the six points, though a wire has two ends); 7 (judged-by-look: takes a wire for each straight bar).
   Given: `{"ask": "fewest-strokes"}`, givens none.

## Mistakes
- started-at-even: starts at a point where an even number of lines meet, and gets stuck.
- line-twice: goes along a line a second time, or lifts the pencil, and still calls it one stroke.
- judged-by-look: judges by how many lines there are, or by how straight a way looks.
- first-found-not-best: gives the first way that arrives, or the nearest place first.
- off-by-one: counts one line too many or too few at a point, or crossings for the sides of blocks.
- ignored-condition: walks through a closed street, or leaves out a place to call at.
- stopped-early: leaves out the last road or the way home.
- double-count: counts one stroke at both of its ends, or one road from both of its places.

## Ways
- count-the-lines: writes at each point how many lines meet there and rings the odd numbers. The goal for one stroke.
- draw: draws the figure starting at a ringed point, or the ways side by side with their sums.
- mark-off: goes over each line once in colour, and ticks each place that has had its call.
- list-in-order: writes every order of the places to call at, and adds each. The goal for a round trip.
- point: follows a way with a finger and says the sum at each place.
- work-backwards: goes back from the goal and writes at each place how far it is from there.

## How to explain
Do not start to draw yet. Go from point to point and count the lines that meet there. When the pencil
passes through a point, it comes in on one line and leaves on another, so it uses lines in twos. Where the
number is odd, one line has no partner: there the pencil must start or stop. One stroke has one start and
one end, so more than two such points are too many. For a shortest way, do not trust your eye. Write the
sum of each way beside it and compare. If you must call at some places, write their orders in a list. And
ask at the end whether you have to come home.

## Pictures
- `graph`: a figure of 4 to 12 dots and 4 to 17 lines, straight or bent, or islands with bridges, at most three between two islands. Dots with names where the options name points, without names elsewhere. Every corner is a dot; where two lines only cross, no dot stands, and nothing changes, for four meet there. Two dots stand at least 2 units apart, and a name needs a free side: a dot with four slanting lines has no room for one.
- `map`: five to seven circles with one letter and at most ten roads, each with its length in metres, whole tens or hundreds. The statement says when a road may be used twice.
- `streets`: at most 5 crossings across and 4 down, places A and B, things at crossings, `closed` streets with a barrier, `oneway` streets with an arrow.
- `choices`: five figures, two or three to a row, of one size; points without names, so that no letter of a point is taken for one of an option.
- Left out: numbers at the points, rings, the start, a coloured way, a sum. The solution may show them. The words name the points and the lines, never how many lines meet at a point.
- One in ten shows no picture: villages and roads told in words, at most four roads. Read-off: none.

## Questions
- lacks range (graph): the kind speaks English alone; it needs its words in Russian too, `languages` en and ru, before any task uses it.
- lacks member `labels` (graph): `"labels": false`, as `map` has it, leaves out the names beside dots and things, so that no room is asked for them; a circle keeps its name, and the words name every point as before. With it, a question that answers by the names of points, `stroke-ends`, is refused. Until the kind has it, the figures are drawn with circles named 1, 2, 3, which it takes today.
- lacks question `which-one-stroke` (graph): which picture option can, or cannot, be drawn in one stroke; question member `can`, true or false; givens none. The scene is one `graph`, the example of the statement, and the right option is the one that differs from it: with `can` false the scene can be drawn in one stroke and exactly one option cannot, with `can` true the scene cannot and exactly one option can, as when the options are the scene with one line rubbed out. The options are three to six `graph` scenes. Reads every line of the scene and of the options; answers `{letter}`. Refused: arrows, lengths or a highlight; a point that no line meets, or a figure in two pieces; two options with the same points at the same places and the same lines; a scene that is as `can` asks. None or two that are right are not proved. Example 2 gives `{"letter": "D"}`.
- lacks member `via` (map): in the question `shortest-length`, `"via": ["B", "D"]`, one to three places to call at, in any order; the answer is the length of the shortest walk from `from` to `to` that comes to each, and with `via` a road and a place may be used more than once, and `to` may be `from`, a round trip; without `via` nothing changes. The walk is the best order of the places with the shortest way between each two; the bound of 12 ways does not hold here. Reads every road; answers `{number}`. Refused: a place in `via` twice, or one that is `from` or `to`; a place no road leads to. Example 4 gives `{"number": 1900}`; the same with `"via": ["A", "C"]` gives 1800.
- `shortest-length` (map): the length of the shortest way from `from` to `to`, places by their ids; givens none; reads every road; answers `{number}`; refuses more than 12 ways, a road without a length, two units and arrows.
- `stroke-ends` (graph): where a stroke that draws every line once starts and ends; question members and givens none; reads every line; answers `{text}`, the two names in the order of the scene, "A and C". It also proves "between which two points must a new line go, so that the pencil ends where it began", since those are the two odd points. Refused by the gate: a figure where the two are joined already, for the picture's words then say "between A and C". A figure with no odd point answers "anywhere", which is not asked.
- `odd-nodes` (graph): how many points an odd number of lines meet; question members and givens none; answers `{number}`. The words begin with the number of all the points, so the key must be another number.
- `fewest-strokes` (graph): the fewest strokes that draw every line once; question members and givens none; answers `{number}`.
- `gathers-most` (streets): the most things that a shortest walk from `from` to `to` gathers; members `from` and `to`, the letters of places; givens none; reads the streets, places and things; answers `{number}`. The statement says that the walk is as short as can be.
- `longest-route` (streets): how many sides of blocks long the longest walk from `from` to `to` is that comes to no crossing twice; members `from` and `to`; givens none; answers `{number}`; on 4 by 4 crossings from corner to corner, with the street in the middle closed, 14.
- What no solver proves: which of two odd points is the start. The statement asks for both.

## Not allowed
- how many ways or routes there are (enumeration); how long one unnamed road is (lengths); minutes (motion);
- a robot's commands, a rock on a board, a walk in blocks with one stop, or a meeting place: grade 3 asks them;
- a question that a yes or a no answers; a figure in two pieces; more than 12 points or 17 lines;
- the envelope with a roof, or a town with seven bridges, as the figure a whole task asks about: every book has them;
- odd-nodes above difficulty 2, stroke-ends below 2, fewest-strokes below 4, longest-route below 3;
- more than three places to call at, more than 10 000 metres, or two units on one map;
- two shortest ways where the solution names one only without saying so;
- the rule of odd points told above difficulty 2, or the words graph, node, edge and route plan;
- real towns, rivers or streets; a walker lost, chased or late for something that matters.
