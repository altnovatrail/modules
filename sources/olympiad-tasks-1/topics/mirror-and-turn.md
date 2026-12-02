---
id: mirror-and-turn
title: Mirrors, folds and turns
prerequisites: [pieces, views]
kinds: [figure, fold, overlay, layers, choices]
picture: 100
solver: [figure, fold, overlay, layers]
questions: [mirror-image, turned, unfolded, seen-together, layer-order]
read_off: [layer-order]
answer: choice
limits: {folds: 2}
---

## Idea
A card is held to a mirror or turned on the table, a sheet is folded and
punched, transparent cards are laid on each other, or sheets of paper are put
down one on another. The learner picks the picture of what comes out: the
mirror image, the turned card, the sheet opened again, the view through the
cards, or which sheet lies where in the pile. The olympiad step is to move
every part of the picture together, the colours and the dots alike, to tell a
mirror from a turn, and to see that a hole punched through a folded sheet
makes a hole in each layer.

## The learner can
- say which side of a card is left, right, top and bottom, and where a dot is;
- see that a mirror at the side swaps left and right and keeps top and bottom;
- turn a card a quarter or a half turn in the mind, the way clock hands go;
- move the colours and the marks of a card together;
- see that a fold lays one half on the other, so a hole goes through both;
- read a pile: the sheet whose edge lies across another is on top of it.

## Harder
- options far apart → options that differ only in where the dot is → the mirror and both turns all among the options
- a card cut in two → in four → with a dot or a thing on it as well
- a mirror at the side → a half turn → a quarter turn
- one fold and one hole → one fold and two holes → two folds and one hole
- two cards laid together → two cards of two colours, one covering the other → three cards
- three sheets in a staircase → four sheets → five sheets placed unevenly
- the top sheet → the bottom sheet → the second or the fourth

## Examples
1. Difficulty 1.
   Statement: "A mirror stands to the right of the card. What does the card look like in the mirror?"
   Picture: figure, card square, cut vertical, colours red (left) and white
   (right), a blue dot at top-right; flip horizontal; show ask.
   Given: `{"ask": "mirror-image"}`, givens none; picture options (A)–(E), each a `figure` scene with `show` "result".
   Options: choices of five figure scenes (show result):
   A the card unchanged; B left white, right red, dot top-left;
   C left white, right red, dot still top-right; D left white, right red,
   dot bottom-left (the half turn); E left red, right white, dot bottom-right
   (the mirror top to bottom).
   Answer: B.
   Trap: C (half-checked: swaps the colours and leaves the dot); D (turn-for-mirror: turns the card half round instead).

2. Difficulty 2.
   Statement: "Card 2 is laid on top of card 1. The colours do not shine through. What do you see?"
   Picture: overlay, 3 rows by 3 columns; card 1 (label 1) red squares at
   [1,1] and [2,2]; card 2 (label 2) yellow squares at [2,2] and [3,3]; show ask.
   Given: `{"ask": "seen-together"}`, givens none; picture options (A)–(E), each an `overlay` scene of 3 by 3 with `show` "together".
   Options: choices of five overlay scenes with show together, each drawn as one
   card, the view (an option's first card holds the view's marks, its second
   card none): A red [1,1], yellow [2,2], yellow [3,3]; B red [1,1],
   red [2,2], yellow [3,3]; C red [1,1], red [2,2]; D yellow [2,2],
   yellow [3,3]; E red [1,1], yellow [2,2], red [3,3].
   Answer: A.
   Trap: B (reversed-relation: takes card 1 for the upper card where they overlap); C (one-clue-only: sees card 1 alone).

3. Difficulty 3.
   Statement: "Five sheets of paper were put down one after another. Which sheet was put down first?"
   Picture: layers, five rectangles put down in this order: red, blue, yellow,
   green, purple, each overlapping the one put down before it, not in a
   straight staircase; no labels. Each `size` [8, 8], `at` red [0, 0],
   blue [5, 2], yellow [2, 6], green [8, 8], purple [12, 4]. A read-off task.
   Given: `{"ask": "layer-order"}`, givens `{"place": "first"}`; options text "red", "blue", "yellow", "green", "purple".
   Answer: red.
   Options: red, blue, yellow, green, purple (option words).
   Trap: purple (reversed-relation: names the sheet on top); blue (stopped-early: sees blue under yellow and stops without looking under blue).

4. Difficulty 4.
   Statement: "The sheet is folded in half. A hole is punched through it. What does the sheet look like when it is opened?"
   Picture: fold, sheet of 2 rows by 4 columns, blue, grid on; folds
   "left onto right"; one circle hole at [1,1] of the folded sheet; show ask.
   Given: `{"ask": "unfolded"}`, givens none; picture options (A)–(E), each a `fold` scene of the same sheet with `show` "unfolded".
   Options: choices of five fold scenes, the same sheet with no folds and show
   unfolded: A circles at [1,2] and [1,3]; B a circle at [1,3] only; C circles
   at [1,1] and [1,3]; D circles at [1,3] and [2,3]; E circles at [1,1] and
   [1,4].
   Answer: A (the hole goes through column 3 and the column 2 folded onto it).
   Trap: B (missed-case: punches only the layer underneath); C (turn-for-mirror: slides the hole half a sheet to the left instead of mirroring it at the fold).

5. Difficulty 5.
   Statement: "The card is turned a quarter turn, the way clock hands go. Which picture shows it then?"
   Picture: figure, card square, cut horizontal, colours blue (top) and white
   (bottom), a red dot at bottom-left; turn 90; show ask.
   Given: `{"ask": "turned"}`, givens none; picture options (A)–(E), each a `figure` scene with `show` "result".
   Options: choices of five figure scenes (show result): A left white, right
   blue, dot top-left; B left blue, right white, dot bottom-right (turned the
   other way); C top white, bottom blue, dot top-right (the half turn); D top
   blue, bottom white, dot bottom-right (the mirror); E left white, right blue,
   dot still bottom-left.
   Answer: A.
   Trap: B (wrong-way-turn: turns against the clock hands); E (half-checked: turns the colours and leaves the dot).

## Mistakes
- half-checked: moves one part of the picture, the colours or the dot, and leaves the other as it was.
- turn-for-mirror: takes a turn for a mirror image, or slides a hole across the fold where it is mirrored.
- wrong-way-turn: turns the card against the clock hands, or a half turn for a quarter.
- missed-case: opens the sheet as if the hole went through one layer only.
- reversed-relation: takes the lower card or sheet for the upper one, or counts the pile from the wrong end.
- one-clue-only: looks at one card only and answers.
- stopped-early: looks under one sheet only and answers.

## Ways
- act-it-out: holds a real card or folds and punches a real sheet, then looks. Good in grade 1 for the solution, and to check.
- point: follows one mark at a time: "the dot is at the top right; in the mirror it is at the top left". The goal for every change.
- draw: draws the opened sheet and marks the hole and its mirror at the fold line, the same distance from it. Good for folds.
- work-backwards: for a pile, finds the sheet on top, takes it away in the mind, and asks again which is on top now. Good for layers.

## How to explain
Hold a card up beside a mirror: what is near the mirror stays near it, so left
and right swap, but up stays up. To turn, put your finger on the top edge and
turn the card like a clock hand: the top goes to the right side, and the dot
goes along with it. Fold a sheet of paper and push a pencil through: open it,
and there are two holes, one on each side of the fold, the same distance from it.

## Pictures
- figure draws a card (`card` with `shape`, `cut`, `colors`, `marks` such as a
  `dot`, a `thing` or a `letter` at a position) and a change (`flip`
  horizontal or vertical, `turn` 90, 180 or 270, clockwise, `swap` of colours).
  The statement uses `show` ask and one change: a `flip` for a mirror, a `turn`
  for a turn, never both. The options are picture options (`choices`), figure
  scenes with `show` result, each the card after its own change, or the card
  unchanged. Two options alike are refused, and a thing or a letter turned or
  mirrored counts as alike: options never differ only in which way a thing or
  a letter faces.
- fold draws a `sheet` (`rows`, `cols`, `color`, `grid`), its `folds` named by
  the half that moves, `holes` at places of the folded sheet (or `cuts`),
  `show` ask or steps, never result or unfolded; the options are picture
  options, fold scenes of the same sheet, with its size, colour and grid, with
  no folds, `show` unfolded, and the holes of that option. Two options that open
  the same are refused.
- overlay draws two to four transparent cards (`rows`, `cols`, `cards` with
  `marks` and a `label`), `show` ask or cards. Marks are opaque: the upper
  card's colour is seen. An option is a picture option, an overlay scene of the
  same `rows` and `cols` with `show` together written out, which draws the view
  alone as one card: its first card holds the view's marks, its second card
  none (a scene of overlay needs two cards). Two options with the same view are
  refused.
- layers draws `sheets` in the order they were put down, the first at the
  bottom, each with `shape`, `color`, `at`, `size`; options are colour words,
  or labels when the sheets have them. Unlabelled sheets each have a colour of
  their own; the answer is the colour's word, "grey" for the grey sheet.
- choices draws the picture options (A)–(E), one scene each: the task gives
  them as its `choices`, and the question holds none.
- Never drawn in the statement: the result of the change, the unfolded sheet,
  the view of the cards together, numbers on the sheets of a pile. The
  solution picture shows the scene with `show` both (figure) or result (fold,
  overlay), or the pile with the sheets labelled in order.
- Read-off: the layers alt says every "lies under", so `layer-order` asking the
  top or the bottom sheet is read-off: reading the pile is the skill. Such tasks
  are at most a quarter of the topic's tasks. `layer-order` asking a sheet in
  between, and every other question, keeps its key step out of both the picture
  and the alt: the figure, fold and overlay alts with `show` ask say the change,
  never its result.
- Every task shows its picture. A task with `show_picture: false` does not suit
  this topic, but for a mirror or a turn of a card told in words ("a white card
  with a red dot at the top left"); it keeps its scene, for every question
  reads one.

## Questions
- `mirror-image` (figure): which picture option is the card in the mirror, flipped as the scene's `flip` says (horizontal for a mirror at the side, vertical for one above or below), its colours switched too if a `swap` says so, every part moved together, a thing on the card drawn mirrored in the key option (`mirror: true` on the thing); question members none; givens none; reads the scene's `card`, `flip` and `swap` — a scene with `show` "ask", a flip and no turn — and the picture options (`choices`), each a `figure` scene with `show` "result"; the answer {letter} of a picture option. Refused: a card that looks the same after its flip, and two options that look the same, a thing or a letter turned or mirrored counting as the same. A scene-less task is refused.
- `turned` (figure): which picture option is the card after the scene's `turn`, 90, 180 or 270 clockwise, its colours switched too if a `swap` says so, every part moved together; question members none; givens none; reads the scene's `card`, `turn` and `swap` — a scene with `show` "ask", a turn and no flip — and the picture options (`choices`), each a `figure` scene with `show` "result"; the answer {letter} of a picture option. The same refusals as `mirror-image`. A scene-less task is refused.
- `unfolded` (fold): which picture option is the sheet opened again, a hole in each layer the punch went through, every hole and cut mirrored at each fold; question members none; givens none; reads the `sheet`, each of its `folds`, `holes` and `cuts` — a sheet folded at least once, punched or cut, with `show` "ask" or "steps" — and the picture options (`choices`), each a `fold` scene with `show` "unfolded"; the answer {letter} of a picture option. Two options that open the same are refused. A scene-less task is refused.
- `seen-together` (overlay): which picture option is what is seen through the cards laid in order, the first at the bottom, each flipped or turned as it says, the upper mark seen where two lie on each other; question members none; givens none; reads every card — a scene with `show` "ask" or "cards" — and the picture options (`choices`), each an `overlay` scene with `show` "together"; the answer {letter} of a picture option. Two options with the same view are refused. A scene-less task is refused.
- `layer-order` (layers): the sheet put down at a place of the pile; question members none; givens `{"place": "first"}` (at the bottom), `{"place": "last"}` (on top), or a number counted from the first, `{"place": 2}`; reads every sheet; the answer {text}: the sheet's label, or, where the sheets have none, its colour as the palette names it ("red", "gray"), so text options of labels or colour words. Unlabelled sheets of one colour are refused. Where the overlaps leave the place to more than one sheet, the solver proves only "it cannot be told", which this topic does not ask. A scene-less task is refused.

## Not allowed
- a turn and a mirror at once, or more than two folds;
- a mirror image of a letter or a digit as the key step (children of 6 write
  them both ways round);
- options that differ only in which way a thing or a letter faces: the solver
  takes them for the same picture and refuses the task;
- a pile whose order the overlaps do not decide (two sheets that never touch
  and a question about which came first);
- an unlabelled pile with two sheets of one colour, or with a grey sheet;
- two options that show the same picture, or an option that is the right
  answer by another reading (a mirror placed below the card when the statement
  says "to the right");
- a card that looks the same after its change (a dot at the centre, a heart
  in a left-right mirror), so that two options are both right;
- an option sheet of another size, colour or grid than the statement's, or an
  option view of another size than its cards.
