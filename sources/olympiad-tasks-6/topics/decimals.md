---
id: decimals
title: Secrets of the point
prerequisites: [name-the-unknown, whole-only]
types: [shifted-point, endless-contains-itself, rounding-interval, whole-and-part, mean-tells-the-count]
kinds: [grid, bars, line, numberline]
picture: 15
solver: [bars, decimals, pattern, enumerate]
questions: [bar, unit, difference, total, endless-value, from-mean, from-parts, missing-from-row, only-number]
read_off: []
answer: both
limits: {"asks:missing-from-row": {most: 0, until: 3}}
---

## Idea
A number with a point is a clue. Where its point stands, whether its tail ends, how it was rounded and what stands after the point all tell something about a number that is hidden. The child knows
parts, a letter in an equality and bounds for whole numbers; new is the decimal itself. Grade 5 had none, and wrote a zero behind a whole number instead. No task is a sum with decimals for its own sake.

`shifted-point`: moving the point one place makes a number ten times as large or ten times smaller. So the mistake is nine of ten equal shares, and the right and the wrong number together are eleven. Somebody forgets the point of 2.4 and has 24: the
mistake is 21.6, and a ninth of it is 2.4. Two places make 99 shares. The sign: one number in two forms that differ by the point alone. In `block-as-one-letter`, of the topic digits, digits move inside a whole number.

`endless-contains-itself`: the tail of a decimal that never ends holds itself. Move the point over one round of 0.1818…: 18.1818… is 18 and the same tail. So 99 tails are 18, and the tail is 2/11. Taking one from the other makes
the endless part vanish. The sign: three dots, and an exact value is asked. Where a far digit is asked, it is `rule-runs-round`, of remainders; in `shifted-point` the decimal ends.

`rounding-interval`: a rounded number is not a number but a whole stretch. 2.4 stands for all from 2.35 up to, but not with, 2.45. Multiply both ends: twenty such numbers make from 47 up to 49, so a whole sum is 47 or 48. To multiply 2.4 itself gives 48 and misses
47. So the question asks for the least, the most, how many, or for the one that keeps a further rule; where the nearest whole number is the answer, the step is not needed. In `squeeze-between`, of whole-only, the bounds stand in the story.

`whole-and-part`: a number is its whole part and a tail below one. Then one equality with two unknowns is enough. Twice a number and its whole part make 16.4: that is three whole parts and two tails, and two tails are less than 2. So three whole parts are
more than 14.4 and at most 16.4: 15. The number is 5.7. The sign: "its whole part", "what stands after the point". In `rounding-interval` the stretch comes from rounding, here from the tail.

`mean-tells-the-count`: a mean times the count is a whole sum. So the tail of an exact mean tells which number goes into the count: with 2.35 it is 20, for 0.35 is 7/20. The size of the mean, or a bound, then picks one count. In
`rounding-interval` the mean is not exact and tells no divisor. Where only a sum is told, it is `missing-from-a-sum`, of whole-only; a mean with its count told is the topic averages'.

## The learner can
- say how many times larger a number becomes when its point moves one or two places, either way;
- turn a mistake, or a right and a wrong number together, into equal shares, and find the number;
- write a decimal that never ends as a part, also where some digits stand before the round;
- write down both ends of what a rounded number may be, and say which end belongs to it;
- multiply both ends, and list the whole numbers between them;
- part a number into its whole part and its tail, and use that the tail is below one;
- find all the numbers that fit, and not only the first;
- read from the tail of an exact mean what goes into the count, and choose the count by its size.

## Harder
- `shifted-point`: the point forgotten, the mistake told (1) → a bill of three prices, one typed without its point; a right and a wrong number added up by mistake, eleven shares (2) → two digits after the point, 99 shares; the point moved
  one place to the left, so nine tenths are lost (3) → in a sum of two numbers, 20.9, one point moves right and the other left, and the sum stays: 1.9 and 19 (4)
- `endless-contains-itself`: 0.777… (1) → a round of two digits; 0.444… and one half together (2) → digits before the round, 0.41666… is 5/12 (3) → a ball falls 3 metres and always rises to a tenth of the height, the whole way is 11/3 metres; can two numbers that
  never end make a whole number, with the reason (4)
- `rounding-interval`: ten jugs, each about 3 litres, the least they hold together, 25 (1) → a mean of 3.4 of twenty children: how many sums can it be (2) → one mark hidden; the fewest judges for a mean of 3.43, 7 (3) → 6.3 for 40 children, and the
  sum can be shared by 11: 253 (4) → the mean before and after one number is taken away, both rounded (5)
- `whole-and-part`: a number and its whole part make 12.4 (1) → a number and its tail make 5.8: two numbers fit, the larger is asked (2) → three numbers and two whole parts, 37.1; the whole part is five times the tail, the largest such number, 4.8 (3) → all
  that fit, added up (4) → two numbers, each with the whole part of the other, 8.8 and 8.7: their tails pass one, so together they are 9.5 (5)
- `mean-tells-the-count`: fewer than 30 marks, mean 6.35: 20 (2) → 31 to 39 children, mean 2.6, their sum (2) → two groups of 27 in all, means 12.25 and 11.6; a mean 4.25 becomes 4.4 with one more mark, none above 5 (3) → the numbers from 1 on, one
  rubbed out, mean 13.6 (4) → one counted twice (5)
- one or two tasks with reasons, of `endless-contains-itself` at difficulty 4. In half of a type's tasks the count, the sum or "how many" is asked, not the number itself.
- stories: a tape measure, a till, a seed shop, a calculator, a ball, marks of judges, jugs, a bridge that counts walkers, raffle cards, a machine for numbers, lengths of ribbon

## Examples
1. **Difficulty 1, `shifted-point`.** "Ravi reads the length of a ribbon from a card, in metres. He types the number, but he puts the point one place too far to the right. Now his number is 24.75 larger than the right one.
   What is the right number?"
   No picture. Hidden scene: bars — `right`, one unit, and `typed`, ten units; a brace from the end of the one to the end of the other, 24.75; `facts` 2.75 and 27.5. Solution picture: the same.
   Answer: 2.75 (the typed number is ten times as large, so 24.75 is nine right numbers; 24.75 ÷ 9 = 2.75, and 27.5 − 2.75 = 24.75). Options: 0.275, 2.25, 2.475, 2.75, 27.5.
   Trap: 0.275 (point-misplaced: has the digits and sets the point one place too far to the left); 2.475 (parts-miscounted: shares the mistake by ten); 2.25 (parts-miscounted: shares it by eleven, as if it were both numbers together); 27.5
   (shift-not-undone: gives the number as Ravi typed it).
   Given: `{"ask": "bar", "of": "right"}` (bars), no givens; number options.
2. **Difficulty 2, `endless-contains-itself`.** "A calculator shows 0.272727… and the digits 2 and 7 go on in turn without end. Which part is exactly this number?"
   No picture and no scene. Solution picture: grid — two rows, 27 and below it 0, and after each the round 27 in three cells, so that the same tails stand one under the other.
   Answer: 3/11 (move the point over one round: 27.2727… is 27 and the number again; so 99 such numbers make 27, and 27/99 = 3/11). Options: 2/9, 5/18, 27/100, 3/11, 3/10.
   Trap: 2/9 (half-checked: right for a tail of twos alone, and the 7 is lost); 27/100 (tail-cut: keeps one round and drops the rest); 5/18 (half-checked: lets the 7 alone go round, 0.2777…); 3/10 (parts-miscounted: counts
   90 numbers in 27, not 99).
   Given: `{"ask": "endless-value", "want": "value"}` (decimals), givens `{"terms": [{"start": "0", "round": "27"}]}`; text options.
3. **Difficulty 3, `rounding-interval`.** "Six judges gave a dance whole marks from 0 to 10. The picture shows five of the marks. The mean of all six, rounded to a whole number, is 8. A half is rounded up. What is the
   smallest that the hidden mark can be?"
   Picture: grid — two rows of three cells, 9, 6, 8 and 10, 7, "?". Solution picture: numberline — from 7 to 9 by 0.5, the points A at 7.5 and B at 8.5.
   Answer: 5 (the mean is at least 7.5, so the six marks make at least 45; the five make 40; with 5 the mean is 7.5, rounded 8). Options: 2, 5, 6, 8, 10.
   Trap: 2 (round-one-side: lets every mean from 7 on become 8); 8 (round-one-side: takes 8 for the exact mean); 6 (missed-case: leaves out 7.5 itself); 10 (half-checked: goes to the other end and finds the largest).
   Given: `{"ask": "from-mean", "want": "hidden", "which": "least"}` (decimals), givens `{"mean": "8", "rounded": true, "most": 10}`; number options.
4. **Difficulty 4, `whole-and-part`.** "The whole part of 7.3 is 7. A toy machine takes a number above zero and makes it five times as large. Then it takes away twice the whole part of that first number. For two different numbers the machine gives
   30.5. What do these two numbers make together?"
   No picture and no scene. Solution picture: numberline — from 9 to 10.2 by 0.1, the numbers 9 and 10, the points A at 9.7 and B at 10.1.
   Answer: 19.8 (five numbers less two whole parts are three whole parts and five tails; five tails are less than 5, so three whole parts are more than 25.5 and at most 30.5, 27 or 30; with 9 the tail is 0.7, with 10 it is 0.1; 9.7 + 10.1).
   Options: 9.7, 10.1, 19, 19.8, 29.1.
   Trap: 9.7 (missed-case: finds one number and not the other); 10.1 (missed-case: the same); 19 (stopped-early: adds the two whole parts); 29.1 (half-checked: lets 9.3 in as well, from the whole part 8 with a tail of 1.3).
   Given: `{"ask": "from-parts", "want": "all"}` (decimals), givens `{"facts": [{"terms": [{"times": 5, "part": "number"}, {"times": -2, "part": "whole"}], "is": "30.5"}]}`; number options.
5. **Difficulty 5, `mean-tells-the-count`.** "Priya has cards with the numbers 1, 2, 3 and so on, one of each. She adds them all up, but counts one card twice. Then she divides her sum by the number of cards and gets exactly 13.68.
   Which number did she count twice?"
   No picture and no scene. Solution picture: line — style row, the cards 1, 2, 3, 24, 25 and 17.
   Answer: 17 (0.68 is 17/25, so 25 goes into the number of cards; the mean of the cards is near 13, so there are about 25, not 50; her sum is 13.68 × 25 = 342, and 1 to 25 make 325). Options: 4, 9, 13, 17, 25.
   Trap: 4 (parts-miscounted: takes 26 cards, and 13.68 × 26 is about 4 more than they make); 9 (half-checked: has the sum 342 and takes the card for a missing one of 26); 13 (stopped-early: gives the mean of the cards without the mistake);
   25 (stopped-early: gives the number of cards).
   Given: `{"ask": "missing-from-row", "want": "changed"}` (pattern), givens `{"mean": "13.68", "change": "twice"}`; number options.

## Mistakes
- point-misplaced: moves the point the wrong way, or one place where the story moves it two.
- parts-miscounted: shares the mistake by ten, not by nine, two rounds of digits by 90, not by 99, or a sum by the wrong count.
- shift-not-undone: gives the number with its moved point, or the tail without the digits that stood before it.
- tail-cut: cuts a decimal that never ends and works with the short one.
- round-one-side: takes the rounded number for the exact one, or lets too much be rounded to it.
- half-checked: has one end, one digit of the round or one whole part right, and lets in a tail of one or more.
- missed-case: finds one number, and another fits as well; leaves out the end that belongs to the stretch.
- stopped-early: gives the whole part, the sum or the count, one step before the end.

## Ways
- squeeze: writes the least and the most that the number may be, multiplies both, and looks for the whole numbers between them. The topic's own way for rounding and for whole parts.
- cross-out-the-same: writes the endless number and the one with its point moved under each other, and crosses out the equal tails.
- draw-bars: draws the right number as one share and the typed one as ten, and sees nine shares in the mistake.
- name-it: calls the whole part by one letter and the tail by another, and says the story with both.
- sum-from-mean: multiplies the mean by the count and works with the sum, which is a whole number.
- try: puts the number found back into the story, and its neighbours too.

## How to explain
Look at what the point is doing. Has it moved? Then the number is ten times as large or ten times smaller, and you can count shares. Do the digits go on for ever? Move the point by one round, put the new number above the old one, and look: the tails are the
same, so they cancel. Was the number rounded? Then it is not one number. Write the smallest it can have been, and the first that is too large. Is the whole part named by itself? Cut the number in two there, and remember that the tail is less than one. And if a mean
has digits after its point, ask how many things could share a whole sum like that.

## Pictures
- grid: the marks or counts of a story, whole numbers in two or three rows of three cells, one of them "?", with no labels. Three to six of the 30 tasks show one, all of `rounding-interval` or `mean-tells-the-count`. The cells hold whole numbers alone, which is all that `from-mean` reads; a place with no number is left out of the board, `null`.
- bars: hidden in every task of `shifted-point`, and drawn in its solution. Shown, one bar of one unit beside one of ten would give the step away. A bar holds at most 20 units, and its numbers two digits after the point: 99 shares are asked with `from-parts`.
- line, style row, and numberline: for solutions alone. A card holds three characters, or a decimal of up to five, 12.75; a numberline is so wide that on a phone six numbers can be read at most.
- No picture shows a stretch with its ends, two equal tails, or a tail apart from its whole part before the solution: they are the steps. No read-off question.

## Questions
- `bar`, `unit`, `difference`, `total` (bars): the value of one bar, of one unit, of the difference of two bars or of all of them, {number}, worked exactly with decimals of two digits after the point. For `shifted-point` with one place: 1 and 10 units, or 10 units and 1 where the point moved to the left, so that `unit` is a tenth of the right number;
  a third bar with its number for the other prices of a bill. No givens. Every label is read; the picture never draws the "?" when one of these is asked.
- The solver `decimals` has three questions about numbers told as decimals, each worked exactly in fractions, never in floating point. A number told is a text, "30.5", below zero "-0.5", from −10 000 to 10 000, of at most four digits after the point. An answer is {number} where it is whole or its decimal ends within four digits, else {text} in lowest terms, "3/11". It has no answer where nothing fits; where several fit and the
  question does not say which, it is not proved. Two options that name one number are refused, 6/5 beside 1.2.
- `endless-value` (decimals): the value of decimals that never end. Givens: `terms`, 1 to 4 of `{"start": "0.1", "round": "45", "times": 1}`, the digits before the round and the digits that go round, 1 to 3 of them, not all 0, nor all 9 but for a lone "9"; `times`, −100 to 100, not 0, 1 when left out; a term with no `round` ends, and one at least has a round; `does`, "sum" or "product", sum when left out.
  Member `want`: "value", or "is-whole", whether the value is a whole number, a {truth}, for the task with reasons. Reads no scene. Example 2: "3/11". `[{"start": "0.41", "round": "6"}]`: "5/12". `[{"start": "3", "round": "6"}]`: "11/3". 0.333… and 0.666…, is-whole: yes.
- `from-mean` (decimals): so many whole numbers, 0 or more, have a told mean. Givens: `mean`, a text; `rounded`, true where it is rounded to as many digits as the text has, a half rounded up, and exact when left out; `count`, 1 to 1000, or `from` and `to` in its place, left out only where `sum` is told or the least count is asked; `sum`, where it is told; `goes-into`, 2 to 100, a number that goes into the sum; `most`, the most each number may be, 0 to 10 000, left out where nothing bounds it; `then`,
  `{"add": "?" or a whole number, below 0 for one taken away, which must be able to be among them, "mean": "4.4", "rounded": …}`, the mean after one number more or one fewer. Member `want`: "sum", "count", "hidden" or "added"; `which`, "least", "most" or "how-many", left out where one value fits. With "hidden" it reads a grid of one to three rows, every cell a whole number and one "?", which
  is the number asked, a place with none `null`, not "", and `count` is left out; every other want refuses a scene. Example 3: 5, and "most" 10. Mean "3.4" rounded, count 20, sum how-many: 2. Mean "3.43" rounded, count least: 7. Mean "6.3" rounded, count 40, goes-into 11: sum 253. Mean "6.35", from 1 to 29: count 20. Mean "4.25" from 1 to 30, most 5, then add "?", mean "4.4": count 4, added 5.
  Count 8, mean "7" rounded, then add −10 and "6" rounded: sum how-many 4.
- `from-parts` (decimals): one or two numbers, 0 or more, from equalities in the number, its whole part and its tail. Givens `facts`, 1 or 2 of `{"terms": [1 to 4 of {"times": −100 to 100, not 0, "part": "number", "whole" or "tail", "of": "x" or "y", x when left out, "move": −2 to 2, left out for 0}], "is": "30.5"}`; `move` moves the point of a number, never of its whole
  part or tail, so many places to the right, below 0 to the left; `to`, the most a number may be, 1 to 1000. Left out it is 100, and there is no answer where a number from there to 1000 fits too: tell it then, in the statement too. Member `want`: "x", "y", "both", x and y added, "all", every x that fits added, for x alone, or "count", how many numbers or pairs fit; `which`, "least" or "most", for x, y and both.
  Reads no scene. Example 4: 19.8; count 2. x and its tail 5.8: most 5.4. `whole` less 5 tails is "0": most 4.8, count 5, 0 among them. Number of x moved two places less x is "386.1": 3.9. x and the whole part of y 8.8, y and that of x 8.7: both 9.5. Refused: facts that leave a tail free, as `whole` alone, and y where no fact names x.
- `missing-from-row` (pattern): the numbers 1, 2, 3 … up to a last one that is not told, one of them left out or counted twice. Givens here: `mean`, a text, exact, and `change`, always told: "out", the sum shared by how many numbers are left, or "twice", shared by how many cards there are. Member `want`: "changed", that number, or "last", the last one. Reads no scene; {number}; not proved where several rows fit.
  Example 5: "changed" 17, "last" 25. Mean "13.6" with `change` "out": changed 11, last 26.
- `only-number` (enumerate): for two groups with a mean each and one count in all. The writer turns each mean into what goes into its count: means 12.25 and 11.6 of 27 children are 4 into the one and 5 into the other, so from 1 to 26 `leaves` 0 by 4 and 2 by 5: 12. No scene.
- No solver proves the reasons of an option beside its side, nor that a story means this equality: the writer shows both.

## Not allowed
- a plain sum, product or comparison of decimals; a told decimal with more than two digits after the point, but for the three dots;
- a count of digits told in the statement that by itself rules an option out;
- a rounded number whose answer is the nearest whole number to the plain product, unless another end or "how many" is asked;
- rounding with no word on the half: the statement says that a half is rounded up, wherever an end matters;
- "the whole part" without one example of it in the statement, and the words "interval", "period" or "integer part";
- a digit far behind the point: remainders'; a mean with its count told and one number asked exactly: averages'; percents that change: percents';
- a tail without end written with fewer than two whole rounds before its dots, or rounds of nines alone as a trick at difficulty 1 or 2;
- a mean of marks of children who are then compared, or anybody's mark called bad; real money.
