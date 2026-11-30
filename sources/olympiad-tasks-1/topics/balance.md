---
id: balance
title: Which is heavier
prerequisites: []
kinds: [balance]
picture: 100
solver: balance
questions: [heaviest, lightest, how-many, heavier]
read_off: [heavier]
answer: both
---

## Idea
A pan balance tips to the heavier side and stays level when both sides weigh
the same. From one or two pictured balances the learner says which thing is
heavier, puts three things in order, finds how many small things weigh as much
as a big one, and finds the one heavier ball among balls that look alike. The
olympiad steps are reading the lower pan as the heavier wherever the thing stands,
joining two balances through the thing they share, and swapping a thing for what
balances it. Nothing is weighed in grams or kilograms: the balances are the only facts.

## The learner can
- read one balance: the lower pan holds the heavier side, left or right;
- read a level balance as "the same weight", and count what balances one thing;
- double what balances one thing: one duck is three chicks, so two ducks are six;
- join two balances through a thing they share: the cat is heavier than the
  rabbit, the rabbit than the mouse, so the cat is the heaviest;
- swap a thing for what balances it: a watermelon is two melons, each melon three
  pears, so the watermelon is six pears;
- find the one heavier ball from two balances, ruling balls out one by one.

## Harder
- one balance → two balances
- two things → three things → five balls that look alike
- the thing asked on the left → on either side, the sides mixed between balances
- only tipped balances → only level balances (counting, then swapping)
- one thing on each pan → several of the same on a pan → two different things on a pan
- the answer read from one balance → joined from two → found by ruling things out
- options that are things → options that are pictures (balances, rows in order)

## Examples
1. Difficulty 1. "The bear is heavier than the fox. Which balance shows this?"
   Picture: choices — five small balances, each with one bear and one fox:
   (A) bear left, fox right, the right pan lower; (B) bear left, fox right,
   level; (C) fox left, bear right, the left pan lower; (D) fox left, bear right,
   the right pan lower; (E) fox left, bear right, level.
   Answer: (D). Options: (A)–(E). Proved by `heavier` (bear, fox) asked of each
   option balance: only (D) answers yes. A read-off task.
   Trap: (A) (misread-balance: took the bear's high pan for the heavier);
   (C) (reversed-relation: chose the balance where the fox is heavier).
2. Difficulty 2. "How many chicks weigh as much as two ducks?"
   Picture: balance — one level balance: 1 duck on the left pan, 3 chicks on the right.
   Answer: 6. Options: 2, 3, 4, 5, 6. Proved by `how-many` (chicks, two ducks).
   Trap: 3 (counted-the-picture-not-the-question: counted the chicks for one
   duck); 5 (wrong-operation: added 3 and 2).
3. Difficulty 3. "Which row goes from the heaviest animal to the lightest?"
   Picture: balance — balance 1: a cat on the left, a rabbit on the right, the left
   pan lower; balance 2: a mouse on the left, a rabbit on the right, the right pan
   lower. Options: choices — five rows of the three animals, left to right:
   (A) mouse, rabbit, cat; (B) cat, mouse, rabbit; (C) cat, rabbit, mouse;
   (D) rabbit, cat, mouse; (E) rabbit, mouse, cat.
   Answer: (C). Options: (A)–(E). Proved by `heaviest` (the cat) and `lightest`
   (the mouse): with three animals the rabbit is in the middle, and only (C) has
   the cat first and the mouse last.
   Trap: (A) (reversed-relation: put the lightest first); (B)
   (misread-balance: read the mouse's high pan in balance 2 as heavier).
4. Difficulty 4. "How many pears weigh as much as the watermelon?"
   Picture: balance — balance 1, level: 1 watermelon on the left, 2 melons on the
   right; balance 2, level: 1 melon on the left, 3 pears on the right.
   Answer: 6. Options: 2, 3, 4, 5, 6. Proved by `how-many` (pears, the watermelon).
   Trap: 5 (wrong-operation: added 2 and 3); 3 (one-clue-only: read balance 2
   alone).
5. Difficulty 5. "Five balls look the same. One ball is heavier than the
   others. The others all weigh the same. Which ball is the heavy one?"
   Picture: balance — five blue balls labelled A to E; balance 1: A and B on the
   left, C and D on the right, the left pan lower; balance 2: A on the left, E on
   the right, level. The solver takes the weights 1, 1, 1, 1 and 2 from the statement.
   Answer: B. Options: balls A, B, C, D, E. Proved by `heaviest`.
   Trap: A (one-clue-only: took the first ball of the lower pan of balance 1);
   C (misread-balance: chose a ball of the high pan).

## Mistakes
- misread-balance: takes the higher pan for the heavier side, or a level balance for a tipped one.
- reversed-relation: orders from lightest to heaviest, or picks the picture where the other thing is heavier.
- one-clue-only: answers from one balance and ignores the other.
- wrong-operation: adds the numbers of two balances (2 + 3) instead of doubling or swapping.
- counted-the-picture-not-the-question: counts the things on a pan when the question asks about two of the other thing.

## Ways
- point: points at each balance and says "heavier" at the lower pan, then reads it as a sentence: "the rabbit is heavier than the mouse". Good in every task.
- chain: writes the sentences in a line, "cat > rabbit > mouse", and reads the ends. The goal for three things.
- swap: replaces a thing by what balances it, one balance at a time, and counts. The goal for level balances.
- act-it-out: puts counters for the chicks under each duck, three for each, and counts them all. Good for doubling.

## How to explain
Hold out your two hands like pans: the hand that goes down holds the heavier thing,
whichever hand it is. Say each balance aloud: "the cat is heavier than the
rabbit". Two sentences that share the rabbit make a line: cat, then rabbit, then
mouse. For a level balance, swap: take the watermelon off and put two melons in
its place, then put three pears in place of each melon, and count the pears.

## Pictures
- balance draws the statement picture: `scales`, one or two balances, each
  `{left, right, tilt, label}` with `tilt` left, right or level and `label` "1"
  or "2" when there are two. A pan holds things: object ids, or balls
  `{"ball": "blue", "label": "A"}` that look alike but for their letters.
  Objects that are alike weigh the same; different objects may weigh anything.
- choices draws options that are pictures: five small `balance` scenes (which
  balance shows a fact), or five small `groups` scenes of one group with no holder,
  one of each thing, left to right in the order of `items` (rows in order).
  Not yet, so `choices` is not among the kinds of the header: the solver
  `balance` reads only balances and answers a thing, a number or a truth, never
  the letter of a picture of options, so no such task can be proved. Examples 1
  and 3 wait for a solver that asks its question of each option scene; until
  then the options are things, words or numbers.
- A task whose answer is a thing has five things to choose from; when the
  balances hold only two or three things, the options are pictures or a number.
- Every task shows its picture; the statement does not repeat what the balances
  show, and gives only what they cannot ("one ball is heavier, the others weigh
  the same").
- Read-off: `heavier` asked of each option balance ("which balance shows that the
  bear is heavier?") is read-off: reading one balance is the skill, and each
  option's alt says which pan is lower. Such tasks are at most a quarter of the
  topic's tasks. `heavier` asked of the statement's balances, and every other
  question, keeps its key step out of both the picture and the alt.
- Never draw a weight in grams or kilograms, nor a balance that answers the
  question (two ducks against six chicks).
- The solution picture draws the balance the solution reaches: two ducks against
  six chicks, level; the watermelon against six pears, level; the animals in a row
  from heaviest to lightest.

## Questions
- `heaviest`, `lightest` (balance): the thing that is the heaviest or the lightest in every weighing that agrees with the balances; givens the weights the statement gives, if any (1, 1, 1, 1, 2 for look-alike balls); reads every balance. A row in order is proved by both.
- `how-many` (balance): how many of one thing weigh as much as a set of things, a whole number; givens none; reads every balance.
- `heavier` (balance): whether one thing is heavier than another, a truth; givens none; reads every balance. A "which balance shows it" task asks it of each option scene, and exactly one answers yes.

## Not allowed
- more than two balances, or more than three different things but for five look-alike balls;
- grams, kilograms or any number of weight, in the picture or the statement;
- a balance whose tilt contradicts another balance or the statement (the solver finds no weights);
- a key the balances do not prove: every task's answer holds for every weighing that agrees with the picture;
- animals on a balance in a way that looks unkind, or people on a balance.
