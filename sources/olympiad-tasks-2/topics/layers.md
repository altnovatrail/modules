---
id: layers
title: What lies on top
prerequisites: []
kinds: [layers, overlay, choices]
picture: 100
solver: [layers, overlay]
questions: [layer-order, seen-together]
read_off: []
answer: choice
---

## Idea
Sheets of paper are dropped on a table one after another, each covering part of
what lies under it; or clear cards with coloured squares are laid on each other,
edges matching. The learner reads which lies on which: which sheet was put down
first, last, second or third, and what is seen through the clear cards, where
only the upper colour shows wherever two marks meet. The olympiad steps are to
join many "lies on" facts into one order, as the bottom sheet is the one that
lies on no other; to count places from the right end of the pile; to see that a
pile may leave two sheets either way, so that it cannot be told; and to see that
a mark that covers only half a square leaves the other half of the mark under it
in sight. Turning or flipping a card before it is laid is mirror-and-turn; here
every card is laid as it is drawn.

## The learner can
- see where one sheet's edge lies across another: that sheet is on top of it;
- say which sheet lies on no other (the first one put down) and which lies under no other (the last);
- join two or three "lies on" facts into one order, from the bottom up;
- take the top sheet away in the mind and ask again which is on top now;
- count places in the pile from the bottom, first, second, third, not from the top;
- see when two sheets never touch, so either may have come first;
- lay two or three clear cards together in the mind, square by square, the upper colour winning where two meet;
- see that half a square on the upper card leaves the other half of the lower mark showing.

## Harder
- three sheets → four → five or six
- sheets in a staircase → sheets placed unevenly, of different shapes
- the top sheet → the bottom sheet → the second or the third from the bottom
- every place decided → a place two sheets may take, "It cannot be told" the key (difficulty 4 and 5)
- two clear cards, marks that do not meet → two cards whose marks meet → three cards
- whole squares → half squares and shapes in the squares
- a 3 by 3 card → a 3 by 4 or a 4 by 4 card

## Examples
1. **Difficulty 1.** "Jonas dropped coloured sheets of paper on the table, one by one. Which sheet did he drop last?"
   Picture: layers — five rectangles put down in this order: yellow (`at` [0, 0], `size` [10, 5]), blue ([7, 2], [5, 9]), red ([2, 3], [8, 6]), green ([0, 7], [9, 5]), purple ([6, 10], [8, 4]); no labels.
   Answer: purple.
   Options: yellow, blue, red, green, purple (option words).
   Trap: yellow (reversed-relation: names the sheet at the bottom); green (stopped-early: sees green lie on red and blue and stops, though purple lies on green).
   Given: `{"ask": "layer-order"}`, givens `{"place": "last"}`; options text "yellow", "blue", "red", "green", "purple".
2. **Difficulty 2.** "Sara puts clear card 2 on top of card 1. Where two squares meet, only the top colour shows. What does she see?"
   Picture: overlay — 3 rows by 3 columns, `show` ask; card 1 (label 1) red squares at [1, 1], [2, 2] and [3, 1]; card 2 (label 2) blue squares at [1, 3], [2, 2] and [3, 1]. Options: choices of five overlay scenes of 3 by 3, `show` together, each the view as one card (its first card holds the view's marks, its second card none): A red [1, 1], [2, 2], [3, 1], blue [1, 3]; B red [1, 1], [3, 1], blue [2, 2], [1, 3]; C red [1, 1], blue [2, 2], [3, 1], [1, 3]; D red [1, 1], blue [2, 2], [1, 3]; E red [1, 1], [2, 2], [3, 1].
   Answer: C.
   Options: A, B, C, D, E.
   Trap: A (reversed-relation: takes card 1 for the upper card where the squares meet); E (one-clue-only: sees card 1 alone).
   Given: `{"ask": "seen-together"}`, givens none; picture options (A)–(E), each an `overlay` scene of 3 by 3 with `show` "together".
3. **Difficulty 3.** "Five paper shapes lie on the table. They were put down one at a time. Which shape was put down second?"
   Picture: layers — in this order: a purple hexagon (`at` [0, 6], `size` [8, 7]), an orange circle ([3, 0], [8, 8]), a green rectangle ([9, 1], [9, 6]), a blue triangle ([7, 5], [8, 8]), a pink rectangle ([12, 7], [7, 6]); no labels. Each lies on the one put down before it.
   Answer: orange.
   Options: purple, orange, green, blue, pink (option words).
   Trap: blue (wrong-end: counts the places from the top of the pile); purple (off-by-one: names the first sheet, one place too early).
   Given: `{"ask": "layer-order"}`, givens `{"place": 2}`; options text "purple", "orange", "green", "blue", "pink".
4. **Difficulty 4.** "Theo lays clear card 2 exactly on card 1. Some squares are only half coloured. What does he see?"
   Picture: overlay — 3 rows by 3 columns, `show` ask; card 1 (label 1) yellow squares at [1, 1] and [3, 1], a green square at [2, 2]; card 2 (label 2) the blue top-left half (`part` nw) of [1, 1], blue squares at [2, 2] and [3, 3]. Options: choices of five overlay scenes of 3 by 3, `show` together, each the view as one card: A blue [1, 1], [2, 2], [3, 3], yellow [3, 1]; B blue nw half of [1, 1] and yellow se half of it, blue [2, 2], [3, 3], yellow [3, 1]; C yellow [1, 1], [3, 1], green [2, 2], blue [3, 3]; D blue nw and yellow se halves of [1, 1], green [2, 2], yellow [3, 1], blue [3, 3]; E blue nw and yellow se halves of [1, 1], blue [2, 2], [3, 3], nothing at [3, 1].
   Answer: B.
   Options: A, B, C, D, E.
   Trap: A (part-for-whole: takes the blue half for a whole blue square, so the yellow under it seems hidden); D (reversed-relation: takes the green square of card 1 for the upper one).
   Given: `{"ask": "seen-together"}`, givens none; picture options (A)–(E), each an `overlay` scene of 3 by 3 with `show` "together".
5. **Difficulty 5.** "Four sheets lie on the table. Which sheet was put down first?"
   Picture: layers — in this order: a blue rectangle (`at` [0, 0], `size` [7, 7]), a yellow rectangle ([12, 0], [7, 7]), a red rectangle ([5, 3], [9, 6]), a green circle ([6, 7], [7, 7]); no labels. The red sheet lies on the blue one and on the yellow one, the green one on the red one; the blue and the yellow sheets never touch.
   Answer: It cannot be told (the blue or the yellow sheet may have come first).
   Options: blue, yellow, red, green, It cannot be told.
   Trap: blue (guessed-undecided: picks one of the two sheets that may each be first); green (reversed-relation: names the sheet on top).
   Given: `{"ask": "layer-order"}`, givens `{"place": "first"}`; options text "blue", "yellow", "red", "green", and `{"undecided": true}`.

## Mistakes
- reversed-relation: takes the lower sheet or card for the upper one, or names the top of the pile for the bottom.
- wrong-end: counts the places of the pile from the top instead of from the first sheet put down.
- off-by-one: lands one place too early or too late when it counts up the pile.
- stopped-early: looks under or over one sheet only and answers, though another sheet lies on it.
- one-clue-only: reads one overlap and misses another, as a sheet that lies on two others, or sees one card only.
- missed-case: leaves out a mark of a card, or a sheet that lies between two others.
- half-checked: shows the upper colour at one place where marks meet and the lower colour at another.
- guessed-undecided: picks one of two sheets that may each take the place, instead of "It cannot be told".
- part-for-whole: takes a mark that covers part of a square for one that covers it all, so the colour under its other part seems hidden.

## Ways
- point: puts a finger on each place where two sheets meet and says which lies on which: "red lies on yellow". Good in every task.
- chain: writes the "lies on" facts in one line from the bottom up, "yellow, blue, red, green, purple", and reads the place asked. The goal for places in between.
- work-backwards: finds the sheet on top, takes it away in the mind, and asks again which is on top now, until the pile is gone. Good for piles of five or six.
- draw: draws the clear cards' grid and colours each square with the colour of the upper card that marks it, half squares in halves. The goal for clear cards.

## How to explain
Look at where two sheets meet: the one whose edge you can see lying across the
other is on top. Say it aloud for each pair, "blue lies on yellow", and write the
colours in a line from the bottom up; the first one written is the sheet put down
first. Count the places from that end. If two sheets never touch and nothing tells
which came first, then it cannot be told. For clear cards, go square by square:
if only one card has a mark there, you see it; if both do, you see the card on
top; and if the top card colours only half the square, you see its half and the
other half of the mark under it.

## Pictures
- layers draws `sheets` in the order they were put down, the first at the
  bottom, each with `shape` (rectangle, circle, triangle, diamond, hexagon),
  `color`, `at` and `size`, three to six of them. The check proves that every
  overlap shows which sheet lies on top; a scene it refuses is redrawn with the
  sheets overlapping more or kept apart. Unlabelled sheets each have a colour of
  their own, and the answer is the colour's word; no sheet is grey or white,
  whose word or edge a child may misread. Labels ("A", "B") are used only where
  two sheets must share a colour, and then every sheet has one.
- overlay draws two or three clear cards of one grid (`rows`, `cols`, at most 4
  by 4), side by side, each with a `label` "1", "2", "3" and `marks`: a whole
  square, half a square (`part` nw, ne, se, sw) or a shape (circle, star, heart)
  in a square, each with its colour. No card has a `flip` or a `turn` in this
  topic. The statement scene has `show` ask or cards, never result or together.
  The options are picture options, each an overlay scene of the same `rows` and
  `cols` with `show` together, which draws the view alone as one card: its first
  card holds the view's marks, its second card none. A shape may share its square
  only with the same shape, never with a filled square or half, so the view
  never needs a shape on a colour.
- The options of overlay are drawn as a picture of choices, one overlay scene
  for each letter (A)–(E).
- Never drawn in the statement: the view of the cards together, numbers or
  arrows on the sheets of a pile. The solution picture shows the pile with the
  sheets labelled 1, 2, 3 … in the order they were put down, or the cards with
  `show` result.
- Read-off: the topic has no read-off question. The layers alt says, for each
  sheet, which sheets it lies on and under; the order of the pile, a place in
  it, and "it cannot be told" are never in it, so the key step stays the
  child's. The top or the bottom sheet, the place nearest the alt's words, is
  asked only at difficulty 1 and 2. The overlay alt says each card's marks and
  never the view.
- Every task shows its picture. A pile told in words ("the red sheet lies on the
  blue one") suits no task of this topic.

## Questions
- `layer-order` (layers): the sheet put down at a place of the pile; question members none; givens `{"place": "first"}` (at the bottom), `{"place": "last"}` (on top), or a number counted from the first, `{"place": 2}`; reads every sheet; answers `{text}`: the sheet's label or, where the sheets have none, its colour as the palette names it ("red", "purple"), so text options of labels or colour words. Where the overlaps leave the place to two sheets or more, the solver proves no answer and names them, which `{"undecided": true}`, "It cannot be told", matches. Unlabelled sheets of one colour are refused. A scene-less task is refused.
- `seen-together` (overlay): which picture option is what is seen through the cards laid in order, the first at the bottom, the upper mark seen where two lie on each other, part by part of each square; question members none; givens none; reads every card — a scene with `show` "ask" or "cards" — and the picture options (`choices`), each an `overlay` scene with `show` "together"; answers `{letter}` of a picture option. Two options with the same view are refused, and so is a statement scene with `show` "result" or "together". A scene-less task is refused.

## Not allowed
- more than six sheets, more than three clear cards, or a card larger than 4 by 4;
- a pile whose order the overlaps do not decide where the key is a sheet, or "It cannot be told" as the key before difficulty 4;
- an unlabelled pile with two sheets of one colour, or with a grey or white sheet;
- asking the top or the bottom sheet after difficulty 2;
- a card turned or flipped before it is laid: that is mirror-and-turn;
- two options that show the same view, or an option view of another size than its cards;
- a shape on a card where another card has a filled square or half: the kind refuses it;
- a number on a sheet that tells the order, or a statement that says the order in words.
