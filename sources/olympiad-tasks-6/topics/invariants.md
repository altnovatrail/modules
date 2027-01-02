---
id: invariants
title: What never changes
prerequisites: [colourings, digits]
types: [three-kinds-at-once, watch-the-marked-places, digits-change-places, as-many-there-as-back, it-only-grows]
kinds: [groups, round, line, graph]
picture: 45
solver: [parity, order, graph]
questions: [can-come, side-by-side, fewest-swaps, repaint]
read_off: []
answer: both
told:
  - {says: '\b(?:stays|keeps) the same\b', until: 1}
---

## Idea
Many moves, chosen freely, and the question where they can lead. One looks at one move, then at every kind of move: what do they all leave alone? Grade 5 watched the sum of everything, or whether it is odd or even; that is known here, and it does not help. In grade 6 the child has to choose what to watch: a gap, some of the places, the rest by nine, the changes along a ring, or something that only ever grows.

`three-kinds-at-once`: a move takes one thing from two kinds and adds two to the third. No kind alone tells anything, so compare two kinds. Either both have lost one, and the gap between them is as before, or one has lost one and the other has gained two, and the gap has changed by 3. With 4, 6 and 11 the gaps are 2, 7 and 5, and none of them can become 0; but for one kind alone the other two would have to be equally many. The sign: three kinds that
turn into one another.

`watch-the-marked-places`: all the places together say nothing. Mark some of them, every second or every fourth, so that each move does something simple to the marked ones. Two frogs hop on a ring of ten pads: each leaves the marked pads or comes to them, so the number of frogs on marked pads changes by 2 or not at all, and 5 stays odd. The sign: a move touches neighbours, or so many places side by side. In `paint-it-yourself`, of the
topic colourings, one paints to count pieces and nothing moves; here the paint is watched from move to move.

`digits-change-places`: the digits of a number are put in another order, and the number jumps about. But the sum of its digits stays, and with it the rest by three and by nine. Then look at the other buttons: adding 18 keeps the rest by nine, a 0 written at the end too, adding 12 keeps only the rest by three. Its twin `digits-keep-remainder-nine`, of the topic digits, finds one number by this rest; here the rest lives through moves.

`as-many-there-as-back`: go once round a ring and look at the changes, not at the things. Each change from blue to yellow is followed, sooner or later, by one from yellow to blue, so there are as many of the one kind as of the other. In the same way a ring of children of different heights has as many that are taller than both neighbours as those that are smaller than both. In a row the two numbers may differ by one. The sign:
"side by side", "next to", all the way round.

`it-only-grows`: nothing stays, but something goes one way only. Each swap of two cards that stand in the wrong order leaves fewer wrong pairs. So nothing comes twice, and there is an end. What grows is seldom what the story speaks of: not the red houses, but the lines that join two houses of one colour. In the other four types something stays; here it is enough that it never goes back.

## The learner can
- write down what one move does to each kind, and compare two kinds;
- say from the gaps which kind can be the only one in the end, or that none can;
- mark places so that every move changes the marked ones in the same way;
- say why all cannot come together in one place, and how near they can get;
- carry the rest by three or by nine through every button of a machine;
- count the changes round a ring, and use that there are as many of one sort as of the other;
- find a number that only grows or only falls, so that the beginning never comes back;
- show a way where something is possible, and a reason where it is not.

## Harder
- `three-kinds-at-once`: small counts, can one colour be alone, possible or impossible (1) → which colour can be the only one: of 4, 7 and 9 the third; can all three be equally many (2) → the most of one colour there can ever be, where none can be alone; a gap of 3, as 4, 7 and 12: possible, and the reason is the way (3) → two different ones melt into one of the third kind, and one thing is left: of 5, 6 and 8 the first (4)
- `watch-the-marked-places`: six frogs (1) → ten frogs, the most on one pad; eight frogs, which can all meet: possible, and how (2) → nine lamps in a ring, a press turns three side by side, one lamp is lit (3) → a press turns four of eight, two lamps are lit, so that odd and even alone forbid nothing; three of twelve, the first and the fifth lit (4)
- `digits-change-places`: adding 9 and putting in another order (1) → adding 12: the rest by three (2) → three buttons, and five numbers of which one can appear; taking 9 away down to one digit, which one: from 4687 the 7 (3) → possible or impossible, where one button breaks the rest by nine and not the one by three (4) → times 4 beside another order (5)
- `as-many-there-as-back`: how often blue follows yellow (1) → heights in a ring: how many have one taller and one smaller neighbour (2) → the places where two alike stand together; a row that begins blue and ends yellow, where one sort of change is one ahead (3) → only the pairs of each kind and how many times more, and all are asked (4) → a row whose ends nobody tells, the most or the least (5)
- `it-only-grows`: neighbours that stand the wrong way round change places until all is in order: how many times; five houses, how many days at the most (2) → any two that stand wrong may swap, the most swaps there can be; nine houses, the most days (3) → plants in two greenhouses, one is carried over when more than half of those it must not stand with are beside it (4) → can the first colours come again (5)
- stories: beads in a machine, frogs on lily pads, lamps round a lake, a screen with buttons, flags on a rope, a round dance, books on a shelf, painted houses, puddles of paint that melt together

## Examples
1. **Difficulty 1, `three-kinds-at-once`.** "A box holds 4 red, 6 blue and 11 green beads. A machine takes two beads of different colours and puts back two beads of the third colour. This can be done again and again. Can all the beads in the box become one colour, and why?"
   No picture. Hidden scene: groups — a box with 4 red, 6 blue and 11 green balls. Solution picture: line — style `row`, the number cards 2, 5, 7, the gaps.
   Answer: Impossible: no two of the colours can ever be equally many (the gaps are 2, 5 and 7, a move changes a gap by 3 or not at all, and from none of them it comes to 0).
   Options:
   "Possible: the number of all the beads can be shared by three"
   "Possible: red and blue run out together, and then all are green"
   "Impossible: no two of the colours can ever be equally many"
   "Impossible: the machine puts back as many beads as it takes out"
   "Impossible: none of the three colours can ever run out"
   Facts:
   - A: there are 21 beads, and 3 goes into 21; true; the side does not follow, for the number of all says nothing of one colour.
   - B: red and blue can come to 0 at the same time; false: there are 2 more blue beads, and this gap never becomes 0.
   - C: no two colours are ever equally many; true; the side follows, for one colour alone needs the other two at 0, equally many.
   - D: two go and two come; true; the side does not follow, for 21 beads could still be of one colour.
   - E: no colour comes to 0; false: after some moves each of them can, but never two at once.
   Trap: A (fits-so-possible: a number that can be shared proves nothing); B (one-move-judged: looks at the move that takes red and blue, not at the gap); D (wrong-rule: watches the number of all, which stays and does not help); E (few-tries-enough: has not seen a colour run out).
   Given: `{"ask": "can-come", "want": "can"}` (parity), givens `{"does": [[-1, -1, 2], [-1, 2, -1], [2, -1, -1]], "goal": "one-kind"}`; the side is no.
2. **Difficulty 2, `watch-the-marked-places`.** "Ten lily pads lie in a ring, and a frog sits on each. At every clap exactly two frogs hop, each to a pad next to its own, this way or that. A pad can hold many frogs. What is the largest number of frogs that can ever sit on one pad?"
   Picture: round — `count` 10, `look` lake, `animal.frog` at each place. Solution picture: the same ring, every second place coloured.
   Answer: 9 (mark every second pad; each hop changes between a marked and an unmarked pad, and two hop, so the 5 frogs on marked pads stay an odd number, never 10 and never 0; nine together and one beside them can be reached). Options: 5, 7, 8, 9, 10.
   Trap: 5 (wrong-rule: takes the 5 frogs on marked pads for a number that never changes); 7 (few-tries-enough: stops when it does not get on); 8 (odd-for-even: takes the frogs for moving in twos, and so an even number); 10 (fits-so-possible: lets them all come, since they may hop as often as they like).
   Given: `{"ask": "can-come", "want": "most"}` (parity), givens `{"at-once": 2}`; number options.
3. **Difficulty 3, `digits-change-places`.** "A screen shows the number 47. One button adds 18. One writes a 0 at the end. One puts the digits in any order you like, but never with a 0 in front. Which of these numbers can appear on the screen?"
   No picture and no scene. Solution picture: line — style `row`, the cards 47, 470, 488, 4880, 4808, 4826, 2468.
   Answer: 2468 (47 leaves 2 when it is shared by nine; 18 more, a 0 at the end and another order all keep this rest; of the five numbers only 2468 leaves 2, and the row 47, 470, 488, 4880, 4808, 4826, 2468 leads there). Options: 1238, 1800, 2468, 3579, 4321.
   Trap: 1238 (wrong-rule: looks at the rest by three, which fits, and not at the rest by nine); 1800 (one-move-judged: sees only the button that adds 18); 3579 (odd-for-even: looks for an odd number, as 47 is); 4321 (order-changes-rest: thinks that another order can give any rest).
   Given: `{"ask": "can-come", "want": "which"}` (parity), givens `{"number": 47, "does": ["+18", "0 at the end", "reorder"]}`; number options.
4. **Difficulty 4, `as-many-there-as-back`.** "Lamps stand all the way round a lake, each of them blue or yellow. Mira looks at every two lamps that stand side by side. In 5 places both are blue, and in 17 places both are yellow. There are twice as many yellow lamps as blue ones. How many lamps are there?"
   No picture and no scene. Solution picture: line — style `row`, balls for a part of the ring: two blue, three yellow, one blue, a change to yellow and one back.
   Answer: 36 (going round, each blue lamp is followed by a blue or a yellow one, each yellow lamp too; there are as many changes to yellow as back to blue, so there are 17 − 5 = 12 more yellow lamps than blue ones; twice as many, so 12 blue and 24 yellow). Options: 22, 29, 35, 36, 37.
   Trap: 22 (one-move-judged: counts only the places where two alike stand); 29 (one-move-judged: counts the 7 changes to yellow and forgets the 7 back); 35, 37 (off-by-one: gives the ring one place fewer or more than it has lamps).
   Given: `{"ask": "side-by-side", "want": "all"}` (parity), givens `{"aa": 5, "bb": 17, "times": 2}`; number options.
5. **Difficulty 5, `it-only-grows`.** "Each circle is a house, and lines join neighbours. Each morning one house is repainted, as long as there is a house that fits. More than half of its neighbours must have the other colour, and it takes that colour. Can all the houses, on a later day, have the same colours as today?"
   Picture: graph — nine circles in three rows, 2 units apart, A, E, F, G red and B, C, D, H, I blue; lines A–B, B–C, D–E, E–F, G–H, H–I, A–D, D–G, B–E, E–H, C–F, F–I, A–E, E–I. Solution picture: the same with the four lines between houses of one colour in `highlight`.
   Answer: Impossible: every day more lines join two houses of one colour (the painted house gains more such lines than it loses, so their number grows each time and never comes back to 4).
   Options:
   "Possible: a house can later be painted in its old colour again"
   "Possible: two houses take turns, and each undoes the other's change"
   "Impossible: every day more lines join two houses of one colour"
   "Impossible: every day there are fewer red houses than the day before"
   "Impossible: there are only so many ways to colour nine houses"
   Facts:
   - A: one house can be painted twice; true here; the side does not follow, for by then other houses have changed.
   - B: two houses can undo each other's change for ever; false: each change makes more equal neighbours, and an undone one would make fewer.
   - C: the number of lines between houses of one colour grows with each painting; true; the side follows, for today's colours have today's number.
   - D: red houses become fewer every day; false: a blue house with mostly red neighbours turns red.
   - E: there are 512 ways; true; the side does not follow: with few ways, something comes again the sooner.
   Trap: A (growth-can-return: one house comes back, so all of them may); B (one-move-judged: looks at two houses and not at the lines); D (wrong-rule: watches the houses, not the lines); E (wrong-rule: takes a true number that forbids nothing).
   Given: `{"ask": "repaint", "want": "returns"}` (graph), no givens; the side is no.

## Mistakes
- one-move-judged: sees what one kind of move does, and forgets the others, or the changes back.
- wrong-rule: watches a thing that stays but does not help, or one that does not stay.
- fits-so-possible: says that it can be because the numbers allow it, and shows no way.
- few-tries-enough: says that it cannot be after a few tries, with no reason.
- odd-for-even: gives an even number where an odd one stays, or looks for odd and even where the step is 3.
- order-changes-rest: thinks that another order of the digits changes the rest by three or nine.
- growth-can-return: lets something that only grows come back to what it was.
- off-by-one: takes a ring for a row, and counts one place or one change too many or too few.

## Ways
- watch-what-stays: writes the start and the state after one move of each kind, and looks for what is alike. The topic's own way.
- odd-or-even: asks whether the watched number stays odd or even.
- work-with-rests: puts the rest by three or nine in place of the number, and follows that alone.
- paint-it: marks every second, or every third place, and counts only what is there.
- act-it-out: plays it with coins or beads, to see what one move does and to find the way to the key.

## How to explain
Do not play on and on. Do one move, of each kind, and write down what it has done. Does the sum stay? Good, but does that help you? If not, look at a part: the gap between two kinds, every second place, what is left over when you share by nine. Something must be left alone by every move, or must go one way only. Then look at the end you are asked for: does it have
the same? If not, nobody gets there, however long one plays. If it does, that is not yet a way: find one. And round a ring count the changes: who goes out has to come back.

## Pictures
- round, look lake or seats: 6 to 10 places with a frog, a lamp or a number card each; a longer ring is told in words. A lamp is a ball, yellow when lit, else white: a drawn bulb is always lit.
- groups: a box with balls of two to four colours, 24 in all at most, for the kinds; larger counts stand in words. line, style row: 5 to 8 number cards or things for swaps.
- graph: 5 to 12 circles in two colours, 2 units apart, for the houses; no line runs through a house.
- 11 to 16 of the 30 tasks have a picture: 5 or 6 rings, 3 nets, 2 rows, 2 or 3 boxes. Buttons, heights and long rings stand in words.
- Never drawn: a mark at every second place, a gap, a rest, a line of one colour made thick, the state after a move. Two colours of lamps or houses that the story has are facts and stay.
- The solution shows the marks, or a row that leads to the key. No read-off question.

## Questions
- `can-come` (parity): where moves, done as often as one likes, can lead. Its one member is `want`: "can", whether the given `goal` can come, {truth}; "most", the most there can ever be of one kind or at one place, {number}; "last", the one kind that alone can be left, {thing} of a scene, {text} of `names`; "which", the one number option that can come, {number}. Refused where the goal holds at the start; not proved where two fit, or past 200 000 states. All else is givens:
  - kinds, for "can", "most", "last": a scene of groups, one group of 2 to 4 kinds, or `kinds`, 2 to 4 counts from 0 to 99, with `names`, which "last" needs; `does`, 1 to 6 moves, each what it adds to every kind, −9 to 9, in all never more than 0; no count falls below 0. `goal` is "one-kind", or a list of counts with null for any. 4, 6 and 11 with the moves of example 1: no, "most" 20, all 7: no; 4, 7 and 10, all 7: yes; 4, 7 and 9: "last" the third; 5, 6 and 8 with −1, −1, 1 in every order: "last" the first.
  - things at places, for "can" and "most": a scene of round, one thing at each place, or `places`, 3 to 10 counts from 0 to 10, ten in all at most; `at-once`, 1 to 3, how many different things go one place on at each move, either way. `goal` is "one-place". Ten at ten: "most" 9; eight at eight: 8; six at six: 5.
  - lamps, for "can": `lamps`, 3 to 16 zeros and ones in a ring, or a scene of round with things of two kinds; `press`, 2 to one fewer than there are, how many side by side change at a move. `goal` is "alike", all lit or all dark. Nine, press 3, one lit: no; eight, press 4, places 1 and 2 lit: no, 1 and 5: yes.
  - a number, for "can" and "which", with no scene: `number`, 1 to 10 000, and `does`, 1 to 4 of "+18", "-7" with a hyphen, "×4", "÷2" where nothing is left over, "reorder", "0 at the end"; numbers below 0 and above 10 000 are not followed, and where a way may come back from there, a "no" needs a rest that no move leads to. `goal` is a number. 47 with the buttons of example 3: 2468 yes, 1238 no; 4687 with "-9" and "reorder", "which" of 4, 5, 6, 7, 8: 7.
- `side-by-side` (parity): a ring of 3 places or more, or a row, each place of the kind A or B. No scene. Members: `want`, a count below or "same", aa and bb together; `which`, "most" or "least", where several fit. Givens: `row` true for a row, with it `first` and `last`, "A" or "B"; and two to four of `all`, `a`, `b`, how many; `aa`, `bb`, `ab`, `ba`, in how many places the next one is so; `times`, 2 to 10, B is so many times A. {number}; not proved where several fit without `which`; refused where the givens tell the answer.
  Example 4: 36. Heights: the places are the gaps, up or down, `ab` the tallest: all 24, ab 5: "same" 14. Row, aa 3, bb 4, ab 6: "ba" most 7, least 5; with first A and last B: 5.
- `fewest-swaps` (order): a row of number cards and givens `target`, the cards in order, `[{"card": "1"}, {"card": "2"}, …]`: the pairs that stand the wrong way round, so also how often neighbours are put right until all is in order, and the most swaps of any two that stand wrong; {number}. 4, 1, 6, 3, 2, 5: 7.
- `repaint` (graph): circles of two colours; a move paints one circle, of whose neighbours more than half have the other colour, in that colour, or with `to` "fewer" one more than half of whose neighbours have its own. Member `want`: "returns", whether moves can lead back to the start, {truth}; "most", the most moves there can be, {number}. No givens; 3 to 12 circles, two colours both shown, no dots, things, arrows, lengths or highlight; refused where no circle can be painted at the start. The net of example 5: no, "most" 9.
- Not proved: what is watched, and each fact of an option but the side. The solution says both.

## Not allowed
- the words invariant, parity, remainder class, colouring; the sum of all numbers on a board, or things turned over, where odd and even of everything decide: grade 5's;
- a shortest way: pouring; a board to be covered: colourings; a rest that forbids at once, with no moves: impossible; two players: games; one number found by its rest: digits;
- "possible" with no way that the solution shows; a start from which the goal is two or three moves away, above difficulty 1;
- chameleons, coins in a ring of fourteen, a courier who flies to the farthest town, a table of signs: every book has them;
- animals that are eaten or vanish, children sorted by looks.
