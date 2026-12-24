---
id: remainders
title: Remainders and cycles
prerequisites: [patterns, calendar]
kinds: [necklace, line, round]
picture: 50
solver: [pattern, round]
questions: [at-place, how-many-of, place-of, after-jumps, jumps-until, opposite, count-places]
read_off: []
answer: both
limits: {"asks:place-of": {most: 0, until: 2}, "asks:jumps-until": {most: 0, until: 3}, "asks:opposite": {most: 0, from: 3}, "asks:count-places": {most: 0, from: 4}, largest-option: 1000}
---

## Idea
Some rows never grow: they do the same again and again. Beads red, white, green, blue and again red, white, green, blue: which is the 50th? Four beads make a part. 40 beads are 10 whole parts, 8 more are 2 parts, and 2 beads are left over. So the 50th is like the 2nd, white. That is the olympiad step: the whole parts change nothing, and only what is left over decides, whether the place is 50 or 950. Nothing left over is a case of its own, for bead 48 ends a part and is blue, not red. The same step counts: in 50 beads there are 12 whites in the 12 whole parts and one more among the two left over. It goes back too: each part has one green, in its third place, so the 20th green comes after 19 whole parts, 76 beads, at place 79. Round a ring the turns take care of themselves. On 8 pads, 20 single steps are 2 whole turns and 4 steps. A jump of 3 pads on a ring of 8 is home again after 8 jumps, so 50 jumps end where 2 do. Grade 2 counted on in copies as far as 100 with parts of up to four; grade 3 shares, goes to 1000 and uses parts of five and six. From grade 2's alternation it takes the row and the ring of two kinds in turn, where only odd or even matters. From grade 2's round it takes the jumps round a numbered ring and the place opposite. Weeks and dates are calendar's, and a row that grows is patterns'.

## The learner can
- find the part that repeats, say how long it is and where it starts again;
- take off whole parts in big steps, ten parts or a hundred at a time, then the rest by the times table;
- read what is left over as a place of the part, and nothing left over as its last place;
- count one kind in a long row: so many in each whole part, then those among the places left over;
- find the place of the 30th or 50th thing of one kind, going back from the parts to the place;
- take whole turns off steps or jumps round a ring, and see after how many jumps the jumper is home;
- tell from two places opposite each other how many places the ring has, and name the place opposite;
- use odd and even where two things take turns.

## Harder
- a part of three or four (difficulty 1 and 2) → a part of five or six (2 to 4) → a part with one kind in it twice or three times (3 to 5)
- round a ring 20 to 50 passes (1), and in a row the 20th to 100th place (1) → the 100th to 300th (2 and 3) → the 500th to 1000th (3 and 4)
- something left over (1 and 2) → nothing left over (2 to 4)
- what stands at a place (1 to 3) → how many of one kind up to a place (2 to 4) → at which place a certain one of a kind stands (3 to 5)
- a kind that is not among the places left over (2) → one that is there once (2 and 3) → twice (4)
- a ball passed on one place at a time (1 and 2) → jumps of two or more (2 and 3) → so many jumps that the home-coming must be found (4 and 5)
- where after so many jumps → after how many jumps on a certain pad for the first time (4 and 5)
- the place opposite on a numbered ring of 42 to 100 places, drawn in part (1 and 2) → the size of such a ring from two places opposite (2 and 3); smaller rings are grade 2's

Stories, so that no two tasks of the 21 tell the same one: beads, paper lanterns, flags on a rope, fruit on a shelf, tiles of a path, verses of a song, steps of a dance, lamps that change colour, days of duty shared by friends, children who pass a ball, a frog on lily pads, seats of a big wheel, a robot on a round track, stamps in an album.

## Examples
1. **Difficulty 1.** "Ada starts with the ball. The children pass it on, always to the next one, the way the arrow shows. Who has the ball after 20 passes?"
   Picture: `round`, count 6, look `seats`, children clockwise from the top with the labels Ada, Bo, Kim, Luc, Mia and Noor, `start` 1, `way` clockwise. Solution picture: the same ring, `start` 1, `jumps` step 1, count 2.
   Answer: Kim (6 passes are a whole turn, 3 turns are 18 passes, and 2 are left over). Options: Ada, Bo, Kim, Luc, Noor.
   Trap: Luc (quotient-for-rest: goes on by the 3 whole turns, not by the 2 passes left); Bo (off-by-one: counts Ada holding the ball as the first pass); Ada (stopped-early: stops after the whole turns); Noor (ring-as-line: stops at the last child before Ada).
   Given: `{"ask": "after-jumps"}` (round), givens `{"jumps": 20, "step": 1}`; text options, the names.
2. **Difficulty 2.** "Paper lanterns hang in a row: red, white, green, blue, then the same four again, and so on. There are 123 lanterns. How many are green?"
   No picture. Hidden scene: `necklace`, one `open` string of 8 balls, red, white, green, blue, red, white, green, blue. The solution picture is the same string.
   Answer: 31 (120 lanterns are 30 whole parts with 30 green ones, and the 3 left over are red, white and green). Options: 3, 30, 31, 32, 41.
   Trap: 30 (stopped-early: counts the whole parts and forgets the lanterns left over); 32 (off-by-one: counts one part too many); 41 (wrong-rule: takes the part for three lanterns long); 3 (stopped-early: gives how many lanterns are left over).
   Given: `{"ask": "how-many-of", "of": {"ball": "green"}}` (pattern), givens `{"length": 123}`; number options. The solver is to take a length up to 1000.
3. **Difficulty 3.** "The fruit go on in the same way, always in this order. Which fruit is at place 235?"
   Picture: `line`, style `row`, ten things: apple, banana, lemon, kiwi, pear, and the same five again. Solution picture: `line`, style `row`, the five fruit with `labels` "231" to "235".
   Answer: pear (200 is 40 fives and 35 is 7 fives, so nothing is left over and place 235 ends a part). Options: apple, banana, lemon, kiwi, pear.
   Trap: apple (no-rest-is-first: gives the first fruit of the part when nothing is left over); kiwi (off-by-one: stops one place short); banana (quotient-for-rest: counts on by the 47 whole parts); lemon (wrong-rule: takes the part for four fruit long).
   Given: `{"ask": "at-place"}` (pattern), givens `{"place": 235}`; thing options `fruit.apple`, `fruit.banana`, `fruit.lemon`, `fruit.kiwi`, `fruit.pear`. The solver is to take a place up to 1000 and a part of five.
4. **Difficulty 4.** "A frog jumps round the lake, always as far as the arrow shows. On which pad is it after 75 jumps?"
   Picture: `round`, count 9, look `lake`, `numbers`, a frog at place 1, `start` 1, `way` clockwise, `jumps` step 4, count 1. Solution picture: the same ring, `jumps` step 4, count 2.
   Answer: 4 (the pads are 1, 5, 9, 4, 8, 3, 7, 2, 6 and 1 again: home after 9 jumps; 72 jumps are 8 times home, and 3 are left over). Options: 4, 6, 8, 9, 13.
   Trap: 6 (quotient-for-rest: makes 8 more jumps, not 3); 8 (off-by-one: makes one jump too many); 9 (off-by-one: makes one jump too few); 13 (ring-as-line: goes on past the 9th pad to a 13th).
   Given: `{"ask": "after-jumps"}` (round), givens `{"jumps": 75}`; number options.
5. **Difficulty 5.** "Tara threads beads: red, blue, blue, white, then the same four again, and so on. At which place is the 50th blue bead?"
   No picture. Hidden scene: `necklace`, one `open` string of 8 balls, red, blue, blue, white, red, blue, blue, white. The solution picture is the same string.
   Answer: 99 (each part has 2 blue beads, so 50 blue ones need 25 parts, 100 beads; the last bead of a part is white, and the blue one stands before it). Options: 98, 99, 100, 102, 200.
   Trap: 100 (off-by-one: gives the end of the 25th part); 98 (off-by-one: gives the first blue bead of that part); 102 (no-rest-is-first: goes on to the first blue bead of the next part); 200 (wrong-rule: takes one blue bead for each part).
   Given: `{"ask": "place-of", "of": {"ball": "blue"}, "nth": 50}` (pattern), no givens; number options.

## Mistakes
- quotient-for-rest: goes on by the number of whole parts or turns, not by what is left over.
- no-rest-is-first: gives the first of the part where nothing is left over, or goes on into the next part.
- stopped-early: counts the whole parts or turns alone, or gives how many are left over.
- off-by-one: counts the start as a step, or lands one place too far or too short.
- wrong-rule: takes the part one place too short, or a kind once in a part where it stands twice.
- ring-as-line: goes on past the last place of a ring, or stops there.
- odd-for-even: gives an even place or count where two things in turn give an odd one, or the other way round.
- opposite-for-next: takes a neighbour for the place opposite, or half the ring for the whole.

## Ways
- whole-parts-off: takes off ten parts or a hundred at once, then the rest of the whole parts, and counts on by what is left over alone. The goal of the topic.
- look-for-pattern: says the part aloud and counts how long it is, or writes the pads until the first one comes back. Good for every start and for jumps round a ring.
- count-in-steps: counts on by the length of the part near the place asked. Good for checking.
- draw: writes the part once and numbers its places, the last one too, for nothing left over. Good for the place of a certain bead.
- point: touches the places left over, one by one, on the picture of the part. Good for the last step.

## How to explain
Find the part that comes again and count how long it is. Whole parts change nothing: after each one the row starts afresh. So take off as many whole parts as you can, ten of them at once if you like. Then look only at what is left over. Is one left over? Then it is like the first of the part. If nothing is left over, a part has just ended, so it is the last one, not the first. Round a ring a whole part is a whole turn. For long jumps, write down the pads until the frog is home again. That many jumps make one part, and you can take them off too.

## Pictures
- `line`, style `row`: things, shapes or cards, 6 to 12 places, two whole parts drawn, for a part of five or six the second at least but for its last place; `labels` only in the solution's picture.
- `necklace`: one string, `open`, 6 to 16 beads, two whole parts drawn. A closed necklace has no place 50, so it is not asked for one.
- `round`: a ring of 5 to 24 places drawn whole, numbered or with names, `start`, `way`, and the first jump alone, the only ring that is jumped round. An `unseen` ring of up to 100 places draws two: the place told and the place opposite it, joined by a line through the centre, for the ring's size; the place told and another, never the one asked, for the place opposite.
- Never drawn: a number at each place of a row, a line between two parts, a second jump, the place asked marked, the pads the jumper meets. A "?" stands for no place, since the statement names it.
- The picture's words name the things in order, or the places, the start, the way and the first jump, never the length of the part or of the way home.
- Read-off: none.
- Ten or eleven of the 21 tasks have a picture. The others say the part and "then the same again, and so on", and their hidden scene draws it twice; a hidden ring draws its numbers.
- The solution's picture is one part with the numbers of the last places as `labels`, or the ring with two jumps.

## Questions
- `at-place` (pattern): what stands at a far place; question `{"ask": "at-place"}`; givens `{"place": 235}`, past what the row draws; reads every place of a `line` of style `row` or of an `open` string; answer {thing}, or {number} where the row is of number cards. A row of things needs five kinds in its part, for there are five options; a shorter part is of number cards.
- `how-many-of` (pattern): how many of a kind stand up to a place; question `{"ask": "how-many-of", "of": {"ball": "green"}}`; givens `{"length": 123}`; reads the same; answer {number}; refuses a kind the row does not show.
- `place-of` (pattern): the place of a certain one of a kind; question `{"ask": "place-of", "of": {"ball": "blue"}, "nth": 50}`; no givens; reads the same; answer {number}; refuses a row that already shows so many.
- lacks range (pattern): the part that repeats up to 6 long, now 4, in `at-place`, `how-many-of` and `place-of` alone, shown whole once and then again but for its last place, so 11 places for a part of six; `place` and `length` up to 1000, now 100; `place-of` an answer up to 1000 and `nth` up to 500, now 100 and 50. Example: the ten fruit of the third example, place 235: `fruit.pear`.
- `after-jumps` (round): where a jumper, or a thing passed on, is after so many steps; question `{"ask": "after-jumps"}`; givens `jumps`, 1 to 1000, `step` where the picture draws no jump, `way` where it shows none; reads `count`, `places`, `numbers`, `start`, `way`, `jumps`; answer {number} on a numbered ring, {text} for a name; refuses a ring without `start`, and one where the place landed on is not drawn, so the ring is drawn whole.
- lacks question `jumps-until` (round): after how many jumps the jumper stands on a place for the first time; question `{"ask": "jumps-until", "at": 1}`, `at` a place named as in `opposite`: its number, its name or its thing; givens `step` and `way` as for `after-jumps`, no `jumps`; reads what `after-jumps` reads, on a ring drawn whole; answer {number}, from 1 to the ring's count, and for the start itself the jumps until it is home again; no answer where the jumper never comes there; refused without `start`, and on an `unseen` ring. Example: ten numbered pads, start 1, step 4 clockwise, at 1: 5 jumps.
- `opposite` (round): the place opposite another; question `{"ask": "opposite", "of": 7}`; givens `{"count": 60}` for an `unseen` ring, none for a drawn one; answer {number}, 37 here, or {text}; refuses an odd count, and an `of` that is not drawn.
- `count-places` (round): how many places an `unseen` ring has, from two numbered places a line through the centre joins; question `{"ask": "count-places"}`; no givens; reads `places`, `numbers`, `chords`; answer {number}: 17 opposite 42 gives 50.

## Not allowed
- weekdays, months and dates, which are calendar's; hours of a clock, which are clocks'; gears; a row that grows, which is patterns';
- a part longer than six, or one drawn or told less than twice, but for the last place of a part of five or six;
- a place past 1000, a ring of more than 24 places drawn whole or more than 100 in all;
- a row that two parts tell in two ways, or a part that starts in the middle without a word;
- a remainder in signs; the word "remainder" at difficulty 1 and 2: say "left over";
- `place-of` below difficulty 3, `jumps-until` below difficulty 4, `opposite` past 2 and `count-places` past 3, for they are one step;
- a number told only by what it leaves over when shared by 3 and by 5: no solver proves it;
- counting out, where each third child leaves the ring;
- a share outside the times tables and whole tens or hundreds: 235 is 200 and 35, never a long division;
- an option that is a thing the row never shows; a number the child meets on the way, as the count of whole parts, may stand beside the cards'.
