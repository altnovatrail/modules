---
id: ratio-sharing
title: Ratios
prerequisites: [compare-groups, fractions]
kinds: [bars]
picture: 35
solver: bars
questions: [value, ratio]
read_off: []
answer: both
limits: {largest-option: 9999, "asks:ratio": {most: 0, until: 2}}
---

## Idea
A ratio, 3 : 5, says that one amount has 3 equal parts and the other 5 of the same parts; how large a part is, it does
not say. Two ratios in one story have parts of two sizes, and they can be compared only by something that is the same
in both. The olympiad step is to look for what does NOT change, and to cut it into so many small parts that both
ratios fit. Red and blue beads are 3 : 4, and blue and green 6 : 5. The blue ones are the same beads, once 4 parts and
once 6, so they are cut into 12: 9, 12 and 10. When red beads are added, the blue ones stay. When beads pass from one
box to another, the two boxes together stay: 7 : 3 is 10 parts, 8 : 7 is 15, so all is cut into 30, 21 and 9 before,
16 and 14 after, and 5 small parts have moved. When both get the same number, the difference stays, as with two ages:
2 : 5 differ by 3 parts, 3 : 5 by 2, so the difference is cut into 6, 4 and 10 before, 9 and 15 after. A mixture is
a ratio too: more water leaves the syrup as it was.
Grade 4 leaves here one ratio told in words, and two sentences of which only one had to be cut anew; the sign 3 : 5,
both ratios cut anew, and a sum or a difference as the measure are the new step. Where the smaller amount is one part,
"3 times as many", it is compare-groups'; a named part of one whole, 3/4, is fractions'; hundredths are percents'; two
sharings of the same things are excess-deficit's; a part of a job done in an hour is work-rate's.

## The learner can
- read 3 : 5 and 2 : 3 : 5 as equal parts, in the order the statement names the things;
- say which parts a known number covers: all, one share, the difference, or what was added;
- find one part first, and then a share, the sum or the difference;
- say what stays the same in a story: one of the amounts, both together, or the gap between them;
- cut that amount into small parts for both ratios, and write both ratios anew;
- join two ratios that share a thing, and give the ratio of the other two;
- write a ratio with the fewest whole parts: 8 : 12 is 2 : 3;
- tell that adding the same number to both amounts changes their ratio.

## Harder
- one ratio of three amounts with one share, the sum or a difference told (1, 2)
- one amount grows, and the other has as many parts before and after, 3 : 5 and 3 : 7 (1, 2) → other parts after, 3 : 4
  and 6 : 5 (3) → how many were added is asked, from the sum before (3, 4)
- two ratios that share a thing: one share told (2, 3) → the sum told, both cut anew (3) → the ratio of the other two
  asked (3, 4)
- one ratio and the sum told, both get the same number, and the new ratio is asked (3)
- some pass from one to the other: only the first ratio is cut anew, 7 : 3 and 3 : 2 (3) → both are (4)
- both get or lose the same number, or two ages (4) → both ratios cut anew (4, 5)
- a mixture: syrup and water, and some of one is poured in (2, 3) → how much of one to add for another ratio (4)
- the 26, about: 5 of one ratio, 7 where one amount changes, 5 of two ratios joined, 4 where things pass over, 3 where
  both change alike, 2 mixtures. `ratio` is asked at most 3 times.
- stories, each used once: soil for pots, counters in a box, patches of a quilt, books on two shelves, buttons in two
  jars, juice and water, sheep and goats in a meadow, a sailor and his son, boats that leave a harbour, tins of paint,
  stamps, seats taken and free, singers and players of a band, bread dough, pigeons and gulls on a roof.

## Examples
1. **Difficulty 1.** "A gardener mixes sand, compost and soil in the ratio 2 : 3 : 5. This means 2 equal parts of sand
   to 3 such parts of compost and 5 of soil. She takes 24 kilograms of compost. How many kilograms of the mixture does
   she get?"
   No picture. Hidden scene: `bars`, `unit` "kg" — "Sand", 2 units; "Compost", 3 units under a brace 24; "Soil", 5 units;
   a brace at the side over the three, "?". The solution draws it.
   Answer: 80 (24 is 3 parts, one is 8; 2 + 3 + 5 = 10 parts, 10 × 8 = 80).
   Options: 8, 40, 73, 80, 240.
   Trap: 8 (stopped-early: gives one part); 40 (answered-other-question: gives the soil); 73 (added-for-scaled: 24 is
   21 more than 3, so adds 21 to every number, 23 + 24 + 26); 240 (one-part-for-several: takes 24 for one part).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
2. **Difficulty 2.** "A box holds red and blue counters. Rosa puts in some more blue ones. The picture shows the box
   before and after, and all the parts are equal. How many counters are in the box now?"
   Picture: `bars` — before, "Red" 3 units and "Blue" 5 units; a move of 20 to "Blue"; after, "Red" 3 units and "Blue" 7
   units, with a brace "?" at the side over both.
   Answer: 100 (the red ones stay, so the parts stay as large; 7 − 5 = 2 parts are 20, one is 10; 3 + 7 = 10 parts).
   Options: 10, 40, 80, 100, 200.
   Trap: 10 (stopped-early: gives one part); 40 (parts-miscounted: shares the 20 by the 5 blue parts there were, 4 in
   each of 10); 80 (answered-other-question: gives the counters at first); 200 (one-part-for-several: takes 20 for
   one part).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "A quilt is sewn from 210 patches. The green and white patches are in the ratio 2 : 3. The white and
   brown patches are in the ratio 4 : 5. There are no other colours. How many brown patches are there?"
   No picture. Hidden scene: `bars` — "Green", 8 units; "White", 12 units; "Brown", 15 units under a brace
   "?"; a brace at the side over the three, 210; each bar in its colour. The solution draws it.
   Answer: 90 (white is 3 parts and 4 parts, so 12 small ones; green 8, brown 15; 8 + 12 + 15 = 35, 210 ÷ 35 = 6,
   15 × 6 = 90).
   Options: 6, 72, 75, 90, 105.
   Trap: 6 (stopped-early: gives one small part); 72 (answered-other-question: gives the white patches); 75
   (parts-miscounted: adds 2 + 3 + 4 + 5 = 14, 15 in each); 105 (parts-miscounted: takes 2, 3 and 5 parts, 21 in each).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "Some books are moved from shelf A to shelf B. The picture shows both shelves before and after. All
   parts before are equal, and all parts after are equal, but the two sizes differ. How many books are on the two shelves
   together?"
   Picture: `bars` — before, "Shelf A" 5 units and "Shelf B" 3 units; a move of 6 from the first to the second; after,
   "Shelf A" 7 units and "Shelf B" 5 units, with a brace "?" at the side over both.
   Answer: 144 (both shelves together stay: 8 parts and 12 parts, so 24 small ones; shelf A has 15 and then 14; one small
   part is 6, 24 × 6 = 144; 90 and 54, then 84 and 60).
   Options: 6, 48, 72, 90, 144.
   Trap: 6 (stopped-early: gives one small part); 48 (parts-miscounted: takes 6 for one of the 8 parts before); 72
   (parts-miscounted: takes 6 for one of the 12 parts after); 90 (answered-other-question: gives shelf A at first).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Nina keeps buttons in two jars. The numbers of buttons in the small and the large jar are in the
   ratio 3 : 5. She puts 20 more buttons into each jar. Now the ratio is 7 : 10. How many buttons were in both jars at
   first?"
   No picture. Hidden scene: `bars` — before, "Small" 3 units and "Large" 5 units with a brace "?" at the side over
   both; a move of 20 to each; after, "Small" 7 units and "Large" 10 units. The solution draws both with small parts, 9
   and 15, then 14 and 20.
   Answer: 96 (the difference stays: 2 parts and 3 parts, so 6 small ones; 3 : 5 is 9 : 15 and 7 : 10 is 14 : 20;
   5 small parts are 20, one is 4; 9 + 15 = 24, 24 × 4 = 96; 36 and 60, then 56 and 80).
   Options: 4, 40, 60, 96, 136.
   Trap: 4 (stopped-early: gives one small part); 40 (parts-miscounted: 3 parts become 7, so takes 20 for 4 parts, 5
   in each of 8); 60 (answered-other-question: gives the large jar alone); 136 (answered-other-question: gives the
   buttons after).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- parts-miscounted: counts parts of two sizes as if they were alike, or shares the known number by parts it does not cover.
- one-part-for-several: takes the known number for one part though it is several.
- added-for-scaled: adds the same to both numbers of a ratio, 3 : 5 as 6 : 8, or thinks that a ratio stays when both amounts get as much.
- whole-difference: moves the whole gap from one to the other, where half of it makes them the same.
- reversed-relation: gives the first number of the ratio to the thing that is named second.
- stopped-early: finds one part and gives it.
- answered-other-question: gives the other amount, one amount for both, or the number before the change for the one after.
- number-from-text: gives a number of the ratio, or the number that was added, as an amount.

## Ways
- draw-bars: draws each amount as a bar of its parts, before and after one under another, and marks what stayed. The topic's own way.
- one-first: finds what one small part holds, and only then the amount that is asked.
- make-a-table: writes 2 : 3, 4 : 6, 8 : 12 one under another for each ratio, until what stays has the same number in both rows.
- take-off-the-extra: takes off what was added, or puts back what was taken, and looks at the parts that stay.
- try: tries a number for one part, makes both amounts, and checks the second ratio.

## How to explain
A ratio is a recipe of parts, and the parts of two recipes need not be the same size. So first ask what stayed
as it was. Were things only put into one box? Then the other box did not change. Did they pass from box to box? Then
all of them together are the same. Did both get equally many? Then the gap between them is the same. Draw the bar of
what stayed in both pictures. Cut it finer, until both cuts fall together. Now all the parts are of one size, and you
can count by how many of them something grew. That tells you what one small part holds.

## Pictures
- `bars` alone; nine or so of the 26 show it. Two or three bars of whole units for one moment; or two pairs of bars,
  before and after, with the move between them: "Blue: +20", "A → B: 6". The two pictures are to one scale, so the bar
  that stays is as long in both; its parts are drawn as the ratios say, never cut finer. Finding that cut is the key step.
- Shown, the bars carry the ratio, and the statement does not repeat it, nor the number moved. A task that writes the
  sign 3 : 5 has no picture, for the units would only say it again.
- Two pictures, before and after, hold two bars each on a phone, one moment three. A bar holds at most 20 units, in one
  run or in several; a unit is at least a twenty-fifth of the longest bar of both pictures. Names have at most 8 characters.
  A bar named by a colour is given that colour. `unit` "kg" writes "24 kg".
- One "?" stands on a brace over a bar, at the side over several, or on one move.
- No unit carries a value and no caption counts the parts. No read-off: the words name the units and the numbers.
- The hidden scene keeps the parts of the statement; two ratios that share a thing are joined in it, since a scene is
  one moment. The solution's picture cuts both moments into the same small parts, or marks what one small part holds.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every unit, number,
  brace, line, move and bar after, a unit after being of a size of its own; answers {number}. Each of these is proved:
  - three bars of 2, 3 and 5 units with one share, the sum or a difference told;
  - one amount that grows, "Blue: +20", or shrinks: 3 and 4 units, 12 taken from the second, then 6 and 5 units, give 56 at
    first;
  - how many were added: 3 and 5 units, 160 in all, a move "?" to the first, then 4 and 5 units, give 20;
  - a move from one to the other, and a move of the same number to each, both told.
  Refused: a move "?" to both, for a scene has one question mark, so "in how many years" is not asked, only an age;
  numbers that leave "?" open, as 3 and 5 units before and 6 and 10 after with nothing told. Not proved: that
  a number is needed, so leave one out that is not; that the units are the statement's, in its order; that joined
  ratios are cut rightly; that a part is a whole number of things.
- `ratio` (bars): the ratio of two bars of one moment with the fewest whole parts. Question members
  `{"of": [bar, bar], "when"?}`, each bar by its index or its label, two different ones, in the order asked; `when`
  "before", the default, or "after", which needs a scene with bars after; givens none. It reads the units, the numbers, the braces and the moves that fix the two bars, a number being needed
  only where the units alone do not; answers {text}, the two whole numbers with a space on each side of the colon,
  "8 : 15". Refused: a scene with a "?", a ratio with a number above 100, two options that are the same ratio, 2 : 3
  beside 4 : 6. No proof when the picture leaves the ratio open. Its scene is always hidden: the units, or the lengths
  of the bars, would show the ratio. Examples: bars of 8, 12 and 15 units, `{"ask": "ratio", "of": [0, 2]}`, give
  "8 : 15"; an option "15 : 8" does not match. 3 and 5 units, 160 in all, a move of 20 to each, and bars after of one
  part with no label, `{"ask": "ratio", "of": [0, 1], "when": "after"}`, give "2 : 3".

## Not allowed
- a ratio whose smaller number is 1 as the only one of a task: compare-groups asks that; it may stand beside another;
- "for every 3 red ones 4 blue ones" as the whole of a task: grade 4 asks it;
- the sign 3 : 5 at difficulty 1 or 2 without the words "3 equal parts to 5 of the same parts";
- a ratio that is not told in its fewest parts, 4 : 6, or in which the order of the things is not clear;
- more than three amounts, two ratios or one change; more than 12 parts in a number of a told ratio, more than 40 small
  parts in all; an option that is a number above 9999;
- a part that is not a whole number of things, also in the small parts;
- a question for the ratio itself, `ratio`, before difficulty 3;
- the words "in proportion", a cross product, an equation with a letter, a ratio written as a part of a whole, 3/8;
- parts of two wholes added by a rule: fractions'; percents beside a ratio; a scale of a map;
- two amounts mixed that each have a ratio of their own, but for jars that hold the same;
- children sorted by sex, size, looks or marks; a sharing in which somebody feels cheated; age as a reason to get more.
