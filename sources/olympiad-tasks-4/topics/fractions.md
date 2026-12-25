---
id: fractions
title: Parts of a whole
prerequisites: [equal-groups]
kinds: [fraction, bars]
picture: 65
solver: [fraction, bars]
questions: [value, parts-to-colour, left-after, whole-from-part, largest-share, which-figure-share]
read_off: []
answer: both
limits: {"asks:which-figure-share": {most: 0, from: 4}, "asks:parts-to-colour": {most: 0, from: 4}, "asks:whole-from-part": {most: 0, until: 1}, "asks:largest-share": {most: 0, until: 1}}
---

## Idea
A part has two numbers in its name: "three eighths" is one of eight equal parts, taken three times. So an
amount is found in two moves: three eighths of 48 is 48 ÷ 8 = 6, then 3 × 6 = 18. Going back has two moves
as well. When five sixths of a ribbon are 45 cm, the 45 cm are FIVE equal parts, so one part is
45 ÷ 5 = 9 cm, and the whole is 6 × 9 = 54 cm. The olympiad step is to ask first how many equal parts the
known number is, to find one part, and only then the whole. A second part may be taken of what is left:
after a third of 48 is gone, 32 are left, and three eighths of them are 12, not 18. Two parts of one whole
are compared by cutting the whole so that both fit: three quarters are nine of twelve small parts, two
thirds are eight, so the difference is one small part. The whole counts too: three quarters are more than
three fifths, but three fifths of 35 are 21 and three quarters of 24 are 18. Grade 3 has one half, one third
and one quarter, each alone, and the whole from one of them; several parts, and any name from a half to a
tenth, are the new step. "Half and one more", or a chain with + and − undone, is working-backwards'; one
amount told by another, "3 times as many", is compare-groups'; shares told in parts, "3 parts to 5", are
ratio-sharing's.

## The learner can
- say what both numbers in the name of a part mean, from a half to a tenth;
- find several parts of an amount: first one part, then as many as are asked;
- see three quarters in six of eight equal parts, or two fifths in four of ten;
- find the whole when several of its parts are known, or when what is left is known;
- name what is left as parts: when two fifths are gone, three fifths stay;
- take the next part of what is left, not of the whole;
- tell which of two parts of one whole is larger, and say that of two wholes the amounts decide;
- cut one whole so that two different parts both fit, and count the difference in small parts.

## Harder
- several parts known, the whole asked, the bar drawn (1, 2) → the rest known, not the part named (2, 3) →
  the same with no picture (3) → with a change of units, a part of an hour or of a kilometre (3)
- colour a figure: two thirds or three quarters of it (1) → three eighths, some coloured already (2) → a
  part whose name is not the number of rows or columns (3)
- which figure is two fifths blue: equal parts scattered (2) → parts cut unequally beside equal ones (3)
- one step of several parts, what is left (1, 2) → a second part of what is left (3) → who took how many at
  the second step (3) → both steps of several parts (3, 4) → three steps (4)
- the whole from what is left: one step of several parts (2) → two steps (3, 4) → three (5)
- the most of five amounts, one part of each (2) → several parts of each (3)
- two parts of one whole, their difference known (4) → a full jar and the same jar partly full (5)
- all 26, about: `value` 7, `left-after` 7, `whole-from-part` 5, `parts-to-colour` 3, `largest-share` 2,
  `which-figure-share` 2. Drawn: five of `value`, five or six of `left-after`, two of `whole-from-part`, all
  of `parts-to-colour` and `which-figure-share`.
- stories, each used once: a paved path, a fence to paint, a bed of lettuces, a sheet of stamps, a book in
  three days, a jar of honey, a tank for the garden, a long walk, a ribbon, a mosaic, a shelf of books, a
  field that a tractor ploughs, an hour of practice, a tray of buns, beads for a costume, a hall with seats.

## Examples
1. **Difficulty 1.** "Two fifths of a garden path are paved. The picture shows how long the paved part is.
   How long is the whole path, in metres?"
   Picture: `bars` — one bar of a grey part of 2 units and a white part of 3 units, a brace above the grey
   part with 14, a brace below the whole bar with "?", unit m, facts 14 and 21. Solution: the bar with 7 on
   every unit.
   Answer: 35 (14 m are two of the five parts: 14 ÷ 2 = 7, 5 × 7 = 35). Options: 7, 21, 28, 35, 70.
   Trap: 7 (stopped-early: gives one fifth); 21 (answered-other-question: gives the part not paved yet); 28
   (wrong-operation: doubles 14, as if a half were paved); 70 (one-part-for-several: takes 14 for one fifth,
   5 × 14).
   Given: `{"ask": "value"}`, no givens; number options.
2. **Difficulty 2.** "Olu paints a board of equal squares. Three eighths of all the squares must be blue.
   How many more squares does he have to paint blue?"
   Picture: `fraction` — one rectangle, a `grid` of 4 rows of 8 equal parts, all white but five blue ones,
   scattered. Solution: twelve blue parts.
   Answer: 7 (4 × 8 = 32, 32 ÷ 8 = 4, 3 × 4 = 12, 12 − 5 = 7). Options: 4, 5, 7, 12, 20.
   Trap: 4 (stopped-early: gives one eighth of the board); 12 (stopped-early: gives all the blue squares,
   those painted already too); 5 (answered-other-question: gives the squares that are blue now); 20
   (answered-other-question: gives the squares that stay white at the end).
   Given: `{"ask": "parts-to-colour", "share": {"parts": 3, "of": 8}, "color": "blue"}`, no givens; number
   options.
3. **Difficulty 3.** "One lettuce grows in each square of this garden bed. On Monday Tala picks a third of
   all the lettuces. On Tuesday she picks three eighths of the lettuces that are left. How many lettuces are
   left after Tuesday?"
   Picture: `fraction` — one rectangle, a `grid` of 6 rows of 8 equal parts, all green. Solution: 16 parts
   brown for Monday, 12 yellow for Tuesday, 20 green.
   Answer: 20 (48 ÷ 3 = 16, 48 − 16 = 32; 32 ÷ 8 = 4, 3 × 4 = 12, 32 − 12 = 20). Options: 12, 14, 20, 28, 32.
   Trap: 14 (rest-taken-as-whole: takes three eighths of all 48, which is 18); 28 (stopped-early:
   stops at one eighth on Tuesday and takes only that away); 32 (stopped-early: gives what is left after Monday); 12
   (answered-other-question: gives what Tala picks on Tuesday).
   Given: `{"ask": "left-after"}`, givens
   `{"takes": [{"share": "1/3"}, {"share": {"parts": 3, "of": 8}}]}`; number options.
4. **Difficulty 4.** "Kai and Lea walk along the same path from the lake to the tower. At noon Kai has walked
   three quarters of the path. Lea has walked two thirds of the path. Kai is 50 metres ahead of Lea. How long
   is the whole path, in metres?"
   No picture. Hidden scene: `bars` — three bars, "Kai" of 9 units, "Lea" of 8 and "path" of 12, a brace from
   the end of Lea's bar to the end of Kai's with 50, a brace below the bar "path" with "?", unit m, facts
   450, 400 and 600. The solution draws it.
   Answer: 600 (cut the path into 12 equal parts: Kai has 9 of them, Lea 8, so one is 50 m; 12 × 50 = 600).
   Options: 200, 350, 400, 450, 600.
   Trap: 400 (answered-other-question: gives Lea's way); 450 (answered-other-question: gives Kai's way); 200
   (unequal-parts: takes three parts less two parts for one quarter, though a third is not as long as a quarter:
   4 × 50); 350 (wrong-operation: adds the
   names of the parts, four and three, and takes seven times 50).
   Given: `{"ask": "value"}`, no givens; number options.
5. **Difficulty 5.** "A glass jar full of honey weighs 1100 grams. Then two fifths of the honey are used for a
   cake. Now the jar and the rest of the honey weigh 780 grams. How much does the empty jar weigh, in grams?"
   No picture. Hidden scene: `bars` — a bar "full" of a part "?" and 5 yellow units, a bar "now" of a part
   with no label and 3 yellow units, a dashed line that joins the ends of the two first parts, a brace over
   the first bar with 1100, one below the second with 780, unit g, facts 300 and 800, 300 and 480. The
   solution draws it.
   Answer: 300 (1100 − 780 = 320 is two fifths of the honey, 320 ÷ 2 = 160 is one; all the honey is
   5 × 160 = 800; 1100 − 800 = 300). Options: 160, 300, 460, 480, 800.
   Trap: 160 (stopped-early: gives one fifth of the honey); 480 (answered-other-question: gives the honey that
   is left); 800 (answered-other-question: gives all the honey); 460 (wrong-operation: takes the used 320
   away from 780 once more).
   Given: `{"ask": "value"}`, no givens; number options.

## Mistakes
- one-part-for-several: takes the known number for one part though it is two or three parts: 14 m are
  two fifths, so five times 14.
- stopped-early: finds one part and gives it for the whole or for several parts, or stops after the first of
  two steps.
- rest-taken-as-whole: takes the second part of the whole, not of what is left; or, going back, takes the part
  of what stayed.
- answered-other-question: gives what was taken for what is left, one child's part for another's, the honey
  for the jar.
- wrong-operation: multiplies where it shares, doubles what is no half, or adds the names of the parts.
- bigger-name-bigger-part: takes three eighths for more than three quarters, as 8 is more than 4.
- unequal-parts: takes two of five parts for two fifths though the parts are not equal, or counts
  quarters and thirds together as if they were of one size.

## Ways
- draw-bars: draws the whole as a bar, cuts it into as many equal parts as the name says, marks those that are
  known, and cuts only what is left for the next part. The goal of the topic.
- one-first: finds one part by sharing, then the parts asked for by multiplying. The goal for several parts of
  an amount and for the whole.
- work-backwards: starts from what is left at the end and asks before each step how many equal parts it is.
- draw: colours the parts on a squared copy, or rings equal groups of squares. Good for figures.
- try: puts the whole found into the story and walks through it. Good for checking.
- act-it-out: shares buttons into equal heaps and takes some of the heaps away. Good for a first try.

## How to explain
Listen to both numbers in the name of a part. One tells how many equal parts the whole is cut into. The other
tells how many of them you take. Draw a bar and cut it. Which parts does the story tell you about? Mark them
and write the amount beside them. Now find one part first: share the amount among the marked parts. One part
opens every door, since all the parts are equal. If something is taken away, look at what stays: it is the new
whole for the next step. If two different parts must fit on one bar, cut the bar into smaller pieces until
both of them end on a cut.

## Pictures
- `fraction` draws figures cut into equal parts, some of them coloured. A `grid` has at most 10 rows of 10;
  keep to 48 parts, so that the squares can be counted on a phone. For `left-after` it is one figure all of
  one colour, and the child counts its parts, or an uncut bar with the amount told in words; for
  `whole-from-part` an uncut bar, or hidden. For `which-figure-share` it is five small figures labelled "A" to
  "E", up to 12 parts each, one or two of them cut unequally by `sizes`. A label has at most 3 characters.
- `bars` draws one to three bars in equal units with one "?". A part has at most 12 units and a bar 20; a name
  on a bar or a part has at most 8 characters. The units show the parts the statement names, so such a bar
  stands in the statement only at difficulties 1 to 3, where finding one part and putting parts together is
  still to do; at 4 and 5 it is hidden, for it would show how the whole must be cut.
- About a third of the tasks have no picture: they give every number in words or digits, and the hidden scene
  is an uncut bar or the bars of the solution. The figures of `largest-share` with `wholes` are always hidden,
  since bars of one length would deny that the wholes differ.
- Never drawn: a part taken away, the number of a part that is asked, a second part of what is left, a part
  written with a line.
- The solution's picture is the bar cut, its parts in colours, one part marked with its number.
- Read-off: none. The words tell the colour of each part and how a figure is cut, never which part of the
  whole it is.

## Questions
- `value` (bars): the number the one "?" of the picture stands for; no question members, no givens; reads
  every bar, brace, line and unit; answers {number}. Used where parts of one whole are told at once: several
  parts and the whole, a part and the rest, two parts and their difference, two weights of one jar. No proof
  where the numbers shown leave it open.
- lacks member `share` as an object (fraction): several parts of any name from a half to a tenth, `{"parts": p,
  "of": d}`, whole numbers, d from 2 to 10 and p from 1 to d − 1, in the question of `which-figure-share` and
  `parts-to-colour` and in each step of `takes` of `left-after` and `whole-from-part`. The strings "1/2", "1/3"
  and "1/4" stay, and `{"parts": 1, "of": 4}` means the same as "1/4". `of` beside `share` in a step stays
  "whole" or "rest"; the other `of` stands inside `share`. Refused: p or d outside these limits, and p and d
  that a number above 1 divides both, as 2 and 8. All that each question refuses today stays refused. Example: a
  figure of 32 equal parts, 5 of them blue, with `{"ask": "parts-to-colour", "share": {"parts": 3, "of": 8},
  "color": "blue"}` gives 7.
- `parts-to-colour` (fraction): how many more parts of a figure of equal parts to colour so that the coloured
  ones make `share` of it; members `share`, `color`, and `figure` where there are several; no givens; reads the
  figure; answers {number}. Refused: unequal parts, a share that is no whole number of parts, more coloured
  than the share.
- `left-after` (fraction): how many are left when parts are taken one after another, or, with `taken`, the
  number of a step from 1, how many that step takes. Givens `takes`, one to three steps
  `{"share": …, "of": "whole" | "rest"}`, `of` left out meaning the rest; and `whole`, 2 to 10 000, only where
  the figure is uncut. Reads the one figure, all of one colour; answers {number}. Refused: a step that takes no
  whole number or leaves nothing. Example 3 gives 20, and with `"taken": 2` it gives 12;
  `{"whole": 3600, "takes": [{"share": {"parts": 5, "of": 9}}]}` gives 1600.
- `whole-from-part` (fraction): how many there were at first; givens `takes`, as above, and one of `left`, what
  stays after all the steps, and `taken`, `{"step": 1, "count": 36}`, what one step takes; reads the one
  figure, which must be uncut; answers {number}. Refused: a whole above 10 000 or not whole.
  `{"takes": [{"share": {"parts": 3, "of": 5}}, {"share": {"parts": 2, "of": 3}}], "left": 8}` gives 60: 8 is a
  third of 24, and 24 is two fifths of 60. With a third step, "1/4", and 12 left it gives 120.
- `largest-share` (fraction): the label of the figure whose coloured part is the most; `color` where there are
  several; givens `wholes`, 2 to 10 000, one for each figure in order; reads every figure, its parts and its
  label; answers {text}. Refused: an amount that is no whole number, a figure with no label. Two that tie have
  no proof. Bars with 3 of 4, 2 of 3, 3 of 5, 5 of 6 and 5 of 8 parts blue and the wholes 24, 30, 35, 18 and 32
  give "C": the amounts are 18, 20, 21, 15 and 20. The options are the labels; a story of five children takes
  their names for labels, each of at most 3 letters, as Ada, Ben, Cy, Dot and Eli.
- `which-figure-share` (fraction): the label of the one figure whose coloured part is exactly `share` of it; no
  givens; reads every figure and label; answers {text}. None or two such figures are refused, so an equal part
  cut finer, four of ten for two fifths, stands in the key alone.

## Not allowed
- a part written with a line, in signs or as a percentage; two parts added as numbers: say "the rest";
- a name above a tenth, or twelfths, in the statement: the small parts of a bar belong to the solution;
- one half, one third or one quarter as the only step: that is grade 3's;
- a step that is no whole number, a division by a number of two digits that is not whole tens, a number above
  10 000;
- more than three steps, and three below difficulty 4;
- a second part that could be of the whole or of what is left: the statement says "of what is left" or "of all
  the beads";
- `which-figure-share` or `parts-to-colour` from difficulty 4; `whole-from-part` or `largest-share` at
  difficulty 1;
- `largest-share` with bars of one length in sight: the eye answers it;
- unequal parts called a fifth or a quarter: they stand only in wrong figures;
- "and 3 more" beside a part, which is working-backwards'; "for every 3", which is ratio-sharing's;
- food as a prize or a worry about who gets less; money that runs out.
