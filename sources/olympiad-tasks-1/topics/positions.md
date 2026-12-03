---
id: positions
title: Left, right, above, below
prerequisites: []
kinds: [line, grid]
picture: 100
solver: [order, grid]
questions: [next-to, two-steps, between, at-place, place-of, how-many-beside, at-cell, their-side]
read_off: [next-to, at-cell]
answer: both
limits: {board-side: 4, in-order: 7, asks:their-side: {most: 0, until: 4}}
---

## Idea
Toys stand in a row on a shelf, animals in a queue, fruit in the squares of a
box. The learner says what stands just left or right of a thing, or just above
or below it; what stands between two things and how many; which thing is
third from the right; how many things lie above another; and what stands in a
given row and column. The olympiad steps are to count from the end the
question names, not the one the eye starts at, to leave the two ends out when
counting what is between them, to take two steps in turn — "under the thing
left of the lemon" —, and to see that a child who faces us has their left hand
on our right. Joining clues into an order is ordering; walking to a goal is paths.

## The learner can
- tell left from right and above from below on a picture;
- say what stands just beside a thing, on the side asked;
- count places from the left and from the right of a row;
- count the things between two things, leaving those two out;
- take two steps in turn: first to the thing beside, then beside that one;
- count the things on one side of a thing, in its row or its column;
- find a square by its row and its column;
- see that a child facing us has their left hand on our right.

## Harder
- a row of four → of seven → squares of 3 by 3 → of 4 by 4
- counting from the left → from the right
- one step → two steps in turn
- what stands beside → what stands between → how many stand on one side
- a thing seen from where we stand → from a child who faces us (difficulty 5)

## Examples
1. Difficulty 1. "Which animal stands just right of the cat?"
   Picture: line — a row from the left: dog, cat, rabbit, hen, duck. A read-off task.
   Given: `{"ask": "next-to", "of": "animal.cat", "side": "right"}`, givens none;
   thing options.
   Answer: rabbit. Options: dog, rabbit, hen, duck, cat.
   Trap: dog (reversed-relation: looked to the left); hen (wrong-part: went two
   places); duck (wrong-end: took the right end of the row); cat
   (answered-other-question: named the thing asked about).
2. Difficulty 2. "Which toy is second from the right?"
   Picture: line — a row from the left: teddy, ball, car, doll, kite, drum.
   Given: `{"ask": "at-place", "from": "right"}`, givens `{"place": 2}`; thing options.
   Answer: kite. Options: ball, doll, kite, drum, car.
   Trap: ball (wrong-end: counted from the left); drum (off-by-one: took the
   first from the right); doll (off-by-one: took the third); car (wrong-end and
   off-by-one: the third from the left).
3. Difficulty 3. "How many toys stand between the ball and the doll?"
   Picture: line — a row from the left: drum, ball, kite, car, teddy, doll, yo-yo.
   Given: `{"ask": "between", "of": ["toy.soccer-ball", "toy.doll"], "count": true}`,
   givens none; number options.
   Answer: 3. Options: 2, 3, 4, 5, 7.
   Trap: 5 (off-by-one: counted the ball and the doll too); 4 (off-by-one:
   counted one end); 2 (off-by-one: missed one); 7 (counted-the-picture-not-the-question:
   counted the whole row).
4. Difficulty 4. "What lies just below the fruit left of the lemon?"
   Picture: grid — 3 by 3 squares: row 1 apple, pear, lemon; row 2 tangerine, kiwi,
   banana; row 3 melon, peach, mango.
   Given: `{"ask": "two-steps", "of": "fruit.lemon", "steps": ["left", "down"]}`,
   givens none; thing options.
   Answer: kiwi. Options: kiwi, pear, banana, peach, tangerine.
   Trap: pear (stopped-early: stopped after the first step); banana (skipped-a-step:
   went down from the lemon); peach (off-by-one: went down two squares);
   tangerine (wrong-part: went two squares left).
5. Difficulty 5. "The children face us. Who stands on Ana's left?"
   Picture: line — five children facing us, from our left: Leo, Raj, Ana, Mei, Tom.
   Given: `{"ask": "their-side", "of": "Ana", "side": "left"}`, givens none; text options.
   Answer: Mei. Options: Leo, Raj, Ana, Mei, Tom.
   Trap: Raj (own-left: took our left for Ana's); Leo (own-left: took our left,
   and went two places); Tom (wrong-part: went two places); Ana
   (answered-other-question: named the child the question starts from).

## Mistakes
- reversed-relation: looks to the left for right, or above for below.
- wrong-end: counts places from the other end of the row, or the other side of the squares.
- off-by-one: counts the thing itself or the two ends, or one place too far or too short.
- wrong-part: goes to the next row or column, or two places where one is asked.
- stopped-early: stops after the first of two steps.
- skipped-a-step: takes the second step from the thing named, leaving the first out.
- own-left: takes our own left for the left of a child who faces us.
- answered-other-question: names the thing the question starts from.
- counted-the-picture-not-the-question: counts every thing of the row, not those between.

## Ways
- point: puts a finger on the thing named and moves it one place the way asked, saying "one, two". Good for every task.
- count-in-order: counts places one by one from the end the question names. Good for "second from the right".
- act-it-out: stands like the child in the picture, back to the sheet, and raises the left hand. Good for a child who faces us.
- mark-off: covers the two ends with fingers and counts what is left between them. Good for "between".

## How to explain
Put your finger on the thing the question names; never start from the edge of
the picture. "Right" is the hand you draw with, if you draw with your right.
Move your finger one square for each word: "left" one, "down" one. For
"second from the right", start at the right end and count one, two. For
"between", cover the two ends and count what is left. When a child in the
picture faces you, turn round so your back is to the sheet: now your left hand
is the child's left hand.

## Pictures
- line draws a row of things from the left, `style` "row" and `things`, object
  ids of picture-kit's list, or children with name `labels`; at most seven.
- grid draws squares of at most 4 by 4, `cells` row by row, each "" or
  `{thing}`; no walls, no path, no "?" in a statement's grid, and no text in a cell.
- The alt names the row from the left, and the squares row by row from the top.
  So `next-to` and `at-cell` are read-off: reading the picture is the skill, and
  they are at most a quarter of the topic's tasks, about five of twenty, at
  difficulties 1 and 2. Every other question keeps its key step out of the
  picture and the alt: counting from the right, two steps, what is between, the
  side of a child who faces us.
- Never drawn: an arrow from the thing named, a number on a place, a mark on the
  answer. The solution picture draws the steps as a path through the squares, or
  the places counted with their numbers.
- Every task shows its picture.

## Questions
- `next-to` (order, grid): what stands just beside the thing `of` on `side` — "left" or "right" in a row, also "up" or "down" in squares — as we look at the picture; givens none; reads every place; the answer {thing} or {text} of a child's name.
- `two-steps` (grid, order): what stands at the end of `steps`, two or three of "left", "right", "up" and "down", from the thing `of`, one square a step; givens none; reads every square; a step off the board has no answer and is refused; the answer {thing}.
- `between` (order, grid): what stands between `of`, two things of one row or column, with `count: true` how many; givens none; reads every place; the answer {thing} where one stands between, else {number}.
- `at-place` (order): who stands at `place` of the givens counted from the end `from`, "left" or "right"; reads the row; the answer {thing} or {text}.
- `place-of` (order): at which place counted from `from` the thing or child of `child` stands, a number.
- `how-many-beside` (order, grid): how many things stand on `side` of the thing `of` in its row or its column; givens none; reads every place; the answer {number}.
- `at-cell` (grid): what stands in the square at row `row` and column `col`, both from 1 at the top left; givens none; reads every square; the answer {thing}.
- `their-side` (order): who stands on the `side`, "left" or "right", of the child `of` who faces us, which is the other side as we look; givens none; reads the row; the answer {text} of a child's name or {thing}.

## Not allowed
- a row of more than seven things, or squares of more than 4 by 4;
- a thing twice in the row or the squares that a question names;
- a question that needs a step off the row or the board;
- "left" and "right" of a child who faces us below difficulty 5, or an animal "facing us", whose sides a child cannot see;
- a picture where the things stand in two rows when the question speaks of one row;
- numbers on the places, which count for the child.
