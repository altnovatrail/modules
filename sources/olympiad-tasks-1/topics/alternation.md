---
id: alternation
title: Taking turns
prerequisites: [patterns, posts-and-gaps]
kinds: [gears, line, necklace]
picture: 70
solver: [gears, pattern, parity]
questions: [turn-of, same-way-as, how-many-same-way, how-many-of, lands-on, ring-size]
read_off: []
answer: both
---

## Idea
Some things take turns. Two gears that mesh turn opposite ways, so along a chain every other gear turns like the first. Cats and dogs sit in a row: a cat, a dog, a cat, and so on. A bee that always flies over one flower lands only on every other flower. Plates round a table go red, blue, red, blue. The learner finds what a given place does, how many places do the same as the first, or how many places are never reached. The olympiad step is "every other": the odd places do one thing and the even places the other, so the answer comes without walking the whole chain. Two traps sit beside it. A gear that touches no other does not turn at all. Turns round a ring close, so a ring holds as many of one kind as of the other.

## The learner can
- say that two meshing gears turn opposite ways, and follow a chain one gear at a time;
- see that the 1st, 3rd and 5th gear turn like the first, and the 2nd and 4th the other way;
- find a gear that touches no other gear and so does not turn;
- count one kind in a row that takes turns and starts and ends with the other kind: one fewer;
- tell which flowers a bee flying over one flower lands on, and which it never reaches;
- see that two kinds taking turns round a ring come in equal numbers, so the ring has an even number of places.

## Harder
- two gears → three or four in a row → five or six in a zigzag
- the gear next to the first → a gear far along → how many gears turn like the first
- every gear touches the next → one gear stands apart and does not turn
- a row of an odd number of places → a row of an even number → a ring
- a row drawn whole → a row drawn in part, with empty places to fill → a ring told in words
- one rule → two rules at once (a bee flying over one flower, starting on flower 2)
- the asked place in plain sight → a detail that hides it (a gear that does not touch, a ring that closes)

## Examples
1. **Difficulty 1.** "Gear A turns as the arrow shows. Which gear turns the same way as A?"
   Picture: `gears`: A (12 teeth, red, label A, `turn` clockwise), B (10 teeth, blue, label B, `next` A, `at` right), C (12 teeth, green, label C, `next` B, `at` right), D (10 teeth, yellow, label D, `next` C, `at` right).
   Answer: C. Options: B; C; D; B and C; B, C and D.
   Trap: B (gears-same-way: thinks the gear that touches A turns like A); B, C and D (gears-same-way: thinks the whole chain turns like A).
2. **Difficulty 2.** "Cats and dogs take turns along a row. The first is a cat. Every place will be filled. How many dogs will there be?"
   Picture: `line`, style `row`, things cat, dog, cat, dog and then seven `empty` places, eleven places in all.
   Answer: 5. Options: 2, 5, 6, 7, 11.
   Trap: 6 (answered-other-question: counts the cats); 2 (counted-the-picture-not-the-question: counts only the dogs drawn).
3. **Difficulty 3.** "A bee starts on flower 1. It always flies over one flower, as the arrow shows. It goes on to the last flower. How many flowers does it never land on?"
   Picture: `line`, style `row`, eleven tulips labelled 1 to 11, one jump from 1 to 3.
   Answer: 5 (flowers 2, 4, 6, 8 and 10). Options: 4, 5, 6, 10, 11.
   Trap: 6 (answered-other-question: counts the flowers it lands on); 11 (counted-the-picture-not-the-question: counts every flower drawn).
4. **Difficulty 4.** "The red gear turns as the arrow shows. How many other gears turn the same way?"
   Picture: `gears`: red (12 teeth, `turn` clockwise), blue (10 teeth, `next` red, `at` down-right), green (12 teeth, `next` blue, `at` up-right), yellow (10 teeth, `next` green, `at` down-right), purple (12 teeth, `next` yellow, `at` right, `gap` 10, not touching).
   Answer: 1 (the green gear; the purple gear does not turn). Options: 0, 1, 2, 3, 4.
   Trap: 2 (ignored-condition: counts the purple gear, which touches no gear); 4 (gears-same-way: thinks every other gear turns like the red one).
5. **Difficulty 5.** "Red and blue plates stand round a round table. They take turns all the way round: red, blue, red, blue. There are 7 red plates. How many plates are there?"
   No picture and no scene: `parity` reads no scene. The solution picture is a closed `necklace` of 14 balls, red and blue in turn.
   Answer: 14. Options: 7, 13, 14, 15, 16.
   Trap: 13 (ring-as-line: lays the plates in a line that starts and ends with red); 7 (number-from-text: gives the red plates).

## Mistakes
- gears-same-way: thinks touching gears turn the same way, one gear or the whole chain.
- ignored-condition: counts a gear that touches no other as turning.
- ring-as-line: forgets that a ring closes, so the last place stands next to the first.
- answered-other-question: counts the other kind, or the places reached, instead of the ones asked.
- counted-the-picture-not-the-question: counts only what is drawn, not the whole row the question names.
- number-from-text: answers with the number the statement gives.

## Ways
- act-it-out: rolls two fists against each other, knuckles touching, to feel that meshing gears turn opposite ways. Good for the first gears and for checking one pair.
- point: touches each gear or place along the chain and says "this way, that way, this way". Good up to about eight places.
- look-for-pattern: sees that the odd places do the same as the first and the even places the other, then names the place by odd or even. The goal for far places and counts.
- draw: draws the plates as dots on a circle, red and blue in turn, and checks the place where the circle closes. Good for a ring.

## How to explain
Make two fists and put the knuckles together, then roll them: when one turns towards you, the other turns away. So every gear turns the other way from the gear it touches. Walk along the chain saying "this way, that way, this way". The first, the third and the fifth all say "this way". A gear that does not touch any other gear just stands still. Round a table, walk your finger saying "red, blue, red, blue". The plate just before the first red one is blue, so each red plate has its own blue plate.

## Pictures
- `gears`: `gears` (up to 10), each with `teeth` (8 to 36), `color`, a `label` A to E on its hub, `next` and `at` for the gear it stands beside, and `gap` for a gear that stands apart and does not mesh. The first gear carries the `turn` arrow; the asked gear carries `ask` ("?") and no arrow. The alt names only the first arrow, so it keeps the key out.
- `line`, style `row`: animals or flowers as `things` (up to 12), `labels` 1 to 12 on flowers or stones, `jumps` for a jumper's first arrow only. A row whose count is asked is drawn in part: its first places, then `empty` places up to its length.
- `necklace`, closed: a ring of balls (up to 16) for the solution picture of a ring task.
- Never drawn: the asked gear's arrow; the whole row or ring whose count is asked; any jump after the first. The `gears` check refuses a ring of gears that locks, an odd ring of meshing gears, so such a task is not written. Belts are left out of grade 1.
- Read-off: the topic has no read-off question. A read-off question is at most a quarter of a topic's tasks; every other question keeps its key step out of both the picture and the alt.
- Without a picture, the statement says the order ("a red plate, then a blue one, and so on"), whether it is a row or a ring, and the count it gives. A `pattern` task without a picture keeps its row as the hidden scene; a `parity` task has no scene.
- The solution picture is the chain with every turning gear's arrow (`turn` on each; the check proves they agree) and none on a gear that does not turn, or the whole row or ring drawn, or the row of flowers with every jump.

## Questions
- `turn-of` (gears): which way a named gear turns, clockwise, anticlockwise or not at all; givens none; reads every gear, its `next`, `at` and `gap`, and the `turn` arrow.
- `same-way-as` (gears): which gears turn the way a named gear turns, a text of labels ("C", "B and C"); givens none; reads every gear and the arrow.
- `how-many-same-way` (gears): how many other gears turn the way a named gear turns, a number; givens none; reads every gear and the arrow.
- `how-many-of` (pattern): how many places of the row, continued by its repeating part to its last place, hold a named thing; givens none; reads the row's `things`, its `empty` places included, as its length.
- `lands-on` (pattern): how many places a jumper lands on, or with `not` never lands on, going on from the first `jump` by its step to the last place it reaches; givens none; reads the row's `things`, `labels` and `jumps`.
- `ring-size` (parity): how many places a ring has when two kinds take turns all the way round, from the count of one kind; givens the count of that kind; reads no scene.

## Not allowed
- a chain of more than six gears in grade 1, or a place past the 20th;
- gears in a ring (it locks) or belts;
- a row whose first and last are not given, so that odd and even cannot be told;
- a ring whose turns the statement does not say close (the last next to the first);
- people sorted in a way that could seem unkind, or "boys against girls": animals and things take turns at least as often as children.
