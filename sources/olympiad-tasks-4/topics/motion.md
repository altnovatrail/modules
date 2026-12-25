---
id: motion
title: Moving and working together
prerequisites: [equal-groups, clocks]
kinds: [motion, bars]
picture: 65
solver: [motion, work, bars]
questions: [pass-time, pass-length, meet-time, apart-at, meet-place, distance, speed, work-time, work-alone, value]
read_off: []
answer: number
limits: {"asks:pass-length": {most: 0, until: 2}, "asks:meet-place": {most: 0, until: 2}, "asks:work-alone": {most: 0, until: 3}, "asks:value": {most: 0, until: 3}}
told:
  - {says: "its own length|whole length of the train", until: 1}
---

## Idea
A train is long, so its way is longer than the bridge. A train of 150 metres goes 30 metres each second. It
passes a post in 150 ÷ 30 = 5 seconds, for its own length has to go by. To get right over a bridge of 240
metres its front goes the bridge, and then 150 metres more until the last carriage is off: 390 metres, 13
seconds. The two times tell the rest: the bridge alone takes 13 − 5 = 8 seconds, so the train goes 30 metres
each second even when nobody says so. The second step is to put two together. Two taps bring 40 and 30 litres
each minute: in one minute they bring 70, and a pool of 560 litres is full after 8. Two painters who start at the two
ends of a fence are two walkers who meet. When only the times are told, take a job of a handy size: one paints a
fence in 3 hours, the other in 6, so in 6 hours they paint 2 and 1, three fences, and one fence together in 2
hours, not in 9. On a ring, one who goes the same way and faster must gain a whole round to come up
again. Grade 3 lets two walkers meet on a road, minute by minute, and one catch another after a late
start; here the mover has a length, the road closes into a ring, times are also in seconds, and work is put together as ways
are. One worker, or workers all alike, are equal-groups'; a time of day is clocks'.

## The learner can
- say how far a train goes from the moment its front reaches a post, a bridge or a tunnel until its end leaves it;
- find the length of a train, or of a bridge, from a time and from what the train goes each second;
- compare two times of one train, and see what the difference in time belongs to;
- find what two, or three, do together in one minute, and how often that goes into the whole;
- take off what a drain lets out, or what one did before the other came;
- turn two times for one job into jobs done in the same number of hours;
- say how much nearer two get in one second, on a road or round a ring, and use it before and after they meet.

## Harder
- a train past a post (1, 2) → right over a bridge or through a tunnel (2, 3) → wholly inside a tunnel (3) → past another train that comes towards it (4, 5)
- the time asked (1 to 3) → the length of the train or of the bridge (3, 4) → the length from two times, with no word of what it goes each second (5)
- two do a job, what each does in a minute told: how long (1, 2) → three, or a tap and a drain (3) → one begins earlier (3, 4)
- only the time each needs alone (4) → the time together and one of them alone, the other asked (4, 5)
- two towards each other who pass and go on: how far apart then (2) → two who work from two ends, one beginning earlier (3) → how far apart some seconds before they meet (3) → the road, or what one goes, from the meeting (3, 4)
- a ring: opposite ways, the first meeting (2) → the same way, one comes up with the other (3, 4)
- whole tens each minute (1, 2) → hundreds and thousands (3 to 5) → 1 kilometre beside metres (3, 4)
- Stories: a train and a signal, a tunnel, a bridge over a valley, two trains side by side; taps and a paddling pool, two
  printers, bakers, robots that stack boxes, a fence, a flower bed; bicycles round a lake, scooters, a ferry each way.
- In the pool: about 8 tasks of trains, 6 of work, 7 of two movers.

## Examples
1. **Difficulty 1.** "Two taps fill a pool with 560 litres of water. The picture shows how many litres each tap brings each
   minute. Both taps are opened at the same time. After how many minutes is the pool full?"
   Picture: `bars`, unit l — a bar "Tap A" of one part 40, a bar "Tap B" of one part 30. Solution's: one bar of parts 40 and 30 under a brace 70.
   Answer: 8 (40 + 30 = 70 litres each minute, 560 ÷ 70 = 8).
   Options: 8, 14, 56, 70, 490.
   Trap: 14 (one-mover-only: tap A alone, 560 ÷ 40); 56 (chase-as-meeting: took 30 from 40, then 560 ÷ 10); 70
   (stopped-early: gave the litres of one minute); 490 (wrong-operation: took 70 away from 560).
   Given: solver `work`, `{"ask": "work-time"}`, givens `{"bars": "rates", "job": 560}`.
2. **Difficulty 2.** "A car and a bus set off towards each other at the same time. They pass each other and drive on. How many metres
   apart are they after 20 seconds?"
   Picture: `motion` — unit m, per s, `rate` each; places A at 0 and B at 700, the span A–B; a car from A right at 25, a bus
   from B left at 15, no labels. Solution's: places C at 400 and D at 500 too, with the marks of the bus and the car, and the span C–D.
   Answer: 100 (25 + 15 = 40 metres each second, 20 × 40 = 800, 800 − 700 = 100).
   Options: 40, 100, 200, 500, 800.
   Trap: 40 (stopped-early: the metres of one second); 200 (one-mover-only: the car alone, 700 − 500); 500
   (chase-as-meeting: took 15 from 25, 700 − 200); 800 (stopped-early: what both have gone, the road still in it).
   Given: solver `motion`, `{"ask": "apart-at", "of": [0, 1], "at": 20}`, givens none.
3. **Difficulty 3.** "The train in the picture comes to a tunnel, which goes from A to B. How many seconds pass from the moment its front goes in until its last
   carriage is out?"
   Picture: `motion` — unit m, per s, `rate` each, `open` both; places A at 0 and B at 440, the span A–B; one mover, a train with
   `length` 160, its front at A, right at 20. Solution's: the same road with a place C at 600, the span B–C beside
   A–B, and the train's front at C.
   Answer: 30 (440 + 160 = 600 metres, 600 ÷ 20 = 30).
   Options: 8, 14, 22, 30, 600.
   Trap: 8 (stopped-early: the train's own length alone, 160 ÷ 20); 14 (wrong-operation: took 160 from 440, 280 ÷ 20); 22
   (train-as-point: the tunnel alone, 440 ÷ 20); 600 (stopped-early: gave the metres).
   Given: solver `motion`, `{"ask": "pass-time", "of": 0, "over": ["A", "B"]}`, givens none.
4. **Difficulty 4.** "Ada rides a bicycle and Ben rides a scooter round a lake. They set off from the tent at the same time and go the same
   way. After how many minutes does Ada catch up with Ben for the first time?"
   Picture: `motion` — `track` ring, `length` 1800, unit m, per min, `rate` each; one place S with a tent; Ada, a bicycle, clockwise at
   250, and Ben, a scooter, clockwise at 200. Solution's: `bars`, a bar "Ben" of 1 part and a bar "Ada" longer by a part 1800.
   Answer: 36 (Ada must gain a whole round, 1800 metres; she gains 50 each minute, 1800 ÷ 50 = 36).
   Options: 4, 5, 9, 36, 50.
   Trap: 4 (chase-as-meeting: added 250 and 200, 1800 ÷ 450); 5 (answered-other-question: the rounds that Ada has ridden by then);
   9 (one-mover-only: Ben's time for one round); 50 (stopped-early: the metres Ada gains each minute).
   Given: solver `motion`, `{"ask": "meet-time", "of": ["Ada", "Ben"]}`, givens none.
5. **Difficulty 5.** "A train goes equally fast all the time. It passes a post in 6 seconds. Then it comes to a bridge 270 metres long.
   Its front reaches the bridge, and 15 seconds later its last carriage is off it. How many metres long is the train?"
   No picture. Hidden scene: `bars`, unit m — a bar "15 s" of 12 units and 3 units; a bar of 6 units and a part 270, a brace "?" over the 6
   units; a line through both ends. The solution draws it: a unit is what the train goes in a second.
   Answer: 180 (the bridge alone takes 15 − 6 = 9 seconds, 270 ÷ 9 = 30 metres each second, 6 × 30 = 180).
   Options: 9, 30, 108, 180, 450.
   Trap: 9 (stopped-early: gave the seconds for the bridge); 30 (stopped-early: gave the metres of one second); 108
   (train-as-point: shared 270 by all 15 seconds, then took 6 × 18); 450 (answered-other-question: the bridge and the train together).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- train-as-point: leaves the train's own length out of its way, or gives the whole time to the bridge alone.
- one-mover-only: lets one of the two go or work and the other stand.
- chase-as-meeting: takes one from the other where both work or come towards each other, or adds them where one follows the other.
- times-added: adds the times of two who work together, or takes the middle of them.
- stopped-early: gives what both do in one minute, the metres where seconds are asked, or the seconds of a part of the way.
- wrong-operation: takes the train's length off the bridge, or takes away where the whole must be shared.
- answered-other-question: gives the rounds for the minutes, the other's share of the way, or bridge and train together.
- units-mixed: puts 1 kilometre beside metres, or seconds beside minutes, as they stand.

## Ways
- one-minute-together: adds what both do in one minute and sees how often it goes into the whole. The topic's own way for taps, painters and printers.
- close-the-gap: asks how much nearer the two get in one minute, round a ring too, where the gap is a whole round.
- draw: draws the front of the train at the start and at the end, and marks what the front has gone in between.
- make-a-table: writes for 1, 2, 3 hours how much each has done, or for one handy number of hours how many jobs each does.
- work-backwards: starts from the time and what is gone each second, finds the whole way, and takes the bridge off.

## How to explain
Watch one point only: the front of the train. Where is it when the clock starts, and where is it when the last carriage leaves the
bridge? Draw both. The line between them is the way, and the train itself is a piece of it. For two who work together, stop
your film after one minute. How much is done now, by both? The same happens again in every minute. If you are told only how
long each needs alone, let them work on and on, for a time that suits both, and count how many whole jobs come out. On a
ring, the faster one is not behind by a few steps: a whole round is the gap.

## Pictures
- `motion` draws a road from left to right with one to four places and one or two movers, or a ring with one place and two movers.
  Unit m, per s or min; km and h only for a bus, a lorry or a ferry. Every scene has `rate` "each", which writes "20 m each second".
- A train is one mover, `transport.locomotive` with a `length`, 1 to 10 000, on a road, never round a ring. The picture draws
  its carriages behind the engine and writes the length over it, never shorter than the engine and one carriage, so a train of
  50 metres on a road of 1000 looks longer than it is. Keep it at most four times as long as the bridge, or the places stand too close. Its front
  stands at its place; the road is `open` "both", for its body lies behind and it runs on past the last place. A bridge or a tunnel is the
  span between two places, and a post is one place. The names in the picture are A and B; the statement says which is the bridge. Two trains have a label each.
- A scene writes one unit of length: 1 kilometre beside metres is a task with no picture.
- Of two who go the same way round a ring from one place, the outer one's words stand high above it, in its colour.
- The arrows show what each goes, never the sum, the difference or the way of the front. No mark shows a meeting, but where
  its time is told and the question goes back from it. A label has at most 6 letters, and either all movers have one or none.
- `bars` in a statement shows a job shared: one bar a worker, one part with a number, what it does each minute or how many hours it needs
  alone; the statement says which. Three bars at most, a label of at most 8 characters on each, and the largest number at most 6 times the smallest, or its bar
  has no room for its number. The job itself is told in the statement.
- `bars` is also the hidden scene of two times, a unit for a second: at most 12 units in a run and 20 in a bar, so 20 seconds.
- About one task in three has no picture: the statement gives every fact and the learner draws.
- A drain has no scene: the statement says all, and the solution's picture is given by itself.
- The solution's picture shows the front at the end, the sum of one minute, or the jobs done in the handy number of hours.
- Nothing is read off: the words name each length, distance and rate, never the time or the sum asked.
- `tanks` stays out: it needs a volume, a later grade's.

## Questions
- `pass-time` and `pass-length` alone read a train: every other question refuses a scene that holds one. Both count from its
  front reaching what it passes until its end leaves it, and answer `{number}`. Refused by both: a place, or a mover, that the front has passed at the start; a `start` above 0; a road
  that ends before the train is past. Not proved, by any question here: a distance no span ties.
- `pass-time` (motion): how long the mover `of`, a train, takes to pass one thing. Question members `{"of", "over" | "past" | "by", "whole"?, "in"?}`, one of the three: `over`, two
  places, a bridge between them: (bridge + length) ÷ what it goes; `past`, one place, a post: the length alone; `by`, another mover, its length 0 if it has none: both lengths ÷ the sum of
  what they go where they come towards each other, ÷ the difference where the faster `of` comes from behind. `"whole": "inside"`, with `over` alone: from the end being in until the front
  comes out, (bridge − length), and the train must be shorter. Givens none; the scene has no "?". The answer is in the scene's unit of time, or `in` h, min or s; choose numbers that make it whole: a
  decimal is proved too. Examples: 160 m at 20 m each second over 440 m gives 30, past a post 8, inside 14; trains of 160 and 200 m at 15 and 25 towards each
  other give 9.
- `pass-length` (motion): the one length the picture shows as "?", the train's own, `ask` "movers[0].length", or the bridge's, `ask` "spans[0]". Question members `{"of", "over" | "past",
  "in"?}`, `in` km or m; with the bridge asked, `over` its two places. Givens `{"time"}`, a whole number 1 to 10 000 in the scene's unit. The answer is what it goes in that time less the length known, 1 at
  least. The scene holds the true number under its "?", or nothing is proved. Example: 25 m each second, a bridge of 350 m, 20 seconds: the train is 150 m long.
- The solver `work` reads two or three workers, each at a steady rate of its own. With no scene the givens hold `rates`, what each does in one unit of time, or `times`, how many units each needs
  alone: a list of two or three whole numbers 1 to 1000; a rate may be −1000 to −1, a drain: the statement says "lets 10 litres out". With a scene they hold `"bars": "rates"` or `"bars": "times"` in
  place of the list. The scene is `bars` with one bar a worker, one part in each with its number, and no brace, total or line. Its two questions have no members, and prove a whole
  number alone.
- `work-time` (work): how long until the job is done. Givens with rates `job`, 1 to 10 000, and optional `late`, a list as long, 0 to 100, how many units after the start each one begins, 0 for one
  at least; the answer counts from the start. With times neither: the job is one. Not proved: a job never done, a drain that opens before there is anything to let out. Examples: rates 40 and 30, job
  560: 8; rates 40 and −10, job 240: 8; rates 30 and 20, late 0 and 2, job 260: 6; times 3 and 6: 2.
- `work-alone` (work): what one worker does who stands as "?" in the list; a scene shows the others, one or two bars, and the one asked is not drawn. With times, givens `together`: how long it needs
  alone; with rates, givens `job` and `time`: how much it does in a unit of time; all three 1 to 10 000. All begin at once: `late` is refused. Not proved: an answer not above 0. Examples: times 3 and
  "?", together 2: 6; rates 30 and "?", job 350, time 7: 20.
- `meet-time` (motion): after how long the two movers `of` first come together, on a ring or with a late `start`; `{"of", "in"?}`; round a ring the same way it is
  the gain of one round. Two who set off together from one place have not met then.
- `apart-at` (motion): how far apart the two `of` are at the time `at`, before or after they meet, short of the end of a road that is not `open`; `{"of", "at", "in"?}`. "Two seconds before they meet" is the meeting less 2, which
  the writer works out: no solver proves that word.
- `meet-place` (motion): how far from `from` the two `of` meet; `{"of", "from", "in"?}`; never alone, that is grade 3's: on a ring, after a late start, or with 1 kilometre told.
- `distance` (motion): the span shown as "?", from marks that give the time of the meeting; `{"from", "to", "in"?}`.
- `speed` (motion): what the mover `of` goes in a unit of time, shown as "?", from a mark; `{"of"}`. The statement says "how many metres each second".
- `value` (bars): the number behind "?", from every number, brace, line and unit; no members. Only for two times of one train, a second as a unit.
- All answer `{number}`; those of `motion` but `pass-length`, and `value`, take no givens.
- The words must tell what no solver proves: "from the moment its front … until its last carriage …", that all go or work equally fast all the time, that a tank or a
  pool is empty at the start.

## Not allowed
- the word "speed", "4 m/min", "m/s" or a formula in a statement, a picture or an option;
- a part of a job as a number, "one third and one sixth", a mean, a job that comes out in parts of an hour;
- `pass-length` before difficulty 3, `meet-place` before 3, `work-alone` and `value` before 4;
- the plain meeting or chase of grade 3 on a road with no new thought, in another story or with larger numbers too;
- a river and its current, a stop on the way, a mover that changes what it goes, one who runs to and fro;
- one worker alone, or several all alike: equal-groups'; a time on a clock: clocks';
- the hint that the train has its own length to go, after difficulty 1;
- a number above 10 000, or a division by a number of two digits that is not whole tens;
- people on the rails, a danger, a hunt, a race with a loser, anyone who is slow at work.
