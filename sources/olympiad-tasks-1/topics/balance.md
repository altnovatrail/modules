---
id: balance
title: Which is heavier
prerequisites: []
kinds: [balance]
picture: 100
solver: balance
questions: [heaviest, lightest, how-many]
read_off: []
answer: both
limits: {balances: 2}
---

## Idea
A pan balance tips to the heavier side and stays level when both sides weigh
the same. From one or two pictured balances the learner says which thing is
heavier, finds the heaviest or the lightest of three things, finds how many
small things weigh as much as a big one, and finds the one heavier ball among
balls that look alike. The olympiad steps are reading the lower pan as the
heavier wherever the thing stands, joining two balances through the thing they
share, and swapping a thing for what balances it. Nothing is weighed in grams or
kilograms: the balances are the only facts.

## The learner can
- read one balance: the lower pan holds the heavier side, left or right;
- read a level balance as "the same weight", and count what balances one thing;
- double what balances one thing: one duck is three chicks, so two ducks are six;
- join two balances through a thing they share: the dog is heavier than the
  cat, the cat than the hen, so the hen is the lightest;
- swap a thing for what balances it: a melon is two pineapples, each pineapple
  three pears, so the melon is six pears;
- find the one heavier ball from two balances, ruling balls out one by one.

## Harder
- one balance → two balances
- two things → three things → five balls that look alike
- the thing asked on the left → on either side, the sides mixed between balances
- only tipped balances → only level balances (counting, then swapping)
- one thing on each pan → several of the same on a pan → two different things on a pan
- the answer read from one balance → joined from two → found by ruling things out
- options that are the things on the balances → with "It cannot be told" among
  them, the key where two balances leave a tie open

## Examples
1. Difficulty 1. "Which animal is heavier, the fox or the bear?"
   Picture: balance — one balance: a fox on the left pan, a bear on the right
   pan, the right pan lower.
   Given: `{"ask": "heaviest"}`, no givens; options the things bear, fox and
   rabbit, the text "They weigh the same" and `{"undecided": true}`.
   Answer: bear. Options: bear, fox, They weigh the same, It cannot be told, rabbit.
   Trap: fox (misread-balance: took the fox's high pan for the heavier);
   They weigh the same (misread-balance: read the tipped balance as level).
2. Difficulty 2. "How many chicks weigh as much as two ducks?"
   Picture: balance — one level balance: 1 duck on the left pan, 3 chicks on the right.
   Given: `{"ask": "how-many", "of": "animal.chick", "balance": ["animal.duck", "animal.duck"]}`,
   no givens; number options.
   Answer: 6. Options: 2, 3, 4, 5, 6.
   Trap: 3 (counted-the-picture-not-the-question: counted the chicks for one
   duck); 5 (wrong-operation: added 3 and 2).
3. Difficulty 3. "Which animal is the lightest?"
   Picture: balance — balance 1: a dog on the left, a cat on the right, the left
   pan lower; balance 2: the cat on the left, a hen on the right, the left pan
   lower. The cat stands on the high pan of one balance and the low pan of the
   other.
   Given: `{"ask": "lightest"}`, no givens; options the things dog, cat and hen,
   `{"undecided": true}` and the text "They weigh the same".
   Answer: hen. Options: dog, cat, hen, It cannot be told, They weigh the same.
   Trap: cat (one-clue-only: read balance 1 alone, where the cat is the
   lighter); dog (reversed-relation: chose the heaviest).
4. Difficulty 4. "How many pears weigh as much as the melon?"
   Picture: balance — balance 1, level: 1 melon on the left, 2 pineapples on the
   right; balance 2, level: 1 pineapple on the left, 3 pears on the right.
   Given: `{"ask": "how-many", "of": "fruit.pear", "balance": ["fruit.melon"]}`,
   no givens; number options.
   Answer: 6. Options: 2, 3, 4, 5, 6.
   Trap: 5 (wrong-operation: added 2 and 3); 3 (one-clue-only: read balance 2
   alone).
5. Difficulty 5. "Five balls look the same. One ball is heavier than the
   others. The others all weigh the same. Which ball is the heavy one?"
   Picture: balance — five blue balls labelled A to E; balance 1: A and B on the
   left, C and D on the right, the left pan lower; balance 2: A on the left, E on
   the right, level.
   Given: `{"ask": "heaviest"}`, givens `{"weights": [1, 1, 1, 1, 2]}`, the
   weights the statement tells; options the five balls as things,
   `{"thing": {"ball": "blue", "label": "A"}}` and so on.
   Answer: B. Options: balls A, B, C, D, E.
   Trap: A (one-clue-only: took the first ball of the lower pan of balance 1);
   C (misread-balance: chose a ball of the high pan).

## Mistakes
- misread-balance: takes the higher pan for the heavier side, a level balance for a tipped one, or a tipped balance for one that tells nothing.
- reversed-relation: gives the heaviest when the question asks for the lightest, or the other way round.
- one-clue-only: answers from one balance and ignores the other.
- wrong-operation: adds the numbers of two balances (2 + 3) instead of doubling or swapping.
- counted-the-picture-not-the-question: counts the things on a pan when the question asks about two of the other thing.
- off-by-one: takes one thing too many or too few off a pan when it swaps or takes away, as 5 - 2 carrots where one carrot sits beside the rabbit.
- number-from-text: answers with a count the picture shows, such as the two pineapples, not the number worked out.
- judged-by-look: takes the pan with more or bigger things for the heavier, not the lower pan.
- missed-case: leaves a thing on a pan out of the count, such as the notebook packed with the books or one of two apples beside the melon.
- guessed-undecided: picks one of the things that may be heaviest when the balances do not decide.

## Ways
- point: points at each balance and says "heavier" at the lower pan, then reads it as a sentence: "the cat is heavier than the hen". Good in every task.
- chain: writes the sentences in a line, "dog > cat > hen", and reads the ends. The goal for three things.
- swap: replaces a thing by what balances it, one balance at a time, and counts. The goal for level balances.
- act-it-out: puts counters for the chicks under each duck, three for each, and counts them all. Good for doubling.

## How to explain
Hold out your two hands like pans: the hand that goes down holds the heavier thing,
whichever hand it is. Say each balance aloud: "the dog is heavier than the
cat". Two sentences that share the cat make a line: dog, then cat, then
hen. For a level balance, swap: take the melon off and put two pineapples in
its place, then put three pears in place of each pineapple, and count the pears.

## Pictures
- balance draws the statement picture: `scales`, one or two balances, each
  `{left, right, tilt, label}` with `tilt` left, right or level and `label` "1"
  or "2" when there are two. A pan holds things: object ids, or balls
  `{"ball": "blue", "label": "A"}` that look alike but for their letters.
  Objects that are alike weigh the same; different objects may weigh anything.
- No picture options: the solver reads balances only and answers a thing or a
  number, never the letter of a picture, so "which balance shows it" and rows
  in order are not asked. Options are things, numbers, "It cannot be told",
  and texts such as "They weigh the same" that never answer.
- A task whose answer is a thing has five options, each wrong one a mistake of
  Mistakes; when the balances hold only two or three things, the others are "It
  cannot be told", "They weigh the same" or a third thing weighed on the
  balances — two things on one pan —, never a thing on no balance.
- Every task shows its picture; the statement does not repeat what the balances
  show, and gives only what they cannot ("one ball is heavier, the others weigh
  the same").
- Read-off: the topic has no read-off question. The alt says which pan is lower
  ("the right pan is lower"), as the picture does; reading that pan is the
  first step, and no question is answered by one balance read alone but for
  difficulty 1. Every question keeps its key step — joining, swapping, counting
  — out of both the picture and the alt. A read-off question, where one comes,
  is at most a quarter of the topic's tasks.
- Never draw a weight in grams or kilograms, nor a balance that answers the
  question (two ducks against six chicks).
- The solution picture draws the balance the solution reaches: two ducks against
  six chicks, level; the melon against six pears, level; the dog against
  the hen, the dog's pan lower.

## Questions
- `heaviest`, `lightest` (balance): the thing that is the heaviest or the lightest in every weighing with whole weights that agrees with every balance; question `{"ask": "heaviest"}` or `{"ask": "lightest"}`, no members; givens none, or `{"weights": [1, 1, 1, 1, 2]}`, the weights the statement gives, one to each different thing in some order (at least as many weights as things), as for look-alike balls; reads every balance; the answer {thing}, so the options are things as the scene writes them (`"animal.hen"`, `{"ball": "blue", "label": "B"}`). Where a tie is possible, the proof is "it cannot be told", which `{"undecided": true}` matches; balances that contradict each other prove nothing.
- `how-many` (balance): how many of one thing weigh as much as a set of things, a whole number; question `{"ask": "how-many", "of": "fruit.pear", "balance": ["fruit.melon"]}`, `of` the thing counted and `balance` the things on the other side (up to 8, repeats for "two ducks"), each on some balance; givens none; reads every balance; the answer {number}, so number options. A count that is no whole number, or differs between weighings, proves nothing.
- Every question reads a scene: a task with no scene is refused. At most 7 different things stand on the balances; a thing the question names that is on no balance is refused.

## Not allowed
- more than two balances, or more than three different things but for five look-alike balls;
- grams, kilograms or any number of weight, in the picture or the statement;
- a balance whose tilt contradicts another balance or the statement (the solver finds no weights);
- a key the balances do not prove: every task's answer holds for every weighing that agrees with the picture;
- picture options, such as "which balance shows it" or rows of things in order: the solver answers none of them;
- animals on a balance in a way that looks unkind, or people on a balance.
