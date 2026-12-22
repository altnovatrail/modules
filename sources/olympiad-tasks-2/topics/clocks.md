---
id: clocks
title: Clock times and durations
prerequisites: [digits]
kinds: [clock]
picture: 80
solver: clock
questions: [read-time, which-clock, next-clock, how-long, time-after, time-before, duration, real-time]
read_off: [read-time, which-clock]
answer: both
limits: {clocks: 4, marks-only-faces: {most: 0, until: 3}, asks:real-time: {most: 0, until: 2}, asks:duration: {most: 0, until: 2}}
told: [{says: 'hour (?:has|is) 60 minutes', until: 2}]
---

## Idea
The long hand of a clock tells the minutes: each number it points at is 5 more minutes, so at 3
it is quarter past, at 6 half past and at 9 quarter to. The short hand tells the hour it has
passed. The learner reads a clock to five minutes, finds the time some minutes or hours and
minutes later or earlier, finds how long something lasts from one clock to another, and the real
time on a clock that is fast or slow. The olympiad steps are four. The long hand at 9 means 45
minutes, not 9. After 55 minutes comes the next hour, since an hour has 60 minutes, and 4:50 and
25 minutes is 5:15, not 4:75. A duration from 10:40 to 12:05 is not 2 hours. A clock that is fast
shows a later time than the real one, so its time is taken back, not on.

## The learner can
- tell the short hour hand from the long minute hand, and name the hour the short hand has passed;
- read the minutes in fives: the long hand at 1 is 5 minutes, at 3 quarter past, at 6 half past,
  at 9 quarter to (45 minutes past);
- add or take away minutes in fives, crossing the hour: 60 minutes make one hour;
- add hours and minutes one after the other, and do two or three steps one after another;
- find how long it is from one time to a later one: count on to the next o'clock, then the whole
  hours, then the minutes;
- say what a clock shows when it is fast or slow, and turn it back or on to the real time;
- follow a row of clocks that move on by the same minutes each time.

## Harder
- o'clock and half past → quarter past and quarter to → any five minutes
- minutes later within the hour → crossing the hour (4:50 and 25 minutes) → crossing 12
- later → earlier → how long from one clock to another (from difficulty 3)
- whole hours → minutes → hours and minutes in one step
- one step → two steps → three steps (a play in two parts with a rest between them)
- a clock that is right → a clock that is fast or slow (from difficulty 3)
- a face with every number → a face with only 12, 3, 6 and 9 → a face with marks only (difficulty
  4 and 5)
- options as times "5:15" → options as clock pictures, one with its hands swapped, one an hour off

## Examples
1. **Difficulty 1.** "What time does Tia's clock show?"
   Picture: `clock` — one face with every number, time 9:45. A read-off task.
   Answer: 9:45. Options: 9:45, 10:45, 9:09, 8:45, 9:15.
   Trap: 10:45 (misread-hands: named the hour the short hand is coming to); 9:09 (minute-number:
   read the 9 the long hand points at as 9 minutes).
   Given: `{"ask": "read-time"}`, givens none; options text "9:45", "10:45", "9:09", "8:45",
   "9:15".
2. **Difficulty 2.** "A cartoon starts at the time on the clock. It lasts 25 minutes. When does
   it end?"
   Picture: `clock` — one face with every number, time 4:50. Solution picture: the same face at
   5:15.
   Answer: 5:15. Options: 5:15, 4:15, 4:75, 5:25, 6:15.
   Trap: 4:15 (past-sixty: crossed the hour and kept the 4); 6:15 (misread-hands: read the start
   as 5:50, the hour the short hand is nearly at).
   Given: `{"ask": "time-after"}`, givens `{"steps": [{"minutes": 25}]}`; options text "5:15",
   "4:15", "4:75", "5:25", "6:15".
3. **Difficulty 3.** "A train leaves at the time on clock A. It arrives at the time on clock B.
   How long is the trip?"
   Picture: `clock` — two faces with every number: A 10:40 (label A), B 12:05 (label B).
   Answer: 1 hour 25 minutes. Options: 1 hour 25 minutes, 2 hours 25 minutes, 1 hour 35 minutes,
   2 hours 5 minutes, 25 minutes.
   Trap: 2 hours 25 minutes (hour-numbers-only: counted 10 to 12 as two hours though the trip
   starts at 10:40); 25 minutes (missed-case: left out the hour from 11 to 12).
   Given: `{"ask": "duration", "from": "A", "to": "B"}`, givens none; options text as written.
   Solution picture: three faces, 10:40, 11:00 and 12:05, labelled A, B and C.
4. **Difficulty 4.** "The kitchen clock is 15 minutes fast. What is the real time now?"
   Picture: `clock` — one face with only 12, 3, 6 and 9 (`face` quarters), time 8:05.
   Answer: 7:50. Options: 7:50, 8:20, 8:50, 7:05, 8:05.
   Trap: 8:20 (reversed-relation: added the 15 minutes for a fast clock); 8:50 (past-sixty: took
   15 minutes back across the hour and kept the 8).
   Given: `{"ask": "real-time"}`, givens `{"fast": 15}`; options text "7:50", "8:20", "8:50",
   "7:05", "8:05".
5. **Difficulty 5.** "A play ends at 6:10. It has two parts of 40 minutes each. There is a rest of
   15 minutes between them. At what time does the play start?"
   Picture: none: the statement gives every fact; hidden scene `clock`, one face at 6:10.
   Solution picture: four faces, 4:35, 5:15, 5:30 and 6:10, labelled A to D.
   Answer: 4:35. Options: 4:35, 4:50, 5:30, 7:45, 5:15.
   Trap: 4:50 (missed-case: left out the rest); 7:45 (reversed-relation: counted on from 6:10).
   Given: `{"ask": "time-before"}`, givens `{"steps": [{"minutes": 40}, {"minutes": 15}, {"minutes": 40}]}`;
   options text "4:35", "4:50", "5:30", "7:45", "5:15".

## Mistakes
- misread-hands: swaps the hands, reads the short hand alone, or names the hour the short hand is coming to.
- minute-number: reads the number the long hand points at as the minutes, 9 for 45.
- past-sixty: goes on past 60 minutes (4:75), or crosses the hour and keeps the old hour.
- past-twelve: goes on to 13 or 14, or stops at 12, instead of going on from 12 to 1.
- hour-numbers-only: counts a duration by the hour numbers alone, 10 to 12 as two hours, when the minutes of the two times differ.
- reversed-relation: counts back for "later" or on for "earlier", or adds the minutes of a fast clock.
- missed-case: leaves out one of the steps or a part of the time, such as the rest between two parts.
- stopped-early: gives the time after the first of two or three steps.
- off-by-one: counts the hour or the five minutes it starts from as one more.
- answered-other-question: gives the time on a clock where the question asks how long.

## Ways
- point: puts a finger on the short hand and says the hour it has passed, then on the long hand and counts in fives from 12. Good for reading every clock.
- count-in-steps: counts the minutes in fives round the face, a hop for each number: 5, 10, 15. Good for minutes later and earlier.
- count-in-order: counts on from the start to the next o'clock, then the whole hours, then the minutes left, and adds them. The goal for durations.
- work-backwards: goes back from the end time, step by step, the last step first. Good for time-before and for a start time.
- act-it-out: turns the hands of a paper clock, the long hand once round for each hour. Good when a time crosses the hour or 12.
- draw: draws a line of times with the steps as jumps between them. Good for two or three steps and for a task with no picture.

## How to explain
The short hand is slow and tells the hour it has passed. The long hand tells the minutes: count
in fives from 12, one five for each number, 5, 10, 15 … At 3 it is quarter past, at 6 half past,
at 9 quarter to the next hour. An hour has 60 minutes: when the long hand passes 12, the hour goes
on by one and the minutes start again.
To find how long, hop to the next o'clock first, then count the whole hours, then the minutes
left: from 10:40 to 11:00 is 20 minutes, to 12:00 one hour, to 12:05 five more.
A clock that is fast is ahead: the real time is earlier, so take its minutes back. A clock that is
slow is behind: the real time is later.

## Pictures
- `clock`: `clocks` (1 to 4 in a row), each a `time` "H:MM" with H from 1 to 12 and MM a multiple
  of five, or `ask: true` for a face with "?"; a `label` A to D where the statement names clocks.
  `face` is the same for every clock of the scene: `numbers` by default, `quarters` (12, 3, 6, 9)
  or `ticks` (marks only) at difficulty 4 and 5.
- Every clock of the scene is one the question reads: `read-time`, `time-after`, `time-before`
  and `real-time` show one clock with a time, and `time-after` and `time-before` may add one "?"
  clock, the place of the answer; `how-long` and `duration` show exactly their two clocks;
  `next-clock` shows its row, the last clock only may be a "?".
- Picture options: for `which-clock`, and for `time-after`, `time-before`, `real-time` and
  `next-clock` asked as "Which clock shows …?", the task's picture options, one `clock` scene of
  one clock for each letter A to E; exactly one option clock shows the time, and none asks "?".
  `how-long` and `duration` never have picture options.
- Never drawn: the time asked; a `digital` clock or a `mirror` clock, which the solver refuses;
  a fast or slow clock drawn beside the right one.
- Read-off: the alt says where each clock's hands point, never the time, and to tell the time from
  them is all that `read-time` and `which-clock` ask, so both are read-off: reading the clock is
  the skill. Such tasks are at most a quarter of the topic's.
  Every other question keeps its key step out of both the picture and the alt: the alt gives the
  start, never the time asked or the duration.
- About one task in five has no picture: a time-after, time-before or duration told in words
  ("The bus leaves at 7:35 …"). Its hidden scene is the clock of the time the statement gives, or
  for duration and how-long its two clocks.
- The solution picture shows the clocks the solution reaches: the end time on its own face, or
  the start, each o'clock passed and the end side by side with labels.

## Questions
- `read-time` (clock): the time a clock shows; question members none; givens none; reads the one
  clock; answers `{text: "H:MM"}`, H from 1 to 12, as "9:45", so the options are texts. A "?"
  clock is refused.
- `which-clock` (clock): which option clock shows the time the statement names; question members
  none; givens `{"time": "H:MM"}`; reads the task's picture options, each a `clock` scene of one
  clock, with no statement scene; answers `{letter}`; none or two showing it proves nothing.
- `next-clock` (clock): the time on the clock after the last of a row that moves on by the same
  minutes each time, round 12; question members none; givens none; reads every clock of the row;
  answers `{text: "H:MM"}`, or `{letter}` with picture options. Steps that differ prove nothing.
- `how-long` (clock): the whole hours from one clock to a later one, round 12; question members
  `{"from", "to"}`, labels or indexes; givens none; reads the two clocks; answers `{number}`. Refused:
  clocks whose minutes differ, the same time twice, picture options.
- `time-after` (clock, new): the time some steps of hours and minutes after a clock's time, round
  12; question members `{"clock"?}`, the start clock by label or index, left out when the scene
  shows one clock with a time; givens `{"steps": [{"hours"?, "minutes"?}, …]}`, one to three steps
  added in order, `hours` 0 to 12 and `minutes` 0 to 55 in fives, each step more than 0; reads the
  start clock and the "?" clock, if there is one; answers `{text: "H:MM"}`, or `{letter}` of the
  one option clock that shows it with picture options. Refused: no scene, a start or a step whose
  minutes are not a multiple of five, a `digital` or `mirror` clock.
- `time-before` (clock, new): the time some steps before a clock's time, round 12; question members
  and givens as `time-after`, the steps taken away one after another; reads and answers as
  `time-after`.
- `duration` (clock, new): how long it is from the time of clock `from` to the later time of clock
  `to`, less than 12 hours, round 12; question members `{"from", "to", "in"?}`, labels or indexes
  (the first and second clock when the scene has just two), `in` "minutes" to answer in minutes;
  givens none; reads the two clocks; answers `{text}` written "H hours M minutes" as a child says
  it — "45 minutes", "1 hour", "2 hours", "1 hour 25 minutes", "2 hours 5 minutes" —, or with
  `in` "minutes" `{number}` of minutes. Refused: the same time twice, minutes not a multiple of
  five, `in` "minutes" for more than 100 minutes, picture options.
- `real-time` (clock, new): the real time when the scene's clock is fast or slow; question members
  `{"clock"?}` as `time-after`; givens `{"fast": m}` or `{"slow": m}`, never both, m from 5 to 55 in
  fives; reads the one clock; answers `{text: "H:MM"}` — the clock's time m minutes back when it is
  fast, on when it is slow —, or `{letter}` with picture options. Refused: a "?" clock, minutes not
  a multiple of five.

## Not allowed
- minutes that are not a multiple of five, the 24-hour clock (13:00 and later), seconds;
- morning and evening, or a day that ends at midnight, deciding the answer;
- more than three steps, or more than four clocks in a row;
- a `digital` clock or a clock in a `mirror`: the solver refuses both;
- a clock in the scene that the question does not read, such as a second clock beside a read-time clock;
- two option clocks that show the time asked, or how-long and duration with clock pictures as options;
- a duration of 12 hours or more;
- a duration and a fast or slow clock before difficulty 3, faces with marks only before difficulty 4;
- "An hour has 60 minutes" told in the statement after difficulty 2;
- the hour of a real broadcast, school, shop or holiday, or any fact from outside the task.
