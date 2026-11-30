---
id: coins
title: Paying with coins
prerequisites: [compare-groups]
kinds: [coins]
picture: 90
solver: coins
questions: [total, fewest-coins, change, which-holder-most, which-holder-fewest, difference, missing-coin]
read_off: []
answer: both
---

## Idea
Coins lie in a purse, a piggy bank or an open hand, and toys stand on a shop
shelf with price tags. A coin shows its number, and its worth is that number, not
one: the learner adds what the coins are worth, finds the change from a coin,
which purse holds the most money and how much more it holds than another, the
number on a coin that shows a question mark when the money is worth a total,
and the fewest coins that pay a price. The olympiad step is seeing that fewer
coins can be more money, that a total can be undone to find a coin, and that
paying exactly with the fewest coins is a puzzle of its own. Coins and prices go
up to 20; the money is no real currency, only numbers.

## The learner can
- read a coin's number and add two or three coins, up to 10;
- add the coins of a purse, many of the same coin among them, up to 20;
- find the change when a coin of 10 or 20 pays a smaller price;
- compare groups of coins by their money, not by how many coins there are;
- say how much more money one purse holds than another;
- find the number on a coin that shows a question mark, from what all the coins are worth;
- pay a price exactly with the fewest coins, the biggest coins first.

## Harder
- coins of 1 and 2 → coins of 1, 2 and 5 → coins of 1, 2, 5 and 10
- two or three coins → five or six coins, some alike → four purses to compare
- money up to 10 → up to 20
- add the coins → find the change → find a hidden coin from the total → find the fewest coins for a price
- which purse holds more → how much more it holds
- the fewest from the coins in a hand → the fewest from as many coins of each kind as needed
- more coins is more money → fewer coins is more money
- options that are numbers → options that are the labels of purses or hands

## Examples
1. Difficulty 1. "How much money is in the purse?"
   Picture: coins — a purse holding 2 coins of 5, 1 coin of 2 and 1 coin of 1.
   Answer: 13. Options: 4, 8, 11, 12, 13. Proved by `total`.
   Given: `{"ask": "total"}`, givens none; number options.
   Trap: 4 (counted-items-not-values: counted the coins); 8
   (missed-case: added 5, 2 and 1, one of each, and left out a coin of 5).
2. Difficulty 2. "You pay for the kite with the coin in your hand. How much do you get back?"
   Picture: coins — a shelf with one kite for 7; a hand holding 1 coin of 10.
   Answer: 3. Options: 3, 4, 7, 10, 17. Proved by `change`.
   Given: `{"ask": "change", "good": 0}`, givens none; number options.
   Trap: 17 (wrong-operation: added the price and the coin); 7
   (number-from-text: gave the price).
3. Difficulty 3. "Which purse holds the most money?"
   Picture: coins — four purses: A with 6 coins of 1; B with 2 coins of 5 and 1
   coin of 2; C with 4 coins of 2; D with 1 coin of 10.
   Answer: B (12). Options: A, B, C, D, They all hold the same. Proved by
   `which-holder-most`.
   Given: `{"ask": "which-holder-most"}`, givens none; text options "A", "B",
   "C", "D", "They all hold the same".
   Trap: A (counted-items-not-values: chose the purse with the most coins); D
   (judged-by-look: chose the purse with the biggest coin).
4. Difficulty 4. "The coins in the hand are worth 13 in all. What number is on
   the coin with a question mark?"
   Picture: coins — a hand holding 2 coins of 5, 1 coin of 1 and 1 coin that
   shows "?" instead of its number.
   Answer: 2 (13 take away 5, 5 and 1). Options: 2, 7, 10, 11, 13. Proved by
   `missing-coin`.
   Given: `{"ask": "missing-coin", "total": 13}`, givens none; number options.
   Trap: 7 (missed-case: took only one coin of 5 and the 1 from 13); 10
   (counted-items-not-values: took the three coins from 13 as if each were 1).
5. Difficulty 5. "You have many coins of each kind shown. You pay for the book
   exactly. What is the smallest number of coins you can use?"
   Picture: coins — a shelf with one book for 9; a group with no holder: one
   coin of 1, one of 2, one of 5, to show the kinds.
   Answer: 3 (5, 2 and 2). Options: 2, 3, 4, 5, 9. Proved by `fewest-coins` with `any`.
   Given: `{"ask": "fewest-coins", "good": 0, "any": true}`, givens none; number options.
   Trap: 2 (ignored-condition: two coins of 5 make 10, not exactly 9); 4
   (first-found-not-best: 5, 2, 1 and 1 pay, but are not the fewest).

## Mistakes
- counted-items-not-values: counts the coins instead of adding what they are worth.
- missed-case: leaves a coin out of the sum, such as one of two coins of 5.
- ignored-condition: pays more or less than the exact price.
- first-found-not-best: takes the first way to pay that works, not the one with the fewest coins.
- judged-by-look: picks the purse with the biggest coin, not the most money.
- wrong-operation: adds the price and the coin when the question asks what comes back, or adds the coins shown when the question asks for the one missing.
- number-from-text: answers with the price, the total or a coin the picture shows.
- off-by-one: counts the price itself when it counts up to the coin paid, so gets one too many back.

## Ways
- count-in-order: counts on from the biggest coin: "5, 10, 12, 13". Good for every total.
- mark-off: crosses out the coins already added, so none is added twice or missed. Good for five or six coins.
- try: tries the biggest coin that still fits, then the next, until the price is paid. The goal for the fewest coins.
- work-backwards: counts up from the price to the coin that pays it (from 7 to 10) to find the change, or from the coins shown up to the total to find a hidden coin. Good for change and for a hidden coin.

## How to explain
A coin with 5 on it is worth five little coins of 1: lay five buttons beside
it. Start with the biggest coin and count on, touching each coin once: "5, 10,
12, 13". For change, count up on your fingers from the price to the coin you
paid with. For a coin with a question mark, add the coins you can read, then
count up from there to the total. To pay with few coins, take the biggest coin
that is not too much, then the next one, and stop when the price is reached
exactly.

## Pictures
- coins draws the statement picture: `groups` (1–4) of money, each a `holder`
  (none, purse, piggy, hand) with `items` of `{coin, count}` and a `label` (A, B)
  the statement names; and `goods` (1–6) on a shelf, each `{thing, price}` with
  the price as a plain number, such as "9". A hand holds at most 6 coins, a piggy
  bank 12, a purse 20. Use coins only (`coin`), no notes, and coins of 1, 2, 5,
  10 and 20. Use goods whose words are the module's English: a kite, a teddy
  bear, a book, a drum.
- The coins are generic discs with a number; the money is never named: no dollar,
  euro, pound, cent or any other currency, and no price with a unit. The
  statement says "a coin of 5" and "costs 9".
- A coin of `missing-coin` is `{"coin": "?"}`: it shows a question mark, and
  the statement gives the total (`total`) or a good's tag (`good`) the money is
  worth. Exactly one item of the money the question reads shows "?" (an item of
  `count` 2 or more is several alike coins, each worth the answer), and its
  answer is a coin of 1, 2, 5, 10 or 20. Every other question refuses money
  with a "?" it has to read.
- No picture options: coins answers with a number or a group's label, never a
  letter, so a task never offers small pictures of hands or purses as options
  (`choices`); "which purse" gives the purses' labels as text options.
- The picture shows only the money and the goods the question reads: the solver
  reads every coin of the groups a question counts and the one good it names,
  and a purse or a good the question does not need is a fact it does not read,
  so the gate refuses the task. A question `in` one group, or about one good,
  is asked of a picture with no other group or good.
- The 10% of tasks without a picture give every coin in words: "A purse holds
  two coins of 5, one coin of 2 and one coin of 1." They keep the same hidden
  scene, which the solver reads; the child draws the coins, and the solution
  shows them.
- Never draw the total, the change or a tag with the answer.
- Read-off: the topic has no read-off question. The alt lists the coins one kind
  at a time, never their sum, so every question keeps its key step out of both
  the picture and the alt. A read-off question, where one comes, is at most a
  quarter of a topic's tasks.
- The solution picture draws the coins that pay, grouped as the solution adds
  them: the book's 9 as 5, 2 and 2; the change as the coins that come back; the
  hidden coin with its number.

## Questions
- `total` (coins): how much money a group, or all the groups, is worth; question members `{"in"?}`, a group's label or index, all groups when left out; givens none; reads every coin of it; no scene is refused; answers `{number}`, so number options.
- `fewest-coins` (coins): the fewest coins that make a price exactly; question members `{"price"}` or `{"good"}` (the good's label or index, its tag a whole number), never both, `"in"?`, and `"any": true` to take as many coins of each value shown as needed, each coin once when left out; givens none; reads the coins and the good's tag; no scene is refused; a price they cannot make has no answer and is refused; answers `{number}`, so number options.
- `change` (coins): what comes back when the money, or a coin the statement names, pays a price; question members `{"price"}` or `{"good"}`, never both, `"in"?`, and `"paid"?`, the coin the statement names, when the picture shows no money for it; givens none; reads the coins (none when `paid` is given) and the good's tag; no scene is refused; money less than the price has no answer and is refused; answers `{number}`, so number options.
- `which-holder-most`, `which-holder-fewest` (coins): the group with the most or the least money; question members none; givens none; reads every coin of every group and its label; no scene is refused, and so is a scene with fewer than two groups or a group with no label of its own; a tie has no answer and is refused; answers `{text}` of the label, so text options "A", "B", …, beside which "They all hold the same" stands as a wrong option.
- `difference` (coins): how much more money one group holds than the other; question members `{"a", "b"}`, two groups by label or index, not the same; it gives the size of the gap whichever is bigger, so the statement names the bigger group ("how much more in purse B than in purse A"); givens none; reads every coin of both groups; no scene is refused, and so is a "?" coin in either group; answers `{number}`, so number options.
- `missing-coin` (coins): the number on the coin that shows "?", when the money is worth a total; question members `{"total"}` or `{"good"}`, never both, and `"in"?`; givens none; reads every coin of the money, the "?" coin too, and the good's tag; no scene is refused, and so is one where the money shows no "?" or more than one item with "?"; a worth that is no whole number from 1 has no answer and is refused; answers `{number}`, so number options.

## Not allowed
- money or a price above 20, or a coin other than 1, 2, 5, 10 and 20, the hidden coin's answer too;
- notes, a real currency's name or design, or a unit after a price;
- money worries: nobody is poor, owes money, or cannot afford something they need;
- a task where two hands or two ways answer, unless the question asks for every one;
- change from a coin smaller than the price;
- "Which hand pays exactly?" with hands as picture options, and every yes-or-no question: no question of the coins solver answers them among five options.
