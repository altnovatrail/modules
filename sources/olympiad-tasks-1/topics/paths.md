---
id: paths
title: Mazes, paths and commands
prerequisites: []
kinds: [grid, commands, choices]
picture: 100
solver: [grid, commands]
questions: [reaches, ends-at, which-program, fewest-steps]
read_off: []
answer: both
limits: {arrows-in-frame: 2, repeat-frames: {most: 0, until: 4}, arrows: 8, board-side: 5}
---

## Idea
An animal or a robot moves on a board of squares: through the gaps of a maze,
around rocks, or by a strip of arrows, one square for each arrow. The learner
finds which thing a maze lets it reach, where a program of arrows takes it,
which program reaches a goal without stepping on a rock, or the fewest steps to
a goal. The olympiad step is that the nearest thing may be cut off by a wall,
that several programs end at the right square but only one keeps off the rocks,
and that the shortest way can start by going away from the goal.

## The learner can
- move one square up, down, left or right for each arrow, and say where the walker is;
- follow a whole strip of arrows from the first to the last;
- tell a gap in a wall from a wall, and never pass through a wall or onto a rock;
- count steps, not squares: the start square is no step;
- check each square of a way, not only where it ends;
- find the fewest steps by trying every way out of the start, the short way first.

## Harder
- a board of 3 by 3 → 4 by 4 → 5 by 5
- a program of 3 arrows → 5 arrows → 7 arrows
- an open board → rocks on it → walls with gaps
- one way to the goal → a dead end beside it → two ways of different length
- options that end on different squares → options that end on the same square, some over a rock
- a way that heads straight to the goal → one that has to go round and back
- steps up to 5 → up to 8 → up to 12

## Examples
1. Difficulty 1.
   Statement: "The mouse can pass only through gaps in the walls. Which food can it reach?"
   Picture: grid of 3 rows by 3 columns, walls "all", doors (each `{cell, side}`):
   [2,2] top, [1,2] left, [2,2] left, [1,3] bottom, [2,3] bottom, [3,1] right,
   [3,2] right. Cells: mouse at [2,2], cheese at [1,1], apple at [1,3], pear at
   [2,3], cupcake at [3,3], carrot at [3,1]. No path.
   Given: `{"ask": "reaches"}`, givens `{"walker": "animal.mouse"}`; options thing "food.cheese", "fruit.apple", "fruit.pear", "food.cupcake", "veg.carrot", shown as the words cheese, apple, pear, cupcake, carrot.
   Answer: cheese (the only food the gaps lead to).
   Options: cheese, apple, pear, cupcake, carrot (option words).
   Trap: pear (judged-by-look: the pear is next to the mouse, behind a wall); carrot (ignored-condition: goes down from the dead end at [2,1] through its wall).

2. Difficulty 2.
   Statement: "The robot follows the arrows. It goes one square for each arrow. On which letter does it stop?"
   Picture: commands, walker `toy.robot` at [4,2] on a board of 4 rows by 5
   columns; marks A at [1,3], B at [2,3], C at [1,4], D at [3,4], E at [1,2];
   commands up, right, right, up, left, up.
   Given: `{"ask": "ends-at"}`, givens none; options text "A", "B", "C", "D", "E", the letters of the marks (not picture options).
   Answer: A.
   Options: A, B, C, D, E.
   Trap: B (stopped-early: leaves out the last arrow); C (skipped-a-step: leaves out the left arrow in the middle).

3. Difficulty 3.
   Statement: "In one step the snail crawls up, down, left or right. It never goes onto a rock. How many steps does it need to reach the leaf?"
   Picture: grid of 4 rows by 4 columns, no walls; snail at [4,1], leaf at [1,1],
   rocks (`nature.rock`) at [3,1] and [3,2]; every other cell empty. No path.
   Given: `{"ask": "fewest-steps"}`, givens `{"walker": "animal.snail", "goal": "nature.leaf"}`; number options.
   Answer: 7 (right, right, up, up, left, left, up, or another way of seven).
   Options: 3, 5, 6, 7, 8.
   Trap: 3 (ignored-condition: goes straight up over the rocks); 8 (off-by-one: counts the squares of the way, the snail's own square too).

4. Difficulty 4.
   Statement: "The robot must not step on a rock. Which program brings it to the gift?"
   Picture: commands, walker `toy.robot` at [3,1] on a board of 3 rows by 4
   columns, target `toy.gift` at [1,4], obstacles (rocks) at [2,2] and [3,3]; no
   commands.
   Given: `{"ask": "which-program"}`, givens none; picture options (A)–(E), each a `commands` scene of a program alone, `commands` with no board and no start.
   Options: choices of five commands scenes, a strip each with no board:
   A right, right, right, up, up; B up, up, right, right, right;
   C right, up, right, right, up; D up, right, right, right, up;
   E up, up, right, right.
   Answer: B (A, C and D also end at the gift, but A steps on [3,3] and C and D on [2,2]; E stops at [1,3]).
   Trap: A (ignored-condition: checks only where the program ends); E (off-by-one: takes two right arrows for the three it needs).

5. Difficulty 5.
   Statement: "The cat goes from room to room through the gaps. Each gap is one step. How many steps, at least, does it need to reach the fish?"
   Picture: grid of 3 rows by 3 columns, walls "all", doors: [2,2] top, [1,2]
   right, [1,3] bottom, [2,3] bottom, [2,2] bottom, [3,2] left, [3,1] top,
   [2,1] top, [1,1] right. Cat at [2,2], fish at [3,3]. No path.
   Given: `{"ask": "fewest-steps"}`, givens `{"walker": "animal.cat", "goal": "animal.fish"}`; number options.
   Answer: 4 (up, right, down, down: the short way starts by going away from the
   fish; the way that starts down, towards it, takes 8).
   Options: 2, 3, 4, 5, 8.
   Trap: 8 (first-found-not-best: takes the way that starts towards the fish); 2 (ignored-condition: goes straight to the fish through the walls).
   Solution picture: the maze again with the way as a red `path`.

## Mistakes
- ignored-condition: passes through a wall or onto a rock, or picks a program that ends on the goal but steps on a rock.
- judged-by-look: picks the thing nearest the walker, not the one a way leads to.
- stopped-early: leaves out the last arrow, or stops one square short.
- skipped-a-step: leaves out an arrow in the middle of the program.
- off-by-one: counts the squares of a way, the start too, instead of the steps; or one arrow of a kind too few.
- first-found-not-best: counts the steps of the first way found, not of the shortest one.

## Ways
- point: moves a finger square by square, one arrow at a time, saying the arrow aloud. Good in grade 1 for every program.
- mark-off: ticks each arrow of the strip as it is done, so none is left out. The goal for programs of 5 arrows or more.
- work-backwards: starts at the goal of a maze and walks back to the walker; dead ends near the goal show at once. Good for "which can it reach".
- count-in-order: writes 1 in every square one step from the start, 2 in every square next to those, and so on until the goal gets its number. The goal for fewest steps.

## How to explain
Put your finger on the robot. Read the first arrow, move your finger one
square that way, and touch the arrow on the strip to show it is done; then the
next. A wall is a fence: your finger may only go through a gap. To find the
fewest steps, write 1 in each square you can reach in one step, 2 in each square
next to those, and keep going: the number in the goal is the answer. Sometimes
the first step must go away from the goal.

## Pictures
- grid draws mazes and boards: `cells` row by row, each "" or `{thing}` (the
  walker, the goals, rocks as `nature.rock`); a place is [row, column] from 1 at
  the top left; `walls` "all" with `doors` for the gaps of a maze of rooms, each
  door `{cell, side}`, the cell and the side of it (top, right, bottom, left)
  the gap is on: the gap between [2,2] and [1,2] is `{cell: [2,2], side: "top"}`.
  The border is closed but for its doors; `walls` may instead list single walls,
  each `{cell, side}`. A cell is `""` (empty), `{thing}`, or `null` for a square
  left out of the board, which is in the way. Only `nature.rock` stands in the
  way: every other thing is walked over, so a tree or a toy put on the board as a
  hedge is no hedge, and for `reaches` it is one more thing the
  walker may reach. A cell never holds a text or a "?", and `rightLabels`,
  `bottomLabels` and `path` are never in a statement's grid: the solver reads
  none of them, and the gate refuses a fact it does not read. `path` is drawn
  only in the solution picture.
- commands draws a board for a program: `walker` (`toy.robot` or an animal),
  `start.at`, `board` with `rows` and `cols` (at most 5 in this topic), `target`,
  `obstacles` (each `{at}`, drawn as rocks), `things`, `walls` (each a pair of
  cells side by side, `[[1,2],[1,3]]`), and `marks` with letters A–E for the
  squares an `ends-at` question offers; `commands` is a strip of arrows (up,
  down, left, right). A statement that asks for a program shows the board with
  no commands, and its board holds only the start, the target, the obstacles and
  the walls: a mark, a thing or a drawn path there is a fact `which-program`
  does not read, and the gate refuses it.
- choices draws the options of "which program": five commands scenes, a strip
  each, with no board and no start; the walker starts where the statement's
  board puts it.
- Never drawn: the path of the walker, the end square marked, the steps
  numbered, a "?" on the answer. The solution picture draws the board again
  with the way as a `path` (grid) or `board.path` (commands) in a colour.
- Read-off: the topic has no read-off question. The alts list the cells, the
  gaps and the arrows, never a way or an end square, so every question keeps its
  key step out of both the picture and the alt. A read-off question, where one
  comes, is at most a quarter of a topic's tasks.
- Every task shows its picture. A task with `show_picture: false` would give
  the board in words, row by row, and the program as words ("up, right,
  right"); it suits only boards of 3 by 3.

## Questions
- `reaches` (grid): which thing on the board the walker can reach, a step up, down, left or right through the doors, never through a wall and never onto a rock (`nature.rock`); question members none; givens `{"walker": <thing>}`, the thing in exactly one cell; reads every cell that holds a thing or is left out (`null`), `walls` and `doors`; the answer a thing, so the options are {thing}, the things on the board. Every thing on the board but the walker and the rocks is one the walker might reach: exactly one must be reached, and a picture where none or two are reached proves nothing (the gate refuses the task). A scene-less task is refused.
- `ends-at` (commands): what stands on the square where the program stops; question members none; givens none; reads `start`, `commands` and everything on the board: `marks`, `target`, `things`, `obstacles`, `walls`; the answer a mark's letter as {text: "A"}, so options text "A", "B", … (the letters of the marks, not picture options), or the target or a thing as {thing}. A stop on an empty square has no answer. It refuses a program that leaves the board, passes through a wall or ends any move on an obstacle, even in the middle of the program, and a "?" or an if in it. A scene-less task is refused.
- `which-program` (commands): which of the picture options brings the walker from its start to the target with no move through a wall or onto an obstacle; question members none; givens none; reads the board's `start`, `target`, `obstacles` and `walls`, and the picture options (`choices`), each a `commands` scene with `commands` alone, no `board` and no `start`; the answer {letter} of a picture option. The board's scene has a target and no program of its own; every option program must stay on the board (one that leaves it is refused, a wrong option too), and exactly one option may arrive safely. A scene-less task is refused.
- `fewest-steps` (grid): the fewest steps from the walker to the goal, a step up, down, left or right through the doors, never onto a rock; question members none; givens `{"walker": <thing>, "goal": <thing>}`, each in exactly one cell, the goal not the walker and neither a rock; reads every cell that holds a thing or is left out, `walls` and `doors`; the answer {number}, so number options. A goal no way leads to has no answer, and the gate refuses it. A scene-less task is refused.

## Not allowed
- blocks that act from the way the walker faces (step, jump, turn left, turn
  right): grade 1 uses arrows only; a repeat frame at most at difficulty 5,
  round two arrows;
- a program, the right one or a wrong option, that leaves the board, and an
  `ends-at` program that crosses a wall or stops on a rock on its way;
- two option programs that both bring the walker safely to the target, or a
  maze from which the walker reaches two things: the solver proves no answer;
- a thing other than `nature.rock` meant to stand in the way: the walker walks
  over it;
- marks, things or a drawn path on the board of a `which-program` task, and a
  text, a "?", labels beside the rows or a path in a grid;
- more than 12 steps, more than 8 arrows, or a board bigger than 5 by 5;
- a walker that is hurt by an obstacle: rocks are only in the way.
