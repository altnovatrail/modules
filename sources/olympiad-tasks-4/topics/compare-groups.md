---
id: compare-groups
title: How many times as many
prerequisites: []
kinds: [bars, groups]
picture: 50
solver: [bars, groups]
questions: [value, to-equal, even-out]
read_off: []
answer: number
limits: {of-a-kind: 24, colours: 1, "asks:to-equal": {most: 0, from: 4}, "asks:even-out": {most: 0, from: 4}}
---

## Idea
Several amounts are all told by the smallest one. Ben has twice as many cards as Ana, and Cleo has 10
more than both of them together: draw Ana as one bar, Ben as 2 such bars, Cleo as 3 such bars and a piece of 10. If they
have 130 in all, take the 10 off, share 120 by the 6 equal parts, and Ana has 20. The olympiad step is
to say EVERY amount by one and the same bar, even when the story tells the third by the second, or as
"as many as the other two together". An extra that stands inside "times" is taken as many times too:
3 times (one part and 40) is 3 parts and 120. What falls short is added first: with 20 more, Ben would
have 3 times as many as Ana, so their 180 and 20 more are 4 whole parts. Then the story moves, and the child asks
what stayed. A gift from one to the other keeps the sum: 4 parts and 1 become 2 and 1 of a new size. The
same number taken from both keeps the difference. Grade 3 keeps two amounts with their sum or their
difference, a chain of three with their sum, one extra or one that falls short, and a gift that makes two equal; this
topic adds an amount told by two others, two extras, an extra inside "times", and "times as many" on
both sides of a change. "3 parts to 5", where the smaller has several parts, is
ratio-sharing's, a named part of one whole is fractions', two kinds with two totals are
legs-and-ears', and anything told in years of age is ages'.

## The learner can
- choose the smallest amount as one bar and draw two others by it, also when one is told by another;
- turn "as many as the other two together" into a number of the same parts;
- take off two extras, or add what falls short, so that only equal parts are left;
- carry an extra through "times as many": 3 times (a part and 40) is 3 parts and 120;
- find one part from a sum, from a difference, or from the gap between two amounts neither of which is the smallest;
- say what a change leaves the same: the sum after a gift, the difference when both lose or get as many;
- cut the parts of before and after into smaller equal ones, so that both can be compared;
- check the numbers found against every fact of the story.

## Harder
- three amounts with whole parts and their sum (1) → one of them told as two others together (2) → an extra on two of them (3) → an extra carried through "times" (3, 4)
- the sum known (1, 2) → the difference of the two larger ones known (2, 3) → two ways to tell one amount: "3 times A" and "A and 50 more" (2), "A and 80 more is 3 times A and 20 more" for two that come out equal (4)
- the largest or the smallest asked (1, 2) → the middle one, or all together (2, 3) → how it was at first (4, 5)
- in a story of three amounts: "20 more than 3 times as many" (3) → "with 20 more he would have 3 times as many" (3) → "20 fewer than 3 times as many" (4)
- the fewest that pass over for 3 baskets to hold the same, their counts told by one another in words (2) → the counts in sight, after a move the statement tells (3) → how many pass over, after such a move, for one of 2 baskets to hold twice or 3 times as many as the other (3)
- equal after a gift, three amounts (3) → both lose or get as many, and "times" before and after (4) → a gift between them, and "times" before and after (5)
- numbers up to 1000 (1) → up to 3000, in whole tens (2, 3) → up to 10 000 (3, 4)
- things to change the story: bottle tops, points of a game, books on floors, steps walked in a day, litres in three tanks, pages of three books, grams of parcels, tiles, seeds in packets, metres of rope, visitors on three days, bricks of towers.

## Examples
1. **Difficulty 1.** "Ana, Ben and Cleo save bottle tops. The bars show how many they have. How many
   bottle tops does Cleo have?"
   Picture: `bars` — Ana one unit, Ben 2 units, Cleo 5 units with a brace "?" below; a brace at the side
   over the three, 720. Solution's: 90 in each unit, each a part of its own.
   Answer: 450 (1 + 2 + 5 = 8 parts, 720 ÷ 8 = 90, 5 × 90 = 450).
   Options: 90, 180, 240, 270, 450.
   Trap: 90 (stopped-early: gave one part); 180 (answered-other-question: gave Ben's); 240
   (parts-miscounted: shared 720 by the 3 children); 270 (answered-other-question: gave what Ana and Ben
   have together).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
2. **Difficulty 2.** "On a walk in the hills Tara takes 4 times as many steps as Eli. Noor takes as many steps
   as Tara and Eli together. The three of them take 3000 steps. How many steps does Tara take?"
   No picture. Hidden scene: `bars` — Eli one unit, Tara 4 units with a brace "?", Noor 5 units; a brace
   at the side over the three, 3000. The solution draws it.
   Answer: 1200 (1 + 4 + 5 = 10 parts, 3000 ÷ 10 = 300, 4 × 300 = 1200).
   Options: 300, 1000, 1200, 1500, 2400.
   Trap: 300 (stopped-early: gave one part); 1000 (parts-miscounted: shared 3000 by the 3 children);
   1500 (answered-other-question: gave Noor's steps); 2400 (parts-miscounted: left Noor's 5 parts out,
   3000 ÷ 5 = 600, 4 × 600).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "A library has three floors. The bars show how many books stand on each floor. How
   many books are on the ground floor?"
   Picture: `bars` — "Top" one unit; "Middle" 2 units and a part marked 30; "Ground" 4 units and a part
   marked 40, a brace "?" below all of it; a brace at the side over the three, 560.
   Answer: 320 (560 − 30 − 40 = 490, 490 ÷ 7 = 70, 4 × 70 + 40 = 320).
   Options: 70, 170, 280, 320, 360.
   Trap: 70 (stopped-early: gave one part); 170 (answered-other-question: gave the middle floor); 280
   (stopped-early: gave the 4 parts without the 40); 360 (extra-not-taken-off: shared 560 by 7, 80, then
   4 × 80 + 40).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "A blue jar holds twice as many beads as a red jar. Lena takes 60 beads out of each
   jar. Now the blue jar holds 5 times as many beads as the red one. How many beads did the blue jar hold
   at first?"
   No picture. Hidden scene: `bars` — before, "Red" one unit, "Blue" 2 units with a brace "?"; two moves,
   60 from each; after, "Red" one unit, "Blue" 5 units. Solution's: "Red" as a part 20 and a part 60,
   "Blue" as five parts of 20 and a part 60.
   Answer: 160 (the difference stays: at first it is one red jar, at the end 4 small parts; so the red jar
   was 4 small parts, and the 60 are 3 of them; one is 20, the red jar 80, the blue one 2 × 80 = 160).
   Options: 20, 40, 80, 100, 160.
   Trap: 20 (stopped-early: gave the red jar at the end, one small part); 40 (parts-miscounted: took the
   60 for 5 − 2 = 3 parts of the first bars, 2 × 20); 80 (answered-other-question: gave the red jar);
   100 (answered-other-question: gave the blue jar at the end).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Two tanks catch the rain. The left tank holds 4 times as many litres as the right one.
   Then 40 litres run through a pipe from left to right. Now the left tank holds twice as many litres as
   the right one. How many litres did the left tank hold at first?"
   No picture. Hidden scene: `bars` — before, "Right" one unit, "Left" 4 units with a brace "?"; a move of 40
   from Left to Right; after, "Right" one unit, "Left" 2 units. The solution's bars are
   runs of small units with no number: 3 and 12 before, 5 and 10 after.
   Answer: 240 (the sum stays: 5 parts at first, 3 at the end, so cut it into 15 small ones; the left tank has 12,
   then 10; 2 small parts are 40, one is 20; 12 × 20 = 240, and the right tank had 60).
   Options: 60, 80, 160, 200, 240.
   Trap: 60 (answered-other-question: gave the right tank at first); 80 (parts-miscounted: took the 40 for
   4 − 2 = 2 of the first parts, 4 × 20); 160 (parts-miscounted: took the 40 for one whole part, 4 × 40); 200
   (answered-other-question: gave the left tank at the end).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- parts-miscounted: shares by the number of children, or by the parts of one or two of the bars alone, or takes the number told for parts it does not cover.
- extra-not-taken-off: shares the whole sum by the parts though some of it is extra, or does not add what falls short first.
- stopped-early: gives one part, or the parts without the extra that belongs to them, and does not go on.
- answered-other-question: gives another child's amount, two of them together, or the amount after the change for the one before.
- more-for-times: reads "3 times as many" as 3 more, or "30 more" as part of the times.
- reversed-relation: gives the most to the one who has the fewest, or puts the extra on the wrong amount.
- whole-difference: lets the whole gap pass from one basket to the other, where only a part of it makes them as the story asks.

## Ways
- draw-bars: draws the smallest amount as one bar, every other one by it, marks the number told and finds one part. The topic's own way.
- take-off-the-extra: takes every extra off the sum, or adds what falls short, so that only equal parts stay. The goal for "times as many and some more".
- one-first: finds one part, and only then as many as the amount asked holds. Keeps the last step in sight.
- make-a-table: writes a row for each try, with every amount and the sum in it. Good for a change with "times" before and after.
- work-backwards: starts from the end, where the parts are known, and gives back what was taken. Good for how it was at first.
- try: tries a number for the smallest amount, makes the others from it, and checks the last fact.

## How to explain
Look for the one who has the fewest and draw that as one bar. Now draw everybody else with bars of
the same length. If a story says "and some more", draw a small extra piece at the end. Before you
share, cut off all the extra pieces: only equal bars may be left. Count the bars of everybody,
not just the longest row. Then go back and put the extra piece on again.
If the story changes, ask what stayed the same. When one child gives to another, all of it together
stays. When both lose as many, the difference stays. Draw the bars before and after, and cut them into
smaller equal pieces until both pictures fit.

## Pictures
- `bars` shows two or three bars to scale, one under another, named by a child, a colour or a place in at
  most 8 letters. The smallest is one unit, any other 1 to 9 units, with at most one part that carries its
  own number; a total at the side or a brace from the end of one bar to the end of another; one "?".
- The library takes 5 bars, 8 parts and 20 units in a bar and 12 units in a run; a phone wants 3 bars and at most 10
  units in one. An extra whose number has two digits is at least a fifteenth of
  the longest bar, with three digits an eleventh, with four a ninth: else the number does not fit. The colour of
  a bar named by a colour is given in the scene: without it "Red" comes out blue.
- A run of 2 units or more carries no number inside. No unit but one asked carries a mark, and the
  statement never says how many parts there are in all.
- Of the 26 tasks 13 show a picture: all of difficulty 1, half of 2 and 3, one or two of 4. A before and an
  after may be shown from difficulty 3 on, with the move between them and no line that joins them; the
  smaller parts both can be cut into are never drawn. "As many as the two others together", an extra inside
  "times", and what falls short stay in words, since the bars would give the step away.
- `groups` shows two or three baskets, labelled A, B and C, with 3 to 24 like things in each, before any move;
  on a phone the third stands below the other two. It is for how many pass over, at most 5 of the 26 tasks. No basket may show as many things as the key.
  Counts told by one another in words are not shown: the picture would give them.
- No read-off: the words name the bars, their units and the numbers shown, never the value of a unit.
- The solution's picture puts the value in every unit, each then a part of its own, at most 8
  in a bar, or shows the bars before and after cut into the same small units, up to 12 in a run.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every
  unit, number, brace, line, move and bar after; answers `{number}`; refused when the numbers leave "?"
  open or a number shown is not needed. The scenes the topic needs, each proved by it:
  - a sum with two extras: `total` over the bars, each extra a part with its number;
  - a difference: a brace from the end of one bar to the end of another, also between B and C;
  - an extra inside "times": C as one unit and 40, three times over, 6 parts in all; A 60, B 100, C 300 for 460;
  - what falls short: before, Ana, Ben and Cleo each one part with no label, their `total` 280, "?" on Ben; a move
    of 20 `to` Ben alone; after, 1, 3 and 2 units. It gives Ben 130;
  - two ways to tell one amount: 3 units against one unit and 50, and a line through both ends. It gives 75;
  - a change: a move with `from` alone, `to` alone or both, and the bars after it in units of their own size.
  "As many as two together" is only drawn: the solver reads the units, so the writer sees that they add up. If "3 times
  as many" is a fact the answer does not need — the one who has as many as all others together always has
  half —, the solver does not notice it: ask for another amount.
- `to-equal` (groups): how many things pass from one holder to the other so that `a` then holds `times`
  times as many as `b`, whichever way they go; members `{"a", "b", "times"}`, two holders by label and a
  number from 2 to 9, always given here; givens `moves`, made first, here always too: with one move alone it is
  grade 3's; answers `{number}`. Not
  proved: a sum that `times` + 1 does not share, or an `a` that holds so many already. Example: A 12, B 12,
  4 moved from A to B, `times` 3: 24 is 4 parts of 6, A has 8 and comes to 18, answers 10.
- `even-out` (groups): the fewest things that pass from basket to basket so that all hold the same;
  members none; givens none, or `moves`; reads every holder, each with a label; answers `{number}`.
  Refused: a sum the holders do not share, or holders that hold the same already. Example: 3, 14 and 10
  answers 6, for each comes to 9. Three holders in sight and nothing more are grade 2's:
  here the counts are told by one another in words, box B 3 times as many as A and C as many as both, or a told move comes first.

## Not allowed
- ages, or years that pass: they are ages';
- a smallest amount of more than one part, "for every 3 … 4": ratio-sharing's; "a third of", "half as many": fractions';
- "times more" and "times fewer", which read two ways: say "3 times as many as", and who has fewer first;
- a letter for a number, "x", or an equation written out;
- a sum or a difference the parts do not share exactly; a number of parts to share by, or a number to multiply by, that has two digits and is
  not whole tens: 2 to 10 parts, or 20;
- grade 3's own tasks: two amounts with one sum or one difference, with one extra or one that falls short, "how many times as many" read from a picture, a gift that makes two equal, things that pass over between two or three baskets in sight with no move told before;
- more than three amounts, two extras or one change; more than 24 things in a basket; passing over from difficulty 4 on;
- bars that show a unit's value, the smaller parts of before and after, or a caption that counts the parts;
- a child who is sad to have fewer, or one who must give things away: they share, swap or pour as they like.
