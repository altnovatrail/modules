---
id: chance
title: What is the chance?
prerequisites: [enumeration, area]
types: [chance-as-share, chance-by-weights, chance-in-steps, chance-by-area, share-for-best-chance]
kinds: [spinner, branches, shade, grid, groups]
picture: 65
solver: [spinner, enumerate, branches, shade]
questions: [chance, chance-result, chance-steps, best-split, chance-at, fraction, how-many-numbers, how-many-orders, how-many-chosen]
read_off: []
answer: both
told:
  - {says: '\bequal cases\b', until: 2}
---

## Idea
A chance is a part of a whole: 1/4, or 25 %. This is the first topic that speaks of it, so the easy tasks say what it means: how many of all the equal cases are lucky. Then there is one question, and five things that make it hard: to find all the cases, to make them equal, to go step by step, to compare areas where nothing can be counted, and to arrange things so that the chance grows. Enumeration counts cases; here the count is set against all of them. Grade 5 had no such topic.

`chance-as-share`: list all cases that come equally often, mark the lucky ones, and divide their number by that of all. Two dice show the same number: 6 of 36 pairs, 1/6. The pair 2 and 5 and the pair 5 and 2 are two cases. The step is wanted where two things happen, or a row or a set is made, and each case is as good as any other. In `chance-by-weights` the cases that one sees at first are not equal. In `parity-patterns`, of count-in-groups, the number of ways is the answer; here it is a part.

`chance-by-weights`: the cases do not come equally often. Cut each of them into equal small shares, add all the shares, and only then divide. A says "twice as often as B", B "three times as often as C": C has 1 share, B has 3, A has 6, so 10 in all, and the chance of A is 6/10 = 3/5. The step is wanted where parts differ in width, or one thing is said to come more often. In `chance-by-area` there is no smallest share; here the shares are few and can be counted.

`chance-in-steps`: one thing happens after another. Go along the way and take a part of the part at each step; different ways to the goal are added. Where many ways are lucky, find the chance that none of it happens, and take it from 1. One half, then one third of that: 1/6; at least one of the two: 1 − 1/2 × 2/3 = 2/3. What was taken out and not put back is missing at the next step. The step is wanted where the cases are too many or not equal. In `chance-as-share` all cases can be seen at once.

`chance-by-area`: a point falls anywhere, so the cases have no end. Follow one point, such as the middle of a coin, find where it may lie, and compare that area with the whole. A bead, 2 cm across, falls on a field of 6 by 6 cm: its middle keeps 1 cm from each side, 4 × 4 of 6 × 6, 4/9. Two times told by chance make a square too: one across, one down. The step is wanted where something lands, comes or stops at any place. In the topic area one asks how large a part is; here one must first find which part.

`share-for-best-chance`: nobody tells how the things lie in the boxes; the child chooses. One lucky ball alone makes a box sure, and it costs only one ball. All the others go together, for there the lucky ones still help. Two red and two blue balls in two boxes: 1/2 × 1 + 1/2 × 1/3 = 2/3, more than the 1/2 of an even sharing. The step is wanted where boxes are chosen with equal chance, however full they are. In `chance-in-steps` the boxes are filled already.

## The learner can
- say what the equal cases are, and count all of them and the lucky ones;
- count a pair and the pair turned round as two cases;
- see that things with different names need not come equally often, and cut them into equal shares;
- take a part of a part, and remember that a ball is missing after it was taken out;
- add the chances of different ways to one goal;
- find "at least one" by way of "none";
- follow the middle of a thing that falls, and compare two areas;
- draw two times as the two sides of a square;
- make one box sure with a single ball, and show that another sharing is worse.

## Harder
- `chance-as-share`: two spinners, a given sum: 1/4 (1) → a card from 1 to 30 that can be shared by 3 or by 5: 7/15; two dice whose numbers differ by exactly 2: 2/9 (2) → five friends in a row by chance, two of them side by side: 2/5; two of the cards 1 to 7 with an odd sum: 4/7 (3) → a number of three digits, all different: 18/25 (4)
- `chance-by-weights`: a spinner with one half and three sixths, two of them blue: 1/3 (1) → five parts of different width, two of them red: 5/12; three snails, the first wins three times as often as the second, the second twice as often as the third: 2/3 (2) → a top with the numbers 1 to 5, where 5 comes five times as often as 1 and so on, an even number: 2/5 (3) → a die that shows 6 in half of all throws and the others equally often, an odd number: 3/10; green has the chance 1/3, red comes three times as often as blue, how often does blue come: 1/6 (4)
- `chance-in-steps`: two spinners, both green: 1/6 (1) → three red and two blue balls, two are taken out, both red: 3/10 (2) → at least one of three: 7/10; a ball rolls down pipes that fork, two ways lead to the same cup: 5/12 (3) → four red, three blue, two green balls, two taken out are alike: 5/18 (4) → two friends in turn take a ball out of a bag with two red and four blue ones, and the first red ball begins the game: the one who takes first has 1/3 + 1/5 + 1/15 = 3/5 (5)
- `chance-by-area`: a leaf falls on a square cloth of side 6 with a square patch of side 2: 1/9 (1) → a bell rings every 20 minutes, one comes at any time and waits 5 minutes at most: 1/4 (2) → a drop falls on a table of 6 by 4, at least 1 from every edge: 1/3; a point of a square lies nearer to the centre than to any corner: 1/2 (3) → a button on a cloth with squares: 9/16 (4) → two friends come at any time within one hour, and each waits 15 minutes: 7/16 (5)
- `share-for-best-chance`: three red and three blue balls, two boxes: 7/10; five and five, how many balls lie in the fuller box when the chance is best: 9 (2) → five red and four blue, the smallest chance of red: 5/16; six and six, at least three balls in each box: 2/3 (3) → nine red balls, the best chance is 5/6, how many blue ones are there: 4 (4) → three boxes: 17/21 (5)
- stories: spinners at a school fair, dice of a board game, a snail race, a bag of beads, marbles in a pipe, lights on a way, keys in a drawer, a picnic cloth, seeds on a garden bed, a bell tower, friends in a park, boxes for a guessing game

## Examples
1. **Difficulty 1, `chance-as-share`.** "The arrows of both spinners in the picture are spun once. The two numbers at which they stop are added. The chance of a sum tells how many of all the equal cases give it. What is the chance that the sum is 5?"
   Picture: spinner — A with four equal parts 1, 2, 3 and 4, B with three equal parts 1, 2 and 3. Solution picture: grid — 4 rows and 3 columns with the sums, the three 5s coloured.
   Answer: 1/4 (4 × 3 = 12 pairs, all equal; 2 and 3, 3 and 2, 4 and 1 give 5: 3/12). Options: 1/12, 1/6, 1/4, 1/3, 7/12.
   Trap: 1/12 (missed-case: finds only one of the three pairs); 1/6 (unequal-cases: takes the six sums from 2 to 7 as equal cases); 1/3 (part-to-part: sets the 3 lucky pairs against the 9 others); 7/12 (chance-added: adds 1/4 and 1/3, the chances of one number on each spinner).
   Given: `{"ask": "chance-result", "result": 5}` (spinner), no givens; text options.
2. **Difficulty 2, `chance-by-weights`.** "Each line on this spinner points to where a clock has one of its twelve hours. The arrow is spun once. It can stop at any place of the round equally well. The chance of red tells what part of the whole round is red. What is the chance that the arrow stops on red?"
   Picture: spinner — five parts from the top clockwise, red 90°, blue 120°, red 60°, yellow 30° and blue 60°, no degrees written. Solution picture: the same colours in twelve equal parts.
   Answer: 5/12 (the hours cut the round into 12 equal pieces; red has 3 + 2 = 5 of them). Options: 1/6, 1/4, 2/5, 5/12, 5/7.
   Trap: 1/6 (missed-case: takes only the smaller red part); 1/4 (missed-case: takes only the larger red part); 2/5 (unequal-cases: counts 2 red parts out of 5, though the parts differ); 5/7 (part-to-part: sets the red pieces against the 7 others).
   Given: `{"ask": "chance", "of": {"text": "red"}, "by": "colour"}` (spinner), no givens; text options.
3. **Difficulty 3, `chance-in-steps`.** "Each of the three spinners has equal parts. Ravi spins each arrow once. He wins if at least one arrow stops on green. What is the chance that he wins?"
   Picture: spinner — three spinners of two, four and five equal parts, one part green in each, the others white. Solution picture: branches — growing down from "S", three steps, a green and a white ball under each fork, only the white one followed, with 1/2, 3/4 and 4/5 on its lines and 1/2, 1/4 and 1/5 on the others.
   Answer: 7/10 (no green at all: 1/2 × 3/4 × 4/5 = 3/10; 1 − 3/10). Options: 3/11, 3/10, 1/2, 7/10, 19/20.
   Trap: 3/11 (unequal-cases: counts 3 green parts out of all 11); 3/10 (stopped-early: gives the chance that no arrow stops on green); 1/2 (missed-case: looks only at the first spinner); 19/20 (chance-added: adds 1/2, 1/4 and 1/5, and counts twice when two arrows stop on green).
   Given: `{"ask": "chance-steps", "of": {"text": "green"}, "by": "colour", "come": "some"}` (spinner), no givens; text options.
4. **Difficulty 4, `chance-by-area`.** "A picnic cloth has a pattern of large squares, each with sides of 8 cm. A round button, 2 cm across, falls on the cloth. Its middle can land at any place equally well. What is the chance that the whole button lies inside one square and touches no line?"
   No picture. Hidden scene: shade — frame `{"square": 8}`, points E (1, 1), F (7, 1), G (7, 7) and H (1, 7), one green region with these four corners. Solution picture: the same.
   Answer: 9/16 (the middle must keep at least 1 cm from each of the four sides, so it lies in a square of 8 − 2 = 6 cm; 36/64). Options: 7/16, 9/16, 3/4, 7/9, 49/64.
   Trap: 7/16 (stopped-early: gives the chance that the button touches a line); 3/4 (one-side-share: compares 6 cm with 8 cm, in one direction only); 7/9 (part-to-part: sets the rim against the inner square); 49/64 (missed-case: keeps the button away from two sides and forgets the other two).
   Given: `{"ask": "fraction"}` (shade), no givens; text options.
5. **Difficulty 5, `share-for-best-chance`.** "Lena puts all the balls from the jar into three boxes. No box may stay empty. Then Max chooses one of the boxes by chance, each equally well. Without looking he takes one ball out of it. Lena wants the ball to be red. What is the largest chance of a red ball that she can give him?"
   Picture: spinner — one jar with 8 red and 8 blue balls. Solution picture: groups — three boxes, one red ball in each of two, 6 red and 8 blue balls in the third.
   Answer: 17/21 (one red ball alone makes a box sure, so two boxes get one each; the third holds 6 red and 8 blue, 3/7; a third of 1 + 1 + 3/7 = 17/7). Options: 3/7, 1/2, 2/3, 7/9, 17/21.
   Trap: 3/7 (stopped-early: gives the chance in the last box); 1/2 (unequal-cases: counts 8 red balls out of 16, as if each ball came equally often); 2/3 (first-found-not-best: shares the red balls between two boxes and puts all the blue ones into the third); 7/9 (first-found-not-best: puts one red ball into the first box and three into the second).
   Given: `{"ask": "best-split", "of": {"thing": {"ball": "red"}}, "want": "chance"}` (spinner), givens `{"boxes": 3}`; text options.

## Mistakes
- unequal-cases: counts sums, parts or balls as if each came equally often, though they do not.
- missed-case: counts a pair in one order only, or forgets a part, a way or a side.
- part-to-part: sets the lucky cases against the others, not against all.
- chance-added: adds the chances of steps that must both come, or of things that can come together.
- not-one-fewer: forgets that a ball is missing after it was taken out.
- stopped-early: gives the chance that it does not happen, or that of one box or one way alone.
- one-side-share: compares lengths where areas have to be compared.
- first-found-not-best: takes a sharing that is good, and does not ask whether another is better.

## Ways
- equal-cases: cuts all that can happen into cases or shares that come equally often, and sets the lucky ones against them all. The topic's own way.
- make-a-table: writes what the first thing shows down the side and the second along the top. Good for two dice.
- grow-a-tree: draws a branch for each step with its chance on it, and multiplies along each way.
- take-off-the-bad: finds the chance that none of it happens, and takes it from 1. Good for "at least one".
- draw: draws the field and the part in which the middle may lie, also for two times.
- list-in-order: lists the pairs in a fixed order, so that none is lost.

## How to explain
First ask: what can happen? Write a few cases down. Does each of them come equally often? If not, cut the large ones into small equal pieces. Only then count the lucky ones, and set them against all, not against the rest. If one thing follows another, go along the way and take a part of the part. Is something missing now that was taken out before? For "at least once" think of "never". If something falls somewhere, watch only its middle. And if you may fill the boxes yourself, how few balls make a box sure?

## Pictures
- spinner: one to three spinners in a row, 2 to 12 parts each; parts of different width are all multiples of 30° or all of 45°, or have their degrees written. Or one jar of 2 to 24 balls of two or three colours; or a table of two dice with empty cells, which takes no more than six rows and columns. Three spinners in a row leave each some 70 px on a phone: no text in their parts then. Two spinners beside their table are too small there: take the spinners, or the table.
- branches: growing down, two or three steps, at most six ends, for pipes that fork. Every node shows something: a ball at the top, a number at a fork, a letter at a cup, the same one where two pipes lead to one cup. The chances never stand on the lines in a statement.
- shade: the field and its sides with their lengths; in a statement never the part where the middle may lie, so a shown scene has the target itself, as a patch on a cloth.
- grid, groups and a tree with chances stand in the solution alone: a box with one ball is drawn by groups, for a jar of the spinner kind holds two things at least. In a tree a ball says the colour; a word needs its Russian in the task's `texts`.
- Pictured are 18 to 21 of the 30: nearly all with spinners, dice or a jar. Told in words are numbers, rows of friends, a button, and friends who wait.
- Nothing is read off: the words of a picture name the parts and the balls, never a chance.

## Questions
- `chance-result` (spinner): the chance that two spinners, or the two dice of a table, give `result`: a sum, or what the table's `op` makes, a product with "×", or with "difference" the larger number less the smaller, 0 where they are equal; no givens; {text}, lowest terms, "1/4". Two dice, difference 2: 2/9; the same number on both, 0: 1/6.
- `chance` (spinner): the chance of the outcome `of` of one spinner or jar, `{"text": "red"}` with `by` "colour", `{"number": 2}` or `{"thing": {"ball": "red"}}`; or `of` a list of two to six different outcomes, each of them there, any of which will do; no givens; {text}. A spinner with parts of 180°, 60°, 60° and 60°, two of them blue: 1/3. With `degrees`, parts 1 to 5 of 24°, 48°, 72°, 96° and 120°, 2 or 4: 2/5; 6 with 180° and 1 to 5 with 36° each, 1, 3 or 5: 3/10. A story of weights with no picture has such a spinner as its hidden scene, `degrees` true: snails of 240°, 80° and 40°, the first: 2/3.
- `chance-steps` (spinner): several steps, one after another. It reads two or three spinners, each spun once; or one spinner with given `spins`, 2 to 6; or one jar with given `draws`, 2 to 6, nothing put back, or with `back` true each thing put back; or no scene and given `steps`, two to six texts "1/2", each the chance of the lucky outcome at one step. Members: `of`, with `by` for spinners, as in `chance`, left out with `steps` and with "same"; `come`, "all", "none", "some", at least one, "same", all steps show the same outcome, a number, just so many times, or "first" with `at`, a step or a list of steps: the first lucky step is this one, or one of these. {text}, worked exactly in fractions. Refused: a scene with a table, more draws than things, `at` without "first" or past the last step, "same" with `steps`.
  Example 3: 7/10, "all" 1/40. 3 red and 2 blue balls, 2 draws, "all" red: 3/10, with `back` 9/25. 4, 3 and 2 balls, 2 draws, "same": 5/18. 2 red and 4 blue, 5 draws, "first" at 3: 1/5, at 1, 3 and 5: 3/5.
- `chance-at` (branches): the chance to come to an end with the label `of`, when one starts at the root. At each fork every branch comes equally often, or as often as the label on its line says, "1/3"; then all the lines of that fork carry one, and they add up to 1. It reads every node and line; a label may stand at several ends, whose chances are added. No givens; {text}. Refused: a fork with one line, the label asked at a fork. A fork in two, the left one again in three, A, B and C, the right one in two, C and D: C 5/12.
- `best-split` (spinner): things of two sorts are shared among boxes, none empty, and one of the boxes is chosen, each equally well, then one thing from it. It reads one jar of two sorts, of which the member `of` is the lucky one, or no scene and no `of`, and the givens `lucky` and `others`, 1 to 12 each. Given `boxes`, 2 or 3; and if need be `least`, true for the smallest chance, and `each`, the fewest things in a box, 1 when left out. Member `want`: "chance", {text}; "fullest", how many things the fullest box then holds, {number}, not proved where two best sharings differ in it; or "others", how many others there are, 1 to 12, from the givens `lucky` and `chance`, "5/6", with no scene, {number}, not proved where several numbers give that chance. All sharings are tried.
  3 and 3: 7/10; 5 and 5, "fullest": 9; 5 and 4, `least`: 5/16; 6 and 6, `each` 3: 2/3; 9 lucky, `chance` "5/6": 4 others; example 5: 17/21.
- `how-many-numbers`, `how-many-orders` and `how-many-chosen` (enumerate) with the member `share`, `true`: the answer is the part that the ways counted are of all the ways without the givens `keep`, `rules`, or `sum` and `product`: {text}, lowest terms; refused where there is none of these. No scene. `from` 1, `to` 30, `match` "any", `keep` with `leaves` by 3 and by 5: 7/15; five `things`, two `next-to` each other: 2/5; `numbers` [1, 7], `size` 2, `sum` odd: 4/7; `places` 3, `different`: 18/25.
- `fraction` (shade): what part of the frame the coloured regions cover, {text}. It proves the area alone; which region is the right one is the writer's. A time is a length or a side: 20 minutes with 5 coloured, 1/4; a square of 60 with the band A, (15, 0), (60, 45), C, (45, 60), (0, 15): 7/16.
- What no solver proves and the words must tell: that each place, box or order comes equally well, that nothing is put back, that the boxes are chosen without regard to how full they are.

## Not allowed
- bets, stakes, lotteries, prizes of money; winning is a turn in a game or a guess that comes true;
- the words "probability", "random", "event", "independent"; say "by chance", "equally well", "the chance";
- a task of difficulty 1 or 2 that does not say what a chance is, or a harder one that does;
- two options that name the same part, 2/4 beside 1/2; a chance as a decimal; an option above 1;
- a round target whose rings would need the area of a circle; a statement that leaves open where the middle may land;
- "sure to get" and the unluckiest draw: sure-to-get; the number of ways alone: enumeration and count-in-groups; the size of a given part: area;
- what has come before changes what comes next, as "after three heads a tail is due", told as if it were true;
- illness, accidents, weather that does harm, or who gets a place and who does not, as the thing that chance decides.
