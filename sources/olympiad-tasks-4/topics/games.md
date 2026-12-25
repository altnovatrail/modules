---
id: games
title: Games with moves
prerequisites: [patterns, working-backwards]
kinds: [piles]
picture: 75
solver: piles
questions: [move, losing, how-many-losing, losing-number, moves]
read_off: []
answer: both
limits: {"asks:losing": {most: 0, until: 1}, "asks:how-many-losing": {most: 0, until: 2}, "asks:losing-number": {most: 0, until: 1}, "asks:moves": {most: 0, from: 4}}
told:
  - {says: "same in (both|each)|always leave", until: 2}
---

## Idea
Two players take turns, both see everything, and nothing is left to luck. Then the game can be worked out before it starts, and the place to begin is its end.
Take a heap from which one or two stones are taken, and the last stone wins. Whoever finds 1 or 2 stones takes them and wins. Whoever finds 3 must leave 1 or 2, so 3 is a bad number for the player whose turn it is. From 4 and 5 one can leave 3, so they are good; 6 is bad again. The bad numbers are 3, 6, 9, 12 …, and the whole plan is: always leave a bad number to the other. From 11 one takes 2 and leaves 9.
The step of 3 is no accident. Whatever the other takes, 1 or 2, one can answer so that both together take 3. With 1, 2 or 3 at a time the bad numbers go by fours. That is the olympiad step: count what both take in a round, not what one takes.
The rule may change the row. If the last stone loses, 1 is the first bad number, and the row is 1, 4, 7, 10. If only 1, 3 or 4 may be taken, no short rule tells it at once, and a table from the end does: 2, 7, 9, 14, 16.
A counter on a strip is the same game: the cells that are left are the stones. Two heaps where one takes any number from one of them are bad when they are equal, for one copies every move of the other in the other heap. And some games only look like games: breaking a bar into squares takes the same number of breaks however one plays.
The topic is new in the course. A story with one end, undone step by step, is working-backwards'; moves with no other player are pouring's; a count that must stay even is alternation's, though here it may decide a game.

## The learner can
- read the rule of a game: what a move may be, who starts, and who wins at the end;
- find the smallest bad number, the one from which every move helps the other player;
- work out from the end, number by number, which are good and which are bad, in a table;
- see that the bad numbers go by equal steps, and go on with them to a larger heap;
- find the one first move that is sure to win, by the bad number it leaves;
- see that nobody can be sure to win from a bad number, if the other plays well;
- change the row when the last one loses, or when a move may take only certain amounts;
- keep two heaps equal, and see how a strip, a board with a rook and two heaps are the same game;
- see when the number of moves is always the same, so that it decides who wins.

## Harder
- one heap, 1 or 2 at a time, or 1 to 3, up to 8 things, the first move (difficulty 1) → up to 15 things, or 1 to 4 at a time (2) → 20 to 36 things (3)
- a strip of 8 to 12 cells, 1 to 3 cells a move, the cell to move to (2) → the cells one must not stand on, all of them (3) → steps of 1, 3 or 4 cells (4)
- the list of bad numbers up to 12 (2) → up to 24, and how many there are (3) → where the last one loses (4)
- which of five heaps should one give the other to start with: up to 25 (3) → 60 to 100, by sharing (3 and 4) → the last one loses (4)
- two heaps, any number from one: the one move that makes them equal (3 and 4) → the last one loses (4) → three heaps, two of them equal, 5, 5 and 2 (4)
- a rook on a board, left or down as far as one likes (3) → a king, one cell at a time (4) → a queen on a board of 6 by 6 (5), but not from c3, c4, d3, e6, f5 or f6, where two moves win
- the first move where the last one loses (4) → where only 1, 3 or 4 may be taken from 19 (5)
- a bar broken along its grooves: how many breaks the game lasts (1 to 3)
- the pool, about: 9 tasks of the first move from one heap or on a strip, 4 of two or three heaps, 3 on a board, 4 of bad numbers and how many, 4 of heaps to choose, 2 of a bar, the reference tasks among them.
- first moves that are the only good one: 1 to 4 from 22 takes 2; 1 to 3 from 15, the last one loses, takes 2; 1 or 2 from 14, the last one loses, takes 1; 1, 2 or 6 from 18 takes 1; 1, 3 or 4 from 12 takes 3. Rules by which two moves win, and none may be asked: 1, 2 or 5 from 17; 1, 2 or 4 from 25; 1 or 4 from 16; odd amounts only from an odd heap; three heaps of 6, 6 and 5; two heaps of 3 or more each with 1 or 2 at a time, or 1 to 3, where two moves win or none.
- stories: shells on a beach, buttons, leaves, cards, biscuits on a plate, a frog that both players move to its pond, a rabbit on stepping stones, a lift both send down, lamps switched off one after another, petals of a paper flower.

## Examples
1. **Difficulty 1.** "Ines and Taro play the game on the card. Both play as well as they can. How many shells must Ines take first to be sure to win?"
   Picture: `piles`, game `piles`, thing shell, one pile of 7, `take` 1, 2, 3, 4, players Ines and Taro. Solution picture: the same game with a pile of 5, players Taro and Ines.
   Answer: 2 (from 5 shells Taro loses: whatever he takes, 1 to 4 are left, and Ines takes them all; 7 − 2 = 5). Options: 1, 2, 3, 4, 5.
   Trap: 4 (greedy-move: takes as many as the card allows and leaves 3, which Taro takes at once); 5 (ignored-condition: takes more than the card allows); 3 (own-turn-only: leaves 4 for her own next turn, but Taro takes them); 1 (off-by-one: leaves 6, one more than the number that is bad for Taro).
   Given: `{"ask": "move"}` (piles), no givens; number options.
2. **Difficulty 2.** "Kofi and Lena both move the same rabbit. The card tells how. Both play as well as they can. To which cell must Kofi move the rabbit first to be sure to win?"
   Picture: `piles`, game `strip`, thing rabbit, 12 cells, the rabbit on cell 2, `take` 1, 2, 3, players Kofi and Lena. Solution picture: the same strip, the rabbit on cell 8, players Lena and Kofi.
   Answer: 4 (from cell 8 nobody reaches the star, and the next player does; four cells before 8 is 4, and whatever Lena does, Kofi makes it four together). Options: 3, 4, 5, 6, 8.
   Trap: 5 (greedy-move: goes as far as the card allows); 3 (off-by-one: stops one cell short); 6 (ignored-condition: moves four cells at once); 8 (answered-other-question: gives the cell of his next move).
   Given: `{"ask": "move"}` (piles), no givens; number options.
3. **Difficulty 3.** "Two players take 1, 2 or 3 pebbles from a heap in turn. Whoever takes the last pebble wins. Both play as well as they can. Rashid starts, but Elin may choose the heap. How many pebbles should her heap have, so that she is sure to win?"
   No picture and no scene. Solution picture: `piles`, game `piles`, thing rock, one pile of 4, `take` 1, 2, 3, players Rashid and Elin.
   Answer: 20 (4 is bad for the player whose turn it is, and so are 8, 12, 16 and 20: Elin always makes it 4 together). Options: 18, 19, 20, 21, 23.
   Trap: 18 (own-turn-only: counts by threes, the most of one move, not by what both take); 21 (off-by-one: Rashid takes 1 and leaves 20); 19 (off-by-one: one short of a bad number, and Rashid takes 3); 23 (reversed-relation: chooses a heap from which the one who starts can win).
   Given: `{"ask": "losing-number"}` (piles), givens `{"take": [1, 2, 3], "last": "wins"}`; number options. Needs the question `losing-number`; until then `winner` gives "second" for a pile of 20 and "first" for the other four.
4. **Difficulty 4.** "Amir and Sofia play the game on the card. Both play as well as they can. Which first move makes Amir sure to win?"
   Picture: `piles`, game `piles`, thing button, pile A of 4 and pile B of 10, any number from one pile, players Amir and Sofia. Solution picture: the same game with 4 and 4, players Sofia and Amir.
   Answer: 6 from B (both piles hold 4 then; whatever Sofia takes from one, Amir takes from the other, and so he takes the last button). Options: 4 from A, 5 from B, 6 from A, 6 from B, 10 from B.
   Trap: 10 from B (greedy-move: clears the larger pile, and Sofia takes the other one); 4 from A (own-turn-only: clears a pile and forgets that Sofia can take the whole of the other); 5 from B (off-by-one: leaves 4 and 5, not two equal piles); 6 from A (ignored-condition: takes more than pile A holds).
   Given: `{"ask": "move"}` (piles), no givens; text options.
5. **Difficulty 5.** "Noor and Emil play the game on the card. Both play as well as they can. How many leaves must Noor take first to be sure to win?"
   Picture: `piles`, game `piles`, thing leaf, one pile of 19, `take` 1, 3, 4, players Noor and Emil. Solution picture: the same game with a pile of 9, players Emil and Noor.
   Answer: 3 (the table from the end gives 2, 7, 9, 14 and 16 as bad numbers; from 19 only 16 can be left). Options: 1, 2, 3, 4, 5.
   Trap: 4 (greedy-move: takes the most and leaves 15, from which Emil leaves 14); 1 (off-by-one: leaves 18, and Emil takes 4 to leave 14); 2 (ignored-condition: the card does not allow two leaves); 5 (ignored-condition: takes 1 and 4 in one move, as if they were two turns).
   Given: `{"ask": "move"}` (piles), no givens; number options.

## Mistakes
- reversed-relation: takes a number that is bad for the player whose turn it is for a good one, or lets the last one win where the card says that it loses.
- off-by-one: leaves one more or one fewer than a bad number, or counts the cell the counter stands on as one still to go.
- answered-other-question: gives what is left for what is taken, a later move for the first one, or the bad numbers for how many there are.
- ignored-condition: takes more than the card allows, an amount that is not on it, or things from two piles in one move.
- greedy-move: takes or moves as much as the rule allows, and does not look at what is left.
- own-turn-only: plans its own moves only, by the most one player takes, and forgets that the other answers well.

## Ways
- leave-a-bad-number: finds the bad numbers from the end and always leaves one of them to the other. The goal of the topic.
- make-a-table: writes the numbers from 0 up and under each "good" or "bad": bad when every move leads to a good one. The goal for a rule with gaps, as 1, 3 or 4.
- work-backwards: starts from the last thing or the star, and asks what stood there before the last move.
- look-for-pattern: sees that the bad numbers go by equal steps, and what makes the step. Good for large heaps.
- act-it-out: plays the game with buttons, once as the first and once as the second. Good for a first try and for two heaps.
- try: tries a first move and looks for the best answer to it. Good for the last two options.

## How to explain
Do not start with the big heap. Imagine that only a few stones are left and it is your turn. When can you take them all? Now find the smallest heap where you cannot, and where every move of yours helps the other player. Mark it as bad. Which heaps let you leave exactly that number? They are good for you. Go on like this, step by step, and look at the bad numbers: how far apart are they? Then go to the heap of the task and ask only one thing: how can I leave a bad number? And if I stand on one myself, I hope that the other makes a mistake.

## Pictures
- `piles` draws the first position under a card with the rule: what a move is, who wins, whose turn it is. The statement does not repeat the card; it says that both play as well as they can, which the card does not.
- Game `piles`: one to four piles of one thing, up to 36 in a pile; `take` lists 1 to 4 amounts, the first of them 1, and is left out for "any number"; `last` "loses" where the last one loses. Two piles or more bear labels, "A", "B". The whole picture is at most 616 px wide: 12 and 10 beside each other fit.
- Game `strip`: 3 to 20 cells with the counter on one and a star on the last; 12 cells at most until the kind has a narrow sheet, for the numbers under the cells grow too small. Game `board`: up to 8 by 8, cells named "c2", a rook, a king or a queen on its way to a1; 6 by 6 is enough. Game `bar`: rows and columns up to 8, nothing drawn but its grooves.
- `players`: two names of at most 6 letters, the first of them moves first.
- Never drawn: a bad number, an arrow of a move, a heap parted into rounds. The picture's words name the counts, the cells and the rule, never who wins.
- Six or seven of the 26 tasks have no picture: those that offer five heaps, and heaps above 36. They have no scene; the solution draws the last round.
- Read-off: none.
- The solution's picture is a bad number with the other player's turn: the one the winning move leaves, or a smaller one of the same plan.

## Questions
- `move` (piles): the one first move that is sure to win; question `{"ask": "move"}`; no givens; reads every pile, `take` and `last`, the strip or the board. The answer: of one pile, how many to take, {number}; of two piles or more, {text}, "6 from B"; of a strip, the cell moved to, {number}; of a board, the cell moved to, {text}, "c3"; {text}, "none", when every move loses. Not proved when two moves win or more, so the writer tries the numbers first. A bar has no such move. "none" may be an option where the statement says what it means: no first move is sure to win.
- `losing` (piles): the positions from which the player whose turn it is loses; question `{"ask": "losing"}`; no givens; reads the scene; of one pile the counts from 1 to the pile's, the pile's own among them, {text}, "3, 6 and 9"; of a strip its cells before the star; of a board its cells by column. The statement tells what a bad number is: one from which the player whose turn it is cannot be sure to win.
- `how-many-losing` (piles): how many such positions there are, {number}; the rest as for `losing`. A pile of 13 with 1 to 3 at a time gives 3; of 15 with the last one losing gives 4.
- lacks question `losing-number` (piles): which of the heaps offered is bad for the player who starts; question `{"ask": "losing-number"}`, or with `"not": true` the only one that is good; no scene; givens `{"take": [1, 2, 3], "last": "wins"}`, `take` one to ten amounts, the first of them 1, each larger than the one before and at most 100, and `last` "wins" or "loses", "wins" when left out. It answers among the number options, two different ones or more, from 1 to 10 000, each worked out from the end once; answer {number}. No proof when none or two of them fit. Examples: number 3 above gives 20; `{"take": [1, 2, 3, 4, 5]}` with 80, 86, 90, 94, 100 gives 90; `{"take": [1, 2], "last": "loses"}` with 24, 25, 26, 27, 30 gives 25.
- lacks range (piles): Russian, `languages: [en, ru]` — the kind speaks English alone —: the card, the words of the picture, and the answers in words, "6 from B" and "none"; a narrow sheet, on which a strip of 13 to 20 cells keeps its numbers large enough for a phone; scenes of grade 4.
- lacks range (piles): `move` with no scene, for a heap above 36: givens `{"heap": 90, "take": [1, 2, 3, 4], "last": "wins"}`, `heap` from 1 to 10 000 and the rest as in `losing-number`; answer {number}, or "none"; not proved when two moves win. Example: heap 93 with that `take` gives 3.
- `moves` (piles): how many moves the game lasts, however it is played, {number}; a bar of 3 by 7 gives 20. Not proved when it can last longer or shorter, as every game of piles with two amounts can.
- `winner` stays out of the tasks: two names make no five options. Who wins is asked by the heap one should choose, or by "none".

## Not allowed
- a statement without "Both play as well as they can" or words as plain; "who wins?" with two names as options;
- a game with luck, a die or hidden cards, and a player who plays badly on purpose;
- a rule that lets two first moves win, where one is asked; a `take` that does not start at 1;
- a pile above 36 or a strip above 12 cells in a picture; a heap above 100 at all; more than three heaps, or three with no two equal: that needs numbers written in twos;
- steps such as 1, 3 or 4 below difficulty 4; `losing` at difficulty 1, `how-many-losing` below 3; a bar above difficulty 3;
- the heap of 10 with 1 or 2 at a time, 21 with 1 to 3, and counting to 100 by 1 to 10, as they stand in every book;
- the words strategy, winning position, multiple or modulo, and "leave a bad number" said in the statement;
- one child shown as clever and the other as slow, or a prize that the loser misses: both play well, and one of them started from a bad number.
