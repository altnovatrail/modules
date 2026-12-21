---
id: enumeration
title: How many ways
prerequisites: [figure-counting, ordering]
kinds: [groups, streets, choices]
picture: 50
solver: [enumerate, streets]
questions: [how-many-pairs, how-many-picks, how-many-pairs-within, which-is-missing, how-many-orders, how-many-numbers, count-shortest]
read_off: []
answer: both
limits: {key: 24, asks:how-many-picks: {most: 0, until: 3}}
---

## Idea
A child picks one thing from each of two or three groups, friends shake hands or play each other
once, a walk goes along the streets of a town by a shortest way, digit cards make two-digit
numbers, or three or four friends sit on a bench. The learner finds how many different ways there
are, or which way is still missing. The numbers stay small enough to list every way (3 × 3, five
friends, orders of four, up to 24 ways), so the olympiad part is listing them in a fixed order, so
that none is missed and none is counted twice. The aha is that every thing of one group goes with
every thing of the other, and a third group doubles or triples the list. A handshake of A with B
is the one of B with A, while a card from A to B is not the card from B to A. A two-digit number
never starts with 0, and 41 is not 14. A closed street takes some walks away. A rule ("Ana sits
next to Bo") keeps only some orders. The list is the method: a child of grade 2 adds 3 four
times, and never needs the times tables.

## The learner can
- pair one thing with every thing of the other group, then move on to the next, and add the lots;
- add a third group: each pair with each thing of the third, so 2 hats and 3 scarves and 2 bags are 6 lots of 2;
- count the pairs of a group once in all (handshakes) or once each way (cards), up to six friends;
- count the shortest walks along streets by writing, at each crossing, how many ways reach it;
- list two-digit numbers from cards, tens first, with no number that starts with 0;
- list every order of three or four things by choosing what goes first, and take away the orders a rule forbids;
- find the one way missing from a picture of all but one by listing all the ways in order.

## Harder
- two groups → three groups (difficulty 4 and 5)
- 3 × 2 → 3 × 3 → 4 × 3
- pairs from two groups → pairs inside one group → orders of three → orders of four
- four friends → five → six; once in all → once each way
- streets of 2 by 1 blocks → 2 by 2 → 3 by 2, a closed street among them
- cards with no 0 → a card 0 → a rule on the numbers ("more than 40")
- one rule → two rules at once (an order always has a rule: `how-many-orders` asks none without one)
- how many ways → which way is missing from a picture of all but one

## Examples
1. **Difficulty 1.** "Max takes one ball and one toy to the park. How many different ways can he choose?"
   Picture: groups — a basket with a football, a basketball and a volleyball; a box with a kite
   and a yo-yo; each thing once.
   Answer: 6. Options: 2, 3, 5, 6, 7.
   Trap: 5 (wrong-operation: added 3 and 2); 3 (missed-case: gave each ball one toy only).
   Given: `{"ask": "how-many-pairs"}`, no givens; number options.
2. **Difficulty 2.** "Four friends meet in the park. Each two of them shake hands once. How many handshakes are there?"
   No picture: `enumerate` reads no scene. Solution picture: groups, four groups with no holder,
   each a pair of children, and two more: the six handshakes.
   Answer: 6. Options: 3, 4, 6, 12, 16.
   Trap: 12 (double-count: counted A with B and B with A); 3 (answered-other-question: the
   handshakes of one friend).
   Given: `{"ask": "how-many-pairs-within"}`, givens `{"count": 4}`, no scene; number options.
3. **Difficulty 3.** "The street with the barrier is closed. How many shortest ways lead from the house to the tent?"
   Picture: streets — a grid of 3 by 3 crossings, two by two blocks; the house, A, at the bottom
   left crossing; the tent, B, at the top right crossing; a barrier on the street from the middle
   crossing to the crossing right of it.
   Answer: 4. Options: 2, 3, 4, 5, 6.
   Trap: 6 (ignored-condition: forgot the closed street); 3 (missed-case: left out a way when
   listing).
   Given: `{"ask": "count-shortest", "from": "A", "to": "B"}`, no givens; number options.
4. **Difficulty 4.** "Zoe makes two-digit numbers with two of these cards. How many different numbers can she make?"
   Picture: groups — one group with no holder of four digit cards 1, 4, 0 and 6, each once.
   Answer: 9. Options: 4, 6, 9, 12, 16.
   Trap: 12 (ignored-condition: let a number start with 0); 6 (missed-case: left out the numbers
   that end in 0).
   Given: `{"ask": "how-many-numbers"}`, no givens (a card once in a number); number options.
5. **Difficulty 5.** "Ana, Bo, Cy and Di sit on a bench. Ana and Bo want to sit next to each other. In how many ways can the four sit?"
   No picture: `enumerate` reads no scene. Solution picture: groups, twelve groups with no holder,
   each an order of the four, Ana and Bo side by side.
   Answer: 12. Options: 4, 6, 8, 12, 24.
   Trap: 24 (ignored-condition: counted every order of four); 8 (missed-case: left out the orders
   where Ana and Bo sit in the middle).
   Given: `{"ask": "how-many-orders"}`, givens `{"things": ["Ana", "Bo", "Cy", "Di"], "rules": [{"who": "Ana", "is": "next-to", "of": "Bo"}]}`,
   no scene; number options.

## Mistakes
- missed-case: leaves a way out of the list, gives each thing one partner only, or leaves out the numbers or orders of one kind.
- double-count: counts the same way twice, as a handshake of A with B and of B with A.
- wrong-operation: adds the numbers of choices instead of taking one lot for each, as 3 + 2 for 3 balls and 2 toys.
- ignored-condition: forgets a rule of the statement (a closed street, "next to each other", no 0 first, each card once), or picks a way the picture already shows.
- half-checked: keeps one of two rules and forgets the other.
- number-from-text: answers with a number the statement or the picture gives, such as the number of cards.
- counted-the-picture-not-the-question: counts the pieces of street or the things drawn, not the ways.
- answered-other-question: gives the ways of one friend, or of one first thing, where the question asks for all.

## Ways
- list-in-order: fixes the first thing and lists every partner, then the next first thing; tens first for numbers. The goal for pairs, numbers and orders.
- draw: draws lines from each thing to each partner, or from friend to friend, and counts the lines. Good for pairs and handshakes.
- mark-off: lists every way in order and ticks those the picture shows. Good for which-is-missing.
- act-it-out: moves toys or cards along a bench through every order. Good for orders and rules.
- count-in-order: writes at each crossing of the streets the number of ways that reach it, adding the two from before. Good for shortest walks.

## How to explain
Put the football in front of you and lay the kite beside it, then the yo-yo: two ways with the
football. Do the same with each ball, and count all the ways you made. For handshakes, let the
first friend shake every hand, then the second shake the hands not yet shaken, and so on. For
numbers, fix the tens card first, then try every other card in the ones place; a 0 never goes
first. For streets, write 1 at every crossing on the bottom row and the left side, then at each
other crossing add the numbers from below and from the left; a closed street brings nothing. For a
bench, first put Ana and Bo together as one pair, then move the pair along.

## Pictures
- groups draws the choices: one group for each kind (holder `basket`, `box`, `plate` or none), each
  thing once with count 1, a label only where a group needs a name. Things are different objects
  (toy.soccer-ball, toy.basketball, toy.volleyball, toy.kite, toy.yo-yo, thing.cap, thing.hat,
  thing.scarf, thing.gloves, thing.t-shirt, thing.dress), since an emoji has one colour and cannot
  show "a red hat and a blue hat". `how-many-pairs` draws exactly two groups, `how-many-picks` two
  or three.
- For `how-many-numbers`, groups draws one group with no holder of two to four digit cards,
  `{"card": "4"}`, each a different digit, each once.
- For `which-is-missing`, groups draws the ways already made, one group with no holder for each
  way (at most six: a groups scene draws six groups, so a task has at most seven ways in all: 2 × 2 or 2 × 3),
  and choices draws the options (A)–(E), each a groups scene of one way. Each
  group of the picture is a way, one thing of each kind the givens name, and no two groups the same
  way. The `choices` kind is used only here.
- streets draws a town of 2 by 2 to 4 by 3 crossings, `cols` and `rows`, the start and the end as
  `places` at two crossings with the labels A and B and a thing each (place.house, place.tent,
  place.castle, nature.tree), and maybe one or two `closed` streets with a barrier. No `route`,
  which would draw one of the ways counted, and no `things` to gather.
- The picture never draws the ways themselves when their number is asked: no lines from ball to
  toy, no list of numbers, no walk along the streets, no numbers at the crossings.
- Read-off: the topic has no read-off question. The alt lists the things, the cards, the crossings
  and the closed streets, never the ways, so every question keeps its key step out of both the
  picture and the alt.
- A task without a picture names every thing in words, as handshakes, cards sent, a bench of
  friends or "the cards 3, 5 and 8". Its solution picture draws every way: groups of the pairs, the
  numbers or the orders.

## Questions
- `how-many-pairs` (enumerate): how many ways to take one thing from each of two groups; question
  members none; givens none when the groups are drawn, or `{"counts": [3, 4]}` (each 1 to 12) with
  no scene; reads the two groups of a `groups` scene, every item; answers `{number}`.
- `how-many-picks` (enumerate, new): how many ways to take one thing from each of two or three
  groups, as an outfit of a hat, a scarf and a bag; question members none; givens none when the
  groups are drawn, or `{"counts": [2, 3, 2]}`, two or three numbers each 1 to 6, with no scene;
  reads every group of a `groups` scene of two or three groups, each thing once with count 1, and
  refuses a fence; answers `{number}`, the product of the groups' sizes, at most 36. Refused: one
  group or more than three, a thing in two groups, `counts` beside a drawn scene.
- `how-many-pairs-within` (enumerate): how many pairs a group makes, once in all or, with
  `eachWay: true`, once from each side (a card from A to B and one from B to A); question members
  none; givens `{"count": 5, "eachWay": true}`, `count` 2 to 12, `eachWay` optional; reads no scene
  and refuses one; answers `{number}`.
- `which-is-missing` (enumerate): the one way, of all those that take one thing of each kind, that no
  group of the picture shows; question members none; givens `{"kinds": [[…], […]]}`, two or three
  kinds of two to four things each, no thing in two kinds, at most 12 ways in all; reads every item
  of a `groups` scene, each group a way, and the task's picture options (`choices`), each a `groups`
  scene of one group; answers `{letter}` of the picture option that shows the missing way. It proves
  nothing when the picture leaves more than one way out, or when no option or two options show it.
- `how-many-orders` (enumerate): how many orders of the things keep every rule; question members
  none; givens `{"things": ["Ana", "Bo", "Cy", "Di"], "rules": […]}`, two to four things, each rule
  `{"who", "is": "at" | "not-at", "place": "left-end" | "right-end" | 2}` or `{"who", "is":
  "next-to" | "not-next-to" | "left-of" | "right-of", "of"}`, up to six rules; reads no scene and
  refuses one; answers `{number}`.
- `how-many-numbers` (enumerate, new): how many different two-digit numbers the digit cards make,
  the tens from one card and the ones from another, a 0 never in the tens; question members none;
  givens, optional: `digits`, two to four different digits 0 to 9, with no scene, which is allowed
  when the statement tells them; `repeat: true`, when a digit may stand twice in a number (the
  statement says "a digit may be used twice"); `keep`, up to two tests every number counted
  passes, each `{"more-than": n}`, `{"less-than": n}`, `{"ends-in": d}` or `{"has-digit": d}`; reads
  one group of a `groups` scene, each item a card `{"card": "4"}` of one digit with count 1, or
  `digits` with no scene; answers `{number}`. Refused: a card that is not one digit, a digit twice,
  `digits` beside a drawn scene, a group of objects.
- `count-shortest` (streets): how many shortest walks lead from `from` to `to` along the streets,
  never along a closed street; question members `from`, `to`, the labels of two places; givens
  none; reads every crossing, street, closed street and place; answers `{number}`; none when no walk
  leads there.

## Not allowed
- answers above 24, or a group of more than four things;
- three groups (`how-many-picks`) below difficulty 4, or three groups of more than three things;
- orders of more than four things, or more than two rules on one order;
- more than six friends for handshakes or cards each way;
- a town of more than 4 by 3 crossings, more than two closed streets, a one-way street, or a walk that is not shortest;
- two things that look alike counted as different (two plain hats), or two cards with the same digit;
- a way the statement can be read to allow or forbid both ("next to" across an end, "a number" that may start with 0);
- a scene for `how-many-pairs-within` or `how-many-orders`, or the counts of `how-many-pairs` or `how-many-picks` given beside a picture of the groups;
- a which-is-missing picture that leaves out two ways, shows a way twice, or offers the missing way in two options;
- money in a choice (prices, paying), or a snack called good or bad.
