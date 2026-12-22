---
id: calendar
title: Dates and days of the week
prerequisites: [digits, patterns]
kinds: [calendar]
picture: 50
solver: calendar
questions: [weekday-after, weekday-before, weekday-of-date, date-after, month-after, month-before, count-weekday]
read_off: [weekday-of-date]
answer: both
limits: {asks:count-weekday: {most: 0, until: 3}}
---

## Idea
The seven days of the week and the twelve months of the year each come round in the same order. After Sunday comes Monday again, and after December comes January. Grade 2 counts far along them. It finds the weekday 30 days after today, the date three weeks on, and the month five months later. It also reads a month's page and counts how many Fridays a month has. The olympiad step is the week as a block of 7. Seven days on is the same weekday and the date 7 more. So 30 days on is four whole weeks and 2 days more, and the Fridays of a month are 7 apart: the 3rd, 10th, 17th, 24th and 31st. Two traps stay from grade 1: today is where the child stands, so it is not one of the days counted, and the count starts from the day the statement names. A new trap is the year's end: three months after November is February, not a 14th month.

## The learner can
- say the days of the week and the months of the year in order from any one, forwards and back;
- see that 7 days on is the same weekday and the date 7 more, and 14 or 21 days on too;
- count on up to 31 days by taking away whole weeks first: 30 days is 4 weeks and 2 days;
- find today from yesterday or tomorrow, then count from today;
- read the weekday of a date on a month's page, even when some names of the days are hidden;
- find the date of a weekday some weeks later, counting on in sevens;
- count on and back in months, past December into January and back from January into December;
- count how many times a weekday comes in a month from the weekday of the 1st and the month's length.

## Harder
- a few days on → 7, 14 or 21 days on → 22 to 31 days on, whole weeks and some days
- from today → from yesterday or tomorrow, finding today first
- forwards → back → both in one task
- a page with every name → a page with some names of the days hidden (`askWeekdays`)
- one to three months on → months on past December (from difficulty 3) → months back past January
- a date one week on → the date of the second or third of a weekday → how many of a weekday a month holds (difficulty 4 and 5)
- a sheet or a page → told in words alone
- a trap in plain sight (counting from yesterday) → a trap in a detail (the days left after whole weeks, the 29th to 31st)

## Examples
1. **Difficulty 1.** "The first sheet shows a day this month. Aunt Rosa visits on the same date 3 months later. In which month does she visit?"
   Picture: `calendar`, style `sheets`: a sheet May 14, and a sheet of the 14th whose month is "?" (`ask` "month").
   Answer: August. Options: June, July, August, September, February.
   Trap: July (off-by-one: counts May as the first of the 3 months); February (reversed-relation: counts 3 months back); September (off-by-one: counts one month too many).
   Given: `{"ask": "month-after"}`, givens `{"months": 3}`; text options "June", "July", "August", "September", "February".
2. **Difficulty 2.** "Some names of the days are hidden. A balloon marks the day of the fair. On which day of the week is the fair?"
   Picture: `calendar`, style `month`, month October, first Wed, days 31, `askWeekdays` Thu and Fri, a balloon on the 23rd. A read-off task.
   Answer: Thursday. Options: Tuesday, Wednesday, Thursday, Friday, Saturday.
   Trap: Wednesday (wrong-part: reads the column next to the date, the last one named); Friday (wrong-part: counts one column too far from Wednesday).
   Given: `{"ask": "weekday-of-date"}`, no givens (the one mark names the date); text options "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday".
3. **Difficulty 3.** "Today is Tuesday the 5th. Ivo goes swimming every Tuesday. On which date is his third swim after today?"
   No picture. Hidden scene: `calendar`, style `sheets`: a sheet day 5, Tue (today), and a sheet Tue with `ask` "day". Solution picture: a `month` page, first Fri, days 30, the 5th, 12th, 19th and 26th marked in colour.
   Answer: 26 (5, then 12, 19 and 26). Options: 8, 12, 19, 26, 27.
   Trap: 19 (stopped-early: stops after two weeks); 12 (stopped-early: stops after one week); 8 (wrong-operation: takes each week for one day); 27 (off-by-one: counts one day too many).
   Given: `{"ask": "date-after"}`, givens `{"days": 21}`; number options.
4. **Difficulty 4.** "The sheet shows yesterday. What day of the week will it be 30 days after today?"
   Picture: `calendar`, style `sheets`: one sheet, day 6, Sat (yesterday). Solution picture: `sheets`, the sheet of yesterday and a sheet of today, day 7, Sun; the solution's words take away the four whole weeks and count the 2 days left.
   Answer: Tuesday (today is Sunday; 28 days on is Sunday again; 2 more days give Tuesday). Options: Saturday, Sunday, Monday, Tuesday, Wednesday.
   Trap: Monday (wrong-start: counts the 30 days from yesterday); Sunday (stopped-early: takes 30 days for four whole weeks and forgets the 2 days left); Wednesday (off-by-one: one day too far); Saturday (wrong-start: gives the day of the sheet).
   Given: `{"ask": "weekday-after"}`, givens `{"days": 30, "is": "yesterday"}`; text options "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday".
5. **Difficulty 5.** "A month has 31 days. Its 1st is a Wednesday. How many Fridays does the month have?"
   No picture. Hidden scene: `calendar`, style `month`, first Wed, days 31. Solution picture: the same page with every Friday marked in colour.
   Answer: 5 (the 3rd, 10th, 17th, 24th and 31st). Options: 3, 4, 5, 6, 31.
   Trap: 4 (stopped-early: takes the month for four whole weeks and forgets the days after the 28th); 3 (answered-other-question: gives the date of the first Friday); 6 (off-by-one: counts one Friday too many); 31 (number-from-text).
   Given: `{"ask": "count-weekday"}`, givens `{"weekday": "Fri"}`; number options.

## Mistakes
- stopped-early: stops after the first week or two of a longer count, or takes a count for whole weeks and forgets the days left after them.
- reversed-relation: counts back for "after" or on for "before".
- off-by-one: counts today, or the month it starts from, as one of those counted, so it ends one short; or counts one too many.
- wrong-start: counts from another day than the one the statement names, such as yesterday, tomorrow or the 1st, or gives the day it starts from.
- wrong-part: on a month's page, reads the weekday of the column next to the date.
- wrong-operation: takes a whole week for one day.
- past-december: goes on to a 13th month, or stops at December, instead of going on from December to January; or stops at January going back.
- answered-other-question: gives a date where the question asks how many, or a weekday where it asks a date.
- number-from-text: answers with a number the statement gives, such as the month's length.

## Ways
- count-in-order: says the days or the months aloud and puts up a finger for each one after the start, then stops at the number asked. Good up to about seven.
- count-in-steps: counts on in sevens, "5, 12, 19, 26", a finger for each week. The goal for the date of a weekday weeks later and for the weekdays of a month.
- look-for-pattern: knows that a week on is the same weekday, takes away whole weeks first, and counts only the days left: 30 days is 4 weeks and 2 days. The goal for long counts.
- point: on a month's page, slides a finger from the date up its column to the name of the day; from a hidden name, counts the columns from one that is named. Good for weekday-of-date.
- draw: draws the week, or the year's twelve months, as a circle and walks round it. Good for crossing Sunday into Monday and December into January.

## How to explain
Draw the days of the week as a circle of seven. One whole walk round brings you back to the same day: that is a week, 7 days. For 30 days, walk round four times, which is 28 days, and you are back where you began. Then take the 2 steps left. You stand on today, so your first step lands on tomorrow; never count the day you stand on. The months make a circle of twelve, so after December you step on to January. On a month's page, the same weekday sits in one column, each date 7 more than the one above it.

## Pictures
- `calendar`, style `month`: `month` (a name), `first` (the weekday of the 1st), `days` (28 to 31), `weekStart` Mon by default, `marks` (a colour or a thing on a date), `ask` ("?" in place of a date), `blots` (ink over dates), `askWeekdays` ("?" in place of the names above some columns).
- `calendar`, style `strip`: days in a row (up to 14) from `start`, `count` of them, with the weekdays named when `first` is given. A strip names every weekday, so it asks only `date-after`, or draws a solution.
- `calendar`, style `sheets`: up to 5 torn-off sheets, each with a `day` (every sheet shows one, or asks it), a `weekday`, a `month` (a full name, nine letters at most), and `ask` "weekday", "day" or "month" on the asked sheet. A task's scene holds at most two sheets: the sheet the statement names (today, yesterday or tomorrow, or this month) and the asked sheet; a third sheet is a fact no question reads.
- For the month questions, the named sheet shows its `month` and `day`, and the asked sheet `ask` "month" and the same `day`, no `weekday` on either: some months later the weekday is not known. A day past the 28th is not used there, since a month later may be shorter.
- Torn-off sheets show no month's length: a date counted on them stays within the 28th of one month. A count past the 28th goes on a month page or a strip.
- On a month page or a strip the solver reads the whole page, and of the marks only those on the dates the question names; a mark on any other date is refused.
- Never drawn: the asked weekday, date or month. On a month's page the asked date is a "?" or under a blot, and a strip never asks a weekday.
- Read-off: `weekday-of-date` is read off, since reading the page is the skill, and its alt holds the key; such tasks are at most a quarter of the topic's. Every other question keeps its key step out of the picture and the alt: count-weekday is never asked of a page that is shown, for counting its column would answer it.
- About half the tasks go without a picture: the statement gives today, yesterday or tomorrow, a month, a month's length and the weekday of its 1st, and the number of days, weeks or months, in words. The hidden scene holds exactly those facts; the solver refuses every question with no scene.
- The solution picture is a `strip` of the last days counted with the asked day marked, the month's page with the dates found marked in colour, or two sheets with the month found.

## Questions
- `weekday-after` (calendar): the weekday some days after today, the week going round; question `{"ask": "weekday-after"}`; givens `{"days": n}` (1 to 31), and `{"sheet": i}` (the sheet the statement names, the first when left out) and `{"is": "today" | "yesterday" | "tomorrow"}` (what that sheet is, today when left out); reads torn-off sheets only: the named sheet with its weekday, and a sheet asking "weekday", if one does, whose date must be the day counted to; a page or a strip is refused; the answer is a {text} of the weekday's whole name, "Monday" … "Sunday", so text options as a child reads them.
- `weekday-before` (calendar): the weekday some days before today; question `{"ask": "weekday-before"}`; givens and reads as for weekday-after; the answer is a {text}, "Monday" …
- `weekday-of-date` (calendar): the weekday of a date on a month's page; question `{"ask": "weekday-of-date"}`; givens none when the page marks one date, or asks one date with `ask`, else `{"date": d}`; reads a month page only, whole, and the mark on the date; the answer is a {text}, "Monday" …
- `date-after` (calendar): the date some days after a day; question `{"ask": "date-after"}`; on torn-off sheets givens `{"days": n}` with `sheet` and `is` as for weekday-after, reading the named sheet's `day` and a sheet asking "day", whose weekday must agree, the date counted to at most the 28th; on a month page or a strip givens `{"days": n, "from": d}` or `{"days": n, "from": {"weekday": "Fri", "nth": 1}}` (the nth of that weekday, 1 to 5), the date counted to within the dates shown; the answer is a {number}, so number options.
- `month-after` (calendar, to build): the month some months after the month of a torn-off sheet, the year going round, December then January; question `{"ask": "month-after"}`, no members; givens `{"months": n}` (1 to 24), and `{"sheet": i}`, the named sheet, the first when left out; reads torn-off sheets only: the named sheet's `month`, one of the twelve English names in full ("January" … "December"), and its `day`; and a sheet with `ask` "month", if one, whose `day` must be the named sheet's; refuses a page or a strip, a month name not among the twelve, a `weekday` on either sheet (months later it is not known), two different days, and a day past the 28th; the answer is a {text} of the month's whole name, so text options "January" … as a child reads them.
- `month-before` (calendar, to build): the month some months before the month of a torn-off sheet, January then December going back; question `{"ask": "month-before"}`; givens, reads and refusals as for month-after; the answer is a {text}, "January" …
- `count-weekday` (calendar, to build): how many dates of a month fall on a weekday; question `{"ask": "count-weekday"}`, no members; givens `{"weekday": "Fri"}`, one of "Mon" … "Sun"; reads a month page only: its `first`, `days` and `weekStart`; refuses a strip, sheets, and a page that shows `marks`, `ask`, `blots` or `askWeekdays` (facts it does not read); the answer is a {number}, 4 or 5, so number options. The task goes without a picture: the statement gives the weekday of the 1st and the month's length.

## Not allowed
- month lengths, leap years or any fact about dates the statement or the picture does not give;
- years, or a date of a real holiday, feast day or birthday of a real person;
- more than 31 days counted, more than 24 months counted, or a date above 31;
- on torn-off sheets, a count past the 28th or into another month, or a third sheet the question does not read;
- a mark on a month's page on a date the question does not name;
- count-weekday below difficulty 4, or with its page shown;
- words read two ways, such as "next Friday", "this weekend", "in a week" or "in two months": say "7 days after today", "3 months later", "the same date 3 months later".
