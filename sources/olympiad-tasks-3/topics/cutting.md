---
id: cutting
title: Cutting into equal parts
prerequisites: [pieces, area]
kinds: [cut, dotgrid, grid, pieces, choices]
picture: 100
solver: [cut, dotgrid, grid]
questions: [part-size, right-cut, part-shape, makes-target]
read_off: []
answer: both
limits: {board-side: 8, piece-squares: 6, "asks:part-size": {most: 0, from: 4}, "asks:part-shape": {most: 0, until: 1}, "asks:makes-target": {most: 0, until: 2}}
---

## Idea
A figure on squared paper is cut along its lines into two, three or four parts that are all of one
shape, or into two parts that make a square when they are laid together again. The learner starts from a
number: a figure of 18 squares cut into three equal parts gives parts of 18 ÷ 3 = 6 squares. The number
is not enough, for parts of 6 squares may have different shapes; the parts must lie on one another when
one of them is turned. Then a hard place decides: a square that sticks out belongs to a part that must
reach it, and the other parts take the same shape. Where a tree or a star stands in some squares, every
part must hold as many. Grade 2 leaves this topic counting the pieces of a cut and choosing a cut, most
often into two or four; grade 3's step is that three parts of a figure with steps lie each another way
round, that the child finds the shape of the part before seeing any cut, and that a figure cut in two
is put together as a square. The square's side comes from the count: 16 squares make a square of 4 by
4. The figure is divided here; where the pieces lie ready and one closes a hole, it is pieces; where
squares are counted or compared, it is area; in how many ways a figure can be cut is enumeration.

## The learner can
- count a figure's squares by rows, up to 36, and share them among two, three or four parts;
- tell parts with as many squares from parts of one shape;
- see that a part turned a quarter or a half round is the same part;
- check that every part holds as many trees, stars or buttons;
- find where a square sticks out and grow a part from it, square by square;
- know that 9, 16, 25 and 36 squares make a square, and what its side is;
- see which part, turned and moved, fills the empty corner of a square.

## Harder
- how many squares each part has: 12 squares into 3 (difficulty 1) → a figure with steps, 24 into 4 (2) → 27 or 32 squares and a story that names children, not parts (3)
- the cut that is right: two parts (1) → three or four, all lying one way (2) → turned a quarter or half round (3) → turned, with a thing in each part (4)
- squares alone (1 to 3) → half squares cut corner to corner on dot paper: a triangle, a slanting figure, an arrow (2 to 4)
- the shape of each part: a rectangle into 3 (2) → a figure with steps (3) → a thing in each part rules out the shapes that fit (4)
- put together as a square: 9 squares (3) → 16 (4) → 16 or 25 with a part that must turn (5)
- wrong cuts: too few parts (1) → parts of different sizes (2) → as many squares, one part of another shape (3 to 5)
- a spread for the 21 tasks: `right-cut` 9, on `cut` 4, `dotgrid` 3 and `grid` 2; `part-size` 5; `part-shape` 4; `makes-target` 3
- stories: a garden with trees, a felt rug, a sheet of stamps, a tray cake with nuts, a wooden board, a flag, a field with wells, a paper crown, a stage curtain, a slab of clay

## Examples
1. **Difficulty 1.** "Three cards of one shape are cut from this paper along the lines. No paper is left over. How many squares does one card cover?"
   Picture: cut — `cells` "##....", "####..", "######", "######", no cut drawn. The solution's picture: the same with `parts` "AA....", "AAAA..", "BBCCCC", "BBBBCC".
   Answer: 6 (2 + 4 + 6 + 6 = 18 squares, and 18 ÷ 3 = 6).
   Options: 3, 5, 6, 9, 18.
   Trap: 9 (stopped-early: shares the squares between two, not three); 18 (answered-other-question: the squares of the whole paper); 3 (answered-other-question: the number of cards); 5 (missed-case: leaves out three squares, and 15 ÷ 3 = 5).
   Given: `{"ask": "part-size", "k": 3}`, no givens; number options.
2. **Difficulty 2.** "This sail is sewn from four pieces of cloth, all of one shape and size. A piece may be turned round. Which picture shows how it is sewn?"
   Picture: dotgrid — square lattice, 5 columns and 5 rows, look dots, one yellow shape, the triangle [0, 0], [4, 4], [0, 4]. Options: five dotgrid scenes of the same paper, the parts yellow and blue in turn: A two triangles, cut from [0, 4] to [2, 2]; B the small triangles [0, 0], [2, 2], [0, 2] and [2, 2], [4, 4], [2, 4], and the square between them cut down the middle; C the two small triangles and the whole square; D four strips across, one step high each; E four small triangles, the square cut from [0, 2] to [2, 4].
   Answer: E (the square and its two neighbours make four triangles of one shape, one of them turned half round).
   Options: A, B, C, D, E.
   Trap: A (stopped-early: equal parts, but only two); B (half-checked: all four as big, two triangles and two rectangles); C (wrong-shape: three parts, one twice as big); D (judged-by-look: strips of one height, each longer than the last).
   Given: `{"ask": "right-cut", "k": 4}`, no givens; picture options (A)–(E), each a `dotgrid` scene.
3. **Difficulty 3.** "Three puppies get a blanket each, all cut from this felt along the lines. The blankets have one shape, but they may lie turned round. Which cut is right?"
   Picture: cut — `cells` "###..", ".####", ".####", "....#". Options: five cut scenes of the same figure, each with its `parts`: A "AAA..", ".BBBB", ".CCCC", "....C"; B "AAA..", ".ABBC", ".BBCC", "....C"; C "AAB..", ".ABCC", ".ABBC", "....C"; D "AAA..", ".AAAB", ".BBBB", "....B"; E "AAB..", ".ABBC", ".ABCC", "....C".
   Answer: C (12 squares, 12 ÷ 3 = 4 in each part; the three parts are one corner shape, turned).
   Options: A, B, C, D, E.
   Trap: A (wrong-shape: parts of three, four and five squares); B (half-checked: four squares each, but the middle part is a zigzag); D (stopped-early: two parts, not three); E (half-checked: two parts match, the third does not).
   Given: `{"ask": "right-cut", "k": 3}`, no givens; picture options (A)–(E), each a `cut` scene.
4. **Difficulty 4.** "Four neighbours share this garden along the lines. All four parts have one shape, and each has one tree. A part may be turned round. Which shape is each part?"
   Picture: cut — a garden of 5 rows by 4 columns, `cells` "####" five times, a tree (`nature.tree`) at [0, 0], [1, 0], [2, 3] and [3, 2]. Options: five `pieces` scenes, one green piece each: A "#####"; B "##", "##", "#."; C "##", ".#", ".#", ".#"; D "##..", ".###"; E "###", "###". The solution's picture: the garden with `parts` "AABB", "CADB", "CADB", "CADB", "CCDD".
   Answer: C (20 ÷ 4 = 5 squares, so E is out; strips and shape B would put the two trees on the left into one part).
   Options: A, B, C, D, E.
   Trap: A (ignored-condition: four strips fit, but one would hold two trees); B (ignored-condition: four of them fit, but the trees are not shared out); D (half-checked: five squares, but four of them do not fill the garden); E (wrong-shape: six squares, one too many).
   Given: `{"ask": "part-shape", "k": 4}`, no givens; picture options (A)–(E), each a `pieces` scene of one piece. The question is to be built; that C alone fits was proved by `can-cut` with each shape as the figure's `piece`. C must lie this way round: its mirror image fits only turned over.
5. **Difficulty 5.** "Ola cuts this rug into two parts and lays them together as a square. A part may be turned round. Which cut does she make?"
   Picture: cut — `cells` "##....", "###...", "######", "#####.", with the `target` "####", "####", "####", "####" beside it. Options: five cut scenes of the rug, each with its `parts`: A "AA....", "AAB...", "AABBBB", "AABBB."; B "AA....", "AAA...", "BBBBBB", "BBBBB."; C "AA....", "AAA...", "AAAAAB", "AAAAA."; D "AA....", "AAA...", "AAAABB", "AAAAB."; E "AA....", "AAA...", "AAAABB", "AAABB.". The solution's picture: the square, the small corner of cut D turned a quarter and laid at its top right.
   Answer: D (2 + 3 + 6 + 5 = 16 squares make a square of 4 by 4; the first four columns lack a corner of three squares at the top right, and the part cut off is that corner).
   Options: A, B, C, D, E.
   Trap: A (half-checked: eight squares each, but they do not make a square); B (judged-by-look: a straight cut, but the parts leave gaps); C (stopped-early: cuts off one square, and the big part is still too wide for the square); E (wrong-shape: cuts off four squares, one too many).
   Given: `{"ask": "makes-target"}`, no givens; picture options (A)–(E), each a `cut` scene. The question is to be built; each option was tried by `can-assemble` with the target, and D alone is true.

## Mistakes
- half-checked: takes parts with as many squares but another shape, or two parts that match when the third does not.
- wrong-shape: takes parts of different sizes, or a part too big or too small for its share.
- turned-is-different: rejects the right cut because one part lies turned, and takes one whose parts all lie one way.
- ignored-condition: forgets the trees or stars that every part must hold.
- stopped-early: cuts into fewer parts than asked, or stops before the square is full.
- judged-by-look: takes straight or even-looking cuts without counting.
- missed-case: leaves out squares of the figure, a row or the one that sticks out.
- answered-other-question: gives the squares of the whole figure or the number of parts for the squares of one part.

## Ways
- count-in-order: counts the figure's squares by rows and shares them by the number of parts. The first step of every task here.
- draw: grows one part on a squared copy, from the square that sticks out, then draws the same shape again, turned. The goal for the shape of a part.
- try: tries each cut: first the number of parts, then the squares, then the shape, then the things on each. Good with picture options.
- mark-off: colours each part in its own colour and ticks its tree or star. Good for things to share out.
- act-it-out: cuts the figure from squared paper and lays one part on another, or the parts as a square. Good for checking and for a square put together.

## How to explain
Count the squares of the whole figure and share them among the parts: now you know how big each part is.
Find a square that sticks out. Some part must hold it, so grow that part from there until it is big
enough. Now lay the same shape again beside it; you may turn it. If something stays bare, change the
first part. Parts that have as many squares are not always equal: one must lie exactly on another. Check
the trees too, one for each part. To make a square, first ask how long its side is. Then see which corner
is empty, and look for a part that fills it.

## Pictures
- cut draws the figure, `cells` of whole squares, at most 8 rows by 8 columns and 36 squares, uncut in
  the statement; `marks`, one kind of thing, as many as the parts or twice as many; a `target`, the
  square, for `makes-target`. Each option of `right-cut` and `makes-target` is the same scene, its
  `target` left out, with its cut as `parts`, no letters on them.
- dotgrid draws one figure on dot paper, at most 9 by 9 points, and in each option the parts shaded in
  two colours; it alone has slanting cuts, for `right-cut` only.
- grid draws a sheet with no walls, at most 8 by 8, and in each option the same sheet with the walls of
  its cut; good for a sheet of stamps or a sheet with places left out.
- pieces draws the options of `part-shape`: one piece of one colour, all five the same colour, no board.
- Never drawn in the statement: a cut, a part's shape beside the figure, a count, scissors or a saw.
- The solution's picture draws the right cut with its parts in colours, or the parts laid as the square.
- Read-off: none. The words count the figure's squares, which is the first step at most; they never say a
  part's size, its shape or which cut is right.

## Questions
- `part-size` (cut): how many squares each of `k` equal parts covers; question members `k`, 2 to 4, and `flip`, not used here; no givens; reads the figure, uncut, and its marks; answers `{number}`. Refused as unproved when no such cut along the lines exists, so the writer checks that it does; a `piece` beside the figure is left out.
- `right-cut` (cut, dotgrid, grid): the letter of the one picture option that cuts the figure into `k` parts of one shape, each another turned; on `cut` every part holds the same things too. Question members `k`, 2 to 4, always given, and `flip`, not used here; no givens; reads the figure, uncut, and every option, a scene of the same kind and the same figure with its cut: `parts` on `cut`, shapes that cover the figure on `dotgrid`, `walls` on `grid`; answers `{letter}`. None or two right options prove nothing.
- lacks question `part-shape` (cut): the letter of the one picture option that is the shape of each of `k` equal parts. Question members `k`, a whole number from 2 to 16, always given, and `flip`, true or left out; no givens. Reads the scene's figure, `cells`, uncut, and its `marks` and `shaded`; and the picture options, two or more, each a `pieces` scene of one piece and no board. An option is right when the figure is cut along the grid lines into exactly `k` copies of its piece, each turned, or turned over too with `flip`, and every copy holds the same things: the search `can-cut` makes with a `piece`. Answers `{letter}`. Refused: `parts`, `piece`, `target` or `lines` diagonals in the scene; an option of another kind, of two pieces or with a board; two options of one shape as the question counts shapes. No answer when no option is right; no proof, with the letters as candidates, when two are, and none when a search stops at its bound. Example: the fourth example's garden, `k` 4; the answer is `{"letter": "C"}`.
- lacks question `makes-target` (cut): the letter of the one picture option whose parts, each used once, cover the scene's `target` with no gap and no overlap, laid turned, or turned over too with `flip`. Question member `flip`, true or left out; no givens. Reads the scene's figure, `cells`, uncut, and its `target`; and the picture options, two or more, each a `cut` scene of the same `cells` with `parts` and no `target`, `piece` or `equal`: the search `can-assemble` makes. The parts need not be equal. Answers `{letter}`. Refused: a scene with no `target`, with `parts`, `piece`, `marks` or `shaded`; an option of another figure or with no `parts`; two options alike. No answer when no option is right; no proof, with the letters as candidates, when two are, and none when a search stops at its bound. Example: the fifth example's rug, 16 squares, and the square of 4 by 4; the answer is `{"letter": "D"}`.

## Not allowed
- a figure of more than 8 by 8 or 36 squares, a `part-shape` option of more than six squares, more than four parts;
- a part that matches only when it is turned over: `flip: true` is not used, and no option is right by it; a `part-shape` option is never the mirror image of the key;
- "equal" for parts that only have as many squares; the statement says "of one shape" or "the same shape and size";
- two right options, or a figure that cannot be cut as the statement says;
- `part-size` from difficulty 4, `part-shape` at difficulty 1, `makes-target` before difficulty 3;
- half squares outside the figures on dot paper, and a slanting cut on squared paper;
- in how many ways a figure can be cut (enumeration), the pieces a drawn cut makes, which grade 2 counted, a log or a ribbon cut across (posts-and-gaps), a half or a third named as a part (fractions);
- scissors, a knife or a saw beside a child or an animal; neighbours who quarrel over a garden.
