---
id: attributes
title: Signs and circles
prerequisites: []
kinds: [venn, features, branches, choices]
picture: 70
solver: [venn, features, branches]
questions: [count-in, misplaced, count-fit, how-many, which-ask, belongs, rule-of, count-at, which-question]
read_off: []
answer: both
limits: {"asks:which-question": {most: 0, until: 2}, "asks:rule-of": {most: 0, until: 1}}
---

## Idea
Two circles overlap in a box: those who swim, those who draw, and everybody else outside. A story tells
totals, not parts: 26 children, 15 swim, 12 draw, 5 do neither. The olympiad step is to join the totals.
First the outside goes: 26 − 5 = 21 children stand in the circles. The two lists hold 15 + 12 = 27 names, 6
more than 21, so 6 children are on both. From the middle every other part follows: 15 − 6 = 9 only swim,
12 − 6 = 6 only draw, and 9 + 6 + 6 + 5 is 26 again. A whole circle can be the unknown too: what is left
outside the first circle, less the neither, is the second circle without its middle. When a total is not
told, the question may be the most or the fewest, and the child slides one circle over the other. The
smaller half of the topic sorts things by two or three signs at once: a grid of creatures with an empty
place, a number in the wrong part, a tree with a question missing. Grade 2 added drawn parts and took one
step from the totals, to the middle or to the neither; here the middle is on the way to another part, a whole
circle may be the unknown, and most stories have a "neither". Who has which thing, by clues, is who-has-what's: this topic asks how many have the sign, or
which thing keeps the signs.

## The learner can
- say what each of the four parts of two circles in a box means: only one, both, only the other, neither;
- take the neither off the whole first, and know that what is left stands in the circles;
- find the middle: the two totals together, less those who stand in the circles;
- find a circle's own part, or a whole circle, from the middle and the other totals;
- find how many do not have a sign: the other circle's own part and the outside together;
- slide the circles to find the most or the fewest who can stand in a part;
- see that one circle may lie wholly inside the other: every robin is a bird;
- keep two or three signs at once, a "no" sign among them, for creatures, shapes and numbers;
- complete a grid where one sign goes along the rows, one down the columns and a third comes once in each;
- find the question a tree needs, and count the numbers that end in one box.

## Harder
- all four parts drawn, two of them added (1) → a circle's total and the middle, then a second part joined to what is
  left (2) → two totals, the whole and the neither, the middle asked (2, 3) → a whole circle asked (3) → a circle's own part asked, the middle on the way (3, 4)
- nobody outside (2) → the neither told in words or drawn (3) → the neither asked (2, 3)
- the parts counted: "both" → "only one of the two, and which" → "do not swim" → exactly one, whichever (4)
- children with two hobbies → things with two signs (round and red buttons, striped and blue flags) → one circle inside the other (3)
- all totals told, one answer → a total left open: the most or the fewest (4, 5)
- creatures: three drawn rules with ticks and crosses, counted (1, 2) → a grid with an empty place, two signs (1),
  three signs (2, 3) → the rule of a group that needs two signs (3, 4)
- a number in the wrong part, tests "more than" and "ends in" (2) → "has a 4" and "less than", ten numbers (3)
- a tree of two questions, eight numbers sent down (2) → the missing question at the top of the tree (3, 4)

Of 21 tasks 12 or 13 are circles with totals, 2 are a wrong part, 4 or 5 are creatures, 2 or 3 are trees.
No two circle tasks ask the same part from the same givens in the same kind of story.

## Examples
1. **Difficulty 1.** "The numbers show how many children in one class play chess, do judo, do both or do neither. How many children do not play chess?"
   Picture: venn — two overlapping circles in a box, "chess" and "judo"; counts 8 only in chess, 5 in the
   middle, 7 only in judo, 4 outside.
   Answer: 11 (7 + 4). Options: 4, 7, 11, 13, 16.
   Trap: 4 (answered-other-question: gives those who do neither); 7 (neither-forgotten: leaves out the 4 outside);
   13 (reversed-relation: counts those who do play chess, 8 + 5); 16 (kind-too-narrow: takes the 8 alone for the
   chess players, so counts 5 + 7 + 4).
   Given: `{"ask": "count-in", "in": [], "out": [1]}`, no givens; number options.
2. **Difficulty 2.** "One creature is missing from the picture. The rows and the columns follow rules. Which creature goes in the empty place?"
   Picture: features — nine cards, `perRow` 3, each creature with 2 legs. Rows: round, square, triangle. Columns:
   red, blue, yellow. Horns by rows: 1, 2, 3; 2, 3, "?"; 3, 1, 2. The third card of the second row is `{"ask": true}`.
   Answer: B, the yellow square creature with 1 horn. Options: A to E, each a scene of one creature with 2 legs —
   A yellow square, 3 horns; B yellow square, 1 horn; C yellow round, 1 horn; D blue square, 1 horn; E yellow
   square, 2 horns.
   Trap: A (stopped-early: found the shape and the colour, not the horns); E (stopped-early: the same, with the
   horns of the row's first card); C (half-checked: right for the column, not for the row); D (half-checked: right
   for the row, not for the column).
   Given: `{"ask": "which-ask"}`, no givens; letter options with their scenes.
3. **Difficulty 3.** "There are 28 children in a class. 17 of them sing, and 4 of those also paint. 5 children do neither. How many children paint?"
   No picture. Hidden scene: venn — two overlapping circles in a box, "sing" and "paint", every part empty. The
   solution's picture: 13, 4 and 6 in the circles, 5 outside.
   Answer: 10 (28 − 5 = 23, 23 − 17 = 6, 6 + 4). Options: 6, 10, 11, 14, 15.
   Trap: 6 (kind-too-narrow: leaves out the 4 who also sing); 11 (answered-other-question: 28 − 17, those who do not
   sing); 14 (double-count: adds the 4 twice); 15 (neither-forgotten: 28 − 17 + 4, the 5 still among them).
   Given: `{"ask": "count-in", "in": [2]}`, givens `{"sets": [17, null], "all": 28, "parts": [{"in": [1, 2], "count": 4}, {"in": [], "count": 5}]}`;
   number options.
4. **Difficulty 4.** "A tin holds 40 buttons. 22 of them are round and 25 are red. The picture shows how many are neither. How many buttons are round but not red?"
   Picture: venn — two overlapping circles in a box, "round" (blue line) and "red" (red line); "?" in the part only
   in round, 7 outside, the other parts empty.
   Answer: 8 (40 − 7 = 33, 22 + 25 = 47, 47 − 33 = 14 are both, 22 − 14). Options: 8, 11, 14, 15, 33.
   Trap: 14 (stopped-early: gives the buttons that are both); 33 (stopped-early: gives those in the circles); 11
   (answered-other-question: 25 − 14, red but not round); 15 (neither-forgotten: 40 − 25, the 7 still among them).
   Given: `{"ask": "count-in", "in": [1], "out": [2]}`, givens `{"sets": [22, 25], "all": 40}`; number options.
5. **Difficulty 5.** "There are 30 children at a camp. 22 of them like soup, and 19 like salad. What is the largest number of children who could like neither?"
   No picture. Hidden scene: venn — two overlapping circles in a box, "soup" and "salad", every part empty. The
   solution's picture: 3 only in soup, 19 in the middle, 0 only in salad, 8 outside.
   Answer: 8 (all 19 who like salad may like soup too, so 22 stand in the circles, and 30 − 22). Options: 0, 3, 8,
   11, 19.
   Trap: 0 (shared-once: 22 + 19 is more than 30, so nobody seems left); 11 (reversed-relation: puts the bigger
   circle inside the smaller, 30 − 19); 19 (answered-other-question: the most who could like both); 3
   (answered-other-question: those who then like soup alone).
   Given: `{"ask": "count-in", "in": [], "out": [1, 2], "bound": "most"}`, givens `{"sets": [22, 19], "all": 30}`;
   number options.

## Mistakes
- shared-once: takes the two totals as if nobody were in both, so 15 + 12 stands for the children in the circles.
- neither-forgotten: joins the circles to the whole and forgets those outside, or lets them slip into a circle.
- stopped-early: gives the middle, or the number in the circles, when a step is still to come; in a grid, stops after two signs of three.
- double-count: adds the middle twice, once with each circle, or counts a creature with both signs twice.
- kind-too-narrow: takes a circle's own part for the whole circle and leaves its middle out.
- answered-other-question: gives another part: only the other circle, neither for not in one, both for only one.
- reversed-relation: takes "has" for "has no", the inner circle for the outer, or the "yes" line of a tree for "no".
- half-checked: keeps one sign and not the other: the row but not the column, the colour but not the shape.

## Ways
- middle-first: takes the neither off the whole, adds the two totals, and sees how many are counted twice: that is the middle; then finds the rest. The goal for two circles.
- draw: draws two circles in a box and writes each number in its part as soon as it is known. Good for a story told in words.
- mark-off: crosses out every card without the first sign, then without the next. Good for creatures and numbers with two signs.
- try: slides the smaller circle in and out, or puts an option in the empty place, and checks every total or every row. Good for the most and the fewest, for grids and for trees.

## How to explain
Draw a box and two circles that overlap. Who stands outside both? Write that number first and take it off the
whole class: the rest are in the circles. Now read out the two lists of names. A child on both lists is called
twice. So add the lists and see how many names you have too many: those are the children in the middle. Write the
middle in, take it from each circle, and every part is known. Check by adding all four parts: you should get the
whole class again. For "the most" or "the fewest", push the smaller circle right inside the big one, then pull it
out as far as the box lets you. For creatures, say one sign at a time and cross out what does not fit.

## Pictures
- venn: two sets with a `label` of at most 12 characters and a `color` each (a set named by a colour has that colour),
  `layout` overlap or, where all of one kind are of the other, `inside`; `box: true` in every task that tells the
  whole or speaks of neither. A part holds a `count`, shapes in `things`, numbers in `texts`, or `ask` for the "?".
  The totals of a circle and the whole are words of the statement and givens, never drawn: a number in a part means
  that part alone. A part whose count is not told
  has no region, and is drawn empty.
- features: at most ten loose cards, or nine in a grid of `perRow` 3 with one `{"ask": true}`, or two or three `groups`
  of at most five; three signs that change at the most, all the others alike. A hat leaves room for 2 horns. `rules`
  stand beside the cards for `count-fit` only.
- choices: five scenes of one creature for `which-ask` and `belongs`, every sign that does not change as on the cards.
- branches: a tree that grows down, two or three question boxes, lines "yes" and "no", end boxes A to D; one box "?" for
  `which-question`, with the sorted shapes or number cards, `{"card": "60"}`, under the end boxes.
- About six tasks of 21 have no picture, all of them circles told in words: the child draws them. Their hidden scene is
  the two circles, empty, with the box; the statement tells every number, and the solution's picture fills every part.
- The picture never shows the middle or the number in the circles where they are the step, no part already added, no
  card crossed out, no line walked down. The alt names what each part holds, so a single drawn part is never asked.
- No question is read off.

## Questions
- `count-in` (venn): how many stand in a part. Members `in`, `out`, lists of sets by their place from 1; `either`; `bound`
  "least" or "most". `{"in": [1, 2]}` is both; `{"in": [1], "out": [2]}` only the first; `{"in": [2]}` the whole second circle;
  `{"in": [], "out": [1, 2]}` neither; `{"in": [], "out": [1]}` not in the first; `{"in": [1, 2], "either": true}` in the circles.
  Givens, each optional: `sets`, the two totals in order, `null` for one not told; `all`, the whole, which needs `box`; `parts`,
  parts the statement tells, `{"in": [], "count": 5}` the neither. Reads the sets, every region and the box; answers {number}.
  Refused: a part told twice, numbers no way agrees with. The solver gives no part more than 100: keep to that.
  With `exactly`, a whole number from 1 to the length of `in`, it counts those inside just so many of the sets of `in`, whichever
  they are; `out`, `bound` and the givens as before; refused beside `either` or with an empty `in`. "How many do exactly one of the
  two?" is `{"ask": "count-in", "in": [1, 2], "exactly": 1}`: with a box and givens `{"sets": [18, 15], "all": 30, "parts": [{"in": [], "count": 4}]}`,
  26 are in the circles, 7 in both, so 19. One or two of the 21 tasks ask it.
- `misplaced` (venn): the one shape or number in a part its signs do not put it in; no members; givens `tests`, one for each
  set, the set's label the words of its test: "red", "circles", "more than 50", "less than 30", "ends in 5", "has a 4". Reads every
  region's things or texts; answers {thing} or {text} of the number. Numbers go to 100.
- `count-fit` (features): how many loose cards keep every one of the scene's `rules`, a tick to keep and a cross (`not`) to
  avoid; no members, no givens; answers {number}.
- `how-many` (features): how many loose cards keep every condition of `with`, one to three `{"feature", "is", "not"?}`, or with
  `either` at least one; no givens; answers {number}. Three conditions, or two with a "no", here.
- `which-ask` (features): which of the task's five picture options goes at the "?" of the grid; no members, no givens; reads every
  card and the options' scenes; answers {letter}. Refused where the rules leave a sign open.
- `belongs` (features): which creature belongs to the group `yes` and not to `no`, titles of `groups`, among the picture options
  or the group `from`; answers {letter} or {text}. The rule needs two signs together.
- `rule-of` (features): the rule of two signs that all of `yes` keep and none of `no` does; answers {text} in the words of the
  rules, the signs in the order body, colour, eyes, mouth, horns, legs, pattern, hat, tail: "3 legs and spots", never "spots and 3
  legs". Two rules that fit leave it undecided, which the topic does not ask, and "not 2 legs" or "a pattern" is a rule too: `no`
  holds two other values of each sign, the other sign kept — spots with 2 and with 4 legs, 3 legs with stripes and with no pattern.
- `count-at` (branches): how many of givens `sort`, two to eight shapes or numbers to 100 the statement lists, reach the end box
  `box`; givens `tests`, the test of each question box by its label; answers {number}.
- `which-question` (branches): which option, a text of `tests`, put in the "?" box sends each thing under the end boxes to its box;
  the "?" may be the top box; answers {text}, "More than 50?".

## Not allowed
- three circles, in a picture or in a story: "only two of three" is a later grade's;
- a part above 100, or a whole above 200;
- `which-question` below difficulty 3, `rule-of` below difficulty 2, `bound` below difficulty 4;
- a whole asked from the totals with "nobody is outside" left unsaid: the statement says "each does at least one", or the box is
  drawn with 0 outside;
- totals that do not fix the part asked, unless the question asks the most or the fewest;
- a task that only reads one part, only adds a middle to its circle, or stops once one drawn middle is taken from one total:
  grade 2 did that;
- the words "intersection", "union" and "set"; a "part" for a fraction of the class;
- clues about who has what, which is who-has-what; a share told as "half of them", which is fractions;
- children sorted by looks, sex, food they may not eat or how well they do: circles are hobbies, pets, tastes and things;
  real animals only by plain facts, as "can swim".
