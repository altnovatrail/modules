---
id: rules
title: Follow the rule
prerequisites: []
kinds: [machine, states, choices]
picture: 100
solver: [machine, states]
questions: [output, input, value, op, after, length-after, count-after]
read_off: []
answer: both
---

## Idea
A rule is given, and the learner follows it step by step. A number machine
takes a number in, each box adds or takes away a number in turn, and a number
comes out. A card of rules turns beads or things into others: "a blue bead
becomes a red bead and a blue bead". A ladybird walks along arrows from flower
to flower. The learner says what comes out, what went in, what a box does, what
the row looks like after two steps, how long it is, and where the ladybird
stops. The olympiad steps are to leave no box or step out, to undo a machine
from its end by doing the opposite, and to change every bead a card speaks of
at once. Finding the rule of a row is patterns; jumping far ahead by "every
other" is alternation; a robot on a board of arrows is paths.

## The learner can
- run a number through one, two or three boxes that add or take away, within 20;
- undo a machine: start from what comes out and do the opposite of each box, last box first;
- find what a box does from the numbers on both sides of it;
- change every bead or thing of a row by a card, all at once, and keep what no card speaks of;
- do two or three steps of a card in turn, and count what the row holds;
- follow arrows from a start, one move at a time, and say where a walk stops.

## Harder
- one box → two boxes → three boxes
- what comes out → what is in the middle → what went in → what a box does
- one card, one step → one card, two steps → two cards, two steps
- a row of two things → of three → of four
- a short walk along arrows → a walk round a ring more than once (difficulty 5)

## Examples
1. Difficulty 1. "What number comes out of the machine?"
   Picture: machine — one chain: 6 goes in, one box "+4", the tile out "?".
   Given: `{"ask": "output"}`, givens none; number options.
   Answer: 10. Options: 2, 6, 9, 10, 11.
   Trap: 2 (wrong-operation: took 4 away); 6 (number-from-text: gave the number
   that goes in); 9 and 11 (off-by-one: counted on one too few or too many).
2. Difficulty 2. "What number comes out at the end?"
   Picture: machine — one chain: 7 goes in, a box "+3", then a box "-2", the tile out "?".
   Given: `{"ask": "output"}`, givens none; number options.
   Answer: 8. Options: 6, 8, 9, 10, 12.
   Trap: 10 (stopped-early: stopped after the first box); 12 (wrong-operation:
   added both numbers); 6 (wrong-operation: took 3 away and added 2); 9
   (off-by-one).
3. Difficulty 3. "12 came out of the machine. What number went in?"
   Picture: machine — one chain: the tile in "?", a box "+5", 12 comes out.
   Given: `{"ask": "input"}`, givens none; number options.
   Answer: 7. Options: 6, 7, 8, 12, 17.
   Trap: 17 (wrong-operation: added 5 again on the way back); 12
   (number-from-text: gave what came out); 6 and 8 (off-by-one).
4. Difficulty 4. "Every blue bead becomes a red bead and a blue bead. How many beads are there after two steps?"
   Picture: states — the card blue → red, blue; the row it starts from: blue, blue;
   mode all.
   Given: `{"ask": "length-after", "steps": 2}`, givens none; number options.
   Answer: 6. Options: 2, 4, 5, 6, 8.
   Trap: 4 (stopped-early: counted after one step); 2 (number-from-text: counted
   the row drawn); 8 (wrong-operation: doubled the whole row each step, the red
   beads too); 5 (off-by-one).
5. Difficulty 5. "The ladybird starts on the daisy. It makes six moves along the arrows. Where does it stop?"
   Picture: states — four flowers in a ring, daisy → tulip → rose → sunflower →
   daisy, an arrow out of each; the start arrow at the daisy.
   Given: `{"ask": "after", "steps": 6}`, givens none; thing options.
   Answer: rose. Options: daisy, tulip, rose, sunflower, leaf.
   Trap: tulip (off-by-one: made five moves); sunflower (off-by-one: made seven
   moves); daisy (stopped-early: stopped after one round); leaf (ignored-condition:
   left the arrows).

## Mistakes
- wrong-operation: adds where a box takes away, adds on the way back where it must take away, or doubles what a card does not.
- stopped-early: gives the number after the first box or the row after the first step.
- skipped-a-step: leaves a box or a step out in the middle.
- off-by-one: counts on one too few or too many, or makes one move or step too many or too few.
- number-from-text: answers with a number the machine or the row already shows.
- changed-one-only: changes only the first bead or thing a card speaks of, not every one.
- answered-other-question: counts every bead where the question asks for the red ones, or the other way round.
- ignored-condition: walks where no arrow goes, or changes a bead no card speaks of.

## Ways
- point: puts a finger on each box or bead in turn and says what happens to it. Good for every task.
- work-backwards: starts from what comes out and does the opposite of each box, last box first. The goal for "what went in".
- draw: writes the row again under the last one after each step. Good for cards and steps.
- mark-off: ticks each box, each bead or each move once it is done. Good for long rules.
- try: puts a number in and runs the machine to check it. Good for what a box does.

## How to explain
Say each box aloud as you go: "seven, add three, ten; take away two, eight".
To find what went in, walk the machine backwards: what came out, then the
opposite of the last box — "add five" becomes "take away five". For a card,
write the row again underneath, bead by bead: every blue bead becomes two
beads, every red bead stays. Do it again for the next step. For the ladybird,
move your finger one arrow at a time and count the moves.

## Pictures
- machine draws one chain read from the left: `ops`, each "+n" or "-n" with n at
  most 10, one to three boxes; `values`, the number in, the numbers between
  boxes and the number out, `null` for a tile not drawn and "?" where the
  question asks; or a box "?" for `op`. Every number in and out of every box
  is from 0 to 20.
- states draws cards of rules in mode "all": `rules`, each from one thing to
  up to three, and `word`, the row they start from, at most four things; or a
  ring of three or four states, each with one arrow out, and a `start`.
- choices draws picture options of a row for `after` with cards: each a states
  scene of a strip alone.
- The alt says each box, each number shown, each card and each arrow; it never
  says a number the question asks or a row after a step. No question is read off.
- Never drawn: the number out when it is asked, the row after a step, the
  path of a walk. The solution picture draws the chain with every tile filled
  in, the rows one under another, or the walk's arrows numbered.
- Every task shows its picture.

## Questions
- `output` (machine): what comes out when the number in goes through every box in turn; question members `chain`, `times` (left out here); givens `{"input": n}` where the tile in is drawn empty, else none; reads every box and tile; the answer {number}.
- `input` (machine): the number that goes in when the number out comes out; question members `chain`; givens `{"output": n}` where the tile out is drawn empty, else none; reads every box and tile; the answer {number}.
- `value` (machine): the number in the tile "?" between two boxes; question members `chain`; givens none; reads every box and tile; the answer {number}.
- `op` (machine): what the box "?" does, as a box writes it, "+3" or "-2"; question members `chain`; givens none; reads every tile and box; the answer {text}, so text options such as "+2", "-2", "+4".
- `after` (states): with a ring of states, the state a walk from the start stands at after `steps` moves, a thing; with cards in mode "all", the letter of the picture option that shows the row after `steps` steps; givens none; reads every arrow, or every card and the row.
- `length-after` (states): with cards in mode "all", how many things the row holds after `steps` steps; givens none; the answer {number}.
- `count-after` (states): with cards in mode "all", how many of the thing `of` the row holds after `steps` steps; givens none; the answer {number}.

## Not allowed
- multiplying, dividing, halving or doubling in a box: only adding and taking away;
- a number above 20 or below 0 anywhere in a machine;
- more than three boxes, more than two cards, more than three steps, or a row of more than 20 things after the steps;
- a robot that turns or steps the way it faces: a walker on a board is paths, with arrows;
- a walk of more than eight moves, or a ring of more than four states;
- a card that makes a thing vanish.
