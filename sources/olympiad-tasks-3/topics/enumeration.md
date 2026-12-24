---
id: enumeration
title: How many ways
prerequisites: [digits, ordering]
kinds: [streets, groups, branches, coins]
picture: 40
solver: [enumerate, streets]
questions: [how-many-picks, how-many-numbers, how-many-orders, how-many-pairs-within, ways-to-pay, count-shortest, count-gathering]
read_off: []
answer: number
limits: {key: 36, "asks:how-many-pairs-within": {most: 0, from: 4}, "asks:ways-to-pay": {most: 0, until: 2}}
---

## Idea
How many different ways are there? The child fills three places one after another and draws a tree: a
branch for each choice of the first place, from each of them a branch for the second, then for the third,
and counts the ends. From the cards 1, 2 and 3 the first place has 3 choices, the second 2, the last 1, so
3 × 2 × 1 = 6 numbers. The olympiad step is what is forbidden. A branch that breaks the rule is cut off at
once: with the cards 0, 2 and 5 the 0 never comes first, so there are 2 × 2 × 1 = 4 numbers, not 6. Where a rule
cuts only some branches, the child counts all the ways and takes away the bad ones, each only once even if it
breaks two rules. Other tasks keep the same order in the list: pairs of friends, shortest walks through a set
crossing, orders of four things, ways to pay by the number of the biggest coins. Two places alone, one thing
from each of two groups and two-digit numbers, are left to grade 2. Which number is the largest belongs to the
topic of digits, the fewest coins to coins, and how long a route is to paths: this topic only counts ways.

## The learner can
- draw a tree of three levels and count its ends, or multiply the choices, 3 × 4 × 2, when no rule stands in the way;
- cut off a branch as soon as it breaks a rule: a 0 in front, a card already used, two things that never go together;
- fill first the place that has a rule: the hundreds of a number, the last digit of an even one;
- count all ways and take away the forbidden ones, a way that breaks two rules only once;
- tell "each two shake hands" from "each sends a card to each", up to nine friends;
- count shortest walks by writing at each crossing the number of ways that reach it, and join the two parts of a walk that must pass a crossing;
- list the ways to pay a small price by the number of the biggest coins.

## Harder
- picks: three groups with no rule (1) → a pair that never goes together (3) → two such pairs that share a thing (5)
- three-digit numbers: three or four cards with no 0 (1) → three cards with a 0 (2) → four cards with a 0 (3) → a digit may be used more than once (3) → a rule on the number, "more than 400", "even" (4)
- orders of four: one thing not at an end (2) → a rule about two things (3) → two rules that some orders break at once (4) → three rules (5)
- pairs: seven to nine friends, once in all (2) → five or six, once each way (3)
- walks: 3 by 2 or 3 by 3 blocks past a crossing (2) → 3 by 3 blocks with a closed street (3) → past a crossing with a closed street (4)
- paying: two coin numbers, or a price of 10 (3) → three coin numbers, a price up to 30 (4)
- the things drawn, or the town → all in words
- a pool: 1 picks, 1 numbers (1); 1 numbers, 1 orders, 1 pairs, 2 walks (2); 1 picks, 2 numbers, 1 walks, 1 paying (3); 1 numbers, 1 walks, 1 paying (4); 1 orders (5)

## Examples
1. **Difficulty 1.** "Ola dresses a snowman. She has three hats, four scarves and two brooms. The snowman gets one of each. In how many different ways can she dress it?"
   No picture: the counts are in the words, and with `counts` there is no scene. Solution picture: `branches`, growing to the right, the
   tree of one hat: four scarves, and two brooms from each; its boxes hold words, "hat 1", "red", "broom 1".
   Answer: 24 (3 × 4 × 2: a hat goes with 4 scarves, and each of the 12 pairs with 2 brooms).
   Options: 9, 12, 14, 18, 24.
   Trap: 9 (wrong-operation: 3 + 4 + 2); 12 (stopped-early: hats with scarves, and no brooms); 14
   (wrong-operation: added the 2 brooms to 12); 18 (missed-case: left out one scarf, 3 × 3 × 2).
   Given: solver `enumerate`, `{"ask": "how-many-picks"}`, givens `{"counts": [3, 4, 2]}`, no scene; number options.
2. **Difficulty 2.** "Kai left his football at a crossing. He goes from the tent to the house by a shortest way and picks up the ball. How many different ways can he choose?"
   Picture: `streets` — 4 crossings across and 3 down; the tent, A, at the bottom left; the house, B, at the top
   right; a football at the crossing one to the right of the tent and one up. Solution picture: `streets`, the same town
   with one of the walks as `route`.
   Answer: 6 (2 ways to the ball, 3 ways from the ball to the house, 2 × 3).
   Options: 3, 4, 5, 6, 10.
   Trap: 3 (stopped-early: only the ways from the ball to the house); 4 (missed-case: lost two of the
   walks); 5 (wrong-operation: 2 + 3); 10 (ignored-condition: all the shortest ways, past the ball or not).
   Given: solver `streets`, `{"ask": "count-gathering", "from": "A", "to": "B", "count": 1}`, givens none; number
   options.
3. **Difficulty 3.** "Lena stamps a three-digit number on each toy boat. She has four stamps: 0, 3, 5 and 8. In one number she uses no stamp twice. All the numbers are different. How many boats can she number?"
   No picture. Solution picture: `branches`, the tree that starts with 3: 0, 5 and 8 in the tens, and two
   stamps for the ones from each.
   Answer: 18 (3 stamps can stand first, then 3 are left with the 0, then 2: 3 × 3 × 2).
   Options: 6, 9, 18, 24, 48.
   Trap: 6 (missed-case: left out every number with a 0); 9 (stopped-early: the first two places only, 3 × 3);
   24 (leading-zero: let the 0 stand first, 4 × 3 × 2); 48 (ignored-condition: used one stamp more than once, 3 × 4 × 4).
   Given: solver `enumerate`, `{"ask": "how-many-numbers"}`, givens `{"digits": [0, 3, 5, 8], "places": 3}`, no
   scene; number options.
4. **Difficulty 4.** "Sami hangs four pictures in a row: a whale, an owl, a snail and a fox. The whale and the snail do not hang side by side. The owl does not hang first on the left. In how many different ways can he hang them?"
   No picture: `how-many-orders` reads no scene. Solution picture: `groups`, four groups with no holder, each with
   `rows` 1, so that the four stand side by side: the first two and the last two of the rows in the order of the list.
   Answer: 10 (24 rows in all; the whale and the snail are side by side in 12; of the 12 left, the owl is first
   in 2).
   Options: 6, 10, 12, 18, 24.
   Trap: 6 (double-count: took the 12 and the 6 rows with the owl first from 24, so the rows that break
   both rules went twice); 12 (half-checked: kept the rule of the whale and the snail alone); 18 (half-checked:
   kept the rule of the owl alone); 24 (ignored-condition: every order of four).
   Given: solver `enumerate`, `{"ask": "how-many-orders"}`, givens `{"things": ["whale", "owl", "snail", "fox"],
   "rules": [{"who": "whale", "is": "not-next-to", "of": "snail"}, {"who": "owl", "is": "not-at", "place":
   "left-end"}]}`, no scene; number options.
5. **Difficulty 5.** "Mina puts one thing from each box into a picnic basket. The banana never goes with the cheese. The cheese never goes with the milk. How many different baskets can she fill?"
   Picture: `groups` — three boxes: an apple, a pear, a banana and grapes; cheese, a biscuit (`food.cookie`) and a cupcake;
   milk and juice; each thing once. Solution picture: `branches`, the tree of the cheese: juice alone, then the apple, the pear
   and the grapes.
   Answer: 19 (with the cheese only the juice and 3 fruits go, 3 ways; with the biscuit or the cupcake, 2 × 4 × 2 =
   16).
   Options: 18, 19, 20, 22, 24.
   Trap: 18 (double-count: took the banana, cheese and milk away twice, 24 − 2 − 4); 20 (half-checked: kept only
   the rule of the cheese and the milk, 24 − 4); 22 (half-checked: kept only the rule of the banana and the cheese,
   24 − 2); 24 (ignored-condition: 4 × 3 × 2 with no rule).
   Given: solver `enumerate`, `{"ask": "how-many-picks"}`, givens `{"never": [["fruit.banana", "food.cheese"],
   ["food.cheese", "food.milk"]]}`; number options.

## Mistakes
- missed-case: leaves a branch out of the tree: one scarf, every number with a 0, a walk, a way with none of the biggest coins.
- double-count: counts one way twice, A with B and B with A, or takes a way that breaks two rules away twice.
- leading-zero: lets a number of three digits start with 0.
- wrong-operation: adds the choices of the places where each goes with each: 3 + 4 + 2 for 3 × 4 × 2.
- ignored-condition: forgets the rules, or the only one: a pair that never goes together, a card used once, a closed street, the ball to pick up.
- half-checked: keeps one of two rules and forgets the other.
- stopped-early: fills two places of three, or counts one part of the walk, or the tree of one first choice only.

## Ways
- grow-a-tree: draws a branch for each choice of the first place, then of the second and the third, crosses out what is forbidden at once and counts the ends. The goal for three places.
- list-in-order: keeps the first thing the same as long as it can, then changes it; for paying, starts with as many big coins as fit. Good for pairs and coins.
- mark-off: lists all the ways and crosses out those that break a rule, each only once. Good for orders with two rules.
- draw: joins the friends with lines, or writes at each crossing how many ways reach it, adding the two from before.
- act-it-out: moves toys or cards into the places. Good for a first try with orders.

## How to explain
Draw three empty places. Which thing can go first? Draw a branch for each. Stand on the first branch and ask what
can go second now. Draw those branches, and then the third ones. Before you draw a branch, look at the rule: if
the branch breaks it, do not draw it at all. A zero never opens a number. If all the first branches look the same,
you need to draw only one of them and take it as many times as there are first choices. If they look different, count each
branch by itself. When two rules forbid the same way, cross it out once, not twice.

## Pictures
- `streets` draws a town of 3 to 4 crossings each way, the start and the end as `places` A and B with a thing each,
  at most two `closed` streets, and for `count-gathering` one thing lying at a crossing, not at the start or the end, which every
  walk counted must pass. Walks are always shortest ones; no `oneway`, no `missing`, no `route`.
- `groups` draws the boxes of `how-many-picks`, two or three, each thing once, two to four in a box, all
  different objects, since colour is on balls and shapes alone; or one group with no holder and `rows` 1 of three or four
  digit cards, `{"card": "6"}`, for `how-many-numbers`.
- `branches` and `coins` stand in the solution alone: `branches` the tree, or the tree of one first choice where the
  whole has over 12 ends; `coins` the ways to pay, a group for each, at most four, the first of the list.
- Orders, pairs of friends and ways to pay have no scene: the solver reads the givens, and the words tell every
  thing and rule. The solution draws the ways, or some of them in the order of the list.
- The picture never shows a tree begun, lines between things, a walk, numbers at crossings or a list of ways.
- About four tasks in ten have a picture: the towns, some boxes, some cards. No question is read off.

## Questions
- `how-many-picks` (enumerate): the ways to take one thing from each of two or three groups; question members none;
  givens `{"counts": [3, 4, 2]}`, each 1 to 6, with no scene, or none with a scene of groups; reads every item, each with
  count 1 and in one group only; answers `{number}`, at most 36.
  With a scene of groups, drawn or hidden, the given `never` names the pairs that never go together: 1 to 3 pairs
  `[thing, thing]`, the two things of two different groups. A way that holds both things of a pair is not counted; the
  36 bounds the ways before that rule. Refused: `never` beside `counts` or with no scene, a thing no group holds, two things
  of one group, a pair named twice in either order, pairs that leave no way. Example 5: groups of 4, 3 and 2, two pairs, answers 19.
- `how-many-numbers` (enumerate): the different numbers the digit cards make, a 0 never first; question members none; givens
  `digits`, two to four different digits, with no scene, or no `digits` beside one group of cards; `places`, how many digits a
  number has, 2 or 3, 2 when it is left out; `repeat: true`, when a digit may stand more than once; `keep`, one or two tests
  every number passes: `{"more-than": n}` and `{"less-than": n}`, n 0 to 1000 and not itself included, `{"ends-in": 4}`,
  `{"has-digit": 4}`, `{"parity": "even"}` or `"odd"`; answers `{number}`. Each card stands once in a number unless `repeat`.
  Refused: 3 places from two cards without `repeat`. A test that every number passes is not refused: see that it rules some out.
  With `places` 3: digits 0, 2 and 5 make 4, with `repeat` 18; digits 0, 3, 5 and 8 make 18; digits 2, 4, 7 and 9 with `keep`
  `[{"more-than": 400}]` make 18; digits 1, 2 and 4 with `[{"parity": "even"}]` make 4.
- `how-many-orders` (enumerate): the orders of the things that keep every rule; question members none; givens `things`, two to four
  names, and `rules`, up to six, each `{"who", "is": "at" or "not-at", "place": "left-end", "right-end" or a place}` or `{"who",
  "is": "next-to", "not-next-to", "left-of" or "right-of", "of"}`; no scene; answers `{number}`.
- `how-many-pairs-within` (enumerate): the pairs a group makes, once in all or, with `eachWay: true`, once from each side;
  question members none; givens `{"count": 7}`, 2 to 12; no scene; answers `{number}`.
- `ways-to-pay` (enumerate): in how many ways coins make an amount exactly, as many of each as needed, the
  order of the coins not counted; question members none; givens `{"coins": [10, 5, 2], "amount": 20}`, `coins` two to four different
  whole numbers from 1 to 100, `amount` 1 to 200; no scene, a scene is refused; answers `{number}`; no way at all is refused. The
  example: 6 (10 + 10; 10 and 5 + 5; 10 and five 2s; four 5s; two 5s and five 2s; ten 2s).
- `count-shortest` (streets): how many shortest walks lead from `from` to `to`, never along a closed street; question members
  `from` and `to`, labels of places; givens none; reads the streets and the places; answers `{number}`.
- `count-gathering` (streets): how many of the shortest walks gather exactly `count` things; question members `from`, `to` and
  `count`, 1 here; givens none; reads the things too; answers `{number}`.

## Not allowed
- an answer above 36, or a tree of more than three places but for the orders of four things;
- two groups with one thing from each, or two-digit numbers with no rule: the step of grade 2;
- the largest or the smallest number, the fewest coins, the length of a way: other topics ask them;
- a statement that can be read two ways: it says "each card once", or "a digit may be used more than once" or "as often as you like", never "twice" where there are three places; "side by side" and which end is first;
- two things that look alike counted as different, two cards of one digit, or in words a card 6 or 9, which upside down is the other;
- the word "order" where order does not count; a payment never counts 5 + 2 and 2 + 5 as two;
- a town of more than 3 by 3 blocks, two things to pick up, a one-way street, a walk that is not shortest;
- `ways-to-pay` with more than 12 ways or before difficulty 3, and more than nine friends in pairs;
- a rule about children who do not like or avoid each other: the rules are about toys, books, food and cards;
- food called good or bad.
