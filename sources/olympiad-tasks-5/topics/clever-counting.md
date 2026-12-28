---
id: clever-counting
title: Clever counting
prerequisites: [patterns]
kinds: [line, growth, rects]
picture: 20
solver: [pattern, growth, rects]
questions: [signed-sum, long-value, row-sum, total, value]
read_off: []
answer: number
limits: {"asks:value": {most: 0, from: 4}, "asks:total": {most: 0, until: 1}}
---

## Idea
A long sum or product is asked for its value, and the way it is written is not the way to count it. The child may put its parts together afresh, as long as each part keeps its sign, and looks first for what makes a round number, for what is the same in every part, and for what cancels.
In 20 − 18 + 16 − 14 + 12 − 10 every plus and the minus after it leave 2, so three pairs are 6. In 13 × 48 + 13 × 52 the 13 is taken 48 times and 52 times, so 100 times: 1300. In 25 × 17 × 4 the 25 and the 4 make 100, so 1700. In (7 + 9 + 11) − (6 + 8 + 10) nobody needs the two sums: each number is 1 more than its partner, so 3.
In 2, 48, 4, 46, 6, 44 no step helps, but each two neighbours make 50. And a row with a steady step is added by pairs from its two ends; where the count is odd, one number in the middle has no partner and counts once.
The olympiad step is to look before counting, and then to count the PAIRS or groups with care: how many there are, and whether something stays alone at the end.
Grade 4 added a steady row whose count was told, and that much is left to it; here the child finds the count from the first and the last number, and the signs change. Nothing is absorbed. Which number stands at a place, how the steps grow and a far figure are patterns'; the last digit of a long product is squares-and-powers'; the mean of numbers is averages'; what lies inside a rectangle is area's.

## The learner can
- read a long sum with a gap of dots and say by what rule its numbers and its signs go on;
- group the numbers of a sum in twos or fours that all have the same value, each with its own sign;
- count the numbers of a row from its first, its last and its step, and then the pairs;
- see to the number that is left alone in the middle or at the end;
- take a common factor out of two or three products, also where a lone number is one times it;
- find 2 × 5, 4 × 25 or 8 × 125 in a product, also hidden in a factor, 24 as 6 × 4;
- compare two long sums partner by partner and add only the differences;
- make a number round and put the change right: 297 as 300 less 3.

## Harder
- one factor in two products that make a round number, told as a story (difficulty 1) → in signs, three products or a lone number that is one times the factor (2 and 3) → the common factor hidden, 36 × 25 + 18 × 50 (4)
- numbers near a hundred, 198 + 297 + 396 (1) → 25, 4 and 125, 8 apart in a product (1 and 2) → hidden in a factor, 25 × 48 (3)
- signs in turn, + and −, an even count (2) → an odd count, the last number alone (3) → signs + + − − (4) → with two or three numbers left over at the end (5)
- a row with a steady step, the first and the last number told: an even count (2 and 3) → an odd count (3 and 4)
- neighbours that make the same, two rows in turn, up to an even place (3) → up to an odd one (4)
- frames of dots from stage 1 to a far one together (2 and 3)
- the difference of two long sums, partner by partner (3 and 4) → with one number more in one of them (5)
- the pool and the reference tasks, about: 6 sums with signs, 5 common factors, 4 products or numbers near a hundred, 4 rows by pairs, 3 rows of cards in turn, 2 of frames, 2 differences of two sums.
- most tasks are a bare sum with a short question. The stories, each with numbers of its own: seats left and right of a path, packets of two sorts at the same price, a lift that goes up and down by turns, a game that gives and takes points, steps forward and back, two teams that collect shells day by day, rings of lamps.

## Examples
1. **Difficulty 1.** "A hall has 28 rows of seats. In every row, 37 seats stand on the left of the path and 63 on the right. How many seats does the hall have?"
   No picture. Hidden scene: `rects`, frame [3, 2], parts at [0, 0, 1, 2] and [1, 0, 2, 2], lengths marked 37 and 63 below and 28 on the left, the whole's area "?". Solution picture: the same, with 2800 for the "?".
   Answer: 2800 (each row has 37 + 63 = 100 seats, 28 × 100). Options: 280, 1036, 1764, 2331, 2800.
   Trap: 1036 (stopped-early: counts the left side only); 1764 (stopped-early: counts the right side only); 2331 (wrong-operation: multiplies 37 by 63); 280 (lost-zero: 28 × 100 with one zero lost).
   Given: `{"ask": "value"}` (rects), no givens; number options.
2. **Difficulty 2.** "The signs + and − take turns: 60 − 57 + 54 − 51 + … + 6 − 3. What is the value of this row?"
   No picture. Hidden scene: `line`, style `row`, number cards 60, 57, 54, 51, 48, 45. Solution picture: the same row.
   Answer: 30 (3 × 20 down to 3 × 1 are 20 numbers, 10 pairs, each worth 3). Options: 3, 27, 30, 33, 630.
   Trap: 3 (stopped-early: gives the value of one pair); 27 (off-by-one: counts nine pairs); 33 (off-by-one: counts eleven pairs); 630 (minus-as-plus: adds all the numbers).
   Given: `{"ask": "signed-sum", "signs": "+-"}` (pattern), givens `{"until": 3}`; number options.
3. **Difficulty 3.** "Look at the row of cards. It goes on in the same way. What is the sum of the first 30 numbers of the row?"
   Picture: `line`, style `row`, number cards 3, 97, 6, 94, 9, 91. Solution picture: the same row.
   Answer: 1500 (each two neighbours make 100, for one grows by 3 as the other shrinks by 3; 30 numbers are 15 pairs). Options: 100, 360, 1400, 1500, 1600.
   Trap: 100 (stopped-early: gives one pair); 360 (stopped-early: adds only 3 + 6 + … + 45); 1400 (off-by-one: counts fourteen pairs); 1600 (off-by-one: counts sixteen pairs).
   Given: `{"ask": "row-sum", "turns": 2}` (pattern), givens `{"upto": 30}`; number options.
4. **Difficulty 4.** "Each number is 7 more than the one before it: 11 + 18 + 25 + 32 + … + 95. What is the sum?"
   No picture. Hidden scene: `line`, style `row`, number cards 11, 18, 25, 32. Solution picture: `line`, style `row`, the cards 11, 18, 25, 32, 39, 46, 53, the first half and the number that stays alone.
   Answer: 689 (from 11 to 95 are 84, twelve steps, so 13 numbers; six pairs of 106 are 636, and 53 in the middle stays alone). Options: 594, 636, 689, 742, 1378.
   Trap: 636 (middle-unpaired: leaves the middle number out); 742 (middle-unpaired: gives it a partner, seven pairs); 594 (off-by-one: counts twelve numbers and stops at 88); 1378 (wrong-operation: multiplies 106 by the 13 numbers, not by the pairs).
   Given: `{"ask": "row-sum"}` (pattern), givens `{"until": 95}`; number options.
5. **Difficulty 5.** "Two pluses and two minuses take turns, and each number is 2 less than the one before it. 76 + 74 − 72 − 70 + 68 + … − 8 − 6 + 4 + 2. What is the value of this row?"
   No picture. Hidden scene: `line`, style `row`, number cards 76, 74, 72, 70, 68, 66, 64, 62. Solution picture: the cards 76, 74, 72, 70.
   Answer: 78 (the numbers from 2 to 76 by twos are 38; nine groups of four, each worth 8, are 72, and 4 + 2 stay over at the end, both with a plus). Options: 70, 72, 74, 78, 86.
   Trap: 72 (middle-unpaired: leaves out the two numbers with no group); 74 (minus-as-plus: takes the last 2 away, 72 + 4 − 2); 70 (off-by-one: counts eight groups); 86 (off-by-one: counts ten groups).
   Given: `{"ask": "signed-sum", "signs": "++--"}` (pattern), givens `{"until": 2}`; number options.

## Mistakes
- minus-as-plus: adds a number that stands after a minus, or takes the last one away though it has a plus.
- middle-unpaired: gives the number that stays alone, in the middle or at the end, a partner it does not have, or leaves it out.
- off-by-one: counts one number, one pair or one group too many or too few.
- stopped-early: gives one pair, one of the products or one of the two rows for the whole.
- wrong-operation: multiplies the two factors that should be added, or takes the pairs' sum as often as there are numbers.
- times-slip: takes the fact next to the right one, 7 × 8 as 49 or 63, or 4 × 25 as 125.
- lost-zero: loses or adds a zero when it multiplies by whole hundreds or tens.

## Ways
- regroup: puts the parts together so that they make a round number or all the same, each part with its sign. The goal for this topic.
- pair-the-ends: adds the first and the last, then the next from each end, and counts the pairs. The goal for a steady row.
- cross-out-the-same: strikes out what both sums hold, or sets partner under partner and keeps only the difference. The goal for two long sums.
- look-for-pattern: works out the first two or three groups and sees that their value stays. Good for a row of signs.
- try: does a short row of the same sort to the end, and checks the short way by it. Good against one group too many.

## How to explain
Before you count, look. Is there something that comes again and again? Two numbers that make a hundred, one factor in every product, a plus and a minus that nearly cancel? You may change the order, but a number takes its own sign with it wherever it goes. Put the first few together and see what each group is worth. Is it always the same? Then only one question is left: how many groups are there? Do not guess it. Find how many numbers the row has, share them into groups, and look at the end of the row: does somebody stay alone? Try your short way on a shorter row, where you can count everything.

## Pictures
- `line`, style `row`: number cards, each `{"card": "60"}`, whole numbers to 10 000; six cards for two rows in turn, four to six for a steady row. A row holds at most 12 cards, 8 when one has four digits, and more than 8 are small on a phone. No signs are drawn: a label on a gap is a small bracket with a length and reads as no sign, so a row with signs is always written in the statement, and its scene stays hidden.
- `growth`: three stages of `dot-frames`, or of `tile-borders` where the coloured border alone is counted, for the pieces of all the stages up to a far one; "stage" is written under each.
- `rects`: a rectangle cut into two or three beside one another, one side common, each length marked, the whole's area "?". A frame of [3, 2] squares keeps the lengths large on a phone; `facts` give a width for each of its columns and a height for each of its rows, which add up to the marks. It is a hidden scene and a solution's picture for a common factor; in the statement at most once, for tiles of a floor.
- About five of the 26 tasks show a picture, three to seven at most: the cards of two rows in turn, the frames, and perhaps one floor. A bare sum gets none.
- `long-value` reads no scene, and such a task has no picture; its solution may draw `rects`.
- Never drawn: a pair joined by an arc, the value of a pair, the number of cards or groups.
- Read-off: none.

## Questions
- `signed-sum` (pattern): the value of a row of numbers in which plus and minus go by turns; question `{"ask": "signed-sum", "signs": "+-"}`, `signs` a text of two to four of the signs + and - (the plain minus of the keyboard), read again and again along the row, the first of them the sign of the first number and always +, with one - at least; the member `turns`, only 2, as `row-sum` has it, for two rows in one. Givens: exactly one of `upto`, a place from 3 to 1000, and `until`, the last number written, 0 to 10 000, which with `turns` is refused. It reads a `line` of style `row` of number cards alone, by every rule of `row-sum`: a steady step from three cards, a growing or multiplying one from four; it reads every card. Answer {number}, 0 to 10 000. Refused: a "?", an empty place, a number of `until` that the row steps over, never meets by place 1000 or holds twice, a row that shows every number that is counted. No answer where the value, counted from the left, falls below 0 at any place, for the child knows no such number, or where a number or the end is above 10 000. Examples: cards 60, 57, 54, 51, 48, 45, "+-", until 3, give 30; cards 76, 74, 72, 70, "++--", until 2, give 78; cards 4, 1, 8, 5, 12, 9, "+-", turns 2, upto 40, give 60, which is (4 + 8 + … + 80) − (1 + 5 + … + 77).
- `long-value` (pattern): the value of a sum of products as the statement writes it; question `{"ask": "long-value"}`; it reads no scene and refuses one. Givens: `terms`, a list of 1 to 12 products, each a list of 1 to 4 factors, whole numbers from 1 to 10 000; `signs`, a list of "+" and "-", one for each term, the first "+", left out where all are +. Answer {number}, 0 to 1 000 000. Refused: one term of one factor. No answer where the value falls below 0 on the way, or a term passes 1 000 000. Examples: `{"terms": [[37, 64], [37, 37], [37]], "signs": ["+", "+", "-"]}` gives 3700; `{"terms": [[25, 39, 4]]}` gives 3900; `{"terms": [[198], [297], [396]]}` gives 891.
- `row-sum` (pattern): the sum of a row of cards; question `{"ask": "row-sum"}`, or with `"turns": 2` for two rows in one; givens one of `upto`, how many numbers, 1 to 1000, as `{"upto": 30}`, and `until`, the last number written, 0 to 10 000, so that the solver counts the numbers too: cards 11, 18, 25, 32 until 95 give 689; and `"from": 11`, the first place added, if asked; reads every card; answer {number}. Refused where the row shows every number that is added; no answer above 10 000 or where a number falls below 0. `until` is refused beside `turns` and in a row that does not meet it: with two rows in one the statement tells how many numbers there are.
- `total` (growth): the pieces of the stages from 1 to a far one together, where the step is steady; question `{"ask": "total", "upto": 19}`, for `tile-borders` with `"part": "coloured"`; reads `rule`; answer {number}: `dot-frames` up to 19 gives 760. A figure whose steps grow is patterns'.
- `value` (rects): the number at the one "?", here the area of the whole of two or three rectangles with one side common, a common factor told as rows; question `{"ask": "value"}`; reads the marks; answer {number}. The common side and every length along the other must be marked, or it is not proved. `area` is refused while the picture shows the "?".
- The difference of two long sums of the same count is `signed-sum` with `turns`, the scene the two sums put partner beside partner; the statement writes them as two sums.
- No solver proves that a short way exists: the writer names it in the solution, and drops a task without one.

## Not allowed
- a sum or a product that is only long: no pair, no common factor, no round number;
- the sum of 1 to 100, and 100 − 98 + 96 − 94 + … + 4 − 2, which are known everywhere or stand in the plan of this course;
- a gap of dots before the rule can be seen: at least four numbers and one whole turn of the signs before it, and the end of the row after it;
- a value that falls below 0 when it is counted from the left, 1 − 2 + 3 − 4; a decimal; a division that leaves something over;
- which number stands at a place, which stage is reached, or a rule to be found alone: patterns';
- the last digit, or the rest, of a long product: squares-and-powers' and remainders'; a mean: averages';
- brackets inside brackets, more than two pairs of them, or a letter for a number;
- a key that is the first number of the row, which a child may only copy: with + + − − over a steady step that shrinks and one number left alone it always is;
- the hint "put them in pairs" in the statement above difficulty 1;
- a common factor told as rows above difficulty 3, or all the stages together at difficulty 1;
- more than twelve numbers written out in one sentence: a number counts as a word, and a sentence holds 22; a row with signs stands as a sentence of its own, and what the dots leave open is said in words;
- an answer above 10 000, or an option of five digits where one of four will do.
