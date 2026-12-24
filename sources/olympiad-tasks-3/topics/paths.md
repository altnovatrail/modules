---
id: paths
title: Routes and commands
prerequisites: []
kinds: [commands, streets, grid, choices]
picture: 90
solver: [commands, streets, grid]
questions: [ends-at, faces-at-end, which-program, shortest-length, least-total, fewest-steps]
read_off: []
answer: both
limits: {board-side: 7, arrows: 12, arrows-in-frame: 6, repeat-frames: 1, "asks:least-total": {most: 0, until: 3}}
told:
  - {says: "as many times", until: 3}
---

## Idea
A robot or an animal faces one way and runs a program: "step" moves it one square the way it faces,
"turn right" and "turn left" change its way and not its square, and a frame runs its commands again.
The step of this grade is to move the way the walker faces, not the way the page lies. Facing down,
it turns right and looks to the left of the page. A frame can hold a turn, and then every run starts
with a new way: "step 2, turn right" run 3 times goes up 2, right 2 and down 2, and leaves the
walker facing left. The olympiad step is that such a frame closes: four turns to one side bring the
walker home, facing as at the start, so 9 runs end where 1 run does, and 7 runs where 3 do. Going
back from the goal is as good as going on from the start. The second half of the topic is the
shortest way, with one more thing to think of than its length: a place to visit on the way, a
barrier, a one-way street, a rock, or friends who meet where all of them together walk least. The
shortest way through a stop is two shortest ways added, 4 to the shop and 5 on to the school, not
the shortest way with a detour guessed. Programs of plain arrows, the thing a maze lets one reach,
the length of a drawn route and one shortest way to one goal were learnt in the grade before and are
not asked alone. How many ways there are belongs to enumeration; metres along a plan to lengths;
minutes to motion.

## The learner can
- turn with the walker: say which way it faces after each turn, whichever way it faced before;
- keep a turn and a step apart: a turn stays in its square;
- run a frame of two to six commands its number of times, and go on from where it ends;
- see that four equal runs with one quarter turn close, and leave whole rounds out;
- check every square of a program's way for rocks and walls, not only the last one;
- say what the walker looks at, straight ahead, when the program has ended;
- find the shortest way through a stop as two ways, and add them;
- go round a barrier, and along a one-way street only with its arrow;
- compare two or three meeting places by all the walks added.

## Harder
- a program of 5 commands with one turn → two turns to different sides → 12 commands
- the walker starts facing up → facing right or left → facing down
- no frame (difficulty 1) → a frame run 2 or 3 times (from 2) → a frame, then more commands (from 3) → a frame run 6 to 9 times, whose rounds close (4 and 5)
- where it stops → what it faces → which of five programs is safe
- options that end on other squares → options that all come near the goal, two over a rock
- a shortest way through a stop in an open town (1) → a stop and a barrier (2) → one-way streets too (from 3)
- a thing to fetch first on a board of 5 by 5 with rocks (2) → on 7 by 7 with walls and doors (3)
- one walker → two or three who meet at one crossing (difficulty 4 and 5)
- a spread of the 21: at 1 `ends-at`, `shortest-length`; at 2 and 3 `ends-at`, `faces-at-end`,
  `shortest-length`, `fewest-steps`, one `which-program`; at 4 `which-program`, `least-total`, a long frame;
  at 5 a long frame with a tail, or a meeting place with a barrier

## Examples
1. **Difficulty 1.** "A green arrow is one step straight ahead. A bent arrow only turns the robot. It does the commands from left to right. On which letter does it stop?"
   Picture: `commands`, walker `toy.robot` at [3, 1] facing right on a board of 5 by 5; marks A [1, 3], B [3, 5], C [5, 3], D [2, 3], E [1, 2]; commands step, step, turn-left, step, step. Solution: the board without D, with the `path` [3, 2], [3, 3], [2, 3], [1, 3].
   Answer: A (2 squares to the right, the turn, 2 squares up).
   Options: A, B, C, D, E.
   Trap: B (way-not-turned: goes on to the right after the turn); C (wrong-way-turn: turns to the other side and goes down); D (skipped-a-step: leaves out the last step); E (off-by-one: counts the start square as the first step).
   Given: `{"ask": "ends-at"}`, no givens; text options, the letters of the marks.
2. **Difficulty 2.** "Mina walks from A to B. On the way she takes a book to C. A barrier closes one street. How many sides of blocks long is her shortest walk?"
   Picture: `streets`, 5 crossings across and 4 down; A at (0, 3), B at (2, 0), C at (3, 3); the street between (1, 3) and (2, 3) is closed. Solution: the same with the route (0, 3), (1, 3), (1, 2), (2, 2), (2, 3), (3, 3), (3, 2), (3, 1), (3, 0), (2, 0).
   Answer: 9 (5 round the barrier to C, then 4 to B).
   Options: 5, 7, 9, 10, 11.
   Trap: 5 (ignored-condition: goes from A to B without C); 7 (ignored-condition: walks through the barrier); 10 (off-by-one: counts the crossings, the first one too); 11 (first-found-not-best: goes a longer way round).
   Given: `{"ask": "shortest-length", "from": "A", "to": "B", "via": "C"}`, no givens; number options.
3. **Difficulty 3.** "A green arrow is one step straight ahead. A bent arrow only turns the robot. It does the frame as many times as its number says. Then it stops and looks straight ahead. Which toy does it look at?"
   Picture: `commands`, walker `toy.robot` at [4, 2] facing up on a board of 5 by 5; things `toy.teddy` [4, 1], `toy.soccer-ball` [2, 5], `toy.drum` [5, 4], `toy.kite` [1, 4], `toy.gift` [4, 5]; commands one frame, repeat 3 of step, step, turn-right. Solution: the `path` from [3, 2] to [4, 4]; the last step says that it faces left there.
   Answer: the teddy bear (it stops at [4, 4] facing left, and looks along row 4).
   Options: teddy bear, football, drum, kite, gift.
   Trap: football (frame-once: runs the frame once, stops at [2, 2] facing right); drum (frame-once: runs it twice, stops at [2, 4] facing down); kite (way-not-turned: thinks it still faces up); gift (wrong-way-turn: makes the last turn to the left).
   Given: `{"ask": "faces-at-end"}`, no givens; thing options. The solver finds [4, 4] facing left, goes along [4, 3], [4, 2] and [4, 1], and answers `{"thing": "toy.teddy"}`.
4. **Difficulty 4.** "The robot wants the gift. A green arrow is one step straight ahead. A bent arrow only turns the robot. It must never step on a rock. Which program takes it there?"
   Picture: `commands`, walker `toy.robot` at [5, 1] facing up on a board of 5 by 5, target `toy.gift` at [1, 5], rocks at [3, 2] and [2, 1]; no commands. Solution: the board with the path of the key.
   Answer: B (right 2, up 2, right 2, up 2, on free squares only).
   Options: five `commands` scenes, a program alone: (A) repeat 2 (step, step, turn-right, step, step, turn-left); (B) turn-right, repeat 2 (step, step, turn-left, step, step, turn-right); (C) turn-right, repeat 2 (step, step, turn-left, step, step); (D) turn-right, step, step, turn-left, step, step, turn-right, step, step, turn-left, step; (E) step 4 times, turn-right, step 4 times.
   Trap: A (ignored-condition: ends on the gift, but over the rock at [3, 2]); C (way-not-turned: forgets that the second run starts facing up); D (skipped-a-step: the last step is missing); E (ignored-condition: goes over the rock at [2, 1]).
   Given: `{"ask": "which-program"}`, no givens; picture options A to E.
5. **Difficulty 5.** "Green arrows are steps ahead, and bent arrows are turns on the spot. The crab does the whole program, first the frame, then the commands after it. On which letter does it stop?"
   Picture: `commands`, walker `animal.crab` at [5, 2] facing up on a board of 5 by 5; marks A [5, 3], B [2, 4], C [3, 5], D [3, 2], E [5, 4]; commands repeat 7 (step, step, step, turn-right), step, step. Solution: the board with A alone, the frame with 3 for 7, and the `path` of these 3 runs and the tail, from [4, 2] to [5, 3].
   Answer: A (4 runs bring it back; 7 − 4 = 3 runs more end at [5, 5] facing left, then 2 squares).
   Options: A, B, C, D, E.
   Trap: B (frame-once: runs the frame once, then the last steps); C (way-not-turned: goes up at the end, as it faced at the start); D (frame-once: takes 8 runs, so it starts the end from home); E (skipped-a-step: leaves out the last step).
   Given: `{"ask": "ends-at"}`, no givens; text options, the letters of the marks.

## Mistakes
- way-not-turned: goes on the way the walker faced before the turn, or takes "step" for up the page.
- wrong-way-turn: turns right for left, most often when the walker faces down the page.
- frame-once: runs the frame once, or once more or less than its number.
- skipped-a-step: leaves out a command, such as the last step or the one after the frame.
- off-by-one: counts the start square or the first crossing as a step.
- ignored-condition: steps on a rock, through a wall or a barrier, against a one-way arrow, or leaves out the stop on the way.
- first-found-not-best: gives the first way found, or the meeting place that is best for one friend only.

## Ways
- point: moves a finger, or a pencil that points the way the walker faces, one command at a time. The goal for programs with turns.
- look-for-pattern: draws the first runs of a frame, sees when they close, and leaves whole rounds out. The goal for a frame run many times.
- mark-off: ticks each command, and each run of a frame, as it is done. Good for long programs.
- draw: draws the way on the board or along the streets, and counts its sides. Good for shortest ways.
- work-backwards: goes back from the goal: from which square, and facing which way, did it come? Good for choosing a program and for a board of rocks.

## How to explain
Take a pencil for the walker, its tip the way it faces. "Step" pushes the pencil one square along its
tip. "Turn" only swings the tip; the pencil stays in its square. If the walker faces you, its right is
your left, so turn your sheet until the tip points away from you. When a frame runs many times, draw a
few runs and watch where the pencil comes back. Whole rounds bring you nowhere new, so leave them out.
For a shortest way with a stop, find the best way to the stop first, then the best way on, and add the
two. When friends meet, try a crossing between them, add all their walks, then try its neighbours.

## Pictures
- `commands` draws a board of at most 7 by 7 with the walker, its start and a pointer to the way it faces, and the program as a strip of tiles: `step`, `turn-left`, `turn-right`, and a frame `{repeat, do}` with its number from 2 to 9 and one to six commands. `marks` A to E are for `ends-at`, or `things` that differ from one another; for `faces-at-end` the things or marks stand mostly on the edge squares. For `which-program` the board holds the start, the target, rocks as `obstacles` and `walls`, and no program.
- A program has at least one turn. No plain arrows, no jump, no if, no "?" and no frame inside a frame. The walker is a robot or an animal seen from the side, whose drawing does not turn: a small triangle, the pointer, shows which way it looks. The statement may say so, never which way that is.
- A step is drawn as a green arrow that always points up, a turn as a bent one, so every `commands` statement says in words what both mean. A frame's number is explained in the statement at difficulty 2 and 3, and never above.
- `streets` draws a town of at most 5 crossings across and 4 down: `places` with one letter, `closed` streets with a barrier, `oneway` streets with an arrow, `missing` streets where a park lies. No things and no route in a statement.
- `grid` draws a board of at most 7 by 7 with one walker, one goal and `nature.rock`, or a house of rooms, `walls` "all" with `doors`.
- `choices` holds the five programs of `which-program`, each a strip alone, with no board and no start.
- Never drawn in a statement: the way walked, the square it ends on, a number of steps, the best meeting place. The solution draws the way. The `path` of `commands` is one red line that leaves out the start square and comes to no square twice: for a long frame it is the way of the runs left after the whole rounds, with their number in the frame. It runs over the marks, so a mark on it, but for the last square's, is left out. The `route` of `streets` and the `path` of `grid` start at the walker's place and may cross themselves.
- Nothing is read off: the picture's words list the start, the tiles and the marks, never an end or a length.
- Two of the 21 show no picture: a program told in words on a board of 5 by 5 with a toy in each corner and one in the middle, or a shortest walk through a stop in a town told in blocks across and up. The scene is hidden and drawn in the solution.

## Questions
- `ends-at` (commands): what stands on the square where the program stops; no question members, no givens; reads the start, the program, rocks, walls and everything on the board; answers {text}, the letter of a mark, or {thing}; refuses a program that leaves the board, passes a wall or ends a move on a rock, and has no answer on an empty square.
- `faces-at-end` (commands): what the walker looks at when the program has ended. Question members none, givens none. It runs the program as `ends-at` does, with the same refusals, and needs `start.facing` and a board with marks, things or a target. From the last square it goes on square by square, the way the walker faces then, up to the edge, and answers what stands on the first square that is not empty, named as `ends-at` names it: a mark as {text}, the target or a thing as {thing}. What stands on the last square itself is not counted, and the walker's start square on the way is an empty one. A rock or a wall in the way before it, or nothing up to the edge, is no answer. It reads the start, the commands and everything on the board; a drawn path is not read. At [4, 2] facing up on 5 by 5, repeat 3 (step, step, turn-right), a teddy bear at [4, 1] and a gift at [4, 5]: it stops at [4, 4] facing left and answers `{"thing": "toy.teddy"}`.
- `which-program` (commands): which of the picture options brings the walker from its start to the target with no move through a wall or onto a rock; no question members, no givens; reads the start, the target, the rocks and the walls, and the options; answers {letter}; refuses an option that leaves the board, and two safe options have no answer.
- `shortest-length` (streets): how many sides of blocks the shortest walk from `from` to `to` has, through `via` if named; members `from`, `to`, `via`, the letters of places; no givens; reads the size, the closed, missing and one-way streets and the places; answers {number}.
- `least-total` (streets): the least sum of the walks of two to four friends to one crossing; member `of`, the letters of their places; no givens; reads what `shortest-length` reads; answers {number}. On 5 by 4 crossings with A (0, 1), B (4, 0) and C (1, 3) it is 7, at the crossing (1, 1).
- `fewest-steps` (grid): the fewest steps up, down, left or right from the walker to the thing `via`, which it must come to first, and from there to the goal, added; no question members; givens `{"walker": "animal.rabbit", "goal": "place.house", "via": "veg.carrot"}`, each in exactly one square, `via` not a rock; the solver takes them without `via` too, which is not asked here. Reads every square, the walls and the doors; answers {number}; passing the goal on the way is allowed. No way to either has no answer; a square with a text or a "?" and a drawn path are refused. On 5 by 5 with the rabbit at [1, 1], the house at [3, 5], the carrot at [5, 1] and rocks at [2, 3], [3, 3], [4, 3] and [5, 3] it is 14: 4 down to the carrot and 10 back round the rocks, where the way without it is 6.

## Not allowed
- how many routes there are, or in how many ways: enumeration asks it; minutes and metres;
- one shortest way with no stop and no one-way street, or `fewest-steps` without a thing to fetch: the grade before asks it;
- plain arrows, jumps, an if, a "?" in a program, or two frames in one program;
- more than 12 commands in a program, more than six in a frame, a frame at difficulty 1;
- a board larger than 7 by 7, a town larger than 5 by 4 crossings, or a shortest way of more than 20;
- the rule "as many times as its number" told above difficulty 3, or a hint that the frame closes;
- a frame run many times whose end is the same as after one run, where "once" is a wrong option;
- a program, the key or an option, that leaves the board; two options that both arrive safely;
- `least-total` below difficulty 4, or with a barrier below 5;
- a walker hurt, lost or chased; a real town, street or map.
