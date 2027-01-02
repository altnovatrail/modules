---
id: paths
title: Dots and lines
prerequisites: []
types: [few-neighbours-first, who-clashes-with-whom, count-from-both-sides, who-knows-everyone, rings-of-places]
kinds: [graph, line, round, timeline, pairs]
picture: 55
solver: [graph, timeline, pairs, enumerate]
questions: [visit-all, fewest-colours, most-at-once, fewest-groups, two-sides, missing-count, group-from-pairs, can-be-degrees, home-again]
read_off: []
answer: both
told:
  - {says: '\b(?:fewest|only one) (?:possible )?neighbours?\b', until: 1}
---

## Idea
Cards, clubs, guests and chairs are dots, and what joins them is a line. Grade 5 counted the lines at drawn dots, laid the least net and coloured a ready map; that is known here. In grade 6 nobody draws the net: the child finds in a rule or a story who is joined to whom, and then the drawing answers.

`few-neighbours-first`: a row is to be laid by a rule for neighbours. Write beside each number all those that may lie next to it. Who has one neighbour only stands at an end; who has two stands between them; and the row grows from there by itself. With 1 to 6 and steps of 2 or 5, the 2 has only the 4, and the 5 only the 3, so the row is 2, 4, 6, 1, 3, 5. The sign: "any two side by side" and a rule. In
`through-every-room`, of the topic colourings, the board shows the neighbours; in `strictest-clue-first`, of the topic number-puzzles, clues are weighed, not neighbours.

`who-clashes-with-whom`: things that do not get on must go into different groups. Look for a few of which each clashes with each: so many groups are needed. Then find a rule by which so many are enough. Numbers that may not differ by 1, 2 or 5: 1, 2 and 3 clash, each with each, and three groups by the rest by three do. Both halves are asked for: the crowd that forces, and the rule that serves. Grade 5 had the map drawn;
here it is seen in numbers, in a timetable, in a list of names.

`count-from-both-sides`: two kinds of dots, and lines only between the kinds. Count the lines from the one side, then from the other: it is the same number. If each child has 6 books and each book 4 children, then 6 × children = 4 × books, and the two are as 2 to 3. The sign: "each of these has so many of those", said twice. In grade 5 a line had two ends of one kind, and the sum was halved; here nothing is halved.

`who-knows-everyone`: who is joined to all, and who to one alone? These two belong together: the one with a single line has it to the one who is joined to all. Take both away, take one line off each of the others, and the same puzzle is there again, smaller. Five with 4, 3, 2, 1 and an unknown number: without the 4 and the 1 they are 2, 1 and one more, so the unknown one has 2. That the sum is even leaves several answers; the step
leaves one.

`rings-of-places`: everybody moves by the same rule again and again. Follow one: from chair to chair it comes back to its first. So the whole move falls into rings, each lives by itself, and all are home together after the first number that every length goes into. Grade 5 knew that number; here one has to see the rings, or to build them.

## The learner can
- write a list of possible neighbours for each number, and begin with the shortest list;
- tell the ends of a row before the row is laid;
- find a few things of which each clashes with each, and say how many groups they force;
- find a rule that sorts all the things into so many groups, and check it;
- count the same pairs from two sides and set the two counts equal;
- get from such an equality to a ratio, and from the ratio to the numbers;
- take the one with all lines and the one with a single line away, and go on with a smaller list;
- follow a move from place to place, and name its rings;
- say after how many moves everything is home, and how to build rings that take longest.

## Harder
- `few-neighbours-first`: seven cards and two steps (1) → a ring of plates, one card shown, what lies across from it; the cards 1, 2, 4, 5, 7, 8 and 11, neighbours with the sum 9 or 12, one end told and the other asked (2) → 1 to 12 in a ring with steps of 2 or 3, what lies across from the 1; 2 to 12 with steps of 5 or 7, one card shown, the card in the middle (3) → one of two neighbours goes into the other, 3, 4, 8, 12, 16, 24, 27, 28: both ends are forced and a choice waits inside (4)
- `who-clashes-with-whom`: a drawn timetable of tours and the fewest guides (1) → clubs and children, two clubs with a child in common not on one day; numbers that share a divisor (2) → a drawn timetable of eight bags, brought and fetched, and the fewest lockers (3) → numbers that differ by 1, 2 or 5, and groups by what is left over; the same where the crowd is hidden, as 1 to 16 with gaps that are primes: 1, 3, 6 and 8; 1 to 30 that go into one another, and a rule by doubling: 1, 2–3, 4–7, 8–15, 16–30 (4)
- `count-from-both-sides`: red and blue dots, one count told (1) → a handshake of two teams, one number missing (2) → two counts and a range; two counts and "six more of these than of those" (3) → any two of seven children are together on just one trip, three go on each (4) → told from the trips: twelve trips of three, any two children together just once, how many children: 36 pairs, so 9 (5)
- `who-knows-everyone`: five with 4, 3, 2, 1 (1) → seven, two alike in the list (2) → four clubs with two teams each, no match inside a club, and seven teams with 0 to 6 matches; seven with two pairs of alike numbers (3) → a list with three pairs of alike numbers (4) → nine, and which of five lists can be true (5)
- `rings-of-places`: where one child stands after 50 whistles; how many are at home after 20, arrows drawn (2) → all home again, two rings in mixed places; three rings, two of whose lengths share a number (3) → the same rule done twice breaks a ring of even length in two (4) → arrows that are missing, drawn so that it takes longest (5)
- stories: cards, plates round a table, envelopes, tents, a timetable, a reading club, trips, teams in a yard, letters, postcards, chairs and whistles, lockers, a dance, parcels that go round, a shuffled pack

## Examples
1. **Difficulty 1, `few-neighbours-first`.** "Kofi lays all these cards in one row. Any two cards side by side must differ by 3 or by 5. It can be done. Which two cards lie at the ends of the row?"
   Picture: line — style `row`, the number cards 5, 3, 6, 2, 8, 4, 7. Solution picture: the row 4, 7, 2, 5, 8, 3, 6.
   Answer: 4 and 6 (beside the 4 only the 7 may lie, beside the 6 only the 3; every other card has two neighbours and lies inside). Options: 2 and 8, 3 and 7, 4 and 5, 4 and 6, 5 and 6.
   Trap: 2 and 8 (started-at-the-free-one: begins with the smallest and the largest, which fit in more than one place); 3 and 7 (stopped-early: gives the cards next to the ends); 4 and 5 (half-checked: has one end right, but the 5 goes beside the 2 and the 8); 5 and 6 (half-checked: the same).
   Given: `{"ask": "visit-all", "want": "ends"}` (graph), givens `{"rule": {"differ": [3, 5]}}`; text options.
2. **Difficulty 2, `who-clashes-with-whom`.** "Eleven cards show the numbers 2 to 12. Lina puts them into envelopes. When one number goes into another with nothing left over, the two cards must not lie in the same envelope. What is the smallest number of envelopes that she needs?"
   No picture and no scene. Solution picture: graph — eleven circles with the numbers, 2, 3, 5, 7 and 11 yellow, 4, 6, 9 and 10 blue, 8 and 12 red, and a line for each of the 12 clashes.
   Answer: 3 (2, 4 and 8 clash each with each, so three are needed; 2, 3, 5, 7, 11, then 4, 6, 9, 10, then 8 and 12 do it). Options: 2, 3, 4, 5, 6.
   Trap: 2 (missed-case: sees that 2 and 4 clash and misses the 8); 4 (first-found-not-best: fills envelope after envelope and looks for no better rule); 5 (first-found-not-best: the same, with an envelope for each card left over); 6 (half-checked: 2 clashes with five others, but these do not all clash with one another).
   Given: `{"ask": "fewest-colours"}` (graph), givens `{"from": 2, "to": 12, "rule": {"divides": true}}`; number options.
3. **Difficulty 3, `count-from-both-sides`.** "In a reading club each child has read exactly 5 of the club's books. Each book has been read by exactly 3 children of the club. Children and books together are more than 20 and fewer than 30. How many books does the club have?"
   No picture and no scene. Solution picture: graph — three yellow circles A, B and C, the children, five blue ones, 1 to 5, the books, and the 15 lines between them.
   Answer: 15 (5 readings for each child are as many as 3 for each book, so children and books are as 3 to 5, and together a number that 8 goes into: 24; 9 children and 15 books, 45 readings from both sides). Options: 9, 10, 15, 20, 24.
   Trap: 9 (stopped-early: gives the children); 10 (half-checked: 6 children and 10 books read as they should, but are only 16); 20 (half-checked: 12 children and 20 books are 32); 24 (stopped-early: gives both together).
   Given: `{"ask": "two-sides", "want": "second"}` (graph), givens `{"each": [5, 3], "all": [21, 29]}`; number options.
4. **Difficulty 4, `who-knows-everyone`.** "Eight teams are playing in a yard. Any two teams meet once at the most. Until now seven of the teams have played 7, 6, 4, 4, 2, 2 and 1 matches. How many matches has the eighth team played?"
   No picture and no scene. Solution picture: graph — eight circles A to H in a ring and the 15 lines, their matches told in words: no two circles may show one number.
   Answer: 4 (the team with 7 has met all, so the one with 1 has met only it; without these two the others have 5, 3, 3, 1, 1 and one less than the eighth; again the 5 has met all, and one with 1 drops out; of 2, 2, 0 and the eighth's two less, the first two have met each other and the eighth: 2 + 2). Options: 2, 3, 4, 5, 6.
   Trap: 2 (stopped-early: gives the matches that are left at the last step); 3 (odd-for-even: the sum of all would be 29, and each match counts twice); 5 (odd-for-even: the same with 31); 6 (missed-case: forgets that the teams with 1 and 2 have no match free for it).
   Given: `{"ask": "can-be-degrees"}` (graph), givens `{"lines-at": [7, 6, 4, 4, 2, 2, 1]}`; number options.
5. **Difficulty 5, `rings-of-places`.** "On each of nine chairs sits a child. At every whistle each child moves along the arrow that leaves its chair. Three arrows are still missing. Ravi draws them so that one arrow leaves each chair and one leads to it. What is the largest number of whistles it can take until all the children are back on their first chairs for the first time?"
   Picture: graph — nine circles in three rows, 2 units apart, A to I, arrows A–E, E–C, C–B, D–H, H–G, F–I. Solution picture: the same with the arrows B–A, G–F and I–D.
   Answer: 20 (the arrows make pieces of 4, 3 and 2 chairs; each closes alone or is joined to others: rings of 4, 3, 2 take 12 whistles, of 7 and 2 take 14, of 6 and 3 take 6, one of 9 takes 9, of 4 and 5 take 20). Options: 9, 12, 18, 20, 24.
   Trap: 9 (first-found-not-best: makes one ring of all the chairs); 12 (first-found-not-best: closes each piece by itself and looks no further); 18 (product-not-least: multiplies 6 and 3, though these rings are home after 6); 24 (product-not-least: multiplies 4, 3 and 2, though 12 serves).
   Given: `{"ask": "home-again", "want": "longest"}` (graph), no givens; number options.

## Mistakes
- started-at-the-free-one: begins the row with a number that fits in many places, and gets stuck near the end.
- half-checked: has one end, one count or the range right and not the other, or looks at one card's clashes alone.
- stopped-early: gives the neighbour, the other kind, the sum or the last small puzzle, one step before the answer.
- first-found-not-best: takes the first sorting or the first rings that work, not the fewest or the longest.
- missed-case: overlooks a thing that clashes, a neighbour or a dot of the list.
- odd-for-even: takes a last number that makes the sum of all the lines odd.
- product-not-least: multiplies the lengths of the rings though a smaller number serves them all.

## Ways
- fewest-choices-first: writes the possible neighbours of each and begins with the one that has fewest. The topic's own way.
- draw: draws dots for the things and a line for each clash, each pair or each step.
- say-it-two-ways: counts the lines from the one kind and from the other, and sets the counts equal.
- pair-up: puts the one with the most lines and the one with the fewest together and takes both away.
- follow-the-ring: goes from place to place until the first comes back, and then starts with one not met yet.
- count-the-lines: adds the lines at all the dots, to check that the sum is even.

## How to explain
Nobody drew the picture for you, so make it. Each thing is a dot. Who may stand beside whom? Who quarrels with whom? Who goes to whose place? Draw a line. Now look for the dot that is special: the one with the fewest lines, the one with all of them, or a small crowd where each is joined to each. Begin there. If there are two kinds of dots,
count the lines twice, once from each kind. If everyone moves, follow one of them until it is home again, then take the next. And if you are asked for the fewest, say two things: why less will not do, and how this much does.

## Pictures
- graph: circles with one letter or a number, no name twice, 5 to 12 of them, at most four in a row, 2 units apart, in steps of a half; arrows for the moves of `rings-of-places`, each circle with one in and one out, but for arrows that the task says are missing. The places of one ring never stand in a row, or the picture shows the rings. Two that change places have two arrows, each with `bend` 1. No line runs through another circle.
- line, style row, or round: the cards to be laid, in mixed order, 7 or 8 of them; or the places, 7 to 11 in a row and 6 to 12 in a ring, one or more with its card, one "?".
- timeline, style bars, unit h: 5 to 8 rows with the letters A to H, a bar each, at most nine marks. A bar that ends where another starts does not meet it, and the statement says so.
- pairs: a hidden scene alone, for the kind has no Russian words: two columns of at most 6 cards, labels of at most 8 characters, lines for who goes where, or a count beside each card. The statement tells them all, and the task needs a `solution_scene` of another kind, or this one is drawn there and refused.
- 14 of the 30 tasks show a picture, and not one fewer: the six rows and rings of cards, the six with arrows, two timetables.
- Never drawn: the possible neighbours of a number, the map of the clashes, a crowd or a ring in colour, the ratio.
- The solution draws the map of the clashes in colours, the row, the rings. No read-off question.

## Questions
- `visit-all` (graph): walks along lines that come to no point twice. Member `want`: "ends", the two ends of every walk over all points, {text}, the smaller first, as "4 and 6", or with the member `from`, a number, the other end alone, "6"; "at", the number at the "?", {number}; "can", whether one walk comes to every point, {truth}, and "most", how many points one walk can visit, {number}, both with `from`, `to`, or `closed` true, its last point joined to its first.
  The points are numbers, and the given `rule` says which two are joined: `{"sum": "square"}`, "prime" or a list of sums, `{"differ": [3, 5]}`, or `{"divides": true}`, one goes into the other. The numbers are the cards of a line of style row, 4 to 12 from 1 to 10 000, no "?", with `rule` alone; or, with no scene, the givens `from` and `to`, or `numbers`, 4 to 18 of them, beside `rule`.
  "at" alone takes these givens and a scene: a row, or a ring, of as many places as numbers, at least one with its number card, one `{"ask": true}`; the others `{"empty": true}` in a row, left out in a ring. For all but "at" a graph of 4 to 16 points with no arrows serves too, without givens: a hidden scene for things with names.
  "ends" and "at" are not proved where walks differ. 2 to 8, differ 3 or 5: "4 and 6"; 1, 2, 4, 5, 7, 8 and 11, sum 9 or 12: "2 and 11"; 1 to 15, sum "square": "8 and 9"; the last cards of Harder, divides: "27 and 28"; a ring of 1 to 8, differ 3 or 5, 1 at the top: 5 across from it; 1 to 12, differ 2 or 3: 12 across from the 1, every other place open; 2 to 12, differ 5 or 7, 6 at one end: 7 in the middle.
- `fewest-colours` (graph): the fewest groups so that no two numbers that `rule` joins are in one; no scene; givens `from` and `to`, or `numbers`, 2 to 30 of them, and `rule` as above; {number}. 2 to 12, divides: 3; 1 to 20, differ 1, 2 or 5: 3; 1 to 16, differ by a prime, the list 2, 3, 5, 7, 11, 13: 4; 1 to 30, divides: 5. No `rule` says "share a divisor": there a graph of white circles, at most 16 points and 32 lines, is the hidden scene.
- `most-at-once` (timeline): the most bars on at one time, {number}; no givens; reads every bar. For bars so many groups always do: the fewest guides or lockers. A to F from 9 to 12, 10 to 13, 11 to 14, 12 to 15, 14 to 17 and 13 to 16: 3.
- `fewest-groups` (pairs): the fewest groups of the right column's cards so that no two joined to one card of the left share one. No givens; reads every line; {number}; no ranks, counts or bold pairs. Ama in chess and choir, Ben in choir and drums, Kim in chess and drums: 3.
- `two-sides` (graph): two kinds, each of the first joined to `each[0]` different ones of the second, each of the second to `each[1]` of the first. No scene. Givens `each`, two numbers from 1 to 100, and one or two of `first`, `second`, 1 to 1000, `all`, [least, most] of both together, and `more`, how many more the second are, 1 to 1000. Member `want`: "first", "second", "all" or "lines". {number}; refused where the givens tell it, not proved where several fit.
  "More than 20 and fewer than 30" is [21, 29]. Example 3: 15, lines 45; each 7 and 4, more 6: first 8; each 1 and 3, first 21, the pairs of seven children: second 7.
- `missing-count` (pairs): the one count shown as "?", from the sums of both columns; {number}. `group-from-pairs` (enumerate): how many make so many pairs, givens `pairs`, found by the writer; {number}. 36: 9.
- `can-be-degrees` (graph): which option can be the last of a list; no scene; givens `lines-at`, the others', number options; or `points`, 3 to 12, and the options are whole lists, {text}, as "4, 3, 2, 2, 1". 4, 3, 2, 1: 2; 6, 5, 4, 3, 2, 1: 3, with a 0 too; 6, 4, 2, 2, 1, 1: 2. Not proved where two options fit, or none. It knows nothing of clubs.
- `home-again` (graph): a move done again and again. Scene: 3 to 16 points with arrows, one into and one out of each, a point with none stays; or givens `goes`, for places 1 to n the place each goes to, 3 to 30. Member `want`: "all", after how many moves everybody is home at once for the first time; "home", how many are at home after `steps`, 1 to 10 000; "after", at which point the one from `of` stands after `steps`, {text}, or {number} with `goes`;
  "longest", of a scene alone, where 1 to 7 arrows are missing: the most "all" can be, every way to draw them tried, a point led to itself too. Else {number}. A rule done twice at each whistle is asked by "home" or "after" with twice the `steps`: "all" counts single moves. A ring of 3 and a ring of 5: "all" 15, "home" after 100 moves 5. Example 5: 20; seven points with no arrow: 12.
- Not proved: that the crowd found is the reason of the bound, and that a row can be laid at all where the statement says so; the solution shows both.

## Not allowed
- grade 5's: the number of lines from the lines at the dots, a net with the fewest roads, one stroke, the colours of a drawn map;
- a rule of clashes where more groups are needed than the largest crowd has, as steps of 2, 3 and 5: the child cannot give the reason;
- a row with a free choice at every place, or whose ends have several answers; a last number that odd and even alone decide;
- cells of a board: colourings; the number of rows or of sortings: enumeration; matches with points: no topic's here;
- the numbers 1 to 15 or 17 in a row with square sums, the longest time of so many chairs with no arrow told, a party of couples told word for word, groups of numbers that differ by 1, 4 and 5: every book has them;
- the words graph, degree, permutation, cycle; a child who knows nobody, is left out or quarrels: clubs, cards and days clash, not children.
