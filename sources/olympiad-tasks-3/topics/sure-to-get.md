---
id: sure-to-get
title: Sure to get
prerequisites: [attributes, compare-groups]
kinds: [groups]
picture: 40
solver: pigeonhole
questions: [sure-k-of, sure-one-of-each, sure-set, sure-pair, sure-kinds]
read_off: []
answer: number
limits: {colours: 4, of-a-kind: 12, things-in-all: 60, "asks:sure-set": {most: 0, until: 2}, "asks:sure-pair": {most: 0, until: 2}}
---

## Idea
Things are taken from a box without looking. How many are enough to be sure, whatever comes? The child builds the
unluckiest handful: as many things as can be taken while the wish has still not come true. One more thing
must then help. With 3 red and 5 blue balls, the unluckiest handful without both colours is all 5 blue, so 6 are enough; the 3
red would be a luckier way. The olympiad step of this grade is to find which handful is the unluckiest when there are
several to compare. A wish of two parts, "2 red and 3 blue", can fail in two ways: the red run short, or the blue do; the
child works out both handfuls and keeps the larger. A colour can also run out: for four alike, a colour with only 2 gives 2
to the handful, not 3. And a pair of gloves needs a left and a right one: the unluckiest handful holds left gloves alone.
One wish that fails in one way, in small piles of two or three colours, is the first step here, no more. How many
different handfuls there are belongs to the topic of ways, and nothing here asks how likely a thing is.

## The learner can
- tell "it may happen" from "it is sure whatever comes";
- say the wish the other way round: which handfuls do not have it yet, and which of them is the largest;
- for so many alike, take from each colour one fewer than wanted, or the whole colour where it has fewer;
- for one of each colour named, leave out each of them in turn and compare the handfuls;
- for things of different colours, take the whole of the largest piles first;
- for a wish of two parts, find the unluckiest handful of each part and keep the larger;
- for gloves, take only one hand of each colour first;
- add the one thing more that must help, and check with it: could I still be unlucky?

## Harder
- three alike: three colours (1) → four colours (2) → four alike where one colour runs out (3) → five alike, two colours run out (4)
- a colour asked: two of it among four colours (1) → three of it, told in words (2)
- one of each: three colours (2) → two of the four colours named (2 and 3) → counts of tens told in words (3)
- different colours, any: two of three colours (2) → three of four colours (3)
- gloves of one colour, left and right (2) → of two colours (3 and 4) → a pair of the colour asked, with others in the way (4)
- a wish of two parts: one of the first colour and two of the second (3) → two and three, with a third colour in the way (4 and 5) → three parts (5)
- the jar drawn → every colour and count told in words
- balls → buttons, beads, pencils, socks, counters with letters, gloves
- a pool: 1 alike, 1 colour asked (1); 1 alike, 1 one of each, 1 different colours, 1 gloves of one colour, 1 colour asked (2); 1 alike, 1 one of each, 1 different colours, 1 gloves, 1 of two parts (3); 1 alike, 1 gloves, 1 of two parts (4); 1 of two or three parts (5)

## Examples
1. **Difficulty 1.** "Tariq is learning to juggle with three balls of one colour. Any colour will do. He takes balls from the jar without looking. What is the smallest number that is sure to be enough?"
   Picture: `groups` — a jar with 5 red, 4 blue and 6 yellow balls. Solution picture: `groups`, a group with no
   holder, "unlucky", with 2 red, 2 blue and 2 yellow balls, and a group "next" with 1 red ball.
   Answer: 7 (2 of each colour are 6 balls with no three alike; the 7th makes three).
   Options: 3, 4, 6, 7, 8.
   Trap: 3 (lucky-case: the first three may be alike, but need not); 4 (wrong-worst: one of each colour and one
   more makes only two alike sure); 6 (stopped-early: the unluckiest handful, and no more); 8 (off-by-one: added
   two to the unluckiest handful).
   Given: solver `pigeonhole`, `{"ask": "sure-k-of"}`, givens `{"k": 3}`; number options.
2. **Difficulty 2.** "Rosa sews a puppet with a red button and a blue button for its eyes. Her tin holds 8 red, 6 blue, 5 green and 4 yellow buttons. She takes buttons without looking. How many must she take to be sure of both?"
   No picture. Hidden scene: `groups`, a box with 8 red, 6 blue, 5 green and 4 yellow balls. Solution picture:
   "unlucky" with 8 red, 5 green and 4 yellow balls, "next" with 1 blue ball.
   Answer: 18 (8 + 5 + 4 = 17 buttons with no blue one, then a blue one; without a red one only 15 can come).
   Options: 2, 9, 16, 17, 18.
   Trap: 2 (lucky-case: a red one and a blue one at once); 9 (ignored-condition: 8 red and one more, as if no green
   and no yellow lay in the tin); 16 (wrong-worst: feared that the red would not come, 6 + 5 + 4 + 1); 17
   (stopped-early: all that can come with no blue one).
   Given: solver `pigeonhole`, `{"ask": "sure-one-of-each"}`, givens `{"of": [{"ball": "red"}, {"ball": "blue"}]}`; number
   options.
3. **Difficulty 3.** "Four friends start a game. Each needs a ball, and all four balls must have the same colour. Yuki takes balls from the basket without looking. How many must she take to be sure?"
   Picture: `groups` — a basket with 2 green, 3 white, 6 red and 5 blue balls. Solution picture: "unlucky" with 2 green,
   3 white, 3 red and 3 blue balls, "next" with 1 red ball.
   Answer: 12 (2 + 3 + 3 + 3 = 11 with no four alike, and one more).
   Options: 4, 5, 11, 12, 13.
   Trap: 4 (lucky-case: the first four may be alike); 5 (wrong-worst: one of each colour and one more); 11
   (stopped-early: the unluckiest handful alone); 13 (ignored-condition: took 3 of every colour, though the basket has
   only 2 green balls).
   Given: solver `pigeonhole`, `{"ask": "sure-k-of"}`, givens `{"k": 4}`; number options.
4. **Difficulty 4.** "The drama club keeps its gloves loose in one box: 4 black pairs and 6 brown pairs. Pavel takes gloves without looking. He needs a left and a right glove of one colour. What is the smallest number that is sure to be enough?"
   No picture. Hidden scene: `groups`, a box with 4 black balls "L", 4 black balls "R", 6 brown balls "L" and 6 brown balls "R",
   each a glove of that hand. Solution picture: "unlucky" with 4 black "L" and 6 brown "L" balls, "next" with 1 black "R" ball.
   Answer: 11 (4 black and 6 brown gloves can all be left ones; the next glove is a right one and has its pair).
   Options: 2, 3, 7, 10, 11.
   Trap: 2 (lucky-case: a pair at once); 3 (wrong-worst: a glove of each colour and one more, as if there were no left and
   right); 7 (ignored-condition: thought of the brown gloves alone, 6 + 1); 10 (stopped-early: all the left gloves, and no
   more).
   Given: solver `pigeonhole`, `{"ask": "sure-pair"}`, givens none; number options. It needs `sure-pair`; with one colour
   `sure-one-of-each` proves it today: 4 "L" and 4 "R" give 5.
5. **Difficulty 5.** "A bag holds 7 red, 5 blue and 4 green beads. Ada takes beads without looking. For a bracelet she needs 2 red beads and 3 blue beads. How many must she take to be sure?"
   No picture. Hidden scene: `groups`, a box with 7 red, 5 blue and 4 green balls. Solution picture: "unlucky" with 7 red, 4
   green and 2 blue balls, "next" with 1 blue ball.
   Answer: 14 (short of blue: 7 + 4 + 2 = 13; short of red: 5 + 4 + 1 = 10; the larger is 13, and one more).
   Options: 5, 11, 12, 13, 14.
   Trap: 5 (lucky-case: just the beads she needs come out); 11 (wrong-worst: feared only that the red would run
   short, 10 + 1); 12 (ignored-condition: sure of one blue bead, not of three, 7 + 4 + 1); 13 (stopped-early: the
   unluckiest handful, still a blue bead short).
   Given: solver `pigeonhole`, `{"ask": "sure-set"}`, givens `{"want": [{"thing": {"ball": "red"}, "count": 2}, {"thing": {"ball":
   "blue"}, "count": 3}]}`; number options. It needs `sure-set`.

## Mistakes
- lucky-case: counts a handful in which the wished things come at once.
- wrong-worst: builds an unlucky handful that is not the unluckiest: one of each colour, the smaller pile, or the part of the wish that fails sooner.
- stopped-early: gives the unluckiest handful and forgets the one thing more that must help.
- off-by-one: adds two things to the unluckiest handful, or takes one too few from each colour.
- ignored-condition: forgets a part of the task: the colours nobody asked for, a colour that runs out, that three are wanted and not one, that gloves are left and right.
- number-from-text: answers with a count the words or the picture give, such as the red balls, or with all the things in the box.

## Ways
- worst-case: lays out the unluckiest handful, colour by colour, as long as the wish has not come true, and then the one thing that must help. The goal.
- try: takes an option and asks whether so many could still be unlucky; if yes, it is too few. Good for checking the answer and the one below it.
- draw: writes the colours in a row with their counts and marks how many of each the unlucky handful takes. Good for a colour that runs out and for two handfuls to compare.
- act-it-out: puts counters in a bag and takes the unlucky ones out on purpose. Good for a first try and for gloves.

## How to explain
Pretend that you play against a naughty box. It gives you what helps you least, as long as it can. What does it give
first? Lay those things in a row. It must stop when nothing useless is left: look at each colour and ask whether it
has run out. If your wish has two parts, the box can spoil it in two ways. Lay out both rows and keep the longer one.
Then take one thing more: now the box has to help you. For gloves, the box gives you left gloves of every colour first. At the
end, check: with one thing fewer, could you still be unlucky?

## Pictures
- `groups` draws one container, a jar, a box or a basket, with two to four colours of balls, each colour in one item with
  its count, at most 12 of a colour and 24 in all. Colour is on balls alone, so socks, buttons, beads and pencils are told in
  words, and their hidden scene holds balls.
- Left and right are balls with the labels "L" and "R". A statement may show them as counters: "Two counters of one colour, an L and an R,
  make a pair". Gloves told in words have the same scene, hidden.
- The picture shows what is in the container, never a handful, never which thing comes first, and no sum.
- Counts of tens are told in words; the hidden scene is one group with no holder whose items of 10 or more are in `packs`,
  at most 60 things in all.
- "Lots of" stands in words alone, for every colour, and only where the answer does not depend on how many there are; the
  hidden scene holds enough of each.
- The solution draws the unluckiest handful as a group with no holder, "unlucky", and the thing that must help as "next"; where two
  handfuls are compared, both, "red short" and "blue short".
- About four tasks in ten have a picture. No question is read off it.

## Questions
- `sure-k-of` (pigeonhole): the fewest things that make it sure to hold `k` alike; question members none; givens `{"k": 4}`,
  1 to 24, and `of`, a thing of the container, when the colour is named; reads every item of the one group; answers `{number}`. A
  sure that cannot happen gives the text "never", which this grade does not ask.
- `sure-one-of-each` (pigeonhole): the fewest things for one of each colour, or of each thing of the givens `of`, 1 to 4 of
  them; question members none; reads as above; answers `{number}`.
- lacks question `sure-set` (pigeonhole): the fewest things that make it sure to hold every wanted count at once; question members
  none; givens `want`, a list of 1 to 4 entries `{"thing": …, "count": 1 to 24}`, each thing in the container and named once; reads
  every item of the one group; answers `{number}`: for each wanted thing the handful of all the other things and `count` − 1 of it, the
  largest of these handfuls, and 1; the text "never" where a thing has fewer than its `count`. Example 5: 7 red, 5
  blue, 4 green, 2 red and 3 blue wanted: 14.
- lacks question `sure-pair` (pigeonhole): the fewest things that make it sure to hold a left and a right one of one colour; question
  members none; givens none, or `of`, `{"ball": "black"}`, when the pair must be of that colour; reads every item of the one group, each a ball with the
  label "L" or "R", one or two colours, each colour with both labels; answers `{number}`: without `of`, for each colour the larger of its
  two counts, added, and 1; with `of`, all the things of the other colour, the larger count of this one, and 1. Refused: a thing that is no
  ball, another label or none, a colour with one label only. Example 4: 11; the same box with `of` black: 17.
- lacks question `sure-kinds` (pigeonhole): the fewest things that make it sure to hold things of `kinds` different colours, any of
  them; question members none; givens `{"kinds": 2}`, 2 to the number of items; reads every item of the one group; answers `{number}`: the
  `kinds` − 1 largest counts, added, and 1. A jar of 8 red, 3 blue and 2 green balls, 2 colours wanted: 9; 6, 5, 4 and 2 balls of
  four colours, 3 colours wanted: 12.

## Not allowed
- a "sure" that cannot happen, or an answer "never": every wish can come true;
- one wish with two colours of a few balls each, "a red one" or "two alike": the step of grade 1;
- `sure-set` and gloves of two colours before difficulty 3, more than four colours, gloves of more than two colours;
- more than one container, one colour in two items of a container, or things put back after a look;
- how likely a thing is, luck told in numbers, prizes, bets or a game for money;
- a statement that does not say "without looking", or "a pair" where it is not said what makes one: say "a left and a right glove of one colour" or "two of one colour";
- the word "exactly" for the handful: more things than the answer are sure too, so the question is how many he or she must take to be sure, or the smallest number that is sure to be enough;
- living things taken out without looking, or a dark place that frightens;
- how many different handfuls there are: that is counting ways.
