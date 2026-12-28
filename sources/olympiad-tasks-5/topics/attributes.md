---
id: attributes
title: Circles that overlap
prerequisites: []
kinds: [venn, features]
picture: 55
solver: [venn, features]
questions: [count-in, how-many]
read_off: []
answer: number
limits: {"asks:how-many": {most: 0, from: 3}}
---

## Idea
A club knows how many of its robots can walk, can sing, can dance, and nobody wrote down how many can do all three. The step of
this grade is to count those who have NOT. Of 40 robots 35 can walk, 31 can sing and 33 can dance; so 5 cannot walk, 9 cannot sing and 7 cannot
dance. Together they are 21 at most, and at least 40 − 21 = 19 robots lack nothing. The answer has two halves: it cannot be less, and it can be just
so many, when the 5, the 9 and the 7 are all different robots. Where some are known to lack everything, they stand in each of the three numbers and
are counted once: with 2 robots that can do nothing, 3 + 7 + 5 + 2 = 17 lack something, and 23 can do all. The same turn makes exact sums short. If each child
picks exactly two trips of three, those who did not pick the hill are just those who picked both others. If each has exactly one colour, those without red, without blue and without green name every child twice.
The other bounds count names on the lists: 9, 7 and 5 names are 21, two to a child, so at most 10 children stand on just two lists, and one name is over. Grade 4 filled
three circles from the middle outwards and met one bound at its hardest; here the bound is the topic's heart, and a "no" total is a fact like any other. WHO has the sign, by clues, is ordering's; the unluckiest
handful is sure-to-get's; a largest or smallest sum, product or area is largest-smallest's.

## The learner can
- turn "can" into "cannot" by the whole, and back, for each circle;
- say which parts lie outside a circle, the place outside all circles among them;
- find the fewest who must be in two, and in all three circles, by counting those who miss one;
- draw the example that reaches a bound, and see from it that the bound is the answer;
- count those who miss everything once, though they stand in every "no" total;
- find the most who can be in none, in just two or in all three circles, from the names on the lists;
- use "each picked exactly two" and "each has exactly one" to make one number out of a "no" total;
- find the middle, exactly one, exactly two or none from three totals and the whole.

## Harder
- one "no" read from a full picture: who is outside a circle (1) → a "no" total, and one part of it asked (2) → two "no" totals (3)
- creatures that lack at least one of three signs (1, 2)
- the fewest in both of two circles, told by who cannot (1), then by who can (2) → the fewest in all three, told by who cannot (2), then by who can (3) → some lack everything, or one
  part of the picture is known (4)
- each has exactly one, three "no" totals, all asked (2) → each picked exactly two, one shared part asked from one "no" (2), from two (3)
- the most in none of two circles (2) → in none of three, or the fewest in at least one (3) → the most in all three when each has at least one (4) → the most in exactly two, with a name left over, or the fewest in at least two (5)
- three totals, the whole and the middle (3) → the whole, none, three totals and exactly two, the middle asked (3, 4); numbers to 1000 (3)
- the fewest in two of them and not in the third (4)

Of the 21 pool tasks: 1 is a circle's outside, 2 are creatures, 3 have two circles, 6 ask the fewest in all three, each told in another way, 4 ask another bound, 3 say "exactly one" or "exactly two" for each, 2 are three totals with
the middle or none asked. No two tasks share the story, the unknown and the way it is told. Stories: robots, kites, puppets, a camp's trips, boats with a flag and a lamp, clay pots, garden beds, postcards, a
music school, books with maps, tents, masks, trains, beetles, a choir's songs, a rainy day's games, stamps, a treasure hunt's clues, biscuits with nuts, honey or seeds.

## Examples
1. **Difficulty 1.** "Boats lie in a harbour. Some have a flag, some have a lamp and some have a net. The picture shows how many boats stand in each part. How many of the boats have no net?"
   Picture: venn — three overlapping circles "flag", "lamp", "net" in a box; counts 6 only flag, 4 only lamp, 5 only net, 7 flag and lamp, 3 flag and net, 2 lamp and
   net, 1 in the middle, 8 outside. The solution's picture: the same.
   Answer: 25 (6 + 4 + 7 + 8). Options: 10, 11, 17, 25, 28.
   Trap: 17 (neither-forgotten: leaves out the eight outside the circles); 11 (answered-other-question: counts those that have a net, 5 + 3 + 2 + 1); 10 (kind-too-narrow:
   takes only those with a flag alone or a lamp alone, 6 + 4); 28 (answered-other-question: counts those that have something).
   Given: `{"ask": "count-in", "in": [], "out": [3]}`, no givens; number options.
2. **Difficulty 2.** "Children bring kites to a festival. 19 of the kites have no tail. The picture shows some of the numbers. How many kites have a bell and a ribbon, but no tail?"
   Picture: venn — three overlapping circles "tail", "bell", "ribbon" in a box; 5 only bell, 4 only ribbon, 3 outside, "?" in bell and ribbon, the other parts empty. The solution's picture: 7 in its part.
   Answer: 7 (outside the circle "tail" stand 5, 4, 3 and the part asked, 19 − 12). Options: 7, 9, 10, 12, 14.
   Trap: 10 (neither-forgotten: takes off 5 and 4, not the three outside); 12 (stopped-early: gives those taken off, 5 + 4 + 3); 14 (stopped-early: takes off the kites with
   only a bell and stops); 9 (answered-other-question: gives those with just one thing, 5 + 4).
   Given: `{"ask": "count-in", "in": [2, 3], "out": [1]}`, givens `{"totals": [{"in": [], "out": [1], "count": 19}]}`; number options.
3. **Difficulty 3.** "A camp has three trips: to the lake, to the hill and to the cave. Each of the 30 children picks exactly two of them. 8 children do not pick the lake, and 13 do not pick the hill. How many pick both the lake and the hill?"
   No picture. Hidden scene: venn — three overlapping circles in a box, "lake", "hill", "cave", every part empty. The solution's picture: 9, 13 and 8 in the three parts shared by two.
   Answer: 9 (who leaves out one trip picks both others; the children who leave out the cave are 30 − 8 − 13). Options: 9, 17, 21, 22, 39.
   Trap: 21 (stopped-early: 8 + 13, the children who leave out the lake or the hill); 39 (shared-once: adds 22 for the lake and 17 for the hill); 22 (answered-other-question: those who
   pick the lake); 17 (answered-other-question: those who pick the hill).
   Given: `{"ask": "count-in", "in": [1, 2]}`, givens `{"all": 30, "totals": [{"in": [1, 2, 3], "exactly": 2, "count": 30}, {"in": [], "out": [1], "count": 8}, {"in": [], "out": [2], "count": 13}]}`; number options.
4. **Difficulty 4.** "A theatre has 36 puppets. 32 of them can walk, 30 can sing and 28 can dance. The picture shows how many can do none of these things. What is the smallest possible number of puppets that can do all three?"
   Picture: venn — three overlapping circles "walk", "sing", "dance" in a box; 2 outside, "?" in the middle, the other parts empty. The solution's picture: 22 in the middle, 2 sing and dance, 4 walk and dance, 6 walk and sing, 2 outside, 0 in every other part.
   Answer: 22 (4 cannot walk, 6 cannot sing, 8 cannot dance, the two among them each time; 2 + 4 + 6 + 2 = 14 lack something at most, 36 − 14). Options: 14, 18, 22, 24, 28.
   Trap: 18 (double-count: 36 − 4 − 6 − 8, the two that can do nothing taken off three times); 24 (neither-forgotten: takes off 2, 4 and 6 and forgets the two themselves); 14 (stopped-early: gives those that lack something); 28
   (answered-other-question: gives the largest number there can be).
   Given: `{"ask": "count-in", "in": [1, 2, 3], "bound": "least"}`, givens `{"all": 36, "sets": [32, 30, 28]}`; number options.
5. **Difficulty 5.** "On a rainy day 17 children paint, 14 build and 12 sing. Some children do more than one of these things, but nobody wrote down who. What is the largest possible number of children who did exactly two of them?"
   No picture. Hidden scene: venn — three overlapping circles "paint", "build", "sing", every part empty, no box. The solution's picture: 9 paint and build, 7 paint and sing, 5 build and sing, 1 only paints, 0 elsewhere.
   Answer: 21 (17 + 14 + 12 = 43 names, two to a child, so 21 children at most and one name over; the picture shows such a day). Options: 14, 21, 22, 26, 43.
   Trap: 22 (bound-without-example: halves 43 and goes up, though the last child would have one name only); 26 (bound-without-example: lets all who build or sing also paint, 14 + 12, though only 17 paint); 14 (kind-too-narrow: pairs only painting and
   building); 43 (shared-once: takes every name for another child).
   Given: `{"ask": "count-in", "in": [1, 2, 3], "exactly": 2, "bound": "most"}`, givens `{"sets": [17, 14, 12]}`; number options.

## Mistakes
- shared-once: takes the sum of the lists as if nobody stood on two of them.
- neither-forgotten: forgets those outside all the circles when it counts who has not, or lets the whole club stand inside.
- double-count: takes those who lack everything off once for each circle.
- three-counted-in-two: puts the middle among those in exactly two, or takes it off the lists once and not twice.
- bound-without-example: gives a bound no example reaches: half an odd number of names, or more in a pair than one list holds.
- stopped-early: gives those who lack something, a "no" total or a sum on the way.
- answered-other-question: gives who has for who has not, the most for the fewest, a whole circle or another part.
- kind-too-narrow: takes one part for all outside a circle, or bounds two circles where three are asked.

## Ways
- count-those-without: writes the "no" number beside each circle, adds them, takes the sum off the whole; those who lack everything count once. The goal for the fewest in all.
- draw: draws the circles in a box and fills in an example that reaches the bound. Good for every story in words.
- middle-first: puts a letter or a try in the middle, takes it from each shared part, then from the circles. The goal where all the totals are told.
- make-a-table: writes for each list "yes" and "no", two numbers that make the whole. Good for three totals.
- mark-off: gives each child two names of the lists, strikes them out, and sees what is left over. Good for the most in exactly two.

## How to explain
It is hard to count those who can do everything, so turn it round. Who can NOT do the first thing? Write the number beside the circle, and do the same for the others.
Everyone who is missing something stands in one of these numbers. If they are all different children, the numbers take up the most room, and the fewest are left for the middle. Now try it: draw such a
club and check every total. Is somebody in none of the circles? Then that child stands in every "no" number, and you count the child once. When the question says "largest", ask how many names each child
uses up.

## Pictures
- venn: two or three sets, each a `label` of at most 12 characters and a `color` of its own; `layout` overlap, but apart where each has exactly one thing: three circles in one wide row, their words small on a phone, so such a task tells all in words. `box: true` where the whole, the "no" or the
  "none" is spoken of; with no box nobody stands outside. At most three circles.
- A part holds a `count` or `ask`; three digits at most where two circles share it on a phone. A part the statement leaves open is drawn empty, and the statement then says "The picture shows some of the numbers". Where every
  part is empty, `regions` is left out: an empty list is refused.
- A circle's total, a "no" total, the whole and "exactly two" are words of the statement and givens, never numbers in the picture; the picture carries a fact the words do not, the outside or a shared part.
- features: six to nine loose cards alike but for three signs, as horns, spots and a hat; no rules beside them. Three tasks, one of them a reference task, difficulties 1 and 2.
- About 13 of 26 tasks show a picture; those of difficulty 5 and most told by two totals and a rule have none. Their hidden scene is the empty circles.
- The solution's picture is the example that reaches the bound, every part filled, so that the child can add up each circle. The statement's picture never shows a "no" number or a shared part worked out. Nothing is read off.

## Questions
- `count-in` (venn): how many stand in a part. Members `in`, `out`, lists of circles by their place from 1; `either` true, in at least one of `in`; `exactly`, 1 to 3, in just so many of `in`; `at-least`, 1 to 3, in so many of `in` or more; `bound`, "least" or "most". `{"in": [], "out": [3]}` is
  all who have not the third; `{"in": [], "out": [1, 2, 3]}` none; `{"in": []}` all. Givens, each optional: `sets`, a total for each circle or `null`; `all`, which needs the box; `parts`, single parts told and not drawn; `totals`, 1 to 6, each
  `{"in", "out"?, "either"?, "exactly"?, "at-least"?, "count"}`, `count` 0 to 10 000. Reads the sets, the regions and the box; answers {number}. Refused: `bound` "most" where a part asked stands in no total; a total that names only parts told already or the same parts as another; two of `either`, `exactly` and `at-least` together, or one of them with an empty `in`;
  numbers no way agrees with. Where the ways differ and no `bound` is asked, nothing is proved.
- "Each picks exactly two of three" is `all` and a total of `exactly` 2 with the same count: the solver then puts 0 in every other part. "Each has exactly one" is three sets `apart` with no box. "Each has at least one" is the box with `parts` `{"in": [], "count": 0}`.
- Bounds proved: of 40, with 35, 31 and 33, the least in all three is 19; of 1000, with 900, 850 and 700, 450; of 30, with 17, 14 and 12, the most in none 13, the least in at least one 17; with 14, 12 and 11 on the lists and 20 children, each with at least one, the most in
  all three 8; of 20, with 16, 17 and 5, the least in the first two and not the third 8. The statement says "smallest possible number": the solver does not tell the child that the example exists, the solution does.
- `how-many` (features): how many loose cards keep `with`, one to three `{"feature", "is", "not"?}`; `either` true, at least one of them, so three conditions with `not` and `either` count those that lack at least one sign; `exactly`, just so many of them. No givens; {number}.
- The fewest in at least two circles is `at-least` 2 with `bound`. Of 40 kites 33 have a tail, 31 a bell and 29
  a ribbon: `{"ask": "count-in", "in": [1, 2, 3], "at-least": 2, "bound": "least"}`, givens `{"all": 40, "sets": [33, 31, 29]}`, gives 27 (93 in the three lists; 26 in all three, 1 in just two, 13 in one). One or two hard tasks ask it; no example does.

## Not allowed
- three circles filled from the middle outwards and nothing more, a number in the wrong part, a tree of questions: grade 4 did these; two circles with their totals and no bound: grade 3;
- a bound with three circles at difficulty 1; the most in exactly two, or the fewest in at least two, below 5;
- a bound where the question does not say "the smallest possible number" or "the largest possible number";
- "12 row and climb" where the reader cannot tell whether the middle is among them; a whole with those outside left unsaid;
- a bound whose example needs a part below zero, or an answer that is 0;
- a fourth circle or a fourth sign; the words "set", "union", "at random"; a part or a percent of the club, which are fractions' and percents';
- "surely", things taken without looking: sure-to-get's; clues about who has what: ordering's;
- children sorted by looks, by sex, by food they may not eat or by how well they do; "cannot" is said of toys and puppets, or as "did not pick", rather than of a child.
