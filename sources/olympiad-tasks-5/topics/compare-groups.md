---
id: compare-groups
title: More, fewer, the same
prerequisites: []
kinds: [bars, groups]
picture: 35
solver: [bars, groups, ages]
questions: [value, before-moves, age, years-until, years-ago]
read_off: []
answer: number
limits: {of-a-kind: 24, colours: 1, clues: 3}
told:
  - {says: "one year older", until: 1}
---

## Idea
A story often ends where the numbers are easy: "now all of them have the same". So write two lines, "before" and "after", one place for each child, and fill the line of after first. Three children have 60 beads and all have the same after Ira gives Max 6: after is 20, 20, 20, and before Ira had 26 and Max 14, while the sum was 60 all the time. Two moves in a row go back one at a time, the last one first, and every move changes two places of the line: the giver gets it back, the other gives it up. The line of after may also be one part, two parts and three parts, or a thing that left the story altogether, and then the sum changes too. The olympiad step is to choose "the same" as the bar and tell every amount of before by it, also when each was changed in another way: one lost 15, one got 6, one doubled, one halved.

Ages are the same thing with years for beads. Everybody gets as many years, so a gap stays; one person at two times is two bars, and what lies between them is the years gone by. Two people who both have the same money left after buying unlike numbers of one thing tell its price in the same way.

Grade 4 keeps three amounts told by the smallest with one sum, one gift before "times as many", one price found from a group, and ages with one fact about another time. From its equal-groups and its ages this topic takes the price of one and the gap that stays, and joins each to a "before" and an "after". Smaller amounts of several parts, 3 : 5, are ratio-sharing's; "half of what is left" time after time is fractions'; one thing shared out twice, with a rest and a shortage, is excess-deficit's; a mean is averages'; two kinds of thing in two bills are shape-sums'.

## The learner can
- write "before" and "after" as two lines with a place for each holder;
- find the line of after from the sum and "all the same", or from the parts it holds;
- go back over two or three moves, the last one first, and change both places of each move;
- say whether a move keeps the sum, or takes something out of the story;
- tell four amounts by one bar, each with its own extra or with something missing;
- draw one person at two times and see which years lie between the two bars;
- use the gap between two people in two other years, neither of them now;
- find a price when two shoppers have the same left.

## Harder
- one move, then all three the same (1) → two moves that meet in one holder (2) → three moves among four holders, the one in the middle asked (3) → a gift "as many as the other has" beside a plain one (4)
- after is "the same" (1, 2) → after is one, two and three parts (3) → a move with one end alone, spent or found, so the sum changes (3, 4)
- four amounts told by the smallest, with a sum (1) → with two extras, and the third told by the second (2, 3) → four amounts, each changed in another way, and then the same (5)
- one person: so many times as old in some years as some years ago (2) → two people and two times, neither of them now (4)
- three ages: the sum, a gap, and "times as old" in some years (3, 4) → in how many years, when the ages of now must be found first (3)
- a price: "a notebook costs as much as 3 pens and 10 coins more", with one bill (2) → two shoppers with unlike purses, the same left (3) → friends who bring unlike numbers of loaves, eat the same, and one pays for her part (4)
- the holder with one move asked (1) → the one with two (2, 3) → how many more one had than another at first (3, 4)
- of the 26 tasks about 11 of moves, 6 of amounts told by one another, 6 of ages and 3 of prices.
- things to change the story: shells in baskets, seeds in boxes, water in tanks, books on shelves, cards, chestnuts, sand on lorries, tickets, players of two teams who change sides, a tortoise and its keeper, an uncle and a niece, two trees, kites, loaves.

## Examples
1. **Difficulty 1.** "The bars show the shells in baskets A, B and C, first before a move and then after it. How many shells were in basket A before the move?"
   Picture: `bars` — before: "A" a part "?", "B" and "C" a part each with no label, a brace at the side over the three, 90; a move, 7 from A to B; after: "A", "B" and "C" one unit each. Solution's: the same bars with 37, 23, 30 before and 30, 30, 30 after.
   Answer: 37 (after the move 90 ÷ 3 = 30 in each; A gave 7 away, 30 + 7 = 37).
   Options: 23, 30, 37, 52, 60.
   Trap: 23 (answered-other-question: gives what basket B held); 30 (stopped-early: gives what each holds after the move); 52 (parts-miscounted: shares 90 by the two baskets of the move, 45 + 7); 60 (answered-other-question: gives A and B together).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
2. **Difficulty 2.** "In 4 years Sami will be 3 times as old as he was 8 years ago. How old is Sami now?"
   No picture. Hidden scene: `bars` — "Then" one unit and a part 12; "Now" one unit and a part 8, a brace "?" below both; "Later" 3 units; a line through the ends of "Then" and "Later". The solution draws it.
   Answer: 14 (from then to later 8 + 4 = 12 years go by, and they are 2 of the 3 parts; one part is 6, so he was 6, and 6 + 8 = 14).
   Options: 6, 12, 14, 18, 22.
   Trap: 6 (stopped-early: gives his age 8 years ago); 12 (parts-miscounted: shares the 12 years by 3 parts, 4 + 8); 18 (answered-other-question: gives his age in 4 years); 22 (reversed-relation: goes 4 years on from 18, not back).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "The bars show the water in three tanks, first before two pumps ran and then after. All the numbers are litres. How many litres were in tank C before the pumps ran?"
   Picture: `bars` — before: "Tank A" and "Tank B" a part each with no label, "Tank C" a part "?", a brace at the side over the three, 900; two moves, 80 from Tank A to Tank C and 30 from Tank C to Tank B; after: "Tank A" one unit, "Tank B" 2 units, "Tank C" 3 units. Solution's: the same with 230, 270, 400 and 150, 300, 450.
   Answer: 400 (after: 900 ÷ 6 = 150, tank C holds 3 × 150 = 450; back: 450 + 30 = 480, 480 − 80 = 400).
   Options: 370, 400, 450, 480, 500.
   Trap: 370 (one-side-undone: takes the 80 off and does not give tank C its 30 back); 450 (answered-other-question: gives the litres after the pumps); 480 (stopped-early: undoes the last move alone); 500 (reversed-relation: does both moves once more, 450 + 80 − 30).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
4. **Difficulty 4.** "Six years ago Mum was 5 times as old as Ivo. In 18 years Mum will be twice as old as Ivo. How old is Ivo now?"
   No picture and no scene. Solution's: `bars` — "Ivo was" one unit, "Mum was" 5 units; "Ivo will" one unit and a part 24, "Mum will" 5 units and a part 24.
   Answer: 14 (6 + 18 = 24 years lie between the two times; the gap is 4 small parts, and later it is just Ivo's age, one small part and 24; so 3 small parts are 24, one is 8, and 8 + 6 = 14).
   Options: 8, 12, 14, 32, 46.
   Trap: 8 (stopped-early: gives Ivo's age six years ago); 12 (parts-miscounted: takes the 18 years to come alone for the 3 parts, 6 + 6); 32 (answered-other-question: gives Ivo's age in 18 years); 46 (answered-other-question: gives Mum's age now).
   Given: solver `ages`, `{"ask": "age", "who": "Ivo"}`, givens `{"people": ["Mum", "Ivo"], "clues": [{"who": "Mum", "times": 5, "of": "Ivo", "ago": 6}, {"who": "Mum", "times": 2, "of": "Ivo", "in": 18}]}`.
5. **Difficulty 5.** "Four boxes hold 117 seeds together. Mei takes 15 seeds out of box 1 and puts 6 new seeds into box 2. She doubles the seeds in box 3 and plants half of those in box 4. Now all four boxes hold the same number. How many seeds were in box 4 at first?"
   No picture. Hidden scene: `bars` — "Box 1" 2 units and a part 15; "Box 2" a part with no label and a dashed part 6; "Box 3" one unit; "Box 4" 4 units with a brace "?" below; a line through the end of the 2 units of Box 1 and the end of the dashed part; a brace at the side over the four, 117. The solution draws it.
   Answer: 48 (let box 3 be one part; then "the same" is 2 parts, box 1 is 2 parts and 15, box 2 is 2 parts less 6, box 4 is 4 parts; 9 parts and 9 are 117, one part is 12, and 4 × 12 = 48).
   Options: 12, 24, 48, 52, 54.
   Trap: 12 (reversed-relation: halves the 24 of box 4 again, where it was twice as many); 24 (stopped-early: gives the number all four hold at the end); 52 (extra-not-taken-off: shares 117 by the 9 parts, 4 × 13); 54 (parts-miscounted: shares 117 − 9 = 108 by the 4 boxes, 2 × 27).
   Given: solver `bars`, `{"ask": "value"}`, givens none.

## Mistakes
- stopped-early: gives the number all have at the end, one part, or the line after only the last move is undone.
- answered-other-question: gives another holder, another person, or the amount of the other time.
- reversed-relation: does the moves once more in place of undoing them, or goes on in time where the story goes back.
- parts-miscounted: shares by the holders of one move, by the holders where the parts are asked, or takes some of the years for all of them.
- one-side-undone: takes a gift back from the one who got it and does not return it to the giver.
- extra-not-taken-off: shares the sum by the parts while the extras are still in it.
- gap-changes: lets one of two people grow older and the other stay as old.
- years-once: adds the years to a sum of ages once, not once for each person.

## Ways
- work-backwards: writes the line of after, undoes the last move in both its places, then the one before. The topic's own way.
- make-a-table: gives each holder a column and each moment a row, with the sum at the side.
- draw-bars: draws "the same" as one bar and every amount of before by it.
- take-off-the-extra: takes the extras off the sum, and adds what is missing, until only equal parts are left.
- gap-stays: finds the gap between two ages and tells it in parts at both times.
- one-first: finds one part, or the price of one, and only then what is asked.
- log-moves: writes a line for every gift, how much each holder has after it, and goes back over the lines to the start.

## How to explain
Do not begin with the first sentence. Look for the moment when you know most: often it is the end, when all have the same. Write that line down, with a place for everybody. Now go back, one move at a time, and take the last move first. Who gave something gets it back, and who got something gives it up, so two places change each time. Look at the sum: did anything leave the story, or did it only change hands? With ages, draw the same person twice, one bar for each time. The piece between the ends is the years that went by, and you can count its parts.

## Pictures
- `bars` shows a line of before and a line of after, with the moves written between them; two to four bars, each a part with no label or 1 to 6 units, one "?", the sum in a brace at the side. The library takes 5 bars, 3 moves, 8 parts and 20 units in a bar, in one run or several; a name has at most 8 characters, and one of 8 wide letters, as "Mum soon", runs into its bar. A run of 2 units or more carries no number inside: a brace over it does.
- The bars of before carry no number but "?", though they are drawn to scale; the statement does not repeat the moves the picture shows. A unit's value, the sum of the parts and the line of after with its numbers never stand in the statement's picture; but where the one brace of before holds the "?", the sum stands in a brace beside after.
- `groups` shows two to four holders as they are after the moves, labelled A to D, with at most 24 like things in each, of the library's objects: shells, chestnuts, books, pencils, buttons, coins, but no seeds, beads or tickets; the moves stand in the statement. On a phone three or four holders stand in two rows. The key never stands as a count in the picture.
- Of the 26 tasks 9 show a picture: all four of difficulty 1, four of the moves of 2 and 3, one of 4. Ages, prices, a doubling gift and boxes that each change in another way are told in words: bars would give the parts away, and the child draws them.
- A task of the solver `ages` has no scene. The solution draws its bars, with "was" and "will" in the names.
- Nothing is read off: the words of the picture name the bars, the units, the sum and the moves, never the value of a unit.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; reads every unit, number, brace, line, move and bar after; answers `{number}`; refused when the numbers leave "?" open or a number shown is not needed. A move has `from`, `to` or both, each a bar by its label. Scenes proved by it:
  - the first, second, third and fifth example;
  - four holders and 200 in all, 12 from A to B, 7 from B to C, 5 from D to A, then the same: A had 57;
  - three children with 150, one spends 30, one finds 12, one spends 15, then the same: the third had 54;
  - four amounts of 1, 2 and 10, 3 and 10, 6 units and 20 with 280 in all: the third is 70;
  - a price: one bar of 5 units and a part 10 under a brace 90 — 2 pens, and a notebook of 3 pens and 10 —, "?" on one unit: 16;
  - the same left: "Ana" a part and 5 units under 200, "Ben" the same part and 2 units under 140, a line through the ends of both first parts, "?" on one unit: 20;
  - loaves: "Ana" 3 and 2 units, "Ben" 3 units and 1, "Cleo" 3 units with a brace 90, "?" over Ana's 2: 60.
  The solver reads the units as they are drawn: that 3 loaves are each one's share, or that a notebook is 3 pens and 10, the writer sees, and the words tell it.
- `before-moves` (groups): how many things the holder `of` had before all the moves; question `{"ask": "before-moves", "of": "B"}`; givens `moves`, 1 to 6 in the story's order, each `{"from", "to", "count"}` or `{"from", "to", "double": true}`, as many as the other holds just then; the scene shows every holder, with a label, after them; answers `{number}`. Refused: two kinds of thing, a double whose `to` holds nothing or an odd number after it, a count above what `to` holds after it. Examples, 12 in each at the end: 8 from A to B, 5 from B to C, 3 from D to A, and B had 9; 5 from A to B, then B doubles C, and B had 13.
- `age` (ages): how old `who` is now, or with `in` or `ago` so many years on or back; givens `people`, 2 to 4 names, and `clues`, 1 to 3: `{"who", "age"}`, `{"who", "older", "by"}`, `{"sum", "is"}`, `{"who", "times", "of"}`, `{"who", "as-old-as"}`, all but `older` with `in` or `ago`, 1 to 50 years; no scene; answers `{number}`. Ages are whole, 1 to 100, and everybody named is at least 1 at the time named; a clue the answer does not need is refused. A clue compares two people at ONE time, so one person at two times is a scene of bars, as in the second example. Example: Gran, Mum and Zoe are 107 together, Mum is 26 years older than Zoe, in 5 years Gran is 4 times as old as Zoe: Zoe is 11.
- `years-until`, `years-ago` (ages): in how many years, or how many years ago, `who` is `times` times as old as `of`, or the ages of `sum` add up to `is`; the same givens; answers `{number}` from 1; a time not reached in whole years is not proved, nor one sum of four ages when they make about 90 or more now, the search being too long; `years-ago` from one sum alone is refused, for somebody might not have been born. Example: Dad, Lia and her twin Max are 60 together, Dad is 4 times as old as Lia: in 20 years he is twice as old.
- What no solver proves, the words tell: that years pass for all alike, that nothing is lost on the way, that all things bought cost the same.

## Not allowed
- grade 4's own tasks alone: three amounts in parts with one sum, one move between two holders and "times as many" after it, the price of one from a group, twice as old with both ages told;
- "3 parts to 5" or a ratio in signs, "a third of": ratio-sharing's and fractions'; half, but once, for one holder whose amount before is asked;
- a rest and a shortage for one and the same sharing: excess-deficit's; a mean: averages';
- three children who one after another double what the other two have, down to the same: grade 4 told it;
- more than four holders or people, three moves in bars or four in `groups`, three facts of ages;
- "everybody is one year older each year", or that a gap between two ages stays, told after difficulty 1;
- two old puzzles in the numbers everybody knows: 5 and 3 loaves with 8 coins to share, and four amounts of 45 that 2 more, 2 fewer, twice and half make alike;
- a letter for a number, an equation, "times more", "times fewer";
- a caption or a sentence that names the number of parts, or says that the way goes back from the end;
- a sum the parts do not share exactly; an age below 1 or over 100, a parent younger than 20 at a birth, a date of birth, anyone who has died;
- a sad story of having less, a child who must give away, a debt, money worries, a real currency.
