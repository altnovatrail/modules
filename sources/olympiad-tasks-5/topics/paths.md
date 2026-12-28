---
id: paths
title: Dots and lines
prerequisites: []
kinds: [graph, map, streets, choices]
picture: 85
solver: [graph, map, streets]
questions: [count-edges, can-be-degrees, can-close, fewest-colours, forced-colour, least-network, fewest-strokes, which-one-stroke, shortest-cover, fewest-watchers, shortest-length, least-total]
read_off: []
answer: both
limits: {"asks:can-close": {most: 0, from: 3}, "asks:forced-colour": {most: 0, from: 4}, "asks:which-one-stroke": {most: 0, from: 3}, "asks:fewest-strokes": {most: 0, until: 2}, "asks:least-network": {most: 0, until: 1}, "asks:shortest-cover": {most: 0, until: 3}}
told:
  - {says: "each line (?:has|is counted at) (?:two|both) ends", until: 1}
---

## Idea
Towns and roads, robots and cables, people who know one another: all of them are dots and lines. The olympiad step is
to count at the dots, not at the lines, for each line is counted at both its ends. Ten towns with 3 roads each have
10 × 3 = 30 ends of roads, so 15 roads. And nine towns with 3 roads each cannot be: 27 ends make no whole number of roads. So
the sum of the lines at all the dots is always even, and that says at once which companies there can be, where each knows
exactly so many, and what the last number of a list must be. The same count tells the shortest round of a street sweeper: a
dot with an odd number of lines has to be left or reached once more, so such dots are joined in twos by ways gone a
second time, chosen as short as can be. The other step is a bound and an example that reaches it. Seven villages stay joined by six
roads and by no fewer, and a ring always has one road to spare. The least net of pipes is laid from the shortest piece up,
leaving out each piece that closes a ring. A country with a ring of five round it needs four colours: the ring alone needs three.
Grade 4 asked for the odd points of a figure, for one stroke and for the best way with a stop or two; here these are
known, and the task asks what follows from them. How many ways there are is enumeration's; matches of all against all
are tournaments'; a position that moves change is alternation's.

## The learner can
- add up the lines at every dot and halve the sum to have the number of lines;
- find the number of lines at the last dot from all the others;
- say from the sum, odd or even, that a company cannot be, and show one that can;
- keep a net joined with the fewest roads, one fewer than the places;
- find the least net by taking the shortest piece first and closing no ring;
- find the fewest colours of a map, and say why one fewer will not do;
- find how many strokes a figure needs, and which streets are driven twice on the shortest round;
- choose the crossing where the ways of three or four friends add up to the least.

## Harder
- lines told at the dots: the same at each (1) → three kinds of dots, or one joined to all the others (3)
- a company: each knows exactly 3, which size (2) → 5 or 7, and too few people offered too (3) → which size cannot be (3) → all numbers but one told (4, 5)
- roads that may close: 6 or 7 places in one net (1) → 8 places, one of them reached by one road alone, which must stay (2)
- the least net: 5 or 6 places (2) → 7 places (3, 4) → 8 places where the short pieces close two rings (4)
- colours of a map: a ring of five, or of seven (2) → a country with a ring round it (2) → two such rings that share a border (3); the colour the last country must have (2, 3)
- one stroke: which of five figures, 6 to 9 points (1, 2) → how many strokes a figure of 10 to 14 points needs (3) → the shortest round of all streets, 4 odd points (4) → 6 odd points, where joining the two nearest first is not best (5)
- lamps at crossings, each lighting the streets that meet there (3, 4); a meeting place for four friends (2), with streets closed (3); a round trip with three stops, seven places on the map (3)
- the pool: 1 lines, 1 close, 1 one stroke (1); 1 company, 1 close, 1 net, 2 colours, 1 meeting place (2); 1 lines, 1 company, 1 colours, 1 net, 1 strokes, 1 meeting place, 1 round trip (3); 1 company, 1 net, 1 lamps, 1 all streets (4); 1 all streets (5)
- Stories, one a task: villages in the snow, robots and cables, ribbons at a dance, a water pipe, a map of story countries, a sweeper, a
  tram, lanterns in a park, tunnels of a mole, a choir that sends postcards, bridges of a lake, a museum guard's round, wires of a string game.

## Examples
1. **Difficulty 1.** "The lines are rope bridges between seven tree houses. The bridges need new boards. Tess closes as many of them at once as she can. The children must still be able to walk from every tree house to every other. How many bridges does she close?"
   Picture: `graph`, circles A [0, 1], B [2, 0], C [4, 0], D [6, 1], E [2, 2.5], F [4, 2.5], G [3, 4.5]; lines A–B, B–C, C–D, A–E, E–B, B–F, C–F, F–D, E–F, E–G, G–F. Solution: the same net, with six bridges that join all the tree houses in `highlight`.
   Answer: 5 (the first open bridge joins two tree houses, each further one brings one more, so 6 bridges must stay open; 11 − 6 = 5).
   Options: 3, 4, 5, 6, 7.
   Trap: 3 (first-found-not-best: stops while two rings of bridges are still open); 4 (first-found-not-best: stops while one ring is still open); 6 (stopped-early: the bridges that stay open); 7 (ignored-condition: each tree house keeps a bridge, but not all are joined).
   Given: `{"ask": "can-close"}` (graph), givens none; number options.
2. **Difficulty 2.** "Each circle is a country. A line joins two countries that share a border. Two countries with a common border must have different colours. What is the smallest number of colours that is enough?"
   Picture: `graph`, white circles A [3, 2], B [3, 0], C [5.5, 1], D [5, 3.5], E [1, 3.5], F [0.5, 1]; lines A–B, A–C, A–D, A–E, A–F, B–C, C–D, D–E, E–F, F–B. Solution: the same map in four colours, A in one of its own.
   Answer: 4 (A touches all, so its colour is used once; the five round it make a ring, and two colours in turn do not close a ring of five, so it needs three).
   Options: 2, 3, 4, 5, 6.
   Trap: 2 (ignored-condition: gives two neighbours the same colour); 3 (missed-case: forgets that the last country of the ring touches the first); 5 (first-found-not-best: takes a new colour for a country that could have an old one); 6 (first-found-not-best: a colour for each country).
   Given: `{"ask": "fewest-colours"}` (graph), givens none; number options.
3. **Difficulty 3.** "Kofi joins robots with cables. A cable always joins two robots, and no two robots share more than one cable. At the end each robot is joined to exactly 5 others. Which number of robots can he have?"
   No picture and no scene. Solution picture: `graph`, eight dots in a ring, each joined to all but the two beside it.
   Answer: 8 (each has 5 others, so there are at least 6; the ends of the cables are 5 times the robots, which must be even; 8 × 5 = 40 ends, 20 cables, and the picture shows them).
   Options: 4, 5, 7, 8, 9.
   Trap: 4 (ignored-condition: a robot would have too few others to be joined to); 5 (ignored-condition: counts the robot itself among its five); 7 (odd-for-even: 35 ends make no whole number of cables); 9 (odd-for-even: 45 ends do not either).
   Given: `{"ask": "can-be-degrees"}` (graph), givens `{"each": 5}`, no scene; number options.
4. **Difficulty 4.** "The lines show where water pipes can be laid between seven farms, and how many kilometres long each would be. Water must reach every farm from any other. How many kilometres of pipe are needed at least?"
   Picture: `graph`, circles A [0, 1], B [2.5, 0], C [5, 0.5], D [1, 3], E [3.5, 2.5], F [6, 3], G [3, 5]; lines with labels A–B 5, B–C 7, A–D 4, B–D 3, B–E 7, C–E 4, C–F 8, D–E 6, E–F 5, D–G 9, E–G 8, F–G 7. Solution: the same net, the six pipes in `highlight`.
   Answer: 29 (B–D 3, A–D 4, C–E 4, E–F 5, D–E 6, F–G 7; A–B, B–C and B–E would each close a ring).
   Options: 22, 29, 30, 34, 73.
   Trap: 22 (missed-case: leaves the farm G without water); 30 (first-found-not-best: goes from farm to nearest farm in one long line from A); 34 (first-found-not-best: lays the short pipe A–B too, though A and B are joined already); 73 (ignored-condition: lays every pipe, not as few kilometres as can be).
   Given: `{"ask": "least-network"}` (graph), givens none; number options.
5. **Difficulty 5.** "Every line is a street 1 kilometre long. Amina brings the letters on her bicycle. She starts at her house, rides along every street and comes home again. She may ride along a street a second time. How many kilometres does she ride at least?"
   Picture: `graph`, `labels` false, fourteen points in steps of 2: A to E from [0, 0] to [8, 0], F to J from [0, 2] to [8, 2], K to N from [0, 4] to [6, 4], joined to their neighbours along the rows and the columns, 20 lines; A looks like `place.house`, the others are dots. Solution: the same town, the streets A–B, A–F, C–D and L–M, ridden twice, drawn as two lines each, `bend` 1 and −1.
   Answer: 24 (three streets meet at six crossings, B, C, D, F, L and M; joined in twos, C–D and L–M take one street each and B–F takes two; 20 + 4).
   Options: 20, 23, 24, 26, 40.
   Trap: 20 (stopped-early: the streets once each, though no such ride comes round); 23 (ignored-condition: she does not come home); 26 (first-found-not-best: joins B with C, so that D and F are four streets apart); 40 (line-twice: rides every street there and back).
   Given: `{"ask": "shortest-cover"}` (graph), givens none; number options.

## Mistakes
- pairs-not-halved: adds up the lines at all the dots and does not halve the sum.
- odd-for-even: takes an odd number of dots with an odd number of lines at each, or a last number that makes the sum odd.
- first-found-not-best: gives the first net, colouring or round that works, not the least.
- missed-case: leaves out a dot, a line, or the place where a ring closes.
- ignored-condition: forgets that two dots share one line at most, that neighbours differ, or that the way ends at home.
- stopped-early: gives a step on the way: the roads that stay, the lines once each, the sum of the ends of one kind.
- line-twice: goes along a line again where it need not, or calls it one stroke though a line is drawn twice.
- started-at-even: starts a stroke at a point where an even number of lines meet, though two points are odd.

## Ways
- count-the-lines: writes at each dot how many lines meet there; the sum is twice the lines. The topic's own way.
- odd-or-even: asks whether the sum is even before drawing anything.
- halve-the-pairs: counts for one dot, then for all, and halves.
- draw: draws a small company, or the net piece by piece from the shortest.
- mark-off: crosses out a piece that would close a ring, and ticks each place that is joined.
- point: follows the round with a finger and says which street comes a second time.

## How to explain
Do not count the lines one by one. Stand at a dot and ask how many lines come here. Do that at every dot and add. Now each line has been
counted twice, once at each end, so halve the sum. If the sum cannot be halved, nobody can draw such a picture. For a net that must hold together, start with nothing and add one line at a time: each new line should
bring in a new place. If it only joins places that are joined already, you can do without it. And when you have found an answer
that is "the least", say two things: why less is not enough, and here is one that works.

## Pictures
- `graph`: 5 to 14 points and 6 to 24 lines (the kind takes 16 and 32), circles with one letter, or dots with `labels` false where no name is needed. Points stand at least 2 units apart. A length is the line's label, a whole number with no unit, at most 5 characters; the statement names the unit.
- The picture's words begin with how many points and how many lines there are. So the key is neither of these, and a question for the number of lines is never asked of a drawn net: its lines are told in words.
- `map`: five to seven places, roads with lengths in one unit, for a round trip with stops. `streets`: at most 6 crossings across and 5 down, the friends' homes as places A to D.
- `choices`: five small figures, `labels` false, of one width and one height; a phone shows them three and two in a row, so at most 9 points each.
- For `fewest-colours` every circle is white; for `forced-colour` some are coloured and the asked one shows its letter.
- Left out: numbers at the points, odd points marked, a highlighted net, a colour that gives the key. The solution shows them.
- Without a picture stay the tasks that tell the lines at each dot, at most 6 of the 26; their solution draws the company. Read-off: none.

## Questions
- `count-edges` (graph), always with no scene here: how many lines there are when the lines at every point are told. Members none; givens `{"lines-at": [4, 4, 3, 3, 2]}`, 2 to 100 whole numbers from 0 to 99, or `{"points": 10, "each": 3}`, 2 to 100 and 1 to 99; `twice` true lets several lines join two points, as matches played again do. Answers `{number}`, half the sum. Refused: givens beside a scene. No answer when the sum is odd or no such net can be drawn. `{"points": 10, "each": 3}`: 15; the list above: 8; `{"lines-at": [6, 9, 5], "twice": true}`: 10.
- `can-be-degrees` (graph): which of the options makes a company that can be, no two points joined twice and no point to itself. Member `not`, true for the one that cannot be; no scene. Givens, one of three. `{"each": 5}`, 1 to 20: the options are numbers of points, and every point has so many lines: of 4, 5, 7, 8, 9 it is 8. `{"lines-at": [6, 5, 4, 3, 2, 1]}`, 2 to 12 numbers from 0 to 99, the lines at all points but one: the options are the number at the last point; here 3. `{"points": 5}`, 3 to 12: the options are texts, lists of the lines at so many points, "4, 3, 3, 2, 2", numbers with a comma and a space between: the one list that can be. A number of lines too large for so many points is no refusal: that option is one that cannot be. Answers `{number}` or `{text}`, that option. Refused: a list of another length or of more than 40 characters, and an option of another kind, "it cannot be told" too. Not proved when none or two options fit. No task asks "can it be" with yes and no.
- `can-close` (graph): how many lines can go and leave every point joined to every other; members and givens none; reads all points and lines; answers `{number}`. The points must be joined to start with. Arrows and lengths are refused.
- `fewest-colours` (graph): the fewest colours so that no line joins two alike; every point white; members and givens none; answers `{number}`.
- `forced-colour` (graph): the colour the white point `of` must take; member `of`, and `colours`, two to six colour words, needed when the points show fewer than two; answers `{text}`, "red". Not proved when two colours fit.
- `least-network` (graph): the least length of lines that joins every point; every line has a whole number as its label; members and givens none; answers `{number}`. See that only one net is the least, or say in the solution that there are two.
- `fewest-strokes` (graph): the fewest strokes that draw every line once; members and givens none; answers `{number}`. How often the pencil is lifted is one fewer, and the solver does not answer that.
- `which-one-stroke` (graph): which picture option can, or with `can` false cannot, be drawn in one stroke; member `can`; the scene is the example and is itself the other way; answers `{letter}`. Refused: a figure in two pieces, two options alike.
- `shortest-cover` (graph): the length of the shortest walk that goes along every line at least once and ends where it began. Members: `ends`, "same" when left out, or "any" when it may start and end where it likes; `from`, a point, only with "any", so a round from a house names it in the words alone. Givens none; reads every point and line, a line's length its label, or 1 when none has one; answers `{number}`: all lines and the least that joins the odd points in twos. Refused: arrows, a highlight, a net in two pieces, more than 10 odd points, labels on some lines only. The town of number 5: 24; with "any", 22; with "any" from A, 23.
- `fewest-watchers` (graph): the fewest points so that every line ends at one of them, as lamps that light the streets at their crossing; members and givens none; answers `{number}`. The town of number 5: 7.
- `shortest-length` (map): the shortest walk from `from` to `to` by `via`, one to three places in any order, back home when `to` is `from`; answers `{number}`.
- `least-total` (streets): the least sum of the ways from the places `of`, two to four, to one crossing; answers `{number}`. In 5 by 4 crossings with places at [0, 0], [4, 1], [1, 3] and [3, 3]: 11.

## Not allowed
- how many ways or colourings there are (enumeration); each plays each (tournaments); a move that changes a position (alternation);
- grade 3's: a meeting place for three; grade 4's: how many odd points, where a stroke starts and ends, a shortest way with one stop, a figure with fewer than 6 points as a whole task on one stroke;
- a yes or a no as the question's answer; "never" as an option;
- can-close above difficulty 2, least-network below 2, fewest-strokes below 3, shortest-cover below 4;
- a drawn net with the question how many lines it has; a figure in two pieces; more than 14 points or 24 lines;
- the bridges of an old town, or the envelope with a roof, as a whole task: every book has them;
- the words graph, degree, edge, tree, proof and colouring as a method: "the lines at a dot", "colour the map";
- somebody who has no friends or knows nobody; a real country, town or river.
