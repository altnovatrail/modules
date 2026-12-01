---
id: dominoes
title: Dominoes and dots
prerequisites: [count-objects]
kinds: [domino, choices]
picture: 100
solver: domino
questions: [most-pips, chain-half, odd-one-out, missing-tile, hidden-half]
read_off: [most-pips]
answer: both
limits: {tiles-in-row: 5, tiles-in-chain: 6}
---

## Idea
Domino tiles lie in a row or in a chain, each with two halves of 0 to 6 dots.
The learner counts the dots of a tile, finds the half that a chain needs where
two tiles touch, picks the tile that fills a gap, finds the tile whose dots do
not match the others, or works out the dots hidden under a cloud from a total.
The aha is that in a chain the touching halves are equal, that a tile is judged
by all its dots and not by its biggest half or its look, and that a total tells
what a cloud hides. Counting stays within 20.

## The learner can
- count the dots of one half at a glance, and add the two halves of a tile;
- compare tiles by their totals and find the most or the fewest;
- in a chain, read the half that must touch an equal half;
- pick the tile that fits a gap: its left half matches the left neighbour, its right half the right one;
- find the tile with a different total among tiles that look different;
- take the dots you see from a given total to find the hidden ones.

## Harder
- one tile → a row of tiles → a chain → a chain with a gap
- a "?" half → a whole missing tile → a half under a cloud with a total given
- totals up to 6 → up to 12 → up to 20 over several tiles
- tiles that differ by their totals only → tiles with a decoy (a blank half, a double)
- one step (count) → two steps (count, then compare) → three (count, take away, share between two clouds)
- options as numbers → options as pictures of tiles

## Examples
1. Difficulty 1. "Which tile has the most dots?" Picture: choices of five
   one-tile domino scenes: (A) 6 and 0, (B) 3 and 4, (C) 5 and 1, (D) 1 and 2,
   (E) 2 and 2. Answer: (B), 7 dots. A read-off task.
   Given: `{"ask": "most-pips"}`, givens none; letter options (A)–(E), the
   letters of the statement's scene of choices, each option a one-tile `domino`
   scene (no task `choices`).
   Trap: (A) (judged-by-look: the 6 is the biggest half); (D) (reversed-relation:
   the fewest dots).
2. Difficulty 2. "In a chain, touching halves have the same number of dots.
   How many dots are at the question mark?" Picture: domino, layout chain, tiles
   3|1, 1|4, 4|?, 2|6. Answer: 2. Options: 1, 2, 4, 6, 8.
   Given: `{"ask": "chain-half"}`, givens none; number options.
   Trap: 4 (wrong-part: the other half of its own tile); 8
   (answered-other-question: all the dots of the next tile).
3. Difficulty 3. "Four tiles have the same number of dots. Which tile does
   not?" Picture: choices of five one-tile domino scenes: (A) 6 and 0, (B) 1 and
   5, (C) 2 and 5, (D) 3 and 3, (E) 4 and 2. Answer: (C), 7 dots; the others have
   6.
   Given: `{"ask": "odd-one-out"}`, givens `{"property": "total"}`; letter
   options (A)–(E) of the statement's scene of choices, as in example 1.
   Trap: (A) (judged-by-look: the blank half); (D) (judged-by-look: the double).
4. Difficulty 4. "Tiles in a chain touch with the same number of dots. Which
   tile fills the gap?" Picture: domino, layout chain, tiles 4|1, ?|?, 6|2, 2|2.
   Options: picture options of one-tile domino scenes: (A) 1 and 6, (B) 1 and 2,
   (C) 4 and 6, (D) 5 and 6, (E) 1 and 4. Answer: (A); no other option fits
   either way round.
   Given: `{"ask": "missing-tile"}`, givens none; picture options (A)–(E), each
   a `domino` scene of one tile, layout row, in the task's `choices`.
   Trap: (B) (half-checked: matches the left neighbour only); (C) (wrong-part:
   takes the far half 4 of the left neighbour).
5. Difficulty 5. "All the dots on the three tiles make 12. The two clouds hide
   the same number of dots. How many dots are under one cloud?" Picture:
   domino, layout row, tiles 2|cloud, 3|1, cloud|2. Answer: 2 (8 dots in sight,
   4 hidden, 2 under each cloud). Options: 2, 3, 4, 8, 12.
   Given: `{"ask": "hidden-half"}`, givens `{"total": 12, "same": true}`; number
   options.
   Trap: 4 (stopped-early: both clouds together); 8 (answered-other-question: the
   dots in sight).

## Mistakes
- wrong-part: matches a touching place with the other half of a tile, not the touching one.
- half-checked: picks a tile that fits one neighbour of the gap, not both.
- judged-by-look: judges a tile by its biggest half, a blank half or a double, not by all its dots.
- reversed-relation: answers the fewest when the most is asked, or the other way.
- stopped-early: stops at a step on the way, such as the dots of both clouds together.
- answered-other-question: gives a count the question does not ask, such as the dots in sight.
- number-from-text: answers with the total the statement gives, not the dots under the cloud.
- wrong-operation: adds the dots in sight to the total where it should take them away.
- off-by-one: counts the dots in sight as a step when it counts on to the total, so finds one too many.
- skipped-a-step: shares the total between the clouds without first taking away the dots in sight.

## Ways
- count-in-order: counts the halves from left to right and writes each total under its tile. The goal for totals.
- point: puts two fingers on the halves that touch and says "same". Good for chains.
- try: lays each option in the gap and checks both ends. Good for missing-tile.
- work-backwards: from the total, takes away the dots in sight and shares the rest. The goal for clouds.

## How to explain
Touch each dot with your finger and count it once; then say the tile's two
numbers and put them together. In a chain, the tiles hold hands: the halves that
touch must show the same number, so look at the half next door, not at the far
end. For a gap, the new tile must hold hands on both sides. For a cloud, count
what you can see and ask: how many more make the total?

## Pictures
- domino draws the tiles: layout row (apart, upright or flat), chain (end to
  end, left to right), ring or grid; "?" for the half the question asks,
  "cloud" for a half hidden but known from the statement. The kind and the
  solver allow halves of 0 to 9 dots; this topic keeps 0 to 6, as a domino set
  has them, the dots under a cloud too, though `hidden-half` would answer up
  to 9. `chain-half` and `missing-tile` read a chain or a ring only, and
  `hidden-half` any layout.
- choices draws the statement picture of a task that compares tiles,
  `most-pips` and `odd-one-out`: each option a domino scene of one tile, layout
  row, both halves showing dots, and the options are the letters of that scene.
  The same tiles may instead be the task's picture options (`choices`), with no
  statement scene. Either way, not both.
- The gap of `missing-tile` is the one tile ["?", "?"] of the chain, every other
  half showing dots (no cloud), and the tiles to choose from are the task's
  picture options (`choices`), never a scene of choices.
- The picture never writes a tile's total as a number, never draws the missing
  tile in the gap, and never shows the reverse of the right tile among the
  options (a tile turned round is the same tile).
- Read-off: `most-pips` is read-off: the alt says every half's dots, and reading
  the tiles is the skill. Such tasks are at most a quarter of the topic's tasks.
  Every other question keeps its key step out of both the picture and the alt.
- Every task shows a picture: the dots are the facts. The solution picture
  draws the same tiles with the answer in place of "?" or the cloud, or the
  chain with its gap filled.

## Questions
- `most-pips` (domino): the tile with the most dots, or with `fewest` the fewest; question members `{"ask": "most-pips", "fewest"?: true}`; givens none; reads the tiles offered: the options of the statement's scene of choices, or with no scene the task's picture options (`choices`), each a one-tile domino scene with both halves showing dots; a tie has no answer; the answer {letter}, so letter options (A)–(E).
- `chain-half` (domino): the dots of the asked half of a chain, which equal the half it touches; question members `{"ask": "chain-half"}`; givens none; reads every tile of a `chain` or `ring` scene, which has one "?", or with none one lone cloud, touching another half (not an end of the chain), and every other pair of touching halves matching; the answer {number}, so number options.
- `odd-one-out` (domino): the one tile whose total of dots differs from the total all the others share; question members `{"ask": "odd-one-out"}`; givens `{"property": "total"}`; reads the tiles offered, as `most-pips` does, three or more; refuses tiles where no tile, or more than one, differs; the answer {letter}, so letter options (A)–(E).
- `missing-tile` (domino): which tile offered fills the gap of a chain, either way round; question members `{"ask": "missing-tile"}`; givens none; reads the chain or ring scene and the task's picture options (`choices`), each a one-tile domino scene, no two the same tile turned round; exactly one must fit; the answer {letter} of a picture option.
- `hidden-half` (domino): the dots under one cloud, from the total of every tile and the dots in sight; question members `{"ask": "hidden-half"}`; givens `{"total": n}`, and `"same": true` when there are two clouds or more and the statement says they hide the same; reads every tile, which show no "?"; a share that is not whole, or more than 9, has no answer; the answer {number}, so number options.

## Not allowed
- halves above 6 (a domino set stops at six), or totals above 20;
- an odd-one-out with two properties pointing to different tiles; the statement names the property ("the same number of dots");
- a chain whose touching halves do not match outside the gap;
- two options that are the same tile turned round (the gate refuses them in `missing-tile`);
- a tile with a "?" or a cloud among tiles to compare, a "?" beside clouds in `hidden-half`, or a chain with a "?" and a cloud together in `chain-half`;
- a picture with dice, or any count the domino solver does not read: a tile matched with dice is not asked;
- more than five tiles in a row or six in a chain.
