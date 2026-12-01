---
id: sure-to-get
title: Sure to get
prerequisites: [compare-groups]
kinds: [groups]
picture: 60
solver: pigeonhole
questions: [sure-k-of, sure-one-of-each]
read_off: []
answer: both
limits: {colours: 3, of-a-kind: 12}
---

## Idea
A jar, a box or a basket holds balls of two or three colours, and a child takes
them out without looking. The learner finds how few balls make it sure, not just
lucky, to get two of one colour, one of a given colour, one of each colour, or
two of a given colour. The aha is to think of the unluckiest way the balls can
come out: every ball that does not help comes first, and one more ball then must
help. The numbers stay small, so the child can act out the unlucky handful.

## The learner can
- tell "sure" from "lucky": the first ball could be any colour;
- find the unluckiest handful: one of each colour before any two match;
- add one ball to the unluckiest handful to make it sure;
- for one ball of a colour, take out every ball of the other colours first;
- for one of each colour, empty the biggest colour first;
- for two of a colour, take every other ball and then two of that colour.

## Harder
- two colours → three colours
- two alike → one of a given colour → one of each colour → two of a given colour
- equal numbers of each colour → unequal numbers (the asked colour the smaller pile)
- the jar drawn → the jar told in words
- the answer fewer than all the balls → the answer all the balls but one
- a picture to count from → numbers in words that the child keeps in mind

## Examples
1. Difficulty 1. "You take balls from the jar without looking. You want two
   balls of one colour. How many must you take to be sure?"
   Picture: groups, a jar with 3 yellow balls and 3 green balls.
   Answer: 3 (a yellow and a green can come first; the third matches one).
   Options: 1, 2, 3, 4, 6.
   Trap: 2 (lucky-case: two of one colour can come first, but need not); 6
   (counted-the-picture-not-the-question: all the balls in the jar).
   Solution picture: groups, a group with no holder labelled "unlucky" with a
   yellow and a green ball, and one labelled "next" with one ball.
   Given: `{"ask": "sure-k-of"}`, givens `{"k": 2}`; number options.
2. Difficulty 2. "You take balls from the jar without looking. You want an
   orange ball. How many must you take to be sure?"
   Picture: groups, a jar with 5 purple balls and 2 orange balls.
   Answer: 6 (all 5 purple, then an orange). Options: 1, 2, 5, 6, 7.
   Trap: 1 (lucky-case: the first ball may be orange); 5 (stopped-early: all the
   purple ones, and no more).
   Given: `{"ask": "sure-k-of"}`, givens `{"k": 1, "of": {"ball": "orange"}}`; number options.
3. Difficulty 3. "A box holds 2 pink, 4 orange and 7 purple balls. You take balls
   without looking. You want two balls of one colour. How many must you take to
   be sure?"
   No picture: the hidden scene is a box with those balls, which the solver
   reads. Answer: 4 (one of each colour, then a fourth). Options: 2, 3, 4, 6, 13.
   Trap: 3 (off-by-one: one of each colour is not yet two alike); 2
   (lucky-case: the first two balls may match, but need not).
   Given: `{"ask": "sure-k-of"}`, givens `{"k": 2}`, the hidden scene a `box`
   of 2 pink, 4 orange and 7 purple balls; number options.
4. Difficulty 4. "You take balls from the basket without looking. You want a
   red ball and a blue ball. How many must you take to be sure?"
   Picture: groups, a basket with 5 red balls and 2 blue balls.
   Answer: 6 (all 5 red, then a blue). Options: 2, 3, 5, 6, 7.
   Trap: 3 (lucky-case: empties the 2 blue first, an order that is not the
   unluckiest); 5 (stopped-early: all the red ones, and no blue).
   Given: `{"ask": "sure-one-of-each"}`, givens none (one of each colour in the
   basket); number options.
5. Difficulty 5. "A box holds 3 blue, 4 yellow and 5 green balls. You take balls
   without looking. You want two yellow balls. How many must you take to be sure?"
   No picture: the hidden scene is a box with those balls.
   Answer: 10 (3 blue, 5 green, then 2 yellow). Options: 8, 9, 10, 12, never.
   Trap: 9 (ignored-condition: sure of one yellow, not two); 8 (stopped-early: the
   blue and green ones, and no yellow).
   Given: `{"ask": "sure-k-of"}`, givens `{"k": 2, "of": {"ball": "yellow"}}`, the
   hidden scene a `box` of 3 blue, 4 yellow and 5 green balls; number options 8,
   9, 10, 12 and the text option "never", which the child reads as "never".

## Mistakes
- lucky-case: counts a lucky order of the balls, not the unluckiest.
- stopped-early: takes the balls that do not help and forgets the one that must.
- off-by-one: adds one ball too many or too few to the unluckiest handful.
- counted-the-picture-not-the-question: answers with all the balls in the jar.
- ignored-condition: answers for one ball when two are asked, or for any colour when one is named.
- number-from-text: answers with the count of one colour the picture shows, such as the four green balls.

## Ways
- act-it-out: takes balls out of a bag with eyes shut, or "unlucky" ones by hand on purpose. Good in grade 1.
- worst-case: lays out the unluckiest handful ball by ball, then the ball that must help. The goal.
- try: tries each option and asks "could I still be unlucky with this many?". Good for checking.

## How to explain
Pretend you are as unlucky as can be. Ask: which balls do I not want? Take all
of those first, one by one, and put them on the table. Now look in the jar: what
is left? The very next ball must be one you want. Count the balls on the table
and the one more. For "two of one colour", the unlucky child takes one of every
colour first, and the next ball matches one of them.

## Pictures
- groups draws the container: one group, holder jar, box or basket, items
  balls of the palette's colours (`{"thing": {"ball": "red"}, "count": 5}` …),
  each colour with its count, each colour in one item only; two or three
  colours, at most 24 balls. The solver refuses a scene of more than one group,
  a colour in two items, and a container of one colour.
- The picture shows the balls inside, every one counted; it never draws a
  handful already taken, never marks which ball comes out first.
- Colour is drawn only on balls (or shapes): socks, gloves and pencils are one
  emoji each, so "red socks and blue socks" cannot be drawn and are told in
  words only, as balls stand in for them in a picture.
- About three tasks in five show the container; the others tell every count and
  colour in words, and their hidden scene holds the same container, which the
  solver reads: it refuses a task with no scene.
- Read-off: the topic has no read-off question. The alt gives the count of each
  colour, never the unluckiest handful, so every question keeps its key step out
  of both the picture and the alt. A read-off question, where one comes, is at
  most a quarter of a topic's tasks.
- "Never": a "sure" the container cannot give (two green balls from a jar with
  one green) is never sure, and the solver answers it with the text "never". A
  task of difficulty 4 or 5 may offer the option "never": as the key, where the
  container cannot give what is wanted, or as a wrong option, so that "never"
  is not always right. It is written "never", as the child reads it.
- The solution picture draws the unluckiest handful as a group with no holder,
  label "unlucky", and then the ball that must help beside it, label "next".

## Questions
- `sure-k-of` (pigeonhole): the fewest balls, taken without looking, that make it sure to hold k balls of one colour, or k of a named colour; question members none; givens `{"k": k}` (1 to 24) for any colour, or `{"k": k, "of": {"ball": "orange"}}` for a named colour, which the container must hold; reads every item of the one group of a `groups` scene, the statement's picture or its hidden scene, each colour with its count; no scene is refused; answers `{number}`, so number options, or `{text: "never"}` when no handful can do it (the named colour has fewer than k balls, or no colour has k), so an option "never".
- `sure-one-of-each` (pigeonhole): the fewest balls that make it sure to hold one of each colour in the container, or of each named colour; question members none; givens none for every colour, or `{"of": [{"ball": "red"}, {"ball": "blue"}]}` for some of them (1 to 4, each in the container); reads the group as for `sure-k-of`; answers `{number}`, so number options.

## Not allowed
- "lots of" balls in a picture (a picture shows a count); "lots of" only in words, with every colour at least the answer needs (the hidden scene still holds a count of each);
- more than three colours or more than 12 balls of one colour;
- a "sure" that cannot happen (two green when the box holds one), unless the option "never" is offered and the task is a 4 or a 5;
- more than one container, or one colour in two piles of the same container;
- a question about luck or chance ("how likely"), not about sure;
- living things taken out without looking (kittens, fish).
