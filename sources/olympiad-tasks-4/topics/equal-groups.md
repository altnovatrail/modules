---
id: equal-groups
title: Groups and the price of one
prerequisites: []
kinds: [groups, bars, coins]
picture: 50
solver: [groups, bars, coins]
questions: [worth-of, how-many-groups, in-each, shared-left, value, change, least-cost]
read_off: []
answer: number
limits: {of-a-kind: 24, things-in-all: 120, colours: 2, "asks:least-cost": {most: 0, until: 2}, "asks:shared-left": {most: 0, until: 1}, "asks:in-each": {most: 0, from: 4}}
---

## Idea
When things are alike, the price of one opens every other question. Six notebooks cost 240 coins, so
one costs 240 ÷ 6 = 40, and 9 cost 9 × 40 = 360: first one, then as many as the question asks. The same
number turns round: 500 coins buy 12 such notebooks, since 12 × 40 = 480, and 20 coins are left. Worth is
not only money: the grams of a jar, the pages of a day and the bricks of an hour are found the same way.
The olympiad step is to find what one is worth when nobody tells the price of a whole group alone. Four
pots and nine pots differ by 5 pots, and by 350 coins, so one pot costs 70. Five pots in a parcel cost 340
and eight in the same parcel cost 490: the parcel is in both sums, 3 pots make the 150 between them, one
costs 50, and 340 − 250 = 90 is the parcel. When two things change, change one at a time: 3 robots fold
1440 boats in 4 hours, one robot folds 480 in 4 hours, and 120 in one hour. The last step is to
buy well: packs of two sizes have two prices of one, and the cheaper pack comes first only as far as the
count allows. Grade 3 keeps one group from several inside the times tables, boxes to fill and what is left
over; here the numbers go to 10 000, and one more thought stands before the price of one or after it. A sum
paid in coins of several values is coins'; two kinds with two totals are legs-and-ears'; two purchases that
differ by one kind among others are shape-sums'; two who work at different rates are motion's.

## The learner can
- find what one thing is worth and then as many as the question asks, with hundreds and thousands;
- find how many things a sum of money buys, and what is left of it;
- find the price of one from two purchases of the same thing, by what they differ in;
- take a parcel, a box or an entrance fee that stands in both sums off before sharing;
- change one of two things at a time: first the workers, then the hours;
- count everything first when groups come in trays or shelves, then say how many boxes or trips it takes;
- compare packs by the price of one, and still buy the exact number;
- change kilograms into grams, or metres into centimetres, before sharing.

## Harder
- the worth of many things from the worth of some (1, 2) → how many can be had for a sum (2) → what is left of the sum (3)
- whole tens (1) → hundreds and thousands, and a unit to change first (2, 3) → a first quotient of three digits (4, 5)
- a shelf with prices of one: two goods bought, the change (1, 2) → packs of two sizes, the least money for an exact number (3, 4)
- one tray drawn, so many trays told: boxes needed (2) → full boxes, or what is left over (2, 3) → how many more would fill the last box (4)
- two purchases of the same thing that differ by some: the price of one (2) → of one of the purchases (3) → with the same parcel in both, the parcel (4)
- workers all alike, one number changes (2) → workers and hours both change (3, 4) → one more change in the story, or the hours asked (5)
- a delivery begun: some crates gone, the rest shared among so many bags (3) → some large boxes filled, the rest in small ones, the things in one small box (4)
- scenes to change the story: notebooks, seeds, jars of honey, ribbon by the metre, pages of a book, hens and
  eggs, robots and paper boats, tins on shelves, cable cars, ferries, school trips, flour for cakes, tiles, entrance and rides at a fair.

## Examples
1. **Difficulty 1.** "All these notebooks cost 240 coins together, and each one costs the same. How many
   coins do 9 such notebooks cost?"
   Picture: `groups` — one group with no holder, 6 notebooks in 2 rows. Solution's: `bars`, 6 units under a
   brace 240 over 9 units with a brace "?".
   Answer: 360 (240 ÷ 6 = 40, 9 × 40 = 360).
   Options: 36, 40, 243, 360, 2160.
   Trap: 36 (lost-zero: took 9 × 4 for 9 × 40); 40 (stopped-early: gave the price of one notebook); 243
   (added-for-scaled: added 3 coins for 3 more notebooks); 2160 (wrong-operation: multiplied all 240 by 9).
   Given: solver `groups`, `{"ask": "worth-of", "want": "worth"}`, givens `{"worth": 240, "count": 9}`.
2. **Difficulty 2.** "Five cakes of one size need 2 kilograms of flour in all. How many grams of flour do 8
   such cakes need?"
   No picture. Hidden scene: `bars`, unit g — a bar "5 cakes" of 5 units under a brace 2000, a bar "8 cakes" of 8 units
   over a brace "?". The solution draws it.
   Answer: 3200 (2 kilograms are 2000 grams, 2000 ÷ 5 = 400, 8 × 400 = 3200).
   Options: 320, 400, 2003, 3200, 10000.
   Trap: 320 (units-mixed: took a kilogram for 100 grams); 400 (stopped-early: gave the flour of one cake);
   2003 (added-for-scaled: added 3 grams for 3 more cakes); 10000 (wrong-operation: multiplied 2000 by 5).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "A shop sells candles only in these packs. Mei wants exactly 22 candles. What is the
   least number of coins she can pay?"
   Picture: `coins` — a shelf with a pack of 3 candles, tag 90, and a pack of 4 candles, tag 100. Solution's: `bars`, a
   bar of four parts 100 and two parts 90 under a brace 580.
   Answer: 580 (a candle costs 25 in the pack of 4 and 30 in the pack of 3; 5 packs of 4 leave 2 candles, which no pack
   gives; 4 packs of 4 and 2 packs of 3 make 22, 400 + 180 = 580).
   Options: 6, 500, 580, 600, 640.
   Trap: 6 (groups-for-things: gave the packs, not the coins); 500 (rest-left-out: bought 5 packs of 4 and left
   2 candles out); 600 (rest-left-out: bought 6 packs of 4, which are 2 candles too many); 640
   (first-found-not-best: took one pack of 4 and six packs of 3).
   Given: solver `coins`, `{"ask": "least-cost", "things": 22}`, givens none.
4. **Difficulty 4.** "Five plant pots sent in a parcel cost 340 coins with the postage. Eight such pots cost
   490 coins with the same postage. How many coins is the postage?"
   No picture. Hidden scene: `bars` — a bar "5 pots" of a part "?" and 5 units under a brace 340, a bar "8 pots" of a part
   and 8 units over a brace 490, a line through the ends of both first parts. The solution draws it.
   Answer: 90 (3 more pots cost 490 − 340 = 150, one costs 50, 5 cost 250, 340 − 250 = 90).
   Options: 50, 68, 90, 150, 240.
   Trap: 50 (stopped-early: gave the price of one pot); 68 (wrong-operation: shared 340 by 5, postage and
   all); 150 (stopped-early: gave what 3 pots cost); 240 (wrong-operation: took the price of 5 pots off the sum for 8).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "The robots in the picture all work alike. Together they fold 1440 paper boats in 4
   hours. Then 2 more such robots come to help. How many boats do all the robots fold in the next 7 hours?"
   Picture: `groups` — one group with no holder, 3 robots. Solution's: `bars`, 3 units under a brace 360 over 5 units with a
   brace 600, the boats of one hour.
   Answer: 4200 (3 robots fold 1440 ÷ 4 = 360 in an hour, one folds 120, 5 fold 600, and in 7 hours 4200).
   Options: 420, 600, 1445, 2400, 4200.
   Trap: 420 (lost-zero: took 7 × 60 for 7 × 600); 600 (stopped-early: gave the boats of one hour); 1445
   (added-for-scaled: added the 2 robots and the 3 hours); 2400 (stopped-early: changed the robots and kept 4 hours).
   Given: solver `groups`, `{"ask": "worth-of", "want": "worth"}`, givens `{"worth": 1440, "for": 4, "count": 5, "during": 7}`.

## Mistakes
- wrong-operation: multiplies the whole price again, or shares a sum that still holds the parcel or the fee.
- stopped-early: gives the price of one, what the extra things cost, or the work of one hour.
- groups-for-things: gives the packs or the trays where coins or things are asked, or the other way round.
- rest-left-out: counts the full boxes when some things are over, forgets the things no pack holds, or buys more than asked.
- units-mixed: puts kilograms beside grams, or metres beside centimetres, or takes a kilogram for 100 grams.
- added-for-scaled: adds to the price as much as was added to the things.
- lost-zero: loses a zero, or adds one, with tens and hundreds.
- first-found-not-best: takes the first packs that make the number, not those that cost least.

## Ways
- one-first: finds what one thing, or one worker in one hour, is worth, then as many as asked. The topic's own way.
- draw-bars: draws two purchases as bars of equal units one under the other, and reads what lies between their ends.
- make-a-table: writes the things and their worth side by side, one line for each change, or lists the packs that make the number.
- count-in-steps: counts on by the price of one up to the sum, and sees what is left.
- try: tries a number of the cheaper packs, one pack fewer each time, and checks whether the rest can be made.

## How to explain
Ask what is the same: every notebook has the same price, every robot does the same work. So look for one of them.
If a sum tells the price of several, share it. If nobody tells such a sum, lay two purchases one under the other.
What do they have in common? Cover it. What stays is only the things one of them has more, with their price.
When both the workers and the hours change, let only one of them change first, write the new number down, and
then change the other. When you know the price of one, stop and read the question again: does it want one, or
many, or the money left in the hand?

## Pictures
- `groups` shows one to four groups — no holder, a box, a basket, a plate, a jar — with at most 24 things of one kind in
  one and 120 in all; with no holder or in a box they may stand in rows, at most 6 of at most 8. What they cost, how many trays like it there are, and what is asked
  stand in the statement alone. Large amounts are never drawn: one tray is, and the number of trays is told. The library draws notebooks, books, pencils, candles, robots, cakes, eggs, hens
  and honey; ribbon, tins, tiles, seeds, plant pots and cable cars it has not, so they stand in words or as bars.
- `coins` shows a shelf of one to three goods with whole-number tags of at most four digits. A pack on it holds at most 4 things,
  which the kind allows and no more; its tag is the price of the pack. It shows no money. Tags bear a bare number, and the
  statement says "coins".
- `bars` is the hidden scene of two purchases, and most solutions' picture. It is shown in the statement only where the bars
  are the things, as two ribbons or two fences of equal pieces. A bar holds at most 8 parts, a run at most 12 units and a bar 20; a label has at most
  8 characters.
- About half of the tasks have no picture: the statement tells everything, and the child draws the bars.
- The picture never shows the price of one where a pack or a purchase is told, a total, or an empty box.
- Nothing is read off: the words name how many things stand there and what a tag says, never a worth that is asked.

## Questions
- `worth-of` (groups): the things of the selection, N of them, are together worth `worth`, each the same; what others like them
  are worth, how many come to a sum, what is left of it, or how long they need. Question members `{"want": "worth" | "count" | "left" |
  "during", "round"?, "of"?, "not"?, "in"?}`, the selection as in `in-each`. Givens: `worth`, 1 to 10 000, always; `for`, 1 to 100, the hours or
  days in which N things bring it, and `during`, 1 to 100, those of the question; `count`, 1 to 1000, how many things; `sum`, 1 to 10 000.
  With `"want": "worth"`, givens `count` and no `sum`: worth ÷ N × count, and with `for` and `during`, both or neither, also ÷ for × during. With
  `"count"`, givens `sum` and no `count`, `for` and `during` as before: how many things bring exactly the sum, or with the member `"round":
  "down"`, for it alone, how many whole ones the sum buys. With `"left"`, givens `sum` alone beside `worth`: the sum less the price of as many
  whole things as it buys, from 1. With `"during"`, givens `for`, `count`, `sum` and no `during`: how many hours it takes them. Reads every
  item of the holders it selects from; answers `{number}`, at most 10 000. Refused: any other given, `moves` too; the worth of one, or of one
  in one hour, that is not whole; an answer that is not whole; with `"count"` and no `round` a sum that things do not make exactly; with
  `"left"` nothing left, or a sum below the price of one. With "down" such a sum is not refused and gives 0: do not ask it. Examples: 6
  notebooks, worth 240: count 9 gives 360; sum 480 gives the count 12, sum 500 with "down" 12 too; sum 500 gives 20 left. 3 robots, worth
  1440, for 4, count 5, during 7 gives 4200; for 4, count 6, sum 3600 gives during 5.
- The member `groups` of the next three questions: a whole number 2 to 10 000, so many groups like the one holder, as `total-in-groups` has
  it; the things counted are the holder's selection × `groups`, at most 10 000, and `in` names the holder where the scene has more than
  one. Beside givens `moves` it is refused. Example: a box of 24 cupcakes, `groups` 30, `size` 90: 8 boxes.
- `how-many-groups` (groups): how many boxes, buses or trips of `size` the things make, 2 to 100; members `{"size", "round"?, "groups"?, "of"?, "not"?, "in"?}`,
  `round` "up" where all must go in, "down" for full ones alone; givens none; answers `{number}`; things left over with no `round` are refused.
- `in-each` (groups): how many things each of `into` gets, 2 to 100; members `{"into", "groups"?, "of"?, "not"?, "in"?}`; answers
  `{number}`; a rest is refused.
- `shared-left` (groups): what is left over in full boxes of `among`, 2 to 100, or with `"missing": true` how many more fill the last;
  members `{"among", "missing"?, "groups"?, "of"?, "not"?, "in"?}`; answers `{number}`; refused: no rest, and without `missing` fewer things than `among`.
- `value` (bars): what the one "?" stands for, from every number, brace, line and unit; no members, no givens; answers `{number}`; a scene that
  leaves "?" open is refused. Scenes this topic needs: 5 units under 2000 and 8 units over "?"; 9 units over 4 units with a brace 350 from the end of the shorter to
  the end of the longer and "?" over the 4, which gives 280; the two purchases with a parcel of the fourth example; parts 120, 120, 120, a unit "?" and 3 units under 720, which gives 90; eight parts 90,
  two moves of 90 away, and after them a unit "?" and 8 units, which gives 60 (some crates gone). All units of a scene are worth
  the same.
- `change` (coins): the change from `paid` for what `buy` lists, `[{"good": 0, "count": 4}, …]`, 1 to 3 goods and 1 to 9 of each; a good
  with several copies under one tag is refused in `buy`; answers `{number}`. Tags 70 and 30, four and six of them, paid 500: 40.
- `least-cost` (coins): the least money for exactly `things`, 2 to 100, of one thing sold in two or three packs; no givens; answers
  `{number}`. Refused: money in the scene; a number no packs make; more things for the same money or less.
- The words must tell what no solver proves: that each thing costs the same, that all workers work alike, that a parcel or a fee is the
  same both times, that packs are not opened.

## Not allowed
- "times as many", a part of an amount, or a price told by another price;
- the coins that pay a sum, their number or their kinds; two kinds of thing with two totals;
- what a box or a parcel weighs, or two purchases that differ in one kind among two or three: shape-sums'; workers of different rates, a tap, a road;
- dividing by a number of two digits that is not whole tens, a price that is not whole, a total above 10 000;
- the plain step of grade 3, a times table fact shared and multiplied with nothing more, at any difficulty: at 1 the numbers are tens or hundreds;
- `least-cost` before difficulty 3, `shared-left` at 1, `in-each` after 3;
- more than one change of units, or a unit told both ways;
- a sum that is short, a child who cannot pay, a cheap or a dear child: a price is a fact of the puzzle;
- more than two kinds of thing in a picture of groups;
- a real currency or pence, a discount, "for free";
- workers who tire or are hurried; machines, hens, bees or friendly teams do the work.
