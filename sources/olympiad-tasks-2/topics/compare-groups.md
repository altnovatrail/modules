---
id: compare-groups
title: More, fewer, make it equal
prerequisites: [digits, attributes]
kinds: [groups, containers]
picture: 70
solver: [groups, containers]
questions: [difference, which-holder-most, which-holder-fewest, to-reach, to-equal, even-out, how-many-fills, pour-to-equal]
read_off: []
answer: both
limits: {of-a-kind: 24, colours: 3, asks:to-equal: {most: 0, until: 2}, asks:pour-to-equal: {most: 0, until: 2}, asks:even-out: {most: 0, until: 4}}
---

## Idea
Two to four groups stand side by side — shells of two children, biscuits on plates, birds in trees
— or jugs and glasses hold juice measured in cups. The learner compares them: which holds more or
fewest, how many more, how many to add to reach a number, how many more after some move, how many
one child must give the other for both to have the same, how many must move for three plates to
hold the same, how many cups to pour from one jug into another to level them, and how many glasses
a jug fills. The olympiad step is that a thing which moves leaves one group and joins the other at
once: giving 3 makes the gap 6 smaller, so only half the gap has to move to make two groups equal.
A glassful is counted in steps of its size: a jug of 12 cups fills 2, 4, 6 … glasses of 2 cups.

## The learner can
- match the things of two groups one to one and see the ones left over;
- find how many more by counting on from the smaller number to the bigger, within 100;
- say which group holds the most or the fewest of three or four;
- find how many to add to reach a number;
- see that a thing which moves makes one group one smaller and the other one bigger;
- find how many to give so that two have the same: half the gap, by moving one at a time or by halving;
- make three groups equal by moving the fewest things from the fuller ones to the emptier ones;
- count how many glasses a jug fills, in steps of the glass;
- read a jug's level from its marks and pour half the gap from the fuller jug.

## Harder
- two groups → three → four
- counts within 12 a group → within 24 → up to 100 told in words, once picture-kit draws packs of ten
- how many more → how many to reach → how many more after a move → how many to give
- one kind in each group → two kinds, compared in all
- two groups to equal → three plates to equal with the fewest moved (difficulty 5)
- glasses of 2 cups → of 3, 4 or 5 cups → pouring between jugs to level them
- options far apart → options that are the gap, the whole gap moved, and the count after

## Examples
1. **Difficulty 1.** "How many more pears are in basket A than in basket B?"
   Picture: `groups` — basket A with 17 pears, basket B with 9 pears.
   Answer: 8. Options: 7, 8, 9, 17, 26.
   Trap: 26 (wrong-operation: added the two baskets); 9 (answered-other-question: gave the pears of basket B).
   Given: `{"ask": "difference", "a": {"in": "A"}, "b": {"in": "B"}}`, givens none; number options.
2. **Difficulty 2.** "The jug is full of juice. Mo pours it into glasses like glass B, filling each to the top. How many glasses does Mo fill?"
   Picture: `containers`, unit "cups" — jug A that holds 12 cups, full; glass B that holds 2 cups, empty.
   Answer: 6. Options: 2, 5, 6, 10, 12.
   Trap: 12 (answered-other-question: gave the cups in the jug); 5 (off-by-one: counted in twos one step short); 10 (wrong-operation: took 2 from 12).
   Given: `{"ask": "how-many-fills", "of": "B", "from": "A"}`, givens none; number options. A proposed question of the new solver `containers`.
3. **Difficulty 3.** "Ann gives Ben some of her shells. Then they have the same number. How many shells does Ann give?"
   Picture: `groups` — a group labelled Ann with 14 shells, a group labelled Ben with 6 shells.
   Answer: 4. Options: 2, 4, 8, 10, 20.
   Trap: 8 (whole-difference: gave the whole gap, so Ben ends with more); 10 (answered-other-question: gave how many each has after); 20 (wrong-operation: added the two groups).
   Given: `{"ask": "to-equal", "a": "Ann", "b": "Ben"}`, givens none; number options.
4. **Difficulty 4.** "Tia has 20 buttons. Leo has 12 buttons. Tia gives Leo 3 buttons. How many more buttons does Tia have now?"
   Picture: none: the statement gives every fact. Hidden scene `groups` — a group labelled Tia with 20 buttons, a group labelled Leo with 12 buttons; the solution draws them after the move, 17 and 15.
   Answer: 2. Options: 2, 5, 8, 14, 32.
   Trap: 5 (ignored-condition: took the 3 from Tia and forgot that Leo gets them); 8 (answered-other-question: gave the gap before the move); 14 (reversed-relation: moved the buttons from Leo to Tia).
   Given: `{"ask": "difference", "a": {"in": "Tia"}, "b": {"in": "Leo"}}`, givens `{"moves": [{"from": "Tia", "to": "Leo", "count": 3}]}`; number options.
5. **Difficulty 5.** "Biscuits move from plate to plate until all three plates hold the same. What is the fewest number of biscuits that must move?"
   Picture: `groups` — plate A with 15 biscuits, plate B with 6, plate C with 9.
   Answer: 5. Options: 4, 5, 9, 10, 30.
   Trap: 9 (whole-difference: moved the whole gap between the fullest and the emptiest plate); 10 (answered-other-question: gave how many each plate holds after); 4 (missed-case: evened out plates A and B and left plate C out).
   Given: `{"ask": "even-out"}`, givens none; number options. A proposed question of `groups`.

## Mistakes
- answered-other-question: gives a group's count, the count after, or the cups in a jug, instead of the gap, the number that moves or the glasses.
- wrong-operation: adds the groups when the question compares them, or takes the glass from the jug once instead of counting glassfuls.
- whole-difference: moves or gives the whole gap between two groups or jugs, where half of it makes them equal.
- ignored-condition: forgets the change a move makes to one of the groups: takes the moved things off one group and leaves the other as it was.
- reversed-relation: names the group with fewer when the question asks for more, or moves things the wrong way.
- kind-too-narrow: compares one kind in each group when the question compares all the things.
- off-by-one: misses or adds one when it counts on from the smaller group, or counts in steps one step too few or too many.
- missed-case: evens out two of three groups and leaves the third out.
- one-clue-only: compares the kinds within one group and leaves out the other group.
- number-from-text: answers with a number the statement gives, such as the things that move.

## Ways
- point: joins each thing of one group to one of the other with a line; the ones left over are the gap. Good from the first task.
- count-in-order: counts each group, then counts on from the smaller number to the bigger, by tens and then ones. Good for how many more and how many to reach.
- act-it-out: moves counters one at a time from the bigger group to the smaller and looks at both after each move. The goal for giving and moving.
- draw: draws the two groups as rows of dots, one under the other, crosses out the extra dots and splits them in half. Good for to-equal and for numbers in words.
- count-in-steps: counts on in the size of the glass, a finger for each glass: 2, 4, 6, 8. The goal for how many glasses.
- try: tries a number to move, then checks both groups. Good for three plates.

## How to explain
Line up the shells of Ann and Ben in two rows, one under the other. The shells that stick out at
the end of Ann's row are the gap. If Ann gives Ben one shell, her row gets one shorter and Ben's
one longer: the gap shrinks by two. So give half the extra shells, and both rows are the same.
For three plates, find how many each plate will hold: the fullest gives, the emptiest takes, and
the fewest that move are the extra ones of the plates that hold too many. For glasses, count the
cups in steps of the glass: 2, 4, 6 … until you reach the jug's cups; the steps are the glasses.

## Pictures
- `groups` draws two to four groups side by side, each with a `holder` (none, tree, bush, plate,
  basket, box, pond, jar), a `label` the statement names — a letter, or a short made-up name for a
  child's things — and `items` `{thing, count}`, one or two kinds a group. picture-kit draws at most
  24 things in a group: every count of a scene, shown or hidden, stays within 24 a group until
  `groups` draws packs of ten. The proposed `{thing, count, packs: true}` draws a count up to 99
  as full packs of ten — a closed box or a bag with ten things in two rows of five — and the loose
  ones beside them, its words saying "4 packs of ten and 7 loose"; then the statement may give
  counts up to 100.
- The picture shows the groups as they are before anything moves; a move the statement tells is
  the givens' `moves`, made in order before the question. Every group the picture shows is one the
  question reads; a third plate is never there for show.
- `containers` draws one to four vessels — jugs, glasses, bottles, buckets — side by side, with the
  unit "cups" on every capacity (never litres or millilitres), `marks: true` or a mark every 2 or 5
  cups, or `amounts: true` to write each amount. One row of levels, the start; no pours drawn for
  these questions. A level between two marks is refused.
- Read-off: no question is read off. The words give each group's counts and each vessel's
  capacity and level before any move, never a gap, a number to move or a count of glasses.
- About three tasks in ten show no picture: two children's things told in words, with a move
  ("gives 3"), or a jug and a glass told in cups. Their scene is still drawn in the solution.
- Never drawn: the things after a move, the things to add, a jug already poured, glasses already
  filled. The solution picture draws the groups or the vessels after the step: 10 and 10 shells,
  10 biscuits on each plate, six full glasses.

## Questions
- `difference` (groups): by how many one selection outnumbers the other; question `{"ask": "difference", "a": <selection>, "b": <selection>}`, each `{"of"?, "not"?, "in"?}` — a kind, a group by its label, or a kind in a group —, the bigger side named first in the statement; givens none, or `{"moves": [{"from", "to", "count", "thing"?}]}`, at most six, made in order before the count; reads every item of the groups it selects from and every group a move touches; answers {number}. It also answers "how many to add to make them the same".
- `which-holder-most`, `which-holder-fewest` (groups): the group with the most or the fewest things of the selection; question members `{"of"?, "not"?}`; givens none or `moves`; every group needs a label; a tie is refused; answers {text} of the label, so text options "A", "B", …, beside which "They all hold the same" stands as a wrong option.
- `to-reach` (groups): how many more things the selection needs to hold `target`; question `{"ask": "to-reach", "target": n, "of"?, "not"?, "in"?}`; givens none or `moves`; a selection past the target is refused; answers {number}.
- `to-equal` (groups): how many things move from the fuller of two groups to the other for them to hold the same — half the gap; question `{"ask": "to-equal", "a": <label>, "b": <label>, "of"?, "not"?}`; givens none or `moves`, made first; reads both groups; an odd gap is refused; answers {number}. This is the "make it equal" of two groups, and picture-kit has it.
- `even-out` (groups, proposed): the fewest things that must move, one group to another, so that every group of the selection holds the same; question `{"ask": "even-out", "of"?, "not"?}` (all things when left out); givens none or `moves`, made first; reads every group of the scene, two to four, each with a label; the answer is the sum, over the groups that hold more than the share, of what they hold above it, the share being the total split equally; a total that does not split equally is refused, and so is a scene where the groups already hold the same; answers {number}.
- `how-many-fills` (containers, proposed): how many times the vessel `of` is filled to the top from the vessel `from`, or how many of its fills bring the vessel `into` from its level to the top; question `{"ask": "how-many-fills", "of": <vessel label or index>, "from"?: <vessel>, "into"?: <vessel>}`, exactly one of `from` and `into`; givens none; reads the first row's level of `from` or `into` and the capacities of both; `of` starts empty each time; a level of `from`, or room left in `into`, that is no whole number of fills is refused; answers {number}.
- `pour-to-equal` (containers, proposed): how many units to pour from vessel `a` into vessel `b` so that both hold the same; question `{"ask": "pour-to-equal", "a": <vessel>, "b": <vessel>}`; givens none; reads the first row's levels and the capacities of both; the answer is half the gap of their levels; refused: an odd gap, `a` holding less than `b`, and `b` with too little room for the pour; answers {number}.
- Every question reads a scene: a task with no scene is refused, so a task told in words keeps its hidden scene.

## Not allowed
- a key of 0 for "how many more" (0 may stand as a wrong option);
- a move that leaves a group with fewer than none, an odd gap to make equal, or a total of three plates that does not split equally;
- more than 24 things in a group in a scene, shown or hidden, and more than three kinds of thing in a task, until `groups` draws packs of ten;
- to-equal and pour-to-equal below difficulty 3; even-out below difficulty 5;
- litres, millilitres or any unit but cups; a level between two marks;
- a group the picture shows that the question does not read;
- children or animals unhappy because they have fewer, sharing that leaves someone out, or animals in a box or a jar.
