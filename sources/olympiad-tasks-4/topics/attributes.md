---
id: attributes
title: Signs and three circles
prerequisites: []
kinds: [venn, features, branches]
picture: 70
solver: [venn, features, branches]
questions: [count-in, misplaced, how-many, count-at, which-question]
read_off: []
answer: both
limits: {"asks:which-question": {most: 0, until: 2}, "asks:misplaced": {most: 0, from: 4}, "asks:how-many": {most: 0, from: 4}}
---

## Idea
Three circles overlap in a box: those who draw, those who sing, those who dance. They make seven parts, and the box
outside is the eighth. The olympiad step is to start in the middle, where all three circles meet, and to go outwards. If
14 children draw and sing, 9 draw and dance, and 5 of these do all three, then 14 − 5 = 9 and 9 − 5 = 4 do just two things. Only
then does a circle's own part follow: 30 draw, so 30 − 9 − 4 − 5 = 12 only draw. The second step is to add the three lists and to ask how often each child
was read out. One who does one thing is read once, one who does exactly two is read twice, one who does all three is read three
times. With 16, 14 and 12 names, 8 children in exactly two circles and 3 in all three, the 42 names are 42 − 8 − 3 − 3 = 28
children: the 8 go off once, the 3 twice. The third step is the bound. When the middle is not told, count those who miss
something: of 25 children 4 do not draw, 6 do not sing and 5 do not dance, so at most 15 miss a thing, and at least 10 do all three. A smaller part of the
topic sorts numbers and creatures by three signs at once. Grade 3 keeps two circles with a neither, and two signs for a
creature; here a third circle, or a third sign, makes "exactly two" and "at least one" differ. WHO has a sign, by clues, is
ordering's; numbers told by what is left over are remainders'.

## The learner can
- say what each of the eight parts means, "draws and sings, but does not dance" among them;
- tell "both draw and sing", with the middle in it, from "draw and sing, but do not dance";
- fill three circles from the middle outwards, each part once;
- count how often a child in one, in two and in three circles is named on the three lists;
- find how many are in all, in exactly one, in exactly two, in all three or in none, from the other totals;
- draw two small circles inside a large one, or three in a chain, where the story says so;
- find the fewest who must be in all the circles by counting those who miss one;
- hold a number or a creature against three signs, one after another;
- find the question that is missing in a tree of three.

## Harder
- all seven parts drawn, "exactly two" or "exactly one" added (1) → a circle's total and the parts drawn in it, its own part asked (2)
  → "both" told with the middle inside it, the own part asked (3) → two circles' own parts, or a part outside all three (4)
- the three lists and the parts told one by one (2) → the lists and "exactly two" as one total, all the children asked (3) → those in
  none asked (4) → the middle asked: names 42, children 28, exactly two 8 (4)
- three circles that all overlap (1 to 5) → two small ones in a large one, roses and tulips among flowers (2) → a chain, where nobody
  is in the first and the last (2, 3) → one inside another inside a third (3)
- two circles come back only with a twist: "18 do just one of the two" is told as one total, and the shared part is asked (2), or the
  neither is told among those without the first sign: 15 do not swim, and 6 of these do not draw either (2, 3)
- all told → a bound: the fewest in both and the most in none (3, 4) → the fewest in all three (5)
- a number in the wrong one of eight parts (2, 3) → numbers sent down a tree of three questions, counted at a box (1, 2) → its missing question (3, 4)
- creatures: how many have all three signs, one of them a "no" (1) → how many have exactly two of the three (2, 3)

Of the 21 pool tasks 13 are three circles, 3 are two circles or circles inside a circle, 2 a wrong part, 2 a tree, 1 creatures; the
five reference tasks are circles. The unknowns, each at most three times and each time in another story: exactly one, exactly two, at least one, none, all three, one circle's own part, a whole circle, "two of them and not the third", a bound.
Stories: a music school, a dog show with tricks, robots, kites, a cook's biscuits with nuts, honey and seeds, books with maps, photos
and drawings, boats, a library's languages, beetles, tents, masks for a play, stones, garden beds, postcards.

## Examples
1. **Difficulty 1.** "The circles show how many children in a holiday club draw, sing or dance. How many of them do exactly two of these things?"
   Picture: venn — three overlapping circles "draw", "sing", "dance"; counts 7 only draw, 5 only sing, 6 only dance, 4 draw and
   sing, 2 draw and dance, 3 sing and dance, 1 in the middle; no box.
   Answer: 9 (4 + 2 + 3). Options: 4, 9, 10, 18, 28.
   Trap: 10 (three-counted-in-two: takes the child in the middle too); 18 (answered-other-question: adds those who do exactly one
   thing); 4 (kind-too-narrow: gives one of the three shared parts alone); 28 (answered-other-question: counts everybody).
   Given: `{"ask": "count-in", "in": [1, 2, 3], "exactly": 2}`, no givens; number options.
2. **Difficulty 2.** "23 children at a circus school can juggle. The picture shows some of the numbers. How many children can juggle, but can neither cycle nor skate?"
   Picture: venn — three overlapping circles "juggle", "cycle", "skate"; 5 juggle and cycle, 4 juggle and skate, 3 in the middle,
   "?" in the part only of juggle, the other parts empty; no box. The solution's picture: the 11 in its part.
   Answer: 11 (5 + 4 + 3 = 12, 23 − 12). Options: 8, 11, 12, 14, 20.
   Trap: 14 (three-counted-in-two: thinks the three in the middle are among the 5 and the 4 already, 23 − 9); 8 (double-count: takes
   the middle off with each shared part and once more, 23 − 5 − 4 − 6); 12 (answered-other-question: those who can do something more);
   20 (stopped-early: takes off the middle alone).
   Given: `{"ask": "count-in", "in": [1], "out": [2, 3]}`, givens `{"sets": [23, null, null]}`; number options.
3. **Difficulty 3.** "At a camp, 31 children row. 12 children both row and climb, and 10 both row and swim. Some of these do all three things, and the picture shows how many. How many children only row?"
   Picture: venn — three overlapping circles "row", "climb", "swim"; 4 in the middle, "?" in the part only of row, the other parts
   empty; no box. The solution's picture: 13, 8, 6 and 4 in the circle of row.
   Answer: 13 (12 − 4 = 8, 10 − 4 = 6, 31 − 8 − 6 − 4). Options: 5, 9, 13, 18, 19.
   Trap: 9 (double-count: takes off 12 and 10, the four in the middle twice); 5 (three-counted-in-two: takes off 12, 10 and the 4 once
   more); 18 (answered-other-question: those who row and do something else as well); 19 (stopped-early: takes off the climbers alone).
   Given: `{"ask": "count-in", "in": [1], "out": [2, 3]}`, givens `{"sets": [31, null, null], "totals": [{"in": [1, 2], "count": 12}, {"in": [1, 3], "count": 10}]}`;
   number options.
4. **Difficulty 4.** "45 children went to a fun park. 21 of them rode in a boat, 18 rode a pony and 16 went down the slide. 9 children had exactly two of these rides. 4 children had all three. How many children had none of these rides?"
   No picture. Hidden scene: venn — three overlapping circles in a box, "boat", "pony", "slide", every part empty. The solution's
   picture: 4 in the middle and the "?" outside; the steps tell the rest.
   Answer: 7 (21 + 18 + 16 = 55, 55 − 9 − 4 − 4 = 38, 45 − 38). Options: 3, 7, 10, 25, 38.
   Trap: 10 (shared-once: 55 − 45, the names that are over); 3 (three-counted-in-two: takes the four off once, so 42 stand in the
   circles); 38 (stopped-early: those who had a ride); 25 (answered-other-question: those with exactly one ride, 38 − 9 − 4).
   Given: `{"ask": "count-in", "in": [], "out": [1, 2, 3]}`, givens `{"sets": [21, 18, 16], "all": 45, "parts": [{"in": [1, 2, 3], "count": 4}], "totals": [{"in": [1, 2, 3], "exactly": 2, "count": 9}]}`;
   number options.
5. **Difficulty 5.** "A club has 20 robots. 17 of them can jump, 15 can spin and 16 can beep. What is the smallest number of robots that can do all three things?"
   No picture. Hidden scene: venn — three overlapping circles in a box, "jump", "spin", "beep", every part empty. The solution's
   picture: 8 in the middle, 3 spin and beep, 5 jump and beep, 4 jump and spin, 0 in every other part.
   Answer: 8 (3 cannot jump, 5 cannot spin, 4 cannot beep; at most 12 robots lack something, 20 − 12). Options: 0, 8, 11, 12, 15.
   Trap: 0 (shared-once: thinks the three lists need not share a robot); 12 (stopped-early: gives the robots that may lack something);
   11 (kind-too-narrow: joins spin and beep alone, 15 + 16 − 20); 15 (reversed-relation: gives the largest number).
   Given: `{"ask": "count-in", "in": [1, 2, 3], "bound": "least"}`, givens `{"sets": [17, 15, 16], "all": 20}`; number options.

## Mistakes
- shared-once: takes the sum of the three lists as if nobody stood on two of them.
- three-counted-in-two: puts the middle among those in exactly two, or takes it off the three lists once and not twice.
- neither-forgotten: forgets those outside all the circles, or lets the whole class stand in them.
- stopped-early: gives those in the circles, a shared part or the names that are over; tests a number or a creature by two signs of three.
- double-count: takes the middle off twice when it takes off two shared parts, or counts a creature once for each sign.
- kind-too-narrow: gives one shared part for "exactly two", a circle's own part for the whole circle, or joins two circles of three.
- answered-other-question: gives exactly one for exactly two, "has a ride" for "has none", or another part.
- reversed-relation: takes "has" for "has no", the most for the fewest, the line "yes" for "no", "more than" for "less than".

## Ways
- middle-first: writes the number of those in all three circles, then what is left of each shared part, then each circle's own part, and last the outside. The goal for three circles.
- draw: draws three circles in a box and puts a number in a part only when it is that part's alone. Good for every story told in words.
- mark-off: writes how often each child is named on the lists, and strikes out the names that are over; for numbers and creatures strikes out those without the first sign, then the next.
- try: puts numbers in the parts and checks every total, or sends each number down the tree with an option in the empty box. Good for checking and for the fewest and the most.

## How to explain
Draw three circles that all overlap, inside a box. Point to the middle: a child here is in every circle. Write that number first.
Now look at two circles together. The children in both are the middle and the part beside it, so take the middle off before you write.
Then finish each circle, and last look outside. When you add three lists, ask how often each child is read out. A child in just
two circles is read twice, so take one name off. A child in all three is read three times, so take two names off. For the fewest in
the middle, count who is missing from each circle, and let all of them be different children.

## Pictures
- venn: three sets, each with a `label` of at most 12 characters, one or two words (a test, "more than 500", may have 13), and a `color` of its own; `layout` overlap for three
  that all meet, chain, inside (two small in the first) or nested (each in the one before) where the story says so; two sets in about
  two tasks. `box: true` where the whole or the "none" is spoken of, and never drawn else: with no box nobody stands outside.
- A part holds a `count` to 9999, texts or `ask`. Of three circles a part shared by two holds two numbers of three digits on a phone, or one
  of four. A part whose count the statement or the question leaves open is drawn empty;
  where every part is empty, `regions` is left out, for an empty list is refused. In inside and nested a small circle's part names the
  large one too: roses among flowers are `"in": [1, 2]`.
- A circle's total, "both" with the middle in it, "exactly two" and the whole are words of the statement and givens, never numbers in the picture.
- features: six to ten loose cards, all alike but for three signs — horns, spots, legs, a hat —, and no rules beside them.
- branches: three question boxes, end boxes A to D; at `which-question` the sorted numbers stand as cards under the end boxes, at most two
  under a box, and a card is 1 to 99: a number of three digits is too small to read there. At `count-at` the statement lists the numbers.
- About eight tasks of 26 have no picture, all of them circles told in words; their hidden scene is the empty circles, with the box where the whole
  is told. The solution's picture fills the parts.
- The picture never shows a shared part already taken apart, a sum, or a line walked down the tree. The words name what every part holds, so a
  drawn part is never the key, and a number in the picture never equals it. Nothing is read off.

## Questions
- `count-in` (venn): how many stand in a part. Members `in`, `out`, lists of the circles by their place from 1; `either` true, in at least one of `in`;
  `exactly`, 1 to 3, in just so many of `in`; `bound`, "least" or "most". Here: `{"in": [1, 2, 3], "exactly": 2}`; `{"in": [1, 2, 3], "either": true}` at least
  one; `{"in": [], "out": [1, 2, 3]}` none; `{"in": [1, 2], "out": [3]}` two and not the third; `{"in": [2]}` a whole circle; `{"in": []}` all. No member says "at
  least two", so no task asks it. Givens, each optional: `sets`, a total for each circle or `null`; `all`, which needs the box; `parts`, single parts the statement tells, not drawn. Reads the sets, the regions
  and the box; answers {number}. Refused: a part told twice, numbers that no way agrees with, `either` beside `exactly`. Ways that differ with no `bound` prove nothing.
- The given `totals` of `count-in`: 1 to 6 totals of several parts together, each `{"in", "out"?, "either"?, "exactly"?, "count"}`, whose members name the parts just as
  the question's do, and `count`, 0 to 10 000, is what those parts add up to. `{"in": [1, 2], "count": 12}` is "12 both row and climb", the middle in it; `{"in": [1, 2, 3], "exactly": 2, "count": 9}` is
  "9 have exactly two"; `{"in": [1, 2, 3], "either": true, "count": 28}` is "28 have at least one", which tells the whole where no box is drawn. It stands beside `sets`, `all` and `parts`. Refused: a total that names no part of the
  picture, as the outside with no box; two totals of the same parts, or one that repeats a circle of `sets`, or `all`; one whose parts are all told; totals no whole numbers agree with.
- Three circles with every part open are proved for totals to 10 000, a bound too: with 170, 150 and 160 of 200 the least in all three is 80.
- `misplaced` (venn): the one number in a part its signs do not put it in; no members; givens `tests`, one for each circle in order, as `{"parity": "even"}`,
  `{"more-than": 500}`, `{"less-than": 300}`, `{"ends-in": 5}`, `{"has-digit": 7}`, whose label is the test's words: "even", "odd", "more than 500", "less than
  300", "ends in 5", "has a 7". Reads every part's texts; answers {text} of the number. Refused: a part with a count, a label in other words.
- `how-many` (features): how many loose cards keep every condition of `with`, one to three `{"feature", "is", "not"?}`; no givens; answers {number}. Three conditions here.
  With `exactly`, 1 to the length of `with`, it counts the cards that keep just so many of the conditions, whichever they are; it is refused beside `either` and where `with` holds one condition twice, as "a hat" and not "no hat". Of eight
  creatures, one for each way to have or lack "2 horns", "spots" and "a hat", three have exactly two.
- `count-at` (branches): how many of givens `sort`, two to eight numbers the statement lists, reach the end box `box`; givens `tests`, an object with the test of each question box by its words, "Even?", "More than 500?",
  "Has a 7?"; bounds to 10 000; answers {number}.
- `which-question` (branches): which option, each a label of `tests`, put in the one "?" box sends every number under the end boxes to its box; answers {text}. Refused where a number stands under a box no way
  leads it to; two options that both do it prove nothing, so check all five.

## Not allowed
- two circles with one step, or with the whole, the neither and two totals and nothing more: grade 3 did that;
- `which-question` below difficulty 3; `misplaced` and `how-many` above it; `bound` below difficulty 3, and with three circles below 5;
- "12 row and climb" where the reader cannot tell whether the middle is among them: say "both row and climb, and some of these do all three", or
  "row and climb, but do not swim";
- a whole asked with those outside left unsaid: say "each does at least one", or tell the number;
- totals that leave the part open where no bound is asked;
- a task that only reads one part, or only adds two drawn parts of one circle;
- the words "set", "union", "intersection"; "half of them", which is fractions'; a test of sharing by 3 or 9, which is divisibility's;
- clues about who has what: that is ordering's;
- children sorted by looks, by sex, by food they may not eat or by how well they do: circles are hobbies, rides, tastes and things.
