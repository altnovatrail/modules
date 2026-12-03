---
id: number-puzzles
title: Pyramids, magic figures, targets
prerequisites: [count-objects, rules]
kinds: [pyramid, magic, target]
picture: 100
solver: [pyramid, magic, target]
questions: [brick, slot, score, impossible-total, which-holder-most, which-holder-fewest]
read_off: []
answer: number
limits: {wall-rows: 3, boards: 4, darts: 4}
---

## Idea
Three kinds of number puzzle: a wall of bricks where two bricks side by side add
up to the brick on top of them; a triangle or a cross of circles whose lines all
add up to the same number; and a target whose rings score points for the darts
that hit them. The learner fills a missing brick, a missing circle, the score of
the darts, and finds the total that darts cannot make. The olympiad steps are
picking the right line or the right two bricks, seeing that a brick in the
middle is used twice, filling first the line that has one empty circle, and that
some totals can never come out. All numbers stay within 20.

## The learner can
- add the two bricks under a brick, and fill a wall from the bottom up;
- find a missing brick below by taking away: 9 is 5 and something;
- add the points of two or three darts, two darts in one ring counted twice;
- complete the one line of a magic figure that has a single empty place;
- use number cards once each, so that every line adds up to the same;
- list every total two darts can make, and find the one that is missing;
- try a number in a bottom brick and check it in both bricks above.

## Harder
- a wall of 2 rows → 3 rows → 3 rows with the missing brick at the bottom
- one step (the top from two bricks) → two steps (the middle row, then the top)
- one dart → two darts → three darts, two of them in one ring
- a line with one empty place → a line with two, after another line is filled → three lines sharing corners, cards to place
- the score of the darts drawn → the one total of the options two darts cannot make → the same for three darts
- one board → four boards to compare, each with a child's name (whose darts scored the most) → the same for the fewest
- a number found by adding → by taking away → by trying and checking

## Examples
1. Difficulty 1. "Two bricks side by side add up to the brick above them.
   Which number goes on top?"
   Picture: pyramid — rows from the top: [?], [6, 8], [4, 2, 6]; rule sum, the
   key shown (`showRule: true`).
   Answer: 14. Options: 8, 12, 13, 14, 15.
   Given: `{"ask": "brick"}`, givens none; number options.
   Trap: 12 (skipped-a-step: added the bottom row 4 + 2 + 6); 13 (off-by-one:
   counted on one too few from 8).
2. Difficulty 2. "Each dart scores the points of the ring it hits. How many
   points do the darts score in all?"
   Picture: target — one board of rings scoring, from the centre out, 3, 2 and 1;
   hits [1, 2, 2]: one dart in the centre, two in the ring of 2.
   Answer: 7. Options: 3, 5, 6, 7, 8.
   Given: `{"ask": "score"}`, givens none; number options.
   Trap: 3 (counted-items-not-values: counted the darts); 5
   (missed-case: added 3 and 2, one dart for the ring of 2).
3. Difficulty 3. "Each side adds up to 12. Put each card in an empty circle.
   Which card goes in the circle with a question mark?"
   Picture: magic — a triangle, 3 circles on each side; slots clockwise from
   the top corner: 7, ?, empty, 5, 4, empty; no sum tags (the statement gives
   12); pool 1, 2, 3. Facts: 7, 2, 3, 5, 4, 1.
   Answer: 2 (the bottom side needs 3 in its empty corner, 4 + 5 + 3; then the
   right side needs 2, 7 + 2 + 3). The right side alone could take 2 or 3.
   Options: 1, 2, 3, 5, 7.
   Given: `{"ask": "slot"}`, givens `{"sum": 12}` (`sums` [null, null, null]);
   number options.
   Trap: 3 (wrong-part: puts in the asked circle the card the bottom side needs);
   5 (stopped-early: took 7 from 12 and stopped).
4. Difficulty 4. "Two darts both hit this target. Which total can they not score?"
   Picture: target — one board of rings scoring, from the centre out, 5, 3 and 1;
   no darts drawn.
   Answer: 7. Options: 2, 4, 6, 7, 10.
   Given: `{"ask": "impossible-total"}`, givens `{"darts": 2}`; number options:
   the solver tries each, and exactly one is a total two darts cannot make.
   Trap: 10 (ignored-condition: thinks two darts cannot hit the same ring, so not
   5 + 5); 2 (ignored-condition: so not 1 + 1).
5. Difficulty 5. "Two bricks side by side add up to the brick above them.
   Which number goes in the brick with the question mark?"
   Picture: pyramid — rows from the top: [14], [empty, empty], [5, ?, 3]; rule
   sum, no key. Facts: [14], [8, 6], [5, 3, 3].
   Answer: 3. Options: 2, 3, 4, 6, 7.
   Given: `{"ask": "brick"}`, givens none; number options.
   Trap: 6 (skipped-a-step: took the top as the sum of the bottom row, 14 − 5 − 3);
   2 (half-checked: made the left middle brick 7, half of 14, and did not check the right one).

## Mistakes
- skipped-a-step: adds the whole bottom row to get the top, leaving out the middle row.
- wrong-part: completes a line or a pair of bricks other than the one with the question mark.
- missed-case: leaves out a dart, or a total two darts can make.
- counted-items-not-values: counts the darts or the bricks instead of adding their numbers.
- half-checked: makes one brick above right and does not check the other brick that uses the same number.
- ignored-condition: drops a fact of the task, such as that two darts may hit one ring.
- off-by-one: counts on one too few or one too many when adding, such as 8 and 6 as 13.
- stopped-early: gives a part of the sum, such as 12 take away one corner, instead of finishing.
- judged-by-look: picks a board by where its darts sit, such as one dart in the centre or darts on the outer ring, not by adding their points.
- reversed-relation: names the board with the fewest points when the most is asked, or the other way round.

## Ways
- point: puts two fingers on two bricks side by side and says their sum for the brick above. Good for every wall.
- count-in-order: fills the wall row by row from the bottom, or adds the darts one by one. Good for walls and targets.
- try: tries 1, 2, 3… in the empty place and checks every line or brick that uses it. The goal for the bottom brick and for cards.
- list-in-order: lists the totals two darts make in order (1 + 1, 1 + 3, 1 + 5, 3 + 3, 3 + 5, 5 + 5) and ticks the options found. The goal for the impossible total.

## How to explain
Every brick sits on two bricks, like a child on two friends' shoulders: its
number is theirs added together. Fill the wall from the bottom up, two bricks at
a time. In the triangle, find the side that has only one empty circle, and count
up from what it already has to 12; then that side helps the next. For darts, say
the ring of each dart aloud and add as you go. To find a total no darts make,
write every pair, small ones first.

## Pictures
- pyramid draws walls: `rows` from the top down, each one brick longer, 2–3 rows
  in this topic; an entry is a number, `null` for an empty brick, or
  `{"ask": true}`; `rule` is "sum"; `showRule: true` draws the key, which tasks of
  difficulty 1–2 show. `facts.values` may give every brick so the kind's check
  proves the wall; the solver does not need them: it tries every whole number
  from 0 up to the largest number the wall shows in each bottom brick that shows
  none, and proves the asked brick only when every wall that fits gives it one
  number. Exactly one brick is `{"ask": true}`, and the wall shows a number.
- magic draws figures: `shape` "triangle" (`perSide` 3; slots clockwise from the
  top corner: top, right middle, bottom right, bottom middle, bottom left, left
  middle) or "cross" (`arm` 1; cells top, left, middle, right, bottom); `slots`
  with numbers, `null` and one `{"ask": true}`; `sums`, one tag per line, or null
  where the statement gives the sum, or no `sums` at all when the statement
  gives one sum for every line: then `givens.sum` is that sum; `pool`, the
  number cards to place, each once; `facts.values` for every slot, optional.
  Without a pool, every empty circle must lie on a line whose sum is known.
- target draws boards: one to four `targets`, each `rings` (2–3 scores from the
  centre out) and `hits` (ring numbers from 1, the centre; at most 4 darts), or
  no `hits` for a task about totals (a dart drawn there is a fact
  `impossible-total` does not read, so the gate refuses it); a `label` of its
  own on every board when boards are compared, a child's name, by which
  `which-holder-most` and `which-holder-fewest` answer. Such a task compares
  four boards, so that its five options are the four names and "It cannot be
  told". A board whose
  score is asked may show `"total": "ask"`, a "?" below it, never a number.
- Every task shows its picture; the statement says only the rule ("two bricks
  add up to the brick above them", "each side adds up to 12"), never a number the
  picture shows: where the statement gives a sum, `sums` holds null.
- Never draw the answer: no filled brick, slot or score where the question asks,
  no number `total` under a board whose score is asked (the solver refuses it),
  and no dart in a ring whose score is "?".
- Read-off: the topic has no read-off question. The alts give the numbers and
  the hits, never a sum, so every question keeps its key step out of both the
  picture and the alt. A read-off question, where one comes, is at most a quarter
  of a topic's tasks.
- The solution picture draws the puzzle again filled in: every brick, every
  slot with its card, or the board with the darts of each possible total.

## Questions
- `brick` (pyramid): the number of the asked brick, every brick the sum of the two under it; question members `{"ask": "brick"}`; givens none; reads every row of the wall (`rule: "sum"`, one `{"ask": true}`); a wall that leaves the brick two numbers, or none, has no answer, so the gate refuses it; the answer {number}, so number options.
- `slot` (magic): the number of the asked circle, every line adding up to its sum and each card of the pool used once; question members `{"ask": "slot"}`; givens `{"sum": n}` when `sums` holds null or the figure has no `sums`, none when every line shows its tag (then `givens.sum` is refused); reads the slots, the sums shown and the pool; a figure that leaves the circle two numbers, or none, has no answer; the answer {number}, so number options.
- `score` (target): the points of the darts on a board; question members `{"ask": "score", "board"?: <board index or label>}` (`board` is needed when there are two boards or more); givens none; reads the board's rings and hits, and refuses a board with no darts, a number `total` or a dart in a ring whose score is "?"; the answer {number}, so number options.
- `impossible-total` (target): which of the totals the options offer the darts cannot score all together, each dart hitting the board, two in one ring allowed; question members `{"ask": "impossible-total", "board"?: <board>}`; givens `{"darts": n}`, 1 to 4, the darts the statement names; reads the board's rings and the task's number options, every one a whole number; exactly one option must be a total the darts cannot make; the answer {number}, so number options.
- `which-holder-most` (target): the board whose darts score the most; question members `{"ask": "which-holder-most"}`; givens none; reads every board, two to four, each with a label of its own; a tie has no answer; the answer {text: "<the board's label>"}, so text options written exactly as the labels, and with four boards the fifth option "It cannot be told", `{"undecided": true}`, never the key (a tie has no answer, so the gate refuses it).
- `which-holder-fewest` (target): the board whose darts score the fewest; as `which-holder-most` in every other way.

## Not allowed
- a number above 20 anywhere, a wall of more than 3 rows, a figure beyond a 6-circle triangle or a 5-cell cross;
- the product rule, or any rule but adding;
- a puzzle with two answers: the solver must find exactly one number for the asked place;
- a board with darts in a task about totals, a board without a label when boards are compared, or more than four boards;
- more than 4 darts on a board, or rings scoring 0;
- darts aimed at anything but a board (no animals, no people).
