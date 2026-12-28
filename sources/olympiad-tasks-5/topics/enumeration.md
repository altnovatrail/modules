---
id: enumeration
title: How many ways
prerequisites: [digits, ordering]
kinds: [groups, coins, streets, map, branches]
picture: 35
solver: [enumerate, coins, streets]
questions: [how-many-picks, how-many-chosen, how-many-numbers, how-many-orders, how-many-routes, count-shortest, count-gathering, ways-to-pay, how-many-amounts]
read_off: []
answer: number
limits: {key: 10000, "asks:how-many-amounts": {most: 0, until: 1}, "asks:ways-to-pay": {most: 0, until: 1}, "asks:how-many-routes": {most: 0, from: 2}}
told:
  - {says: "(?:does not|never|cannot|must not) (?:start|begin) with (?:a )?0", until: 3}
  - {says: "order (?:does not|makes no)", until: 3}
---

## Idea
There are too many ways to write out, so the child counts places and choices. A robot has one of 4 heads and one of 5 bodies: each
head goes with each body, 4 × 5 = 20, and 3 hats more make 20 × 3 = 60. Choices of places are multiplied; only cases that shut
each other out are added. A place with a rule is filled first: a four-digit number from the cards 0, 1, 2, 3 and 4 begins in 4 ways, not
5, and then come 4, 3 and 2, so 96. The olympiad step has two sides. Where the order does not matter, the same choice has been counted
once for each order of it, so divide: three children out of 7 in a row are 7 × 6 × 5 = 210, but each three stand in 3 × 2 × 1 = 6 orders,
which leaves 35 teams. And where a rule says "at least one", count those without it and take them off all: of the two-digit numbers 90 − 8 × 9 = 18 have a 7.
A purse is counted by places too: of 2 coins of 10 and 3 of 1 take none, one or two, and none to three, 3 × 4 = 12, less
the empty hand: 11 amounts. Grade 4 halved the pairs, drew one branch of a tree and kept answers under a hundred; its table of coins comes
into this topic. Here nothing is listed whole and answers reach the thousands. Which number it is belongs to digits; how many figures
a drawing holds, to figure-counting; matches of all against all, to tournaments; the length of a way, to paths.

## The learner can
- multiply the choices of three to six places, the place with a rule first;
- see when the order matters and when it does not, and divide by the orders of the chosen ones;
- split into cases that shut each other out, and add them;
- count what is without the thing, and take it off the whole;
- tie things that stand together into one, or put the two that must be apart last;
- count shortest walks crossing by crossing, and multiply the walk to a place by the walk on from it;
- count the ways to pay from a table that starts with the largest coin, and the amounts of a purse by multiplying.

## Harder
- picks: one of each of four things (1) → four drawn boxes where two things never go together (2) → four drawn boxes with two or three such rules, and some ways break two of them (3)
- a choice: two for the same job out of 12 to 20, or first, second and third place (2) → three out of 6 to 10 with no order (3) → two of one kind and one or two of another (4)
- numbers: four different odd digits (2) → three or four different digits out of all ten, the 0 never first (3) → these, but even, or shared by 5 (4) → "at least one 7", or two rules at once (5)
- flags and codes: stripes all different (1) → stripes side by side differ, others may be alike (3), or the first and the last alike too (3)
- orders: 6 things in a row (2) → two side by side (3) → 6 or 7, two apart, or two together and one off the ends (4)
- a map: three stretches with two or three roads each, one of them perhaps a one-way road that leads back (1)
- a town: 6 by 5 crossings, through one stop (2) → past a closed street, or through a stop that lies on a street (3) → through a stop and past a closed street, through two stops, or past exactly one of two stops, two cases added (4)
- coins: how many amounts a purse pays, all sums different (2) → the ways to pay, three kinds from a purse that runs out (3) → two sums alike (4)
- the pool: 1 picks, 1 flag, 1 map (1); 1 picks, 1 choice, 1 numbers, 1 orders, 1 town, 1 amounts (2); 1 picks, 1 choice, 1 numbers, 1 flag, 1 orders, 1 town, 1 ways to pay (3); 1 choice, 1 numbers, 1 town, 1 amounts (4); 1 numbers or orders (5)
- Stories, one a task: robots from parts, a relay team, a bell code, signal flags, a photo of cousins, a lantern row, a playlist, a letter's way
  through a town, a bicycle lock, paints for a fence, two seeds from a tray, a toy bank, tickets of a museum, tiles on a door.

## Examples
1. **Difficulty 1.** "Emre builds a robot. He has 4 heads, 5 bodies, 3 hats and 2 badges. Every robot gets one of each, and all the parts are different. How many different robots can he build?"
   No picture and no scene. Solution picture: `branches`, growing down, one branch alone: a head, a body, a hat, a badge, and on the lines "× 4", "× 5", "× 3", "× 2".
   Answer: 120 (each head with each body 4 × 5 = 20; each of these with each hat 60; with each badge 120).
   Options: 14, 26, 40, 60, 120.
   Trap: 14 (choices-added: 4 + 5 + 3 + 2); 26 (choices-added: 4 × 5 and 3 × 2, then added); 40 (missed-case: leaves out the hats); 60 (missed-case: leaves out the badges).
   Given: solver `enumerate`, `{"ask": "how-many-picks"}`, givens `{"counts": [4, 5, 3, 2]}`; number options.
2. **Difficulty 2.** "Leila pays with coins from this purse. She may take one coin, several or all of them. How many different amounts can she pay exactly?"
   Picture: `coins`, one group "purse" with 2 coins of 20, 2 coins of 5 and 3 coins of 1. Solution picture: `coins`, three groups with no holder: 1, 1, 1; 5, 1, 1, 1; 5, 5, 1, 1, 1.
   Answer: 35 (none, one or two of 20: 3 ways; of 5: 3 ways; of 1: 4 ways; 3 × 3 × 4 = 36 different sums, but one of them is no coin at all).
   Options: 7, 10, 12, 35, 36.
   Trap: 7 (counted-items-not-values: the coins in the purse); 10 (choices-added: 3 + 3 + 4); 12 (missed-case: 2 × 2 × 3, forgets that a kind may be left out); 36 (ignored-condition: counts paying with no coin).
   Given: solver `coins`, `{"ask": "how-many-amounts"}`, givens none; number options.
3. **Difficulty 3.** "Eight children wait at a lake. The boat takes three of them at a time. In how many ways can the three for the first trip be chosen? The order in which they get in does not matter."
   No picture and no scene. Solution picture: `branches`, growing down, one branch with "× 8", "× 7" and "× 6" on its lines.
   Answer: 56 (8 × 7 × 6 = 336 when the order counts; the same three stand in 3 × 2 × 1 = 6 orders; 336 ÷ 6).
   Options: 21, 28, 56, 168, 336.
   Trap: 21 (choices-added: 8 + 7 + 6); 28 (missed-case: chooses two children only); 168 (order-counted: halves, as for two, though three have six orders); 336 (order-counted: counts each three once for every order).
   Given: solver `enumerate`, `{"ask": "how-many-chosen"}`, givens `{"count": 8, "size": 3}`; number options.
4. **Difficulty 4.** "Hana walks from A to B by one of the shortest ways and buys bread on her way. One street is closed. How many different ways can she choose from?"
   Picture: `streets`, `cols` 6, `rows` 5; places A at [0, 4] and B at [5, 0]; `food.bread` at [2, 3]; `closed` the street from [3, 2] to [4, 2]. Solution picture: the same town with one such walk as `route`.
   Answer: 42 (3 ways to the bread; from there 20 to B, 2 × 3 = 6 of them along the closed street, so 14; 3 × 14).
   Options: 17, 42, 54, 60, 96.
   Trap: 17 (choices-added: 3 + 14); 54 (missed-case: takes the closed ways off for one way to the bread, not for all three, 60 − 6); 60 (ignored-condition: forgets the closed street, 3 × 20); 96 (ignored-condition: every shortest way, with bread or without).
   Given: solver `streets`, `{"ask": "count-gathering", "from": "A", "to": "B", "count": 1}`, givens none; number options.
5. **Difficulty 5.** "Ravi looks at all the four-digit numbers. He writes down each one that has at least one digit 7. How many numbers does he write down?"
   No picture and no scene. Solution picture: `branches`, growing down, one branch of the numbers with no 7: "× 8", "× 9", "× 9", "× 9".
   Answer: 3168 (there are 9000 four-digit numbers; with no 7 the first digit has 8 choices and each other has 9, 8 × 9 × 9 × 9 = 5832; 9000 − 5832).
   Options: 2439, 3168, 3439, 3700, 5832.
   Trap: 2439 (leading-zero: lets the numbers with no 7 begin with 0, 9000 − 6561); 3439 (leading-zero: lets every number begin with 0, 10 000 − 6561); 3700 (double-count: 1000 + 900 + 900 + 900, a number with two 7s twice); 5832 (ignored-condition: the numbers with no 7).
   Given: solver `enumerate`, `{"ask": "how-many-numbers"}`, givens `{"places": 4, "keep": [{"has-digit": 7}]}`; number options.

## Mistakes
- choices-added: adds the choices of the places where each goes with each, or a way to a stop and the ways on.
- order-counted: counts the same team again for each order, or divides by 2 where three have six orders.
- pairs-not-halved: counts two for the same job from both sides, 9 × 8.
- leading-zero: lets a number begin with 0, or forgets it when taking off.
- missed-case: leaves out a place, a case, or the choice to take none.
- double-count: counts a way in two cases, or an amount made in two ways twice.
- ignored-condition: forgets the closed street, the stop, "different", "at least one", or how many coins there are.
- counted-items-not-values: counts the coins or the things, not the ways.

## Ways
- multiply-by-places: draws a box for each place, writes the choices in it, the box with a rule first, and multiplies. The topic's own way.
- grow-a-tree: draws one branch whole and writes how many are like it. Good for seeing why one multiplies.
- halve-the-pairs: counts two for one job in order, and halves; for three it divides by six.
- list-in-order: writes a small case out, two out of four, and checks the rule on it.
- largest-coin-first: takes the largest coin as often as it goes, then one time fewer, and fills the rest.
- make-a-table: a column for each kind of coin, or a number at each crossing of the town.

## How to explain
Draw a box for each thing that must be chosen. Write in each box how many choices there are, and begin with the box that has a
rule. Does every choice in this box go with every choice in the next? Then multiply. If not, make cases that have nothing in common, and
add them at the end. Now ask one more question: if I swap the ones I chose, is it a new way or the same one? If it is the same,
you have counted it once for each order, so divide by the number of orders. And when the rule says "at least one", it is
shorter to count those that have none.

## Pictures
- `coins`: one purse of at most 14 coins of two to four kinds, a hand of at most 6; a good with its price for `ways-to-pay`. The key is not what the coins are worth together, for a purse that pays every price up to its sum asks nothing.
- `streets`: 5 or 6 crossings across and 4 or 5 down, places A and B, one or two things for stops, at most two `closed` streets. The words say what a thing stands for: the library has no postbox, so an envelope marks one.
- `map`: 3 or 4 places in circles; two places are joined by one road at most, so each road beside it bends through a dot, `labels` false; at most 12 places with the dots.
- `groups`: two to four boxes of 2 to 4 different things for `how-many-picks`, for a group holds four at most; four boxes stand two in a row and are large, three stand in one row and are small on a phone. Or one group of up to four digit cards, `{"card": "6"}`: five cards or more are told in words.
- `branches` in the solution alone: one branch drawn for all like it, its number on the line as "× 8", at most 6 levels, 5 branches from a box, 31 boxes. A chain of four boxes or more grows down, for to the right its words are too small on a phone. A flag is a row of such boxes with a `color`.
- Never in the statement: a tree begun, numbers at crossings, a list of ways, a walk. About 9 of the 26 show a picture; numbers, choices, orders and flags stay in words. Read-off: none.

## Questions
- `how-many-picks` (enumerate): one thing of each group. Givens `counts`, two to six numbers from 1 to 100, with no scene; or a scene of `groups`, two to four, each thing once, with `never`, one to three pairs of things that no way takes together. Answers `{number}`. Refused: `never` with no scene. Four boxes of 3, 3, 2 and 3 things, one of the first box never with one of the second, and that one never with one of the third: 54 − 6 − 9 + 3 = 42.
- `how-many-chosen` (enumerate): the ways to choose `size` of `count`; givens `count` 2 to 100, `size` 1 to count, `ordered` true where the order tells ways apart; no scene; answers `{number}`. 3 of 7: 35, with `ordered` 210. In the place of `count` and `size`, a given `parts`, two or three groups each with a count and a size, each count 2 to 100, each size 1 to its count, `{"parts": [{"count": 6, "size": 2}, {"count": 4, "size": 1}]}`: the ways to choose from all of them, multiplied; answers `{number}`, here 15 × 4 = 60. Refused: `ordered` beside `parts`, a size above its count, more than 1 000 000 ways.
- `how-many-numbers` (enumerate): givens `digits`, two to ten cards, or a scene of one group of cards; `places` 2 to 6; `repeat` true when a digit may stand again; `keep`, one or two clues; with neither cards nor digits, every number of so many places; or `from`, `to`, one to three clues and `match`; with one clue `match` can be "none" alone, which counts the numbers that do not keep it: from 1000 to 9999, `different`, "none", so at least two digits alike, gives 4464. A 0 is never first. Shared by 5 is `{"leaves": {"by": 5, "left": 0}}`; `goes-into` 5 asks for the numbers that go into 5. Answers `{number}`. Refused: a clue that every number keeps, but for cards or `digits`: there it passes, so look yourself.
- The clue `neighbours` of `keep` (enumerate): `{"neighbours": "different"}`, no two digits side by side alike, up to six places, with and without cards. It counts flags and codes too, each colour a digit from 1 on, which the statement never says. `{"digits": [1, 2, 3, 4], "places": 3, "repeat": true, "keep": [{"neighbours": "different"}]}`: 4 × 3 × 3 = 36; beside the clue `{"place": "ones", "more": 0, "of": "hundreds"}`, first and last alike, 12. Refused of cards without `repeat`, whose digits are never alike.
- `how-many-orders` (enumerate): the orders of `things`, two to seven with up to six `rules` — `at`, `not-at`, `next-to`, `not-next-to`, `left-of`, `right-of` —, up to ten with none; no scene; answers `{number}`. Six things, two of them side by side: 240. Things that look alike would count as different, so the words say that all are different.
- `how-many-routes` (enumerate): the ways on a `map` from `from` to `to`, through `via` if given, no place twice; reads every place and road; answers `{number}`. Three stretches of three roads: 27.
- `count-shortest`, `count-gathering` (streets): the shortest walks from `from` to `to`, in a town that shows no things; or, with `count`, those that come to exactly so many of the things; answers `{number}`.
- `ways-to-pay`: from a purse or for a price (coins: `price` or `good`, `any` for coins there are plenty of), each coin at most once; or in words with plenty of each (enumerate: givens `coins`, `amount`). The order does not count. Answers `{number}`.
- `how-many-amounts` (coins): how many different amounts the money pays, one coin or more; members `in`; givens none; at most 14 coins, no goods; answers `{number}`.
- What no solver proves and the words must tell: whether the order matters, that all the things are different, that taking none is no way.

## Not allowed
- the words "combinations" and "permutations", a factorial or its sign, a formula with letters, a chance;
- grade 4's: matches of a group, orders of five things, three places with no rule, a thing that goes with one thing alone, an answer the child can list in a minute from difficulty 3 on;
- a count of numbers below 20: a handful that an equality or a test gives is digits' or divisibility's;
- which number is the largest or the smallest (digits); matches (tournaments); the fewest coins (largest-smallest); triangles and rectangles in a drawing (figure-counting);
- an answer above 10 000, more than two rules in one task, more than three cases to add;
- ways-to-pay with more than 20 ways, or a table with more than ten lines;
- two cards of one digit, a card 6 beside a card 9 in words;
- "a pair", "a couple" and "arrange" where it is not said whether the order counts;
- children chosen by sex or looks, or one who is never chosen: teams are chosen for a turn, and the others go next;
- a real lock, a real currency, or a guess at somebody's secret code.
