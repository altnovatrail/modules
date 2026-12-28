---
id: excess-deficit
title: Too many, too few
prerequisites: [compare-groups]
kinds: [bars, groups]
picture: 25
solver: [bars, groups]
questions: [unit, value, heads-and-legs, kinds-by-fact]
read_off: []
answer: number
limits: {things-in-all: 24, largest-option: 9999, "asks:kinds-by-fact": {most: 0, until: 2}}
---

## Idea
The same things are shared out in two ways, and neither time do they fit. With 3 plums for each child 10 are left
over, and with 5 for each child 4 are missing. Nobody says how many children or plums there are, but both plans have
the same children. Going from the first plan to the second, every child gets 2 more. That takes the 10 that were left
and 4 that are not there, 14 in all, so there are 14 ÷ 2 = 7 children and 3 × 7 + 10 = 31 plums. The olympiad step is
to set the two plans one under the other: the gap for ONE child, the gap for ALL, and how often the first goes into the
second. A rest and a shortage lie on two sides of "it fits", so they are added; two rests, or two shortages, lie on
one side, and the smaller is taken from the larger. The same thought works when the number is told and the size is not:
4 pens leave 6 coins and 7 pens need 9 more, so 3 pens cost 15 coins. A harder story hides the rest: "one bench more"
is a whole bench of children, and "the 4 large boxes hold more" is an extra that is laid aside first.
From grade 4's topic of two kinds with two totals this one takes the thought "suppose that all are of one kind", with
larger numbers and with kinds that go in sets, and leaves to grade 4 its first steps, one kind that takes away and
one fact with small numbers. One sharing out, told from both sides, and amounts told by one another are
compare-groups'; shares of several parts, 3 : 5, are ratio-sharing's; what is left over, with only one plan told, is
remainders'.

## The learner can
- draw two plans one under the other and see what is the same in both: the things, and the groups;
- say what the second plan needs more for one group, and what it needs more for all;
- tell when the two ends are added and when one is taken from the other;
- find the groups first, then the things, and check both plans with the answer;
- turn a story into a rest or a shortage: a table that stays empty, seats that are free, days too many;
- lay aside what only some of the groups get, in one plan or in both, before the plans are compared;
- suppose that all are of one kind, and share what the total is off by what one swap, or one set, changes.

## Harder
- a plan that leaves some and a plan that fits exactly, or two rests (1) → a rest and a shortage (2) → two shortages
  (2, 3)
- the groups asked (1, 2) → the things asked (2, 3) → how many a third plan would need, on a third bar (4)
- how many are bought is told, the price or the length of one is not: with a picture (1, 2) → money collected by a
  group, where "too little" is a rest of the present to be paid (3)
- the rest told as such (1, 2) → free seats, a last box with only 2 in it (3) → "4 more tables are needed", "one table
  stays empty", "3 days longer than planned" (3, 4) → some of the boxes hold more than the others in one plan (5) → in
  both plans (5)
- two kinds: a penalty of several points and a large number of questions (2) → two totals that are alike, and the
  smaller kind carries a half (3) → boxes of three sizes with a fact that ties two (4)
- about 18 tasks of two plans, 5 of them with the number told and the size not; 8 of two kinds, of which 5 are
  `heads-and-legs` and 3 are `kinds-by-fact`.
- stories, each used once: balls for a team, plums, benches in a hall, tents of a camp, guests at tables, eggs in
  trays, bottles in crates, a book read in so many pages a day, a present bought together, seedlings in rows, buses
  for an outing, kite tails from a ribbon, shelves cut from a board, pens and a purse, chairs in rows, lanterns on
  strings; a quiz, glasses carried whole or broken, a hike with loads, boats of two sizes, boxes of beads.

## Examples
1. **Difficulty 1.** "A coach shares tennis balls among the children of her group. If every child takes 3 balls, 23
   balls are left over. If every child takes 5 balls, 3 balls are left over. How many children are in the group?"
   No picture. Hidden scene: `bars` — "By three", 3 units and a yellow part 23; "By five", 5 units and a yellow part 3; a
   line through the ends of both. A unit is one ball for every child. The solution draws it.
   Answer: 10 (5 − 3 = 2 balls more for one child, 23 − 3 = 20 more for all, 20 ÷ 2 = 10; 30 + 23 = 53 = 50 + 3).
   Options: 4, 10, 13, 20, 53.
   Trap: 4 (full-for-difference: shares the 20 by all 5 balls); 13 (wrong-operation: adds the two rests, 26 ÷ 2); 20
   (stopped-early: gives the balls that went out); 53 (answered-other-question: gives the balls).
   Given: solver `bars`, `{"ask": "unit"}`, givens none.
2. **Difficulty 2.** "Nadia cuts equal tails for her kites from one ribbon. The picture shows the ribbon with 4 tails
   marked on it, and what 7 such tails need. How long is the whole ribbon, in centimetres?"
   Picture: `bars`, `unit` "cm" — "Ribbon", 4 units and a yellow part 60, under a brace "?"; "7 tails", 7 units; a brace
   45 from the end of the first bar to the end of the second.
   Answer: 200 (7 − 4 = 3 tails are 60 + 45 = 105 cm, one is 35; 4 × 35 + 60 = 200; 7 × 35 − 45 = 200).
   Options: 35, 80, 105, 200, 245.
   Trap: 35 (stopped-early: gives one tail); 80 (rest-taken-from-short: 60 − 45 = 15, 5 cm for a tail, 20 + 60); 105
   (stopped-early: gives three tails); 245 (answered-other-question: gives what 7 tails need).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "On a hike 60 people carry 72 boxes up to a hut. Every grown-up carries 4 boxes. Every two
   children carry one box between them. How many grown-ups are on the hike?"
   No picture. Hidden scene: `groups` — one fence, labelled "Hike". Solution: one swap, two cards "1/2" labelled
   "Children" and two cards "4" labelled "Grown-ups"; the words give the steps.
   Answer: 12 (60 children would carry 30 boxes, 42 are missing; two grown-ups in place of two children carry 7 more;
   42 ÷ 7 = 6 such swaps, 12 grown-ups; 12 × 4 = 48, 48 children carry 24, 48 + 24 = 72).
   Options: 6, 12, 18, 42, 48.
   Trap: 6 (stopped-early: gives the swaps); 18 (full-for-difference: with grown-ups alone 168 boxes are too many, and
   168 ÷ 4 = 42 children, 60 − 42); 42 (stopped-early: gives the boxes that are missing); 48 (answered-other-question:
   gives the children).
   Given: solver `groups`, `{"ask": "heads-and-legs", "of": {"card": "4"}, "heads": 60, "parts-in-all": 144}`, givens
   `{"parts": [{"thing": {"card": "4"}, "count": 8}, {"thing": {"card": "1/2"}, "count": 1}]}`, all counted in half
   boxes.
4. **Difficulty 4.** "Guests sit down at the tables of a village feast. With 6 guests at every table, the
   rest fill exactly 4 more tables of 6. With 8 guests at every table, one table stays empty and the others are full. How many guests
   are at the feast?"
   No picture. Hidden scene: `bars` — "By six", 6 units and a yellow part 24, under a brace "?"; "By eight", 8 units; a
   brace 8 from the end of the first bar to the end of the second. The solution draws it.
   Answer: 120 (4 tables of 6 are 24 guests without a place, the empty table is 8 free places; 24 + 8 = 32, 2 more at a
   table, 32 ÷ 2 = 16 tables; 6 × 16 + 24 = 120; 8 × 15 = 120).
   Options: 16, 32, 72, 120, 128.
   Trap: 16 (answered-other-question: gives the tables); 32 (stopped-early: gives the places between the two plans);
   72 (rest-taken-from-short: 24 − 8 = 16, 8 tables, 48 + 24); 128 (rest-left-out: seats guests at the empty table
   too, 8 × 16).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
5. **Difficulty 5.** "Milan packs stickers into envelopes for a game. He could put 6 stickers into each of the 4 large
   envelopes and 3 into each of the others. Then 9 stickers are left over. To put 5 into every envelope, he needs 11
   more. How many stickers does he have?"
   No picture. Hidden scene: `bars` — "By three", 3 units, an orange part 12 and a yellow part 9, under a brace "?"; "By
   five", 5 units, `color` green; a brace 11 from the end of the first bar to the end of the second. The solution draws it.
   Answer: 69 (the 4 large ones get 3 more each, 12, so with 3 in each 12 + 9 = 21 stay; 21 + 11 = 32, 32 ÷ 2 = 16
   envelopes; 3 × 16 + 21 = 69; 5 × 16 − 11 = 69).
   Options: 16, 36, 39, 69, 80.
   Trap: 16 (answered-other-question: gives the envelopes); 36 (rest-taken-from-short: 21 − 11 = 10, 5 envelopes,
   15 + 21); 39 (extra-not-taken-off: leaves the 12 out, 20 ÷ 2 = 10 envelopes, 30 + 9); 80 (answered-other-question:
   gives the stickers that 5 in every envelope would take).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- rest-taken-from-short: takes the gap between what is left and what is missing, where the two have to be added.
- wrong-operation: adds two rests, or two shortages, where one has to be taken from the other.
- full-for-difference: shares the gap for all by what one gets, not by how much more one gets in the second plan; or by the worth of one thing, not by what a swap changes.
- extra-not-taken-off: compares the two plans before it lays aside what only some of the groups get.
- rest-left-out: forgets the empty table, the free seats or the last box that is not full, and counts it as filled.
- penalty-forgotten: takes for a wrong answer or a broken glass only what it does not bring, and forgets what it takes away.
- stopped-early: gives the gap for all, or the price of one, as the answer.
- answered-other-question: gives the groups where the things are asked, the things for the groups, or the other kind.

## Ways
- compare-two-plans: sets the two plans one under the other, with the gap for one and the gap for all. The topic's own way.
- draw-bars: draws each plan as a bar with one box for each thing that every group gets, and what is left or missing at its end. A box is then as large as the number of groups.
- suppose-all: supposes that all are of one kind, sees how far the total is off, and shares that by what one swap or one set changes. The goal for two kinds.
- make-a-table: tries 5, 6, 7 groups, and writes what each plan needs, until both come to the same number of things.
- try: puts the answer into both plans; one alone proves nothing.

## How to explain
Think of the children standing in a row with their first share in their hands. Something is still lying in the box.
Now give every child the second share. How many more does one child get? Where do those come from? First you empty the
box. If that is not enough, some are missing, and you would have to fetch them too. So all that you gave out more is
what lay in the box and what you had to fetch. Every child took the same number of it. Share it by that number, and you
know how many children there are. Then go back to either plan to find the things, and check with the other one.

## Pictures
- Six or seven of the 26 show a picture. Four or five are `bars` where a box is a thing one can see: a tail, a shelf, a
  pen, a ticket, a round of a rope. The first bar is what there is, so many equal units and a part left over; the
  second is what more of them would need; a brace between their ends is what is missing. Two or three are `groups`:
  boxes "A", "B" and "C" with 2 to 9 things in each, 24 in all, "every box is like one of these".
- Told in words, a story of two plans keeps hidden bars where a unit is "one for every child" and stands for the number
  of children. They are not shown with the statement: that a box is one for every child is the key step. The solution
  draws them.
- A bar holds at most 20 units, in one run, so nobody gets more than 20. The
  names of bars have at most 8 characters, the space counted. A part left over is at least a thirtieth of the longest
  bar. One digit fits inside it from a twenty-fifth, three digits from a twelfth, a number with "cm" from an
  eighth; else the number stands on a brace. A shortage needs no width of its own:
  it is a brace between two ends.
- Every bar and part has a colour of its own to tell units from what is left: the rest is yellow. With no `color` the
  first bar is blue, the second orange, the third green, so a second bar beside an orange extra is given green.
- Two kinds told in words keep one fence with a label of its own. A kind with no picture is a card of at most 3
  characters. The solution draws one swap or one set.
- No read-off: the words name the units and the numbers written, never the size of a unit.

## Questions
- `unit` (bars): what one unit of the picture is worth, here the number of groups, or the price or length of one;
  question members none that a task needs; givens none; a scene with no "?"; reads every unit, number, brace and line;
  answers {number}. Two rests: each bar ends with its rest, and a line joins the ends. A rest and a shortage: 4 units
  and a part 7, and 5 units, with 2 from the end of the first to the end of the second, give 9.
- `value` (bars): the number the one "?" stands for: the things, on a brace over a whole bar; the same members, givens
  and reads; answers {number}. Two shortages: a bar "Pears" of one part "?", a bar of 6 units with a brace 4 and a bar
  of 8 units with a brace 20 from the end of "Pears" to theirs, give 44. An extra in both plans: 3 units, 12 and 9, and 5 units and 10, with
  21 from end to end, give 69. Refused: a second "?", and a number that the
  answer does not need. Neither question proves that a unit is what the words say, nor that a price or a number of
  children comes out whole: the writer turns "4 more tables" into 24 guests, a last box with 2 of 12 into 10 missing,
  and counts both plans once more. Where a group collects money, the things are the coins of the present: "20 too
  little" is the part over the units, and "10 too many" the brace past the end.
- `heads-and-legs` (groups): of two kinds behind the scene's one fence, how many are `of`; members `{"of", "heads",
  "parts-in-all"}`, `heads` 2 to 10 000, `parts-in-all` 1 to 10 000; givens `{"parts": [{"thing", "count"}]}`, 1 to
  10 000, and for one hidden kind also −1000 to −1; reads the fence and all in sight; answers {number}. A kind that
  carries a half makes the writer count everything in halves, as in example 3. "20 fewer than if all were large" is
  turned into the total. 200 glasses, 5 coins for a whole one, 20 taken off for a broken one, 900 coins: 4 broken.
  Refused: two kinds worth the same, both below zero, `of` in sight.
- `kinds-by-fact` (groups): two to four kinds with the total of their parts and one to three facts that tie their
  numbers; members `{"of", "parts-in-all", "heads"}`, `heads` optional; givens `{"facts"}`, with `{"parts"}` where the
  kinds stand behind a fence; the kinds of a picture are its two or three labelled holders, each worth the things it
  shows. A fact is `{"of", "than", "more": 0 to 1000}`, `{"of", "than", "times": 2 to 9}` or `{"of", "count"}`. Reads
  every holder; answers {number}. Boxes A with 3, B with 4 and C with 8 balls, 60 boxes, 340 balls, twice as many like A
  as like B: 30 like C. Refused: `of` told by a count, holders with no label, a kind twice.

## Not allowed
- one plan alone, or both totals told with two small kinds that both add up: lower grades ask that;
- a plan whose groups or things are not the same as in the other, but for an extra that the statement tells in full;
- a story where it is not clear whether the last group is full: say "the others are full", "2 bottles in the last";
- a number below zero, also on the way; "loses points" with no number; a score below zero;
- more than 20 things for one group, a gap for one above 12, more than 500 groups, an option above 9999;
- an equation to be solved by moving terms, or a letter for the number of children;
- a fact that ties two kinds before difficulty 3; three kinds before difficulty 4;
- a picture of two plans whose unit is "one for every child": it gives the key step;
- some children who get more than others, by age or for any reason: let boxes, envelopes or rows differ;
- people as many as the things they carry, eat or share, the numbers of a well-known old puzzle;
- a child who gets nothing, food that runs out, a debt, a prize for the better ones; an animal without a leg.
