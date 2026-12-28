---
id: motion
title: Towards and after
prerequisites: [ratio-sharing]
kinds: [motion, bars]
picture: 50
solver: [motion, bars]
questions: [meet-time, meet-place, apart-at, start, speed, distance, pass-time, pass-length, mean-speed, value]
read_off: []
answer: both
limits: {"asks:mean-speed": {most: 0, until: 1}, "asks:pass-time": {most: 0, until: 1}, "asks:pass-length": {most: 0, until: 2}, "asks:value": {most: 0, until: 3}}
told:
  - {says: "gap|nearer (each|every) (hour|minute)", until: 1}
---

## Idea
Do not watch the two movers, watch the gap between them. A walker sets off at 8:00 and goes 5 km in an hour. At 10:00 a
cyclist follows, 15 km in an hour. When the cyclist starts, the walker is 2 × 5 = 10 km ahead; the gap shrinks by
15 − 5 = 10 km every hour, so it is closed after 1 hour, at 11:00. Towards each other the gap shrinks by the sum. The
olympiad step is to find what the gap does in each stretch of the time: while one waits, while one has not left yet, or after
a turn. Two who start from the two ends of a road, turn at the ends and come back meet for the first time when they have
gone one road together, and for the second when they have gone three, so in three times the time. The gap works backwards
too: if one is 20 km in an hour faster and ends 60 km ahead, they have gone 3 hours, though nobody told a time. A train
that overtakes a train has both lengths to gain. The mean speed is the whole way shared by all the hours: 60 km at 20 and
back at 30 is 120 km in 3 + 2 = 5 hours, 24 km in an hour and not 25, for the slow half lasts longer. The topic leaves to
grade 3 the chase where both are off at once, to grade 4 the plain meeting, the ring, and a train over a bridge or past a post; the taps and painters of grade 4's motion
are work-rate's now. The mean of marks or ages is averages'; clocks that go wrong and the hands of a clock are clocks'; two sharings
of one amount are excess-deficit's.

## The learner can
- find the gap at the moment the second one starts, not at the moment the first one did;
- say by how much the gap changes in an hour: by the sum towards each other or apart, by the difference one after the other;
- cut the time into stretches, before a start, during a stop, after it, and find the gap at the end of each;
- count the roads two have gone together at the first and at the second meeting;
- go back from the gap to the time, the way, the start or how fast one goes;
- find what one train must gain to pass another from behind;
- find the mean speed from the whole way and the whole time, the stops with it.

## Harder
- one follows another from the same place some minutes later, drawn: when (1) → by the clock (2) → where, from the start (2, 3) → how far apart an
  hour before (3) → when the second left, or how fast it must go to be there at a time (3, 4)
- towards each other, one leaving later: how far apart then (2) → when, by the clock (3)
- one stops on the way: how far apart at a time (2) → caught after the stop (3) → caught in or after the stop, the child must see which (4)
- turns: the faster one reaches the end of the road, turns and meets the slower (3) → both turn, the second meeting (4, 5)
- a train overtakes a train: how long (3) → the length of one of them from the time (4)
- the mean speed there and back, the way told (2, 3) → with a stop (3, 4) → the way not told (4) → three stretches (4)
- the gap at the end told, the road asked, no time told (4) → the gap seen from the other end (5)
- all 26, about: 9 of one after another, 3 of towards, 3 with a stop, 3 with a turn, 2 of trains, 4 of the mean speed, 2 of
  the gap backwards. Drawn: the starts and roads of the first five kinds, 13 in all.
- stories, each used once: two cyclists, a ship and a sailing boat on a lake, a tractor and a car, a scooter and a bus, a goods train
  and a fast train, a school bus with a stop, a snail and a ladybird on a wall in minutes, skaters on a long canal, a kite
  flyer who walks back, a sledge up and down a hill, a lorry over a pass, a bus and a lorry that turn at the ends, a hiker with a rest, a swimmer
  up and down a pool, robots on a rail, a helicopter and a car, a delivery round.
- numbers: whole hours or whole minutes everywhere; the gap a multiple of the sum or the difference, whichever is needed.

## Examples
1. **Difficulty 1.** "Eva and Finn leave the same tent and take the same path. The picture shows when and how each of them
   sets off. How many minutes after Eva sets off does Finn catch up with her?"
   Picture: `motion` — unit m, per min, `rate` each, `open` right; one place A with a tent; Eva, a girl, right at 60; Finn, a bicycle,
   right at 180, `start` 12. Solution: a place C at 1080 with both marks.
   Answer: 18 (when Finn starts, Eva is 12 × 60 = 720 metres ahead; he gains 180 − 60 = 120 each minute, 720 ÷ 120 = 6; 12 + 6 = 18).
   Options: 6, 15, 16, 18, 720.
   Trap: 6 (now-for-then: counts the minutes from Finn's start); 15 (chase-as-meeting: adds 180 and 60, 720 ÷ 240 = 3, 12 + 3); 16
   (one-mover-only: lets Eva stand still when Finn starts, 720 ÷ 180 = 4, 12 + 4); 720 (stopped-early: gives the metres she is ahead).
   Given: `{"ask": "meet-time", "of": ["Eva", "Finn"]}`, no givens; number options.
2. **Difficulty 2.** "A lorry and a car go towards each other on the same road. The picture shows when and how each of them
   sets off. How many kilometres are between them at 11:00?"
   Picture: `motion` — unit km, per h, `rate` each, `clock` "8:00"; places A at 0 and B at 500, the span A–B; a lorry from A right at
   60; a car from B left at 80, `start` 2, so 10:00; no labels. Solution: places C at 180 and D at 420 too, both marks at 11:00, the span C–D.
   Answer: 240 (the lorry goes for 3 hours, 3 × 60 = 180, the car for 1 hour, 80; 500 − 180 − 80 = 240).
   Options: 80, 240, 260, 320, 400.
   Trap: 80 (now-for-then: lets the car go from 8:00 too, 500 − 180 − 240); 260 (stopped-early: gives the way both have gone); 320
   (one-mover-only: takes off the lorry's way alone); 400 (chase-as-meeting: takes 80 from 180, 500 − 100).
   Given: `{"ask": "apart-at", "of": [0, 1], "at": "11:00"}`, no givens; number options.
3. **Difficulty 3.** "A minibus takes hikers 60 km up to a forest. Uphill it goes 20 km in an hour. It turns round at once and comes
   back by the same road at 30 km in an hour. How many km in an hour does it go on the whole way, there and back?"
   No picture and no scene. Solution: `bars`, a bar of 5 units for the 5 hours, 120 over it.
   Answer: 24 (60 ÷ 20 = 3 hours, 60 ÷ 30 = 2 hours; 120 km in 5 hours, 120 ÷ 5 = 24). Options: 5, 12, 24, 25, 120.
   Trap: 5 (stopped-early: gives the hours); 12 (skipped-a-step: leaves out the way back, 60 ÷ 5); 25 (speeds-averaged: half of
   20 and 30 together); 120 (stopped-early: gives the whole way).
   Given: solver `motion`, `{"ask": "mean-speed"}`, givens
   `{"legs": [{"way": 60, "speed": 20}, {"way": 60, "speed": 30}]}`; number options.
4. **Difficulty 4.** "A car and a moped leave a town at the same time and take the same road to the coast. The car goes 90 km in an
   hour, the moped 30 km. When the car is at the coast, the moped still has 120 km to go. How many km long is the road?"
   No picture. Hidden scene: `bars`, unit km — a bar "car" of 3 units, a bar "moped" of 1 unit, a brace from the end of the moped's
   bar to the end of the car's with 120, a brace over the car's bar with "?"; facts 180 and 60. The solution draws it.
   Answer: 180 (the gap grows by 90 − 30 = 60 km each hour, 120 ÷ 60 = 2 hours, 2 × 90 = 180). Options: 2, 60, 90, 180, 360.
   Trap: 2 (stopped-early: gives the hours); 60 (stopped-early: gives the way of the moped so far); 90 (chase-as-meeting: adds
   90 and 30, so 1 hour); 360 (now-for-then: takes the 4 hours the moped still needs for the time gone by, 4 × 90).
   Given: solver `bars`, `{"ask": "value"}`, no givens; number options.
5. **Difficulty 5.** "A bus and a lorry leave the towns A and B at the same time. Each goes to the other town, turns round at once and
   comes back by the same road. After how many hours do they meet for the second time?"
   Picture: `motion` — unit km, per h, `rate` each; places A at 0 and B at 300, the span A–B; a bus from A
   right at 60, a lorry from B left at 40, each with `turns` true. Solution: `bars`, one bar of three roads of 300, the first in another colour, 900 over them all.
   Answer: 9 (at the first meeting they have gone 300 km together, at the second 3 × 300 = 900 km; 60 + 40 = 100 km each hour,
   900 ÷ 100 = 9). Options: 3, 5, 6, 9, 15.
   Trap: 3 (stopped-early: gives the first meeting); 5 (one-mover-only: 300 ÷ 60); 6 (skipped-a-step: counts two roads, not
   three); 15 (chase-as-meeting: takes 40 from 60, 300 ÷ 20).
   Given: solver `motion`, `{"ask": "meet-time", "of": [0, 1], "meeting": 2}`, no givens; number options.

## Mistakes
- chase-as-meeting: adds what both go in an hour where one follows the other, or takes one from the other where they come
  towards each other or go apart.
- one-mover-only: lets one of the two stand still while the other goes.
- now-for-then: takes the gap, the place or the hours of another moment: counts from the first one's start what began with the second's.
- skipped-a-step: leaves out a stop, the way back, or one of the roads.
- stopped-early: gives the gap, the hours or the way of one stretch where the story goes on.
- speeds-averaged: adds the two speeds and halves, though the slow stretch takes longer.
- train-as-point: leaves out the length of one of the two trains, or of both.
- units-mixed: puts kilometres beside metres, or minutes beside hours, as they stand.

## Ways
- close-the-gap: asks what the gap is when both are on the way, and by how much it shrinks or grows in an hour. The goal of the topic.
- one-minute-together: adds what both go in one hour towards each other, and sees how often it goes into the road, or into three roads.
- make-a-table: writes the hours in one row and where each one is under them, a stop and a late start too. Good for two stretches.
- draw: draws the road, marks both at the moment the second one starts, and writes the gap between them; for a turn, draws both ways to the meeting in two colours.
- through-the-hour: turns the hours found into a time of day, from the right start.

## How to explain
Forget for a moment where they are going, and look at the space between them. How large is it when both are on the move at
last? If one left earlier, let that one go alone first and stop your film just as the other sets off. Now let the film run for
one hour. Did the space get smaller or larger, and by how much? Each hour does the same, until somebody stops or turns. Then
stop the film again and start a new line in your table. For the speed of a whole journey, ask only two things: how far in all,
and how long in all. A slow stretch lasts longer, so it counts for more.

## Pictures
- `motion` draws a straight road with one to three places and two movers, units km and h, or m and min or s, always with `rate` "each":
  "60 km each hour". Up to four movers may stand on it; two are enough on a phone. A mover's name has at most 6 characters, a place's 7, and either all
  movers have one or none; two of one sort need one each, as "Bus 1". It shows the state at the start: places, the distance, what each goes, when each sets off, a stop.
- `clock` writes a start as a time of day, "9:00", a whole minute; without it the picture says "3 h later". `open` lets the road run on past
  its last place, so that no place gives away where they meet.
- A mark, where one of them is at a time, stands only where that time is told and the task goes back from it: the start, the speed or the
  road asked. The value asked is "?". A mark tells only the FIRST time at its place, so the solution of a meeting after a turn is `bars`,
  the roads both have gone together.
- Two trains are two locomotives with a `length` and a name each, "Fast" and "Goods", the faster behind, its front at A, the slower's front one length of its own ahead, on a
  road open at both ends; a train is drawn at least as long as an engine and a carriage. For `pass-time` a span joins the two fronts, so that length stands twice (G4).
- `bars` is the hidden scene and the solution of a gap told at the end: each bar as many units as the ways in one time are to each other,
  at most 20 units.
- Never drawn: the gap at the second one's start, the place of the meeting, the sum or the difference, the roads of a second meeting.
- The picture's words name each distance, start, stop and what each goes, never the time asked. Nothing is read off.

## Questions
- `meet-time` (motion): when the two movers `of` first meet, as hours or, with `"in": "clock"`, as a time, "15:00"; members `of`, `in`; no
  givens; reads both movers, their starts and the spans; answers {number} or {text}. Two who set off together from one place have not met then. No proof where no decimal writes the answer.
- `meet-place` (motion): how far from the place `from` they meet; members `of`, `from`, `in`; answers {number}. A lorry at 50, a car at 75, 2 hours
  later: 300.
- `apart-at` (motion): how far apart the two are at the time `at`; members `of`, `at`, `in`; answers {number}. The same two after 5 hours: 25. "An hour
  before they meet" is a time the writer works out.
- `start` (motion): when the mover `of` sets off, shown as "?", from two marks at one place; members `of`, `in`; answers {text} by the clock.
  A lorry at 60 from 7:00, a car at 90, both 360 km away at 13:00: "9:00".
- `speed` (motion): what the mover `of` goes in an hour, shown as "?", from a mark; member `of`; answers {number}. 12 km each hour from 8:00, the other from
  10:00, both at one place at 14:00: 18.
- `distance` (motion): the span shown as "?", from marks of both; members `from`, `to`; answers {number}. Grade 4's step, so no task asks it.
- member `stops` (kind `motion`): of a mover on a road, a list of one or two `{"at": <place>, "for": <1 to 100 of the scene's unit of
  time>}`, each place ahead of the mover on its way and not its end. The mover stands there so long, then goes on at the same speed. The picture writes "stops 1 h"
  at the place, and the words say it. Every question but those of a train reads it; `apart-at` in the stop counts from its place; two may meet in it.
  Refused on a ring, on a river, on a train and beside `turns` on one mover; a mark at the place of a stop tells when the mover gets there. A bus from A at 8:00, 60 km each hour, stops at B, 120 km on, for 1 hour; a car from A at 10:00, 90 km each
  hour, on a road open past B: `meet-time` by the clock "12:00".
- member `turns` (kind `motion`): of a mover on a road, `true`: at a place at the end of the road, where the road is not open, it turns
  without a wait and comes back at the same speed, as often as it gets there. An arrow turns back over that end, and the words say "turns round at the end of the road". Read by `meet-time`, `meet-place`,
  `apart-at`, `start`, `speed` and `distance`; refused on a ring, on a river, on a train and beside `stops`.
- member `meeting` (`meet-time`, `meet-place`): which meeting is asked, 1 to 10, left out for the first; no proof where there are
  fewer. A road of 300 km, 60 and 40 each hour from its two ends, both with `turns`: the first after 3 hours, `"meeting": 2` after 9, 60 km from A. Two from
  one place, 12 and 4 km each hour, a lake 16 km away, both with `turns`: they meet after 2 hours, 8 km from the start.
- `pass-time` (motion): how long the train `of` takes to pass another, `by`, from its front reaching the other's end until its end leaves the
  other's front; `in` h, min or s; answers {number}. 180 m at 30 each second behind 200 m at 20: 38.
- `pass-length` (motion): how long a train is; members `of`, a train, and `by`, the other, behind or coming towards it, both with a `length`; givens `time`, how long the passing lasts, 1 to 10 000; the length of one of the two is
  shown as "?" and asked; answers {number}, what the gap changes in that time less the length known, 1 at least. Lengths 180 and "?", 30 and 20 metres each
  second, the faster behind, 38 seconds: 200. The scene holds the true length under its "?", or nothing is proved.
- `mean-speed` (motion): how many km, or m, in a unit of time on the whole way; no members; a scene is refused; givens `legs`, 2 to 4 of
  them, each with exactly two of `way`, `speed` and `time`, whole numbers from 1 to 10 000; `stand`, left out or 1 to 100, the time stood still in all;
  or, where the way is not told, `"same": "way"` and in each leg `speed` alone. Answers {number}; not proved where it is not whole; refused: `same` with a
  `way`, a `time` or a `stand`. 60 at 20 and 60 at 30: 24. The same way at 12 and at 4: 6. 40 at 20 and 60 at 30, `stand` 1: 20.
- `value` (bars): the number the "?" stands for, from units and one brace; no members, no givens; answers {number}. That the units are as the two
  speeds, the solver does not prove: the writer does, by the hours.
- What the words must tell: that "each of them" goes equally fast all the time, never "both", which reads as one speed, turns or starts "at once", and takes the same road.

## Not allowed
- a chase with both off at once and the gap told, as the whole task: grade 3's; the plain meeting on a road, both off at once; a ring; a train past a post, over a bridge or in a tunnel: grade 4's;
- "km/h", a formula, "speed" with no "km in an hour" beside it; a mean speed that is not whole, or called an average;
- a river, its current or the wind; one who runs to and fro between two others;
- `mean-speed` or `pass-time` at difficulty 1, `pass-length` before 3, `value` before 4; a second meeting before 4;
- the hint that the gap changes by so much an hour, after difficulty 1;
- a time that is not a whole minute, a way above 10 000, a change of units in more than one place;
- "late by an hour at one speed, early at another", which is excess-deficit's; a pump, a wall, a field, which is work-rate's;
- a danger, a crash, a hunt, speeding, a race with a loser; a child alone on a busy road; anyone called slow.
