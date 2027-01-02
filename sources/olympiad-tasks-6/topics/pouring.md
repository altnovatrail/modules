---
id: pouring
title: Buckets, glasses, crossings
prerequisites: []
types: [the-slowest-go-together, two-sandglasses, what-can-be-poured, back-from-the-goal, gather-then-give-out]
kinds: [river, containers, graph, line, grid]
picture: 55
solver: [river, sandglasses, containers, machine, graph]
questions: [quickest, run-out, cannot-time, can-time, fewest-turns, cannot-measure, can-measure, fewest-presses, fewest-calls]
read_off: []
answer: both
told:
  - {says: '\bstart (?:at|from) the (?:end|goal)\b', until: 1}
---

## Idea
A plan of moves, with little to work with: one boat, two glasses, two buttons. The child finds the plan, and sees why it cannot be shorter, or why no plan leads there. Grade 4 kept a diary of pours and crossings and counted the moves; that is known. Here one thinks before one moves: which two go together, what is left over, what every amount is made of, where the last step came from, who has to know first.

`the-slowest-go-together`: two slow ones in one boat cost as much as the slower of them alone. But somebody quick must already wait on the other bank to bring the boat back. With 2, 3, 7 and 9 minutes: the two quick ones go over, one comes back, the two slow ones go, the other quick one comes back, and the quick ones go again, 3 + 2 + 9 + 3 + 3 = 20. Were the quickest to take each one over, it would be 23. The child works out both plans, for the
second is sometimes the better one. In grade 4 every crossing counted the same; here each has its price.

`two-sandglasses`: when one glass runs out, a known rest is left in the other, and a known amount has run down. Turned over at that moment, the glass gives back just as many minutes as it has run. Glasses of 3 and 5 minutes: at 5 the small one, turned at 3, has run for 2; turned again it gives 2 more, 7 in all. The sign: glasses with no marks, and a time that no whole turns give. Time runs by itself; in `what-can-be-poured` only a pour changes anything.

`what-can-be-poured`: every amount in the buckets is made of one common part. Buckets of 6 and 10 litres only ever hold an even number. A large tank that was full at the start holds the rest: full less so many parts. So one asks two things of a number: is it so many parts, and is there room for it, or is it what stays in the tank? Only when the last of the tank fits into a bucket do other amounts come. Grade 4 found by a full list what never comes; here the common part says it at once. In the topic invariants it is shown that no row of
moves leads somewhere, by what stays the same; here one measures, and has to know both what can and what cannot be.

`back-from-the-goal`: forwards there are two ways at every step, backwards nearly always one. Buttons "add 1" and "times 3", from 1 to 31: 31 cannot be shared by 3, so the last press added 1; 30, then 10, 9, 3, 1, 5 presses. Share whenever it can be done, for that takes the most off. Grade 4 went back along steps that were told; here nobody tells which step it was.

`gather-then-give-out`: everybody has one piece of news, and a call tells each of the two all that the other knows. First gather: those on the edge call those in the middle. Then four in the middle swap all they have in 4 calls, in twos and crosswise. Then give out, one call for each who called in. Five friends need 1 + 4 + 1 = 6. If all goes through a single friend, 4 calls bring it in and 3 take it out again, 7. The order of the calls is the step.

## The learner can
- send the two slowest together, and see to it that someone quick can bring the boat back;
- work out two plans in minutes, and say when each of them is better;
- keep a table of the time and of the sand in two glasses;
- use the sand that has run down as a new, shorter glass;
- find the common part of all the vessels, and tell what can never be measured;
- see what the rest in a full tank can be, and that room is limited;
- go back from a goal, and say why the step before could only be this one;
- plan how news is gathered, swapped and given out;
- say why a shorter plan is not enough, or show that one is missing something.

## Harder
- `the-slowest-go-together`: four friends, 1, 2, 6 and 9 minutes (1) → 3, 4, 10 and 11: 26; five friends, 2, 3, 7, 10 and 12: 32 (2) → four of whom the second is not quick, 1, 4, 5 and 12: here the quickest takes each, 23, and the other plan takes 25; a boat for three, 1, 2, 4, 7 and 9: 14 (3) → six friends, 1, 2, 5, 8, 10 and 12: 32 (4)
- `two-sandglasses`: 7 and 11, both started; the egg goes in when the small one runs out, the large one is turned once: 4 + 11 = 15 (1) → a plan is told, how long is it; another, where the cake goes in at a later turn (2) → which time can never be measured from the start with 7 and 9: of 9, 11, 12, 14 and 16 the 12 (3) → how few turns for 8 minutes with 3 and 7, the two at the start counted: 5; can it be, and why: 9 minutes with 5 and 7, yes, for the 2 minutes that have run down run back (4)
- `what-can-be-poured`, always a tank and no tap: a full tank of 14 and two buckets of 4: 4, 6, 10 and 14 come, 8 never (1) → 19, 12 and 4: 3, 7, 8 and 11 come, 14 never (2) → two buckets with a common part, one number in a bucket, one in the tank; can it be, and why: 8 litres from 19, 10 and 5, no (3) → a tank of 18 that holds 17, with 10 and 4 (4) → can there be 16 litres from 19, 12 and 8, and why: yes, for the 11 left in the tank fit into the bucket for 12, and then other amounts come (5)
- `back-from-the-goal`: from 1 to 10 by "add 1" and "double": 4 presses (1) → from 1 to 25: 6 (2) → "take away 3" and "double", from 4 to 17: 5, so that one adds on the way back; from 1 to 84 by "add 1" and "double": 8 (3) → "add 2" and "times 5" (4) → three buttons, or a goal of four digits (5)
- `gather-then-give-out`: four friends: 4; a list of calls is told, how many friends know all the news in the end (2) → five friends: 6; six friends, and calls at the same time take one evening: 3 evenings (3) → a ring of six huts with lines drawn, no four of them in a ring: 9; or letters, which tell only the one who gets them: 6 for four friends (4) → a net with a ring of four in it (5)
- Stories, two a type at most: a rope bridge with one torch, a narrow cave, a lift for two, eggs and cakes, a potion, paint for a fence, a fish tank, a counting machine, a plant that grows by a leaf or doubles, a stone moved on stairs, news in a mountain village, recipes among cooks, ships with signal lamps.

## Examples
1. **Difficulty 1, `the-slowest-go-together`.** "Four friends want to get across a river. The boat holds two. The picture shows how many minutes each of them needs to row across alone. When two go together, the crossing takes as long as the slower one needs. Somebody must row the boat back each time. What is the smallest number of minutes in which all four can be across?"
   Picture: river — Ada 1 min, Ben 2 min, Kim 6 min and Leo 9 min on the left bank, a boat with 2 seats at the left bank. Solution picture: the same with the `log` Ada and Ben, Ada, Kim and Leo, Ben, Ada and Ben.
   Answer: 16 (Ada and Ben go over, 2, Ada comes back, 1, Kim and Leo go together, 9, Ben comes back, 2, Ada and Ben go over, 2; if Ada takes each one over, it is 2 + 1 + 6 + 1 + 9 = 19). Options: 11, 14, 16, 18, 19.
   Trap: 11 (nobody-comes-back: adds two boats, 2 and 9); 14 (stopped-early: leaves out the last crossing of Ada and Ben); 18 (slow-apart: adds the minutes of all four); 19 (first-found-not-best: lets Ada take each one over).
   Given: `{"ask": "quickest"}` (river), no givens; number options.
2. **Difficulty 2, `two-sandglasses`.** "Pia has two sandglasses. The small one runs for 5 minutes, the large one for 8 minutes. She starts both at once and puts a cake into the oven. When the small glass runs out, she turns it over at once. When the large glass runs out, she turns the small one over again. When the small glass runs out after that, the cake is ready. How many minutes was it in the oven?"
   No picture and no scene. Solution picture: line — style `numbers`, 0 to 11, with jumps from 0 to 5, 5 to 8 and 8 to 11.
   Answer: 11 (the small glass is turned at 5; at 8 it has run for 3 minutes, so 3 minutes of sand lie below; turned over, they run back, 8 + 3). Options: 8, 10, 11, 13, 15.
   Trap: 8 (stopped-early: gives the moment of the last turn); 10 (stopped-early: lets the small glass run out without the last turn); 13 (glass-taken-full: counts five whole minutes after the last turn); 15 (glass-taken-full: counts the small glass as full three times).
   Given: `{"ask": "run-out"}` (sandglasses), givens `{"glasses": [5, 8], "plan": [{"when": "start", "turn": [1, 2]}, {"when": 1, "turn": [1]}, {"when": 2, "turn": [1]}]}`; number options.
3. **Difficulty 3, `what-can-be-poured`.** "The tank in the picture is full, and the two buckets are empty. Nothing has marks, and there is no tap. Water may only be poured from one vessel into another, until the first is empty or the second is full. Only one of these amounts can never be in any of the three vessels, however long one pours. Which one?"
   Picture: containers, unit "l", no marks — a tank A of 17 l, full, a bucket B of 8 l and a bucket C of 6 l, empty. Solution picture: the rows 17, 0, 0; 9, 8, 0; 3, 8, 6 with their amounts.
   Answer: 10 (8 and 6 are made of twos, so the buckets always hold an even number, 8 at most; the tank holds 17 less an even number, so it is odd; 10 is even, and no bucket has room for it). Options: 3, 4, 9, 10, 11.
   Trap: 3 (stopped-early: fills one bucket and not the other); 4 (stopped-early: does not pour from bucket to bucket a second time); 9 (poured-past-full: looks for even numbers alone, and forgets what stays in the tank); 11 (poured-past-full: the same).
   Given: `{"ask": "cannot-measure"}` (containers), givens `{"tap": false}`; number options.
4. **Difficulty 4, `back-from-the-goal`.** "A counting machine has two buttons. The red button adds 2 to the number on the screen. The blue button makes the number 5 times as large. Now the screen shows 1. What is the smallest number of presses that brings it to 287?"
   No picture and no scene. Solution picture: grid — three rows of three, 1, 5, 7; 9, 11, 55; 57, 285, 287.
   Answer: 8 (go back from 287: it does not end in 0 or 5, so 2 was added, 285; share by 5, 57; 55; share, 11; then 9, 7, 5 and 1; to share as soon as one can takes off far more than any press of 2). Options: 6, 7, 8, 9, 20.
   Trap: 7 (off-by-one: counts the numbers between 1 and 287); 9 (off-by-one: counts the numbers on the screen, the first one too); 6 (stopped-early: goes back to 7 and stops); 20 (first-found-not-best: begins with two blue presses, and must then add 2 sixteen times).
   Given: `{"ask": "fewest-presses"}` (machine), givens `{"from": 1, "to": 287, "buttons": ["+2", "×5"]}`; number options.
5. **Difficulty 5, `gather-then-give-out`.** "Seven mountain huts are joined by the telephone lines in the picture. Only two huts with a line between them can call each other. This morning each hut has its own piece of news. In a call both tell all that they know. What is the smallest number of calls after which every hut knows all the news?"
   Picture: graph — circles A (0, 0), B (4, 0), C (7, 3), D (3, 4), E (0, 7), F (7, 7) and G (3.5, 8); lines A–B, B–C, C–D, D–A, E–A, F–C, G–F and G–C. Solution picture: the same with the lines of the ring A, B, C, D highlighted.
   Answer: 10 (E calls A, F calls C and G calls C, 3 calls; A, B, C and D stand in a ring, and A–B, C–D, B–C, D–A bring all the news to all four, 4 calls; then A calls E, and C calls F and G, 3 calls; a program has tried all orders, and 9 calls are never enough). Options: 6, 9, 10, 11, 12.
   Trap: 6 (stopped-early: gathers all the news in one hut and does not give it out); 9 (stopped-early: three calls in the ring, and one of the four does not know all); 11 (first-found-not-best: gathers all in one hut and gives it out from there); 12 (first-found-not-best: the same, and even the last caller is called back).
   Given: `{"ask": "fewest-calls"}` (graph), no givens; number options.

## Mistakes
- slow-apart: sends each slow one on his own, and pays for both.
- nobody-comes-back: counts only the crossings over, and forgets that the boat must come back.
- first-found-not-best: takes the first plan that works: the quickest takes all, the larger button first, all news through one friend.
- stopped-early: leaves out the last crossing, the last turn or the giving out, or tries one move and no more.
- glass-taken-full: counts the whole time of a glass that was turned before it had run out.
- any-amount-poured: thinks that with patience every amount can be measured.
- poured-past-full: forgets what stays behind in the tank, or that a bucket has no more room.
- off-by-one: counts the numbers on the screen and not the presses.

## Ways
- work-backwards: asks which step came last, and which before it. The goal for buttons and for a told end.
- find-the-common-part: finds the largest part that all the vessels are made of, and counts in these parts. The goal for what can be measured.
- log-moves: writes a line for every move, with the time and what each glass or vessel holds.
- make-a-table: writes the two plans side by side, and adds up each.
- act-it-out: moves buttons over a paper river, or plays the calls with slips of paper. Good for a first try.

## How to explain
Do not begin at once with the first plan that comes to you. Ask what costs the most. Can two dear things be done at the same time? Who must be over there before, so that it can go on? With glasses, write down at every turn how much has run and how much is left. With vessels, ask what all of them are made of. With buttons, start from the end: which press can have been the last? With news, gather first and give out later. When you have a plan, look at it once more. Is there a
move that two others could save?

## Pictures
- river: four to six characters, `person.girl`, `person.boy` or `person.child`, with a label of at most 6 letters and their minutes, a boat of 2 or 3 seats; at most 8 characters are drawn. A bridge with a torch is the same task told in words, for the picture is always a river. The solution draws the `log`, up to ten crossings.
- containers: two or three vessels with a label of one letter and the capacity, no marks; the start alone. A vessel partly full at the start has `amounts`. A solution draws at most three rows.
- graph: four to seven circles with a letter, and a line where a call can be made; where all can call all there is no picture. An arrow is a letter sent.
- line and grid: in solutions, the minutes, or the numbers on the screen, more than six of them in rows of a grid.
- All crossings by boat, most vessels and four or five tasks with calls have a picture, 14 to 19 of the 30. Glasses and buttons are told in words.
- Never drawn in a statement: who goes first, the sand in a glass at a turn, the common part, the ring of four. Nothing is read off.

## Questions
- `quickest` (river): the fewest minutes that bring all across; a crossing takes as long as its slowest rider; no givens; it reads all characters, their `time`, where they stand, and the boat; {number}. Two to eight characters. For a bridge the hidden scene is a river, and the solution draws it as one: say so in its steps.
- `cannot-measure` (containers): the one number offered that no vessel ever holds; given `tap`; {number}; at most three vessels and a capacity of 20; not proved where two never come. A full tank of 19, with 12 and 4: 3, 4, 7, 8, 11, 12, 15 and 19 come. A tank of 18 that holds 17, with 10 and 4: 1, 12, 14 and 16 never do. The water must be more than both buckets hold together, or the odd rest gets into a bucket and mixes the numbers: that is the step at difficulty 5 alone.
- `can-measure` (containers): whether some vessel can come to hold `measure`, a given from 1 to 20, with `tap`; {truth}; refused where a vessel holds it at the start or none is so large. The tank of example 3: 10 no, 9 yes. Full, 19, 12 and 8: 16 yes, by 11, 0, 8; 0, 11, 8; 8, 11, 0; 8, 3, 8; 16, 3, 0. For the tasks with reasons; that all is made of one part is the writer's.
- Solver `sandglasses`: two or three glasses with no marks; a glass runs while sand is on top, and is turned at the start or at a moment when one of them runs out, two at once too. All glasses begin with their sand below. No scene. Givens `glasses`, whole minutes from 1 to 60. Its questions:
- `run-out` (sandglasses): given `plan`, 1 to 8 steps of `{"when": "start" or the number of the glass that has just run out, "turn": numbers of glasses}`, in order; one step may have `begin` true: the time counts from there, else from the start; its `turn` may be `[]`. How many minutes until the glass has run out that the last step turns, just one; {number}. Every moment when a glass runs out is a step, with `turn` `[]` where nothing is done; glasses that run out together share one. Example 2: 11. 7 and 11, both started, begin when the first has run out, then the second is
  turned: 15.
- `cannot-time` (sandglasses): which number offered, 1 to 120, is no moment, counted from the start, at which a glass runs out, whatever is turned; {number}, no answer where two never come. 7 and 9, of 9, 11, 12, 14 and 16: 12.
- `can-time` (sandglasses): given `time`, 1 to 120, whether it is such a moment; {truth}. 5 and 7, 9: yes; 8: no.
- `fewest-turns` (sandglasses): given `time`: how few single turns, the ones at the start counted, until a glass runs out at just that time; {number}; no answer where it never comes. 3 and 7, 8: 5. 4 and 7, 10: 4.
- `fewest-presses` (machine): the fewest presses from one number to another. No scene. Givens `from` and `to`, 1 to 10 000, and `buttons`, two or three different operations as a box writes them, "+2", "-3", "×5", "÷2"; a number stays whole and from 0 to 20 000. {number}; no answer where none leads there. Example 4: 8. 1 to 84, "+1" and "×2": 8. 4 to 17, "-3" and "×2": 5.
- `fewest-calls` (graph): each point has its own news, a line can be used for a call again and again, and in a call both learn all that the other knows; how few calls until all know all; {number}. A graph of 3 to 7 points, all joined, at most 10 lines, no lengths; an arrow, a letter: only the one it leads to learns. Or no scene and the given `people`, 3 to 6, where all can call all, and `letters` true for letters. Member `at-once` true: calls of different
  people at the same time are one round, and the rounds are counted. Or member `know` true, with the given `calls`, pairs in order, of names, or of numbers from 1 with `people`: how many know all at the end. Example 5: 10. 4 people: 4; 5: 6; 6: 8; 4 with letters: 6; 6 at once: 3. A ring of 5: 7; a ring of 6: 9.
- What no solver proves: that no shorter plan exists for a reason a child can see; the solution says that all orders were tried, or gives the bound.

## Not allowed
- the fewest pours, a diary of told pours, a tap and two buckets with a common part, who may not stay alone on a bank, a big and a small animal in a boat: grade 4's;
- a boat or a bridge that does not say that two go as fast as the slower one, and that it must come back; a river or a cave made frightening;
- a time of sandglasses that the common part of the two forbids: that is `what-can-be-poured`; a sandglass turned at a moment that no glass shows, "half of the sand", seconds;
- litres with a part, a vessel above 20 litres, more than three vessels; a statement that leaves open whether there is a tap;
- a goal with two shortest ways of which the solution shows one and is silent about the other; more than ten presses;
- calls of three at once; more than six friends who can all call each other;
- "why is a shorter plan impossible" as a question: ask for the number. A side with its reason is for vessels and glasses alone.
