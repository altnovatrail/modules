---
id: tournaments
title: Tournaments
prerequisites: [paths, figure-counting]
kinds: [tournament, branches, graph]
picture: 55
solver: [tournament, graph]
questions: [total, draws-from-points, points, winner, result, most, fewest, points-for-place, knock-out, games-left, count-edges]
read_off: []
answer: both
limits: {"asks:total": {most: 0, from: 4}, "asks:games-left": {most: 0, from: 2}, "asks:most": {most: 0, until: 2}, "asks:fewest": {most: 0, until: 2}, "asks:points-for-place": {most: 0, until: 3}}
told:
  - {says: "(?:each|every|a) match (?:gives|brings|is worth) (?:the two teams )?2 points", until: 2}
---

## Idea
In a tournament each team plays every other. Six teams play 6 × 5 ÷ 2 = 15 matches: that much a child brings from grade 4 and
from paths. The olympiad step is to count the points of ALL the teams at once, before looking at any one of them. With 2 points for a win and 1 for a
draw every match gives 2 points, whoever wins, so fifteen matches give 30. When four of five teams have 7, 5, 4 and 1 points, the fifth has the
rest of 20, which is 3. With 3 points for a win a match gives 3 points, but a drawn one only 1 + 1 = 2, so each draw takes one point off: six
teams with 41 points together had 45 − 41 = 4 draws. After the sum one looks at single numbers: with three matches 5 points are a win and two draws, and nothing
else. A bound needs an example here too: the sum may leave 7 points for a team that can really get only 6. In a knock-out every match
sends one team home, so 20 teams need 19 matches, however the pairs are drawn. And matches told by their players are counted from both
sides: 6, 9 and 5 played make 20 ÷ 2 = 10 matches. The topic is new in grade 5. In how many ways two are chosen is enumeration's; lines at a point
with no match are paths'; who stands where by clues is ordering's.

## The learner can
- find the number of matches of up to twenty teams, once or twice each, and of a knock-out;
- say how many points all the teams have together, with and without draws;
- find the number of draws from the sum of the points, and the sum from the draws;
- take a team's points apart into wins, draws and losses;
- find a hidden score from the goals;
- say the most points a team can still have, and show a table where it has them;
- say from how many points on a place is sure whatever the others do.

## Harder
- all points together: an empty table, 2 points a match (1) → 3 points for a win, the draws told (3)
- the matches still to be played, six teams in the table (1)
- one team's points from the others': 2 a match (1, 2) → 3 for a win, where the draws are found first (3, 4)
- the leader, when the best team's points are the hidden ones (2)
- how many draws: from a column of points (2) → from the sum, 7 to 12 teams, once or twice each (3) → from a table where one team's points are rubbed out (4)
- a knock-out: how many matches (1) → groups first, then a knock-out (2, 3) → with a match for the third place (3)
- the loser gives up the place at the table: how many matches from what each played (2, 3)
- a score from the goals, one match shown (2) → from goals and points (3)
- the most or the fewest points of a team, some matches played (3) → from the others' points alone (4, 5)
- a place that is sure: four teams, the first two go on (4) → five teams (5)
- the pool: 1 all points, 1 one team, 1 knock-out or matches left (1); 1 one team, 1 leader, 1 draws, 1 knock-out, 1 score, 1 from both sides (2); 1 all points, 1 one team, 2 draws, 1 knock-out, 1 score, 1 most (3); 1 one team, 1 draws, 1 fewest, 1 sure place (4); 1 most or sure place (5)
- Stories, one a task: a village football day, table tennis after school, robots that push a ball, a draughts evening, a marbles cup, paper boats, a quiz
  of classes, robot boats on a pond, a pancake race, a kite cup, dominoes in a yard.

## Examples
1. **Difficulty 1.** "Five teams start a tournament. Each team plays every other team once. A win gives 2 points, a draw gives 1 point to each team, and a loss gives nothing. The table is still empty. How many points will all five teams have together at the end?"
   Picture: `tournament` — `rule` "2-1-0", `show` "results", `playing` true, `teams` Moles, Otters, Swans, Goats, Storks, every cell null, no `points`. Solution picture: the same table filled in, with its column of points.
   Answer: 20 (5 × 4 ÷ 2 = 10 matches; each gives 2 points, to the winner or one to each).
   Options: 10, 20, 30, 40, 50.
   Trap: 10 (answered-other-question: the number of matches); 30 (with-itself: 5 + 4 + 3 + 2 + 1 = 15 matches, each team against itself too); 40 (pairs-not-halved: 5 × 4 = 20 matches); 50 (with-itself: every cell of the table for a match, 5 × 5).
   Given: solver `tournament`, `{"ask": "total"}`, givens none; number options.
2. **Difficulty 2.** "Sixteen teams play in 4 groups of 4. In a group each team plays every other once. The best two of each group go on. From then on, whoever loses a match is out, until one team is left. No match there ends in a draw. How many matches are played altogether?"
   No picture and no scene. Solution picture: `branches`, a bracket of eight teams A to H.
   Answer: 31 (a group has 4 × 3 ÷ 2 = 6 matches, 4 × 6 = 24; eight teams go on, and seven of them must lose once).
   Options: 15, 24, 31, 47, 55.
   Trap: 15 (one-clue-only: takes all sixteen into the knock-out and leaves out the groups); 24 (answered-other-question: the matches of the groups alone); 47 (with-itself: 4 + 3 + 2 + 1 = 10 matches in a group); 55 (pairs-not-halved: 4 × 3 = 12 matches in a group).
   Given: solver `tournament`, `{"ask": "knock-out"}`, givens `{"groups": [4, 4, 4, 4], "on": 2}`; number options.
3. **Difficulty 3.** "Eight teams played a tournament, each against each other once. A win gave 3 points, a draw 1 point to each team, and a loss nothing. At the end all the teams had 76 points together. How many matches ended in a draw?"
   No picture and no scene. Solution picture: `tournament`, a small one of four teams: six matches, two of them drawn, 16 points in all.
   Answer: 8 (8 × 7 ÷ 2 = 28 matches; with no draw 28 × 3 = 84 points; each draw gives one point fewer; 84 − 76).
   Options: 4, 8, 20, 28, 32.
   Trap: 4 (double-count: takes one point off for each of the two teams of a draw); 20 (answered-other-question: the matches with a winner); 28 (answered-other-question: all the matches); 32 (with-itself: 36 matches, so 108 − 76).
   Given: solver `tournament`, `{"ask": "draws-from-points"}`, givens `{"teams": 8, "rule": "3-1-0", "points": 76}`; number options.
4. **Difficulty 4.** "Robots of four colours played with a ball. Each team met every other team once. A win gave 3 points, a draw 1 point to each team, and a loss nothing. The table shows only the points at the end. How many points did the white robots get?"
   Picture: `tournament` — `rule` "3-1-0", `show` "points", `teams` Black, Blue, Grey, White, every cell null, `points` 6, 2, 2, "?". Solution picture: the same table with its matches filled in.
   Answer: 5 (6 points in three matches are two wins and a loss; 2 points are two draws and a loss; so Blue and Grey each lost to Black and drew the rest; White drew with both and beat Black, 1 + 1 + 3).
   Options: 2, 4, 5, 6, 8.
   Trap: 2 (one-clue-only: counts White's two draws and not the match with Black); 4 (double-count: takes off four draws, the one of Blue and Grey twice, 18 − 4 − 10); 6 (one-clue-only: takes off only the draws of Blue, 18 − 2 − 10); 8 (draw-as-win: gives 3 points for every match, 18 − 10).
   Given: solver `tournament`, `{"ask": "points"}`, givens none; number options.
5. **Difficulty 5.** "In a cup of four teams, each played every other once. The winner of a match got 3 points and the loser none. After a draw both teams got 1 point. The points of the Wasps are rubbed out in the table. What is the largest number of points the Wasps can have?"
   Picture: `tournament` — `rule` "3-1-0", `show` "points", `teams` Bees, Crabs, Toads, Wasps, every cell null, `points` 4, 4, 3, null. Solution picture: the table where Bees and Crabs drew, and the Wasps beat the Bees and the Toads.
   Answer: 6 (4 points in three matches need a draw, so there is one at least, and at most 18 − 1 = 17 points in all; 17 − 11 = 6; and it can be: Bees and Crabs draw, Bees beat Toads, Toads beat Crabs, Crabs beat Wasps, Wasps beat Bees and Toads).
   Options: 4, 5, 6, 7, 9.
   Trap: 4 (answered-other-question: the smallest number they can have); 5 (double-count: counts the draw of Bees and Crabs once for each); 7 (bound-without-example: 18 − 11, though no table has it); 9 (one-clue-only: three wins, without the points of the others).
   Given: solver `tournament`, `{"ask": "most", "of": "Wasps"}`, givens none; number options.

## Mistakes
- draw-as-win: gives a drawn match 3 points in all, where it gives 1 and 1.
- pairs-not-halved: counts each match from both sides and does not halve.
- with-itself: lets a team play itself: 5 × 5, or 5 + 4 + 3 + 2 + 1.
- double-count: counts one draw at each of its two teams.
- one-clue-only: looks at one team or one part of the tournament and leaves out the rest.
- bound-without-example: takes what the sum leaves over, though no table has it.
- answered-other-question: gives the matches for the points, the wins for the draws, the smallest for the largest.

## Ways
- points-of-all: counts the points of all the matches together as if each had a winner, and sees what each draw takes off. The topic's own way.
- halve-the-pairs: lets each team meet every other, counts all and halves.
- make-a-table: draws the table, each match in two cells, and fills in what must be so.
- suppose-all: supposes that no match was drawn, and swaps wins for draws until the sum is right.
- draw: draws the bracket of a small knock-out and sees that each match sends one home.

## How to explain
Do not start with one team. Ask first: how many matches were there? Then: how many points does one match give, both teams together? If a win
gives as many points as a draw gives the two teams together, every match gives the same. If a win gives more, suppose
that nobody drew. The sum is too large, and each draw brings it down a little. Next look at a single team: with so many matches, how
can its points be made? And if you ask for the most, find a table where it really happens. In a
knock-out count the losers, not the winners: each match has one, and only one team never loses.

## Pictures
- `tournament` draws a table of 3 to 6 teams, best 4 or 5; a label has at most 6 characters, in Russian too, so choose names short in both: Moles, Otters, Swans, Goats, Storks, Bees, Crabs, Toads, Wasps, or the colours Black, Blue, Grey, White, Yellow; Red and Green are too long in Russian. More teams, and a knock-out, stay in words.
- `rule` is "3-1-0" or "2-1-0"; the rule with halves is not used. The table DRAWS neither the points for a win and a draw nor that each meets each once: only its words for a reader who cannot see tell them. So every statement tells both, in words of its own.
- `show` is "results" for a table still `playing`, "points" for a column of points with empty cells, "goals" for scores. `playing` refuses `points`, `goals` and a "?".
- A question over all fillings leaves at most 10 matches out, so an empty table has at most 5 teams; one of goals leaves out two matches at most.
- One "?" a scene, in the column of points or in a cell; for `most`, `fewest`, `winner` and `draws-from-points` the hidden points are null, never "?": `draws-from-points` refuses it, `winner` leaves it unread, and beside a bound it would ask for the points. The statement says that they are rubbed out.
- `branches` with `bracket` draws a knock-out of at most eight teams, in the solution alone.
- A hidden scene is none: with no picture the givens hold the numbers. The solution of such a task shows a smaller table with the same rule.
- Never in the statement: the sum of the points, the number of draws, a match filled in that gives the key. About 14 of the 26 show a table. Read-off: none.

## Questions
- `total` (tournament): the points of all the teams together; members and givens none; reads the table; answers `{number}`. With "2-1-0" an empty table proves it; with "3-1-0" it is proved only where the shown points or matches settle the draws. Never asked of a full column of points, which only has to be added. With "2-1-0" who neither halves the pairs nor gives 2 points a match comes to the key too: only at difficulty 1.
- `total` (tournament) with no scene: givens `{"teams": 10, "rule": "3-1-0", "draws": 12}`, teams 2 to 20, draws 0 to the number of matches, `twice` true when each pair meets twice; `rule` "3-1-0", or "2-1-0", which may leave `draws` out. Answers `{number}`: 45 × 3 − 12 = 123.
- `draws-from-points` (tournament): how many matches were drawn. Members none. With no scene, givens `{"teams": 6, "rule": "3-1-0", "points": 41}`, teams 2 to 20, `points` those of all together, `twice` as above. Answers `{number}`, the matches times 3 less the points; here 4. No answer where the sum is above 3 or below 2 points a match; "2-1-0" is refused here, for the points do not tell it. With a scene, no givens: it is answered over every table that fits, as `points` is, and reads every cell, the points and the goals shown; the points of a team may be null. The column 7, 4, 4, 1: 2; 6, 2, 2 and one null: 3. Not proved where the tables that fit have different numbers of draws, as 4, 4, 3 and null. Refused: givens beside a scene, a "?", a table still `playing`.
- `points` (tournament): the points of the team `of`, or of the one with "?"; reads every cell and every number shown; answers `{number}`. Not proved when two tables that fit give it different points. With "2-1-0" and 7, 5, 4, 1: 3.
- `winner` (tournament): the team with the most points, by its label; answers `{text}`. With "2-1-0" and the points of Swans null beside 5, 4, 3, 1: "Swans", with 7. A tie names both, which is not asked.
- `result` (tournament): how the match of the cell "?" ended, from the side of its row; asked with `show` "goals" alone, "3:1" as `{text}`, since a win, a draw and a loss are only three options. Three teams, goals 5:2, 3:4, 2:4, points 6, 3, 0, the second beat the third 2:1: the first beat the second 3:1.
- `most`, `fewest` (tournament): the most or the fewest points the team `of` can have, over every table that fits; answers `{number}`. Points 4, 4, 3 of the others: 6 and 4.
- `points-for-place` (tournament): from how many points on a team is among the first `place` teams. Members: `place`, 1 to the teams less one; `sure`, true for the least number of points a team can have with which, in every table, fewer than `place` others have as many points or more; false for the least with which this is so in some table. No scene; givens `{"teams": 4, "rule": "3-1-0"}`, teams 3 to 5. Answers `{number}`. Four teams, "3-1-0", place 2: sure 7, not sure 3; place 1: 9 and 5. The words say that equal points are not enough.
- `knock-out` (tournament): how many matches until one team is left, each match sending its loser out. Member `of`, "games" when left out, or "rounds", where a team with no partner waits. No scene; givens `{"teams": 37}`, 2 to 1000, or `{"groups": [4, 4, 4, 4], "on": 2}`, 2 to 8 groups of 3 to 8 teams that play each with each once, the first `on` of each going on; `third` true adds a match of the two who lost just before the last one. Answers `{number}`: 36, and with "rounds" 6; the groups: 31. Refused: `on` not below the smallest group; "rounds" beside groups or `third`; `third` where fewer than 4 teams are in the knock-out.
- `games-left` (tournament): the matches a table still `playing` does not show; answers `{number}`; difficulty 1 alone, for grade 4 asks it too.
- `count-edges` (graph), with no scene and givens `{"lines-at": [6, 9, 5], "twice": true}`: how many matches there were when it is told how many each played; answers `{number}`, 10. `lines-at` holds 2 to 100 numbers from 0 to 99; `twice` true lets two players meet again, and without it 6, 9 and 5 have no answer, nor has an odd sum or one player with more than all the others. Where the loser gives up the place nobody misses two matches in a row, which the solver does not see: of 10 matches each player has at least 5.
- What the words must tell, since the drawing does not: the points for a win and a draw, that each meets each once, and that all matches are over.

## Not allowed
- how many matches a group plays as a whole task from difficulty 2 on: grade 4's; how many ways to choose two (enumeration);
- the rule with a half point, points below zero, a score after extra time or by penalties;
- more than 6 teams in a table, more than 20 in words, more than two meetings of a pair;
- a table that two fillings answer differently, but for `most` and `fewest`;
- "win", "draw", "loss" as the five options; "cannot be told" where the sum settles it;
- a team that is bad, laughed at or thrown out: it "goes home" or "is out of the cup"; betting, prizes in money;
- a real club, country, league, player or cup; teams of girls against boys;
- the word "round robin": "each team plays every other team once".
