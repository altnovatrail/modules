---
id: wheels
title: Wheels and traces
prerequisites: [right-triangle]
types: [gears-share-teeth, sizes-do-not-matter, follow-the-centre, rope-round-the-corner, swept-by-turning]
plan:
  1: [gears-share-teeth, sizes-do-not-matter, follow-the-centre, gears-share-teeth]
  2: [sizes-do-not-matter, rope-round-the-corner, gears-share-teeth, swept-by-turning, follow-the-centre, sizes-do-not-matter, rope-round-the-corner, gears-share-teeth]
  3: [follow-the-centre, swept-by-turning, sizes-do-not-matter, rope-round-the-corner, gears-share-teeth, follow-the-centre, swept-by-turning, sizes-do-not-matter, rope-round-the-corner]
  4: [swept-by-turning, rope-round-the-corner, sizes-do-not-matter, gears-share-teeth, follow-the-centre, rope-round-the-corner]
  5: [swept-by-turning, follow-the-centre, swept-by-turning]
kinds: [gears, shade]
picture: 65
solver: [gears, shade]
questions: [turns, teeth, back-together, perimeter, path-length, rolls, rope-area, swept, shaded, length]
read_off: []
answer: number
told:
  - {says: "π (×|times) (the |its )?(diameter|radius)", until: 2}
  - {says: "same number of teeth (goes|go|passes|pass)", until: 1}
---

## Idea
Something turns: a gear, a coin that rolls, a rope, a wiper. One looks at its way or its trace, and finds the length that decides. The topic is new in grade 6. The child meets here that the way round a circle is π × diameter, and uses that a whole circle covers π × radius × radius.

`gears-share-teeth`: where two gears touch, a tooth of one pushes a tooth of the other, so the same number of teeth goes past on both. A gear of 20 teeth that turns 6 times sends 120 teeth past; its neighbour of 12 teeth turns 120 ÷ 12 = 10 times. In a row the same 120 goes through every gear, and those in between do not matter. The sign: wheels on fixed axles. In `follow-the-centre` the wheel itself travels.

`sizes-do-not-matter`: every half circle is the same number of times longer than the straight way under it. So for a chain of half circles on one line only the straight ways added count, not how many or how large the arcs are. Four unequal half circles on a line of 40 m are as long as one over all of it, 62.8 m. The sign: round ways on one line, whose sizes are not told. In `scale-area`, of area-ratios, one asks for areas, and there the size does count.

`follow-the-centre`: how often a rolling circle turns is told by the way of its centre, not by the edge it rolls on. Outside a tray of radius 10 a coin of radius 2 has its centre on a circle of 12, and turns 12 ÷ 2 = 6 times, not 5; inside, on a circle of 8, and turns 4 times. Round a shape with straight sides it is the sides and one turn more for the corners. The sign: a wheel goes round something, and the quick answer is one turn off.

`rope-round-the-corner`: a tight rope bends at each corner, and what is left of it is shorter by the wall it lies on. The trace is a row of quarter circles, each with a new centre and a smaller radius. A rope of 6 m at a corner of a square hut of 4 m: three quarters of a circle with radius 6, then two quarters with radius 2. The sign: a rope longer than a wall. In `corner-of-a-tipping-box` a box rolls and the lengths of arcs are added; here the centre stays at the corner.

`swept-by-turning`: what a thing passes over as it turns round a point is a piece of a ring between its nearest and its farthest point. What sticks out at the end of the turn is just what is missing at the beginning, so a slanting or bent thing leaves as much as a straight one. Nearest 10 cm, farthest 30 cm, a quarter turn: (900 − 100) × π ÷ 4. The sign: a thing of an awkward form turns round one point. In `bulge-fills-hollow`, of circles, the figure stands still.

## The learner can
- count the teeth that go past, and find another gear's turns or teeth;
- leave out the gears in between, and not those that share an axle;
- say when the marks on two gears meet again;
- compare round ways by the straight ways under them;
- draw the way of the centre of a rolling circle;
- cut the trace of a rope into parts of circles, each with its own radius;
- find the nearest and the farthest point of a thing that turns;
- carry the piece at the end of a turn back to its beginning.

## Harder
- `gears-share-teeth`: two gears, one way and the other (1) → three in a row with the teeth of all three told; the teeth of a gear from its turns (2) → two gears with a red mark each, 24 and 18 teeth: after how many turns of the first are both marks back, 3 (3) → 12 teeth drive 36, and 10 on the same axle drive 40: 12 turns of the first make 1 of the last (4)
- `sizes-do-not-matter`: the large way is told, 45 m, the loop of it and the small ones is asked, 90 (1) → only the straight way is told; circles side by side in a large one, all edges together (2) → a way that winds from one side of the line to the other; half circles on all sides of a triangle whose way round is 30 cm, so 47.1 (3) → a snail's way of half circles that goes forward and back along the line (4)
- `follow-the-centre`: a coin inside a square frame, how long the way of its centre is, 4 × 14 for a side of 20 and a radius of 3 (1) → a coin round a coin as large (2) → inside a hoop; round a triangle whose sides are each as long as the coin's edge, 4 turns (3) → back from 7 turns outside a tray to its radius (4) → round three equal coins that touch one another, 3 turns (5)
- `rope-round-the-corner`: a square hut and a corner (2) → a hut 10 by 4 and a rope of 8, where one wall is longer than the rope (2) → the rope is as long as both walls together, so the last pieces meet behind the hut, hut 4 by 6, rope 10, 88 × π; a string wound off a square peg, how long the way of its end is (3) → tied in the middle of a wall; tied 2 m from a corner (4)
- `swept-by-turning`: a straight wiper arm with a blade on its outer part, a third of a turn (2) → a slanting blade; a bent wire (3) → a triangle turned about its corner by a sixth of a turn, the longest side 12 and the area 30, 105.36 (4) → a card turned about its corner; a stick of 20 cm that hangs on two equal threads goes once round, its middle the nearest point, and how long the threads are nobody tells: 314 (5)
- stories: a clock's works, a bicycle, a music box, a path of arches, a snail, a hoop and a lid, a dog on a long lead at a shed, a string on a peg, a wiper, a gate, a broom

## Examples
1. **Difficulty 1, `gears-share-teeth`.** "Gear A has 24 teeth and gear B has 16. Their teeth fit into each other. Gear A turns 6 times. How many times does gear B turn?"
   Picture: gears — a, 24 teeth, blue, "A", an arrow clockwise; b, 16 teeth, yellow, "B", to the right of a.
   Answer: 9 (A sends 24 × 6 = 144 teeth past the place where they touch, and B sends as many; 144 ÷ 16). Options: 4, 6, 9, 12, 144.
   Trap: 4 (turns-as-teeth: lets the gear with more teeth turn more often, 6 × 16 ÷ 24); 6 (turns-as-teeth: lets both turn equally often); 12 (judged-by-look: B looks half as large, so twice as often); 144 (stopped-early: gives the teeth that go past).
   Given: `{"ask": "turns", "of": "b"}` (gears), givens `{"gear": "a", "turns": 6}`; number options.
2. **Difficulty 2, `sizes-do-not-matter`.** "P and Q are 20 m apart. Mia walks from P to Q along one large half circle. She walks back along three smaller half circles of different sizes, which stand on the same line. The way round a whole circle is π × diameter, the way straight across it. Take π = 3.14. How many metres does Mia walk?"
   Picture: shade — a sheet, `rectangle` [24, 18]; P [2, 11], Q [22, 11], U [8, 11], V [18, 11] and the middles M [12, 11], [5, 11], [13, 11], [20, 11]; the line from P to Q, with no number: it would seem to be the width of the middle small one; one yellow region from P round M clockwise to Q and back to P over V and U by the three small half circles; letters P, Q.
   Solution picture: the same with the three pieces of the line marked 6, 10 and 4 m: one way to share the 20 m.
   Answer: 62.8 (the large half circle is 3.14 × 20 ÷ 2 = 31.4; the small ones stand on pieces that make 20 m together, so they are 31.4 together too). Options: 31.4, 62.8, 94.2, 125.6, 314.
   Trap: 31.4 (stopped-early: gives one way only); 94.2 (more-circles-longer: takes the three small ones to be twice as long as the large one); 125.6 (radius-for-diameter: takes 20 m for the radius); 314 (round-for-area: gives what a circle 20 m across covers).
   Given: `{"ask": "perimeter"}` (shade), givens `{"pi": 3.14, "known": [{"ask": "length", "of": ["P", "Q"], "is": 20}]}`; number options.
3. **Difficulty 3, `follow-the-centre`.** "A hoop lies on a table; its radius is in the picture. Inside it lies a round lid with a radius of 4 cm, and its edge touches the hoop. The lid rolls along the hoop from inside, without slipping, until it is back at its first place. How many full turns does the lid make about its own centre?"
   Picture: shade — a sheet, `square` 60, O its centre; a circle round O, radius 28, and one round P [30, 54], radius 4, a yellow region; the line from O to E [2, 30], 28 cm; 4 cm finds no room in the lid and stands in the statement alone.
   Solution picture: the same with the circle of radius 24 round O dashed, the way of the centre.
   Answer: 6 (the centre of the lid stays 28 − 4 = 24 cm from the centre of the hoop; its way is 2 × π × 24, the edge of the lid 2 × π × 4; 24 ÷ 4). Options: 1, 6, 7, 8, 12.
   Trap: 1 (judged-by-look: once round the hoop looks like one turn); 7 (centre-path-forgotten: compares the hoop's edge with the lid's, 28 ÷ 4); 8 (centre-path-forgotten: lets the centre go outside the hoop, 32 ÷ 4); 12 (radius-for-diameter: sets the whole width of the centre's way, 48, against the radius of the lid).
   Given: `{"ask": "rolls", "wheel": "P", "round": ["O"], "want": "turns"}` (shade), no givens; number options.
4. **Difficulty 4, `rope-round-the-corner`.** "The picture shows a shed from above. Grass grows all round it. A goat is tied to the middle of one long wall, outside, at the point G. Its rope is 10 m long. Take π = 3.14. How many square metres of grass can it reach?"
   Picture: shade — a sheet, `rectangle` [12, 10]; the white shed K [2, 8], L [10, 8], M [10, 2], N [2, 2] as a region, and G [6, 8]; lengths N–M 8 and M–L 6, unit m; letter G. Solution picture: a sheet [24, 20], every point 6 farther right; the grass green, from V [22, 8] round G clockwise to U [2, 8], round K to N, along the walls to K, L and M, round L to V.
   Answer: 213.52 (in front of the wall half a circle with radius 10, 50 × π; at each end of the wall the rope has 10 − 4 = 6 m left, a quarter of a circle with radius 6, 9 × π, and it just reaches the next corner; 50 + 9 + 9 = 68; 3.14 × 68). Options: 157, 185.26, 213.52, 270.04, 314.
   Trap: 157 (stopped-early: gives the half circle alone); 185.26 (stopped-early: goes round one corner only); 270.04 (judged-by-look: takes half a circle at each corner, not a quarter); 314 (rope-not-shorter: a whole circle with radius 10, as if no wall took any rope).
   Given: `{"ask": "rope-area", "round": ["K", "L", "M", "N"], "at": "G"}` (shade), givens `{"rope": 10, "pi": 3.14}`; `shaded` of green in the solution's scene gives the same; number options.
5. **Difficulty 5, `swept-by-turning`.** "A yellow card is a rectangle, 8 cm by 6 cm, and its diagonal is 10 cm. A pin holds it to the table at one corner. The card turns about the pin by 90°, without leaving the table. Take π = 3.14. What area does it pass over, its first and its last place included?"
   No picture. Hidden scene: shade — a sheet, `rectangle` [18, 12]; P [8, 11] the pin, Q [16, 11], R [16, 5], Y [2, 3], Z [2, 11]; one yellow region from P to Q, to R, round P anticlockwise to Y, to Z and back to P; the lines from P to Q 8 cm and from Q to R 6 cm. Solution picture: the same with the two diagonals P–R and P–Y.
   Answer: 126.5 (the farthest corner goes along a quarter of a circle with radius 10, and under it the card passes over 3.14 × 100 ÷ 4 = 78.5; outside this quarter lies half a card at the start and half a card at the end, one whole card, 48). Options: 78.5, 96, 98.24, 102.5, 126.5.
   Trap: 78.5 (stopped-early: gives the quarter circle alone); 96 (judged-by-look: counts the first and the last place of the card and nothing between them); 98.24 (judged-by-look: takes the long side, 8 cm, for the way to the farthest point); 102.5 (stopped-early: adds half a card once).
   Given: `{"ask": "shaded"}` (shade), givens `{"pi": 3.14}`; `{"ask": "swept", "shape": ["P", "Q", "R", "S"], "about": "P", "turn": 90}` gives the same from a scene of the card alone, S [8, 5]; number options.

## Mistakes
- turns-as-teeth: lets the gear with more teeth turn more often, or both equally often, or counts the gears in between.
- more-circles-longer: thinks that many small half circles are longer, or shorter, than one large one over the same line.
- centre-path-forgotten: shares the edge that the wheel rolls on by the wheel's own edge, and forgets that the centre goes another way.
- rope-not-shorter: keeps the whole rope after it has bent round a corner.
- radius-for-diameter: takes the way across for the way from the centre, or the other way round.
- round-for-area: takes the length of a round way for the grass inside it, or the other way round.
- stopped-early: gives the teeth that went past, one of two ways, one piece of the trace.
- judged-by-look: says twice, half or once from the drawing, or takes a side for the farthest point.

## Ways
- follow-the-centre: draws the way of the wheel's centre and asks how many times the wheel's edge goes into it. The topic's own way.
- draw: draws the rope at each corner, or the thing at the start, half way and at the end.
- regroup: takes out what all the round ways share and adds the straight ones.
- turn-it-over: counts the teeth that go past in all, and shares them by the teeth of each gear.
- add-a-line: joins the point of the turn with the nearest and the farthest point.
- cut-and-move: carries the piece at the end of the turn into the gap at its beginning.

## How to explain
Ask what really goes past, or what really moves. Two gears that touch give each other tooth for tooth, so count teeth first and turns later. When a coin rolls, put your finger on its centre and not on its edge. How long is that way? When a rope comes to a corner, a new circle begins there; how much rope is still free? When something turns about a point, look for its nearest and its farthest point, and do not mind its form. And when many arcs stand on one line, what do they all share?

## Pictures
- gears: two or three in a row, each with a letter and a colour, teeth from 8 to 36, every tooth drawn, on a phone some 70 in all. The words say the teeth; where they are asked, there is no picture. An arrow shows the way the first one turns. Two gears on one axle cannot be drawn: that task is told in words.
- shade: half circles on a line, circles that touch, a shed, each on a sheet one or two units wider than the figure. A scene holds at least one region: a shed is a white one, a coin a coloured one, and a stick or a wire, which are lines, gets its pin as a small red circle round the point of the turn. On a phone at most three lengths, and two or three letters. 16 points, 10 curves and 10 regions are the most. A length is written as it is drawn, or "?", never as a letter.
- 17 to 22 of the 30 tasks show a picture: four of each type, three of `follow-the-centre`.
- Left out of the statement's picture, drawn in the solution's: the way of the centre, the edge of the grass, the places where the rope bends, the quarter circles, the nearest and the farthest point, the piece that is moved.

## Questions
- `turns` (gears): how many turns the gear `of` makes, {number}. Givens with a scene: `gear`, the one that is turned, and `turns`, 1 to 10 000. With no scene, and no `of`: `train`, 2 to 6 entries, each a number of teeth from 4 to 200 or a pair, [the gear pushed, the next one on its axle], and `turns` of the first; the answer is the last one's. Refused where no teeth join the two, the train locks or the answer is not whole. `train` [12, [36, 10], 40], 12 turns: 1.
- `teeth` (gears): the teeth of the first or the last gear, "?" in givens `train`, where the first makes `turns` and the last `makes`; no scene. {number}, 4 to 200. [18, "?"], 10 turns make 12: 15.
- `back-together` (gears): after how many turns of the first gear all stand as at the start; a scene with no givens, or `train`. {number}. 24 and 18 teeth: 3.
- `perimeter` (shade): the way round a region, for closed ways of half circles. {number}, with `pi`.
- `path-length` (shade): how long a way is that does not close, or that crosses itself. Member `path`, as a region's: ["P", {"arc": "M", "to": "Q", "way": "clockwise"}, …], 2 to 12 points; it need not be drawn. {number}. A string of 40 that unwinds from a square peg of side 10, by quarter circles of 40, 30, 20 and 10: 157.
- `known` (shade), a given: 1 to 4 facts told in words, each a question of `length`, `perimeter`, `path-length`, `rolls`, `area` or `shaded` with its members and `is`. Every question here but `rolls` for turns needs a size: a length in the picture, or a fact of a length or an area. A number of turns fixes none. The large way known 45: the loop is 90. Half circles on the sides of a triangle whose `perimeter` is known 30: 47.1.
- `rolls` (shade): a circle rolls once round something without slipping. Members: `wheel`, the centre of a circle that is drawn; `round`, a list: the centre of one circle, those of 2 to 4 circles, rolled along from outside, or 3 to 6 corners of a polygon; `want`, "turns", full turns about its own centre, or "way", how long the way of the centre is, with `pi` where π is in it. Inside a polygon only four right angles are taken. {number}; turns that are not whole are a {text}, "8/3". Refused where the wheel does not touch what it rolls on. Turns along straight sides need `pi`, and seldom come out: give `sides` instead, with no scene, 3 to 6 whole numbers, how often the wheel's edge goes into each side. Radius 2 outside 10: 6; a square of 20 inside, radius 3, `want` "way": 56; three equal coins that touch: 3; `sides` [1, 1, 1]: 4.
- `rope-area` (shade): what a rope tied outside a shed reaches. Members `round`, the 3 to 6 corners of a shape with no corner bent in, `at`, a named point on its edge, a corner by its own name. Givens `rope` and `pi`. {number}. Refused where the rope is longer than half the way round the shape, or a corner it bends round turns by no whole step of 30° or 45°. The scene shows the shed alone. A shed 4 by 6, a corner, rope 10: 276.32.
- `swept` (shade): what a shape passes over as it turns about a point, its first and last place included. Members `shape`, 2 to 6 corners in order, two for a stick; `about`, a named point; `turn`, whole steps of 30° or 45° up to 360. {number}, with `pi`. Three corners are a filled triangle, so a bent wire is asked as the stick from its nearest to its farthest point; the writer sees to it that no part is nearer or farther. Before a full turn it is refused where a circle about the point meets the shape in two pieces, or where the shape comes back on its own first place. A slanting stick from 10 to 30, 90°: 628.
- `shaded` (shade): the grass or the trace drawn as regions of one `color`, where no picture is shown. {number}, with `pi`.
- `length` (shade): the radius marked "?"; `known` holds the coin's radius, as a `length`, and the turns, as `rolls`. {number}. 2 and 7 turns outside: 12.
- What no solver proves: that the sizes of small half circles do not matter.

## Not allowed
- which way a gear turns, asked alone: a lower grade asks it; a ring of gears that locks;
- two wheels on one axle before difficulty 4; the words "gear ratio", "revolutions", "annulus";
- a wheel that slips, or its turns without the words "about its own centre";
- a rope so long that two pieces of its trace lie over one another behind the shed;
- an animal that is hungry or pulls at its rope;
- the formula π × diameter told after difficulty 2, the rule of the teeth after 1; 3.14 multiplied twice in one solution, or by a decimal or a number of three digits other than whole hundreds;
- runners who meet on a track: chases; petals and moons: circles;
- a picture in which the way of the centre or the trace is drawn already.
