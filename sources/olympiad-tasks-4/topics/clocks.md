---
id: clocks
title: Clocks
prerequisites: [equal-groups]
kinds: [clock]
picture: 60
solver: clock
questions: [drift, drift-gap, next-clock, duration, time-after, time-before, read-time]
read_off: []
answer: both
limits: {clocks: 4, marks-only-faces: {most: 0, until: 3}, "asks:drift-gap": {most: 0, until: 1}, "asks:next-clock": {most: 0, from: 4}, "asks:read-time": {most: 0, from: 3}}
told:
  - {says: 'minute (?:has|is) 60 seconds', until: 2}
  - {says: '12 hours (?:ahead|behind|fast|slow)', until: 3}
---

## Idea
A clock that goes wrong does not stay wrong by the same: its error grows every hour. A clock gains 5 minutes
each hour and is set right at 9:00. After one hour it is 5 minutes fast, after two hours 10, and at 3:00, six
hours later, 6 × 5 = 30: it shows 3:30. So the learner first asks how many hours have gone since it was right,
over 12 where the day turns, and only then how many minutes have come together. The olympiad step is the way back. The
clock of the same kind shows 3:30, and nobody tells the real time: in one real hour its hands go 65 minutes, so
390 minutes on its face are 6 real hours. Two clocks, one 6 minutes fast each hour and one 4
minutes slow, move apart by 10 minutes each hour, and are an hour apart after 6 hours. A clock shows the right
time again once it is 12 hours ahead, for the hands do not tell morning from evening: at 5 minutes an hour
that takes 720 ÷ 5 = 144 hours. The same care serves a journey across midnight, two towns whose clocks
differ, a clock seen in a mirror, and seconds, 60 to a minute. Grade 3 has clocks that are wrong by a fixed number of
minutes, times over noon, stops and buses; here the error grows, or two rules about time work at once. The way of somebody
who moves is motion's, weeks and dates are calendar's, and two things that come together again are remainders'.

## The learner can
- find how many hours lie between two times, over noon and over midnight;
- say how far wrong a clock is after some hours, and what it shows then;
- find how much a clock gains or loses each hour from two faces, or from a row of them;
- go back from what a wrong clock shows to the real time;
- put two errors together: one fast and one slow add up, two fast ones are taken away;
- say when a wrong clock shows the right time again;
- find how long a journey is between two towns whose clocks differ;
- read a clock in a mirror to the minute;
- put minutes and seconds together, and change 60 seconds into a minute.

## Harder
- a row of faces, one each hour, that goes more and more wrong: the next face (1, 2) → how much it gains each hour, from the right clock and the wrong one (2, 3)
- what a wrong clock shows after some hours of one half of the day (1) → over noon or over midnight (2, 3) → an error told in seconds each hour (3, 4)
- the time shown (1 to 3) → the real time from the time shown, a whole number of hours (3, 4) → with a half hour (5)
- two wrong clocks: how far apart after some hours (2) → after how many hours they are so far apart (3) → at what time (4) → when a clock is right again (4, 5)
- a journey across midnight with a stop, or by two clocks that are both wrong (3, 4)
- two towns whose clocks differ: how long the way is, or what the clocks there show at the end of it (3) → the start by the clock at home, a stop on the way (4)
- a clock in a mirror: what time it is (1, 2) → and then a time on or back (2, 3) → and the clock goes wrong as well (4)
- seconds: a few clips or songs, each some minutes and seconds, end at which time (2, 3) → with a break between two parts, backwards from the end (3, 4)
- every number on the face → only 12, 3, 6 and 9 (from 3) → marks alone (4, 5)
- Stories, one a task: a grandfather clock, a clock in a tower, a cuckoo clock, a kitchen clock beside a watch, a
  ship's cabin, a night train, a plane to an island, a hairdresser's mirror, clips for a school film, a radio play, bread
  that rests overnight, a hall clock after a summer away.
- In the pool: about 5 tasks of what is shown, 3 of the real time, 4 of two clocks or of being right again, 3 of journeys, 3 of a mirror, 3 of seconds.

## Examples
1. **Difficulty 1.** "An old clock goes more and more wrong, by the same each hour. The picture shows it when it is
   really 7:00, 8:00 and 9:00. What does it show when it is really 10:00?"
   Picture: `clock` — three faces with every number, 7:06, 8:12 and 9:18. Solution's: the same with a fourth face, 10:24.
   Answer: 10:24 (it is 6, 12, then 18 minutes fast, so 24 minutes at 10:00).
   Options: 10:24, 10:06, 10:18, 11:24, 9:24.
   Trap: 10:06 (drift-once: adds the 6 minutes of one hour alone); 10:18 (drift-once: keeps the error of 9:00 and adds
   nothing for the last hour); 11:24 (misread-hands: takes the hour the short hand is coming to); 9:24 (stopped-early: moves
   the minutes on and not the hour).
   Given: solver `clock`, `{"ask": "next-clock"}`, givens none; text options.
2. **Difficulty 2.** "A wall clock loses 6 minutes each hour. It was set right at 7:00 this morning. The picture shows the
   real time now, in the afternoon. What does the wall clock show now?"
   Picture: `clock` — one face with every number, 4:00. Solution's: two faces, "Real" 4:00 and "Wall" 3:06.
   Answer: 3:06 (from 7:00 to 4:00 is 9 hours, 9 × 6 = 54 minutes slow, 54 minutes before 4:00).
   Options: 3:06, 3:54, 3:46, 4:54, 3:42.
   Trap: 3:54 (drift-once: takes off the 6 minutes of one hour); 3:46 (hour-as-hundred: takes 54 from 400); 4:54
   (reversed-relation: goes on, not back, for a slow clock); 3:42 (past-twelve: takes 4 from 7 for 3 hours, 18 minutes).
   Given: solver `clock`, `{"ask": "drift", "want": "shows"}`, givens `{"loses": 6, "set": "7:00"}`; text options.
3. **Difficulty 3.** "The clocks on an island are 3 hours ahead of the clocks in our town. A plane leaves our town at 10:35 in the
   morning. It lands on the island at 5:20 in the afternoon, by the island's clocks. How long is the flight?"
   No picture. Hidden scene: `clock` — two faces, "Town" 10:35 and "Island" 5:20. Solution's: three faces, 10:35, 2:20 and 5:20.
   Answer: 3 hours 45 minutes (it is 2:20 in the town when the plane lands; from 10:35 to 2:20).
   Options: 3 hours 45 minutes, 6 hours 45 minutes, 9 hours 45 minutes, 3 hours 85 minutes, 4 hours.
   Trap: 6 hours 45 minutes (stopped-early: forgets that the clocks differ); 9 hours 45 minutes (reversed-relation: adds
   the 3 hours); 3 hours 85 minutes (hour-as-hundred: takes 1035 from 1720, then the 3 hours); 4 hours (hour-numbers-only: 10 to 5 is 7, less 3).
   Given: solver `clock`, `{"ask": "duration"}`, givens `{"without": [{"hours": 3}]}`; text options.
4. **Difficulty 4.** "A night train leaves when its own clock shows 9:48 in the evening. That clock is 7 minutes slow. The
   train arrives when the station clock shows 6:20 the next morning. That clock is 8 minutes fast. How long does the journey really take?"
   No picture. Hidden scene: `clock` — two faces, "Train" 9:48 and "Station" 6:20. Solution's: four faces, 9:48, 9:55, 6:12 and 6:20.
   Answer: 8 hours 17 minutes (it leaves at 9:55 and arrives at 6:12; 5 minutes to 10:00, 8 hours, 12 minutes).
   Options: 8 hours 17 minutes, 8 hours 32 minutes, 8 hours 47 minutes, 3 hours 13 minutes, 8 hours 57 minutes.
   Trap: 8 hours 32 minutes (stopped-early: takes both clocks for right); 8 hours 47 minutes (reversed-relation: adds the 7 and
   the 8 minutes); 3 hours 13 minutes (past-twelve: takes 6:20 from 9:48, then the 15 minutes); 8 hours 57 minutes
   (hour-as-hundred: takes 948 from 1820, then 15).
   Given: solver `clock`, `{"ask": "duration"}`, givens `{"without": [{"minutes": 7}, {"minutes": 8}]}`; text options.
5. **Difficulty 5.** "A kitchen clock gains 4 minutes each hour. It was set right at 8:00 this morning. The picture shows
   the kitchen clock now, in the afternoon. What is the real time?"
   Picture: `clock` — one face with marks alone, 4:00. Solution's: three faces, "Real" 3:00 beside "Kitchen" 3:28, then "Real" 3:30.
   Answer: 3:30 (at 3:00, after 7 hours, it shows 3:28; in half an hour more its hands go 32 minutes, to 4:00).
   Options: 3:30, 3:28, 3:56, 4:32, 3:68.
   Trap: 3:28 (stopped-early: takes off 8 × 4, as if the 8 hours on the wrong face were real ones); 3:56
   (drift-once: takes off 4 minutes once); 4:32 (reversed-relation: goes on, though the clock is fast); 3:68
   (hour-as-hundred: takes 32 from 400).
   Given: solver `clock`, `{"ask": "drift", "want": "true"}`, givens `{"gains": 4, "set": "8:00"}`; text options.

## Mistakes
- drift-once: takes the minutes of one hour for the error of all the hours, or keeps an old error though hours have gone.
- hour-as-hundred: takes an hour for 100 minutes, or a minute for 100 seconds: 54 minutes before 4:00 as 3:46.
- past-sixty: goes on past 60 minutes or seconds, or crosses the hour and keeps the old hour.
- past-twelve: takes the smaller hour from the larger, 7 to 4 as 3 hours, or stops at 12, at noon or at midnight.
- hour-numbers-only: counts the hours by their numbers alone when the minutes differ.
- reversed-relation: makes a slow clock show a later time, or adds the hours by which two towns differ where they are taken off.
- stopped-early: gives the minutes for the time, leaves out one of two errors, or gives the time on the wrong clock for the real one.
- misread-hands: names the hour the short hand is coming to, or reads a clock in a mirror as if it were none.

## Ways
- make-a-table: writes hour by hour the real time and, beside it, what the wrong clock shows. The topic's own way, and the only safe one back from a shown time.
- through-the-hour: goes to the next whole hour first, then the hours, then the minutes left, over midnight too.
- count-in-steps: counts on the minutes of each hour, 6, 12, 18, up to the hours that have gone, or up to 60.
- draw: draws the clock of the mirror the right way round, 12 at the top and 3 on the right, or a line of time with midnight on it.
- work-backwards: starts from the end and takes the last part off first, for clips, breaks and a town whose clocks differ.

## How to explain
What is wrong with this clock after one hour? After two? Write a small table: the real time on the
left, this clock on the right. When the real time is known, count the hours since the clock was right, and give each of them its
minutes. When only the wrong clock is known, do not use its hours: they are not real hours. Go down your table until the right side fits.
For two towns, choose one town and tell every time by its clock. For a mirror, look where 12 is, then which way round the
numbers go. And always ask at the end: should the answer be earlier or later?

## Pictures
- `clock` shows one to four faces, two in a row on a phone: the clock now, a right clock beside a wrong one, or a row of one clock at
  whole hours. `face` is numbers, quarters from difficulty 3, ticks at 4 and 5. A label has at most 8 characters and stands only where
  the statement names the clock. The statement's picture shows no
  time whose hands lie one on the other, as 1:06 or 2:12: on a phone the long hand hides the red one.
- What a clock gains or loses, when it was set right and the part of the day stand in the statement alone. The face asked for is never drawn,
  but as the last "?" of a row.
- A mirrored face is one clock with `mirror: true`, with numbers or quarters: ticks alone would show another true time. Its `time` is the real one.
  The statement says that the clock is seen in a mirror. The words say where the hands seem to point.
- Seconds are never shown on a face: they stand in the statement, and the clock tells where the clips begin or end.
- Ten or eleven tasks have no picture: the statement gives every time. Their scene is the clock of the time told, or its two clocks.
- The solution's picture puts the real time and the wrong clock side by side, or the stops on the way over the whole hours.
- Nothing is read off: the words say where the hands point, never a time; even `read-time` of a mirror turns the face round first.

## Questions
- `drift` (clock): a clock that gains or loses the same each hour. Question members `{"want": "shows" | "true" | "rate", "clock"?, "real"?}`; givens `set`, "H:MM",
  when it was right, and one of `gains` and `loses`, 1 to 59, with `"unit": "seconds"` or left out for minutes; with "rate" neither, for that is asked.
  Hours are counted from `set` round the face, more than none and under 12.
  - "shows": reads one clock, a real time, and answers what the wrong one shows then, the real time ± hours × rate, a `{text}` "H:MM". Loses 6, set 7:00, the clock 4:00: "3:06";
    gains 30 seconds, set 8:00, the clock 6:00: "6:05".
  - "true": reads one clock, what the wrong one shows, and answers the real time, a `{text}`. Gains 4, set 8:00, showing 4:00: "3:30". Not proved when a fast clock may have gone round once
    more: it has to show at least as many minutes past `set` as it gains in 12 hours, 48 here, so 8:48 or later. A slow clock has no such bound.
  - "rate": reads two clocks, `clock` the wrong one and `real` the right one, at least one of them named, and answers the minutes gained or lost each hour, a `{number}` that says not which: the
    words ask "gain" or "lose". Set 8:00, real 2:00, wrong 2:30: 5. Refused: the two alike, or an hour or more apart.
  - Not proved: an answer that is no whole minute.
- `drift-gap` (clock): one or two wrong clocks set right together. Question members `{"want": "apart" | "hours" | "time"}`; givens `off`, a list of one or
  two whole numbers −59 to 59 but 0, minutes each hour, below nought for a slow clock, a single one beside a right clock; with "apart" `hours`, 1 to 1000, a plain number; with "hours" and "time" `apart`, 1 to 720 minutes. The gap is hours × the difference of
  the two. "apart" and "hours" answer `{number}`, "time" a `{text}`, the scene's time and so many hours on. Reads the scene's one or two faces, all at the time they were set right. The statement may say "each
  day" for each hour: the hours are then days. Refused: two that go wrong alike, faces that differ, a "?" or a mirror. Not proved: hours that are not whole, 12 hours or more with "time". Examples: 6 and −4 after 5 hours: 50; 60 apart: 6, from 9:00 "3:00"; 5
  alone, 720 apart: 144.
- A clock with `mirror: true` is read by its `time`, what it shows without the mirror, by `read-time`, `time-after`, `time-before`, `duration` and `drift`; the other questions refuse it, and so does each with `face` ticks.
  `time` 4:10 looks like 7:50; `read-time` gives "4:10", 25 minutes after "4:35".
- A step of `time-after` and `time-before`, and a stretch of `without`, is `{"hours"?, "minutes"?, "seconds"?, "times"?}`: minutes and seconds 0 to 59, `times` 2 to 100, so many such
  steps one after another. All together must be whole minutes, else refused. 4:50 and `{"minutes": 3, "seconds": 36, "times": 5}` give "5:08".
- `next-clock` (clock): the time after the last of a row that moves on by one step; no members, no givens; reads every face; answers a `{text}`.
- `duration` (clock): how long from one clock to a later one, under 12 hours, over noon or midnight; members `from` and `to` where there are more than two clocks, and `"in": "minutes"`; givens none, or
  `without`, one to three stretches that do not count: stops, the hours two towns differ, the errors of two clocks. Answers a `{text}`, or a `{number}` with `in`, refused above 300. It takes
  off alone: with the island ahead the plane flies out to it. A flight home from there, where the 3 hours are added, no question proves.
- `time-after`, `time-before` (clock): the time one to three steps on or back, all one way: the flight and then the 3 hours give the island's time at landing, and the same steps back the start by the town's clock; `clock`, a label, where more than one shows a time; givens `steps`; answers a `{text}`.
- `read-time` (clock): the time a clock shows; for a clock in a mirror alone.
- The words must tell what no solver proves: that a clock goes wrong by the same each hour, morning, afternoon or next day, and which town's clock is meant.

## Not allowed
- a clock read and no more, unless in a mirror; a clock wrong by a fixed number of minutes and nothing else: that is grade 3's;
- 12 hours or more since a clock was set right, but in `drift-gap`; a journey of 12 hours or more;
- the 24-hour clock: say "in the evening", "the next morning"; a wrong option that names the same time as the key;
- buses, lessons with breaks counted, strokes of a clock: posts-and-gaps' and remainders'; a way or two who meet: motion's;
- weekdays and dates; "how many days" only where the clock's error is told for each day;
- `next-clock` after difficulty 3, `read-time` after 2, `drift-gap` at 1, a face with marks alone before 4;
- real towns, countries or time zones, summer time, a child who is late and scolded;
- "a minute has 60 seconds" after difficulty 2; that a clock 12 hours ahead looks right, after 3.
