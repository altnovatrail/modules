---
id: mirror-and-turn
title: Mirrors, folds and layers
prerequisites: []
kinds: [figure, fold, overlay, layers, choices]
picture: 100
solver: [figure, fold, overlay, layers]
questions: [unfolded, mirror-then-turn, turned, seen-together, layer-order]
read_off: []
answer: choice
limits: {folds: {most: 2, until: 4}, "asks:mirror-then-turn": {most: 0, until: 1}}
---

## Idea
Everything here is flat and moves in the mind: a sheet is folded and cut, a card is mirrored and
turned, clear cards are laid on each other, sheets are lifted off a pile. The new step is that TWO
things happen one after the other, and the second acts on what the first has made. A sheet folded in
half and in half again has 4 layers, so one snip makes 4 cuts. A snip at the corner where both folds
meet gives one hole in the middle; a snip at the open corner takes off the 4 corners of the sheet; a
snip where one fold meets an edge gives 2 notches. A card with a dot at the right side has it at the
left side in a mirror; after a quarter turn the way clock hands go it is at the top. The same two
moves in the other order put the dot at the bottom, so the order counts. The olympiad step is to undo
the folds from the last to the first, and to carry every colour and mark through every move. Grade 2
keeps one move at a time: a mirror alone, a turn alone, one card moved, one hole or one corner through two folds. From
layers of grade 2 come the order of sheets, now counted from the top as they are lifted, and clear
cards, now both of them moved. A solid that is folded is nets; a piece that must fit a hole is pieces.

## The learner can
- say what one fold does: the halves lie on each other, and what is cut in one is cut in the other;
- find on a folded sheet the corner that is the middle of the open sheet, and the corners that are its corners;
- open a sheet one fold at a time, the last fold first, and draw every cut again across the fold;
- see a cut mirrored, not slid: a slanting cut leans the other way across the fold;
- do two moves in the order told, and look at the card after the first before doing the second;
- turn a card a quarter turn either way or a half turn, with all its colours and dots;
- lay clear cards after moving each, square by square, the upper colour winning, half squares too;
- put the sheets of a pile in order by which lies on which, and count from the top or from the bottom.

## Harder
- a pile: lifted second of five (1) → third or fourth of six or seven, uneven shapes (2, 3)
- a card given a half turn, two colours changing places (1) → a quarter turn back, two colours changing (2)
- two folds: the middle corner and an open corner snipped off (2) → a snip at the end of a fold, a rectangle, a strip of 4 rows by 3 folded twice the same way (3) → a snip and a hole at once, or a slanting fold (4) → three folds (5)
- mirror, then a half turn (2) → then a quarter turn (3) → a mirror above the card, a quarter turn back, two marks (4)
- clear cards: both flipped, whole squares (2) → one turned, one flipped, whole squares (3) → the same with half squares or shapes (4) → three cards, two of them moved (5)
- wrong options far apart → wrong options that differ in one cut, one dot or the lean of one triangle

## Examples
1. **Difficulty 1.** "Five paper sheets lie in a pile. Theo picks them up one by one, always the top one. Which sheet does he pick up second?"
   Picture: `layers`, rectangles put down in this order: green (`at` [0, 3], `size` [9, 6]), pink ([7, 0], [6, 8]), blue ([5, 6], [10, 5]), orange ([13, 2], [5, 7]), purple ([11, 8], [9, 5]); no labels. Solution: the same pile.
   Answer: orange (purple lies on everything it touches, so it goes first; then nothing lies on orange).
   Options: green, pink, blue, orange, purple.
   Trap: green (reversed-relation: takes the bottom sheet for the top one); pink (reversed-relation: counts from the bottom of the pile); blue (one-clue-only: sees purple lie on blue and misses that orange lies on blue too); purple (stopped-early: names the sheet picked up first).
   Given: `{"ask": "layer-order"}`, givens `{"place": 4}`, the place counted from the first sheet put down; options text.
2. **Difficulty 2.** "Lena folds a sheet in half, then in half again. She snips off two corners of the folded sheet, as the picture shows. How does the sheet look once it is open?"
   Picture: `fold`, sheet 4 rows by 6, orange, `grid`; `folds` "top onto bottom", "left onto right"; `cuts` [[1, 1, "nw"], [2, 3, "se"]]; `show` ask. Solution: `show` result.
   Answer: C (one snipped corner is where both folds meet, the middle of the sheet: 4 halves of a square make one slanting square hole; the other is the open corner: all 4 corners of the sheet are gone).
   Options: `fold` scenes of the same sheet, `show` unfolded, no folds, by `cuts`; M is the hole in the middle, [2, 3, "se"], [2, 4, "sw"], [3, 3, "ne"], [3, 4, "nw"]: A M and [2, 1, "sw"], [3, 1, "nw"], [2, 6, "se"], [3, 6, "ne"]; B [1, 1, "nw"], [1, 6, "ne"], [4, 1, "sw"], [4, 6, "se"]; C both M and the four of B; D [3, 3, "ne"], [3, 4, "nw"], [4, 1, "sw"], [4, 6, "se"]; E [3, 4, "nw"], [4, 6, "se"].
   Trap: A (reversed-relation: takes the open corner for the end of a fold); B (half-checked: opens one snip and leaves out the other); D (one-fold-only: opens one fold of two); E (missed-case: cuts one layer of the four).
   Given: `{"ask": "unfolded"}`, givens none; picture options.
3. **Difficulty 3.** "Kemi holds her card beside a mirror and paints what she sees in it. Then she gives her painting a quarter turn, the way clock hands go. What does the painting look like now?"
   Picture: `figure`, a square card, `cut` cross, `colors` blue, yellow, yellow, yellow (blue at the top left), a red dot at right; `flip` horizontal, `turn` 90, `show` ask. Solution: `show` both.
   Answer: C (mirror: blue top right, dot left; quarter turn: blue bottom right, dot top).
   Options: `figure` scenes, `show` result, a yellow card with the blue quarter and the dot at: A top left, dot bottom; B top right, dot left; C bottom right, dot top; D bottom right, dot left; E bottom left, dot top.
   Trap: A (wrong-way-turn: turns it against the clock hands); B (stopped-early: gives the card in the mirror); D (half-checked: turns the blue quarter and leaves the dot); E (turn-for-mirror: gives a half turn where the mirror swaps left and right).
   Given: `{"ask": "mirror-then-turn"}`, givens none; picture options. The options are what the kind makes of each mistake's own flip and turn.
4. **Difficulty 4.** "Omar has two clear cards. Card 1 gets a quarter turn, the way clock hands go. Card 2 is flipped, left to right, and laid on top. Where two colours meet, the top one shows. What does Omar see?"
   Picture: `overlay`, 3 by 3, `show` ask, the cards' `label` "1" and "2"; card 1 (`turn` 90) red [1, 1], [1, 2], [3, 3]; card 2 (`flip` horizontal) blue half "nw" of [1, 1], blue [2, 1], [3, 2]. Solution: `show` result.
   Answer: D (card 1 turned: red [1, 3], [2, 3], [3, 1]; card 2 flipped: blue half "ne" of [1, 3], blue [2, 3], [3, 2]).
   Options: `overlay` scenes 3 by 3, `show` together, the marks on the first card, the second empty: A red [1, 3], [2, 3], [3, 1], blue [3, 2]; B red [1, 1], [1, 2], [3, 3], blue "ne" of [1, 3], [2, 3], [3, 2]; C red [2, 1], [3, 1], "sw" of [1, 3], blue "ne" of [1, 3], [2, 3], [3, 2]; D red "sw" of [1, 3], [3, 1], blue "ne" of [1, 3], [2, 3], [3, 2]; E as D, but in [1, 3] red "se" and blue "nw".
   Trap: A (reversed-relation: takes card 1 for the upper card); B (half-checked: flips card 2 and leaves card 1 as it was); C (wrong-way-turn: turns card 1 against the clock hands); E (turn-for-mirror: slides the blue triangle across without mirroring it).
   Given: `{"ask": "seen-together"}`, givens none; picture options.
5. **Difficulty 5.** "Anya folds a square sheet in half three times. The last fold runs from corner to corner. Then she snips off the square corner, as the picture shows. What does the open sheet look like?"
   Picture: `fold`, sheet 4 by 4, green, `grid`; `folds` "left onto right", "top onto bottom", "top-right onto bottom-left"; `cuts` [[2, 1, "sw"]]; `show` ask. Solution: `show` result.
   Answer: A (the snip is in the middle of the bottom edge; the slanting fold copies it to the right edge, the other two to the top and to the left: a notch in the middle of every side).
   Options: `fold` scenes of the same sheet, `show` unfolded, by `cuts`: A [4, 3, "sw"], [4, 2, "se"], [1, 2, "ne"], [1, 3, "nw"], [2, 1, "sw"], [3, 1, "nw"], [2, 4, "se"], [3, 4, "ne"]; B [4, 3, "sw"], [4, 2, "se"], [1, 2, "ne"], [1, 3, "nw"]; C [4, 3, "sw"], [3, 4, "ne"], [1, 3, "nw"], [2, 4, "se"]; D [4, 3, "sw"], [3, 4, "ne"]; E [1, 1, "nw"], [1, 4, "ne"], [4, 1, "sw"], [4, 4, "se"].
   Trap: B (missed-case: leaves out the slanting fold, so two sides have no notch); C (stopped-early: opens two folds of three); D (one-fold-only: opens the last fold alone); E (half-checked: four cuts, but at the corners of the sheet).
   Given: `{"ask": "unfolded"}`, givens none; picture options.

## Mistakes
- one-fold-only: opens one fold and answers, so that half or more of the cuts are missing.
- turn-for-mirror: slides a cut across a fold, or turns a card half round, where it must be mirrored; or the other way round.
- wrong-way-turn: turns against the clock hands where the task says with them, or gives a half turn for a quarter.
- stopped-early: gives the card after the first of its two moves, the sheet with a fold still closed, or the sheet lifted before the one asked.
- half-checked: moves the colours and leaves the dot, moves one card of two, opens one snip of two, or gets the number of cuts right and not their places.
- reversed-relation: takes the lower sheet or card for the upper, counts a pile from the other end, or the folded corner for the open one.
- missed-case: leaves out a layer, a fold or a mark, so that a copy of a cut or a hole is missing.
- one-clue-only: looks at one place where two sheets overlap and misses the other.

## Ways
- open-fold-by-fold: opens the last fold first and draws every cut again on the other side of the fold line. The goal for every folded sheet.
- work-backwards: takes the top sheet off the pile, then asks again which one nothing lies on.
- point: follows one mark through both moves aloud: "right, in the mirror left, after the turn at the top".
- draw: draws the card after the first move, then moves the drawing.
- act-it-out: folds and snips real paper, or lays real cards. Good for the first try and to check.

## How to explain
Think of the folded sheet as a pile of layers: the scissors go through all of them. Open the last
fold first. Every cut appears again on the other side of the fold, as far from it, and leaning the
other way, as in a mirror. Then open the next fold and copy everything you have now. Look at the corner
that was snipped: do the folds meet there, or is it open? For two moves, stop after the first and draw
what you have. The second move starts from your drawing, not from the first card. For a pile, look for
the sheet that nothing lies on, take it away in your mind, and look again.

## Pictures
- `fold`: the steps of folding and the snipped sheet, then "?"; a sheet of 4 by 4, 4 by 6 or 4 rows by 3 squares with its `grid`, never 2 rows by 8, which has no room for its steps; at most two folds up to difficulty 4 and three at 5. An open sheet holds 8 cuts and 8 holes at the most: so one or two parts cut off through two folds, one through three, and the same with holes. A hole goes through a whole square of the folded sheet: after the slanting fold of a sheet of 4 by 4 only the square corner is whole. The options are open sheets of the same size and colour. The kind's words name each fold and each cut, never the open sheet.
- `figure`: one card with `flip` and `turn` at once, the signs of both over the arrow, the mirror above the turn, then "?"; two to four colours and one or two dots, or things with no front. For `turned`, a `turn` and a `swap` of two colours.
- `overlay`: two or three clear cards of 3 by 3 or 3 by 4 squares, three or four marks on each, the sign of its move under each card, then "?"; the cards' `label` is "1", "2", "3", as the statement names them, for without it the kind letters them A, B, C, like the options.
- `layers`: five to seven sheets, each of its own colour, in shapes of two or three kinds.
- `choices` draws the options (A) to (E). The solution's picture is the same scene with `show` result or both; a pile stays as it is.
- Never drawn: the card between the two moves, the sheet with one fold open, an arrow at the cut's mirror image. Read-off: none.

## Questions
- `unfolded` (fold): which picture option is the folded and cut or punched sheet laid open; question members none; givens none; reads the `sheet`, each of its `folds`, `holes` and `cuts`; `show` "ask" or "steps"; the options `fold` scenes with `show` "unfolded"; answers `{letter}`; refuses a sheet not folded, one neither punched nor cut, and two options alike. Two holes through two folds: `folds` "left onto right", "top onto bottom" of a sheet 4 by 4, `holes` of `shape` circle at [1, 1] and [2, 2]; the right option holds 8, at [2, 2], [2, 3], [3, 2], [3, 3], [1, 1], [1, 4], [4, 1], [4, 4].
- `mirror-then-turn` (figure): which picture option is the card flipped as the scene's `flip` says, then turned as its `turn` says, its colours switched last where a `swap` says so. Question members none; givens none. The scene has a `flip` other than "none" and a `turn` of 90, 180 or 270, and `show` "ask"; reads `card`, `flip`, `turn` and `swap`; the options are `figure` scenes with `show` "result", compared as `turned` compares them. Answers `{letter}`. Refused: no flip or no turn; two options alike, a letter or a thing turned or mirrored taken to look the same, so a card marked only with one in the centre too; a card that looks the same after both moves as before them, after the flip alone or after the turn alone, with a `swap` also when the colours alone are left unswitched or alone switched. Example 3 gives `{"letter": "C"}`.
- `turned` (figure): which picture option is the card after its `turn`, and after its `swap` where it has one; question members none; givens none; reads `card`, `turn` and `swap`; answers `{letter}`; refuses a flip, a card that looks the same after its change, and two options alike. Here always with a `swap`: a half turn of a card red, blue, yellow, yellow with a dot at the top left, red and blue switched, has red at the bottom left, blue at the bottom right and the dot at the bottom right.
- `seen-together` (overlay): which picture option is seen through the cards laid in order, the first at the bottom, each flipped or turned first; question members none; givens none; reads every card; answers `{letter}`; refuses two views alike.
- `layer-order` (layers): the sheet at a place of the pile, by its label or its colour; question members none; givens `{"place": n}`, counted from the first sheet put down, or "first" or "last"; the sheet lifted k-th from n sheets is the place n + 1 − k; reads every sheet; answers `{text}`; a place that two sheets could have is not proved.

## Not allowed
- one plain move as the whole task: a mirror alone, a turn alone with no change of colours, one hole or one snipped corner through one or two straight folds, clear cards of which only one is moved — those are grade 2's;
- more than two folds up to difficulty 4, and mirror-then-turn at difficulty 1;
- a turn told before the mirror: the kind mirrors first; and a turn in degrees;
- options that differ only in which way a letter or a thing faces, or a letter that is another letter in the mirror;
- a pile where two sheets may take the place asked, or more than seven sheets;
- a cut that leaves the open sheet in two pieces, or an option that falls apart, as a sheet 4 squares wide with a hole in the middle and a notch at each side does: draw every option;
- two options that look the same; and a mirror above or below the card, unless the statement says so: "beside" is at its side, as the picture's sign shows;
- anything folded into a solid (nets), and a piece that must fill a hole (pieces).
