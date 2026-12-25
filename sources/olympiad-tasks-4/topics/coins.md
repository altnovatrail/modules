---
id: coins
title: "Coins: how many ways"
prerequisites: [equal-groups, number-puzzles]
kinds: [coins, target]
picture: 50
solver: [enumerate, coins, target]
questions: [ways-to-pay, fewest-coins, impossible-price, how-many-amounts, cannot-pay, ways-to-score, impossible-total]
read_off: []
answer: number
limits: {boards: 3, darts: 4, "asks:impossible-price": {most: 0, from: 4}, "asks:impossible-total": {most: 0, from: 4}, "asks:how-many-amounts": {most: 0, until: 2}, "asks:cannot-pay": {most: 0, until: 2}}
told:
  - {says: "(?:start|begin) with the largest coin", until: 1}
---

## Idea
In how many ways can a sum be paid? The child keeps a table: the largest coin as many times as it goes, then one time
fewer, down to none, and beside each what the smaller coins must make. For 100 in coins of 20 and 10 there are 5, 4,
3, 2, 1 or no coins of 20, six ways, and the coins of 10 always fill the rest. The olympiad step is that not
every line of the table counts. The purse may run out: 80 from four coins of 20 and five of 10 can be 4 and 0, 3 and 2, 2 and 4, but not
1 and 6. Or the rest does not come out: 45 kilograms in sacks of 5 and 3 leave 45, 40, 35 and so on, and only 45, 30, 15 and 0
can be shared into threes, so four ways. The same table with darts has a second rule, the number of darts. And it shows
what cannot be paid: with coins of 4 and 9 the prices 24, 25, 26 and 27 can all be made, so every later one can too,
by one more coin of 4, and 23 is the last that cannot. Grade 3 asked for the fewest coins; here that question
stays only where the purse has too few of the best coin. The price of one thing and change are equal-groups'; two
kinds with two totals told are legs-and-ears'; how many numbers, orders and routes, enumeration's.

## The learner can
- list all the ways to pay with two or three kinds of coins in a table, by the number of the largest;
- strike out the lines the purse cannot fill, and those where the rest does not come out;
- tell ways apart by how many coins of each kind there are, not by the order they are given in;
- find the fewest coins when there are only so many of each;
- list the ways three or four darts score a total;
- find how many different amounts a few coins can pay, an amount made in two ways counted once;
- find the prices no coins make, and say why every price after some place can be made.

## Harder
- ways to pay, plenty of coins: two kinds that always fill the rest (1) → two kinds where the rest does not always come out (2) → three kinds, the smallest not always filling the rest, up to 12 ways (3) → three kinds, prices in hundreds (4)
- ways to pay from a purse: two kinds (1) → one kind runs out (2) → plenty of one, only so many of the other (3) → three kinds, two of them run out (4)
- fewest coins from a purse: the largest first is right until the purse runs out (2) → the best coin runs out, and the largest first is not best (3) → prices in thousands, three ways or more to compare (4)
- darts: two darts on four rings (1) → three on three rings (2) → three on a board of six parts (3) → four darts, one total (5)
- a total or a price the options offer that cannot be made (2 and 3)
- different amounts from a purse: coins that all make different sums (3) → two ways that make the same amount (4)
- what cannot be paid: how many prices up to a bound (3) → how many in all, or the last one (4 and 5)
- the pool: 1 plenty, 1 purse, 1 darts (1); 2 purse, 1 plenty, 1 darts, 1 fewest, 1 never made (2); 2 plenty, 1 purse, 1 darts, 1 amounts, 1 fewest, 1 cannot be paid (3); 1 purse, 1 amounts, 1 fewest, 1 cannot be paid (4); 1 darts or cannot be paid (5)
- Stories, one a task: a boat ticket machine, sacks of potatoes, benches for a concert, stamps on a parcel, boards for a jetty, a story town's
  market, a toy bank, tokens at a fair, boxes of eggs, a play shop, tiles along a wall, bags of marbles, minibuses, a dart afternoon.

## Examples
1. **Difficulty 1.** "A boat ticket costs 100. The machine takes only coins of 20 and 10. Ada has plenty of both, and may pay with one kind or with both. She pays the exact price. How many different ways are there?"
   No picture: with plenty of coins and no purse the question reads no scene. Solution picture: `coins`, one group with no holder for the way 20, 20, 20, 20, 10, 10 and one for 20, 20, 20, 10, 10, 10, 10.
   Answer: 6 (five, four, three, two, one or no coins of 20; coins of 10 pay the rest).
   Options: 4, 5, 6, 10, 15.
   Trap: 4 (missed-case: only the ways that use both kinds); 5 (missed-case: forgot the way with no coin of 20); 10 (counted-items-not-values: the coins of the way with 10s alone); 15 (counted-items-not-values: 5 coins of 20 and 10 coins of 10).
   Given: solver `enumerate`, `{"ask": "ways-to-pay"}`, givens `{"coins": [20, 10], "amount": 100}`, no scene; number options.
2. **Difficulty 2.** "Timur buys the kite with coins from this purse and pays the exact price. He may use one kind or both. It matters only how many coins of each kind he gives. In how many different ways can he pay?"
   Picture: `coins` — a kite, price 80; a purse with 4 coins of 20 and 5 coins of 10. Solution picture: `coins`, three groups with no holder: 20, 20, 20, 20; 20, 20, 20, 10, 10; 20, 20, 10, 10, 10, 10.
   Answer: 3 (four coins of 20; three and two of 10; two and four of 10; one of 20 needs six of 10, and there are five).
   Options: 2, 3, 4, 5, 9.
   Trap: 2 (missed-case: left out the four coins of 20 alone); 4 (ignored-condition: one coin of 20 and six of 10, one more than the purse has); 5 (ignored-condition: as many coins of 10 as he likes); 9 (counted-items-not-values: the coins in the purse).
   Given: solver `coins`, `{"ask": "ways-to-pay", "good": 0}`, givens none; number options.
3. **Difficulty 3.** "A farmer puts 30 kilograms of potatoes into sacks and leaves none over. A sack holds 10, 5 or 3 kilograms, and every sack must be full. He need not use every size. It matters only how many sacks of each size he uses. How many different ways are there?"
   No picture and no scene. Solution picture: `coins`, one group with no holder for the way one sack of 10, one of 5 and five of 3, each a coin with its number.
   Answer: 7 (three of 10; two of 10 and two of 5; one of 10 with four of 5, or with one of 5 and five of 3; none of 10: six of 5, three of 5 and five of 3, or ten of 3).
   Options: 3, 6, 7, 10, 16.
   Trap: 3 (stopped-early: only the ways with no sack of 10); 6 (missed-case: forgot the three sacks of 10 alone); 10 (counted-items-not-values: the ten small sacks of one way); 16 (ignored-condition: every way to take sacks of 10 and 5, though the small ones are then not all full).
   Given: solver `enumerate`, `{"ask": "ways-to-pay"}`, givens `{"coins": [10, 5, 3], "amount": 30}`, no scene; number options.
4. **Difficulty 4.** "Nia buys the robot with money from this purse. She pays the exact price. She hands over as few notes and coins as she can. How many notes and coins is that altogether?"
   Picture: `coins` — a robot, price 3600; a purse with 1 note of 2000, 2 notes of 1200, 2 notes of 600 and 4 coins of 100. Solution picture: `coins`, two groups with no holder: 1200, 1200, 600, 600; and 2000, 1200, 100, 100, 100, 100.
   Answer: 4 (two notes of 1200 and two of 600; with the 2000 it takes 6 with a note of 1200, or 7 without one).
   Options: 3, 4, 6, 7, 9.
   Trap: 3 (ignored-condition: three notes of 1200, one more than the purse has); 6 (greedy-coin: 2000, 1200 and four coins of 100); 7 (first-found-not-best: 2000, 600, 600 and four coins of 100); 9 (counted-items-not-values: everything in the purse, far more than 3600).
   Given: solver `coins`, `{"ask": "fewest-coins", "good": 0}`, givens none; number options.
5. **Difficulty 5.** "A story town has only coins of 4 and coins of 9, plenty of each. Every price there is a whole number, and people pay exactly. What is the largest price that these coins cannot make?"
   No picture. Hidden scene: `coins`, one group with no holder, one coin of 9 and one coin of 4. Solution picture: `coins`, four groups with no holder: six coins of 4; 9, 4, 4, 4, 4; 9, 9, 4, 4; 9, 9, 9.
   Answer: 23 (24, 25, 26 and 27 can be made, and one more coin of 4 makes every price after them; 23, 14 and 5, with the 9s taken off, leave no fours).
   Options: 15, 19, 23, 25, 26.
   Trap: 15 (stopped-early: stopped because 16, 17 and 18 can be made); 19 (first-found-not-best: cannot be made, but 23 cannot either); 25 (missed-case: left out 9 and four coins of 4); 26 (missed-case: left out 9, 9, 4 and 4).
   Given: solver `coins`, `{"ask": "cannot-pay", "of": "largest", "any": true}`, givens none; number options.

## Mistakes
- missed-case: leaves out a line of the table: none of the largest coin, one kind alone, or two darts in one ring.
- double-count: counts 20 and 10 and then 10 and 20 as two ways, or an amount made in two ways twice.
- ignored-condition: uses more coins than the purse holds, more or fewer darts than were thrown, or a way that does not come out exactly.
- counted-items-not-values: counts the coins, the sacks or the darts, not the ways or what they are worth.
- greedy-coin: takes the largest coin first and never checks another way.
- first-found-not-best: takes the first way that pays, or the first price that cannot be paid.
- stopped-early: gives a part: the ways with one kind only, coins that do not yet reach the price, the gaps among small prices.

## Ways
- largest-coin-first: writes the largest coin as many times as it goes, then one time fewer, down to none, and asks each time whether the rest comes out. The topic's own way.
- make-a-table: a column for each kind and one for what is left; a line is a way, and a line that fails is struck out.
- list-in-order: writes the amounts or the totals from the smallest up, so that one made twice is seen.
- mark-off: crosses out in a row of prices all that can be paid, until as many in a row as the smallest coin are crossed.
- count-in-steps: counts what one kind makes, 9, 18, 27, and adds the other kind to each.
- try: pays the price once, puts one of the largest coins back and pays again.

## How to explain
Make a table with a column for each kind of coin. Start with the largest: how many times does it go into the price? Write that
line, and fill the rest with the smaller coins. Now take one large coin away and do it again, and again, until there are none.
Look at every line and ask two questions. Does it come out exactly? Are there so many coins in the purse? Cross out a line
that fails. The lines that stay are the ways. The order of the coins does not matter: the same coins given the other way round
are the same line. For the fewest coins, look which line is the shortest.

## Pictures
- `coins` draws a shelf with one good and its tag, or none, and one or two groups of money: a purse of at most 14 coins here,
  though the kind takes 20, a piggy bank of at most 12, a hand of at most 6; two to four kinds. A coin shows a whole number up to 999, a
  note up to 10000, so prices in thousands need notes: the words then say "notes". At most 6 notes go in a purse, 2 in a piggy bank or a hand. A tag has at most 6 characters and no unit.
- "Plenty of each" is a group with no holder that shows one coin of each kind; the words say that there are many.
- `target` draws one board of three or four `rings`, from the centre out, or of four to six `zones`, with no darts. Rings
  have scores of their own, no two alike.
- The solution draws the ways as groups with no holder, four at most, the first lines of the table; for darts up to three boards
  with their darts.
- Sacks, stamps, benches and boards have no scene: the words give the two sizes and the whole. Their solution writes the sizes on coins.
- Never drawn in the statement: a payment, a table begun, a list of totals. The words of the picture name how many coins of each kind there are, so
  no number of coins of a kind drawn is the key. About half of the tasks show a purse or a board; nothing is read off.

## Questions
- `ways-to-pay` (enumerate): in how many ways sizes make an amount exactly, as many of each as needed, the order not counted; members none; givens `{"coins": [5, 3], "amount": 45}`, two to four different sizes and the amount, each 1 to 10 000; a scene is refused; answers `{number}`; refused when there is no way. For plenty of coins in words, and for sacks, stamps and benches.
- `ways-to-pay` (coins): the same of the money drawn, or of a hidden purse. Members `price` or `good`, exactly one of them; `in`, a group; and `any`: left out, each piece at most once, so that the purse is the stock; `true`, as many as needed of every value shown; or a list of values, `[10]`, those there are plenty of, the others as many as the scene shows. Givens none; reads the coins and notes of the money and the tag; two ways are different when some value is used a different number of times, and equal pieces, a coin and a note of one value too, are never told apart; answers `{number}`. Refused: a "?" coin, a tag that is no whole number, a value of `any` that the money does not show. Not proved: a price with no way at all, or with more than 10 000. A price of 80, four coins of 20 and five of 10: 3. A price of 50, one coin of 10 and six of 5, `"any": [10]`: 4.
- `fewest-coins` (coins): the fewest coins that make a price exactly; members `price`, `good` or `buy`, `in`, `any`; each piece once when `any` is left out; answers `{number}`; a price they cannot make is not proved. The words say "from this purse".
- `impossible-price` (coins): which price of the options the money cannot pay exactly; members `in`, `any`; the options are whole numbers alone, 1 to 10 000; answers `{number}`; not proved where none or two cannot.
- `how-many-amounts` (coins): how many different amounts the money can pay exactly, one piece or more, each at most once. Member `in`; givens none; reads every coin and note of the money; answers `{number}`. Refused: a "?" coin, goods in the scene, more than 14 pieces. Coins of 1, 2, 5 and 10: 15; coins of 5, 5, 10 and 50: 9.
- `cannot-pay` (coins): the whole prices from 1 on that the money cannot pay exactly. Members `of`, "how-many" or "largest"; `in`; `any`, `true` or left out, never a list; and `up-to`, 1 to 1000, the last price looked at, which may be left out: then it is all the money together with each piece once, and with `any` there is no bound. Givens none; reads the coins and notes of the money; answers `{number}`. Refused: a "?" coin, goods in the scene; with `any` and no `up-to`, values that all stand in the times table of one number above 1, since then the prices never end. Not proved: no such price, or, with `up-to` left out, one above 10 000. Coins of 4 and 9 with `any`: "largest" 23, "how-many" 12.
- `ways-to-score` (target): in how many ways the darts score a total, every dart hitting the board, the order of the darts not counted. Member `board`, left out for one board; givens `{"darts": 3, "total": 10}`, darts 1 to 4, the total 1 to 10 000; reads the rings or zones and the bull's-eye; two ways are different when some score is hit a different number of times, two parts with one score being one; answers `{number}`. Refused: pegs, a dart drawn, a score asked. Not proved: no way at all. Zones 1 to 6, three darts, total 10: 6. Rings 20, 10 and 5, three darts, total 30: 2.
- `impossible-total` (target): which total of the options the darts cannot score; givens `{"darts": 3}`, 1 to 4; answers `{number}`; not proved where none or two cannot.
- That the order does not count, and that one kind alone will do, no solver tells: from difficulty 2 on the words say "It matters only how many coins of each kind", and always "one kind or both" or "need not use every size".

## Not allowed
- more than 12 ways in a key of `ways-to-pay` or `ways-to-score`, or more than four kinds of coin;
- the price of one, change, what several things cost: equal-groups'; two unknown numbers from two totals: legs-and-ears';
- how many numbers, orders or routes: enumeration's; "can be shared equally by": divisibility's;
- a real currency, its name, its sign or its real set of coins; pence; a unit after a price;
- a fewest-coins task from difficulty 3 on where the largest coin first is already best, or where the purse has enough of every coin: grade 3's;
- two kinds with plenty of both from difficulty 3 on in `ways-to-pay`: grade 3's;
- a purse where no kind runs out from difficulty 2 on, unless the rest does not always come out;
- the words "in any order" alone, which some read as "every order counts";
- two best ways told as if one were the only one; a dart that misses; darts at anything but a board;
- money worries: nobody is poor, owes or is turned away; a price "cannot be made" by the coins, never by a child.
