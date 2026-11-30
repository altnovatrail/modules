---
id: count-objects
title: Counting in a picture
prerequisites: []
kinds: [groups]
picture: 100
solver: groups
questions: [how-many, how-many-kinds, how-many-parts, which-thing-most, which-thing-fewest, which-holder-most, which-holder-fewest, which-holder-holds]
read_off: [{how-many: alt-counts-key}]
answer: both
limits: {kind-in-all: 20}
---

## Idea
A picture shows things in groups: fruit on plates, animals in a pond, toys in
a box, fruit in baskets. The learner counts, but reads the question first: what
exactly is counted. "Fish" leaves out the frogs beside them, "animals" takes in
the fish as well as the ducks, a basketball and a tennis ball are both balls,
and "not balls" counts everything else. The learner counts across groups and
puts the counts together, counts the kinds as well as the things, counts the
legs of animals when the statement says how many each has, finds the fruit
there is most of when no plate shows it at once, and the basket with the most
things, not the most kinds. The olympiad step is the word of the question: a
kind with two looks, a "not", many kinds that are few things. A program counts
the scene, so every answer is exact. Telling apart a difference between groups
is compare-groups.

## The learner can
- count up to 10 things of one kind, touching each once;
- count only the kind asked when other things stand beside it;
- count every thing the question's word takes in, two or three looks of one kind;
- count the things that are not of a kind: the toys that are not balls;
- count across two or three groups and put the counts together, up to 20;
- tell the kinds from the things: three bananas are one kind and three things;
- count the legs of the animals in a picture, when the statement says how many legs each has;
- find the kind there is most or fewest of, over all the groups;
- find the group that holds the most or the fewest things, or exactly a number of them.

## Harder
- one group → two groups → three or four groups
- only the kind asked → other kinds beside it → everything that is not a kind
- one kind → two kinds the question takes together → three looks of one kind
- count all → find the kind there is most of → find the group with the most things
- count the things → count the kinds → count the legs of the things, from what the statement says
- up to 5 → up to 10 → up to 20 in all
- the answer at a glance → a count added over groups → a count that beats a group with more kinds
- a kind that looks one way → a kind with two looks (basketballs and tennis balls are both balls)

## Examples
1. Difficulty 1. "How many fish are in the pond?"
   Picture: groups — one pond holding 6 fish and 2 frogs. A read-off task.
   Answer: 6. Options: 2, 5, 6, 7, 8. Proved by `how-many`.
   Given: `{"ask": "how-many", "of": "animal.fish"}`, givens none; number options.
   Trap: 8 (counted-the-picture-not-the-question: counts the frogs too); 5
   (off-by-one: misses one fish).
2. Difficulty 2. "How many animals are in the pond?"
   Picture: groups — one pond holding 3 ducks and 4 fish.
   Answer: 7. Options: 3, 4, 6, 7, 8. Proved by `how-many`.
   Given: `{"ask": "how-many"}`, givens none; number options.
   Trap: 4 (kind-too-narrow: counts only the fish, or only what swims); 8
   (double-count: counts a duck twice).
3. Difficulty 3. "How many toys in the box are not balls?"
   Picture: groups — one box holding 4 tennis balls, 3 teddy bears, 2
   basketballs and 2 drums.
   Answer: 5. Options: 3, 5, 6, 7, 11. Proved by `how-many`.
   Given: `{"ask": "how-many", "not": ["toy.tennis-ball", "toy.basketball"]}`,
   givens none; number options.
   Trap: 6 (ignored-condition: drops the "not" and counts the balls); 7
   (kind-too-narrow: takes only the tennis balls for balls, so counts the
   basketballs with the rest).
4. Difficulty 4. "Which fruit is there most of on the three plates?"
   Picture: groups — plate A holding 5 pears; plate B holding 3 apples and 2
   lemons; plate C holding 3 apples and 2 lemons.
   Answer: apple (6, against 5 pears and 4 lemons). Options: apple, pear, lemon,
   banana, It cannot be told. Proved by `which-thing-most`.
   Given: `{"ask": "which-thing-most"}`, givens none; thing options
   `{"thing": "fruit.apple"}`, `{"thing": "fruit.pear"}`, `{"thing": "fruit.lemon"}`,
   `{"thing": "fruit.banana"}`, and `{"undecided": true}` for "It cannot be told".
   Trap: pear (one-clue-only: looks at plate A, which has the most of one fruit);
   lemon (reversed-relation: picks the fruit there is fewest of).
5. Difficulty 5. "Which basket holds the most fruit?"
   Picture: groups — basket A holding 2 apples, 1 pear, 1 lemon and 1 banana;
   basket B holding 6 kiwis; basket C holding 2 watermelons and 3 melons.
   Answer: B (6). Options: A, B, C, A and C, They all hold the same. Proved by
   `which-holder-most`.
   Given: `{"ask": "which-holder-most"}`, givens none; text options "A", "B",
   "C", "A and C", "They all hold the same".
   Trap: A (things-not-kinds: picks the basket with the most kinds); C
   (judged-by-look: picks the basket of the biggest fruit).

## Mistakes
- off-by-one: misses one thing, so the count ends one short.
- double-count: counts one thing twice.
- counted-the-picture-not-the-question: counts every thing drawn when the question asks for one kind, the frogs with the fish.
- ignored-condition: drops the "not" of the question and counts the things it leaves out.
- kind-too-narrow: leaves out things that belong to the kind but look different, such as a basketball among balls, or the fish among animals.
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
fish too", or "only the fish, not the frogs". For "not balls", cover every ball
with your hand first, then count what is left. For the fruit there is most of,
make a row of strokes for each fruit, plate by plate, and see which row is
longest. Many kinds in a basket do not make many fruit: count the fruit
themselves.

## Pictures
- groups draws every statement picture: `groups` holds 1–6 groups, each with a
  `holder` (none, tree, bush, plate, basket, box, pond, jar), `items` of 1–4
  kinds as `{thing, count}` (at most 24 things in a group) and an optional
  `label` of up to 10 characters (A, B, C…), which the statement names.
  Keep to at most four holders side by side and 20 things in all, so the
  picture stays readable.
- No picture options: groups answers with a number, a thing or a group's label,
  never a letter, so a task never offers small pictures of groups as options
  (`choices`). The options of "which basket" are the labels, as text.
- Things are object ids of picture-kit's list. Pick things whose word counts
  as one: avoid bunches, handfuls and piles (`fruit.grapes`, `fruit.blueberries`,
  `thing.books`, `toy.blocks`) and pairs (`fruit.cherries`, `thing.gloves`),
  but for `how-many-parts`, where the statement says how many each holds.
- A group may show a kind the question does not count: the solver reads every
  thing of the groups a question selects from, counted or passed over, so "how
  many fish" may be asked of a pond of fish and frogs. But every group the
  picture shows is one the question reads: a question about group A alone
  (`"in": "A"`) is not asked of a picture with a group B, for B's things are
  facts the solver does not read, and the gate refuses the task.
- Legs and other parts: the statement says how many legs each animal has ("A
  hen has 2 legs. A dog has 4 legs."), and the givens say the same, one number
  for every kind the question counts. The legs drawn on an emoji are not what
  is counted.
- Never draw a number on the picture. Every task shows its picture: counting it
  is the task, so none goes with `show_picture: false`. The statement gives no
  count the picture shows.
- Read-off: the alt says every count ("a pond: 6 fish and 2 frogs"), so
  `how-many` of one kind in one group is read-off, up to difficulty 2 and at
  most a quarter of the topic's tasks. `how-many` that adds kinds or groups or
  leaves a kind out, and every other question, keeps its key step out of both
  the picture and the alt: the alt gives each count, never their sum, the
  number of kinds, the legs or the order of the counts.
- The solution picture shows the things counted on their own: the balls of every
  look together, or each fruit as one row with the plates' counts added.

## Questions
- `how-many` (groups): how many things of a selection; question members `{"of"?, "not"?, "in"?}`: `of` one thing or a list of the things the question's word takes together (`["toy.tennis-ball", "toy.basketball", "toy.volleyball"]` for "balls"), `not` the thing or things it leaves out ("not balls"), never both, `in` a group's label or index, all groups when left out; givens none; reads every item of the groups it selects from, the things passed over too; no scene is refused; answers `{number}`, so number options.
- `how-many-kinds` (groups): how many different things the selection holds; question members `{"of"?, "not"?, "in"?}`, as for `how-many`; givens none; reads every item of the groups it selects from; no scene is refused; answers `{number}`, so number options.
- `how-many-parts` (groups): how many parts — legs, the cherries of a pair — the things of the selection have in all; question members `{"of"?, "not"?, "in"?}`, as for `how-many`; givens `{"parts": [{"thing": "animal.hen", "count": 2}, {"thing": "animal.dog", "count": 4}]}`, one entry for each kind of the selection and none for a kind outside it (a missing or an extra entry is refused); reads every item of the groups it selects from; no scene is refused; answers `{number}`, so number options.
- `which-thing-most`, `which-thing-fewest` (groups): the kind there are most or fewest of; question members `{"in"?}`, one group, or all when left out; givens none; reads every item of the groups it reads; no scene is refused; a selection of fewer than two kinds is refused; a tie has no answer, which no option matches, "It cannot be told" neither, so the gate refuses it; answers `{thing}`, so thing options `{"thing": "fruit.apple"}`, shown as the thing's word, beside which `{"undecided": true}`, "It cannot be told", may stand as a wrong option.
- `which-holder-most`, `which-holder-fewest` (groups): the group with the most or the fewest things of a selection; question members `{"of"?, "not"?}`, all things when left out; givens none; reads every group and its label; no scene is refused, and so is a scene with fewer than two groups or a group with no label of its own; a tie has no answer and is refused; answers `{text}` of the label, so text options "A", "B", …, beside which "A and C" or "They all hold the same" stand as wrong options.
- `which-holder-holds` (groups): the one group with exactly a number of things of a selection; question members `{"count", "of"?, "not"?}`; givens none; reads every group and its label; scene and labels as for `which-holder-most`; no group, or two, with that number has no answer and is refused; answers `{text}` of the label, so text options "A", "B", ….

## Not allowed
- more than 20 things to count, or a count of one kind above 20;
- a question whose answer can be read off a number in the picture or the statement;
- things whose word leaves the count unclear (a bunch, a handful, a pile, a pair), but for the parts the statement counts;
- a group the question does not read, such as a second group beside the one that a question `in` one group counts;
- legs or other parts counted from the emoji: the statement gives them;
- animals or people in a holder that looks unkind (no animal in a jar or a box);
- picture options (`choices`): the groups solver answers no letter.
