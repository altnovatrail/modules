---
id: remainders
title: Remainders
prerequisites: [patterns]
kinds: [calendar, round, line]
picture: 25
solver: [enumerate, calendar, round, pattern]
questions: [rest-of, only-number, smallest-number, largest-number, how-many-numbers, weekday-after, weekday-before, weekday-of-date, first-weekday, after-jumps, at-place]
read_off: []
answer: both
limits: {"asks:first-weekday": {most: 0, until: 3}, "asks:how-many-numbers": {most: 0, until: 1}, "asks:at-place": {most: 0, from: 4}}
told:
  - {says: "what is left over", until: 2}
  - {says: '\bFebruary (?:has|had) (?:28|29) days', until: 2}
---

## Idea
When only the remainder is asked, the whole number is not needed: its remainder can stand in its place. One heap leaves 5 in
eights and another 6; together 5 + 6 = 11 are left over, that is one more eight and 3, so the remainder is 3, however large the
heaps are. A product works the same way. 18 days, taken 25 times, are 450 days; but in weeks 18 leaves 4 and 25 leaves 4, 4 × 4 =
16, and 16 leaves 2: the weekday moves on by two, and nobody had to multiply 25 × 18. The olympiad step is to put the rests in
place of the numbers, add or multiply them, and share once more, since a remainder is always smaller than the number one
shares by. Months work in this way too: 31 days leave 3, 30 leave 2, February 0 or, in a leap year, 1, so from any date to any
other only small numbers are added. The second step is one rest for several sharings. A number that leaves 2 in sixes, in eights
and in tens is 2 more than a number shared equally by all three, 120, 240 and so on; which of 122, 242, 362 can be shared by 7 is
seen from the rests, that grow by one each time: 3, 4, 5, 6, 0. This topic leaves to grade 4 the two lists for two rests, rows of
tiles with two marks, and dates two or three months apart; it takes from calendar the weeks and the leap year. When things come
together again, and the largest number that shares two others, are gcd-lcm's; the last digit of a long power is
squares-and-powers'; nothing left over at all is divisibility's; hours are clocks'.

## The learner can
- find the remainder of a sum, a difference and a product of two or three numbers from their remainders;
- share the result once more when it is as large as the number shared by, or larger;
- find the remainder by 6 of a number whose remainder by 24 is known;
- find a number with the same remainder in several sharings, and one that a further rule picks out;
- find the largest number with a given quotient, or with a quotient and a remainder that are equal;
- count how many numbers up to a bound leave a given remainder;
- find the weekday after a product of days, or from any date of a year to any other, in a leap year too;
- find a far place on a ring or in a row that repeats, when the jumps or the place are told as a product or a sum.

## Harder
- the remainder of a sum (1) → of a product of two (2) → of a difference, or a sum of products (3) → of a product of three (4)
- the largest remainder there can be, and the number with it (1, 2) → quotient and remainder equal (3) → how many such numbers (4)
- one rest for two sharings (2) → for three sharings (3) → for three, and another sharing with a rest of its own (4, 5)
- weeks: a product of days on, or back (2) → a date in another month of a year, told whether it is a leap year (3) → over the end
  of a leap year, or two to four years on (4); the first day of a month from the weekdays that come five times (4)
- a ring: jumps of several places, so many each hour for so many hours (2, 3) → a product of three numbers, or two products added (4)
- a row that repeats a part of five or six, its place told as a sum (1) → as a product (2)
- a spread of the 21: 7 remainders of sums and products, 5 numbers with rests, 6 weekdays and dates, 3 rings and rows
- stories: beads and boxes, pencils in bundles, a lighthouse keeper, a well that is dug, bricks on lorries,
  a space probe, beads on a frame, a robot on a round track, badges in rows, benches for a concert, a weather station, a balloon trip

## Examples
1. **Difficulty 1.** "Ravi packs beads into boxes of 8. When he packs the red beads, 5 are left over. When he packs the blue
   beads, 6 are left over. The remainder is what is left over. Now he tips all the beads together and packs them into boxes
   of 8 again. What is the remainder now?"
   No picture and no scene. Solution picture: line — style row, the cards 5, 6, 11, 3.
   Answer: 3 (5 + 6 = 11 beads were in no box; they fill one more box, and 3 are left). Options: 1, 3, 4, 5, 11.
   Trap: 1 (quotient-for-rest: gives the one box that the beads left over fill); 4 (off-by-one: takes 7 from 11); 5
   (ignored-condition: leaves the blue beads out); 11 (rests-not-reduced: adds the two and does not fill another box).
   Given: `{"ask": "rest-of"}` (enumerate), givens `{"by": 8, "rests": [5, 6], "does": "sum"}`; number options.
2. **Difficulty 2.** "A space probe starts on the day on the sheet. It flies round a moon 25 times without a stop. Each time
   round takes 18 days. So it is done 25 × 18 days after the start. On which day of the week is that?"
   Picture: calendar — style `sheets`, one sheet: May, 14, Thu. Solution picture: style `strip`, `start` 14, `count` 3, Thursday to
   Saturday, the last day coloured.
   Answer: Saturday (18 days are 2 weeks and 4 days, 25 is 3 weeks and 4; 4 × 4 = 16, and 16 days are 2 weeks and 2 days). Options:
   Monday, Thursday, Friday, Saturday, Sunday.
   Trap: Monday (ignored-condition: goes on by the 4 days of one round); Thursday (ignored-condition: takes off the whole weeks and
   forgets the two days left); Friday (quotient-for-rest: goes on by the 64 whole weeks, 1 day past whole weeks); Sunday
   (off-by-one: counts from the day after the start).
   Given: `{"ask": "weekday-after"}` (calendar), givens `{"days": 450}`; text options.
3. **Difficulty 3.** "A lighthouse keeper comes to her island on Saturday, 12 January. It is a leap year. She goes home on 12
   November of the same year. On which day of the week does she go home?"
   No picture. Hidden scene: calendar — style `sheets`, one sheet: January, 12, Sat. Solution picture: two sheets, January 12 Sat and
   November 12 Wed.
   Answer: Wednesday (past whole weeks the ten months leave 3, 1, 3, 2, 3, 2, 3, 3, 2 and 3 days; that is 25, three weeks and 4 days).
   Options: Monday, Tuesday, Wednesday, Thursday, Sunday.
   Trap: Monday (month-length: gives each of the ten months 31 days); Tuesday (leap-day-forgotten: gives February 28 days); Thursday
   (off-by-one: goes one day too far); Sunday (quotient-for-rest: goes on by the 43 whole weeks, 1 day past whole weeks).
   Given: `{"ask": "weekday-of-date"}` (calendar), givens `{"month": "November", "date": 12, "leap": 0}`; text options.
4. **Difficulty 4.** "A shop counts everything in nines. When it counts its shelves, 4 are left over. All shelves hold equally many
   boxes, and when those of one shelf are counted, 5 are left over. All boxes hold equally many pencils, and when those of one box are
   counted, 8 are left over. Now all the pencils are counted in nines. What is the remainder?"
   No picture and no scene. Solution picture: line — style row, the cards 20, 2, 16, 7.
   Answer: 7 (4 × 5 = 20 leaves 2; 2 × 8 = 16 leaves 7). Options: 1, 2, 7, 8, 16.
   Trap: 1 (quotient-for-rest: gives the one nine in 16); 2 (ignored-condition: finds what the boxes leave and forgets the pencils);
   8 (off-by-one: counts on from 9 to 16 and counts the 9 too); 16 (rests-not-reduced: multiplies 2 × 8 and does not share again).
   Given: `{"ask": "rest-of"}` (enumerate), givens `{"by": 9, "rests": [4, 5, 8], "does": "product"}`; number options.
5. **Difficulty 5.** "Zuri lays her badges in rows of 6, and 2 badges are left over. She tries rows of 8, and again 2 are left over.
   With rows of 10 it is 2 once more. At last she tries rows of 7, and no badge is left over. What is the smallest number of
   badges she can have?"
   No picture and no scene. Solution picture: line — style row, the cards 122, 242, 362, 482, 602.
   Answer: 602 (without the 2 badges all rows of 6, 8 and 10 are full, so 120, 240, 360 and so on; with them 122, 242, 362, 482 and
   602; by 7 these leave 3, 4, 5, 6 and then nothing). Options: 98, 122, 482, 600, 602.
   Trap: 98 (half-checked: right in sixes, eights and sevens, and leaves 8 in tens); 122 (half-checked: right in sixes, eights and
   tens, and leaves 3 in sevens); 482 (ignored-condition: multiplies 6 × 8 × 10, adds the 2 and never lays the rows of 7); 600
   (ignored-condition: gives the full rows and forgets the 2 badges).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 1, "to": 1000, "keep": [{"leaves": {"by": 6, "left": 2}}, {"leaves":
   {"by": 8, "left": 2}}, {"leaves": {"by": 10, "left": 2}}, {"leaves": {"by": 7, "left": 0}}]}`; number options.

## Mistakes
- rests-not-reduced: adds or multiplies the remainders and stops, though the result holds another whole group.
- quotient-for-rest: gives or goes on by the number of whole groups, weeks or rounds, not by what is left over.
- no-rest-is-first: when nothing is left over, takes the first place of the ring or the row, not the last.
- off-by-one: counts the start as a step, or lands one place or one day beside the right one.
- leap-day-forgotten: gives February of a leap year 28 days, or adds the day where 29 February does not lie between.
- month-length: gives the months the wrong number of days, all 31 or all four whole weeks.
- ignored-condition: leaves out one of the heaps, one of the factors, or one of the rules.
- half-checked: finds a number that is right in some of the sharings and does not try the last one.

## Ways
- work-with-rests: puts the remainder in place of each number, adds or multiplies the remainders, and shares once more. The topic's own way.
- whole-parts-off: takes off the whole weeks, rounds or parts, and goes on by what is left over alone.
- two-lists: writes the numbers that keep the first rules, and beside each what it leaves by the last one.
- look-for-pattern: sees by how much the remainder grows from one number of the list to the next.
- count-in-steps: goes on in equal steps, a week or a full set of rows, to check.

## How to explain
Do not try to find out how many there are. Nobody asks for that. Look only at what is left over each time, for the full groups
stay full. If two heaps come together, put together only what was left. If one heap comes many times, take only its rest that many
times. Then look again: is there enough for one more full group? Take it off. What you have now must be smaller than a group. With
days it is the same, for whole weeks change nothing. Ask each month how many days it has more than whole weeks, and add up these
small numbers.

## Pictures
- calendar, style `sheets`: one sheet with its month, its day and its weekday. The words say what the sheet is, and whether the year
  is a leap year, for a sheet shows no year. Style `strip` and two sheets are for the solution; the strip's `first` is the weekday
  of its `start`, not of the 1st, and no gate sees a wrong one.
- round: a ring of 5 to 24 places drawn whole, with `start`, `way` and the first jump alone, `jumps` with `count` 1. With
  `numbers` true the answer is a place's number, and labels are refused; without it every place bears a label or a thing of its own,
  which is the answer. The first jump is at most half the ring.
- line, style row: things that repeat a part of five or six, shown whole once and again but for its last place, so 9 or 11 things,
  12 at most; number cards for the solution.
- 5 to 8 of the 26 tasks show a picture: four sheets, two or three rings, one row.
- Never drawn: the asked weekday, a second jump, the part marked off, a row of remainders.
- No read-off question: the words name the sheet, the places and the first jump, or the things one by one.

## Questions
- `rest-of` (enumerate): the remainder of a sum, a product or a difference from the remainders of its numbers; no members; givens `by`, 2 to 100, `rests`, one to eight whole numbers from 0 to 10 000, each of which may be larger than `by`, and `does`, "sum", "product" or "difference". Reads no scene and refuses one; the answer {number}, 0 to `by` − 1. A difference takes exactly two, the first number less the second, and adds `by` where the first remainder is the smaller. One number alone, with "sum", is a remainder by 24 turned into one by 6: `{"by": 6, "rests": [17], "does": "sum"}` gives 5; refused where that one is below `by`; that 6 goes into 24 the writer checks. `{"by": 8, "rests": [5, 6], "does": "sum"}`: 3; `{"by": 9, "rests": [4, 5, 8], "does": "product"}`: 7; `{"by": 7, "rests": [2, 5], "does": "difference"}`: 4. That the first number is the larger one, the words say.
- The clue `shares` (enumerate, in `keep`): `{"shares": {"by": 12, "each": 15}}`, the number shared by 12 gives 15 to each, and something or nothing is left; `by` 2 to 100, `each` a whole number 0 to 10 000, or "rest", when each gets as many as are left over. With `largest-number`, from 1 to 1000: 191; `{"by": 8, "each": "rest"}`: the largest is 63, and `how-many-numbers` gives 7. Refused as other clues are.
- The clue `leaves` (enumerate): `{"leaves": {"by": b, "left": r}}`, shared equally by b, r are left over, r below b. One to five clues stand in `keep`, one to three in `how-many-numbers`, tried on the numbers `from` … `to`.
- `only-number`, `smallest-number`, `largest-number` (enumerate): the one, the smallest or the largest number of the range that keeps every clue; no members; reads no scene; the answer {number}. Refused: a clue that every number of the range keeps, and two that keep the same.
- `how-many-numbers` (enumerate): how many numbers of the range keep the clues. From 1 to 200, 3 left in sevens: 29.
- `weekday-after`, `weekday-before` (calendar): the weekday `days`, 1 to 1000, after or before the one sheet; reads the sheet; the answer {text}. The writer multiplies 25 × 18 out: the solver does not prove that, so the statement writes 25 × 18.
- `weekday-of-date` (calendar): the weekday of a date in another month; givens `month`, `date`, `leap`, 0 to 3, how many years after the scene's the next leap year is, and `years`, −4 to 4; reads the one sheet; the answer {text}. With `leap` every month of the scene's year is allowed, and every task here gives it; without it only three months on or back, over the end of the year, so that November is the one before January.
- `first-weekday` (calendar): the weekday of the 1st from weekdays that come four or five times; givens `counts` and `days`; a scene is refused; the answer {text}.
- `after-jumps` (round): where a jumper stands after `jumps`, up to 10 000, each of the step the picture draws or of the given `step`; reads the ring, the start and the way; the answer {number} on a numbered ring, else {text}, a label, or {thing}. It serves a ring of any number of places from 3 to 24: twelve places, 400 jumps of 5 from place 1 give 9. The writer multiplies the jumps out, as the place of `at-place`: the statement writes 16 × 25.
- `at-place` (pattern): the thing at a far place, `{"place": n}` up to 10 000, of a row that repeats a part of up to six; the answer {thing}.

## Not allowed
- the word modulo or its sign, "17 ÷ 5 = 3 r 2"; the word remainder at difficulty 1 and 2 without saying that it is what is left over;
- "together again", the first time two or three things meet, the largest equal parts of two numbers: gcd-lcm;
- the last digit of a power or a square: squares-and-powers; a test of sharing by 3, 9 or 11: divisibility; clock times: clocks;
- "surely two in one month": sure-to-get; a row that grows: patterns;
- one rest in a short range, two rests in a range of 50, tiles with two marks, a ring with a jump of one place, and a ring or a row whose number of jumps or
  place is told outright: earlier grades have them;
- a year said to be a leap year by its number, or a real date; more than four years on or back;
- remainders that no number can have together, or a rule that another one already tells, as 2 in twos beside 2 in fours, or 2 in sixes
  beside 2 in fours and 2 in nines;
- a sharing by more than 30, more than three factors, a product the child must multiply out to get on;
- the eggs that leave 1 in twos, threes, fours, fives and sixes and none in sevens: they stand in many books;
- a story where something is thrown away, spoilt or lost because it is left over.
