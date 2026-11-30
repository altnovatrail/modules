---
id: coins
title: Paying with coins
prerequisites: [compare-groups]
kinds: [coins, choices]
picture: 90
solver: coins
questions: [total, can-pay, fewest-coins, change, which-holder-most, which-holder-fewest]
read_off: []
answer: both
---

## Idea
Coins lie in a purse, a piggy bank or an open hand, and toys stand on a shop
shelf with price tags. A coin shows its number, and its worth is that number, not
one: the learner adds what the coins are worth, finds the change from a coin,
which purse holds the most money, which hand pays a price exactly, and the
fewest coins that pay a price. The olympiad step is seeing that fewer coins can
be more money, and that paying exactly with the fewest coins is a puzzle of its
own. Coins and prices go up to 20; the money is no real currency, only numbers.

## The learner can
- read a coin's number and add two or three coins, up to 10;
- add the coins of a purse, many of the same coin among them, up to 20;
- find the change when a coin of 10 or 20 pays a smaller price;
- compare groups of coins by their money, not by how many coins there are;
- find the hand whose coins make a price exactly;
- pay a price exactly with the fewest coins, the biggest coins first.

## Harder
- coins of 1 and 2 → coins of 1, 2 and 5 → coins of 1, 2, 5 and 10
- two or three coins → five or six coins, some alike → four purses to compare
- money up to 10 → up to 20
- add the coins → find the change → find the fewest coins for a price
- the fewest from the coins in a hand → the fewest from as many coins of each kind as needed
- more coins is more money → fewer coins is more money
- options that are numbers → options that are purses or hands

## Examples
1. Difficulty 1. "How much money is in the purse?"
   Picture: coins — a purse holding 2 coins of 5, 1 coin of 2 and 1 coin of 1.
   Answer: 13. Options: 4, 8, 11, 12, 13. Proved by `total`.
   Trap: 4 (counted-items-not-values: counted the coins); 8
   (missed-case: added 5, 2 and 1, one of each, and left out a coin of 5).
2. Difficulty 2. "You pay for the kite with the coin in your hand. How much do you get back?"
   Picture: coins — a shelf with one kite for 7; a hand holding 1 coin of 10.
   Answer: 3. Options: 3, 4, 7, 10, 17. Proved by `change`.
   Trap: 17 (wrong-operation: added the price and the coin); 7
   (number-from-text: gave the price).
3. Difficulty 3. "Which purse holds the most money?"
   Picture: coins — four purses: A with 6 coins of 1; B with 2 coins of 5 and 1
   coin of 2; C with 4 coins of 2; D with 1 coin of 10.
   Answer: B (12). Options: A, B, C, D, They all hold the same. Proved by
   `which-holder-most`.
   Trap: A (counted-items-not-values: chose the purse with the most coins); D
   (judged-by-look: chose the purse with the biggest coin).
4. Difficulty 4. "You pay for the book exactly, with coins from your hand. What is the smallest number of coins you can use?"
   Picture: coins — a shelf with one book for 8; a hand holding 1 coin of 5, 3
   coins of 2 and 2 coins of 1.
   Answer: 3 (5, 2 and 1). Options: 2, 3, 4, 5, 8. Proved by `fewest-coins`.
   Trap: 5 (first-found-not-best: 2, 2, 2, 1 and 1 pay too, but are not the
   fewest); 2 (ignored-condition: 5 and 2 come close, but make 7, not exactly 8).
5. Difficulty 5. "You have many coins of each kind shown. You pay for the book
   exactly. What is the smallest number of coins you can use?"
   Picture: coins — a shelf with one book for 9; a group with no holder: one
   coin of 1, one of 2, one of 5, to show the kinds.
   Answer: 3 (5, 2 and 2). Options: 2, 3, 4, 5, 9. Proved by `fewest-coins` with `any`.
   Trap: 2 (ignored-condition: two coins of 5 make 10, not exactly 9); 4
   (first-found-not-best: 5, 2, 1 and 1 pay, but are not the fewest).

## Mistakes
- counted-items-not-values: counts the coins instead of adding what they are worth.
- missed-case: leaves a coin out of the sum, such as one of two coins of 5.
- ignored-condition: pays more or less than the exact price.
- first-found-not-best: takes the first way to pay that works, not the one with the fewest coins.
- judged-by-look: picks the purse with the biggest coin, not the most money.
- wrong-operation: adds the price and the coin when the question asks what comes back.
- number-from-text: answers with the price or a coin the picture shows.

## Ways
- count-in-order: counts on from the biggest coin: "5, 10, 12, 13". Good for every total.
- mark-off: crosses out the coins already added, so none is added twice or missed. Good for five or six coins.
- try: tries the biggest coin that still fits, then the next, until the price is paid. The goal for the fewest coins.
- work-backwards: counts up from the price to the coin that pays it (from 7 to 10) to find the change. Good for change.

## How to explain
A coin with 5 on it is worth five little coins of 1: lay five buttons beside
it. Start with the biggest coin and count on, touching each coin once: "5, 10,
12, 13". For change, count up on your fingers from the price to the coin you
paid with. To pay with few coins, take the biggest coin that is not too much,
then the next one, and stop when the price is reached exactly.

## Pictures
- coins draws the statement picture: `groups` (1–4) of money, each a `holder`
  (none, purse, piggy, hand) with `items` of `{coin, count}` and a `label` (A, B)
  the statement names; and `goods` (1–6) on a shelf, each `{thing, price}` with
  the price as a plain number, such as "9". A hand holds at most 6 coins, a piggy
  bank 12, a purse 20. Use coins only (`coin`), no notes, and coins of 1, 2, 5,
  10 and 20. Use goods whose words are the module's English: a kite, a teddy
  bear, a book, a drum; not `toy.soccer-ball`, whose alt says "soccer ball".
- The coins are generic discs with a number; the money is never named: no dollar,
  euro, pound, cent or any other currency, and no price with a unit. The
  statement says "a coin of 5" and "costs 9".
- choices is added for which-hand tasks: the options are five small `coins`
  scenes, one hand each, and the statement asks which hand pays a price exactly.
- The picture shows only the money and the goods the question reads: a purse or
  a good the question does not need is never drawn.
- The 10% of tasks without a picture give every coin in words: "A purse holds
  two coins of 5, one coin of 2 and one coin of 1." The child draws the coins;
  the solution shows them.
- Never draw the total, the change or a tag with the answer.
- Read-off: the topic has no read-off question. The alt lists the coins one kind
  at a time, never their sum, so every question keeps its key step out of both
  the picture and the alt. A read-off question, where one comes, is at most a
  quarter of a topic's tasks.
- The solution picture draws the coins that pay, grouped as the solution adds
  them: the book's 8 as a hand with 5, 2 and 1; the change as the coins that come
  back.

## Questions
- `total` (coins): how much the money of a group, or of all groups, is worth; givens none; reads every coin of it.
- `can-pay` (coins): whether the money pays a price, a truth; with `exact`, whether some of its coins make the price exactly; givens none; reads the coins and the good's tag. A which-hand task asks it, with `exact`, of each option hand, and exactly one answers yes.
- `fewest-coins` (coins): the fewest coins that make a price exactly, from the coins themselves or, with `any`, from as many of each kind as needed; givens none; reads the coins and the tag.
- `change` (coins): what comes back when the money, or a coin the statement names, pays a price; givens none; reads the coins and the tag.
- `which-holder-most`, `which-holder-fewest` (coins): the group with the most or the least money, by its label; givens none; reads every group.
- Not asked until the coins solver has them: the number on a hidden coin from a total, and how much more one group holds than another. Their tasks wait.

## Not allowed
- money or a price above 20, or a coin other than 1, 2, 5, 10 and 20;
- notes, a real currency's name or design, or a unit after a price;
- money worries: nobody is poor, owes money, or cannot afford something they need;
- a task where two hands or two ways answer, unless the question asks for every one;
- change from a coin smaller than the price.
