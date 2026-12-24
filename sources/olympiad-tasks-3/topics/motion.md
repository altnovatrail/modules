---
id: motion
title: Moving and meeting
prerequisites: [lengths, clocks]
kinds: [motion]
picture: 60
solver: motion
questions: [meet-time, apart-at, round-trip, arrive-time, first-to, ahead-at, meet-place, distance, speed]
read_off: []
answer: both
limits: {"asks:meet-place": {most: 0, until: 3}, "asks:distance": {most: 0, until: 2}, "asks:speed": {most: 0, until: 3}, "asks:round-trip": {most: 0, from: 4}}
told:
  - {says: "(closer|nearer|further apart) each minute", until: 1}
---

## Idea
Someone who goes 4 metres each minute goes 4, 8, 12 metres in 1, 2, 3 minutes: the learner counts on, or
uses the times table. The new step is two movers at once. When they come towards each other, every minute
closes the gap by what both of them go: 63 m apart, 3 m and 4 m each minute, the gap loses 7 m a minute and is
gone after 9 minutes. When they go apart, the gap grows by the same sum. When one follows the other, the
gap closes only by the difference: 150 m behind, 80 m against 50 m, it loses 30 m a minute and is gone after 5
minutes. So the learner first asks what happens to the gap in one minute. From the time comes a place: how
far one of them has gone by then. A late start makes a gap first: 3 minutes at 70 m each are 210 m.
Backwards, the time of the meeting gives the distance, or how far the other goes each minute. The
learner also finds who comes first, and how long there and back takes. Grade 2 has no such topic. Times are
whole minutes, or hours, from the start; the time on a clock is clocks', and a road with no movers is lengths'.

## The learner can
- find how far one goes in some minutes, and how many minutes a distance takes, by a times table fact;
- say whether the gap gets smaller or larger, and by how many metres in one minute;
- find when two who come towards each other meet, and how far apart two are after some minutes;
- find when one catches up with another who is ahead;
- turn a late start into a gap in metres;
- go on from the minutes to the place of the meeting;
- compare four movers by their minutes to one place;
- change 1 km into 1000 m before counting.

## Harder
- one mover there and back (1) → who of four reaches the tent first (2) → who is ahead after some minutes, one
  of them starting later (3)
- two go apart from one place (1) → two come towards each other and meet (2) → how far apart they still are
  before they meet (3) → where they meet (4)
- towards each other (2) → one follows the other (3) → one follows after a late start (4) → and the place where
  one catches up (5)
- small animals, 2 to 9 m each minute (1 and 2) → children on foot and on a bicycle, 40 to 90 m each minute (3 to 5) → a
  bus and a lorry, 40 to 60 km each hour (3 and 4)
- metres alone → the distance told as 1 km (3 to 5)
- forwards → back from the meeting to the distance between the houses (3) → back to how far the other goes each
  minute (4)
- a straight road → once round a lake, opposite ways from one place (4)
- with a picture → told in words, the learner draws the road (2 to 5)

## Examples
1. **Difficulty 1.** "Bop and Pip set off from the tent at the same time. They go opposite ways. How many metres apart are they after 6 minutes?"
   Picture: `motion` — unit m, per min, `rate` each, `open` both; one place, T with a tent; Bop, a turtle, from
   T left at 4, and Pip, a duck, from T right at 5. Solution picture: no `open`, places P at 0, T at 4 and Q at 9,
   marks of Bop at P and Pip at Q, which say "after 1 min", the span P–Q, 9 m.
   Answer: 54 (4 + 5 = 9 each minute, 6 × 9 = 54).
   Options: 54, 24, 9, 6, 63.
   Trap: 24 (one-mover-only: Bop's 4 × 6 alone); 9 (stopped-early: the gap after one minute); 6
   (chase-as-meeting: takes 4 from 5, then 6 × 1); 63 (times-slip: 7 × 9 for 6 × 9).
   Given: solver `motion`, `{"ask": "apart-at", "of": ["Bop", "Pip"], "at": 6}`, givens none.
2. **Difficulty 2.** "Bop the duck has a letter for Pip. They set off at the same time and walk towards each other. After how many minutes do they meet?"
   Picture: `motion` — unit m, per min, `rate` each; places A at 0 with a tree and B at 72 with a house; the span
   A–B, 72 m; Bop, a duck, from A right at 5, and Pip, a turtle, from B left at 3. Solution picture: a
   place C at 45 with marks of both, after 9 min.
   Answer: 9 (5 + 3 = 8 each minute, 72 ÷ 8 = 9).
   Options: 9, 24, 36, 8, 10.
   Trap: 24 (one-mover-only: 72 ÷ 3, as if Bop stood still); 36 (chase-as-meeting: takes 3 from 5, 72 ÷ 2);
   8 (stopped-early: the metres the gap loses in one minute); 10 (times-slip: 8 × 10 for 8 × 9).
   Given: solver `motion`, `{"ask": "meet-time", "of": ["Bop", "Pip"]}`, givens none.
3. **Difficulty 3.** "A girl walks to the park, 40 metres each minute. A boy is 200 metres behind her with her hat. He runs 60 metres each minute. After how many minutes does he catch up with her?"
   No picture. Hidden scene: `motion`, unit m, per min, `rate` each, `open` right; places B at 0 and A at 200;
   the span B–A; a girl from A right at 40, a boy from B right at 60, no labels. Solution picture: the scene itself.
   Answer: 10 (he gains 60 − 40 = 20 each minute, 200 ÷ 20 = 10).
   Options: 10, 2, 5, 20, 9.
   Trap: 2 (chase-as-meeting: adds 40 and 60, 200 ÷ 100); 5 (one-mover-only: 200 ÷ 40); 20
   (stopped-early: the metres he gains in one minute); 9 (times-slip: 9 × 20 for 10 × 20).
   Given: solver `motion`, `{"ask": "meet-time", "of": [1, 0]}`, givens none.
4. **Difficulty 4.** "Lena walks from the house to the castle. Sam walks from the castle to the house. They set off at the same time. How many metres from the house do they meet?"
   Picture: `motion` — unit m, per min, `rate` each; places A at 0 with a house and B at 540 with a castle; the
   span A–B, 540 m; Lena, a girl, from A right at 50; Sam, a boy, from B left at 40. Solution picture: a
   place C at 300 with marks of both, after 6 min.
   Answer: 300 (50 + 40 = 90, 540 ÷ 90 = 6 minutes, 6 × 50 = 300).
   Options: 300, 6, 240, 270, 350.
   Trap: 6 (stopped-early: gives the minutes); 240 (answered-other-question: the metres from the castle); 270
   (wrong-operation: halves the way, as if both went as far); 350 (times-slip: 7 × 50 for 6 × 50).
   Given: solver `motion`, `{"ask": "meet-place", "of": ["Lena", "Sam"], "from": "A"}`, givens none.
5. **Difficulty 5.** "A girl walks from the house to a tent 900 metres away. She goes 60 metres each minute. Her brother follows 4 minutes later by bicycle, 100 metres each minute. How many metres from the house does he catch up with her?"
   No picture. Hidden scene: `motion`, unit m, per min, `rate` each; places A at 0 with a house and B at 900
   with a tent; the span A–B; a girl from A right at 60; a bicycle from A right at 100, `start` 4, no labels. Solution
   picture: the scene with a place C at 600 and marks of both, after 10 min.
   Answer: 600 (she is 4 × 60 = 240 ahead; the gap loses 40 each minute, 240 ÷ 40 = 6; 6 × 100 = 600).
   Options: 600, 240, 360, 400, 700.
   Trap: 240 (stopped-early: how far she is ahead); 360 (stopped-early: her 6 × 60 without her first 4
   minutes); 400 (answered-other-question: how far he goes in 4 minutes); 700 (times-slip: 7 × 100 for 6 × 100).
   Given: solver `motion`, `{"ask": "meet-place", "of": [0, 1], "from": "A"}`, givens none.

## Mistakes
- one-mover-only: lets one of the two move and the other stand still.
- chase-as-meeting: adds the metres of both where one follows the other, or takes them away where they meet or go apart.
- units-mixed: takes 1 km for 1 or for 100 beside metres.
- stopped-early: gives what the gap loses in one minute, the minutes where metres are asked, one way of there and back, or the head start.
- wrong-operation: halves the way between two who do not go as far, or multiplies the distance where it should share it.
- answered-other-question: gives the metres from the other end, or the other mover's.
- times-slip: takes the fact next to the right one in the times table.

## Ways
- close-the-gap: asks how many metres nearer or farther the two get in one minute, then how many times that goes into the gap. The goal of the topic.
- draw: draws the road, an arrow for each mover and the gap between them, then the same after one minute.
- make-a-table: writes minute by minute where each one is, until they are at one place. Good for a first try and for a late start.
- work-backwards: starts from the meeting and adds what both have gone, or takes one's way from the whole. Good for a missing distance.

## How to explain
Do not follow both of them at once: watch the gap between them. Draw the road and stop your film after one
minute. How much smaller has the gap become? If they walk towards each other, both make it smaller, so put
their metres together. If one walks behind the other, the one in front makes it larger again, so only the
difference counts. The same thing happens every minute: how many such pieces are in the whole gap? That
many minutes. If one starts later, first find how far the other has gone by then: that is the gap. At the
end read the question again: minutes or metres?

## Pictures
- `motion` draws a road from left to right, `track` road, with 1 to 5 places and 1 to 4 movers, or a ring round a
  lake with one place and two movers, `track` ring. Unit m and per min, or km and h; never seconds, never a river.
  Every scene has `rate` "each", which writes "4 m each minute", "60 km each hour", in Russian «4 м в минуту», in the
  picture and in its words.
- The picture's words say "a turtle": the statement calls the mover by its name, not "a tortoise". No hedgehog moves:
  the kind draws it walking backwards. One who rides is a bicycle.
- A place has a thing the child knows — a house, a tent, a tree, a castle — and a letter of its own. Each mover has a
  name of at most 6 letters, or none has one: a girl and a boy, a bus and a lorry. Speeds and times are whole
  numbers.
- Every span shown is needed for the answer, and every distance the answer needs has its span. A road that ends far
  behind the meeting tells its length only where the story does; else it is `open`: "left", "right" or "both".
- The arrows show how far each goes in one minute, never the sum or the difference; no mark shows the meeting, except
  where the time of the meeting is given and the question goes back from it.
- Where the statement tells 1 km, the scene is hidden and holds 1000 m, for the picture writes one unit.
- About two tasks in five have no picture: the statement gives every fact in words and the learner draws the road. It
  then names every object of the hidden scene, "a girl", "by bicycle", "the house": a name alone fails the gate.
- The solution's picture is the same scene with a place at the meeting and both marks there. A mark close to where
  its mover sets off is refused, most of all on an `open` road: the scene then has places at its ends and no `open`,
  and the slower of two who meet has gone three eighths of the road at least, as 3 beside 5 m each minute, not 2 beside 6;
  else the solution draws no marks.
- Nothing is read off: the words name every distance and what each goes in a minute, never the answer.
- `lanes` is no picture of this topic: it draws ladders and sorting lines, not lanes to run in.

## Questions
- `meet-time` (motion): after how many minutes the two movers `of` meet, or one catches up; question members
  `{"of", "in"?}`; givens none; reads the places, the spans and both movers; answers `{number}`. Refused: a
  place no span ties to the others. Two who set off together from one place on a road have not met.
- `apart-at` (motion): how far apart the two movers `of` are after `at` minutes; also how many metres one is
  ahead; question members `{"of", "at", "in"?}`; reads the same; answers `{number}`.
- `round-trip` (motion): how long the mover `of` goes to the place `to` and back; question members
  `{"of", "to", "in"?}`; answers `{number}`: 24 m at 3 m each minute give 16. Refused: a place not ahead of it.
- `arrive-time` (motion): when the mover `of` reaches the place `to`, a late `start` counted; question members
  `{"of", "to", "in"?}`; answers `{number}`.
- `first-to` (motion): who reaches the place `to` first; question members `{"to"}`; four movers, so that five options stand; answers `{text}`, a
  mover's label, or "it cannot be told" when two come together; the fifth option is a text, "They all come together".
- `ahead-at` (motion): who is furthest along after `at` minutes, all going one way; question members `{"at"}`;
  four movers; answers `{text}`, a mover's label, and the fifth option is "They are all level". Refused: movers going both ways.
- `meet-place` (motion): how far from the place `from` the two movers `of` meet; question members
  `{"of", "from", "in"?}`; answers `{number}`.
- `distance` (motion): the length of the span shown as "?", `ask` "spans[0]", from marks that give the time of the
  meeting; question members `{"from", "to", "in"?}`; answers `{number}`: 50 and 30 m each minute and marks after 5 min
  give 400.
- `speed` (motion): how many metres the mover `of` goes each minute, shown as "?", `ask` "movers[1].speed", from a
  mark; question members `{"of"}`; answers `{number}`: 72 m apart, the other goes 3 m each minute, both marks after 9
  min, so 5. The statement says "how many metres each minute", never "speed".
- None of these takes givens. How far one leads after some minutes is `apart-at`, so no solver of lanes is needed.
- `rate` changes no answer. `open` is a fact the solver reads, for `track` road alone: the road runs on past its first
  place, its last or both, so a mover does not stop at that end, may stand at it and go off that way, and one place is
  enough; no span to a far end is needed. The first example answers 54 and the third 10. A road without it stops every
  mover at its last place, so the meeting stands before it.

## Not allowed
- the word "speed", "4 m/min", "km/h" or a formula in a statement, a picture or an option;
- a time that is no whole minute or hour, seconds, or a clock time: that is clocks';
- a distance above 1000 m or 1000 km, or a product outside the times tables but for whole tens and hundreds
  of one: 540 m at 50 and 40 is 540 ÷ 90, but 900 m at 80 and 70 would be 900 ÷ 150;
- a river, a current, a train with a length, a stop on the way or a mover that changes how fast it goes;
- two meetings, laps of a ring, or one who runs to and fro between two others;
- roads to add up with nobody moving: that is lengths';
- a hunt, a fear or a race with a loser: one brings a hat, joins a friend or rides home;
- a statement that says how much nearer they get each minute above difficulty 1;
- `meet-place` and `speed` before difficulty 4, `distance` before 3, `round-trip` above 3;
- two who reach the place at once where "who is first" is asked.
