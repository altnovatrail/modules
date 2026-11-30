---
id: count-objects
title: Counting in a picture
prerequisites: []
kinds: [groups, choices]
picture: 100
solver: groups
questions: [how-many, which-thing-most, which-thing-fewest, which-holder-most, which-holder-fewest]
read_off: [how-many]
answer: both
---

## Idea
A picture shows things in groups: fruit on plates, animals in a pond, toys in
a box, fruit in baskets. The learner counts, but reads the question first: what
exactly is counted. "Animals" takes in the fish as well as the ducks, and a
basketball and a tennis ball are both balls. The learner counts across groups
and puts the counts together, finds the fruit there is most of when no plate
shows it at once, and the basket with the most things, not the most kinds. The
olympiad step is the word of the question: a kind with two looks, many kinds
that are few things. A program counts the scene, so every answer is exact.
Telling apart a difference between groups is compare-groups.

## The learner can
- count up to 10 things of one kind, touching each once;
- count every thing the question's word takes in, two or three looks of one kind;
- count across two or three groups and put the counts together, up to 20;
- tell the kinds from the things: three bananas are one kind and three things;
- find the kind there is most or fewest of, over all the groups;
- find the group that holds the most or the fewest things.

## Harder
- one group → two groups → three or four groups
- one kind → two kinds the question takes together → three looks of one kind
- count all → find the kind there is most of → find the group with the most things
- up to 5 → up to 10 → up to 20 in all
- the answer at a glance → a count added over groups → a count that beats a group with more kinds
- a kind that looks one way → a kind with two looks (basketballs and tennis balls are both balls)

## Examples
1. Difficulty 1. "How many fish are in the pond?"
   Picture: groups — one pond holding 6 fish. A read-off task.
   Answer: 6. Options: 4, 5, 6, 7, 8. Proved by `how-many`.
   Trap: 5 (off-by-one: misses one fish); 7 (double-count: counts one fish twice).
2. Difficulty 2. "How many animals are in the pond?"
   Picture: groups — one pond holding 3 ducks and 4 fish.
   Answer: 7. Options: 3, 4, 6, 7, 8. Proved by `how-many`.
   Trap: 4 (kind-too-narrow: counts only the fish, or only what swims); 8
   (double-count: counts a duck twice).
3. Difficulty 3. "How many balls are in the box?"
   Picture: groups — one box holding 4 tennis balls, 2 basketballs and 3 volleyballs.
   Answer: 9. Options: 3, 4, 6, 9, 10. Proved by `how-many`.
   Trap: 4 (kind-too-narrow: takes only the tennis balls for balls); 6
   (missed-case: leaves out the volleyballs).
4. Difficulty 4. "Which fruit is there most of on the three plates?"
   Picture: groups — plate A holding 5 pears; plate B holding 3 apples and 2
   lemons; plate C holding 3 apples and 2 lemons.
   Answer: apple (6, against 5 pears and 4 lemons). Options: apple, pear, lemon,
   banana, It cannot be told. Proved by `which-thing-most`.
   Trap: pear (one-clue-only: looks at plate A, which has the most of one fruit);
   lemon (reversed-relation: picks the fruit there is fewest of).
5. Difficulty 5. "Which basket holds the most fruit?"
   Picture: groups — basket A holding 2 apples, 1 pear, 1 lemon and 1 banana;
   basket B holding 6 kiwis; basket C holding 2 watermelons and 3 melons.
   Answer: B (6). Options: A, B, C, A and C, They all hold the same. Proved by
   `which-holder-most`.
   Trap: A (things-not-kinds: picks the basket with the most kinds); C
   (judged-by-look: picks the basket of the biggest fruit).

## Mistakes
- off-by-one: misses one thing, so the count ends one short.
- double-count: counts one thing twice.
- kind-too-narrow: leaves out things that belong to the kind but look different, such as a volleyball among balls, or the fish among animals.
- missed-case: misses a kind or a group of the ones asked.
- one-clue-only: answers from one group and ignores the others.
- things-not-kinds: mixes up things and kinds, counting the kinds where the question counts the things.
- judged-by-look: picks by a look, the biggest fruit, not by the count.
- reversed-relation: picks the fewest where the question asks the most, or the other way round.

## Ways
- point: touches each thing once and says the next number. Good for one group up to 10.
- mark-off: crosses out each thing as it is counted. Good with mixed kinds.
- count-in-order: counts one kind, then the next, group by group, and adds. Good for several groups or kinds.
- draw: draws a stroke for each thing of a kind, a row for each kind, then compares the rows. Good for the kind there is most of.

## How to explain
Put a finger on each thing and say one number for it; the finger never visits
a thing twice. Before counting, say aloud what you count: "all the animals, the
fish too". For the fruit there is most of, make a row of strokes for each fruit,
plate by plate, and see which row is longest. Many kinds in a basket do not make
many fruit: count the fruit themselves.

## Pictures
- groups draws every statement picture: `groups` holds 1–6 groups, each with a
  `holder` (none, tree, bush, plate, basket, box, pond, jar), `items` of 1–4
  kinds as `{thing, count}` (at most 24 things in a group) and an optional
  `label` of up to 10 characters (A, B, C…), which the statement names.
  Keep to at most four holders side by side and 20 things in all, so the
  picture stays readable.
- choices draws options that are pictures: five small `groups` scenes, (A) to
  (E), each one holder with its things. Five holders side by side are too wide
  for the statement picture.
- Things are object ids of picture-kit's list. Pick things whose word counts
  as one: avoid bunches, handfuls and piles (`fruit.grapes`, `fruit.blueberries`,
  `thing.books`, `toy.blocks`) and pairs (`fruit.cherries`, `thing.gloves`).
  Avoid `toy.soccer-ball`, whose alt says "soccer ball".
- Every thing the picture shows is one the question counts: the solver reads
  every item, and a kind it does not read is refused, so "how many fish" is
  asked of a pond of fish alone.
- Never draw a number on the picture. Every task shows its picture: counting it
  is the task, so none goes with `show_picture: false`. The statement gives no
  count the picture shows.
- Read-off: the alt says every count ("a pond: 6 fish"), so `how-many` of one
  kind in one group is read-off, up to difficulty 2 and at most a quarter of the
  topic's tasks. `how-many` that adds kinds or groups, and every other question,
  keeps its key step out of both the picture and the alt: the alt gives each
  count, never their sum or their order.
- The solution picture shows the things counted on their own: the balls of every
  look together, or each fruit as one row with the plates' counts added.

## Questions
- `how-many` (groups): how many things of a selection, of one kind, in one group, or all, a number; givens none; reads every item of the selection.
- `which-thing-most`, `which-thing-fewest` (groups): the kind there are most or fewest of, in one group or in all, a thing; a tie has no answer; givens none; reads every item of the selection.
- `which-holder-most`, `which-holder-fewest` (groups): the group with the most or the fewest things, by its label; a tie has no answer; givens none; reads every group.
- Not asked until the groups solver has them, and so not written yet: how many kinds; how many things are not of a kind ("not balls"); how many parts the things have, from a number the statement gives (legs, wheels, the two cherries of a pair); which group holds exactly a number; and how many of one kind among other kinds, which the gate refuses today because it reads only the kind it counts. When they come, the statement says how many legs or wheels each thing has, and the legs drawn on an emoji are not what is counted.

## Not allowed
- more than 20 things to count, or a count of one kind above 20;
- a question whose answer can be read off a number in the picture or the statement;
- things whose word leaves the count unclear (a bunch, a handful, a pile, a pair);
- a kind drawn that the question does not count;
- animals or people in a holder that looks unkind (no animal in a jar or a box);
- the same count in two of the five option groups of a task with picture options.
