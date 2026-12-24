---
id: equal-groups
title: Groups, times and sharing
prerequisites: []
kinds: [groups, bars]
picture: 50
solver: [groups, bars]
questions: [in-each, how-many-groups, shared-left, value]
read_off: []
answer: number
limits: {of-a-kind: 24, things-in-all: 120, colours: 2, "asks:shared-left": {most: 0, until: 1}}
---

## Idea
Things come in groups of one size, and the task takes two steps: find everything first, or find one
group first, then go on. Four boxes of 6 pencils are 24 pencils, and 24 shared by 3 is 8 each:
multiply, then share. Six boxes hold 42 crayons, so one box holds 7, and 4 such boxes hold 28:
share, then multiply. The olympiad step is to see what stays the same: all the things, when they are
only put into other groups, or the size of one group, when there are more groups or fewer. The second
step is to say what the things left over do. 53 lemons in bags of 8 fill 6 bags and leave 5: "how
many bags are needed for all" is 7, "how many bags are full" is 6, "how many lemons are left" is 5,
and "how many more would fill the last bag" is 3. The way back counts what is left over too: 6
children with 9 nuts each and 4 left over had 6 × 9 + 4 = 58. Grade 2 adds
equal groups one by one, shares a small set, and doubles and halves; here the signs × and ÷ do it, the
numbers leave the picture, and every task has two steps, but for a few of the first. No amount is told as "3 times as many" as another: that is
compare-groups; two sizes of group with two totals are legs-and-ears.

## The learner can
- say × and ÷ facts up to 10 × 10, and use them with whole tens: 3 × 60, 240 ÷ 4;
- find everything from the groups, then share it into another number of groups;
- find one group from several, then as many groups as asked;
- share with something left over and say it: "5 each and 2 left over";
- decide from the question what the things left over mean: one more box, a box not full, or the rest;
- go back from the shares and the rest to all the things;
- check a share by multiplying it back and adding what is left over.

## Harder
- groups drawn whole (1 to 3) → one or two facts in words (2 to 4) → all in words (any)
- all shared again (1, 2) → one group, then other groups (2, 3) → groups of two sizes put together, then shared (3) → what is left over, then shared again (5)
- nothing left over (1, 2) → boxes needed or full boxes (2, 3) → how many are left (2, 3) → how many more fill the last one (4, 5)
- equal groups alone (1, 2) → some given away or added before the sharing (3, 4) → a share undone, then a new share (5)
- facts of 2, 3, 4, 5 and 10 (1) → all the tables (2, 3) → whole tens and hundreds, all under 1000 (3, 4)
- the things of one group asked (1, 2) → the number of groups asked (2, 3) → all the things at the start asked (3, 4)
- scenes to change the story: rows of seats, trays, bags, jars, minibuses, tables, album pages, bead strings, shelves, teams, boats, flower beds, packs bought whole.

## Examples
1. **Difficulty 1.** "All these cupcakes go onto 5 plates, with the same number on each. How many
   cupcakes are on each plate?"
   Picture: `groups` — four boxes, each with 10 cupcakes. Solution's: five plates of 8.
   Answer: 8 (4 × 10 = 40, 40 ÷ 5 = 8).
   Options: 7, 8, 10, 35, 40.
   Trap: 7 (times-slip: took 5 × 7 for 40); 10 (number-from-text: gave the cupcakes of one box); 35
   (wrong-operation: took the 5 plates away from 40); 40 (stopped-early: found all the cupcakes and
   did not share them).
   Given: solver `groups`, `{"ask": "in-each", "into": 5}`, givens none.
2. **Difficulty 2.** "Five boxes hold 35 crayons, with the same number in each. How many crayons do 8
   such boxes hold?"
   No picture. Hidden scene: `bars` — a bar "5 boxes" of 5 units under a brace 35, a bar "8 boxes" of
   8 units over a brace "?". The solution draws it.
   Answer: 56 (35 ÷ 5 = 7, 8 × 7 = 56).
   Options: 7, 38, 49, 56, 280.
   Trap: 7 (stopped-early: gave the crayons of one box); 38 (wrong-operation: added the 3 more boxes
   to 35); 49 (times-slip: took 7 × 7 for 8 × 7); 280 (wrong-operation: multiplied all 35 by 8).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "Dina plants all these tulips in pots. A pot has room for 5 tulips. How many
   pots does she need?"
   Picture: `groups` — six baskets, each with 8 tulips. Solution's: `bars`, 9 units with a brace 45 and
   a part 3.
   Answer: 10 (6 × 8 = 48, 48 is 9 pots of 5 and 3 left over, which need one more).
   Options: 8, 9, 10, 43, 48.
   Trap: 8 (number-from-text: gave the tulips of one basket); 9 (rest-left-out: counted the full pots
   alone); 43 (wrong-operation: took 5 away from 48); 48 (stopped-early: gave all the tulips).
   Given: solver `groups`, `{"ask": "how-many-groups", "size": 5, "round": "up"}`, givens none.
4. **Difficulty 4.** "Five friends want 7 doughnuts each, and Dad wants 6. Doughnuts come in packs of
   10. They open as few packs as they can. How many doughnuts are left over?"
   No picture. Hidden scene: `groups` — five plates, each with 7 doughnuts, and a plate with 6. Solution's:
   `bars`, five parts of 10 over a part 41 and a part 9.
   Answer: 9 (5 × 7 + 6 = 41, 5 packs hold 50, 50 − 41 = 9).
   Options: 1, 5, 9, 31, 41.
   Trap: 1 (rest-left-out: opened 4 packs, which are 1 doughnut short); 5 (stopped-early: gave the packs);
   31 (wrong-operation: took one pack of 10 away from 41); 41 (stopped-early: gave the doughnuts they want).
   Given: solver `groups`, `{"ask": "shared-left", "among": 10, "missing": true}`, givens none.
5. **Difficulty 5.** "Seven children share a bag of shells. Each child gets 8 shells, and 4 are left
   over. Next time, 6 children share the same bag. How many shells does each child get then?"
   No picture. Hidden scene: `bars` — a bar "first" of seven parts 8 and one part 4, a bar "then" of a
   unit "?" and 5 units, a line through both ends. The solution draws it.
   Answer: 10 (7 × 8 + 4 = 60, 60 ÷ 6 = 10).
   Options: 8, 9, 10, 56, 60.
   Trap: 8 (number-from-text: gave the first share); 9 (rest-left-out: shared 56 and forgot the 4
   left over); 56 (stopped-early: gave 7 × 8); 60 (stopped-early: found all the shells and did not
   share them).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- wrong-operation: adds the groups and the things in a group, adds the extra boxes to the things, or takes the size of a bag away once where the things are shared into bags.
- times-slip: recalls the fact next to the right one, 7 × 7 for 8 × 7, or 5 × 7 for 40.
- stopped-early: gives all the things, or the things of one group, where a second step is asked.
- groups-for-things: gives how many bags where the task asks how many are in each, or the other way round.
- rest-left-out: gives the full bags where all the things must go in, forgets the things left over on the way back, or opens one pack too few.
- number-from-text: gives a number the picture or the statement shows, as the size of a bag or the first share.

## Ways
- draw-bars: draws all the things as one bar, cuts it into the groups told, then cuts a bar of the same length into the groups asked. The goal for two steps.
- count-in-steps: counts on by the size of a group, 8, 16, 24, 32, 40, and sees what is left up to the total. Good for bags needed and for what is left over.
- draw: draws a box for each group with its number inside, and a small box for the things left over. Good for a story in words.
- act-it-out: deals counters out one to each child, round after round, and looks at what stays in the hand. Good for a share with something left over.
- try: tries a share, multiplies it back and adds what is left over. Good for checking.

## How to explain
Ask first what stays the same. If the same things are only put into other bags, find how many there
are in all. If more boxes of the same kind come, find what one box holds. Write that number down: it
is a step, not the answer yet. Then read the question again.
When some are left over, think what they do. Must every one of them go in a
bag? Then they need one more bag. Are only full bags counted? Then they need none. Does the question
ask for the ones left? Then they are the answer.
Going back, multiply the share by the children, and do not forget the ones that were left over.

## Pictures
- `groups` shows one to six holders — box, basket, plate, jar, tree, or none — with at most 24 things
  in one, and at most 6 rows of at most 8 where the things stand in rows; in hidden scenes and solutions too. The holders hold one size, or two
  sizes in a task that puts them together. A holder has a label only where the question names it.
- The picture shows the things before they are shared again; the statement tells the new groups. It
  never shows the new groups, a total, the empty bags, or the things left over apart from the rest.
- `bars` is mostly the hidden scene of a task in words, for totals past what `groups` holds, and the
  picture of a solution. It may be shown only where a bar is the thing itself, as a ribbon or a shelf
  cut into equal parts with one brace, and the child still has two steps to take.
- A bar holds at most 8 parts and 12 units. Every unit of a scene is worth the same, on all its bars: a first
  share undone is drawn in parts with their number, so at most 7 of them and the rest. A run of units shows its value on a brace, not inside.
- No read-off: the words name each holder and its count, or each part and brace, never the total or a
  share.
- The solution's picture shows the new groups with their things, the last one part-full, or one bar
  under another of the same length.

## Questions
- `in-each` (groups): how many things each of `into` friends, plates or teams gets when all the things
  are shared equally; question members `{"into", "of"?, "not"?, "in"?}`, `into` 2 to 10; givens none, or
  `moves` between holders; reads every item of its holders, of one size or of two; answers `{number}`;
  a count that does not share equally is refused.
- `how-many-groups` (groups): how many bags or teams of `size` the things make; question members
  `{"size", "round"?, "of"?, "not"?, "in"?}`, `size` 2 to 10, `round` "up" for the bags needed for all,
  "down" for full bags alone; givens none, or `moves`; reads every item; answers `{number}`; things left
  over with no `round` are refused. It also says how many each of `size` friends gets when some are left
  over, with "down": one thing to each friend is one round of the dealing, so 27 things and 4 friends
  make 6 full rounds, 6 for each.
- `shared-left` (groups): what is left when all the things of a selection are shared
  equally `among` so many friends, or packed into full bags of `among`; question members `{"among",
  "missing"?, "of"?, "not"?, "in"?}`, `among` a whole number from 2 to 30, `missing` true or left out, never false;
  givens none, or `moves`, made first; reads every item of its holders, as `in-each` does. Without
  `missing` the answer is the rest, the count less the largest multiple of `among` in it; with
  `missing: true` it is `among` less that rest: how many more things would fill the last bag, or stay
  over when whole packs of `among` are opened. Answers `{number}`. Refused: a rest of 0, with `missing`
  or without; fewer things than `among` with no `missing`; a fence. Example: 6 baskets of 7 lemons,
  `among` 8: the rest is 2; with `missing`, 6.
- `value` (bars): the number the one "?" of the picture stands for; question members none; givens none;
  reads every number, brace, line and unit; answers `{number}`; a scene whose numbers leave "?" open is
  refused. The scenes this topic needs, each proved by it:
  one bar of 5 units with a brace 40 and one of 8 units with a brace "?" (share, then multiply);
  parts 60, 60, 60, 60 over a unit "?" and 2 units, a line through both ends (multiply, then share);
  a unit marked 8, 6 units and a part 4 under a brace "?" (back from the shares and the rest);
  4 units and 2 units, a brace 54 over all and "?" over the first 4 (some of the boxes);
  9 units over 5 units, a brace 28 from the end of the shorter to the end of the longer, and a brace "?" over the 9 (from a difference in boxes);
  parts 8, 8, 8, 8, 8, a move of 8 away, and after it a unit "?" and 3 units (some given away first).

## Not allowed
- "times as many", "twice as many" or a half, a third or a quarter "of" something;
- two sizes of group whose numbers are both unknown;
- a task one step long after difficulty 1, or a share alone that grade 2 asks;
- a product or a quotient outside the tables but for whole tens and hundreds, or a total above 1000;
- a rest written with signs: say "5 each and 2 left over"; a half thing, or a share that is cut;
- "how many are left over" at difficulty 1, and "how many more fill the last bag" before difficulty 4;
- a key that a child could give by counting the holders drawn, or that is a number the statement tells;
- more than 24 things in a holder, more than 120 drawn, more than two kinds of thing;
- a story where the rest could be read two ways: say "all the lemons", "full bags" or "left over";
- a child who gets nothing or less than the others.
