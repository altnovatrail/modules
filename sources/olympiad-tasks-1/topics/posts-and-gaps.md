---
id: posts-and-gaps
title: Posts and gaps
prerequisites: [count-objects]
kinds: [line, necklace]
picture: 60
solver: gaps
questions: [gaps, points, cuts, pieces]
read_off: []
answer: number
---

## Idea
Posts of a fence, trees along a path, ducks in a row, flags along a track and cuts across a stick stand at points. What the question asks lies in the gaps between them, or the other way round. In a line there is one gap fewer than points, and one cut fewer than pieces. On a closed ring, such as a round fence, there are as many gaps as points. The learner turns points into gaps, or gaps into points, before counting metres or minutes. The olympiad step is not the sum but seeing what the question counts. Metres and minutes go with the gaps or the cuts, and a ring is not a line. Places counted from both ends of a queue belong to ordering, and a frog's jumps over stones to alternation.

## The learner can
- count the gaps between points and say "one fewer than the posts";
- turn pieces into cuts and cuts into pieces;
- add the same length for each gap to find the whole length (gaps of 1, 2 or 3 metres, a whole up to 20);
- add the same time for each gap or each cut;
- find how many points stand along a length at a given step, both ends counted;
- count the points strictly between two named places, such as between the 3rd tree and the 8th;
- tell a ring from a line: a ring has as many gaps as points.

## Harder
- points drawn → points given in words → points found from a length and a step (a flag every 2 metres along 10 metres)
- a line → a ring → a line and a ring in one task
- count the gaps → a length for each gap → a time for each gap or cut
- one step (gaps from posts) → two steps (cuts from pieces, then minutes) → a step back (posts from a length)
- counts up to 6 → up to 10 → up to 16 points, wholes up to 20
- both ends at points → points between two named places → one end at a wall, with no post there
- a trap in plain sight (the points drawn beside the gaps) → a trap in a detail (the ticks of a number line counted as flags)

## Examples
1. **Difficulty 1.** "Ducks swim in a row. Each duck is 2 metres from the next. How many metres is it from the first duck to the last?"
   Picture: `line`, style `row`, things four ducks; `gaps` "2 m" on the first gap only, the other two unmarked. Solution picture: every gap "2 m", `total` "6 m".
   Answer: 6. Options: 2, 3, 4, 6, 8.
   Trap: 8 (off-by-one: gives a gap to every duck, 4 times 2); 3 (stopped-early: gives the number of gaps, not the metres).
2. **Difficulty 2.** "Grandpa cuts a long stick into 6 pieces. How many cuts does he make?"
   No picture. Hidden scene: `line`, style `log`, count 5. Solution picture: the same log with gaps "1" to "6" on its pieces.
   Answer: 5. Options: 4, 5, 6, 7, 12.
   Trap: 6 (number-from-text: gives the pieces); 7 (off-by-one: one cut more than the pieces).
3. **Difficulty 3.** "A snail crawls from the first tree to the last. It takes 2 minutes from one tree to the next. How many minutes does the snail crawl?"
   Picture: `line`, style `row`, things five trees; no labels. Solution picture: the same row, every gap "2", `total` "8".
   Answer: 8. Options: 5, 7, 8, 10, 12.
   Trap: 10 (points-for-gaps: gives 2 minutes to each of the 5 trees); 7 (wrong-operation: adds 5 and 2).
4. **Difficulty 4.** "Flags stand along a path, 2 metres apart. The picture shows the first two. The last flag stands at 10. How many flags are there?"
   Picture: `line`, style `numbers`, count 11, start 0, by 1; marks: a flag at 0 and a flag at 2. Solution picture: the same line with jumps from 0 to 2, 2 to 4, 4 to 6, 6 to 8 and 8 to 10, and flags at 0 and 10.
   Answer: 6 (at 0, 2, 4, 6, 8 and 10). Options: 4, 5, 6, 10, 11.
   Trap: 5 (points-for-gaps: counts the 2-metre gaps, not the flags); 11 (counted-the-picture-not-the-question: counts the ticks of the line).
5. **Difficulty 5.** "A round fence has 6 posts. A bar joins each post to the next. A straight fence also has 6 posts, joined the same way. How many bars are there in all?"
   No picture. Hidden scene: `necklace`: a closed necklace of 6 logs (`nature.wood`) and an `open` string of 6 logs. The solution picture is the same scene.
   Answer: 11 (6 bars round the round fence, 5 along the straight one). Options: 5, 6, 10, 11, 12.
   Trap: 10 (ring-as-line: gives the round fence one bar fewer than posts too); 12 (off-by-one: gives the straight fence a bar for every post).

## Mistakes
- off-by-one: takes as many gaps as points in a line, or one more, or counts an end twice or not at all.
- points-for-gaps: counts the points (posts, trees, pieces) where the question goes by the gaps or the cuts, or the other way round.
- ring-as-line: takes one gap fewer than points on a closed ring.
- stopped-early: gives the number of gaps or cuts where the question asks for metres or minutes.
- wrong-operation: adds the count and the length of one gap instead of adding that length once for each gap.
- number-from-text: answers with a number of the statement.
- counted-the-picture-not-the-question: counts what is drawn, such as the ticks of a line, instead of the things asked.

## Ways
- draw: draws the points as dots and the gaps as short lines, then counts the lines. Good for every count up to 16.
- act-it-out: holds up fingers. Five fingers have four gaps between them, and a ring of children holding hands has as many hand-holds as children. Good for the "one fewer" itself.
- point: puts a finger in each gap in turn and says the length aloud, "2, 4, 6". Good for lengths and minutes.
- count-in-order: counts the points one by one at the step, "0, 2, 4, 6, 8, 10", then counts the numbers said. Good for points from a length.

## How to explain
Spread your fingers: count them, five, then count the spaces between them, four. Posts are like fingers and gaps like the spaces, so in a row there is always one space fewer. Now touch your thumb to your little finger to make a ring: there is one more space, so a ring has as many spaces as fingers. Before you count, ask what you are counting, the posts or the spaces. Metres and minutes live in the spaces, or go with each cut.

## Pictures
- `line`, style `fence`: `count` posts (2 to 16), `gaps` labels such as "2 m", `total` "?" for the length asked, `lengths` for gaps of different sizes.
- `line`, style `log`: `count` cut lines (1 to 12), so pieces are one more; `gaps` label the pieces.
- `line`, style `row`: trees, flags, ducks or children as `things` (up to 12), `gaps` labels between them, an empty label for a gap left unmarked, `labels` on the points.
- `line`, style `numbers`: a track in metres, its ticks the numbers (up to 21 ticks), `marks` of a thing (up to 4) at the given points, `jumps` in the solution.
- `necklace`, closed: a ring of things (trees, logs as `nature.wood`, children; up to 16) for gaps on a ring; an `open` string beside it to compare a ring with a line; a label at most 4 characters.
- Never drawn: the points or gaps whose number the question asks for, nor every gap labelled with its length where the whole length is asked: one gap is labelled, or none, and the statement says that every gap is the same. A task that asks how many posts, gaps, cuts or flags there are either goes without a picture or shows only part of the facts, as the first two flags of the fourth example. A fence with `unseen` dots in its middle does not hide the count: its alt still says how many posts stand on each side, so it serves only a question about something else. A picture may draw the points or cuts whole only when the question asks for something else, metres or minutes, and the trap is counting the wrong one.
- picture-kit's alt calls every gap label a distance ("the distances between neighbours: 2, 2"), minutes too, so a gap labelled with minutes stands only in a solution picture, never in a statement picture.
- Read-off: the topic has no read-off question. The alts list the points as drawn and the labels given, never the gaps counted, so every question keeps its key step out of both the picture and the alt. A read-off question, where one comes, is at most a quarter of a topic's tasks.
- Without a picture, the statement gives every count and length in words, and the hidden scene is the whole row or ring the solver reads.
- The solution picture is the whole row or ring, each gap or piece labelled with its number or its metres, and `total` with the length where one is asked.

## Questions
- `gaps` (gaps): how many gaps the points of each line and ring make, added up, or that count times an amount for each gap (metres, minutes); givens the amount per gap, if any, and the number of points where the statement tells it; reads every line (`fence`, `row`) and every necklace, closed or open.
- `points` (gaps): how many points stand on a line, from its gaps, from a length and a step with both ends counted, or strictly between two named places; givens the length and the step, or the two places; reads a `numbers` line and its marks, or no scene where the statement tells every number.
- `cuts` (gaps): how many cuts make the pieces, or that count times an amount for each cut (minutes); givens the pieces and the amount per cut, if any; reads a `log` line.
- `pieces` (gaps): how many pieces the cuts make; givens the cuts where the statement tells them; reads a `log` line.

## Not allowed
- a picture that shows the count the question asks for;
- lengths that do not fit a whole number of gaps, such as 10 metres with posts 3 metres apart;
- two units in one task, or a whole length or time past 20;
- a ring the statement does not call round or closed, or a line drawn as a ring;
- places counted from both ends of a queue, which belong to ordering;
- cutting anything alive: sticks, logs, ribbons, paper and cake are cut, trees and animals never.
