---
id: rules
title: Number chains, forwards and back
prerequisites: [digits, patterns]
kinds: [machine, states]
picture: 70
solver: [machine, states]
questions: [output, input, value, op, after, before, length-after, count-after]
read_off: []
answer: both
limits: {asks:before: {most: 0, until: 3}}
---

## Idea
A rule is given, and the learner follows it, forwards or back. A number machine takes a number in, each box adds, takes away, doubles or halves it in turn, and a number comes out. Grade 2 runs it with numbers up to 100, across tens, through two or three boxes. The olympiad step of the grade is going back from the end. "I think of a number, add 15, take away 8 and get 30" is a machine worked backwards. The learner starts from what came out, does the opposite of each box, and takes the last box first. A walk along arrows round a ring of places is a rule too. After many moves the walker comes round again, so 14 moves round 6 places are 2 moves. Going back, the learner finds where a walk started. Cards of rules change every bead of a row at once, two or three times. Finding the rule of a row is patterns; jumping by "every other" is alternation.

## The learner can
- run a number through one to three boxes that add or take away up to 50, or double or halve, within 100;
- add and take away across a ten in a box: 45 and 27 more is 72;
- undo a machine: start from what comes out, do the opposite of each box, last box first — "add" becomes "take away", "double" becomes "halve";
- find what a box does from the numbers on both sides of it;
- find the number between two boxes from either end;
- run a machine again on what came out, two or three times;
- follow arrows round a ring of up to six places, take away whole rounds, and say where a long walk stops;
- walk back round a ring to say where a walk started;
- change every bead of a row by a card, all at once, two or three times, and count what the row holds.

## Harder
- one box → two boxes → three boxes
- what comes out → what is in the middle → what a box does → what went in
- adding and taking away within a ten → across a ten → a box that doubles or halves
- going back through boxes that add or take away (the order does not matter) → through a box that doubles or halves (the order matters)
- a machine drawn → a number chain told in words ("I think of a number …"), a hidden machine
- a machine run once → its output going in again, two or three runs
- a walk of up to 6 moves → a walk of 10 to 50 moves round the ring → a walk back to its start (difficulty 4 and 5)
- one card, one step → two cards, two or three steps

## Examples
1. **Difficulty 1.** "What number comes out of the machine?"
   Picture: `machine`, one chain: 36 goes in, a box "+20", a box "-5", the tile out "?".
   Answer: 51. Options: 21, 50, 51, 56, 61.
   Trap: 56 (stopped-early: stops after the first box); 61 (wrong-operation: adds the 5 too); 21 (wrong-operation: takes 20 away and adds 5); 50 (off-by-one: counts back one too many).
   Given: `{"ask": "output"}`, no givens; number options.
2. **Difficulty 2.** "What does the box with "?" do?"
   Picture: `machine`, one chain: 45 goes in, a box "?", 72 comes out.
   Answer: "+27". Options: "+27", "+33", "-27", "+17", "+28".
   Trap: "+33" (smaller-from-larger: takes 4 from 7 and 2 from 5, digit by digit); "-27" (wrong-operation: the number grows, so the box adds); "+17" (missed-carry: counts on from 45 and drops the ten it crosses); "+28" (off-by-one: counts on one too many).
   Given: `{"ask": "op"}`, no givens; text options "+27", "+33", "-27", "+17", "+28", as a box writes them.
3. **Difficulty 3.** "Tom thinks of a number. He adds 15 to it. Then he takes away 8. He gets 30. Which number did Tom think of?"
   No picture. Hidden scene: `machine`, one chain: the tile in "?", a box "+15", a box "-8", 30 comes out. Solution picture: the same chain filled in, 23, 38, 30.
   Answer: 23. Options: 22, 23, 37, 38, 53.
   Trap: 37 (wrong-operation: runs the boxes forwards again from 30); 53 (wrong-operation: adds both numbers on the way back); 38 (stopped-early: undoes only the last box); 22 (off-by-one).
   Given: `{"ask": "input"}`, no givens; number options.
4. **Difficulty 4.** "Which number went into the machine?"
   Picture: `machine`, one chain: the tile in "?", a box "+6", a box "double", 40 comes out.
   Answer: 14 (40 halved is 20; 20 take away 6 is 14). Options: 14, 17, 20, 34, 74.
   Trap: 17 (undid-from-the-start: takes 6 from 40 first, then halves); 20 (stopped-early: undoes only the double); 74 (wrong-operation: doubles again on the way back); 34 (skipped-a-step: undoes the "+6" and forgets the double).
   Given: `{"ask": "input"}`, no givens; number options.
5. **Difficulty 5.** "A bee flies along the arrows, one place a move. It makes 14 moves and stops at the place with two rings. Where did it start?"
   Picture: `states`, a ring of six places, house → tent → castle → mountain → island → tree → house, one arrow out of each; the castle has a double ring (`ends`).
   Answer: house (12 moves are two whole rounds back to the castle; 2 more back reach the house). Options: house, island, tent, tree, castle.
   Trap: island (reversed-relation: walks 2 moves on from the castle, not back); castle (stopped-early: takes away the two rounds and forgets the 2 moves left); tent (off-by-one: walks back 13 moves); tree (off-by-one: walks back 15 moves).
   Given: `{"ask": "before", "steps": 14}`, no givens; thing options `place.house`, `place.island`, `place.tent`, `nature.tree`, `place.castle`.

## Mistakes
- wrong-operation: on the way back does a box again instead of its opposite — adds where it must take away, doubles where it must halve —, runs the boxes forwards from the end, or doubles what a card does not.
- undid-from-the-start: works back through a machine from its first box, not its last, so a double and an add are undone in the wrong order.
- stopped-early: gives the number after the first box, or undoes only one box, or takes away the whole rounds of a walk and forgets the moves left.
- skipped-a-step: leaves a box or a step out in the middle.
- off-by-one: counts on one too few or too many, or makes one move or step too many or too few.
- smaller-from-larger: takes away digit by digit, the smaller digit from the larger, so 72 − 45 gives 33.
- missed-carry: crosses a ten and drops it, so 45 and 27 more makes 62.
- reversed-relation: walks on where the walk goes back, or back where it goes on.
- number-from-text: answers with a number the machine, the row or the statement already shows.
- changed-one-only: changes only the first bead a card speaks of, not every one.
- answered-other-question: counts every bead where the question asks for the red ones, or the other way round.

## Ways
- point: puts a finger on each box or bead in turn and says what happens to it. Good for every task.
- work-backwards: starts from what comes out and does the opposite of each box, last box first. The goal for "what went in" and for a walk back.
- try: puts the number found back into the machine and runs it forwards to check it. Good after every walk back, and for what a box does.
- draw: writes the chain as boxes and arrows, then writes the numbers in as they are found; or writes the row again under the last one after each step. Good for chains in words and for cards.
- mark-off: ticks each box or each move once it is done. Good for three boxes and for walks.
- look-for-pattern: sees that a walk round a ring of six places comes back every 6 moves, takes away whole rounds, 6 and 6, and walks only the moves left. Good for long walks.

## How to explain
Say each box aloud as you go: "45, add 27, 72". To find what went in, walk the machine backwards. Start at the number that came out and go right to left. At each box, do the opposite: "add 6" becomes "take away 6", "double" becomes "halve". Take the last box first, as you would take off your coat before your jumper. Then check: put your number in and run the machine forwards. For a walk round a ring, every 6 moves the bee is back where it was. So take away whole rounds of 6, and walk only the moves that are left.

## Pictures
- `machine` draws one chain read from the left: `ops`, one to three boxes, each "+n" or "-n" with n from 1 to 50, or the word "double" or "halve"; `values`, the number in, the numbers between boxes and the number out, `null` for a tile not drawn and "?" where the question asks; or one box "?" for `op`. Every number in, between and out, drawn or not, is from 0 to 100. A box "double" takes a number up to 20 or a whole number of tens up to 50; a box "halve" takes an even number up to 20 or a whole number of tens up to 100 (30 halves to 15). The machine of a task in words is its hidden scene, the statement telling every box in order.
- `states` draws a ring of three to six places, each with one arrow out and one arrow in, things a child knows (places, flowers, animals' homes); `start`, the arrow into the place a walk starts at, for `after`; or `ends`, one place with a double ring, where the walk stopped, for `before`. Never both on one ring.
- `states` draws cards of rules in mode "all": one or two cards, each from one thing to two or three, and `word`, the row they start from, two to four things.
- The alt says each box, each number shown, each place and arrow, the start or the double ring, and each card; it never says a number the question asks, the row after a step or where a walk stops. No question is read off.
- Never drawn: the number asked, the row after a step, the path of a walk. No picture options: the topic has no `choices`, so `after` with cards, whose options are pictures, is not asked.
- About three tasks in ten go without a picture: a number chain told in words ("Ana thinks of a number …"), or a walk told in words round a ring the statement lists. Each keeps its machine or ring as the hidden scene: both solvers answer no task without a scene.
- The solution picture draws the chain with every tile filled, the rows one under another, or the ring with the moves of the last part of the walk numbered.

## Questions
- `output` (machine): what comes out when the number in goes through every box in turn; question `{"ask": "output"}`, or `{"ask": "output", "times": 2}` where what comes out goes in again (`times` 1 to 10; grade 2 uses 1 to 3), and `chain` left out, as the scene has one; givens `{"input": n}` where the tile in is drawn empty, else none; reads every box and tile; refuses a "?" anywhere but the tile out; the answer is a {number}, so number options.
- `input` (machine): the number that goes in when the number out comes out, every number the chain shows kept; question `{"ask": "input"}`; givens `{"output": n}` where the tile out is drawn empty, else none; reads every box and tile; the tile in shows "?"; tries every number from 0 to 99 999 and proves none where two or none fit; the answer is a {number}, so number options.
- `value` (machine): the number in the tile "?" between two boxes, or in the tile in or out; question `{"ask": "value"}`; givens none; reads every box and tile, the number in shown where the "?" is not the tile in; the answer is a {number}, so number options.
- `op` (machine): what the box "?" does, as a box writes it: "+27", "-8", "double", "halve"; question `{"ask": "op"}`; givens none; reads every tile and box, no tile showing "?"; picks among the texts the task offers, so exactly one offered text may fit: never offer "double" beside "+20" for 20 going to 40; the answer is a {text}, so text options written as a box writes them.
- `after` (states): in a ring where every place has one arrow out, the place a walk from the start stands at after `steps` moves; question `{"ask": "after", "steps": 14}` (grade 2: 1 to 50); givens none; reads every place and arrow and the start; the answer is a {thing}, so thing options as the scene writes the places.
- `before` (states, to build): in a ring where every place has exactly one arrow out and one arrow in, the place a walk started at when it made `steps` moves and stopped at the one place with a double ring; question `{"ask": "before", "steps": 14}`, `steps` 1 to 100; givens none; reads every place and arrow and `ends`, which names exactly one place; refuses a `start` arrow (the start is what it asks), a place with two arrows in or none, a strip, and cards; walks back along the arrows from the double ring; the answer is a {thing}, the place, so thing options as the scene writes the places.
- `length-after` (states): with cards in mode "all", how many things the row holds after `steps` steps; question `{"ask": "length-after", "steps": 3}` (1 to 40; grade 2 uses 1 to 3); givens none; reads every card and the row; the answer is a {number}, so number options.
- `count-after` (states): with cards in mode "all", how many of the thing `of` the row holds after `steps` steps; question `{"ask": "count-after", "steps": 3, "of": {"ball": "red"}}`, `of` a thing a card or the row shows; givens none; the answer is a {number}, so number options.

## Not allowed
- a sign × or ÷, or a box that multiplies or divides; doubling and halving are the words "double" and "halve" alone;
- a number above 100 or below 0 in any tile of a machine, drawn or not, or a box that adds or takes away more than 50;
- a double of more than 20 that is not a whole number of tens, a half of an odd number, or a half of a number above 20 that is not a whole number of tens;
- more than three boxes, or a machine run more than three times;
- `before` below difficulty 4;
- a walk of more than 50 moves, or a ring of more than six places, or a ring with a start and a double ring at once;
- more than two cards, more than three steps, or a row of more than 24 things after the steps;
- a card that makes a thing vanish;
- picture options of any kind: the topic draws no `choices`.
