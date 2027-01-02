---
id: angles
title: Angle hunt
prerequisites: []
types: [outer-angle, full-turn-outside, half-of-the-sum, angle-under-a-letter, sum-of-grid-angles]
kinds: [angles]
picture: 55
solver: [angles, enumerate]
questions: [angle, letter, sum, first-shared, most-count]
read_off: []
answer: number
---

## Idea
No angle here is measured. It is worked out from its neighbours: across a line, round a point, in a triangle, and at the foot of two equal sides. The topic is new in grade 6; from grade 5 the child brings only
that a straight line is 180°, a full turn 360°, the angles of a triangle 180° together, and that two equal sides stand on two equal angles. The steps are about which angles to put together.

`outer-angle`: make one side of a triangle longer. The angle outside is as large as the two far angles inside, together: 180° less the third angle is both. Inside 50° and 60° make 110° outside, and nobody needs the
third one. The outer angle of one triangle is an inner one of the next, so one walks through a figure from triangle to triangle. The sign of the step: a line goes on past a corner. In `full-turn-outside` one walks round
the whole shape; here one goes through it.

`full-turn-outside`: walk once round a shape and turn at each corner. Back at the start you look the way you looked at first, so all the turns make one full turn, 360°, however many corners there are. Equal turns of 40° make 9 corners. A corner
of less than 90° is a turn of more than 90°, and four such turns are too many, if the way bends to one side only. A walk that draws a star may turn round twice. The sign: many corners, or a number of corners that is asked. A shape of three or four corners is no task of the type: there the inner angles are quicker.

`half-of-the-sum`: two angles cannot be found, and need not be. Their sum is known, so the sum of their halves is known too. Two angles of 130° together have halves of 65° together, whatever each of them is. The sign: two
corners are halved, or cut in three, and only the third corner is told. Where each angle can be found alone, it is no task of the type.

`angle-under-a-letter`: call one angle x, carry it through equal sides and outer angles, and close a triangle: x + 2x + 2x = 180° gives 36°. The sign: one cannot begin with any number, since each angle hangs on another one. In
`zigzag-of-equal-sticks`, of the topic isosceles, the angles grow in a row, x, 2x, 3x, and no sum has to be closed; here the letter comes back to a triangle, and the sum gives it.

`sum-of-grid-angles`: on squared paper no single angle has a number one can name, but two of them carried to one point fill half a right angle. One ray goes 2 right and 1 up, the other 3 right and 1 down: the way from the second point to the
point 2 right and 1 up is 1 left and 2 up, as long as the first ray and at a right angle to it. Two equal sides and a right angle make 45°. The sign: squared paper, and a sum is asked.

## The learner can
- find the angle outside a triangle from the two far angles inside, and go on into the next triangle;
- find the angle at the notch of a shape from its three tips;
- add up the turns of a walk round a shape, and find the missing one;
- find how many corners a path with equal bends has, and how many narrow corners a shape can have;
- use the sum of two unknown angles, and the sum of their halves or thirds;
- go back from the angle between two halving lines to the third corner;
- name an angle by a letter, carry it through equal sides and close the sum;
- carry an angle along the squares to another point, and see half a square.

## Harder
- `outer-angle`: two triangles side by side, an angle outside the second told (1) → the notch of an arrowhead from its three tips (2) → a point on a side and a second one on the line to it (2) → two triangles that cross; the five tips of a star together (3) →
  three triangles in a fan, and the first angle asked from the last (4)
- `full-turn-outside`: a pond with five bends, drawn with its turns, one of them missing (1) → equal bends, told by the inner angle; a robot that turns by 144° and draws a star (2) → how many corners of less than 90° a path that always bends to the same side can have (3) → how many corners of less than 120° such a path of twelve corners
  can have; a walk with one bend to the other side (4)
- `half-of-the-sum`: two angles on a line, each halved (1) → two corners of a triangle halved, the third told (2) → a shape of four corners; back from the angle between the halving lines to the third corner (3) → corners cut in three, the lines near the side (4) → halves inside at one corner, outside at the other (5)
- `angle-under-a-letter`: the angles of a triangle are x, 2x and 3x (1) → one is 20° larger than another, which is twice the third (2) → a line inside with two pairs of equal sides; a point inside a square as far from a corner as the side is long (3) → one angle told that is no angle of the large triangle (4) → two lines inside, no angle told (5)
- `sum-of-grid-angles`: 1 in 2 and 1 in 3; 1 in 6 and 5 in 7 (2) → 2 in 5 and 3 in 7, at two corners of a drawing; rays that rise 2 and 3 for each 1, so 135° together (3) → 1 in 3 taken twice and 1 in 7 (4) → four angles that must be paired (5)
- stories: a path round a lake, a robot that draws, a kite with its sticks, a folding ruler, the beams of two lamps, the roof of a tent, hands of a fan, a paper arrow, a ship that changes its way, lines on squared paper

## Examples
1. **Difficulty 1, `outer-angle`.** "In the picture B, C, D and F lie on one straight line. Point E lies on the side AC. How many degrees has the angle marked with a question mark?"
   Picture: angles — points A [6.12, 0.5], B [0.5, 4.89], C [5.5, 4.89], D [7.9, 4.89], F [10.9, 4.89], E [5.85, 2.36]; lines B–C–D–F, B–A, A–E–C, E–D; ABC 38°, BAC 44°, EDF 129°, CED "?".
   Solution picture: the same with ACD 82°.
   Answer: 47 (the angle ACD is outside the triangle ABC, so it is 38° + 44° = 82°; the angle EDF is outside the triangle CDE, so it is 82° and the one asked together; 129 − 82). Options: 47, 51, 82, 85, 98.
   Trap: 51 (outer-for-inner: gives the angle beside the 129°); 82 (stopped-early: gives the angle outside the first triangle); 85 (missed-case: takes only the 44° from 129° and leaves out the angle at B); 98 (outer-for-inner: gives the angle ACB, inside the first triangle).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
2. **Difficulty 2, `full-turn-outside`.** "A path round a lake is made of straight pieces. It always bends to the left, and the angle between two neighbouring pieces is always 168°. Nina walks round once, back to where she began. How many
   pieces has the path?"
   No picture and no scene. Solution picture: angles — points A [0, 3], B [5, 3], C [9.4, 1.5], D [9, 3]; lines A–B–D, B–C; ABC 168°, and DBC 12° beside it, on the first piece made longer.
   Answer: 30 (at each bend Nina turns by 180° − 168° = 12°; once round she makes one full turn; 360 ÷ 12). Options: 12, 15, 29, 30, 60.
   Trap: 12 (stopped-early: gives the turn at one bend); 15 (wrong-angle-sum: takes half a turn for once round); 29 (missed-case: leaves out the bend at the place where she began); 60 (wrong-angle-sum: takes two full turns).
   Given: `{"ask": "first-shared", "want": "one", "of": 1}` (enumerate), givens `{"numbers": [12, 360]}`; number options.
3. **Difficulty 3, `half-of-the-sum`.** "In the shape ABCD the line AP cuts the angle at A into two equal parts. The line BP does the same with the angle at B. How many degrees has the angle APB?"
   Picture: angles — points A [0, 7.99], B [10, 7.99], C [10.45, 3.68], D [2.91, 0], P [6.13, 3.69]; the shape A, B, C, D; lines A–P, B–P; BCD 110°, ADC 84°, two equal marks of 2 arcs at A, two of 3 arcs at B, APB "?".
   Solution picture: the same.
   Answer: 97 (the four angles are 360° together, so those at A and B are 360 − 110 − 84 = 166; neither is known, but their halves are 83 together; 180 − 83). Options: 14, 83, 90, 97, 166.
   Trap: 14 (stopped-early: takes the whole angles from 180°, not their halves); 83 (outer-for-inner: gives the two halves together, which is the angle beside the one asked); 90 (judged-by-look: it looks like a right angle); 166 (stopped-early: gives the angles at A and B together).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
4. **Difficulty 4, `angle-under-a-letter`.** "Sides with the same number of small strokes are equally long. Point D lies on the side BC of the triangle ABC. How many degrees has the angle at C?"
   Picture: angles — points A [0.69, 0.06], B [0, 4], C [11.52, 4], D [4, 4]; lines B–D–C, A–B, A–C, A–D; equal AC and BC, and AB and BD; DAC 30°, ACB "?". Solution picture: the same with the letter x at C and x+30° at D and at A.
   Answer: 20 (call the angle at C x; the angle ADB is outside the triangle ADC, so it is x + 30; AB = BD, so the angle BAD is x + 30 too, and the whole angle at A is x + 60; AC = BC, so the angle at B is x + 60; together 3x + 120 = 180). Options: 20, 30, 40, 50, 80.
   Trap: 30 (judged-by-look: takes AD and DC for equal); 40 (top-for-foot: in the triangle ABD takes the angles at B and D for the equal ones); 50 (stopped-early: gives the angle ADB); 80 (stopped-early: gives the angle at B).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
5. **Difficulty 5, `sum-of-grid-angles`.** "Noor draws four angles on squared paper. One side of each runs along a line of the paper to the right, the other side goes up. In the first angle it rises 1 square for every 2 squares to the right. In the
   second it rises 1 for every 3, and in the third 1 for every 4. In the fourth it rises 3 for every 5. How many degrees are the four angles together?"
   No picture. Hidden scene: angles with `grid` — four corners, O1 [0, 2], O2 [4, 2], O3 [0, 7] and O4 [6, 7], from each a line 2, 3, 4 and 5 squares to the right, and a line to the point 1, 1, 1 and 3 squares above its end, A1 and B1 for the first; four marks A1–O1–B1 to A4–O4–B4, with no label.
   Solution picture: angles with `grid` — O [0, 1] with lines to A [3, 1], B [2, 0] and C [3, 2], and K [5, 4] with lines to L [9, 4], M [10, 1] and N [9, 5]: the first angle above its line and the second under it, the fourth above and the third under it; the third sides B–C and M–N, right angles at B and N, equal OB and BC, and KN and NM.
   Answer: 90 (the first and the second carried to one point make 45°; so do the third and the fourth: from 4 right and 1 down to 5 right and 3 up it is 1 right and 4 up, as long as the third ray and at a right angle to it; 45 + 45). Options: 45, 75, 80, 90, 135.
   Trap: 45 (stopped-early: gives one pair); 75 (judged-by-look: adds four angles guessed from a drawing); 80 (judged-by-look: the same with others); 135 (wrong-angle-sum: takes the right angle of one half square for the angle at the point, 90 + 45).
   Given: `{"ask": "sum"}` (angles with `grid`), no givens; number options.

## Mistakes
- outer-for-inner: gives the angle beside the one asked, on the other side of a line; takes the inner angle of a corner for the turn.
- wrong-angle-sum: takes half a turn for a walk round a shape, a triangle's 180° for four corners, or a full turn for a straight line.
- top-for-foot: takes the angle between two equal sides for one of the equal angles.
- stopped-early: gives the sum of two corners, the turn at one bend or an angle found on the way.
- missed-case: leaves an angle or a bend out of the sum.
- wrong-operation: takes two far angles from each other where the outer one is their sum, or doubles where it halves.
- judged-by-look: reads the angle off the drawing: it looks straight, right or equal.

## Ways
- angle-by-angle: writes each angle found into the picture and goes on to its neighbour. The topic's own way.
- walk-round: walks round the shape with a finger, writes the turn at each corner, and makes them one full turn.
- name-it: calls one angle x and writes every other angle through it until a triangle closes.
- say-it-two-ways: writes the same angle as an outer one of two triangles, or the same sum with and without the parts.
- add-a-line: makes a side longer, or joins two points of the squares, so that a triangle appears.
- cut-and-move: carries an angle along the squares to the corner of another one.

## How to explain
Do not hunt for every angle. Ask which one you need, and in which triangle it lives. Does a line go on past a corner there? Then the angle outside is the two far ones together. Are there many corners? Walk round and add your turns: one
full turn, always. If two angles will not be found, perhaps only their sum is needed. Halve the sum. If you have nothing to begin with, call one angle x and go on as if you knew it. On squared paper carry the angles to one point and look for
half a square. The drawing helps you to see, but it proves nothing.

## Pictures
- angles: a figure of straight lines through lettered points with sizes, arcs, strokes for equal sides and one "?". On a phone three to six letters beside the "?", at most six lines and seven marks; a walk round five corners may have ten letters. The kind takes 20 points, 12 lines, 12 marks and three groups of equal sides; a label has seven
  characters at most, "x+20°" among them. It draws an angle within 10° of its size, so the picture never decides, and points stand apart: an angle of less than 15° cannot be marked, on squared paper one of less than 7°.
- 14 to 19 of the 30 tasks show a picture: nearly all of `outer-angle` and `angle-under-a-letter`, half of `half-of-the-sum` and of `sum-of-grid-angles`, one or two of `full-turn-outside`, where the turns stand outside on sides made longer.
- No picture shows the outer angle as the sum, a letter x that the child is to choose, two grid angles at one point, or the third side of the half square. All of these are the solution's.
- On squared paper the kind takes 16 squares across and 12 down; for a phone at most 14 and 8, so that they can be counted. The paper begins at 0, 0 and ends at the farthest point, or a square past it in a direction in which no point stands at 0: let the figure begin at the edge.
- A point with a small letter as its name is not lettered in the picture: so stands the end of a line that no mark names. The three points of a mark are lettered, so the end of a side made longer has a capital where the turn beside it is marked.

## Questions
- `angle` (angles): the size of the angle marked "?", or of `at`, three lettered points with the corner in the middle; for `outer-angle`, `half-of-the-sum`, `angle-under-a-letter` and the drawn walk of `full-turn-outside`. Reads every line, shape, mark, equal and parallel side; no givens; {number}. Not proved where the marks leave it open. A "?"
  in a scene must be settled, and its answer is below 180°; `at` goes with a scene that has no "?", which would stay unread. The letters of a solution's picture must be settled too: keep the size that settles them.
- `letter` (angles): the size of the letter `of` of the labels, as "x"; for difficulties 1 and 2 of `angle-under-a-letter`, where the picture has the letter. {number}.
- `sum` (angles): the marks with arcs and no label together, two or more, with `arcs` only those with so many; for the five tips of a star and for `sum-of-grid-angles`. {number}.
- `first-shared` (enumerate), `want` "one", `of` 1: how many equal turns make whole turns; givens `numbers`, the turn and 360. 12 and 360 give 30; 144 and 360 give 5, the star. Reads no scene. The writer takes the inner angle from 180° himself; the solver does not prove that.
- `most-count` (enumerate): the most corners of less than 90°: givens `sum` 360 and `from` 91, the least whole turn of such a corner, give 3; for less than 120°, `from` 61 gives 5. Reads no scene. It counts different whole numbers, so it serves these two bounds and no narrower turn: under 150° it gives 10 where 11 is right. The statement says that the path
  always bends to the same side; that such a path exists, the solution says in words.
- `angle` and `sum` on squared paper, the member `grid`: `true`, a square a unit. Every point stands at whole coordinates, and the angles follow from the points, so no mark has a size. A label but "?", `parallel`, `lengths`, `arcs` above 1 and a regular shape but a square are refused beside it; `right`, `equal`, one arc and "?" stand, and are held to the points exactly. The arc
  of a narrow angle stands farther out: 1 in 4, 1 in 5 and 1 in 7 are 14°, 11° and 8°. The answer is worked in whole numbers and given where it is a whole multiple of 45°, {number}; else the question is refused, for it has no name a child can find. A lettered point on no line is a fact nobody reads, and the task is refused. The rays 2 right and 1 up, 3 right and 1 up: 45. Example 5: 90.
  The rays 1 right and 2 up, 1 right and 3 up: 135. The words say the ends of each marked angle by their steps from its corner, and every other point by its squares from the left and from the top edge of the paper.
- What no solver proves: that the path bends one way only, and that the half square lies on the squares.

## Not allowed
- a name for the sum of the inner angles by a formula, "interior", "bisector", "exterior", "congruent"; say "the line that cuts the angle into two equal parts";
- equal sides that one finds from equal angles, zigzags of sticks and regular shapes side by side: isosceles; an area or a length: right-triangle and area;
- an angle of a clock's hands: chases; a turn that carries a figure onto itself: symmetry;
- two parallel lines with more than one bend between them;
- a task whose every angle can be found one after another, where the type is the half of a sum or the letter;
- an angle that is no whole number of degrees; a drawing that shows a narrow corner as a wide one;
- a picture on squared paper, or a slope in words, whose sum is not 45°, 90° or 135°.
