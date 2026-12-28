---
id: work-rate
title: Working together
prerequisites: [fractions, ratio-sharing]
kinds: [bars]
picture: 35
solver: [work, bars]
questions: [work-time, work-alone, part-done, value]
read_off: []
answer: both
limits: {"asks:work-alone": {most: 0, until: 2}, "asks:value": {most: 0, until: 1}, "asks:part-done": {most: 0, from: 4}}
told:
  - {says: "in one hour|in one minute", until: 1}
---

## Idea
Times cannot be added: two who help each other need less time, not more. What can be added is the part of the job each does in
one hour. A pump that fills a tank in 6 hours fills 1/6 of it in an hour, one that needs 3 hours fills 1/3. To put the parts
together, choose a tank of a handy size, a number both times go into: 6 buckets. Then the pumps bring 1 and 2 buckets each hour, 3
together, and the tank is full after 2 hours. The size of the job is never told, and any size gives the same answer. The olympiad
step is to keep an account of the job, stretch by stretch. One crew needs 12 hours for a road, another 6; say the road has 12 pieces, 1 and 2 of them an hour.
After 3 hours of the first crew alone 9 pieces are left, and both do 3 an hour, so 3 hours more. A drain takes away
its part each hour. Back from the end: who needs 4 hours with a helper and 6 alone does 3 and 2 of 12 pieces an hour, so the helper does 1
and needs 12. When three crews are known two by two, the three pairs together count every crew twice. Many alike are counted by days of one worker: 4 for 4 days are 16
of them. The topic leaves to grade 4 the taps told by litres each minute with no more to it, and the time of two from their two times as the hardest
step: here that is the first rung. A part of a thing that is eaten or read is fractions'; a road is motion's; two amounts
told as 3 : 5 with no time are ratio-sharing's.

## The learner can
- say what part of a job is done in one hour by one who needs so many hours alone;
- choose a size for the job that every time goes into, and say how many pieces each does in an hour;
- add what all do in an hour, take off what a drain undoes, and see how often that goes into the job;
- cut the story into stretches when one comes later or leaves, and write what is done and what is left after each;
- find what one does alone from what all do and what the others do;
- count a job in days of one worker when all are alike and some leave;
- say what part of the job is done after some hours.

## Harder
- two times alone, the time together, or the part done by a time, drawn (1) → many like things, how long for all of them (2) → three workers (2, 3)
- what part is done after so many hours: one alone, then a helper (2) → both and a drain (3)
- one starts, the other joins: how long in all (3) → three who come one after another (4)
- both start, one leaves (3, 4) → all alike, some leave (3, 4)
- a pump and a drain, both from the start (2, 3) → the drain opened later, or found open after some hours (4) → a helper who comes, a drain that is shut, three stretches (5)
- all together and all but one alone, the last one asked (3, 4) → three known two by two, with a turn of its own, as
  one who joins later by `rates`, `job` and `late`, for the plain question is a stock exercise (5)
- two times alone and what one does more in an hour, the whole asked (3, 4); two times alone and all the things made together, one's share (2, 3)
- all 26, about: `work-time` 17 — 3 of two, 2 of three, 3 of many things, 3 of a late start, 3 of one or some who leave, 2 of a drain, 1 of three known two by two —,
  `work-alone` 3, `part-done` 3, `value` 3. Drawn: 9, all bars of the times alone. In the pool 14, 2, 2 and 3, seven of them drawn: no reference task asks
  `value`, many like things or three known two by two; this last is the pool's one task of difficulty 5.
- stories, each used once: pumps and a pool, printers and posters, two diggers and a ditch, robots that lay a floor, bees
  and a jar as a tale, folding paper boats, candles poured from wax, bakers and rolls, a mural, a stack of logs, a library to put in order, a snow path, mowing a park,
  a knitted blanket, bricks for a wall, a barn to paint, hay for horses, a ship unloaded by cranes, letters for a
  fair, a tent put up, a bath with its plug out, a printer that breaks, two teams and a bridge of blocks.
- numbers: pairs that come out whole — 3 and 6, 4 and 12, 6 and 12, 10 and 15, 12 and 24, 20 and 30, 18 and 9, 14 and 35; threes — 6, 10 and 15,
  10, 12 and 15, 12, 20 and 30. The size of the job at most 120 pieces.

## Examples
1. **Difficulty 1.** "Two pumps fill a pool. The bars show how many minutes each pump needs to fill the empty pool alone. Now both
   pumps work together. After how many minutes is the pool full?"
   Picture: `bars`, unit min — a bar "Pump A" of one part 20, a bar "Pump B" of one part 30. Solution: `bars`, a bar "1 min"
   of 3 units and 2 units, a brace with its number under each and 5 over them all.
   Answer: 12 (say the pool holds 60 buckets: A brings 3 each minute, B brings 2, together 5; 60 ÷ 5 = 12). Options: 5, 10, 12, 25, 50.
   Trap: 5 (stopped-early: gives the buckets of one minute); 10 (wrong-operation: takes 20 from 30); 25 (times-added: takes the
   middle of the two times); 50 (times-added: adds the two times).
   Given: solver `work`, `{"ask": "work-time"}`, givens `{"bars": "times"}`; number options.
2. **Difficulty 2.** "Three printers print the posters for a fair. Alone, the first printer would need 6 hours for all of them, the second 10
   hours and the third 15 hours. All three start together. After how many hours are the posters ready?"
   No picture and no scene. Solution: `bars`, a bar "1 h" of 5, 3 and 2 units, a brace with its number under each, 10 over them all.
   Answer: 3 (say there are 30 packets: 5 + 3 + 2 = 10 each hour, 30 ÷ 10 = 3). Options: 3, 6, 10, 30, 31.
   Trap: 6 (one-mover-only: leaves the first printer out, 30 ÷ 5); 10 (stopped-early: gives the packets of one hour); 30 (stopped-early: gives the size
   chosen for the job); 31 (times-added: adds the three times).
   Given: solver `work`, `{"ask": "work-time"}`, givens `{"times": [6, 10, 15]}`; number options.
3. **Difficulty 3.** "One digger can dig a ditch alone in 10 hours. Another digger would need 15 hours for the same ditch. The first one
   starts alone. After 5 hours the second one joins in. How many hours does the whole ditch take?"
   No picture and no scene. Solution: `bars`, a bar of two parts, 15 for the first five hours and 15 for the hours together, 30 over them.
   Answer: 8 (say the ditch is 30 metres: 3 and 2 metres each hour; after 5 hours 15 are left, 15 ÷ 5 = 3, 5 + 3 = 8). Options: 3, 8, 10, 11, 25.
   Trap: 3 (stopped-early: gives the hours together); 10 (one-mover-only: lets the first one go on alone); 11 (skipped-a-step: leaves out what is
   dug already, a whole ditch together takes 6, 5 + 6); 25 (times-added: adds 10 and 15).
   Given: solver `work`, `{"ask": "work-time"}`, givens `{"times": [10, 15], "late": [0, 5]}`; number options.
4. **Difficulty 4.** "A red, a blue and a green robot lay the floor of a hall. Together they need 4 hours. The bars show how many
   hours the red robot and the blue robot would need alone. How many hours would the green robot need alone?"
   Picture: `bars`, unit h — a bar "Red" of one part 6, a bar "Blue" of one part 20. Solution: `bars`, a bar "1 h" of 10, 3 and 2 units, a brace with its number under each, 15 over them all.
   Answer: 30 (say the floor has 60 tiles: together 15 each hour, red 10, blue 3, so green 2; 60 ÷ 2 = 30). Options: 2, 12, 22, 26, 30.
   Trap: 2 (stopped-early: gives the tiles green lays in an hour); 12 (one-mover-only: leaves out the blue robot, 60 ÷ 5); 22 (wrong-operation: takes 4 from 6 and
   20 together); 26 (times-added: adds 6 and 20).
   Given: solver `work`, `{"ask": "work-alone"}`, givens `{"bars": "times", "together": 4}`; number options.
5. **Difficulty 5.** "Three cranes can unload a ship. The red one and the blue one together need 9 hours. The blue one and the green one together need
   12 hours, and the red one and the green one 18 hours. How many hours do all three need together?"
   No picture and no scene. Solution: `bars`, three bars "R + B", "B + G" and "R + G" of 8, 6 and 4 units, a brace with its number over each, and a `total` of 18.
   Answer: 8 (say the ship holds 72 boxes: the pairs unload 8, 6 and 4 each hour, 18 in all; each crane is counted twice, so all three unload 9; 72 ÷ 9 = 8).
   Options: 4, 8, 9, 13, 39.
   Trap: 4 (pairs-not-halved: forgets that each crane stands in two pairs, 72 ÷ 18); 9 (number-from-text: gives the fastest pair's time); 13 (times-added: takes the middle of the
   three times); 39 (times-added: adds them).
   Given: solver `work`, `{"ask": "work-time"}`, givens `{"times": [9, 12, 18], "job": 2}`: three pairs at once are all the cranes twice, and unload two such
   ships; number options.

## Mistakes
- times-added: adds the times of those who work together, or takes the middle of them.
- one-mover-only: lets one work and leaves a helper, or the drain, out of the count.
- wrong-operation: takes one time from the other, or adds what the drain lets out.
- stopped-early: gives the pieces of one hour, the size of the job, or the hours of one stretch.
- skipped-a-step: leaves out what was done before the helper came or after one left, and counts the whole job again.
- added-for-scaled: adds hours as workers are added or taken away, where as many times more workers need as many times less time.
- number-from-text: gives one of the times told.
- pairs-not-halved: adds up what the three pairs do and takes it for what the three do, though each stands in two pairs.

## Ways
- one-minute-together: finds what is done in one hour by all together, and how many such hours the job takes. The goal of the topic.
- draw-bars: draws the job as a bar of so many pieces that every time goes into it, and colours what is done hour by hour.
- make-a-table: writes for each stretch who works, how much is done in it and how much is left. The goal where one joins or leaves.
- one-first: finds what one does in one hour, or how many days one worker alone would need, and then what is asked.
- try: checks the answer: how much has each one done in that time, and is it one whole job?

## How to explain
Will the job take longer when a helper comes? No, so adding the times cannot be right. Ask something smaller: how much is done
when one hour has gone by? Nobody told you how large the job is, so make it up. Choose a number of buckets, tiles or metres
that you can share by each of the times. Now see what each of them does in an hour, and put it together. If somebody comes later or
goes home, draw a line in your table there: how much is done, how much is left, who goes on? A drain works too, only the other way.
At the end, let everybody work for your time and see whether the job is just done.

## Pictures
- `bars` in a statement shows the times alone: one bar a worker, one part with its number, unit "min" or "h", two or three bars, a name of at most 8
  characters. The largest number is at most 6 times the smallest: that always fits, and much more leaves the short bar no room for its number. The statement says that the bars are times, and
  that a longer bar is a slower worker is for the child to see. When one worker is asked, the bars show the others.
- A drain is not drawn: a bar cannot say that it takes away; so it is told in words. A late start, one who leaves and the number of things to make are told in words beside the bars.
- Never drawn in a statement: 1/6 of the job, the job cut into pieces, or the size chosen: that is the key step.
- A task without a picture has no scene when the solver is `work`, and its solution's picture is given by itself: the job as a bar of at most 20 units, or parts with
  labels such as "1/6", one colour for each worker. A number of units stands on a brace, never inside them; a larger job is drawn as parts with their numbers, not as units. The hidden scene of `value` is the bar model that proves it.
- The words of the picture say each worker's time, never what is done in an hour. Nothing is read off.

## Questions
- `work-time` (work): how long, counted from the start, until the job is done; no members. Givens `times`, two or three whole numbers 1 to 1000, the hours each needs
  alone, or `{"bars": "times"}` where a scene shows them; or `rates`, what each does in an hour, a drain below zero, with `job`, which it needs, 1 to 10 000, and `late`, a list as long, 0 to 100, after how
  many hours each begins, 0 for one at least. Reads every bar; answers {number}; not proved where it is not whole. `[20, 30]`: 12. Four pumps alike and two more, `{"rates": [4, 2], "job": 36}`: 6.
- `work-time` with `times` or `bars` (work): it takes `late` as with rates; `job`, 1 to 10 000, how many like jobs there are, one if left out, each time then being that for one of
  them; and a time below zero, from -1000 to -1, for a drain that empties a full tank in so many hours. In a scene of bars all are workers, and only `late`, `leave` and `job` are added. `{"times": [10, 15], "late": [0, 5]}`: 8. `{"times": [4, 6], "job": 20}`, boats folded in
  4 and in 6 minutes: 48. `{"times": [4, -6]}`: 12. Three pairs of the same three workers, `{"times": [9, 12, 18], "job": 2}`: 8. No proof of a job never done, nor of a drain
  that opens before there is anything to let out.
- given `leave` (`work-time`): with `times`, `bars` and `rates` alike, a list as long as the workers, `null` for one who stays, else the hour, 1 to 100, counted from
  the start, at which that one stops, later than its `late`; refused where all leave or none does; a drain that leaves is shut. No proof where the job is done before one leaves, or just then, for that fact would not be needed. `{"times": [10, 15], "leave": [2, null]}`: 12. Six
  painters, 60 days of one painter, two go after 4 days, `{"rates": [4, 2], "job": 60, "leave": [null, 4]}`: 13.
- `work-alone` (work): how long the one worker given as "?" needs alone; givens `times` with one "?" and no drain, and `together`, or `{"bars": "times", "together": …}` with the others drawn;
  answers {number}; all begin at once. Ten hours and "?", together 6: 15.
- `part-done` (work): what part of the job is done after some hours; question member `at`, 1 to 1000 hours from the start; givens `times` or `{"bars": "times"}`, one to three
  workers, with `late`, `leave` and a drain in `times` as above, no `job` and no `rates`; answers {text}, "2/3", in lowest terms; refused where the job is done by then or nothing is, where a `late` or a `leave` is not
  before `at`, for that fact would not be needed, and where two options name one part. Times 10 and 15, `"at": 4`: "2/3". Times 4 and -6, `"at": 3`: "1/4".
- `value` (bars): the number the one "?" stands for; no members, no givens; reads every bar, unit and brace; answers {number}. A tank of 12 units, pump A 2 units an hour, pump B 1, between their ends
  30 litres: 360 litres. Two who make a thing in 3 and in 5 minutes, bars of 5 and 3 units, 48 in all: 30 for the first. The units are the writer's, from the times told.
- What the words must tell: that each works equally fast all the time, that a tank is empty or full at the start, what "alone" means. That three pairs
  are all three workers twice, and that each of the three does something, is the writer's to see: two pairs do more in an hour than the third.

## Not allowed
- two parts of unlike names added as a sum, 1/6 + 1/3: the job gets a size; the hint which size, or what is done in an hour, after difficulty 1;
- litres each minute told for all, with nothing more to find: grade 4's; one worker alone, or several alike and nobody who comes or goes;
- an answer that is no whole number of hours or minutes; a time of day as the answer; a job of more than 120 pieces;
- `work-alone` at difficulties 1 and 2, `value` at 1, `part-done` from 4, three known two by two before 5; more than three stretches;
- grass that grows while it is eaten; a tank that runs over or a leak that does harm;
- a worker who gets tired, is lazy, is sent away or paid less; children who work for hours: robots, pumps, printers, grown-ups; a race;
- names or bars that say who is the better one.
