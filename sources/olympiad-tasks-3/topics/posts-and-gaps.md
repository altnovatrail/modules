---
id: posts-and-gaps
title: Posts and gaps
prerequisites: [lengths, equal-groups]
kinds: [line, necklace]
picture: 40
solver: gaps
questions: [gap-worth, reaches, gaps, points, cuts, pieces]
read_off: []
answer: number
limits: {"asks:reaches": {most: 0, until: 2}, "asks:gaps": {most: 0, until: 1}, largest-option: 500}
told: [{says: 'one (gap|cut) (fewer|less)', until: 1}]
---

## Idea
Posts, lamps, trees, floors and strikes of a bell are points; metres, stairs and minutes lie in the gaps between them. A log in 4 pieces has had 3 cuts, and the minutes go with the cuts. Grade 2 learned that a line has one gap fewer than points and a ring as many, and added the length of one gap over and over, or shared a length into gaps. Grade 3 is told what several gaps are worth together and finds the worth of ONE GAP first. From the 1st tree to the 4th is 30 metres: that is 3 gaps, so one gap is 10 metres. From the 1st to the 9th there are 8 gaps, 80 metres. The olympiad step is that twice as many points are not twice as far: sawing a log into 4 pieces takes 15 minutes, into 8 pieces 7 cuts of 5 minutes, 35 and not 30. The same step goes back: 90 metres are 9 gaps of 10, so they end at the 10th tree. Round a lake the last post stands next to the first, so the two ways round between two posts share all the gaps of the ring. From the 1st to the 3rd of 8 posts are 2 gaps, and the other way round 6. No topic of grade 2 is absorbed here. Sides and perimeters with no points on them are lengths', places counted in a queue are ordering's, and two who walk along the posts are motion's.

## The learner can
- say how many gaps lie between two numbered points: from the 3rd to the 9th there are 6;
- find what one gap is worth by sharing the whole by the gaps, never by the points;
- use that worth for another count of gaps, further along or between other points;
- turn a length into gaps by sharing, and gaps into points by one more;
- turn pieces into cuts, and price every cut the same;
- see that floor 4 is three floors above floor 1, and that a bell that rings 5 times has 4 waits;
- count the gaps of a ring, all of them or either way round between two posts;
- count the posts of a square once at each corner.

## Harder
- one gap from a whole (difficulty 1) → the worth of one gap, then of another count of gaps (2 and 3) → from a start that is not the 1st point, "from the 3rd lamp to the 7th" (3 and 4)
- posts from a length past 100 and its gap, as 240 metres and 30 (1) → posts, or pieces, from the worth of several gaps (3 and 4)
- a log into equal pieces: pieces, then cuts, then minutes (2 and 3) → minutes for other pieces from the minutes for some (3 and 4)
- trees and lamps (1 and 2) → floors and stairs, strikes of a bell, cuts of a ribbon (2 to 4), where the gaps are not seen
- a line → a ring whose gaps are all asked, when some of them are told (2 and 3) → a square with a post at each corner (4) → the two ways round between two posts (4 and 5)
- one line → the same posts moved from a line into a ring, which has one gap more (4)
- doubled points that tempt to double the length (3 and 4)
- a gap of 2 to 10 → of 20, 30 or 50 metres; 5 points → 30 points told in words (3 and 4)

Stories, so that no two tasks of the 21 tell the same one: lamps, trees, posts, flags on a rope, floors of a tall house, stairs, a bell or a horn, buoys, benches round a pond, buttons on a coat, cuts of a log, a pipe, a ribbon or a long loaf, stops of a tram, knots in a rope, a square garden.

## Examples
1. **Difficulty 1.** "Four paper lanterns hang in a row along a street. The gaps between them are all the same. From the first lantern to the last is 24 metres. How many metres is it from one lantern to the next?"
   No picture. Hidden scene: `line`, style `row`, four lanterns, `thing.lantern`. Solution picture: the same row, every gap "8 m", `total` "24 m".
   Answer: 8 (four lanterns have 3 gaps, and 24 ÷ 3 = 8). Options: 6, 8, 12, 20, 24.
   Trap: 6 (points-for-gaps: shares 24 by the 4 lanterns); 12 (off-by-one: counts 2 gaps); 20 (wrong-operation: takes 4 from 24); 24 (number-from-text: gives the way from the first lantern to the last).
   Given: `{"ask": "gap-worth"}`, givens `{"from": [1, 4], "worth": 24, "to": [1, 2]}`; number options.
2. **Difficulty 2.** "The gaps between the trees are all the same. From the 1st tree to the 5th is 40 metres. How many metres is it from the 1st tree to the last?"
   Picture: `line`, style `row`, eight trees, `nature.tree`, with no labels. Solution picture: the same row, every gap "10 m", `total` "70 m".
   Answer: 70 (4 gaps are 40 metres, so one is 10; 7 gaps are 70). Options: 10, 60, 64, 70, 80.
   Trap: 64 (points-for-gaps: shares 40 by 5 trees and gives 8 metres to each of 8); 80 (off-by-one: counts 8 gaps); 60 (off-by-one: counts 6 gaps); 10 (stopped-early: gives one gap).
   Given: `{"ask": "gap-worth"}`, givens `{"from": [1, 5], "worth": 40, "to": [1, 8]}`; number options.
3. **Difficulty 3.** "A log is 12 metres long. Rosa saws it into pieces of 2 metres. Each cut takes 4 minutes. How many minutes does she saw?"
   No picture. Hidden scene: `line`, style `log`, count 5. Solution picture: the same log, `gaps` "2 m" on every piece.
   Answer: 20 (12 ÷ 2 = 6 pieces, 5 cuts, 5 × 4 minutes). Options: 6, 16, 20, 24, 48.
   Trap: 24 (points-for-gaps: gives 4 minutes to each of the 6 pieces); 6 (stopped-early: gives the pieces); 48 (wrong-operation: multiplies 12 by 4); 16 (off-by-one: counts 4 cuts).
   Given: `{"ask": "cuts"}`, givens `{"per": 4}`; number options.
4. **Difficulty 4.** "A square garden has a post at each corner and 5 posts along every side, corners too. The posts stand 2 metres apart. How many metres is the fence all the way round?"
   No picture. Hidden scene: `necklace`, one closed necklace of 16 posts, `thing.post`. The solution picture is the same ring.
   Answer: 32 (4 gaps on a side, 4 × 2 = 8 metres, and 4 sides are 4 × 8). Options: 8, 16, 30, 32, 40.
   Trap: 40 (points-for-gaps: gives 5 gaps to a side of 5 posts); 30 (ring-as-line: leaves out the gap that closes the fence); 16 (stopped-early: gives the gaps, not the metres); 8 (stopped-early: gives one side).
   Given: `{"ask": "gaps"}`, givens `{"per": 2}`; number options.
5. **Difficulty 5.** "The posts round a lake have equal gaps. A duck and a frog sit on two of them. The short way from the duck to the frog is 80 metres. How many metres is the other way round?"
   Picture: `necklace`, one closed necklace of 14 places: `animal.duck` at 1, `animal.frog` at 5, `thing.post` at all the others. The solution picture is the same ring.
   Answer: 200 (4 gaps are 80 metres, so one is 20; the ring has 14 gaps, and 14 − 4 = 10 of them are 200). Options: 80, 160, 180, 200, 280.
   Trap: 160 (points-for-gaps: shares 80 by the 5 places from duck to frog, 16 metres each); 180 (ring-as-line: stops at the last post and leaves out the gap back to the duck); 280 (stopped-early: gives the whole ring and does not take off the short way); 80 (number-from-text: takes both ways as equal).
   Given: `{"ask": "gap-worth"}`, givens `{"from": [1, 5], "worth": 80, "to": [5, 1]}`; number options. `to` goes clockwise from place 5 past the top to place 1.

## Mistakes
- points-for-gaps: shares the whole by the points or the pieces, or gives a gap to every point of a line.
- off-by-one: counts one gap, cut or post too many or too few.
- ring-as-line: leaves out the gap that closes a ring, or stops at the last post before the first.
- doubled-the-place: doubles the metres or the minutes because the number of the post, the floor or the pieces is doubled.
- stopped-early: gives the worth of one gap, the number of gaps or cuts, or one side, where the whole is asked.
- wrong-operation: adds or takes away where the whole is shared by the gaps, or multiplies by a length that is to be shared.
- number-from-text: answers with a length, a time or a place the task names.

## Ways
- one-gap-first: counts the gaps between the two points told, finds what one is worth, then counts the gaps asked. The goal of the topic.
- draw: draws the points as dots and writes the worth over the gaps between them. Good for every first try, for floors and for a square with corners.
- count-in-steps: counts on by the worth of a gap, a finger for each gap. Good for checking the answer.
- act-it-out: claps the strikes of a bell and counts the quiet waits, or cuts a strip of paper. Good where the gaps cannot be seen.

## How to explain
Hold up five fingers: there are four gaps between them. Posts are like fingers, and the metres lie in the gaps. When a task tells you how far it is between two posts, do not share by the posts. Count the gaps between those two and share by them. Now you know what one gap is worth. Next, count the gaps the question asks about and take that many. Floors work the same way: you climb stairs between floors, so from floor 1 to floor 3 you climb twice. Pieces of a log are made by cuts, and the last cut makes two pieces at once. Round a ring there is one gap more, the one that closes it.

## Pictures
- `line`, style `row`: trees, posts, paper lanterns, flags or cards numbered like floors, 2 to 12 drawn whole, or with `unseen` for a longer line; `line`, style `fence`: 2 to 16 posts. The gaps carry no measure where one gap's worth is the step: the statement tells what several are worth.
- `line`, style `log`: 1 to 12 cut lines. The picture shows a log's cuts only up to difficulty 2 and never where the number of cuts or of pieces is asked, for its words tell both; from difficulty 3 the log is hidden or left out.
- `line`, style `numbers`: a track with two `marks`, the first two points, at most 21 ticks up to 999. Shown, its ticks go on past the last point or stand closer than the points, so that they are not the count.
- `necklace`, closed: posts, trees or lanterns round a lake, 3 to 16 places, two of them told apart by an animal. The picture draws the ring alone, no water. An open string is not drawn: its thread runs on past both ends, so bells from end to end are a `line`.
- No street lamp, bench, buoy, floor or tram stop is among the objects, and `thing.lantern` is a paper lantern that hangs: such a story is told in words, and its hidden scene holds posts or cards.
- Never drawn: the worth of one gap, a mark on every gap, the points where their number is asked, the count of gaps in words.
- The picture's words name the things in order and never count the gaps. Read-off: none.
- Eight or nine of the 21 tasks have a picture. The others tell every count and measure, and their hidden scene is the whole line, log, track or ring, or a line with an `unseen` middle past 12 things: a hidden floor is a card, "1" to "7", in a row.
- The solution's picture writes the worth on each gap, and the whole in `total`.

## Questions
- `gap-worth` (gaps): what so many gaps are worth when others are told; question `{"ask": "gap-worth"}`, no members; givens `from`, two places `[1, 5]`; `worth`, a whole number from 1 to 1000, what the gaps between them are worth together; and `to`, two places `[1, 9]`, or `"round"` for all the gaps of one closed necklace, where `from` may be the line it was: `[1, 12]` on a ring of 12 is 11 gaps. It reads every point of a `line` of style `fence`, `row` or `belt`, with its `labels` and its `unseen` where it has them, every bead of one necklace, or the `count` of a `log`; places are counted from the left, or clockwise from the top. On a line, a string and a log the first place of a pair is the smaller; on a closed necklace the way goes clockwise and past the top, so `[5, 1]` is allowed there. On a log the places are its pieces, `count` + 1 of them, and the gaps between them its cuts, so `[1, 4]` is a log of 4 pieces. The answer is {number}: `worth` shared by the gaps of `from`, times the gaps of `to`. No answer where the share is not whole. Refused: a place past those the scene has, but on a line with `unseen` places go up to 100, or up to the last label where the labels number the points from the first, as `gaps` reads them; a number on a card or a label that is not its place's own, so floors on cards start at "1"; two equal places; `"round"` on a line, a string or a log; gap labels, `lengths` and `total`; more than one necklace; style `numbers` and `stairs`. Example: from `[1, 4]`, worth 30, to `[1, 9]`: 80.
- `reaches` (gaps): at which point one stands so far along; question `{"ask": "reaches"}`, no members; givens `from` and `worth` as for `gap-worth`, and `far`, a whole number from 1 to 1000, counted from the first place of `from`; reads the same scenes but a closed necklace; the answer is {number}, the place, up to 100. No answer where the share or the count of gaps is not whole, or where a line with no `unseen`, a string or a log ends before the place. Refused: what `gap-worth` refuses, and a closed necklace. On a log the answer is the number of pieces, and `from` begins at 1. Example: from `[1, 4]`, worth 30, far 90: 10.
- `gaps` (gaps): how many gaps the points make, times what each is worth; question `{"ask": "gaps"}`; givens `per`, 1 to 100, and, with `unseen`, `points`, 2 to 20; reads the points of a `fence`, `row` or `belt`, its labelled gaps, `total` "?", or every bead of every necklace, a ring and a string added up; answer {number}; refuses a log and a track. Example: a closed necklace of 12 posts, `per` 30: 360. Here only where the points must first be found, as those of a square from the posts of a side: a line, a ring or both with every post told or drawn are grade 2's.
- `points` (gaps): how many points stand on a line; question `{"ask": "points"}`; givens `to`, a number the track's ticks show, for a track with two `marks` of one thing, or `gaps`, 1 to 20, for a line with `unseen`; answer {number}; no answer where `to` is no whole number of steps. Here only for a whole past 100, or where the statement tells the worth of several gaps.
- `cuts` (gaps): the cuts of a log, times the minutes of each; question `{"ask": "cuts"}`; givens `per`, 1 to 100, and `pieces` where the statement tells them; reads the log's `count`; answer {number}.
- `pieces` (gaps): the pieces a log's cuts make; question `{"ask": "pieces"}`; givens `cuts` or none; reads the log's `count`; answer {number}. Asked only where the worth of one cut must first be found: 4 pieces take 15 minutes, so 30 minutes are 6 cuts, 7 pieces.

## Not allowed
- a task whose only step is the gaps of a line or a drawn ring, one gap added over and over, or a whole up to 100 shared by one gap or one cut: that is grade 2's;
- the sides or the perimeter of a shape with no points on it, which are lengths'; walkers and their minutes, which are motion's; places in a queue, which are ordering's;
- a worth that is not shared evenly by the gaps, or a share outside the times tables and whole tens;
- a wrong option that is not a whole number: where the whole cannot be shared by the points, the trap is another;
- two units of length or two of time in one task, as metres and centimetres; a number above 500; more than 16 places round a ring, or more than 12 cuts;
- "one gap fewer" told in the statement past difficulty 1; `reaches` below difficulty 3; `gaps` at difficulty 1;
- a square or a ring where it is not said that corners are counted or that it closes;
- "floor 0", a ground floor or a cellar: floors are numbered from 1, and the stairs lie between them;
- cutting anything alive, or a bell, a lift or a climb that sounds like danger;
- posts on both sides of a road, and several logs in one task: the solver counts one.
