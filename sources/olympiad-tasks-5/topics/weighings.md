---
id: weighings
title: Weighings
prerequisites: [shape-sums]
kinds: [balance, bits]
picture: 60
solver: [balance, bits]
questions: [odd-one, suspects, fewest-weighings, most-things, first-weighing, false-bag, totals, first-not, fewest-weights-to]
read_off: []
answer: both
limits: {balances: 3, "asks:most-things": {most: 0, until: 2}, "asks:totals": {most: 0, until: 2}, "asks:first-weighing": {most: 0, until: 2}}
told:
  - {says: "three (equal )?heaps", until: 2}
---

## Idea
One coin among coins that look alike is false, and nobody knows whether it is lighter or heavier. Grade 4 knew which, and made three heaps. Now a tilt says less:
the false coin is a heavy one on the lower pan or a light one on the higher, so both pans stay under suspicion, and only what lies beside is cleared. A level
balance still clears all the coins on the pans. The step of the topic is to count answers. A balance speaks in three ways, two weighings in 3 × 3 = 9, three in 27, and
each way it can come out may stand for one answer alone. Of 5 coins each may be lighter or heavier: 10 answers, more than 9, so two weighings cannot always find the coin and
say its kind too. If only the kind is asked, two are enough for 5 coins or for 100. Coins that are cleared are a tool: they are known to be true, and a pan may be filled with them.
The most coins of which three weighings find the false one and say its kind are 12, with 4 against 4 first; four weighings do it for 39.
Weights are the same count. A weight stands with the thing, on the other pan or beside the balance, three places again: weights of 1, 3 and 9 grams can stand in 27 ways, one of them
empty, and the other 26 weigh each whole mass from 1 to 13 twice, the thing on the left or on the right. One more thought ends the ladder: from bag 1 take one coin, from bag 2
two, and so on; how much is missing on the scales names the bag.

## The learner can
- say after a tilted weighing which things may be heavier, which lighter, and which are cleared;
- join two or three weighings and cross out what each one rules out, when the kind is not known;
- count the answers that are left, and compare them with the ways the balance can still speak: 3, 9, 27;
- plan the next weighing with things already known to be true;
- tell the three aims apart: to find the thing, to say its kind, or both;
- say what weights on both pans can weigh, find the first mass they cannot, and choose the fewest weights;
- find a false bag by taking a different number of coins from each.

## Harder
- who is the odd one, kind not known: two weighings and 4 or 5 balls (1) → 6 to 9 balls, one of them never weighed (2) → three weighings, balls that change pans (3)
- how many can still be the odd one: after one tilted weighing (1) → after two (2) → after three, or two and the rest beside (3)
- how many weighings are sure: 3 or 4 coins, to find the coin (2) → to say only the kind, 6 to 100 coins (3 and 4) → 5 to 12 coins, to find it and say the kind (4) → how many more
  after a weighing already made (3 and 4)
- how many coins on each pan first: 11, 12 or 13 coins and three weighings (4)
- the most coins: two weighings after a level one (4) → three weighings from the start (5)
- weights on both pans: the first mass that three weights cannot weigh (2 and 3) → how many masses four weights weigh (3) → the fewest weights for every mass up to 13, 40 or 100 (3 and 4)
- the false bag: 4 or 5 bags and one weighing on scales that show grams (3) → coins one gram too heavy, 8 bags (4)
- the 26 tasks, about: 7 who is odd, 4 how many are left, 5 how many weighings, 1 how many first, 2 the most coins, 5 of weights, 2 of bags, the reference tasks among them.
- keys, kind not known: to find the coin, 3 and 4 coins 2 weighings, 5 to 13 coins 3; to find it and say the kind, 3 coins 2, 4 to 12 coins 3, 13 to 39 coins 4; to say the kind alone, always 2 from 3
  coins on. After a level weighing two more serve 5 coins beside to find it, and 4 to say the kind too. After a tilt with 2, 3 or 4 on each pan, two more; with 5 to 8, three more; the kind alone, one more after either.
- stories: coins of a toy maker, medals, wooden eggs, keys, beads, chess pieces, tennis balls, tins of tea, biscuits.

## Examples
1. **Difficulty 1.** "Four balls look alike, but one of them has a different weight. Nobody knows whether it is lighter or heavier. The other three weigh the same. The picture
   shows two weighings. Ball D was never weighed. Which ball is the odd one?"
   Picture: `balance`, `perLine` 1 — "1", level: yellow ball A on the left, B on the right; "2", the left pan lower: A on the left, C on the right. Solution picture: the same.
   Answer: C (the level balance clears A and B; the second one is tilted, so C or A is odd, and A is cleared: C is lighter). Options: ball A, ball B, ball C, ball D, It cannot be told.
   Trap: A (stopped-early: reads the second balance alone and takes the lower ball); B (misread-balance: takes a level balance for one that shows the odd ball); D (missed-case: takes the
   ball that was never weighed, though a tilted balance has the odd one on a pan); It cannot be told (misread-balance: thinks that a tilt tells nothing while the kind is not known).
   Given: `{"ask": "odd-one"}` (balance), givens `{"odd": "either", "beside": [{"ball": "yellow", "label": "D"}]}`; options the balls as things and `{"undecided": true}`.
2. **Difficulty 2.** "Nine balls are marked A to I. One has a different weight, and nobody knows whether it is lighter or heavier. The others weigh the same. The picture shows two weighings.
   How many balls can still be the odd one?"
   Picture: `balance`, `perLine` 1 — "1", the left pan lower: A, B, C on the left, D, E, F on the right; "2", level: A, D on the left, B, E on the right. Solution picture: the same.
   Answer: 2 (the tilt clears G, H and I; the level balance clears A, B, D and E; C may be heavier or F lighter). Options: 1, 2, 3, 5, 6.
   Trap: 1 (missed-case: thinks of a heavier ball alone and leaves out F); 3 (misread-balance: takes the tilt as clearing the balls on the pans, and keeps G, H and I); 5 (stopped-early: reads
   the second weighing alone, 9 − 4); 6 (stopped-early: reads the first weighing alone).
   Given: `{"ask": "suspects"}` (balance), givens `{"odd": "either", "things": 9}`; number options.
3. **Difficulty 3.** "An old fruit store has a balance and only these four weights, in kilograms. A basket of pears goes on the left pan. Each weight may then stand on the right pan, stand next to the
   basket, or stay on the shelf. In the end the pans must be level. How many different masses can the store weigh in this way?"
   Picture: `bits`, look `weights`, nothing on the pans, weights of 2, 6, 18 and 54 kg beside the balance. Solution picture: a basket of 34 kg with 2 and 18 on its pan and 54 on the other.
   Answer: 40 (each weight has three places: with the basket, across from it, or on the shelf; 3 × 3 × 3 × 3 = 81 ways; one leaves both pans empty, and the other 80 go in twos, left and right changed over).
   Options: 4, 15, 16, 40, 80.
   Trap: 4 (stopped-early: takes each weight alone); 15 (missed-case: leaves out the weights that stand next to the basket); 16 (stopped-early: uses one or two weights and never three or four);
   80 (double-count: counts each way a second time with the pans changed over).
   Given: `{"ask": "totals", "pans": "both"}` (bits), no givens; number options.
4. **Difficulty 4.** "Among 12 medals that look alike one is false. It is lighter or heavier than the others, and nobody knows which. Hana has a balance with no weights. She does not need to find the medal.
   She only wants to be sure whether it is lighter or heavier. What is the smallest number of weighings that is enough?"
   No picture and no scene. Solution picture: `balance`, 4 coins on each pan, the left pan lower.
   Answer: 2 (4 against 4 and 4 beside. Level: the false one is beside; weigh these 4 against 4 true ones. Tilted: weigh two of the lower heap against its other two; if they tilt, the false one is heavier, if they are
   level, it is in the higher heap and lighter). Options: 1, 2, 3, 4, 6.
   Trap: 1 (lucky-case: hopes that the first weighing tells it; a tilt shows one pan lower, not which pan holds the false one); 3 (first-found-not-best: finds the medal too, which nobody asks); 4 (two-heaps-only: halves
   the medals, 6, 3 and 1 on each pan, and weighs once more); 6 (first-found-not-best: weighs the medals in twos, one against one).
   Given: `{"ask": "fewest-weighings", "find": "kind"}` (balance), givens `{"odd": "either", "things": 12}`; number options.
5. **Difficulty 5.** "A toy maker hides one false coin among true ones. All the coins look alike. The false one is lighter or heavier, and the players are not told which. In three weighings they must be sure to find the
   coin. They must also say whether it is lighter or heavier. What is the largest number of coins the toy maker can use?"
   No picture and no scene. Solution picture: `balance`, 4 coins on each pan, level, "4 coins lie beside" in the words.
   Answer: 12 (after the first weighing two are left, and they speak in 9 ways. Level: each coin beside has two answers, so at most 4 lie beside. Tilted: each coin on the pans has one answer, so at most 9, which
   means 4 against 4. 4 + 4 + 4 = 12, and it can be done: of 4 beside weigh 3 against 3 true ones; of 4 heavy and 4 light ones weigh 2 heavy and 1 light against 2 heavy and 1 light).
   Options: 8, 9, 12, 13, 27.
   Trap: 8 (two-heaps-only: puts all the coins on the pans, 4 against 4, and none beside); 9 (first-found-not-best: makes three heaps of 3 and asks for no more); 13 (stopped-early: shares the 27 ways by two answers a coin, and does not look
   at the first weighing); 27 (missed-case: gives each coin one answer, as if the kind were known).
   Given: `{"ask": "most-things", "find": "both"}` (balance), givens `{"odd": "either", "weighings": 3}`; number options.

## Mistakes
- misread-balance: takes a level balance for one that shows the odd thing, or a tilt for one that tells nothing or clears the pans.
- missed-case: leaves out a case: the lighter thing on the higher pan, the heap beside, a weight next to the thing.
- stopped-early: reads one weighing alone, or gives what one step leaves.
- lucky-case: counts on luck: the first weighing tells it at once.
- two-heaps-only: puts all the things on the pans, half and half, with none beside.
- unequal-heaps: puts more things on one pan than on the other, so that the tilt tells nothing.
- first-found-not-best: takes the first plan that works, or does more than is asked, and looks for no shorter one.
- double-count: counts one mass twice, for two ways to weigh it or for the pans changed over.

## Ways
- grow-a-tree: draws three branches for a weighing, left lower, right lower and level, and writes at each end what may still be true, "C heavy", "F light". The goal here.
- three-heaps: makes three heaps, two equal ones for the pans and one beside. The goal for the first weighing.
- worst-case: asks which of the three ways leaves the most answers, and goes on with that one.
- make-a-table: writes the balls with "may be heavy" and "may be light" beside each and crosses out after every weighing; for weights, the masses in order. Good for weighings drawn.
- act-it-out: plays it with buttons, one of them marked underneath. Good for a first try with four.

## How to explain
Ask what can still be true. Write "heavy" and "light" beside every coin, for each may be the one or the other. Now look at a tilted balance. A coin on the lower pan cannot be light, a coin on the higher
pan cannot be heavy, and a coin beside is true. Cross out. A level balance clears both pans. Then count what is left, and count what the balance can still say: left, right or level each time. If more is left than the balance can say,
no plan will do. And keep the cleared coins: put them on a pan as helpers.

## Pictures
- `balance` draws one to three weighings, `perLine` 1, named "1" to "3". The things are balls of one colour with letters, or, in a single weighing, coins or other objects all alike with none. A pan holds up to 8 things, on two or three
  balances at most 3, so that the letters stay large on a phone. With letters the statement says "ball".
- What lies beside is not drawn: the statement names it or tells how many there are in all.
- The picture's words name each ball on each pan and the lower pan, never what is cleared. They count things alike, "4 coins", and with letters each ball as "1 yellow ball A": so the key of `suspects` is 2 or more, and without letters another number than that of a pan or of both.
- `bits`, look `weights`: two to six weights beside the balance, each of at most 3 digits, all in g or all in kg; nothing on the pans where the question is what can be weighed. A weight shows its number alone, so the statement says the unit.
- About sixteen of the 26 tasks have a picture: every weighing already made and the weights. Plans before anything is weighed, bags of coins and the fewest weights stand in words, with no scene.
- The solution's picture is the first weighing of the plan, or one mass with its weights on both pans. Read-off: none.

## Questions
All the things weigh the same but one. `odd` "either" says that nobody knows whether it is lighter or heavier. What of "either" stands below as a lack, the solver `balance` has for "lighter" and "heavier" alone. It reads scenes as grade 4's: one to three
weighings, as many things on both pans, alike but for their labels.
- `odd-one` (balance): which thing is the odd one; no members; givens `{"odd": "either", "beside": [things]}`, `beside`, 1 to 8 labelled things never weighed, left out when there are none; reads every balance, 3 to 16 things in all; answers {thing}. Where two or
  more can be the one it is not proved, and "It cannot be told" matches.
- lacks range (balance): `suspects` with `"odd": "either"`: how many things can still be the odd one, as the lighter or as the heavier; givens `{"odd": "either", "things": 9}`, things 3 to 100, those on no pan beside; reads every balance; answers {number}, from 1. Refused as
  now. Examples: example 2 gives 2; 4 coins against 4 of 12, tilted, give 8, and level give 4.
- lacks member `find` (balance): in `fewest-weighings`, `most-things` and `first-weighing`, needed with `"odd": "either"` and refused with another: "thing", to know which it is, "kind", to know whether it is lighter or heavier, or "both".
  `fewest-weighings`, givens `{"odd": "either", "things": 12}`, things 3 to 40: the fewest that are sure, by trying every weighing of what may be heavy, what may be light, what is open and what is cleared; 12 things give 3 for "thing", 2 for "kind", 3 for "both"; 13 give 3, 2 and 4.
  With a scene the weighings drawn are made, and it answers how many more: 4 against 4 of 12, tilted, "both", 2; 3 against 3 of 8, level, "thing" 1 and "both" 2. Refused where nothing more is needed.
  `most-things`, `find` "thing" or "both", givens `{"odd": "either", "weighings": 3}`, 2 to 4: 13 and 12; 2 weighings give 4 and 3, 4 give 40 and 39. With a scene of one level weighing `weighings`, 1 to 3, are those to come: 4 against 4 and 2 more give 13 and 12.
  `first-weighing`, `find` "thing" or "both", no scene, things 3 to 40: how many on each pan, refused where more than one number does it: 12 things give 4 for either aim, 13 give 4 for "thing", 11 give 4 for "both". Every answer is {number}.
- lacks question `false-bag` (balance): which bag holds the false coins; question `{"ask": "false-bag"}`; no scene; givens `{"take": [1, 2, 3, 4, 5], "real": 10, "false": 9, "shows": 146}`: `take`, how many coins of bag 1, bag 2 and so on lie on the scales,
  2 to 12 different whole numbers from 0 to 20; `real` and `false`, the grams of a coin, 1 to 100 and different; `shows`, the grams on the scales. Answers {number}, the bag's number; not proved where no bag fits. Example: 15 coins should weigh 150, 4 are missing: bag 4.
- `totals` (bits): how many different whole masses the weights weigh; `{"ask": "totals", "pans": "both"}`; no givens; reads two to six weights with nothing on the pans; answers {number}. 1, 3, 9 and 27 give 40, 1, 4, 9 and 27 give 32.
- lacks question `first-not` (bits): the smallest whole mass, from 1 up, that the weights cannot weigh; question `{"ask": "first-not", "pans": "both"}`, or "one", the weights across from the thing alone; no givens; scene as for `totals`; answers {number}. Examples, both pans: 1, 3
  and 10 give 5; 1, 4 and 9 give 2; 1, 3, 8 and 24 give 37.
- lacks question `fewest-weights-to` (bits): the fewest weights, chosen freely, that weigh every whole mass from 1 to `to`; question `{"ask": "fewest-weights-to", "pans": "both"}` or "one"; givens `{"to": 40}`, 2 to 10 000; no scene; answers {number}: the least w for which 3 taken w
  times as a factor, less 1 and halved, is at least `to`; on one pan 2 taken w times, less 1. Examples: 40 gives 4 and 6, 13 gives 3 and 4.
- What the solver does not prove the words must tell: that the others weigh the same, that there are no weights, which aim is asked, whether the thing's own pan may be used, and that a true coin of the bags weighs so many grams.

## Not allowed
- a question of how many weighings, of the first one or of the most coins with a kind that is known: grade 4 asks that; here it is always open;
- two false things; how many weighings find one of 12 coins and its kind, known everywhere; a proof that fewer cannot do as the question; more than four weighings, more than three drawn;
- "find it" alone where a child may think that the kind must be told too: the statement says what the players must say at the end;
- "how many" where luck is meant: the statement says "sure"; "yes" or "no", "lighter" or "heavier" as the whole answer;
- `totals` with three weights or fewer; the fewest weights that level one drawn thing: grade 4's;
- scales that show grams anywhere but in `false-bag`; `most-things`, `totals` and `first-weighing` before difficulty 3;
- what one thing weighs, from equalities: shape-sums'; putting things in order by weight, or finding the heaviest: tournaments' and ordering's;
- people or animals on a pan; a false coin as a crime: it is a toy maker's slip or a game.
