---
id: posts-and-gaps
title: Posts, gaps and cuts
prerequisites: [lengths]
kinds: [line, necklace]
picture: 50
solver: gaps
questions: [gaps, points, cuts, pieces]
read_off: []
answer: number
---

## Idea
Posts of a fence, bushes along a path, lamps along a bridge and cuts across a log stand at points. What the question asks often lies in the gaps between them. In a line there is one gap fewer than points, and one cut fewer than pieces. Round a closed ring, such as a round pen, there are as many gaps as points. Grade 2 adds the metres or minutes of each gap over and over, up to 100: 16 posts 5 metres apart make 15 gaps, so the fence is 75 metres long. Going the other way, bushes every 10 metres from 0 to 60 number 7, not 6. Sawing a log into 7 pieces takes 6 cuts, and at 3 minutes a cut it takes 18 minutes. The olympiad step is not the sum but seeing what the question counts. Metres and minutes go with the gaps or the cuts, never with the posts or the pieces, and a ring is not a line. Places counted from both ends of a queue belong to ordering, and a frog's jumps over stones to alternation.

## The learner can
- count the gaps between points and say "one fewer than the posts";
- turn pieces into cuts and cuts into pieces;
- add the same length for each gap, counting on in twos, fives or tens: 15 gaps of 5 metres is 75 metres;
- add the same time for each cut: 6 cuts of 3 minutes is 18 minutes;
- find how many points stand along a length at a given step, both ends counted: every 10 metres from 0 to 60 is 7 points;
- count the points strictly between two named places, such as between the 4th tree and the 11th;
- tell a ring from a line, and use both in one task.

## Harder
- points drawn whole (difficulty 1 to 3) → a fence or row drawn with its middle unseen, the statement telling the count → told in words alone
- count the gaps → a length for each gap → a time for each cut
- one step (gaps from posts) → two steps (cuts from pieces, then minutes) → a step back (points from a length and a step)
- steps of 1 or 2 → steps of 5 or 10 → steps such as 3 or 4, every whole up to 100
- counts up to 10 → up to 20 points, wholes up to 100
- a line → a ring → a line and a ring in one task
- a trap in plain sight (the posts beside the gaps) → a trap in a detail (the ticks of a track counted as bushes, the last cut that is not needed)

## Examples
1. **Difficulty 1.** "The posts of this fence stand 5 metres apart. How long is the fence from the first post to the last?"
   Picture: `line`, style `fence`, count 7; `gaps` "5 m" on the first gap only, the others not marked; `total` "?". Solution picture: every gap "5 m", `total` "30 m".
   Answer: 30. Options: 6, 12, 30, 35, 40.
   Trap: 35 (points-for-gaps: gives 5 metres to each of the 7 posts); 6 (stopped-early: gives the number of gaps, not the metres); 12 (wrong-operation: adds 7 and 5); 40 (off-by-one: one gap too many).
   Given: `{"ask": "gaps"}`, no givens: the solver reads the amount, 5, from the labelled gap; number options.
2. **Difficulty 2.** "Kim plants a bush every 10 metres along a path. The picture shows her first two. The last bush is at 60. How many bushes does she plant?"
   Picture: `line`, style `numbers`, count 13, start 0, by 5; `marks`: a seedling at 0 and a seedling at 10. Solution picture: the same track with `jumps` 0 to 10, 10 to 20 … 50 to 60, and seedlings at 0 and 60.
   Answer: 7 (at 0, 10, 20, 30, 40, 50 and 60). Options: 6, 7, 8, 13, 60.
   Trap: 6 (points-for-gaps: counts the 10-metre gaps, not the bushes); 13 (counted-the-picture-not-the-question: counts the ticks of the track); 8 (off-by-one: counts one end twice); 60 (number-from-text).
   Given: `{"ask": "points"}`, givens `{"to": 60}`; number options.
3. **Difficulty 3.** "Ola saws a log into 7 pieces. Each cut takes her 3 minutes. How many minutes does she saw?"
   No picture. Hidden scene: `line`, style `log`, count 6. Solution picture: the same log, its pieces labelled 1 to 7.
   Answer: 18 (6 cuts, 3 minutes each: 3, 6, 9, 12, 15, 18). Options: 6, 10, 18, 21, 24.
   Trap: 21 (points-for-gaps: gives 3 minutes to each of the 7 pieces); 6 (stopped-early: gives the cuts, not the minutes); 10 (wrong-operation: adds 7 and 3); 24 (off-by-one: one cut more than the pieces).
   Given: `{"ask": "cuts"}`, givens `{"per": 3, "pieces": 7}`, on the hidden log of 6 cut lines; number options.
4. **Difficulty 4.** "This fence has 16 posts in all, and its middle is hidden. Its gaps are all the same. How long is the fence?"
   Picture: `line`, style `fence`, count 6, `unseen` 3 (dots in the third gap); `gaps` "5 m" on the first gap only; `total` "?". Solution picture: the same fence with every gap "5 m" and `total` "75 m".
   Answer: 75 (15 gaps of 5 metres). Options: 15, 21, 70, 75, 80.
   Trap: 80 (points-for-gaps: gives a gap to every post); 15 (stopped-early: gives the gaps, not the metres); 21 (wrong-operation: adds 16 and 5); 70 (off-by-one: one gap too few).
   Given: `{"ask": "gaps"}`, givens `{"points": 16}`; number options.
5. **Difficulty 5.** "A round pen has 9 posts. A straight fence also has 9 posts. In both, the posts stand 5 metres apart. How many metres long are the two together?"
   No picture. Hidden scene: `necklace`: a closed necklace of 9 logs (`nature.wood`) and an `open` string of 9 logs. The solution picture is the same scene.
   Answer: 85 (9 gaps round the pen and 8 along the fence, 17 gaps of 5 metres). Options: 17, 45, 80, 85, 90.
   Trap: 80 (ring-as-line: gives the round pen one gap fewer than posts too); 90 (off-by-one: gives the straight fence a gap for every post); 45 (stopped-early: works out only the round pen); 17 (stopped-early: gives the gaps, not the metres).
   Given: `{"ask": "gaps"}`, givens `{"per": 5}`, on the hidden necklace and string; number options.

## Mistakes
- off-by-one: takes as many gaps as points in a line, or one more, or counts an end twice or not at all.
- points-for-gaps: counts the points (posts, bushes, pieces) where the question goes by the gaps or the cuts, or the other way round.
- ring-as-line: takes one gap fewer than points on a closed ring.
- stopped-early: gives the number of gaps or cuts where the question asks for metres or minutes, or works out one of two fences.
- wrong-operation: adds the count and the length of one gap instead of adding that length once for each gap.
- number-from-text: answers with a number of the statement.
- counted-the-picture-not-the-question: counts what is drawn, such as the ticks of a track or the posts in sight, instead of the things asked.

## Ways
- draw: draws the points as dots and the gaps as short lines, then counts the lines. Good for every count up to 20.
- act-it-out: holds up fingers. Five fingers have four gaps between them, and a ring of children holding hands has as many hand-holds as children. Good for the "one fewer" itself.
- count-in-steps: counts on along the gaps in the length of one, "5, 10, 15 … 75", a finger for each gap. The goal for a whole length or time.
- count-in-order: counts the points one by one at the step, "0, 10, 20 … 60", then counts the numbers said. Good for points from a length.
- point: puts a finger in each gap in turn and says what it holds. Good for a short line drawn whole.

## How to explain
Spread your fingers and count them, five. Now count the spaces between them, four. Posts are like fingers and gaps like the spaces, so in a row there is always one gap fewer than posts. Touch your thumb to your little finger to make a ring: now there is one more space, so a ring has as many gaps as posts. Before you count, ask what you are counting, the posts or the gaps. Metres and minutes live in the gaps, or go with each cut. Then count on in the length of one gap, a finger for each gap: 5, 10, 15.

## Pictures
- `line`, style `fence`: `count` posts (2 to 16), `gaps` labels such as "5 m" — one gap labelled and the others "", every label the same —, `total` "?" for the length asked, `unseen` for a fence whose middle is not drawn.
- `line`, style `log`: `count` cut lines (1 to 12), so pieces are one more; `gaps` label the pieces only in the solution picture, or "?" on every piece where the question is `pieces`.
- `line`, style `row`: bushes, trees, lamps or children as `things` (up to 12), `gaps` labels between them as on a fence, `unseen` for a row whose middle is not drawn. `labels` on the points only where a question reads them: `points` with `between`, or an `unseen` row whose labels number the points from the first, so that the last label, up to 20, tells how many there are.
- `line`, style `numbers`: a track in metres, its ticks numbered at a step `by` of 1, 2, 5 or 10 (up to 21 ticks, up to 100), exactly two `marks` of one thing at the first two points, which stand a step of the plants or lamps apart; `jumps` only in the solution picture. Ticks finer than the step of the marks are the trap of counting ticks.
- `necklace`, closed: a ring of things (posts as `nature.wood`, trees, lamps; up to 16) for the gaps round a ring; an `open` string beside it for a line in the same task. No `label` and no `cut` on a necklace of this topic: the solver reads only the beads.
- Never drawn: the points or gaps whose number the question asks, nor every gap labelled with its length where the whole length is asked: one gap is labelled, or none, and the statement says the gaps are all the same. A task that asks how many posts, gaps, cuts or bushes there are goes without a picture or shows only part of the facts, as the first two bushes of the second example. A picture may draw the points or cuts whole only when the question asks for metres or minutes, up to difficulty 3; from difficulty 4 such a line is drawn with `unseen`, or not at all, the statement telling the count.
- The alt words gap labels as they are written, "the gaps between neighbours, from left to right: 5 m, not marked, not marked", and says that an `unseen` line goes on, never how many points it has.
- Read-off: the topic has no read-off question; every question keeps its key step out of both the picture and the alt.
- About half the tasks go without a picture: the statement gives every count and length in words, and the hidden scene is the whole fence, row, log, track or ring the solver reads.
- What the gate refuses as a fact no question reads: `lengths`, `labels` on the points but where a question reads them, gap labels or `total` on a line asked `points`, gap labels on a log asked `cuts`, `jumps` or `labels` on a track, a necklace's `label` or `cut`. Each may stand in the solution picture.
- The solution picture is the whole line or ring, each gap or piece labelled with its metres, minutes or number, and `total` with the length where one is asked.

## Questions
- `gaps` (gaps): how many gaps the points make — one fewer than the points of a line, as many as the beads of a closed necklace, one fewer than the beads of an open string, added up over every necklace of the scene —, or that count times the amount each gap stands for; question `{"ask": "gaps"}`, no members; givens `{"per": 5}` (1 to 20), the amount of a gap where the statement tells it — a gap label gives it too, and the two must agree —, and `{"points": 16}` (2 to 20) only for a line drawn with `unseen`, more than those drawn; reads every point of a `fence`, a `row` or a `belt`, its gap labels, its `total` "?" and its `unseen` middle, or every bead of every necklace; refuses a `log` and a `numbers` line, `lengths`, two different gap labels, a `total` other than "?", and `points` for a line that shows every point; the answer is a {number}, so number options.
- `points` (gaps): how many points stand on a line; question `{"ask": "points"}`, or `{"ask": "points", "between": [4, 11]}` for the points strictly between two places counted from the left, the two not counted; givens `{"to": 60}` for a track, the number the last point stands at, `{"gaps": 15}` (1 to 20) for a fence or row drawn with `unseen`, and none otherwise; reads a track by its two `marks`, the first two points, and counts on at their step to `to`, both ends counted; or every point of a fence or row — with `between`, a line that shows its middle, and its `labels`; a length that is no whole number of steps proves nothing; the answer is a {number}, so number options.
- `cuts` (gaps): how many cuts a log's cut lines make, or that count times the minutes each cut takes; question `{"ask": "cuts"}`, no members; givens `{"per": 4}`, the minutes of a cut, and `{"pieces": 6}`, which must be one more than the log's `count`; reads the log's `count` alone; the answer is a {number}, so number options.
- `pieces` (gaps): how many pieces a log's cut lines make; question `{"ask": "pieces"}`, no members; givens `{"cuts": 5}`, which must be the log's `count`, or none; reads the log's `count`, and its `gaps` where every piece shows "?"; the answer is a {number}, so number options.
- Every question reads a scene: a task with no scene is refused, so a task in words keeps its line, log, track or ring as the hidden scene.

## Not allowed
- a picture that shows the count the question asks for;
- lengths that do not fit a whole number of gaps, such as 25 metres with bushes 10 metres apart;
- two units in one task, a whole length or time past 100, or a gap longer than 20 metres or minutes;
- more than 20 points on a line, more than 16 round a ring, or more than 12 cuts on a log;
- a ring the statement does not call round or closed, or a line drawn as a ring;
- a scene that holds a fact the question does not read, or givens that disagree with it, such as `pieces` 7 for a log of 5 cut lines;
- multiplying as a fact the child must know: 15 gaps of 5 metres are counted on in fives, never told as 15 × 5;
- trees on both sides of a path, or several logs cut at once: the solver counts one line, one log, or rings and strings added up;
- places counted from both ends of a queue, which belong to ordering;
- cutting anything alive: logs, planks, ribbons, paper and cake are cut, trees and animals never.
