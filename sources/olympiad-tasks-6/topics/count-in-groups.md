---
id: count-in-groups
title: Count in groups
prerequisites: [enumeration]
types: [half-by-symmetry, both-counted-twice, parity-patterns, sum-of-all-numbers, place-after-striking-out]
kinds: [groups, line, grid, column, numberline]
picture: 15
solver: enumerate
questions: [how-many-orders, how-many-numbers, how-many-chosen, sum-of-numbers, number-at]
read_off: []
answer: number
---

## Idea
There are too many cases for a list, and the cases differ too much for one long product. So they are counted in whole packs: in twos that mirror each other, in packs taken off and given back, in patterns of odd and even, in columns, in numbers that were struck out. Enumeration has shown how many orders and how many sets there are; that is known here. The new question is always: which cases belong together, and how large is such a pack?

`half-by-symmetry`: each case has a mirror in which two things have changed places. If the one fits, the other does not. So exactly half of all cases fit, and nobody has to look at them. Four children in a row, Ada somewhere before Ben: 24 orders in all, 12 fit. Two such wishes about four different children halve twice. The step is wanted where a rule says "before", "larger", "heavier", and nothing else. Cases that are their own mirror, as two equal digits, are set aside first. In `sum-of-all-numbers` the packs are columns, not twos. In a task with a fixed order of three things enumeration counts the sets.

`both-counted-twice`: take the cases off that break the first rule, then those that break the second; what breaks both has gone twice, so give it back once. Of 24 orders of four things, A is not to be first and B not last: 24 − 6 − 6 + 2 = 14. With three rules the twos are given back, and what breaks all three goes once more. Grade 5 did this with numbers shared by two numbers; here the rules speak of orders, of digits and of who gets something, or there are three of them. One asks how many; in `place-after-striking-out` one asks which.

`parity-patterns`: only what is left over matters, so put "odd" or "even" in place of each number, list the few patterns that fit, and count each pattern by a product. Two of the cards 1 to 5 with an even sum: both even, 1 way, or both odd, 3 ways, 4 in all. With sharing by 3 there are three kinds of cards and a few patterns more. The step is wanted where a sum, a product or two neighbours are asked about, and the numbers are many. In the topic chance such a count is set against all cases; here the count is the answer.

`sum-of-all-numbers`: many numbers are made of the same digits, and all of them are added. Do not add numbers, add columns: each digit stands equally often in each column. With the cards 1, 2 and 3 there are six numbers, each digit stands twice in each column, a column adds up to 12, and 12 × 111 = 1332. The step is wanted where the numbers themselves are asked for, not how many there are. Grade 5 only counted such numbers.

`place-after-striking-out`: some numbers of the long row are struck out, and the rest are numbered anew. The new number is the old one less all that were struck out up to it. So guess, count what was struck out, add it, and look whether the larger number has passed one more. Without the squares, place 8: two squares up to 8, so 10; but 9 has been passed too, so 11. In `place-in-ordered-list`, of enumeration, the list is made of cards and is opened pack by pack; here the row is that of all numbers, and only a few are missing.

## The learner can
- say which two cases mirror each other, and that just one of them fits;
- set aside the cases that are their own mirror, before halving;
- halve twice, when two wishes have nothing to do with each other;
- take off what breaks each of two or three rules, and give back what was taken off twice;
- put odd and even, or what is left by 3, in place of the numbers, and list the patterns;
- add all numbers of a family by columns, also when a 0 may not stand in front;
- find the number that stands at a place after some were struck out;
- look at the guess once more, for it may have passed another number that was struck out.

## Harder
- `half-by-symmetry`: five children, one somewhere to the left of another: 60 (1) → seven books on a shelf, two wishes about four of them: 1260; numbers of three different digits from 1 to 9 whose first digit is larger than the last: 252, or of three of the cards 2, 4, 5 and 7: 12 (2) → a lock with three wheels from 1 to 9, the first larger than the last, equal ones aside first: 324; any handful of the cards 1 to 10 with an odd sum: 512, for the mirror puts the card 1 in or takes it out (3) → stones of 1 to 9 kilograms, each on one of two pans, the left pan the heavier one: 256 (4)
- `both-counted-twice`: numbers from 1 to 100 that are neither even nor a square: 45 (1) → five acts of a show: 78; numbers from 1 to 120 that can be shared by none of 2, 3 and 5: 32 (2) → six different pictures for three rooms, no room left empty: 540 (3) → five children in a row, Ada not beside Ben, and Ben not beside Cem: 36; four-digit numbers with at least one 5 and at least one 7: 920 (4)
- `parity-patterns`: two of the cards 1 to 9 with an even sum: 16 (1) → the cards 1 to 6 in a row, an odd one and an even one always in turn: 72 (2) → three of the cards 1 to 11 with an odd sum: 80; two of 1 to 20 whose sum can be shared by 3: 64 (3) → three of 1 to 9 whose product can be shared by 4: 54 (4) → four of 1 to 12 whose sum can be shared by 3: 165 (5)
- `sum-of-all-numbers`: the cards 2, 3 and 4, all three used: 1998 (1) → two-digit numbers of odd digits, a digit may come twice: 1375 (2) → the sum of all the digits on tickets from 1 to 999: 13500; three-digit numbers of odd digits that read the same from both ends, where two columns go together: 13875 (3) → three of four cards: 13320 (4) → four cards with a 0 among them: 83772 (5)
- `place-after-striking-out`: every fourth number is missing, place 50: 66; the cubes are missing, place 200: 205 (2) → houses whose number has no digit 4, the hundredth house: 121; all that can be shared by 3 or by 5 are missing, place 100: 187 (3) → the squares are missing, place 2000, and the guess 2044 has passed 2025: 2045 (4) → squares and cubes at once: 1039 (5)
- stories: a row for a photo, books on a shelf, lessons of a day, a small circus, a bicycle lock, number cards, raffle tickets, stones and a balance, picture cards given away, house numbers, lanterns along a path, lockers in a hall, seats of a theatre

## Examples
1. **Difficulty 1, `half-by-symmetry`.** "Five children stand in a row for a photo. Mia and Omar are two of them. Mia wants to stand somewhere to the left of Omar. Other children may stand between them. In how many different orders can the five children stand?"
   No picture and no scene. Solution picture: grid — two rows of five cells with the names, in which only Mia, on yellow, and Omar, on blue, have changed places.
   Answer: 60 (there are 5 × 4 × 3 × 2 × 1 = 120 orders; let Mia and Omar change places, and the orders fall into twos, of which one fits; 120 ÷ 2). Options: 10, 15, 24, 60, 120.
   Trap: 10 (stopped-early: chooses the two places for Mia and Omar, and forgets the other three children); 15 (choices-added: adds 5, 4, 3, 2 and 1); 24 (missed-case: counts only the orders in which Mia stands right beside Omar); 120 (stopped-early: counts all the orders).
   Given: `{"ask": "how-many-orders"}` (enumerate), givens `{"things": ["Mia", "Omar", "Ada", "Ben", "Cleo"], "rules": [{"who": "Mia", "is": "left-of", "of": "Omar"}]}`; number options.
2. **Difficulty 2, `both-counted-twice`.** "A small circus has five acts: a clown, a singer, a juggler, a magician and a dancer. Each act comes once. The clown must not be the first act. The singer must not be the last one. In how many different orders can the five acts come?"
   No picture and no scene. Solution picture: grid — the clown's place, `rowLabels` "1" and "2–5", the singer's, `colLabels` "5" and "1–4", with 6, 18, 18 and 78 in the cells.
   Answer: 78 (120 orders in all; the clown is first in 24, the singer last in 24, both at once in 6, and these 6 were taken off twice: 120 − 24 − 24 + 6). Options: 42, 66, 72, 78, 96.
   Trap: 42 (stopped-early: gives the orders that break a rule); 66 (shared-once: takes the 6 orders off once more, in place of giving them back); 72 (shared-once: forgets to give them back); 96 (stopped-early: looks at one of the two rules).
   Given: `{"ask": "how-many-orders"}` (enumerate), givens `{"things": ["clown", "singer", "juggler", "magician", "dancer"], "rules": [{"who": "clown", "is": "not-at", "place": "left-end"}, {"who": "singer", "is": "not-at", "place": "right-end"}]}`; number options.
3. **Difficulty 3, `parity-patterns`.** "Eleven cards carry the numbers 1 to 11, one on each card. Noor takes three cards at once. She wants the sum of her three numbers to be odd. It does not matter in which order she holds the cards. In how many ways can she choose them?"
   No picture and no scene. Solution picture: grid — the rows O, O, O and O, E, E, with 20 and 60 as `rightLabels`.
   Answer: 80 (six cards are odd and five are even; three odd ones, 6 × 5 × 4 ÷ 6 = 20 ways; one odd and two even ones, 6 × 10 = 60 ways; 20 + 60). Options: 20, 36, 60, 80, 165.
   Trap: 20 (missed-case: thinks only of three odd cards); 36 (choices-added: adds 6 and 10 in the second pattern); 60 (missed-case: thinks only of one odd card); 165 (stopped-early: counts all the ways to take three cards).
   Given: `{"ask": "how-many-chosen"}` (enumerate), givens `{"numbers": [1, 11], "size": 3, "sum": {"parity": "odd"}}`; number options.
4. **Difficulty 4, `sum-of-all-numbers`.** "Tara takes three of these cards and lays them side by side. So she gets a three-digit number. She does this in every possible way and writes each number down once. Then she adds all the numbers on her list. What is the sum?"
   Picture: groups — one group of the four digit cards 1, 4, 7 and 8, with no holder, `rows` 1. Solution picture: grid — `rowLabels` 1, 4, 7 and 8, three columns with "6 ×" in every cell, `bottomLabels` 120, 120, 120.
   Answer: 13320 (there are 4 × 3 × 2 = 24 numbers; in each column each of the four digits stands 24 ÷ 4 = 6 times; a column adds up to 6 × 20 = 120, and 120 × 111 = 13320). Options: 120, 360, 2220, 12000, 13320.
   Trap: 120 (stopped-early: gives the sum of one column); 360 (place-counted-once: adds the digits of all three columns as if they were ones); 2220 (missed-case: lets each digit stand only once in each column); 12000 (place-counted-once: counts the digits only as hundreds).
   Given: `{"ask": "sum-of-numbers"}` (enumerate), givens `{"places": 3}`; number options.
5. **Difficulty 5, `place-after-striking-out`.** "Lanterns along a path have the numbers 1, 2, 3 and so on. All lanterns whose number is a square are taken away, such as 1, 4 and 9. All whose number is a cube are taken away too, such as 1, 8 and 27. The lanterns that stay get the new numbers 1, 2, 3 and so on, in the same order. Which old number did the lantern have that now has the number 1000?"
   No picture and no scene. Solution picture: numberline — 21 ticks from 1020 by 1, numbers at 1020, 1030 and 1040, a red cross at 1024 and the point A at 1039.
   Answer: 1039 (up to 1000 there are 31 squares and 10 cubes, and 1, 64 and 729 are both, so 38 are gone: guess 1038; but 1024 is a square too, so 39 are gone: 1039; the next square is 1089 and the next cube 1331). Options: 962, 1032, 1038, 1039, 1042.
   Trap: 962 (stopped-early: gives how many lanterns up to 1000 stay); 1032 (missed-case: takes only the squares away); 1038 (stopped-early: does not see that the guess has passed 1024); 1042 (shared-once: takes 1, 64 and 729 away twice).
   Given: `{"ask": "number-at"}` (enumerate), givens `{"from": 1, "to": 10000, "keep": [{"square": true}, {"cube": true}], "match": "none", "at": 1000}`; number options.

## Mistakes
- stopped-early: gives all the cases, or those that break a rule, or the sum of one column, or the first guess of a place.
- missed-case: leaves a pattern out, counts only neighbours where "somewhere before" is meant, or forgets one of the sorts that are struck out.
- shared-once: does not give back what was taken off twice, or takes it off once more.
- mirror-of-itself: halves all the cases, though in some of them both are equal, or a 0 in front spoils the mirror.
- place-counted-once: counts what a digit is worth in one column only, or as ones in all of them.
- choices-added: adds the choices within one pattern, where they are multiplied.
- leading-zero: lets a number begin with 0, and adds it with the others.
- off-by-one: is wrong by one place at the end of a row that was numbered anew.

## Ways
- pair-with-its-mirror: lets two things change places, and sees that of each two cases one fits. The topic's own way for "exactly half".
- take-off-the-bad: counts all, takes off what breaks a rule, and gives back what was taken off twice.
- odd-or-even: puts odd and even, or what is left over, in place of the numbers, and lists the patterns.
- add-the-worth: adds column by column, each digit as often as it stands there.
- multiply-by-places: counts one pattern or one pack by a product of choices.
- make-a-table: writes the patterns in lines, with the count of each, and adds the last column.

## How to explain
Do not start a list; you would be writing till evening. Ask which cases belong together. Can you swap two children and turn a good order into a bad one? Then there are as many good ones as bad ones. Does a case break two rules at once? Then it went twice, so give it back. Is only odd or even important? Write just O and E, and see how few patterns are left. When all numbers are to be added, look down one column: how often does each digit stand there? And when some numbers have gone from a row, guess, count the missing ones, and check your guess again.

## Pictures
- groups: one group of three or four digit cards, a group holds no more, each another digit, with no holder and `rows` 1, so that they stand in one line; never 6 and 9 together, for a card can be turned. More cards, or cards in a row from 1 on, are told in words. The alt text names each card, so the statement does not repeat them.
- line, style `row`, grid, column and numberline stand in the solution alone: at most ten things in one row, a grid of up to 3 by 4 cells with a number in each, its labels of at most 6 characters, a number line of up to 31 ticks, its points at least two ticks apart. A solution has one scene: two rows that mirror each other, or two patterns, are the rows of one grid. The letters O and E stay as they are in Russian unless the task's `texts` give others.
- Pictured are three to five of the 30: three of `sum-of-all-numbers`, and one or two in which numbers are made of three or four cards, as of `half-by-symmetry`. All the other tasks are told in words: orders and chosen cards read no scene, and five children drawn in a row would show one order as if it were the one meant.
- Never in the statement: two orders that mirror each other, the sum of a column, the letters O and E, a number line with what was struck out. Nothing is read off.

## Questions
- `how-many-orders` (enumerate): the orders of the givens `things`, at most seven names, that keep one to six `rules`: `left-of` for half, `not-at` an end and `not-next-to` for two rules that overlap; a scene is refused; {number}. Seven books, two wishes: 1260. Ada not beside Ben, Ben not beside Cem, five children: 36. Six cards, odd and even in turn: `not-next-to` for each two odd and each two even ones, six rules, 72.
- `how-many-numbers` (enumerate): the numbers that keep every clue of `keep`, one to three of them; {number}. Givens: `digits` or a scene of one group of digit cards, with `places`, 2 to 6, and `repeat` true where a digit may come twice; or `places` alone for any digits; or `from` and `to`, where `match` "none" counts those that keep none of the clues. 1 to 120, `leaves` by 2, 3 and 5: 32; 1 to 100, `parity` even and `square`: 45. Four places, `has-digit` 5 and 7: 920. Digits 1, 2 and 3, six places, `repeat`, and `has-digit` 1, 2 and 3: 540, which are the six pictures for three rooms. Refused: `match` beside `digits` or `places`, a clue that every number keeps.
  The clue for `half-by-symmetry` is `{"place": "hundreds", "above": "ones"}`: the digit at the one place is larger than the digit at the other. It goes with cards, `digits` or `places`, never with `from` and `to`. Digits 1 to 9, three places, each once: 252; with `repeat`: 324; the cards 2, 4, 5 and 7, three places: 12.
- `how-many-chosen` (enumerate): in how many ways some number cards are chosen, the order not counted; a scene is refused; {number}. Givens: `numbers`, the first and the last card, `[1, 11]`, 2 to 40 cards from 1 to 100; `size`, 1 to 6, or left out for any number of cards, none too, then with at most 16 cards and by their sum alone; and one of `sum` and `product`, a clue that the sum or the product keeps: `parity`, `leaves`, `more-than` or `less-than`. Refused: a clue that every choice keeps, more than 1 000 000 choices. In the place of `numbers`, with no clue, `count` and `size`, or `parts`, count one pattern.
  1 to 11, 3, sum odd: 80; 1 to 20, 2, sum `leaves` by 3 nothing: 64; 1 to 9, 3, product by 4 nothing: 54; 1 to 12, 4, sum by 3 nothing: 165; 1 to 10 with no size, sum odd: 512; 1 to 9 with no size, sum `more-than` 22: 256, which are the stones of 45 kilograms in all on two pans.
- `sum-of-numbers` (enumerate): the sum of all the numbers that `how-many-numbers` counts, each number once. Its givens, its scene and its refusals, but that `keep` may be left out of a range; at most 10 000 numbers. Member `of`, "digits", left out for the numbers themselves: the sum of all the digits with which they are written. {number}, up to 100 000 000.
  Cards 1, 4, 7, 8, three places: 13320; 0, 2, 4, 7, four places: 83772; 1, 3, 5, 7, 9, two places, `repeat`: 1375; the same, three places, `repeat`, `{"turned": {"more": 0}}`: 13875; from 1 to 999, `of` "digits": 13500.
- `number-at` (enumerate): the number at the place `at`, a given, 1 to 10 000, when the numbers that `how-many-numbers` counts are listed from the smallest; {number}. Here with `from` 1, `to`, `keep` and `match` "none"; one clue may stand alone with "none". With `square` or `cube`, `to` is 10 000 at most; `to` has to be large enough for the place. Example 5: 1039; `square` alone, 2000: 2045; `cube` alone, 200: 205; `leaves` by 4, 50: 66; by 3 and by 5, 100: 187; `has-digit` 4, 100: 121.
- What no solver proves and the words must tell: that the children all differ, that "to the left" need not mean beside, whether the order of chosen cards counts, that each number is written down once.

## Not allowed
- the words "permutation", "combination", "symmetry", "parity" and "factorial"; "half" in a statement, for it gives the step away;
- a count that a short list finds: fewer than twelve cases that fit, above difficulty 1;
- a wish about three children in a fixed order, two children who must stand side by side, the place of a number in a list of cards: enumeration's;
- "before" that hangs together, A before B and B before C: where-to-start's; two wishes here speak of four different things, or of an end and another end;
- two numbers to share by, with no more to it: grade 5's;
- a chance: the topic chance; the smallest number of cards that is sure: sure-to-get;
- a number struck out that the statement does not show by two or three examples; "square" and "cube" with no such example;
- an answer that hangs on whether 0 counts as even without the statement saying so: number cards begin with 1, or the digit 0 is named even;
- children who do not want to stand beside somebody because they dislike them: give a kind reason or none.
