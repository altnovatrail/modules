---
id: nets
title: Nets and cubes
prerequisites: [views, mirror-and-turn]
kinds: [net, die, cubes, choices]
picture: 100
solver: [net, die]
questions: [opposite-face, meets, which-net, which-cube, hidden-pips]
read_off: []
answer: both
limits: {"asks:meets": {most: 0, until: 1}, "asks:which-net": {most: 0, until: 1}, "asks:hidden-pips": {most: 0, until: 1}, "asks:which-cube": {most: 0, until: 2}}
---

## Idea
A net is six joined squares that fold into a cube. Every square becomes a face, and the topic is where
each one lands. Make one square the bottom: its four neighbours stand up as walls, and the sixth lies on
top. Four squares in a row close into a ring, so the first is opposite the third and the second opposite
the fourth; the other two must hang on different sides of the row, or both land on the same face. Two
squares with one square between them in a straight line are always opposite; squares that touch in the
net never are. Six squares alone are not enough: of the 35 shapes six joined squares make, only 11 fold
into a cube. Three faces that meet at a corner go round it in one order, so a cube with the same three
colours the other way round is another cube. On a die the dots of opposite faces add up to 7, so 2 on
top means 5 underneath, and all the dots together are 21. The olympiad step is to follow a square round
a bend of the net, and to check the order round a corner, not only the colours. Grade 2 has no nets: it
looks at whole solids. Flat folding is mirror-and-turn; counting cubes is views.

## The learner can
- choose a bottom square and say which squares stand up as walls and which one lies on top;
- find the opposite face: one square further on in a straight line, or round a bend;
- find the face that comes to lie along a free side of a square;
- see when two squares would land on the same face, so that the shape is no net;
- tell which three faces can be seen together, never two opposite ones;
- check the order of three colours round a corner of the cube;
- use "opposite faces of a die add up to 7" and "all six faces have 21 dots".

## Harder
- opposite on a die: the face underneath (1) → the back or the left face (2) → the dots out of sight on one die (2), on two (3), on three (4)
- opposite on a net: in a row of four (1) → past one bend (2) → a net like stairs, or two rows of three (3)
- which face meets a side: next to a corner of the net (2) → on the far end of the row (3) → on a net like stairs (4)
- which shape is a net: five plain shapes (2, 3) → five nets with colours, one makes the cube drawn (4, 5)
- which cube a net makes: wrong cubes show opposite faces together (3) → one of them has the right faces the other way round (4) → two have, or the net has no row of four (5)
- a row of four with a flap on each side → a row of three → no row longer than two

## Examples
1. **Difficulty 1.** "Juno's die stands on the table. The dots on opposite faces of a die always add up to 7. How many dots are on the face under it?"
   Picture: `die`, `standard`, one die: top 2, front 6, right 3. Solution: the same die beside its bottom face laid flat.
   Answer: 5 (the face under the die is opposite the top: 7 − 2).
   Options: 1, 3, 4, 5, 6.
   Trap: 1 (wrong-part: gives the face opposite the front); 3 (opposite-for-next: gives a face next to the top); 4 (wrong-part: gives the face opposite the right side); 6 (opposite-for-next: gives the front face).
   Given: `{"ask": "opposite-face", "face": "bottom"}`, givens none; number options.
2. **Difficulty 2.** "Mina folds this paper shape into a cube. The pictures stay on the outside. Which picture is opposite the star?"
   Picture: `net`, `rows` ["#...", "####", "..#."], `faces` in reading order a star, an apple, a sun, a cloud, a moon, a tulip. Solution: the same net, the apple's square coloured as the bottom.
   Answer: tulip (the apple is the bottom; the star stands up behind it, the sun and the moon at its sides, the cloud lies on top; the tulip hangs from the cloud at the front).
   Options: apple, sun, cloud, moon, tulip.
   Trap: apple (opposite-for-next: takes the square that touches the star); sun (wrong-part: takes the square across a corner from it); cloud (wrong-part: takes the face on top, which meets the star); moon (judged-by-look: takes the square farthest away on the paper).
   Given: `{"ask": "opposite-face", "of": "star"}`, givens none; text options.
3. **Difficulty 3.** "Kofi cut five shapes out of card. Each has six squares. Only one of them folds into the cube in the picture. Which one is it?"
   Picture: `cubes`, one white cube. Solution: the net of the answer, one square coloured as the bottom.
   Answer: C (each step of the stairs turns a corner, and no two squares land on one face).
   Options: `net` scenes of one white shape each, `maybe` set, by `rows`: A ["###", "###"]; B ["####", "##.."]; C ["##..", ".##.", "..##"]; D ["####", "#..#"]; E ["##.", ".#.", "###"].
   Trap: A (judged-by-look: chooses the neatest shape, a full rectangle); B (six-squares-enough: two squares land on one face); D (half-checked: the row of four is right, but both flaps hang on one side); E (six-squares-enough: two squares land on one face and one side stays open).
   Given: `{"ask": "which-net"}`, givens none; picture options.
4. **Difficulty 4.** "Three dice stand on the table. The dots on opposite faces of a die add up to 7. You can see three faces of each die. How many dots are on all the hidden faces together?"
   Picture: `die`, `standard`, three dice, top, front and right: 2, 6, 3; 4, 5, 6; 1, 4, 2. Solution: the same dice.
   Answer: 30 (all the dots of three dice are 63; in sight are 11 + 15 + 7 = 33; 63 − 33).
   Options: 14, 16, 30, 33, 63.
   Trap: 14 (wrong-part: counts only the faces on the table, 5 + 3 + 6); 16 (half-checked: counts the backs and the left sides and forgets the faces on the table); 33 (stopped-early: gives the dots in sight); 63 (stopped-early: gives all the dots of three dice).
   Given: `{"ask": "hidden-pips"}`, givens none; number options.
5. **Difficulty 5.** "Dara colours six squares of paper and folds them into a cube, the colours outside. She turns the cube about in her hands. Which of these cubes can be hers?"
   Picture: `net`, `rows` [".#..", "####", "...#"], `faces` in reading order red, blue, yellow, green, orange, purple. Solution: the same net; its steps name the faces round the corner.
   Answer: C (opposite are red and purple, blue and green, yellow and orange; round the corner of orange, red and green the colours go as in C).
   Options: `cubes` scenes of one cube, painted top, front, right: A orange, green, red; B yellow, red, orange; C orange, red, green; D blue, yellow, purple; E red, purple, blue.
   Trap: A (folded-inside-out: the right three colours, the other way round); B (opposite-for-next: yellow and orange are opposite and never seen together); D (half-checked: three faces that do meet, but in the wrong order); E (opposite-for-next: red and purple are opposite).
   Given: `{"ask": "which-cube"}`, givens none; picture options.

## Mistakes
- opposite-for-next: takes a square that touches for the opposite one, or shows two opposite faces side by side.
- folded-inside-out: folds the paper the other way, so that the three right faces go the other way round their corner.
- six-squares-enough: takes any six joined squares for a net, though two would land on one face.
- wrong-part: takes another face than the one asked: the one opposite the front for the one under the die, a wall for the lid.
- half-checked: checks the row of four and not the flaps, the colours and not their order, or leaves out the faces on the table.
- judged-by-look: goes by how neat the shape is, or how far apart two squares lie on the paper.
- stopped-early: gives the dots in sight, or all the dots, where the question asks for the hidden ones.

## Ways
- round-the-base: makes one square the bottom, stands its neighbours up as walls and finds the lid. The goal for every net.
- mark-off: writes "bottom", "back", "left", "top" on the squares of the net; a word used twice means it is no net.
- act-it-out: cuts the net out of squared paper and folds it, or turns a real die.
- draw: draws the net again with the marks, or the cube with its three faces.

## How to explain
Choose a square with many neighbours and lay it on the table: it is the bottom. Fold up the squares
that touch it: they are the walls, one behind, one in front, one at each side. A square beyond a wall
folds over and becomes the lid. Write on each square what it is. If two squares get the same word, the
paper lies double there. The lid is opposite the bottom, and the walls face each other in twos. For
three colours at a corner, put your finger on them one after another and go round: the cube and the
net must go the same way. Opposite faces never meet, so you never see both.

## Pictures
- `net`: one net in the statement, its six squares each with a colour or a picture (a thing the child can name in one word), never both; or five plain shapes as options, with `maybe`. The squares show the side that ends up outside, and the statement says so.
- `cubes`: one cube, its top, front and right face each painted; or one white cube for `which-net`.
- `die`: one to three dice, `standard`, seen from the front, the right and above.
- `choices` draws the options (A) to (E), one scene each.
- Left out: which square is the bottom, which face lands where, an arrow of folding, a dotted cube, the dots of a hidden face, a "7" in the picture. The kind's words name the squares and the faces in sight, never which are opposite.
- Things on faces stand for a name only: where a cube is shown, faces are colours, for a picture would have to stand the right way up. Read-off: none.
- Every task shows its picture.

## Questions
The solver `net` reads scenes of `net` and of `cubes`. It folds a net with the printed side outside: the first square is the top, the square below it on the page the front, the one to its right the right side. A face's name is the word of its `thing`, its `text`, or, with neither, the word of its `color`; its look is its colour, white when it has none, and what it carries.
- lacks solver `net`: the four questions below, scenes of the kinds `net` and `cubes`, no givens in any of them; facts: each face of the net, or the painted cube.
- lacks question `opposite-face` in the solver `net`; the one of `die` stays as it is, for the scene's kind tells them apart. It asks which face lies opposite the face `of` once the net is folded; question members `{"of": 0 to 5 in reading order, or the face's name}`; the scene is one net; reads all six faces; answers `{text}`, the name of the opposite face, or `{number}`, where every face has `pips`. Refused: a face with no name, or two faces of one name; a "?"; more than one net. Example: example 2, `{"text": "tulip"}`.
- `opposite-face` (die): the dots on the face across from one in sight; question members `{"face": "bottom" | "back" | "left", "die"?}`; givens none; reads the die's faces and `standard`; answers `{number}`; refused where the scene is not standard.
- lacks question `meets` (net): which face lies along one side of a square once the net is folded; question members `{"of": as above, "side": "top" | "right" | "bottom" | "left"}`, the side of the square on the page; the scene is one net; reads all six faces; answers `{text}`, the name of that face, or `{number}` with `pips`. Refused: a side where another square of the net is joined already, for it is read off; and what `opposite-face` refuses. Example: the net of example 2, `{"ask": "meets", "of": "star", "side": "top"}` gives `{"text": "cloud"}`, and its right side gives sun.
- lacks question `which-net` (net): which picture option folds into the cube drawn; question members none; the scene is `cubes` with one structure of one cube, plain or its three faces in sight painted by `faces`; the options are scenes of `net`, one net each, with `maybe`; an option is right when its six squares fold into a cube and that cube, turned some way, shows on its top, front and right the looks the drawn cube has there, a mirror image not counted. Answers `{letter}`. Refused: options alike, the same squares with the same faces; an option without `maybe`; a mark on the drawn cube; none or two that are right. Example: example 3, `{"letter": "C"}`; and a cube red on top, blue in front, yellow at the right is made by `rows` [".#..", "####", ".#.."] with faces red, green, blue, yellow, orange, purple, not by the same net with green and yellow changed about.
- lacks question `which-cube` (net): which picture option is a cube the net makes; question members none; the scene is one net, each face a colour of its own; the options are `cubes` scenes of one structure of one cube with its three faces painted; an option is right when the folded cube, turned some way, shows those three colours on its top, front and right, a mirror image not counted. Answers `{letter}`. Refused: a face with a thing, a text or pips; two options that show one corner of the cube with the same colours in the same order round it; none or two that are right. Example: example 5, `{"letter": "C"}`.
- lacks member `maybe` (net): `"maybe": true` on a net: its six squares must hold together edge to edge, but need not fold into a cube, and the kind's words call it "a shape of 6 squares", not "a net of a cube", so that the options give nothing away; not with `standard`. Example: `{"rows": ["###", "###"], "faces": [{}, {}, {}, {}, {}, {}], "maybe": true}`, refused today.
- lacks range (net): the words of the kind in Russian, now English alone: a scene of `net` asked for in Russian is refused, and the course is written in both languages. For example, a net with `maybe` is "фигура из 6 квадратов", without it "развёртка кубика".
- `hidden-pips` (die): how many dots the three faces out of sight of each die have together; question members `{"die"?}`; givens none; reads every face in sight and `standard`; answers `{number}`; refuses a "?" and a scene that is not standard.

## Not allowed
- which-net, meets and hidden-pips at difficulty 1, which-cube below 3;
- a net without the words that the colours or pictures stay outside, wherever the order round a corner decides;
- a picture or a letter on a face of a cube drawn: its way up would have to be right, and nothing checks it;
- two faces of one colour or one picture; a net with one face plain and the rest coloured;
- more than three dice, dice that touch or stand on each other, or a die without the words that opposite faces add up to 7;
- a shape of five or seven squares among six-square ones, which counting gives away;
- a box that is no cube, a net of a pyramid, and the words edge, vertex and "standard die";
- cubes counted in a building (views), and a sheet folded flat (mirror-and-turn);
- how many nets a cube has, and drawing a net from nothing.
