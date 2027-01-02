---
id: where-to-start
title: Where to start counting?
prerequisites: [enumeration]
types: [dates-month-first, count-by-last-step, free-ones-fix-rest, before-and-after, no-one-in-own-place]
kinds: [grid, timeline, line, graph, calendar]
picture: 45
solver: [calendar, graph, enumerate, grid, timeline, pairs]
questions: [how-many-dates, count-paths, ways-to-lay, how-many-rows, how-many-fillings, count-orders, places-of, count-pairings]
read_off: []
answer: number
limits: {key: 10000}
---

## Idea
A count is long from one end and short from the other. So look first for the place to begin: the part with the fewest choices, the last step, the free places, the job that waits for nobody, or the child whose hat one follows. What to choose and what to arrange is known from enumeration; here the question is where one starts.

`dates-month-first`: a date, or a time on a clock, has parts with few choices and parts with many. Begin with the month: there are only twelve, and a rule for the digits often leaves one or two; the day comes last. Which dates, written as day and month, have a day three times the month? Of twelve months only 1 to 10 are left, for the 33rd does not exist: 10 dates, and nobody has looked through 365 days. The sign: a rule for the digits, and a calendar that forbids some of them. In `tightest-first` the choices of the places fit into one another and are multiplied; here one goes from month to month. In `palindrome-half` the first half of a number fixes the second, and nothing is forbidden.

`count-by-last-step`: ask how it can have ended. A walk over stairs in steps of one or two ends with a one, and all the ways to the stair before lead there, or with a two, and then the ways to the stair before that one. So each number is the sum of two found already: 1, 2, 3, 5, 8. The sign: a long row made of short pieces, and no number of pieces told. In `way-as-code` the choices do not touch one another, and one only multiplies; in a town of grade 5 the map shows what to add, here the child finds it.

`free-ones-fix-rest`: some places can be filled as one likes, and then a rule leaves one way for all the others. Three lamps, and an even number of them is lit: the first two are free, the third is decided, 2 × 2 = 4 ways. Count the choices of the free places only. The sign: a rule for each row, each sum or each block, and a last place in it. In `count-by-last-step` a choice is left at every step; here there is none after the free places.

`before-and-after`: some jobs wait for others. Look who can be first: only one that waits for nobody; or last: only one for whom nobody waits. Two rows of jobs that do not touch are mixed by choosing the places for one of them, and a job with no rule is put in at the very end, before, between or after the others. Socks, then shoes, and a hat at any time: one order of the two and three places, 3 ways. In `half-by-symmetry` each wish is a wish for two that nobody else shares, and halving is enough.

`no-one-in-own-place`: everybody gets a hat, and nobody his own. To multiply choices fails: how many are left for the second depends on what the first has taken. Follow the hats instead: Ama has the hat of Ben, Ben that of Col, and so on, until the ring closes. Three children have one ring of three, and it goes two ways: 2. Four have a ring of four, 6 ways, or two pairs who have swapped, 3 ways: 9. The sign: as many things as owners, and a word about one's own. In `both-counted-twice` one takes off and gives back; the rings are shorter here, and they also tell who swapped.

## The learner can
- begin with the month or the hour, and cross out the days and minutes that do not exist;
- find out which years can come at all, when a date has to read alike from both ends;
- say what the last step was, and add the numbers of the shorter rows;
- leave out a place that nobody may step on, and put 0 there;
- find the places that can be filled freely, and see that the last corner fits its row and its column;
- find the jobs that can be first, and mix two rows of jobs;
- put a free job in at the end, the two outer places among them;
- follow swapped things round until the ring closes, and count the rings by their lengths.

## Harder
- `dates-month-first`: day and month in four digits that read alike from both ends: 6 (1) → dates that one friend writes with the day first, the other with the month first, and nobody knows which is meant: 132; times of a clock with four digits that read alike from both ends: 16 (2) → the day times the month is 36: 6; only the digits 0, 1 and 2 in day and month: 40 (3) → eight digits that read alike from both ends, in the years 1000 to 1999: 61, in January and in November alone (4)
- `count-by-last-step`: five stairs in steps of one or two: 8 (1) → stones with a wet one; a row of seven lamps, no two lit ones side by side: 34 (2) → a path of 12 metres from slabs of two and of three metres: 12 (3) → short tiles in two colours and long ones in one, 6 metres: 169; a row of eight flags in two colours, never three alike side by side: 68 (4)
- `free-ones-fix-rest`: six lamps in a row and an even number lit: 32 (1) → a code of four digits, 0 to 9, whose sum can be shared by 10: 1000 (2) → a table with even rows and columns; seven digits from 1 to 9 in a row, each three neighbours with a sum of 12: 52, for the first two do not always work (3) → four rows of five, and every block of two by two has an even number of lit cells: one row and one column are free, 256 (4) → every such block has just two: 46, for the first row decides in two ways (5)
- `before-and-after`: two jobs before a third, and a free one: 8 (1) → a row of three jobs and a row of two: 10 (2) → one job before two rows of two, and a free one: 36; at how many places of the order can a job stand: 5 (3) → two rows that end in one job, and a free one (4) → one job, two that wait for it and one that waits for both, a row of three, and a free one: 560 (5)
- `no-one-in-own-place`: four presents, nobody gets his own: 9; six umbrellas, and just three children have their own: 40 (2) → five, nobody has his own: 44; six in a ring, and each one moves to a chair beside his own: 4 (3) → five, nobody has his own, and no two have simply swapped: 24 (4) → six, and it is told of two of them whose present they have or have not: 44 (5)
- stories: a diary, a clock, a garden path, stairs, lamps, a mosaic, a code with a check digit, a recipe, getting dressed, umbrellas, name cards, books lent to one another

## Examples
1. **Difficulty 1, `dates-month-first`.** "Mina writes each date of a year with four digits, the day first and then the month. So 7 March is 0703. Some of these dates read the same from left to right and from right to left. How many such dates are there in one year?"
   No picture and no scene. Solution picture: calendar — three torn-off `sheets`, 1 October, 11 November and 21 December, the ones most often missed.
   Answer: 6 (the month read backwards is the day: 01, 02 and 03 give the days 10, 20 and 30; 04 to 09 would give days from 40 to 90; 10, 11 and 12 give 01, 11 and 21). Options: 3, 5, 6, 12, 31.
   Trap: 3 (missed-case: stops at the month whose day does not exist, and forgets the last three); 5 (missed-case: leaves out 1111, which has four equal digits); 12 (month-length: gives every month its day, the 40th of April too); 31 (started-at-the-free-one: begins with the days and gives each of them a month).
   Given: `{"ask": "how-many-dates"}` (calendar), givens `{"form": "ddmm", "rule": {"mirror": true}}`; number options.
2. **Difficulty 2, `count-by-last-step`.** "Eight stones lie in a row across a stream. Sana starts on the left bank and always goes forwards. With each step she goes to the next stone, or she leaves out one stone. The right bank counts as the next place after the eighth stone. The fifth stone is slippery, and she never steps on it. In how many ways can she cross the stream?"
   No picture. Hidden scene: graph — ten circles in a zigzag, the bank A, the stones 1 to 8 and the bank B, with arrows from each to the next and to the one after it, none at the stone 5. Solution picture: the same.
   Answer: 15 (to the stones 1 to 4 lead 1, 2, 3 and 5 ways; to the fifth none; to the sixth and the seventh 5 each, to the eighth 10, to the bank 10 + 5). Options: 8, 10, 15, 50, 55.
   Trap: 8 (choices-added: adds the 5 ways before the slippery stone and the 3 after it, which go together); 10 (missed-case: counts only the ways that end with a step from the eighth stone); 50 (cases-multiplied: multiplies the 10 and the 5 ways of the two endings); 55 (ignored-condition: steps on the fifth stone too).
   Given: `{"ask": "count-paths", "from": "A", "to": "B"}` (graph), no givens; number options.
3. **Difficulty 3, `free-ones-fix-rest`.** "The picture shows the front of a house with three floors and four windows on each floor. In the evening some windows are lit, and the others are dark. On every floor the number of lit windows is even. In every column it is even too. None at all also counts as even. In how many different ways can the windows be lit?"
   Picture: grid — 3 rows, 4 columns, every cell empty. Solution picture: the same with the first two rows of three cells in yellow, the free ones.
   Answer: 64 (the first three windows of the two upper floors are free, 2 × 2 × 2 × 2 × 2 × 2 = 64; the last window of each floor and then the lowest floor are decided; its last window suits both its floor and its column, for all the upper lights together are even). Options: 12, 63, 64, 512, 4096.
   Trap: 12 (choices-added: counts two choices for each of six windows and adds them); 63 (missed-case: forgets the house with no light at all); 512 (free-though-fixed: looks at the floors alone and leaves three windows free on each); 4096 (free-though-fixed: takes all twelve windows for free).
   Given: `{"ask": "how-many-fillings"}` (grid), givens `{"values": [0, 1], "rows": {"by": 2, "left": 0}, "cols": {"by": 2, "left": 0}}`; number options.
4. **Difficulty 4, `before-and-after`.** "Hugo has the seven jobs in the picture to do before a party, one after another. An arrow goes from a job to a job that must wait until the first one is done. In how many different orders can he do all the seven jobs?"
   Picture: timeline — style `jobs`, the jobs A to G with no lengths, arrows from A to B, B to C, D to E, C to F and E to F. Solution picture: the same.
   Answer: 70 (F is the last of the first six, for it waits for C and E; A, B, C and D, E are mixed by choosing two of five places for D and E: 5 × 4 ÷ 2 = 10; the job G has no arrow and goes to any of the seven places before, between and after: 10 × 7). Options: 10, 17, 60, 70, 5040.
   Trap: 10 (missed-case: orders the six jobs with arrows and leaves out G); 17 (choices-added: adds the ten orders and the seven places for G); 60 (missed-case: does not put G at the very end, after F); 5040 (ignored-condition: orders seven jobs as if there were no arrows).
   Given: `{"ask": "count-orders"}` (timeline), no givens; number options.
5. **Difficulty 5, `no-one-in-own-place`.** "Six friends each wrap one present and lay it on a table. All the presents are different. Then everybody takes one present home, and nobody takes his or her own. Ben takes the present that Ama has wrapped, but Ama does not take Ben's. In how many ways can the six presents have been taken?"
   No picture. Hidden scene: pairs — two columns of six cards, the friends A to F and the presents 1 to 6; lines from A to 3, 4, 5 and 6, from B to 1 alone, from each other friend to every present but his own. Solution picture: graph — six circles with arrows in two rings of three.
   Answer: 44 (Ama and Ben are in one ring, and it is longer than two; one ring of six: 4 × 3 × 2 × 1 = 24 ways; a ring of four and a swap: 6 swaps, 2 ways round, 12; two rings of three: 4 × 2 = 8; 24 + 12 + 8). Options: 24, 36, 44, 53, 120.
   Trap: 24 (missed-case: knows only the one large ring); 36 (missed-case: forgets the two rings of three); 53 (ignored-condition: lets Ama have Ben's present too); 120 (free-though-fixed: settles only Ben's present and lets the other five friends take freely).
   Given: `{"ask": "count-pairings"}` (pairs), no givens; number options.

## Mistakes
- month-length: takes a day that the month does not have, as the 40th of April or the 30th of February.
- started-at-the-free-one: begins with the days, the free job or the free child, and not where little can be chosen.
- missed-case: leaves out an ending, a ring, a month, the last place of an order, or the case with none.
- cases-multiplied: multiplies the numbers of two kinds of endings, which have to be added.
- choices-added: adds what goes together and has to be multiplied.
- free-though-fixed: chooses a place freely though the others have decided it.
- ignored-condition: steps on the wet stone, forgets an arrow, or lets somebody keep his own.
- double-count: counts a swap, or two rings of one length, once from each side.

## Ways
- fewest-choices-first: begins with the part that leaves the fewest choices, the month, the hour or the job that waits for nobody. The topic's own way.
- build-from-shorter: asks how the row can end, and adds the numbers of the shorter rows.
- multiply-by-places: marks the free places and multiplies their choices alone.
- into-the-gaps: sets the jobs with rules first, and puts the free one in at the end.
- follow-the-ring: goes from a child to the owner of his hat, and on, until the first one comes back.
- grow-a-tree: draws the first two steps of a small case, to see which choices are left.

## How to explain
Do not start at once. Look for the best place to begin. Where are the fewest choices? A year has twelve months and many days, so take the month. Does the row grow? Then ask how it can end, and add what you know of shorter rows. Is there a rule for every row? Fill in what is free, and see how the rest follows by itself. Does one job wait for another? Look for one that waits for nobody, and keep the free one for the end. And if everybody has something of somebody else's, follow the things round until the ring closes.

## Pictures
- grid: up to 4 rows of 6 empty cells, or one row of up to 7, a few cells with their number. The solution colours the free ones.
- timeline, style `jobs`: four to eight jobs with the letters A to H, no lengths, up to four columns on a phone. The story is in the statement: words on the cards would need their Russian.
- line, style `stairs`, up to eight stairs, or `row`, empty hooks or flags of two colours.
- graph: in the solution alone, arrows from stone to stone or rings of swaps; circles in a zigzag, for in a straight row they stand too close.
- calendar, style `sheets`, at most five, in the solution alone. Pairs is a hidden scene only: its picture has no Russian words.
- Pictured: all of `before-and-after`, four or five of `free-ones-fix-rest`, two or three of `count-by-last-step`, 12 to 14 of the 30. Never in the statement: numbers of ways at the stones, a ring, a free cell marked. Nothing is read off.

## Questions
- lacks question `how-many-dates` (calendar): how many dates, or times, keep a rule of their digits; no scene; every one is tried. Givens `form`: "ddmm", the dates of one year of 365 days, "ddmmyyyy", those of the years `from` to `to`, 1000 to 9999, with their leap years (every fourth year, but of the hundreds only every fourth), or "hhmm", the 1440 times from 0000 to 2359; each part with its 0 in front. And `rule`, one of:
  `{"mirror": true}`, reads the same from both ends; `{"swapped": true}`, for "ddmm" alone, is another date when day and month change places; `{"product": 36}`, the day times the month, 1 to 372; `{"only": [0, 1, 2]}`, no other digits. {number}, 0 too.
  "ddmm": `mirror` 6, `swapped` 132, `product` of 36: 6, `only` the digits 0, 1 and 2: 40; "hhmm", mirror: 16; "ddmmyyyy", mirror, 2000 to 2999: 60, 1000 to 1999: 61. Refused: `from` and `to` beside another form.
- `count-paths` (graph): how many routes lead from `from` to `to` with no point twice; reads every point and arrow; {number}. It proves stairs and stones, each an arrow to where one step leads; ten circles must stand in a zigzag.
- lacks question `ways-to-lay` (enumerate): in how many ways a strip, or a flight of stairs, is filled from its start to its end with pieces of whole lengths, the order counted. Givens `length`, 1 to 40, and `pieces`, one to four, each `{"length": 2, "kinds": 1}`, `kinds` 1 to 5, the colours of this length; `never`, if need be, up to five places, counted from 1, at which no piece may end. {number}; 0 where nothing fits; refused above 1 000 000. In the place of `length` a scene of line, style `stairs`, whose steps are counted.
  5 by 1 and 2: 8; 9 by 1 and 2, never 5: 15; 12 by 2 and 3: 12; 6 by 1 in two kinds and 2: 169.
- lacks question `how-many-rows` (enumerate), told in the idea of enumeration. Here with `length`, 2 to 20, and `runs` in the place of `kinds`: two to four colours, for each the most that may stand side by side, 1 to `length`; how many of each there are is not told. {number}. 7 with [1, 7]: 34; 8 with [2, 2]: 68.
- lacks question `how-many-fillings` (grid): in how many ways the empty cells can be filled with whole numbers. Givens `values`, the least and the most, 0 to 9; `rows` and `cols`, if need be, the rule of every full row and column, and `blocks`, `{"rows": 2, "cols": 2}` with a rule, that of every such block wherever it lies. A rule is `{"by": 2, "left": 0}`, what the sum leaves, `by` 2 to 10, or `{"sum": 12}`. One rule at least.
  It reads the cells of a grid of 1 to 6 rows and 2 to 7 columns, empty, a number that stays, or null for none; with no scene `size`, `[1, 4]`. It goes on from cell to cell with what is left of each sum, and lists nothing. {number}, 0 too; refused above 1 000 000.
  3 by 4, even rows and columns: 64; 1 by 6, even: 32; 1 by 4, 0 to 9, by 10: 1000; 1 by 7, 1 to 9, blocks of 1 by 3 with sum 12: 52; 4 by 5, even blocks of 2 by 2: 256, blocks with sum 2: 46, which `how-many-solutions` (puzzlegrid) proves today without a picture, for its words do not name the `window`.
- `count-orders` (timeline): the orders in which one worker can do two to eight jobs, every arrow kept; reads the arrows, not the jobs; {number}. Examples in Harder: 8, 10, 36, 70, 560.
- lacks question `places-of` (timeline): at how many different places, first, second and so on, the job `of`, its label, can stand in these orders; {number}. Arrows from A and B to C, from C and D to E, and F free: D stands at 5 places.
- `count-pairings` (pairs): the ways in which every card of the left column takes one of the right along the lines, up to six a column; reads every line; {number}. Nobody his own: 4 cards 9, 5 cards 44; the two beside in a ring of six: 4; what is told of one owner takes lines away, as in example 5.
- lacks member `swaps` (pairs), of `count-pairings`: `"swaps": false` leaves out each pairing in which a card of the left takes the partner of another and that one its own, where the two columns have the same order; only for columns of one length. Five cards, nobody his own: 24; six: 160.
- lacks member `own` (pairs), of `count-pairings`: only the pairings in which just so many cards, 0 to 6, take the one at their own place of the other column; for columns of one length. Six cards, all joined, `own` 3: 40.
- What no solver proves and the words must tell: that no light at all is even, that the bank is the next place, that a year has 365 days, in what order a date is written.

## Not allowed
- a date with the month first, a date in words, a real holiday or a birthday of somebody; the day stands first in the statement, which says so;
- a leap year that the statement does not tell; the weekday of a date (remainders);
- a plain team or order with no better place to begin, and things shared out or kept apart: enumeration's;
- cases halved by a mirror, taken off twice, or sorted by even and odd (count-in-groups); walks in a town with a map: grade 5's; a walk that goes over every line (paths);
- more than eight jobs, six owners or four kinds of pieces; an answer above 10 000;
- a formula for the growing row, its name, or the word for orders in which nobody has his own;
- a present nobody wants, a child left without one, lost things as somebody's fault; jobs that are dangerous for a child.
