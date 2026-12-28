---
id: percents
title: Percents
prerequisites: [fractions]
kinds: [pie, bars]
picture: 40
solver: [pie, bars]
questions: [count, total, difference, value]
read_off: []
answer: number
limits: {largest-option: 9999, "asks:count": {most: 0, from: 4}, "asks:total": {most: 0, until: 1}}
---

## Idea
One percent is one of a hundred equal parts of a whole. So 1 % of 700 is 7, and 30 % is 30 × 7 = 210; 10 % is a tenth,
25 % a quarter, 50 % a half. A percent alone is no amount: 20 % of 50 is 10, and 20 % of 200 is 40. The olympiad step
is to ask each time "of what?", because the whole changes in the middle of the story. A price of 200 goes up by 10 %
to 220. If it then goes down by 10 %, it is 10 % of 220 that goes off, 22, and the price is 198, not 200. The way back
needs the same care: after a rise of 25 % the new price is 125 % of the old one, so 250 coins were 200, and taking 25 %
off 250 is wrong. How many percent one amount is of another is found by the same question: 30 is 60 % of 50, but it is 75 %
of 40. The hardest stories hide the whole that does not change: fruit that dries gives off water, and
only the dry part stays the same, once 20 % and once 80 % of the weight.
The topic is new in grade 5. A part named by a line, 3/4, and a part of what is left with no percent are fractions';
the ratio 3 : 5 of two amounts is ratio-sharing's. Every step comes out whole here; a percent as a decimal is grade 6's.

## The learner can
- say what 1 % means, and find 1 % or 10 % of an amount first;
- know 50 %, 25 %, 20 % and 10 % as a half, a quarter, a fifth and a tenth;
- find the part from its percent, and the whole from a part and its percent;
- say how many percent stay when some are gone, and work with those that stay;
- find how many percent one amount is of another, or is larger or smaller than another;
- change an amount two times in a row, each time from the amount as it stands now;
- go back from the end to the start, by asking how many percent of the old amount the new one is;
- find what does not change while the percents do.

## Harder
- a pie with all percents but one, and the total: how many (1) → how many more in one part than in another (1, 2) → one
  part told as a number, the total asked (2, 3)
- a percent of an amount (1) → what stays (1, 2) → a percent of a part, "60 % swim, and 25 % of those can dive" (2, 3) →
  the whole from the last part of such a chain (4)
- how many percent one is of another (2) → by how many percent more or less, drawn (2) or told (3) → by how many percent in the end,
  after two changes and with no amount told (4)
- up and then down, or down and then up, the start told (3) → three changes (4) → the end told, the start asked, one
  change (3) and two (4)
- one part of a mixture stays while its percent changes: how much is left (5) → how much water must be poured in (5)
- the 26, about: 7 of a pie or a hundred square, 7 of one percent with bars or words, 4 of "how many percent", 7 of
  changes in a row and the way back, 1 of a part that stays. Two wholes joined, the percent of the new whole asked (4),
  counts among the "how many percent".
- stories, each used once: a vote for a trip, how pupils come to school, the seats of a hall, a tent in spring and
  autumn, a barrel of rain water, copies of a school paper, apples that dry, a tank for fish, trees in an orchard, a
  puzzle partly done, pages of a book, visitors of a museum, wool that shrinks, a sale of plants, birds on a lake.

## Examples
1. **Difficulty 1.** "Every pupil of a school gives one vote for the place of the summer trip. The picture shows the
   votes. 1 % is one of a hundred equal parts of all the votes. How many pupils vote for the forest?"
   Picture: `pie` — one chart, "Lake" 46 %, "Museum" 30 %, "Forest" with "?"; under it the total, 300; percents written.
   Answer: 72 (46 + 30 = 76, 100 − 76 = 24 percent; 1 % of 300 is 3, 24 × 3 = 72).
   Options: 24, 72, 76, 228, 276.
   Trap: 24 (stopped-early: gives the percents of the forest); 76 (stopped-early: gives the percents of the others); 228
   (went-for-stayed: gives the votes for the other places); 276 (wrong-operation: takes 24 off 300).
   Given: solver `pie`, `{"ask": "count"}`, givens none.
2. **Difficulty 2.** "The picture shows what a tent costs in spring and in autumn, in coins. 1 % is one of a hundred
   equal parts. By how many percent is the tent dearer in autumn than in spring?"
   Picture: `bars` — "Spring", one part 160; "Autumn", one part 200; a brace from the end of the first to the end of the
   second, "?%" of "Spring".
   Answer: 25 (200 − 160 = 40 coins more; 10 % of 160 is 16, 5 % is 8, 40 = 16 + 16 + 8, so 25 %).
   Options: 20, 25, 40, 80, 125.
   Trap: 20 (reversed-relation: takes the 40 coins as a part of the autumn price); 40 (stopped-early: gives the coins);
   80 (reversed-relation: says how many percent the spring price is of the other); 125 (answered-other-question: gives the
   whole new price in percent, not the rise).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "A barrel holds 600 litres of rain water in May. In June it holds 25 % less than in May. In July it
   holds 20 % more than in June. How many litres does it hold in July?"
   No picture. Hidden scene: `bars` — "May", one part 600; "June", a part and a dashed part that ends below the end of
   "May", with a brace "25%" of "May"; "July", a part as long as what stayed in June and a purple part with a brace "20%" of
   "June", all of it under a brace "?". The solution draws it, with 450 and 90.
   Answer: 540 (1 % of 600 is 6, 25 × 6 = 150, 600 − 150 = 450; 10 % of 450 is 45, 20 % is 90; 450 + 90 = 540).
   Options: 90, 180, 450, 540, 570.
   Trap: 90 (stopped-early: gives what came in July); 180 (went-for-stayed: works on with the 150 that are gone, 150 + 30);
   450 (stopped-early: gives June); 570 (percent-of-the-old: takes 20 % of 600, 120, and 450 + 120).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "A school prints a paper once a year. In the second year it prints 25 % more copies than in the
   first. In the third year it prints 300 copies, 40 % fewer than in the second. How many copies does it print in the
   first year?"
   No picture. Hidden scene: `bars` — "First", one part "?"; "Second", a part as long and a green part with a brace "25%"
   of "First"; "Third", a part 300 and a dashed part to the end of "Second", with a brace "40%" of "Second". The solution
   draws it, with 500 and 400.
   Answer: 400 (300 is 60 % of the second year, 10 % is 50, so 500; 500 is 125 % of the first, 25 % is 100, so 400).
   Options: 315, 345, 400, 500, 600.
   Trap: 315 (reversed-relation: adds 40 % of 300 and takes 25 % off, 420 and 315); 345 (percent-of-the-old: takes 25 %
   and 40 % of one amount, 15 % in all, and adds 45); 500 (stopped-early: gives the second year); 600
   (went-for-stayed: takes 300 for the 40 % that went, 750 in the second year).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Water is 85 % of the weight of fresh apples. When they dry in the sun, only water leaves them. In
   dried apples water is 25 % of the weight. How many kilograms of dried apples come from 200 kilograms of fresh ones?"
   No picture. Hidden scene: `bars`, `unit` "kg" — "Fresh", an orange part and a blue part "85%", under a brace 200;
   "Dried", an orange part as long and a blue part with a brace "25%" below, under a brace "?". The solution draws it,
   with 30 in both orange parts.
   Answer: 40 (15 % of the fresh apples is not water: 1 % is 2, 15 × 2 = 30 kg; these 30 kg stay and are 75 % of the
   dried ones, so 25 % is 10, and 100 % is 40).
   Options: 30, 40, 50, 80, 170.
   Trap: 30 (stopped-early: gives what is not water); 50 (percent-of-the-old: takes 25 % of the 200 kg); 80
   (percent-of-the-old: 85 − 25 = 60, takes 60 % of the 200 kg for the water that leaves); 170 (went-for-stayed: gives
   the water of the fresh apples).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- percent-of-the-old: takes a later percent of the amount before the change, or adds and takes away percents of two different wholes.
- reversed-relation: takes the percent of the wrong one of two amounts, or goes back by the same percent of the new amount; takes less for more.
- went-for-stayed: works with the percents that are gone where those that stay are asked, or the other way round.
- one-part-for-several: takes the amount told for 1 % or 10 %, though it is 30 %, or for the whole.
- wrong-operation: takes the number of percents off the amount as if they were things, 300 − 24, or multiplies by it.
- stopped-early: gives the percents, 1 % of the amount, or the amount after the first change.
- number-from-text: gives a percent or an amount that the task tells.
- answered-other-question: gives the whole new amount in percent where the rise is asked, or another part of the pie.

## Ways
- one-hundredth-first: finds 1 % or 10 % of the whole as it stands now, and then as many as are needed. The topic's own way.
- draw-bars: draws a bar for each moment, one under another, and writes at each percent of which bar it is.
- make-a-table: writes 100 %, 10 %, 1 % and the amounts beside them; good for the whole from its part.
- work-backwards: asks how many percent of the amount before the last one is, finds that amount, and goes on to the start.
- try: takes 100 for a start that is not told, or tries an option from the beginning of the story.

## How to explain
A percent is a small part of something, so never read it without asking: of what? Say the whole aloud. This whole is
a hundred percent. Share it by ten, and you have ten percent; share that by ten, and you have one. Now build the
percent you need. When something has changed, the old whole is gone. The new amount is the hundred percent now, and
the next percent is taken of that. To go back, first say how many percent of the old amount you are holding. Find one
of those percents, or ten, and then all hundred. If you do not know the start, imagine a hundred things.

## Pictures
- Ten or so of the 26 show a picture: six or seven a `pie`, three or four `bars`.
- `pie`: a circle of 2 to 5 parts, each with a colour, a name of at most 12 characters in the key and its percent on it, one
  "?"; the total under it, or "?" there. One part may carry its number in place of its percent, `write` "count". Style
  "square", a hundred square of 2 to 4 colours, takes `write` "none", since its small squares are counted: at most one task,
  at difficulty 1, and its total stands in the statement. One circle in a task, and no part of less than 5 %.
- `bars`: a label `20%`, `3/4` or `?%` is a part of the bar it stands on, or of the bar that `of` names, written "20% of
  May". The picture says of what a percent is, and in the task where that is the key step it is not shown: two changes
  in a row are told in words. Shown are one change, two prices, a part of a part. A mark "?%" between two
  bars always names its whole, "of Spring", so a task that shows one is of difficulty 1 or 2; from 3 on it is told in words.
- At most 5 bars, 4 on a phone; the longest is the 100 % or more. A drawn part is at least a thirtieth of the longest
  bar, and its label stands inside only from about a tenth, else on a brace. Names have at most 8 characters. What went
  away is a dashed part. An amount that the child has to find on the way carries no number.
- A label wider than its short part stands on a brace on the side with no other brace, and away from a dashed line that joins
  two bars, which would run into it.
- The picture writes "20%" and the statement "20 %": the picture's words are its own.
- No read-off: a percent on a part is a fact, and the question asks for a number that is not written. A pie whose missing
  percent alone is asked is no task here.
- The solution's picture writes the amounts of every moment.

## Questions
- `count` (pie): how many of the total a part is; members `{"of"}`, the name of the part, left out for the one marked "?";
  givens none, or `{"total": 1 to 100 000}` where the statement tells it and the picture does not; reads the parts and the
  total; answers {number}. No proof when the count is not whole. Example 1 answers 72.
- `total` (pie): the total of a chart; members none that a task needs, givens none; one part writes its number and the
  others their percents, and the total is "?"; the scene holds the true `total`, with `writeTotal` "ask"; reads all
  parts; answers {number}. 45 %, 40 % and a part of 36: 240.
- `difference` (pie): how much more the first part is than the second; members `{"of": [name, name], "as": "count"}`;
  givens as for `count`; answers {number}. 45 % and 15 % of 240: 72. The larger part comes first: the other way round
  the answer is below zero.
- `value` (bars): the number the one "?" stands for, or of a "?%" the percent; question members none; givens none; reads
  every number, share, brace and line; answers {number}. Proved: an amount after one, two or three changes; the start
  from the end; a part of a part; the whole from it; a percent of another bar, also with no amount told at all: up
  20 %, down 20 %, and "?%" of the first bar between the ends gives 4; water poured in: 20 litres with "30%" of juice, the
  same juice then "20%" of a longer bar, 10 litres more. Two bars are joined by a dashed line that puts their
  ends in line, else the numbers leave "?" open and the scene is refused. Refused too: two marks "?", a share between two bars
  that does not name its bar in `of`, a share the facts do not hold. Not proved: that a step on the way is whole, and
  that an answer in percent is; the writer checks both.

## Not allowed
- a step that is not whole, also 1 % where the solution goes through it: 25 % of 60 goes by a quarter, not by 1 %;
- a percent with a decimal, 12.5 %, or a percent written as a decimal, 0.2; a percent above 200;
- "goes down by −20 %" or any number below zero: "20 % less", "falls by 20 %";
- "20 % more" with no word of what; "that is 300" after "40 % fewer", which may be what went or what stayed; "percent points"; "by 20 % to 480" in one sentence;
- a sign % at difficulty 1 or 2 without what 1 % means;
- a part of a pie as the question above difficulty 3; the total of a pie asked at difficulty 1;
- two changes in a row, or the start asked, before difficulty 3; more than three changes;
- three parts of a pie that do not come to 100 %; an angle of a part; two pies compared by eye;
- a rule with a letter, or a rise and a fall as two factors multiplied: the child finds each amount;
- interest, debt, wages, tax, a real shop or currency; marks, weight or health of children in percent;
- a vote about a child, or a vote that leaves somebody out; an option above 9999.
