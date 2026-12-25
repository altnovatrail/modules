---
id: weighings
title: Weighings
prerequisites: [shape-sums]
kinds: [balance, bits]
picture: 70
solver: [balance, bits]
questions: [odd-one, suspects, fewest-weighings, first-weighing, most-things, fewest, totals]
read_off: []
answer: both
limits: {balances: 3, "asks:totals": {most: 0, until: 2}, "asks:most-things": {most: 0, until: 2}}
told:
  - {says: "three (equal )?heaps", until: 2}
---

## Idea
Some things look alike, and one of them is a little lighter, or heavier. A balance with no weights finds it. The
step of the topic: a balance has three answers, not two. The left pan is lower, the right pan is lower, or the pans
are level, and level speaks of the things that lie beside the balance. So 9 coins go in three heaps of 3: two heaps
on the pans, one beside. Whatever the balance shows, only 3 coins are left; the next weighing, one against one and
one beside, finds the coin. Two weighings are sure for 9, three for 27, and for any number between, such as 10 or
20, three as well: each weighing leaves the largest of the three heaps in the unluckiest case. "Sure" is the second
idea: one weighing may find the coin by luck, but luck does not count. Turned round, it asks how many things two or
three weighings can serve. The third part of the topic is weights: with a weight on the thing's own pan the balance
takes away: 9 grams against the thing and 1 gram beside it weigh 8. Of 1, 3 and 9 grams that gives every whole
number from 1 to 13. Grade 2 read the odd ball of six or seven from two balances with the balls all on the pans,
and grade 3 left the question out. What one thing weighs, told by equalities, is shape-sums'; two players, or a
target of moves with jugs, are other topics'.

## The learner can
- say which things can still be the different one after a weighing, tilted or level;
- join two or three weighings and cross out what each rules out;
- make three heaps as equal as can be, the two on the pans the same;
- follow each of the three answers of the balance, and go on with the unluckiest;
- tell a number of weighings that may be enough from one that is sure to be;
- say how many things one, two or three weighings can serve;
- put weights on both pans, and count or list what they can weigh.

## Harder
- who is different: two level weighings, one thing never weighed (1) → one tilted and one level, two or three never
  weighed (2) → eight things or more that change pans between the weighings (2, 3) → three weighings, and nobody
  knows whether the thing is lighter or heavier (4)
- how many can still be the one: after a level weighing (1) → after a tilted and a level one (2)
- how many weighings are sure: 3 or 4 things (1), 8 or 9 (2) → 10 to 27 (3) → after a weighing already made
  (3, 4) → up to 81 (4)
- how many on each pan first: 8 or 9 things (2) → 26 or 27 (3)
- the most things: for two or three weighings (3) → with a level weighing already made (4, 5)
- weights: the fewest that level a thing, both pans allowed, of three or four weights (2) → of five or six (3, 4);
  how many different masses, the weights on one pan (3) → on both pans (5)
- the 26 tasks, about: 6 who is different, 3 how many can still be, 6 how many weighings, 2 how many on a pan, 3
  the most things, 6 of weights. The first two sorts and the weights always have a picture, and so have the
  tasks where a weighing has been made: about 18 in all.
- stories: marbles, beads, buttons, keys, shells, wooden eggs, gifts with one toy too few, pots of honey one of
  which is short, teapots with one empty, tennis balls, chocolate coins; a baker, a postman, a toy maker.

## Examples
1. **Difficulty 1.** "Nine balls have the letters A to I. One of them is a little heavier, and the other eight
   weigh the same. The picture shows two weighings. Which ball is the heavy one?"
   Picture: balance — balance 1, level: yellow balls A, B, C on the left, D, E, F on the right; balance 2, level:
   A and G on the left, B and H on the right. Solution: ball I against ball A, the pan with I lower.
   Answer: I (balance 1 clears A to F, balance 2 clears G and H, and I is the one left).
   Options: ball C, ball F, ball G, ball I, It cannot be told.
   Trap: C, F (stopped-early: reads balance 2 alone, and takes a ball that lies beside it); G (missed-case:
   leaves out ball I, which is on no pan, and takes one weighed a single time); It cannot be told
   (misread-balance: takes level balances for ones that tell nothing).
   Given: `{"ask": "odd-one"}`, givens `{"odd": "heavier", "beside": [{"ball": "yellow", "label": "I"}]}`; options
   the balls as things and `{"undecided": true}`.
2. **Difficulty 2.** "Among 8 marbles that look alike, one is a little heavier than the others. Mina has a
   balance and no weights. She wants to be sure to find the heavy marble, whatever the balance shows. What is the
   smallest number of weighings that is enough?"
   No picture and no scene: the solver reads the givens. Solution: balance — 3 green balls against 3, level, and
   the words tell of the 2 beside.
   Answer: 2 (3 and 3 on the pans, 2 beside; then one against one of the heap that is left).
   Options: 1, 2, 3, 4, 7.
   Trap: 1 (lucky-case: hopes that the first weighing finds it, one against one); 3 (two-heaps-only: 4 and 4,
   then 2 and 2, then 1 and 1); 4 (first-found-not-best: weighs the marbles in twos, one against one); 7
   (first-found-not-best: weighs one marble against each of the others).
   Given: `{"ask": "fewest-weighings"}`, givens `{"things": 8, "odd": "heavier"}`.
3. **Difficulty 3.** "The gem stays on the left pan. There is only one of each weight, and weights may stand on both
   pans. What is the smallest number of weights that makes the balance level?"
   Picture: bits, look weights — a gem labelled 23 g on the left pan; weights of 1, 2, 4, 8 and 16 g beside the
   balance. Solution: the gem and 1 g on the left, 8 g and 16 g on the right, level.
   Answer: 3 (8 + 16 = 24 = 23 + 1; two weights never make it).
   Options: 1, 2, 3, 4, 5.
   Trap: 1 (stopped-early: counts only the weight beside the gem); 2 (misread-balance: takes 8 and 16 against
   the gem for level, though that pan is a little lower); 4 (first-found-not-best: 16, 4, 2 and 1, all on the
   other pan); 5 (first-found-not-best: a way with all five, 4 beside the gem and the rest on the other pan).
   Given: `{"ask": "fewest"}`, no givens.
4. **Difficulty 4.** "One of Kofi's coins is false: it is lighter than the others, which all weigh the same. The
   picture shows his first weighing. The rest of his coins lie beside the balance. After it, two more weighings are
   sure to find the false coin. What is the largest number of coins Kofi can have in all?"
   Picture: balance — one level balance: 5 coins on the left pan, 5 on the right. Solution: 3 coins against 3,
   level, told as the second weighing, with 3 beside.
   Answer: 19 (level: the false coin is beside; two weighings serve 3 × 3 = 9 coins; 5 + 5 + 9 = 19).
   Options: 9, 13, 14, 15, 19.
   Trap: 9 (stopped-early: gives only the coins beside the balance); 13 (stopped-early: goes on by one weighing
   and not by two, 10 + 3); 14 (two-heaps-only: halves 4, then 2, with no heap beside, 10 + 4); 15
   (first-found-not-best: weighs one against one two times, with one coin left over, 10 + 5).
   Given: `{"ask": "most-things"}`, givens `{"weighings": 2, "odd": "lighter"}`.
5. **Difficulty 5.** "Hana weighs backpacks before a long walk. Each weighs a whole number of kilograms, and no
   two weigh the same. She has only the three weights in the picture, in kilograms too. She puts a backpack on
   one pan. Then one, two or all three weights must make the balance level. They may stand on either pan, beside
   the backpack too. What is the largest number of backpacks she can weigh in this way?"
   Picture: bits, look weights — nothing on the pans; weights of 2, 3 and 8 kg beside the balance. Solution: a
   backpack of 7 kg with 3 kg on the left, 2 kg and 8 kg on the right, level; the list stands
   in words.
   Answer: 11 (2, 3, 8; 5, 10, 11, 13; 1 = 3 − 2, 6 = 8 − 2, 7 = 2 + 8 − 3, 9 = 3 + 8 − 2; 5 and 3 come a
   second time as 8 − 3 and 8 − 3 − 2).
   Options: 3, 6, 7, 11, 13.
   Trap: 3 (stopped-early: takes each weight alone); 6 (missed-case: one weight or two on the other pan, and
   never all three); 7 (missed-case: leaves out the weights beside the backpack); 13 (double-count: counts all 13
   ways, though 3 and 5 come two times).
   Given: `{"ask": "totals", "pans": "both"}`, no givens.

## Mistakes
- two-heaps-only: puts all the things on the two pans, half and half, and forgets the heap beside the balance.
- lucky-case: counts on luck: the first weighing finds the thing at once.
- first-found-not-best: takes the first way that works, one against one or all the weights on one pan, and does
  not ask for fewer.
- missed-case: leaves out a case: the level balance, the thing beside it, the weights on the thing's own pan.
- misread-balance: takes the higher pan for the heavier side, a level balance for one that tells nothing, or a
  tilted one for level.
- stopped-early: gives what one weighing leaves, or only the things beside the balance.
- unequal-heaps: puts more things on one pan than on the other, so that the tilt tells nothing.
- double-count: counts a mass that two ways weigh two times.

## Ways
- three-heaps: makes three heaps, two equal ones for the pans and one beside, all as equal as can be. The goal
  of the topic.
- worst-case: asks after each weighing which answer leaves the most things, and goes on with that one.
- mark-off: writes the letters of all the things, and crosses out those that a weighing clears. The goal for
  weighings already drawn.
- grow-a-tree: draws three branches for a weighing — left lower, right lower, level — and writes at each end which
  things are left.
- make-a-table: lists the masses in order and writes the weights for each on two pans. Good for "how many
  different".
- act-it-out: plays it with buttons, one of them marked underneath. Good for a first try.

## How to explain
Ask the balance a good question. If all the things lie on the two pans, it can only say "here" or "there". But it
can say a third thing: "level", and then the one you look for is lying beside it! So keep a heap beside, as big as
the heaps on the pans. After every weighing think of the unluckiest answer: which heap is the largest that may be
left? Go on with that heap as before. Do not count on luck, for "sure" means whatever comes. With weights,
remember that a weight may also stand next to the thing: then it is taken away, not added.

## Pictures
- balance draws one to three weighings, each `{left, right, tilt, label}`, labelled "1" to "3" when there are two
  or more. The things are balls `{"ball": "yellow", "label": "A"}` with a letter each, or, for one weighing, coins
  or other objects all alike. A pan holds up to 8; on three balances at most 3, so that the letters stay large on
  a phone. Only a ball, a shape or a card bears a letter, so an object of the list, a coin or a shell, stands in a
  single weighing alone. A marble or a bead is a ball, and with letters the statement says "ball" too, as the options do. All things that look alike in one task have one colour.
- What lies beside the balance is not drawn: the statement names it, "ball G was never weighed", or tells how
  many there are.
- bits draws the weights, look "weights": two to six weights, each at most 3 digits, beside the balance, and the
  thing with its mass on the left pan, all in g or all in kg. A pan holds at most 4 things, the thing itself one. A
  weight shows its number alone: the unit stands on the thing's label, and with no thing drawn the statement says it.
  Where the question is what masses can be weighed, no thing is drawn.
- The picture's words name each ball on each pan and say which pan is lower; they never say which ball is light.
  They also count the things that look alike on a pan, "5 coins", so with one tilted weighing of things without
  letters `suspects` would be given away: draw letters there. After a level weighing, let the number beside
  differ from the number on a pan.
- About eight tasks have no picture: "how many weighings", "how many on each pan" and "the most things" before
  anything is weighed. They have no scene, as the solver's givens say all; the solution draws the first weighing.
- The solution's picture is the weighing that settles it, or the weights where they stand. No question is read
  off.

## Questions
The first five read a balance by one rule. All the things weigh the same but one, which is lighter or heavier as
`odd` of the givens says. A tilted weighing leaves the things of the pan where such a one would be; a level one
leaves those beside it. A scene is one to three weighings with things alike but for their labels: each with its
own label, a card what it holds, or, in a single weighing only, none labelled. Refused: a weight, an empty place or
a "?" on a pan; two pans of one weighing with different numbers of things; a labelled thing twice in one
weighing; things of two sorts.
Weighings that no single odd thing explains are not proved, and have no candidates.
- `odd-one` (balance): which thing is the different one; no members; givens `{"odd": "lighter" |
  "heavier" | "either", "beside": [things]}`, `beside`, optional, 1 to 8 labelled things that the statement says
  were never weighed; "either" when nobody knows which it is. Reads every balance; the things of a scene all
  labelled, 3 to 16 with those beside. The answer {thing}, one thing left even if it could be lighter or heavier.
  Where two or more things can be the one, not proved, each of them a candidate, so that "It cannot be told"
  matches. Refused too: a thing of `beside` that is on a pan. Example 1 answers I. With "either", A and B against C
  and D, the left pan lower, then A and C against B and E, the left pan lower: only a heavier A fits, so A.
- `suspects` (balance): how many things can still be the different one after the weighings drawn; no
  members; givens `{"odd": "lighter" | "heavier", "things": 9}`, `things` all there are, 2 to 100, those on no pan
  lying beside. Reads every balance; the answer {number}, from 1. Refused: `things` fewer than stand on the pans.
  Example: 9 things, A, B, C level with D, E, F: 3.
- `fewest-weighings` (balance): the fewest weighings that are sure to find the different one,
  whatever the balance shows; no members; givens `{"things": 8, "odd": "lighter" | "heavier"}`, `things` 2 to
  10 000. With no scene it starts from the beginning: the least w for which 3 taken w times as a factor is at
  least `things`: 2 or 3 things 1, 4 to 9 things 2, 10 to 27 things 3, 28 to 81 things 4. With a scene the
  weighings drawn are made, and it answers how many more are needed, by the same rule for the things `suspects`
  counts. The answer {number}, from 1; refused when only one thing is left. Example: 20 things, 7 against 7 drawn,
  the left pan lower, "heavier": 7 are left, so 2 more.
- `first-weighing` (balance): how many things go on each pan in the first weighing, so that the
  fewest weighings are sure to be enough; no members; givens as for `fewest-weighings`; no scene; the answer
  {number}. Refused with a scene, and when more than one number does it, so it serves 2, 3, 8, 9, 26, 27, 80 and
  81 things alone.
  Example: 26 things, 9 on each pan and 8 beside: 9.
- `most-things` (balance): the largest number of things among which so many weighings are sure to
  find the different one; no members; givens `{"weighings": 2, "odd": "lighter" | "heavier"}`, `weighings` 1 to 8.
  With no scene 3, 9, 27, 81 and on. With a scene of one level weighing, `weighings` counts those still to come,
  and the answer is the things on both pans and the most that may lie beside; refused: a tilted weighing, two or
  more of them. The answer {number}. Example 4 answers 19.
- `fewest` (bits): the fewest weights that level the thing, on both pans; no members, no givens; reads every weight
  and the mass; the answer {number}. Every weight must lie beside the balance.
- `totals` (bits): how many different whole masses, from 1 up, the weights weigh; `{"ask": "totals", "pans": "one"
  | "both"}`, "one" for weights on the other pan only; no givens; reads the weights; the answer {number}. Refused
  when a thing is drawn. Weights of 2, 3 and 8 give 7 and 11.
- Which weights level the thing is not asked: `make` of bits reads cards, lamps and rods, and refuses weights.
- What the solver does not prove, the words must tell: that all the others weigh the same, that there are no
  weights, and for `fewest` and `totals` whether the thing's own pan may be used. `fewest` always allows both pans,
  so the statement says so.

## Not allowed
- the different thing's kind left open, "lighter or heavier", in a question of how many weighings; two false
  things; a proof that fewer weighings cannot do;
- "how many weighings" where luck is meant: the statement says "sure" and what is known of the odd one;
- the rule "make three heaps" in the statement after difficulty 2, and never the heaps of the task itself;
- more than 81 things, more than four weighings, more than three drawn; for `totals` more than three weights;
- one tilted balance to read, or two balances with at most seven balls, all of them on the pans: grade 2 asks that;
- the most things, or how many different masses, before difficulty 3;
- the grams of one thing worked out from equalities: shape-sums;
- scales that show a number; a "yes or no" answer; "left" or "right" as the whole answer;
- people or animals on a pan; a false coin as a crime: it is a toy maker's slip, a chocolate coin, a game.
