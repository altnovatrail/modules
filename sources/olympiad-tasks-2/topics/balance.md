---
id: balance
title: Balances and swaps
prerequisites: []
kinds: [balance]
picture: 90
solver: balance
questions: [heaviest, lightest, how-many]
read_off: []
answer: both
limits: {balances: 3}
---

## Idea
A pan balance tips to the heavier side and stays level when both sides weigh
the same. Grade 2 reads up to three balances at once and works with what they
say together. The learner finds the heaviest or the lightest of up to four
things, counts how many small things weigh as much as several big ones, takes
the same thing off both pans, swaps a thing for what balances it through two or
three balances, and finds the one odd ball among up to seven that look alike.
The olympiad steps are swapping one balance into the next, taking the same
thing off both pans so that the balance stays level, comparing two things
through a third that balances both, and seeing when the balances do not decide.
Nothing is weighed in grams or kilograms: the balances are the only facts, and
"3 lemons" means adding the count for one lemon three times.

## The learner can
- read every balance: the lower pan holds the heavier side, wherever it is;
- count what balances one thing and add it again for each copy: one lemon is
  5 strawberries, so 3 lemons are 5 + 5 + 5 strawberries;
- take the same thing off both pans of a level balance: a goat and 2
  apples against 7 apples leaves the goat against 5;
- swap a thing for what balances it, one balance after another, and count the
  small things at the end;
- add the parts of a mixed pan after a swap: a melon is a pineapple and
  2 pears, a pineapple is 4 pears, so the melon is 4 + 2 pears;
- compare two things through a third: the thing that more blocks balance is
  the heavier;
- join three tipped balances into one line of four things and read its ends;
- find the one lighter or heavier ball of six or seven in two weighings, ruling
  out a pan that is level or a pan that the odd ball cannot be on;
- say "it cannot be told" when two things could each be the heaviest.

## Harder
- one balance → two balances → three balances
- level balances: count → take the same thing off both pans → swap through two
  balances → through three
- how many for one thing → for two or three of it → for a mixed pan (a
  melon and a pineapple)
- tipped balances: a line of three things → four things over three balances →
  a tipped and a level balance mixed, one thing compared through what
  balances it
- one thing on each pan → several of one thing → two different things on a pan
- five look-alike balls → six or seven, the odd ball heavier or lighter
- options that are things on the balances → "It cannot be told" among them →
  "It cannot be told" as the key where the balances leave a tie

## Examples
1. **Difficulty 1.** "One lemon weighs as much as 5 strawberries. How many
   strawberries weigh as much as 3 lemons?"
   Picture: none: the statement gives every fact; hidden scene balance — one
   level balance, 1 lemon on the left pan, 5 strawberries on the right.
   Solution picture: 3 lemons against 15 strawberries, level.
   Answer: 15. Options: 5, 8, 10, 15, 20.
   Trap: 5 (number-from-text: gave the strawberries for one lemon); 8
   (wrong-operation: added 5 and 3).
   Given: `{"ask": "how-many", "of": "fruit.strawberry", "balance":
   ["fruit.lemon", "fruit.lemon", "fruit.lemon"]}`, no givens; number options.
2. **Difficulty 2.** "How many apples weigh as much as the goat?"
   Picture: balance — one level balance: a goat and 2 apples on the
   left pan, 7 apples on the right.
   Answer: 5. Options: 2, 5, 6, 7, 9.
   Trap: 7 (missed-case: left the two apples beside the goat out); 9
   (wrong-operation: added 2 and 7); 6 (off-by-one: took one apple off
   each pan, not two).
   Given: `{"ask": "how-many", "of": "fruit.apple", "balance":
   ["animal.goat"]}`, no givens; number options.
3. **Difficulty 3.** "Which toy is the heaviest?"
   Picture: balance — balance 1, level: a robot on the left, 6 blocks on the
   right; balance 2, level: a teddy on the left, 4 blocks on the right. All the
   blocks look alike.
   Answer: robot. Options: robot, teddy, blocks, They weigh the same, It
   cannot be told.
   Trap: teddy (reversed-relation: chose the toy that fewer blocks balance);
   They weigh the same (misread-balance: took two level balances to mean that
   the robot and the teddy weigh the same).
   Given: `{"ask": "heaviest"}`, no givens; options the things `"toy.robot"`,
   `"toy.teddy"` and `"toy.blocks"`, the text "They weigh the same" and
   `{"undecided": true}`.
4. **Difficulty 4.** "How many pears weigh as much as 2 melons?"
   Picture: balance — balance 1, level: a melon on the left, a pineapple
   and 2 pears on the right; balance 2, level: a pineapple on the left, 4
   pears on the right.
   Answer: 12. Options: 6, 7, 8, 12, 16.
   Trap: 6 (stopped-early: swapped one melon and stopped); 8 (missed-case:
   swapped the pineapples and left out the pears beside them).
   Given: `{"ask": "how-many", "of": "fruit.pear", "balance":
   ["fruit.melon", "fruit.melon"]}`, no givens; number options.
5. **Difficulty 5.** "Six balls look the same. One ball is lighter than the
   others. The others all weigh the same. Which ball is the light one?"
   Picture: balance — six green balls labelled A to F; balance 1: A, B and C
   on the left, D, E and F on the right, the left pan lower; balance 2: D on
   the left, E on the right, level.
   Answer: F. Options: balls A, C, D, E, F.
   Trap: A (reversed-relation: looked for the light ball on the lower pan); D
   (one-clue-only: took a ball of the higher pan of balance 1 and did not read
   balance 2).
   Given: `{"ask": "lightest"}`, givens `{"weights": [2, 2, 2, 2, 2, 1]}`, the
   weights the statement tells; options the balls as things,
   `{"ball": "green", "label": "A"}` and so on.

## Mistakes
- misread-balance: takes the higher pan for the heavier side, a level balance for a tipped one, or two level balances for "the things weigh the same".
- reversed-relation: gives the heaviest when the question asks for the lightest, or looks for a light ball on the lower pan.
- one-clue-only: answers from one balance and leaves out the others.
- wrong-operation: adds the numbers of two balances (5 + 3) where it adds one count again for each copy, or swaps.
- counted-the-picture-not-the-question: counts the things on a pan when the question asks about two or three of the other thing.
- number-from-text: answers with a count the statement or the picture gives, such as the strawberries for one lemon.
- off-by-one: takes one thing too many or too few off a pan.
- missed-case: leaves a thing out of the count, such as the apples beside the goat or the pears beside the pineapple.
- stopped-early: gives the count after the first swap, or for one thing when the question asks for two.
- judged-by-look: takes the pan with more or bigger things for the heavier, not the lower pan.
- guessed-undecided: picks one of the things that may be heaviest when the balances do not decide.

## Ways
- point: points at each balance and says it as a sentence: "the robot weighs as much as 6 blocks". Good in every task.
- chain: writes the sentences of tipped balances in one line, "dog > cat > hen > mouse", and reads its ends. The goal for three tipped balances.
- swap: puts in place of a thing what balances it, or takes the same thing off both pans, one balance at a time, and counts. The goal for level balances.
- count-in-steps: counts on by the count for one thing, a finger for each copy: 5, 10, 15. Good for two or three of a thing.
- mark-off: crosses out the balls a level pan or a heavier pan rules out, until one is left. The goal for the odd ball.
- act-it-out: puts counters for the small things under each big one and counts them all. Good for checking a swap.

## How to explain
Say each balance aloud as a sentence. A level balance says "weighs as much as":
the melon weighs as much as a pineapple and 2 pears. Now swap: take the
pineapple off in your mind and put 4 pears in its place. The balance stays
level, so the melon is 4 pears and 2 more. For two melons, count it
twice. When the same thing sits on both pans, take one off each pan: the
balance stays level and is easier to read. For the odd ball, a level pan holds
only ordinary balls, and a light ball always lifts its pan.

## Pictures
- balance draws the statement picture: `scales`, one to three balances, each
  `{left, right, tilt, label}` with `tilt` left, right or level and `label`
  "1" to "3" when there are two or more. A pan holds up to 8 things: object
  ids, shapes, or balls `{"ball": "green", "label": "A"}` that look alike but
  for their letters. Objects that are alike weigh the same; different objects
  may weigh anything.
- At most four different things stand on the balances, but for look-alike balls
  (at most seven) with the weights the statement gives as `givens.weights`.
- The solver tries whole weights from 1 up to 12 for four things or fewer (9
  for five, 7 for six or seven) when the statement gives none, so the heaviest
  thing weighs at most 12 of the lightest: a melon may be 12 pears, never
  16. A swap chain that needs more makes the solver find no weights.
- Options are things on the balances, numbers, "It cannot be told", and texts
  such as "They weigh the same" that never answer. When the balances hold only
  two or three things, a wrong option is one of those texts, never a thing on
  no balance.
- No picture options: the solver answers a thing or a number, never the letter
  of a picture.
- About one task in ten goes without a picture: a how-many task told in words,
  "One lemon weighs as much as 5 strawberries". Its hidden scene is the balance
  the statement tells.
- Read-off: the topic has no read-off question. The alt says which pan is lower
  or that the pans are level, as the picture does; every question keeps its key
  step — swapping, taking off, joining, ruling out — out of both the picture and
  the alt.
- Never draw a weight in grams or kilograms, nor a balance that answers the
  question (two melons against twelve pears).
- The solution picture draws the balance the solution reaches: 3 lemons
  against 15 strawberries, level; the goat against 5 apples, level; the
  robot against the teddy, the robot's pan lower; ball F alone, the lighter.

## Questions
- `heaviest`, `lightest` (balance): the thing that is the heaviest or the lightest in every weighing with whole weights that agrees with every balance; question `{"ask": "heaviest"}` or `{"ask": "lightest"}`, no members; givens none, or `{"weights": [2, 2, 2, 2, 2, 1]}`, the weights the statement gives, one to each different thing in some order, at least as many as the things; reads every balance; the answer {thing}, so the options are things as the scene writes them (`"toy.robot"`, `{"ball": "green", "label": "F"}`). Where a tie is possible, the proof is "it cannot be told", which `{"undecided": true}` matches; balances that contradict each other prove nothing.
- `how-many` (balance): how many of one thing weigh as much as a set of things, a whole number; question `{"ask": "how-many", "of": "fruit.pear", "balance": ["fruit.melon", "fruit.melon"]}`, `of` the thing counted and `balance` the things on the other side (up to 8, repeats for "2 melons"), each on some balance; givens none; reads every balance; the answer {number}, so number options. A count that is no whole number, or differs between weighings, proves nothing.
- The solver's `heavier` (a truth) and `weighs` (a given weight) are not asked in this topic.
- Every question reads a scene: a task with no picture keeps a hidden one. At most 7 different things stand on the balances; a thing the question names that is on no balance is refused.

## Not allowed
- more than three balances, more than 8 things on a pan, or more than four different things but for up to seven look-alike balls;
- a heaviest thing that weighs more than 12 of the lightest (the solver tries weights up to 12), or a count asked above 100;
- grams, kilograms or any number of weight, in the picture or the statement;
- a balance whose tilt contradicts another balance or the statement;
- a key the balances do not prove: every task's answer holds for every weighing that agrees with the picture;
- the signs × and ÷, or "times": "3 lemons" is added, 5 + 5 + 5;
- picture options, such as "which balance shows it";
- animals on a balance in a way that looks unkind, or people on a balance.
