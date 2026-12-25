---
id: mirror-and-turn
title: Mirrors, folds and turns
prerequisites: []
kinds: [fold, figure, layers, overlay, choices]
picture: 100
solver: [fold, figure, layers, overlay]
questions: [unfolded, turn-then-mirror, mirror-then-turn, seen-from-behind, seen-together]
read_off: []
answer: choice
limits: {folds: {most: 2, until: 4}, "asks:turn-then-mirror": {most: 0, until: 1}, "asks:mirror-then-turn": {most: 0, until: 1}, "asks:seen-together": {most: 0, until: 2}}
---

## Idea
Flat sheets and cards are folded, turned, mirrored and laid on one another, and the learner sees the result
in the mind. The new step is the slanting fold. Across an upright line a hole keeps its row; across a line
from corner to corner it does not: row and column change places, so a hole 4 squares down in the first
column comes back in the first row, 4 squares along. The rule that never fails is to count: go straight at
the fold and as many squares beyond it. A square folded twice along slanting lines is a triangle with 4
layers. Its broad tip is the middle of the sheet, and each sharp tip holds two opposite corners, so a snip
there takes off 2 corners of the sheet, not 4. The second step is the order of two moves. A dot at the top,
turned a quarter the way clock hands go, is at the right, and beside a mirror it goes to the left; first the
mirror and then the turn leaves it at the right. The third is a pile seen from behind: left and right change
places, and the lowest sheet is now on top, both at once. Grade 3 keeps two straight folds, a mirror and then
a turn as a first pair of moves, one move for each clear card, and the order of a pile seen from the front; it
met one slanting fold as its hardest case, and here every fold task has one. A solid that is folded is nets; a part of
a figure turned over to fit is cutting.

## The learner can
- carry a hole or a snip straight across a slanting fold, as far behind it as it stood before it;
- open a sheet one fold at a time, the last fold first, with straight and slanting folds mixed;
- say which tip of a folded triangle is the middle of the sheet and which are its corners;
- do a turn and a mirror in the order told, and say that the other order gives another card;
- give each clear card its two moves, lay the cards together and keep the upper colour;
- say for every two sheets of a pile that meet which lies on the other;
- see a pile from behind: change left and right, and turn the order of the sheets round.

## Harder
- one slanting fold and two holes (difficulty 1) → a straight and a slanting fold (2) → two slanting folds (3) → two slanting folds with a hole and a snipped tip (4) → three folds, one or two of them slanting (5)
- a turn, then a mirror: two colours and a dot (2) → four colours, or a turn back (3) → a mirror above or below the card (4)
- a mirror, then a turn: four colours, two marks (2 and 3), the wrong options from the other order
- a pile from behind: three sheets (1) → four (2) → five or six in two shapes (3)
- clear cards: one of two has two moves (3) → both have (4) → three cards, one with two moves (5)
- wrong options far apart → options that differ in one place, one colour or the lean of a triangle
- a spread for the 26 tasks: `unfolded` 10, `turn-then-mirror` 5, `mirror-then-turn` 3, `seen-from-behind` 4, `seen-together` 4
- stories: a napkin, a paper snowflake, a window sticker seen from the garden, a stamp and its print, a flag over a lake, stage lights with coloured glass, a lantern, a notice board, a kite, a tile painter

## Examples
1. **Difficulty 1.** "Signe folds a paper napkin along the slanting line, corner onto corner. Then she punches a round hole and a hole like a diamond through both layers. How does the napkin look when it is open?"
   Picture: `fold`, sheet 5 by 5, yellow, `grid`; `folds` "top-right onto bottom-left"; `holes` circle [4, 1], diamond [5, 3]; `show` ask. Solution: `show` result.
   Answer: E (across the slanting line row and column change places: the circle comes at row 1, column 4, the diamond at row 3, column 5).
   Options: `fold` scenes of the same sheet, `show` unfolded, no folds, each with the circle [4, 1] and the diamond [5, 3] and: A circle [2, 1], diamond [1, 3]; B circle [2, 5], diamond [1, 3]; C circle [1, 4] alone; D circle [3, 5], diamond [1, 4]; E circle [1, 4], diamond [3, 5].
   Trap: A (slanted-as-straight: copies the holes upwards, as if the fold lay flat); B (turn-for-mirror: gives the sheet a half turn); C (missed-case: leaves out the copy of one hole); D (half-checked: the places are right, but the two holes are swapped).
   Given: `{"ask": "unfolded"}`, no givens; picture options (A)–(E).
2. **Difficulty 2.** "Four sheets of coloured paper are stuck on a window, one on another. The picture shows them from the room. Kemi stands outside and sees them from behind. What does she see?"
   Picture: `layers`, rectangles put down in this order: orange (`at` [8, 7], `size` [8, 9]), blue ([0, 0], [6, 8]), green ([3, 9], [8, 3]), pink ([4, 4], [6, 6]); no labels. Solution: the same pile, and the words.
   Answer: D (left and right change places, so blue is on the right; the sheet nearest the glass, orange, is now on top).
   Options: `layers` scenes, in the order put down; the places from behind are pink [6, 4], green [5, 9], blue [10, 0], orange [0, 7]: A orange, blue, green, pink in these places; B pink, green, blue, orange in the places of the picture; C pink [6, 6], green [5, 4], blue [10, 8], orange [0, 0]; D pink, green, blue, orange; E pink, orange, blue, green.
   Trap: A (reversed-relation: leaves the top sheet on top); B (half-checked: turns the order round and leaves left and right); C (turn-for-mirror: turns the order round, but gives the pile a half turn in place of the mirror); E (missed-case: all right but for green and orange).
   Given: `{"ask": "seen-from-behind"}`, no givens; picture options (A)–(E).
3. **Difficulty 3.** "Tomas gives his card a quarter turn, the way clock hands go. Then he holds it beside a mirror and paints what he sees there. What does he paint?"
   Picture: `figure`, a square card, `cut` cross, `colors` blue, green, yellow, yellow (clockwise from the top left), a red dot at top; `turn` 90, `flip` horizontal, `first` "turn", `show` ask. Solution: `show` both.
   Answer: A (after the turn blue is at the top right, green at the bottom right, the dot at the right; the mirror brings blue to the top left, green to the bottom left, the dot to the left).
   Options: `figure` scenes, `show` result, a yellow card with blue, green and the dot at: A top left, bottom left, left; B bottom right, top right, right; C top right, bottom right, right; D bottom left, top left, left; E top left, bottom right, right.
   Trap: B (order-swapped: takes the mirror first and turns then); C (missed-case: leaves the mirror out); D (turn-for-mirror: gives a half turn in place of the mirror); E (half-checked: mirrors the blue part and leaves green and the dot).
   Given: `{"ask": "turn-then-mirror"}`, no givens; picture options (A)–(E).
4. **Difficulty 4.** "Omid folds a paper square along a slanting line into a triangle, and folds it again into a smaller one. He punches one hole and snips off a sharp tip, as the picture shows. How does the open sheet look?"
   Picture: `fold`, sheet 5 by 5, green, `grid`; `folds` "top-right onto bottom-left", "top-left onto bottom-right"; `holes` circle [3, 2]; `cuts` [[3, 1, "se"]]; `show` ask. Solution: `show` result.
   Answer: B (the last fold copies the hole from the bottom row to the left column, the first fold copies both across to the right column and the top row; the sharp tip is one corner of the sheet and the corner opposite).
   Options: `fold` scenes of the same sheet, `show` unfolded, by circles and `cuts`; the right holes are [5, 2], [4, 1], [2, 5], [1, 4], the right cuts the whole squares [5, 1], [1, 5]: A the right holes, cuts [5, 1], [1, 5], [1, 1], [5, 5]; B both right; C holes [5, 2], [5, 4], [1, 2], [1, 4], the right cuts; D holes [5, 2], [2, 5], the right cuts; E the right holes, cuts [1, 1], [5, 5].
   Trap: A (half-checked: the holes are right, but one tip holds two corners, not four); C (slanted-as-straight: copies the hole left to right and up and down); D (one-fold-only: opens one fold for the hole); E (reversed-relation: cuts the corners on the first fold line, the other sharp tip).
   Given: `{"ask": "unfolded"}`, no givens; picture options (A)–(E).
5. **Difficulty 5.** "Esra has three clear cards. She flips card 1 from left to right, then gives it a quarter turn, the way clock hands go. Card 2 gets a quarter turn back. She lays 1, 2 and 3 on one another, card 3 on top. What does she see?"
   Picture: `overlay`, 3 by 3, `show` ask, the cards' `label` "1", "2", "3"; card 1 (`flip` horizontal, `turn` 90) red [1, 1], [2, 1], [3, 2]; card 2 (`turn` 270) blue [1, 2] and blue half "nw" of [3, 3]; card 3 yellow half "se" of [1, 1], yellow [2, 3]. Solution: `show` result.
   Answer: D (card 1 moved: red [3, 3], [3, 2], [2, 1]; card 2 moved: blue [2, 1], half "sw" of [1, 3]; the blue square hides one red one).
   Options: `overlay` scenes 3 by 3, `show` together, the marks on the first card, the second empty; all have yellow "se" of [1, 1] and [2, 3]: A red [3, 2], "ne" of [1, 3], blue [2, 1], "sw" of [1, 3]; B red [1, 2], "nw" of [1, 1], blue as A; C red [3, 3], [3, 2], [2, 1], blue "ne" of [3, 1]; D red [3, 2], [3, 3], blue as A; E red [2, 1], [3, 2], [3, 3], blue "sw" of [1, 3].
   Trap: A (half-checked: flips card 1 and leaves out its turn); B (order-swapped: turns card 1 first and flips it then); C (wrong-way-turn: turns card 2 the way clock hands go); E (reversed-relation: lays card 1 on top).
   Given: `{"ask": "seen-together"}`, no givens; picture options (A)–(E). Each wrong option is what the kind makes of its mistake.

## Mistakes
- slanted-as-straight: copies a hole over a slanting fold along its row or its column, as over an upright or a level one.
- one-fold-only: opens one fold of two, so that half of the holes or cuts are missing.
- order-swapped: takes the mirror first where the turn comes first, or the other way round.
- turn-for-mirror: gives a half turn where left and right change places, or slides a cut across a fold.
- wrong-way-turn: turns against the clock hands where the task says with them, or a half turn for a quarter.
- half-checked: moves the colours and leaves the dot, turns the order of a pile round and leaves left and right, gets the holes right and not the snips.
- reversed-relation: takes the lower sheet or card for the upper, or one tip of the folded sheet for another.
- missed-case: leaves out a move, a mark, a sheet under the others or a copy of a hole.

## Ways
- open-fold-by-fold: opens the last fold first and copies every hole and snip across it, then the next. The goal for every folded sheet.
- square-by-square: goes from the hole straight at the slanting line and as many squares beyond it, or counts "down 4, so along 4". The goal for a slanting fold.
- draw: draws the card after the first move and moves the drawing; draws a pile from behind sheet by sheet, the nearest last.
- point: follows one colour or one dot through both moves, aloud, then the next.
- work-backwards: starts from an option, undoes the last move, then the first, and sees whether the first card comes back.
- act-it-out: folds real paper and pricks it, or holds a drawing against a window. Good for the first try and to check.

## How to explain
Open the sheet as it was folded, but the last fold first. Take one hole and look at the fold line. Walk from
the hole straight to the line, and walk as far again on the other side: there is its copy. When the line
slants, you come out in another row, so count squares. Then open the next fold and copy everything you
have now. For two moves, stop after the first and draw what you see. The second move starts from that
drawing. Keep that order, for the other gives another picture. For a pile from behind, begin with the sheet
that was on top, for now it lies lowest, and put every sheet on the other side.

## Pictures
- `fold`: the steps, the punched and snipped sheet, then "?". The steps must fit side by side: one slanting fold of a square up to 7
  by 7, two slanting folds up to 5 by 5, a straight fold and then a slanting one of a sheet (rows by columns) of 3 by 6, 6 by 3 or 8 by 4, three folds
  of 4 by 4, or of 6 by 3 with the first one straight and two slanting. What is folded aslant must be a square, or the triangle of a slanting fold. A hole goes through a whole square of the folded
  sheet, so not on the slanting edge. An open sheet holds 8 holes and 8 cut parts at the most. The options are open sheets of the same size and colour.
- `figure`: one card with its `flip` and `turn`, their signs over the arrow in the order they are done, then "?"; two to four colours, one or two dots.
- `layers`: three to six sheets, each of its own colour, no labels, every two that overlap seen to do so. The options of `seen-from-behind` are
  piles that pass the kind's check too, and the solver refuses a pile whose back does not: from behind another sheet may hide too much. Its words tell each sheet's shape, colour and place, one of nine ("at the top left"), and which lies on which, no measure: so the options differ in these.
  A gate takes a pile only where each step of 1 or 2 in a sheet's place or size changes those words or cannot be drawn. Few piles made by hand pass: a script starts from one
  that can be drawn and changes one number at a time until all pass. It finds piles of three to six rectangles and circles; example 2 is one.
- `overlay`: two or three clear cards of 3 by 3, two to four marks on each, the signs of its moves under each card; `label` "1", "2", "3".
- `choices` draws the options, (A) to (E). The solution's picture is the same scene with `show` result or both; a pile stays as it is.
- Never drawn in the statement: the card between two moves, the sheet with one fold open, a mirror line on a card, the hidden edge of a sheet.
- Read-off: none. The words name each fold, hole and move, and which sheet lies on which, never the result.

## Questions
- `unfolded` (fold): which picture option is the folded and cut or punched sheet laid open; question members none; givens none; reads the `sheet`, each of its `folds`, `holes` and `cuts`; `show` "ask" or "steps"; the options `fold` scenes with `show` "unfolded"; answers `{letter}`; refuses a sheet not folded, one neither punched nor cut, and two options alike.
- `mirror-then-turn` (figure): which picture option is the card flipped as the scene's `flip` says, then turned as its `turn` says; no members, no givens; `show` "ask"; the options `figure` scenes with `show` "result"; answers `{letter}`. Refused: no flip or no turn, two options alike, a card that looks the same after one move as after both.
- `turn-then-mirror` (figure): which picture option is the card turned as the scene's `turn` says and then flipped as its `flip` says. No members, no givens; the scene has `first` "turn", a `turn` of 90 or 270, a `flip` other than "none" and `show` "ask". With `first` the kind draws the sign of the turn above that of the flip and says the moves in that order, in English and in Russian. Options and answer as for `mirror-then-turn`. Refused: what `mirror-then-turn` refuses, a half turn, since it gives the same in both orders, and a card that the other order leaves the same. `mirror-then-turn` refuses a scene with `first`. The card of example 3: `{"letter": "A"}`.
- `seen-from-behind` (layers): which picture option is the pile seen from its back. No members, no givens. Reads every sheet; the pile from behind has every sheet mirrored from left to right within the box of the whole pile, a triangle's `turn` of 90 as 270 and 270 as 90, and the sheets in the opposite order. The options are `layers` scenes. Two piles are alike when the kind's words for them are the same: each sheet's shape, colour, way and place, and which of two that overlap lies on the other. Sizes are not compared, for the words do not tell them; so the key's sheets are written from the scene's own numbers, x as the pile's left and right edges added, less x, less the sheet's width. Answers `{letter}`. Refused: in the pile or an option, labels or two sheets of one colour; two options alike; a pile that is alike from behind, or whose back the kind cannot draw. Example 2: `{"letter": "D"}`.
- `seen-together` (overlay): which picture option is seen through the cards laid in order, the first at the bottom, each flipped and then turned first; no members, no givens; reads every card; answers `{letter}`; refuses two views alike. A card with both moves is always flipped first: the statement says so in that order.

## Not allowed
- a fold task with straight folds alone, one plain move as the whole task, clear cards with one move each, a pile whose sheets are only put in order: those are grade 3's and below;
- three folds before difficulty 5; a turn in degrees; the words "symmetry" and "axis";
- a card where both orders give the same result, or where one move alone does; two wrong options that are the same card, as a turn the wrong way and the other order always are;
- a statement that does not say which move comes first, or from which side a pile or a card is seen;
- a mirror above or below the card without the words that say so: "beside" is at its side;
- options that differ only in which way a letter or a thing faces;
- a pile where a sheet hides another whole, or a key that is not the exact mirror image: a script draws it;
- a cut that leaves the open sheet in two pieces, or an option that falls apart: draw every option;
- anything folded into a solid (nets), and a part or a piece that must fill a figure (cutting).
