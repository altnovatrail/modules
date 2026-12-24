---
id: clocks
title: Clock times
prerequisites: [digits]
kinds: [clock, timeline]
picture: 60
solver: [clock, timeline]
questions: [time-after, time-before, duration, real-time, next-clock, first-after, wait, slot-start, longest-gap]
read_off: []
answer: both
limits: {clocks: 4, marks-only-faces: {most: 0, until: 3}, "asks:real-time": {most: 0, until: 1}, "asks:wait": {most: 0, until: 2}, "asks:slot-start": {most: 0, until: 2}, "asks:longest-gap": {most: 0, until: 2}}
told:
  - {says: 'hour (?:has|is) 60 minutes', until: 1}
---

## Idea
An hour has 60 minutes, not 100, so times are not added and taken away in columns. The way over an
hour is a stop at the whole hour. A ferry comes in at 12:10 after 2 hours 35 minutes: 2 hours back is
10:10, 10 minutes back is 10:00, and the 25 minutes still to go lead to 9:35. In a column a child
gets 9:75, which no clock shows. The same stop finds how long: from 10:48 to 11:00 is 12 minutes, to
3:00 is 4 hours, to 3:10 is 10 minutes more, 4 hours 22 minutes in all. The olympiad step is the way
back through a whole hour with hours and minutes at once, and then a second thought on top of it: a
stop on the way that does not count, two clocks that are wrong in different ways, a bus that comes
again and again, a time when two friends are both free. A clock that is 9 minutes slow shows an
earlier time than the real one, so the real time is 9 minutes later. Grade 2 reads the hands, moves a
time on in fives, crosses one hour and finds a plain duration; grade 3 goes on from there, to the
single minute, backwards and in two or three thoughts. How far somebody walks in that time is motion's.

## The learner can
- read a clock to the minute, and say a time in digits;
- go some hours and minutes on or back from a time, stopping at the whole hour;
- go on from 12 to 1 and back from 1 to 12, at noon and at midnight;
- find how long something lasts from its start and its end, and take a stop off it;
- change 1 hour 20 minutes into 80 minutes, and 95 minutes into 1 hour 35 minutes;
- find the start of a thing from its end when two or three parts follow one another;
- find the real time from a clock that is fast or slow, and what another wrong clock shows then;
- write down the times of a bus that leaves again after the same minutes, and find the wait;
- read a line of time with bars, and find the first stretch when everybody is free for long enough.

## Harder
Keep about 4 tasks of time-after, 5 of time-before, 4 of duration, 2 or 3 of real-time, 5 of a line of
time or a bus, and 1 of a row of clocks.
- hours and minutes on (1) → hours and minutes back (2) → back past 12 (2 and 3)
- minutes in fives (1 and 2) → minutes one by one (from 3)
- one step → two parts one after the other, forwards (2) → two or three parts, backwards from the end (3 and 4)
- how long from start to end (2) → how long in minutes, over an hour (3) → less one stop (4) → less two stops (5)
- a clock that is fast or slow, its real time (2) → what it shows at a real time (3) → two wrong clocks, one read from the other (4)
- the first bus after a time (2) → the wait (3) → the wait, then the ride, and the time of arrival (4)
- a line of time, two rows: the longest free stretch (3) → the first start that fits a game (4) → three rows (5)
- a row of clocks that move on by hours and minutes, over 12 (2)
- a face with every number → only 12, 3, 6 and 9 (from 3) → marks only (4 and 5)
- Stories, one a task: a ferry, a loaf in the oven, a long film, a night train, a lantern walk, eggs under a
  lamp, a kite day, a clock in the hall and one in the kitchen, a cable car, a tide pool, a radio play,
  a museum with a closing time, paint that dries, a school play with a break, two friends and one ball.

## Examples
1. **Difficulty 1.** "A ferry leaves at the time on the clock. The trip takes 1 hour 45 minutes. When does the ferry arrive?"
   Picture: `clock` — one face with every number, time 9:35. Solution picture: three faces, 9:35, 10:35 and 11:20.
   Answer: 11:20 (one hour on is 10:35, 25 minutes to 11:00, 20 more).
   Options: 11:20, 10:20, 10:80, 7:50, 12:20.
   Trap: 10:20 (past-sixty: goes on 1 hour, then 45 minutes over the whole hour, and keeps the 10); 10:80 (hour-as-hundred: adds 9:35 and 1:45 in columns); 7:50 (reversed-relation: goes back, not on); 12:20 (misread-hands: takes the start for 10:35, the hour the short hand is coming to).
   Given: `{"ask": "time-after"}`, givens `{"steps": [{"hours": 1, "minutes": 45}]}`; text options.
2. **Difficulty 2.** "A puppet play lasts 1 hour 50 minutes. It ends at the time on the clock. When does the play begin?"
   Picture: `clock` — one face with every number, time 1:20. Solution picture: three faces, 1:20, 12:20 and 11:30.
   Answer: 11:30 (one hour back is 12:20, 20 minutes to 12:00, 30 more).
   Options: 11:30, 12:30, 12:20, 3:10, 11:70.
   Trap: 12:30 (past-sixty: crosses the whole hour and keeps the 12); 12:20 (stopped-early: takes the hour back and leaves the minutes); 3:10 (reversed-relation: goes on, not back); 11:70 (hour-as-hundred: takes 50 from 12:20 in columns).
   Given: `{"ask": "time-before"}`, givens `{"steps": [{"hours": 1, "minutes": 50}]}`; text options.
3. **Difficulty 3.** "The first bus leaves the farm at 7:20. After that, a bus leaves every 35 minutes. Omar comes to the stop at 9:10. How many minutes does he wait for a bus?"
   No picture. Hidden scene: `timeline`, unit clock, from 7:20 to 9:40, one row, label Bus, `first` 7:20, `every` 35; the solution draws it.
   Answer: 30 (7:20, 7:55, 8:30, 9:05, 9:40; from 9:10 to 9:40).
   Options: 5, 20, 25, 30, 40.
   Trap: 5 (reversed-relation: how long ago the bus before left); 20 (hour-as-hundred: goes 7:55, 7:90, 8:25, 8:60, 8:95, 9:30); 25 (half-checked: keeps the 35 minutes but counts them from 9:00); 40 (stopped-early: finds the bus at 9:40 and gives its minutes, not the wait).
   Given: `{"ask": "wait", "of": "Bus", "at": "9:10"}`, no givens; number options.
4. **Difficulty 4.** "Clock A is 12 minutes fast. Clock B is 9 minutes slow. The picture shows clock B. What does clock A show now?"
   Picture: `clock` — one face with every number, label B, time 2:47. Solution picture: three faces, B 2:47, the real time 2:56, and A 3:08.
   Answer: 3:08 (the real time is 9 minutes later, 2:56; clock A is 12 minutes ahead of it).
   Options: 3:08, 2:56, 2:50, 2:68, 4:08.
   Trap: 2:56 (stopped-early: gives the real time); 2:50 (reversed-relation: takes the 9 minutes of the slow clock back); 2:68 (past-sixty: goes on past 60 minutes); 4:08 (misread-hands: reads clock B as 3:47, the hour the short hand is coming to).
   Given: `{"ask": "time-after"}`, givens `{"steps": [{"minutes": 9}, {"minutes": 12}]}`; text options. It needs the range of minutes one by one; with 2:45, 10 and 15 the solver proves 3:10 today.
5. **Difficulty 5.** "A family sets off on a walk at 10:48 in the morning. They stop for 20 minutes, and later for 35 minutes. They are home at 3:10 in the afternoon. How long do they really walk?"
   No picture. Hidden scene: `clock` — two faces, 10:48 and 3:10. Solution picture: four faces, 10:48, 11:00, 3:00 and 3:10.
   Answer: 3 hours 27 minutes (12 minutes, 4 hours and 10 minutes are 4 hours 22 minutes; the stops are 55 minutes; 4 hours 22 minutes less 55 minutes).
   Options: 3 hours 27 minutes, 4 hours 22 minutes, 3 hours 47 minutes, 4 hours 5 minutes, 3 hours 67 minutes.
   Trap: 4 hours 22 minutes (stopped-early: leaves the stops in); 3 hours 47 minutes (stopped-early: takes off the second stop alone); 4 hours 5 minutes (hour-numbers-only: takes 10 to 3 for 5 hours, then the stops off); 3 hours 67 minutes (hour-as-hundred: takes 55 from 4 hours 22 minutes as from 422).
   Given: `{"ask": "duration"}`, givens `{"without": [{"minutes": 20}, {"minutes": 35}]}`; text options.

## Mistakes
- hour-as-hundred: takes an hour for 100 minutes: 9:35 and 1:45 as 10:80, 12:10 less 35 minutes as 11:75, 1 hour 20 minutes as 120 minutes.
- past-sixty: goes on past 60 minutes, or crosses the whole hour and keeps the old hour, on the way on or back.
- hour-numbers-only: finds how long by the hour numbers alone, 10 to 3 as 5 hours, when the minutes differ.
- past-twelve: stops at 12, or takes the smaller hour from the larger, 10 to 3 as 7 hours, instead of going on from 12 to 1.
- reversed-relation: goes on for "before" and back for "after", takes the minutes of a slow clock back, or gives how long ago the last bus left.
- stopped-early: gives a time on the way: after the hours alone, before the last part, the real time where another clock is asked, the whole trip with its stops.
- misread-hands: names the hour the short hand is coming to, or swaps the hands.
- half-checked: keeps one of two rules: both friends are free but not for long enough, long enough but one is busy, the right minutes between buses but from the wrong start.

## Ways
- through-the-hour: goes to the nearest whole hour first, then takes the hours, then the minutes left. The topic's own way, for every time and every duration here.
- draw: draws a line of time, marks the whole hours on it and writes the jumps above. Good for two or three parts, for stops, and where there is no picture.
- count-in-steps: writes the times of a bus or a row of clocks one after another, each the same minutes on. Good for the first bus after a time and for the wait.
- work-backwards: starts from the end time and takes the last part off first. Good for when to set off, and for a day of three parts.

## How to explain
Draw a long line and put the whole hours on it. Start where the task starts. If you go on, hop to the
next whole hour first and say how many minutes that took. Then hop the hours, then the minutes that
are left. Going back, do the same the other way. Never add a clock
time in columns: after 59 minutes comes a new hour, not 60 and more. For a clock that is wrong, ask
first: what is the real time? A slow clock is behind, so the real time is later; a fast clock is ahead,
so it is earlier. Write the real time down, and only then go on to the next clock.

## Pictures
- `clock`: one face with the time the task starts from, 2 to 4 for a row or a start and an end. `face`
  numbers, quarters from difficulty 3, or ticks at 4 and 5. A `label` only where the statement names
  the clock. A "?" face only as the last of a row, or as the place of the answer.
- Picture options of time-after, time-before, real-time and next-clock: five faces of one kind, one of
  them right, the others an hour off, the hands swapped, or the time before the last step; no two of them
  less than 5 minutes apart, which the eye does not tell.
- `timeline`: style bars, unit clock. For slot-start and longest-gap, 2 or 3 rows, a child or a room
  each, 1 to 3 bars a row, `means` busy or free, marks every 5, 10 or 20 minutes, no more than 48 of
  them. The picture names every bar's start and end, never the free stretch.
- A bus is never drawn in the statement: its row shows every time it leaves, and so the answer. Its
  scene is hidden, from the first bus to the one after the time asked, with no step.
- A line of time writes clock times, so it never runs over 12:59 into 1:00, and never past 12:59.
- Eight or nine tasks go without a picture: the statement gives every time. The hidden scene of a clock
  question is the clock of the time it starts from, or its two clocks.
- The solution's picture shows the start, the whole hours passed and the end side by side, or the line of
  time with the bus. Nothing here is read off: no task asks what time a clock shows.

## Questions
- `time-after` (clock): the time some steps after the clock's; question member `clock`, the label, only where more than one shows a time; givens `{"steps": [{"hours"?, "minutes"?}, …]}`, one to three, `hours` 0 to 12; reads the clock and the "?" face, if there is one; the answer is a {text} "H:MM", H from 1 to 12, or a {letter} with picture options. The steps go one way, all on or all back: from a slow clock to a fast one is on twice, from a fast one to a slow one is back twice, and no other two wrong clocks are asked.
- `time-before` (clock): the same, the steps taken back; "the lesson is at 4:05, the way takes 25 minutes, and her clock is 8 minutes slow: what does it show when she must go?" is `{"steps": [{"minutes": 25}, {"minutes": 8}]}`, 3:32.
- `real-time` (clock): the real time of a clock that is wrong; givens `{"fast": m}` or `{"slow": m}`; the answer is a {text}, or a {letter}.
- `duration` (clock): how long from one clock to a later one, under 12 hours; question members `from`, `to` and `in`: "minutes"; the answer is a {text} "4 hours 22 minutes", or with `in` a {number} of minutes. Picture options are refused.
- lacks range (clock): minutes one by one, now multiples of 5, for the clock's time and for `steps`, `fast` and `slow` (1 to 59) of time-after, time-before, real-time and duration: 2:47, 9 minutes and 12 minutes on give "3:08".
- lacks range (clock): `duration` with `in` "minutes" up to 300, now 100: from 9:40 to 12:05 is 145.
- lacks given `without` (clock): for `duration`, `{"without": [{"hours"?, "minutes"?}, …]}`, one to three stretches inside the trip that do not count, `hours` 0 to 11 and `minutes` 0 to 59, each stretch more than 0; the answer is the duration less their sum, in the same words, or in minutes with `in`; refused when they are together as long as the trip or longer. From 10:48 to 3:10 without 20 and 35 minutes: "3 hours 27 minutes".
- `next-clock` (clock): the time after the last of a row that moves on by one step; no members, no givens; reads every face of the row, which may stand at any minute; the answer is a {text}, or a {letter}: 7:12, 8:36, 10:00, then "11:24".
- `first-after` (timeline): the first bus at a time or after it; question members `of`, the row's label, and `at`, a clock time; no givens; reads the row; the answer is a {text}. From 7:20 every 35 minutes, at 9:10: "9:40".
- `wait` (timeline): how long one who comes at `at` waits; members and scene as first-after; the answer is a {number} of minutes. Never a time when a bus leaves, for the wait is then 0.
- `slot-start` (timeline): the earliest start of the scene's `slot`, a stretch of so many minutes, when all are free; no members, no givens; reads every bar and the slot; the answer is a {text}. From 3:00 to 6:20, Ana busy 3:00 to 3:40 and 4:40 to 5:00, Ben 3:20 to 4:00 and 5:20 to 5:40, a game of 40 minutes: "4:00".
- `longest-gap` (timeline): the longest stretch when all are free; as slot-start, with no slot; the answer is a {number} of minutes.

## Not allowed
- a clock time read and no more, or minutes added within one hour: those are the grades' before;
- a way, a speed, or two who walk towards each other: motion's;
- how many buses leave, strikes, rounds or lessons with breaks between them, where the step is points or gaps: posts-and-gaps'; when two buses leave together again: remainders';
- the 24-hour clock, seconds, a duration of 12 hours or more, or an answer that hangs on morning or evening;
- a wrong option such as 13:05 beside the key 1:05: it names the same time;
- more than three steps, more than four faces, more than three rows, a line of time over 12:59;
- a wrong clock at difficulty 1, a wait or a line of time with bars before difficulty 3, faces with marks only before 4;
- "an hour has 60 minutes" told after difficulty 1;
- a clock or a bar the question does not read, and a fact from outside the task, such as when a real train goes.
