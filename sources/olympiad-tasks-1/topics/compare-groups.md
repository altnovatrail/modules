---
id: compare-groups
title: More, fewer, the same
prerequisites: [count-objects]
kinds: [groups]
picture: 100
solver: groups
questions: [difference, which-holder-most, which-holder-fewest, to-equal]
read_off: []
answer: both
---

## Idea
Two to four groups of things stand side by side: dogs and cats, plates of
cookies, fruit in baskets. The learner compares them: which has more, how many
more, how many to add to make them the same, and how many must move to even
them out. The olympiad steps are matching one to one instead of counting,
comparing whole groups when the parts mislead, and seeing that a thing which
moves makes one group smaller and the other bigger at once, so only half the
difference moves. This topic owns every difference; counting one group is
count-objects.

## The learner can
- match things one to one, a cat to each dog, and see which are left over;
- say which group has more, fewer, or the same, and how many more;
- say how many must be added to the smaller group to make the groups the same;
- compare whole groups of two kinds, not only one kind in each;
- see that a thing which moves leaves one group and joins the other;
- find how many must move so that two groups hold the same.

## Harder
- two groups → three groups → four groups
- one kind in each group → two kinds in each group, compared in all
- the difference is seen at a glance (5 and 3) → counted (10 and 4) → up to 20 in all
- how many more → how many to add → how many to move
- the bigger part wins → the bigger part loses (more apples in B, more fruit in A)
- most or fewest of two → of three or four groups, two of them close

## Examples
1. Difficulty 1. "Each cat plays with one dog. How many dogs have no cat to play with?"
   Picture: groups — two groups with no holder: 5 dogs; 3 cats.
   Answer: 2. Options: 1, 2, 3, 5, 8. Proved by `difference` (dogs, cats).
   Trap: 3 (answered-other-question: counted the cats); 8 (wrong-operation:
   added the dogs and the cats).
2. Difficulty 2. "We put more cookies on plate B. How many cookies make the plates the same?"
   Picture: groups — plate A with 8 cookies, plate B with 5 cookies.
   Answer: 3. Options: 2, 3, 5, 8, 13. Proved by `difference` (plate A, plate B).
   Trap: 13 (wrong-operation: added 8 and 5); 8 (answered-other-question: gave
   how many plate B will hold).
3. Difficulty 3. "How many more animals are in pond B than in pond A?"
   Picture: groups — pond A with 6 fish and 1 duck; pond B with 3 fish and 5 ducks.
   Answer: 1. Options: 1, 2, 3, 4, 15. Proved by `difference` (pond B, pond A).
   Trap: 3 (kind-too-narrow: compared the fish only, 6 and 3); 15
   (wrong-operation: added all the animals).
4. Difficulty 4. "Which basket holds the most fruit?"
   Picture: groups — basket A with 4 apples and 3 pears; basket B with 6 apples;
   basket C with 2 apples and 3 pears.
   Answer: A (7). Options: A, B, C, A and B, They all hold the same. Proved by
   `which-holder-most`.
   Trap: B (kind-too-narrow: compared the apples only); C (reversed-relation:
   chose the basket with the fewest).
5. Difficulty 5. "Some crayons move from box A to box B. Then both boxes hold
   the same. How many crayons move?"
   Picture: groups — box A with 10 crayons, box B with 4 crayons.
   Answer: 3. Options: 2, 3, 6, 7, 14. Proved by `to-equal` (A, B).
   Trap: 6 (wrong-operation: moved the whole difference, and B ends with
   more); 7 (answered-other-question: gave how many each box holds after).

## Mistakes
- answered-other-question: gives a group's count, or the count after, instead of the difference or the number that moves.
- wrong-operation: adds the groups when the question compares them, or moves the whole difference where half of it is enough.
- reversed-relation: names the group with fewer when the question asks for more, or the other way round.
- kind-too-narrow: compares one kind in each group when the question compares all the things.

## Ways
- point: joins each thing of one group to one of the other with a finger or a line; the ones left over are the difference. Good from the first task.
- count-in-order: counts each group, then counts on from the smaller number to the bigger. Good for how many more and how many to add.
- act-it-out: moves counters (or crosses out and draws) one at a time and looks at both groups after each move. The goal for moving tasks.
- draw: draws both groups as rows of dots, one under the other, and sees the extra dots at the end. Good with two kinds in a group.

## How to explain
Put the cats in a row and a dog under each cat: the dogs with no cat above them
are the extra ones. To make plate B like plate A, count on from 5 to 8 on your
fingers: three fingers. When a crayon moves, box A has one less and box B one
more, so move one counter at a time and look again. Stop when both rows are the
same length.

## Pictures
- groups draws every statement picture: `groups` holds two to four groups side
  by side, each with a `holder` (none, tree, bush, plate, basket, box, pond, jar),
  `items` as `{thing, count}` (one or two kinds in a group) and a `label` (A, B,
  C, D) that the statement names. At most 20 things in all.
- The picture shows the groups as they are before anything moves or is added;
  it never draws the moved things, the added things or the result.
- The picture shows only the kinds the question compares: a kind it does not
  count is not drawn.
- A most or fewest task with five options gives the group labels, a pair of
  labels and "they all hold the same"; or it asks a number. Five groups side by
  side are too wide to read.
- Every task shows its picture; the statement does not repeat its counts.
- Read-off: the topic has no read-off question. The alt gives each group's
  counts, never a difference, so every question keeps its key step out of both
  the picture and the alt. A read-off question, where one comes, is at most a
  quarter of a topic's tasks.
- The solution picture draws the groups after the step: plate B with 8 cookies,
  the boxes with 7 and 7 crayons. For matching it draws the two groups again with
  the extra things alone in a third group.

## Questions
- `difference` (groups): by how many one selection outnumbers the other, a number; a selection is a kind, a group, or a kind in a group; givens none; reads every item of both selections. It also answers "how many to add to make them the same".
- `which-holder-most`, `which-holder-fewest` (groups): the group with the most or the fewest things, of one kind if one is named, by its label; givens none; reads every group.
- `to-equal` (groups): how many things move from the fuller of two groups to the other for them to hold the same, a number; an odd difference has no answer; givens none; reads both groups.
- Not asked until the groups solver has it: the difference after a move the statement tells ("two birds fly from tree A to tree B"). Its tasks wait.

## Not allowed
- a key of 0 to "how many more" (a trick, not an idea); 0 may stand as a wrong option;
- a move or an addition that leaves a group with fewer than none, or an odd difference to even out by moving;
- more than 20 things in all, or a count to compare above 20;
- children or animals described as unhappy because they have fewer; no sharing that leaves someone out on purpose;
- animals in a box or a jar.
