---
id: calendar
title: Days of the week
prerequisites: [patterns]
kinds: [calendar]
picture: 60
solver: calendar
questions: [weekday-after, weekday-before, weekday-of-date, date-after]
read_off: [weekday-of-date]
answer: both
---

## Idea
The seven days of the week always come in the same order, Monday to Sunday and then Monday again. The learner names tomorrow, the day after tomorrow or yesterday, and the day one week or ten days on. On a month's page the learner reads the weekday of a date, or finds the date of a weekday some weeks later. The olympiad step is that the week goes round. Seven days on it is the same weekday again, so ten days on is three days on, and a week later the date is 7 more. Today is where the child stands, so it is not one of the days counted. A month's page shows its dates up to 31 as labels to read; there a date asked or offered may go up to 31, and every count of days stays within 20.

## The learner can
- say the days of the week in order from any day, forwards and back;
- name tomorrow, the day after tomorrow, yesterday and the day before yesterday;
- find today from yesterday or from tomorrow;
- see that one week later is the same weekday, and its date 7 more;
- read the weekday of a date on a month's page from its column;
- count on up to 20 days by jumping a whole week at a time.

## Harder
- tomorrow → the day after tomorrow → 3 to 6 days on
- one week on → ten days on (a week and three days) → two weeks on
- from today → from yesterday or tomorrow, finding today first
- forwards → back → both in one task
- a page where every date shows → dates under ink blots → the asked date as "?"
- words only → torn-off sheets → a month's page
- a trap in plain sight (tomorrow for the day after) → a trap in a detail (counting today, or counting from yesterday)

## Examples
1. **Difficulty 1.** "The sheet shows today. The party was the day before yesterday. On which day of the week was it?"
   Picture: `calendar`, style `sheets`: one sheet, day 9, weekday Wed. Solution picture: a `strip` from Monday the 7th, three days, with the 7th marked.
   Answer: Monday. Options: Monday, Tuesday, Wednesday, Thursday, Friday.
   Trap: Tuesday (stopped-early: gives yesterday); Friday (reversed-relation: counts two days on).
   Given: `{"ask": "weekday-before"}`, givens `{"days": 2}` (the sheet is today); options text "Monday", "Tuesday", "Wednesday", "Thursday", "Friday".
2. **Difficulty 2.** "A kite marks the day of the kite party. Which day of the week is it?"
   Picture: `calendar`, style `month`, month June, first Sat, days 30, marks: the 12th with a kite. A read-off task.
   Answer: Wednesday. Options: Monday, Tuesday, Wednesday, Thursday, Saturday.
   Trap: Saturday (wrong-start: gives the weekday of the 1st); Tuesday (wrong-part: reads the column next to the date).
   Given: `{"ask": "weekday-of-date"}`, givens none (the one mark names the date); options text "Monday", "Tuesday", "Wednesday", "Thursday", "Saturday".
3. **Difficulty 3.** "Today is the 3rd of the month. Granny comes 7 days after today. On which date does she come?"
   No picture. Hidden scene: `calendar`, style `sheets`, two sheets: day 3 (today), and a sheet with `ask` "day". Solution picture: a `strip` from the 3rd, eight days, with the 10th marked.
   Answer: 10. Options: 4, 7, 9, 10, 11.
   Trap: 9 (off-by-one: counts today as the first of the seven days); 4 (wrong-operation: takes 7 days for one day, tomorrow).
   Given: `{"ask": "date-after"}`, givens `{"days": 7}`; number options.
4. **Difficulty 4.** "A fair is on the first Saturday of May. The next fair is two weeks later. What is its date?"
   Picture: `calendar`, style `month`, month May, first Thu, days 31, blots on the 10th, 17th, 24th and 31st (every Saturday but the 3rd).
   Answer: 17 (the first Saturday is the 3rd; 3, 10, 17). Options: 10, 14, 15, 16, 17.
   Trap: 10 (stopped-early: stops after one week); 15 (wrong-start: counts two weeks from the 1st).
   Given: `{"ask": "date-after"}`, givens `{"days": 14, "from": {"weekday": "Sat", "nth": 1}}`; number options.
5. **Difficulty 5.** "Tomorrow is Monday. Bee's party is 9 days after today. On what day is it?"
   No picture. Hidden scene: `calendar`, style `sheets`: day 8, weekday Mon (tomorrow); day 16, `ask` "weekday". Solution picture: a `strip` from Sunday the 7th, ten days, with the 16th marked.
   Answer: Tuesday (today is Sunday; a week on is Sunday again; two more days give Tuesday). Options: Sunday, Monday, Tuesday, Wednesday, Thursday.
   Trap: Wednesday (wrong-start: counts the 9 days from tomorrow); Monday (off-by-one: counts today as one of the 9 days).
   Given: `{"ask": "weekday-after"}`, givens `{"days": 9, "is": "tomorrow"}` (the first sheet is tomorrow; the count runs from today); options text "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday".

## Mistakes
- stopped-early: gives yesterday for the day before yesterday, or stops after the first week.
- reversed-relation: counts back for "after" or on for "before".
- off-by-one: counts today as one of the days, so it ends one day short.
- wrong-start: counts from another day than the one the statement names, such as tomorrow or the 1st.
- wrong-part: on a month's page, reads the weekday of the column next to the date.
- wrong-operation: takes a whole week for one day.

## Ways
- count-in-order: says the days aloud and puts up a finger for each day after today, then stops at the number asked. Good up to about seven days.
- look-for-pattern: knows that a week on is the same weekday, so ten days on is three days on, and a week later the date is 7 more. The goal for longer counts.
- point: on a month's page, slides a finger from the date up its column to the name of the day. Good for weekday-of-date and for a week later (one row down).
- draw: draws a week as a circle of seven days and walks round it. Good for crossing Sunday into Monday.

## How to explain
Say the days like a song: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, and then Monday again. Draw them as a circle of seven: walking once round brings you back to the same day, and that is one week. You stand on today, so your first step lands on tomorrow; do not count where you stand. For nine days, walk round once, which is seven days, and then two more steps. On a month's page, put your finger on a date and slide it up to the name at the top of its column.

## Pictures
- `calendar`, style `month`: `month` (a name), `first` (the weekday of the 1st), `days` (28 to 31), `weekStart` Mon by default, `marks` (a colour or a thing on a date), `ask` ("?" in place of a date), `blots` (ink over dates), `askWeekdays` ("?" in place of the names above some columns, for a harder weekday-of-date).
- `calendar`, style `strip`: days in a row (up to 14) from `start`, `count` of them, with the weekdays named when `first` is given. It names every weekday, so a strip asks only for dates (`date-after`), or draws a solution.
- `calendar`, style `sheets`: up to 5 torn-off sheets, each with a `day`, a `weekday` and a `month` if needed, and `ask` "weekday" or "day" on the asked sheet. A task's scene holds at most two sheets: the sheet the statement names (today, yesterday or tomorrow) and the asked sheet; any other sheet is a fact no question reads, and the gate refuses the task. A sheet of today is the statement picture of a "today and tomorrow" task, and the hidden scene of a task in words. The named sheet shows its `weekday` for a weekday question and its `day` for date-after; the asked sheet's date or weekday must agree with the count.
- Torn-off sheets show no month's length: the solver refuses a count on sheets past the 28th, or into another month (two sheets with different `month`s). A count past the 28th goes on a month page or a strip.
- On a month page or a strip the solver reads the whole page — `first`, `days`, `start`, `count`, `blots`, `ask`, `askWeekdays` —, and of the marks only those on the dates the question names: the date asked, or the dates counted from and to. A mark on any other date is refused as a fact no question reads. A page's `ask` must be the date the question answers.
- Never drawn: the asked weekday or date. On a month's page the asked date is a "?" or lies under a blot, and a strip never asks a weekday.
- Read-off: `weekday-of-date` is read-off, since reading the page is the skill, and its alt holds the key. Such tasks are at most a quarter of the topic's tasks. Every other question keeps its key step out of both the picture and the alt.
- About 40% of tasks go without a picture. The statement gives today, yesterday or tomorrow, and the number of days, in words. The hidden scene gives the sheets dates of the writer's choosing that fit, which the statement does not mention; the solver refuses every question with no scene.
- The solution picture is a `strip` from today to the asked day with the asked day marked, or the month's page with the asked date marked in colour.

## Questions
- `weekday-after` (calendar): the weekday some days after today, the week going round; question members none; givens `{"days": n}`, and `{"sheet": i}` (the index of the sheet the statement names, the first when left out) and `{"is": "today" | "yesterday" | "tomorrow"}` (what that sheet is, today when left out); reads torn-off sheets only, the named sheet with its weekday and the sheet asking "weekday", if one does, whose date must be the day counted to; a month page or a strip is refused; answers `{text}` of the weekday's whole name, "Monday" to "Sunday", so the options are text "Monday", …, as a child reads them. A scene names a weekday by its three letters, "Mon", and a month page heads its columns so; a torn-off sheet writes the weekday in full.
- `weekday-before` (calendar): the weekday some days before today; question members none; givens as for `weekday-after`; reads the sheets as `weekday-after`; answers `{text: "Monday"}`, …
- `weekday-of-date` (calendar): the weekday of a date on a month's page; question members none; givens none when the page marks one date, or asks one date with `ask`, else `{"date": d}`; reads a month page only (not a strip or sheets), its whole page and the mark on the date; answers `{text: "Monday"}`, …
- `date-after` (calendar): the date some days after a day; question members none; on torn-off sheets givens `{"days": n}` with `sheet` and `is` as for `weekday-after`, the count running from today, reading the named sheet's `day` and the sheet asking "day", if one does, whose weekday must agree; on a month page or a strip givens `{"days": n, "from": d}` or `{"days": n, "from": {"weekday": "Sat", "nth": 1}}` (the nth of that weekday, 1 to 5; on a strip only when it has `first`), the date counted to within the dates the page or strip shows; answers `{number}`, so number options.

## Not allowed
- month lengths, leap years or any fact about dates that the picture does not show;
- months in order, years or ages (a later grade);
- more than 20 days counted, or a date above 31; a date above 20 only on a month's page, as a label to read, an option or a key;
- on torn-off sheets, a count past the 28th or into another month (the solver refuses it), or a third sheet the question does not read;
- a mark on a month's page on a date the question does not name;
- words read two ways, such as "next Friday", "this weekend" or "in one week": say "the day after tomorrow", "7 days after today", "10 days after today";
- real holidays, feast days or birthdays of real people.
