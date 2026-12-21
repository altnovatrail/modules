---
id: alternation
title: Even and odd, taking turns
prerequisites: [patterns, equal-groups]
kinds: [line, necklace, round, gears]
picture: 60
solver: [gears, pattern, parity, round]
questions: [same-way-as, how-many-same-way, how-many-of, lands-on, ring-size, after-jumps]
read_off: []
answer: both
limits: {gears-in-chain: 8}
told: [{says: 'opposite way', until: 2}]
---

## Idea
Some things take turns: this, that, this, that. Two gears that mesh turn opposite ways, so along a chain the 1st, 3rd and 5th gears turn one way and the 2nd and 4th the other. Red and yellow tiles take turns along a path. A frog that always jumps over one lily pad lands only on every other pad. Grade 2 uses the turns to count and to jump far without walking every place. The odd places hold one kind and the even places the other. So 20 tiles in turn are 10 pairs, and in 25 tiles the first kind has one more. Round a ring the turns close up, so a ring holds as many of one kind as of the other. A frog going round 10 pads two at a time is back where it started after 5 jumps. The olympiad steps are three. Group the places in pairs. Tell odd from even. Check the place where a ring closes or where a gear stands apart, for a gear that touches no other does not turn.

## The learner can
- say that two meshing gears turn opposite ways, and that the gears 1, 3, 5 of a chain turn like the first;
- find a gear that touches no other and so does not turn, and leave it out;
- see that an open belt turns its two wheels the same way and a crossed belt opposite ways;
- count one kind in a row of two kinds in turn by pairs: in 25 places starting with red, 12 pairs and one red more;
- tell which places of a row a jumper that skips one place lands on, and count them;
- see that two kinds in turn round a ring come in equal numbers, so the ring holds twice one kind;
- find where a jumper round a ring of an even number of places stands after many jumps, taking away whole rounds.

## Harder
- three or four gears in a row → five to eight in a zigzag → a chain with one gear apart that does not turn
- meshing gears only → smooth wheels with belts, open or crossed (difficulty 3 to 5)
- which gears turn like the first → how many gears turn like a gear far along
- a row of two kinds drawn whole → a row of 20 to 30 told by its length → up to 100 places, starting and ending with the same kind
- a jumper from the first place → from the 2nd or 3rd place, so the even or odd places are the ones reached
- a ring of 6 to 10 told in words → of up to 24 places
- a jumper round a ring for a few jumps → for 20 to 50 jumps, whole rounds taken away (difficulty 4 and 5)
- the rule told ("touching gears turn opposite ways", up to difficulty 2) → the rule the child knows

## Examples
1. **Difficulty 1.** "Gear A turns as the arrow shows. Touching gears turn the opposite way. Which gears turn the same way as A?"
   Picture: `gears`: A (12 teeth, orange, label A, `turn` clockwise), B (10 teeth, blue, label B, `next` A, `at` right), C (12 teeth, green, label C, `next` B, `at` right), D (10 teeth, red, label D, `next` C, `at` down), E (12 teeth, purple, label E, `next` D, `at` left).
   Answer: C and E. Options: B and D; C and E; C; E; B, C, D and E.
   Trap: B and D (gears-same-way: thinks the gears that touch turn like their neighbour); B, C, D and E (gears-same-way: thinks the whole chain turns like A); C (missed-case: stops at the nearest gear that turns like A); E (missed-case: finds only the last one).
   Given: `{"ask": "same-way-as"}`, no givens: with `of` left out, the gear asked about is the one with the arrow; text options "B and D", "C and E", "C", "E", "B, C, D and E", as the solver words a list of labels.
2. **Difficulty 2.** "Red and yellow tiles take turns along a path. The first tile is red. The path has 25 tiles. How many tiles are yellow?"
   No picture. Hidden scene: `line`, style `row`, things red square, yellow square, red, yellow, red, yellow. Solution picture: the same row, and the words of the solution grouping 24 tiles in 12 pairs, a red and a yellow each, with one red left.
   Answer: 12. Options: 10, 11, 12, 13, 25.
   Trap: 13 (answered-other-question: counts the red tiles); 25 (number-from-text); 11 (off-by-one: one pair too few); 10 (stopped-early: counts pairs up to 20 and stops).
   Given: `{"ask": "how-many-of", "of": {"shape": "square", "color": "yellow"}}`, givens `{"length": 25}`; number options.
3. **Difficulty 3.** "A frog sits on stone 3. It always jumps over one stone, as the arrow shows. It goes on to the end of the row. On how many stones does it land, stone 3 too?"
   Picture: `line`, style `row`, twelve rocks labelled 1 to 12, one jump from 3 to 5.
   Answer: 5 (stones 3, 5, 7, 9 and 11). Options: 4, 5, 6, 7, 12.
   Trap: 6 (off-by-one: counts every odd stone, stone 1 too, where the frog never stood); 7 (answered-other-question: counts the stones it never lands on); 12 (counted-the-picture-not-the-question: counts every stone drawn); 4 (off-by-one: leaves out stone 3).
   Given: `{"ask": "lands-on"}`, no givens; number options.
4. **Difficulty 4.** "Lanterns hang all the way round a round tent. They take turns: red, green, red, green. There are 12 red lanterns. How many lanterns are there?"
   No picture and no scene: `parity` reads none. Solution picture: `round`, count 24, look `table`, each place a lantern, red and green in turn.
   Answer: 24. Options: 12, 23, 24, 25, 26.
   Trap: 23 (ring-as-line: lays the lanterns in a line that starts and ends with red); 12 (number-from-text: gives the red lanterns); 25 (off-by-one: gives the red ones one green too many); 26 (off-by-one).
   Given: solver `parity`, `{"ask": "ring-size"}`, givens `{"count": 12}`, no scene; number options.
5. **Difficulty 5.** "A frog sits on pad 1. It always jumps over one pad, as the arrow shows. On which pad is it after 23 jumps?"
   Picture: `round`, count 10, look `lake`, `numbers`, a frog at place 1, `start` 1, `way` clockwise, `jumps` step 2, count 1 (the first jump drawn).
   Answer: 7 (5 jumps go once round, back to pad 1; 20 jumps go round four times; 3 more jumps reach 3, 5, 7). Options: 3, 5, 7, 8, 9.
   Trap: 8 (odd-for-even: gives an even pad, which a frog from pad 1 never reaches); 9 (off-by-one: makes one jump too many); 5 (off-by-one: makes one jump too few); 3 (stopped-early: gives the pad of the first jump).
   Given: solver `round`, `{"ask": "after-jumps"}`, givens `{"jumps": 23}`: the picture draws the step and the way; number options.

## Mistakes
- gears-same-way: thinks touching gears turn the same way, one gear or the whole chain.
- belt-misread: takes a crossed belt for one that turns its wheels the same way, or an open belt for one that turns them opposite ways.
- ignored-condition: counts a gear that touches no other as turning.
- missed-case: leaves out a gear that turns the same way farther along the chain.
- ring-as-line: forgets that a ring closes, so the last place stands next to the first.
- odd-for-even: gives an even place or count where the turns give only odd ones, or the other way round.
- off-by-one: counts one pair, place, jump or stone too many or too few, or counts a place the jumper never stood on.
- stopped-early: counts whole pairs and stops before the place left over, or gives the place after the first jump.
- answered-other-question: counts the other kind, or the places reached, instead of the ones asked.
- counted-the-picture-not-the-question: counts only what is drawn, not the whole row the question names.
- number-from-text: answers with the number the statement gives.

## Ways
- act-it-out: rolls two fists against each other, knuckles touching, to feel that meshing gears turn opposite ways. Good for the first gears and for checking one pair.
- point: touches each gear or place along the chain and says "this way, that way, this way". Good up to about eight places.
- pair-up: groups the places in twos, one of each kind, counts the pairs, then looks at the place left over. The goal for counts of two kinds in turn and for rings.
- look-for-pattern: sees that the odd places do what the first does and the even places the other, then names a place by odd or even. The goal for far places and for gears far along.
- count-in-steps: counts on in twos, "3, 5, 7, 9, 11", a finger for each landing. Good for a jumper along a row or round a ring.
- draw: draws the plates or pads as dots on a circle and walks round, marking each landing. Good for a ring.

## How to explain
Make two fists and put the knuckles together, then roll them: when one turns towards you, the other turns away. So every gear turns the other way from the gear it touches. Walk along the chain saying "this way, that way, this way". The 1st, 3rd and 5th all say "this way". A gear that does not touch any other just stands still. For two kinds in turn, put them in pairs, one red and one yellow. Count the pairs, then look at what is left. Round a tent the last lantern sits next to the first, so each red one has its own green one.

## Pictures
- `gears`: up to 8 wheels, each with an `id`, `teeth` (8 to 36) or a smooth wheel's `size`, a `color`, a `label` A to H on its hub, `next` and `at` for the wheel it stands beside, and `gap` (1 to 20) for a wheel that stands apart. Belts (`belts`, open or `crossed`) join only smooth wheels that mesh with no gear, and no belt crosses another or runs over a wheel. One wheel of a train carries the `turn` arrow; a second arrow on the same train shows what a question asks, and the solver refuses it. same-way-as gives every wheel a `label` of its own, the words it answers with; how-many-same-way needs none. No "?" on a wheel: turn-of, which answers only "clockwise", "anticlockwise" or "not at all", is not asked, for it has no five options. The alt names each wheel, what it meshes with, is belted to or stands apart from, and the one arrow, never which way another wheel turns.
- `line`, style `row`: tiles as shapes, animals, stones or flowers as `things` (up to 12). A row asked how-many-of shows the first places, two kinds in turn, and no `labels` or `jumps`; its length is the statement's (givens `length`). A row asked lands-on has `labels` 1 to 12 and exactly one jump, the jumper's first, in `jumps`.
- `necklace`: an `open` string of two kinds in turn for how-many-of, with `length` told; a closed one only for a ring drawn whole with `empty` places to fill.
- `round`: a numbered ring of up to 24 places (`numbers`, look `lake` or `table`), a thing at the `start`, the `way` round, and `jumps` drawing the first jump only, for after-jumps; and the solution picture of a ring of up to 24 places, filled in turn.
- Never drawn: the arrow of a gear asked about; the whole row or ring whose count is asked; any jump after the first; the place a jumper lands on after the jumps asked.
- Read-off: the topic has no read-off question; every question keeps its key step out of both the picture and the alt.
- About four tasks in ten go without a picture. The statement says the order ("a red tile, then a yellow one, and so on"), whether it is a row or a ring, which kind comes first, and the count. A `pattern`, `gears` or `round` task without a picture keeps its row, chain or ring as the hidden scene, for those solvers answer no task without a scene; a `parity` task has no scene at all.
- The solution picture is the chain with every turning wheel's arrow and none on a wheel that does not turn, the row grouped in pairs, the ring drawn whole and filled in turn, or the ring with each landing marked.

## Questions
- `same-way-as` (gears): which other wheels turn the way a wheel turns; question `{"ask": "same-way-as"}` for the wheel with the arrow, or `{"ask": "same-way-as", "of": "C"}` for a wheel named by its `id`; givens none; reads every wheel — its `teeth` or `size`, `next`, `at` and `gap` — every belt, and the arrow; every wheel has a `label` of its own, no wheel shows a "?", and the named wheel turns; the answer is a {text} of the labels in the order of the scene, "C", "C and E", "B, C, D and E", or "none", so text options written exactly so.
- `how-many-same-way` (gears): how many other wheels turn the way a wheel turns; question `{"ask": "how-many-same-way"}`, or with `"of"` as for same-way-as; givens none; reads every wheel, every belt and the arrow; no wheel shows a "?", labels are not needed, and the named wheel turns; the answer is a {number}, so number options.
- `how-many-of` (pattern): how many places of a row hold a thing once the row runs on by the part that repeats; question `{"ask": "how-many-of", "of": {"shape": "square", "color": "yellow"}}`, `of` a thing the row shows, as the scene writes it; givens `{"length": 25}`, more than the places drawn, or none where `empty` places draw the length; reads the row's things alone, a `line` row or one string; the answer is a {number}, so number options. Grade 2 asks lengths up to 100: picture-kit's limit of 20 for `length` is to be raised to 100.
- `lands-on` (pattern): how many places a jumper lands on, from where its first jump starts, on by that jump's step to the last place it reaches, or with `not` how many it never lands on; question `{"ask": "lands-on"}` or `{"ask": "lands-on", "not": true}`; givens none; reads a `line` of style `row`, its `things`, its `labels` and its one `jump`; refuses a row with no jump or with an unseen middle; the answer is a {number}, so number options.
- `ring-size` (parity): how many places a ring has when two kinds take turns all the way round, twice the count of one kind; question `{"ask": "ring-size"}`, no members; givens `{"count": 12}`, the places of one kind; reads no scene and refuses one; the answer is a {number}, so number options. Grade 2 gives counts from 1 to 12, so that the solution picture, a `round` ring of up to 24 places, draws the ring whole: picture-kit's limit of 10 for `count` is to be raised to 12.
- `after-jumps` (round): where a jumper lands after `jumps` jumps from the start, each of the step the picture draws, the way the picture shows; question `{"ask": "after-jumps"}`, no members; givens `{"jumps": 23}` (1 to 1000; grade 2 uses up to 50), `{"step": 2}` only where the picture draws no jump, `{"way": "clockwise"}` only where the ring shows no way, `{"count": n}` only for an unseen ring; reads the ring's `count`, its places, `start`, `way` and `jumps`; the place landed on must be drawn; the answer is the place: a {number} on a numbered ring, so number options.

## Not allowed
- a chain of more than eight wheels that turn one another, or a place past the 100th;
- turn-of, or a "?" on a wheel: three answers cannot make five options;
- a ring of gears that locks, or a belt joined to a wheel that meshes with a gear;
- a row whose first kind is not given, so that odd and even cannot be told;
- a ring whose turns the statement does not say close (the last next to the first), or a ring of more than 24 places;
- a jumper with a step other than 2, which belongs to round, or more than 50 jumps;
- multiplying as a fact the child must know: 12 pairs are counted, never told as 12 × 2;
- people sorted in a way that could seem unkind, or "boys against girls": things and animals take turns at least as often as children.
