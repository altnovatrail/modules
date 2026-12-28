---
id: clocks
title: Clocks
prerequisites: [patterns]
kinds: [clock]
picture: 50
solver: clock
questions: [drift-gap, drift-pair, drift, real-among, there-and-back, hands, time-after, time-before]
read_off: []
answer: both
limits: {clocks: 4, marks-only-faces: {most: 0, until: 2}, "asks:drift-pair": {most: 0, until: 2}, "asks:there-and-back": {most: 0, until: 2}, "asks:hands": {most: 0, until: 2}, "asks:real-among": {most: 0, until: 1}, "asks:time-after": {most: 0, from: 4}, "asks:time-before": {most: 0, from: 4}}
told:
  - {says: '12 hours (?:ahead|behind|fast|slow)', until: 3}
---

## Idea
Two clocks go wrong at once, and each goes wrong by the same every hour. One gains 3 minutes each hour and the other loses 2. In one hour they come 3 + 2 = 5 minutes apart, so a whole hour lies between them after 60 ÷ 5 = 12 hours. The two errors make one sum, and that is the step of the topic: ask what one hour does to BOTH. If both clocks gain, one 5 and the other 2, only the gap of 3 grows. The olympiad step is the way back from two wrong faces. Nobody knows the time, but the two clocks show 8:20 and 7:50, one gains 2 minutes each hour and the other loses 4. They are 30 minutes apart, 6 for each hour, so 5 hours have gone. The first clock is 10 minutes fast, and it is really 8:10. The same thought serves a flight there and back between towns whose clocks differ: the hours that the clocks add on one way they take off on the other, so both ways together tell the true time of flying. It serves the two hands as well, which both turn: from noon to midnight the long hand goes round 12 times, but it meets the short one only 11 times, for the short one runs on. A long time in minutes is told in hours first: 500 minutes are 8 hours and 20 minutes. Grade 4 has one wrong clock, when two that part are so far apart, and clocks in a mirror; that gap is only the first step here, and then the two are read back, set on purpose, or right again together. Two people on a road are motion's, weekdays and any other cycle remainders', two lights that flash together gcd-lcm's.

## The learner can
- find what one hour does to two wrong clocks, whether they go wrong opposite ways or the same way;
- find how many hours have gone from how far apart two wrong clocks are, and so the real time;
- set a clock wrong on purpose, so that it is right at a time to come;
- find the real time from three clocks when only the size of each error is known;
- split a time there and back into the way itself and the hours the clocks differ;
- count how often the hands meet, stand opposite or make a right angle;
- tell a long time in minutes as hours and minutes, over noon and midnight;
- say when two wrong clocks are both right again.

## Harder
- two clocks set right together: after how many hours, or at what time, are they so far apart (1, 2) → both show the right time again at once (4, 5). Grade 4 asks the first step, so the pool has two such tasks at most, each with rates of its own, a gap told in minutes, a start other than noon and a story grade 4 has not
- two wrong faces now: the real time (3, 4) → when they were set right (4) → over midnight, with marks alone on the faces (4, 5)
- a clock that loses is set so that it is right in the morning (2, 3) → one that gains (3) → a clock set wrong on purpose: when it is right (3) → two clocks set at one moment, how far apart must they be (4)
- 200 or 500 minutes after a time (1, 2) → 1000 minutes, over midnight (2, 3) → the start, so many minutes earlier (1 to 3)
- three clocks, wrong by 5, 10 and 20 minutes, nobody knows which way (2, 3) → four clocks (4)
- there and back between two towns: how long one way takes (3) → by how many hours the clocks differ (4)
- the hands meet from noon to midnight (3) → they stand opposite, or meet in a whole day (3, 4) → make a right angle in an afternoon (4) → in a day and a half (5)
- a spread of the 26: four of two clocks and their gap or their next right time, seven read back from two faces, four set on purpose, four of long minutes, three of three or four clocks, two there and back, two of the hands
- Stories, one a task: two station clocks, a watch and a wall clock, a clockmaker's window, a harbour office, a night baker, a bread oven, a spider's web, a flight to a far island, twins with two alarm clocks, a lamp that goes out by itself, a weather station on a hill

## Examples
1. **Difficulty 1.** "Two clocks are set right at the same moment. The green clock gains 3 minutes each hour. The orange clock loses 1 minute each hour. After how many hours are the two clocks first 24 minutes apart?"
   No picture. Hidden scene: `clock`, two faces "Green" and "Orange", each with its `color`, both 10:00. Solution: "Green" 4:18 and "Orange" 3:54, six hours later.
   Answer: 6 (in one hour they come 3 + 1 = 4 minutes apart; 24 ÷ 4).
   Options: 6, 8, 12, 20, 24.
   Trap: 8 (one-mover-only: lets the green clock alone go wrong, 24 ÷ 3); 12 (reversed-relation: lets the orange clock gain too, 3 − 1 = 2 minutes each hour); 20 (drift-once: takes the 4 minutes of one hour off once); 24 (one-mover-only: lets the orange clock alone go wrong).
   Given: `{"ask": "drift-gap", "want": "hours"}`, givens `{"off": [3, -1], "apart": 24}`.
2. **Difficulty 2.** "A spider begins a new web in the morning. The clock shows the time when it begins. It works for 500 minutes without a rest. What does the clock show when the web is ready?"
   Picture: `clock`, one face with every number, 7:50. Solution: three faces, 7:50, 3:50 and 4:10.
   Answer: 4:10 (500 minutes are 8 hours and 20 minutes; 8 hours after 7:50 it is 3:50, and 20 minutes later 4:10).
   Options: 3:70, 4:10, 6:10, 11:30, 12:50.
   Trap: 3:70 (past-sixty: adds 20 to 50 and keeps the hour); 6:10 (past-twelve: takes 10 off 16:10, not 12); 11:30 (reversed-relation: goes 8 hours 20 minutes back); 12:50 (hour-as-hundred: takes 500 minutes for 5 hours).
   Given: `{"ask": "time-after"}`, givens `{"steps": [{"minutes": 500}]}`.
3. **Difficulty 3.** "Mira's alarm clock loses 4 minutes each hour. She wants it to show the right time at 7:00 tomorrow morning. She sets the clock when it is really 10:00 in the evening. What time must she set it to?"
   No picture. Hidden scene: `clock`, one face, 10:00. Solution: two faces, "Real" 10:00 and "Alarm" 10:36.
   Answer: 10:36 (from 10:00 to 7:00 it is 9 hours; the clock will lose 9 × 4 = 36 minutes, so it starts 36 minutes ahead).
   Options: 7:36, 9:24, 10:04, 10:12, 10:36.
   Trap: 7:36 (now-for-then: adds the 36 minutes to the morning, not to the evening when she sets it); 9:24 (reversed-relation: sets a slow clock back); 10:04 (drift-once: adds the 4 minutes of one hour alone); 10:12 (past-twelve: takes 7 from 10 for 3 hours).
   Given: `{"ask": "drift", "want": "set-to"}`, givens `{"loses": 4, "right": "7:00"}`.
4. **Difficulty 4.** "The red clock gains 5 minutes each hour, and the blue clock loses 4 minutes each hour. This morning both were set right at the same moment. The picture shows them now, in the afternoon. What is the real time?"
   Picture: `clock`, two faces with every number, "Red" 4:45 and "Blue" 4:00, each with its `color`. Solution: three faces, "Red" 4:45, "Real" 4:20 and "Blue" 4:00.
   Answer: 4:20 (45 minutes apart, 5 + 4 = 9 for each hour: 5 hours; the red clock is 5 × 5 = 25 minutes fast).
   Options: 4:00, 4:20, 4:40, 5:10, 11:20.
   Trap: 4:00 (one-mover-only: gives all of the gap to the red clock, as if the blue one were right); 4:40 (drift-once: takes the 5 minutes of one hour off the red clock); 5:10 (reversed-relation: goes on from a fast clock, not back); 11:20 (now-for-then: gives the time when both were set right, 5 hours before).
   Given: `{"ask": "drift-pair", "want": "true"}`, givens `{"off": [5, -4]}`.
5. **Difficulty 5.** "Two clocks in a clockmaker's window have hands and the numbers 1 to 12. He sets both right at noon and never touches them again. The tall clock gains 2 minutes each hour. The round clock loses 5 minutes each hour. After how many days do both first show the right time at the same moment?"
   No picture. Hidden scene: `clock`, "Tall" and "Round", both 12:00. Solution: the same two faces.
   Answer: 30 (12 hours are 720 minutes; the tall clock is right after 720 ÷ 2 = 360 hours, every 15 days; the round one after 720 ÷ 5 = 144 hours, every 6 days; both after 30 days).
   Options: 6, 10, 15, 30, 60.
   Trap: 6 (one-mover-only: waits for the round clock alone); 10 (reversed-relation: lets both run ahead, 5 − 2 = 3 minutes each hour, and 720 ÷ 3 = 240 hours); 15 (one-mover-only: waits for the tall clock alone); 60 (past-twelve: waits until each is 24 hours wrong, 30 days and 12 days).
   Given: `{"ask": "drift-gap", "want": "right", "in": "days"}`, givens `{"off": [2, -5]}`.

## Mistakes
- drift-once: takes the minutes of one hour for the error of all the hours, or takes them off once.
- one-mover-only: lets one of the two clocks go wrong and the other be right, or one hand turn and the other stand still.
- hour-as-hundred: takes an hour for 100 minutes, 500 minutes for 5 hours.
- past-sixty: goes on past 60 minutes and keeps the old hour.
- past-twelve: takes the smaller hour from the larger, 10 to 7 as 3 hours, takes 10 off for 12, or forgets that a face is right again after 12 hours.
- misread-hands: names the hour that the short hand is coming to, or swaps the hands.
- now-for-then: gives the time of another moment: when the clocks were set right, or when they are to be right.
- reversed-relation: takes a slow clock for a fast one, goes on where it must go back, or takes away where two errors add up.

## Ways
- one-minute-together: asks what one hour does to both clocks together, or to both hands, and how many such hours make the whole. The topic's own way.
- make-a-table: writes for each hour the real time and beside it what each clock shows, until the two are as far apart as the task says.
- work-backwards: starts from the two faces, finds the gap, the hours and then the real time.
- through-the-hour: changes long minutes into hours, goes on by the whole hours and then by the minutes left.
- count-in-steps: counts on by the days after which each clock is right again, until both land on one day.

## How to explain
Do not ask first which clock is right. None is. Ask what one hour does to them. The fast clock runs a little ahead, the slow clock falls a little behind, so the gap between them opens from both sides. How much does it open in one hour? Then see how often that goes into the whole gap: so many hours have gone. Now each clock can be put right by itself, and both must tell the same time. That is your check. For the hands do the same. Both of them turn, so the long one has to run a bit further than a full round before it catches the short one again.

## Pictures
- `clock` shows one to four faces, two in a row on a phone. `face` is numbers, or quarters; ticks alone from difficulty 3. A label has at most 8 characters and is a name that the statement uses. A clock called by a colour has that `color`, its rim, blue when left out; the picture's words tell the label alone, never the colour.
- The picture shows what cannot be guessed from the words: two wrong faces now, three clocks in a window, the time when something begins. What a clock gains or loses, the part of the day and "set right" stand in the statement alone.
- But for twelve o'clock, no face of a statement shows a time whose hands lie one on the other or nearly so, as 1:05, 2:11 or 9:50: the long hand hides the short one.
- Left out: the real time beside two wrong clocks, the gap in minutes, a face already turned back, the hands at a meeting. The solution puts the real time between the two wrong ones.
- Half of the tasks have no picture: the statement gives every time, and the scene is the clock of the time told.
- Nothing is read off: the words of the picture say where the hands point, never a time.

## Questions
- `drift-gap` (clock): one or two clocks set right together at the time of the scene, that go wrong by givens `off`, minutes each hour, below nought in the data for a slow clock. `want` `"apart"` with givens `hours`, `"hours"` or `"time"` with givens `apart`, 1 to 720 minutes; `"time"` under 12 hours on. Answers `{number}`, a time as `{text}`. Both faces show one time. For 3 and −2, 60 apart: 12 hours. A gap that closes takes as long as one that opens, so `"time"` also says when a clock set wrong on purpose is right, and `"apart"` how far apart two clocks must be set. "hours" are not proved unless whole. Refused: two that go wrong alike.
- `drift-gap` with `want` `"right"`: after how many hours both clocks, on faces of 12 hours, first show the right time at the same moment; the hours are not proved unless whole; question member `in`, `"days"`, refused unless whole; givens `off` alone, one clock or two. It is the first number of hours, more than none, at which each has gone wrong by a whole number of times 720 minutes: 720 shared by the largest number that goes into both rates. Answers `{number}`. For 2 and −5: 720 hours, 30 days; for 6 and −4: 360 hours, 15 days.
- `drift-pair` (clock): two clocks set right together some time ago and read now. The scene is two faces, each what a wrong clock shows; givens `off`, two different whole numbers, −59 to 59, 0 for a clock that is right, in the order of the clocks. Question member `want`: `"true"`, the real time now, or `"set"`, the time when both were right, a `{text}` "H:MM"; `"hours"`, how many hours have gone, a `{number}`. The gap is the shorter way round the face, under 6 hours; the hours are the gap shared by the difference of the rates. Refused: two faces alike or 6 hours apart; the clock that should be ahead is behind; a "?" or a mirror. Not proved: "true" or "set" that is no whole minute, "hours" that are not whole; so with "true" the writer sees to whole hours. For 4:45 and 4:00 with [5, −4]: 5 hours, really 4:20, set right at 11:20.
- `drift` with `want` `"set-to"`: what a clock must be set to now, so that it is right later. The scene is one face, the real time now; givens `right`, "H:MM", under 12 hours on, and one of `gains` and `loses`, with `unit` as for `drift`. Answers `{text}`: the time now, and the hours between times the minutes, on for a slow clock and back for a fast one. 10:00, right at 7:00, loses 4: "10:36"; gains 4: "9:24".
- `real-among` (clock): the real time by three or four wrong clocks when nobody knows which is fast and which is slow, nor which error is whose. The scene is the faces; givens `wrong`, as many different whole numbers as there are clocks, 0 to 59, by how many minutes some clock is wrong. Tries every minute of the 12 hours; the errors of the clocks, each the shorter way round, must be the numbers of `wrong` in some order. Answers `{text}`; not proved when none or several times fit, as 8:50, 9:05 and 9:20 with [5, 10, 20], which fit 9:00 and 9:10. Faces 8:50, 9:05 and 9:25 with [5, 15, 20]: "9:10".
- `there-and-back` (clock): the scene is four faces in this order: the start by the clock at home, the landing by the clock there, the start there, the landing at home. The way takes as long there as back. Question member `want`: `"way"`, how long one way takes, or `"ahead"`, by how much the clocks there are ahead. Givens none. Each way seems to last less than 12 hours, read from start to landing; the way is half of the sum, the lead half of the gap, the way there the longer. Answers a `{text}`, "4 hours", as `duration` does. Refused: no whole minute, a landing at the time of its start, or `"ahead"` unless the way there seems the longer. 10:00, 5:00, 1:00 and 2:00: they seem to last 7 hours and 1 hour, so the way is 4 hours, and the clocks there are 3 hours ahead. The faces cannot tell more, so the statement gives the parts of the day, and each landing is later by its clock than the start.
- `hands` (clock): how many times the two hands make a figure. The scene is one face, the start; question member `make`: `"together"`, one on the other, `"opposite"`, one straight line, or `"right-angle"`; givens `hours`, a whole number from 1 to 48. The moment of the start is not counted, that of the end is. Answers `{number}`. From 12:00 in 12 hours: together 11, opposite 11, right angle 22; right angles in 6 hours 11, in 24 hours 44.
- `time-after`, `time-before` (clock): the time so many `steps` after or before the face. Givens `steps`, one to three, each of `hours` to 12 and `minutes` to 1440, as `[{"minutes": 1000}]`. Answers `{text}`.
- What the words must tell and no solver proves: that a clock goes wrong by the same each hour, that nobody sets it again, morning, afternoon or next day, and that the first or the last moment counts.

## Not allowed
- one wrong clock and what it shows or what is the real time, the hours of one flight, clocks in a mirror, clips in seconds, when two wrong clocks show the same as each other again: grade 4 asks them; a clock wrong by one number of minutes and nothing else: grade 3's;
- angles in degrees, "how wide is the angle", the exact minute when the hands meet, which is no whole one;
- drift-pair, there-and-back and hands before difficulty 3, real-among before 2, time-after and time-before after 3, a face with marks alone before 3;
- that a clock 12 hours ahead looks right, told after difficulty 3; a wrong option that names the same time as the key;
- a gap of 6 hours or more on two faces; a real time between two minutes;
- the 24-hour clock: say "in the evening", "the next morning"; a display with digits, or how many times a digit shows (digits, enumeration);
- strokes of a bell, posts and breaks; two who walk or drive (motion); weekdays and dates (remainders);
- real towns, countries or time zones, summer time; a child who is late and scolded.
