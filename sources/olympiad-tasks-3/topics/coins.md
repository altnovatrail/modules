---
id: coins
title: Coins and prices
prerequisites: [equal-groups, compare-groups]
kinds: [coins, target]
picture: 50
solver: [coins, target]
questions: [fewest-coins, change, cost, missing-coin, impossible-total, impossible-price, least-cost]
read_off: []
answer: number
limits: {boards: 3, darts: 4, "asks:cost": {most: 0, from: 3}, "asks:change": {most: 0, from: 4}, "asks:impossible-total": {most: 0, until: 2}, "asks:impossible-price": {most: 0, until: 2}, "asks:least-cost": {most: 0, until: 2}}
told:
  - {says: "biggest coin (first|does not)|largest coin (first|does not)", until: 1}
---

## Idea
A price is paid exactly, and the child looks for the best way, not for the first one that works. Most
often the biggest coin that fits, then the next, gives the fewest coins: 47 from coins of 20, 10, 5 and
2 is 20, 20, 5 and 2. The olympiad step is that this must be checked, because it can fail. With coins of
20, 12 and 1, the price 24 is 20 and four coins of 1, five coins, while 12 and 12 are only two. So the
child asks: "What if I use one big coin fewer?", lists the ways by the number of the biggest coins, and
keeps the best. The same list shows that a thing cannot be done: two darts on rings of 5 and 2 score 10, 7
or 4, so never 8. Beside it stand amounts in two steps: the price of three books and a ball, then the
change; or the coins hidden in a purse, all of one number, from what is left of the total. Adding up one purse or one board, and the change from one thing, are left to grade 2. The topic asks for the best or for an amount;
how many ways there are to pay is another topic's, and so is a story of "3 times as many". The money is
no real currency: a story town has coins of any whole number.

## The learner can
- pay a price exactly with the biggest coin that fits first, then ask whether one big coin fewer is better;
- list the ways to pay by the number of the biggest coins: two, one, none;
- choose the fewest coins from those in a purse, each used once, or from as many of each as needed;
- find what several things cost, 3 × 40 and one more of 25, and then the change across a hundred;
- take the coins that show from the total and share what is left among the hidden equal coins;
- list all the totals of three or four darts, and say which total no darts make;
- find a price that coins of two or three numbers never make;
- compare a pack with single things, and find the least money for a number of things.

## Harder
- price and change: two different things, one or two coins paid (1) → two or three of one thing and one of another (2) → three different things, several coins paid (3)
- fewest coins: the biggest coin first is right, among many coins (1) → it fails, coins of a purse, two ways to compare (2) → it fails, as many of each coin as needed (3) → the best way uses some big coins but not all that fit (4) → neither the biggest nor the next biggest coin first is best (5)
- a hidden coin: two equal hidden coins (2) → three to five equal hidden coins, or a total that is the price of two things (3)
- what cannot be made: three darts on three rings (3) → four darts, or a board of four to six parts (4); two coin numbers (3) → three coin numbers (4)
- least money: one pack and single things (3) → packs of two sizes, the bigger pack first is not best (4)
- numbers up to 300 (1 to 3) → up to 1000 (4 and 5), in tens or fives where they are large
- facts on a shelf and in a purse → facts all in words
- a pool: 1 change, 1 fewest (1); 2 fewest, 1 change, 1 cost, 1 hidden coin (2); 2 fewest, 1 hidden coin, 1 darts, 1 least money (3); 1 fewest, 1 price never made, 1 least money (4); 1 fewest (5)

## Examples
1. **Difficulty 1.** "Two presents are for Ravi's sister: the guitar and the teddy. He hands over both coins for them. How much money comes back?"
   Picture: `coins` — a shelf with a guitar, price 145, and a teddy, price 38; a hand holding a coin of 200
   and a coin of 50. Solution picture: `coins`, a hand with a coin of 50, a coin of 10, a coin of 5 and a coin of 2.
   Answer: 67 (145 + 38 = 183; 250 − 183 = 67).
   Options: 67, 105, 133, 183, 433.
   Trap: 105 (stopped-early: paid for the guitar alone, 250 − 145); 133 (smaller-from-larger: 183 from 250
   digit by digit); 183 (stopped-early: the price of both, not what comes back); 433 (wrong-operation: added
   the coins and the price).
   Given: solver `coins`, `{"ask": "change", "buy": [{"good": 0, "count": 1}, {"good": 1, "count": 1}]}`,
   givens none; number options.
2. **Difficulty 2.** "Hana buys the lantern with coins from this purse. No change comes back. She wants to give as few coins as she can. How many coins does she give?"
   Picture: `coins` — a lantern, price 60; a purse with 1 coin of 25, 3 coins of 20 and 4 coins of 5.
   Solution picture: `coins`, two groups with no holder: 20, 20, 20; and 25, 20, 5, 5, 5.
   Answer: 3 (20 + 20 + 20 = 60; with the 25, the best is 25 + 20 + 5 + 5 + 5).
   Options: 3, 4, 5, 6, 8.
   Trap: 4 (stopped-early: 25, 20, 5 and 5 make only 55); 5 (greedy-coin: took the 25 first and never checked
   without it); 6 (first-found-not-best: 20, 20 and four coins of 5); 8 (ignored-condition: gave the whole
   purse, 105, not exactly 60).
   Given: solver `coins`, `{"ask": "fewest-coins", "good": 0}`, givens none; number options.
3. **Difficulty 3.** "There are seven coins in a purse. Three of them are coins of 50. The other four all have the same number. All the money together is 230. What number is on each of the other coins?"
   No picture. Hidden scene: `coins`, a purse with 3 coins of 50 and 4 coins of "?". Solution picture: the
   same purse with the number on the four coins.
   Answer: 20 (3 × 50 = 150; 230 − 150 = 80; 80 ÷ 4 = 20).
   Options: 20, 45, 80, 95, 320.
   Trap: 45 (missed-case: took off one coin of 50, not three, 180 ÷ 4); 80 (stopped-early: all four coins
   together); 95 (wrong-operation: added 150 to 230, then shared by 4); 320 (wrong-operation: multiplied 80
   by 4).
   Given: solver `coins`, `{"ask": "missing-coin", "total": 230}`, givens none; number options.
4. **Difficulty 4.** "Noor has four darts, and all of them land on this board. More than one dart may land in a ring. She writes down five totals, but one of them is impossible. Which one?"
   Picture: `target` — one board of three rings from the centre out, 25, 10 and 4, with no darts.
   Solution picture: `target`, three boards labelled 43, 64 and 70 with their darts.
   Answer: 52 (two darts of 25 leave 2 for two darts, one of 25 leaves 27 for three, none leaves 52 for
   four, and the 10 and the 4 make none of them).
   Options: 40, 43, 52, 64, 70.
   Trap: 40 (ignored-condition: forgot that all four may hit the 10); 43 (missed-case: left out 25, 10, 4
   and 4); 64 (missed-case: left out 25, 25, 10 and 4); 70 (ignored-condition: forgot that two rings may
   each take two darts).
   Given: solver `target`, `{"ask": "impossible-total"}`, givens `{"darts": 4}`; number options.
5. **Difficulty 5.** "In a story town there are only coins of 50, 30, 12 and 1. Emil has many coins of each kind. He buys a rocket for exactly 96. What is the smallest number of coins he can use?"
   No picture. Hidden scene: `coins`, one group with no holder, one coin each of 50, 30, 12 and 1. Solution
   picture: `coins`, two groups with no holder: 30, 30, 12, 12, 12; and 50, 30, 12, 1, 1, 1, 1.
   Answer: 5 (30 + 30 + 12 + 12 + 12 = 96; with a coin of 50 the best is 7 coins, with three of 30 it is 9,
   with one of 30 it is 12, with 12s alone it is 8).
   Options: 3, 5, 7, 8, 9.
   Trap: 3 (stopped-early: 50, 30 and 12 make only 92); 7 (greedy-coin: 50, 30, 12 and four coins of 1);
   8 (first-found-not-best: eight coins of 12 fit, but fewer do); 9 (greedy-coin: left out the 50, then took
   the 30 three times and six coins of 1).
   Given: solver `coins`, `{"ask": "fewest-coins", "price": 96, "any": true}`, givens none; number options.

## Mistakes
- greedy-coin: takes the biggest coin first and never checks a way with one big coin fewer.
- first-found-not-best: takes the first way that pays the price, though another has fewer coins or costs less.
- stopped-early: gives a step on the way: the price of both things, the change for one thing only, the money of all the hidden coins together, or coins that do not yet reach the price.
- ignored-condition: does not pay exactly, uses a coin the purse does not hold, or forgets that several darts may hit one ring.
- missed-case: leaves out a coin of several alike, a thing that was bought, or a way the darts can land.
- counted-items-not-values: counts the coins or the things one each instead of what each is worth.
- wrong-operation: adds where the change is taken away, or multiplies where the rest is shared.
- smaller-from-larger: takes the smaller digit from the larger in each place, so 250 − 183 gives 133.

## Ways
- list-in-order: writes every way by the number of the biggest coins: all that fit, one fewer, one fewer still, none; beside each the coins it takes. The goal for the fewest coins, for darts and for a price never made.
- try: takes the biggest coin that fits, pays the price, and then tries again with one big coin fewer.
- work-backwards: goes from the total to the hidden coins, or counts up from the price to the money paid.
- count-in-steps: counts 35, 70, 105 for three things of one price, or 12, 24, 36 to see which prices coins of one number reach.
- mark-off: crosses out each coin, thing or total that is done, so that none is taken twice or missed.

## How to explain
Pay the price once with the biggest coin that fits, then the next. Good, that is one way. Now do not stop.
Put one of the biggest coins back and pay the rest with the smaller ones. Did you need fewer coins? Write each
way in a line: two big coins, one big coin, none. The shortest line wins. If no line ends exactly at the
price, it can never be paid. For things from a shop, first find what they all cost, and only then the money
that comes back. For hidden coins, take away the coins you can see, and share what is left equally.

## Pictures
- `coins` draws a shelf of one to three `goods`, each with a `price` tag in whole numbers and no unit, and
  one or two `groups` of money: a hand of at most 6 coins, a piggy bank of at most 12, a purse of at most 14
  though the kind takes 20. Coins alone, no notes. A coin shows any whole number from 1 to 500; one purse has
  at most four different numbers. A tag is the price of all the copies under it, so a pack is a good with
  `count` 2 to 4 and one tag.
- "As many as needed" is a group with no holder that shows one coin of each number; the statement says that
  there are many of each.
- `target` draws one board of three or four `rings`, or of four to six `zones`, with no darts. The boards of
  the solution show the darts of up to three totals.
- Goods are toys and things a child knows: a kite, a guitar, a teddy, a lantern, a book, a pencil, a rocket.
- The picture never shows the coins laid out as a payment, the price of several things together, a sum, or a
  total of darts. A good or a purse the question does not need is left out.
- Half of the tasks have no picture: every price, coin and count is in the words, and the hidden scene holds
  the same. The solution draws the best way beside the way of the biggest coin first.
- No question is read off the picture.

## Questions
- `fewest-coins` (coins): the fewest coins that make a price exactly; question members `price`, `good` or
  `buy`, exactly one, `in`, a group, and `any: true` for as many of each number shown as needed, each coin once when it is left
  out; givens none; reads the coins and the tag; answers `{number}`; a price they cannot make is not proved.
- `change` (coins): what comes back; question members `price`, `good` or `buy`, exactly one, and `paid`, or the
  coins of `in` or of all the groups; givens none; reads the coins and the tags; answers `{number}`; money less
  than the price is not proved.
- The member `buy` (coins), of `change`, `fewest-coins`, `missing-coin` and `cost`: the things bought, in place of `price` (of
  `total` in `missing-coin`) and `good`, exactly one of the three. A list of 1 to 3 entries `{"good": index or label, "count": 1 to 9}`, no good
  twice; the price is the sum of each tag × its count. It reads the tag of each good named. Refused: a tag that is
  no whole number, a good with `count` over 1 on the shelf (its tag is a pack's), a price above 1000. Example 1:
  tags 145 and 38, one of each, 250 paid, `change` answers 67.
- `cost` (coins): what the things bought cost together; question member `buy` alone, as above;
  givens none; reads the tags; answers `{number}`; the scene needs goods and no groups. Tags 40 and 25,
  `{"ask": "cost", "buy": [{"good": 0, "count": 3}, {"good": 1, "count": 1}]}`: 145.
- `missing-coin` (coins): the number on each coin that shows "?", one item of 1 to 5 coins, when the money is worth a
  total; question members `total`, `good` or `buy`, exactly one, and `in`; givens none; reads every coin and the
  tags; answers `{number}`; a worth that is no whole number is not proved.
- `impossible-total` (target): which of the totals the options offer the darts cannot score, every dart
  hitting; question member `board`, left out for one board; givens `{"darts": 3}`, 1 to 4; reads the rings or
  zones; answers `{number}`; refused where none or two of the options cannot be scored.
- `impossible-price` (coins): which of the prices the options offer the money cannot pay exactly;
  question members `in`, and `any: true`, as in `fewest-coins`; givens none; reads the coins of the group; the options
  are at least two different whole numbers from 1 to 1000 and nothing else; answers `{number}`, the one option that cannot be paid; not proved
  where none or two cannot; a coin of "?" is refused. Coins of 7 and 4, `any`, options 15, 17, 18, 22 and 25: 17.
- `least-cost` (coins): the least money for exactly so many of one thing, sold one by one and in
  packs; question member `things`, 2 to 20; givens none; reads two or three goods, all of the same `thing`, each with
  its own `count` and a tag for all its copies, each bought as many times as wished; packs alone, with no single one, will do; answers `{number}`. Refused: goods
  of two things, two goods of one `count`, a scene with money. Not proved: a number no packs make, or one where
  more things cost the same or less. The packs stand close on the shelf, so the statement tells the size of each. A pencil for 12, 3 for 27, 4 for 35, `{"ask": "least-cost", "things": 6}`: 54, while a pack
  of 4 and two single ones cost 59.

## Not allowed
- a price, a total or an answer above 1000, or more than four different coin numbers in a task;
- a real currency, its name, sign or real set of coins named; notes; pence; a unit after a price;
- how many ways there are to pay or to score: only the fewest, the least, an amount or what cannot be made;
- a fewest-coins task from difficulty 2 on where the biggest coin first is already best;
- a best way of more than 8 coins, or a tie between two best ways told as if one were the only one;
- words that tell the way, such as "the biggest coin first is not best", after difficulty 1;
- `cost` above difficulty 2 and `change` above difficulty 3; what cannot be made and `least-cost` before difficulty 3;
- only adding up one purse or one board, or the change from one thing: the steps of grade 2;
- "3 times as many" coins or two unknown prices from two totals: other topics have them;
- more than 4 darts, a dart that misses, darts at anything but a board;
- money worries: nobody is poor, owes, loses money or cannot pay.
