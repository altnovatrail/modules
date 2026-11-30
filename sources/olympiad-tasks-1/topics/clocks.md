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
- options in words → options as clock pictures, one with the hands swapped, one an hour off

## Examples
1. **Difficulty 1.** "Which clock shows 4 o'clock?"
   Picture: `choices` of five `clock` scenes, one face each: (A) 12:20, (B) 4:30, (C) 4:00, (D) 8:00, (E) 3:00. A read-off task.
   Answer: (C).
   Trap: (A) (misread-hands: swaps the hands, the long hand on 4 and the short hand on 12); (B) (misread-hands: reads the short hand near 4 and ignores the long hand on 6).
2. **Difficulty 2.** "Rabbit's bus comes one hour after the time on the clock. When does the bus come?"
   Picture: `clock`, one face, time 7:30. Solution picture: the same face at 8:30.
   Answer: half past 8. Options: half past 8, half past 9, 8 o'clock, half past 7, half past 6.
   Trap: half past 9 (misread-hands: reads the start as half past 8, the hour the short hand goes to); half past 6 (reversed-relation: counts one hour back).
3. **Difficulty 3.** "A picnic starts at the time on clock A. It ends at the time on clock B. How many hours does it last?"
   Picture: `clock`, two faces: A 8:30 (label A), B 11:30 (label B).
   Answer: 3. Options: 2, 3, 4, 8, 11.
   Trap: 4 (off-by-one: counts 8, 9, 10 and 11 as four hours); 11 (answered-other-question: gives the hour of clock B).
4. **Difficulty 4.** "Owl starts to read at the time on the clock. She reads for 4 hours. Which clock shows when she stops?"
   Picture: `clock`, one face, time 10:00. Options: `choices` of five `clock` scenes: (A) 2:00, (B) 6:00, (C) 12:00, (D) 1:00, (E) 3:00.
   Answer: (A), since 11, 12, 1 and 2 are the four hours.
   Trap: (B) (reversed-relation: counts 4 hours back); (C) (past-twelve: stops at 12 as if the hours ended there).
5. **Difficulty 5.** "Panda starts to paint at the time on the clock. Panda paints for 2 hours, then plays for 1 hour. At what time does Panda stop playing?"
   Picture: `clock`, one face, time 5:30. Solution picture: three faces, 5:30, 7:30 and 8:30, labelled A, B and C.
   Answer: half past 8. Options: half past 8, half past 9, half past 7, 8 o'clock, half past 2.
   Trap: half past 9 (misread-hands: reads the start as half past 6); half past 7 (stopped-early: forgets the hour of play).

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
- `clock`: `clocks` (up to 6, four in a row), each with a `time` "H:MM", where H is 1 to 12 and MM is 00 or 30 in grade 1. The one exception is a wrong option drawn with its hands swapped, such as 12:20 for 4 o'clock. Each clock may have a `label` A to D where the statement names clocks, and `ask` for a face with "?" in a row of clocks. `face` is a member of the scene, the same for all its clocks: `numbers` by default, `quarters` (12, 3, 6, 9) or `ticks` (marks only) for difficulty 4 and 5.
- `choices`: options drawn as clocks, each a `clock` scene of one face, for which-clock and for later-by with options as pictures.
- Never drawn: the asked time; a row of clocks that already shows the next one; `digital` digits, which would read the clock for the child.
- Read-off: the alt says each clock's time ("showing 7:30"), so `read-time` and `which-clock` are read-off: reading the clock is the skill. Such tasks are at most a quarter of the topic's tasks. Every other question keeps its key step out of both the picture and the alt: the alt gives the start, never the time asked.
- About one task in ten goes without a picture: a later-by or how-long task told in words ("Lunch is at 12 o'clock …"). Its hidden scene is the clock of the time the statement gives.
- The solution picture shows the clock or clocks the solution reaches: the end time on its own face, the start and end side by side with labels, or the row with its "?" filled.

## Questions
- `read-time` (clock): the time a clock shows, o'clock or half past; givens none; reads the clock.
- `which-clock` (clock): asked of each option clock, whether it shows a time the statement names; exactly one answers yes; givens the time; reads the option's clock.
- `later-by` (clock): the time some whole hours after a clock's time, round 12; givens the hours, one or two steps added; reads the clock.
- `earlier-by` (clock): the time some whole hours before a clock's time, round 12; givens the hours; reads the clock.
- `how-long` (clock): the whole hours from one clock to a later one, both o'clock or both half past; givens none; reads the two clocks.
- `next-clock` (clock): the time on the clock after the last of a row that moves on by the same number of hours, round 12, as patterns' `next-in-row` continues a row by its step; givens none; reads every clock of the row.

## Not allowed
- minutes other than o'clock and half past (but for a hands-swapped wrong option), quarter past and quarter to, or durations other than whole hours;
- 13:00 and later, morning and evening that decide the answer, or a day that ends at midnight;
- more than two steps, or more than four clocks in a row;
- a digital time beside a clock whose time the child is to read;
- the hour of a real broadcast, school or shop, or any fact from outside the task.
