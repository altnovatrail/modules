---
id: rules
title: Rules and the way back
prerequisites: [equal-groups, patterns]
kinds: [machine, states]
picture: 60
solver: [machine, states]
questions: [output, input, value, op, same, length-after, count-after]
read_off: []
answer: both
limits: {"asks:same": {most: 0, until: 2}}
---

## Idea
A rule changes a number, always in the same way: "× 4, then − 12". Forwards it is a machine with boxes: 8
goes in, 32 comes after the first box, 20 comes out. The new step of grade 3 is the way back through × and
÷, where the order of the boxes decides. From 20 the last box is undone first: 20 + 12 = 32, and only then
32 ÷ 4 = 8. Undoing the first box first gives 20 ÷ 4 = 5 and 5 + 12 = 17, and 17 is too much: even 10 × 4 −
12 is 28, not 20. Every box is undone by its opposite: + by −, × by ÷. A story hides the same machine:
apples shared among baskets, some taken out, a pot that doubles its beans each night. A rule can also be
found: from 3 to 21 may be "+ 18" or "× 7", and only a second pair of numbers, 5 to 35, decides. Two
machines may be compared, for the number that gives the same out of both, and cards that change every bead
at once are a rule too, followed in a table. Grade 2 keeps + and −, "double" and "halve" to 100, and walks
round a ring of places. A row that grows or repeats is patterns' or remainders'. "A third of" as the name of
a part is fractions'.

## The learner can
- run a number through two or three boxes with +, −, × and ÷ within 1000;
- undo a machine from its last box to its first, each box by its opposite, and check it forwards;
- turn a story of steps into boxes, write them in order, and go back from the end;
- find the box that is hidden, from the numbers on both sides or from two pairs of numbers;
- run the same boxes two or three times in a row, forwards or back;
- compare two machines in a table until both give the same number;
- count beads after four or five steps of cards by a table, not by drawing every bead.

## Harder
- forwards through × and + or − (1) → back through two boxes (2, 3) → back through three boxes, × and ÷
  among them (3, 4) → back through the same two boxes three times (5)
- a machine drawn → a story told in its order (2, 3) → a story told from its end, "at the end there are …"
  (3, 4)
- a hidden box from the numbers beside it (1, 2) → from two pairs of numbers, one box (2, 3) → from two
  pairs, one of two boxes, and then a third number goes in (4)
- one machine → two machines, the same number in and out (3 with small numbers, 4, 5)
- cards for two colours, four steps, how many beads in all (2) → four or five steps, one colour asked (3, 4)
- numbers to 100 (1, 2) → to 1000, with whole tens and hundreds (3 to 5)
- the pool, about: 2 tasks forwards, 7 back through a drawn machine or a thought number, 5 stories, 3 hidden
  boxes, 2 pairs of machines, 2 of cards, the reference tasks among them.
- stories, each used once: apples in baskets, seats in rows, stickers in an album, seeds in pots, a magic
  pot, buns on trays, a number a friend thinks of, a robot that paints tiles, beads on strings, water lilies
  on a pond.

## Examples
1. **Difficulty 1.** "The number 8 goes into the machine. Which number comes out?"
   Picture: `machine`, one chain: 8 goes in, a box "×7", a box "-18", the tile out "?". Solution: the chain
   with 8, 56 and 38.
   Answer: 38 (8 × 7 = 56, 56 − 18 = 38). Options: 31, 38, 46, 48, 56.
   Trap: 56 (stopped-early: stops after the first box); 31 (times-slip: takes 49 for 8 × 7); 46 (times-slip:
   takes 64 for 8 × 7); 48 (missed-carry: takes 18 from 56 and forgets the ten it opened).
   Given: `{"ask": "output"}`, no givens; number options.
2. **Difficulty 2.** "Which number went into the machine?"
   Picture: `machine`, one chain: the tile in "?", a box "×4", a box "-12", 20 comes out. Solution: the
   chain with 8, 32 and 20.
   Answer: 8 (20 + 12 = 32, 32 ÷ 4 = 8). Options: 5, 8, 17, 32, 68.
   Trap: 32 (stopped-early: undoes only the last box); 17 (undid-from-the-start: shares by 4 first, then
   adds 12); 5 (skipped-a-step: undoes the ×4 and leaves out the −12); 68 (not-undone: runs the boxes
   forwards again from 20).
   Given: `{"ask": "input"}`, no givens; number options.
3. **Difficulty 3.** "Nora shares her apples equally among 6 baskets. Then she takes 3 apples out of one
   basket. Now there are 5 apples in that basket. How many apples did Nora share?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", a box "÷6", a box "-3", 5 comes out.
   Solution: the chain with 48, 8 and 5.
   Answer: 48 (5 + 3 = 8, 8 × 6 = 48). Options: 8, 30, 33, 42, 48.
   Trap: 8 (stopped-early: gives one basket before the 3 were taken); 30 (skipped-a-step: 5 × 6, leaves out
   the 3); 33 (undid-from-the-start: 5 × 6 first, then adds 3); 42 (times-slip: takes 7 × 6 for 8 × 6).
   Given: `{"ask": "input"}`, no givens; number options.
4. **Difficulty 4.** "The same number goes into machine A and machine B. The same number comes out of both.
   Which number goes in?"
   Picture: `machine`, two chains: A, the tile in "?", boxes "×5" and "-8"; B, the tile in "?", boxes "×3"
   and "+10"; the tiles out empty. Solution: both chains with 9 in and 37 out.
   Answer: 9 (A: 9 × 5 = 45, 45 − 8 = 37; B: 9 × 3 = 27, 27 + 10 = 37). Options: 4, 5, 9, 18, 37.
   Trap: 37 (stopped-early: gives what comes out, not what goes in); 18 (stopped-early: 8 + 10 is what the
   two extra times the number make, still to be halved); 5 (skipped-a-step: leaves out the −8, so two times
   the number is 10); 4 (skipped-a-step: leaves out the +10, so two times the number is 8).
   Given: `{"ask": "same"}`, no givens; number options.
5. **Difficulty 5.** "Every night a magic pot doubles the beans in it. Every morning Tilo takes out 80
   beans. On the third morning he takes the last 80 beans, and the pot is empty. How many beans were in the
   pot before the first night?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", boxes "×2", "-80", "×2", "-80", "×2",
   "-80", 0 comes out. Solution: the chain with 70, 140, 60, 120, 40, 80 and 0.
   Answer: 70 (0 + 80 = 80, 80 ÷ 2 = 40; 40 + 80 = 120, 120 ÷ 2 = 60; 60 + 80 = 140, 140 ÷ 2 = 70). Options:
   40, 60, 70, 140, 240.
   Trap: 40 (stopped-early: goes back one day only); 60 (skipped-a-step: goes back two days of three); 140
   (undid-from-the-start: halves first and then adds 80, each day); 240 (skipped-a-step: 3 × 80, leaves out
   the doubling).
   Given: `{"ask": "input"}`, no givens; number options.

## Mistakes
- undid-from-the-start: goes back through the boxes from the first, not from the last, so × and + are undone
  in the wrong order.
- not-undone: goes back with the same signs: multiplies again where it must share, takes away again where it
  must add.
- skipped-a-step: leaves out a box, a step of the story or one whole round.
- stopped-early: gives a number between two boxes, or what comes out where the question asks what goes in.
- times-slip: takes the neighbour of a fact: 7 × 6 for 8 × 6.
- missed-carry: loses the ten made or opened when a box adds or takes away: 56 − 18 as 48.
- one-clue-only: finds a hidden box that fits the first pair of numbers and does not try it on the second.
- changed-one-only: changes only the first bead a card speaks of, not every one.

## Ways
- work-backwards: starts from what comes out and undoes each box by its opposite, the last box first. The
  goal of the topic.
- make-a-table: writes a line for each number tried in two machines, or for each step of the cards, and
  reads where it fits.
- try: puts the number found in and runs the boxes forwards. Good after every way back.
- point: puts a finger on each box and says what it does. Good for forwards, and for a story turned into
  boxes.
- look-for-pattern: asks what is the same from in to out in both pairs of numbers. Good for a hidden box.

## How to explain
First draw the story as boxes, in the order things happen. Then stand at the end and walk home. Think of
socks and shoes: you put the shoes on last, so you take them off first. The last box is undone first, and
each box by its opposite: adding by taking away, multiplying by sharing. Write the number you have after
every box, so that no box is forgotten. When you reach the start, do not stop yet. Put your number in and
walk forwards through the boxes. If the end is right, so is your number. If a box is hidden, a rule must fit
every pair, not only the first.

## Pictures
- `machine` draws one or two chains read from the left: `ops`, the boxes, "+n", "-n", "×n" or "÷n";
  `values`, the number in, the numbers between boxes and the number out, `null` for a tile left empty and
  "?" where the question asks. One to three boxes are drawn; a story of rounds may hide up to six. Two
  chains carry labels, "A" and "B" for two machines, "1" and "2" for one machine used two times, both then in
  one `color`, for the second is drawn in another by itself.
- `states` draws cards of rules in mode "all": one or two cards, each from one bead or shape to two or
  three, and `word`, the row at the start, one to four things. Where a colour has no card, `kept: true`, so
  that the picture says the rest of the row stays; without it the picture says every bead changes.
- The words of the picture tell each box, each number shown and each card, never a number between boxes that
  is not drawn, nor the row after a step. The scene shows a number between two boxes only where the question
  cannot be answered without it, since it gives a step away. No question is read off.
- About four tasks in ten have no picture: a story, or a number somebody thinks of. The statement tells
  every box in order and the machine is the hidden scene.
- The solution picture draws the chain with every tile filled, or the row after the first steps, a `strip` with no
  cards beside it, for beside them the picture calls it "Start"; the table of beads is told in the solution's words.

## Questions
- `output` (machine): what comes out when the number shown goes in; `times`, 1 to 3 here, runs the machine
  again on what came out; givens `{"input": n}` only where the tile in is empty; reads every box and tile;
  the answer {number}.
- `input` (machine): what went in; the tile in shows "?"; givens `{"output": n}` only where the tile out is
  empty; reads every box and tile, tries every number to 99,999, and proves nothing where two or none fit;
  the answer {number}.
- `value` (machine): the number in the tile "?" in any place of the chain; no givens; the answer {number}.
- `op` (machine): what the box "?" does; no givens; the answer {text} among the texts offered, as a box
  writes them, "×7", "-18", with the hyphen, for "−18" is read as no box; no two offered may fit.
- `op` and `output` with `both: true` (machine), in place of `chain` and `times`: one machine used two times.
  The scene has two labelled chains with the same boxes in the same order, one box "?" in the same place of
  each, and the numbers in and out shown. `{"ask": "op", "both": true}`, no givens: the answer is the {text}
  of the one operation, among the texts offered, that, put in both boxes, makes both chains agree with every
  number they show. `{"ask": "output", "both": true}`, givens `{"input": n}`, n from 0 to 99,999, a third
  number: every operation a box can write — + and − 1 to 1000, × and ÷ 2 to 100, and the words — that fits
  both chains is run on n, and the answer is the {number} they all give, so that "×2" and "double" are no two
  answers. Both chains are read, every box and tile. Refused: `both` with `chain` or `times`, one chain, chains
  whose boxes differ, no box "?", an empty tile or "?" in or out, `op` with no texts offered; and the picture
  draws no box "?" that + or − 1 to 100, × or ÷ 2 to 12 and the words do not fit. No proof when no operation
  fits both chains, when two texts offered do, when those that fit give n different numbers, or when one of
  them cannot run n; so the two pairs of numbers must differ: 5 to 100 drawn two times fits "+95" and "×20".
  Example: 3 → ? → 21 and 5 → ? → 35, texts "×7", "+18", "+30", "×6", "×5": the answer is "×7"; with
  `{"ask": "output", "both": true}` and `{"input": 8}` it is 56.
- `same` (machine): the number that goes into both machines and comes out of both the same; two chains, the
  tiles in "?" or empty; no givens; reads every box and tile, and proves nothing where two or none fit; the
  answer {number}.
- `length-after`, `count-after` (states): with cards in mode "all", how many things the row holds after
  `steps` steps, or how many of the thing `of`; `steps` 4 or 5 here; no givens; reads every card and the
  row; the answer {number}.

## Not allowed
- a task of one box, or of + and − alone: they are grade 2's; the words "double" and "halve" in a box: write
  "×2", "÷2";
- "a third of", "a quarter of" or "half of" in a story: the story shares equally among so many;
- × or ÷ outside the times tables but for whole tens and hundreds; a number above 1000 on the way; a share
  with something left over;
- more than three boxes drawn, more than three rounds, or six boxes below difficulty 5;
- `same` below difficulty 3, or two machines whose shared number is above 20;
- a ring of places with arrows, or the thing at a far place of a row: remainders'; a figure that grows:
  patterns';
- cards with more than two colours, fewer than four steps, which are grade 2's, more than five, or more than
  100 things at the end;
- a hidden box offered with two texts that fit, such as "×2" beside "+8" for 8 going to 16;
- a story of money lost, or of something taken from a child against their wish.
