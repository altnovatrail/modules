---
id: legs-and-ears
title: Two kinds together
prerequisites: [equal-groups, compare-groups]
kinds: [groups]
picture: 30
solver: groups
questions: [heads-and-legs, two-kinds]
read_off: []
answer: number
limits: {of-a-kind: 12, things-in-all: 24, colours: 1, "asks:two-kinds": {most: 0, from: 5}}
---

## Idea
Two kinds stand together, and two totals are known: how many things there are, and how many parts they
have. Nine bicycles and tricycles have 22 wheels. Suppose that all are bicycles: 9 × 2 = 18 wheels. 4
wheels are missing. Changing one bicycle into a tricycle adds 3 − 2 = 1 wheel, so 4 of them are
tricycles. The olympiad step is to suppose all of one kind, and then to share what is missing by the
difference between the two kinds, not by the parts of one. With ladybirds of 6 legs and frogs of 4, a
change adds 2; with bunches of 10 and of 4 it adds 6. One may also suppose all of the larger kind and
take the parts that are too many away. The same thought serves legs, wheels, seats at tables, things in
packs, tickets of two prices and points for answers; where a wrong answer takes 2 points away and a
right one gives 4, changing one costs 4 + 2 = 6. Grade 2 gives every head 2 legs and hands the rest out
in twos, for heads up to 12; here the parts of both kinds change, the difference is found first, and
the numbers are too large to deal out. The topic always has two totals: groups of one size are
equal-groups, and one amount told by another is compare-groups.

## The learner can
- see which number counts the things and which counts their parts;
- suppose that all the things are of one kind, and count the parts that gives;
- find how many parts are missing, or are too many;
- say by how many parts one changes when it is swapped for the other kind;
- share what is missing by that difference, and name which kind this counts;
- take off what is known first, both its things and its parts;
- check both totals with the answer.

## Harder
- a difference of 1 (1) → of 2 (2) → of 3 to 6 (3, 4) → a gain and a loss that add up (5)
- 5 to 10 things (1, 2) → 20 or 30 things (3, 4) → up to 50 with whole tens (4, 5)
- the kind with more parts asked (1, 2) → the kind with fewer parts asked (3, 4)
- both sizes told (1 to 5) → both sizes seen in a picture, one of each (2 to 4)
- two kinds alone (1 to 3) → a third kind in sight to take off first (4, 5)
- legs and wheels (1, 2) → packs, tables, tents and bunches (2, 3) → tickets and prices (3, 4) → points won and lost (5)
- pairs of kinds to change the story: bicycles and tricycles, ladybirds and frogs, ants and mice, stools of 3 legs and chairs of 4, tables for 4 and for 6, boats for 2 and for 5, jars of 5 and of 8, tickets of 3 and of 7 coins, short and long trains, songs of 3 and of 4 minutes.

## Examples
1. **Difficulty 1.** "Jo has 10 toys. Each one is a bicycle with 2 wheels or a tricycle with 3 wheels.
   The toys have 24 wheels in all. How many tricycles does Jo have?"
   No picture. Hidden scene: `groups` — one fence, labelled "Toys". Solution's: a group of 6 bicycles
   and a group of 4 cards "3".
   Answer: 4 (10 × 2 = 20, 24 − 20 = 4 missing, each change adds 1).
   Options: 4, 5, 6, 14, 20.
   Trap: 5 (half-checked: 5 and 5 make 10 toys, but 25 wheels); 6 (answered-other-question: gave the
   bicycles); 14 (counted-items-not-values: took the 10 toys away from the 24 wheels); 20
   (stopped-early: gave the wheels if all were bicycles).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": {"card": "3"}, "heads": 10, "parts-in-all": 24}`,
   givens `{"parts": [{"thing": "transport.bicycle", "count": 2}, {"thing": {"card": "3"}, "count": 3}]}`.
2. **Difficulty 2.** "Ladybirds and frogs sit on a log. There are 8 of them, and they have 42 legs. A
   ladybird has 6 legs, and a frog has 4. How many ladybirds are there?"
   No picture. Hidden scene: `groups` — one fence, labelled "Log". Solution's: a group of 5 ladybirds and
   a group of 3 frogs.
   Answer: 5 (8 × 4 = 32, 42 − 32 = 10 missing, 10 ÷ 2 = 5).
   Options: 3, 4, 5, 7, 10.
   Trap: 3 (answered-other-question: gave the frogs); 4 (half-checked: 4 and 4 make 8 animals, but 40
   legs); 7 (same-parts-for-all: gave each animal 6 legs, 42 ÷ 6); 10 (stopped-early: gave the legs
   missing).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": "animal.ladybug", "heads": 8, "parts-in-all": 42}`,
   givens `{"parts": [{"thing": "animal.ladybug", "count": 6}, {"thing": "animal.frog", "count": 4}]}`.
3. **Difficulty 3.** "Tulips come in bunches of 4 and bunches of 6. A shop gets 20 bunches with 98 tulips
   in all. How many bunches of 4 does it get?"
   No picture. Hidden scene: `groups` — one fence, labelled "Shop". Solution's: a group with the cards 4
   and 6, so many of each.
   Answer: 11 (20 × 4 = 80, 98 − 80 = 18, 18 ÷ 2 = 9 bunches of 6, 20 − 9 = 11).
   Options: 9, 10, 11, 17, 18.
   Trap: 9 (answered-other-question: gave the bunches of 6); 10 (half-checked: 10 and 10 make 20
   bunches, but 100 tulips); 17 (full-for-difference: shared the 18 by 6, so 3 bunches of 6); 18
   (stopped-early: gave the tulips missing).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": {"card": "4"}, "heads": 20, "parts-in-all": 98}`,
   givens `{"parts": [{"thing": {"card": "4"}, "count": 4}, {"thing": {"card": "6"}, "count": 6}]}`.
4. **Difficulty 4.** "Only bikes and cars stand behind the fence. A bike has 2 wheels, a car has 4, and a
   bus has 6. The buses, cars and bikes make 12 in all, with 46 wheels. How many cars are there?"
   Picture: `groups` — a group with no holder, 3 buses; a fence. Solution's: 3 buses, 5 cars, 4 bikes.
   Answer: 5 (3 × 6 = 18, so 12 − 3 = 9 vehicles and 46 − 18 = 28 wheels; 9 × 2 = 18, 10 missing, 10 ÷ 2 = 5).
   Options: 2, 4, 5, 10, 11.
   Trap: 2 (half-checked: took off the wheels of the buses, not the buses: 28 − 24 = 4, 4 ÷ 2); 4
   (answered-other-question: gave the bikes); 10 (stopped-early: gave the wheels missing); 11
   (missed-case: left the buses out, 46 − 24 = 22, 22 ÷ 2).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": "transport.car", "heads": 12, "parts-in-all": 46}`,
   givens `{"parts": [{"thing": "transport.bus", "count": 6}, {"thing": "transport.car", "count": 4}, {"thing": "transport.bicycle", "count": 2}]}`.
5. **Difficulty 5.** "Uma answers all 20 questions of a quiz. A right answer gives 3 points. A wrong
   answer takes 1 point away. Uma ends with 24 points. How many of her answers are wrong?"
   No picture. Hidden scene: `groups` — one fence, labelled "Quiz". The solution's words give the steps.
   Answer: 9 (all right give 20 × 3 = 60; 60 − 24 = 36 too many; a wrong one costs 3 + 1 = 4; 36 ÷ 4 = 9;
   11 right give 33, 33 − 9 = 24).
   Options: 9, 10, 11, 12, 36.
   Trap: 10 (half-checked: 10 right and 10 wrong make 20 answers, but 20 points); 11
   (answered-other-question: gave the right answers); 12 (full-for-difference: shared the 36 by the 3
   points of a right answer alone); 36 (stopped-early: gave the points lost).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": {"card": "no"}, "heads": 20, "parts-in-all": 24}`,
   givens `{"parts": [{"thing": {"card": "yes"}, "count": 3}, {"thing": {"card": "no"}, "count": -1}]}`.

## Mistakes
- same-parts-for-all: gives every thing the same number of parts and shares all the parts by it, 42 legs by 6.
- full-for-difference: shares the parts missing by the parts of one thing, not by how many more it has than the other kind.
- answered-other-question: finds one kind and gives it where the task asks for the other.
- half-checked: finds two numbers that make the things but not the parts, or takes a known kind off one total and not off the other.
- stopped-early: gives the parts if all were of one kind, or the parts missing, not the things.
- counted-items-not-values: takes the things away from the parts, as if each thing were one part.
- missed-case: leaves out a third kind that stands in sight.

## Ways
- suppose-all: supposes that all are of the kind with fewer parts, counts what is missing, and shares it by what one change adds. The goal for every task here.
- draw: draws a stroke for each thing, gives each the smaller number of parts, then hands out what is missing. Good for ten things or fewer.
- make-a-table: writes how many of each kind and the parts they have, one change a row, and sees how the parts grow. Good for finding what one change adds.
- try: tries two numbers that make the things, counts the parts, and changes one for the other. Good for a first try and for checking.

## How to explain
You do not know how many there are of each kind, so play a game: suppose they are all the same, all of
the kind with fewer legs. Count the legs that would make. It is too few, for some of them are the
other kind.
Now change one animal for the other kind. How many legs does that add? Not all of its legs, only
those it has more than the first one. Ask how many such changes make up the legs that are missing:
so many are of the other kind. The rest are of the first kind.
Read the question again: which kind does it ask for? Then check both numbers, the animals and the legs.

## Pictures
- About six tasks in twenty show a picture, of two sorts. One shows one group of each size side by side,
  labelled, as "big" with 5 strawberries on a plate and "small" with 3, and the statement tells how many
  plates and strawberries there are in all. The other shows a third kind in sight beside a fence with a
  "?", and the statement tells the totals of everything.
- At most 12 things in one group and 24 in all, of one kind.
- Never drawn: how many there are of either kind behind the fence, the parts of all together, or a
  number of legs. A picture of an animal or a car is not to be counted: the statement tells its parts.
- A task in words keeps a hidden scene of one fence. Each has a label of its own, the place of the story in
  at most 10 letters, for two tasks with the same scene are near copies to the gates.
- A kind that has no picture of its own, as a tricycle or a bunch, is a card with its number of parts in
  the givens: `{"card": "3"}`, at most 3 characters.
- No read-off: the words name what is in sight and that a fence hides the rest.
- The solution's picture shows both kinds, so many of each, where they are at most 24 things.

## Questions
- `heads-and-legs` (groups): of two kinds behind the scene's one fence, some of each, how many are of
  `of`; question members `{"of", "heads", "parts-in-all"}`, `heads` the things, 2 to 24 now, `parts-in-all`
  to 100 now; givens `{"parts": [{"thing", "count"}]}`, the two kinds with different counts; reads the fence;
  answers `{number}`; totals that no whole numbers of both make are refused.
- lacks range (heads-and-legs): `heads` to 100, `parts-in-all` to 1000. Example: 30 tickets of 4 and of 10
  coins, 180 coins: `{"of": {"card": "10"}, "heads": 30, "parts-in-all": 180}` answers 10.
- lacks range (heads-and-legs): one of the two counts of `parts` may be below 0, from −20 to −1: points
  that a thing takes away. `parts-in-all` is the sum of both, at least 1. Example: 20 answers, 3 and −1, 24
  points in all: 9 of the −1.
- lacks range (heads-and-legs): things in sight. The scene may show, beside the one fence, one or more groups of
  things of other kinds, now refused. `heads` and `parts-in-all` then count everything, in sight and
  behind the fence; `parts` holds one entry for each kind in sight and for the two behind the fence, and the two
  behind it are the kinds of `parts` that do not stand in sight. The things in sight and their parts come
  off both totals, then the answer is found as now; every item in sight is read. Refused: kinds of
  `parts` out of sight that are not exactly two or have as many parts each, a kind in sight that `parts`
  does not name, `of` in sight, fewer than 2 things left behind the fence.
  Example: 3 buses of 6 in sight, cars of 4 and bicycles of 2 behind, 12 things and 46 parts: 5 cars.
- lacks question `two-kinds` (groups): the scene shows two holders, one of each size; so many holders like
  them hold so many things in all; how many are like `of`; question members `{"of", "groups",
  "things-in-all"}`, `of` one of the two holders by its label or index, `groups` 2 to 100, `things-in-all` 3 to
  1000; givens none; reads both holders' items and labels; answers `{number}`, some of each. Refused: a
  scene of any other number of holders, a holder with no label, two holders that hold the same
  number, a fence, totals that no whole numbers of both make. Example: "big" with 5 strawberries, "small" with
  3, `{"of": "big", "groups": 9, "things-in-all": 35}` answers 4.

## Not allowed
- one total alone, or a total of parts where one kind is in sight and the other is alone behind the fence: grade 2 asks that;
- hens and rabbits, or cars and bikes, with twelve heads or fewer and nothing more to do: grade 2 asks that;
- parts that the statement does not give; legs or wheels to be counted from a picture;
- a difference of 0, a kind of which there are none, or a third kind whose number is not seen or told;
- more than 50 things, a total above 1000, a product outside the tables but for whole tens;
- a number below zero in words or in signs: say "takes 2 points away"; losing points before difficulty 5;
- a third kind before difficulty 4; a coin or a note to count: say "a ticket costs 7 coins";
- two sizes seen in a picture at difficulty 1 or 5; more than 12 things in one group or 24 in sight;
- a picture that shows how many of each kind there are;
- an animal hurt, frightened or missing a leg; a child mocked for wrong answers.
