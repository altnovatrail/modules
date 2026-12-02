---
id: legs-and-ears
title: Legs, ears and wheels
prerequisites: [count-objects]
kinds: [groups]
picture: 80
solver: groups
questions: [how-many-parts, parts-to-reach, things-from-parts, which-holder-most-parts, heads-and-legs]
read_off: []
answer: both
limits: {things-in-all: 10, asks:how-many-parts: {most: 0, from: 3}, asks:heads-and-legs: {most: 0, until: 4}}
---

## Idea
Every hen has two legs, every dog four, every bike two wheels, every car four,
every rabbit two long ears. The statement always says how many each has. The
learner counts the legs or wheels of a mixed group, finds how many more animals
make a number of legs, finds how many hens stand behind a fence from the legs
that show under it, finds the pen with the most legs, and, at the top,
finds how many rabbits there are among hens from their heads and their legs.
The olympiad steps are to count by twos and fours — 2, 4, 6, 8 — instead of
one by one, to go from the parts back to the animals, and to give each kind its
own number of legs. Counting the things of a picture is count-objects; here the
parts are the topic. No sign of times or of sharing is used: the child counts on.

## The learner can
- count on in twos and in fours, up to 20: 2, 4, 6, 8 and 4, 8, 12, 16;
- count the legs or wheels of a group of two kinds, each kind by its own number;
- find how many more animals make a number of legs, by counting on;
- find how many animals have a number of legs, by counting in twos or fours until it is reached;
- take the legs of the one dog away first, then count the hens' legs in twos;
- try a number of rabbits and check both the heads and the legs.

## Harder
- one kind → two kinds
- the parts of the animals drawn → how many more animals → how many animals from their parts
- every animal in sight → some behind a fence
- totals up to 10 → up to 20
- one kind from its legs → one kind among another from the legs → hens and rabbits from heads and legs (difficulty 5)

## Examples
1. Difficulty 1. "A bike has 2 wheels. A car has 4 wheels. How many wheels are there in all?"
   Picture: groups — 3 bikes and 1 car on a road, no holder.
   Given: `{"ask": "how-many-parts"}`, givens `{"parts": [{"thing": "transport.bicycle", "count": 2}, {"thing": "transport.car", "count": 4}]}`;
   number options.
   Answer: 10. Options: 4, 8, 10, 11, 16.
   Trap: 4 (counted-items-not-values: counted the bikes and the car); 8
   (same-parts-for-all: gave the car two wheels too); 16 (same-parts-for-all:
   gave every bike four wheels); 11 (off-by-one).
2. Difficulty 2. "A dog has 4 legs. How many more dogs make 16 legs in all?"
   Picture: groups — 2 dogs in a garden.
   Given: `{"ask": "parts-to-reach", "of": "animal.dog", "target": 16}`, givens
   `{"parts": [{"thing": "animal.dog", "count": 4}]}`; number options.
   Answer: 2. Options: 2, 3, 4, 8, 16.
   Trap: 4 (answered-other-question: all the dogs, not the ones to add); 8
   (answered-other-question: the legs still missing); 16 (number-from-text); 3
   (off-by-one).
3. Difficulty 3. "Hens stand behind the fence. Ten legs show under it. A hen has 2 legs. How many hens are there?"
   Picture: groups — a fence that hides its hens, a "?" on it.
   Given: `{"ask": "things-from-parts", "of": "animal.hen", "parts-in-all": 10}`,
   givens `{"parts": [{"thing": "animal.hen", "count": 2}]}`; number options.
   Answer: 5. Options: 4, 5, 6, 10, 20.
   Trap: 10 (number-from-text: gave the legs); 20 (wrong-operation: counted two
   for each leg); 4 and 6 (off-by-one: counted on in twos one too few or too many).
4. Difficulty 4. "One dog and some hens are in the yard. A dog has 4 legs. A hen has 2 legs. There are 10 legs in all. How many hens are there?"
   Picture: groups — a yard with one dog and a fence that hides the hens.
   Given: `{"ask": "things-from-parts", "of": "animal.hen", "parts-in-all": 10}`,
   givens `{"parts": [{"thing": "animal.dog", "count": 4}, {"thing": "animal.hen", "count": 2}]}`;
   number options.
   Answer: 3. Options: 2, 3, 4, 5, 6.
   Trap: 5 (same-parts-for-all: gave the dog two legs too); 6 (stopped-early:
   gave the hens' legs); 4 (counted-items-not-values: counted every animal); 2
   (off-by-one).
5. Difficulty 5. "Hens and rabbits are in the yard. A hen has 2 legs. A rabbit has 4 legs. There are 5 heads and 14 legs. How many rabbits are there?"
   Picture: not shown; the scene is a yard whose hens and rabbits a fence hides,
   and the solution draws them, 3 hens and 2 rabbits.
   Given: `{"ask": "heads-and-legs", "of": "animal.rabbit", "heads": 5, "parts-in-all": 14}`,
   givens `{"parts": [{"thing": "animal.hen", "count": 2}, {"thing": "animal.rabbit", "count": 4}]}`;
   number options.
   Answer: 2. Options: 1, 2, 3, 4, 5.
   Trap: 3 (reversed-relation: gave the hens); 5 (answered-other-question: gave
   the heads); 4 (stopped-early: gave the legs left after two for each head); 1
   (off-by-one).

## Mistakes
- counted-items-not-values: counts the animals or the vehicles where the question counts their legs or wheels.
- same-parts-for-all: gives every animal the same number of legs, two for all or four for all.
- answered-other-question: gives all the animals for the ones to add, the legs still missing, or the heads.
- number-from-text: answers with a number the statement gives, such as the legs that show.
- wrong-operation: counts two for each leg, or adds where the legs of one animal are taken away.
- stopped-early: gives the legs left after a first step, not the animals.
- off-by-one: counts on in twos or fours one step too few or too many.
- missed-case: leaves one kind of animal out of the count.
- reversed-relation: gives the hens where the question asks for the rabbits.

## Ways
- count-in-steps: counts on in twos or fours, a finger for each animal: 2, 4, 6, 8. The goal for every task.
- draw: draws a circle for each head and a stroke for each leg until the legs are all used. Good for animals behind a fence and for heads and legs.
- try: tries a number of rabbits, counts the heads and the legs, and tries again. The goal for heads and legs.
- point: points at each animal and says its legs. Good for one group in sight.

## How to explain
Count by twos for hens and by fours for dogs: touch one hen, say "two"; the
next, "four". For the hens behind the fence, count in twos until you say the
number of legs: the fingers you used are the hens. When a dog is there too,
take its four legs away first. For heads and legs, draw five heads and give
each two legs; count the legs left over and give them out two by two: each
head that gets two more is a rabbit.

## Pictures
- groups draws the animals or the vehicles in sight: `groups`, each with a
  `holder` — none, a yard, a pen or a fence that hides what is behind it and
  shows "?" — and `items` of 1 or 2 kinds; at most 10 things in sight. Animals
  with legs that a child knows by sight: hens, ducks, dogs, cats, cows, horses,
  rabbits; vehicles: bikes and cars.
- The legs drawn on an emoji are never counted: the statement says how many
  each kind has, and the givens say the same, one entry for each kind.
- The alt names each kind and how many of it are in sight, and a fence and
  that it hides; never a count of legs, ears or wheels. No question is read off.
- A task of heads and legs does not show its picture: a picture of the yard
  would show how many of each there are. Its scene hides them behind a fence;
  the solution draws them.
- Never drawn: legs or wheels as a number, an animal behind the fence. The
  solution picture draws every animal with its count of legs beside it.

## Questions
- `how-many-parts` (groups): how many legs, ears or wheels the things of the selection have in all; question members `{"of"?, "not"?, "in"?}`; givens `{"parts": [{"thing", "count"}]}`, one entry for each kind of the selection; reads every item of the groups it selects from; the answer {number}. Only at difficulties 1 and 2.
- `parts-to-reach` (groups): how many more of the thing `of` make the parts of the selection reach `target`; givens `parts`; reads every item; a target the thing cannot reach exactly has no answer and is refused; the answer {number}.
- `things-from-parts` (groups): how many of the thing `of`, hidden behind a fence, make the parts of the groups come to `parts-in-all` together with the things in sight; givens `parts`; reads every group, the fence among them; the answer {number}.
- `which-holder-most-parts` (groups): the pen or the group whose things have the most legs; givens `parts`; reads every group and its label; a tie has no answer and is refused; the answer {text} of the label, so text options "A", "B", ….
- `heads-and-legs` (groups): of two kinds behind a fence, how many of `of` there are when the things have `heads` heads and `parts-in-all` legs; givens `parts`, one entry for each of the two kinds; reads the fence and its kinds; the answer {number}. Only at difficulty 5.

## Not allowed
- a number above 20: the parts in all stay within 20;
- a times or a sharing sign, or the words "times" and "share";
- an animal whose legs a child of six does not know by sight as the statement gives them: no spider, no insect, no octopus;
- legs counted from the emoji: the statement gives them;
- more than two kinds in a task, or more than 10 things in sight;
- heads and legs below difficulty 5, or with its picture shown;
- an animal hurt or missing a leg.
