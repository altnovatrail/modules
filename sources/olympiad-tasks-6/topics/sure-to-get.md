---
id: sure-to-get
title: Sure to be found
prerequisites: [remainders]
types: [cut-into-boxes, guarantee-backwards, chains-every-other, votes-to-be-sure, running-totals]
kinds: [chess, pieces, grid, groups, graph, line]
picture: 35
solver: [chess, pieces, pigeonhole]
questions: [most, fewest-hits, from-promises, most-apart, sure-votes, pieces-of-row]
read_off: []
answer: both
---

## Idea
Nobody knows how things will lie, and still something is sure. Grade 5 was told the boxes, or found them in a month or a remainder, and filled them as evenly as could be; it also went back from one "sure" to a number, and looked for the points that a team needs in a tournament. That is known here. In grade 6 the boxes have to be made: cut out of a board, strung into chains, written as totals; or the unluckiest case is made by rivals, or several promises are put together.

`cut-into-boxes`: a board and a rule for every small piece of it. Cut the board into pieces that each hold one thing at the most, or need one at the least, and count the pieces. Pots that may not touch, not even at a corner: each square of 2 by 2 holds one, so a board of 4 by 6 holds 6. Then show a way that reaches the number. The sign: a rule about neighbours, and "the most" or "the fewest". In `boxes-you-invent` numbers are sorted into boxes; here the field itself is cut.

`guarantee-backwards`: turn the promise round. Among any 6 balls there is a red one: so the balls that are not red are 5 at the most. Each promise gives such a bound, and only all of them together give the answer. With among any 4 a blue one too, and no other colour, there are at most 5 blue and 3 red balls, 8 in all. In `count-from-sure` of grade 5 one promise told one number; here one alone is not enough.

`chains-every-other`: some things do not go together, and each of them has two bad neighbours. Write the neighbours one after another, and chains come out: with no number twice another, 1, 2, 4, 8 is a chain, and so is 3, 6, 12. From a chain of four one takes two, from a chain of three two, each chain by itself. The sign: "never … of another", and pairs do not do, for a number has a partner on both sides. Where the things stand in one ring from the start, it is no task of the type: the chains must be found.

`votes-to-be-sure`: the unluckiest case is made by people. Two places are to be won. To keep me out, two rivals must both have as many votes as I, and they share all the other votes without waste. 30 votes and two places: with 10 each, three are level; 11 are sure. The child has to see how many rivals are needed, no more and no fewer. In a tournament the points hang together, and that is grade 5's.

`running-totals`: numbers in a row, and the sums of neighbours. Write the totals from the start, with the 0 before the first number. Two totals with the same rest, and the piece between them can be shared with nothing left. Three numbers give four totals, but only three rests by three, so two agree. In `boxes-you-invent` the numbers themselves go into the boxes; here they tell nothing, and only the totals do. The sign: "several that stand next to each other".

## The learner can
- cut a board into pieces that each hold one thing at most, and show a way that reaches their number;
- find the fewest squares that touch every place of a ship or a plate;
- turn "among any so many there is one" into "the others are at most so many";
- put two or three such bounds together, and find the most there can be;
- sort numbers or squares into chains and rings, and take every other one;
- say how many rivals are needed to keep somebody out, and share the votes among them;
- write the totals from the start, 0 among them, and find two with the same rest;
- show an unlucky case which proves that no more can be promised.

## Harder
- `cut-into-boxes`: pots that do not touch, on 5 by 6 tiles (1) → lamps on 5 by 7, so that each square of 2 by 2 has one: 6; a ship of three squares on 4 by 5, the fewest shots: 6 (2) → a board of 5 by 5 with a hole in the middle, a ship of three: 8; the most squares of 4 by 6 one can colour with no corner of three all coloured: 12 (3) → a ship of four on 6 by 6: 8, though 36 squares are nine times four (4)
- `guarantee-backwards`: 20 balls, among any 13 a red one and among any 9 a blue one (1) → two promises, and the most there can be; 30 bricks of three colours, among any 23 a red, any 19 a blue, any 21 a white one (2) → "among any 10 there are at least 3 green ones", and among any 12 a yellow one: at most 18 (3) → three colours and no number of all told: 11, 14 and 16 give at most 19; among any 12 there are all three colours: at most 16 (4)
- `chains-every-other`: the numbers 1 to 12, none twice another: 8 (1) → 20 days, and never two that are just 4 apart: 12 (2) → knights on a strip; 1 to 30, how many cards one must take to be sure that one is twice another: 21 (3) → 1 to 20, none twice another, and the largest sum: 168, for now it matters which end of a chain one begins with (4) → 1 to 14, no two that differ by 3 or by 4, where the chain closes to a ring: 6 (5)
- `votes-to-be-sure`: one place, 30 votes: 16 (1) → three places of seven, 50 votes: 13 (2) → one place, and a part is counted: 50 votes, 14, 10 and 6 so far: 9; the way back: with 12 votes one is sure of one of three places, how many voted at the most: 47 (3) → two places, and a part is counted (4) → everybody names two different songs, two places, 40 children: 27 (5)
- `running-totals`: a row of seven cards, one piece of it can be shared by 9: how many cards it has; nine numbers, no piece to be shared by 9: can that be, and why (2) → how many such pieces a row of six cards has; the longest row of even numbers with no piece to be shared by 12: 5 (3) → twelve days with at least one puzzle a day, 18 in all: can it be that no days in a row have exactly 4, and why? (4) → how many pieces are sure (5)
- stories: pots on a terrace, lamps over a hall, a ship on squared paper, buttons, bricks, cards with numbers, songs for an evening, a name for the class fish, steps walked each day, beads on a string

## Examples
1. **Difficulty 1, `cut-into-boxes`.** "The picture shows the tiles of a terrace. Amal puts flower pots on it, at most one on a tile. Two pots must never stand on tiles that touch, not even at a corner. What is the largest number of pots?"
   Picture: chess — 5 rows, 6 columns, `shading` none, no piece. Solution picture: grid — 5 by 6 in two colours, cut into six squares of 2 by 2 and three strips of two, a red circle in the first cell of each.
   Answer: 9 (the board falls into six squares of 2 by 2 and, in the last row, three strips of two; each holds one pot at most; pots on every second tile of every second row make 9). Options: 6, 7, 9, 12, 15.
   Trap: 6 (rest-left-out: counts only the full squares of 2 by 2); 7 (rest-left-out: shares 30 tiles by 4 and drops what is left); 12 (off-by-one: puts a fourth pot into each row); 15 (half-checked: puts a pot on every second tile, and these touch at the corners).
   Given: `{"ask": "most", "piece": "king"}` (chess), no givens: a king touches just the tiles round its own; number options.
2. **Difficulty 2, `guarantee-backwards`.** "A box holds only red and white buttons. Among any 8 buttons from the box there is a red one. Among any 12 buttons there is a white one. What is the largest number of buttons that the box can hold?"
   No picture and no scene. Solution picture: groups — a box with 11 red and 7 white balls.
   Answer: 18 (there are at most 7 white buttons, else 8 white ones could come; and at most 11 red ones; with 7 and 11 both promises hold). Options: 11, 12, 18, 19, 20.
   Trap: 11 (stopped-early: finds how many red ones there can be, and stops); 12 (promise-misread: takes "any 12" for all the buttons); 19 (off-by-one: lets one of the two colours have one too many); 20 (off-by-one: adds 8 and 12).
   Given: `{"ask": "from-promises", "want": "all", "which": "most"}` (pigeonhole), givens `{"kinds": ["red", "white"], "promises": [{"among": 8, "of": "red"}, {"among": 12, "of": "white"}]}`; number options.
3. **Difficulty 3, `chains-every-other`.** "A knight jumps two squares along a row or a column, and then one square across. Hana wants to put as many knights on this board as she can. No knight may be able to jump onto another one. How many knights can she put there?"
   Picture: chess — 2 rows, 7 columns, `shading` none, no piece. Solution picture: graph — four chains of circles: a1, c2, e1, g2; a2, c1, e2, g1; b1, d2, f1; b2, d1, f2; every other one coloured.
   Answer: 8 (from a square one can jump only two columns on or back, into the other row; so the squares make two chains of four and two of three, and each gives two). Options: 4, 7, 8, 9, 14.
   Trap: 4 (stopped-early: fills the first two columns and stops); 7 (first-found-not-best: fills one whole row); 9 (off-by-one: takes three from a chain of four); 14 (half-checked: sees that knights in one row are safe, and forgets those in the other).
   Given: `{"ask": "most", "piece": "knight"}` (chess), no givens; number options.
4. **Difficulty 4, `votes-to-be-sure`.** "Sixty children choose two songs for the evening. Each child gives one vote, and the two songs with the most votes win. Equal votes are settled by lot. So far Moon has 14 votes, River 12, Bell 8 and Star 5. How many of the other votes does Moon need to be sure of winning without a lot? Give the smallest number."
   No picture and no scene. Solution picture: line — style `row`, the cards 18, 18, 18, 6, for the case that Moon gets only 4.
   Answer: 5 (21 votes are still to come; to keep Moon out, two songs must reach it, and River and Bell are the nearest; if Moon gets 4, it has 18, River needs 6 and Bell 10, and 17 votes are left; if Moon gets 5, it has 19, they need 7 and 11, but only 16 are left). Options: 2, 4, 5, 10, 11.
   Trap: 2 (wrong-worst: lets all three other songs catch up, though two are enough); 4 (off-by-one: Moon can still be drawn level by two); 10 (wrong-worst: lets River alone catch up, and there are two places); 11 (half-checked: wants more than half of the votes to come, and forgets those that are counted).
   Given: `{"ask": "sure-votes"}` (pigeonhole), givens `{"votes": 60, "places": 2, "had": [14, 12, 8, 5]}`; number options.
5. **Difficulty 5, `running-totals`.** "Ida writes 12 whole numbers in a row, any she likes. A piece of the row is one number, or several that stand next to each other. Some pieces have a sum that can be shared by 4 with nothing left. What is the largest number of such pieces that is sure to be there, whatever she writes?"
   No picture and no scene. Solution picture: line — style `row`, the cards 0, 1, 2, 3, 4 as the first totals of twelve ones.
   Answer: 15 (with the 0 at the start there are 13 totals, and two with the same rest by 4 make such a piece; spread as evenly as can be, one rest comes four times and three come three times: 6 + 3 + 3 + 3 pairs; twelve ones do just that). Options: 3, 6, 12, 15, 78.
   Trap: 3 (stopped-early: shares the 12 numbers by 4); 6 (stopped-early: counts the pairs of the rest that comes most often, and no others); 12 (off-by-one: forgets the 0 before the first number, and spreads 12 totals); 78 (lucky-case: every piece may fit, but need not).
   Given: `{"ask": "pieces-of-row", "want": "sure"}` (pigeonhole), givens `{"count": 12, "by": 4}`; number options.

## Mistakes
- off-by-one: takes one too many from a chain, adds the promises as they stand, or forgets the 0 before the first total.
- stopped-early: gives the first bound, the first columns or the fullest rest, and goes no further.
- half-checked: keeps one half of a rule: the sides but not the corners, the row but not the column, the new votes but not the old.
- rest-left-out: counts only the full pieces of a board, and forgets the strips at the edge.
- lucky-case: counts on what may come, and not on what must.
- first-found-not-best: takes the first way that keeps the rule, though another one holds more.
- wrong-worst: lets too many rivals, or too few, catch up.
- promise-misread: reads "among any so many there is one" as the number of all, or of that kind.

## Ways
- boxes-evenly: cuts the board, or names the rests, so that each box holds one at the most, and counts the boxes. The topic's own way.
- bound-then-example: shows that more cannot be, and then a way that reaches it. Without the second half nothing is sure.
- worst-case: lets everything go as badly as it can, and asks whether that is enough.
- list-in-order: writes the chains one after another, each from its first number on.
- work-with-rests: puts the rest in the place of each total.
- make-a-table: writes the numbers, and the totals from the start under them.

## How to explain
Somebody wants to spoil your wish, and plays as well as can be. What would they do? You have to make the boxes yourself. On a board, cut pieces in which there is room for one only. Do the numbers disturb each other? Write the neighbours one after another, then take every other one. With votes, ask how many rivals are needed to push you out, and give them everything. In a row of numbers, add from the start, and begin with nothing. At the end look for an example: can it really go so badly?

## Pictures
- chess, `shading` none: a board with no piece, 2 to 6 rows and at most 7 columns; wider, its squares are too small on a phone. Cells may be cut out, `off`.
- pieces: one piece, the ship or the plate, over its board of at most 36 squares and 7 columns, for the fewest hits. A hole inside the board is an outlined square like the others: the statement names it.
- line, style `row`: at most 7 cards of numbers, for a row whose pieces are asked. groups, grid and graph: in solutions, a graph with at most 14 circles of two letters, 2 units apart.
- 8 to 13 of the 30 tasks have a picture: all six of `cut-into-boxes`, one or two knights, one to three rows of cards. Promises, votes and long rows are told in words.
- Never drawn in a statement: a cut of the board, a chain, a total, a rest. The picture's words name the rows and the columns, so neither of these numbers is a key, nor the number of all squares.
- The solution shows the way that reaches the number. No read-off question.

## Questions
- `most` (chess): the most pieces of one kind with no two attacking each other; member `piece`; a board with no piece; {number}. King: pots that do not touch: 5 by 6: 9; 5 by 7: 12. Knight, 2 by 7: 8; 2 by 6: 8.
- `fewest-hits` (pieces): the scene has one piece, with no half squares, and a board of at most 36 squares. Wherever the piece can lie along the lines, turned too, at least one of its squares is hit: the fewest squares to hit, {number}. Members `flip`, pieces turned over too; `want`, "hit", or "free", the most squares one can colour with no place of the piece all coloured, which is all squares less the hits. No givens. Refused: a piece that fits nowhere. Every way is tried, up to 2 000 000 steps, else not proved. A strip of 3 on 4 by 5: 6; on 5 by 5 with no middle: 8; a strip of 4 on 6 by 6: 8; 2 by 2 on 5 by 7: 6; a corner of three on 4 by 6, free: 12.
- `from-promises` (pigeonhole): what is in a container of which only promises are told. No scene. Givens: `kinds`, 2 to 4 names of at most 12 letters; `all`, how many things there are, 2 to 100, or left out; `promises`, 1 to 4 of `{"among": 8, "of": "red", "least": 1}`: any so many things hold at least so many of that kind, `least` 1 where left out; or `{"among": 12, "kinds": 3}`, things of at least so many kinds. Each `among` is 2 to 100 and at most the number of all. Members: `want`, a kind or "all", which is refused beside the given `all`; `which`, "most" or "least". Every sharing of up to 100 things is tried; {number}. Not proved where several fit without `which`, where "all" has no end, and where the answer hangs on whether a kind may be missing: so `kinds` names only those the promises speak of, and the statement says that there are no others. Example 2: 18. All 20, 13 red, 9 blue: red 8. 11, 14 and 16 of three kinds: all, most, 19. Among 12 all 3 kinds: 16. Among 10 `least` 3 green, among 12 a yellow one: 18.
- `most-apart` (pigeonhole): the most numbers one can choose of `from` to `to`, 1 to 200, no two of which go together badly; {number}. Member `want`: "most", as when it is left out; "sure", one more than that, the fewest to take blindly and have two that do; "sum", the largest sum of such a choice. No scene. Given `never`, 1 or 2 of `{"times": 2}`, one is 2 to 10 times the other, or `{"differ": 4}`, 1 to 50. The numbers fall into parts that are joined by the rule, and each part is tried; one of more than 30 numbers that is neither a chain nor a ring is refused, and so is a range where no two go badly. 1 to 12, times 2: 8; 1 to 30: 20, sure 21; 1 to 20, sum: 168; 1 to 20, differ 4: 12; 1 to 14, differ 3 and 4: 6.
- `sure-votes` (pigeonhole): the fewest votes with which one is sure of a place without a lot, fewer than `places` others having as many or more; {number}. No scene, no members. Givens: `votes`, how many people vote, 2 to 1000; `places`, 1 to 5; `rivals`, how many others stand, `places` to 20; `each`, how many different names a person gives, 1 to 3, 1 where left out; or in the place of rivals `had`, 2 to 6 numbers, the votes counted so far, the asked one first, more of them than `places` and together fewer than `votes`, and no `each`: then the answer is how many of the votes to come it needs, 0 where it is sure already; or in the place of `votes` `with`, 1 to 200, beside `rivals` and with no `each` and no `had`: then the answer is the most votes at which so many are sure. Where even all the votes are too few the answer is the text "never". 30 votes, 1 place, 2 rivals: 16. 50, 3 places, 6 rivals: 13. 50, `had` [14, 10, 6], 1 place: 9. 40, each 2, 2 places, 5 rivals: 27. With 12, 3 places, 6 rivals: 47. Example 4: 5.
- `pieces-of-row` (pigeonhole): numbers in a row, and the sums of one or several neighbours. `by` is a given beside a scene too. Member `want`, {number} but for the last:
  - "how-many" pieces have a sum that `by`, 2 to 50, goes into, or "length", how many numbers the one such piece has, not proved with none or several; the row comes from a scene of line, style row, 3 cards or more and nothing else, or from `row`, 3 to 16 whole numbers from 1 to 1000. 5, 8, 3, 7, 1, 4, 2 by 9: length 3. 3, 5, 1, 4, 2, 6 by 5: 4.
  - "sure", the fewest such pieces that any row of `count` numbers has, 2 to 100. 12 by 4: 15; 12 by 5: 11.
  - "longest-row", the most numbers with no such piece; the given `even`, true, for even numbers alone. By 9: 8; by 12, even: 5.
  - "can-avoid", {truth}: can a row of `count` numbers have no such piece? 8 by 9: yes; 9 by 9: no. Or givens `count`, 2 to 30 numbers, each 1 or more, `all` together, at most 60, and `of` in the place of `by`: can it have no piece with just that sum? 12, 18, of 4: no; 10, 18, of 4: yes. The side of a task with reasons.
- Not proved: that the cut of a board into boxes gives the same number as the search; the solution shows both.

## Not allowed
- balls or socks taken from a bag, birthdays, things shared out among given boxes, points in a tournament: grade 5's; numbers of which two make a told sum: pairs, and no chains;
- pieces that are laid on a board, or painted to forbid: colourings; the fewest tests to find something: weighings; a rest that forbids, with nothing sure to be found: impossible;
- the words pigeonhole, independent, guarantee in a statement; "surely" where "may" is meant; how likely a thing is;
- a largest number with no way in the solution that reaches it;
- a ship of three on 6 by 9, 50 balls of three colours, three times as large up to 40, 45 votes for five, no piece to be shared by 7: every book has them;
- votes for or against a child: one votes for songs, names, games; a ship that is sunk: it is found.
