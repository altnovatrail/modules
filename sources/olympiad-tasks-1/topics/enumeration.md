---
id: enumeration
title: How many ways
prerequisites: [figure-counting]
kinds: [groups, choices, map]
picture: 60
solver: enumerate
questions: [how-many-pairs, how-many-routes, how-many-pairs-within, which-is-missing, how-many-orders]
read_off: []
answer: both
limits: {key: 12}
---

## Idea
A child picks one thing from each of two small groups, walks a path with a stop
on the way, sends a card to every friend, or lines three things up, and the
learner finds how many different ways there are, or which way is still missing.
The numbers stay tiny (2 × 4, 3 × 3, four friends, orders of three), so every
way can be listed; the olympiad part is listing them in a fixed order so that
none is missed and none is counted twice. The aha is that every thing of one
group goes with every thing of the other, that a high five of A with B is the
same as B with A while a card from A to B is not the card from B to A, and that
a rule ("not on the left end") takes some ways away.

## The learner can
- pair one thing with every thing of the other group, then move on to the next;
- see that 4 things with 2 partners each make 4 lots of 2, not 4 + 2;
- count routes through a stop: each first path with every second path;
- count the pairs of one group, once each way or once in all, as the question says;
- find the one way missing from a list by listing all the ways in order;
- list all the orders of three things by choosing what goes first;
- take away the ways a rule forbids.

## Harder
- 2 × 2 → 4 × 2 → 3 × 3 with a stop in the middle
- pairs from two groups → pairs inside one group → orders of three
- the things drawn, the ways to make → only words
- every way allowed → one rule ("not first") → two rules at once
- how many ways → which way is missing from a picture of all but one
- three friends → four friends

## Examples
1. Difficulty 1. "A snack is one fruit and one drink from the picture. How
   many different snacks can you make?" Picture: groups, a plate with an apple,
   a pear, a banana and a peach (1 each), and a group with no holder with milk
   and juice (1 each). Answer: 8. Options: 2, 4, 6, 8, 10.
   Trap: 6 (wrong-operation: 4 + 2); 4 (missed-case: gives each fruit one drink
   only).
   Given: `{"ask": "how-many-pairs"}`, no givens; number options.
2. Difficulty 2. "The fox walks from its house to the tree. Then it walks on to
   the castle. How many different ways can it go?" Picture: map, places a house
   H, a tree T and a castle C, three roads from the house to the tree and three
   from the tree to the castle: one straight, the other two each through a dot of
   its own (a, b above and below the first, c, d the second). Answer: 9.
   Options: 3, 6, 8, 9, 12.
   Trap: 6 (wrong-operation: 3 + 3); 3 (missed-case: only the ways after one of
   the first roads).
   Given: `{"ask": "how-many-routes"}`, givens `{"from": "H", "via": "T", "to": "C"}`, the ids of the map's places; number options.
3. Difficulty 3. "Four friends send cards. Each friend sends one card to each of
   the others. How many cards are sent?" No picture: `enumerate` reads no scene.
   Solution picture: four groups, A to D, of 3 envelopes each.
   Answer: 12 (each of the 4 sends 3). Options: 3, 4, 6, 12, 16.
   Trap: 6 (missed-case: counts the card from A to B but not the card back); 16
   (ignored-condition: has each friend send a card to themself too).
   Given: `{"ask": "how-many-pairs-within"}`, givens `{"count": 4, "eachWay": true}`, no scene; number options.
4. Difficulty 4. "Panda plays dress-up. Panda puts one thing on its head. Panda
   puts on a T-shirt or a dress. The picture shows every pair but one. Which pair
   is missing?" Picture: groups, five groups with no holder: cap and T-shirt, cap
   and dress, hat and T-shirt, crown and T-shirt, crown and dress. Options:
   choices of five groups of two: (A) hat and dress, (B) cap and dress, (C) hat
   and crown, (D) T-shirt and dress, (E) crown and T-shirt. Answer: (A).
   Trap: (B) (ignored-condition: picks a pair the picture already shows); (C)
   (ignored-condition: two things for the head).
   Given: `{"ask": "which-is-missing"}`, givens `{"kinds": [["thing.cap", "thing.hat", "thing.crown"], ["thing.t-shirt", "thing.dress"]]}`; picture options (A)–(E), each a `groups` scene of one group with no holder, the two things of a way, count 1 each.
5. Difficulty 5. "A drum, a kite and a teddy bear stand on a shelf. The kite is
   not on the left end. The teddy is not on the right end. In how many ways
   can they stand?" No picture: `enumerate` reads no scene. Solution picture:
   three groups with no holder, the orders drum, teddy, kite; teddy, drum, kite;
   teddy, kite, drum.
   Answer: 3. Options: 2, 3, 4, 5, 6.
   Trap: 6 (ignored-condition: counts every order of three); 4 (half-checked:
   keeps only the rule for the kite).
   Given: `{"ask": "how-many-orders"}`, givens `{"things": ["drum", "kite", "teddy"], "rules": [{"who": "kite", "is": "not-at", "place": "left-end"}, {"who": "teddy", "is": "not-at", "place": "right-end"}]}`, no scene; number options.

## Mistakes
- missed-case: leaves a way out of the list, or gives each thing one partner only.
- double-count: counts the same way twice, as a high five of A with B and of B with A.
- wrong-operation: adds the two numbers of choices instead of taking one lot for each.
- ignored-condition: forgets a rule of the statement ("not on the left end", "one thing on its head"), or picks a way already shown.
- half-checked: keeps one of two rules and forgets the other.
- number-from-text: answers with a number the statement or the picture gives.
- counted-the-picture-not-the-question: counts the bits of road drawn, not the ways from start to end.

## Ways
- list-in-order: fixes the first thing and lists every partner, then the next first thing. The goal for pairs and orders.
- draw: draws lines from each fruit to each drink, or from friend to friend, and counts the lines. Good in grade 1.
- mark-off: lists every way in order and ticks those the picture shows. Good for which-is-missing.
- act-it-out: moves three toys along a shelf through every order. Good for orders of three and rules.

## How to explain
Put the apple in front of you and lay the milk beside it, then the juice: two
snacks with the apple. Now do the same with the pear, the banana and the peach,
and count the snacks you made. For cards, let each friend hold up three fingers,
one card for each other friend, and count all the fingers. For a rule, line up
all the ways first and push away the ones that break it. Say every way aloud in
the same order so you can hear a missing one.

## Pictures
- groups draws the choices: one group for each kind (holder plate, basket, box
  or none), items each thing once with count 1, a label only where a group needs
  a name. Things must be different objects (fruit.apple, fruit.pear, food.milk,
  food.juice, thing.cap, thing.hat, thing.crown, thing.t-shirt, thing.dress),
  since an emoji has one colour and cannot show "a red hat and a blue hat".
- For which-is-missing, groups draws the ways already made, one group with no
  holder for each way (at most six), and choices draws the options (A)–(E), each
  a groups scene of one way. Each group of the picture must be a way, one thing
  of each kind the givens name, and no two groups the same way; each option is
  a scene of exactly one group. The `choices` kind is used only here, as the
  picture options of `which-is-missing`.
- Every group the solver reads holds each thing once with count 1: a count of 2
  or more, or a thing twice in one group, is refused. `how-many-pairs` reads a
  scene of exactly two groups.
- map is added for routes: places the start, the stop and the end (place.house,
  nature.tree, place.tent, place.castle), roads between them. A map joins two
  places by one road at most, so each parallel path but one goes through a dot
  of its own between them. The solver reads every place and road, walks no
  place twice, and takes a road with an arrow only its way; a highlighted
  `route` is refused, as it draws one of the ways counted.
- The picture never draws the ways themselves when their number is asked: no
  lines from fruit to drink, no list of outfits, no path highlighted.
- Read-off: the topic has no read-off question. The alt lists the things and the
  roads, never the ways, so every question keeps its key step out of both the
  picture and the alt. A read-off question, where one comes, is at most a quarter
  of a topic's tasks.
- A task without a picture names every thing in words. Its solution picture
  draws every way: groups of the pairs or orders, or a group of cards for each
  friend.

## Questions
- `how-many-pairs` (enumerate): how many ways to take one thing from each of two groups; question members none; givens none when the groups are drawn, or `{"counts": [3, 3]}` (each 1 to 12) with no scene, which is allowed when the statement tells the two numbers; reads the two groups of a `groups` scene, every item; the answer `{number}`, so number options.
- `how-many-routes` (enumerate): how many ways go along the roads from a start to an end, through a stop if one is given; question members none; givens `{"from": "H", "via": "T", "to": "C"}`, ids of the map's places, `via` optional and neither the start nor the end; reads every place and road of a `map` scene, and needs one; the answer `{number}`, so number options.
- `how-many-pairs-within` (enumerate): how many pairs a group makes, once in all or, with `eachWay: true`, once from each side (a card from A to B and one from B to A); question members none; givens `{"count": 4, "eachWay": true}`, `count` 2 to 12, `eachWay` optional; reads no scene and refuses one; the answer `{number}`, so number options.
- `which-is-missing` (enumerate): the one way, of all those that take one thing of each kind, that no group of the picture shows; question members none; givens `{"kinds": [[…], […]]}`, two or three kinds of two to four things each, no thing in two kinds, at most 12 ways in all; reads every item of a `groups` scene, each group a way, and the task's picture options (`choices`), each a `groups` scene of one group; the answer `{letter}` of the picture option that shows the missing way, so picture options (A)–(E). It proves nothing when the picture leaves more than one way out, or when no option or two options show it.
- `how-many-orders` (enumerate): how many orders of the things keep every rule; question members none; givens `{"things": ["drum", "kite", "teddy"], "rules": […]}`, two to four things (this topic keeps to three), each rule `{"who": "kite", "is": "at" | "not-at", "place": "left-end" | "right-end" | 2}` or `{"who": "drum", "is": "next-to" | "not-next-to" | "left-of" | "right-of", "of": "kite"}`, up to six rules, each who and of one of the things; reads no scene and refuses one; the answer `{number}`, so number options.

## Not allowed
- more than six ways in a picture to count, or answers above 12;
- groups of more than four things, orders of more than three things;
- two things that look alike counted as different (two plain hats);
- a way the statement can be read to allow or forbid both ("next to" across an end);
- a scene for `how-many-pairs-within` or `how-many-orders`, or the two counts of `how-many-pairs` given beside a picture of the groups;
- a which-is-missing picture that leaves out two ways, shows a way twice, or offers the missing way in two options;
- money in a choice (prices, paying), or a snack called good or bad.
