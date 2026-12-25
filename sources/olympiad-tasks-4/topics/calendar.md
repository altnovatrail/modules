---
id: calendar
title: The calendar
prerequisites: [equal-groups]
kinds: [calendar]
picture: 40
solver: calendar
questions: [weekday-after, weekday-before, weekday-of-date, date-after, days-between, count-weekday, first-weekday, weekday-times]
read_off: []
answer: both
limits: {"asks:first-weekday": {most: 0, until: 2}, "asks:count-weekday": {most: 0, until: 2}}
told:
  - {says: '\bFebruary (?:has|had) (?:28|29) days', until: 2}
  - {says: '\b(?:365|366) days', until: 2}
---

## Idea
A year of 365 days is 52 whole weeks and 1 day, so the same date a year on falls one weekday later: 12 May a
Tuesday, next year a Wednesday. When 29 February lies between the two dates there are 366 days, and it is two weekdays
later. The olympiad step is to ask what really lies between, not what the year is called. In a leap year 10 February
is a Saturday; a year earlier it was a Friday, one day back, because 29 February comes only after the 10th. The end of
February is crossed in the same way: from 25 February of a leap year 8 days on is 4 to the 29th and 4 more, 4 March. The other idea is what is
left over in a month: four whole weeks give every weekday four times, and only the weekdays of the 1st, 2nd and 3rd
can come a fifth time, two of them in 30 days, three in 31, one in 29, none in 28. So a month with more
Fridays than Thursdays begins on a Friday, whatever its length. Grade 3 crossed the ends of other months, up to
three of them, and never the end of February; here February, the leap year and the years come in. A cycle
other than the week is remainders'; hours and minutes are clocks'.

## The learner can
- take the whole weeks off a year or off up to 1000 days, and move the weekday by what is left;
- say whether 29 February lies between two dates, and move by one day or by two;
- find a date some days on or back over the end of February, in a leap year and in another;
- count the days between two dates across February;
- find the weekday of a date in another month of a leap year, on or back, and one or two years away;
- say which weekdays come five times in a month of 28, 29, 30 or 31 days, and go back from that to the 1st;
- say how often a weekday can come at the most, or at the least, in so many days.

## Harder
- a date some days on over the end of February, its days told (1) → back over it, or a leap year named and no days told (2 and 3) → over February and March (3)
- the same date a year on, 365 days told (2) → a leap year named, 29 February between or not (3) → two years on or back, one of them a leap year (4)
- the weekday some hundreds of days on (2) → 1000 days on (3)
- days between two dates, February in the middle (2) → the first and the last day counted too, or from December (3)
- the weekday of a date in March from one in January (3) → back from March to January, no days told (4)
- a weekday in February of a leap year, from the page of January: how often it comes (3)
- which weekday the 1st is: one weekday comes five times and the day before it four (3) → a weekday that comes five times in February (3) → the length of the month not told (4) → weekdays compared with one another, and the length has to be found (5)
- at most how many Sundays in a month (1), in 75 days (2), in a year (3)
- a sheet or a page → words alone
- the pool: 2 dates, 1 at most (1); 2 the same date a year on, 1 date, 1 days between, 1 days on, 1 at most (2); 2 a year on, 1 date in another month, 1 how often in February, 1 the 1st, 1 days between, 1 date (3); 1 two years on, 1 back over February, 1 the 1st, 1 page of January (4); 1 the 1st (5)
- Stories, one a task: a cousin's visit, a birthday, a lantern walk, a skating rink, a cheese that rests, a swimming course, a ship's journey, a puppet
  theatre, a tree that was planted, a snowdrop, a club that meets on Mondays, a pen friend's letter, a long walk, a bakery's special bread, an old diary.

## Examples
1. **Difficulty 1.** "The sheet shows the day when a lake froze over. It was a leap year, so February had 29 days. The ice melted 8 days after that day. On which date did it melt?"
   Picture: `calendar`, style `sheets`, one sheet: February, 25, no weekday. Solution picture: style `strip`, `days` 29, `start` 25, `count` 9, the last day coloured.
   Answer: 4 March (4 days to 29 February, then 4 more).
   Options: 17 February, 3 March, 4 March, 5 March, 33 February.
   Trap: 17 February (reversed-relation: counted back); 3 March (off-by-one: counted the 25th as the first of the 8 days); 5 March (leap-day-forgotten: went from 28 February to 1 March); 33 February (month-length: went on past the month's last day).
   Given: `{"ask": "date-after", "across": true}`, givens `{"days": 8, "leap": 0}`; text options.
2. **Difficulty 2.** "Ada's birthday is on Tuesday 12 May this year. It is 365 days from that day to her next birthday. On which day of the week is her next birthday?"
   No picture. Hidden scene: `calendar`, style `sheets`, one sheet: May, 12, Tue. Solution picture: two sheets, May 12 Tue and May 12 Wed.
   Answer: Wednesday (365 days are 52 weeks and 1 day).
   Options: Monday, Tuesday, Wednesday, Thursday, Friday.
   Trap: Monday (reversed-relation: one day back); Tuesday (off-by-one: took the year for whole weeks and lost the day left over); Thursday (leap-day-forgotten: moved two days, as over 29 February); Friday (quotient-for-rest: moved on by the 52 weeks, 3 days past whole weeks).
   Given: `{"ask": "weekday-after"}`, givens `{"days": 365}`; text options.
3. **Difficulty 3.** "The sheet is from a leap year. It shows the day of a lantern walk. The year before, the walk was on the same date. On which day of the week was the walk the year before?"
   Picture: `calendar`, style `sheets`, one sheet: February, 10, Sat. Solution picture: two sheets, February 10 Fri and February 10 Sat.
   Answer: Friday (29 February comes after the 10th, so 365 days lie between, 52 weeks and 1 day).
   Options: Wednesday, Thursday, Friday, Saturday, Sunday.
   Trap: Wednesday (quotient-for-rest: went back by the 52 weeks, 3 days past whole weeks); Thursday (leap-day-forgotten: went two days back, though 29 February does not lie between); Saturday (off-by-one: lost the day left over); Sunday (reversed-relation: went one day on).
   Given: `{"ask": "weekday-before"}`, givens `{"days": 365}`; text options. With the given `leap`, `{"ask": "weekday-of-date"}` and `{"month": "February", "date": 10, "years": -1, "leap": 0}` prove it from the dates alone.
4. **Difficulty 4.** "In a leap year, 5 March is a Monday. On which day of the week was 5 January of the same year?"
   No picture. Hidden scene: `calendar`, style `sheets`, one sheet: March, 5, Mon. Solution picture: three sheets, January 5 Thu, February 5 Sun and March 5 Mon.
   Answer: Thursday (January moves a weekday 3 days, February of a leap year 1 day; 4 days back from Monday).
   Options: Monday, Wednesday, Thursday, Friday, Sunday.
   Trap: Monday (month-length: took both months for four whole weeks); Wednesday (month-length: gave February 30 days); Friday (leap-day-forgotten: gave February 28 days); Sunday (quotient-for-rest: 60 days are 8 weeks and 4 days, and it went 8 days back).
   Given: `{"ask": "weekday-of-date"}`, givens `{"month": "January", "date": 5, "leap": 0}`; text options.
5. **Difficulty 5.** "One month had more Tuesdays than Wednesdays. It had just as many Sundays as Tuesdays. On which day of the week did this month begin?"
   No picture and no scene: `first-weekday` reads none. Solution picture: `calendar`, style `month`, `first` Sun, `days` 31, the Sundays, the Mondays and the Tuesdays coloured.
   Answer: Sunday (Tuesday and Sunday come five times, Wednesday four; the weekdays that come five times stand in a row, at most three of them, so they are Sunday, Monday and Tuesday, the 1st, the 2nd and the 3rd of 31 days).
   Options: Monday, Tuesday, Wednesday, Saturday, Sunday.
   Trap: Monday (month-length: gave the month 30 days, with Monday and Tuesday first, and then Sunday comes four times); Tuesday (four-of-each: took Tuesday for the only weekday that comes more than four times); Wednesday (reversed-relation: took the weekday that comes less often); Saturday (off-by-one: began one day early, and then Tuesday comes four times).
   Given: `{"ask": "first-weekday"}`, givens `{"counts": {"Tue": 5, "Wed": 4, "Sun": 5}}`; text options.

## Mistakes
- leap-day-forgotten: gives February of a leap year 28 days, or adds the extra day where 29 February does not lie between.
- month-length: gives a month the wrong number of days, takes it for four whole weeks, or goes on past its last day.
- quotient-for-rest: moves the weekday by the number of whole weeks, not by the days left over.
- off-by-one: counts the first day as a step, or lands one day beside the right one.
- reversed-relation: counts on for "before" or back for "after", or takes the weekday that comes less often for the one that comes more.
- wrong-start: counts from the 1st or from the month's end, not from the day told.
- four-of-each: thinks that every weekday comes just four times in a month, and leaves out the days after four weeks.
- past-december: stops at 31 December, or takes a date in January for one of the old year.

## Ways
- whole-parts-off: takes the whole weeks off a year, a month or a number of days, and moves by what is left. The topic's own way.
- draw: draws the last days of February and the first of March in a row, or a line of time with 29 February on it, and sees whether it lies between.
- look-for-pattern: writes how far a weekday moves: 3 after 31 days, 2 after 30, 1 after 29, none after 28; 1 after a year, 2 over 29 February.
- count-in-steps: writes the dates of one weekday in sevens. Good for the weekdays that come five times.
- make-a-table: writes under the first days of a month their weekdays, for each length of the month, and crosses out what does not fit.

## How to explain
Whole weeks change nothing, so ask only what is left over. A year is whole weeks and one day more. Is there a twenty-ninth of February
on the way? Do not look at the name of the year. Put one finger on the first date and one on the second, and see whether that day lies
between your fingers. If it does, the weekday moves one day more. For a month, lay down four whole weeks: now every
weekday has come the same number of times. The few days left over come once more, and they are the very same
weekdays with which the month began. So the days that come most often tell you how it starts.

## Pictures
- `calendar`, style `sheets`: one torn-off sheet with its month, its day and, where a weekday is asked, its weekday; two sheets, a
  month and a day alone, for `days-between`. The words say what the sheet is: today, a birthday, a page of an old diary. A sheet shows no year, so whether
  the year is a leap year stands in the words.
- `calendar`, style `month`: a page with its `month`, `first` and `days`, `weekStart` Mon, always of another month than the one asked. A page of
  February with 29 days gives the leap year away: use one only where the words name it.
- Never drawn: the asked date or weekday, a strip over the end of February, the page of the asked month.
- Ten or eleven of the tasks show a sheet or a page, no more than two of them a page. `first-weekday` and `weekday-times` have no scene; their solution draws the page.
- The solution draws a strip of at most 14 days, a page with the dates found in colour, or up to three sheets side by side, which a phone still shows; the kind takes five.
- Nothing is read off. A key that is a weekday never stands on the picture; one that is a number of days is never the date of a sheet.

## Questions
Months stand by their whole English names. Without the given `leap` the solver keeps its present run, March to February, and refuses to pass the end of February.
- `weekday-after`, `weekday-before` (calendar): the weekday some days after or before the sheet's; givens `{"days": n}`, 1 to 365, and `is`, "today" when left out, "yesterday" or "tomorrow"; reads one sheet with a day and a weekday; answers `{text}`, "Wednesday". It takes the number of days as told: that a year has 365 the solver does not prove.
- lacks range (calendar): `days` of `weekday-after` and `weekday-before` 1 to 1000, now 365. Wednesday and 1000 days on: "Tuesday".
- lacks member `leap` (calendar): a given of `weekday-of-date`, `date-after` with `across`, `days-between` and `count-weekday`: a whole number 0 to 3, how many years after the scene's year the next leap year is, 0 when it is the scene's own; every fourth year before and after it is one too. The scene's year is that of its sheet, its page, or the first of two sheets. With `leap` the months run on from year to year, February with 28 or 29 days, a count may pass the end of February, and `month` may be any other month of the scene's year, not only one three places away. `date-after`: 25 February, 8 days, `leap` 0: "4 March", `leap` 2: "5 March". `days-between`: the second sheet is the first such date after the first one, at most 366 days on: 26 January and 14 March, `leap` 0: 48. `count-weekday`: a page of January, `first` Mon, `{"month": "February", "weekday": "Thu", "leap": 0}`: 5. Refused: a day 29 February in a year that is no leap year, a page of February whose `days` are not the year's.
- lacks member `years` (calendar): a given of `weekday-of-date`, only beside `leap`: a whole number from −4 to 4, how many calendar years after the scene's the asked date lies, 0 when left out. `month` may then be any month of that year, the scene's own too when `years` is not 0. Reads the sheet or the page as now; answers `{text}`. A sheet of 8 September, Thu, `{"month": "September", "date": 8, "years": 1, "leap": 0}`: "Friday"; 10 February, Sat, `years` −1, `leap` 0: "Friday"; 5 March, Mon, `{"month": "January", "date": 5, "leap": 0}`: "Thursday".
- `weekday-of-date`, `date-after`, `days-between` (calendar): the weekday of a date in another month, from one sheet or page; with `across` the date some days on or, with `back`, before one sheet, 1 to 100 days; the days from the first of two sheets to the second, with `both` the first and the last too. The answers are `{text}`, `{text}` as "4 March" and `{number}`. A sheet for the last two shows no weekday.
- `count-weekday` (calendar): how many times a weekday comes in the month of the page or in `month`; answers `{number}`, 4 or 5.
- `first-weekday` (calendar): the weekday of the 1st from how many times one to four weekdays come; no scene; givens `{"days": 31, "counts": {"Wed": 5, "Tue": 4}}`: "Wednesday"; "more Fridays than Thursdays" is 5 and 4. Proved only when one weekday fits.
- lacks range (calendar): `days` of `first-weekday` 29 to 31, now 30 or 31, and it may be left out: then every length from 28 to 31 is tried, and it is proved when one weekday alone fits, for one length or for several. 28 stays refused as a given, since each weekday then comes four times whatever the 1st is. 29 days, `{"Sun": 5}`: "Sunday". No `days`, `{"Tue": 5, "Wed": 4, "Sun": 5}`: "Sunday"; `{"Fri": 5, "Thu": 4}`: "Friday".
- lacks question `weekday-times` (calendar): how many times one weekday comes at the most, or at the least, in so many days in a row, whatever day they begin with. Member `is`, "most" or "fewest"; givens `{"days": n}`, 7 to 366; a scene is refused; answers `{number}`. 31 days: 5 and 4; 75 days: 11 and 10; 365 days: 53 and 52.

## Not allowed
- a year named by its number, the rule by which years are leap years, or a real date of the news; a real holiday or anybody's real birthday;
- from difficulty 3 on, February's days or the days of a year told; the words "leap year" stay in the statement, and at any difficulty a task over the end of February says whether the year is one;
- a birthday on 29 February, or the question in which years a date exists;
- a weekday or a date inside one month, or across the ends of other months alone: grades 2 and 3 have them;
- a cycle other than the seven days: remainders'; times of day: clocks'; how old somebody is: ages';
- more than 1000 days, more than 100 where a date is asked, more than four years;
- "from … to …" with a number of days asked and no word whether both days count;
- "next Friday", "a year later" with no date, "in a week": say the date;
- two weekdays that both fit; a mark or a sheet the question does not read.
