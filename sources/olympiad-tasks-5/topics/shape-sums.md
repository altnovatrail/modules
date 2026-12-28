---
id: shape-sums
title: Equalities of shapes and letters
prerequisites: [compare-groups]
kinds: [balance, shapes]
picture: 65
solver: [balance, shapes]
questions: [weight-of, value, row-value]
read_off: []
answer: number
limits: {balances: 4, shape-kinds: 4, shape-rows: 5}
---

## Idea
Several equalities, and none of them tells one thing alone. The new step is to add ALL of them at once. A cap and a scarf cost 30, a scarf and gloves 50, a cap and gloves 40: together 120, and every thing stands in it twice, so the three cost 60. Only then does a single thing come out: 60 − 50 = 10 for the cap. The number to share by is not always 2: when each of four parcels stands in three of four sums, the total is three times all of them; when the first row holds ▲ once and ● twice, the second ● once and ■ twice, the third ■ once and ▲ twice, it is three times again. The olympiad step is to see how often each thing stands in the whole, before anybody asks what one is worth: sometimes one alone cannot be known, and all of them together can.

The second step is to set two equalities line against line: if 3 × x + y = 40 and x + y = 18, the first holds 2 more x and nothing else, so 2 × x = 22. A letter is a number that does not change through the whole task, a small x, y or n, and it is treated as a shape is. A balance with things and a number on both pans is an equality too: what stands on both pans is taken off both, and it stays level. No letter is carried over the "=".

Grade 4 keeps two balances that differ in one kind, one swap, a row taken two or three times, and four things of which two pairs are known; grade 3's three pairs come back as a first rung, with letters or prices. Which of like things is another one is weighings'; a figure whose lines share places is number-puzzles'; a letter for a DIGIT is missing-digits'; amounts told as "3 times as many" are compare-groups'.

## The learner can
- count how often each thing stands in all the equalities together;
- add them all and share by that count, 2, 3 or 4;
- find one thing from the sum of all and one equality;
- read `3 × x` as three of the same number, and use a letter as a shape;
- set two equalities line against line and say what the difference is worth;
- take the same things and the same number off both pans;
- find the sum of all where one thing alone stays unknown;
- put the numbers found back into every equality.

## Harder
- three pairs told by letters or prices, all three together (1) → one of the three (2) → how much more one is than another, or two of one and one of another (3)
- one of a kind and two of the next: in two sums, twice each (1, 2) → in a ring of three, three times each (3) → four things, each in three sums (3) → counts of 1 and 3 that add up to 4 each, no thing alone to be known, told in words over a hidden `balance`, for a row of `shapes` has no room (4, 5)
- three things two at a time, then those three with two more of a fourth kind, one of the fourth asked (4)
- two rows with a letter, the difference one letter (1) → two or three of it (2) → the letter that is the same in both asked (2, 3)
- things on one pan (1, 2) → the same thing and a number on both pans of one balance, more than one kind of thing or a weight on each pan (2, 3) → such a balance beside a plain one (4)
- hundreds of grams (1 to 3) → kilograms on one balance and grams on another (3) → the sum is a step on the way, then a basket or a price (4, 5)
- of the 26 tasks about 12 of adding all, 8 of line against line, 6 of both pans; 17 show a picture, 10 of them balances and 7 rows.
- things to change the story: toys, parcels, fruit in a basket, jars, books and notebooks, prices of three things, lengths of three ribbons, points of three rounds, a number lock, a secret of a robot.

## Examples
1. **Difficulty 1.** "Both balances are level, and toys of one kind weigh the same. How many grams do one drum, one rocket and one teddy bear weigh together?"
   Picture: `balance` — two level balances, one on a line: 2 drums and a rocket against 520 g; a rocket and 2 teddy bears against 680 g. Solution's: a drum, a rocket and a teddy bear against 600 g, level.
   Answer: 600 (520 + 680 = 1200, each kind is in it twice, 1200 ÷ 2 = 600; what one drum weighs cannot be known).
   Options: 160, 200, 400, 600, 1200.
   Trap: 160 (wrong-operation: takes one balance from the other in place of adding them); 200 (parts-miscounted: shares 1200 by all the 6 toys); 400 (parts-miscounted: shares 1200 by the 3 kinds); 1200 (pairs-not-halved: forgets that each kind is there twice).
   Given: solver `balance`, `{"ask": "weight-of", "of": ["toy.drum", "toy.rocket", "toy.teddy"]}`, givens none.
2. **Difficulty 2.** "In a puzzle x and y stand for two numbers, and the same letter is always the same number. Here is what we know: 3 × x + y = 62 and x + y = 28. Which number is y?"
   No picture. Hidden scene: `shapes` — rows 3 × x + y = 62, x + y = 28 and y = ?. Solution's: 2 × x = 34, x = 17, y = 11.
   Answer: 11 (the first row has 2 more x, 62 − 28 = 34, so x = 17, and y = 28 − 17 = 11).
   Options: 11, 14, 17, 34, 45.
   Trap: 14 (wrong-operation: halves 28 as if x and y were alike); 17 (answered-other-question: gives x); 34 (stopped-early: gives the two x together); 45 (swapped-once: takes one 17 off 62, though x stands there three times).
   Given: solver `shapes`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "Every shape stands for a number, and the same shape is always the same number. Which number belongs in the last row?"
   Picture: `shapes` — rows: red triangle + blue circle + blue circle = 55; blue circle + green square + green square = 73; green square + red triangle + red triangle = 52; red triangle + blue circle + green square = ?. Solution's: rows 180 ÷ 3 = 60 as "3 × 60 = 180", and the last row with 60.
   Answer: 60 (55 + 73 + 52 = 180 holds each shape three times, 180 ÷ 3 = 60).
   Options: 26, 47, 60, 90, 180.
   Trap: 26 (answered-other-question: gives the square alone); 47 (answered-other-question: gives the circle and the square, without the triangle); 90 (parts-miscounted: halves, as for three pairs, though each stands there three times); 180 (stopped-early: gives the three rows together).
   Given: solver `shapes`, `{"ask": "row-value"}`, givens none.
4. **Difficulty 4.** "Both balances are level. All the books weigh the same, and so do all the notebooks. How many grams does one book weigh?"
   Picture: `balance` — balance 1, level: 3 books on the left; a book, 2 notebooks and two weights, 150 g and 50 g, on the right; balance 2, level: a book and a notebook on the left, 380 g on the right. Solution's: a book against a notebook and 100 g; then 2 notebooks and 100 g against 380 g.
   Answer: 240 (one book off both pans leaves 2 books against 2 notebooks and 200 g, so a book is a notebook and 100 g; then 2 notebooks and 100 g are 380 g, a notebook is 140 g, a book 240 g).
   Options: 100, 140, 190, 240, 290.
   Trap: 100 (stopped-early: gives how much heavier a book is than a notebook); 140 (answered-other-question: gives a notebook); 190 (wrong-operation: halves 380 as if both weighed the same); 290 (parts-miscounted: takes the 200 g for the gap of one book, though it is the gap of two, 580 ÷ 2).
   Given: solver `balance`, `{"ask": "weight-of", "of": ["thing.book"]}`, givens none.
5. **Difficulty 5.** "Fruits of one kind weigh the same. One tangerine, 2 apples and 3 mangoes weigh 1400 grams. Three tangerines, 2 apples and 1 mango weigh 1000 grams. A basket with one tangerine, one apple and one mango in it weighs 950 grams. How many grams does the empty basket weigh?"
   No picture. Hidden scene: `balance` — three level balances, the fruits of the first two sentences against 1400 g and 1000 g, a basket, a tangerine, an apple and a mango against 950 g. Solution's: a tangerine, an apple and a mango against 600 g; a basket and a weight of 600 g against 950 g.
   Answer: 350 (1400 + 1000 = 2400 holds each fruit four times, 2400 ÷ 4 = 600 for one of each, 950 − 600 = 350; what one apple weighs cannot be known).
   Options: 150, 350, 550, 600, 1550.
   Trap: 150 (parts-miscounted: shares 2400 by the 3 kinds of fruit, 950 − 800); 550 (compared-unlike: takes 1000 from 1400 and gives the 400 to the three fruits); 600 (stopped-early: gives the three fruits); 1550 (wrong-operation: adds the fruits to the 950 in place of taking them off).
   Given: solver `balance`, `{"ask": "weight-of", "of": ["thing.basket"]}`, givens none.

## Mistakes
- pairs-not-halved: adds all the pairs and gives that sum, though each thing is in two of them.
- parts-miscounted: shares the sum of all by the number of things, of kinds or of rows, not by how often each kind stands in it, or gives the gap of two things to one.
- wrong-operation: takes two rows apart where they are to be added, adds where something is to be taken off, or halves two unlike things.
- compared-unlike: takes one row from another though more than one kind differs, and gives the difference to one kind or to one of each.
- swapped-once: puts the number found in one place, though the thing stands there several times.
- stopped-early: gives the sum of all the rows, the things left over together, or the sum of all where one is asked.
- answered-other-question: gives the other thing or letter, or two things where three are asked.
- units-mixed: puts 2 kg beside 1500 g as if they were one unit, or answers in the other one.

## Ways
- add-all-pairs: adds all the equalities, counts how often each thing stands in the whole, and shares by that. The topic's own way.
- cross-out-the-same: sets two rows, or the two pans of one balance, line against line and takes off what stands in both.
- swap: puts what is equal in the place of a thing, everywhere it stands.
- chain: goes on from the thing just found to the row where one other is left.
- try: puts the numbers found into every row and sees whether all of them hold.

## How to explain
Do not hunt for one thing first. Put all the rows in one large heap and count: how often does each thing stand in it? If each stands there equally often, the heap is so many times one of each, and you can share it. Now you know all of them together, and any row will tell you who is missing in it. If the rows are not made like that, set two of them line against line. Cover what is the same in both. What you still see makes the whole difference. A letter is only a name for a number: treat it as a box you cannot open yet.

## Pictures
- `balance` shows one to four level balances. A pan holds up to 8 things, a weight counted as one: up to four stand in one row, five or six in rows of three, seven or eight in rows of four. Three side by side are the most for a phone, so a pan that is drawn, in the solution too, holds one, two, three, five or six things, never four, seven or eight; two or three kinds, and a weight of at most three digits, "350 g" or "2 kg". Balances stand one under another, `"perLine": 1`, four of them too: two on a line are too small to read. Things that look alike weigh the same, and the statement says so.
- A balance whose weights have no unit, for prices, points, lengths or letters, says "1 weight of 50" in its words. So it is always a hidden scene, and the statement tells the story in words.
- `shapes` shows rows alone, two to five with the asked one, of at most 10 items, a sign being one: "3 × x + y = 62" has 7. Each kind has a shape and a colour of its own; a letter stands as a letter. Shapes and letters do not mix in one picture. A total has at most 5 characters; for a phone three digits.
- Of the 26 tasks 17 show a picture. The others tell their equalities in words or in letters, and the statement names each thing by the picture's word: "teddy bear", "book", "tangerine".
- The picture's words name what stands on each pan and in each row and never how often a thing stands in all, the sum of the totals, or a difference. Nothing is read off.
- The solution's picture draws the heap of all, or what is left when the same is taken off, as one more balance or row.

## Questions
- `weight-of` (balance): what the things of `of` weigh together, or by how much more than those of `than`; `{"ask": "weight-of", "of": [...], "than": [...], "unit": "g"}`, `of` and `than` 1 to 8 things, a thing named twice counted twice, `than` and `unit` optional; givens none. It reads every balance, takes every level one as an equality and solves them exactly, so a sum is proved where one thing alone stays open: two rows of 1, 2, 3 and 3, 2, 1 fruits give one of each. Answers `{number}`, grams, or kilograms with `unit` "kg"; "2 kg" and "1500 g" may stand in one scene. A weight may also be a bare whole number from 1 to 10 000, `{"weight": "50"}`, for prices, points, lengths and letters, a letter being a card, `{"card": "x"}`; then all the weights of the scene are bare, the answer is the bare number and `unit` is refused. Not proved: an answer left open, not whole or not above 0. Refused: a thing that is on no balance, a weight written another way, a bare weight beside one with a unit. Examples: four toys, three at a time, against 900, 1000, 1100 and 1200 g: all four weigh 1400 g; a pencil and a notebook against 50, a notebook and a ruler against 70, a pencil and a ruler against 60: all three are 90.
- `value` (shapes): the number of the shape or the letter of the asked row, `▲ = ?`; `row-value` (shapes): the total of the asked row, shapes, numbers times a shape and whole numbers joined by +, `▲ + ● + ■ = ?` or `2 × ▲ + ● = ?`. No question members, no givens; both read every row, of +, −, × and one "=", × before + and −; answer `{number}`. Every kind is a whole number from 1. Rows with no kind times a kind are solved exactly, with no largest number, and the order of the rows and of the kinds in them changes nothing. `value` is proved when the rows fix every kind; `row-value` when they fix the total, though they leave a single kind open: ▲ + ● = 30, ● + ■ = 40, ■ + ♥ = 50 give ▲ + ♥ = 40, and 5 × ▲ + ● + ■ = 231, 2 × ▲ + ● + ■ = 117 give ● + ■ = 41. Rows with a kind times a kind are searched, up to 200 000 tries, and prove a total only when every kind comes out as one number.
- A letter (shapes) stands in the place of a shape in `value` and `row-value`: a number item of one small letter, `{"number": "x"}`, of x, y, n and k, the same number in every row. The asked row holds the letter alone, `y = ?`, or a sum, `x + y + n = ?`. The rows alone must fix it: x + y = 2 does not prove that x is 1. Refused: another letter, a letter and a shape in one scene, a letter times a letter. Example: 3 × x + y = 62, x + y = 28, y = ? gives 11.
- What no solver proves, the words tell: that the same letter is the same number, that things of one kind weigh or cost the same, that a basket is the same basket.

## Not allowed
- grade 4's own tasks alone: two balances that differ by things of one kind with nothing on the other pan, one thing swapped for another, two rows of shapes of which one is taken several times; the fourth pair from three pairs told; grade 3's three things weighed two at a time, all three asked, in grams and with nothing more, and one kind of thing on both pans with one weight;
- an equation solved by moving a term, "solve for x", a letter times a letter, a letter on both sides of one "=", brackets;
- a letter for a digit, AB for a number of two digits: missing-digits'; the letters a, i, l and o, and more than three letters in a task;
- a letter without the sentence that says what it stands for; "different letters are different numbers", which this topic does not need;
- the words "add them all", "twice in all", "cross out", "take off both" in the statement: they are the key step;
- a sum that how often each thing stands does not share exactly, a weight or a number that is not whole or not above 0;
- a tipped balance, which is the heaviest, "it cannot be told"; the odd one among like things: weighings';
- more than four balances, four kinds, five rows or one change of units, 1 kg = 1000 g;
- prices in a real currency, a shop that cheats, people or animals on a balance.
