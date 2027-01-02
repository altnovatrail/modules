---
id: games
title: Who will win?
prerequisites: [colourings]
types: [answer-in-pairs, losing-places, nothing-depends-on-play, spoil-what-all-need, two-threats-at-once]
kinds: [grid, piles, round, graph, line]
picture: 60
solver: [claims, piles]
questions: [first-move, outcome, plan-holds, fewest-turns, how-many-losing, losing, move]
read_off: []
answer: both
---

## Idea
Two players take turns, both see everything, and both play as well as they can. Then the end is settled before the first move, and the child finds out how. Grade 4 kept two equal heaps, found the bad numbers of one heap and broke a bar of chocolate; that is known here. In grade 6 the plan has to be looked for, and there are five kinds of it.

`answer-in-pairs`: put the places in twos, so that each move of the other player has its answer in the same two. On a board of 3 by 3, with the middle taken, each square has its partner straight across the middle. Whenever the other finds a free square, its partner is free as well, so I can always move. The child finds the pairs and checks that the answer is always allowed: two squares side by side are no pair, where neighbours are forbidden. In `hand-back-the-odd` a property of a number is given back; here each single move is answered.

`losing-places`: go back from the end and mark the places from which every move helps the other. The place is no longer one number: it is a square with two distances, or several heaps. With a king that goes one step left, down or slantwise, the two distances to the star tell it: both even is bad, for every move makes one of them odd, and the other player makes both even again. Here it does not matter what the other did before, only where one stands; in `answer-in-pairs` the answer follows the other's last move.

`nothing-depends-on-play`: each move changes one number by just as much, and the end comes at a known number. So the number of moves is settled, and with it the winner. Two heaps of 3 and 4, and a move parts one heap in two: always one heap more, until there are 7, so always 5 moves. The child has to find what is counted, and where it ends. The sign: all the clever moves lead to nothing. In the two types above a wrong move loses; here none does.

`spoil-what-all-need`: think for the other. Write down all the ways in which he can win, and look for the thing that stands in the most of them. Three in a line on a board of 3 by 5 without its corners: six of the ten lines go through the middle square, so it is taken first. Then check that the lines left over can all be stopped. In `two-threats-at-once` one builds a win of one's own; here one only takes away.

`two-threats-at-once`: a threat forces an answer, so the other's move is part of my plan. Two threats at once cannot both be answered. Count on: which threat makes him go where he does no harm, and gives me a second counter for two lines? The order matters, for a forced answer may be a threat of his. One threat alone wins nothing.

## The learner can
- put places in twos across a middle or a line, and answer each move in the same two;
- say when such a plan breaks, because the partner is a neighbour or the place itself;
- mark good and bad squares from the end, and see the pattern in two distances;
- find what every move changes by the same amount, and count the moves before the game;
- tell a game that skill decides from one that it does not;
- list all the ways to win of the other player, and take what stands in the most of them;
- use a threat to make the other go where one wants;
- find a move that threatens in two places, and the order of moves that leads to it.

## Harder
- `answer-in-pairs`: pots on a board of 3 by 5, the first move (1) → the same on 4 by 4, where no square is the middle, who wins; nine lanterns in a row, one or two neighbours put out at a time: the 5 (2) → tiles of two squares on 4 by 4, who wins; ten hooks in a ring, a garland joins two free neighbours: the second player answers half a turn away (3) → a plan to copy every move across the middle of a board of 3 by 4: can it fail, and why (4)
- `losing-places`: the bad squares of a king on a small board, as a list (1) → how many there are; the one step of a king that leaves a bad square (2) → a queen on 5 by 5: two squares (3) → a queen on 8 by 8, 6 squares; three heaps, 2, 5 and 6, any number from one: 1 from the 5 (4)
- `nothing-depends-on-play`: two heaps parted until single things are left (1) → fourteen heaps joined two at a time (2) → strings between pegs; three heaps of 5, 6 and 7, two of them made into three: 15 moves (3) → heaps of 7 and 8, two of them made into four: 6 moves (4) → eight pegs in a ring and two within (5)
- `spoil-what-all-need`: stones over a stream, one of them on every way (1) → three in a line on 3 by 5 without the corners (2) → the cards 1 to 10, three that make 18: the 7; a net of ways with two narrow places, of which one is already taken (3) → a board with a corner missing (4) → the cards 1 to 10, three that make 15: 2, 4 and 5 stand in as many threes, and only the 4 saves (5)
- `two-threats-at-once`: one move makes both threats, of one's own two counters, or after stopping a threat of the other (2) → first a threat, then both; the fewest counters with which the first player is sure to win on 4 by 4: 3 (3) → the same on 3 by 4 without two opposite corners: 4; or a position where one threat must come before the other (4) → three threats one after another, for each forced answer is a threat too (5)
- stories: pots on a terrace, guests at a round table, lanterns, tiles, strings on pegs, counters, stepping stones, cards, buttons in heaps, magnets on a board

## Examples
1. **Difficulty 1, `answer-in-pairs`.** "Ama and Ben take turns to put a flower pot on a free square of this board. No two pots may stand on squares that share a side. Whoever cannot move loses. Ama starts, and both play as well as they can. On which square must Ama put her first pot to be sure to win?"
   Picture: grid — 3 rows, 5 columns, the numbers 1 to 15 in the cells. Solution picture: the same with a red ball in 8, and two squares across the middle in each of three colours.
   Answer: 8 (it is the middle; whatever square Ben takes, the one straight across the middle is free too, and not beside it; so Ama always has a move). Options: 1, 3, 7, 8, 15.
   Trap: 1 and 15 (own-turn-only: takes a corner to keep much room, and forgets that Ben answers); 3 (pair-broken: copies from left to right, but square 13 would be its own partner); 7 (off-by-one: stands beside the middle, and the squares have no partners).
   Given: `{"ask": "first-move"}` (claims), givens `{"game": "last", "apart": true, "players": ["Ama", "Ben"]}`; number options.
2. **Difficulty 2, `losing-places`.** "Ama and Ben play the game on the card. Before it begins, Ben may put the king on any square but the star. Then Ama moves first, and both play as well as they can. On how many squares can Ben put the king so that he is sure to win?"
   Picture: piles — game `board`, 5 rows, 7 columns, a king on g5, players Ama and Ben. Solution picture: grid — the board with `nature.star` at the bottom left and the 11 bad squares coloured.
   Answer: 11 (bad are the squares with an even number of steps to the star's column and to its row: 4 columns times 3 rows are 12, one of them the star). Options: 6, 11, 12, 23, 31.
   Trap: 6 (missed-case: forgets the squares in the row and the column of the star); 12 (off-by-one: counts the star too); 23 (winning-losing-swapped: counts the squares from which Ama wins); 31 (own-turn-only: takes all from which Ama cannot win with her first move).
   Given: `{"ask": "how-many-losing"}` (piles), no givens; number options.
3. **Difficulty 3, `nothing-depends-on-play`.** "Eight pegs stand in a ring. Ama and Ben take turns to stretch a straight string between two pegs, neighbours too. Strings may meet at a peg, but they must not cross, and no two pegs are joined twice. Whoever cannot move loses. Ama starts. Who wins, and does it depend on how well they play?"
   No picture. Hidden scene: graph — eight dots at [2, 0], [4, 0], [6, 2], [6, 4], [4, 6], [2, 6], [0, 4], [0, 2], no lines. Solution picture: the same with all 13 lines of one finished game.
   Answer: Ama, however they play (in the end there are only triangles: the 8 strings round the ring and 5 inside, always 13; the last string is Ama's).
   Options: "Ama, however they play"; "Ama, but careless moves can change that"; "Ben, however they play"; "Ben, but careless moves can change that"; "Whoever first joins two pegs straight across".
   Trap: "Ama, but careless moves can change that" and "Ben, but careless moves can change that" (skill-changes-count: thinks that careful moves change how many strings fit); "Ben, however they play" (off-by-one: counts 12 or 14 strings); "Whoever first joins two pegs straight across" (greedy-move: takes the longest string for the best).
   Given: `{"ask": "outcome"}` (claims), givens `{"game": "strings", "players": ["Ama", "Ben"]}`; text options.
4. **Difficulty 4, `spoil-what-all-need`.** "Ama and Ben take turns to put a counter on a free square. Ben wins if three of his counters stand side by side in a straight line, also slantwise. Ama only wants to stop him. She starts, and both play as well as they can. On which square must she put her first counter?"
   Picture: grid — 4 rows, 3 columns, the first cell left out (null), the numbers 1 to 11 in the others. Solution picture: the same with a red ball in 7.
   Answer: 7 (of the 11 lines 7 stands in five, 4 and 5 in four, every other square in three at most; after 7 six lines are left, and Ama can answer each move of Ben's; after any other start Ben takes 7 himself and comes to two threats). Options: 4, 5, 7, 8, 10.
   Trap: 4 (missed-case: forgets the slanting lines through 7); 5 (one-threat-only: stops four lines, and Ben takes 7); 8 (own-turn-only: looks at the edge, not at what Ben needs); 10 (missed-case: counts the row below and not the lines that go up).
   Given: `{"ask": "first-move"}` (claims), givens `{"game": "line", "sets": {"row": 3}, "goal": "second", "players": ["Ama", "Ben"]}`; number options.
5. **Difficulty 5, `two-threats-at-once`.** "Ama has the red counters, Ben the blue ones. They take turns to put a counter on a free square. Whoever first has three counters side by side in a straight line, also slantwise, wins. It is Ama's turn, and both play as well as they can. On which square must she put her counter to be sure to win?"
   Picture: grid — four rows: null, 1, red ball, null; red ball, blue ball, 2, 3; 4, 5, 6, 7; null, 8, blue ball, null. Solution picture: the same with red balls in 6, 3 and 5 and blue ones in 2 and 8.
   Answer: 6 (it threatens 2, and Ben must go there, which threatens 3; Ama stops him on 3, and that threatens 8; Ben's 8 threatens 5; Ama stops him on 5, and now she threatens 4 and 7 at once). Options: 2, 3, 5, 6, 8.
   Trap: 2 (one-threat-only: threatens 6, Ben goes there, and nothing follows); 3 (one-threat-only: stops one row of Ben's, and he takes 6 for another); 5 (own-turn-only: likes the many lines of the square, and Ben's 2 threatens 3 and 6); 8 (own-turn-only: stops a column, and Ben's 2 threatens 3 and 6).
   Given: `{"ask": "first-move"}` (claims), givens `{"game": "line", "sets": {"row": 3}, "goal": "both", "players": ["Ama", "Ben"]}`; number options.

## Mistakes
- off-by-one: counts the star, or misses a move at the end, so that the other makes the last one.
- missed-case: forgets a line, a row of squares or a way to win.
- greedy-move: takes the move that looks largest, and not the one that leaves something.
- own-turn-only: plans its own moves, and forgets that the other answers, and well.
- pair-broken: chooses pairs in which a place is its own partner, or stands beside it.
- winning-losing-swapped: takes the squares that are good for the one who moves for the bad ones.
- skill-changes-count: thinks that good play changes the number of moves, though every move does the same.
- one-threat-only: makes or stops one threat, and misses the other.

## Ways
- answer-in-the-pair: puts the places in twos, and answers in the same two. Good where a board has a middle.
- work-backwards: starts from the star or the last move, and marks each place as good or bad.
- leave-a-bad-number: always leaves the other a bad square or bad heaps.
- make-a-table: writes what one move changes, or how many lines go through each square.
- grow-a-tree: writes a threat, the forced answer and the next move, a branch for each.
- act-it-out: plays a small board with coins, each side once.

## How to explain
Do not begin to play, first ask what kind of game it is. Does every move change the same number by just as much? Then count the moves, and you know who makes the last one. Has the board a middle? Then try to copy each move across it, and check that the copy is always allowed. If you cannot, go to the end and come back step by step: which places are bad? And if somebody wants three in a line, ask two things. What does he need in nearly all his lines? And where can I threaten twice, so that one answer is not enough?

## Pictures
- grid: a board of at most 4 rows and 5 columns; a free square shows its number, which names it, a counter is a red or a blue ball, null is no square. A phone shows five columns well; a row of nine numbered squares can still be read.
- piles, game `board`: 5 to 8 rows and columns with a king or a queen; the card tells the rule, and the statement does not repeat it. Game `piles`: two or three heaps, labels A, B, C. Heaps that are parted or joined have no scene: the statement tells them.
- round, `look` seats: 6 to 16 empty chairs, with `numbers` true where a chair is the answer.
- graph, places in steps of half a unit: 4 to 10 dots with no line, 2 units apart on the outside; or a net of ways, at most 12 circles with S on top, T at the bottom and numbers between. Beside each narrow place of a net stand three free circles or more, else other first moves win too: S; 1, 2, 3; 4; 5, 6, 7; T, each row joined to the next, has the 4 alone.
- Cards are told in words: the solver takes no scene of them. line, style `row`, at most 6 cards, in the solution alone.
- 15 to 21 of the 30 tasks have a picture: 4 or more each of `losing-places`, `spoil-what-all-need` and `two-threats-at-once`, all six of the last.
- Never drawn in a statement: a pair, a middle, a bad square, a line to win, a threat. The names of the players have at most 6 letters.
- The solution shows the board after the key, or a finished game. No read-off question.

## Questions
- The solver claims: a game of two in which places are taken, one after another, and never given back; it works out every position, and past 2 000 000 nothing is proved: four in a row on 4 by 5 is too much, on 4 by 4 not. Given `players`, two names, the first moves first; always there for `outcome`. The places are one of:
  - a scene of grid, at most 20 squares, each free one with a name of its own where the answer is a place; of round, 3 to 20 places; or of graph. A red ball, or in a graph a red circle, is the first player's, a blue one the second's; with as many red as blue it is the first player's turn, with one red more the second's;
  - with no scene, givens `row`, 3 to 20 places side by side, 1, 2, 3 …, or `cards`, 4 to 12 different numbers.
- Its given `game` is one of three:
  - "last": whoever cannot move loses. `apart` true: no place beside a taken one, sharing a side; or `take`, `[1]`, `[2]` or `[1, 2]`: so many places side by side at once, `[2]` for tiles of two squares; `[1]` where both are left out. Balls may lie already only where a move takes one place.
  - "strings": a graph with no lines, 4 to 10 nodes, no three on one line; a move joins two nodes by a straight line that crosses none and goes through none. Every finished net has three lines for each node, less 3, less one for each node on the outside: 8 in a ring: 13; with two inside: 19.
  - "line": some sets of places win. `sets`: `{"row": 3}`, 3 or 4 side by side in a row, a column or slantwise; `{"sum": 15}`, three of the given `cards`; `{"way": ["S", "T"]}`, a way of a graph between two nodes that nobody takes. `goal`: "both", whoever first has a set wins, and else nobody; "second", the second player wins with a set, and the first without.
- `first-move` (claims): the one place that makes the player whose turn it is sure to win, {number}, or {text} where the name is no number; a move of two places is the text "3 and 4", as in a row of 6 with `[2]`; "none" where no move does. Not proved where two do; refused for strings. 3 by 5, apart: 8. A row of 9, take 1 or 2: 5. Cards 1 to 10, goal second: sum 18: 7; sum 15: 4. 3 by 5 without the corners, goal second: 6, the middle. Examples 4 and 5: 7 and 6.
- `outcome` (claims, and piles): who wins, {text}: the player's name with ", however they play" where no play can change it, else with ", but careless moves can change that"; "Nobody, but careless moves can change that" of a line game for both. Tiles on 4 by 4, a ring of 12, apart, and a ring of 10, take `[2]`: the second, but careless moves can change that. In piles a scene of any game, with no givens; or no scene and givens `heaps`, 1 to 14 numbers, at most 30 in all, `of`, 1 or 2, `into`, 1 to 4 and never equal to `of`, and `players`: a move makes `of` heaps into `into` heaps, none empty, and whoever cannot move loses. 5, 6, 7, two into three: 15 moves, the first, however they play. 7 and 8, two into four: 6 moves, the second.
- `plan-holds` (claims): whether a player who answers every move at its partner can always do so, {truth}, for the task with reasons. Member `mirror`, "turn", half a turn, "left-right" or "up-down"; member `after`, the name of a place taken first by the one who copies, or a list of two, left out where the second copies. Game "last" on a grid, a ring or a `row`; a ring with an odd number of places has "left-right" alone. 3 by 4, apart, "turn": no, for the squares in the middle are neighbours; 4 by 4: yes; 3 by 5 after 8: yes; a ring of 10, take `[2]`: yes.
- `fewest-turns` (claims): with how many counters of their own, those on the board counted, the first player is sure to have a set at the latest, goal both; {number}; no answer where that cannot be forced. 4 by 4, row 3: 3. 3 by 4 without two opposite corners: 4.
- `how-many-losing`, `losing`, `move` (piles): how many bad squares a board has, the star left out, {number}; which, {text}, "b3 and c2" of a queen on 5 by 5; the one first move that wins, {text}, "1 from B" of 2, 5 and 6, "c3" of a board. A scene and no givens. Queen, 8 by 8: 6. The scene shows a king or a queen somewhere, and the statement says that it may start elsewhere.
- Not proved: why a plan works; the solution tells the pairs, the number that grows, or the forced answers.

## Not allowed
- one heap with a few at a time, two equal heaps, a rook, one bar of chocolate: grade 4's; a game with dice or hidden cards;
- moves with no other player: invariants; a board to be covered: colourings;
- "who wins" with the two names alone as options, or "with good play" beside "however they play", where both are true; a first move where two win;
- a statement that says the number of moves is settled, or that there is a middle to use;
- twenty chairs, a king on 8 by 8, three heaps of 12, the cards 1 to 9 with one in the middle of two, three in a line on 3 by 4: every book has them;
- a game for money or sweets, a loser who is laughed at, war or hunting.
