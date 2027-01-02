---
id: clever-counting
title: Never the long way
prerequisites: []
types: [doubling-sum, nines-round-less-one, missing-to-one, difference-of-squares, split-into-a-difference]
kinds: [line, rects, shade]
picture: 25
solver: [pattern, rects, shade, fraction, enumerate]
questions: [row-sum, first-past, long-value, larger-by, covered, shaded, long-digits, which-part, fraction-row]
read_off: []
answer: both
limits: {"asks:fraction-row": {most: 0, until: 1}, "asks:first-past": {most: 0, until: 1}}
---

## Idea
A long or clumsy piece of counting is replaced by a round or plain one, and the child keeps an eye on the small difference between the two. Grade 5 paired the terms of a steady row, took a common factor out and read 297 as 300 less 3; that much is
known here. Now the thing to be replaced is larger: a row that doubles, a number of thirty digits, a row of fractions. It cannot be worked out as it stands, or only with great trouble, and a small change makes it nearly vanish.

`doubling-sum`: in a row where each number is twice the one before, all the earlier ones together are the next one less the first. Add one more first number, and the row folds up: 1 and 1 are 2, 2 and 2 are 4, 4 and 4 are 8, so 1 + 2 + 4 is 8 less 1. With
3 + 6 + 12 + 24 the helper is a 3, and the sum 48 less 3. The sign: each term is the double, or the half, of its neighbour. Its near twin `powers-as-weights` chooses some of these numbers to make a given one; here all of them are added.

`nines-round-less-one`: a number of nines alone is a round number less one. Multiply by the round one, take the other number away once, and look at the digits: 99 999 × 38 is 3 800 000 less 38, so 3 799 962. The child does this for a number that
nobody can write out, and tells how many nines stand in the middle. The sign: many equal digits, and a question about digits, not about the value. Where carries are counted one by one, it is not this type.

`missing-to-one`: fractions near one are compared by what each of them lacks. 17/20 lacks 3/20 and 21/25 lacks 4/25; written with the same number on top these are 12/80 and 12/75, so 17/20 lacks less and is larger. In grade 5 each lacked one piece; now the gaps differ and have to be made alike on top.
The sign: the two numbers of each fraction lie close together. To find a fraction between two others is another step.

`difference-of-squares`: two numbers equally far from a middle multiply to the square of the middle less the square of the step: 48 × 52 is 50 × 50 less 2 × 2. And so a square less a square is the difference of the sides times their sum. The sign: two squares, or two factors with a plain middle.
Its near twin `difference-of-squares-factors`, of the topic into-a-product, is told the difference and hunts for the squares by factors; here the numbers are told and a value is found.

`split-into-a-difference`: each fraction is cut into a difference of two, and neighbours cancel: 1/6 is 1/2 less 1/3, 1/12 is 1/3 less 1/4, so 1/6 + 1/12 is 1/2 less 1/4. Where the two factors below differ by 3, the difference is three times too large, and the end is shared by 3. The sign: below
stand products whose factors hand on from term to term. In `doubling-sum` nothing is cut: the terms fold up from one end.

## The learner can
- add a row that doubles from its last and its first number, and a row of halves from its last;
- say after how many steps such a row first passes a number;
- do the like with a row that goes by threes;
- tell the digits of a product with a long row of nines without writing it out;
- compare fractions by what they lack to one, or by what they have above one or below a half;
- turn two factors equally far from a middle into a square less a small square, and back;
- work out the difference of two squares, and a row of such differences, by sides alone;
- cut a fraction with a product below into a difference, and find what is left at the two ends;
- check the short way on a shorter row that can be counted to the end.

## Harder
- `doubling-sum`: twelve boxes, the last told (1) → cards 3, 6, 12, 24 and on to 1536; the day on which the whole first passes 1000 (2) → 1024 less 512, less 256 and so on to less 1, told as a game; ten halves, 1/2 + 1/4 + …, as a text (3) → a row that goes by
  threes from 1 to 6561, where twice the sum is the next one less 1 (4)
- `nines-round-less-one`: the nines in twenty nines × 3 (1) → thirty nines × 46; the sum of the digits of 1 with 25 zeros less 8 (2) → twenty-four threes × 27, where the nines must be made first (3) → twenty nines times themselves, how many zeros; 9 + 99 + 999 + … up to twelve nines, the sum of
  the digits (4)
- `missing-to-one`: all lack three pieces (1) → gaps of 3 and 6, one doubling (2) → five different gaps; fractions a little above one, where the smaller piece over is the smaller number (3) → fractions a little below a half (4) → 1/2 + 3/4 + 7/8 + … ten terms: how much is lacking to 10 (5)
- `difference-of-squares`: 65 × 65 less 35 × 35 (1) → a square carpet and one that is narrower and longer by the same (2) → 1000 × 1000 less 997 × 1003; what is left of a sheet of 173 by 173 when a square of 127 by 127 is cut out (3) → strips in two colours (4) → 41 × 59 + 42 × 58 + … + 49 × 51 (5)
- `split-into-a-difference`: products written out, 1/(1 × 2) to 1/(23 × 24); the same from 1/(11 × 12) to 1/(19 × 20), where the front stays too (2) → factors 5 apart, 1/(2 × 7) to 1/(37 × 42); a tank of 2520 litres that gives 1/2, 1/6, 1/12 … 1/90 of itself, what is left (3) → 3/4 + 5/36 + 7/144 + 9/400 + 11/900, a
  difference of parts with squares below (4) → the products hidden in plain numbers (5)
- about half the tasks are a bare sum with a short question; the stories, each with numbers of its own: boxes in a row, a game that doubles points, a robot that copies itself, a tape with a printed number, runners on a path, jars that are nearly full, carpets, a striped square, a tank, a rope that is cut again and again

## Examples
1. **Difficulty 1, `doubling-sum`.** "Twelve boxes stand in a row. The first box holds 1 bead. Every other box holds twice as many beads as the box before it. The last box holds 2048 beads. How many beads are in all twelve boxes together?"
   No picture. Hidden scene: line, style `row`, number cards 1, 2, 4, 8. Solution picture: the same.
   Answer: 4095 (one bead more in the first box makes 2, with the second box 4, and so on: the whole row would be 4096, and the helping bead comes off). Options: 2047, 3072, 4095, 4096, 8191.
   Trap: 2047 (stopped-early: adds the boxes before the last one only); 3072 (stopped-early: adds the last two boxes); 4096 (one-not-taken-off: leaves the helping bead in); 8191 (off-by-one: doubles once more, as for thirteen boxes).
   Given: `{"ask": "row-sum"}` (pattern), givens `{"upto": 12}`; number options.
2. **Difficulty 2, `nines-round-less-one`.** "A machine prints a number that has 30 digits, and every digit is a 9. Ravi multiplies this number by 46. How many nines are there in the result?"
   No picture and no scene. Solution picture: none; the solution shows the same with five nines, 99 999 × 46 = 4 599 954.
   Answer: 28 (46 with 30 zeros less 46: in front 45, then 30 digits that end in 54, all the others nines). Options: 27, 28, 29, 30, 32.
   Trap: 27 (off-by-one: lets a third digit change at the end); 29 (off-by-one: lets only one digit change at the end); 30 (stopped-early: thinks that all the nines stay); 32 (stopped-early: gives how many digits the result has).
   Given: `{"ask": "long-digits", "want": "count", "digit": 9}` (enumerate), givens `{"terms": [[[{"write": "9", "times": 30}], 46]]}`; number options.
3. **Difficulty 3, `missing-to-one`.** "Five friends run along the same path. So far they have done these parts of it: 16/17, 33/35, 47/50, 65/69 and 95/101. Find the friend who is farthest ahead without a long calculation. Which part of the path is this?"
   No picture and no scene. Solution picture: none; the solution lists the five gaps with 12 on top.
   Answer: 33/35 (they lack 1/17, 2/35, 3/50, 4/69 and 6/101 of the path; with 12 on top these are 12/204, 12/210, 12/200, 12/207 and 12/202, and 12/210 is the smallest). Options: 16/17, 33/35, 47/50, 65/69, 95/101.
   Trap: 16/17 (stopped-early: sees that only one piece is lacking and does not ask how large it is); 47/50 (gap-for-number: takes the largest gap for the largest part); 65/69 (stopped-early: finds it ahead of 16/17 and of 95/101 and does not go on to 33/35);
   95/101 (names-added: makes the tops of the gaps equal by adding the same above and below).
   Given: `{"ask": "which-part", "want": "largest"}` (fraction), no givens; text options.
4. **Difficulty 4, `difference-of-squares`.** "The picture shows a large square. It is made of a small white square and five strips round its corner. All five strips are equally wide. How many square centimetres are red?"
   Picture: shade — frame a square of 67, five smaller squares in the corner D, sides 57, 47, 37, 27 and 17, each by a point on DA, one inside and one on DC; the regions between them red, white, red, white, red from outside, the last square white; lengths marked 67 along the top and 17 at the bottom; letters
   not shown; unit cm. Solution picture: the same.
   Answer: 2520 (each strip is 50 ÷ 5 = 10 wide; a red strip is a square less the next one, 10 times the two sides together; all six sides make 67 + 57 + 47 + 37 + 27 + 17 = 252, so 252 × 10). Options: 252, 1410, 1969, 2350, 2520.
   Trap: 252 (stopped-early: gives the six sides together); 1410 (stopped-early: counts only one arm of each red strip, 10 × 27, 10 × 47 and 10 × 67); 1969 (minus-as-plus: changes the signs the wrong way round and gives the white part); 2350 (off-by-one: leaves the smallest square out of the row).
   Given: `{"ask": "shaded", "color": "red"}` (shade), no givens; number options.
5. **Difficulty 5, `split-into-a-difference`.** "Ada writes six fractions on the board: 1/10 + 1/40 + 1/88 + 1/154 + 1/238 + 1/340. What is their sum?"
   No picture and no scene. Solution picture: none.
   Answer: 3/20 (10 = 2 × 5, 40 = 5 × 8, 88 = 8 × 11, and so on to 340 = 17 × 20; 1/2 − 1/5 is three times 1/10, 1/5 − 1/8 three times 1/40; so three times the sum is 1/2 − 1/20 = 9/20). The front end is no 1, so that the sums of the first two, three and four fractions show no rule. Options: 1/20, 3/20, 5/34, 6/870, 9/20.
   Trap: 1/20 (gap-for-number: gives the piece that is taken off at the end); 5/34 (off-by-one: stops one fraction early); 6/870 (names-added: adds above and below the lines); 9/20 (stopped-early: forgets that each difference was three times the fraction).
   Given: `{"ask": "fraction-row"}` (pattern), givens `{"parts": ["1/10", "1/40", "1/88", "1/154", "1/238", "1/340"]}`; text options.

## Mistakes
- one-not-taken-off: makes the row or the number round and does not take the small helper off again.
- off-by-one: takes one number, one fraction or one digit too many or too few.
- stopped-early: gives a part of the row, the sides alone, or a sum that is still three times too large.
- minus-as-plus: changes signs the wrong way round, or adds a square that is taken away.
- gap-for-number: takes the fraction that lacks more for the larger one, or gives what is lacking for the sum.
- names-added: adds the numbers above the lines and those below them, or makes two tops equal by adding.
- middle-squared: takes 997 × 1003 for 1000 × 1000, and forgets the square of the step.
- lost-zero: loses or adds a zero where it multiplies by a round number or counts the zeros of a long one.

## Ways
- add-what-is-missing: adds the small helper that makes the row or the number round, and takes it off at the end. The topic's own way.
- regroup: cuts each term in two so that neighbours cancel, or joins two sides to one round sum.
- cross-out-the-same: strikes out each piece that stands once with a plus and once with a minus, and looks at the two ends.
- look-for-pattern: works out the same with two, three and four terms, or with a short row of nines, and sees what stays.
- pair-the-ends: adds the sides of the squares as a steady row. Good inside a row of squares.
- try: does a short row of the same sort to its end and holds the short way against it.

## How to explain
It looks long, and that is the hint. Ask what would make it short. Is a number almost round? Take the round one, and remember the little bit that you added. Does a row double? Lay one more small piece at its
beginning and watch it fold up. Are all the fractions almost whole? Do not look at them, look at what each one lacks. Do the same numbers come again below the lines? Cut each fraction into two, so that one piece meets its
partner. Then try your idea on a short row that you can count to the end. Does it come out right? Look at both ends: what had no partner? And at last, give back what you borrowed.

## Pictures
- shade: a square with up to five smaller squares in one corner, so 15 points of the 16 a scene may have, in two colours; the outer and the innermost side marked. A third mark, on a strip, stands on its colour and reads badly. It is drawn to scale.
- rects: a square and a rectangle over one another with `overlap`, the three lengths marked along the outline, hundreds of metres or centimetres, the one shifted down and to the right, since a mark finds room only on a side that lies wholly outside the other; or a square sheet with a square laid on its corner, both sides marked and nothing bare told. Not to scale.
- line, style `row`: four number cards, for a row that doubles.
- 5 to 8 of the 30 tasks show a picture: three or four of `difference-of-squares`, one or two of `doubling-sum`; the other types hold numbers that no picture shows, and get none.
- Never drawn: the helper, a cut that moves a strip to the other side, a gap, a pair that cancels. The solution's picture may move the strip.
- Read-off: none.

## Questions
- `row-sum` (pattern): the sum of a row of cards; givens `upto`, 1 to 1000, or `until`, the last number written; `times`, 2 to 10, where the statement tells it; reads a line of style row of number cards, four side by side where nothing tells the times; {number}, and no answer above 10 000, so a row of 1, 2, 4 … has at most 13 numbers. 3, 6, 12, 24 until 1536: 3069. 1, 3, 9, 27 until 6561: 9841.
  The number of cards may not be left for the child to guess from a row that shows them all: that is refused.
- `first-past` (pattern): with `"tell": "place", "of": "sum"` the place at which the sum first passes `past`: 1, 2, 4, 8 past 1000: 10.
- `long-value` (pattern): a sum of at most twelve products of one to four factors with signs, factors up to 10 000, terms and the whole up to 1 000 000; no scene; {number}. 1000 × 1000 − 997 × 1003: 9. 1024 − 512 − … − 1: 1. The tank of 2520 litres as 2520 − 1260 − 420 − … − 28: 252. The nine products from 41 × 59 on: 22215.
- `larger-by` (rects): how much more part a covers than part b, by name, refused where a is not the larger; reads `overlap` with two parts and their marks; {number}. A square of 500 and a rectangle of 470 by 530: 900. `covered` (rects) with `"exactly": 0`: what stays bare of a floor: 173 less 127: 13800.
- `shaded` (shade): the area of the regions of one colour, `color`; reads the frame, the points, the regions and the lengths; {number}. It needs one length in the picture.
- `long-digits` (enumerate): the digits of a number too long to write. Members: `want`, "count", how many times `digit`, 0 to 9, stands in it, "digit-sum", or "length", how many digits it has; `digit` goes with count alone. Givens: `terms`, 1 to 4 products, each 1 to 3 factors; a factor is a whole number from 1 to 10 000 or a list of 1 to 4 blocks
  `{"write": "9", "times": 30}`, `write` a text of 1 to 4 digits, `times` 1 to 200, the first block not beginning with 0, written one after another; or a term is `{"write": "9", "up-to": 12}`, the sum of the blocks written once, twice and so on up to so many times, 2 to 200; `signs` as in `long-value`. Worked exactly, up to 1000 digits. Reads no scene; {number}; refuses one small number alone; no answer where the value is below 1.
  Example 2: 28; its digit-sum 270, its length 32. 9 + 99 + … up to twelve nines: digit-sum 27. Twenty nines times themselves, digit 0: 19. 1 and 25 zeros less 8: digit-sum 218.
- `which-part` (fraction): which of the task's own options is the largest, the smallest or the middle one in size. Member `want`, "largest", "smallest" or "middle", the last with an odd number of options. Reads the options, all texts "33/35" of two whole numbers from 1 to 10 000, above one allowed; no givens, no scene. {text}, the option as written.
  Refused: a text of another form, "it cannot be told" too, and two options that name one part. Compared exactly. Example 3: 33/35, smallest 47/50, middle 16/17.
- `fraction-row` (pattern): the sum of a row of fractions. Givens, one of two: `parts`, 2 to 12 texts "1/28" of numbers up to 10 000; or a rule: `under`, 1 to 3 whole numbers from 1 to 1000, the factors below the first line, with `step`, 1 to 100, added to each of them from term to term, or with `times`, 2 to 10, where `under` is one number, by which it is multiplied from term to term; and `over`, 1 to 100, 1 when left out, and `count`, 2 to 1000.
  And `lacks-to`, a whole number from 1 to 1000: how much the sum lacks to it, in place of the sum. Worked exactly; reads no scene. {text} in lowest terms, "3/20", or {number} where it is whole; two options that name one value are refused; no answer where the sum is not below `lacks-to`, nor one of more than 40 characters.
  Example 5: 3/20. `under` [11, 12], step 1, count 9: 9/220. `under` [2, 7], step 5, count 8: 2/21. `under` [2], times 2, count 10: 1023/1024. 3/4, 5/36, 7/144, 9/400, 11/900: 35/36. The ten parts 1/2, 3/4 … 1023/1024, lacking to 10: 1023/1024.
- Not proved by any solver: that there is a short way and that it is the type's. The writer shows it, and drops a task that is as quick by hand.

## Not allowed
- a steady row added by pairs, signs that take turns, a common factor: grade 5's; the sum of 1, 2, 4 … told with its short way;
- a product that tells a hidden number: into-a-product's; how many things there are: count-in-groups'; a power compared with a power, or its last digit;
- numbers that a child multiplies as quickly as it finds the step: two factors below 40, three short terms, a row of nines under six;
- a decimal, a number below zero, or a value that falls below zero on the way; a sum without end;
- a fraction with a letter below, a small raised number above 3 that is not told in words, brackets inside brackets;
- at difficulty 5 a row of fractions whose first sums show the answer, 1/4, 2/7, 3/10;
- a hint in the statement above difficulty 1: "add one more", "look at what is missing", "cut each fraction in two";
- fractions that a common lower number below 200 compares at once; a key that is always the fraction with the largest numbers;
- the grains on a chessboard, and the sum of 1/(1 × 2) to 1/(99 × 100), which stand in many books.
