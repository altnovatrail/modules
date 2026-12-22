---
id: coins
title: Prices, coins and points
prerequisites: [digits, equal-groups]
kinds: [coins, target]
picture: 70
solver: [coins, target]
questions: [total, change, fewest-coins, missing-coin, difference, which-holder-most, which-holder-fewest, score, impossible-total]
read_off: []
answer: both
limits: {boards: 3, darts: 5, asks:fewest-coins: {most: 0, until: 2}, asks:impossible-total: {most: 0, until: 3}}
---

## Idea
Coins lie in a purse, a piggy bank or a hand; toys stand on a shelf with price tags; darts stick in
the rings of a board. A coin is worth the number on it, and a dart scores the number of its ring.
The learner adds coins and points up to 100, finds the change from a coin of 50 or 20, says which
purse or board holds the most, how much more one holds than another, the number on a hidden coin,
the fewest coins that pay a price exactly, and which score some darts cannot make. The olympiad
steps are three. Fewer coins can be more money, and a pile of small coins can be less. Change is
counted up from the price to the coin paid. A total that darts cannot make is found by trying the
scores they can, two darts allowed in one ring. The money is no real currency: only numbers.

## The learner can
- read a coin's number and add coins of 1, 2, 5, 10, 20 and 50, the biggest first, up to 100;
- count on in tens and fives over many coins of one kind: 20, 40, 60, 65;
- find the change by counting up from the price to the coin paid, or by taking away across a ten;
- compare purses by their money, not by how many coins or how big a coin they hold;
- say how much more money one purse holds than another;
- find the number on a coin with a question mark from what all the coins are worth;
- pay a price exactly with the fewest coins, the biggest coin that fits first;
- add the points of darts in rings, and find which total some darts cannot score.

## Harder
- coins of 1, 2, 5 and 10 → coins of 20 and 50 too
- money up to 20 → up to 50 → up to 100, adding across tens
- add the coins → the change → a hidden coin from the total → the fewest coins for a price (from
  difficulty 3)
- which purse holds the most → how much more → where the purse with fewer coins holds more
- the fewest from the coins in a hand → from as many coins of each kind as needed
- the score of one board → which of two or three boards scores more → which total three darts
  cannot make (difficulty 4 and 5)
- options that are numbers → options that are the labels of purses or boards

## Examples
1. **Difficulty 1.** "How much money is in the purse?"
   Picture: `coins` — a purse holding 2 coins of 20, 1 coin of 5 and 3 coins of 2.
   Answer: 51. Options: 51, 6, 31, 47, 53.
   Trap: 6 (counted-items-not-values: counted the coins); 31 (missed-case: took only one coin of
   20).
   Given: solver `coins`, `{"ask": "total"}`, givens none; number options.
2. **Difficulty 2.** "Ama throws four darts at the board. How many points does she score?"
   Picture: `target` — one board of three rings from the centre out, 10, 5 and 2; darts in the
   10, twice in the 5, and in the 2.
   Answer: 22. Options: 22, 4, 17, 20, 27.
   Trap: 4 (counted-items-not-values: counted the darts); 17 (missed-case: counted the 5 once,
   though two darts hit it).
   Given: solver `target`, `{"ask": "score"}`, givens none; number options.
3. **Difficulty 3.** "A drum costs 36. Ravi pays with a coin of 50. How much does he get back?"
   Picture: none: the statement gives every fact; hidden scene `coins`, a shelf with one drum for
   36 and a hand holding 1 coin of 50.
   Answer: 14. Options: 14, 26, 86, 16, 36.
   Trap: 86 (wrong-operation: added the price and the coin); 26 (smaller-from-larger: took 0
   from 6 instead of 6 from 10).
   Given: solver `coins`, `{"ask": "change", "good": 0}`, givens none; number options. Solution
   picture: `coins`, a hand with the change, 1 coin of 10 and 2 coins of 2.
4. **Difficulty 4.** "Four friends empty their piggy banks. Which piggy bank holds the most money?"
   Picture: `coins` — four piggy banks: A with 9 coins of 5; B with 3 coins of 20 and 1 coin of 5;
   C with 1 coin of 50 and 1 coin of 10; D with 4 coins of 10 and 5 coins of 2.
   Answer: B (65). Options: A, B, C, D, They all hold the same.
   Trap: A (counted-items-not-values: chose the piggy bank with the most coins); C (judged-by-look:
   chose the piggy bank with the biggest coin).
   Given: solver `coins`, `{"ask": "which-holder-most"}`, givens none; text options "A", "B", "C",
   "D", "They all hold the same".
5. **Difficulty 5.** "Zoe throws three darts. Each dart hits the board. Which total can she not
   score?"
   Picture: `target` — one board of three rings from the centre out, 10, 5 and 1, with no darts.
   Answer: 17. Options: 17, 12, 16, 21, 25.
   Trap: 12 (ignored-condition: forgot that two darts may hit one ring, 10, 1 and 1); 21
   (ignored-condition: forgot that two darts may hit the 10).
   Given: solver `target`, `{"ask": "impossible-total"}`, givens `{"darts": 3}`; number options.
   Solution picture: three boards side by side, labelled A to C, with the darts of 12, 16 and 21.

## Mistakes
- counted-items-not-values: counts the coins or the darts instead of adding what each is worth.
- missed-case: leaves a coin or a dart out of the sum, such as one of two coins of 20 or a second dart in a ring.
- wrong-operation: adds the price and the coin when the question asks what comes back, or adds the coins shown when the question asks for the one hidden.
- smaller-from-larger: takes the smaller digit from the larger in each place, so 50 take away 36 gives 26.
- number-from-text: answers with the price, the total, the coin paid or a score the picture shows.
- judged-by-look: picks the purse or the board with the biggest coin or the darts nearest the centre, not the most money or points.
- ignored-condition: pays more or less than the exact price, or forgets that two darts may hit one ring.
- first-found-not-best: takes the first way to pay that works, not the one with the fewest coins.
- off-by-one: counts the price itself when it counts up to the coin paid, so gets one too many back.

## Ways
- count-in-order: adds the coins from the biggest down, counting on: "20, 40, 45, 47, 49, 51". Good for every total.
- count-in-steps: counts on in tens or fives over coins of one kind: 10, 20, 30, 40. Good for many coins alike.
- mark-off: crosses out each coin or dart once it is added, so none is added twice or missed. Good for six coins or more.
- work-backwards: counts up from the price to the coin paid, to the next ten first: 36, 40, 50. The goal for change, and for a hidden coin from the total.
- try: tries the biggest coin that still fits, then the next, until the price is paid exactly. The goal for the fewest coins.
- list-in-order: lists the scores three darts can make, the first dart's ring fixed first, two darts in one ring too. The goal for a total that cannot be scored.

## How to explain
A coin of 20 is worth twenty coins of 1. Start with the biggest coin and count on, touching each
coin once: 20, 40, 45, 47, 49, 51. Many coins can be little money, and one coin can be a lot.
For change, count up from the price to the coin you paid with: from 36 to 40 is 4, from 40 to 50 is
10, so 14 comes back. For a coin with a question mark, add the coins you can read, then count up
from there to the total.
To pay with few coins, take the biggest coin that is not too much, then the next, and stop when the
price is reached exactly.
For darts, each dart scores its ring. Two or three darts may land in the same ring. To find a total
that cannot be made, list every way in order and tick the totals you find.

## Pictures
- `coins` draws the statement picture: one to four `groups` of money, each a `holder` (none, purse,
  piggy, hand) with `items` of `{coin, count}` and a `label` A to D where the statement names it,
  and up to four `goods` on a shelf, each one `thing` with a `price` tag, a plain whole number up to
  100. A hand holds at most 6 coins, a piggy bank 12, a purse 20. Coins only, of 1, 2, 5, 10, 20 and
  50; no notes; one copy of each good. Goods are toys and things a child knows: a kite, a drum, a
  teddy bear, a ball, a book.
- The coins are discs with a number; the money is never named: no pound, penny, euro, dollar or
  cent, no unit after a price. The statement says "a coin of 20" and "costs 36".
- `missing-coin` draws one item `{"coin": "?"}`, and the statement gives the total or a good's tag;
  its answer is a coin of 1, 2, 5, 10, 20 or 50. No other question reads money with a "?".
- `target` draws one to three boards side by side: a board of three or four `rings` from the centre
  out, or of four to six `zones`, each a score up to 50, and the darts as `hits` (at most five on a
  board), each the ring or zone it hits. Several boards carry a `label` each, a child's name or a
  letter. `impossible-total` draws a board with no darts; its options are five totals, one that
  the darts cannot score.
- The picture shows only what the question reads: every coin of the groups a question counts and
  the one good it names; every board a score question adds. A purse or a good the question does
  not need is left out.
- Read-off: the topic has no read-off question. The alt lists the coins one kind at a time and the
  darts ring by ring, never their sum, so every question keeps its key step out of the picture and
  the alt.
- About three tasks in ten have no picture: coins, a price or darts told in words ("A purse holds
  two coins of 20 …"). They keep the same hidden scene, which the solver reads; the solution draws
  it.
- The solution picture draws the coins that pay, grouped as the solution adds them; the change as
  the coins that come back; the hidden coin with its number; boards with the darts of each total
  tried.

## Questions
- `total` (coins): how much money a group, or all the groups, is worth; question members `{"in"?}`,
  a group's label or index, all groups when left out; givens none; reads every coin of it; answers
  `{number}`, so number options.
- `change` (coins): what comes back when the money, or a coin the statement names, pays a price;
  question members `{"price"}` or `{"good"}` (the good's label or index), never both, `"in"?`, and
  `"paid"?`, the coin the statement names when the picture shows no money for it; givens none;
  reads the coins (none when `paid` is given) and the good's tag; answers `{number}`. Money less than
  the price is refused.
- `fewest-coins` (coins): the fewest coins that make a price exactly; question members `{"price"}`
  or `{"good"}`, never both, `"in"?`, and `"any": true` to take as many coins of each value shown as
  needed, each coin once when left out; givens none; reads the coins and the good's tag; answers
  `{number}`. A price they cannot make is refused.
- `missing-coin` (coins): the number on the coin that shows "?", when the money is worth a total;
  question members `{"total"}` or `{"good"}`, never both, and `"in"?`; givens none; reads every coin
  of the money, the "?" coin too, and the good's tag; answers `{number}`. Refused: no "?" or more than
  one item with "?", a worth that is no whole number from 1.
- `difference` (coins): how much more money group `a` holds than group `b`; question members
  `{"a", "b"}`, two groups by label or index; the statement names the bigger group first; givens
  none; reads every coin of both groups; answers `{number}`. A "?" coin in either group is refused.
- `which-holder-most`, `which-holder-fewest` (coins): the group with the most or the least money;
  question members none; givens none; reads every coin of every group and its label; answers
  `{text}` of the label, so text options "A", "B", …, beside which "They all hold the same" stands
  as a wrong option. Refused: fewer than two groups, a group with no label of its own, a tie.
- `score` (target): what the darts of a board score; question members `{"board"?}`, its index or
  label, left out when the scene has one board; givens none; reads the board's rings or zones and
  its darts; answers `{number}`. Refused: a board with no darts, a board that shows its total, a
  dart in a ring whose score is "?".
- `which-holder-most`, `which-holder-fewest` (target): the board whose darts score the most or the
  fewest; question members none; givens none; reads every board; answers `{text}` of its label.
  Refused: fewer than two boards, a board with no label of its own, a tie.
- `impossible-total` (target): which of the totals the options offer the darts the statement names
  cannot score all together, every dart hitting the board; question members `{"board"?}`; givens
  `{"darts": 3}`, 1 to 4; reads the board's rings or zones; answers `{number}`, the one option no way
  of landing makes. Refused: a board with darts drawn, no option or two that cannot be scored.
- Every question reads a scene: a task with no scene is refused, and a task told in words keeps a
  hidden scene.

## Not allowed
- money, a price, a score or a total above 100, or a coin other than 1, 2, 5, 10, 20 and 50, the hidden coin's answer too;
- notes, a real currency's name or design, pence or cents, or a unit after a price;
- money worries: nobody is poor, owes money, loses money or cannot afford something they need;
- two copies of a good under one tag, or a price that is not a whole number;
- change from a coin smaller than the price;
- more than three boards, or more than five darts on a board;
- `fewest-coins` before difficulty 3, `impossible-total` before difficulty 4;
- yes-or-no questions, such as "Can she pay?": no question of the topic answers them among five options;
- darts thrown at anything but a board.
