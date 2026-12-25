---
id: alternation
title: Taking turns and what can be
prerequisites: [patterns, posts-and-gaps]
kinds: [line, gears, counters, necklace]
picture: 65
solver: [parity, gears, counters]
questions: [can-it-be, can-flip, fewest-flips, how-many-turn, how-many-same-way, same-way-as, fewest-moves]
read_off: []
answer: both
limits: {"asks:can-flip": {most: 0, until: 1}, "asks:fewest-flips": {most: 0, until: 1}, "asks:fewest-moves": {most: 0, until: 2}, gears-in-chain: 10}
told:
  - {says: "always (an )?(odd|even)", until: 2}
---

## Idea
Some things go to and fro between two states: on and off, face up and face down, this side and that side. After an odd number of changes the thing stands the other way, after an even number it is back. Grades 1 and 2 counted two kinds in turn and followed gears along a chain, which stays theirs; grade 3 had no such topic. Grade 4 uses the same turns to say what can be and what never can.
Seven discs lie blue side up, and at each move exactly two are turned over. The number of red ones goes up by 2, down by 2 or stays: 0, 2, 4, 6. It never leaves the even numbers, so all seven can never be red, however long one tries. With three discs a move it can be done: 3 red, then 4, for one red goes back and two blue come over, then 7.
The same thought tells the sum of odd numbers. Two odd numbers make an even one, so five of them are two pairs and one left over, and the sum is odd: no five odd numbers make 20. Signs + and − between numbers change a result only by an even amount.
A ring adds one more check, for its last place touches the first. Red and blue take turns round a ring only if it has an even number of places, and gears in a closed ring turn only if they are even in number; five of them lock.
The olympiad step is to stop trying. A few tries that fail prove nothing, but one thing that never changes does. Then the other half: where it can be, show a way, and the shortest one.
A row with a part of three or more is remainders', a jug, or who crosses in a boat, is pouring's, and a game of two players is games'.

## The learner can
- say on which side a thing is after so many changes, and which numbers of changes bring it there;
- tell whether a sum of odd numbers is odd or even by putting them in twos;
- say which totals of coins, points or signs can come and which never can;
- follow how many things stand the right way after each move, and see that this number stays odd or stays even;
- find the fewest moves: how many turns are needed in all, and whether so many moves can give them;
- see that a closed ring of gears turns only with an even number of gears, and count the gears that turn at all;
- count the swaps of neighbours that bring two kinds into turns, by the way each thing has to go.

## Harder
- a ferry between two banks, a lamp and its switch: after which number of changes it can be on the far side, or lit (1)
- the sum of five or seven odd numbers (1 and 2) → nine tickets of 1, 3 or 5 points, with a least and a largest total (3) → signs + and − between the numbers 1 to 9 (4)
- where a walker can be after 5 steps to a neighbour, forward or back (1) → after 9 or 12 steps (2) → hops of 1 or 3, with a start that is no even number (3)
- a ring where two kinds take turns: which number of places it can have (1 and 2) → a walk along the lines of squared paper that comes home: which number of steps (3)
- two gears apart from a ring that turns (2) → a ring that locks beside a chain that turns, how many gears turn (2 and 3) → two rings and a chain, or a straight row closed by a belt round its two end gears (4)
- discs turned over two at a time, all alike at the start: which number can be red (2) → some red at the start (3) → four at a time out of ten, and which can never be (3 and 4)
- the fewest moves: 9 discs by threes (2) → 7 by threes, 10 by fours (3) → 8 by threes, 10 by threes, 8 by fives (4 and 5)
- swaps of neighbours: 3 and 3 balls into turns (3) → 4 and 4 (4)
- the pool, about: 8 tasks of what can be, 10 of discs turned over, 6 of gears, 2 of swaps, the reference tasks among them.
- fewest moves for all, from all the wrong way: 9 by 3 are 3 moves, 7 by 3 are 3, 10 by 4 are 3, 9 by 5 are 3, 11 by 7 are 3, 8 by 3 are 4, 10 by 3 are 4, 12 by 5 are 4, 8 by 5 are 4; 7 by 2 and 9 by 4 never. From 3 right of 9 by 2 are 3 moves; from 3 right of 8 by 2 never.
- stories: lamps and switches, cups, cards face down, caps worn back to front, doors open and shut, a ferry between two banks, a frog on a path of stones, points on tickets, coins of odd worth, beads round a bracelet, a dance in a ring, a beetle that walks from white squares to black ones.

## Examples
1. **Difficulty 1.** "The tiles of a long path have the numbers 1, 2, 3 and so on. A beetle sits on tile 10. At each step it walks to a tile next to its own, forward or back. On which of these tiles can it be after exactly 5 steps?"
   No picture and no scene. Solution picture: `line`, style `row`, number cards 10, 11, 10, 11, 12, 11, the tiles of one such walk.
   Answer: 11 (each step leads from an even number to an odd one or back; after 5 steps the number is odd, from 5 to 15). Options: 8, 10, 11, 16, 17.
   Trap: 10 (odd-for-even: brings the beetle home, which only an even number of steps does); 8 (odd-for-even: gives an even tile after an odd number of steps); 16 (off-by-one: walks six steps forward); 17 (ignored-condition: gives a tile that five steps do not reach).
   Given: `{"ask": "can-it-be"}` (parity), givens `{"start": 10, "by": [1], "way": "either", "moves": 5}`; number options.
2. **Difficulty 2.** "Gear A turns the way the arrow shows. It turns all the other gears with it. How many other gears turn the same way as gear A?"
   Picture: `gears`, eight gears of 12 teeth: A, B, C, D, E and F in a closed ring, each beside the next at 30, 90, 150, 210 and 270 degrees, F touching A; G beside D at 90, H beside G at 30; an arrow on A, clockwise. Solution picture: the same, A, C, E and G in one colour, the others in another.
   Answer: 3 (C, E and G; B, D, F and H turn the other way). Options: 2, 3, 4, 7, 8.
   Trap: 7 (gears-same-way: lets every other gear turn like A); 8 (gears-same-way: counts A too); 4 (odd-for-even: counts those that turn the other way); 2 (ignored-condition: looks at the ring alone and leaves out the gears joined to it).
   Given: `{"ask": "how-many-same-way"}` (gears), no givens; number options.
3. **Difficulty 3.** "Every ticket in a bag is worth 1, 3 or 5 points. Ruta takes 9 tickets and adds up their points. Which of these totals can she get?"
   No picture and no scene. Solution picture: `line`, style `row`, nine number cards 5, 5, 5, 5, 5, 5, 5, 1, 1.
   Answer: 37 (nine odd numbers are four pairs, each even, and one odd number: the total is odd, from 9 to 45; 7 × 5 + 2 × 1). Options: 7, 28, 36, 37, 51.
   Trap: 28 (odd-for-even: gives an even total to nine odd numbers); 36 (off-by-one: adds up only eight tickets); 7 (ignored-condition: nine tickets bring 9 points at the least); 51 (ignored-condition: nine tickets bring 45 at the most).
   Given: `{"ask": "can-it-be"}` (parity), givens `{"start": 0, "moves": 9, "by": [1, 3, 5], "way": "up"}`; number options.
4. **Difficulty 4.** "In one move you may swap two balls that stand side by side. You want the upper row to look like the lower one. What is the fewest number of moves?"
   Picture: `counters`, cells of four green balls and then four yellow ones, the goal green, yellow in turn from cell 1, moves `swap`. Solution picture: `line`, style `row`, the balls after three moves: green, yellow, green, green, green, yellow, yellow, yellow.
   Answer: 6 (the yellow balls must come to places 2, 4, 6 and 8 from 5, 6, 7 and 8: 3 + 2 + 1 + 0 steps, and one swap brings one of them one step on). Options: 2, 4, 6, 8, 10.
   Trap: 2 (ignored-condition: swaps balls that do not stand side by side); 4 (wrong-rule: counts the balls on a wrong place, not the steps they go); 10 (odd-for-even: brings the yellow balls to places 1, 3, 5 and 7); 8 (first-found-not-best: moves balls to and fro and takes a longer way).
   Given: `{"ask": "fewest-moves", "to": "goal"}` (counters), no givens; number options.
5. **Difficulty 5.** "Eight discs are blue on one side and red on the other. In one move you turn over exactly five discs. What is the fewest number of moves that makes all of them red? If it can never be done, the answer is never."
   Picture: `line`, style `row`, eight blue circles. Solution picture: `line`, style `row`, three red circles and five blue ones, the row before the last move.
   Answer: 4 (each disc is turned an odd number of times, and eight odd numbers make an even sum, so 5, 10, 15 … must be even: 2 or 4 moves; after the first move three are blue, so two are not enough; 5, 2, 3 and 8 red ones show the way with four). Options: 2, 3, 4, 8, never.
   Trap: 2 (ignored-condition: turns only three discs in the second move); 3 (odd-for-even: three moves are 15 turns, but eight discs need an even number of turns); 8 (first-found-not-best: finds a long way and does not look for a shorter one); never (few-tries-enough: says that it cannot be after a few tries that fail).
   Given: `{"ask": "fewest-flips", "to": {"shape": "circle", "color": "red"}}` (parity), givens `{"flip": 5}`; number options and the text "never".

## Mistakes
- odd-for-even: gives an even place, sum or number of turns where only odd ones can come, or the other kind of the two.
- ring-as-line: forgets that a ring closes, so that its last gear touches the first and its last bead lies beside the first.
- off-by-one: counts one place, step, move or number too many or too few.
- ignored-condition: turns fewer things in a move than the task says, swaps things that stand apart, or passes the least or the largest total.
- wrong-rule: counts the things in a wrong place instead of the steps, or adds the same number of right ones at each move.
- gears-same-way: lets two gears that touch turn the same way.
- few-tries-enough: says "never" after a few tries, or "it can" without a way that shows it.
- first-found-not-best: takes the first way that works, though a shorter one does.

## Ways
- odd-or-even: writes after each move how many stand right, marks it odd or even, and asks what never changes. The goal of the topic.
- pair-up: puts odd numbers, places or beads in twos and looks at the one left over. Good for sums and rings.
- draw: draws the row or the ring with two colours, or arrows round the gears. Good for a ring that may lock.
- act-it-out: turns cards or coins over on the table. Good for a first try and to show a way that works.
- look-for-pattern: tries the same with two, three and four things, and sees when it works.
- try: checks the options that are left against the least and the largest number.

## How to explain
Do not start by trying everything. Look at one move first. What does it do to the number of discs that are right? If it always changes by an even amount, an odd number stays odd for ever. Write the numbers down after two or three moves and see which kind they are. Which kind do you want at the end? If it is the other kind, nobody can ever do it, and you know why. If it is the same kind, it may be possible, and now it is worth looking for a way. In a ring, always check the place where the end meets the beginning.

## Pictures
- `line`, style `row`: a row of up to 12 circles, balls or cards of one or two kinds, the sides that lie on top now. The discs' other side is told in the statement. No `labels`, `gaps`, `jumps` or `unseen` in a scene that is asked.
- Cups stand in the same row: `thing.cup-up`, upright, and `thing.cup-down`, upside down, at most eight, to be told apart on a phone; `thing.cup` pairs with neither. Lamps, caps and doors stand in words alone, or as discs of two colours.
- `gears`: at most ten wheels, about 12 teeth each, one arrow on each train, no "?". In a ring each gear stands beside the one before, by the degrees the ring needs; the last touches the first by itself. Gears of 12 teeth close a ring of 3 to 6, or of 8 to 10; seven do not fit. A gear or a chain set apart has a `gap` of 1 or more, 1 being clear to see. The picture is at most 640 wide: a chain of three goes below a ring of five. A belt closes only a straight row, uncrossed, with 16 teeth in the two end gears and 12 between: a row of 4 locks, one of 3 or 5 turns; six are too wide. The picture's words say which gears mesh, never that a ring locks.
- `counters`: a row of up to eight cells on a phone, the goal under it, the one move `swap`; all cells full.
- `necklace`: a closed ring of two kinds in turn, up to 16 beads, for a solution's picture alone.
- Never drawn: a row after a move, the turn of a second gear in a train, the number of right ones, an arrow that shows a way.
- About nine of the 26 tasks have no picture: sums, signs, steps, rings told in words, and more things than 12 to turn over. Those of `can-it-be` have no scene at all, and the solution draws cards, a ring or a row.
- Read-off: none.
- The solution's picture shows the row before the last move, the gears in two colours, or one sum that comes out right.

## Questions
- `can-it-be` (parity): which of the numbers offered can come out, or with `"not": true` which one never can; question `{"ask": "can-it-be"}`; a scene is refused. Givens are of one of two forms. Moves: `start`, a whole number from 0 to 1000; `by`, one to six different whole numbers from 1 to 100; `way`, "up", each move adds one of them, or "either", each adds or takes away; `moves`, 1 to 100, exactly so many, or, with "up" alone, left out for any number from none on. Signs: `each`, 2 to 20 whole numbers from 1 to 100 in order; the first is added, each other added or taken away. On the way the number may pass below 0. It answers among the number options, two different ones or more, from 0 to 10 000; answer {number}. No proof when none or two of them fit. Examples: number 1 above gives 11, number 3 gives 37; `{"each": [1, 2, 3, 4, 5, 6, 7, 8, 9]}` with 12, 20, 27, 34, 46 gives 27; `{"start": 0, "by": [2], "way": "up"}`, a ring built by twos, with 7, 9, 12, 15, 21 gives 12.
- `can-flip` (parity): how many things can stand the right way at once after some moves; question `{"ask": "can-flip"}`, or with `"not": true` which number never can. With a scene, a `line` of style `row`, 2 to 12 things of one kind or two, `to` is always needed, the right side as a thing, also where all are the other side; givens `{"flip": 2}` alone, exactly so many different things turned at each move, 1 to the count. With no scene `to` is refused, and givens are `{"things": 7, "up": 0, "flip": 2}`, `things` 2 to 30, `up` those right at the start. It reads every thing, tries every number of right ones once, the start's own among them, and answers among the number options, one above the count being one that never can; answer {number}. No proof when none or two fit; refused with three kinds, with two of which neither is `to`, with a "?" or an empty place, or with labels, gaps, lengths, a total, jumps or an unseen middle. Example: 7 blue discs, `to` red, flip 2, with 1, 3, 5, 6, 7 gives 6; not, with 2, 3, 4, 6, 0 gives 3.
- `fewest-flips` (parity): the fewest moves until all stand the right way; question, scene, givens and refusals as for `can-flip`, but for `not`; refused too when all are right at the start. Answer {number}, or {text}, "never", when no moves do it. Examples: number 5 above gives 4; 7 things, up 0, flip 3 gives 3; 9 things, up 0, flip 4 gives "never"; a row of 2 cups up and 5 down, `to` `thing.cup-up`, flip 3 gives 3.
- `how-many-turn` (gears): how many wheels of the picture turn at all once each arrow pushes; question `{"ask": "how-many-turn"}`; no givens; reads every wheel, belt and arrow; the pushed wheels count, a wheel joined to none that is pushed and every wheel of a train that locks do not; answer {number}. Refused with no arrow, two on one train or a "?". Some wheel must stand still: the picture's words count all the gears, so a key of all of them is given away. Example: a closed ring of five gears with an arrow, and below it a chain of three with an arrow of its own, gives 3.
- `how-many-same-way` and `same-way-as` (gears): how many other wheels turn the way a wheel turns, or which; question `{"ask": "how-many-same-way"}` for the wheel with the arrow, or with `"of": "C"`, needed where two trains show arrows; no givens; reads every wheel and belt; answer {number}, or {text} of the labels in the scene's order, "C, E and G". Refused when the wheel named does not turn.
- `fewest-moves` (counters): the fewest moves from the row to the goal; question `{"ask": "fewest-moves", "to": "goal"}`; no givens; reads every cell, the goal and the moves; answer {number}; none when no moves reach the goal.
- The counters' picture and its words are in English and in Russian, and the picture itself says "swap neighbours" under the move.
- The solvers prove what can be, not why: the reason, odd or even, is the solution's work. That a jumper stays on the path the statement must see to: it starts far from the ends.

## Not allowed
- a part of three or more that repeats, or things turned in a fixed order one after another: that is remainders';
- a jug, who crosses with whom, or how few crossings do: pouring's, and a ferry here only goes to and fro; a second player: games'; which way a line can be drawn in one stroke: paths';
- discs turned over at difficulty 1, or swaps below 3; the place or the count of a kind in a long row of two in turn, or gears with no closed ring among them: those are grade 2's;
- "Can it be done?" with yes and no as options: ask which number can come, or how few moves, with "never" as one option;
- a move that turns "up to" so many things: the statement says "exactly";
- a total that only its size rules out as the key, or four options that all fail by their size;
- the words parity, invariant or proof, a colouring told as a method, or a number below 0;
- children sorted by looks or by sex, boys and girls in turn too: things, animals, or dancers with red and blue scarves take turns;
- the seven cups turned two at a time as the whole of a task: it is known everywhere; vary the count, the start and the question.
