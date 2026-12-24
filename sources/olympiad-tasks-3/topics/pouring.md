---
id: pouring
title: Pouring
prerequisites: [rules, compare-groups]
kinds: [containers]
picture: 50
solver: containers
questions: [level-after, fewest-pours, cannot-measure, pour-to-equal, how-many-fills]
read_off: []
answer: number
limits: {"asks:fewest-pours": {most: 0, until: 1}, "asks:cannot-measure": {most: 0, until: 2}, "asks:pour-to-equal": {most: 0, from: 4}, "asks:how-many-fills": {most: 0, from: 3}}
---

## Idea
A jug has no marks, so only two amounts in it are sure: empty and full. Every other amount is what stays
behind after a move: fill a jug to the top, empty it, or pour one into another until the first is empty or
the second is full. A full 9-litre jug poured into an empty 4-litre jug leaves 9 − 4 = 5 litres; empty the
small jug, pour again, and 5 − 4 = 1 litre is left, in 4 moves. The other way, the small jug is poured into
the big one again and again: 4, 8, and at the third time only 1 litre more fits in, so 3 litres stay in the
small jug. The step of the topic is to write down after every move how much each jug holds, and never to
come back to a line that is there already. Then two ways can be compared: the fewest moves are asked, not
the first way that works. Some amounts never come: with jugs of 4 and 6 litres every amount is even. The
topic is new in this grade; grade 2 only made two jugs even where both amounts were told. A chain of numbers
undone, with no jugs, is rules'; a story of "4 times as much" where nothing is poured is compare-groups';
how many bottles are needed for all the juice is equal-groups'.

## The learner can
- follow a list of moves and say how much each jug holds after every one;
- see what stays behind when the second jug is full: 10 litres into a 4-litre jug leaves 6;
- top up a jug that holds some, and take what went in from the jug that gave it;
- measure an amount with two jugs and a tap, or with three jugs and no tap, writing a line for each move;
- compare the way that starts with the big jug and the way that starts with the small one;
- say why an amount can never be measured, when both jugs hold an even number of litres or so many threes;
- find how much is in a second tank from "4 times as much", then pour half of the difference to make both
  the same.

## Harder
- moves drawn, two or three (1) → four or five, a jug topped up (2, 3) → moves told in words (3, 4)
- an amount left in the big jug (2 moves) (2) → 4 moves (2, 3) → 6 moves, two ways to compare (4) → three
  jugs and no tap, 5 or 6 moves (4, 5)
- one start: the big jug first is best (2, 3) → the small jug first is best, topping up the big one (3, 4)
- both tanks the same, one amount told by the other, "4 times as much" (2) → "3 times as much and 4 litres
  more", or some poured out first (3)
- a tank that holds some, filled to the top with a small jug (1) → fills counted after a move or two (2)
- never measured: both jugs even (3) → both in the table of 3 or of 5 (4)
- the pool, about: 5 tasks of moves followed, 8 of fewest moves, 3 of amounts that never come, 3 of the same
  amount in both, 2 of filling up, the reference tasks among them.
- stories, each with jugs of its own: watering a garden, soup for a camp, paint mixed in buckets, an
  aquarium, juice for a party, a potion for a play, sand in place of water, milk at a farm, a pond for
  ducks, a trough for horses.
- jugs that give the pool, with a tap, by the fewest moves: 2 moves — 4 and 9 for 5, 5 and 9 for 4, 3 and 10
  for 7; 4 moves — 4 and 9 for 1, 5 and 8 for 2, 6 and 10 for 2, 5 and 9 for 1, 3 and 10 for 4, 7 and 10 for
  4, 5 and 12 for 2; 6 moves — 4 and 7 for 6, 5 and 8 for 6, 7 and 10 for 6, 5 and 11 for 4. With no tap,
  the first full: 9, 5 and 4 for 3 in 4 moves, for 6 in 5, for 2 in 6; 11, 6 and 5 for 7 in 5.

## Examples
1. **Difficulty 1.** "Bucket A is full at the start. The arrows show three moves. A move ends when one is empty or the other is full. How
   many litres are in bucket A at the end?"
   Picture: containers, unit "l", no marks — a bucket A of 10 l and a jug B of 4 l; the start: 10 and 0; row
   1: A into B; row 2: B into the sink; row 3: A into B; after each move both levels "?". Solution: the same
   rows with 6 and 4, 6 and 0, 2 and 4.
   Answer: 2 (10 − 4 = 6, 6 − 4 = 2). Options: 0, 2, 3, 4, 6.
   Trap: 6 (stopped-early: gives A after the first move); 0 (poured-past-full: pours all of A into B, though
   B holds only 4 litres); 4 (number-from-text: gives what jug B holds); 3 (off-by-one: counts back one too
   few).
   Given: `{"ask": "level-after", "of": "A"}`, no givens; number options.
2. **Difficulty 2.** "There are 6 litres of water in the blue tank. The green tank has 4 times as much. Both
   tanks have room for more. You want the same amount in both. How many litres must you pour from the green
   tank into the blue one?"
   No picture. Hidden scene: containers, unit "l", amounts — tank A, green, 30 l with 24 in it; tank B,
   blue, 30 l with 6. Solution: the tanks with 15 and 15, the arrow marked 9 l.
   Answer: 9 (4 × 6 = 24, 24 − 6 = 18, 18 ÷ 2 = 9). Options: 6, 9, 10, 15, 18.
   Trap: 18 (stopped-early: pours the whole difference, so the blue tank gets ahead); 15 (stopped-early:
   gives what both hold at the end); 6 (number-from-text: gives what is in the blue tank); 10 (off-by-one:
   takes one too many for half of 18).
   Given: `{"ask": "pour-to-equal", "a": "A", "b": "B"}`, no givens; number options.
3. **Difficulty 3.** "There is a tap by the jugs, and the jugs have no marks. Filling a jug, emptying it or
   pouring it into the other is one move. What is the fewest moves to get exactly 2 litres in one jug?"
   Picture: containers, unit "l", no marks — a jug A of 6 l and a jug B of 10 l, both empty. Solution: the
   rows 6 and 0, 0 and 6, 6 and 6, 2 and 10.
   Answer: 4 (fill A, pour it into B, fill A again, pour until B is full: 4 fit in, 6 − 4 = 2). Options: 1,
   2, 3, 4, 8.
   Trap: 1 (guessed-half-full: fills a jug to a 2-litre mark it does not have); 2 (number-from-text: gives
   the litres); 3 (off-by-one: forgets to count the first filling); 8 (first-found-not-best: starts with the
   big jug and does not try the small one).
   Given: `{"ask": "fewest-pours"}`, givens `{"measure": 2, "tap": true}`; number options.
4. **Difficulty 4.** "Mina has a tap, a 4-litre jug and a 10-litre jug. The jugs have no marks. She can fill
   them, empty them and pour from one into the other. Which number of litres can she never get in one jug?"
   No picture. Hidden scene: containers, unit "l" — jug A of 4 l and jug B of 10 l, both empty. Solution:
   the rows that give 6, 2 and 8, to see that every amount is even.
   Answer: 7 (4 and 10 are even, so every amount left is even). Options: 2, 4, 6, 7, 8.
   Trap: 4 (number-from-text: takes a jug's own size, which one filling gives); 6 (poured-past-full: thinks
   the big jug goes empty into the small one, though 6 litres stay); 2 (wrong-jug-emptied: empties the big
   jug, which holds the 6 litres still needed); 8 (stopped-early: pours the small jug into the big one once,
   not twice).
   Given: `{"ask": "cannot-measure"}`, givens `{"tap": true}`; number options.
5. **Difficulty 5.** "Bucket A is full. There are no marks and no tap here. All the water must stay in the bucket and the
   jugs. Each time you pour, it is one move. What is the fewest moves to get exactly 5 litres in bucket A?"
   Picture: containers, unit "l", no marks — a bucket A of 7 l, full; jugs B of 4 l and C of 3 l, empty.
   Solution: the rows 4, 0, 3; 4, 3, 0; 1, 3, 3; 1, 4, 2; 5, 0, 2.
   Answer: 5 (A into C, C into B, A into C, C into B until B is full, B into A). Options: 1, 4, 5, 6, 7.
   Trap: 7 (first-found-not-best: starts with the bigger jug B); 4 (stopped-early: stops with 4 litres in B
   still to go back); 6 (off-by-one: counts the start as a move); 1 (guessed-half-full: pours 2 litres out
   by eye).
   Given: `{"ask": "fewest-pours"}`, givens `{"measure": 5, "tap": false}`; number options.

## Mistakes
- wrong-jug-emptied: empties the jug that holds what is still needed, or pours it straight back, and stands
  at an earlier line again.
- poured-past-full: pours in more than there is room for, or forgets what stays behind in the first jug.
- guessed-half-full: fills or pours by eye to a mark the jug does not have.
- first-found-not-best: counts the moves of the first way that works and does not try to start with the
  other jug.
- stopped-early: gives the amount after a move on the way, stops a move too soon, or pours the whole
  difference.
- off-by-one: forgets the first filling, counts the start as a move, or counts back one too few.
- number-from-text: gives a jug's size or the litres asked for.

## Ways
- log-moves: writes a line for every move, a number for each jug, and never comes back to a line that is
  there. The goal of the topic.
- act-it-out: pours water, rice or sand with real cups. Good for a first try and to see what stays behind.
- work-backwards: asks which line could come just before the amount asked, and how full the other jug was
  then.
- try: tries the way that starts with the big jug, then the way that starts with the small one, and
  compares.
- draw: draws the jugs and shades the water after every move. Good for moves told in words and for two
  tanks.

## How to explain
A jug without marks tells you the truth only when it is empty or full. So pour until something is empty or
full, and ask what stayed behind. Draw a table with a column for each jug, and write a new line after every
move. If a line is in your table already, you have walked in a ring: go back and choose another move. When
you find the amount, count the moves, not the start. Then begin again with the other jug. Is that way
shorter? And if every line holds only even numbers, ask yourself whether an odd one can ever come.

## Pictures
- containers draws two or three jugs, buckets or tanks side by side, each with its label, "A", "B" or "C",
  and its capacity in litres, `unit: "l"`; no marks, so a jug in sight is empty or full. The statement calls a vessel that starts full "full", for a drawn one may look short of it. For `fewest-pours`
  only the start is drawn.
- For `level-after` the rows below the start show the arrows of each move, one move a row, at most five, and
  "?" for every level: the moves are the facts, the amounts are the answer's way. For two tanks, for filling
  up and for a jug that holds some at the start, `amounts: true` writes what each holds.
- The statement of a drawn row of moves says when a move ends: one is empty or the other is full.
- About half of the tasks have no picture: jugs told with their sizes, moves told in a row, two tanks. The
  hidden scene is the start; the moves told stand in the givens.
- The picture's words tell sizes, levels at the start and arrows, never a level after a move. No question is
  read off.
- The solution picture draws every row of the shortest way with its amounts, at most six rows, which is five
  moves; a longer way puts two pours into one vessel in a row, never one in and one out of
  it, or starts after the first move, which the words tell.

## Questions
- `level-after` (containers): how much the vessel `of` holds when all the moves are made; question
  `{"ask": "level-after", "of": "A"}`, `of` a vessel by its label or its index from 0. The moves are those of
  the scene's rows after the first, every pour of a row in order, its vessels numbered from 1 as the kind
  numbers them; or, where the scene has one row, givens `{"moves": [{"from": "tap", "to": "B"}, {"from":
  "B", "to": "A"}, {"from": "B", "to": "out"}]}`, 1 to 8 moves, `from` a vessel or "tap", `to` a vessel or
  "out", a vessel named as `of` is, by its label or its index from 0. A move goes on until the first is
  empty or the second is full; a drawn pour with an `amount` moves that much. It reads every vessel, the
  first row and every later row; the answer {number}. Refused: moves in both places or in none, later rows
  that draw no pour, a move from the tap to "out" or from a vessel to itself, a capacity or a first level
  asked, the level asked shown in the last row, a drawn `amount` that the arrow's `label` hides, as "?", and a
  drawn move that moves nothing; a told one that moves nothing leaves no proof. Example 1 gives 2; jugs A of
  9 l and B of 4 l, empty, with the moves tap to B, B to A, tap to B, B to A give 8 in A.
- `fewest-pours` (containers): the fewest moves after which some vessel holds exactly the
  amount; question `{"ask": "fewest-pours"}`; givens `{"measure": 3, "tap": true}`, `measure` a whole number
  from 1 to 20, `tap` true or false. With `tap` true a move fills a vessel to the top, empties it or pours
  one into another; with false only pouring is a move. It reads every vessel and its level in the one row,
  and searches all states, the fewest moves first; the answer {number}. At most three vessels of 20 at most.
  It counts any vessel, so a statement that names one is used only where no other holds the amount sooner.
  Refused: more than one row, more or larger vessels, a level or a capacity asked, `measure` above every
  capacity, or held by a vessel at the start. No proof when the amount never comes. Example 3 gives 4,
  example 5 gives 5.
- `cannot-measure` (containers): which of the numbers the task offers no vessel can ever
  hold; question `{"ask": "cannot-measure"}`; givens `{"tap": true}`; moves, reads and limits as for
  `fewest-pours`; it answers among the number options, two different ones or more, whole and from 1 to the
  largest capacity; an amount held at the start counts as held; the answer {number}. No proof when all can be held
  or when two cannot, and "It cannot be told" matches neither. Example 4 gives 7.
- `pour-to-equal` (containers): how much to pour from `a` into `b` so that both hold the same, the hidden
  scene holding the amounts worked out from the statement; one row, both levels shown; no givens; an odd
  difference or too little room has no answer; the answer {number}.
- `how-many-fills` (containers): how many fills of the empty vessel `of` empty the vessel `from`, or bring
  `into` to its top; exactly one of `from` and `into`; one row, the levels shown; no givens; the answer
  {number}, whole or none.

## Not allowed
- a capacity above 12 litres where moves are searched, or above 40 in a tank; more than three vessels, more
  than six moves as a key, or a half litre;
- millilitres, marks on a jug, a slanted jug, or "about";
- the count of moves asked where the statement does not say what one move is;
- `cannot-measure` with an amount larger than both jugs: it would need no thought; an amount offered that
  needs more than six moves;
- the jugs 3 and 5, and 8, 5 and 3, 10, 7 and 3 or 12, 8 and 5 to share into two equal parts: they are known
  everywhere;
- `pour-to-equal` with both amounts told, which is grade 2's, or with "3 times as much" and no more: there
  the answer is the smaller amount itself;
- `how-many-fills` as a bare sharing task: the vessel holds some already, or fills are counted after another
  step;
- the hint "start with the small jug" or "all the amounts are even" in the statement;
- hot or unsafe liquids, medicine, wine or petrol, and water wasted for fun.
