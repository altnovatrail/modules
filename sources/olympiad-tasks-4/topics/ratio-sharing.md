---
id: ratio-sharing
title: Sharing in parts
prerequisites: [compare-groups]
kinds: [bars, groups]
picture: 50
solver: [bars, groups]
questions: [value, total-in-groups]
read_off: []
answer: number
limits: {of-a-kind: 9, colours: 3, "asks:total-in-groups": {most: 0, from: 2}}
---

## Idea
Things are shared so that one gets 3 parts and the other 5, and all the parts are equal. Nobody holds one
part alone, so the child finds a part that no one in the story has. Together there are 8 parts: 40 sweets
give 5 to a part, 15 and 25. If the second has 14 more, those 14 are only the 2 parts by which he is
ahead, so a part is 7 and all is 56. If the first has 21, that is 3 parts, not one. "For every 3 red beads
there are 4 blue ones" says the same: 3 parts to 4, however many beads there are. The olympiad step is to
see HOW MANY parts the known number covers — all, the ones ahead, or one share — and to come down to one part
before going up again. Three things in one mixture are three bars of the same parts. When two sentences
share a thing, its bars must be made alike: 1 white to 2 red and 4 red to 3 yellow are 2, 4 and 3. When a
story changes, something keeps its number, and its bar is cut anew: 5 parts of brown are 10 small ones.
Grade 3 has no such topic. Where the smaller amount is one part, "3 times as many", it is
compare-groups'; one named part of a whole, "three quarters", is fractions'; the price of one thing is equal-groups'.

## The learner can
- draw two or three shares as bars of so many equal parts, and hear "for every 3 … 4" as such bars;
- say which parts a known number covers: all of them, one share, or only those ahead;
- find one part first, and then a share, the difference or the whole;
- make a mixture for more people with the same parts;
- put two sentences about parts together through the thing they share;
- take off an extra, so that only equal parts are left;
- say what happens when one of the parts passes to the other: one bar loses it, the other gains it;
- find what a change leaves alone, and cut its bar to fit before and after.

## Harder
- the sum of two shares known (1) → one share known, the other or the sum asked (2) → the difference known (3) → the difference of two shares out of three known (3, 4)
- a lot of 2 or 3 things drawn, so many such lots made (1) → "for every 3 … 4" with the number of one kind told (2) → with the sum told (2, 3) → two sentences joined through one kind (4)
- two shares (1 to 3) → three shares (2 to 4)
- whole parts alone (1, 2) → "for every 3 red ones there are 4 blue ones, and then 15 more blue ones" (3, 4)
- 7 parts and 3 parts, and the first gives so many that both have the same: the sum known, the gift asked (3) → the gift known, the start asked (4) → a gift or a newcomer, with parts told before and after (5)
- one kind gets more until both are the same (3) → the kind that does not change has other parts after (5)
- a share asked (1, 2) → the whole asked from a difference (3) → how many must be added (4)
- 2 to 5 parts in a share (1, 2) → up to 9 (3 to 5); sums up to 1000 (1, 2) → up to 10 000 (3, 4)
- things to change the story: stickers, walnuts, beads on a string, tiles of a floor, tulips, fruit drink, seeds for birds, muesli, paint mixed from two colours, boats and canoes, benches and chairs, steps in the sun and in the shade, stamps of two countries.

## Examples
1. **Difficulty 1.** "Eva and Finn share the walnuts from their garden. The bars show how they share them.
   All the parts are equal. How many walnuts does Eva get?"
   Picture: `bars` — Eva 4 units with a brace "?" above, Finn 5 units; a brace at the side over both, 360.
   Solution's: 40 in each unit, each a part of its own.
   Answer: 160 (4 + 5 = 9 parts, 360 ÷ 9 = 40, 4 × 40 = 160).
   Options: 40, 90, 160, 180, 200.
   Trap: 40 (stopped-early: gave one part); 90 (parts-miscounted: shared 360 by Eva's 4 parts alone); 180
   (equal-shares: halved 360); 200 (answered-other-question: gave Finn's walnuts).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
2. **Difficulty 2.** "Kai threads beads on a long string. For every 3 red beads he takes 4 blue ones. He
   uses 27 red beads. How many beads are on the string in all?"
   No picture. Hidden scene: `bars` — "Red" 3 units with a brace 27, "Blue" 4 units; a brace at the side
   over both, "?"; each bar in its colour. The solution draws it.
   Answer: 63 (27 is 3 parts, one is 9; 3 + 4 = 7 parts, 7 × 9 = 63).
   Options: 9, 36, 55, 63, 189.
   Trap: 9 (stopped-early: gave one part); 36 (answered-other-question: gave the blue beads); 55
   (wrong-operation: took 1 blue bead more than red, 28, and 27 + 28); 189 (one-part-for-several: took 27
   for one part, 7 × 27).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "Lea and Omar shell peas for a soup. The bars show how many pods each of them opens.
   How many pods do they open in all?"
   Picture: `bars` — Lea 3 units, Omar 8 units; a brace from the end of Lea's bar to the end of Omar's, 60;
   a brace at the side over both, "?".
   Answer: 132 (8 − 3 = 5 parts are 60, one is 12; 3 + 8 = 11 parts: 36 and 96 are 132).
   Options: 12, 36, 96, 132, 220.
   Trap: 12 (stopped-early: gave one part); 36 (answered-other-question: gave Lea's pods); 96
   (answered-other-question: gave Omar's pods); 220 (parts-miscounted: shared the 60 by Lea's 3 parts, 20
   in each of 11).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "A gardener plants 540 tulips. For every white tulip there are 2 red ones. For every 4
   red tulips there are 3 yellow ones. There are no other colours. How many yellow tulips does she plant?"
   No picture. Hidden scene: `bars` — "White" 2 units, "Red" 4 units, "Yellow" 3 units with a brace "?"; a
   brace at the side over the three, 540; each bar in its colour. The solution draws it.
   Answer: 180 (4 red go with 2 white and with 3 yellow; 2 + 4 + 3 = 9 parts, 540 ÷ 9 = 60, 3 × 60 = 180).
   Options: 60, 120, 180, 240, 270.
   Trap: 60 (stopped-early: gave one part); 120 (answered-other-question: gave the white tulips); 240
   (answered-other-question: gave the red ones); 270 (parts-miscounted: took white 1, red 2 and yellow 3,
   6 parts of 90, so that red was not the same in both sentences).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "On a pond there are 5 brown ducks for every 3 white ones. Then 24 more white ducks fly
   in. Now there are 10 brown ducks for every 9 white ones. How many ducks are on the pond now?"
   No picture. Hidden scene: `bars` — before, "White" 3 units, "Brown" 5 units; a move of 24 to "White"
   alone; after, "White" 9 units, "Brown" 10 units and a brace at the side over both, "?". The solution
   draws both with small parts: "White" 6 units, then 6 units and one part marked 24; "Brown" 10 units in both;
   152 at the side after.
   Answer: 152 (the brown ducks stay: 5 parts are 10 small ones, so the white were 6 small parts and are 9;
   3 small parts are 24, one is 8; 9 × 8 = 72, 10 × 8 = 80, 72 + 80 = 152).
   Options: 8, 76, 80, 128, 152.
   Trap: 8 (stopped-early: gave one small part); 76 (parts-miscounted: took the 24 for 9 − 3 = 6 parts, 4 in
   each of 19); 80 (answered-other-question: gave the brown ducks); 128 (answered-other-question: gave the
   ducks before the others came).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- parts-miscounted: shares the known number by parts it does not cover: the sum by one share's parts, the difference by the parts of one share, or parts of two sizes as if they were alike.
- one-part-for-several: takes the known share for one part though it is several: 27 red beads as one part, not 3.
- equal-shares: halves the whole, or shares it by the number of children, though the parts are told as unequal.
- stopped-early: finds one part and gives it, or gives the parts without the extra that belongs to them.
- answered-other-question: gives the other share, the difference for the whole, or the number before the change.
- wrong-operation: hears "3 to 4" as "1 more", and adds 1 instead of keeping the parts.
- reversed-relation: gives the larger share to the one who has fewer parts, or "for every 3 red 4 blue" the other way round.

## Ways
- draw-bars: draws each share as so many bars of the same length, and marks the parts the known number covers. The topic's own way.
- one-first: shares the known number by the parts it covers, and only then takes as many parts as the question asks.
- take-off-the-extra: takes off what is over the whole parts, so that only equal parts are left to share.
- make-a-table: writes 3 and 4, 6 and 8, 9 and 12 under one another until the number of the story comes. Good for "for every".
- try: tries a number for one part, makes the shares from it, and checks them against the story.

## How to explain
When things are shared in parts, all the parts are the same size, but nobody has just one of them.
Draw a bar for each share, with as many boxes as it has parts. Now take the number the story tells
you and ask: which boxes does it fill? If it is everything together, it fills all the boxes. If it is what
one child has, it fills only that row. If it is how many more, it fills only the boxes that stick out.
Share the number by just those boxes, and you know what one holds. Now fill every box
and answer. If something changes, look for the bar that stays as it was.

## Pictures
- `bars` shows two or three bars to scale, one under another, named by a child, a colour or a thing in at most 8
  letters. The smallest has 2 units or more; the known number stands on a brace over a share, on one from
  the end of a bar to the end of another, or at the side as the total; one "?".
- The library takes 5 bars, 20 units in a bar and 12 units in a run; a phone wants 3 bars and at most 10 units in
  one. An extra whose number has two digits is at least a fifteenth of the longest bar, with three
  digits an eleventh, with four a ninth: else the number does not fit. A bar named by a colour is given that colour, or "Red" comes out blue. `unit` "g" writes "120 g".
- No unit carries a mark, no caption counts the parts, and the statement never says how many parts the
  known number covers. Bars are drawn for one moment: joined sentences, and parts before and after a change, stay in
  words, for the picture would do the joining.
- `groups` shows ONE lot on a plate or in a basket, 2 to 9 things of each of two or three kinds, 24 at most
  in all, "3 apples, 4 pears, 2 peaches"; the statement tells how many lots are made. At most 2 of the 26 tasks, of difficulty 1
  alone: it only multiplies, and the ones that follow ask for a share from a number told. There are things for it with a picture and a word in the library: fruit, tulips, roses, daisies, leaves, shells, balls,
  balloons, sweets; beads it has none.
- Of the 26 tasks 13 show a picture: all 4 of difficulty 1, 4 or 5 of 2, 4 of 3, one of 4, none of 5.
- No read-off: the words name the bars, their units and the numbers shown, never the value of a unit.
- The solution's picture puts the value in every unit, each then a part of its own, or shows before and
  after with the same small parts. A run of two units or more takes no number inside: it stands on a brace over the
  run, or the run is drawn as one part.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every
  unit, number, brace, line, move and bar after; answers `{number}`; no proof when the numbers leave "?"
  open, and a number shown that is not needed fails the task. The scenes the topic needs, each proved by it:
  - the sum, one share or the difference known, two or three bars, any of the others asked;
  - a difference between two bars of three: oats 5, nuts 2, raisins 3 units, from the end of nuts to the end of
    oats 120, gives 400 in all;
  - parts and an extra: 3 units, 4 units and a part 15, 155 in all, gives 95 for the second;
  - a gift: 7 and 3 units before, a move of 24 from the first to the second, one unit each after, gives 84;
  - one kind joined by more: 4 and 7 units, a move of 36 `to` the first alone, one unit each after with a
    total "?", gives 168; 3 and 5 units, 160 in all, a move "?" `to` the first, one unit each after, gives 40;
  - parts before and after, as in the last example. A unit after has a size of its own, so the solver joins the two by the
    moves alone.
  "For every 3 … 4" is only drawn: the solver reads the units, so the writer sees that they are the
  sentence's, in the sentence's order, and that the joined parts are right.
- `total-in-groups` (groups): how many of a kind there are in `groups` lots, each like the one drawn; members
  `{"groups", "of"?}`, `of` the kind counted, left out for all things; givens none; the scene has one
  holder; reads every item of it; answers `{number}`. Example: a plate of 3 apples, 4 pears and 2 peaches,
  `{"groups": 8, "of": "fruit.pear"}` answers 32, and with no `of` 72. The other way round, the number of a kind told and the
  whole asked, is `value` on bars.

## Not allowed
- the word ratio, the sign "3 : 5", "in proportion", percentages;
- "3 parts to 5" as the only words of a first task: say "Eva gets 3 parts and Finn 5 parts, all equal", or "for every 3 … there are 5 …";
- two shares of which the smaller is ONE part, "3 times as many": compare-groups'; "for every white one 2 red ones" stands only beside a second sentence it is joined to;
- "a third of", "three quarters of" as names of parts: fractions';
- a known number the parts do not share exactly; sharing by 11 or more parts, or multiplying by them, but for
  whole tens: find the shares and add them;
- parts that have a common size left in them ("4 parts to 6"), but in the joined and the changed bars of a solution;
- more than three shares, two joined sentences or one change; more than 10 parts in a share;
- taste, health or money as the reason for the parts; sharing by age, size or who was better;
- a child who feels cheated: the shares are agreed, or the things are tiles, flowers, drinks.
