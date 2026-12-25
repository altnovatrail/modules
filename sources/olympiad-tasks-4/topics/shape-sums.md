---
id: shape-sums
title: Shapes for numbers
prerequisites: [compare-groups]
kinds: [balance, shapes]
picture: 75
solver: [balance, shapes]
questions: [weight-of, how-many, value, row-value]
read_off: []
answer: number
limits: {balances: 3, shape-kinds: 4, shape-rows: 5}
---

## Idea
A level balance is an equality, and so is a row of shapes, "▲ + ● = 12": the same thing weighs the same
wherever it stands, and the same shape is always the same number. The new step of grade 4 is to work with two
equalities at once where no thing stands alone. A coconut and 2 kiwis weigh 520 grams; a coconut and 6 kiwis
weigh 760. Cross out what stands in both, the coconut and 2 kiwis: 4 kiwis are left, and they are the whole
difference, 240 grams, so a kiwi weighs 60. The second step is to swap: if ▲ is 3 ●, then ▲ + ▲ + ● is 7 ●,
since every triangle is swapped, not one of them. The hardest step makes the counts alike first: from
▲ + ● + ● = 13 and ▲ + ▲ + ▲ + ● = 19 the first row taken three times is 39, and then the triangles cross out:
5 ● make 20. Rows may be added too, where a sum and a difference cancel a shape. Three things known in pairs go on as a step on the way, and four things in pairs join them. Grade 3 keeps the
three pairs asked alone or with one more shape made of them, one weight taken off a pan and shared, and one
swap; the topic takes in no other. The amounts here grow to 10 000. Which of like things is different, and how
many weighings find it, is weighings'; a figure whose lines share places is number-puzzles'; a letter for a
digit is missing-digits'; two kinds with the number of things told ("20 tickets in all") are legs-and-ears'.

## The learner can
- lay two equalities one under the other and see what stands in both;
- cross it out and say what the difference of the totals is worth;
- share that difference among the things that are left over, and go back for the other thing;
- see that a thing swapped for another changes the total by the difference of the two;
- put several things in place of one, in every place where it stands;
- take a whole row two or three times to make the counts of one shape alike;
- add a row with "+" and a row with "−" so that a shape cancels;
- find how much levels a third balance, when two balances tell what the things weigh.

## Harder
- one more of a thing (1) → two to four more, one of them asked (2) → more, and the other thing asked (3)
- grams on both balances (1, 2) → grams on one and kilograms on the other (2, 3)
- the difference is one kind (1 to 3) → one thing swapped for another, "how much heavier" (3, 4) → no count
  alike, a row taken two or three times (5)
- one thing is several of another, swapped in one place, then a total to share (1) → swapped in two or three places
  (2, 3) → two swaps, one after the other, each in several places (3, 4) → a swap in both rows, then crossing out
  (4)
- a sum and a difference, "▲ + ● = 90, ▲ − ● = 20" (2) → with two of a shape (3)
- three things in pairs, how much heavier the first is than the last by two pairs alone (3) → all three pairs,
  then what levels two of them against the third (4) → four things, the first with the second, the third with
  the fourth, the first with the third: the second and the fourth together (4)
- a box with 7 balls and the same box with 4, the empty box asked (2, 3) → a full jar and the same jar half
  full, the empty jar asked (3)
- two balances and a third to make level: one thing on each pan (3) → several (4) → a thing to swap first (4, 5)
- the 26 tasks, about: 9 of crossing out, 6 of swaps, 4 of a third balance, 3 of pairs, 2 of a sum and a
  difference, 2 of rows taken several times. Of these, 12 with a picture of balances, 7 with rows of shapes
  and 7 in words with no picture.
- stories for the words: a hamper with jars, a box and its balls, a parcel and its books, a bucket and the
  water in it, a basket of eggs, a tray with cups, a lorry with crates, a bag of flour and the scoops in it.

## Examples
1. **Difficulty 1.** "Both balances are level, and all the cups weigh the same. How many grams does one cup
   weigh?"
   Picture: balance — balance 1, level: a teapot and 2 cups on the left pan, a weight of 540 g on the right;
   balance 2, level: a teapot and 3 cups on the left, a weight of 700 g on the right. Solution: one cup
   against a weight of 160 g, level.
   Answer: 160 (700 − 540 = 160, and balance 2 holds one cup more).
   Options: 160, 180, 220, 270, 380.
   Trap: 180 (wrong-operation: shares 540 by the 3 things, as if the teapot weighed as much as a cup); 220
   (answered-other-question: gives the teapot, 540 − 320); 270 (missed-case: leaves the teapot out and shares
   540 by the 2 cups); 380 (answered-other-question: gives the teapot and one cup together).
   Given: `{"ask": "weight-of", "of": ["thing.cup"]}`, no givens.
2. **Difficulty 2.** "Rosa hides a number behind each kind of shape. Shapes that look alike hide the same
   number. Which number does the circle hide?"
   Picture: shapes — row 1: red triangle = blue circle + blue circle + blue circle; row 2: red triangle + red
   triangle + blue circle = 210; row 3: blue circle = ?. Solution: row 1 again, then 7 × blue circle = 210 and
   blue circle = 30.
   Answer: 30 (3 + 3 + 1 = 7 circles, 210 ÷ 7 = 30).
   Options: 30, 35, 42, 70, 90.
   Trap: 42 (swapped-once: swaps one triangle and counts the other as one circle, 210 ÷ 5); 35 (missed-case:
   leaves out the circle that stands in row 2 already, 210 ÷ 6); 70 (wrong-operation: shares 210 by the 3
   shapes of the row); 90 (answered-other-question: gives the triangle).
   Given: `{"ask": "value"}`, no givens.
3. **Difficulty 3.** "Two shelves hold honey and bread. On the first shelf, 3 pots of honey and 2 loaves of
   bread weigh 2100 grams. On the second shelf, 3 pots of honey and 4 loaves of bread weigh 2700 grams. Things
   of one kind weigh the same. How many grams does one pot of honey weigh?"
   No picture. Hidden scene: balance — two level balances: 3 pots of honey and 2 loaves of bread against 2100
   g; 3 pots of honey and 4 loaves of bread against 2700 g. Solution: 3 pots of honey against 1500 g, level.
   Answer: 500 (2700 − 2100 = 600 for 2 loaves, 2100 − 600 = 1500, 1500 ÷ 3 = 500).
   Options: 300, 420, 500, 700, 1500.
   Trap: 300 (answered-other-question: gives a loaf of bread); 420 (wrong-operation: shares 2100 by the 5
   things of the first shelf); 700 (missed-case: leaves the bread out, 2100 ÷ 3); 1500 (stopped-early: gives
   the 3 pots together).
   Given: `{"ask": "weight-of", "of": ["food.honey"]}`, no givens.
4. **Difficulty 4.** "Balances 1 and 2 are level. Fruits of one kind weigh the same. On a third balance, Emre
   puts 2 coconuts on one pan and 5 kiwis on the other. How many grams must he add to the kiwis to make it
   level?"
   Picture: balance — balance 1, level: a coconut and 2 kiwis on the left, 520 g on the right; balance 2,
   level: a coconut and 6 kiwis on the left, 760 g on the right. Solution: 2 coconuts on the left, 5 kiwis and
   500 g on the right, level.
   Answer: 500 (760 − 520 = 240, 240 ÷ 4 = 60 a kiwi, 520 − 120 = 400 a coconut, 2 × 400 − 5 × 60 = 500).
   Options: 60, 300, 400, 500, 800.
   Trap: 60 (stopped-early: gives one kiwi); 400 (answered-other-question: gives one coconut); 300
   (answered-other-question: gives what the 5 kiwis weigh already); 800 (stopped-early: gives the 2 coconuts,
   and does not take the kiwis off).
   Given: `{"ask": "weight-of", "of": ["fruit.coconut", "fruit.coconut"], "than": ["fruit.kiwi", "fruit.kiwi",
   "fruit.kiwi", "fruit.kiwi", "fruit.kiwi"]}`, no givens.
5. **Difficulty 5.** "In Tariq's puzzle, shapes that look alike stand for the same number. Which number is the
   circle?"
   Picture: shapes — row 1: red triangle + blue circle + blue circle = 530; row 2: red triangle + red triangle
   + red triangle + blue circle = 890; row 3: blue circle = ?. Solution: 5 × blue circle = 700, blue
   circle = 140, red triangle = 250.
   Answer: 140 (3 × 530 = 1590 for 3 triangles and 6 circles, 1590 − 890 = 700 for 5 circles, 700 ÷ 5 = 140).
   Options: 140, 250, 265, 360, 700.
   Trap: 360 (compared-unlike: takes row 1 from row 2, though both shapes differ, and gives the 360 to one
   circle); 265 (missed-case: leaves out the triangle and halves 530); 250 (answered-other-question: gives the
   triangle); 700 (stopped-early: gives the 5 circles).
   Given: `{"ask": "value"}`, no givens.

## Mistakes
- compared-unlike: takes one row or balance from the other though two kinds differ, and gives the whole
  difference to one of them.
- swapped-once: puts the several things in place of one in a single place, and leaves the other places.
- stopped-early: gives the things that are left over together, the first weight found, or what the pan must hold
  in all.
- missed-case: leaves out a thing that stands beside the others, or one of the things alike when it shares.
- wrong-operation: shares a total by the number of all the things, or adds two totals where it should take one
  away.
- answered-other-question: gives the other thing, or a weight on the way that the task does not ask.
- pairs-not-halved: adds three pairs and forgets that each thing is in two of them.
- units-mixed: takes grams from kilograms as if they were one unit, 2 less 400.

## Ways
- cross-out-the-same: lays one equality under the other and crosses out what stands in both; what is left is
  worth the difference. The goal of the topic.
- swap: puts several things in place of the one they equal, everywhere it stands, until one kind is left. The
  goal where a row tells one thing by another.
- add-all-pairs: adds the three pairs and halves the sum for all three. Good as a step on the way.
- chain: takes the thing just found back to the first row or balance, and finds the next one there.
- draw: draws one row under the other, thing under thing, and joins what is alike.
- try: puts the numbers found back into both rows. Good for checking.

## How to explain
No row tells you one thing alone, so do not look at one row. Lay the second under the first and compare them.
What stands in both? Cross it out in both. Now look at what is left: only those things make the second total
larger, so they are worth the whole difference. Share it among them. Then go back to the first row with what you
have found. If a row says that one shape is as much as several others, draw them in its place, and look whether
it stands somewhere else too. If two kinds are different, make one of them alike first: take a whole row two or
three times.

## Pictures
- balance draws one or two balances with weights, each `{left, right, tilt, label}`, labelled "1" and "2". A
  pan holds up to 8 things, four in a row: objects, coloured squares for parcels, or weights. On a phone the
  number on a weight is small, so a weight of the statement's picture has at most three digits, "760 g" or "12
  kg"; larger ones are told in words, stand in rows of shapes, or stand on the one balance of a solution. Three
  balances only as swaps with no weights, at most five things a pan, or as pairs, two things and one weight.
- The third balance, the one to make level, is told in words: the picture shows the two that decide.
- shapes draws rows only, two to five with the asked one, of at most 10 items, a sign being an item too: four
  shapes and a total are 9, and five shapes and a total do not fit, so larger counts stand on a balance or in
  words. Each kind has a shape and a colour of its own, named by the shape. Totals go to 10 000 where two
  kinds, or three kinds in pairs, stand in the rows. Where every row holds three kinds the totals stay at 200 or
  less: the solver stops after 200 000 tries.
- About one task in four has no picture. Its hidden scene is the balance its sentences tell, and the statement
  names every thing of it by the picture's word: "pot of honey", "loaf of bread".
- The picture and its words name what stands on each pan and in each row, never what one thing weighs unless
  it stands alone, never the difference of two totals. No question is read off.
- The solution's picture draws the balance or the row that is left after crossing out, "5 × ● = 700" where the
  shapes are more than four, or the numbers found. A number on its shape (`label`) has at most two characters;
  a larger one is a row of its own, "● = 140".

## Questions
- `weight-of` (balance): what the things of `of` weigh together, or by how much they weigh more than those of
  `than`; question `{"ask": "weight-of", "of": [...], "than": [...], "unit": "g"}`, `of` and `than` 1 to 8
  things, repeats counted, `than` and `unit` optional; givens none. It reads every balance and every weight on
  the pans, "760 g" or "2 kg", from 1 to 10 000, and solves the level balances exactly, so two equalities where
  no thing stands alone are proved. The answer {number}, in whole grams or, with `unit` "kg", kilograms. Not
  proved: an answer that is not whole or not above 0, balances that leave the asked weight open. Refused: a
  thing asked that is on no balance, a weight written another way. Example 4 gives 500.
- `how-many` (balance): how many of `of` weigh as much as the things of `balance`, 1 to 8, repeats counted;
  givens none; reads every balance; the answer {number}. For swaps with no weight on any pan alone. It tries
  weights from 1 to 12 for up to four different things: the heaviest is at most 12 of the lightest. A count
  that is not whole is not proved. Example: a melon levels 2 pears and a strawberry, a pear levels 3
  strawberries; 2 melons weigh as much as 14 strawberries.
- `value` (shapes): the number of the shape of the asked row, `shape = ?`; no members, no givens; reads every
  row of shapes and whole numbers with +, −, × and one "="; the answer {number}. Every shape of the rows must
  come out as one whole number, from 1 to the largest number shown, or to 20 where none is larger; a row that
  leaves another shape open proves nothing.
- `row-value` (shapes): the total of the asked row of shapes joined by +, `▲ + ● = ?`; the same rules, so the
  shapes one by one must be decided too, though the task needs only their sum. Four things in pairs, where none
  can be known alone, are therefore a balance's, by `weight-of`: pairs of 300, 400 and 330 g leave 370 g.
- What the solvers do not prove, the words must tell: that things of one kind weigh the same, and what stands on
  a third balance. Of a jar half full, the scene holds the empty jar and the halves as things of their own: a
  full jar is the jar and two halves.

## Not allowed
- a row or a balance that gives one thing at once where that is the whole task; three pairs, or three
  pairs and one more shape made of them, with nothing after; one swap for one thing: grade 3 asks those;
- which thing is the heaviest, a tie, or "it cannot be told";
- the number of things told as a total of its own, "12 tickets cost 90 coins": legs-and-ears;
- a table of shapes, or lines that share a place: number-puzzles;
- more than three balances, four kinds of thing or shape, or five rows;
- a weight on a pan where `how-many` is asked; half a gram; a total to share that needs a number of two digits
  other than whole tens to divide by;
- more than one change of units in a task, and any but 1 kg = 1000 g;
- × mixed with + or − on one side of "=", brackets, letters for the shapes, a shape times itself;
- a whole row that must be taken two or more times before difficulty 5, and one taken more than three times;
- the words "take the first from the second" or "cross out" in the statement: that is the key step;
- people on a balance, a child's own weight, or an animal weighed in an unkind way.
