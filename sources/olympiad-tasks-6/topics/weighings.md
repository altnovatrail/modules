---
id: weighings
title: Clever tests
prerequisites: []
types: [each-cut-at-most-doubles, own-set-of-answers, mix-on-the-pans, powers-as-weights, catch-the-hidden]
kinds: [cut, grid, balance, bits, graph]
picture: 55
solver: [cut, bits, grid, balance, hide]
questions: [fewest-cuts, fewest-rounds, fewest-tests, most-told, by-marks, same-marks, suspects, fewest-weighings, first-mix, can-find, make, can, fewest, sure-looks, may-be, can-catch]
read_off: []
answer: both
told:
  - {says: '\b(?:at most )?(?:twice as many|doubles?)\b', until: 1}
---

## Idea
There are many cases and few tests, so each test has to cut off as many cases as it can. Grade 5 counted the answers of a balance, 3, 9, 27, for one false coin among coins all alike; that is known here. Grade 6 counts where nobody weighs, plans all the tests beforehand, uses what is known of the things from the start, and hunts something that moves.

`each-cut-at-most-doubles`: one step makes at most two out of each piece, so the number of pieces at most doubles: 1, 2, 4, 8, 16. Ten pieces need four cuts, if the pieces are laid on one another and cut in one go. Then show a way that reaches the bound. It goes backwards too: after a question with "yes" or "no" half the cases or more may be left. In `own-set-of-answers` all the tests are fixed beforehand; here each step knows the one before.

`own-set-of-answers`: all the tests are set at the same time, and all the answers come together. Give each thing its own set of tests: one is in the first, one in the second, one in both, one in none. Two tests tell 4 things apart, three tests 8. The tests that come out bad name the thing. The sign: "he can look only once".

`mix-on-the-pans`: the coins are not all under the same suspicion. A false red one would be too light, a false blue one too heavy. Put both colours on each pan. If the left pan goes up, the false coin is a red one on the left or a blue one on the right: with 2 red and 1 blue on each pan a tilt leaves 3 cases. Each of the three ways should leave equally many. Where the count 3, 9, 27 of grade 5 gives the answer with no thought of colours, it is no task of this type: ask how the coins lie, or what a weighing leaves. In `each-case-its-own-trace` scales show one number; here there are three ways, and a next step.

`powers-as-weights`: of 1, 2, 4, 8 or of 1, 3, 9, 27 the largest is more than all the smaller ones together. So take the largest that fits, for the others cannot make up for it, and go on with the rest. Of 1, 3, 9 and 27 the amount 31 needs the 27, then 4 is 3 and 1, and there is no other way. In `doubling-sum`, of clever-counting, all the powers are added up; in `count-in-another-base` the order of the signs matters; here one asks which of them are in the set, and why no other set will do.

`catch-the-hidden`: something hides, and moves between the tests. Do not follow it, for nobody sees it; mark every place where it may still be. A look takes one mark away, a night moves all the marks next door. With three boxes in a row look twice into the middle one: after the first look it may be at either end, so at night it must come to the middle. The sign: an empty place may be full again tomorrow. In `i-do-not-know`, of who-knows-what, words cross cases out and nothing moves.

## The learner can
- say how many pieces there can be at most after so many cuts, and show a way that reaches it, a sheet by each of its two sides;
- give every thing its own set of tests, the empty set too, and read a thing off the tests that came out bad;
- say after a weighing of two colours which coins are still under suspicion, and share the colours out so that each answer leaves equally many;
- take the largest power that fits, and say why smaller ones cannot replace it;
- keep a list of all the places where a hidden one may be, and move it on after each look;
- show that no plan can be sure, when a night brings back every place.

## Harder
- `each-cut-at-most-doubles`: a strip of ten, cut in piles: 4 (1) → a sheet of 3 by 8: 2 and 3 cuts, 5; a number from 1 to 100 and questions with "yes" or "no": 7 (2) → a sheet of 5 by 9: 7, though 45 pieces alone would allow 6; two children know a piece of news, each one who knows tells one more in a minute, and 60 know it: 5 minutes (3) → the knife goes through four pieces at most, a strip of twenty: 6 (4)
- `own-set-of-answers`: a table of drops, and two cards glow: which jar (1) → 20 jars, how many cards; 16 jars, and perhaps no jar at all is the one: 5 (2) → which two jars cannot be told apart by the plan drawn (3) → each jar has enough for two drops only: how many jars do 5 cards tell apart: 16; cards that did not glow are used again on the next nights: 2 cards and 3 nights, 16 jars (4)
- `mix-on-the-pans`: a tilt with two colours on each pan, how many coins are left: 3 (1) → a level weighing, and how many more are needed (2) → how many of the second colour go on each pan; one red and one blue coin alone: can the false one be found, and why not (3) → a third colour, either too light or too heavy: 4, 4 and 4 coins: 3 (4) → 10 red, 9 blue and 4 white beads, white ones faulty either way, 3 red and 4 blue on each pan, three weighings: how many white ones: 1 (5)
- `powers-as-weights`: five lamps worth 1 to 16, which ones make 21 (1) → cards from 1 to 128, how many make 180: 4 (2) → two coins each of 1, 3, 9 and 27: how many coins pay 61: 5; two children share out all the cards, one has so many points more, who has which (3) → can the lead be just so large, and why not (4) → one has three times as many points as the other: 3, 27 and 243 (5)
- `catch-the-hidden`: three or four boxes in a row, the fewest looks: 2 and 4; six boxes, 2 and 3 were empty: in how many may it be next day: 5 (2) → five boxes, one of them off the row: 4; two friends look into one box each, six in a row: 3 evenings (3) → five boxes in a ring, or a hider that may also stay: can one be sure, and why (4) → a row with two boxes off it (5)
- stories: clay, dough, news in a school, a number game, glowing paint, seeds that sprout or not, medals, buttons, lamps with numbers, tokens of a fair, a toy robot in a cellar, a cat in baskets

## Examples
1. **Difficulty 1, `each-cut-at-most-doubles`.** "Nils has a strip of clay marked into ten squares. He wants ten single squares. Before each cut he may lay pieces on one another or side by side, and cut them all at once. Every cut is straight and goes along marked lines. What is the smallest number of cuts?"
   Picture: cut — `cells` one row "##########". Solution picture: cut — the strip in ten `parts`.
   Answer: 4 (after three cuts there are at most 2, 4, 8 pieces; with four: 5 and 5, then 2 and 3 twice, then 1, 1, 1 and 2 twice, then the last twos). Options: 3, 4, 5, 9, 10.
   Trap: 3 (stopped-early: stops when there are 8 pieces); 5 (first-found-not-best: halves the strip, lays the halves together and then cuts off square by square); 9 (one-at-a-time: cuts one piece at a time); 10 (one-at-a-time: gives every square a cut of its own).
   Given: `{"ask": "fewest-cuts", "stack": true}` (cut), no givens; number options.
2. **Difficulty 2, `own-set-of-answers`.** "One of 20 jars of white paint glows in the dark. Nobody knows which one. Yusuf has small cards and may put drops from several jars on one card. A card glows if it has a drop of that paint. He prepares all the cards by day and looks at them once, at night. What is the smallest number of cards that is sure to name the jar?"
   No picture and no scene. Solution picture: grid — rows A, B and C, columns 1 to 7, each column with other cells coloured.
   Answer: 5 (each card glows or not, so four cards give 16 different answers, too few for 20 jars; five give 32, and each jar gets its own set of cards). Options: 4, 5, 9, 19, 20.
   Trap: 4 (same-set-twice: has 16 sets for 20 jars, so some jars share one); 9 (first-found-not-best: lays the jars out in 4 rows of 5 and takes a card for each row and each column); 19 (one-at-a-time: tests jar by jar and leaves the last one out); 20 (one-at-a-time: takes a card for each jar).
   Given: `{"ask": "fewest-tests"}` (bits), givens `{"things": 20}`; number options. Today `{"ask": "fewest-weights-to", "pans": "one"}` (bits), givens `{"to": 19}` gives the same 5.
3. **Difficulty 3, `mix-on-the-pans`.** "A box holds 13 red and 14 blue beads. Just one of the 27 is faulty. If it is red, it is a little too light. If it is blue, it is a little too heavy. All the others weigh the same. Leyla has a balance with no weights and must be sure to find the bead in three weighings. First she puts 6 red beads on each pan. How many blue beads must she add to each pan?"
   No picture and no scene. Solution picture: balance — 2 red and 1 blue ball on each pan, the left pan higher, each ball for three beads.
   Answer: 3 (two more weighings settle 9 cases at most; a tilt leaves 6 red beads of the higher pan and the blue ones of the lower, so at most 3 blue; beside may lie 9 at most, 1 red and 8 blue, so at least 3). Options: 0, 3, 6, 7, 8.
   Trap: 0 (one-at-a-time: tests the red beads first and the blue ones later); 6 (first-found-not-best: lays as many blue as red, and a tilt leaves 12 cases); 7 (first-found-not-best: shares all the blue beads out over the two pans); 8 (stopped-early: gives the blue beads that stay beside).
   Given: `{"ask": "first-mix"}` (balance), givens `{"colours": [{"color": "red", "odd": "lighter", "count": 13}, {"color": "blue", "odd": "heavier", "count": 14}], "pan": [{"color": "red", "count": 6}], "weighings": 3}`; number options.
4. **Difficulty 4, `powers-as-weights`.** "Yara puts the five cards in the picture into two heaps, and she uses all of them. Each card is worth the points that it shows. Can one heap be worth exactly 101 points more than the other, and why?"
   Picture: bits — look `cards`, the values 1, 4, 16, 64 and 256, no `on` and no `total`. Solution picture: the same with the 256 face up and the others face down.
   Answer: Impossible: the heap with the 256 is ahead by 171 points or more (the other four make 85, and 256 − 85 = 171).
   Options:
   "Possible: the heap with the 256 is ahead, and small cards bring it down to 101"
   "Possible: 221 and 120 points differ by 101 and make all the points together"
   "Impossible: no cards among them are worth exactly 101 points together"
   "Impossible: the heap with the 256 is ahead by 171 points or more"
   "Impossible: every way that we tried gave another difference"
   Facts:
   - A: with some small cards in the other heap the lead of the 256 can come down to 101; false: with all four of them there it is still 171.
   - B: 221 and 120 differ by 101 and add up to 341; true; the side does not follow: no cards are shown that make 221.
   - C: cards below the 256 make 85 at most, so none make 101; true; the side does not follow: 101 is the lead, not what a heap is worth.
   - D: the 256 is 171 more than all the others together; true; the side follows: one heap has it, and its lead is never smaller.
   - E: the ways tried gave other leads; true; the side does not follow: other ways are left.
   Trap: A (largest-left-out: does not see how far the largest card outweighs the rest); B (stopped-early: finds the two numbers and does not ask for the cards); C (stopped-early: looks for 101 points, not for the lead); E (few-tries-enough: takes some tries for a reason).
   Given: `{"ask": "can", "total": 221}` (bits), no givens; the side is no.
5. **Difficulty 5, `catch-the-hidden`.** "Seven boxes are joined by tubes, as in the picture. A hamster sits in one of them. Every evening Lin opens one box. If the hamster is not there, it runs through one tube into the next box that night, and never stays. What is the smallest number of evenings after which Lin is sure to have found it, with the best plan?"
   Picture: graph — circles 1 to 5 in a row, each joined to the next, 6 above 2 and joined to it, 7 below 4 and joined to it. Solution picture: the same, 2 and 4 green.
   Answer: 6 (boxes 2, 3, 4 catch it if it began in 2 or 4: if 2 is empty it was in 4, so next day it is in 3, 5 or 7; if 3 is empty, on the third day it is in 4. If it began in another box, it is in 2 or 4 on the fourth day, and 2, 3, 4 once more will do; no plan of five days empties the list). Options: 3, 5, 6, 7, 10.
   Trap: 3 (stopped-early: follows only a hamster that began in box 2 or 4); 5 (forgot-it-moves: opens the boxes of the long row one after another); 7 (forgot-it-moves: opens every box once); 10 (first-found-not-best: goes along the long row and back again).
   Given: `{"ask": "sure-looks"}` (hide), no givens; number options.

## Mistakes
- one-at-a-time: cuts, tests or weighs one thing after another, or one colour after the other.
- first-found-not-best: takes the first plan that works, or lays the colours out half and half.
- same-set-twice: gives two things the same tests, so that the answers cannot tell them apart.
- misread-balance: thinks of one colour only after a tilt, or takes the wrong pan for it.
- largest-left-out: leaves out the largest that fits, or trusts the small ones to make up for it.
- forgot-it-moves: crosses a place out for good after one look.
- stopped-early: gives the pieces of one cut less, half of the plan, or the coins beside the balance.
- few-tries-enough: says that it cannot be done because some tries have failed.

## Ways
- halve-the-cases: counts the cases that are left, and chooses the test that leaves as few as can be, whatever it says. The topic's own way.
- mark-where-it-can-be: marks all the places of the hidden one, and moves the marks after every look.
- make-a-table: a row for each test and a column for each thing, and no two columns alike.
- worst-case: asks which answer of the balance leaves most cases, and makes that one smaller.
- look-at-the-largest: asks of the largest power whether it is in, and what the others make without it.

## How to explain
Count the cases before you plan. How many answers has one test? After the unluckiest answer, how many cases are left? A good test leaves about equally many, whatever it says. Lay pieces together and cut them all; put both colours on each pan; let each jar stand on its own set of cards. If it hides and moves, do not chase it: mark every place where it can be tonight, and where each mark can be tomorrow. When there are more cases than answers, no plan helps, and that is a proof.

## Pictures
- cut: a strip of up to 10 squares, or a sheet of up to 6 rows and 9 columns, never a pile or a cut.
- grid: tests as rows A to E, at most five, things as columns 1 to 8, coloured where a drop is. It shows a plan made already; where the plan is asked, it stands in the solution.
- balance: one weighing, 2 to 8 balls of two or three colours on a pan, the colour alone; on a phone 4 a pan are large. What lies beside is told.
- bits: looks `cards`, `lamps` or `rods`, up to eight places, six on a phone; no state and no total where the child has to find the total, else all "?" and the total.
- graph: 3 to 8 circles with numbers, at least one step apart, five in a row at most; a mark or a colour stands in the solution only.
- Pictured: nearly all of `catch-the-hidden`, four or five of `powers-as-weights`, half of the other types, 14 to 19 of the 30.

## Questions
- `fewest-cuts` (cut): with `stack` true the fewest cuts that part a strip or a sheet into single squares, the pieces laid together before each; no givens; reads `cells`, 1 to 10 rows of 1 to 12; {number}. 3 by 8 gives 5.
- lacks question `fewest-rounds` (bits): the fewest rounds in which a count comes from `from` to `to` or past it, no scene; givens `from`, 1 to 10 000, `to`, more than it and up to 10 000, `times`, 2 or 3, the most one round multiplies by, and, if need be, `most`, 1 to 10 000, the most it adds; {number}. From 1 to 100 by 2: 7; from 2 to 60: 5; from 1 to 20 with `most` 4: 6, for 1, 2, 4, 8, 12, 16, 20.
- lacks question `fewest-tests` (bits): the fewest tests, all planned beforehand, each "yes" or "no", that name one thing of `things`, 2 to 10 000; no scene. Givens beside it, if need be: `none` true, perhaps none of them is the one; `most-on`, 1 to 5, the most tests a thing can stand in; or `nights`, 2 to 4, where a test that has not answered is used again, so it answers on one of the nights or never; {number}. 20 give 5; 16 with `none` 5; 16 with `most-on` 2 give 5; 16 with 3 `nights` 2.
- lacks question `most-told` (bits): the same turned round, givens `tests`, 1 to 10, in the place of `things`: the most things that can be told apart; {number}. 4 give 16, 5 with `most-on` 2 give 16.
- lacks question `by-marks` (grid): which column has its coloured cells in just the rows `on`, as `{"ask": "by-marks", "on": ["A", "C"]}`; no givens; reads cells and labels of a grid of 2 to 5 rows and 2 to 10 columns, each cell empty or filled with one colour; {text}, the column's label. Not proved where two columns fit. Rows "0110101", "1010011" and "1101001" with on A and C: 2.
- lacks question `same-marks` (grid): of the same grid, the two columns with the same cells coloured; {text}, "3 and 6"; no answer where all differ. Rows "011001", "101001" and "110100": "3 and 6".
- lacks given `colours` (balance), for `suspects` and `fewest-weighings` in the place of `odd` and `things`: 1 to 3 colours, each `{"color": "red", "odd": "lighter", "count": 5}`, `odd` "lighter", "heavier", "either" or "never", a true one, `count` 1 to 27, 40 in all. Just one thing is false, in the way its colour says. `suspects` reads the one weighing drawn, balls with no labels: 6 yellow, lighter, and 3 blue, heavier, with 2 yellow and 1 blue on each pan, a tilt leaves 3, a level balance 3.
  `fewest-weighings`, no scene or one weighing drawn, with `find` "thing": 4, 4 and 4 of the three ways give 3; no answer where no number of weighings is sure.
- lacks question `first-mix` (balance): givens `colours`, two or three, `pan`, a list of all but one of them, each with how many lie on each pan, and `weighings`, 1 to 4, this one among them: how many of the last colour go on each pan, so that the weighings are sure to find the thing; {number}, 0 too; not proved where more than one number does it. Example 3: 3.
- lacks question `can-find` (balance): givens `colours`: whether any number of weighings is sure to find it; a truth. 1 lighter and 1 heavier: no; with 1 "never": yes.
- `make`, `fewest`, `can` (bits): which places make the total, {text}, "3, 27 and 243" in the order drawn; how many at the least, {number}; whether it can be made, a truth. No givens. The question names `total` and the scene shows no state, or the scene has `total` and all places "?". Look `rods` with `most` 2 and the values 27, 9, 3, 1 stands for two coins of each: 61 needs 5.
- lacks solver `hide`: one hides in a place of a net and, after every look that misses, goes along one line to the next place. The solver keeps the set of places where it may be. Scene: graph with 2 to 10 nodes, straight or bent edges with no arrows and no lengths; every node and edge is read. Givens, for all its questions: `looks`, how many places are looked into at a time, 1 or 2, 1 when left out; `stays` true where it may also stay. Its questions:
- lacks question `sure-looks` (hide): the fewest times one has to look to be sure, by every plan, set by set; {number}; no answer where no plan is sure. Three in a row 2, four 4, five 6, six 8; six with `looks` 2: 3; example 5: 6.
- lacks question `may-be` (hide): member `after`, 1 to 6 names of places looked into, one a day, all empty: in how many places it may be when the next look comes, {number}. Six in a row after 2 and 3: 5.
- lacks question `can-catch` (hide): whether some plan is sure; a truth. A ring, or any net with `stays` and one look: no.
- What no solver proves, and the words tell: that a cut goes through a pile, that all cards are seen at once, the facts of a reason.

## Not allowed
- one false coin among coins all alike, or weights that weigh every mass: grade 5 has both;
- more than three weighings, seven tests or eight places;
- "the fewest" where luck is meant: the statement says "sure"; a hider of which it is not said whether it may stay;
- spoiled food, poison, illness, a hunter or a trap: paint glows, seeds sprout, a hamster is found and fed;
- animals or people on a pan; coins as money that somebody has falsified.
