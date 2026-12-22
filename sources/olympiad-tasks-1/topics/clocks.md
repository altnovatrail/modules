---
id: clocks
title: Clock times
prerequisites: [count-objects]
kinds: [clock, choices]
picture: 90
solver: clock
questions: [read-time, which-clock, later-by, earlier-by, how-long, next-clock]
read_off: [read-time, which-clock]
answer: both
limits: {clocks: 4, marks-only-faces: {most: 0, until: 3}}
---

## Idea
An analog clock has a short hand for the hour and a long hand that says "o'clock" when it points at 12 and "half past" when it points at 6. The learner reads a clock, finds the time some whole hours later or earlier, counts the hours from one clock to another, or finds the clock that comes next in a row. Grade 1 keeps to o'clock and half past, and to whole hours later or earlier. The olympiad step is the face itself. After 12 comes 1, not 13. At half past 7 the short hand already leans towards 8, but the hour is still 7. How long a picnic lasts is the hours between the two times, not the numbers passed.

## The learner can
- tell the short hour hand from the long minute hand;
- read o'clock and half past on a face with numbers;
- name the hour at half past: the number the short hand has just passed;
- count on and back in whole hours, past 12 to 1 and back from 1 to 12;
- count the hours from one clock to another, both at o'clock or both at half past;
- follow a row of clocks that move on the same number of hours each time, and join two steps one after another.

## Harder
- o'clock → half past → both in one task
- one hour later → some hours later → later past 12 (10 o'clock and 4 hours is 2 o'clock)
- later → earlier → how long from one clock to another
- one clock → two clocks → a row of three or four clocks with a "?"
- a face with every number → a face with only 12, 3, 6 and 9 → a face with marks only (difficulty 4 and 5)
- one step → two steps (paints for 2 hours, then plays for 1 hour)
- options as times ("8:30") → options as clock pictures, one with the hands swapped, one an hour off

## Examples
1. **Difficulty 1.** "Which clock shows 4 o'clock?"
   Picture: no statement scene; the options are pictures, five `clock` scenes of one face each: (A) 12:20, (B) 4:30, (C) 4:00, (D) 8:00, (E) 3:00. A read-off task.
   Answer: (C).
   Trap: (A) (misread-hands: swaps the hands, the long hand on 4 and the short hand on 12); (B) (misread-hands: reads the short hand near 4 and ignores the long hand on 6).
   Given: `{"ask": "which-clock"}`, givens `{"time": "4:00"}`, no scene; picture options (A)–(E), each a `clock` scene of one clock.
2. **Difficulty 2.** "Rabbit's bus comes one hour after the time on the clock. When does the bus come?"
   Picture: `clock`, one face, time 7:30. Solution picture: the same face at 8:30.
   Answer: 8:30 (half past 8). Options: 8:30, 9:30, 8:00, 7:30, 6:30.
   Trap: 9:30 (misread-hands: reads the start as half past 8, the hour the short hand goes to); 6:30 (reversed-relation: counts one hour back).
   Given: `{"ask": "later-by"}`, givens `{"hours": [1]}`; options text "8:30", "9:30", "8:00", "7:30", "6:30", which the child reads as written.
3. **Difficulty 3.** "A picnic starts at the time on clock A. It ends at the time on clock B. How many hours does it last?"
   Picture: `clock`, two faces: A 8:30 (label A), B 11:30 (label B).
   Answer: 3. Options: 2, 3, 4, 8, 11.
   Trap: 4 (off-by-one: counts 8, 9, 10 and 11 as four hours); 11 (answered-other-question: gives the hour of clock B).
   Given: `{"ask": "how-long", "from": "A", "to": "B"}`, givens none; number options.
4. **Difficulty 4.** "Owl starts to read at the time on the clock. She reads for 4 hours. Which clock shows when she stops?"
   Picture: `clock`, one face, time 10:00. Options: pictures, five `clock` scenes of one face each: (A) 2:00, (B) 6:00, (C) 12:00, (D) 1:00, (E) 3:00.
   Answer: (A), since 11, 12, 1 and 2 are the four hours.
   Trap: (B) (reversed-relation: counts 4 hours back); (C) (past-twelve: stops at 12 as if the hours ended there).
   Given: `{"ask": "later-by"}`, givens `{"hours": [4]}`; picture options (A)–(E), each a `clock` scene of one clock, answered by the letter of the clock that shows 2:00.
5. **Difficulty 5.** "Panda starts to paint at the time on the clock. Panda paints for 2 hours, then plays for 1 hour. At what time does Panda stop playing?"
   Picture: `clock`, one face, time 5:30. Solution picture: three faces, 5:30, 7:30 and 8:30, labelled A, B and C.
   Answer: 8:30 (half past 8). Options: 8:30, 9:30, 7:30, 8:00, 2:30.
   Trap: 9:30 (misread-hands: reads the start as half past 6); 7:30 (stopped-early: forgets the hour of play).
   Given: `{"ask": "later-by"}`, givens `{"hours": [2, 1]}`, the two steps in order; options text "8:30", "9:30", "7:30", "8:00", "2:30".

## Mistakes
- misread-hands: swaps the hands, reads the short hand alone, or names the next hour at half past.
- past-twelve: goes on to 13 or 14, or stops at 12, instead of going on from 12 to 1.
- reversed-relation: counts back for "later" or on for "earlier".
- off-by-one: counts the hour it starts from, so that 8 to 11 becomes four hours.
- stopped-early: gives the time after the first of two steps.
- answered-other-question: gives the time on a clock where the question asks how long.

## Ways
- point: puts a finger on the short hand and says its hour, then on the long hand and says "o'clock" or "half past". Good for reading every clock.
- count-in-order: hops a finger from number to number round the face, one hop an hour, saying the numbers: "11, 12, 1, 2". Good for later and earlier, especially past 12.
- act-it-out: turns the hands of a paper clock, a whole turn of the long hand for each hour. Good when a time crosses 12 or starts at half past.
- work-backwards: for "earlier", hops back round the face from the time given. Good for earlier-by.

## How to explain
The short hand is slow and tells the hour; the long hand runs and tells "o'clock" or "half past". When the long hand points straight up at 12, say "o'clock". When it points straight down at 6, say "half past". At half past, the short hand sits between two numbers: say the number it has just left behind. To go on some hours, hop your finger from number to number round the face and count the hops, not the number you start on. After 12 the next hop lands on 1.

## Pictures
- `clock`: `clocks` (1 to 6, up to four in a row), each with a `time` "H:MM", where H is 1 to 12 and MM is 00 or 30 in grade 1. The one exception is a wrong option drawn with its hands swapped, such as 12:20 for 4 o'clock. Each clock may have a `label` A to D where the statement names clocks, and `ask: true` for a face with "?". `face` is a member of the scene, the same for all its clocks: `numbers` by default, `quarters` (12, 3, 6, 9) or `ticks` (marks only) for difficulty 4 and 5.
- Every clock of the scene is one the question reads, or the gate refuses the task: `read-time` shows one clock and no "?"; `later-by` and `earlier-by` show the start clock and at most one "?" clock, the place of the answer; `how-long` shows exactly its two clocks; `next-clock` shows the row, at least two clocks with times, and only its last clock may be a "?".
- Picture options: the task's `choices`, one `clock` scene of one clock for each letter option (A)–(E), for `which-clock`, and for `later-by`, `earlier-by` and `next-clock` asked as "Which clock shows …?". The solver answers by the letter of the one option clock that shows its time, so exactly one option clock may show it (3:00 and 15:00 are one face). An option clock never asks "?". `how-long` never has picture options, and `read-time` does not use them. `which-clock` has no statement scene; a `choices` scene with letter options and no picture options also works, but never both.
- Never drawn: the asked time; a row of clocks that already shows the next one; `digital` digits, which would read the clock for the child, and which the solver refuses. A `mirror` clock is drawable but the solver refuses it, so no task of this topic shows one.
- Read-off: the alt says where each clock's hands point, never the time, and to tell the time from them is all that `read-time` and `which-clock` ask, so both are read-off: reading the clock is the skill. Such tasks are at most a quarter of the topic's tasks. Every other question keeps its key step out of both the picture and the alt: the alt gives the start, never the time asked.
- About one task in ten goes without a picture: a later-by or how-long task told in words ("Lunch is at 12 o'clock …"). Its hidden scene is the clock of the time the statement gives, or for how-long its two clocks: the solver refuses these questions with no scene.
- The solution picture shows the clock or clocks the solution reaches: the end time on its own face, the start and end side by side with labels, or the row with its "?" filled.

## Questions
- `read-time` (clock): the time a clock shows; question members none (`clock`, an index or label, is left out, as the scene shows one clock); givens none; reads the clock of the scene; answers `{text: "H:MM"}`, H from 1 to 12, as "7:30" or "12:00", so the options are text "7:30", … A scene with a "?" clock is refused.
- `which-clock` (clock): which option clock shows the time the statement names; question members none; givens `{"time": "H:MM"}`; reads the task's picture options (`choices`), each a `clock` scene of one clock, with no statement scene (a scene-less task is allowed here and only here), or a scene of `choices` with letter options; answers `{letter}` of the one option that shows the time; none or two showing it proves nothing.
- `later-by` (clock): the time some whole hours after a clock's time, round 12; question members none (`clock`, the start clock by index or label, is left out, as the scene shows one clock with a time); givens `{"hours": [h]}` or two steps `{"hours": [h1, h2]}`, each 1 to 12, added in order; reads the start clock and the "?" clock, if there is one; no scene is refused (a task in words keeps a hidden scene); answers `{text: "H:MM"}`, so options text "8:30", …, or with picture options `{letter}` of the clock that shows the time.
- `earlier-by` (clock): the time some whole hours before a clock's time, round 12; question members none, as for `later-by`; givens `{"hours": [h]}`, one step only, 1 to 12; reads as `later-by`; answers `{text: "H:MM"}`, or `{letter}` with picture options.
- `how-long` (clock): the whole hours from one clock to a later one, round 12 (from 10:30 to 1:30 is 3); question members `{"from", "to"}`, labels or indexes, the first and second clock when the scene has just two and no "?"; givens none; reads the two clocks; answers `{number}`, so number options. Refused: clocks whose minutes differ (no whole hours lie between), two clocks with the same time, and picture options.
- `next-clock` (clock): the time on the clock after the last of a row that moves on by the same number of hours, round 12, as patterns' `next-in-row` continues a row by its step; question members none; givens none; reads every clock of the row, the last one a "?" if it asks; answers `{text: "H:MM"}`, or `{letter}` with picture options. A row whose steps differ proves nothing.

## Not allowed
- minutes other than o'clock and half past (but for a hands-swapped wrong option), quarter past and quarter to, or durations other than whole hours;
- 13:00 and later, morning and evening that decide the answer, or a day that ends at midnight;
- more than two steps, or more than four clocks in a row; two steps of earlier-by (the solver takes one);
- a clock drawn with `digital` digits or in a `mirror`: the solver refuses both;
- a clock in the scene that the question does not read, such as a second clock beside a read-time clock;
- two option clocks that show the time asked, or how-long with clock pictures as options;
- the hour of a real broadcast, school or shop, or any fact from outside the task.
