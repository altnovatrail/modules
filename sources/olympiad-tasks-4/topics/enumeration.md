---
id: enumeration
title: How many ways
prerequisites: [digits, ordering]
kinds: [tournament, streets, map, groups, branches]
picture: 50
solver: [tournament, enumerate, streets]
questions: [games, games-left, group-from-pairs, how-many-pairs-within, how-many-numbers, how-many-orders, how-many-picks, how-many-routes, count-shortest, count-gathering, count-readings]
read_off: []
answer: number
limits: {key: 100, "asks:how-many-picks": {most: 0, from: 4}, "asks:games": {most: 0, from: 3}, "asks:games-left": {most: 0, until: 2}, "asks:group-from-pairs": {most: 0, until: 2}}
told:
  - {says: "(?:does not|never|cannot|must not) (?:start|begin) with (?:a )?0", until: 2}
---

## Idea
How many ways are there, when a list is too long to write out? The child counts by a plan. Five teams each play
every other: each team has 4 matches, 5 × 4 = 20, but a match of two teams was counted from both sides, so there are
20 ÷ 2 = 10. Four places are filled one after another: from the cards 1, 2, 3 and 4 come 4 × 3 × 2 × 1 = 24
numbers. The olympiad step is the place with a rule, which is filled first. With 0, 2, 5 and 7 an even number ends in 0
or in 2: after the 0 come 3 × 2 × 1 = 6 numbers, after the 2 only 2 × 2 × 1 = 4, since the 0 cannot stand first, 10 in
all. Two things that stand side by side are tied into one: five books with two of them together are four things in a row,
24 orders, and the tied two can change places, 48. Ways through a town are added crossing by crossing, and those past a
puddle are taken off: 35 − 3 × 6 = 17. Grade 3 drew the tree of three places, orders of four and a town of
nine blocks; here a tree is too big to draw whole, so equal branches are drawn once and multiplied. Which number is
the largest is digits'; how long a way is, paths'; in how many ways a sum is paid or scored, coins'.

## The learner can
- count the matches of up to eleven players, once each or twice, by halving or by 4 + 3 + 2 + 1;
- see in a half-filled table which matches are still to be played, each standing in two cells;
- go back from the matches to the teams;
- fill four places by multiplying the choices, the place with a rule first, and split into two or three cases where the rule asks it;
- count the orders of five things: one in a place told, two side by side, two apart;
- count shortest walks by writing at each crossing the sum of the two before it, past a place, round a place, or through two;
- multiply the ways of one part by those of the next, and take away the ways that a rule forbids, each once.

## Harder
- matches: five or six teams, the table empty (1) → ten or eleven players in words, or seven to nine who meet twice (2) → a table with some results, how many are left (3) → the matches are told, how many teams (3)
- numbers: four places from two digits that may stand again (2) → four cards, one of them 0 (2) → four cards, even, with a 0 (3) → four of five cards, or two rules at once (4) → all digits allowed, their sum told (4)
- orders: five things, one in the middle or first (2) → five, two side by side, or one kept off both ends (3) → five, two apart, or two side by side and a third first (4) → five, two side by side and a third kept off the ends (5)
- picks: a thing that goes with only one thing of another box (2) → two rules, and some ways break both (3)
- a map: two or three roads, then three or four (1) → a third stretch, or a short cut that leaves the middle place out (2) → one-way roads and two ways round (4)
- numbers read down a triangle of digits (1) → a diamond of five rows (2) → of seven rows (3)
- a town: 4 by 3 blocks (2) → past one thing (3) → round a puddle (3) → 4 by 3 blocks round a puddle, or past two things (4)
- the pool: 1 games, 1 map, 1 triangle (1); 1 pairs, 2 numbers, 1 orders, 1 picks, 1 town (2); 1 games left, 1 teams from matches, 1 numbers, 1 orders, 1 picks, 1 diamond, 1 town (3); 1 numbers, 1 orders, 1 town, 1 map (4); 1 orders (5)
- Stories, one a task: a chess afternoon, robots that wave, a rope bridge, a rowing cup, a bell tower, house numbers, a lantern
  row, a parade of floats, a scooter ride, a postman's round, magnets on a fridge, a story made of cards, a bus with stops, a code of beads.

## Examples
1. **Difficulty 1.** "The table shows the teams of a football day. Each team plays every other team once. No match has been played yet. How many matches will there be?"
   Picture: `tournament` — `rule` "3-1-0", `show` "results", `playing` true, `teams` Owls, Foxes, Seals, Hares and Wolves, every one of the 5 × 5 `cells` null, no `points`. Solution picture: the same table with every match filled in, each in two cells.
   Answer: 10 (5 × 4 = 20 counts every match from both sides; 20 ÷ 2 = 10).
   Options: 6, 10, 15, 20, 25.
   Trap: 6 (missed-case: left one team out, 3 + 2 + 1); 15 (with-itself: 5 + 4 + 3 + 2 + 1, each team against itself too); 20 (double-count: each match from both sides); 25 (with-itself: every cell of the table, 5 × 5).
   Given: solver `tournament`, `{"ask": "games"}`, givens none; number options.
2. **Difficulty 2.** "Zofia makes a scene for her puppet theatre. She takes one thing from each box. The whale goes only with the island, but the other animals go with any place. How many different scenes can she make?"
   Picture: `groups` — three groups with `holder` "box": a whale, a fox, a bear and an owl in 2 `rows`; an island, a mountain, a castle and a tent in 2 `rows`; a sun and a moon in 1. Solution picture: `branches`, the tree of the whale: the island alone, and from it the sun and the moon.
   Answer: 26 (3 × 4 × 2 = 24 scenes with another animal, and 1 × 1 × 2 = 2 with the whale).
   Options: 10, 24, 26, 30, 32.
   Trap: 10 (wrong-operation: 4 + 4 + 2); 24 (stopped-early: only the scenes with no whale); 30 (missed-case: took the whale away from one of the other places, not from all three); 32 (ignored-condition: forgot the rule of the whale, 4 × 4 × 2).
   Given: solver `enumerate`, `{"ask": "how-many-picks"}`, givens `{"never": [["animal.whale", "place.mountain"], ["animal.whale", "place.castle"], ["animal.whale", "place.tent"]]}`; number options.
3. **Difficulty 3.** "Ravi has four cards: 0, 3, 4 and 8. He lays all four side by side to make a four-digit number. The number must be even. How many different numbers can he make?"
   No picture: the cards are in the words, and with `digits` there is no scene. Solution picture: `branches`, growing to the right, the tree of the numbers that end in 4: 3 or 8 first, then two cards.
   Answer: 14 (ending in 0: 3 × 2 × 1 = 6; ending in 4: 2 × 2 × 1 = 4, for the 0 is not first; ending in 8: 4 more).
   Options: 6, 10, 14, 18, 24.
   Trap: 6 (stopped-early: only the numbers that end in 0); 10 (missed-case: left out the numbers that end in 8); 18 (leading-zero: lets the 0 stand first before a 4 or an 8 at the end, 6 + 6 + 6); 24 (ignored-condition: every order of the four cards).
   Given: solver `enumerate`, `{"ask": "how-many-numbers"}`, givens `{"digits": [0, 3, 4, 8], "places": 4, "keep": [{"parity": "even"}]}`, no scene; number options.
4. **Difficulty 4.** "Mila walks from the house to the tree and takes one of the shortest ways. A big puddle covers one crossing. She never walks through it. How many different ways can she choose from?"
   Picture: `streets` — `cols` 5, `rows` 4; the house, A, at [0, 3]; the tree, B, at [4, 0]; `nature.drop` at [2, 2]. Solution picture: the same town with one walk round the puddle as `route`.
   Answer: 17 (35 shortest ways in all; 3 lead to the puddle and 6 on from it, 3 × 6 = 18; 35 − 18).
   Options: 17, 18, 23, 26, 35.
   Trap: 18 (stopped-early: the ways through the puddle, which are to be taken off); 23 (missed-case: took off only the ways that come to the puddle from the left, 2 × 6); 26 (wrong-operation: took off 3 + 6); 35 (ignored-condition: forgot the puddle).
   Given: solver `streets`, `{"ask": "count-gathering", "from": "A", "to": "B", "count": 0}`, givens none; number options.
5. **Difficulty 5.** "Omar puts five books in a row: an atlas, a cookbook, a puzzle book and two comics. The two comics are different, and they stand side by side. The atlas stands at neither end. In how many different orders can the books stand?"
   No picture: `how-many-orders` reads no scene. Solution picture: `branches`, growing to the right from a box "books", the first three places, the comics tied into one, with the atlas second: "comics", "atlas", then "cookbook" or "puzzles", and so on.
   Answer: 24 (tie the comics into one: four things; the atlas has 2 places, the others 3 × 2 × 1, and the comics can change places, 2 × 6 × 2).
   Options: 12, 24, 36, 48, 72.
   Trap: 12 (missed-case: took the two comics in one order only); 36 (missed-case: kept the atlas off one end and not off the other); 48 (ignored-condition: forgot the atlas); 72 (ignored-condition: forgot that the comics stand together).
   Given: solver `enumerate`, `{"ask": "how-many-orders"}`, givens `{"things": ["atlas", "comic 1", "comic 2", "cookbook", "puzzle book"], "rules": [{"who": "comic 1", "is": "next-to", "of": "comic 2"}, {"who": "atlas", "is": "not-at", "place": "left-end"}, {"who": "atlas", "is": "not-at", "place": "right-end"}]}`, no scene; number options.

## Mistakes
- missed-case: leaves out a team, a way, a case of the last digit, or the same two things the other way round.
- double-count: counts a match from both sides, or a way that breaks two rules away twice.
- with-itself: lets a team play itself: 5 × 5, not 5 × 4.
- leading-zero: lets a number of four digits start with 0.
- wrong-operation: adds the choices where each goes with each, or adds the ways to a crossing and on from it.
- ignored-condition: forgets a rule: the even number, the closed street, the puddle, the two that stand together.
- stopped-early: gives one case or one part alone: the numbers that end in 0, the ways to be taken off, the walks to the first stop.

## Ways
- grow-a-tree: draws one branch of the first place whole; if the others look the same, takes it as many times. The goal for four places.
- halve-the-pairs: lets each team meet every other, counts all and halves. The goal for matches; going back, it looks for two numbers in a row whose product is twice the matches.
- draw: draws places as empty boxes, ties two things into one, or writes at each crossing how many ways reach it.
- list-in-order: keeps the first thing as long as it can, then changes it. Good for digits with a sum and for a small case first.
- mark-off: counts all the ways and crosses out those a rule forbids, each only once.
- act-it-out: moves cards or toys into the places. Good for two that stand together.

## How to explain
Draw one empty box for each place. Which box has a rule? Fill that one first, and ask how many things may stand there.
Then go on to the next box with what is left. If each choice has as many choices after it, multiply; if not, make two cases
and add them. Two that must stand together? Tie them with a ribbon and move them as one, and at the end turn them round.
When everybody meets everybody, count for one, then for all, and halve, because each meeting was counted by both. In a town, write a
number at each crossing: how many ways lead here? It is the sum of the crossings you can come from.

## Pictures
- `tournament` draws a round-robin table of 3 to 6 teams, the kind's most; more players stay in words. `show` is
  "results", a label has at most 6 characters, in Russian too. `playing` is always true: then the picture's words say that each team
  plays each other team once and that an empty cell is a match not played yet; without it they say "played". For `games` every cell is empty, since a result shown would be a fact not
  read; for `games-left` some matches are filled in, both cells of each; `playing` refuses `points`, `goals`, a "?" and a match filled in one cell alone.
- `streets` draws a town of 4 or 5 crossings across and 4 down, the start and the end as `places` A and B with a thing each, at
  most two `closed` streets, and one or two things at crossings, for a stop or a puddle, `nature.drop`. In style
  `letters` it draws rows of digits, a triangle or a diamond, at most 7 rows; digits, not letters, so that the Russian text
  reads them too; the picture's words still call them letters, so the statement says what they are.
- `map` draws 3 or 4 named places as circles and the roads between them. Two places are joined by one road at
  most, so each road beside it bends through a place of its own with `look` "dot"; `labels` false leaves the dots without names, while a circle keeps its own. At most 12 places with the dots.
- `groups` draws the boxes of `how-many-picks`, two to four different things in each, each group a "box" with `rows` 2 for four things and 1 for two or three, so that the things are large on a phone; or one group with `rows` 1 of two to four digit
  cards, `{"card": "6"}`, for `how-many-numbers`, whose givens then hold no `digits`; a group holds at most 4 kinds of thing, so five cards stay in words.
- `branches` stands in the solution alone: one branch of the tree, at most 12 ends, 31 boxes, 6 levels and 5 branches from a box. With words in the boxes, four levels are the most a phone shows well, so the last place, which takes what is left, is not drawn.
- Never drawn in the statement: a tree begun, numbers at crossings, a walk, a list of ways. Orders, pairs in words and teams from
  matches have no scene. About half of the tasks show a picture, and none is read off.

## Questions
- `games` (tournament): how many matches a round robin of the drawn teams has; members and givens none; reads `teams` alone, so every cell must be empty; answers `{number}`.
- `games-left` (tournament): how many matches of the round robin the table does not show yet. Members and givens none; reads `teams` and every cell that shows a result; the answer is the number of pairs of teams with both cells empty, `{number}`. Refused: a "?" anywhere, `points` or `goals` given, a table with every match or with none shown. Six teams with 6 matches filled in: 9.
- `group-from-pairs` (enumerate): how many are in the group when all its pairs are told, the other way round of `how-many-pairs-within`. Members none; givens `{"pairs": 28}`, a whole number 1 to 4950, or to 9900 with `eachWay`, true when each pair is counted twice; no scene; answers `{number}`. Not proved when no whole number fits. 28 pairs: 8; 30 with `eachWay`: 6.
- `how-many-pairs-within` (enumerate): the pairs a group makes, or with `eachWay: true` each pair twice; givens `{"count": 10}`, 2 to 100, here 7 to 11; no scene; answers `{number}`.
- `how-many-numbers` (enumerate): the different numbers that digit cards make, a 0 never first; givens `digits`, two to five, or one drawn group of two to four cards; `places` 2 to 4; `repeat: true` when a digit may stand again; `keep`, one or two clues: `more-than`, `less-than`, `ends-in`, `has-digit`, `parity`, `digit-sum`, `different`, and a digit at a place by `is`, `times` or `more`; answers `{number}`. Refused: more places than cards without `repeat`, a clue of a place the number has not. A clue that every number of the cards keeps is not refused, so see that it forbids some. The digits 3 and 7, four places, `repeat`: 16; the cards 1, 2, 5 and 8, more than 5000 and even: 6.
- `how-many-numbers` with no cards: `digits` is left out and there is no scene, so every digit from 0 to 9 stands, each as often as wished; `places` must be given and `repeat` is refused. Refused too: a clue that every number keeps, and two that keep the same numbers. `{"places": 3, "keep": [{"digit-sum": 4}]}`: 10; `{"places": 3, "keep": [{"place": "hundreds", "times": 2, "of": "ones"}]}`: 40.
- `how-many-orders` (enumerate): the orders of two to five things that keep up to six rules, `at`, `not-at`, `next-to`, `not-next-to`, `left-of`, `right-of`; no scene; answers `{number}`. "Anywhere to the left" is what `left-of` means, and the statement says so. Two things that look alike would count as two: the words call them different.
- `how-many-picks` (enumerate): one thing from each of two or three groups; `counts` in words, or a scene of groups with `never`, one to three pairs of different groups; answers `{number}`. Refused: `never` with no scene, so a task told in words keeps the scene hidden, and its statement names every thing of the scene by the picture's word.
- `how-many-routes` (enumerate): the ways on a `map` from `from` to `to` through `via`, which may be left out, no place twice; reads every place and road; answers `{number}`. Roads 3 and then 3: 9. The words must tell that no place is visited twice.
- `count-shortest`, `count-gathering` (streets): the shortest walks from `from` to `to`; with `count`, those that come to exactly so many of the things lying there: 0 goes round a puddle, 2 calls at both things; answers `{number}`. In a town of 4 by 3 blocks with things at [1, 2] and [3, 1], both called at: 12. What a drop stands for, the words tell.
- `count-readings` (streets, style `letters`): in how many ways the rows are read from the top down, each next sign touching the one before; `word` may be left out; answers `{number}`. A triangle of four rows: 8; a diamond of five: 6, of seven: 20.

## Not allowed
- an answer above 100, a tree told whole with more than 12 ends, more than five things in an order, more than eleven in a group in words;
- grade 3's: three places with no rule, orders of four things, one pair of three boxes that never goes together, seven to nine friends who meet once; one thing from each of two groups;
- the largest or the smallest number, the length of a way, one stroke, sums paid or scored: digits', paths' and coins';
- words read in two ways: say "each card once" or "a digit may stand more than once", "side by side", "once" or "twice" for matches, and which side is first;
- two cards of one digit; a card 6 beside a card 9 in words;
- a match whose winner, points or place matter: only how many there are;
- the word "combinations", a rule named by its letters, a sum with "and so on" to a place the child cannot reach;
- a rule about children who do not like or avoid each other: the rules are about things, cards, streets.
