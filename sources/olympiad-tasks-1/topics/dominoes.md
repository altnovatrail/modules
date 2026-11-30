---
id: dominoes
title: Dominoes and dots
prerequisites: [count-objects]
kinds: [domino, die, choices]
picture: 100
solver: domino
questions: [most-pips, chain-half, odd-one-out, missing-tile, hidden-half]
read_off: [most-pips]
answer: both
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
   Trap: (A) (judged-by-look: the 6 is the biggest half); (D) (reversed-relation:
   the fewest dots).
2. Difficulty 2. "In a chain, touching halves have the same number of dots.
   How many dots are at the question mark?" Picture: domino, layout chain, tiles
   3|1, 1|4, 4|?, 2|6. Answer: 2. Options: 1, 2, 4, 6, 8.
   Trap: 4 (wrong-part: the other half of its own tile); 8
   (answered-other-question: all the dots of the next tile).
3. Difficulty 3. "Four tiles have the same number of dots. Which tile does
   not?" Picture: choices of five one-tile domino scenes: (A) 6 and 0, (B) 1 and
   5, (C) 2 and 5, (D) 3 and 3, (E) 4 and 2. Answer: (C), 7 dots; the others have
   6.
   Trap: (A) (judged-by-look: the blank half); (D) (judged-by-look: the double).
4. Difficulty 4. "Tiles in a chain touch with the same number of dots. Which
   tile fills the gap?" Picture: domino, layout chain, tiles 4|1, ?|?, 6|2, 2|2.
   Options: choices of one-tile domino scenes: (A) 1 and 6, (B) 1 and 2, (C) 4
   and 6, (D) 5 and 6, (E) 1 and 4. Answer: (A); no other option fits either way
   round.
   Trap: (B) (half-checked: matches the left neighbour only); (C) (wrong-part:
   takes the far half 4 of the left neighbour).
5. Difficulty 5. "All the dots on the three tiles make 12. The two clouds hide
   the same number of dots. How many dots are under one cloud?" Picture:
   domino, layout row, tiles 2|cloud, 3|1, cloud|2. Answer: 2 (8 dots in sight,
   4 hidden, 2 under each cloud). Options: 2, 3, 4, 8, 12.
   Trap: 4 (stopped-early: both clouds together); 8 (answered-other-question: the
   dots in sight).

## Mistakes
- wrong-part: matches a touching place with the other half of a tile, not the touching one.
- half-checked: picks a tile that fits one neighbour of the gap, not both.
- judged-by-look: judges a tile by its biggest half, a blank half or a double, not by all its dots.
- reversed-relation: answers the fewest when the most is asked, or the other way.
- stopped-early: stops at a step on the way, such as the dots of both clouds together.
- answered-other-question: gives a count the question does not ask, such as the dots in sight.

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
  end, left to right), ring or grid; halves 0 to 6 dots; "?" for the half the
  question asks, "cloud" for a half hidden but known from the statement.
- choices draws options that are tiles: each option a domino scene of one tile,
  layout row. It also draws the statement picture of a task that compares
  tiles, such as most-pips and odd-one-out.
- die draws one or two flat faces (dice, face) for a task that compares a tile
  with dice: which tile has as many dots as the two dice.
- The picture never writes a tile's total as a number, never draws the missing
  tile in the gap, and never shows the reverse of the right tile among the
  options (a tile turned round is the same tile).
- The domino words say "pips" today; the statement says "dots".
- Read-off: `most-pips` is read-off: the alt says every half's dots, and reading
  the tiles is the skill. Such tasks are at most a quarter of the topic's tasks.
  Every other question keeps its key step out of both the picture and the alt.
- Every task shows a picture: the dots are the facts. The solution picture
  draws the same tiles with the answer in place of "?" or the cloud, or the
  chain with its gap filled.

## Questions
- `most-pips` (domino): the tile with the most dots, or with `fewest` the fewest, a letter of the options; a tie has no answer; givens none; reads every tile.
- `chain-half` (domino): the dots of the "?" half of a chain, which equal the half it touches; givens none; reads every tile of the chain, which must match outside the "?".
- `odd-one-out` (domino): the one tile whose total differs from all the others, a letter; givens the property the statement names, the total of dots; reads every tile, and refuses a scene where no tile, or more than one, differs.
- `missing-tile` (domino): asked of each option tile, whether it fills the gap of the chain either way round; exactly one answers yes; givens none; reads the chain and the option.
- `hidden-half` (domino): the dots under one cloud, from the total the statement gives and the clouds that hide the same; givens the total and that the clouds hide the same; reads every tile.

## Not allowed
- halves above 6 (a domino set stops at six), or totals above 20;
- an odd-one-out with two properties pointing to different tiles; the statement names the property ("the same number of dots");
- a chain whose touching halves do not match outside the gap;
- two options that are the same tile turned round;
- more than five tiles in a row or six in a chain.
