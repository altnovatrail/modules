---
id: views
title: Seen from above, from behind
prerequisites: []
kinds: [views, cubes, choices]
picture: 100
solver: views
questions: [which-view, side, which-building]
read_off: []
answer: both
limits: {asks:which-building: {most: 0, until: 3}}
---

## Idea
A small building of cubes stands on the table: towers in a row, or two rows of
towers. The learner says what it looks like from the front, from a side, from
above or from behind, as a flat picture of squares; from which side a flat
picture was seen; and which building gives the views drawn. The olympiad steps
are that from the front a low tower behind a tall one cannot be seen, that from
above every tower shows as one square however tall it is, and that from behind
left and right change places. A flat card in a mirror, turned or folded, is
mirror-and-turn; counting the cubes of a building is cubes-and-dice.

## The learner can
- say which side of a building is its front, back, left, right and top;
- draw what the front shows: each column of towers as high as its tallest;
- draw what the top shows: a square for every tower, whatever its height;
- see that from behind the front view is turned over, left for right;
- tell from a flat picture which side it was seen from;
- find the building that gives two views at once.

## Harder
- one row of towers → two rows, a low tower behind a tall one
- three cubes → six → eight
- from the front → from above → from the left or the right → from behind
- find the view → find the side → find the building of two views
- options far apart → options that differ in one square

## Examples
1. Difficulty 1. "What does this building look like from the front?"
   Picture: views — one row of towers of 1, 3 and 2 cubes from the left; the view
   from the front asked as a box with "?".
   Given: `{"ask": "which-view"}`, givens none; picture options (`choices`), five
   views scenes of one view each.
   Answer: B, columns of 1, 3 and 2 squares. Options: A to E.
   Trap: A, columns of 2, 3 and 1 (wrong-side-view: the view from behind);
   C, three squares in a row (wrong-side-view: the view from above); D, columns
   of 1 and 3 (missed-case: left out a tower); E, columns of 1, 3 and 3
   (off-by-one: one square too many).
2. Difficulty 2. "Lia looks at the towers from behind. What does she see?"
   Picture: views — one row of towers of 3, 1 and 2 cubes from the left, an arrow
   at the front; the view from behind asked.
   Given: `{"ask": "which-view"}`, givens none; picture options.
   Answer: D, columns of 2, 1 and 3. Options: A to E.
   Trap: A, columns of 3, 1 and 2 (back-not-swapped: kept left and right);
   B, three squares in a row (wrong-side-view: from above); C, columns of 2 and 3
   (missed-case: left out the low tower); E, columns of 2, 2 and 3 (off-by-one).
3. Difficulty 3. "From which side was this picture seen?"
   Picture: views — one row of towers of 2, 1 and 3 cubes from the left; beside
   it a view with no side named, columns of 3, 1 and 2, which only the back gives.
   Given: `{"ask": "side", "view": 0}`, givens none; text options.
   Answer: back. Options: front, back, left, right, top.
   Trap: front (back-not-swapped: did not see that left and right swapped);
   left and right (wrong-side-view: took the side view); top (judged-by-look:
   took a flat picture for one seen from above).
4. Difficulty 4. "What does this building look like from above?"
   Picture: views — two rows of towers: the back row 1, 0 and 2 cubes, the front
   row 3, 1 and 0; the view from above asked.
   Given: `{"ask": "which-view"}`, givens none; picture options.
   Answer: C, four squares where the towers stand. Options: A to E.
   Trap: A, the front view (wrong-side-view); B, three squares, the low back
   tower left out (missed-case); D, a square more where the tall tower stands
   (judged-by-look: drew a tall tower bigger); E, the squares of the front row
   alone (one-clue-only: looked at one row).
5. Difficulty 5. "Which building looks like this from the front and from above?"
   Picture: views — the view from the front, columns of 2 and 1; the view from
   above, three squares, two at the back and one at the front left.
   Given: `{"ask": "which-building"}`, givens none; picture options, five
   buildings of cubes.
   Answer: E. Options: A to E.
   Trap: A (half-checked: right from the front, not from above); B
   (half-checked: right from above, not from the front); C (back-not-swapped:
   the building turned round); D (off-by-one: a cube too many on top).

## Mistakes
- wrong-side-view: gives the view from another side: from above for from the front, from behind for from the front.
- back-not-swapped: gives the view from behind with left and right not swapped, as the front shows them.
- missed-case: leaves out a tower, the low one behind a tall one, or its square seen from above.
- off-by-one: draws a column one square too high or too low.
- judged-by-look: draws a tall tower bigger from above, or takes a flat picture for the top.
- one-clue-only: looks at one row of towers and leaves the other out.
- half-checked: picks a building that gives one of the two views and not the other.

## Ways
- act-it-out: builds the towers with real cubes, walks round them, and looks from each side. Good for every first try.
- draw: draws the view on squared paper, one column for each tower, as high as the tallest behind it. Good for the front and the sides.
- point: touches each tower and says "one square" for the view from above. Good for the top.
- try: checks each building against each view drawn, one view at a time. Good for which building.

## How to explain
Put your eye low beside the table, at the front: you see each column as high
as its tallest tower; a low tower behind a tall one hides. Now look down from
above: every tower is one square, a tall one too. Walk round to the back: what
was on your left is now on your right. Build it with cubes and look.

## Pictures
- views draws the building in the statement: `heights`, rows from the back to
  the front, places from the left, the cubes on each; an arrow marks the front.
  It draws beside it up to two views, each `{from}` of front, back, left, right
  or top, one of them `ask`, a box with "?"; or a view with no side named that
  `shows` a stamp, for `side`; or, for `which-building`, the views alone with no
  building. Keep to at most two rows of three places, at most eight cubes and
  towers at most three high.
- choices draws the picture options: views scenes of one view with no side
  named for `which-view`, or buildings of cubes, views scenes with `heights`
  and no views, or cubes scenes, for `which-building`.
- cubes may draw a building of an option where its colours help to tell the
  options apart; a building is never drawn with a place where a cube could hide.
- The alt names each tower's height, row by row, and the side each view is from;
  it never says what a view asked shows. So no question is read off: the key
  step — which towers a side shows and how high — stays the learner's.
- Never drawn: the view asked, a shadow, the eye of someone looking, numbers on
  the towers but on a plan. The solution picture draws the building with the
  view beside it and the hidden towers in a lighter colour.
- Every task shows its picture.

## Questions
- `which-view` (views): which picture option is the view the scene asks, a box with "?" from one side; question members none; givens none; reads the building's `heights` and the side asked; each option a views scene of one view with no side named; the answer {letter} of a picture option. Two options alike are refused.
- `side` (views): from which side the view `view`, by its index, was seen; question members `view`; givens none; reads the building and the view; the answer {text}, one of "front", "back", "left", "right", "top", so these five are the options. A view that two sides give has no answer and is refused.
- `which-building` (views): which picture option, each a building of cubes, gives every view the scene draws; question members none; givens none; reads every view; the answer {letter} of a picture option. None or two buildings that give the views prove nothing.

## Not allowed
- more than eight cubes, a tower more than three high, or a floor of more than two rows of three places;
- a building in which a cube could hide, or one drawn so that another building would look the same;
- a view from below, a shadow, or a view of a thing that is not cubes;
- two options that show the same view, or two buildings that both fit;
- counting the cubes of a building, which is another topic.
