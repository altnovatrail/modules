---
id: calendar
title: Dates across months
prerequisites: [equal-groups]
kinds: [calendar]
picture: 40
solver: calendar
questions: [weekday-after, weekday-before, weekday-of-date, date-after, days-between, count-weekday, first-weekday]
read_off: []
answer: both
limits: {"asks:count-weekday": {most: 0, until: 2}, "asks:first-weekday": {most: 0, until: 3}}
told:
  - {says: '\b(?:January|February|March|April|May|June|July|August|September|October|November|December) has (?:28|30|31) days', until: 2}
---

## Idea
Seven days on, the weekday is the same, so a long count of days needs only what is left over after the
whole weeks. The months are the same thing: 28 days are 4 whole weeks, 30 days are 4 weeks and 2
days, 31 days are 4 weeks and 3 days. So if 1 May is a Friday, 1 June is 3 days on, a Monday, for May has
31 days; and 1 July is 2 more days on, a Wednesday, for June has 30. The days left over of two months are
simply added: 3 and 2 are 5. When they come to 7, the weekday is the same again: from 1 April to 1
July go 30, 31 and 30 days, 91 in all, 13 whole weeks. Dates cross a month's end in the same way:
26 April and 10 days is 4 days to 30 April and 6 more, 6 May. The olympiad step is to take the
whole weeks off a month whose length the child must know, and to use only the days left. Grade 2 counts
up to 31 days on, stays inside one month and hops from month to month; grade 3 crosses the month's
end. A cycle of anything else than days of the week is remainders'.

## The learner can
- say how many days each month has, and which month comes before and after;
- take whole weeks off a number of days up to 365, and count on by the days left;
- say how far a weekday moves from a date to the same date a month later: 2 days, 3 days or none;
- find the weekday of a date one, two or three months on, or back;
- find a date some days on or back, over the end of one or two months, and from December into January;
- count the days from one date to another, and say whether both ends count;
- find the dates of a weekday in a month from one date that is known, up to its last one;
- find how many times a weekday comes in a month, and go back from that to the 1st.

## Harder
Keep about 6 tasks of weekday-of-date, 4 of weekday-after and weekday-before, 5 of date-after, 2 of
days-between, 2 of count-weekday and 2 of first-weekday.
- a number of days on: 45 or 60 (1) → 100 (2) → 200, or from yesterday (3) → 365 (4)
- the date some days on: over one end of a month (1) → back over it (2) → over two ends, or December to January (3)
- one month on, the same date (1 and 2) → one month back (2) → one month on, another date (3) → two months on (4) → three months on, with 8 days left over past four weeks a month, never just 7, as from April to July or from September to December, where counting four weeks a month comes out right (5)
- the month's length told (1 and 2) → left to the child (from 2; always from 3)
- days between two dates: over one end (2) → over two ends, or both ends counted (3)
- the last Thursday of a month from its 15th (3) → the second Sunday of the month after the page (4)
- how many Fridays a month has, the 1st given (3) → the same of the month after (4) → which day the 1st is, from the weekdays that come five times (4 and 5)
- a sheet or a page → told in words alone
- Stories, one a task: a school play and its first practice, a pen friend, a kite fair, seeds that sprout,
  a boat trip, a library book, a choir, a street market, a caterpillar, a camp by a lake, a museum that is
  shut on one weekday, a snow hut that lasts, a comic that comes out each week, a tortoise that wakes up.

## Examples
1. **Difficulty 1.** "Today is 26 April. April has 30 days. Lin's pen friend arrives 10 days after today. On which date does the pen friend arrive?"
   No picture. Hidden scene: `calendar`, style `sheets`, one sheet, month April, day 26. Solution picture: style `strip`, start 26, days 30, count 11, the last day coloured.
   Answer: 6 May (4 days to 30 April, then 6 more).
   Options: 6 May, 5 May, 36 April, 16 April, 10 May.
   Trap: 5 May (off-by-one: counts 26 April itself as the first of the 10 days); 36 April (month-length: goes on past the month's last day); 16 April (reversed-relation: counts back); 10 May (wrong-start: counts the 10 days from the end of April).
   Given: `{"ask": "date-after", "across": true}`, givens `{"days": 10}`; text options.
2. **Difficulty 2.** "The sheet shows the day of Uma's dance show. Her first practice was on 4 August of the same year. On which day of the week was it?"
   Picture: `calendar`, style `sheets`, one sheet: September, 4, Fri. Solution picture: two sheets, August 4 Tue and September 4 Fri.
   Answer: Tuesday (from 4 August to 4 September go the 31 days of August, 4 weeks and 3 days; 3 days back from Friday).
   Options: Tuesday, Wednesday, Friday, Monday, Thursday.
   Trap: Wednesday (month-length: takes the 30 days of September, the month beside it); Friday (month-length: takes a month for four whole weeks); Monday (reversed-relation: goes 3 days on); Thursday (answered-other-question: gives the day before the show).
   Given: `{"ask": "weekday-before"}`, givens `{"days": 31}`; text options. The same sheet with `{"ask": "weekday-of-date"}` and `{"month": "August", "date": 4}` proves it too.
3. **Difficulty 3.** "15 July is a Tuesday. A street market comes on the last Thursday of July. On which date does the market come?"
   No picture. Hidden scene: `calendar`, style `month`, month July, first Tue, days 31; the solution shows it, the Thursdays coloured.
   Answer: 31 (Thursday is 17 July, then 24 and 31, and July has 31 days).
   Options: 17, 24, 29, 30, 31.
   Trap: 24 (month-length: thinks July ends before a day 31); 17 (answered-other-question: gives the first Thursday after 15 July); 29 (wrong-start: counts the weeks from Tuesday 15 July); 30 (off-by-one: puts Thursday one day after Tuesday).
   Given: `{"ask": "date-after"}`, givens `{"days": 28, "from": {"weekday": "Thu", "nth": 1}}`, the first Thursday being 3 July; number options.
4. **Difficulty 4.** "The page shows October. Dana's choir sings on 9 December of the same year. On which day of the week does it sing?"
   Picture: `calendar`, style `month`, month October, first Thu, days 31. Solution picture: the page of December, first Tue, days 31, the 9th coloured.
   Answer: Wednesday (October moves a weekday 3 days on, November 2; 9 October is a Friday, and 5 days on is Wednesday).
   Options: Wednesday, Saturday, Thursday, Tuesday, Friday.
   Trap: Saturday (quotient-for-rest: 69 days are 9 weeks and 6 days, and it goes 9 days on from Thursday 1 October); Thursday (month-length: gives November 31 days); Tuesday (month-length: gives October 30 days); Friday (answered-other-question: reads the 9th on the page of October).
   Given: `{"ask": "weekday-of-date"}`, givens `{"month": "December", "date": 9}`; text options.
5. **Difficulty 5.** "A month has 30 days. It has five Sundays, but only four Mondays. On which day of the week is the 1st of this month?"
   No picture and no scene: the statement gives both counts. Solution picture: `calendar`, style `month`, first Sat, days 30, the Saturdays and the Sundays coloured.
   Answer: Saturday (30 days are 4 weeks and 2 days, so only the weekdays of the 1st and the 2nd come five times; Sunday does and Monday does not, so Sunday is the 2nd).
   Options: Saturday, Sunday, Friday, Monday, Wednesday.
   Trap: Sunday (off-by-one: puts the Sunday on the 1st, and then Monday would come five times too); Friday (month-length: 31 days would give three weekdays five times); Monday (answered-other-question: gives the day that comes four times); Wednesday (quotient-for-rest: goes back by the 4 weeks from Sunday, not by the days left).
   Given: `{"ask": "first-weekday"}`, givens `{"days": 30, "counts": {"Sun": 5, "Mon": 4}}`; text options. Asked of all seven pages of 30 days, count-weekday gives 5 and 4 for Saturday alone.

## Mistakes
- month-length: gives a month the wrong number of days: four whole weeks, 30 for 31, the days of the month beside it, or goes on past its last day.
- quotient-for-rest: moves the weekday by the number of whole weeks, not by the days left over: 31 days are 4 weeks and 3 days, so 4 on.
- wrong-start: counts from another day than the one told: the 1st, the end of the month, yesterday for today, or the date told instead of the weekday's first date.
- off-by-one: counts the day it starts from as the first, or lands one day beside the right one.
- reversed-relation: counts on for "before", or back for "after", also from a month to the one before it.
- past-december: stops at 31 December or goes on to a thirteenth month, instead of going on to 1 January.
- answered-other-question: gives another day the task names or passes: the weekday of the date beside the asked one, the first such day for the last, the same date in the month shown.

## Ways
- whole-parts-off: takes the whole weeks off the days, or off each month, and moves the weekday by what is left. The topic's own way, for every weekday far away.
- count-in-steps: writes the dates of one weekday in sevens, up to the month's end. Good for the last Thursday and for how many Fridays.
- draw: draws the last days of one month and the first of the next in a row, and hops over the end. Good for a date some days on and for the days between two dates.
- look-for-pattern: writes the weekday of the 1st, month after month, 3 on after 31 days and 2 on after 30. Good for two or three months at once.

## How to explain
First ask how many days the month has. Say the months on your knuckles if you are not sure. Now take the
whole weeks off, for a whole week changes nothing: Friday is Friday again. What is left over? That is how
far the weekday moves. Do so for each month you pass, and add the days that are left over; if they make a
whole week, they go too. The month you pass is the one that ends, not the one you come into. For a date some
days on, walk to the last day of the month first, see how many days are still to go, and start the new month
with its first day.

## Pictures
- `calendar`, style `sheets`: one torn-off sheet with its month, its day and its weekday, a month and a day
  alone for date-after, or two sheets for days-between, each a month and a day alone. The
  statement says what the sheet is: today, yesterday, a feast.
- `calendar`, style `month`: a page with its `month`, `first` and `days`, `weekStart` Mon. The question is always
  about another month than the page's. A mark stands only for weekday-of-date, on the date of the same number
  as the one asked: the 8th of a page of May where 8 June is asked. Any other mark is a fact the solver does
  not read, and date-after and count-weekday take a page with none.
- Never drawn: the asked date or weekday, the page of the asked month, a strip over the month's end in the
  statement, a page for count-weekday or date-after about its own month.
- Eight or nine tasks show a sheet or a page, three of them at least a month page; the others give one date with its weekday and the question in
  words. A date known by its weekday goes into the hidden page as `first`: 15 July a Tuesday is a page of July
  with `first` Tue. A task of first-weekday has no scene, and its solution draws the page.
- The solution's picture is a strip of at most 14 days over the month's end, a page with the dates found in
  colour, or the two sheets side by side. A strip has one `month` band, so it leaves the name out.
- Nothing is read off: a weekday on a page that is shown was grade 2's.

## Questions
A month stands by its whole English name; the solver knows its days, February with 28. The months stand in one
run, March to February of the next year, and no question that names a month goes over the end of February. A
count in days alone may, since its days are told: its sheet then shows a day and a weekday, and no month.
- `weekday-after`, `weekday-before` (calendar): the weekday some days after or before today; no members; givens `{"days": n}`, n from 1 to 365, and `is` "today" (when left out), "yesterday" or "tomorrow", which day the sheet is; reads one sheet with a day and a weekday, never a weekday alone, so a task in words names both, "Wednesday the 8th"; the answer is a {text}, "Tuesday". From a Tuesday, 100 days on is "Thursday". A second sheet that asks the weekday only where the day counted to is in the same month, so never here.
- `weekday-of-date` (calendar): the weekday of a date in another month than the one shown; no members; givens `{"month": "December", "date": 9}`, both; the answer is a {text}.
- given `month` (calendar): for weekday-of-date, for date-after from a weekday, and for count-weekday, the month the question is about, another than the scene's. The scene is a page that names its `month`, or, for weekday-of-date alone, one sheet with month, day and weekday. The solver lays out the asked month from it and answers as on that month's own page: `date`, `from` and `days` are then of the asked month. `date` is always given, never taken from a mark, and `from` is a weekday and its `nth`, never a date. Refused: a scene with no month, more than one sheet, a page with `ask`, `blots` or `askWeekdays`, a page with another number of days than its month has, a date the asked month does not have, the scene's own month, a month more than three places from it in the run, on or back. Page October, first Thu, `{"month": "December", "date": 9}`: "Wednesday". Page May, first Fri, date-after with `{"month": "June", "days": 7, "from": {"weekday": "Sun", "nth": 1}}`: 14. Page May, first Wed, count-weekday with `{"month": "June", "weekday": "Sat"}`: 5.
- `date-after` (calendar): on a page, the date some days after the nth of a weekday, within the month: givens `{"days": n, "from": {"weekday": "Thu", "nth": 1}}`; the answer is a {number}.
- `date-after` with `across` (calendar): `{"ask": "date-after", "across": true}` on one sheet with a month and a day, and no weekday, counts over the ends of months; givens `{"days": n}`, 1 to 100, and `back`, true to count back; the answer is a {text}, the day and the month, "6 May"; refused with no month on the sheet, with a weekday or a second sheet, with `is`, or over the end of February, on or back. 26 April and 10 days: "6 May"; 10 December and 30 days: "9 January"; 10 June and 21 days back: "20 May".
- `days-between` (calendar): how many days from the first sheet to the second; no members; givens none, or `{"both": true}`, which counts the first and the last day too, one more; reads two sheets, each a month and a day; the answer is a {number}; refused when the second is not later in the run, or more than 100 days on, counted without `both`, or when a sheet shows a weekday. 17 April and 5 June: 49, and with `both` 50.
- `count-weekday` (calendar): how many times a weekday comes in a month; givens `{"weekday": "Fri"}`, and `month`; reads a page with its first weekday and its days; the answer is a {number}, 4 or 5.
- `first-weekday` (calendar): the weekday of the 1st from how many times some weekdays come; no members; a scene is refused, so the task holds none; givens `{"days": n, "counts": {"Sun": 5, "Mon": 4}}`, `days` 30 or 31, one to four weekdays, each 4 or 5; the solver tries all seven; the answer is a {text}, and it is proved only when one of them fits; when two or more do, "It cannot be told" matches. 30 days, Sunday five times and Monday four: "Saturday".

## Not allowed
- the end of February passed by a date or a month, February's own length asked, 29 February, a year named, a real holiday, or a birthday of somebody real;
- a count up to 28 days from today that stays inside its month, a month some months on, a weekday read off a page: grade 2's;
- a cycle other than the week's seven days, such as a watering every 3 days: remainders'; times of day: clocks';
- how many meetings between two dates, where the step is points or gaps: posts-and-gaps';
- more than 365 days, more than 100 where the answer is a date or the days between two dates, or more than three
  months on or back;
- "from … to …" with a number of days asked and no word whether both days count;
- a month's length told from difficulty 3 on, but for a month with no name, whose days the statement gives;
- count-weekday below difficulty 3, first-weekday below 4;
- "next Friday", "in a week", "this weekend", "a month later" for a number of days: say the date;
- a mark or a sheet the question does not read.
