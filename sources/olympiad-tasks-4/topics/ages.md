---
id: ages
title: Ages
prerequisites: [compare-groups]
kinds: [bars]
picture: 35
solver: [bars, ages]
questions: [value, age, sum-of-ages, years-until, years-ago]
read_off: []
answer: number
limits: {clues: 3}
told:
  - {says: "one year older", until: 1}
---

## Idea
Years pass for everybody alike. So the gap between two people never changes, while "how many times as old"
changes every year. Mum is 34 and Leo 10: the gap is 24 for ever. When Mum is 3 times as old, that gap is
exactly 2 of Leo's bars, so Leo is 12 then, in 2 years. The olympiad step is to take the gap itself for the bars of the
year asked. A sum of ages grows by one year for EACH person: four people are 20 years older together after 5 years.
So a sum told for now is brought to the other time first, and only then shared into parts. If a family's sum
grew by less than that, somebody was not born yet, and what is missing tells the age. The hardest story moves both
people in time: "when I was as old as you are now, you were 4". Going back by the gap and going on by the gap
puts equal steps between the ages, 4, 16, 28, 40, and one step is the gap. Grade 3 keeps one age some years on, a sum of
ages told for one other time, and "times as old" with the gap told. Its hardest questions, "in how many years" and two people
at two times, are the lower steps here; then come a third person, a birth between them, the children together, and a story that goes back and on. Any other amounts told as "times as many" are compare-groups'.

## The learner can
- see that the gap between two people stays, and find it from two ages or from how old one was when the other was born;
- draw the ages of one year as bars and say how many bars the gap is;
- find in how many years, or how many years ago, one is so many times as old as another;
- bring a sum of ages to another year, with the years added or taken off once for each person;
- keep "now" and "then" apart, and go back to the time the question asks about;
- find the age of a child from a sum of the family told for a year before the child was born;
- put the ages of a talk about "when I was as old as you" on one line, with equal steps;
- check an answer in both years of the story.

## Harder
- in how many years, or how many years ago, twice as old (1) → 3 to 6 times (2, 3) → as old as two or three children together (3, 4)
- both ages told (1, 2) → the gap told by a birth (2) → "times as old" now and other times as old in some years (4)
- "times as old" and the sum in the same year, a third person among them (1, 2) → the sum now and "times" some years ago or on (3) → the same for three people (4)
- when a family's ages will add up to a number (2) → a sum before the youngest was born (4)
- "9 years ago Pia was as old as Rui is now", with their sum (3) → the same with no number of years told, back and on (5)
- the gap or the older one asked (1, 2) → the years, or the age then (2, 3) → an age now from facts about two times (3 to 5)
- "everybody is one year older each year" told (1) → never told (2 to 5)
- people to change the story: an aunt and a nephew, a grandmother, her daughter and a grandchild, cousins, twins and their elder
  brother, a teacher and a pupil, two trees in a garden, a tortoise and its keeper, a house and the oak beside it, a boat and its captain.

## Examples
1. **Difficulty 1.** "Olga is 40 years old and her cousin Ivan is 26. Each of them gets one year older
   every year. How many years ago was Olga twice as old as Ivan?"
   No picture and no scene. Solution's: `bars` — Ivan one part 14, Olga two parts of 14, a brace 14 from the end of
   his bar to the end of hers.
   Answer: 12 (the gap 40 − 26 = 14 stays; then it was one bar, so Ivan was 14, 26 − 14 = 12 years ago; Olga was 28).
   Options: 6, 12, 14, 20, 28.
   Trap: 6 (gap-changes: let Ivan alone grow younger, down to half of 40); 14 (stopped-early: gave the gap);
   20 (now-for-then: halved Olga's age of now); 28 (answered-other-question: gave Olga's age then).
   Given: solver `ages`, `{"ask": "years-ago", "who": "Olga", "times": 2, "of": "Ivan"}`, givens
   `{"people": ["Olga", "Ivan"], "clues": [{"who": "Olga", "age": 40}, {"who": "Ivan", "age": 26}]}`.
2. **Difficulty 2.** "Each bar starts in the year when someone was born. All the bars end this year. The
   number over Mum's bar tells how old she was when Kit was born. How old is Gran this year?"
   Picture: `bars` — "Gran" 7 units with a brace "?" above; "Mum" 4 units, set 24 to the right; "Kit" one unit, set 48 to
   the right; a brace 24 from the start of Mum's bar to the start of Kit's; a line through the three ends.
   Answer: 56 (Mum's bar is 4 − 1 = 3 parts longer than Kit's, so 3 parts are 24, one is 8, 7 × 8 = 56).
   Options: 8, 32, 42, 48, 56.
   Trap: 8 (stopped-early: gave one part, Kit's age); 32 (answered-other-question: gave Mum's age); 42
   (parts-miscounted: shared the 24 by all of Mum's 4 parts, 7 × 6); 48 (answered-other-question: gave how old Gran
   was when Kit was born).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "The first two bars show the ages of Vera and her uncle some years ago. The last two
   bars show their ages now. How old is the uncle now?"
   Picture: `bars` — before, "Vera" one unit, "Uncle" 5 units; two moves, 6 to each; after, "Vera" a
   part with no label, "Uncle" a part "?", a brace at the side over both, 60. Solution's: before, 8 in each
   unit; after, "Vera" 14, "Uncle" 46.
   Answer: 46 (6 years ago they were 60 − 6 − 6 = 48 together, 6 parts, one is 8; the uncle was 5 × 8 = 40, now 46).
   Options: 8, 14, 40, 46, 51.
   Trap: 8 (stopped-early: gave one part); 14 (answered-other-question: gave Vera's age); 40 (now-for-then: gave
   the uncle's age of then); 51 (years-once: took the 6 off the sum once, 54, one part 9, 45 + 6).
   Given: solver `bars`, `{"ask": "value"}`, givens none. As a story with no picture: solver `ages`,
   `{"ask": "age", "who": "Uncle"}`, clues the sum 60 and `{"who": "Uncle", "times": 5, "of": "Vera", "ago": 6}`.
4. **Difficulty 4.** "Mum, Dad, Leo and Mina are 78 years old together. Seven years ago Mina was not born
   yet. The ages of the other three then came to 52 years. How old is Mina?"
   No picture and no scene. Solution's: `bars` — one bar of a part 52, three parts of 7 and a part 5, a brace 78 over all of it.
   Answer: 5 (the three are 3 × 7 = 21 years older together, 52 + 21 = 73, 78 − 73 = 5).
   Options: 2, 5, 7, 19, 26.
   Trap: 2 (answered-other-question: gave how many years after that Mina was born); 7 (answered-other-question: gave
   the years gone by); 19 (years-once: added the 7 years once, 78 − 59); 26
   (stopped-early: gave 78 − 52).
   Given: solver `ages`, `{"ask": "age", "who": "Mina"}`, givens `{"people": ["Mum", "Dad", "Leo", "Mina"],
   "clues": [{"sum": ["Mum", "Dad", "Leo", "Mina"], "is": 78}, {"sum": ["Mum", "Dad", "Leo"], "is": 52, "ago": 7}]}`.
5. **Difficulty 5.** "In an old photo Ada is just as old as her cousin Ben is now. Ben is 5 years old in the
   photo. Some years from now Ben will be as old as Ada is now. Ada will be 47 then. How old is Ada now?"
   No picture. Hidden scene: `bars` — "Photo", Ben's age in it, a part 5; "Ben now" a part with no label and one unit; "Ada now" the
   same and 2 units, a brace "?" above; "Later", Ada's age then, the same and 3 units, a brace 47 below; a line through
   the ends of the four first parts. The solution draws it.
   Answer: 33 (the gap leads from 5 to Ben now, to Ada now, to 47: 3 gaps are 47 − 5 = 42, one is 14, Ada is 5 + 14 + 14 = 33).
   Options: 14, 19, 26, 33, 42.
   Trap: 14 (stopped-early: gave the gap); 19 (answered-other-question: gave Ben's age); 26
   (parts-miscounted: shared the 42 by 2 gaps, 47 − 21); 42 (stopped-early: gave 47 − 5).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- gap-changes: lets one person grow older and not the other, or adds the years to the gap.
- years-once: adds or takes off the years once for the whole sum, not once for each person.
- now-for-then: uses an age of now in a fact about then, or gives the age of then for now.
- parts-miscounted: shares the gap by all the parts, or a sum by the parts of one person; counts one gap too few.
- stopped-early: gives the gap, one part or the change of the sum, and does not go on.
- answered-other-question: gives the other person's age, or an age for the years asked.
- more-for-times: takes "3 times as old" for 3 years older.
- reversed-relation: goes on in time where the story goes back, or makes the younger one the older.

## Ways
- gap-stays: finds the gap, which never changes, and sees how many equal bars it is in the year asked. The topic's own way.
- draw-bars: draws the ages of one year under one another, marks the gap or the sum, and finds one bar.
- make-a-table: writes a row for each year of the story, with a column for each person and one for the sum.
- work-backwards: goes from the known time to the other one, and takes the years off each person.
- try: tries an age for the youngest, makes the others from it, and checks both years.

## How to explain
Every birthday makes everybody one year older, so the younger one never catches up. How many years there are
between two people is the same today, long ago and later. That is your firm number:
find it first. Now draw the two ages in the year the story asks about. If one is so many times as old,
the bars show you how many equal pieces the gap is. Share it, and you know the younger one's age in
that year. If the story gives you a sum, count how many people are in it, because each of them brings
their own years. Write "now" and "then" beside your numbers, so that they do not change places.

## Pictures
- `bars` alone. The drawing of a line of time, `timeline`, has minutes, hours and days and no years, so
  it is not used. Of the 26 tasks 9 show a picture, all of difficulties 1 to 3; the other scenes are hidden, and
  a task of the solver `ages` has none.
- Three pictures are shown. The ages of two or three people in one year, with a total or a gap. Lives: each bar
  starts at a birth by its `offset` and all end this year, with one brace from start to start and a
  line through the ends. Two moments: bars before, the same years added to each, bars after.
- What stays out: bars of now and of the year asked together with a line through their ends, equal steps for "when
  I was as old as you", and a gap written where the child is to find it. In the lives the gap is a fact, and
  how many parts it covers is left to the child.
- Two or three people, 1 to 9 units in a bar, names of at most 8 letters; the library takes 5 bars and 3 moves, so two
  moments show at most 3 people. A part with a number of two digits is at least a fifteenth of the longest bar. The words
  under the arrow say "+6" beside each name, so a statement does not repeat it.
- No offset carries its number: the picture shows it only by a brace, and the statement tells what the brace means.
- No read-off: the words name the bars, their units and the numbers shown, never an age that is asked.
- The solution's picture puts an age in every bar and "now" or "then" in the names.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every
  unit, number, brace, line, move and bar after; answers `{number}`; refused when the numbers leave "?"
  open or a number shown is not needed. The scenes the topic needs, each proved by it:
  - lives, as in the second example; or 5, 3 and 1 units set 0, 24 and 48 to the right, a total 108 in place of the
    brace with a number, and "?" from Gran's start to Kit's: 48, her age when Kit was born;
  - two moments: Ivo 1, Lin 2 and Mum 6 units, 5 years to each, 69 in all after, "?" on Mum after gives 41;
  - as old as the children together: "Dad" a part 47 and one unit "?", "Children" a part 23 and 3 units, a line
    through both ends, gives 12 years; hidden, for the unit is the years;
  - "when I was as old as you", as in the last example. The first parts are joined by a line and one of them has
    its number. Without the line that number is not read, and the scene is refused.
  The solver does not know that years pass for everybody: the writer gives each move the same number.
- `age` (ages): how old `who` is now, `in` or `ago` so many years; givens `{"people", "clues"}`, one to four names and one to three clues: `{"who", "age"}`,
  `{"who", "older", "by"}`, `{"sum", "is"}`, `{"who", "times", "of"}`, `{"who", "as-old-as"}`, each but `older`
  with `in` or `ago` where it is of another time, 1 to 50 years; no scene; answers `{number}`. Everybody is 1 to 100 years old now and at least 1 at
  every time a clue names them, so a child not yet born stays out of the sum of that year, the words say so,
  and the writer sees that the age found is less than those years. `as-old-as` compares a named number of years ago or on
  with now: "9 years ago Ada was as old as Ben is now", together 41, gives 25. With no number of years told it is
  `value`. A clue the answer holds without is refused, and clues that leave two answers prove nothing.
- `years-until`, `years-ago` (ages): in how many years, or how many years ago, `who` is `age`, the ages of `sum` add up to
  `is`, or `who` is `times` times as old as `of`, 2 to 9: one of the three; the same givens; `is` goes from 2 to 400;
  answers `{number}` from 1. Not proved: a time not reached in whole years. Example: 41 and 13, `years-ago` with `times` 5 answers 6.
- `sum-of-ages` (ages): what the ages of `of`, two to four people, add up to now or at another time; the same givens;
  answers `{number}` up to 400. Example: people A, B and C, the clue `{"sum": ["A", "B", "C"], "is": 98}`,
  `{"ask": "sum-of-ages", "of": ["A", "B", "C"], "in": 5}` answers 113.
- What the sums of `ages` do not prove. Four people known by their sum alone: only while that sum is 85 or less now, for
  above it the search stops; three people, or four with one age told, have no such limit. A sum of an earlier year asked
  from the sum now alone, by `sum-of-ages` with `ago` or by `years-ago`: somebody might not have been born; tell each age,
  or the sum of two and their gap. Ages that put anyone of the sum over 100 at the time asked are left out.

## Not allowed
- grade 3's own tasks alone: one age some years on, a sum when every age is told, "times as old" and the gap told for one year and nothing more;
- "everybody is one year older each year", or that the gap stays, told after difficulty 1;
- "when I was as old as you are now, you were …" told as the old riddle has it, by one of the two: tell it by a photo, a letter or marks on a door;
- "twice as old" in so many years where the older one's age now is asked: 2 times the younger one's age now and the years
  added once give the key by a mistake, so there it is 3 times or more;
- "times older": say "3 times as old as"; "a third of her age": fractions';
- a date or a year of birth, months, days, half years; a baby of 0 years; an age over 100, a tree's too;
- parents younger than 20 when a child is born, or a grandmother younger than 40 when a grandchild is;
- anyone who has died or is missed: a sum of a year ago holds the same people, but for a child told as not yet born;
- more than four people, three facts or three times;
- a sum or a gap the parts do not share exactly, or sharing by 11 or more parts;
- a picture that draws now and the year asked in line, or the equal steps of the last example;
- an age that teases anyone: nobody is "too old" or "only" so many years.
