---
id: enumeration
title: Choose or arrange?
prerequisites: []
types: [set-fixes-order, repeated-letters, share-alike-things, keep-apart, place-in-ordered-list]
kinds: [groups, line, branches]
picture: 25
solver: enumerate
questions: [how-many-chosen, how-many-numbers, how-many-orders, how-many-rows, how-many-shares, number-at]
read_off: []
answer: number
limits: {key: 10000}
---

## Idea
How many ways are there? First ask what has to be chosen at all: an order, a set, or only some places. Grade 5 multiplied the choices of the places, divided by the orders where the order does not count, and tied two neighbours together; that is known here. Grade 6 meets tasks in which the order is settled by the rule, in which things look alike, or must stay apart, or stand in a long list.

`set-fixes-order`: a rule puts the chosen things in order by itself. Three different digits give just one number in which each digit is smaller than the one before: 7, 2 and 5 only 752. So count the sets and not the orders: of the digits 1 to 5 there are 5 × 4 × 3 : 6 = 10. The sign: "from the smallest to the largest", "always forward". In `repeated-letters` the order is free and some things are alike; here all differ, and the order is not free.

`repeated-letters`: two things that look alike may change places, and nobody sees it. So choose not an order but the places for one kind; the others fill the rest. Two red and three blue beads in a row: two places of five for the red ones, 5 × 4 : 2 = 10. A walk is such a row too: five steps, two of them to the left. The sign: things of a few kinds, and every kind more than once. In `share-alike-things` the things lie in no row, and one asks who gets how many.

`share-alike-things`: lay the alike things in a row and put walls between them. Six nuts for three children, each at least one: five gaps, two walls, 5 × 4 : 2 = 10. If a child may get none, the walls may stand side by side and at the ends: then things and walls make one row, and one chooses the places of the walls in it: eight places, two walls, 28. Only the numbers count, for the things are alike, and the children are not.

`keep-apart`: some things must never stand side by side. Set all the others first. They leave gaps, one before, one after and one between any two; each gap takes at most one of the things that must stay apart. Two cups and three jugs, all different, no jugs side by side: 2 orders of the cups, 3 gaps, 3 × 2 × 1 for the jugs, 12. With two such things grade 5 took the bad orders off; with three that goes wrong, and the gaps do it at once. In `keep-together` neighbours are tied into one.

`place-in-ordered-list`: all the numbers of some cards are written from the smallest to the largest, and one asks at which place a number stands, or which number stands at a place. Count in packs: how many begin with each smaller digit, then inside the pack how many go on with each smaller digit. With 1, 2, 3 and 4 the number 3142 has 6 + 6 numbers that begin with 1 or 2 before it, and then 3124: place 14. In `place-after-striking-out` the long row of all numbers loses a few; here the list is made of cards.

## The learner can
- see that a rule leaves one order for each set, and count the sets;
- remember that a falling number may end in 0, and a rising one holds none;
- choose the places for things that are alike, one kind after the other;
- find first how many things of each kind there are, when only the end is told;
- share alike things out with walls, with and without empty shares;
- give everybody the share he must have first, and share out the rest;
- put the free things in a row first and the others into the gaps, the ends among them;
- find the place of a number by packs, and the number at a place;
- say of two ways whether they are one and the same.

## Harder
- `set-fixes-order`: falling numbers of three digits: 120 (1) → four of nine children stand in a row by height: 126; rising numbers of four digits that end in 8: 35 (2) → three stops on a path of nine stones, always forward: 84; rising even numbers of three digits, the last digit first: 34 (3) → five different digits without 0, rising to the middle and falling after it: 126 sets and 6 ways to share the other four: 756 (4)
- `repeated-letters`: 3 red and 2 blue flags on a line: 10 (1) → four of one kind and three of the other; cards 0, 0, 5, 5, 5, and no 0 in front: 6 (2) → a lift that made six rides, each of one floor up or down, and stands two floors higher: 15 (3) → three kinds: 2, 2 and 2 things 90, or 4, 2 and 1: 105; a match that ended 4 : 3, and the winners scored last: 20 (4)
- `share-alike-things`: six things and three children, each at least one: 10 (1) → ten things in four boxes, none empty: 84 (2) → boxes may stay empty; a bunch of six flowers of four kinds, and there are plenty: 84 (3) → twelve things, three children, each at least two: 28; numbers of three digits with a digit sum of 8, where the first is not 0: 36 (4) → fifteen nuts, three children, each an odd number: 28; or five apples and four pears at once: 315 (5)
- `keep-apart`: four alike green pots and three alike yellow ones, no yellow ones side by side: 10 (1) → ten lamps in a row, four of them off, no two dark ones side by side: 35 (2) → three cups and three jugs, all different: 144; nine chairs in a row, four children, an empty chair between any two: 360 (3) → a concert with a rule for its beginning (4) → ten chairs, three children, two empty chairs at least between any two: 120 (5)
- `place-in-ordered-list`: four cards, the place of 2431: 12; five cards, at which place the first number with a 4 in front stands: 73 (2) → which number stands at place 50 of the five cards 1 to 5: 31254; three of five cards in a number, the place of 425: 42 (3) → the list of the rising numbers of three digits, the place of 357: 56 (4) → a 0 among the cards, and only the even numbers are in the list (5)
- stories: house numbers, tickets of a raffle, a cloakroom, beads, flags on a line, a lift, stickers, seedlings in pots, a flower shop, a row of lamps, a concert, chairs in a hall, shelves, a game of goals

## Examples
1. **Difficulty 1, `set-fixes-order`.** "In the number 852 each digit is smaller than the digit before it. Let us call such a number a slide. How many slides with three digits are there?"
   No picture and no scene. Solution picture: line — style `row`, the cards 8, 5, 2 and 0.
   Answer: 120 (any three of the ten digits make just one slide, and a 0 comes last by itself; 10 × 9 × 8 = 720, and 720 ÷ 6 = 120). Options: 36, 84, 120, 648, 720.
   Trap: 36 (missed-case: counts only the slides that begin with 9); 84 (leading-zero: bars the 0, though in a slide it never stands first); 648 (order-counted: counts all the numbers with three different digits); 720 (order-counted: counts each three digits once for every order).
   Given: `{"ask": "how-many-numbers"}` (enumerate), givens `{"places": 3, "keep": [{"row": "falling"}]}`; number options.
2. **Difficulty 2, `repeated-letters`.** "Seven hooks are in a row beside a kitchen door. Imani hangs one cup on each hook. Three of the cups are blue and look exactly alike. The other four are white and look exactly alike too. How many different rows of cups can she make?"
   No picture and no scene. Solution picture: line — style `row`, seven balls, the 2nd, 3rd and 6th blue and the others white.
   Answer: 35 (only the three hooks for the blue cups have to be chosen: 7 × 6 × 5 = 210, and 210 ÷ 6 = 35). Options: 10, 21, 35, 210, 5040.
   Trap: 10 (missed-case: counts only the rows in which no two blue cups hang side by side); 21 (missed-case: chooses hooks for two blue cups and forgets the third); 210 (order-counted: counts the same three hooks again for each order); 5040 (alike-told-apart: orders seven cups as if all were different).
   Given: `{"ask": "how-many-rows"}` (enumerate), givens `{"kinds": [{"count": 3}, {"count": 4}]}`; number options.
3. **Difficulty 3, `share-alike-things`.** "Kofi has the stars and the boxes A, B and C in the picture. The stars are all alike. He puts all the stars into the boxes. A box may also stay empty. In how many different ways can he do that?"
   Picture: groups — a group of 8 yellow stars with no holder, and after it three empty boxes with the labels A, B and C. Solution picture: line — style `row`, eight stars with two cards "|" among them.
   Answer: 45 (eight stars and two walls make a row of ten; the walls take two of the ten places, 10 × 9 ÷ 2). Options: 21, 36, 45, 90, 6561.
   Trap: 21 (missed-case: lets no box stay empty); 36 (missed-case: never sets the two walls side by side); 90 (order-counted: takes the two walls for different ones); 6561 (alike-told-apart: lets each star choose among three boxes, as if the stars were different).
   Given: `{"ask": "how-many-shares"}` (enumerate), no givens; number options.
4. **Difficulty 4, `keep-apart`.** "A concert has four songs and three dances, seven different pieces. No dance may come right after another dance, for the dancers must rest. The concert has to open with a song. In how many orders can the seven pieces come?"
   No picture and no scene. Solution picture: line — style `row`, four blue balls, a "?" after each of them.
   Answer: 576 (the songs come in 4 × 3 × 2 × 1 = 24 orders; a dance can stand after any of the four songs, one in a gap, so the dances have 4 × 3 × 2 = 24 ways; 24 × 24). Options: 96, 144, 576, 1440, 5040.
   Trap: 96 (order-not-counted: chooses three of the four gaps and forgets that the dances differ); 144 (end-gaps-forgotten: uses only the three gaps between songs, and not the one after the last); 1440 (ignored-condition: lets a dance open the concert); 5040 (ignored-condition: counts all the orders).
   Given: `{"ask": "how-many-rows"}` (enumerate), givens `{"kinds": [{"count": 4, "different": true}, {"count": 3, "different": true, "apart": 1}], "first": 1}`; number options.
5. **Difficulty 5, `place-in-ordered-list`.** "Ada has the five cards 0, 1, 2, 4 and 5. With all five cards she lays numbers of five digits. She writes down every even number that she can lay, from the smallest to the largest. At which place of her list does the number 41250 stand?"
   No picture and no scene. Solution picture: branches — growing down from 34, the first digits 1, 2 and 4 with 18, 12 and 4 on their lines, below the 4 the beginnings 40 and 41 with 2 on each line: as many as stand up to this number.
   Answer: 34 (with 1 in front the last digit is 0, 2 or 4, 3 × 6 = 18; with 2 in front it is 0 or 4, 12; 40 and then 152 or 512: 2; 41 goes on with 0 and 52: 1; then comes 41250: 18 + 12 + 2 + 1 + 1). Options: 30, 33, 34, 46, 58.
   Trap: 30 (missed-case: counts the packs of 1 and 2 and stops before the pack of 4); 33 (off-by-one: counts the numbers before it, and not the number itself); 46 (leading-zero: lets numbers begin with 0); 58 (ignored-condition: has the odd numbers in the list too).
   Given: `{"ask": "how-many-numbers"}` (enumerate), givens `{"digits": [0, 1, 2, 4, 5], "places": 5, "keep": [{"parity": "even"}, {"less-than": 41251}]}`: as many as stand in the list up to this number; number options.

## Mistakes
- missed-case: lets no share be empty, no two walls stand together, or stops before the last pack.
- leading-zero: lets a number begin with 0, or bars the 0 where it may stand.
- order-counted: counts a set once for each order, or takes two alike walls for different ones.
- alike-told-apart: counts a new way when two things that look alike change places.
- end-gaps-forgotten: forgets the gap before the first or after the last.
- order-not-counted: chooses the places and forgets that the things in them differ.
- off-by-one: gives how many stand before the number, not its place.
- ignored-condition: drops "even", "forwards", "at least two", or the rule for the first place.

## Ways
- choose-the-places: chooses the places for one kind, or for the walls between the shares. The topic's own way.
- into-the-gaps: sets the free things first, and then the others into the gaps and at the ends.
- multiply-by-places: multiplies the choices, and divides where the order does not count.
- grow-a-tree: draws one branch for each first digit and writes on it how many numbers it holds, without drawing them.
- list-in-order: writes out a small case, two of four, to see what is counted once.

## How to explain
Before you multiply, ask what you really choose. If I swap two of the chosen things, do I get a new way? Perhaps the rule puts them in order by itself: then count only sets. Perhaps they look alike: then choose the places where they stand, and nothing else. Are alike things shared out? Lay them in a row and set walls. Must some stay apart? Seat all the others, and look at the gaps, the ends too. And in a long list never count one by one: open a pack only if your number is inside it.

## Pictures
- groups: the alike things in a group with no holder, up to 24, and two to six empty boxes, jars, baskets or plates, with no labels or each with a letter, for a word needs its Russian; they stand two to four on a line of a phone. No names of children, for a box may stay empty and a child should not. Or one group for each kind, balls or shapes of two or three colours, each group one sort and no two alike. Or one group of up to four digit cards, each another digit: a group holds no fifth sort, so five cards are told in words.
- line, style `row`, and branches stand in the solution alone: at most ten things in a row on a phone; a tree grows down, its top box has a number or "?", at most four branches from a box where each has a count of two digits on its line, five where the counts have one.
- Pictured are seven or eight of the 30: four of `share-alike-things`, two of `repeated-letters`, one of `keep-apart` and one with cards. The picture tells how many things there are, and the statement then does not repeat it.
- Never in the statement: a row already laid, walls, gaps marked, a tree begun. Nothing is read off.

## Questions
- `how-many-chosen` (enumerate): the ways to choose `size` of `count`, 2 to 100, with `ordered` where the order counts, or from several `parts`; no scene; {number}. Here for sets that a rule puts in order: 4 of 9 children by height 126, 3 of 9 stones 84.
- `how-many-numbers` (enumerate): givens `places`, 2 to 6, `digits`, different cards, left out where any digit may stand, `repeat`, `keep` with one to three clues, or `from` and `to`; {number}. For slides with the clue `row`; for a place in a list with the clue `less-than`, one more than the number asked about: 1, 2, 3 and 4 below 3143 give 14; for digit sums: 3 places and `digit-sum` 8 give 36. A 0 is never first. It reads no scene but one group of cards, in the place of `digits`. Two cards alike are refused: they are `how-many-rows`.
  The clue `{"row": "rising"}`: each digit is larger than the one before, `"falling"`, smaller, `"not-falling"`, not smaller, or `"hill"`, of 3 or 5 digits alone, rising up to the middle digit and falling after it. Refused where a number tried has one digit, so a range starts from 10 or more.
  Three places: rising 84, rising and even 34, falling 120, not falling 165; four places, rising, `ends-in` 8: 35; cards 1 to 9, five places, hill: 756, and 2142 with a 0 too; from 100 to 357, rising: 56.
- `how-many-orders` (enumerate): the orders of two to seven different `things` with up to six `rules`, each as `{"who": "jug 1", "is": "not-next-to", "of": "jug 2"}` or `{"who": "jug 1", "is": "not-at", "place": "left-end"}`; no scene; {number}. Three cups and three jugs, three rules: 144. For rules of single things; where a whole kind stays apart, `how-many-rows` says it shorter.
- `how-many-rows` (enumerate): in how many different ways things of several kinds stand in one row. Givens `kinds`, one to five, each `{"count": 4}`, 1 to 12, all kinds together 2 to 14; with `different` true the things of the kind are not alike; with `apart`, 1 to 3, at least so many other things stand between any two of the kind, which has two or more. And `first` or `last`, the number of the kind, from 1, that stands there, if the statement tells it.
  Empty chairs and dark lamps are a kind too. In the place of the counts a scene of groups, one group with one sort of thing for each kind; then `kinds` is left out, or has an entry for every group in this order with no `count`, `{}` where there is nothing to tell. {number}; refused above 1 000 000, no answer where nothing fits.
  3 and 2: 10; 2, 2 and 2: 90; 4, 2 and 1: 105; 4 and 3 with `last` 1: 20; the cards 0, 0, 5, 5 and 5, no 0 in front, are 2 and 3 with `first` 2: 6; 4 `apart` 1 and 6: 35; 4 `different`, `apart` 1, and 5: 360; 3 `different`, `apart` 2, and 7: 120.
- `how-many-shares` (enumerate): in how many ways alike things are shared out among different holders, all of them given away. Givens `things`, 1 to 60, or a list of two or three such numbers, sorts that differ, `among`, 2 to 6, and, if need be, `least`, 0 when left out, `most`, and `parity`, "odd" or "even", of what each one gets; these three only with one sort. {number}; no answer where no sharing fits, refused above 1 000 000.
  In the place of `things` and `among` a scene of groups, one group of one to three sorts with no holder and two to six empty holders, all read. 6 among 3 with `least` 1: 10; 10 among 4 with `least` 1: 84; example 3: 45; 12 among 3 with `least` 2: 28; 15 among 3, `parity` "odd": 28; 5 and 4 among 3: 315.
- `number-at` (enumerate): the number that stands at place `at`, a given, 1 to 10 000, in the list from the smallest of all the numbers that `how-many-numbers` counts; its other givens, `from`, `to` and `match` among them, and its scene of cards; a range needs `keep`; {number}; no answer where the list is shorter. `{"digits": [1, 2, 3, 4, 5], "places": 5, "at": 50}`: 31254.
- What no solver proves and the words must tell: that things look alike or all differ, whether an empty share is allowed, that two rows differ if they differ at one place, that the list goes from the smallest on.

## Not allowed
- the words "combination", "permutation", "factorial" and their signs; "arrange" or "choose" where it is not clear whether the order counts;
- a list of words: the alphabet is another one in Russian, so a list is of numbers alone; letters as alike things too, for a word is not the same word there;
- grade 5's: a team out of a group with no more to it, two that stand apart or together, "at least one 7";
- an answer above 10 000, more than three kinds, more than two rules for one row;
- a count of numbers with the same pattern of even and odd, or halved by a mirror (count-in-groups); triangles and roads in a drawing (figure-counting); a chance;
- the count that grows from shorter rows, or dates (where-to-start);
- children set apart because of who they are: chairs stay empty for coats, dancers rest; no child goes without a share as a punishment.
