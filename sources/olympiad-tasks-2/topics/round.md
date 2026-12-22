---
id: round
title: Places round a circle
prerequisites: [ordering, patterns]
kinds: [round]
picture: 90
solver: round
questions: [opposite, next-to, after-jumps, nth-out, last-left, after-turn, count-places, who-at]
read_off: []
answer: both
limits: {asks:last-left: {most: 0, until: 3}, asks:count-places: {most: 0, until: 3}, asks:who-at: {most: 0, until: 3}}
---

## Idea
Children sit round a round table, animals stand round a lake, frogs jump round lily pads, a
plate of treats turns. The places are equal and go on round: after the last place comes the first
again. The learner finds who sits opposite or next to someone, where a jumper lands after some
equal jumps, who leaves when every second one in a ring leaves, who is left last, what stands in a
place after the plate turns, how many places a ring has when two places opposite each other are
known, and who sits in a seat from clues. The olympiad steps are that a ring has no end, so a count
goes past the last place to the first; that the place opposite is half the ring away, so two places
opposite tell the whole ring as twice their gap; and that a jump of 3 lands 3 places on, not on the
third place counting the start.

## The learner can
- name the places round a ring in order, the way the arrow shows: clockwise or anticlockwise;
- go on past the last place to the first, as on a clock face;
- find the place opposite: count on half the places of the ring;
- tell from two places opposite how many places the ring has: their gap twice;
- add equal jumps, 3 + 3 + 3 + 3, and go round the ring with the total;
- count off in a ring, every second one leaving, and keep counting past the end;
- follow a turn of a plate: every treat moves the same number of places;
- seat friends from "next to" and "opposite" clues, trying the seats one by one.

## Harder
- 6 places → 8 to 12 → an unseen ring of up to 40, numbered
- next to → opposite → opposite on a numbered ring past its end (on 12 seats, 9 is opposite 3)
- one jump → three to five jumps, crossing the end once or twice
- every second leaves: who leaves second → who leaves after the count passes the end → who is left last (difficulty 4 and up)
- a turn of one place → of two or three, one place shown after the turn
- the ring drawn whole → only two places drawn, their line through the centre (difficulty 4 and up)
- seating with two clues → three clues, one of them "not next to" (difficulty 4 and up)

## Examples
1. **Difficulty 1.** "Six friends sit round a round table. Who sits opposite Kofi?"
   Picture: `round`, look table, 6 seats: Ada at 1, Kofi at 2, Mei at 3, Raj at 4, Lena at 5, Tom at 6, each a child with a label.
   Answer: Lena. Options: Ada, Mei, Raj, Lena, Tom.
   Trap: Mei (opposite-for-next: took a neighbour for the seat opposite); Raj (off-by-one: counted two seats on, not three).
   Given: `{"ask": "opposite", "of": "Kofi"}`, givens none; text options "Ada", "Mei", "Raj", "Lena", "Tom".
2. **Difficulty 2.** "The frog jumps round the lily pads, 3 pads each jump, as the arrow shows. On which pad does it land after 4 jumps?"
   Picture: `round`, look lake, 10 pads numbered 1 to 10, the frog at pad 1, the start ringed; one jump of 3 drawn from the start, clockwise.
   Answer: 3. Options: 3, 4, 10, 12, 13.
   Trap: 13 (ring-as-line: went on past 10 as if the pads went on in a line); 12 (answered-other-question: gave how many pads it jumped); 4 (off-by-one: counted one pad too many).
   Given: `{"ask": "after-jumps"}`, givens `{"jumps": 4}`; number options.
3. **Difficulty 3.** "Starting at the duck, the animals count 1, 2, 1, 2 round the pond. Each animal that says 2 goes for a swim. Who goes fourth?"
   Picture: `round`, look lake, 7 places clockwise from the top: duck, frog, turtle, swan, fish, snail, beaver; the start at the duck, an arrow clockwise.
   Answer: the duck. Options: duck, frog, turtle, snail, beaver.
   Trap: turtle (ring-as-line: began again from the duck at "1" after the end instead of going on); snail (stopped-early: gave the third to go).
   Given: `{"ask": "nth-out"}`, givens `{"step": 2, "nth": 4}`; options the things `animal.duck`, `animal.frog`, `animal.turtle`, `animal.snail`, `animal.beaver`.
4. **Difficulty 4.** "Children stand evenly in a ring. They are numbered in order, 1, 2, 3 and so on. Child 4 stands opposite child 15. How many children are in the ring?"
   Picture: none: the statement gives every fact. Hidden scene `round`, `unseen: true`, count 22, numbered, places 4 and 15 drawn with a child each, a line through the centre joining them.
   Answer: 22. Options: 11, 15, 19, 22, 24.
   Trap: 11 (stopped-early: gave the gap, half the ring); 19 (wrong-operation: added 4 and 15); 24 (off-by-one: counted child 4 into the gap, 12 twice); 15 (number-from-text: gave the larger number).
   Given: `{"ask": "count-places"}`, givens none; number options.
5. **Difficulty 5.** "Six friends sit round a round table. Cy sits next to Bo. Dee sits opposite Cy. Fay has the last empty seat. Who sits in the seat with a question mark?"
   Picture: `round`, look table, 6 seats: Ada at 1, Bo at 4, Gus at 5, a "?" at 6; seats 2 and 3 empty.
   Answer: Dee. Options: Cy, Dee, Fay, Gus, Ada.
   Trap: Cy (opposite-for-next: put Cy in a seat that is not next to Bo); Fay (one-clue-only: placed Cy and forgot the clue about Dee).
   Given: `{"ask": "who-at"}`, givens `{"fill": ["Cy", "Dee", "Fay"], "clues": [{"who": "Cy", "is": "next-to", "of": "Bo"}, {"who": "Dee", "is": "opposite", "of": "Cy"}]}`; text options "Cy", "Dee", "Fay", "Gus", "Ada".

## Mistakes
- ring-as-line: forgets that a ring closes, so the count stops at the last place or goes on past it to 11, 12, 13, or starts again from the first at "1".
- opposite-for-next: takes a neighbour for the place opposite, or the place opposite for a neighbour.
- off-by-one: counts the start as a jump or a step, so it lands one place too far or too short.
- reversed-relation: goes anticlockwise where the arrow goes clockwise, or names who is before where the question asks who is after.
- stopped-early: gives the place after the first jumps, the one who leaves before the one asked, or half the ring.
- wrong-operation: adds the two numbers of the places opposite instead of doubling their gap.
- number-from-text: answers with a number the statement gives, such as the larger of two places opposite.
- answered-other-question: gives how many places were jumped, or how many left, where the question asks for a place.
- one-clue-only: seats a friend by one clue and leaves another clue out.
- guessed-undecided: picks one of two seats that fit when the clues do not decide, where "It cannot be told" stands.
- wrong-way-turn: turns the plate the other way, or by one place too many.

## Ways
- point: touches each place in turn round the ring and says the count aloud. Good for every task.
- count-in-order: counts on round the ring, past the last place to the first: 9, 10, 1, 2. Good for jumps and for opposite.
- mark-off: crosses out each one who leaves and goes on counting from the next one still in. The goal for counting off.
- act-it-out: puts counters round a plate, or children round a table, and does the jumps or the count. Good in grade 2.
- draw: draws the ring with its places and joins the two opposite. Good for how many places.
- try: puts a friend in one seat and checks every clue, then the next seat. The goal for seating.

## How to explain
A ring is like a clock face: after the last place you go on to the first. To find who sits
opposite, count on half the places: on a table of 6, three seats on. If child 4 is opposite child
15, then 11 children stand between going one way, and the same number the other way: the ring has
11 and 11, 22 places. A jump of 3 moves 3 places on; do not count the place you start from. When
every second one leaves, cross out each one who goes and keep counting with the ones still in,
round and round.

## Pictures
- `round` draws equal places round a circle, the first at the top and the rest clockwise: `count`
  up to 12 drawn whole (up to 40 with `unseen`), `look` table, lake, wheel, plate or seats, each
  place `{at, thing?, label?, out?}`. Labels are short made-up names; on a `numbers` ring no label.
  `start` rings a place, `way` an arrow clockwise or anticlockwise, `jumps` `{step, count}` draws
  the first jump or two from the start; `after` draws the ring again after it turned, one place "?".
  `unseen: true` draws only some numbered places and a `chords` line through the centre.
- Every fact the picture shows is one the question reads: no arcs, lengths or `around` (another
  topic), no colours that tell nothing, no thing at a place the question does not read.
- Read-off: no question is read off. The words list the places in order and name the start, the
  way and the drawn jumps; they never name who sits opposite, where a jumper lands, who leaves or
  how many places an unseen ring has.
- About one task in ten shows no picture: a numbered ring told in words ("12 children in a ring,
  numbered in order"), for opposite, jumps or how many. Its scene is still drawn in the solution.
- Never drawn: the place asked filled in, every jump, the ones who leave crossed out before they
  leave. The solution picture draws the ring with the jumps, the crosses in order, the turned
  plate, or the seats filled.

## Questions
- `opposite` (round): the place opposite `of`, on a ring of an even count; question `{"ask": "opposite", "of": <number, label or thing>}`; givens none, or `{"count": n}` on an unseen ring; reads the count, the places and their numbers; answers {text} of a label, {number} on a numbered ring, or {thing}.
- `next-to` (round): the place next to `of`, the way `way` round; question `{"ask": "next-to", "of": …, "way": "clockwise" | "anticlockwise"}`; givens none, or `count` on an unseen ring; answers as `opposite`.
- `after-jumps` (round): where a jumper lands after `jumps` jumps from the start, each of the step the picture draws or `step`, the way the picture shows or `way`; question members none; givens `{"jumps": n, "step"?: n, "way"?: …, "count"?: n}`; the start must be marked; answers as `opposite`.
- `nth-out` (round): who leaves `nth` when, from the start, the way round, every `step`-th still in the ring leaves, the start saying 1; question members none; givens `{"step": n, "nth": n, "way"?: …}`; places crossed out (`out`) have left already; answers as `opposite`.
- `last-left` (round): who is left last, counting off as for `nth-out`; givens `{"step": n, "way"?: …}`; answers as `opposite`.
- `after-turn` (round): what the "?" of the turned ring holds, from the turn that brings the shown places where they stand; question members none; givens none; two turns that fit with different answers are refused; answers {thing} or {text}.
- `count-places` (round): how many places the ring has: on an unseen ring twice the gap between two numbered places a line through the centre joins; question members none; givens none; answers {number}.
- `who-at` (round): who sits at the one place with "?", when `fill` names who sits at the places with no label, in the order the `clues` decide; question members none; givens `{"fill": [names], "clues": [{"who", "is", "of"}]}`, `is` one of next-to, not-next-to, opposite, not-opposite, clockwise-of, anticlockwise-of; at most seven names and eight clues; no numbers on the ring; two seatings that seat different friends there prove "It cannot be told"; answers {text}.

## Not allowed
- a ring of more than 12 places drawn whole, more than 40 on an unseen ring, or more than 5 jumps;
- counting off by more than every third one, or with more than 10 in the ring;
- last-left, count-places and who-at below difficulty 4;
- clockwise-of and anticlockwise-of clues below difficulty 5;
- arcs, lengths round a lake, or a ring of unequal places (other topics);
- a count that needs the times tables, or a number above 100;
- someone left out unkindly: a child who leaves the ring goes to play another game or for a swim.
