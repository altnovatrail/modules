---
id: posts-and-gaps
title: Posts and gaps
prerequisites: [equal-groups]
kinds: [line, necklace]
picture: 50
solver: gaps
questions: [points, gaps, gap-worth, cuts, reaches]
read_off: []
answer: number
limits: {"asks:reaches": {most: 0, until: 2}}
told:
  - {says: "one (gap|cut|wait) (fewer|less)", until: 1}
  - {says: "one (tree|post|flag|lamp) more", until: 1}
---

## Idea
Trees, posts, strokes and pieces are points or lie between cuts; metres and minutes lie in the gaps. The new step is that one row is
worked out to the end first, and only then taken as many times as there are rows. Along a road of 120 metres trees stand on
both sides every 20 metres, at its ends too. One side has 120 ÷ 20 = 6 gaps and so 7 trees, both sides 14, not 12 and not 13. With no tree at the ends, a side has 5, both 10.
Logs go the same way: 3 logs sawn into 12 pieces in all took 9 cuts and not 11, since each log is one piece before
the first cut. Back from the total, the step is undone first: 42 trees on two sides are 21 in a row, 20 gaps. New things may stand in the gaps, so
that 5 firs in a row with 2 bushes between each two hold 8 bushes, and both sides of a path 16. The strokes of a bell are points with waits between: 4 strokes
in 1 minute have 3 waits of 20 seconds, so 8 strokes take 7 waits, 140 seconds and not 120. Round a field each corner post is counted once. Grade 3 keeps one row, one log or one ring where what one gap is
worth is the only step; here a second row, more logs, unlike sides or a change of units comes with it. Sides and perimeters with no points on them are lengths', the colours of posts in turn are
alternation's, two who walk are motion's, and when two rows meet at one place is remainders'.

## The learner can
- turn a length and a gap into gaps, and gaps into points, with things at both ends or at neither;
- work out one side of a road, one log or one string first, and then take all of them;
- share a total among the rows before counting the gaps of one;
- count the cuts of several logs as the pieces less the logs, and price each cut the same;
- count the things planted between things, on one side or on both;
- go from the time of some strokes, told in minutes, to the seconds of one wait and on to more strokes;
- count the posts of a field with unlike sides, each corner once;
- change kilometres into metres, or minutes into seconds, once.

## Harder
- things planted in the gaps on both sides of a path, one side drawn (1 and 2) → posts and flags counted together, a flag in every gap, on both sides (3)
- both sides, trees at the ends, the row's length and gap told (1 and 2) → no tree at the ends (3) → the total told, the
  length of the road asked (3) → the total told, how far between two of them (5)
- several logs, all alike, one of them drawn with its cuts, the minutes asked (2) → logs told by the pieces in all (3) → the time of one log
  told, other logs asked (4)
- more strokes of a bell, the time told in minutes and asked in seconds (2) → stairs up from one floor to another and down again, the steps between two
  floors told (2 and 3) → how many strokes there are in a given time (4)
- a square field, its side and the gap told, its posts asked, each corner once (2) → a rectangle with unlike counts on its sides (4)
- numbered posts, "from the 5th to the 12th" so many metres, which post is reached on a way told in kilometres (3 and 4)

Stories: an avenue, a school path with flags, a bridge with railings on both sides, a pier, planks and a saw, loaves cut in slices,
ribbons cut for a fair, a ship's bell in fog, a tower clock, floors and stairs, lanterns over two streets, a running track
with cones on both edges, a rectangular paddock, buoys on both sides of a channel, a garland, seats in two rows.

## Examples
1. **Difficulty 1.** "This row of firs stands on one side of a path. The other side has the same row. Dilan plants 3 bushes between every two neighbouring firs. How many bushes does he plant in all?"
   Picture: `line`, style `row`, seven `nature.fir`. Solution picture: the same row, "3" on every gap.
   Answer: 36 (7 firs have 6 gaps, 6 × 3 = 18 on one side, and both sides are 2 × 18).
   Options: 36, 18, 42, 39, 12.
   Trap: 18 (one-side-only: gives the bushes of the row in the picture); 42 (points-for-gaps: plants 3 bushes for each of the 14 firs);
   39 (off-by-one: counts 13 gaps, as if the 14 firs stood in one row); 12 (stopped-early: gives the gaps of both sides).
   Given: `{"ask": "gaps"}`, givens `{"per": 3, "rows": 2}`.
2. **Difficulty 2.** "In fog a ship's bell rings 5 times. From the first ring to the last takes 1 minute. All the waits between rings are the same. Later the bell rings 10 times in the same way. How many seconds pass from the first of these rings to the last?"
   No picture. Hidden scene: `line`, style `row`, ten `toy.bell`. Solution picture: the first five of them, every gap "15 s".
   Answer: 135 (1 minute is 60 seconds; 5 rings have 4 waits, 60 ÷ 4 = 15; 10 rings have 9 waits, 9 × 15).
   Options: 135, 120, 150, 75, 15.
   Trap: 120 (doubled-the-place: doubles 60 since 10 is twice 5); 150 (off-by-one: counts 10 waits); 75 (stopped-early: counts on for
   five more rings alone); 15 (stopped-early: gives one wait).
   Given: `{"ask": "gap-worth"}`, givens `{"from": [1, 5], "worth": 60, "to": [1, 10]}`.
3. **Difficulty 3.** "A carpenter saws three equal logs. She gets 12 pieces in all. Each cut takes her 4 minutes. How many minutes does she saw?"
   No picture. Hidden scene: `line`, style `log`, count 3, one of the logs. Solution picture: the same log.
   Answer: 36 (one log gives 12 ÷ 3 = 4 pieces with 3 cuts; three logs have 9 cuts, 9 × 4).
   Options: 36, 44, 48, 9, 12.
   Trap: 44 (logs-as-one: counts 11 cuts, as in one long log); 48 (points-for-gaps: gives 4 minutes to each piece); 9 (stopped-early: gives
   the cuts); 12 (stopped-early: gives the minutes for one log).
   Given: `{"ask": "cuts"}`, givens `{"logs": 3, "pieces": 12, "per": 4}`.
4. **Difficulty 4.** "A field is a rectangle with a post at each corner. Each long side has 6 posts and each short side has 3, corner posts counted. The gap between two neighbouring posts is always 20 metres. How many metres long is the fence round the field?"
   No picture. Hidden scene: `necklace`, one closed necklace of 14 `thing.post`. Solution picture: the same ring.
   Answer: 280 (a long side has 5 gaps, a short one 2; 5 + 2 + 5 + 2 = 14 gaps, 14 × 20).
   Options: 280, 360, 260, 140, 14.
   Trap: 360 (points-for-gaps: gives 6 and 3 gaps to the sides, 18 in all); 260 (ring-as-line: leaves out the gap that closes
   the fence); 140 (stopped-early: goes along one long and one short side); 14 (stopped-early: gives the gaps).
   Given: `{"ask": "gaps"}`, givens `{"per": 20}`.
5. **Difficulty 5.** "The picture shows the trees on one side of a straight road. The other side has the same row. There are 42 trees in all, with trees at both ends of the road. The road is 1 kilometre long, and all the gaps are the same. How many metres is it from the 3rd tree to the 6th on one side?"
   Picture: `line`, style `row`, seven `nature.fir`, labels "1", "3" and "6" at places 1, 3 and 6, "" at the others, `unseen` 6. Solution picture: the same
   with "50 m" on the gaps from 3 to 6.
   Answer: 150 (42 ÷ 2 = 21 trees on a side, 20 gaps, 1000 ÷ 20 = 50; from the 3rd to the 6th are 3 gaps, 3 × 50).
   Options: 150, 200, 75, 50, 100.
   Trap: 200 (points-for-gaps: counts the 4 trees from the 3rd to the 6th); 75 (one-side-only: shares the 1000 metres of one side
   among the 40 gaps of both); 50 (stopped-early: gives one gap); 100 (off-by-one: counts 2 gaps).
   Given: `{"ask": "gap-worth"}`, givens `{"rows": 2, "points": 42, "from": "row", "worth": 1000, "to": [3, 6]}`.

## Mistakes
- points-for-gaps: gives a gap, a bush or a cut to every tree, stroke or piece, or shares by them.
- one-side-only: gives the trees of one side for both, or shares one side's metres among the gaps of two.
- logs-as-one: counts the cuts of several logs as if they were one long log.
- off-by-one: counts one gap, tree or cut too many or too few, or puts trees at ends that have none.
- ring-as-line: leaves out the gap that closes the fence round a field.
- doubled-the-place: doubles the seconds or the metres because the number of strokes or of the post is doubled.
- stopped-early: gives one gap, the gaps, one row or one log where all are asked.
- wrong-operation: adds where the gaps are multiplied, or takes the gap off the length once.

## Ways
- one-row-first: works out one side, one log or one string to the end, and then takes as many as there are; from a total it shares among the rows first. The goal of the topic.
- one-gap-first: counts the gaps between the two points told, finds what one is worth, and then counts the gaps asked.
- draw: draws one short row as dots with the gaps between, and looks whether the ends have a dot.
- count-in-steps: counts on by one gap, a finger for each, and checks the last tree.
- act-it-out: knocks the strokes on the table and counts the waits, or cuts three strips of paper.

## How to explain
Do not count both sides of the road at once. Cover one side with your hand and look at the other. How many
gaps fit into its length? Is there a tree at the start and at the end? Then this row has one tree more than gaps. If both ends
are empty, it has one fewer. Now take your hand away: the other side is the same. Logs are rows too. A log is
already one piece before you saw, and every cut adds one more. So count the cuts of one log first, then take all the
logs. If the task tells you all the trees together, share them between the two sides before you think of gaps.

## Pictures
- `line`, style `numbers`: a road seen from its start, with trees on the first two places as `marks`: one row, at most 13 ticks, or 11 where
  the numbers reach 1000; with more the numbers are too small on a phone. The ticks stand closer than the trees or go on past the last one, so that they are not
  the count. Its numbers may not be left out or renamed.
  It takes at most 4 `marks`: a solution that shows a whole row is style `row` with labels. With no tree at the start, the first mark stands one gap along.
- `line`, style `row`: trees, posts, flags, bells or cards for floors, at most 12, or 11 with an `unseen` middle. Labels or worths on the gaps are
  readable on a phone up to 8 things, or 7 with an `unseen` middle; a label only at the places the question names. `line`, style `fence`: 2 to 16 posts, at most 14 with labels.
- `line`, style `log`, of wood or `of` card for a ribbon: 1 to 12 cut lines, one of several like it. Its words tell the cuts and the
  pieces of that one: it is shown up to difficulty 2, or where the pieces of one log are told anyway, and never where they are the step.
- `necklace`, closed: at most 16 posts or trees round a pond. A rectangular field is told in words, since the ring shows no corners.
- One row is drawn, never both: the statement says that the other side is the same. Never drawn: the count of the gaps, the worth of one, the total.
- No street lamp, buoy, cone or floor is among the objects, and `thing.lantern` is a paper lantern: such a story is told in words, with posts or cards in its hidden scene.
  The statement names the things of a hidden row: "a ship's bell" for a row of bells.
- About half of the tasks have a picture. The solution's picture writes the worth on the gaps of one row, or of the first few points of a long one. Nothing is read off: the words name the things and never count gaps.

## Questions
- The given `rows` (gaps), a whole number from 2 to 10: how many equal rows there are; the scene is one of them, a line that is
  no log. With `points`, `gaps` and `gap-worth` alone. In `points` and `gaps` every other given is of one row, and the answer is that of one row times `rows`: a track with trees at 0
  and 20, `{"to": 120, "rows": 2}`, has 14 points; seven firs, `{"per": 3, "rows": 2}`, have 36 bushes. In `gap-worth` it always comes with the given
  `points`, the points of all the rows together, 4 to 10 000, and then `from` or `to`, one of them, may be `"row"`, the whole of one row:
  its points are `points` shared by `rows`, its gaps one fewer. The road of the last example gives 150; `{"rows": 2, "points": 14, "from": [1, 2], "worth": 20,
  "to": "row"}` gives 120, the length of the road. Refused: in `gap-worth`, `points` that `rows` does not share evenly, fewer than 2 points in a row, a
  line shown whole whose points are not that many, a line with `unseen` that draws as many as a row has, or more, a last label that tells another count, a place past the row; `rows` with a necklace or a log, `"row"` without `rows` and `points`.
- The given `logs` (gaps), a whole number from 2 to 10: how many equal logs are sawn alike; the scene is one of them, style `log`.
  With `cuts` and `gap-worth` alone. In `cuts` the answer is the cut lines times `logs`, times `per` where it is told; the given `pieces` is
  then the pieces of all the logs together, up to 130, and is refused unless it is `logs` × (`count` + 1). A log of 3 cut lines, `{"logs": 3, "pieces": 12, "per": 4}`:
  36. In `gap-worth` `from` is one log and the worth of `to` is taken `logs` times: a log of 3 cut lines, `{"from": [1, 4], "worth": 18, "to": [1, 3], "logs": 5}`:
  18 ÷ 3 = 6, 2 × 6 × 5 = 60. Refused: `logs` with any other scene or question, or together with `rows`.
- `points` (gaps): how many points stand on a line; givens `to`, a number the track's ticks show, for a track with two `marks` of one thing, or `gaps`
  for a line with `unseen`, and `rows`; reads the ticks and marks; answers `{number}`. No answer where `to` is no whole number of steps. For a road of 120
  with no trees at its ends and a gap of 20, the marks are 20 and 40 and `to` is 100, 5 trees: the writer sets the last one a gap before the end, and the words tell it.
- `gaps` (gaps): the gaps between the points times `per`, 1 to 10 000; givens `per`, `rows`, and `points` with an `unseen` middle; reads every point of a row, a fence or a closed necklace. Refused: a log, a track.
- `gap-worth` (gaps): what the gaps from one place to another are worth, when others are told; givens `from`, `worth`, `to`, a pair of places each, or `to` `"round"`
  for a closed necklace, and `logs`, or `rows` with `points`; on a log the places are its pieces. No answer where the share is not whole. Refused: labels that are not their place's own, labelled gaps, `total`.
- `cuts` (gaps): the cut lines of a log times `per`; givens `per`, `pieces` and `logs`. Several unlike logs are asked only by their pieces in all, and the answer is the same: the scene takes them alike.
- `reaches` (gaps): the place that lies `far` from the first place of `from`; givens `from`, `worth`, `far`, never `rows` or `logs`; never a closed necklace. No answer past the last point of a line shown whole or of a log, so the row has an `unseen` middle and no number on its last thing. From `[5, 12]`, worth 280, far 1000: 30. With `from` `[1, 4]`, worth 60, far 180: 10 rings in three minutes.
- The solver does not prove a change of units, nor the count of a field's posts from its sides: the statement's words must fix both.

## Not allowed
- one row, one log or one ring where the gaps times their worth, the worth of one gap, or one more than the gaps, is the only step, with no change of units: grade 3's or
  grade 2's; the way round a ring between two posts from the other way round: grade 3's;
- a side or a perimeter with no points on it: lengths'; red and blue in turn, or which side: alternation's; two who walk or saw at different speeds: motion's;
- a road where the words do not say whether trees stand at its ends, or that both sides are alike;
- "one gap fewer" or "one tree more" told above difficulty 1; `reaches` below difficulty 3;
- a share that is not whole, or one by a number of two digits that is not whole tens;
- more than 16 posts round a ring, more than 12 cuts in a log, a number above 10 000;
- a rest between two cuts, or a gap in the gaps: the solver counts one kind of gap;
- two changes of units; a floor 0 or a cellar; cutting anything alive; a saw in a small child's hands without a grown-up near.
