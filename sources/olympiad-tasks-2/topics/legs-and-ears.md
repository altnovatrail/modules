---
id: legs-and-ears
title: Heads, legs and wheels
prerequisites: [equal-groups]
kinds: [groups]
picture: 50
solver: groups
questions: [how-many-parts, parts-to-reach, things-from-parts, which-holder-most-parts, heads-and-legs]
read_off: []
answer: both
limits: {things-in-all: 16, colours: 2, asks:how-many-parts: {most: 0, from: 4}, asks:heads-and-legs: {most: 0, until: 3}}
---

## Idea
Every hen has 2 legs and every cow 4, every bike 2 wheels and every car 4, every ladybird 6 legs;
the statement always says how many each has. The learner counts the legs or the wheels of a mixed
group, finds how many more animals make a number of legs, finds how many animals hide behind a
fence from the legs that show, finds the pen whose animals have the most legs, and, at the top,
finds how many of each kind there are from the heads and the legs together — or the bikes and
the cars from the vehicles and the wheels. The olympiad steps are counting in twos, fours and
sixes instead of one by one, going back from the legs to the animals, taking away the legs of the
animals in sight first, and for heads and legs giving every head 2 legs first and handing out the
legs left over 2 at a time. No times or sharing sign is used: the child counts on.

## The learner can
- count on in twos, fours and sixes, up to 100: 4, 8, 12, 16 …;
- count the legs or wheels of a group of two kinds, each kind by its own number;
- find how many more animals make a number of legs, by counting on from the legs there are;
- find how many animals have a number of legs, by counting in their steps until it is reached;
- take away the legs of the animals in sight first, then count the hidden ones;
- for heads and legs, give every head 2 legs, then give out the legs left over 2 at a time: each head that gets 2 more has 4 legs;
- do the same with bikes and cars and their wheels, or with children and dogs.

## Harder
- one kind → two kinds, each with its own number
- totals within 30 → within 60 → within 100
- the parts of the animals in sight → how many more animals → how many behind a fence from the parts
- all in sight → one kind in sight and one behind a fence
- two legs and four → four and six, or two and six (ladybirds, ants, bees)
- the pen with the most legs of two → of three pens, two of them close
- heads and legs with 5 heads (difficulty 4) → 8 to 12 heads (difficulty 5); hens and rabbits → bikes and cars → children and dogs

## Examples
1. **Difficulty 1.** "A cow has 4 legs. A hen has 2 legs. How many legs are in the farmyard?"
   Picture: `groups` — one group with no holder: 3 cows and 5 hens.
   Answer: 22. Options: 8, 16, 22, 24, 32.
   Trap: 8 (counted-items-not-values: counted the animals); 16 (same-parts-for-all: gave every animal 2 legs); 32 (same-parts-for-all: gave every animal 4 legs).
   Given: `{"ask": "how-many-parts"}`, givens `{"parts": [{"thing": "animal.cow", "count": 4}, {"thing": "animal.hen", "count": 2}]}`; number options.
2. **Difficulty 2.** "A duck has 2 legs. More ducks come to the pond. Then there are 30 duck legs. How many ducks come?"
   Picture: `groups` — a pond with 9 ducks.
   Answer: 6. Options: 6, 12, 15, 21, 30.
   Trap: 12 (answered-other-question: gave the legs still missing); 15 (answered-other-question: gave all the ducks at the end); 21 (wrong-operation: took 9 from 30).
   Given: `{"ask": "parts-to-reach", "of": "animal.duck", "target": 30}`, givens `{"parts": [{"thing": "animal.duck", "count": 2}]}`; number options.
3. **Difficulty 3.** "Three cars are parked in sight. Some bikes stand behind the fence. A car has 4 wheels, a bike 2. There are 20 wheels in all. How many bikes are there?"
   Picture: `groups` — a group of 3 cars; a fence that hides what stands behind it.
   Answer: 4. Options: 4, 5, 8, 10, 17.
   Trap: 8 (stopped-early: gave the bikes' wheels); 10 (missed-case: halved all 20 wheels and left the cars out); 17 (wrong-operation: took the 3 cars from the 20 wheels).
   Given: `{"ask": "things-from-parts", "of": "transport.bicycle", "parts-in-all": 20}`, givens `{"parts": [{"thing": "transport.car", "count": 4}, {"thing": "transport.bicycle", "count": 2}]}`; number options.
4. **Difficulty 4.** "There are 7 bikes and cars in the yard. A bike has 2 wheels and a car has 4. Together they have 22 wheels. How many cars are there?"
   Picture: none: the statement gives every fact. Hidden scene `groups` — a fence that hides what stands behind it; the solution draws 3 bikes and 4 cars.
   Answer: 4. Options: 3, 4, 8, 11, 14.
   Trap: 3 (reversed-relation: gave the bikes); 8 (stopped-early: gave the wheels left after 2 for each); 11 (wrong-operation: halved the wheels).
   Given: `{"ask": "heads-and-legs", "of": "transport.car", "heads": 7, "parts-in-all": 22}`, givens `{"parts": [{"thing": "transport.bicycle", "count": 2}, {"thing": "transport.car", "count": 4}]}`; number options.
5. **Difficulty 5.** "Children walk their dogs in the park. A child has 2 legs and a dog has 4. There are 9 heads and 26 legs. How many children are there?"
   Picture: none: the statement gives every fact. Hidden scene `groups` — a fence that hides what stands behind it; the solution draws 5 children and 4 dogs.
   Answer: 5. Options: 4, 5, 8, 9, 13.
   Trap: 4 (reversed-relation: gave the dogs); 9 (answered-other-question: gave the heads); 13 (wrong-operation: halved the legs); 8 (stopped-early: gave the legs left after 2 for each head).
   Given: `{"ask": "heads-and-legs", "of": "person.child", "heads": 9, "parts-in-all": 26}`, givens `{"parts": [{"thing": "person.child", "count": 2}, {"thing": "animal.dog", "count": 4}]}`; number options.

## Mistakes
- counted-items-not-values: counts the animals or the vehicles where the question counts their legs or wheels.
- same-parts-for-all: gives every animal or vehicle the same number of legs or wheels, two for all or four for all.
- answered-other-question: gives all the animals for the ones to add, the legs still missing, or the heads.
- number-from-text: answers with a number the statement gives, such as the legs in all.
- wrong-operation: halves all the legs as if every animal had 2, takes a count of animals from a count of legs, or counts two for each leg.
- stopped-early: gives the legs left after a first step, not the animals.
- off-by-one: counts on in twos or fours one step too few or too many.
- missed-case: leaves the animals in sight out when it counts the ones behind the fence, or leaves one kind out of the count.
- reversed-relation: gives the hens where the question asks for the rabbits, the bikes for the cars.

## Ways
- count-in-steps: counts on in twos, fours or sixes, a finger for each animal: 4, 8, 12, 16. The goal for every task.
- draw: draws a circle for each head and two strokes for each, then gives out the strokes left over two at a time. The goal for heads and legs.
- try: tries a number of rabbits, counts the heads and the legs, and tries one more or one fewer. Good for heads and legs.
- work-backwards: starts from the legs in all, takes away the legs in sight, and counts back in steps. Good for animals behind a fence.
- point: points at each animal and says its legs. Good for one group in sight.

## How to explain
Count by fours for cows and by twos for hens: touch one cow, say "four", the next, "eight". For
the bikes behind the fence, first take away the wheels you can see: three cars are 4, 8, 12 wheels,
so 8 are left, and 8 wheels are 2, 4, 6, 8 — four bikes. For heads and legs, draw a circle for every
head and give each 2 legs. Count the legs you have drawn and the legs still missing. Give out the
missing legs 2 at a time: each head that gets 2 more is a dog or a car.

## Pictures
- `groups` draws the animals or the vehicles in sight: one to three groups, each with a `holder`
  — none (with a label A, B, C for a pen or a field), a pond for ducks, or a fence that hides what
  stands behind it and shows "?" — and `items` of one or two kinds; at most 16 things in sight.
  Animals with legs a child knows: hens, ducks, cows, horses, sheep, goats, pigs, dogs, cats,
  rabbits, and ladybirds, ants and bees with 6 legs; vehicles: bikes, scooters
  (2 wheels) and cars (4 wheels). Children as `person.child`, 2 legs.
- The legs drawn on an emoji are never counted: the statement says how many each kind has, and the
  givens say the same, one entry for each kind the question counts.
- A task of heads and legs never shows its picture: a picture would show how many of each there
  are. Its scene is one fence alone; the solution draws them. Other tasks with no picture tell the
  groups in words; their scene is still drawn in the solution.
- Read-off: no question is read off. The words name each kind and how many of it are in sight,
  and a fence and that it hides; never a count of legs, ears or wheels.
- Never drawn: legs or wheels as a number, an animal behind the fence. The solution picture draws
  every animal with its legs counted in steps beside it.

## Questions
- `how-many-parts` (groups): how many legs, ears or wheels the things of the selection have in all; question `{"ask": "how-many-parts", "of"?, "not"?, "in"?}`; givens `{"parts": [{"thing", "count"}]}`, one entry for each kind of the selection; reads every item of the groups it selects from; a fence is refused; answers {number}.
- `parts-to-reach` (groups): how many more of the thing `of` bring the parts of all the things in sight to `target`; question `{"ask": "parts-to-reach", "of": <thing>, "target": n}`, target up to 100; givens `parts`, for every thing in sight and `of`; a target passed already, or one `of` does not reach exactly, is refused; answers {number}.
- `things-from-parts` (groups): how many of the thing `of` stand behind the scene's one fence, when they and the things in sight have `parts-in-all` parts; question `{"ask": "things-from-parts", "of": <thing>, "parts-in-all": n}`, up to 100; givens `parts`; `of` must not stand in sight; refused when no whole number of `of` fits; answers {number}.
- `which-holder-most-parts` (groups): the group whose things have the most parts; question members none; givens `parts`; every group needs a label; a tie is refused; answers {text} of the label, so text options "A", "B", ….
- `heads-and-legs` (groups): of two kinds all behind the scene's one fence, some of each, how many are of `of`, when they have `heads` heads and `parts-in-all` parts; question `{"ask": "heads-and-legs", "of": <thing>, "heads": n, "parts-in-all": n}`, heads up to 24 and parts up to 100; givens `parts`, the two kinds with different numbers of parts; no thing in sight; answers {number}. "Heads" also counts vehicles: "7 bikes and cars" are 7 heads.

## Not allowed
- a total of parts above 100, or more than 12 heads;
- a times or a sharing sign, or the words "times", "share" and "divide";
- an animal whose legs the statement does not give, legs counted from the emoji, a spider, an insect other than a ladybird, an ant or a bee, an octopus;
- more than two kinds in a task, or more than 16 things in sight;
- heads and legs below difficulty 4, or with its picture shown;
- how-many-parts above difficulty 3;
- an animal hurt, missing a leg, or eaten.
