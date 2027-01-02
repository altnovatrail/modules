---
id: remainders
title: Remainders tell
prerequisites: []
types: [remainder-names-the-odd-one, rule-runs-round, one-short-everywhere, divisor-in-the-difference, friday-the-thirteenth]
kinds: [states, calendar, line]
picture: 25
solver: [enumerate, pattern, states, calendar]
questions: [put-aside, after, by-rule, only-number, smallest-number, largest-number, same-rest, same-date]
read_off: []
answer: both
told:
  - {says: "what is left over", until: 2}
  - {says: '\bFebruary (?:has|had) (?:28|29) days', until: 3}
---

## Idea
A remainder is small and easy to carry about, and it tells things that the large numbers hide. Grade 5 finds the remainder of a sum or a product, uses one rest
that is the same in several sharings, and moves one date through the year; that is known here. Grade 6 takes the remainder as a witness.

`remainder-names-the-odd-one`: somewhere in the story stands a total made of equal shares, though nobody says so. Two people took whole boxes of 4, 5, 6 and 9 kilograms, one
twice as much as the other: what they took is three equal shares, so 3 goes into it. All boxes together are 24, which 3 goes into too, so it goes into the box that stayed, 6 or
9; 4 + 5 + 9 = 18 is 6 and 12, which no boxes make, and 4 + 5 + 6 = 15 is 5 and 10. So 9 stayed. The sign of the step: a list, one thing missing, and "twice as
much", "the same each". Where the missing number is found by the size of a sum, it is `missing-from-a-sum`, of the topic whole-only.

`rule-runs-round`: a rule makes each number from the one before. There are few numbers it can reach, so one comes again, and from there all goes round. Halve an even
number and add 3 to an odd one: 10, 5, 8, 4, 2, 1, 4, 2, 1 … The first three stand before the round; the round is 4, 2, 1. Take off the beginning, then whole rounds. Grade 5 was given the round;
here it is found, and it has a beginning that never comes back.

`one-short-everywhere`: the rests differ, but in each sharing the same is missing to a full row. A number leaves 2 by three and 4 by five: one is missing each time, so with one more
it can be shared by 15, and it is 14, 29, 44 … Where neither the rests nor what is missing are the same, one must step through lists, and that is no task of the type.

`divisor-in-the-difference`: the number one shares by is hidden, and the rest too, but the rest is always the same. Take one number from the other: the rest is gone. 29 and 41 leave the same by a
number, so it goes into 12. The differences are small, and their common divisors few. In `remainder-names-the-odd-one` the number to share by is told by the shares; here it is asked.

`friday-the-thirteenth`: one date, the 13th or another, is followed through all twelve months at once. Each month moves it on by what its days leave by seven: 3 for 31 days, 2 for 30, 0 or 1 for February. Added up from
January, the twelve moves are numbers from 0 to 6, and months with equal numbers have the date on the same weekday. One row of moves serves every ordinary year, another every leap year. Where one date is moved once, it is grade 5's.

## The learner can
- see equal shares in a story, and say which number must go into their total;
- name the one thing of a list that was left out, by the remainder of all of them;
- make a row by a rule until a number comes again, and tell the beginning from the round;
- find a far place of such a row, or how often a number stands in it;
- see that the same number is missing in each sharing, add it, and take it off again;
- find an unknown number to share by from the differences of numbers with the same remainder;
- write how far each month moves a date, and compare all twelve months of a year;
- say what is so in every year, and why.

## Harder
- `remainder-names-the-odd-one`: one buyer takes three times as much (1) → a card lost from 1, 2, 3 … 15, the others dealt out with equal sums, and one clue more that chooses it; three friends take the same weight each, one bag stays (2) → "one and a half times as much", so five shares; two
  crates stay, and their sum is asked (3) → three buyers, 1 : 2 : 4, and how much one of them took (4)
- `rule-runs-round`: a short rule for even and odd, the 30th number (1) → signs with arrows; "above 20 take away, else double" (2) → the squares of the digits added (3) → the sum of the first numbers; the last digit of the product of the
  two before (4)
- `one-short-everywhere`: two sharings and a range (1) → one empty seat in the last bus, whatever the buses hold (2) → rests and empty places mixed; the largest number of three digits (3) → one sharing more that leaves nothing (4) → rests where
  only twice the number is one short everywhere, as 2 by five and 3 by seven (5)
- `divisor-in-the-difference`: two numbers, and the rest is told to be large (1) → two marks that the same step meets (2) → three numbers; how many numbers to share by there can be (3) → three numbers and the differences
  not yet small (4) → the rest of one is twice the rest of the other (5)
- `friday-the-thirteenth`: the next month that begins on the same weekday, in a leap year; a page of the calendar that serves for a second month of the year (2) → in how many months the date falls on the weekday of a
  sheet; the most and the fewest there can be (3) → possible or impossible: a year with none (4) → from the count back to 1 January (5)
- stories: crates at a market, a lost card, a toy robot on signs, a number machine, a lamp with a rule, badges in rows, seats in buses, ropes cut into pieces,
  a step counter, a club that meets on a date, a wall calendar, a choir in rows

## Examples
1. **Difficulty 1, `remainder-names-the-odd-one`.** "Six crates of apples weigh 13, 15, 18, 20, 24 and 25 kilograms. Uma and Ben buy five of them, whole crates only. Ben takes three times as many
   kilograms as Uma. One crate stays in the shop. How many kilograms does it weigh?"
   No picture and no scene. Solution picture: line — style `row`, the cards 13, 18, 20, 24, and apart from them 25.
   Answer: 15 (Uma has one share and Ben three, so 4 goes into what they took; all six weigh 115, which leaves 3 by four; only 15 leaves 3 as well; Uma has 25, Ben 13 + 18 + 20 + 24 = 75). Options: 13, 15, 20, 24, 25.
   Trap: 13 (short-for-over: 115 leaves 3, and the child looks for a crate that leaves the 1 that is missing); 20 (half-checked: 4 goes into this crate, but not into
   the other five together); 24 (half-checked: the same); 25 (short-for-over: leaves 1 by four, not 3).
   Given: `{"ask": "put-aside", "want": "number"}` (enumerate), givens `{"numbers": [13, 15, 18, 20, 24, 25], "heaps": [1, 3], "does": "sum"}`; number options.
2. **Difficulty 2, `rule-runs-round`.** "A toy robot stands at the bell. Each minute it goes along the arrow to the next thing. At which thing does it stand after 50 minutes?"
   Picture: states — `states` toy.bell, thing.key, nature.leaf, nature.shell, thing.cup, thing.lantern, thing.umbrella, nature.star; `start` 0; `arrows` bell to lantern, lantern to leaf, leaf to star, star to cup, cup to key, key to
   umbrella, umbrella to shell, shell to star. Solution picture: line — style `row`, the bell, the lantern, the leaf, the star, the cup, the key, the umbrella, the shell.
   Answer: the key (after 3 minutes the robot is at the star, and from there a round of 5 begins; 47 minutes are left, 9 rounds and 2 steps: cup, key). Options: the cup, the key, the leaf, the shell, the umbrella.
   Trap: the cup (off-by-one: counts the star as a step); the leaf (lead-in-counted: takes all 8 things for the round, and 50 leaves 2); the shell (quotient-for-rest: goes
   on by the 9 rounds); the umbrella (off-by-one: goes one step too far).
   Given: `{"ask": "after", "steps": 50}` (states), no givens; options `{"thing": …}`.
3. **Difficulty 3, `one-short-everywhere`.** "Omar has more than 100 badges and fewer than 200. In rows of 8, 5 badges are left over. In rows of 10, three places of the last row stay empty. In rows of 12, 9 badges
   are left over. How many badges has Omar?"
   No picture and no scene. Solution picture: line — style `row`, the cards 120, 240.
   Answer: 117 (three badges are missing to full rows each time; with them 8, 10 and 12 go into the number, so 120, 240; 120 − 3). Options: 117, 120, 123, 141, 157.
   Trap: 120 (stopped-early: gives the full rows and keeps the three lent badges); 123 (short-for-over: adds the three badges where it should take them off); 141 (half-checked: right in
   rows of 8 and of 12, not of 10); 157 (half-checked: right in rows of 8 and of 10, not of 12).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"from": 101, "to": 199, "keep": [{"leaves": {"by": 8, "left": 5}}, {"leaves": {"by": 10, "left": 7}}, {"leaves": {"by": 12, "left": 9}}]}`; number options.
4. **Difficulty 4, `divisor-in-the-difference`.** "Mia has three ropes, 260, 398 and 651 centimetres long. She cuts as many pieces as she can from each. All her pieces are equally long, a whole number of
   centimetres. From each rope the same short end is left over. How many centimetres long is a piece?"
   No picture and no scene. Solution picture: line — style `row`, the cards 260, 398, 651.
   Answer: 23 (without the end a rope is whole pieces, so the piece goes into 398 − 260 = 138 and into 651 − 398 = 253; then into 253 − 138 = 115 and into 138 − 115 = 23, which is a prime; each rope leaves 7). Options: 11, 23, 46, 115, 253.
   Trap: 11 (half-checked: goes into 253, not into 138); 46 (half-checked: goes into 138, not into 253); 115 (stopped-early: goes on from the differences once and stops); 253
   (stopped-early: gives a difference for the piece).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"from": 2, "to": 260, "keep": [{"goes-into": 138}, {"goes-into": 253}]}`; number options.
5. **Difficulty 5, `friday-the-thirteenth`.** "A village holds a market on the 10th of a month whenever that day is a Saturday. In one ordinary year, not a leap year, there were exactly three markets. On which
   day of the week did this year begin?"
   No picture and no scene. Solution picture: calendar — style `sheets`, January 10 Wed and February 10 Sat.
   Answer: Monday (from January the 10th moves on by 0, 3, 3, 6, 1, 4, 6, 2, 5, 0, 3 and 5 days; only the 3 stands there three times, in February, March and November; so 10 January was three
   days before a Saturday, a Wednesday, and 1 January nine days earlier). Options: Monday, Tuesday, Wednesday, Thursday, Sunday.
   Trap: Tuesday (quotient-for-rest: goes back from the 10th by the one whole week, one day, not by the 2 days left); Wednesday (stopped-early: gives the day of 10 January); Thursday (month-length: gives February 29 days, and then January has three partners);
   Sunday (half-checked: has the 3 days right and counts them on, not back).
   Given: `{"ask": "same-date", "want": "january"}` (calendar), givens `{"date": 10, "weekday": "Sat", "times": 3, "year": "ordinary"}`; text options.

## Mistakes
- short-for-over: takes what is missing to a full row for what is left over, or the other way round.
- half-checked: finds a number that is right for one sharing or one difference, and does not try the other; has the right days and goes the wrong way.
- stopped-early: gives a difference, the number with what was lent, the rest of the total or the weekday of another date, one step before the end.
- lead-in-counted: counts the numbers before the round as a part of it.
- no-rest-is-first: when nothing is left over, gives the first number of the round, not the last.
- quotient-for-rest: goes on by the number of whole rounds or weeks, not by what is left.
- off-by-one: counts the start as a step, or moves one place or one day too far.
- month-length: gives a month the wrong number of days, or February 29 in an ordinary year.

## Ways
- work-with-rests: puts the remainder in place of each crate, card or month, and works with these small numbers alone; for a year it writes them under the twelve months. The topic's own way.
- look-for-pattern: writes the row by its rule until a number comes again, and marks where the round begins.
- whole-parts-off: takes off the beginning, then all whole rounds, and counts on by what is left. Good for weeks too.
- add-what-is-missing: lends the missing things, shares without a rest, and gives them back.
- take-the-difference: takes one number from the other, so that the equal rests are gone, and looks for what goes into the differences.
- two-lists: writes the numbers that fit one sharing and under them those that fit the next, to check what came out, or where a range is short.

## How to explain
Do not reckon with the large numbers. Ask first which number the story shares by, even if nobody names it: one part and three parts are four equal parts. Then look only at what is left over. Does it
point to one thing of the list? If a rule goes on and on, write a few numbers and wait for one you have seen. Mark the place where the round begins, for what stands before it never comes
back. If something is missing everywhere, lend it. If the same is left everywhere, take two numbers from each other, and it is gone. For a whole year write under each month how far it has moved.

## Pictures
- states: six to eight things on a ring, each with one arrow out, one `start`, no `ends`, no labels on the arrows; the things stand in another order than the walk, so that neither the beginning nor the round is seen at once. Two or three of the 30 tasks.
  Eight is the most for a phone. The words name every arrow; they never say what comes round.
- calendar, style `sheets`: one sheet with month, day and weekday for `friday-the-thirteenth`, three or four tasks; a sheet shows no year, so the statement says whether it is a leap year.
- line, style `row`: number cards, up to seven, for the crates or the cards of `put-aside`, one to three tasks, and for solutions.
- All in all 5 to 10 tasks show a picture. A rule for numbers is told in words, and no row of its numbers is drawn before the solution: that is the step.
- No read-off question.

## Questions
- lacks question `put-aside` (enumerate): told in full in the idea of primes-and-factors, one question for both topics. Here `does` is "sum": some of `numbers` are put aside, the others fall into `heaps` that compare as told, `[1, 3]` in example 1, and `want` is "number", "sum", "first", "last", "fewest" or "can"; `numbers` in the givens, or a line of style row of
  number cards. With "first" and "last" it gives the total of a heap; in example 1 "first" is 25. A card lost from 1 to 15 is more than 12 numbers: such a task asks `only-number` with `leaves` and its clue more, as "above 10" for four equal sums: 12. Without one two cards fit, for the sums cannot be less than the largest card.
- `after` (states): the thing where a walk from the start stands after `steps` arrows, a {thing}; no givens; reads every state and arrow; the start is step 0. Any number of steps.
- lacks question `by-rule` (pattern): a row of whole numbers that a told rule makes, each from the one before. Members: `want`, "number", the number at givens `place`; "count", how often `of` stands among the first `upto`; "sum", the sum of the first `upto`; "round", how many numbers come again and again; "before", how many stand before them.
  Givens: `start`, one or two whole numbers, 0 to 10 000, the first of the row; `rule`, 1 to 3 cases tried in their order, `{"if": test, "do": [1 to 3 operations]}`, the last with no `if`; a test is `{"parity": …}`, `{"more-than": n}`, `{"less-than": n}`, `{"ends-in": d}` or `{"leaves": …}`; an operation is one that a number machine
  writes, "+5", "-13", "×2", "÷2", "digit sum", "square", or "digit squares", the squares of the digits added, or "last digit"; with two starts the first operation is "sum" or "product" of the two numbers before, and it is a pair of neighbours that must come again. `place` and `upto`, 1 to 10 000. Reads no scene and refuses one; the answer {number}, "sum" up to 1 000 000. No answer where a number is not whole, below 0 or above 10 000, or none comes again within 1000 steps.
  `{"start": [11], "rule": [{"if": {"parity": "even"}, "do": ["÷2"]}, {"do": ["+7"]}], "place": 100}` makes 11, 18, 9, 16, 8, 4, 2, 1, 8 … and gives 1; "round" 4, "before" 4. `{"start": [2, 7], "rule": [{"do": ["product", "last digit"]}], "place": 40}` makes 2, 7, 4, 8, 2, 6, 2, 2, 4, 8 … and gives 8; "round" 6, "before" 2.
- `only-number`, `smallest-number`, `largest-number` (enumerate): the number of the range `from` to `to`, up to 10 000, that keeps one to five clues; no members; read no scene; the answer {number}. The clue `{"leaves": {"by": b, "left": r}}`, r below b; three empty places in rows of 10 are 7 left over, which the writer turns. Refused: a clue that every
  number keeps, and two that keep the same. Rests 2 by 5, 3 by 7 and 4 by 9: the smallest is 157.
- The clue `goes-into` (enumerate), for `divisor-in-the-difference`: the writer takes the differences, and the solver proves which number goes into both. The rest, 7 in example 4, is `rest-of` of one number and the divisor found.
- lacks question `same-rest` (enumerate): two to five numbers leave the same rest by one unknown number. Members `want`: "divisor", that number; "rest", what each leaves; "count", how many such numbers there are. Givens `numbers`, each 2 to 10 000, no two alike; `from` and `to`, the least and the most it may be, 2 to 1000; `least`, the smallest the rest may be, 0 when left out; `times`, left out, or for two numbers how many times the rest of the first
  the rest of the second is, 2 to 5. Every number of the range is tried; reads no scene; the answer {number}; not proved where several fit, but for "count". `{"numbers": [260, 398, 651], "from": 2, "to": 260}` gives 23, "rest" 7. It proves example 4 from the lengths themselves. Without it `goes-into` proves from the writer's differences, and a rest twice the other from twice the one number less the other.
- lacks question `same-date` (calendar): one date, `date` 1 to 28, in the twelve months of one year. Givens `year`, "ordinary" or "leap"; with "most", "fewest" and "happens" it may be left out, and both kinds are tried. Member `want`:
  "months", in how many months the date falls on `weekday`, and "next", the first later month of the same year where the date falls on the weekday of the sheet, and "page", the one other month of the year with the same weekdays and as many days, these three from a scene of one torn-off sheet with month, day and weekday, whose day is then the date; a
  {number} or the {text} of a month. "most" and "fewest", in how many months a date can fall on one weekday, over all seven beginnings, a {number}; no scene. "january", the weekday of 1 January, a {text}, where the date falls on `weekday` in exactly `times` months, 0 to 12; not proved where two fit. "happens", whether there is a year with exactly `times` such months, a {truth}; no scene.
  Examples: example 5, Monday; a leap year, sheet 1 February Sunday, "next" August; an ordinary year, sheet 1 January, "page" October, in a leap year July; "most" 3, "fewest" 1; "happens" with `times` 0: no. No answer where no month fits.
- What the solvers do not prove: that the shares of a story are equal, that an end is left over at all, and each reason of an option but the side, which `same-date` with "happens" proves.

## Not allowed
- the word modulo, a remainder in signs, "what is left over" as a help above difficulty 2;
- the rest of a sum or a product alone, one rest for several sharings, one date moved once: grade 5's;
- the rest by nine from the digits: digits; "can it be" by a rest, but for the dates of a year: impossible; two rests with nothing in common, found in two lists;
- a last digit of a long power; a round that is drawn as a ring or told; a row whose 30th number is reached by writing it out, above difficulty 1;
- crates where the remainder leaves two, and no second look decides; a crate that stands out as the only odd one;
- a real year, a leap year told by its number, a real holiday; Friday the 13th as something bad: it is a date like any other;
- a story where something is thrown away or spoilt because it is left over.
