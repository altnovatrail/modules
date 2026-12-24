---
id: compare-groups
title: How many times as many
prerequisites: [equal-groups]
kinds: [bars, groups]
picture: 50
solver: [bars, groups, ages]
questions: [value, times-as-many, to-equal, age, age-gap, sum-of-ages, years-until, years-ago]
read_off: []
answer: number
limits: {of-a-kind: 24, colours: 2, clues: 3, "asks:times-as-many": {most: 0, from: 4}, "asks:to-equal": {most: 0, until: 3}, "asks:age-gap": {most: 0, from: 3}}
told:
  - {says: "one year older", until: 2}
---

## Idea
One amount is told by another: "Ann has 3 times as many as Bo". Draw Bo as one bar and Ann as 3 bars
of the same length. Together they are 4 equal parts, so 28 stamps in all give 28 ÷ 4 = 7 to Bo and 21
to Ann; Ann has 2 parts more, so "14 more" gives 14 ÷ 2 = 7 to Bo. The olympiad step is to count the
equal parts the number told really covers: all of them for a sum, only the extra ones for a
difference. Then "more" and "times" meet in one story: "C has twice as many as A and 6 more" is 2 parts
and a 6, and the 6 comes off before the sharing. When things pass from one child to another, the sum
stays: 24 things that end as 3 parts and 1 part are 18 and 6. Ages come in from grade 2: the gap
between two people never changes, so when Mum, 28 years older, is 5 times as old as Leo, the 28 years
are 4 parts of 7. A sum of ages grows by one year for each person every year. Grade 2 keeps "how many
more" and half the gap to make two equal; here the word is "times". A third or a quarter as the name
of a part is fractions'; two kinds with two totals are legs-and-ears.

## The learner can
- tell "3 more" from "3 times as many", and say how many times as many one group holds as another;
- draw one amount as a bar and the other as so many bars of the same length;
- count the equal parts in the sum and in the difference, and find one part from each;
- take off or put back an extra number, so that only equal parts are left;
- see what stays when things pass between two children, and what stays as years go by;
- add the years to a sum of ages once for each person;
- check both facts of the story with the numbers found.

## Harder
- the bars drawn (1 to 3) → the story alone, the child draws (2 to 5)
- the sum and "times" (1, 2) → the difference and "times" (2, 3) → "times" and "more" together (3, 4) → "times" now and equal after a gift (4) → "times" at two moments (5)
- the smaller asked (1, 2) → the larger or the total asked (2, 3) → how many pass over (4, 5)
- two amounts (1 to 4) → three amounts, each told by the one before (3 to 5)
- "how many times as many" from a picture (1, 2) → the same after a move (3)
- two ages from their gap and their sum (2) → the sum told for some years on or ago, an age now asked (2, 3) → "times as old" with the gap (3, 4) → in how many years (5)
- 2 to 5 times (1, 2) → up to 9 times, sums past 100 in whole tens (3, 4)
- things to change the story: stamps, pages read, shells, steps of two staircases, seeds, birds on two trees, grams of two parcels, points in a game, ages of cousins, of a tree and a child, of a tortoise and its keeper.

## Examples
1. **Difficulty 1.** "The bars show the stickers of Ola and Ravi. They have 40 stickers together. How
   many stickers does Ola have?"
   Picture: `bars` — Ola one unit marked "?", Ravi 4 units, a brace at the side over both, 40.
   Solution's: 8 in each of the 5 units, Ravi's as four parts of one unit.
   Answer: 8 (1 + 4 = 5 parts, 40 ÷ 5 = 8).
   Options: 5, 8, 10, 20, 32.
   Trap: 5 (stopped-early: gave how many equal parts there are); 10 (parts-miscounted: shared 40 by
   Ravi's 4 parts alone); 20 (parts-miscounted: shared 40 by the 2 children); 32
   (answered-other-question: gave Ravi's stickers).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
2. **Difficulty 2.** "Ivo picks 3 times as many pears as Una. He picks 18 more pears than she does. How
   many pears does Ivo pick?"
   No picture. Hidden scene: `bars` — Una one unit, Ivo 3 units; a brace from the end of Una's bar to
   the end of Ivo's, 18; a brace under Ivo's bar, "?". The solution draws it.
   Answer: 27 (3 − 1 = 2 parts are 18, one is 9, 3 × 9 = 27).
   Options: 6, 9, 21, 27, 54.
   Trap: 6 (parts-miscounted: shared the 18 by all of Ivo's 3 parts); 9 (answered-other-question: gave
   Una's pears); 21 (more-for-times: added 3 to 18); 54 (parts-miscounted: took 18 for one part).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "The bars show the apples in baskets A, B and C. How many apples are in basket C?"
   Picture: `bars` — A one unit; B 2 units; C 2 units and a part marked 6, a brace "?" under all of it;
   a brace at the side over the three, 46.
   Answer: 22 (46 − 6 = 40, 40 ÷ 5 = 8, 2 × 8 + 6 = 22).
   Options: 8, 16, 22, 26, 40.
   Trap: 8 (stopped-early: gave one part); 16 (answered-other-question: gave basket B); 26
   (parts-miscounted: shared 40 by 4 parts, not 5); 40 (stopped-early: took the 6 off and gave the
   rest).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "Kim has 4 times as many cards as Leo. Kim gives Leo 9 cards. Now they both have
   the same number. How many cards did Kim have at first?"
   No picture. Hidden scene: `bars` — Leo one unit, Kim 4 units with a brace "?" under them; a move of 9
   from Kim to Leo; after it one unit each. The solution draws it.
   Answer: 24 (9 off one bar and onto the other closes a gap of 18; 18 is 3 parts, one is 6, 4 × 6 = 24).
   Options: 6, 12, 15, 18, 24.
   Trap: 6 (answered-other-question: gave Leo's cards); 12 (parts-miscounted: took 9, not twice 9, for
   the 3 extra parts); 15 (answered-other-question: gave what each has after); 18 (stopped-early: gave
   the gap at first).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Dad is 33 years old, and Nia is 3. In how many years will Dad be 4 times as old as
   Nia?"
   No picture. Hidden scene: `bars` — four bars: Dad, a part 33 and a part with no label; Dad then, 4
   units; Nia, set 30 to the right, a part 3 and a part "?"; Nia then, set 30 to the right, one unit;
   lines through the ends that stand for now, for then, and for Nia's start. Solution's: Nia then and
   Dad then alone, with the brace 30.
   Answer: 7 (the gap 33 − 3 = 30 stays and is 3 parts; one part is 10; Nia is 10 in 10 − 3 = 7 years, Dad 40).
   Options: 3, 7, 10, 30, 40.
   Trap: 3 (parts-miscounted: shared the gap by all 5 parts, 6, then 6 − 3); 10
   (answered-other-question: gave Nia's age then); 30 (stopped-early: gave the gap); 40
   (answered-other-question: gave Dad's age then).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- parts-miscounted: shares the sum by the parts of the bigger amount alone, the difference by all the parts, or takes the number told for one part.
- more-for-times: reads "3 times as many" as 3 more, or gives how many more for how many times as many.
- reversed-relation: gives the bigger amount to the one who has fewer, or moves the things or the years the wrong way.
- answered-other-question: gives the other child's amount, the amount after the gift, or the age then for the years.
- stopped-early: gives one part, the gap, or the sum with the extra taken off, and does not go on.
- gap-changes: lets one person grow older and not the other, or adds the years to the gap between them.
- years-once: adds the years once to a sum of ages, not once for each person.

## Ways
- draw-bars: draws the smaller amount as one bar and the other as so many bars of the same length, marks the number told, and finds one part. The goal for every sum and difference with "times".
- try: tries a number for the smaller amount, makes the other from it, and checks the second fact. Good for a first try and for checking.
- make-a-table: writes a row for each year, or for each thing given, with both amounts in it. Good for ages and for gifts.
- work-backwards: starts from the moment when the two are the same, or from the age then, and goes back to the start. Good for a gift and for ages.

## How to explain
"Times as many" speaks of equal bars, "more" speaks of extra things. Draw the smaller amount as one
bar. Draw the other one with as many equal bars as the story says. Now find the number
the story gives, and look which bars it covers. If it is what they have together, it covers every
bar. If it is how many more, it covers only the bars that stick out. If there is an extra piece,
cut it off first.
When one child gives to the other, nothing is lost: what they have together stays. When years go by,
everybody grows older, so the gap between two people stays. Look for what stays, and share that into
equal parts.

## Pictures
- `bars` shows two or three bars to scale, one under another, each named by a child or a letter: one
  unit for the smaller, 2 to 9 units for the other, at most one part with its own number, and one or
  two numbers on braces or the total at the side. It asks with "?" where the question asks.
- A shown bar model gives the first step, so it stands up to difficulty 3 and leaves the counting of
  the parts, the extra piece and the asked amount to the child. No unit but the one asked carries a
  mark, and the statement does not say "5 equal parts". A before and an after are never shown.
- `groups` shows two holders with a label each, at most 24 things in one, for "how many times as many"
  and for "how many must pass over". It shows the things before any move, and gives no step away.
- A task on ages has no picture: with the solver `ages` it has no scene, with `bars` it keeps hidden
  bars.
- No read-off: the words name the bars, their units and the numbers shown, never the value of a unit.
- The solution's picture puts the value in every unit, each then a part of its own, or shows the bars after the gift or the years.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every
  unit, number, brace, line, move and bar after; answers `{number}`; numbers that leave "?" open are
  refused. A run of 2 units or more shows its value on a brace, not inside. The scenes this topic
  needs, each proved by it: a sum, `total` over the bars; a difference, a brace from the end of one bar
  to the end of the other; "times and more", a bar of units and a part with its number; a gift, a move
  and the bars after it in units, with "?" on a brace before or on the move; ages some years on, a move
  of the same years to both bars; the years until, the four bars of the last example.
- `times-as-many` (groups): how many times as many things one selection holds as
  another; question members `{"a", "b"}`, two different selections `{"of"?, "not"?, "in"?}` as
  `difference` takes them, `a` the bigger; givens none, or `moves`, made first; reads every item of the
  holders it selects from and every holder a move touches; answers `{number}`, the count of `a` ÷ the
  count of `b`. Refused: `b` with 0 things, a count that does not divide exactly, an answer below 2.
  Example: tree A with 24 birds, tree B with 6, `{"a": {"in": "A"}, "b": {"in": "B"}}` answers 4; with
  the move of 4 birds from A to B it answers 2.
- `to-equal` (groups): how many things pass from one holder to the other for both to hold the same;
  members `{"a", "b", "of"?, "not"?, "times"?}`, `a` and `b` two holders by label or index; givens none,
  or `moves`, made first; reads both holders; answers `{number}`. Without `times` it is grade 2's, so
  this topic always gives it. `"times": n`, a whole number from 2 to 9: how many things pass from one of
  the two holders to the other so that `a` then holds n times as many as `b`; the sum of both shares
  into n + 1 parts, and the answer is how far `a` is from n of them, whichever way the things go. Not
  proved: a sum that n + 1 does not share, or `a` that holds n times as many already. Example: A 14 things, B 10, `times` 3: 24 is 4 parts of 6, A comes to 18, answers 4.
- `age` (ages): how old a person is now, `in` some years or some years `ago`; members `{"who", "in"?,
  "ago"?}`; givens `{"people", "clues"}`, one to four names and one to three clues: an age `{"who", "age"}`,
  one older than another `{"who", "older", "by"}`, a sum of ages `{"sum", "is"}`,
  `{"who", "as-old-as"}`, as old as another is now, or `{"who", "times", "of"}`, `times` times as old as
  `of` at that same time, `times` from 2 to 9; all but `older` take `in` or `ago`; no scene; answers
  `{number}`; clues that leave two answers are not proved. Everybody is 1 to 100 now, and at least 1 at every
  time named. Mum 28 years older than Leo and 5 times as old gives Leo 7.
- `age-gap` (ages): how many years older `a` is than `b` at the time; the same givens; answers `{number}`.
- `sum-of-ages` (ages): what the ages of `of`, two to four people, add up to at the time; the same
  givens; answers `{number}` up to 100. "In 5 years four cousins' ages add up to 60" gives 40 now.
- `years-until`, `years-ago` (ages): in how many years, or how many years ago, `who` is `age`, the ages
  of `sum` add up to `is`, or `who` is `times` times as old as `of`, 2 to 9: one of the three forms,
  never mixed; the same givens; answers `{number}` from 1. Not proved: a time not reached in whole years,
  or one when `who` would be over 100. Example: Dad 33, Nia 3, `years-until` with
  `{"who": "Dad", "times": 4, "of": "Nia"}` answers 7, as the hidden bars of the last example do.

## Not allowed
- "a third of", "a quarter of" or "half as many": fractions names parts;
- "times more" and "times fewer", which read two ways: say "3 times as many as", and name who has fewer first;
- a sum or a difference the parts do not share exactly, an amount above 1000, more than 9 times;
- a product or a quotient outside the tables but for whole tens and hundreds;
- grade 2's own tasks alone: how many more, half the gap to make two equal, one age some years on, a sum of ages when each age is told;
- how many years older one is than another after difficulty 2, or "everybody is one year older each year" told after difficulty 2;
- more than three amounts, four people or three clues, or more than 24 things in a holder; a baby of 0 years, anyone who has died, months, a date of birth;
- "how many times as many" after difficulty 3; a gift before difficulty 4, but in "how many times as many" after a move;
- bars that show a unit's value, or a picture of what the question makes the child work out;
- a child who is sad to have fewer, or ages that tease anyone.
