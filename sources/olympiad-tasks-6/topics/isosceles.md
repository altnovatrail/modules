---
id: isosceles
title: Equal sides, equal angles
prerequisites: [angles]
types: [equal-angles-equal-sides, zigzag-of-equal-sticks, equal-distances-right-angle, regular-neighbours, extend-to-a-triangle]
kinds: [angles]
picture: 65
solver: angles
questions: [angle, length, perimeter, sticks]
read_off: []
answer: number
---

## Idea
Two equal sides of a triangle stand on two equal angles, and two equal angles have two equal sides across from them. So "equal" travels: from a side to an angle, on to another triangle, and back to a side, until it comes to what
is asked. The topic is new in grade 6. The child brings the angles of a triangle, of a line and outside a triangle from the topic angles.

`equal-angles-equal-sides`: nobody says that a triangle has two equal sides; one finds two equal angles in it, and a length moves to a new place. A line cuts the angle at A of a shape with two pairs of parallel sides in half and ends on the far side at E. The angle at E is
equal to the other half, so AB = BE: 7 here is 7 there. The sign: angles are told, or a line halves an angle beside parallel lines, and a length is asked. In `angle-under-a-letter`, of the topic angles, one goes the other way, from sides to angles.

`zigzag-of-equal-sticks`: equal sticks go to and fro between two lines that meet at x degrees. Each new stick closes a triangle with two equal sides, and the angle outside it is the one before and x again. So they grow by the same step: x, 2x, 3x, 4x. With
x = 15° the angles are 15°, 30°, 45°. An angle at the foot of two equal sides is below 90°, so the zigzag must end. The sign: a row of equal lengths inside one angle. Where no row grows and a sum has to be closed, it is `angle-under-a-letter`.

`equal-distances-right-angle`: a point in the middle of a side is as far from the third corner as from the two ends. Then the angle across from this side is a right angle; and the other way round, in a right triangle the middle of the longest side is equally far from all three corners. Two
triangles with equal sides show it: the angle at the top is the sum of the two at the foot, so half of 180°. The sign: a middle and a right angle, or three equal distances. Where the length goes to the other diagonal of a rectangle, it is `other-diagonal`, of the topic
right-triangle; where an angle of 30° halves a side, it is that topic's too.

`regular-neighbours`: two regular shapes share a side, so all their sides are equal, and between them hides a triangle with two equal sides that nobody named. Its angle at the top comes from the corners of the shapes: a square and a triangle with equal sides, 90° + 60° = 150°, so 15° at each foot.
The sign: regular shapes side by side or one in the other, and a line drawn across both. Here the sides are equal from the start; in `equal-angles-equal-sides` that is what one finds.

`extend-to-a-triangle`: make the sides longer until they meet. Where the corners are 120° or 60°, triangles with three equal sides stand outside, and the lengths add up on the sides of one large triangle. A shape with six equal corners and sides 2, 3, 4 in a row lies in a triangle of side
2 + 3 + 4 = 9. The sign: all corners equal, or 120°, and nothing to do inside. Where the shape is cut into small triangles from inside, it is a task of the topic area-ratios.

## The learner can
- see two equal angles in a triangle and move a length across it;
- use a line that halves an angle beside parallel lines;
- find the angles of a zigzag of equal sticks, and the first angle from the last one;
- say how many sticks fit, and why the zigzag ends;
- know a right angle by three equal distances, without measuring;
- find the distance from the middle of the longest side to the right angle;
- find a hidden triangle with two equal sides between two regular shapes;
- make sides longer until they meet, and add lengths on the large triangle.

## Harder
- `equal-angles-equal-sides`: two lines at 45° in a rectangle (1) → a triangle with two angles told, and a line inside that leaves two more equal; a halving line in a shape with two pairs of parallel sides (2) → two halving lines that cross before they come to the far side; a line through the meeting point of two
  halving lines, parallel to the third side (3) → one angle twice another, and a length put together from two (4)
- `zigzag-of-equal-sticks`: three sticks, the first angle told (1) → back from the last angle; the last stick stands at right angles to the side (2) → the most sticks (3) → the whole degrees of the first angle with which just six fit; a zigzag that ends in the corner of a large triangle with two equal sides (4)
- `equal-distances-right-angle`: a middle equally far from three corners, and no number (1) → the middle of a sliding ladder (2) → the right angle is split in two unequal parts; two triangles on the same long side, whose other sides are made longer until they meet (3) → the feet of two heights and the middle of the
  third side (4) → a middle equally far from the corners, two sides laid off along the longest one, and the angle between the lines to their ends (5)
- `regular-neighbours`: a square with an equal-sided triangle outside (1) → a square beside a shape with five corners (2) → the triangle inside the square; three shapes round one corner, and a line across the gap they leave (3) → two hidden triangles, and the rest of a full turn (4) → two hidden triangles of different shapes, and the angle where their sides cross (5)
- `extend-to-a-triangle`: an equal-sided triangle that lost one corner, two sides told and the long one asked; the tip of a star from a regular shape (2) → four sides of six told; five corners, one of 60° and four of 120°, with three sides told (3) → the large triangle and two of its lost corners told (4) → three sides and the way round told (5)
- stories: a garden with paths, a folding ruler, sticks between two rails, a ladder that slides, a tent pole, a tiled floor, a kite, a paper star, a park with six corners, a sheet with cut corners

## Examples
1. **Difficulty 1, `equal-angles-equal-sides`.** "ABCD is a garden in the form of a rectangle. Two straight paths begin at the corners A and D and end on the other long side. How many metres is it from E to F?"
   Picture: angles — points A [1, 5], B [1, 1], C [12, 1], D [12, 5], E [5, 1], F [8, 1]; the shape A, B, C, D; lines A–E, D–F; right angles at B and C; EAD 45°, ADF 45°; parallel AD and BC; `lengths` AB "4 m", AD "11 m", EF "?".
   Solution picture: the same with BE and FC "4 m" too.
   Answer: 3 (the angle BAE is 90° − 45° = 45°, so the angle AEB is 45° too; two equal angles, so BE = AB = 4; in the same way FC = 4; 11 − 4 − 4). Options: 3, 4, 5, 7, 8.
   Trap: 4 (stopped-early: gives BE); 5 (judged-by-look: takes E and F for nearer to the corners than they are); 7 (missed-case: takes off one of the two pieces only); 8 (stopped-early: gives the two pieces together).
   Given: `{"ask": "length"}` (angles with `lengths`), no givens; number options.
2. **Difficulty 2, `zigzag-of-equal-sticks`.** "Two rails meet at the point A. Four sticks of the same length lie between them in a zigzag, and the first one lies on a rail. How many degrees has the angle between the rails?"
   Picture: angles — points A [0, 2.95], B [3, 2.95], C [5.3, 1.03], D [7.6, 2.95], E [8.12, 0], F [10.6, 2.95]; lines A–B–D–F, A–C–E, B–C, C–D, D–E; equal AB, BC, CD, DE; EDF 80°, BAC "?". Solution picture: the same with BAC x, CBD 2x and DCE 3x; the 80° stays, for it settles x.
   Answer: 20 (call it x; ACB is x as well; CBD outside the first triangle is 2x, and so is CDB; DCE is x + 2x = 3x, and so is DEC; EDF is x + 3x = 4x = 80). Options: 10, 16, 20, 40, 60.
   Trap: 10 (wrong-rule: lets the angle double each time, x, 2x, 4x, 8x); 16 (wrong-rule: goes one step too far, to 5x); 40 (stopped-early: gives the angle 2x); 60 (stopped-early: gives the angle 3x).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
3. **Difficulty 3, `equal-distances-right-angle`.** "The point M on the side AB is equally far from all three corners of the triangle. The letter x stands for the same number in both places. How many degrees has the angle at B?"
   Picture: angles — points A [0, 4.7], M [5, 4.7], B [10, 4.7], C [6.71, 0]; lines A–M–B, A–C, B–C, M–C; equal AM, MB, MC; ACM "x", MCB "x+20°", ABC "?". Solution picture: the same with a right angle ACB, ACM 35° and MCB 55° in place of the letters.
   Answer: 55 (three equal distances, so the angle at C is a right angle; its parts are 90° together and 20° apart, so 35° and 55°; MB = MC, so the angle at B is equal to the part beside it). Options: 35, 45, 55, 70, 100.
   Trap: 35 (stopped-early: gives the smaller part, which is the angle at A); 45 (judged-by-look: takes the two parts of the right angle for equal); 70 (top-for-foot: gives the angle CMB, between the equal sides); 100 (wrong-angle-sum: takes 180° for the two parts together).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
4. **Difficulty 4, `regular-neighbours`.** "ABCDE is a regular shape: its five sides are equal, and so are its five angles of 108°. The three sides of the triangle ABP inside it are equal too. How many degrees has the angle CPE?"
   Picture: angles — points A [3, 11], B [9, 11]; a regular shape of 5 on B–A with the names E, D, C; a regular shape of 3 on B–A with the name P; lines C–P, E–P; CPE "?". Solution picture: the same with CBP 48° and BPC 66°.
   Answer: 168 (BP = AB = BC, so the triangle PBC has two equal sides; its angle at B is 108° − 60° = 48°, so the one at P is 66°; the same on the other side; round P there are 360 − 60 − 66 − 66). Options: 66, 114, 132, 168, 180.
   Trap: 66 (stopped-early: gives the angle BPC); 132 (stopped-early: gives the two angles of 66° together); 114 (outer-for-inner: gives the angle beside BPC, on the other side of the line CP); 180 (judged-by-look: C, P and E look like one straight line).
   Given: `{"ask": "angle"}` (angles), no givens; number options.
5. **Difficulty 5, `extend-to-a-triangle`.** "A park has six straight sides, and all its six angles are equal. Once round it is 38 m. Three sides one after another are 4 m, 9 m and 5 m long. How many metres long is the side across from the one of 9 m?"
   No picture. Hidden scene: angles — points A [1.75, 0], B [3.75, 0], C [6, 3.9], D [4.75, 6.06], E [1.75, 6.06], F [0, 3.03]; the shape A to F; its six angles marked with 2 arcs; `lengths` AB "4 m", BC "9 m", CD "5 m", EF "?".
   Solution picture: angles — the large triangle K [9, 0], L [18, 15.59], M [0, 15.59], and in it the yellow shape A [7, 3.46], B [11, 3.46], C [15.5, 11.26], D [13, 15.59], E [7, 15.59], F [3.5, 9.53]; lines K–A–F–M, K–B–C–L, M–E–D–L; `lengths` KB "4 m", BC "9 m", CL "5 m", EF "?".
   Answer: 7 (each angle is 120°; every other side made longer gives a triangle with three equal sides of 4 + 9 + 5 = 18 m; its corners are small triangles on the sides of 4 m, of 5 m and the one asked; the three large sides, 54 m, are the way round and each of these three once more; 54 − 38 = 16, and 16 − 4 − 5).
   Options: 7, 9, 11, 16, 18.
   Trap: 9 (judged-by-look: takes sides across from each other for equal); 11 (judged-by-look: the same for the sides of 4 m and 5 m, and gives what is left of 38); 16 (stopped-early: gives the three corner sides together); 18 (stopped-early: gives the side of the large triangle).
   Given: `{"ask": "length"}` (angles with `lengths`), givens `{"perimeter": 38}`; number options.

## Mistakes
- stopped-early: gives an angle of the row, one corner side or one hidden triangle, a step before the end.
- judged-by-look: takes sides or angles for equal, or three points for one line, because they look so.
- top-for-foot: takes the angle between the two equal sides for one of the equal ones.
- wrong-rule: lets the angles of a zigzag double, or counts a step too many or too few.
- wrong-angle-sum: takes a wrong whole: 180° for the parts of a right angle or for a shape with more than three corners.
- outer-for-inner: takes the angle beside the one asked, on the other side of a line.
- missed-case: leaves out the second path, the second hidden triangle or a side of the way round.

## Ways
- angle-by-angle: writes each angle found into the picture and goes on, across a line, in a triangle, at the foot of two equal sides. The topic's own way.
- name-it: calls the first angle x and writes the whole row through it.
- add-a-line: joins the middle to the corner, or makes sides longer until they meet.
- look-for-pattern: sees that the angles of the zigzag grow by the same step, and goes on with it.
- walk-round: uses the turns of a regular shape to find its corner.

## How to explain
Mark what is equal before you count anything. Two equal sides: put the same mark into the two angles that stand on them, never into the one between them. Two equal angles: put the same stroke on the sides across from them, and a length may jump over. Then look at the
next triangle and do it again. Do regular shapes touch? All their sides are one length, so look for a triangle that lies across two of them. Is there a middle and a right angle? Join them. And if nothing can be done inside, go outside: make the sides longer until they meet.

## Pictures
- angles: a figure with strokes for equal sides, arcs for equal angles, sizes and one "?"; with `lengths` also a few lengths beside their sides. On a phone at most seven letters, eight lines, seven marks and four lengths. The kind takes 20 points, 12 lines, 12 marks, and three groups of equal sides with two to six sides in each; a zigzag has six sticks at the
  most. The label of an angle has seven characters at the most.
- 17 to 22 of the 30 tasks show a picture. `regular-neighbours` and most of `zigzag-of-equal-sticks` need one; a ladder, a park with six corners and "how many sticks fit" are told in words.
- The picture shows equal sides only where the statement tells them. Where the child is to find them, in `equal-angles-equal-sides`, in `regular-neighbours` and at the middle of a right triangle, it has no strokes, and the statement does not say "two equal sides".
- No picture shows sides made longer, the row x, 2x, 3x or the hidden triangle in a colour. These are the solution's.
- The figure is drawn to size: an angle within 10° and, with `lengths`, each length within a tenth of one measure. A length stands beside its segment; one with points between its ends gets a line of its own from end to end, so a whole side and its parts are told apart. A rectangle is a shape with two right angles and one pair of parallel sides: a third right angle crowds the 45° beside it.

## Questions
- `angle` (angles): the size of the angle marked "?" or of `at`, three lettered points; for `zigzag-of-equal-sticks`, `equal-distances-right-angle`, `regular-neighbours` and the tips of stars. It knows the equal angles at the foot of ticked sides and of the sides of regular shapes, 3, 4, 5, 6, 8, 9, 10 or 12 corners, that share a side. No givens; {number}, below 180. Not proved where the marks
  leave it open. `at` goes with a scene that has no "?". With AM, MB, MC ticked, AC and AE, BC and BD ticked, the angle DCE is 45, and no number is told. Where the angles alone leave it open, it also knows that two equal angles have equal sides across, and that the middle of the longest side of a right triangle is as far from the right angle as from the ends, so a picture need not
  give these away by strokes: heights AD and BE, M the middle of AB by ticks, the angle at C 65°, and the angle DME is 50. A scene with `lengths` that `angle` does not need is refused, for they stay unread.
- The member `lengths`, for `length` and `perimeter`: one to eight entries `{"of": ["A", "B"], "label": "4 m"}`, the two lettered points on one drawn line; a label is a whole number of 1 to 1000, all with the same unit — mm, cm, dm, m, km — or all with none, or "?", once at the most, in the place of a "?" on an angle. Labels that contradict one another or the marks are refused. None stands on squared paper.
- `length` (angles): how long the segment marked "?" is, or `of`, two lettered points on one drawn line. Givens: `perimeter`, left out, or the way round the scene's first shape, to 10 000. Each piece between two neighbouring points of a line is an unknown, and these equalities are solved exactly: a label; segments with the same ticks; the sides of a regular shape; the parts of a line add up; in a triangle of three drawn lines, two
  angles that the marks make equal have equal sides across, whether their size is settled or not; between two parallel lines, two others parallel to each other have equal parts, so in a shape with two pairs of parallel sides, all marked, the sides across from each other are equal; in a right triangle the middle of the longest side is as far from the right angle as from the ends; round a shape whose every angle is settled as a multiple of 60°, the steps along the sides come back to the start.
  The answer {number}, a whole one. Not proved where a piece of the answer stays open; refused with neither a number on a label nor `perimeter`, or where the answer is not whole. Example 1 gives 3, example 5 gives 7. A wall, a floor and a ladder AB of "6 m" with its middle M: MC gives 3.
- `perimeter` (angles): the way round the corners `of`, three to eight lettered points, each two neighbours on a drawn line and no three in turn on one; the same equalities, givens and refusals; proved also where the sum is settled and its parts are not. In a triangle with AB "10 cm" and AC "13 cm", the halving lines of B and C meet at P, and a line through P parallel to BC ends at M and N: the way round AMN is 23. {number}.
- `sticks` (angles): equal sticks between two rails, the first along a rail from the corner, each next one farther on. No scene, and one is refused. Member `want`: "most", how many sticks fit, the largest n for which n − 1 times the angle is below 90; "angle", how large the angle is between stick number `stick`, from 2, and the rail ahead of the point where it begins, `stick` times x, for a stick that fits; for the last one it may be 90 or more; "degrees", with how many whole degrees just `count`
  sticks fit, which may be 0. Givens: `x`, 1 to 89, for the first two; `count`, 2 to 20, for "degrees". {number}. x = 20: "most" 5; x = 14: 7; x = 15, stick 3: 45; `count` 6: 15, 16 and 17, so 3.
- What no solver proves: that the ladder keeps its length, and that the child saw the right angle and did not go round it by the two triangles, which is the same step.

## Not allowed
- "isosceles", "equilateral", "hypotenuse", "median", "bisector", "parallelogram", "equiangular" in a statement; say "two equal sides", "the longest side", "two pairs of parallel sides";
- the length of a slanted side by squares on the sides, and the side across from 30°: right-triangle; an area: area and area-ratios;
- an angle found with one letter and a closed sum, with no row, middle or regular shape: angles;
- a middle equally far from four corners of a rectangle: right-triangle; a circle round the triangle: circles;
- a decimal: the lengths are chosen so that the answer is whole; a length that does not go with the angles told: both must be true of one figure;
- a regular shape with seven or eleven corners, whose angles are not whole;
- a ladder on which someone stands while it slides, or anything that falls on anybody.
