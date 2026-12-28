---
id: sure-to-get
title: Sure to get
prerequisites: [remainders]
kinds: [groups]
picture: 35
solver: pigeonhole
questions: [sure-in-one, things-for, boxes-for, count-from-sure, sure-k-of, sure-one-of-each, sure-set]
read_off: []
answer: number
limits: {colours: 4, "asks:boxes-for": {most: 0, until: 2}, "asks:count-from-sure": {most: 0, until: 2}, "asks:sure-set": {most: 0, until: 2}}
told:
  - {says: "evenly", until: 2}
---

## Idea
Many things go into a few boxes, and nobody tells how. Still something is sure: some box holds many. To see how many, take
the unluckiest sharing, the one that keeps every box as empty as can be: it is the even one. 17 balls in 5 boxes are 3 in
each and 2 left over, and the 2 must go somewhere too, so some box holds at least 4. When nothing is left over there is no
one more: 15 balls in 5 boxes make only 3 sure. The other way round: for 4 balls in one box, first put 3 into each of the 5
boxes, 15 balls that still fail, and then one more, 16. The olympiad step is to find the boxes, for the story does not call
them so: the 12 months of a birthday, the 7 days of a week, the 9 numbers from 0 to 8, the 6 ways to choose two fruits out
of four, the 5 remainders when a number is shared by 5.
Grade 3 took coloured balls from one jar and built the unluckiest handful. That is the start here, and only its harder half
comes back: the things that help are counted first, as the cards whose number can be shared by 6, or the statement tells how
many are sure and asks how many there are. The unluckiest handful and the even sharing are one thought: a colour is a box.
A bound on one number, sum or product belongs to largest-smallest, a number that leaves a given rest to remainders, and those
who have none of several things to attributes.

## The learner can
- say what the things are and what the boxes are, and count the boxes, an empty one and the number 0 among them;
- share the things out evenly and tell what is sure of the fullest box, with a rest and with none;
- find how many things make so many in one box sure: one fewer in every box, and one more;
- find for how many boxes so many in one box are still sure;
- count which cards or things help, take all the others first, and then as many of the helping ones as are wanted;
- go back from "so many are sure to be enough" to how many of a kind there are;
- show an unlucky sharing that proves the next number too large.

## Harder
- sure of some box: things and boxes drawn, up to 24 in 4 to 8 boxes (1) → birthdays in 12 months, 100 children or 370 (2) → a sharing
  with nothing left over, or boxes to be found first: a soup and a drink, two fruits out of four (3) → one child taken off
  first, counts from 0 on, with numbers for which both count: 37 children and 6 numbers, not 36 and 9 (4)
- how many things: two in one box of 7, 12 or 24 (1) → four or five in one box (2) → 366 days, three on one day (3) → numbers
  that leave the same remainder (3 and 4) → alike or all different (5)
- how many boxes: 40 things, 6 of them sure in one box, how many boxes at most (3) → told as buses, shelves or classes with the
  counts in the hundreds (4)
- cards with numbers: one that can be shared by 7 (2) → two of them (3) → one of each of two remainders (4)
- a wish of two parts with counts of tens, all in words (3 and 4)
- back from "sure": the smallest number that is sure to hold one red ball, and how many red ones there are (3) → two or three red ones sure (4)
- the 26 tasks, about: 8 what is sure of some box, 7 how many things, 3 how many boxes, 5 from one container, 3 back from "sure".
- numbers that come out well: 100 in 12 give 9, 370 in 12 give 31, 200 in 7 give 29, 48 in 12 give 4 with nothing over;
  three in one of 12 boxes need 25, two in one of 24 need 25, three on one of 366 days need 733; 30 things and 4 in one box, 9 boxes.
- stories: letters in letter boxes, birthdays, books on shelves, children in cable cars, teams of a school, coats on hooks, stamps
  from countries, answers of a quiz, birds on trees, pages with pictures, cards with numbers, apples of one tree in baskets.

## Examples
1. **Difficulty 1.** "Lea puts all these balls into the boxes, in any way she likes. However she does it, some box holds at least
   a certain number of balls. What is the largest number she can be sure of?"
   Picture: `groups` — a group with no holder of 17 blue balls, and five boxes with nothing in them. Solution picture: `groups`, the five
   boxes with 4, 4, 3, 3 and 3 blue balls.
   Answer: 4 (3 in each box are 15 balls; the 2 left over go somewhere too, and with 4, 4, 3, 3 and 3 no box holds more).
   Options: 2, 3, 4, 5, 17.
   Trap: 2 (stopped-early: gives the balls left over after the even sharing); 3 (rest-left-out: shares evenly and forgets the balls that are
   left over); 5 (number-from-text: gives the number of boxes); 17 (lucky-case: all the balls may lie in one box, but need not).
   Given: `{"ask": "sure-in-one"}` (pigeonhole), no givens, both numbers read from the scene; number options.
2. **Difficulty 2.** "The picture shows the letter boxes of a house. Each letter that comes goes into one of them. What is the smallest
   number of letters that makes it sure that some box gets at least 5?"
   Picture: `groups` — four boxes with nothing in them. Solution picture: `groups`, the four boxes with 4 white balls each, and a group "next" with one more.
   Answer: 17 (4 letters in each box are 16 with no box of five; one more makes five somewhere).
   Options: 5, 9, 16, 17, 20.
   Trap: 5 (lucky-case: the first five letters may go into one box, but need not); 9 (ignored-condition: makes sure of three in a box, not of
   five); 16 (stopped-early: the unluckiest sharing, and no more); 20 (off-by-one: puts five into each box, not one fewer).
   Given: `{"ask": "things-for"}` (pigeonhole), givens `{"together": 5}`, the boxes read from the scene; number options.
3. **Difficulty 3.** "The whole numbers from 1 to 50 stand on 50 cards, one on each. The cards lie face down. Nils needs two cards whose numbers can
   both be shared equally by 6. What is the smallest number of cards he must take to be sure?"
   No picture. Hidden scene: `groups`, one group with no holder of 8 red balls, the cards that help, and 42 white balls in `packs`. Solution picture:
   the same with the words "helps" and "does not help" in the text.
   Answer: 44 (6, 12, 18, 24, 30, 36, 42 and 48 help, 8 cards; the other 42 may come first, and then two that help).
   Options: 2, 42, 43, 44, 45.
   Trap: 2 (lucky-case: both cards come at once); 42 (stopped-early: all the cards that do not help, and no more); 43 (ignored-condition: sure of
   one such card, not of two); 45 (off-by-one: finds only seven numbers that help, and takes 43 others first).
   Given: `{"ask": "sure-k-of"}` (pigeonhole), givens `{"k": 2, "of": {"ball": "red"}}`; number options.
4. **Difficulty 4.** "The 38 children of a club meet to swap stickers. Ines brings 6 stickers, and every other child brings fewer. A child may also
   bring none. However many they bring, several children must have the same number of stickers. What is the largest number of such children
   we can be sure of?"
   No picture and no scene. Solution picture: `groups`, two of the six boxes, labelled 0 and 1, with 7 and 6 white balls; the words tell of
   the others.
   Answer: 7 (without Ines there are 37 children; they bring 0, 1, 2, 3, 4 or 5, six numbers; 6 children for each number are 36, and one is left
   over. With Ines among them, 38 children and seven numbers, only 6 seem sure).
   Options: 2, 6, 7, 8, 37.
   Trap: 2 (stopped-early: sees that two must be alike, and goes no further); 6 (rest-left-out: shares 37 by six and forgets the child left
   over); 8 (ignored-condition: forgets those who bring none, and shares by five numbers); 37 (lucky-case: all the others may bring the same
   number, but need not).
   Given: `{"ask": "sure-in-one"}` (pigeonhole), givens `{"things": 37, "boxes": 6}`; number options.
5. **Difficulty 5.** "Sami calls children from all over the town to a game. He needs a team of four. The four must all live in one street, or in
   four different streets. He does not know where the children live. What is the smallest number of children that is sure to be enough?"
   No picture and no scene. Solution picture: `groups`, three boxes, the streets, with 3 yellow balls each, and "next" with one more.
   Answer: 10 (without four different streets there are three at the most; without four of one street, 3 children live in each; 3 × 3 = 9 can
   fail, and the next child makes a team).
   Options: 4, 9, 10, 13, 17.
   Trap: 4 (lucky-case: the first four may fit, but need not); 9 (stopped-early: the unluckiest nine, and no more); 13 (ignored-condition: puts 3
   children into each of four streets, though four streets are a team already); 17 (off-by-one: lets four children live in each of four
   streets before the wish comes true).
   Given: `{"ask": "things-for"}` (pigeonhole), givens `{"boxes": 3, "together": 4}`; number options.

## Mistakes
- lucky-case: counts on luck: all the things come into one box, or the wished ones come out first.
- stopped-early: gives a step on the way: the even sharing that still fails, what is left over, or that only two are alike.
- off-by-one: puts as many into each box as are wanted, not one fewer, or adds one more where nothing is left over.
- rest-left-out: gives the even share alone, though the things left over go into some box too.
- ignored-condition: drops a part of the task: the second way the wish can come true, the empty box or the number 0, two wanted and not one.
- number-from-text: answers with a number the task gives, such as the number of boxes.

## Ways
- boxes-evenly: says what the boxes are, shares the things out as evenly as can be, and looks at what is left over. The goal of the topic.
- worst-case: lets everything that does not help come first, as long as the wish can fail, and then one more. Good for cards and for one container.
- draw: draws the boxes and puts a tick into each in turn. Good for a few boxes and for two wishes at once.
- try: takes the answer less one, and looks for a sharing that fails with it. Good for checking.
- act-it-out: shares counters out into cups, one into each in turn. Good for a first try.

## How to explain
Somebody shares the things out, and wants to spoil your wish. How will they do it? They put one thing into each box in turn, so that no box gets ahead.
Do the same on your sheet. Is something left over in the end? It must go somewhere, and there a box gets one more. Is nothing left over? Then there is no
one more, look twice. But first find the boxes, for the story hides them: what can be the same for two children? A month, a day, a number of
stickers? Count all of them, the empty box too. At the end check it: can you show a sharing in which no box holds more?

## Pictures
- `groups` shows the things in a group with no holder, or the empty boxes, baskets or jars, or both. At most 24 things loose in a group, and 6 groups
  in a scene; empty boxes 2 to 12, up to four on a line of a phone. The empty ones have a label each or none, of at most 8 characters, so "Mon" and not a long name.
- Loose things stand in centred rows, of four up to 10 things, of five up to 15, of six from 16 on, the last row shorter. Where there are as many boxes as rows,
  the short one counted or not, or as things in a row, the picture shows the even sharing: never 20 birds and 3 trees, or 17 balls and 6 boxes; 18 and 4, or 17 and 5, will do.
- The boxes are drawn empty: a thing in a box would show a sharing that the task does not tell. A holder with things stands only in a solution.
- One container with two to four colours, as a jar or a basket, at most 24 balls loose; it stands for a task of `sure-k-of`, `sure-one-of-each` or
  `sure-set`. Colour is on balls alone.
- About nine of the 26 tasks have a picture: seven with boxes, two with a container. Months, days, numbers and streets are told in words.
- A hidden scene of a container holds at most four kinds; a count of 10 to 99 stands in `packs`, with 99 things in all, and the kinds with fewer than ten
  are at most 24 together. Cards of the numbers 1 to 30 by four remainders do not fit, 1 to 24 do.
- The solution draws the even sharing, box by box, and the one more as "next"; more than six boxes are told in words.
- Read-off: none. The picture's words count the balls and the boxes; the key is never one of these two counts.

## Questions
- `sure-in-one` (pigeonhole): the largest number of things that some box is sure to hold, however they are shared out; question
  `{"ask": "sure-in-one"}`; givens `{"things": 37, "boxes": 6}`, each a whole number from 2 to 10 000, or none with a scene, never a scene and a given together; answers {number},
  things shared by boxes, and one more where something is left over. With a scene, `groups`: one group with no holder, its things of one kind counted, and 2
  to 12 empty holders, all of one sort, counted; every group is read. Refused: no more things than
  boxes, for then nothing is sure. Examples: 17 and 5 give 4, 37 and 6 give 7, 36 and 9 give 4, 370 and 12 give 31.
- `things-for` (pigeonhole): the fewest things that make it sure that some box holds `together`; question
  `{"ask": "things-for"}`; givens `{"boxes": 12, "together": 3}`, boxes 2 to 10 000, together 2 to 100, or `together` alone with a scene of 2 to 12
  empty holders of one sort and nothing else, where `boxes` is refused; answers {number}, boxes × (together − 1) + 1; refused above 10 000. Examples: 12 and 3 give 25, 4 and 5 give 17,
  3 and 4 give 10, 366 and 3 give 733.
- `boxes-for` (pigeonhole): the most boxes among which `things` can be shared so that some box is still sure to hold `together`;
  question `{"ask": "boxes-for"}`; givens `{"things": 40, "together": 6}`, things 3 to 10 000, together 2 to 100; no scene; answers {number}: things less 1,
  shared by together less 1, the rest left out. Refused where the answer is below 2. Examples: 40 and 6 give 7, 30 and 4 give 9.
- `count-from-sure` (pigeonhole): how many things of the named kind the container holds, when `take` is the smallest number that is sure to hold `k` of
  that kind; question `{"ask": "count-from-sure"}`; givens `{"things": 30, "take": 12, "k": 1}`, things 2 to 10 000, take from k to things, k 1 to 24; no
  scene; answers {number}: things − take + k, for take − k things are of the other kinds. Refused: a `take` below k or above `things`. Example: 30, 12
  and 1 give 19: 11 are not red.
- Empty boxes (kind `groups`): a holder of `box`, `jar`, `basket`, `tree` or `plate` with nothing in it, `"items": []`: 2 to 12 such
  holders of one sort in a scene, with no `rows`, and beside them one group of things at the most, before the first or after the last; the words say "5 empty boxes", in English and in Russian. A group with no
  holder still holds something, and a scene with no empty holder keeps to 6 groups. Only `sure-in-one` and `things-for` read empty holders.
- `sure-k-of` (pigeonhole): the fewest things from one container that make `k` alike sure, or `k` of the thing `of`; givens
  `{"k": 2, "of": {"ball": "red"}}`, k 1 to 24, `of` left out for any kind; reads every item of the one group; answers {number}. Four kinds of ten
  or more and k 5 give 17.
- `sure-one-of-each` (pigeonhole): the fewest that make one of each thing of `of`, 1 to 4 things, sure; givens `{"of": [{"ball": "red"}, {"ball": "blue"}]}`; reads
  every item; answers {number}. Used for cards of two remainders, not for a jar of colours.
- `sure-set` (pigeonhole): the fewest that make every wanted count sure at once; givens `{"want": [{"thing": {"ball": "red"}, "count": 2}, {"thing": {"ball": "blue"},
  "count": 3}]}`; reads every item; answers {number}.
- The solver proves the sharing, not the boxes: that there are six numbers from 0 to 5, eight cards that help, six ways to choose two fruits, or three streets where a
  fourth would grant the wish, the solution says. The
  scene of a container cannot be empty of the kind asked, and the words tell that nobody looks.

## Not allowed
- a jar of colours with "two alike", "one of each" or gloves, left and right: grade 3 asks those; a container comes back only with
  numbers on cards, counts of tens, or a wish that has to be worked out first;
- the word pigeonhole, a formula, "on average"; how likely a thing is;
- "exactly" for the box: some box holds at least so many, and the statement says "at least", "sure" and "however";
- `boxes-for`, `count-from-sure` and `sure-set` before difficulty 3, more than four kinds in a container;
- boxes the child cannot count without knowing more: letters of an alphabet, countries, hairs; a year has 366 days only where the statement says so;
- a sharing where every box must differ, or the least that the largest can be: largest-smallest's; those who can do both: attributes';
- a real year or date; children compared by marks, mistakes, size or money: they bring, find, collect or choose;
- things taken in the dark that frightens, prizes and bets.
