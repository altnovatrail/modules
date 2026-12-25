---
id: patterns
title: Rows that grow
prerequisites: []
kinds: [line, growth, bars]
picture: 65
solver: [pattern, growth, bars]
questions: [at-place, place-of-number, first-past, row-sum, member-from-sum, bar, count, stage-of, most]
read_off: []
answer: number
limits: {"asks:first-past": {most: 0, until: 1}, "asks:row-sum": {most: 0, until: 1}, "asks:member-from-sum": {most: 0, until: 1}, "asks:bar": {most: 0, until: 1}, "asks:place-of-number": {most: 0, until: 2}, "asks:stage-of": {most: 0, until: 2}, "asks:most": {most: 0, until: 3}}
told:
  - {says: "take turns|taking turns|two rows in one", until: 2}
---

## Idea
A row of numbers grows by a rule, and the child who finds the rule can say things about the row that nobody has written down. Grade 3 found a far member of a row whose step stays or itself grows by the same amount, and went back from a number to its place; this grade leaves that behind and goes four steps on.
The first is a row that multiplies. In 3, 6, 12, 24 the step is never the same, but each number is twice the one before, so the row runs away fast: the tenth is 1536, and the first above 1000 comes at place 10. A row that starts at 3 and adds 10 each time needs 101 places for that.
The second is two rows in one. In 2, 30, 5, 27, 8, 24 the numbers jump up and down, until the odd places are read alone, 2, 5, 8, and the even ones alone, 30, 27, 24. Place 9 is then the fifth of the first row, 14.
The third is the sum of a whole row by pairs from its ends. In 1 + 2 + … + 10 the first and the last make 11, and so do the second and the last but one: 5 pairs of 11 are 55. With an odd count one number stays alone in the middle: 3 + 5 + 7 + 9 + 11 is two pairs of 14 and the 7.
The fourth turns that round. The middle number is the sum shared by how many there are, 35 ÷ 5 = 7, and every other number is so many steps from it.
A figure can hide each of these: a staircase of 20 columns is the sum 1 + 2 + … + 20. No topic of grade 3 is absorbed here. A row that REPEATS a part is remainders', two kinds that take turns and what can never be are alternation's, and a chain of steps undone is working-backwards'.

## The learner can
- see that a row multiplies when its steps grow as fast as its numbers, and go on by doubling or trebling;
- find the first number of such a row above a bound, and say its place or the number itself;
- split a jumping row into two rows that take turns, and find which place of its own row a far place is;
- add up a row with a steady step by pairs from its ends, and see to the middle number where the count is odd;
- find the middle number of a row from its sum, and any other number from the middle one;
- read a growing figure as a sum of its rows or columns, and count a far stage by pairs;
- find the largest stage that so many pieces build, by a near stage and a few steps on or back.

## Harder
- a doubling row told as "twice", place 6 to 8 (difficulty 1) → a rule found from four cards, twice or three times (2) → the first number above a bound, its place or itself (2 and 3) → the first day on which the sum of all the days passes a bound (4 and 5)
- two rows in one, both growing, place 9 to 12 (2) → one grows and one shrinks, place 14 to 30 (3) → steps told as "5 on, then 2 back", again and again, place 40 to 100 (4)
- the sum of an even count of numbers, 6 to 10 (2) → of 20, 40 or 60 (3) → an odd count with a middle number (3 and 4) → the sum from one place to another, or of the even numbers only (4)
- five or fewer numbers in a row from their sum, the step told (2) → seven or nine numbers (3) → the step not told, but one more number of the row (4)
- a far stage of a staircase by pairs (3) → of a figure made of such stairs (4) → the last stage so many pieces build (4 and 5)
- a row whose step grows and a number told: at which place it stands (3)
- the pool, about: 7 tasks of multiplying rows, 5 of two rows in one, 6 of sums, 3 of a number from the sum, 5 of figures and growing steps, the reference tasks among them.
- stories, each with numbers of its own: lilies on a pond, a paper folded in half, a call passed on to more and more children, savings in a jar, seats in a round hall, logs laid in a heap, steps of a training plan, two lifts, a snail that climbs and slides back, a tower of cans, pages read each day.

## Examples
1. **Difficulty 1.** "Look at the cards. Each number in the row is twice the number before it. The row goes on in the same way. What is the eighth number?"
   Picture: `line`, style `row`, number cards 5, 10, 20, 40. Solution picture: the same row with cards 5, 10, 20, 40, 80, 160, 320, 640.
   Answer: 640 (40 is the fourth; 80, 160, 320, 640 are the next four). Options: 80, 120, 320, 640, 1280.
   Trap: 320 (off-by-one: stops at the seventh number); 1280 (off-by-one: goes on to the ninth); 120 (wrong-rule: adds 20 each time after 40, as from 20 to 40); 80 (doubled-the-place: doubles the fourth number for the eighth place).
   Given: `{"ask": "at-place"}` (pattern), givens `{"place": 8, "times": 2}`; number options.
2. **Difficulty 2.** "Five shelves hold 190 books altogether. Each lower shelf holds 6 books more than the one just above it. How many books are on the bottom shelf?"
   No picture. Hidden scene: `bars`, five bars A to E from the top shelf down, the first a part with no number, the others the same part and 6, 12, 18 and 24 more, a line where the first parts end, the total 190. Solution picture: the same bars.
   Answer: 50 (the middle shelf holds 190 ÷ 5 = 38; two shelves lower are 2 × 6 more). Options: 38, 44, 50, 56, 62.
   Trap: 38 (stopped-early: gives the middle shelf); 44 (off-by-one: goes one shelf down from the middle, not two); 56 (off-by-one: goes three down); 62 (wrong-rule: adds all four steps to the equal share, as if it were the top shelf).
   Given: `{"ask": "bar", "of": "E"}` (bars), no givens; number options.
3. **Difficulty 3.** "Yuki writes the numbers on the cards by a secret rule. She goes on in the same way. What number does she write at place 15?"
   Picture: `line`, style `row`, number cards 3, 50, 7, 46, 11, 42. Solution picture: `line`, style `row`, cards 3, 7, 11, 15, 19, 23, 27, 31.
   Answer: 31 (the odd places hold 3, 7, 11 …; place 15 is the eighth of them, 3 + 7 × 4). Options: 22, 27, 31, 59, 78.
   Trap: 27 (off-by-one: gives place 13, one short in the right row); 22 (off-by-one: gives place 16, from the row that shrinks); 59 (two-rows-as-one: counts all 15 places in one row, 3 + 14 × 4); 78 (wrong-rule: adds 4 to the last card nine times).
   Given: `{"ask": "at-place", "turns": 2}` (pattern), givens `{"place": 15}`; number options.
4. **Difficulty 4.** "The big triangles of matches grow in the same way each time. How many matches does stage 20 need?"
   Picture: `growth`, rule `stick-big-triangles`, stages 1, 2 and 3 (3, 9 and 18 matches), `ask` 20. Solution picture: the same rule, stages 3 and 4.
   Answer: 630 (row 20 has 20 small triangles; 1 + 2 + … + 20 is 10 pairs of 21, which is 210, and each has 3 matches). Options: 171, 210, 330, 570, 630.
   Trap: 210 (stopped-early: counts the small triangles, not their matches); 330 (doubled-the-place: doubles the 165 of stage 10); 570 (off-by-one: adds only 19 rows); 171 (wrong-rule: adds 9 matches for each stage after the third, as from 9 to 18).
   Given: `{"ask": "count", "stage": 20}` (growth), no givens; number options.
5. **Difficulty 5.** "The staircases grow in the same way each time. Idris has 800 tiles and builds one staircase, as large as he can. Which stage does he build?"
   Picture: `growth`, rule `tile-stairs`, colour orange, stages 1, 2, 3 and 4 (1, 3, 6 and 10 tiles), no `ask`. Solution picture: the same rule, stages 4 and 5.
   Answer: 39 (stage 40 is 20 pairs of 41, 820 tiles, too many; without its last column of 40 it is stage 39, 780 tiles). Options: 20, 28, 38, 39, 40.
   Trap: 40 (off-by-one: takes the stage that needs 20 tiles too many); 38 (off-by-one: steps back once too often); 20 (answered-other-question: gives the tiles that are left over); 28 (wrong-rule: takes each staircase for a full square, and 28 rows of 28 are 784).
   Given: `{"ask": "most", "count": 800}` (growth), no givens; number options.

## Mistakes
- wrong-rule: goes on with one same step where the row multiplies, takes the step from the wrong two numbers, or takes a staircase for a full square.
- doubled-the-place: takes twice the number for twice the place, though the row does not grow like that.
- off-by-one: stops one place too early or too late, adds the step once too often, or gives the number just before the bound.
- answered-other-question: gives the number where its place is asked, the place for the number, or what is left over for the stage.
- stopped-early: gives the middle number, one day's number or half of the work where the whole or another number is asked.
- two-rows-as-one: goes on from the number just before, though two rows take turns, or counts every place in one of them.
- middle-unpaired: gives the middle number of a row a partner it does not have, or leaves it out of the sum.

## Ways
- look-for-pattern: writes between the numbers what changes, and asks: the same step, a growing step, so many times, or two rows? The goal for a far number.
- pair-the-ends: adds the first and the last, the second and the last but one, and counts the pairs. The goal for the sum of a row.
- make-a-table: writes the place above and the number below, or the sum so far. The goal for the first number above a bound.
- count-in-steps: goes from the middle number, or from a near stage, by the step. Good for the end of a row.
- draw: draws the rows of a figure as a staircase, or shelves as bars. Good for seeing what is added up.

## How to explain
Write what happens between two neighbours. Is it the same each time? Then it is a row with a step. Does it get larger as fast as the numbers do? Then ask how many times as large the next number is. Do the numbers jump up and down? Cover every other card and look again. To add up a long row, do not start from the left. Take the first number and the last one, then the next from each end. Why do both pairs give the same? Count the pairs, and look whether somebody in the middle has no partner. If you know the sum already, share it equally: that gives you the number in the middle.

## Pictures
- `line`, style `row`: number cards, whole numbers to 10 000. Four cards for a row that multiplies, or two or three where the statement says how many times, or one and an empty place, `{"empty": true}`, a dashed ring; six cards for two rows in one, seven or eight where one of them multiplies. A row holds at most 12 cards, and at most 8 once a card has four digits; more than 8 are small on a phone. No `labels`, `gaps` or `jumps`: the solver reads the cards alone.
- `growth`: a `rule`, two to four `stages` from 1 to 8 side by side, and `ask` for the stage in question. The picture writes "Stage 1" under each figure, so the statement says "stage". Figures that are sums: `tile-stairs` and `dot-triangles` add 1, 2, 3 …; `tile-pyramids` adds 1, 3, 5 …; `tile-rectangles` and `dot-rectangles` add 2, 4, 6 …; `stick-big-triangles` is three times the staircase, `dot-hexagons` six times the staircase of the stage before and one more. For a phone three stages, or four of stairs.
- `bars`: at most five bars, for five numbers or fewer known by their sum. It is a hidden scene and a solution's picture, never a statement's: it would show the steps already laid side by side.
- Never drawn: the step between two cards, a mark that parts the two rows, a pair joined by an arc, the stage asked or the ones beside it.
- About nine of the 26 tasks have no picture: the statement tells the first number and the rule. Their hidden scene is the row of cards, or the bars; `member-from-sum` has none.
- Read-off: none. The words of a picture name the drawn numbers and each drawn stage's count, never the rule.
- The solution's picture shows one of the two rows alone, the row up to the bound, or the bars.

## Questions
- `at-place` (pattern): the number at a far place of a row of cards; question `{"ask": "at-place"}`; givens `{"place": 15}`, up to 10 000 and past what the row draws; reads every card; answer {number}. A step that stays needs three cards, a growing step four. In every question of a row a number above 10 000 or below 0 has no answer.
- `times` (pattern), a given of `at-place`, `place-of-number`, `first-past` and `row-sum`: each number is so many times the one before. The rule is found without it from four cards side by side or more, each the same whole number of times, 2 to 10, the one before it; three such cards tell nothing. Where the statement tells it, `"times": 2`, a whole number from 2 to 10, one card is enough, with an empty place beside it, for a row holds two things at least; `place-of-number` takes no empty place and needs two cards. Refused when a card does not fit `times`, and for a card of 0. Examples: 5, 10, 20, 40, place 8, gives 640; 4 and an empty place with `{"place": 6, "times": 3}` give 972.
- `turns` (pattern), a member of the question in `at-place` and `row-sum`: two rows in one, `"turns": 2`, the only value. The odd places are one row, the even places another, each told by its own cards: three for a step that stays, four for a growing step or a row that multiplies. So six cards at least; with one of the latter seven where it has the odd places, else eight. Refused when one rule tells the whole row, when the cards of one of the two tell no rule or are all the same, and beside `times`. Example: cards 3, 50, 7, 46, 11, 42, place 15, gives 31; place 14 gives 26, and at place 30 the row that shrinks is below 0.
- `first-past` (pattern): the first member of a growing row above a bound; question `{"ask": "first-past", "tell": "place"}`, or `"tell": "number"` for the member itself; `tell` always stands. With `"of": "sum"` the sum of all members up to a place is held against the bound, and `"tell": "number"` gives that sum. Givens `{"past": 1000}`, a whole number from 1 to 10 000, and `times` where told; reads every card; answer {number}. "Above" is more than the bound; no answer, with either `tell`, where that number or sum is above 10 000. Refused when a card, or with `of` the sum of the cards, is above the bound already, for a row that shrinks or repeats a part, and for a "?". Examples: 3, 6, 12, 24 past 1000 gives place 10, number 1536; 3, 9, 27, 81 past 1000 with `of` gives place 6, sum 1092.
- `row-sum` (pattern): the sum of the members from the first to place `upto`, or from place `from`; question `{"ask": "row-sum"}`; givens `{"upto": 20}` and, if asked, `"from": 11`, whole numbers to 1000, `from` below `upto`, and `times` where told; reads every card, by the rules of `at-place`; answer {number}. Refused when the row shows every member that is added, and for a "?". Examples: cards 4, 7, 10, upto 20, gives 650, 10 pairs of 65; cards 2, 4, 6, upto 9, gives 90.
- `member-from-sum` (pattern): a member of a row with a step that stays, from the sum of all; question `{"ask": "member-from-sum"}`; it refuses a scene; givens `{"count": 9, "sum": 333, "step": 4, "place": 9}`, `count` 3 to 100, `sum` to 10 000, `place` from 1 to `count`, and either `step`, a whole number from 1, or `"known": {"place": 3, "number": 25}`, with which the row may shrink; answer {number}. No answer where a member is no whole number or below 0, or where all are the same; refused with both or neither of `step` and `known`, when the known place is the one asked, and when it is the middle of an odd count. Examples: the first givens give 53, 333 ÷ 9 = 37 and four steps more; `{"count": 7, "sum": 238, "known": {"place": 2, "number": 20}, "place": 7}` gives 55.
- `bar` (bars): for five numbers or fewer, what one of them is, from the sum and the step; question `{"ask": "bar", "of": "E"}`; no givens; reads every part, the line and the total; answer {number}. Each bar is a part with no number and a part with what it has more; the scene's `facts` hold the values.
- `place-of-number` (pattern): at which place a number stands; question `{"ask": "place-of-number"}`; givens `{"number": 192}`; reads every card; answer {number}. Asked here of a growing step or of a row that multiplies, never of a step that stays.
- `count` (growth): how many a far stage holds; question `{"ask": "count", "stage": 20}`; reads `rule` and `ask`, which must be the stage asked; answer {number}.
- `stage-of` and `most` (growth): the stage that holds exactly so many, or the last one so many build; question `{"ask": "most", "count": 800}`; reads `rule`; answer {number}; both refuse a scene with `ask`. The statement of `most` says that one figure is built, not all of them.
- The solver sums and multiplies without words: that a row has to be added in pairs, or that every pair must be a sum the grade can do, the writer watches.

## Not allowed
- a row that only repeats a part: that is remainders'; two colours or sides in turn: that is alternation's; a chain of operations undone: working-backwards';
- a far place of a row whose step stays, or a near place of one whose step grows, and nothing more: that is grade 3's;
- a sum by pairs where neither the count of pairs nor the sum of a pair is one digit or whole tens: 20, 40 or 60 numbers, or up to 19, not 30 with pairs of 31; a sum to be shared by eleven or more, but for whole tens;
- a row that multiplies by more than 5, a row told by three cards that multiplies with no word of it, or two rows in one with fewer than three cards of each;
- a bound that a number of the row meets exactly, where "more than" could be misread;
- the grains on a board of squares, the pond half covered by lilies and the sum from 1 to 100, which are known everywhere;
- the first number above a bound, a sum or a number from a sum at difficulty 1; the place of a number, or the stage of a count, below 3; the last stage that can be built below difficulty 4;
- a number, an option or a count above 10 000, or a half as an answer;
- the rule in letters, a formula, "the nth", or the words "add the first and the last" in the statement.
