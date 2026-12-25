---
id: working-backwards
title: Back from the end
prerequisites: [equal-groups]
kinds: [machine, groups, bars]
picture: 55
solver: [machine, groups, bars]
questions: [input, op, before-moves, value]
read_off: []
answer: both
limits: {"asks:value": {most: 0, from: 4}, "asks:before-moves": {most: 0, until: 1}, "asks:op": {most: 0, until: 1}}
---

## Idea
A story tells what happened from the start, but it gives the number at the end. So the learner stands at the end
and undoes every step, the last one first, each by its opposite. The new step of grade 4 is a step of two parts.
"Half of the birds flew away, and then 3 more. Now there are 8." The 3 went last, so they come back first: 8 + 3
= 11, and 11 is the half that had stayed, so there were 2 × 11 = 22. Doubling first and adding 3 then gives 19,
and a half of 19 is no number of birds. The other half of the step is to ask what the number is a part of: when
a third goes, the rest is two thirds, so 30 left means 15 in one third and 45 in all. Such a step comes two or
three times over. Gifts are undone for both: when Ada gave Ben as many buttons as he had, his number doubled, so
half of it goes back to Ada, and the sum of both never changes. The machines of grade 3's rules go on here with
four to six boxes, or three with numbers past 1000, and as a story with no machine drawn; grade 3 keeps two and
three boxes to 1000, the way forwards and the cards for beads. A named part with no "and one more" is
fractions'; amounts told by one another, with nothing undone, are compare-groups'; jugs are pouring's; a game of
two players looked at from its end is games'; years ago are ages'.

## The learner can
- write a story as a row of steps, in order, and cut a step of two parts into two;
- undo each step by its opposite, + by −, × by ÷, from the last to the first;
- undo "half and 3 more": first the 3, then the double, and say why not the other way round;
- undo "half less one", where one came back: first take the one away, then double;
- ask what stayed: when a third went, two thirds stayed, when a quarter went, three quarters;
- undo a gift for both, the one who gave and the one who got, and check that the sum is the same;
- undo "gave as many as he had": the one who got it goes back to half;
- walk forwards through the story with the number found, and check the end.

## Harder
- a drawn machine back: three boxes with hundreds and thousands (1) → four (2) → five or six (3, 4)
- a hidden box in the middle of a drawn machine: from the start and from the end until both meet, one box
  between (2) → two known boxes on each side (3)
- half and some more, once (2) → half less some, once (2, 3) → half and some more, twice (3) → a third or a
  quarter and some more, then half and some more (4) → half and one more three times over (5)
- a secret number: three steps told (1, 2) → four, one of them "I took away the number of days in a week" (3)
- gifts told by a count, two children, two gifts, the bars after drawn (1, 2) → three children (3) → gifts
  that double, two children (3) → three children, two gifts (4) → three gifts to both others (5)
- a number that doubles each day, four days back (2) → doubles and loses the same number each day (3, 4)
- all 26, about: 6 drawn machines back, 2 hidden boxes, 8 stories of "half and more", 2 secret numbers, 2
  numbers that double, 5 of `before-moves`, 1 of bars. Drawn: the machines and hidden boxes, and all gifts.
- stories, each used once: birds in a tree, passengers of a tram, eggs at a market, pears in a basket, a
  robot that hands out bolts, kites sold at a fair, seeds in a shed, a book of stickers, a cloakroom, water
  lilies, sand in a lorry, marbles, shells, buttons, a secret number, a postman's letters.
- numbers that come out whole: twice "half and n more" from the end e gives 4 × e + 6 × n; three times,
  8 × e + 14 × n. Choose e and n, and never the pair 5 and 1 of the best-known bus.

## Examples
1. **Difficulty 1.** "A number went through all the boxes of Zoltan's machine. Only the number that came out
   can still be read. Which number went in?"
   Picture: `machine`, one chain: the tile in "?", boxes "×4", "-600" and "÷5", 200 comes out. Solution:
   the chain with 400, 1600, 1000 and 200.
   Answer: 400 (200 × 5 = 1000, 1000 + 600 = 1600, 1600 ÷ 4 = 400). Options: 40, 250, 400, 1600, 3250.
   Trap: 1600 (stopped-early: stops before the first box is undone); 250 (skipped-a-step: leaves out the box
   −600, 1000 ÷ 4); 40 (not-undone: runs the boxes forwards from 200); 3250 (undid-from-the-start:
   200 ÷ 4 = 50, 50 + 600 = 650, 650 × 5).
   Given: `{"ask": "input"}`, no givens; number options.
2. **Difficulty 2.** "Half of the birds in a tree fly away, and then 3 more birds fly away. Now 8 birds are in
   the tree. How many birds were in the tree at first?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", boxes "÷2" and "-3", 8 comes out. Solution:
   the chain with 22, 11 and 8.
   Answer: 22 (8 + 3 = 11, 11 × 2 = 22). Options: 11, 14, 16, 19, 22.
   Trap: 11 (stopped-early: gives the half that stayed at first); 16 (skipped-a-step: doubles 8 and leaves out
   the 3); 19 (half-and-more-swapped: doubles 8 first, then adds 3); 14 (went-for-stayed: gives the birds that
   flew away, 11 and 3).
   Given: `{"ask": "input"}`, no givens; number options.
3. **Difficulty 3.** "The picture shows the buttons that Ada and Ben have now. First Ada gave Ben as many
   buttons as he had. Then Ben gave Ada as many buttons as she had by then. How many buttons did Ada have at
   first?"
   Picture: `groups` — two boxes, "Ada" and "Ben", with 16 buttons each. Solution: the boxes with 20 and 12.
   Answer: 20 (Ben's gift back: Ada 16 ÷ 2 = 8, Ben 16 + 8 = 24; Ada's gift back: Ben 24 ÷ 2 = 12, Ada
   8 + 12 = 20). Options: 8, 12, 16, 20, 24.
   Trap: 8 (stopped-early: undoes only Ben's gift); 24 (skipped-a-step: undoes only Ada's gift, 16 + 8); 12
   (undid-from-the-start: undoes Ada's gift first, then Ben's); 16 (one-side-undone: takes Ada's 8 away and
   does not give them to Ben, so he goes back to 8, and she to 16).
   Given: `{"ask": "before-moves", "of": "Ada"}`, givens
   `{"moves": [{"from": "Ada", "to": "Ben", "double": true}, {"from": "Ben", "to": "Ada", "double": true}]}`;
   number options.
4. **Difficulty 4.** "Nuri has a basket of pears. He gives a third of the pears to Mila, and 4 more for her
   brother. Then he gives half of the pears that are left to Owen, and 3 more for his sister. Now 10 pears are
   in the basket. How many pears were in it at first?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", boxes "÷3", "×2", "-4", "÷2" and "-3", 10
   comes out. Solution: the chain with 45, 15, 30, 26, 13 and 10.
   Answer: 45 (10 + 3 = 13, 2 × 13 = 26; 26 + 4 = 30 is two thirds, 30 ÷ 2 = 15, 3 × 15 = 45). Options: 26, 30,
   43, 45, 90.
   Trap: 26 (stopped-early: gives the pears after Mila's visit); 30 (skipped-a-step: leaves out the 4 and the
   3, so 20 is two thirds); 43 (half-and-more-swapped: takes 26 for two thirds and adds the 4 last, 39 + 4);
   90 (went-for-stayed: takes the 30 that stayed for the third that went, 3 × 30).
   Given: `{"ask": "input"}`, no givens; number options.
5. **Difficulty 5.** "The picture shows the shells that three friends have now. First Ada gave Ben and Cy as
   many shells as each of them had. Then Ben gave Ada and Cy as many as each of them had by then. Last, Cy gave
   Ada and Ben as many as each had by then. How many shells did Ada have at first?"
   Picture: `groups` — three boxes, "Ada", "Ben" and "Cy", with 16, 12 and 10 shells. Solution: the boxes
   with 21, 11 and 6.
   Answer: 21 (before Cy's gifts 8, 6 and 24; before Ben's 4, 22 and 12; before Ada's 21, 11 and 6). Options: 4,
   8, 11, 21, 23.
   Trap: 8 (stopped-early: undoes only Cy's gifts); 4 (one-side-undone: halves Ben's and Cy's shells at the end
   and gives nothing back to Ada); 23 (skipped-a-step: leaves out Ben's gifts, 8 + 3 + 12); 11
   (answered-other-question: gives Ben's shells).
   Given: `{"ask": "before-moves", "of": "Ada"}`, givens `{"moves": […]}`, six moves with `"double": true`: Ada
   to Ben, Ada to Cy, Ben to Ada, Ben to Cy, Cy to Ada, Cy to Ben; number options.

## Mistakes
- half-and-more-swapped: undoes "half and 3 more" in the wrong order: doubles first and gives the 3 back then.
- undid-from-the-start: works back from the first step of the story, or the first box, not from the last.
- not-undone: goes back with the same signs: multiplies again where it must share, takes away again where it
  must add.
- skipped-a-step: leaves out a box, a gift, one whole round, or the "and 3 more".
- stopped-early: undoes some of the steps and gives a number from the middle of the story.
- went-for-stayed: takes what went for what stayed: a third went, so 30 left would be one third; or gives what
  went away as what there was.
- one-side-undone: undoes a gift for one child only: takes it from the one who got it and does not return it
  to the giver.
- answered-other-question: gives what another child had at first, or the sum of all.

## Ways
- work-backwards: starts from what is left at the end and undoes each step by its opposite, the last one
  first. The goal of the topic.
- log-moves: writes a line for every gift, a number for each child, from the last line up to the first, and
  checks that the sum of each line is the same. The goal for gifts.
- draw-bars: draws the whole as a bar, cuts off the half and then the one more, and sees what the rest is. Good
  for a step of two parts.
- make-a-table: writes the steps of the story in one column and their opposites beside them, then reads up.
- draw: draws the story as boxes with arrows, one for each step, and fills them from the end.
- try: puts the number found in and walks forwards. Good after every way back.

## How to explain
Tell the story once from its start and write each step on its own line. If a step has two parts, give it two
lines. Now cover the start with your hand and stand at the end. What happened last? Undo that first: what
went away comes back, what was shared is put together again. Think of a coat over a jumper: the coat goes on
last and comes off first. When a part of the things went, ask what part stayed, for that is the number you
hold. When somebody gave something, two children change: one gets it back, the other goes back to what was
there before. Then walk forwards. Do you meet the end again?

## Pictures
- `machine` draws one chain: `ops`, one to six boxes, "+n" or "-n" to 10 000, "×n" or "÷n" to 100, written with
  the hyphen; `values`, "?" in the tile in, `null` in the tiles between, which are then not drawn, and the
  number out. On a phone two boxes stand in one row; with three or more the chain turns down and goes on from right
  to left, which the words of the picture say. A filled chain of six boxes is refused as
  too long when most tiles and boxes hold numbers of four digits. A half is written "÷2", a third that goes "÷3"
  and "×2", "less one" "+1".
- `groups` draws two or three boxes with the things the children have NOW, all of one kind: at most 24 in a
  box, two boxes in a row on a phone, the third below; a label has at most 10 characters. The statement says
  "now" and "at first", for the picture shows the end. The solution draws the start, so nobody starts with more
  than 24 either.
- `bars` draws the gifts told by a count: two bars before, one of them "?", the moves between the pictures, at
  most three, "Ada → Ben: 12", and the bars after with their numbers; a name has at most 8 characters.
- A story of "half and more", a secret number and a number that doubles have no picture: turning the words into
  boxes is the key step, and the machine is the hidden scene. That is a little under half of the tasks.
- The words tell each box, each move and what everyone has now, never a number between two steps or at first.
- The solution's picture is the chain with every tile filled, or the boxes with what everyone had at first. No
  question is read off.

## Questions
- `input` (machine): what went in; the tile in shows "?"; no givens where the number out is shown; reads every
  box and tile and tries every number to 99 999; answers {number}. No proof where two numbers fit or none, so a
  "÷2" that meets an odd number on the way ends the run. "Half and one more went", three times over with 3
  left: boxes "÷2", "-1", "÷2", "-1", "÷2", "-1" give 38. Six boxes are the most, so a third and more comes at
  most twice.
- `op` (machine): what the box "?" does; the number in and the number out are shown, the tiles between are not;
  no givens; answers {text} among the texts offered, as a box writes them, with the hyphen: "-24". No two
  offered may fit. The hidden box adds or takes away 1 to 100, or multiplies or shares by 2 to 12: the picture
  refuses another. 12 goes in, "×5", "?", "÷4", 9 comes out: "-24", for 12 × 5 = 60 and 9 × 4 = 36.
- `before-moves` (groups): what one holder had before all the gifts. Question member `of`, a
  holder by its label or its index from 0. Givens `moves` and no other, 1 to 6 in the order of the story, each
  `from` and `to`, two different holders, and exactly one of `count`, a whole number from 1 to 10 000, how many
  go, and `"double": true`: `from` gives `to` as many as `to` holds just then, so that what `to` holds doubles.
  A move names no `thing`. The scene shows what every holder has AFTER all the moves; the solver undoes them
  from the last. Reads every group and its label; answers {number}. Refused: a scene with a fence, with one
  holder, with a holder without a label or two with one label, or with two kinds of things; no moves; a move that does not fit the end: a `double` whose `to` holds
  nothing or an odd number after it, a `count` above what `to` holds after it. Every other question of `groups`
  keeps its `moves`, told from the picture forwards. Examples: boxes Ada 16 and Ben 16 with the givens of
  example 3 give 20 of Ada and 12 of Ben; Ada 16, Ben 12 and Cy 10 with the six moves of example 5 give 21 of
  Ada, 11 of Ben and 6 of Cy; Ada, Ben and Cy 12 each, Ada to Ben double, then Ben to Cy double, give 21 of Ada;
  Ada 13 and Ben 22, 12 from Ada to Ben, then 5 from Ben to Ada, give 20 of Ada.
- `value` (bars): the "?" of the bars before, from the numbers of the bars after and the moves; no givens; reads
  every bar, number and move; answers {number}. Only gifts told by a count: a gift of "as many as he had" is
  `before-moves`. The words of the statement tell the order; the solver needs none, since the sums come out alike.
- What the solvers do not prove and the words must tell: which part of a step came first, and that "half" is of
  what was there at that moment.

## Not allowed
- one box, two boxes, or + and − alone, as the whole task; the way forwards as the question;
- a named part alone, with nothing more or less in any step: fractions'; two children told "3 times as many":
  compare-groups';
- a half of an odd number on the way, or any step that is no whole number; a number below zero or above 10 000;
- more than three rounds of a step, or three rounds below difficulty 5; more than two kinds of fraction in a
  story;
- `value` from difficulty 4, `op` or `before-moves` at difficulty 1;
- "half and half a thing more", an egg or a bird cut in two;
- a drawn machine for a story told in words, or the hint "start from the end" in the statement;
- a story where it is not clear what "one more" is counted from: say "and then 3 more birds";
- three children who all end with the same number after each gave to both others: that puzzle is known everywhere;
- a walk back along arrows, which is grade 2's, or round a ring of places, which is remainders';
- things taken from a child against its wish, lost money, a loser of a game; every gift is a gift.
