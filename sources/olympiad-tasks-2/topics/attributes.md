---
id: attributes
title: Sorting by signs
prerequisites: []
kinds: [features, venn, branches]
picture: 90
solver: [features, venn, branches]
questions: [how-many, odd-one-out, rule-of, belongs, count-in, misplaced, goes-to, count-at, which-question]
read_off: []
answer: both
limits: {asks:which-question: {most: 0, until: 3}, asks:count-at: {most: 0, until: 2}}
---

## Idea
Things are sorted by two signs at once. Made-up creatures stand on cards, shapes and numbers lie in
two circles that overlap, and a tree of yes-or-no questions sends each thing down to a box. The
learner counts the creatures that keep two signs, or one sign or the other; finds the card that
differs; names the rule of a group; says how many stand in a part of two circles; finds the thing
put in the wrong part; follows a tree for a number; and finds the question missing from a tree.
The olympiad steps are three. The middle of two circles belongs to both circles, so "has a cat"
counts the middle too. Two circles' totals add the middle twice, so the middle comes first. An
"or" counts a creature with both signs once. Numbers go up to 100 and are sorted by "more than
50", "ends in 5" or "has a 4". Matching children to things by clues is who-has-what; here a thing
is placed by its own signs.

## The learner can
- check two or three signs on every card, a "no" sign among them, and count the cards that keep them;
- count the cards that keep one sign or another, a card with both once;
- find the card that differs from all the others in a sign they share, and say the rule that tells one group from another;
- read a picture of two circles: the part only in one, the middle in both, the outside in neither;
- add the parts that make a circle, the middle included;
- find a part from the circles' totals: the middle first, then each circle's own part, then the outside;
- check each thing in two circles against both signs, and find the one in the wrong part;
- follow a tree of questions, a "yes" line or a "no" line at each box, for a shape or a number to 100;
- send several things down a tree and count those that reach one box;
- find the question of a tree that sends every thing under its boxes where it stands.

## Harder
- one sign → two signs → three signs
- "and" → "but not" ("can swim but cannot skate") → "or" (a hat, a tail or both)
- six cards → eight → ten
- things drawn in two circles, counted → numbers in the parts → a circle's total and the whole, the
  middle or the outside asked (difficulty 4 and 5)
- one part asked → a circle, two parts added → a part from totals → the fewest or most a part can
  hold (difficulty 5 only)
- shapes sorted by colour and shape → numbers to 100 by "more than", "less than", "ends in", "has a"
- a tree followed for one thing → several things sent down and counted (difficulty 3 up) → the
  question missing from a tree (difficulty 4 and 5)
- the odd one out by a sign that stands out → by a small sign, the colours all different as a distraction

## Examples
1. **Difficulty 1.** "How many shapes are red?"
   Picture: venn — two overlapping circles in a box, "red" and "circles". Only in "red": a red
   square, a red star, a red heart. In both: two red circles. Only in "circles": a green, a
   yellow, a blue and a purple circle. Outside both: a blue triangle.
   Answer: 5. Options: 2, 3, 5, 7, 10.
   Trap: 3 (kind-too-narrow: counted only the red part outside the middle); 7 (double-count:
   counted the two red circles twice).
   Given: `{"ask": "count-in", "in": [1]}`, no givens; number options.
2. **Difficulty 2.** "How many creatures have a hat, a tail or both?"
   Picture: features — six cards A to F: A a hat; B a tail; C a hat and a tail; D spots; E a tail
   and 2 horns; F 1 horn.
   Answer: 4. Options: 2, 3, 4, 5, 6.
   Trap: 5 (double-count: counted C once for its hat and once for its tail); 2 (one-clue-only:
   counted the hats alone).
   Given: `{"ask": "how-many", "with": [{"feature": "hat", "is": true}, {"feature": "tail", "is": true}], "either": true}`,
   no givens; number options.
3. **Difficulty 3.** "In a club, 12 children can swim and 9 can skate. How many children can swim but cannot skate?"
   Picture: venn — two overlapping circles, "can swim" and "can skate"; the number 5 in the
   middle, a "?" in the part only in "can swim", the part only in "can skate" empty. No box.
   Answer: 7. Options: 4, 7, 12, 16, 17.
   Trap: 17 (wrong-operation: added 12 and 5); 12 (kind-too-narrow: took every swimmer, the
   middle too); 4 (answered-other-question: the skaters who cannot swim).
   Given: `{"ask": "count-in", "in": [1], "out": [2]}`, givens `{"sets": [12, 9]}`; number options.
4. **Difficulty 4.** "Which question goes in the empty box of the tree?"
   Picture: branches — the top box "A circle?"; its "yes" line goes to box A, under which stand a
   blue circle and a red circle; its "no" line goes to a "?" box; the "?" box's "yes" line goes to
   box B, under which stand a red square and a red star; its "no" line goes to box C, under which
   stand a blue square and a green star.
   Answer: Red?. Options: Red?, Blue?, A square?, A star?, A circle?.
   Trap: A square? (half-checked: fits the red square of box B and not the red star); Blue?
   (reversed-relation: sends the blue shapes down the "yes" line).
   Given: `{"ask": "which-question"}`, givens `{"tests": {"A circle?": {"shape": "circle"}, "Red?": {"color": "red"}, "Blue?": {"color": "blue"}, "A square?": {"shape": "square"}, "A star?": {"shape": "star"}}}`;
   text options "Red?", "Blue?", "A square?", "A star?", "A circle?".
5. **Difficulty 5.** "There are 20 children in a class. 11 have a cat and 8 have a dog. How many children have both a cat and a dog?"
   Picture: venn — two overlapping circles in a box, "a cat" and "a dog"; a "?" in the middle, the
   number 6 outside both circles; the parts only in one circle empty.
   Answer: 5. Options: 3, 5, 6, 14, 19.
   Trap: 19 (double-count: added the two circles, the middle twice); 14 (answered-other-question:
   the children who have a pet).
   Given: `{"ask": "count-in", "in": [1, 2]}`, givens `{"sets": [11, 8], "all": 20}`; number options.

## Mistakes
- one-clue-only: checks one sign of the description and leaves the other out, or counts one circle where the question names both.
- half-checked: keeps one of two signs and not the other, or picks a question for a tree that fits one thing of a box and not the other.
- ignored-condition: drops a "no" or a "but not", as if "no hat" said "a hat" or "swim but cannot skate" said "swim".
- judged-by-look: chooses by the colour or the sign that stands out, not by the signs asked.
- off-by-one: misses or adds one card or one thing when it counts.
- missed-case: passes a card, a shape or a number by without checking it.
- counted-the-picture-not-the-question: counts every card or shape drawn, not those that keep the signs.
- reversed-relation: takes the "yes" line of a tree for the "no" line, or the inside of a circle for the outside.
- kind-too-narrow: counts only the part of a circle outside the middle, as if the middle were not in the circle.
- double-count: counts the middle twice, adding the two circles' totals, or counts a creature with both signs twice for "or".
- wrong-operation: adds where it takes away, as 12 + 5 for the swimmers who cannot skate.
- number-from-text: answers with a number the statement or the picture gives, such as a circle's total.
- answered-other-question: gives the count of another part: the middle, the other circle's own part, every child with a pet.
- guessed-undecided: gives one count where the numbers leave two open, instead of "It cannot be told".

## Ways
- mark-off: crosses out every card without the first sign, then every card without the next. Good for every description.
- point: points at each card or thing and says its signs aloud before choosing. Good for a first try.
- try: puts each option at the "?" of a tree and sends every thing below down again. Good for which-question.
- count-in-order: counts part by part, the middle once, so that none is missed or counted twice. Good for "how many".
- draw: draws two circles and writes in each part the number it holds. Good for a task told in words.
- middle-first: writes the number of the middle first, then takes it from each circle's total for that circle's own part, then the outside from the whole. The goal for parts found from totals.

## How to explain
Say the signs as a list: "a hat, yes; a tail, yes". For "or", ask of each card: "has it a hat? If
not, has it a tail?" and touch the card once. In two circles, put a finger on the middle and say
"this part is in both circles". To count a circle, count its own part and the middle. When the
statement gives the circles' totals, write the middle first, then 12 take away 5 for the
swimmers who cannot skate. For a tree, start at the top box, answer its question, and walk down
the "yes" or the "no" line. For the empty box, try each question and send every shape below it
down again: the right question sends each one to the box it stands under.

## Pictures
- features draws creature cards, each with a `label` A to J and its signs — `color`, `body`,
  `eyes` 1 to 3, `mouth`, `horns` 0 to 3, `legs` 0 to 6, `pattern`, `hat`, `tail` —; or two or
  three `groups` (the third is `among` of `belongs`), each framed with a `title` ("Zogs", "Not
  Zogs", "Which one?") and at most five cards, the cards of `among` labelled. At most ten
  cards, and at most four signs that differ between them. No `rules` drawn beside the cards and no
  `tree` under them: the topic's trees are `branches`.
- venn draws one or two circles, `layout` overlap (the default), `inside` or `apart`, each set with
  a `label` of at most a few words and a `color` of its own; `box: true` where the question needs
  the part outside every circle. A part is a region `{"in": [1, 2], …}` holding `things` (shapes,
  or objects for children with pets), `texts` (numbers to 100 as "47"), a `count`, or `ask` for
  the "?" of the part asked. A part with no region is drawn empty.
- For `misplaced`, a set's label is exactly the words of its test: "red", "circles", "more than
  50", "less than 30", "ends in 5", "has a 4".
- branches draws a tree that grows down: a question box with a `label`, the question's words from
  `tests` ("More than 50?", "A circle?", "Red?"), and exactly two lines below it, `branch` "yes"
  and `branch` "no"; an end box with a `label` A to E; under an end box, for `which-question`, the
  things that went there, shapes or number cards `{"card": "47"}`; one question box may be "?"
  (`ask: true`).
- The alt names every card with its signs, every part with what it holds, and every box and line
  of a tree. It never names a count asked, the rule of a group, the thing in the wrong part, the
  box a thing reaches or the missing question.
- Read-off: the topic has no read-off question. `count-in` of things drawn always adds two parts
  or more (a circle, or "or"), since the alt names what each part holds; every other question keeps
  its key step — checking two signs, adding parts, taking the middle away, walking the tree — out of
  both the picture and the alt.
- About one task in ten goes without a picture: a `count-in` told in words ("12 can swim, 9 can
  skate, 5 can do both"). Its hidden scene is the circles with the numbers the statement gives.
- Never drawn: a tick on the right card, a number in the part asked, a path walked down the tree,
  a line from a thing to its box. The solution picture draws the circles with every part's number,
  or the tree with the walked lines bold.

## Questions
- `how-many` (features): how many loose cards keep every condition of `with`, one to three, each
  `{"feature", "is", "not"?}`, or with `either: true` at least one of them; givens none; reads
  every card; answers {number}, so number options.
- `odd-one-out` (features): the card that differs from all the others in a sign the others share;
  question members none; givens none; reads every card; answers {text} of its label; where cards
  differ so in different signs it cannot be told, which the topic does not ask.
- `rule-of` (features): the rule of one or two signs that every creature of the group `yes` keeps
  and no creature of `no` does; question members `yes`, `no`, the groups' titles; givens none;
  reads every creature of both groups; answers {text} in the words of the rules, "2 horns", "not
  red", "spots and 3 legs", so text options in those words; two rules that fit prove nothing.
- `belongs` (features): which creature of the group `among` belongs to `yes` and not to `no`;
  question members `yes`, `no`, `among`, the groups' titles; givens none; reads every creature of
  the three groups; answers {text} of its label. No picture options: the topic draws no choices.
- `count-in` (venn): how many stand in the part the question names. Question members `in`, a list
  of sets by their place in `sets` from 1, maybe empty; `out`, a list of sets, optional; `either`,
  optional, true for "in at least one set of `in`"; `bound`, optional, "least" or "most". Without
  `either`, the part counted is inside every set of `in` and outside every set of `out`; sets in
  neither list may go either way, so `{"in": [1]}` is the whole of circle 1 and `{"in": [],
  "out": [1, 2]}` the outside. Givens, all optional: `sets`, one number or `null` for each set in
  order, the totals the statement tells; `all`, how many in the box in all; `parts`, the counts of
  parts the statement tells and the picture does not show, each `{"in": [1], "count": 4}`, a part
  named as the kind names it, by the sets it is inside and no other. Reads every set, every
  region and the box. A region's count is its `count`, or how many `things` or `texts` it holds; a
  region with `ask`, a part with no region and a part not in `parts` are unknown; with no `box`
  the outside part does not exist and counts 0. The solver tries every way to give each unknown part
  a whole number from 0 to 100 that agrees with every given — a set's total is the sum of the parts
  inside it, `all` the sum of every part — and answers {number}: the count asked when every way
  gives the same; with `bound`, the least or the most of the counts. When the ways differ and
  there is no bound, it proves nothing and names the counts, which "It cannot be told",
  `{"undecided": true}`, matches. Refused: `in` and `out` sharing a set; a set number the scene
  does not have; a part told twice, in the scene and in `parts`; `all` with no box; givens that no
  way agrees with; a scene with no region and no givens.
- `misplaced` (venn): the one thing or number that stands in a part its signs do not put it in;
  question members none; givens `tests`, one test for each set in order; reads every set's label and
  every region's things or texts; a thing belongs in the part inside exactly the sets whose tests it
  passes; answers {thing} of the one shape in the wrong part, or {text} of the one number, so thing
  or text options; none or two in a wrong part proves nothing. Refused: a set whose label is not the
  words of its test; a region with a `count` or `ask`; an object or a text a test cannot read.
- A test, of venn and branches, reads a shape `{"shape", "color"}` or a number to 100 — a text of
  digits in a venn part, a card `{"card": "47"}` or a number of the givens. For a shape:
  `{"color": "red"}`, words "red", question "Red?"; `{"shape": "circle"}`, words "circles",
  question "A circle?". For a number: `{"more-than": 50}`, "more than 50", "More than 50?";
  `{"less-than": 30}`, "less than 30", "Less than 30?"; `{"ends-in": 5}`, "ends in 5", "Ends in
  5?"; `{"has-digit": 4}`, "has a 4", "Has a 4?". A test of a shape on a number, or of a number on
  a shape, is refused, and so is an object of the list, whose signs no program reads.
- `goes-to` (branches): the end box the thing `thing` reaches down the tree; question member
  `thing`, a shape or a number; givens `tests`, a mapping of every question box's label to its
  test; reads every box, every line and its "yes" or "no"; answers {text} of the end box's label,
  so text options "A" to "E", with "None of them" as an option every thing rules out. Refused: a
  question box whose label has no test, a box with other than one "yes" and one "no" line below it,
  a "?" box, things under an end box.
- `count-at` (branches): how many of the things of givens `sort`, two to eight shapes or numbers the
  statement lists, reach the end box `box`; question member `box`, its label; givens `tests` and
  `sort`; reads as `goes-to`; answers {number}.
- `which-question` (branches): which question, put in the one "?" box, sends every thing standing
  under an end box below it to that box; question members none; givens `tests`, with a test for
  every question box's label and for every option; reads every box, line and thing, and the
  options; the options are texts, each a label of `tests`; answers {text} of the one option that
  fits; none or two that fit prove nothing. Refused: no "?" box, a "?" that is an end box, an end
  box below the "?" with no thing under it.
- Every question reads a scene: a task with no scene is refused. A task told in words keeps a
  hidden scene.

## Not allowed
- more than ten cards, more than three signs in a description, or more than four signs that differ between the cards;
- three circles, or more than twelve things or numbers in one part of two circles;
- a number above 100 in a part, a total, a test or an option;
- `count-in` of one part whose things are drawn, as "how many in the middle": the alt names what the part holds;
- a "fewest" or "most" a part can hold (`bound`) below difficulty 5;
- sending several things down a tree (`count-at`) below difficulty 3, or a missing question (`which-question`) below difficulty 4;
- a tree of more than three questions, a question that is not one of the tests' words, or an end box that no thing reaches in `which-question`;
- two cards that both fit, two groups whose rule two different signs give, or two things in a wrong part;
- a sign that a child cannot see at a glance, or a "no" sign written as "not no";
- real animals or children sorted by how they look: the creatures are made up, and children are sorted only by what they can do or have, such as a pet.
