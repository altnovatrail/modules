---
id: mirror-and-turn
title: Mirrors, folds and turns
prerequisites: []
kinds: [figure, fold, overlay, tiles, choices]
picture: 100
solver: [figure, fold, overlay, tiles]
questions: [mirror-image, turned, unfolded, seen-together, turned-tile, quarter-turns]
read_off: []
answer: both
limits: {folds: 2}
---

## Idea
A card is held to a mirror or turned on the table, a tile is turned, a sheet is
folded and punched, or a clear card is turned over before it is laid on another.
The learner picks the picture of what comes out — the mirror image, the turned
card or tile, the sheet opened again, the view through the cards — or says how
many quarter turns take one tile to another. Grade 2 raises it: a word or a row
of letters in a mirror, cards cut in four with a dot as well, a quarter turn
either way, two folds, and a clear card turned over. The olympiad steps are to
move every part of the picture together, colours, dots and letters alike; to tell
a mirror from a turn, as a mirror at the side swaps left and right but keeps top
and bottom while a half turn swaps both; to turn the way clock hands go, not
back; and to see that a hole punched through a sheet folded twice makes a hole in
each of its four layers. Which sheet lies on top of a pile is layers.

## The learner can
- say which side of a card is left, right, top and bottom, and where each colour, dot and letter is;
- see that a mirror at the side swaps left and right and keeps top and bottom, and that a word in it reads from the other end;
- turn a card or a tile a quarter or a half turn in the mind, the way clock hands go, and a quarter turn back;
- move the colours and the marks of a card together, every one of them;
- count the quarter turns from one tile to another: one, two or three;
- see that a fold lays one half on the other, so a hole goes through both, and that a second fold makes four layers;
- turn a clear card over in the mind, left to right, before laying it on another.

## Harder
- options far apart → options that differ only in where the dot is → the mirror and the turns all among the options
- a card cut in two → in four → with a dot or a row of letters as well
- a mirror at the side → a half turn → a quarter turn → a quarter turn back
- turning a tile a turn the statement names → which tile is this one turned → how many quarter turns from one tile to another
- one fold and one hole → one fold and two holes → two folds and one hole → two folds and a corner cut
- two clear cards, the upper one turned over → the upper one turned a quarter → three cards, one of them turned

## Examples
1. **Difficulty 1.** "Lily holds this card up to a mirror at its side. Which picture shows the card in the mirror?"
   Picture: figure — card square, `cut` cross, `colors` green (top-left), yellow (top-right), yellow (bottom-right), yellow (bottom-left), a red dot at bottom-right; `flip` horizontal; `show` ask. Options: choices of five figure scenes, `show` result: A green top-right, dot bottom-left; B green top-right, dot still bottom-right; C the card unchanged; D green bottom-right, dot top-left (the half turn); E green bottom-left, dot top-right (a mirror below the card).
   Answer: A.
   Options: A, B, C, D, E.
   Trap: B (half-checked: moves the green quarter and leaves the dot); D (turn-for-mirror: turns the card half round instead).
   Given: `{"ask": "mirror-image"}`, givens none; picture options (A)–(E), each a `figure` scene with `show` "result".
2. **Difficulty 2.** "Ben turns this tile a quarter turn, the way clock hands go. Which picture shows the tile then?"
   Picture: tiles — one square tile, `layout` row, white, with a blue quarter circle in the bottom-right corner (`part` corner, `at` 2) and a red triangle from the centre to the left edge (`part` wedge, `at` 3). Options: choices of five tiles scenes of one tile: A the tile with `turn` 3 (blue top-right, red to the bottom); B `turn` 2 (blue top-left, red to the right); C `turn` 1 (blue bottom-left, red to the top); D its mirror image (blue bottom-left, red to the right); E `turn` 1 with the two colours swapped.
   Answer: C.
   Options: A, B, C, D, E.
   Trap: A (wrong-way-turn: turns it a quarter against the clock hands); D (turn-for-mirror: mirrors the tile instead of turning it).
   Given: `{"ask": "turned-tile"}`, givens `{"turn": 1}`; picture options (A)–(E), each a `tiles` scene of one square tile.
3. **Difficulty 3.** "Zoe holds this card up to a mirror at its right side. What does she see in the mirror?"
   Picture: figure — card square, white, `marks` the blue letters T at left, O at centre and Y at right, an orange dot at top-left; `flip` horizontal; `show` ask. Options: choices of five figure scenes, `show` result: A the card with `flip` vertical (a mirror below it); B the card with `flip` horizontal; C Y, O, T in that order, the dot still top-left; D T, O, Y, the dot at top-right; E the card with `turn` 180.
   Answer: B (Y, O, T, each letter mirrored, the dot at top-right).
   Options: A, B, C, D, E.
   Trap: C (half-checked: reverses the letters and leaves the dot); E (turn-for-mirror: turns the card half round, which puts the letters upside down and the dot at the bottom).
   Given: `{"ask": "mirror-image"}`, givens none; picture options (A)–(E), each a `figure` scene with `show` "result".
4. **Difficulty 4.** "Card 2 is turned over, left to right, like a page. Then it is laid on card 1. The colours do not shine through. What do you see?"
   Picture: overlay — 3 rows by 3 columns, `show` ask; card 1 (label 1) red squares at [1, 1], [2, 1] and [3, 3]; card 2 (label 2) `flip` horizontal, blue squares at [1, 1] and [2, 2]. Options: choices of five overlay scenes of 3 by 3, `show` together, each the view as one card: A red [1, 1], [2, 1], [3, 3], blue [1, 3], [2, 2]; B blue [1, 1], [2, 2], red [2, 1], [3, 3]; C red [1, 1], [2, 1], [3, 3], blue [3, 1], [2, 2]; D red [1, 1], [2, 1], blue [3, 3], [2, 2]; E red [1, 1], [2, 1], [3, 3], blue [1, 3].
   Answer: A.
   Options: A, B, C, D, E.
   Trap: B (ignored-condition: lays card 2 without turning it over); D (turn-for-mirror: turns card 2 half round instead of over).
   Given: `{"ask": "seen-together"}`, givens none; picture options (A)–(E), each an `overlay` scene of 3 by 3 with `show` "together".
5. **Difficulty 5.** "Ola folds a square sheet in half, then in half again. She punches one hole through it. What does the sheet look like when she opens it?"
   Picture: fold — sheet of 4 rows by 4 columns, green, `grid` on; `folds` "left onto right", then "top onto bottom"; one circle hole at [1, 1] of the folded sheet; `show` steps. Options: choices of five fold scenes, the same sheet with no folds, `show` unfolded: A circles at [2, 2], [2, 3], [3, 2], [3, 3]; B circles at [3, 2] and [3, 3]; C circles at [1, 1], [1, 3], [3, 1], [3, 3]; D a circle at [3, 3] only; E circles at the four corners.
   Answer: A (four layers, four holes, each mirrored at the fold lines).
   Options: A, B, C, D, E.
   Trap: B (stopped-early: opens the last fold only); D (missed-case: punches only the layer underneath).
   Given: `{"ask": "unfolded"}`, givens none; picture options (A)–(E), each a `fold` scene of the same sheet with `show` "unfolded".

## Mistakes
- half-checked: moves one part of the picture, the colours, the letters or the dot, and leaves another as it was, or turns the shapes and swaps their colours.
- turn-for-mirror: takes a turn for a mirror image, or a mirror for a turn, or slides a hole across the fold where it is mirrored.
- wrong-way-turn: turns against the clock hands, or a half turn for a quarter, or counts the quarter turns the other way round.
- missed-case: opens the sheet as if the hole went through one layer only, or leaves out a mark of a card.
- stopped-early: opens one fold of two and answers.
- ignored-condition: drops the change the statement makes: lays a card without turning it over, or draws the card as it was.
- reversed-relation: takes the lower card for the upper one where two marks meet.
- judged-by-look: picks the option that looks neat, such as holes at the corners, not the one the folds make.

## Ways
- act-it-out: holds a real card or tile to a mirror or turns it, or folds and punches a real sheet, then looks. Good for the solution, and to check.
- point: follows one mark at a time: "the dot is at the top left; in the mirror it is at the top right". The goal for every change.
- draw: draws the opened sheet and marks the hole and its mirror at each fold line, the same distance from it, one fold at a time. Good for two folds.
- work-backwards: opens the folds in the order back from the last, a fold at a time. Good for folds.
- count-in-order: turns a tile a quarter at a time, the way clock hands go, counting "one, two, three" until it looks like the other. The goal for quarter turns.

## How to explain
Hold a card up beside a mirror: what is near the mirror stays near it, so left and
right swap, but up stays up, and a word reads from its other end. To turn, put
your finger on the top edge and turn the card like a clock hand: the top goes to
the right side, and every colour, dot and letter goes along with it. A half turn
is two quarter turns. Fold a sheet of paper twice and push a pencil through: open
it one fold at a time, and each time the holes double, each new hole the same
distance from the fold as the old one. Before laying a clear card that is turned
over, draw it turned over first.

## Pictures
- figure draws a card (`card` with `shape`, `cut`, `colors`, `marks`: a `dot`, a
  `thing` or a `letter`, each at a position) and one change: a `flip`
  horizontal or vertical for a mirror, or a `turn` 90, 180 or 270 clockwise,
  never both, maybe with a `swap` of colours. The statement uses `show` ask.
  Letters stand at the positions left, centre and right, or along the top row,
  and are those that look the same in a mirror at the side (A, H, I, M, O, T, U,
  V, W, X, Y), so the word in the mirror is a row of real letters in another
  order. The options are picture options (`choices`), figure scenes with `show`
  result, each the card after its own change, or a card written out. Two options
  alike are refused, and a thing or a letter turned or mirrored counts as alike:
  options differ in where the colours, dots and letters stand, never only in
  which way one faces.
- tiles draws a square tile, `layout` row: for `turned-tile`, one tile in the
  statement; for `quarter-turns`, two tiles with `label` A and B. A tile has a
  `fill` and a pattern of `parts` (corner, wedge, quarter, half, diagonal) and
  `links` (lines or arcs from edge to edge), each in a colour, made so that the
  tile looks different after every quarter turn and its mirror image is no turn
  of it. No dots and no `thing` on a tile: the alt names a thing's turn. The
  options of `turned-tile` are picture options, `tiles` scenes of one tile each.
- fold draws a `sheet` (`rows`, `cols`, `color`, `grid`), its `folds`, one or
  two, named by the half that moves, `holes` at places of the folded sheet (or
  `cuts`), `show` ask or steps, never result or unfolded; the options are
  picture options, fold scenes of the same sheet, with its size, colour and
  grid, with no folds, `show` unfolded, and the holes of that option. Two
  options that open the same are refused.
- overlay draws two or three clear cards of one grid (`rows`, `cols`, at most 4
  by 4), each with a `label` and `marks`, one of them with a `flip` or a `turn`
  that the sign under it shows; `show` ask or cards. The options are overlay
  scenes of the same `rows` and `cols` with `show` together, the view alone as
  one card: its first card holds the view's marks, its second card none.
- choices draws the picture options (A)–(E), one scene each.
- Never drawn in the statement: the result of the change, the unfolded sheet,
  the view of the cards together, the second tile of `turned-tile`. The
  solution picture shows the figure scene with `show` both, the fold scene with
  `show` result, the overlay with `show` result, or the tile beside its turned
  copy with an arrow for each quarter turn.
- Read-off: the topic has no read-off question. The alts say the card, the
  tile, the folds and the cards as they are, and the change by its name; never
  its result, nor how many quarter turns lie between two tiles.
- Every task shows its picture; its scene is read by the solver.

## Questions
- `mirror-image` (figure): which picture option is the card in the mirror, flipped as the scene's `flip` says (horizontal for a mirror at the side, vertical for one above or below), its colours switched too if a `swap` says so, every part moved together, a thing or a letter drawn mirrored in the key option; question members none; givens none; reads the scene's `card`, `flip` and `swap` — a scene with `show` "ask", a flip and no turn — and the picture options (`choices`), each a `figure` scene with `show` "result"; answers `{letter}` of a picture option. Refused: a card that looks the same after its flip, and two options that look the same, a thing or a letter turned or mirrored counting as the same. A scene-less task is refused.
- `turned` (figure): which picture option is the card after the scene's `turn`, 90, 180 or 270 clockwise, its colours switched too if a `swap` says so, every part moved together; question members none; givens none; reads the scene's `card`, `turn` and `swap` — a scene with `show` "ask", a turn and no flip — and the picture options, each a `figure` scene with `show` "result"; answers `{letter}`. The same refusals as `mirror-image`. A scene-less task is refused.
- `unfolded` (fold): which picture option is the sheet opened again, a hole in each layer the punch went through, every hole and cut mirrored at each fold; question members none; givens none; reads the `sheet`, each of its `folds`, `holes` and `cuts` — a sheet folded at least once, punched or cut, with `show` "ask" or "steps" — and the picture options, each a `fold` scene with `show` "unfolded"; answers `{letter}`. Two options that open the same are refused. A scene-less task is refused.
- `seen-together` (overlay): which picture option is what is seen through the cards laid in order, the first at the bottom, each flipped or turned as it says before it is laid, the upper mark seen where two lie on each other; question members none; givens none; reads every card — a scene with `show` "ask" or "cards" — and the picture options, each an `overlay` scene with `show` "together"; answers `{letter}`. Two options with the same view are refused. A scene-less task is refused. In this topic one card at least is flipped or turned; cards laid as drawn are layers.
- `turned-tile` (tiles, a solver picture-kit is to build): which picture option is the statement's tile turned. Question members none. Givens `{"turn": 1}`, `{"turn": 2}` or `{"turn": 3}`, the quarter turns the way clock hands go that the statement names (for a hexagon tile, sixth turns 1 to 5), or none: then the option that is the tile turned by any number of quarter turns, the others being its mirror image or other tiles. Reads the statement scene — `tiles` of exactly one tile, plain or with `parts` and `links`, `layout` row, not `ask` or `empty`, its own `turn` counted in — and the picture options (`choices`), each a `tiles` scene of one tile of the same `shape`; compares tiles by how they look drawn, each part and line with its colour at its turned place, as the pattern solver does, so two tiles that look the same are the same. Answers `{letter}` of the one option that looks like the tile turned. Refused: a scene of more or fewer than one tile, or a tile with dots or a `thing`; with `turn`, a tile that looks the same after that turn; without `turn`, an option that looks like the tile unturned, or a tile that looks the same after some turn; two options that look the same; none or two options that are right; options of another shape or of more than one tile. A scene-less task is refused.
- `quarter-turns` (tiles, a solver picture-kit is to build): how many quarter turns the way clock hands go, the fewest, take the first tile of the scene to the second; question members none; givens none. Reads the statement scene — `tiles` of exactly two square tiles, `layout` row, each plain or with `parts` and `links`, its own `turn` counted in — and compares them by how they look drawn. Answers `{number}`, 1, 2 or 3, so number options. Refused: a hexagon tile; a scene of more or fewer than two tiles; a second tile that is no turn of the first (its mirror image, or another tile); two tiles that look the same; a tile that looks the same after a half or a quarter turn, which would give two answers; a tile with dots or a `thing`. A scene-less task is refused.

## Not allowed
- a turn and a mirror at once on one card, or more than two folds;
- a mirror image of a single letter or digit as the key step: options never differ only in which way a letter faces, and the solver takes them for the same picture;
- letters that change in a mirror at the side (B, C, D, E, F …) in a word held to a mirror; a real word that names a person, a brand or a place;
- a mirror held to a clock, a face of numbers, or a digit: no solver of the topic reads them;
- two options that show the same picture, or an option that is right by another reading (a mirror below the card when the statement says it stands at the side);
- a card or a tile that looks the same after its change, so that two options are both right;
- a tile with dots or a thing for `turned-tile` or `quarter-turns`, or a tile whose mirror image is one of its turns;
- an option sheet of another size, colour or grid than the statement's, or an option view of another size than its cards;
- a pile of sheets or clear cards laid as drawn: that is layers.
