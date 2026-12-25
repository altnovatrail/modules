---
id: legs-and-ears
title: Two kinds together
prerequisites: [equal-groups, shape-sums]
kinds: [groups]
picture: 35
solver: groups
questions: [heads-and-legs, two-kinds, kinds-by-fact]
read_off: []
answer: number
limits: {of-a-kind: 12, things-in-all: 24, "asks:kinds-by-fact": {most: 0, until: 1}}
---

## Idea
Two kinds stand together, and two facts are known of them. Suppose that all are of one kind, see how far the total
is off, and share that by what one swap changes. Grade 3 did it with legs, seats and prices, both kinds adding to
the total; a loss came only at its last step. The new step of grade 4 is a kind that takes away. Ten throws, 4
points for a hit and 1 point off for a miss, 20 points in the end: ten hits would give 40, so 20 are lost. A miss
does not bring its 4 and takes 1 more, so one swap costs 5, and 4 throws missed. A third kind may bring nothing at
all, an answer left out: it costs what it did not bring, and no more. The same thought serves a difference in place
of a sum: "the tickets for grown-ups bring 420 coins more than those for children" counts one kind with plus and
the other with minus. The second new step is a fact that ties the numbers of two kinds: 6 more of one than of the
other, as many of one as of the other, two times as many. Take off what is more, then put the kinds in sets, one of
each, and share the total by a set. With three kinds where two are alike in number, a set of those two is swapped
as one. Grade 3 keeps two kinds that both add up, where nothing has to be taken off the totals but a kind in sight;
the topic takes in no other. One size of group is equal-groups'; two equalities of things that weigh are
shape-sums'; in how many ways a sum is paid is coins'; amounts told by one another with no worth of their own are
compare-groups'.

## The learner can
- suppose that all are of one kind, and count what that gives;
- say what one swap changes: 4 not gained and 1 taken away make 5;
- tell a wrong answer, which takes away, from one left out, which brings nothing;
- take off first what is seen or told: its things from the things, its points from the points;
- work with a difference of two totals as with a sum;
- take off "6 more" with their parts, and share the rest by a set of one of each;
- swap a set of two for two of a third kind;
- check every fact with the numbers found.

## Harder
- one loss, all answered (1, 2) → some left out, how many is told (2, 3) → as many left out as wrong (4, 5)
- 10 things (1) → 20 to 30 (2, 3) → 50 to 200, whole tens and hundreds (4, 5)
- the kind that adds asked (1, 2) → the kind that takes away, or how many points it cost (3, 4)
- two sizes in a picture, "6 more like A" (2) → "two times as many like A as like B" (3) → "as many like A as like
  B" and a third size, the number of all told too (4)
- a third kind in sight and a loss behind the fence (3) → a third kind in sight and a fact of the two hidden (4)
- the total of two kinds with "4 more of one" (2) → "two times as many" (3) → three kinds, two of them alike (4, 5)
- two sizes in a picture, and so many of all stand empty (1) → some things lie beside them too (2) → 100 to 200 of
  them (3)
- the difference of two totals known, not the sum: 20 things (3) → 60 to 200 (4)
- the 26 tasks, about: 10 of a kind that takes away, 3 of them with answers left out; 4 of a difference of totals; 8
  of a fact that ties two kinds; 4 of two sizes where some stand empty or some things lie beside, the question
  `two-kinds`, all of them in the pool, for no example and no reference task asks it.
- stories: throws at a ring, a board game with cards, a quiz, a robot that steps forward and back, a snail that
  climbs by day and slides by night, a lift that goes up and down, tickets, packs, tables, tents, lorries and vans,
  ladybirds and spiders, jars with and without a lid that costs extra, a game with counters won and given back.

## Examples
1. **Difficulty 1.** "A toy robot makes 10 moves. A long move takes it 3 steps forward. A short move takes it 1 step
   back. In the end it stands 18 steps in front of its start. How many long moves does it make?"
   No picture. Hidden scene: groups — one fence, labelled "Robot". Solution: a group of 7 cards "3", labelled
   "Forward", and a group of 3 cards "1", labelled "Back".
   Answer: 7 (10 × 3 = 30, 30 − 18 = 12 lost, a short move costs 3 + 1 = 4, 12 ÷ 4 = 3 short ones, 10 − 3 = 7).
   Options: 3, 6, 7, 8, 12.
   Trap: 3 (answered-other-question: gives the short moves); 6 (penalty-forgotten: takes 3 steps for a short move,
   12 ÷ 3 = 4 of them); 8 (half-checked: 8 and 2 make 10 moves, but 22 steps); 12 (stopped-early: gives the steps
   lost).
   Given: `{"ask": "heads-and-legs", "of": {"card": "3"}, "heads": 10, "parts-in-all": 18}`, givens
   `{"parts": [{"thing": {"card": "3"}, "count": 3}, {"thing": {"card": "1"}, "count": -1}]}`.
2. **Difficulty 2.** "Every plate at the party looks like plate A or like plate B. There are 6 more plates like A
   than plates like B. All the plates together hold 50 biscuits. How many plates look like A?"
   Picture: groups — plate A with 3 biscuits, plate B with 5 biscuits. Solution: the same two plates, and the steps
   in words.
   Answer: 10 (6 × 3 = 18, 50 − 18 = 32, a set of one A and one B holds 8, 32 ÷ 8 = 4 sets, 4 + 6 = 10).
   Options: 4, 5, 10, 14, 15.
   Trap: 4 (answered-other-question: gives the plates like B); 14 (answered-other-question: gives all the plates);
   5 (half-checked: 5 like A and 7 like B hold 50 biscuits, but A has not 6 more); 15 (half-checked: 15 like A and 1
   like B hold 50, but A has 14 more).
   Given: `{"ask": "kinds-by-fact", "of": "A", "parts-in-all": 50}`, givens
   `{"facts": [{"of": "A", "than": "B", "more": 6}]}`.
3. **Difficulty 3.** "Ola has 14 things from a game, medals and balls. A medal gives 10 points. A green ball gives 6
   points, and a red ball takes 2 points away. All her medals are in the picture, and all her balls are behind the
   fence. Ola has 76 points. How many green balls does she have?"
   Picture: groups — 4 medals with no holder, labelled "Medals"; a fence labelled "Balls". Solution: the medals, a
   group of 7 green balls and a group of 3 red balls.
   Answer: 7 (14 − 4 = 10 balls, 76 − 40 = 36 points; 10 × 6 = 60, 24 lost, 6 + 2 = 8, 3 red ones, 10 − 3 = 7).
   Options: 3, 6, 7, 8, 24.
   Trap: 3 (answered-other-question: gives the red balls); 6 (penalty-forgotten: 24 ÷ 6 = 4 red ones, 10 − 4); 8
   (half-checked: takes off the points of the medals, not the medals: 14 × 6 = 84, 48 lost, 6 red ones); 24
   (stopped-early: gives the points lost).
   Given: `{"ask": "heads-and-legs", "of": {"ball": "green"}, "heads": 14, "parts-in-all": 76}`, givens
   `{"parts": [{"thing": "toy.medal", "count": 10}, {"thing": {"ball": "green"}, "count": 6}, {"thing": {"ball":
   "red"}, "count": -2}]}`.
4. **Difficulty 4.** "A puppet theatre sells 120 tickets. A ticket for a child costs 4 coins, and a ticket for a
   grown-up costs 6 coins. The tickets for grown-ups bring 420 coins more than the tickets for children. How many
   tickets for children are sold?"
   No picture. Hidden scene: groups — one fence, labelled "Theatre". Solution: one swap, a card "6" labelled "Grown-up",
   a card "4" labelled "Child" and a card "10" labelled "One swap"; the words give the steps.
   Answer: 30 (all for grown-ups bring 120 × 6 = 720 coins more; 720 − 420 = 300 too many; one swap takes 6 off one
   side and puts 4 on the other, 10; 300 ÷ 10 = 30; 90 × 6 − 30 × 4 = 420).
   Options: 30, 50, 60, 90, 300.
   Trap: 50 (full-for-difference: shares 300 by the 6 coins of one ticket alone); 60 (half-checked: 60 and 60 make
   120 tickets, but only 120 coins more); 90 (answered-other-question: gives the grown-ups' tickets); 300
   (stopped-early: gives the coins that are too many).
   Given: `{"ask": "heads-and-legs", "of": {"card": "4"}, "heads": 120, "parts-in-all": 420}`, givens
   `{"parts": [{"thing": {"card": "4"}, "count": -4}, {"thing": {"card": "6"}, "count": 6}]}`.
5. **Difficulty 5.** "A quiz has 25 questions. A correct answer gives 4 points, and a wrong answer takes 2 points
   away. A question with no answer gives nothing. Noor leaves out as many questions as she gets wrong. She ends with
   70 points. How many correct answers does she give?"
   No picture. Hidden scene: groups — one fence, labelled "Quiz". Solution: one swap, two cards "yes" labelled "Before",
   and a card "no" and a card "0" labelled "After"; the words give the steps.
   Answer: 19 (all correct give 100; 100 − 70 = 30 lost; one wrong and one left out cost 6 + 4 = 10; 30 ÷ 10 = 3 of
   each; 25 − 6 = 19; 19 × 4 − 3 × 2 = 70).
   Options: 3, 6, 15, 19, 30.
   Trap: 3 (answered-other-question: gives the wrong answers); 6 (answered-other-question: gives the wrong ones and
   those left out together); 15 (missed-case: forgets that one left out costs 4 too: 30 ÷ 6 = 5 of each, 25 − 10);
   30 (stopped-early: gives the points lost).
   Given: `{"ask": "kinds-by-fact", "of": {"card": "yes"}, "heads": 25, "parts-in-all": 70}`, givens `{"parts":
   [{"thing": {"card": "yes"}, "count": 4}, {"thing": {"card": "no"}, "count": -2}, {"thing": {"card": "0"},
   "count": 0}], "facts": [{"of": {"card": "0"}, "than": {"card": "no"}, "more": 0}]}`.

## Mistakes
- penalty-forgotten: takes for a miss only the points it did not bring, and forgets those it takes away.
- full-for-difference: shares what is off by the worth of one thing, not by what one swap changes.
- half-checked: finds numbers that keep one fact and not the other, or takes a known kind off one total alone.
- answered-other-question: finds one kind and gives it where the task asks for the other, or gives all together.
- stopped-early: gives the points lost, or the parts too many or missing, as if they were things.
- same-parts-for-all: gives every thing the same worth and shares the whole total by it.
- missed-case: leaves out the third kind, or what an answer left out did not bring.
- counted-items-not-values: takes the things from the points, as if each were worth one.

## Ways
- suppose-all: supposes all of one kind, sees how far the total is off, and shares that by what one swap changes. The
  goal of the topic.
- make-a-table: writes the numbers of each kind and the total, one swap a line, and sees by how much the total
  changes. Good for finding what a swap costs.
- draw: draws one set, one of each kind, and asks how many such sets there are. Good for "6 more" and "as many as".
- try: takes two numbers that fit one fact, checks the other, and swaps one. Good for a start and for checking.

## How to explain
Pretend that every throw was a hit. How many points would that be? There are fewer in the end, so some throws were
misses. Now change one hit into a miss and watch the points. First the points of the hit go away. Then the miss
takes its own away as well. Both together are what one miss costs. How many times does that fit into the points that
are gone? So many were misses. If a story says that there are some more of one kind, put those aside with all they
hold. Now both kinds are equal in number: tie them in twos, one of each, and count the bundles. Read the question
again: which kind does it want?

## Pictures
- About nine tasks of the 26 show a picture, of two sorts. One shows two or three plates, boxes or baskets, one of
  each size, labelled "A", "B" and "C": at most three holders with at most 12 things each and 24 in all, so that the
  things stay large on a phone. The other shows a kind in sight, at most 12 of it, beside a fence with a "?": the
  statement says that all the others are behind it.
- Never drawn: how many there are of a kind that is asked, the points in all, or a number of legs. The statement
  tells what each thing is worth.
- A task in words keeps a hidden scene of one fence, with a label of its own of at most 10 letters, the place of the
  story: two tasks with one scene are near copies to the gates.
- A kind with no picture of its own is a card, at most 3 characters, "yes", "no", or a whole number to 10 000; the
  cards of one task differ. A kind that takes away is never a card with a minus: a ball of another colour, "no", or
  the bare number under a label, "Back".
- No read-off: the words name what is in sight and say that a fence hides the rest. A number in sight must not be the
  key.
- The solution's picture shows the kinds, so many of each, where they are at most 24 things. A task told in words always has a
  `solution_scene` of its own, one swap or the swaps, within 24 cards, large numbers too: without it the hidden fence
  with its "?" is drawn as the solution.

## Questions
- `heads-and-legs` (groups): of two kinds behind the scene's one fence, some of each, how many are `of`; question
  members `{"of", "heads", "parts-in-all"}`, `heads` 2 to 10 000, `parts-in-all` 1 to 10 000; givens `{"parts":
  [{"thing", "count"}]}`, one entry for each kind, 1 to 10 000, and for one of the two hidden kinds also −1000 to −1.
  Things in sight are counted in both totals, and the solver takes them off. It reads the fence and every thing in
  sight; the answer {number}. A difference of two totals is asked with the count below zero for the kind that is
  less, as example 4 does. Not proved: totals that no whole numbers make. Refused: a kind in sight with a loss or
  with 0, two hidden kinds worth the same, both below zero, `of` in sight. Answers left out, when their number is
  told, are taken off `heads` by the writer.
- `two-kinds` (groups): the scene shows two labelled holders, one of each size; of `groups` holders like them with
  `things-in-all` things, how many are like `of`; question members `{"of", "groups", "things-in-all"}`, `groups` 2 to
  10 000, `things-in-all` 3 to 10 000; givens none; reads both holders; the answer {number}. Refused: three holders,
  a fence, two holders with as many things. What stands empty or lies beside is told in words, and the writer takes it
  off both numbers first. Example: A with 6 tulips, B with 9, 45 baskets, 5 of them empty, 285 tulips: `groups` 40, and
  25 are like A.
- `kinds-by-fact` (groups): two to four kinds with the total of their parts and one to three facts that tie their
  numbers; how many there are of one. Question members `{"of", "parts-in-all", "heads"}`: `of` a kind,
  `parts-in-all` 1 to 10 000, `heads`, optional, all the things together, 2 to 10 000. Givens `{"parts", "facts"}`.
  The scene is one of two. With one fence the kinds are the things of `parts`, 2 to 4, each with its count, −1000 to
  10 000, 0 among them; a kind in sight has the number that is seen, and there is 1 at least of each behind the
  fence. With two or three holders and no fence the kinds are the holders, each with a label of its own, named by it
  and worth the number of things it shows, and `parts` is left out. `facts`, each one of `{"of", "than", "more": 0 to
  1000}` — so many more of the one than of the other, 0 for as many —, `{"of", "than", "times": 2 to 9}` — so many
  times as many of the one as of the other —, `{"of", "count": 1 to 10 000}`, a number that is told. It reads the
  fence and all in sight, or every holder; the answer {number}, when `of` has one number in all the ways that keep
  the totals and every fact. Not proved: no whole numbers, or two different ones for `of`, which are then the
  candidates. Refused: a kind of a fact that is not among the kinds, a fact of a kind and itself, one kind named two
  times in `parts`, a kind in sight that `parts` does not name, `of` in sight or told by `count`, no kind worth more
  than 0, a kind behind the fence worth 0 or less and no `heads`, `parts` with no fence. A fact the answer does not
  need is not refused: leave it out. Example 2 answers 10, example 5 answers 19. Three prices, 4, 6 and 10 coins, 60
  tickets, 450 coins, as many of 4 as of 6: 15 of 4.

## Not allowed
- two kinds that both add up, with both totals told and nothing to take off first: grade 3 asks that;
- a number below zero, in words, in signs or as a score on the way: say "takes 2 points away", and let the score in
  the end stay above zero;
- "no answer" without saying that it gives nothing; a loss told only as "loses points";
- more than 200 things, a total above 10 000, or a swap, or a set of one of each kind, worth anything but 2 to 10 or
  whole tens: the child shares by it, and by no other number of two digits;
- a fact that ties two kinds before difficulty 2; three kinds with two facts before difficulty 4;
- a price of one thing asked, or change: equal-groups; the ways to pay: coins; "3 parts to 5": ratio-sharing;
- parts that the statement does not give, or legs to be counted from a picture;
- a picture that shows how many of a hidden kind there are;
- wrong answers as a shame, a child who is last, money lost, or an animal hurt or missing a leg.
