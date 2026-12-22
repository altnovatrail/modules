---
id: paths
title: Mazes, routes and arrows
prerequisites: []
kinds: [grid, commands, streets]
picture: 90
solver: [grid, commands, streets]
questions: [reaches, fewest-steps, ends-at, which-program, route-length, shortest-length, count-toward, gathers-most]
read_off: []
answer: both
limits: {board-side: 7, arrows: 12, arrows-in-frame: 3, repeat-frames: {most: 0, until: 2}, asks:count-toward: {most: 0, until: 3}, asks:gathers-most: {most: 0, until: 3}}
---

## Idea
An animal or a robot moves on a board of squares — through the gaps of a maze, round rocks, or by
a strip of arrows, one square an arrow, with a repeat frame that runs its arrows again — or a child
walks along the streets of a town of square blocks. The learner finds which thing a maze lets the
walker reach, where a program takes it, which program reaches the goal and steps on no rock, the
fewest steps to a goal, how long a drawn route is, how long the shortest walk is when a street is
closed, how many routes lead to a place going only towards it, and the most things a shortest walk
picks up. The olympiad steps are that the nearest thing may be walled off, that a repeat frame runs
its arrows as many times as its number, that a program can end on the goal and still step on a
rock, that the shortest way may start by going away from the goal or round a closed street, that a
walk is counted in sides of blocks and not in crossings, and that routes are counted in order so
that none is missed.

## The learner can
- move one square up, down, left or right for each arrow, and run a repeat frame its number of times;
- check every square of a program's way, not only where it ends;
- tell a gap in a wall from a wall, and never step through a wall or onto a rock;
- count steps, not squares: the start is no step;
- find the fewest steps by numbering the squares 1, 2, 3 … out from the start;
- count the sides of blocks a route walks, not the crossings it passes;
- go round a closed street and count the longer way;
- list the routes that go only towards the goal, one turn at a time, so that none is missed or counted twice;
- compare shortest walks by the things they pass.

## Harder
- a board of 4 by 4 → 5 by 5 → 7 by 7; a town of 2 by 2 blocks → 4 by 3
- a program of 5 arrows → 8 → 12; no repeat → one repeat frame of two or three arrows (difficulty 3 and up)
- an open board → rocks → walls with gaps
- options that end on different squares → options that end on the goal, some over a rock
- a way that heads straight to the goal → one that goes round and back
- a route drawn → the shortest walk → the shortest walk round a closed street
- one route to find → routes to count (2 by 1 blocks, then 2 by 2) → the most things picked up (difficulty 4 and up)
- steps up to 6 → up to 10 → up to 16

## Examples
1. **Difficulty 1.** "The hedgehog follows the arrows, one square for each arrow. On which letter does it stop?"
   Picture: `commands`, walker `animal.hedgehog` at [5, 1] on a board of 5 rows by 5 columns; marks A [2, 4], B [1, 4], C [1, 3], D [1, 5], E [3, 3]; commands up, right, right, up, up, right, up.
   Answer: B. Options: A, B, C, D, E.
   Trap: A (stopped-early: left out the last arrow); C (skipped-a-step: left out the last arrow right).
   Given: `{"ask": "ends-at"}`, givens none; text options "A" to "E", the letters of the marks.
2. **Difficulty 2.** "Each side of a block is one step. How many steps long is Ravi's route?"
   Picture: `streets`, 5 crossings across and 4 down; a route through (0, 3), (1, 3), (1, 2), (1, 1), (2, 1), (3, 1), (3, 0), (4, 0) as [column, row] from 0.
   Answer: 7. Options: 4, 5, 6, 7, 8.
   Trap: 8 (off-by-one: counted the crossings, the start too); 4 (judged-by-look: counted the straight pieces, not the sides of blocks).
   Given: `{"ask": "route-length"}`, givens none; number options.
3. **Difficulty 3.** "The goat steps up, down, left or right. It never steps on a rock. How many steps does it need to reach the apple?"
   Picture: `grid` of 5 by 5, no walls; goat at [5, 1], apple at [1, 3]; rocks at [2, 1], [2, 2], [2, 3], [2, 4] and at [4, 2], [4, 3], [4, 4], [4, 5].
   Answer: 10. Options: 6, 9, 10, 11, 12.
   Trap: 6 (ignored-condition: went straight up over the rocks); 11 (off-by-one: counted the goat's own square too).
   Given: `{"ask": "fewest-steps"}`, givens `{"walker": "animal.goat", "goal": "fruit.apple"}`; number options.
4. **Difficulty 4.** "A frame runs its arrows as many times as its number. Which program brings the robot to the gift without stepping on a rock?"
   Picture: `commands`, walker `toy.robot` at [4, 1] on a board of 4 rows by 5 columns, target `toy.gift` at [1, 5], rocks at [4, 3], [2, 2] and [1, 4]; no commands.
   Answer: B. Options: picture options A to E, each a `commands` scene of a program alone: (A) repeat 2 (right, right, up), up; (B) repeat 2 (up, right, right), up; (C) repeat 3 (up, right), right; (D) repeat 2 (up, right, right); (E) up, up, right, right, right, right, up.
   Trap: (A) (ignored-condition: ends on the gift but steps on the rock at [4, 3]); (D) (stopped-early: forgot the last arrow after the frame); (C) (ignored-condition: steps on the rock at [2, 2]).
   Given: `{"ask": "which-program"}`, givens none; picture options (A)–(E).
5. **Difficulty 5.** "Ana walks from A to B. She only goes up or to the right. One street is closed. How many different routes can she take?"
   Picture: `streets`, 3 crossings across and 3 down (2 by 2 blocks); A at (0, 2), B at (2, 0); the street between (1, 1) and (1, 2) is closed.
   Answer: 4. Options: 2, 3, 4, 5, 6.
   Trap: 6 (ignored-condition: counted the routes through the barrier too); 2 (missed-case: counted only the two routes along the edges).
   Given: `{"ask": "count-toward", "from": "A", "to": "B"}`, givens none; number options.

## Mistakes
- ignored-condition: steps through a wall, onto a rock or along a closed street, or picks a program that ends on the goal but steps on a rock.
- judged-by-look: picks the thing nearest the walker, not the one a way leads to; or counts the straight pieces of a route, not its sides of blocks.
- stopped-early: leaves out the last arrow, the arrow after a frame, or the last side of a route.
- skipped-a-step: leaves out an arrow in the middle of a program.
- frame-once: runs the arrows of a repeat frame once, or once more or less than its number.
- off-by-one: counts the squares or the crossings of a way, the start too, instead of the steps.
- first-found-not-best: counts the steps of the first way found, not of the shortest.
- missed-case: misses a route when counting routes, such as all but the two along the edges.
- double-count: counts one route twice, once from each end or once for each way of drawing it.
- reversed-relation: moves left for right or up for down, or walks the route from its end.

## Ways
- point: moves a finger one square at a time, saying each arrow aloud. Good for every program.
- mark-off: ticks each arrow as it is done, and each run of a frame. The goal for programs with a frame.
- count-in-order: writes 1 in every square one step from the start, 2 next to those, and so on until the goal gets its number. The goal for fewest steps.
- work-backwards: walks back from the goal of a maze to the walker; dead ends near the goal show at once. Good for which it can reach.
- list-in-order: lists the routes by where they first turn, the first turn fixed first. The goal for counting routes.
- draw: draws the way, or the routes, on the picture in a colour, and counts the sides. Good for routes and closed streets.
- try: runs each option program on the board, square by square. Good for which program.

## How to explain
Put your finger on the robot. Read the first arrow, move one square, and touch the arrow to show
it is done. A frame with 2 on it means: do these arrows, then do them again. Watch every square, not
only the last one: one rock on the way spoils the program. To find the fewest steps, write 1 in
each square you reach in one step, 2 in each square next to those, and go on: the number in the goal
is the answer. On streets count the sides of blocks you walk, not the corners. To count routes,
write at each crossing how many ways lead there: add the number from below and the number from the
left.

## Pictures
- `grid` draws mazes and boards: `cells` row by row, each `""`, `{thing}` or `null` for a square
  left out; a place is [row, column] from 1 at the top left; `walls` "all" with `doors` `{cell,
  side}` for a maze of rooms, or single walls. Only `nature.rock` stands in the way; every other
  thing is walked over and, for `reaches`, is one more thing the walker may reach. No text, "?",
  labels or path in a statement's grid.
- `commands` draws a board, `rows` and `cols` at most 7, with the walker, its start, a target,
  rocks as `obstacles`, `walls` between two cells and `marks` A to E for `ends-at`; `commands` is a
  strip of arrows (up, down, left, right) and repeat frames `{repeat, do}`, never step, jump or turn
  blocks, never an if or a "?". A board that asks for a program holds only the start, the target,
  the rocks and the walls.
- `streets` draws a town: `cols` and `rows` of crossings (at most 5 across and 4 down), `places`
  with labels at crossings, `closed` pieces of street with a barrier, `things` at crossings or on
  pieces of street for `gathers-most`, and a `route` for `route-length`. A place is [column, row]
  from 0 at the top left. `route-length` reads the route alone: no places, things or closed streets
  beside it. A question reads things only if it gathers them: leave them out elsewhere.
- Picture options: for `which-program`, five `commands` scenes of a program alone, no board and no
  start; every option stays on the board.
- Read-off: no question is read off. The words list the cells, the arrows, the crossings of a route
  and the barriers, never a way, an end square, a length or a count of routes.
- Never drawn: the walker's way, the end square marked, numbered steps, a "?" on the answer. The
  solution picture draws the board or the town again with the way or the routes in a colour.
- About one task in ten shows no picture: a program told in words on a board of 4 by 4 ("starts in
  the bottom left corner, goes 2 up, 3 right"), or a town told in words for `shortest-length` ("a
  town of 3 by 3 blocks; from one corner to the opposite one"). Its scene is still drawn in the
  solution.

## Questions
- `reaches` (grid): which thing the walker can reach, a step up, down, left or right through the doors, never through a wall or onto a rock; question members none; givens `{"walker": <thing>}`, in exactly one cell; reads every cell, `walls` and `doors`; answers {thing}, so the options are things on the board; none or two reached prove nothing.
- `fewest-steps` (grid): the fewest steps from the walker to the goal; question members none; givens `{"walker": <thing>, "goal": <thing>}`, each in exactly one cell, neither a rock; reads every cell, `walls` and `doors`; a goal no way leads to is refused; answers {number}.
- `ends-at` (commands): what stands on the square where the program stops; question members none; givens none; reads the start, the program and everything on the board; refuses a program that leaves the board, passes a wall or ends any move on a rock, and a "?" or an if; answers {text} of a mark's letter, so options "A" to "E", or the target or a thing as {thing}.
- `which-program` (commands): which picture option brings the walker from its start to the target with no move through a wall or onto a rock; question members none; givens none; reads the board's start, target, rocks and walls and every option; exactly one option may arrive safely, and an option that leaves the board is refused; answers {letter}.
- `route-length` (streets): the length of the drawn route in sides of blocks; question members none; givens none; reads the route alone; answers {number}.
- `shortest-length` (streets): the length of the shortest walk from `from` to `to`, never along a closed street, through `via` if named; question `{"ask": "shortest-length", "from", "to", "via"?}`, places by label; givens none; reads the streets, the closed ones and the places; answers {number}.
- `count-toward` (streets): how many walks lead from `from` to `to` with every step nearer to `to`, as "only up or to the right", none along a closed street; question `{"ask": "count-toward", "from", "to"}`; givens none; answers {number}.
- `gathers-most` (streets): the most things one shortest walk from `from` to `to` picks up, each thing once; question `{"ask": "gathers-most", "from", "to"}`; givens none; reads the streets and every thing; answers {number}.

## Not allowed
- a board bigger than 7 by 7, a town bigger than 5 crossings by 4, more than 16 steps, or more than 6 routes to count;
- more than 12 tiles in a program, a repeat frame below difficulty 3, or a frame round more than three arrows;
- step, jump and turn blocks, an if, or a "?" in a program;
- a program, the key or a wrong option, that leaves the board;
- two option programs that both reach the target safely, or a maze from which the walker reaches two things;
- a thing other than `nature.rock` meant to stand in the way;
- counting routes or the most things picked up below difficulty 4;
- a walker hurt by a rock or a barrier, a real town, a real street name or a real map.
