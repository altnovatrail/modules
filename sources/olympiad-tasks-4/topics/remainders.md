---
id: remainders
title: Remainders and cycles
prerequisites: [patterns, calendar]
kinds: [timeline, tiles, round, choices, venn, column]
picture: 50
solver: [enumerate, timeline, pattern, round]
questions: [only-number, smallest-number, largest-number, how-many-numbers, next-together, count-together, at-place, jumps-until, last-digit]
read_off: []
answer: both
limits: {"asks:count-together": {most: 0, until: 1}, "asks:how-many-numbers": {most: 0, until: 1}, "asks:jumps-until": {most: 0, until: 3}, "asks:last-digit": {most: 0, until: 2}}
---

## Idea
One leftover tells little: 1 left over in fours fits 5, 9, 13, 17 and on without end. Two leftovers tell
much more. 1 left in fours and 2 left in fives: write the numbers of the second rule, 7, 12, 17, 22, and
test each for the first; 17 is the first that fits both, and the next comes only 20 later, at 37. That is
the olympiad step: two rules, two lists, and the first number that stands in both. The same step says
when two boats leave together again. Every 4 minutes and every 6, they meet at 12, not at 24, for 12 is
the first time in both lists; and if one boat starts later, its times are a list with a leftover. A trick
makes some lists short: 3 left in fours, 5 in sixes and 8 in nines all want just one more, so with one
more nothing is left over: 36, and the number is 35. Two cycles can also run along one row. Colours that
come again after three tiles and dots that come again after four are looked at one by one, each by what
is left over in its own part, however far the place; nothing left over means the last of the part. The
last digits of 7, 7 × 7, 7 × 7 × 7 run 7, 9, 3, 1 and begin again, so fifty sevens end like two of them,
in 9. Grade 3 has one part that repeats, the place or the count in it, and a jumper followed pad by pad until it is
home; here two rules always meet: a colour and a mark, two timetables, whole jumps and whole rounds.
Weeks and dates are calendar's, times of day on a clock are clocks', and a number that leaves nothing
over in a story of equal rows is divisibility's.

## The learner can
- say what is left over in threes to tens for a number, and list the numbers that leave so many;
- find the one number in a range by two leftovers, and the smallest or the largest by two or three;
- see that every leftover is one or two short of a full row, and add what is missing;
- say when two or three things that begin together next come together, and how often they do in a time;
- do the same where they do not begin at the same time;
- take a tile or a flag apart into its colour and its mark, and find each at a far place;
- find after how many jumps round a large ring the jumper first stands on a certain pad, by the list of whole
  rounds and the list of whole jumps, when the jump and the ring share a part;
- find how the last digits of a long product repeat, and use what is left over.

## Harder
- one leftover in a short range (1) → two leftovers in a range (2) → the smallest or the largest number
  up to 1000 for two (3) → for three, or how many fit (4) → three leftovers, each two short of a full row
  (5)
- two boats that start together (1) → three boats (2 and 3) → how often in two hours, the start counted
  (3) → one starts later (4)
- every so many days, told in words, two friends (2) → three friends (3)
- tiles with parts of two and three, a place up to 100 (1 and 2) → three and four, a place in the hundreds
  (3) → a place in the thousands, nothing left over in one of them or in both (4)
- a certain pad for the first time on a ring of 14 places or more, the jump and the ring both even (4)
- the last digit of a product of 2s, 3s, 7s or 8s, up to 50 of them (3) → up to 1000 (4)
- stories: boats at a pier, cable cars, buses, friends at a pool, shells and marbles in rows, eggs in
  boxes, books on shelves, flags with a colour and a star, a drum and a bell, beads, a toy train on a
  ring of stations, lights of two buoys, a watering can and a feeding bowl

## Examples
1. **Difficulty 1.** "The ferry and the canoe leave the pier together at 0 minutes. Each goes on leaving as the
   picture shows. After how many minutes do they next leave together?"
   Picture: timeline — unit min, 0 to 10, step 2, rows "Ferry", first 0, every 4, and "Canoe", first 0, every
   6. Solution picture: the same line to 14.
   Answer: 12 (the ferry leaves at 4, 8, 12, the canoe at 6, 12). Options: 8, 10, 12, 18, 24.
   Trap: 8 (half-checked: only the ferry leaves then); 10 (wrong-rule: adds the two steps, 4 + 6); 18
   (half-checked: only the canoe leaves then); 24 (product-not-least: multiplies, 4 × 6, and misses a meeting).
   Given: `{"ask": "next-together", "after": 0}` (timeline), no givens; number options.
2. **Difficulty 2.** "Sami has more than 20 shells and fewer than 50. When he lays them in rows of 5, 3 shells
   are left over. When he lays them in rows of 6, 2 shells are left over. How many shells has he?"
   No picture. No scene: the givens hold the clues. Solution picture: venn — "by 5, 3 left" with 23, 28, 33, 43
   and 48, "by 6, 2 left" with 26, 32 and 44, and 38 in both.
   Answer: 38 (in fives and 3 more: 23, 28, 33, 38; of these only 38 is 6 sixes and 2). Options: 26, 28, 30,
   35, 38.
   Trap: 26 (half-checked: right in sixes, and leaves 1 in fives); 28 (half-checked: right in fives, and leaves
   4 in sixes); 30 (stopped-early: finds the number that leaves nothing); 35 (wrong-rule: adds both leftovers
   to 30).
   Given: `{"ask": "only-number"}` (enumerate), givens `{"from": 21, "to": 49, "keep": [{"leaves": {"by": 5,
   "left": 3}}, {"leaves": {"by": 6, "left": 2}}]}`; number options.
3. **Difficulty 3.** "Imani lays a long row of tiles. The colours come again and again in one order. The dots
   come again and again in an order of their own. Which tile is at place 100?"
   Picture: tiles — shape square, a row, apart, seven tiles: fills red, blue, yellow again and again, dots 1,
   2, 3, 4 again and again. Solution picture: tiles 97 to 100 with their numbers as labels.
   Answer: the red tile with 4 dots (99 tiles are whole parts of three colours, 1 is left over, so the first
   colour; 100 is 25 fours, nothing left over, so the last count of dots). Options: red with 1 dot, red with 3
   dots, red with 4 dots, blue with 4 dots, yellow with 4 dots.
   Trap: red with 1 dot (no-rest-is-first: nothing is left over in fours, and it takes the first count of
   dots); red with 3 dots (half-checked: has the colour right and stops one short in the dots); blue with 4
   dots (off-by-one: goes one colour too far); yellow with 4 dots (quotient-for-rest: goes on by the 33 whole
   parts, not by the 1 tile left over).
   Given: `{"ask": "at-place"}` (pattern), givens `{"place": 100}`; options are pictures, a tile each.
4. **Difficulty 4.** "The picture shows when a ferry and a canoe leave the pier. They go on in the same way all
   day. After how many minutes do they leave together for the first time?"
   Picture: timeline — unit min, 0 to 24, step 2, rows "Ferry", first 6, every 10, and "Canoe", first 8, every
   16. Solution picture: the same line to 56.
   Answer: 56 (the canoe leaves at 8, 24, 40, 56; the ferry only at times that end in 6). Options: 40, 46, 56,
   80, 160.
   Trap: 40 (half-checked: only the canoe leaves then); 46 (half-checked: only the ferry leaves then); 80
   (wrong-rule: lets both start at 0, where 10 and 16 first meet at 80); 160 (product-not-least: multiplies, 10
   × 16).
   Given: `{"ask": "next-together", "after": 0}` (timeline), no givens; number options.
5. **Difficulty 5.** "Noa puts her stickers into an album. With 5 on a page, 3 are left over. With 6 on a page,
   4 are left over. With 8 on a page, 6 are left over. What is the smallest number of stickers she can have?"
   No picture. No scene: the givens hold the clues. Solution picture: column — 120 take away 2 is 118.
   Answer: 118 (with two stickers more nothing is left over on any of the pages; 40, 80 and 120 are full pages
   of 5 and of 8, and only 120 is of 6 too). Options: 58, 78, 118, 120, 238.
   Trap: 58 (half-checked: right in fives and sixes, and leaves 2 in eights); 78 (half-checked: right in fives
   and eights, and leaves none in sixes); 120 (stopped-early: finds the number that leaves nothing and does not
   take the 2 off); 238 (product-not-least: multiplies 5 × 6 × 8 and takes 2 off).
   Given: `{"ask": "smallest-number"}` (enumerate), givens `{"from": 1, "to": 1000, "keep": [{"leaves": {"by":
   5, "left": 3}}, {"leaves": {"by": 6, "left": 4}}, {"leaves": {"by": 8, "left": 6}}]}`; number options.

## Mistakes
- half-checked: makes one leftover or one timetable right and not the other.
- product-not-least: multiplies the two steps, 4 × 6 for the next meeting, though they meet sooner.
- stopped-early: gives the number that leaves nothing over and does not go on to the leftover, or gives the places passed for the jumps.
- wrong-rule: adds the two steps or the two leftovers, or lets a late starter begin at 0.
- quotient-for-rest: goes on by how many whole parts there are, not by what is left over.
- no-rest-is-first: gives the first of the part where nothing is left over, not the last.
- off-by-one: counts the start as a jump, leaves out the first meeting, or lands one place too far.
- ring-as-line: stops at the last place of a ring, or does not go on past the first.

## Ways
- two-lists: writes the numbers of the first rule and, under them, those of the second, until one stands in both. The goal of the topic.
- whole-parts-off: takes off the whole parts of the colour, then of the mark, each on its own, and goes on by what is left over. The goal for far places and for last digits.
- look-for-pattern: sees that every leftover wants the same to be full, or that the last digits come again. The goal for leftovers that are all as short, and for long products.
- count-in-steps: counts on by the larger step and tests each number for the other rule. Good for a range.
- draw: draws the ring or the line of time and marks what each one reaches. Good for jumps and for a late start.

## How to explain
One rule gives you a whole list of numbers. Write the first few, always the same step apart. Now write
the list of the other rule under it. The first number that stands in both lists is the one you want. You
need only one list if you test each number for the other rule, and the list with the larger step is
shorter. Look at the leftovers before you start. Do they all want one more to be full? Then add one, and
nothing is left over. For a far tile, ask twice: where is it in the colours, and where is it in the
dots? Nothing left over means the last one, not the first.

## Pictures
- timeline, style bars, unit min: two or three rows of departures, `first` and `every`, each with a
  `thing` or without one. The line ends before the first meeting after the start, so that no two marks
  stand over one another there: it is then no read-off. Every departure lies on a mark; on a phone thirteen
  marks are the most, a `step` of 2, 5 or 10. A row's label is 12 characters at most and never a colour, for
  the picture gives the rows colours of its own. The words say "leaves", so what comes and goes is a boat, a
  bus, a cable car.
- tiles, a row of square tiles, `apart`, with a fill and dots, or a fill and a quarter circle in a corner,
  the part `corner` (`quarter` is a square quarter), that turns: each mark repeats a part of two to four, shown whole once and then again but for its last
  place, so five tiles for parts of two and three, seven for three and four. A row holds eight tiles at
  most, so no part is longer than four. Two marks and no third: the fill and the colour of the quarter
  circle are read as one, and so are the fill and a `thing`.
- choices: the five options of a row of tiles, one tile each.
- round: a ring of 14 to 24 places drawn whole, `numbers` true, with `start`, `way` and the first jump alone,
  `jumps` with `count` 1 and a `step` of at most half the ring; `showWay` true keeps the arrow of the way
  beside it. A longer jump the statement tells, with `way` drawn and no `jumps`.
- Thirteen of the 26 tasks show a picture: about seven timelines, five rows of tiles, one ring.
- venn and column are for the solution alone.
- Not drawn: the meeting, a second jump, a number under a tile, the part marked off.
- The solution's picture is the line of time up to the meeting, two circles with a list in each, the
  last tiles with their numbers, or the ring with the jumps of its first round, six at most and no `showWay`:
  jumps that go round more than once are refused, and so is an arrow with no room between them.
  A tile's label has 4 characters at most, so the last tiles bear their numbers in the thousands too.
- No read-off question. The picture's words name the first departure and the step, the tiles one by one,
  or the ring and its first jump, never the meeting or the length of a part.

## Questions
- The clue `leaves` (enumerate): `{"leaves": {"by": b, "left": r}}`, b from 2 to 100, r from 0 to b − 1: the number, shared equally by b, leaves r over; refused where r is not below b. One to five of them stand in `keep`, in `how-many-numbers` one to three.
- The givens `from` and `to` (enumerate, in `only-number`, `smallest-number`, `largest-number`, `how-many-numbers`): whole numbers 1 to 10 000, `to` above `from`, both counted, in the place of `places`: the numbers tried are those of the range; a clue every one of them keeps is refused, and so are two that keep the same. "More than 20 and fewer than 50" is from 21 to 49.
- `only-number` (enumerate): the one number that keeps every clue of `keep`; givens `keep`, one to five, with a range or `places`; reads no scene; the answer {number}; not proved where two or more keep them, so the range must hold one alone.
- `smallest-number`, `largest-number` (enumerate): the smallest or the largest such number, the same givens; up to 1000, 5 left in eights and 5 left in sixes, the largest is 989. A story of days, "every 4 days and every 6 days", asks `smallest-number` with `left` 0 from 1 on.
- `how-many-numbers` (enumerate): how many numbers of the range keep one to three clues; the answer {number}. From 1 to 100, 1 left in fours and 2 left in fives: 5.
- `next-together` (timeline): the first time after `after` when the rows of departures all leave at once; members `{"after": 0, "of"?: [two or more labels]}`; no givens; reads each row's `first` and `every`, and goes on past the line; the answer {number} of minutes; three rows and rows that start at different times are read; "never", a text, where they do not meet, which no task asks. The start itself is not after 0.
- `count-together` (timeline): how many times they all leave at once; members `{"from": 0, "until": 60}`, both counted; no givens; the answer {number}: every 4 and every 6 from 0 to 60 give 6, the start among them, and the statement says that the start counts.
- `at-place` (pattern): the tile at a far place; no members; givens `{"place": 100}`, up to 10 000, past the row; reads each tile's fill, dots and turn, each by a rule of its own; the answer {letter}, of options that are scenes of one tile; refused where two options draw the same tile, and with no answer where a part is not shown whole once and again but for its last place.
- `jumps-until` (round): after how many jumps the jumper first stands at `at`; member `{"at": 1}`, a number of the ring; no givens where the picture draws the way and the first jump, else `step`, and `way` where the ring draws none; the answer {number}, for the start itself the jumps until it is home; no answer where it never comes there. Twenty pads, jumps of 8 from pad 1, `at` 13: 4.
- `last-digit` (enumerate): the last digit of a product of equal numbers; no members; givens `{"factor": 2 to 9, "count": 2 to 10 000}`, so many times the factor; reads no scene and refuses one; the answer {number}, 0 to 9. `{"factor": 7, "count": 50}` gives 9. The row of the last digits is never drawn in the statement: it would show the child what is to be found.
- The solver takes the times as minutes from 0: the statement says that both go on in the same way.

## Not allowed
- weekdays, months and dates: that is calendar; clock times such as 9:30, or hours and minutes in one task: that is clocks; a row that grows: that is patterns;
- equal rows with nothing left over, or tests of sharing by 3 and 9: that is divisibility; two kinds in turn alone: that is alternation;
- one part that repeats and nothing more, where a jumper stands after so many jumps, the jumps until
  the jumper is home, a ring of fewer than 14 places, or a jump that shares no part with the ring: grade 3 has them;
- how often they meet, or how many numbers fit, at difficulty 1; the jumps to a pad below 4, or the last
  digit of a product below 3;
- a leftover that another one already tells, as 2 in fours beside 6 in eights;
- a remainder in signs, "17 ÷ 5 = 3 r 2"; the word remainder at difficulty 1 and 2: say "left over";
- a line of time that shows the meeting, or a label with a colour's name;
- leftovers no number has, as an odd one in fours beside an even one in sixes;
- a step above 60, a leftover rule above twelves, or lists of more than twelve numbers to write;
- three rows whose first meeting comes later than 240 minutes, a place past 5000, a ring of more than 24 places;
- a part longer than four, or a third mark on a tile;
- a multiplication by a number of two digits: the last digit alone is multiplied on;
- counting out, where each third one leaves the ring: grade 2 has it;
- lights that flash fast, an alarm, or medicine at set times.
