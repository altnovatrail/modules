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
- metres or minutes along a row drawn whole (difficulty 1 to 3) → along a row drawn with `unseen`, the statement telling the count → told in words alone
- a line → a ring → a line and a ring in one task
- count the gaps → a length for each gap → a time for each gap or cut
- one step (gaps from posts) → two steps (cuts from pieces, then minutes) → a step back (posts from a length)
- counts up to 6 → up to 10 → up to 16 points, wholes up to 20
- both ends at points → points between two named places → one end at a wall, with no post there
- a trap in plain sight (the points drawn beside the gaps) → a trap in a detail (the ticks of a number line counted as flags)

## Examples
1. **Difficulty 1.** "Ducks swim in a row. Each duck is 2 metres from the next. How many metres is it from the first duck to the last?"
   Picture: `line`, style `row`, things four ducks; `gaps` "2 m" on the first gap only, the other two unmarked. Solution picture: every gap "2 m", `total` "6 m".
   Given: `{"ask": "gaps"}`, no givens: the solver reads the amount, 2, from the labelled gap; number options.
   Answer: 6. Options: 2, 3, 4, 6, 8.
   Trap: 8 (off-by-one: gives a gap to every duck, 4 times 2); 3 (stopped-early: gives the number of gaps, not the metres).
2. **Difficulty 2.** "Grandpa cuts a long stick into 6 pieces. How many cuts does he make?"
   No picture. Hidden scene: `line`, style `log`, count 5. Solution picture: the same log with gaps "1" to "6" on its pieces.
   Given: `{"ask": "cuts"}`, givens `{"pieces": 6}`, on the hidden log of 5 cut lines; number options.
   Answer: 5. Options: 4, 5, 6, 7, 12.
   Trap: 6 (number-from-text: gives the pieces); 7 (off-by-one: one cut more than the pieces).
3. **Difficulty 3.** "A snail crawls from the first tree to the last. It takes 2 minutes from one tree to the next. How many minutes does the snail crawl?"
   Picture: `line`, style `row`, things five trees; no labels. Solution picture: the same row, every gap "2", `total` "8".
   Given: `{"ask": "gaps"}`, givens `{"per": 2}`; number options.
   Answer: 8. Options: 5, 7, 8, 10, 12.
   Trap: 10 (points-for-gaps: gives 2 minutes to each of the 5 trees); 7 (wrong-operation: adds 5 and 2).
4. **Difficulty 4.** "Flags stand along a path, 2 metres apart. The picture shows the first two. The last flag stands at 10. How many flags are there?"
   Picture: `line`, style `numbers`, count 11, start 0, by 1; marks: a flag at 0 and a flag at 2. Solution picture: the same line with jumps from 0 to 2, 2 to 4, 4 to 6, 6 to 8 and 8 to 10, and flags at 0 and 10.
   Given: `{"ask": "points"}`, givens `{"to": 10}`; number options.
   Answer: 6 (at 0, 2, 4, 6, 8 and 10). Options: 4, 5, 6, 10, 11.
   Trap: 5 (points-for-gaps: counts the 2-metre gaps, not the flags); 11 (counted-the-picture-not-the-question: counts the ticks of the line).
5. **Difficulty 5.** "A round fence has 6 posts. A bar joins each post to the next. A straight fence also has 6 posts, joined the same way. How many bars are there in all?"
   No picture. Hidden scene: `necklace`: a closed necklace of 6 logs (`nature.wood`) and an `open` string of 6 logs. The solution picture is the same scene.
   Given: `{"ask": "gaps"}`, no givens, on the hidden necklace and string; number options.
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
- `line`, style `fence`: `count` posts (2 to 16), `gaps` labels such as "2 m" or "3 min" — one gap labelled and the others "", every label the same —, `total` "?" for the length asked, `unseen` for a fence whose middle is not drawn.
- `line`, style `log`: `count` cut lines (1 to 12), so pieces are one more; `gaps` label the pieces in the solution picture, or "?" on every piece where the question is `pieces`.
- `line`, style `row`: trees, flags, ducks or children as `things` (up to 12), `gaps` labels between them as on a fence, `unseen` for a row whose middle is not drawn. `labels` on the points only where a question reads them: `points` with `between`, or an `unseen` row whose labels number the points from the first, so that the last label tells how many there are.
- `line`, style `numbers`: a track in metres, its ticks the numbers (up to 21 ticks), exactly two `marks` of one thing at the first two points; `jumps` only in the solution picture.
- `necklace`, closed: a ring of things (trees, logs as `nature.wood`, children; up to 16) for gaps on a ring; an `open` string beside it to compare a ring with a line. No `label` and no `cut` on a necklace of this topic: the solver reads only the beads.
- Never drawn: the points or gaps whose number the question asks for, nor every gap labelled with its length where the whole length is asked: one gap is labelled, or none, and the statement says that every gap is the same. A task that asks how many posts, gaps, cuts or flags there are either goes without a picture or shows only part of the facts, as the first two flags of the fourth example. A fence, a row or a strip drawn with `unseen` shows a few points at each end and dots in one gap between them; its alt says that it goes on and never how many points it has, so it serves a question of gaps, metres or minutes along a long fence or row, the statement telling how many points there are. A picture may draw the points or cuts whole only when the question asks for something else, metres or minutes, and the trap is counting the wrong one; it does so up to difficulty 3, and from difficulty 4 such a row is drawn with `unseen`, or not at all, the statement telling the count.
- The alt words gap labels as they are written, "the gaps between neighbours, from left to right: 2 min, not marked, not marked", so a gap labelled in minutes may stand in a statement picture as one labelled in metres.
- Read-off: the topic has no read-off question. The alts list the points as drawn and the labels given, never the gaps counted, so every question keeps its key step out of both the picture and the alt. A read-off question, where one comes, is at most a quarter of a topic's tasks.
- Without a picture, the statement gives every count and length in words, and the hidden scene is the whole row, log, number line or ring the solver reads: the solver answers no task without a scene.
- What the gate refuses as a fact no question reads: `lengths` (every gap is the same in this topic), `labels` on the points but where a question above reads them, gap labels or `total` on a line asked `points`, gap labels on a log asked `cuts`, `jumps` or `labels` on a number line, a necklace's `label` or `cut`. Each of them may stand in the solution picture.
- The solution picture is the whole row or ring, each gap or piece labelled with its number or its metres, and `total` with the length where one is asked.

## Questions
- `gaps` (gaps): how many gaps the points make — one fewer than the points of a line, as many as the beads of a closed necklace, one fewer than the beads of an open string, added up over every necklace of the scene —, or that count times the amount each gap stands for (metres, minutes); question `{"ask": "gaps"}`, no members; givens `{"per": 2}` (1 to 20), the amount of a gap, where the statement tells it — a gap label of the picture gives it too, and the two must agree —, and `{"points": 12}` (2 to 20) only for a line drawn with `unseen`, the posts the statement tells, more than those drawn; reads every point of a `fence`, a `row` or a `belt` (a strip), its gap labels — each the same amount, "2 m", "3 min" or "2", or "" for a gap not marked —, its `total` "?" and its `unseen` middle, or every bead of every necklace, closed or open; refuses a `log` and a `numbers` line, `lengths`, two different gap labels, a `total` that is not "?", and `points` for a line or necklace that shows every point; a task with no scene is refused; the answer is a {number}, so number options.
- `points` (gaps): how many points stand on a line; question `{"ask": "points"}`, or `{"ask": "points", "between": [3, 8]}` for the points strictly between two places counted from the left, the two not counted; givens `{"to": 10}` for a number line, the number the last point stands at, `{"gaps": 9}` for a fence, row or strip drawn with `unseen`, the gaps the statement tells, and none otherwise; reads a `numbers` line by its two `marks`, the first two points, and counts on at their step to `to`, both ends counted, or every point of a `fence`, a `row` or a `belt` — with `between`, a line that shows its middle, and its `labels` —, or one more than the gaps of an `unseen` line; a length that is no whole number of steps, as 9 at a step of 2, proves nothing; a task with no scene is refused; the answer is a {number}, so number options.
- `cuts` (gaps): how many cuts a log's cut lines make, or that count times the minutes each cut takes; question `{"ask": "cuts"}`, no members; givens `{"per": 3}`, the minutes of a cut, and `{"pieces": 6}`, the pieces the statement tells, which must be one more than the log's `count`; reads the `count` of a `log` line and nothing else; a task with no scene is refused; the answer is a {number}, so number options.
- `pieces` (gaps): how many pieces a log's cut lines make; question `{"ask": "pieces"}`, no members; givens `{"cuts": 5}`, the cuts the statement tells, which must be the log's `count`, or none; reads the log's `count`, and its `gaps` where every piece shows "?"; a task with no scene is refused; the answer is a {number}, so number options.

## Not allowed
- a picture that shows the count the question asks for;
- lengths that do not fit a whole number of gaps, such as 10 metres with posts 3 metres apart;
- two units in one task, or a whole length or time past 20;
- a ring the statement does not call round or closed, or a line drawn as a ring;
- a scene that holds a fact the question does not read, or givens that disagree with it, such as `pieces` 7 for a log of 5 cut lines;
- places counted from both ends of a queue, which belong to ordering;
- cutting anything alive: sticks, logs, ribbons, paper and cake are cut, trees and animals never.
