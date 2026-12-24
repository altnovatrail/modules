---
id: shape-sums
title: Balances and shape numbers
prerequisites: [equal-groups]
kinds: [balance, shapes]
picture: 80
solver: [balance, shapes]
questions: [weight-of, how-many, heaviest, lightest, value, row-value]
read_off: []
answer: both
limits: {balances: 3, shape-kinds: 4, shape-rows: 5}
---

## Idea
A level balance is a sum: both pans weigh the same. A row of shapes, "▲ + ● = 12", is a sum too, and the
same shape always stands for the same number. Grade 2 found one thing after another, from the row that holds
one kind alone. The new step of grade 3 is a set of facts where no row can be read alone, so the facts are
added first. Say A and B make 8, B and C make 5, A and C make 7. All three pairs make 20, and each of A, B
and C is in two of them. So A, B and C together are half of that, 10. Take a pair away and the third is
left: C is 10 − 8 = 2. Two rows may be added in the same way: ▲ + ▲ + ● = 20 and ▲ + ● + ● = 16 hold three
triangles and three circles, 36, so ▲ + ● = 12. The balances of grade 2 go on here: a line of what is
heavier than what, the same thing taken off both pans, a thing swapped for what balances it; new are a group
against a group ("3 pears weigh as much as 2 mangoes"), weights in grams and kilograms on the pans, and what
must be added to level them. Lines of numbers that cross in a shared place belong to number-puzzles, and a
letter for a digit to missing-digits.

## The learner can
- add three pairs, halve the sum for all three things, and take a pair away for the third;
- add two rows that hold the same shapes in other counts and share the sum into equal sets;
- take a pair of shapes away from a row of three to find the third;
- read "4 × ▲ = 36" and share the total by 4;
- read a pan with fruit and weights in grams, take the weights off, and share the rest;
- change 1 kilogram into 1000 grams before taking away;
- swap groups: when 3 pears balance 2 mangoes, find what balances one pear, then any number of pears;
- say how many grams level two pans, or how much heavier one thing is than another;
- join tipped and level balances into one line, and say when they do not decide.

## Harder
- one row with ×, then one more row (1) → a pair and a row of three (2) → three pairs (3) → three pairs,
  then a fourth shape made of them (4, 5)
- what do the three make together (3) → what is one of them (3, 4) → two rows with two shapes in other
  counts, nothing alone in a row (4, 5)
- one thing and a weight against a weight (1) → two or three alike and a weight (2) → grams on one pan and 1
  kilogram on the other (2, 3) → two balances, the first found used in the second (3, 4)
- which is heavier through two level balances (1, 2) → tipped and level mixed, things against several things
  (3) → the balances leave a tie, "It cannot be told" (4)
- one thing swapped for a group (2) → a group for a group, then shared (3, 4) → three balances, the same
  thing taken off both pans first (5)
- what does it weigh (2) → how much must be added to level the pans (3) → how much heavier (3, 4)
- the pool, about: 6 tasks of pairs and added rows, 4 of other rows, 5 of grams, 3 of swaps, 3 of heavier
  and lighter, the reference tasks among them.

## Examples
1. **Difficulty 1.** "The same shape always stands for the same number. Which number is the circle?"
   Picture: shapes — row 1: 4 × red triangle = 36; row 2: blue circle − red triangle = 25; row 3: blue
   circle = ?. Solution: the rows with 9 on each triangle and 34 on the circle.
   Answer: 34 (36 ÷ 4 = 9, 25 + 9 = 34). Options: 9, 16, 25, 34, 57.
   Trap: 9 (stopped-early: gives the triangle); 16 (wrong-operation: takes 9 from 25, though the circle is
   the bigger one); 25 (answered-other-question: gives how much more the circle is); 57 (wrong-operation:
   takes 4 from 36, not shares by 4, then adds 25).
   Given: `{"ask": "value"}`, no givens; number options.
2. **Difficulty 2.** "The two pineapples weigh the same. How many grams does one pineapple weigh?"
   Picture: balance — one level balance: 2 pineapples and a weight of 200 g on the left pan, a weight of 1
   kg on the right. Solution: 1 pineapple against a weight of 400 g, level.
   Answer: 400 (1000 − 200 = 800, 800 ÷ 2 = 400). Options: 200, 400, 500, 600, 800.
   Trap: 800 (stopped-early: gives both pineapples); 500 (missed-case: leaves out the small weight and
   halves 1000); 600 (wrong-operation: adds the 200, then halves 1200); 200 (answered-other-question: gives
   the small weight beside them).
   Given: `{"ask": "weight-of", "of": ["fruit.pineapple"]}`, no givens; number options.
3. **Difficulty 3.** "Three parcels are weighed two at a time. The red and the blue parcel weigh 240 grams
   together. The blue and the green parcel weigh 160 grams together. The red and the green parcel weigh 200
   grams together. How many grams do all three parcels weigh together?"
   No picture. Hidden scene: balance — three level balances: a red square and a blue square against a weight
   of 240 g; blue and green against 160 g; red and green against 200 g. Solution: all three parcels against
   300 g, level.
   Answer: 300 (240 + 160 + 200 = 600, 600 ÷ 2 = 300). Options: 140, 240, 300, 400, 600.
   Trap: 600 (pairs-not-halved: each parcel is counted two times); 400 (pairs-not-halved: adds the first two
   pairs, the blue parcel two times); 240 (missed-case: leaves the green parcel out); 140
   (answered-other-question: gives the red parcel alone).
   Given: `{"ask": "weight-of", "of": [{"shape": "square", "color": "red"}, {"shape": "square", "color":
   "blue"}, {"shape": "square", "color": "green"}]}`, no givens; number options.
4. **Difficulty 4.** "How many strawberries weigh as much as 5 pears?"
   Picture: balance — balance 1, level: 3 pears on the left, 2 mangoes on the right; balance 2, level: 1
   mango on the left, 6 strawberries on the right. Solution: 5 pears against 20 strawberries, told in words,
   and 1 pear against 4 strawberries drawn, level.
   Answer: 20 (2 × 6 = 12 for 3 pears, 12 ÷ 3 = 4, 5 × 4 = 20). Options: 4, 12, 20, 30, 60.
   Trap: 4 (stopped-early: gives one pear); 12 (answered-other-question: gives 3 pears); 30
   (answered-other-question: gives 5 mangoes); 60 (missed-case: gives the 12 strawberries to each pear,
   leaving out that they balance 3).
   Given: `{"ask": "how-many", "of": "fruit.strawberry", "balance": ["fruit.pear", "fruit.pear",
   "fruit.pear", "fruit.pear", "fruit.pear"]}`, no givens; number options.
5. **Difficulty 5.** "The same shape always stands for the same number. Which number is the star?"
   Picture: shapes — row 1: red triangle + blue circle = 26; row 2: blue circle + green square = 22; row 3:
   red triangle + green square = 32; row 4: yellow star + yellow star = red triangle + blue circle + green
   square; row 5: yellow star = ?. Solution: the rows with 18, 8, 14 and 20 on the shapes.
   Answer: 20 (26 + 22 + 32 = 80, 80 ÷ 2 = 40, 40 ÷ 2 = 20). Options: 16, 18, 20, 24, 40.
   Trap: 40 (stopped-early: gives two stars); 16 (missed-case: halves 32, the row without the circle); 24
   (pairs-not-halved: adds the first two rows, the circle two times, and halves 48); 18
   (answered-other-question: gives the triangle).
   Given: `{"ask": "value"}`, no givens; number options.

## Mistakes
- pairs-not-halved: adds all the pairs and forgets that each thing is in two of them, or adds two pairs with
  the thing they share counted twice.
- stopped-early: gives two or three things where one is asked, the first shape found, or what one pear
  balances.
- missed-case: leaves out a thing or a weight on a pan, a shape of a row, or one of the things alike when it
  shares.
- wrong-operation: adds a weight that is to be taken off, takes away where the total is shared by ×, or
  turns "more" round.
- misread-balance: takes the higher pan for the heavier side, or a level balance for a tipped one.
- answered-other-question: gives another thing's weight or another shape's number.
- units-mixed: takes 1 kilogram less than 200 grams, or adds and takes away kilograms and grams as one unit,
  200 − 1.

## Ways
- add-all-pairs: adds the three pairs, halves the sum for all three things together, then takes a pair away
  for the one left. The goal of the topic.
- swap: puts a thing or a group in place of what it equals, or takes the same off both pans or both sides of
  "=". The goal for balances.
- chain: finds one thing, writes its number everywhere, and reads the next row or balance; or joins tipped
  balances into one line.
- try: tries a number for one shape and checks every row. Good for two rows and for checking.
- draw: draws the pairs one under another and joins what is alike, so that two of each show.

## How to explain
Look for a row or a balance that you can read alone. If there is none, do not guess: add the facts. Write
the three pairs one under another and look at what you have now. Every parcel is there two times! So the sum
is two sets of all the parcels, and one half of it is one set. Now cover a pair with your hand: what is left
is the third parcel. On a balance, first make the units the same, all in grams. Then take the small weights
off both sides, and only then share what is left among the things that are alike.

## Pictures
- balance draws one to three balances, each `{left, right, tilt, label}`, labelled "1" to "3" when there are
  two or more. A pan holds up to 8 things: objects, coloured squares for parcels, or weights `{"weight":
  "200 g"}`, whole grams or whole kilograms, at most three weights a pan, 50 g to 1 kg each, or 1 kg to 10
  kg. A picture with weights shows at most two balances, for on three the numbers on the weights get too
  small: three pairs in grams are told in words. Three balances hold at most five things a pan.
- shapes draws rows only, one to five with the asked one, of at most 10 items, joined by +, − and =; ×
  stands only as "number × shape" or a shape × itself, alone on its side of "=". Each kind of shape has a
  shape and a colour of its own, and the statement names it by its shape. The numbers of rows have no unit:
  grams are always on a balance.
- The first row of shapes holds one or two kinds, each later row one new kind at most. With three kinds told
  in pairs alone the totals stay at 300 or less: the solver tries every number and stops after 200,000
  tries.
- The hidden scene of a task in words is the balance its sentences tell, parcels as coloured squares. About
  one task in five has no picture: pairs weighed together, a swap told in words.
- The picture and its words tell each pan and each row, never what one thing weighs unless a pan shows it
  alone, never a sum of pairs, and never the balance that answers. No question is read off.
- The solution picture draws the balance reached, or the rows with each number on its shape (`label`).

## Questions
- `weight-of` (balance): what the things of `of` weigh together, in whole grams; question
  `{"ask": "weight-of", "of": ["fruit.pineapple"]}`; `of`, 1 to 8 things, repeats counted; `than`, optional,
  1 to 8 things: then the answer is how many grams `of` weighs more than `than`; both name things that are on
  the balances, a weight as its pan writes it: "1 kg", not "1000 g"; `unit`, "g" when left out, or "kg": then
  the answer is in whole kilograms. Givens none. It reads every balance: `{"weight": "200 g"}` and
  `{"weight": "1 kg"}`, a whole number from 1 to 1000, a space and g or kg, as that many grams; each level
  balance is an equation, solved exactly, things alike weighing the same, and a thing not asked may weigh
  part of a gram. The answer {number}. No proof, and so no option that matches, "It cannot be told" neither:
  when no weights above 0 agree with every balance, when the level balances leave the sum asked open or do
  not settle by how much a tipped one tips, or when the answer is not whole or not above 0. Refused: a weight
  written another way, an empty place or a second "?" on the pans, or a thing or weight asked that is on no
  balance. Example 2 gives 400, example 3 gives 300; a melon level with 800 g and tipped against 500 g,
  `{"ask": "weight-of", "of": ["fruit.melon"], "than": [{"weight": "500 g"}]}`, gives 300.
- `how-many` (balance): how many of `of` weigh as much as the things of `balance` (1 to 8, repeats counted);
  givens none; reads every balance, none with a weight on it; the answer {number}. It tries weights from 1
  to 12 for up to four different things, so no thing weighs more than 12 of the lightest; a count that is
  not whole proves nothing.
- `heaviest`, `lightest` (balance): the heaviest or lightest thing on the balances; no members, no givens;
  reads every balance, none with a weight on it; the answer {thing}; where a tie or two things are possible,
  "It cannot be told". With three things on the balances the other options are "They weigh the same" and "It
  cannot be told".
- `value` (shapes): the number of the shape of the asked row, `shape = ?`; no members, no givens; reads
  every row, and refuses labels, towers, piles and tables; the answer {number}. Rows that leave the
  asked shape two numbers or more prove no number, and "It cannot be told" matches; rows that leave only
  another shape open prove nothing.
- `row-value` (shapes): the total of the asked row of shapes joined by +, `▲ + ● = ?`; the same, the answer
  {number}.

## Not allowed
- a task that only reads one shape and then the next with + and −, as in grade 2: the step is a sum of
  facts, ×, a group for a group, or weights with units;
- a table of shapes, or lines that cross or share a place: number-puzzles;
- more than three balances, four kinds of shape, or five rows; more than four different things on the
  balances;
- a weight on a balance where `how-many`, `heaviest` or `lightest` is asked: that solver does not read
  grams;
- a sum on the way, an option or a weight above 1000 grams, or a half gram; a total to halve or to share
  that is no fact of the times tables, nor whole tens or hundreds of one: three pairs may make 18, 80, 160
  or 600, never 34, 50 or 900;
- a shape whose number is above the largest number the rows show, or above 20 where none is larger: the
  solver never tries it;
- grams and kilograms both on one balance with any change but 1 kg = 1000 g, or two changes in a task;
- × mixed with + or − on one side of "=", a shape times another shape, ÷, brackets, < or >;
- the hint "each parcel is weighed two times" in the statement: that is the key step;
- one odd ball among balls that look alike: it stays with grade 2;
- people on a balance, or an animal weighed in an unkind way.
