---
id: compare-groups
title: More, fewer, the same
prerequisites: [attributes, count-objects]
kinds: [groups]
picture: 100
solver: groups
questions: [difference, which-holder-most, which-holder-fewest, to-equal]
read_off: []
answer: both
limits: {things-in-all: 20}
---

## Idea
Two to four groups of things stand side by side: dogs and cats, plates of
cupcakes, fruit in baskets, birds in trees. The learner compares them: which has
more, how many more, how many to add to make them the same, how many more after
some things move, and how many must move to even them out. The olympiad steps
are matching one to one instead of counting, comparing whole groups when the
parts mislead, and seeing that a thing which moves makes one group smaller and
the other bigger at once: two birds that fly across change the difference by
four, and only half the difference has to move to even two groups out. This
topic owns every difference; counting one group is count-objects.

## The learner can
- match things one to one, a cat to each dog, and see which are left over;
- say which group has more, fewer, or the same, and how many more;
- say how many must be added to the smaller group to make the groups the same;
- compare whole groups of two kinds, not only one kind in each;
- see that a thing which moves leaves one group and joins the other, and compare the groups after the move;
- find how many must move so that two groups hold the same.

## Harder
- two groups → three groups → four groups
- one kind in each group → two kinds in each group, compared in all
- the difference is seen at a glance (5 and 3) → counted (10 and 4) → up to 20 in all
- how many more → how many to add → how many more after a move → how many to move
- the bigger part wins → the bigger part loses (more apples in B, more fruit in A)
- most or fewest of two → of three or four groups, two of them close

## Examples
1. Difficulty 1. "Each cat plays with one dog. How many dogs have no cat to play with?"
   Picture: groups — two groups with no holder: 5 dogs; 3 cats.
   Answer: 2. Options: 1, 2, 3, 5, 8. Proved by `difference` (dogs, cats).
   Given: `{"ask": "difference", "a": {"of": "animal.dog"}, "b": {"of": "animal.cat"}}`,
   givens none; number options.
   Trap: 3 (answered-other-question: counted the cats); 8 (wrong-operation:
   added the dogs and the cats).
2. Difficulty 2. "We put more cupcakes on plate B. How many cupcakes make the plates the same?"
   Picture: groups — plate A with 8 cupcakes, plate B with 5 cupcakes.
   Answer: 3. Options: 2, 3, 5, 8, 13. Proved by `difference` (plate A, plate B).
   Given: `{"ask": "difference", "a": {"in": "A"}, "b": {"in": "B"}}`, givens
   none; number options.
   Trap: 13 (wrong-operation: added 8 and 5); 8 (answered-other-question: gave
   how many plate B will hold).
3. Difficulty 3. "How many more animals are in pond B than in pond A?"
   Picture: groups — pond A with 6 fish and 1 duck; pond B with 3 fish and 5 ducks.
   Answer: 1. Options: 1, 2, 3, 4, 15. Proved by `difference` (pond B, pond A).
   Given: `{"ask": "difference", "a": {"in": "B"}, "b": {"in": "A"}}`, givens
   none; number options.
   Trap: 3 (kind-too-narrow: compared the fish only, 6 and 3); 15
   (wrong-operation: added all the animals).
4. Difficulty 4. "Two birds fly from tree A to tree B. How many more birds are on tree B now?"
   Picture: groups — tree A with 5 birds, tree B with 5 birds, before the birds fly.
   Answer: 4 (tree B holds 7, tree A 3). Options: 0, 2, 3, 4, 7. Proved by
   `difference` (tree B, tree A) after the move.
   Given: `{"ask": "difference", "a": {"in": "B"}, "b": {"in": "A"}}`, givens
   `{"moves": [{"from": "A", "to": "B", "count": 2}]}`; number options.
   Trap: 2 (ignored-condition: adds the two birds to tree B and forgets that
   tree A loses them, 7 and 5); 7 (answered-other-question: gives how many
   birds tree B holds now).
5. Difficulty 5. "Some crayons move from box A to box B. Then both boxes hold
   the same. How many crayons move?"
   Picture: groups — box A with 10 crayons, box B with 4 crayons.
   Answer: 3. Options: 2, 3, 6, 7, 14. Proved by `to-equal` (A, B).
   Given: `{"ask": "to-equal", "a": "A", "b": "B"}`, givens none; number options.
   Trap: 6 (wrong-operation: moved the whole difference, and B ends with
   more); 7 (answered-other-question: gave how many each box holds after).

## Mistakes
- answered-other-question: gives a group's count, or the count after, instead of the difference or the number that moves.
- wrong-operation: adds the groups when the question compares them, or moves the whole difference where half of it is enough.
- ignored-condition: forgets the change a move makes to one of the groups: adds the moved things to one group and leaves the other as it was.
- reversed-relation: names the group with fewer when the question asks for more, or the other way round.
- kind-too-narrow: compares one kind in each group when the question compares all the things.
- off-by-one: misses or adds one when it counts on from the smaller group or counts a group, so a group one bigger or smaller looks like the answer.
- one-clue-only: compares the kinds in one group and leaves out the other group.

## Ways
- point: joins each thing of one group to one of the other with a finger or a line; the ones left over are the difference. Good from the first task.
- count-in-order: counts each group, then counts on from the smaller number to the bigger. Good for how many more and how many to add.
- act-it-out: moves counters (or crosses out and draws) one at a time and looks at both groups after each move. The goal for moving tasks.
- draw: draws both groups as rows of dots, one under the other, and sees the extra dots at the end. Good with two kinds in a group.

## How to explain
Put the cats in a row and a dog under each cat: the dogs with no cat above them
are the extra ones. To make plate B like plate A, count on from 5 to 8 on your
fingers: three fingers. When a bird or a crayon moves, one group has one less
and the other one more, so move one counter at a time and look again at both
rows. For crayons, stop when both rows are the same length.

## Pictures
- groups draws every statement picture: `groups` holds two to four groups side
  by side, each with a `holder` (none, tree, bush, plate, basket, box, pond, jar),
  `items` as `{thing, count}` (one or two kinds in a group) and a `label` (A, B,
  C, D) that the statement names. At most 20 things in all.
- The picture shows the groups as they are before anything moves or is added;
  it never draws the moved things, the added things or the result. A move the
  statement tells ("two birds fly from tree A to tree B") is the givens'
  `moves`, made in order before the question is asked; a move names its
  `thing` when the group it leaves holds more than one kind, and a move of more
  things than the group holds at that moment is refused.
- A group may show a kind the question does not compare ("how many more apples
  than pears" beside a few lemons): the solver reads every thing of the groups
  a question selects from, counted or passed over. But every group the picture
  shows is one the question reads: a question about plates A and B is not asked
  of a picture with a plate C, for C's things are facts the solver does not
  read, and the gate refuses the task.
- A most or fewest task with five options gives the group labels, a pair of
  labels and "they all hold the same"; or it asks a number. Five groups side by
  side are too wide to read, and groups answers no picture option.
- Every task shows its picture; the statement does not repeat its counts.
- Read-off: the topic has no read-off question. The alt gives each group's
  counts before any move, never a difference, so every question keeps its key
  step out of both the picture and the alt. A read-off question, where one
  comes, is at most a quarter of a topic's tasks.
- The solution picture draws the groups after the step: plate B with 8 cupcakes,
  the trees with 3 and 7 birds, the boxes with 7 and 7 crayons. For matching it
  draws the two groups again with the extra things alone in a third group.

## Questions
- `difference` (groups): by how many one selection outnumbers the other; question members `{"a", "b"}`, each a selection `{"of"?, "not"?, "in"?}` — a kind, a group by its label, or a kind in a group, as `{"of": "animal.dog"}` or `{"in": "A"}` —, the two not the same; it gives the size of the gap whichever side is bigger, so the statement names the bigger side ("how many more in B than in A"); givens none, or `{"moves": [{"from": "A", "to": "B", "count": 2, "thing"?: …}]}` for the moves the statement tells, at most six, made in order before the counting; reads every item of the groups the two selections take from, and of every group a move touches; no scene is refused; answers `{number}`, so number options. It also answers "how many to add to make them the same".
- `which-holder-most`, `which-holder-fewest` (groups): the group with the most or the fewest things of a selection; question members `{"of"?, "not"?}`, all things when left out; givens none, or `moves` as for `difference`; reads every group and its label; no scene is refused, and so is a scene with fewer than two groups or a group with no label of its own; a tie has no answer and is refused; answers `{text}` of the label, so text options "A", "B", …, beside which "A and B" or "They all hold the same" stand as wrong options.
- `to-equal` (groups): how many things move from the fuller of two groups to the other for them to hold the same; question members `{"a", "b"}`, the two groups by label or index, and `{"of"?, "not"?}` when one kind moves; givens none; reads both groups; an odd difference has no answer and is refused; no scene is refused; answers `{number}`, so number options.

## Not allowed
- a key of 0 to "how many more" (a trick, not an idea); 0 may stand as a wrong option;
- a move or an addition that leaves a group with fewer than none, or an odd difference to even out by moving;
- more than 20 things in all, or a count to compare above 20, before or after a move;
- a group the picture shows that the question does not read;
- children or animals described as unhappy because they have fewer; no sharing that leaves someone out on purpose;
- animals in a box or a jar.
