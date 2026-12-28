---
id: fractions
title: Parts, and a part of the rest
prerequisites: []
kinds: [bars, fraction, machine]
picture: 45
solver: [bars, fraction, machine]
questions: [value, whole-from-part, part-left, left-after, input, largest-share]
read_off: []
answer: both
limits: {"asks:input": {most: 0, until: 1}, "asks:part-left": {most: 0, until: 1}, "asks:left-after": {most: 0, from: 4}, "asks:largest-share": {most: 0, from: 4}}
---

## Idea
Every part has its own whole. Someone takes 1/3 of the beads and then 1/4 of what is left. The quarter is cut from
the 2/3 that stayed, so it is 1/6 of all the beads, and 1/2 of them stay. The olympiad step is to ask at each step
"a part of what?", and to go back from the last rest: if 18 beads stay, they are three of the four parts of the
rest, so the rest was 24; that is two of the three parts of all, so there were 36. Two parts of ONE whole are put
together in another way: 1/2 and 1/3 of one ribbon are 3 and 2 of its 6 small pieces, so 5/6 of it, and the last
sixth tells the whole. Nobody adds the numbers over and under the line: the ribbon is cut so that both parts fit.
A part and a count go together too: when 2/5 of a hall and 12 seats more make 1/2 of it, the 12 seats are the gap
between two marks on one bar, 1/10. "2/5 of the buns and 3 more" is undone the last thing first: the 3 come back,
and only then does one see that 3/5 are there. The topic leaves to grade 4 a single step, the whole from one named
part, the colouring of a figure and two weights of one jar. Grade 4 walks a chain back from what is left at the end; here it is also told by a
step in its middle, by a mark on the bar, or with no number of things at all. From grade 4's working-backwards it takes "half and
one more" undone, now with several parts at a step, and leaves there the drawn machines, the hidden box and the
gifts. Hundredths and a whole that changes are percents'; parts of two amounts, 3 : 5, are ratio-sharing's; a part
of a job done in an hour is work-rate's.

## The learner can
- read and write 3/4: the number under the line says how many equal parts, the number over it how many are taken;
- say of each part in a story what its whole is: all there was, or what was left just then;
- turn "1/3 went" into "2/3 stayed", and find one part from what stayed;
- go back over two or three steps to the start, and walk forwards again to check;
- cut one bar so that two different parts both end on a cut, and count what is left, or what they share;
- see a number of things as the gap between two marks of one bar;
- undo "a part and some more" in the right order;
- say what part of the whole stays, with no number of things told.

## Harder
- two parts of one whole and a rest, drawn: halves and quarters (1) → names that fit one cut, 1/3 and 2/9 (2) →
  one from each end, a piece between them (2, 3) → the two run over each other, and the piece they share is told (3) → the same, one of the two a chain of two steps (4, 5)
- a chain drawn as two bars, "all" and "rest" (1, 2) → told in words, the last step's count known (2, 3) → three steps, one of them
  "of all", or the count of the middle one known (4)
- what part stays: two steps (2) → three steps, or the part the last one takes (3, 4)
- what is left of a number: a field of squares, two steps (1) → names over ten, three steps (3)
- a part of one whole that grows by a count (3) → a chain, then so far past the middle, or short of it (5)
- a part and some more, or some fewer: one step of several parts (2) → two such steps (3, 4)
- the largest of five parts that each lack one piece, 5/6, 7/8, 11/12 (3)
- all 26, about: `value` 11, `whole-from-part` 5, `input` 4, `part-left` 3, `left-after` 2, `largest-share` 1.
  Drawn: nine or ten of `value` and both of `left-after`. In the pool 8, 4, 4, 2, 2 and 1 of these: no reference task asks `input`, `left-after` or
  `largest-share`, and the four of `input` (2 to 4) differ in their boxes, not in their numbers alone.
- stories, each used once: a climbing course, a ball of wool, a bicycle shed, buns, a hedge, a long letter, a kite string, a
  shelf of jars, a train losing passengers at each stop, a quilt, a bag of flower bulbs, a mural painted from both ends,
  a puzzle, a row of seedlings, a day's hike with a rest, a roll of tape, shells, a parade, a rain barrel, a tower
  of bricks, a sack of potatoes, a box of badges, a lawn to mow, a choir.
- numbers that come out whole: start from the whole and choose it as a multiple of every name in the story.

## Examples
1. **Difficulty 1.** "The bar is a whole climbing course in a wood. The blue part is ladders, the yellow part is nets,
   and the green part is ropes. How many metres long is the whole course?"
   Picture: `bars`, unit m — one bar of three parts: "1/2" blue, "1/4" yellow, 18 green; a brace below the whole
   bar with "?"; facts 36, 18, 18. Solution: the bar with 18 on each quarter.
   Answer: 72 (1/2 is 2/4, so ladders and nets are 3/4 and the ropes are 1/4; 4 × 18 = 72). Options: 24, 27, 36, 54, 72.
   Trap: 24 (went-for-stayed: takes the ropes for the 3/4); 27 (names-added: 1/2 and 1/4 as 2/6, so 18 is 4/6); 36
   (skipped-a-step: leaves out the nets, so 18 is a half); 54 (stopped-early: gives ladders and nets).
   Given: `{"ask": "value"}`, no givens; number options.
2. **Difficulty 2.** "Bea knits. She uses 1/5 of a ball of wool for a hat. Then she uses 1/4 of what is left for a
   scarf. What part of the whole ball is left now?"
   No picture. Hidden scene: `fraction` — one uncut bar. Solution: `bars`, a bar "Ball" of five equal parts, one for the hat, one for the scarf.
   Answer: 3/5 (4/5 stay after the hat; a quarter of these four fifths is one fifth; three fifths stay). Options: 2/5, 11/20, 3/5, 7/9, 4/5.
   Trap: 2/5 (went-for-stayed: gives what the hat and the scarf took); 11/20 (rest-taken-as-whole: takes 1/4 of the whole ball, 9/20
   in all); 7/9 (names-added: 1/5 and 1/4 as 2/9); 4/5 (stopped-early: gives what stays after the hat).
   Given: solver `fraction`, `{"ask": "part-left"}`, givens
   `{"takes": [{"share": {"parts": 1, "of": 5}}, {"share": "1/4"}]}`; text options.
3. **Difficulty 3.** "The bar shows all the places in a bicycle shed. At first only the blue part was full. Then more
   bicycles came and filled the green part. How many places does the shed have?"
   Picture: `bars` — one bar of three parts: "2/5" blue, 12 green, a white part with no label; a brace above the first
   two with "1/2", a brace below the whole bar with "?"; facts 48, 12, 60. Solution: the bar cut into ten parts.
   Answer: 120 (cut the bar into 10 equal parts: 4 are blue, blue and green are 5, so 12 places are one part;
   10 × 12 = 120). Options: 24, 36, 48, 60, 120.
   Trap: 24 (skipped-a-step: leaves out the blue part, so 12 is a half); 36 (names-added: takes 2/5 from 1/2 as 1/3);
   48 (stopped-early: gives the blue places); 60 (stopped-early: gives all the places that are full).
   Given: solver `bars`, `{"ask": "value"}`, no givens; number options.
4. **Difficulty 4.** "Suri bakes buns for a fair. In the morning she sells 2/5 of the buns, and then 3 more. In the
   afternoon she sells 3/4 of the buns that are left, and then 3 more. Now 6 buns are left. How many did she bake?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", boxes "÷5", "×3", "-3", "÷4", "-3", 6 comes out.
   Solution: the chain with 65, 13, 39, 36, 9 and 6.
   Answer: 65 (6 + 3 = 9 is 1/4, so 36 at midday; 36 + 3 = 39 is 3/5, 39 ÷ 3 = 13, 5 × 13 = 65). Options: 25, 36, 40, 48, 65.
   Trap: 25 (went-for-stayed: takes 9 for 3/4, so 12 at midday, 12 + 3 = 15 for 3/5); 36 (stopped-early: gives the
   buns at midday); 40 (skipped-a-step: leaves out "3 more" both times); 48 (half-and-more-swapped: gives the 3
   back last each time, 24 + 3 = 27, then 45 + 3).
   Given: solver `machine`, `{"ask": "input"}`, no givens; number options.
5. **Difficulty 5.** "A gardener trims a hedge from one end to the other. On Monday he trims 2/5 of it. On Tuesday he
   trims 1/3 of what is left. Now he is 14 metres past the middle. How many metres long is the hedge?"
   No picture. Hidden scene: `bars`, unit m — three bars. "Hedge": "2/5", "1/3" with `of` "Rest", and a part with no label.
   "Rest": one part with no label, offset 56. "Half": "1/2" with `of` "Hedge", then 14. Lines join the end of Hedge's
   first part and the start of Rest, both their ends, and the end of Hedge's second part and the end of Half; a brace
   over Hedge with "?"; facts 56, 28, 56; 84; 70, 14. The solution draws it.
   Answer: 140 (after Monday 3/5 stay, and a third of them is 1/5; 3/5 are trimmed; the middle is 5 of 10 parts, he
   is at 6, so one part is 14 metres, 10 × 14 = 140). Options: 21, 28, 60, 84, 140.
   Trap: 21 (names-added: takes 1/2 from 3/5 as 2/3); 28 (skipped-a-step: leaves out both days and doubles the 14);
   60 (rest-taken-as-whole: 2/5 and 1/3 of the whole hedge are 11/15, past the middle by 7/30); 84 (stopped-early:
   gives what is trimmed).
   Given: solver `bars`, `{"ask": "value"}`, no givens; number options.

## Mistakes
- rest-taken-as-whole: takes the second part of all there was, not of what was left; or, going back, takes the part of
  the rest that is known.
- names-added: adds, or takes away, the numbers over the line and the numbers under it: 1/2 and 1/4 as 2/6.
- half-and-more-swapped: undoes "a part and 3 more" in the wrong order: finds the whole first and gives the 3 back then.
- went-for-stayed: takes the part that went for the part that stayed, or the other way round.
- skipped-a-step: leaves out one of the parts, one of the days, or the "and 3 more".
- not-undone: goes on with the story from its end, and takes the parts away once more where they must come back.
- stopped-early: gives a number or a part from the middle of the way: what was there before the last step.
- bigger-name-bigger-part: takes 1/12 for more than 1/6, as 12 is more than 6, and so the wrong part for the largest.

## Ways
- draw-bars: draws the whole as a bar and marks the first part; draws the rest again as a bar of its own and marks the
  next part on that. The goal of the topic.
- work-backwards: starts from what is left at the end, asks what part of the last rest it is, and goes up step by step.
- one-first: finds one equal part by sharing, then as many as are asked by multiplying.
- draw: cuts one bar into small pieces that serve both parts, and counts the pieces.
- try: takes a handy whole that every name goes into, walks through the story with it, and compares the end.

## How to explain
Before you count anything, ask of every part: a part of what? Draw all there was as one long bar. Mark the first part and
cover it with your hand. What you still see is a new whole. Draw it again below as a bar of its own, and take the next part
from that one. If the story tells only the end, begin with the shortest bar. How many equal parts of it do you hold? Find
one of them, build up that bar, and climb to the bar above. When two parts are cut from the same bar, look for small pieces
that both can be built from, and count those pieces. At the end, walk through the story forwards with your number.

## Pictures
- `bars` carries the drawn tasks. A label "2/5" on a part or a brace is a share of the bar it stands on; with `of` it is a
  share of the bar it names, and the picture writes "1/3 of Rest". One bar has two to four parts, the shares and the one
  number told, and a brace with "?". A chain is two bars, "All" and "Rest", the second moved right by its `offset`, with two
  lines that join the ends; so drawn, it shows of what the second part is, and stands in the statement to difficulty 3. Three
  bars at most, a name of at most 8 characters, a part wide enough for its label: no less than a tenth of the bar.
- The bar is drawn to scale, but never cut into the small pieces that both parts need: that is the step, and the solution's.
- `fraction`: a grid of one colour for `left-after`, at most 48 squares, which the child counts; else one uncut figure, hidden,
  for it would only be an ornament. Two tasks over the same uncut white bar count as one scene, so each has a shape, a colour or a label of at most
  3 characters of its own; the white bar and the brown rectangle "Box" are taken. Five figures are hidden too: bars of one length would show the largest part to the eye.
- `machine` is always a hidden scene, at most six boxes: to turn the story into boxes is the key step. Several parts that
  stay are two boxes, 3/5 as "÷5" and "×3"; a hyphen writes "-3".
- The words of a picture name every share and number told, never the whole, the small part, or a rest worked out.
- A bar holds at most 20 equal units: where the whole has more small pieces, the solution cuts only the shorter bars into them.
- The solution's picture is the bar cut into equal pieces, or the bars of the chain, or the machine filled in. Nothing is read off.

## Questions
- `value` (bars): the number the one "?" stands for; no members, no givens; reads every part, share, brace and line; answers
  {number}. No proof where they leave "?" open. Scenes it proves: examples 1, 3 and 5; "2/5", 12 and "1/3" on one bar, 45 in all; bars
  "All" with "1/3" and "Rest" with "1/4" and 18, 36 in all; a bar "book" of one part "?", a bar "2/3" of book and a bar of 20
  and a rest whose brace is "1/2" of book, in line with the ends of both, 120. That last is the way for two parts that run
  over each other. Shares must agree with the facts, and a share written of the wrong whole is refused.
- `whole-from-part` (fraction): how many there were at first; no members; givens `takes`, one to three steps
  `{"share": …, "of": "whole" | "rest"}`, `of` left out meaning the rest, and one of `left`, what stays at the end, and
  `taken`, `{"step": 2, "count": 40}`, what one step takes. A share is "1/2", "1/3", "1/4" or `{"parts": 2, "of": 9}`, its two numbers with no common
  divisor, the name to 100. Reads the one figure, uncut; answers {number}. Refused: a whole over 10 000, a step that is no whole number or leaves nothing. 1/4 went, then 2/3 of
  the rest, which was 40: 80. 1/3 and 2/9, both of the whole, and 12 left: 27.
  "2/3 of those who play" is told as 1/3 of the rest taken away.
- `left-after` (fraction): how many are left, or with the member `taken`, the number of a step, how many it takes; givens
  `takes` and, where the figure is uncut, `whole`, 2 to 10 000; reads the figure; answers {number}. A grid of 40, 3/8, then 2/5 of the rest: 15.
  A whole of 120, 5/12, then 3/7 and 3/8 of each rest: 25.
- `part-left` (fraction): what part of the whole is left after all the steps, or, with the member `taken`, the number of a step
  from 1, what part of the whole that step takes. Givens `takes` alone, one to three steps as above; no `whole`, `left` or count. Reads the
  one figure, uncut and of one colour; answers {text}, "3/5", in lowest terms. Refused: a step that takes all that is left or more, a cut
  figure, a `taken` beyond the last step, and two options that name one part. 1/5, then 3/4 of the rest: "1/5"; with `"taken": 2`: "3/5".
- `input` (machine): the number that went in; no members, no givens; reads every box and the number that came out; answers {number}. No proof where a "÷" meets a number it does
  not share. "1/3 and 4 more, then 1/4 of the rest and 6 more", 30 left: boxes "÷3", "×2", "-4", "÷4", "×3", "-6", 78.
- `largest-share` (fraction): the label of the figure whose coloured part is the most, of figures of one shape and size; member
  `color`; no givens; answers {text}. Bars A to E with 5 of 6, 7 of 8, 3 of 4, 11 of 12 and 9 of 10 parts blue give "D". The options are the
  names in the story, each a label of at most 3 letters.
- What no solver proves and the words must tell: that a part is "of what is left" or "of all", and that the "3 more" come after the part.

## Not allowed
- adding or comparing unlike names by a rule or with "common denominator": the statement never hints at the small pieces;
- one step alone, or the whole from one named part: grade 4's; a drawn machine for a story told in words;
- a step that gives no whole number of things, a whole above 10 000, or a name above 20;
- a part with a whole number before it, 1 1/2; two options that name one part, 2/4 beside 1/2;
- "a third" and "1/3" in one task; a part of which one cannot tell the whole: say "of what is left" or "of all the buns";
- more than three steps, or a step of "a part and some more" at difficulty 1; more than two such steps in a story;
- `input` or `part-left` at difficulty 1, `left-after` or `largest-share` from difficulty 4;
- percents, a ratio, a whole to which things are added; a jar weighed twice; the hint "start from the end";
- a cake somebody gets less of, money that runs out, a bun cut in two by the numbers.
