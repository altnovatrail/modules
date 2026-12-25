---
id: pouring
title: Pouring and river crossings
prerequisites: [working-backwards]
kinds: [containers, river]
picture: 65
solver: [containers, river]
questions: [level-after, fewest-pours, cannot-measure, fewest, next, bank, wrong]
read_off: []
answer: both
limits: {"asks:level-after": {most: 0, from: 4}, "asks:cannot-measure": {most: 0, until: 2}, "asks:fewest-pours": {most: 0, until: 1}, "asks:bank": {most: 0, from: 3}, "asks:wrong": {most: 0, until: 1}}
---

## Idea
Two kinds of story, one way of thinking: write down after every move how things stand, and never come back to a
line that is there already. In a pouring the line says how much each jug holds. A jug has no marks, so only
empty and full are sure, and every other amount is what stays behind: a 7-litre jug poured twice into a 9-litre
bucket fills it and keeps 5. In a crossing the line says who stands on which bank. Its olympiad step is that
somebody must bring the boat back: a way back is a move too. Four friends with a boat for two need 5 crossings,
not 2, since each trip there and back brings only one friend more to the other bank. When the boat holds one
bear or two beavers, both beavers go first, for one of them can then bring the boat back to the bear: 4
crossings for every bear, and 1 last one for the beavers. Then two ways are compared, for the fewest moves are
asked, not the first way that works. Grade 3 poured in up to six moves with two jugs, or five with three; here
it is up to eight, with larger jugs, the way that starts with the small one is often the shorter, and the
crossings are new. Both tanks made the same, and filling up, stay grade 3's. A chain of numbers or gifts undone
is working-backwards'; whether a thing can be at all by odd and even is alternation's; two players in turn are
games'; a boat with a speed is motion's.

## The learner can
- follow six to eight moves told in words, a line for each, and say what every jug holds;
- find an amount with two jugs and a tap, or with three jugs and no tap, and try both ways to start;
- say which amounts can never come, when the litres of all the jugs are in the table of 2, 3 or 4;
- keep a list of the two banks and of the side where the boat is;
- count the crossings there and back, and see what one round there and back really gains;
- choose who goes first so that somebody light can bring the boat back;
- keep a rule on both banks after every crossing, and bring somebody back when the rule asks for it;
- find the move that breaks a rule in a list of crossings.

## Harder
- moves drawn, four or five (1) → told in words, six (2) → seven or eight, with three jugs (3)
- fewest pours with a tap: 4 moves, one jug above 12 litres (2) → 6 moves, two ways to compare (3) → 8 moves (4)
- fewest pours with no tap, the first vessel full: 6 moves (4) → 7 or 8 (4, 5)
- a jug that holds some water at the start (3, 4)
- never measured: both jugs in the table of 2 (3) → both in the table of 3 or 4, or three jugs in the table of 3 (4)
- friends alike, a boat for two: four (1), five (2) → a boat for three: six (2)
- the boat carries one big animal or two small ones: 1 and 2 of them (2) → 1 and 3 (3) → 2 and 2 (4) → 2 and 3 (5)
- one who rows and three others: two who may not stay alone (3) → two such rules, one is brought back (4)
- who stands on a bank after three or four crossings (1, 2) → who crosses next (2, 3) → which crossing breaks
  the rule (3)
- all 26, about: 4 of `level-after`, 8 of `fewest-pours`, 3 of `cannot-measure`, 7 of `fewest`, 2 of `next`, 1
  of `bank`, 1 of `wrong`. Drawn: two, five, one and five of them, and the last four.
- jugs with a tap, by the fewest moves: 4 moves — 6 and 14 for 2, 8 and 15 for 1, 9 and 16 for 2; 6 moves —
  5 and 7 for 4, 9 and 13 for 8, 7 and 11 for 8, 8 and 11 for 6; 8 moves — 7 and 9 for 3, 8 and 11 for 2, 6
  and 11 for 4. With no tap, the first full: 6 moves — 12, 9 and 7 for 4, 11, 8 and 6 for 4; 7 moves — 10, 7
  and 4 for 5, 11, 7 and 6 for 9, 12, 8 and 7 for 10; 8 moves — 11, 7 and 4 for 2, 11, 6 and 5 for 3.
- crossings, a boat for two: 4 friends 5, 5 friends 7; a boat for three: 6 friends 5; big and small: 1 and 2
  give 5, 1 and 3 give 7, 2 and 2 give 9, 2 and 3 give 11.
- stories, each used once: watering a roof garden, a fish pond, juice for a fair, sand for a play box, paint
  for a wall, a snow castle, soup for a camp, seed for birds; friends on a walk, bears and beavers, a horse and
  two goats, a gardener with pots and pets, robots and their boxes, a ferry on a lake, a raft of penguins.

## Examples
1. **Difficulty 1.** "Four friends want to get across the river in this boat. Each of them can row. What is the
   fewest times the boat must cross the river? Count the trips there and the trips back."
   Picture: `river` — Ann, Ben, Kim and Leo on the left bank, a boat with 2 seats at the left bank. Solution:
   the same with the `log` of five crossings.
   Answer: 5 (two go over, one comes back, two go, one comes back, the last two go). Options: 2, 3, 4, 5, 7.
   Trap: 2 (nobody-comes-back: sends two boats of two friends); 3 (stopped-early: one friend still stands on the
   first bank); 4 (off-by-one: leaves the last trip out of the count); 7 (first-found-not-best: lets one friend row
   there alone at first).
   Given: `{"ask": "fewest"}`, no givens; number options.
2. **Difficulty 2.** "Suri has a tap, an empty 7-litre jug and an empty 9-litre bucket. She fills the jug and
   pours all of it into the bucket. She fills the jug again and pours until the bucket is full. Then she empties
   the bucket and pours the rest of the jug into it. How many litres are in the bucket now?"
   No picture. Hidden scene: `containers`, unit "l" — a jug A of 7 l and a bucket B of 9 l, both empty.
   Solution: the rows 7 and 0, 0 and 7, 7 and 7, 5 and 9, 5 and 0, 0 and 5 with their amounts.
   Answer: 5 (the bucket has room for 9 − 7 = 2 more, 7 − 2 = 5 stay in the jug and go into the empty bucket).
   Options: 0, 2, 5, 7, 9.
   Trap: 0 (poured-past-full: pours the whole second jug into the bucket, so nothing stays behind); 2
   (stopped-early: gives what still went into the bucket); 7 (ignored-condition: forgets that the jug gave some
   away to fill the bucket); 9 (wrong-jug-emptied: empties the jug, and the bucket stays full).
   Given: `{"ask": "level-after", "of": "B"}`, givens `{"moves": [{"from": "tap", "to": "A"}, {"from": "A",
   "to": "B"}, {"from": "tap", "to": "A"}, {"from": "A", "to": "B"}, {"from": "B", "to": "out"}, {"from": "A",
   "to": "B"}]}`; number options.
3. **Difficulty 3.** "The jug and the bucket have no marks, and there is a tap. One move fills one of them to the
   top, empties one, or pours one into the other. A pour ends when one is empty or the other is full.
   What is the fewest moves to get exactly 10 litres in the bucket?"
   Picture: `containers`, unit "l", no marks — a jug A of 7 l and a bucket B of 12 l, both empty. Solution: the
   rows 0 and 12, 7 and 5, 0 and 5, 5 and 0, 5 and 12, 7 and 10, with a start of 0 and 0 told in the words.
   Answer: 6 (fill B, pour into A, empty A, pour the 5 into A, fill B, pour until A is full: 2 go, 12 − 2 = 10).
   Options: 1, 5, 6, 7, 8.
   Trap: 1 (guessed-half-full: fills the bucket up to 10 by eye); 5 (stopped-early: the bucket is full again, the
   last pour is still to come); 7 (off-by-one: counts the start as a move); 8 (first-found-not-best: starts with
   the jug and does not try the bucket).
   Given: `{"ask": "fewest-pours"}`, givens `{"measure": 10, "tap": true}`; number options.
4. **Difficulty 4.** "Two bears and two beavers want to cross a river. Each of them can row. A bear weighs 60 kg,
   and a beaver weighs 30 kg. Their boat carries at most two animals and at most 60 kg. What is the fewest
   times the boat must cross to bring them all over? Count the trips back too."
   No picture. Hidden scene: `river` — two bears of 60 kg and two beavers of 30 kg on the left bank, a boat of 2
   seats and `limit` 60. Solution: the same with the `log` of the first four crossings.
   Answer: 9 (both beavers go, one comes back, a bear goes, the other beaver comes back: 4 crossings for one
   bear; 2 × 4 = 8, and the beavers go last, 8 + 1 = 9). Options: 3, 5, 8, 9, 11.
   Trap: 3 (nobody-comes-back: one trip for each bear and one for the beavers); 5 (stopped-early: one bear still
   waits on the first bank); 8 (stopped-early: both bears are over, the beavers are not); 11
   (first-found-not-best: a bear goes first and must row straight back).
   Given: `{"ask": "fewest"}`, no givens; number options.
5. **Difficulty 5.** "The bucket is full of juice, and both jugs are empty. Nothing has marks, there is no tap, and
   no juice may be lost. One move is to pour from one into another until the first is empty or the second is full.
   What is the fewest moves to get exactly 5 litres in the bucket?"
   Picture: `containers`, unit "l", no marks — a bucket A of 10 l, full, a jug B of 7 l and a jug C of 4 l, empty.
   Solution: the rows 6, 4, 0; 2, 7, 1; 9, 0, 1; 9, 1, 0; 5, 1, 4, two pours in each of the first two rows.
   Answer: 7 (A into C, C into B, A into C, C into B until B is full, B into A, C into B, A into C: 9 − 4 = 5).
   Options: 1, 6, 7, 8, 9.
   Trap: 1 (guessed-half-full: pours out half of the bucket by eye); 6 (stopped-early: 9 litres are in the bucket
   and C is empty, the last pour is still to come); 8 (off-by-one: counts the start as a move); 9
   (first-found-not-best: starts with the bigger jug).
   Given: `{"ask": "fewest-pours"}`, givens `{"measure": 5, "tap": false}`; number options.

## Mistakes
- nobody-comes-back: counts only the trips across, and forgets that somebody must bring the boat back.
- first-found-not-best: counts the moves of the first way that works, starts with the bigger jug only, or sends
  the heavy one first.
- stopped-early: stops when the last pour or the last trip is still to come, or gives an amount on the way.
- off-by-one: counts the start as a move, or leaves out the first filling or the last trip.
- ignored-condition: drops a rule of the story: the boat's load, who may row, who may not stay alone, what the
  jug gave away.
- poured-past-full: pours in more than there is room for, or forgets what stays behind.
- wrong-jug-emptied: empties the vessel that holds what is still needed, and stands at an earlier line again.
- guessed-half-full: fills or pours by eye to a mark that is not there.

## Ways
- log-moves: writes a line for every move, what each jug holds or who is on each bank and where the boat is, and
  never comes back to a line that is there. The goal of the topic.
- act-it-out: moves buttons across a paper river, or pours rice with cups. Good for a first try.
- try: tries both ways to start, the big jug first and the small jug first, and compares the counts.
- work-backwards: asks which line must stand just before the last one: what was in the other jug, who was still
  on the first bank.
- draw: draws the two banks and an arrow for each trip, or the jugs and their water.

## How to explain
Keep a diary of the moves, a line for each. For jugs, write how much every one holds. For a river, write who
is on each bank and where the boat waits. If a line is in your diary already, you have walked in a ring: go
back and choose another move. A boat does not come back by itself, so ask before every trip who will bring it
home. It is good when somebody light is waiting over there. When you reach the end, count the moves, and not
the start. Then try another first move. Is that way shorter? If it is not, you can trust the first one more.

## Pictures
- `containers` draws two or three jugs or buckets side by side with a label of one letter and the capacity in
  litres, `unit: "l"`, no marks; for `fewest-pours` and `cannot-measure` only the start. The statement calls a
  vessel that starts full "full". A vessel that holds some water at the start needs `amounts: true`.
- A picture has at most six rows, the start and five more. For `level-after` it shows the arrows, one move a row,
  and "?" for every level; more moves are told in words. A solution of six to eight moves puts two pours into a
  row, with the amounts after both, and its words number the moves.
- `river` draws the two banks, up to eight characters of the list of objects, the boat with its seats, and the
  rules as signs above. Give a child, and any animal a rule or a question names, a label of at most 6 characters,
  a short name. The list has a child, a boy and a girl but no grown-up, so the big and the small ones are animals: a
  bear and beavers, a horse and goats. Weights stand under them, `limit` on the boat. Up to ten crossings are
  listed in `log`, and a solution draws the first of them, as many as fit the phone, four or five.
- About a third of the tasks have no picture: the jugs, the animals and the weights are told in words, and every
  thing of the hidden scene stands in the statement by its name.
- The words of the picture tell capacities, the start, who stands where, the rules and the crossings made, never
  an amount after a move, who goes next or how many crossings there are. No question is read off.

## Questions
- `level-after` (containers): how much the vessel `of` holds after the moves, `of` a label or an index from 0; the
  moves are drawn, or told by the givens `moves`, 1 to 8, `from` a vessel or "tap", `to` a vessel or "out"; reads
  every vessel, the start and every row; answers {number}. Refused: moves in both places or in none, a drawn move that
  moves nothing. Jugs of 7 l and 9 l with the six moves of example 2 and then tap to A and A to B leave 3 in A.
- `fewest-pours` (containers): the fewest moves until some vessel holds exactly `measure`; givens `{"measure": 10,
  "tap": true}`; with no tap a move is only a pour from one into another; reads every vessel and its level in the
  one row; answers {number}. Refused: more than three vessels, a capacity above 20, a measure held at the start. It counts
  any vessel, so a statement names one only where no other holds the amount sooner. No proof where it never comes.
- `cannot-measure` (containers): which of the numbers offered no vessel can ever hold; givens `{"tap": true}`;
  answers {number} among the options, which stand between 1 and the largest capacity. No proof where two of them never
  come. Jugs of 6 l, 9 l and 15 l with 3, 6, 8, 12 and 15 offered give 8; 6 l and 10 l with 2, 4, 7, 8 and 10 give
  7; 12 l and 16 l with 4, 8, 10, 12 and 16 give 10, an even number that still never comes. At least four amounts
  must be able to come, so jugs of 8 l and 12 l, or of 10 l and 15 l, make no five options.
- `fewest` (river): the fewest crossings that bring everyone over, the ways back counted, from the picture or from
  where its `log` ends; no givens; reads where all stand, the seats, the limit, weights, oars and rules; answers {number}.
  No proof where they cannot all cross. A character with `rows` carries an oar, and then only such ones row.
- `next` (river): who crosses next on a way with the fewest crossings, after the `log`; no givens; answers {text}: the
  labels in the order of the characters, "Tomas and Mip", or the words of things with no label, "bear", "2 beavers". No
  proof where two crossings are as good, as when either of two pets may go next.
- `bank` (river): who is on the `side` bank, "left" or "right", when the `log` is done; no givens; answers {text} in
  the same way. Give all of them labels.
- `wrong` (river): the number of the first crossing of the `log` that breaks a rule, or has no rower, or is too
  heavy; no givens; reads the rules and the log; answers {text}, which a number among the options meets. Three
  pets, "Bop" and "Fip" apart, "Fip" and "Mip" apart without "Tomas": Tomas takes Fip over, comes back, takes
  Bop, comes back: the crossing that breaks the rule is 4.
- A key of two words or more may not stand in the picture's words: for `next` and `bank` choose a log in which the
  same riders did not cross together, or a key of one name.
- lacks range (river): the kind speaks English alone and must speak Russian, `languages: ["en", "ru"]`: the
  words of the picture with the banks, the boat, oars, weights, minutes, the rule `apart`, the rule `more` and
  the list of crossings, and the words drawn in it, "holds 2", "up to 60 kg", "rows", "without", "min"; names by
  the table of names.
- lacks range (river): on a narrow sheet it is drawn as wide as on a wide one, 612 px, so its labels, weights and signs
  shrink on a phone; with `{"sheet": "narrow"}` it is to be about 424 px wide, a narrower river between two banks of two
  columns, no word under 9 px once the picture is 358 px wide, as the other kinds are laid out there. The scene
  and the words stay the same.

## Not allowed
- a capacity above 16 litres, more than three vessels, more than eight moves as a key, half litres and millilitres;
- a count of moves asked where the statement does not say what one move is, or that a trip back counts;
- the jugs 3 and 5, and 8, 5 and 3, or the same twice or three times as large, for the fewest moves: they are
  known everywhere; the wolf, the goat and the cabbage, and a father with two sons, told as they are always
  told;
- `fewest-pours` at difficulty 1, `cannot-measure` below difficulty 3, `level-after` from difficulty 4, `bank` from
  difficulty 3;
- `cannot-measure` with an amount above every jug, which needs no thought;
- a rule told as eating, biting or fighting: "the dog and the cat start a noisy game unless Tomas is near";
- the weight of a child or of a named person; anybody left behind, in the water or in danger;
- a crossing where it is not said who can row; a question whether they can cross at all: it has two answers, not five;
- minutes for a crossing, which bring in a second thing to count; a stream or a speed, which are motion's;
- the hint "start with the small jug" or "the light ones go first"; hot or unsafe liquids, water wasted for fun.
