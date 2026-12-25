---
id: ordering
title: Order and who has what
prerequisites: [attributes]
kinds: [line, puzzlegrid, round]
picture: 50
solver: [order, puzzlegrid, round]
questions: [at-place, place-of, between, whose, what-of, who-at]
read_off: []
answer: both
limits: {in-order: 6, clues: 7, "asks:place-of": {most: 0, from: 4}}
---

## Idea
Every child has a place, and every child has a pet and a hat too; the clues tell a little of each, and the lists answer one
another. The olympiad step is to carry what one list gives into the next. "The parrot's owner wears the red hat" and "the red hat
is second in the queue" name no child, but together they say: whoever is second has the parrot. Dev's hat is green, so Dev is not
second and has no parrot; one cross becomes two. The second step is that a place is a list like any other. "Jon lives just to the left
of the dog, and Mia next to it" puts Jon, the dog and Mia into three houses in a row before anyone knows which three. Two orders of the
same children, by age and by height, are two lists of places. The third step is the ring: round a table the last seat stands beside the
first, and nobody is at the end, so the child fixes one friend and seats the others from there. Grade 2 seated friends at a table where some sat already, grade 3 made one line from its clues
and joined two lists; here three lists, a row with things in it, a ring, or two orders stand at once, and a queue has
"three stand between". Where two ways keep every clue and the thing asked differs, "It cannot be told" is the answer. This topic takes
grade 3's who-has-what in: half of its tasks are tables. All clues are true; a sentence that may be false is true-and-false's. How many
have a sign is attributes', and how many orders there are is enumeration's.

## The learner can
- write a table for each list, with the same names, and tick and cross in all of them;
- turn a clue that names no child into crosses: who has not the red hat has not the parrot;
- carry a tick through two such clues, from the pets to the hats and on to the places;
- join "just to the left of" and "next to" into a block of two or three, and see where the block still fits;
- place two who have exactly so many others between them in a row;
- seat friends round a table from one who is fixed, "opposite" first, and remember that the ring closes;
- keep an order by age and an order by height apart, and join them by the child or by the place;
- see which clue has a "not", and use it last, to choose between two ways;
- look for a second way that keeps every clue, and see whether the answer is the same in both.

## Harder
- a queue of five with one "stand between" (1, 2) → six, with "between", "next to" and a "not" (2, 3) → six with one place still open, and
  the one asked sure or not (4)
- a table of four seats, one friend told (1) → five seats with "right after, clockwise" (2) → six seats, "opposite" and "next to" (3, 4) → six,
  and the friend asked in no clue (4)
- two lists for three children, one of them their places (1) → three lists, one clue that joins two things (2) → two or three such clues
  and a "not" (3) → four children, two lists, one of them houses in a row with "next to" (4, 5) → four children, three lists (5)
- an order by age and one by height, joined by "the tallest is the youngest" (3) → by "taller than" and "older than" together (4)
- who (1 to 5) → which pet, which hat, which place (2 to 4) → how many stand between two, the place's number (2, 3)
- every clue decides → "It cannot be told" (3, 4; two or three tasks of 26, one of them a ring)

Of 26 tasks 13 are tables: 7 of three lists for three children, 3 of houses or seats in a row with "next to", 2 of age and height, 1 of four
children and three lists; 7 are a queue, a race or a shelf; 6 are a round table. No two tables have the same lists and the same question.
Lists: pet, hat, instrument, drink, sport, boat, cake, scarf colour, day, floor of a house, place in a race, tent, kite.

## Examples
1. **Difficulty 1.** "Four friends sit round a table. The picture shows where Kim sits. Leo does not sit next to Kim. Mia sits right after Kim, going clockwise. Ned sits there too. Who sits at the question mark?"
   Picture: round — look table, 4 places: a girl labelled Kim at the top, two empty seats, then "?" at the last seat,
   going clockwise. The solution's picture: all four names.
   Answer: Ned (Leo sits opposite Kim, Mia on the clockwise side of her, so the last seat is Ned's). Options: Kim, Leo, Mia, Ned, It cannot be told.
   Trap: Leo (ring-as-line: thinks the last seat is far from Kim, though it is next to her); Mia (reversed-relation: goes round the other
   way); Kim (answered-other-question: names the one whose seat is told); It cannot be told (one-clue-only: sees that no clue places Ned).
   Given: `{"ask": "who-at"}`, givens `{"fill": ["Leo", "Mia", "Ned"], "clues": [{"who": "Leo", "is": "not-next-to", "of": "Kim"}, {"who": "Mia", "is": "clockwise-of", "of": "Kim"}]}`;
   text options and `{"undecided": true}`.
2. **Difficulty 2.** "A drum leads a parade. Nia, Sef, Tao and Wes march at the question marks. Exactly three children march between Nia and Tao. Tao is behind Uma. Wes is next to Nia. Which child is fourth?"
   Picture: line — style row: toy.drum, "?", "?", a girl labelled Uma, "?", "?". The solution's picture: Nia, Wes, Uma, Sef, Tao.
   Answer: Sef (Nia and Tao march at the two ends, Tao at the back; Wes is second, and one place is left). Options: Nia, Sef, Tao, Wes, It cannot be told.
   Trap: Wes (wrong-end: counts the fourth from the back); Tao (one-clue-only: puts Tao right behind Uma and leaves out the three between);
   Nia (answered-other-question: names the first); It cannot be told (one-clue-only: sees that no clue names Sef).
   Given: `{"ask": "at-place"}`, givens `{"marker": true, "fill": ["Nia", "Sef", "Tao", "Wes"], "place": 4, "clues": [{"who": "Nia", "is": "apart", "of": "Tao", "between": 3}, {"who": "Tao", "is": "behind", "of": "Uma"}, {"who": "Wes", "is": "next-to", "of": "Nia"}]}`;
   text options and `{"undecided": true}`.
3. **Difficulty 3.** "Ema, Ola and Dev stand in a queue. One has a cat, one a dog and one a parrot. Their hats are red, blue and green. Ema is first. Dev's hat is green. The child with the parrot wears the red hat. The child in the red hat is second. The cat's owner is not third. Who has the dog?"
   No picture. Hidden scene: puzzlegrid, rule match — names Ema, Ola, Dev; items a cat, a dog, a parrot; second red, blue, green; third first,
   second, third; every place empty. The solution's picture: the three tables ticked and crossed.
   Answer: Dev (green is not second, so Dev is third and Ola second with the red hat and the parrot; the cat is not third, so it is Ema's).
   Options: Dev, Ema, Ola, It cannot be told, Nobody.
   Trap: Ola (tables-not-joined: does not carry Dev's green hat into the queue); Ema (ignored-condition: drops the "not" of the cat's owner);
   It cannot be told (one-clue-only: finds no clue about the dog and stops); Nobody (ignored-condition: forgets that one of the three has it).
   Given: `{"ask": "whose", "of": "animal.dog"}`, givens `{"clues": [{"who": "Ema", "has": "first"}, {"who": "Dev", "has": "green"}, {"who": "animal.parrot", "has": "red"}, {"who": "red", "has": "second"}, {"who": "animal.cat", "not": "third"}]}`;
   text options and `{"undecided": true}`.
4. **Difficulty 4.** "Ana, Bo, Cai, Dev, Eli and Fay sit at a round table with six seats. Cai sits opposite Bo, and not next to Ana. Dev sits next to Bo. Fay sits next to Ana. Who sits opposite Ana?"
   No picture. Hidden scene: round — look table, 6 places: a girl labelled Ana at the top, "?" opposite her, the others not listed. The solution's
   picture: Ana, Fay, Cai, Eli, Dev, Bo, clockwise.
   Answer: Eli (Cai is not next to Ana, so Bo is; Fay has Ana's other side, Dev Bo's other side, and one seat is left).
   Options: Bo, Cai, Dev, Eli, It cannot be told.
   Trap: Dev (ignored-condition: drops the "not", puts Cai beside Ana, and Dev comes opposite her); Cai (one-clue-only: reads only that Cai is
   not next to Ana); Bo (answered-other-question: names the one opposite Cai); It cannot be told (one-clue-only: sees that no clue names Eli).
   Given: `{"ask": "who-at"}`, givens `{"fill": ["Bo", "Cai", "Dev", "Eli", "Fay"], "clues": [{"who": "Cai", "is": "opposite", "of": "Bo"}, {"who": "Cai", "is": "not-next-to", "of": "Ana"}, {"who": "Dev", "is": "next-to", "of": "Bo"}, {"who": "Fay", "is": "next-to", "of": "Ana"}]}`;
   text options and `{"undecided": true}`.
5. **Difficulty 5.** "Jon, Mia, Sol and Zoe live in four houses in a row. Each has one pet: a cat, a dog, a duck or a fish. Jon lives just to the left of the dog's house. Mia lives just to the left of the cat's house, and next to the dog's. Zoe lives next to the duck's house. The dog is not hers. Who has the fish?"
   No picture. Hidden scene: puzzlegrid, rule match — names Jon, Mia, Sol, Zoe; items first, second, third, fourth; second a cat, a dog, a duck, a
   fish; every place empty. The solution's picture: both tables ticked and crossed.
   Answer: Jon (Jon, the dog, Mia and the cat fill the row in this order; the dog is not Zoe's, so Zoe is last and the duck is Mia's).
   Options: Jon, Mia, Sol, Zoe, It cannot be told.
   Trap: Mia (ignored-condition: drops that the dog is not Zoe's, and lets the duck stand in the first house); Sol (one-clue-only: gives the fish to the one
   no clue names); Zoe (answered-other-question: names the owner of the cat); It cannot be told (tables-not-joined: finds the four houses and does
   not join the friends to the pets).
   Given: `{"ask": "whose", "of": "animal.fish"}`, givens `{"clues": [{"who": "Jon", "is": "right-before", "of": "animal.dog", "by": 1}, {"who": "Mia", "is": "right-before", "of": "animal.cat", "by": 1}, {"who": "Mia", "is": "next-to", "of": "animal.dog", "by": 1}, {"who": "Zoe", "is": "next-to", "of": "animal.duck", "by": 1}, {"who": "Zoe", "not": "animal.dog"}]}`;
   text options and `{"undecided": true}`.

## Mistakes
- one-clue-only: answers from one clue, or stops because no clue names the one asked.
- tables-not-joined: solves the pets, the hats and the places apart, and does not carry a tick or a cross from one list to the next.
- ignored-condition: drops a "not", an "exactly", or that each child has just one thing of a list.
- reversed-relation: takes left for right, before for after, clockwise for the other way, the oldest for the youngest.
- wrong-end: counts the place from the back of the queue, or from the last house.
- ring-as-line: forgets that the last seat stands next to the first.
- guessed-undecided: names one of two friends or things that still fit, where the clues leave both.
- answered-other-question: gives the one a clue names, the owner of another thing, or another place.

## Ways
- make-a-table: draws a table for each list, with the same names, ticks what is told, crosses the rest of the row and the column, and goes back to the clues that join two things. The goal for two lists and more.
- chain: writes "just to the left of" and "next to" as a block, joins blocks that share a name or a thing, and slides the block along the row. The goal for houses and queues.
- draw: draws the seats or the houses as empty places and writes in the friend who is sure. The goal for round tables.
- mark-off: strikes out each clue once it is used up, and each place that is taken. Good for five clues and more.
- try: puts a friend in one of the two places left and follows every clue; two in one place strike it out. Good for "not" clues and for "It cannot be told".
- act-it-out: sets toys or name cards round a plate and moves them. Good for a first ring.

## How to explain
Draw a little table for each list, with the same children down the side. Put in what is told at once. Then look for a clue that
joins two things and names no child. Ask each child: could you have the first thing? And the second? If one is
crossed out, cross out the other. A row with one empty place gets a tick, and that tick is news for the next table. For houses in a
row, make a block of those who stand together and slide it along. At a round table, seat one friend first and go on from there. The last seat
is next to the first. At the end read every clue again.

## Pictures
- round: look table, 4 to 6 places, one friend `thing` with a `label` of at most 6 characters at the top, one place `{"ask": true}`, the others
  `{"empty": true}`. Five of the six ring tasks show it. No numbers and no arrow: the words say "clockwise".
- line, style row: a thing that marks the front, with `marker: true`, and at most six places, one or two of them known, with a name of at most five
  letters. Five or six tasks show it.
- puzzlegrid, rule match: the empty tables, the names at the left. Shown in two or three tasks of difficulty 1 and 2, with two lists, to teach the form;
  the statement then does not list the things. A name has at most 8 letters, the first a capital; a word of a list is one word of at most 8 small letters: "shortest"
  and "youngest" fit. On a phone two tables stand side by side; with three lists of three children the third stands below the first, and with four children all three stand
  under one another.
- So 13 tasks of 26 have a picture. The hidden scene of the others is the empty tables, the ring with one friend and the "?", or a row of question marks.
- The picture never shows a tick, a cross, a finished row or ring, houses with their pets, or children drawn by size. The words name the friends in sight, the things and the
  empty places. The solution's picture is the tables filled, or the row or ring with its names. Nothing is read off.

## Questions
An answer is proved only where every way that keeps the clues gives it; else the key is `{"undecided": true}`, "It cannot be told", and two answers that fit stand among the options.
- `at-place` (order): who stands at givens `place` from the front; `place-of` (order): the place of givens `child`, {number}; `between` (order) with members `of`, two names, and `count: true`: how many stand
  between them, {number}. Givens `marker`, `fill`, the names at the question marks, and `clues`, each `{"who", "is", "of"}` with ahead, behind, right-ahead, right-behind, next-to, not-next-to, or `apart` with `between`
  1 to 4, or `{"who", "is": "at" | "not-at", "place"}`. With no scene `children` names all; `between` needs a scene. Six in the order at most.
- `who-at` (round): who sits at the "?" of a ring; no members; givens `fill`, the names of all seats with no label, and `clues` with next-to, not-next-to, opposite, not-opposite, clockwise-of, anticlockwise-of. One friend at least has a label, else the ring turns and nothing is decided. `{"who": "Mia", "is": "clockwise-of", "of": "Kim"}`: Mia is the
  next one after Kim, going clockwise. Answers {text}. Refused: numbers on the ring, more than one "?". With an odd count nobody sits opposite, so a clue "opposite" leaves no seating and no answer.
- `whose` (puzzlegrid): which child has the thing `of`, of any list; {text}. `what-of` (puzzlegrid): what the child `of` has of the list `list`, or what goes with the thing `of`; {thing}, or {text} for a word. `list` is 1 for `items`, 2 for `second`, 3 for
  `third`; it is left out for a thing of a table of two lists, and named for a thing of three, never its own list. Reads the names, the lists and the empty cells: a tick or a cross is refused. A table of two or three lists has 3 or 4 names, and no word stands in two lists; `third` needs `second`,
  and a row of `cells` holds a place for each thing of each list. The third example gives Dev, and `{"ask": "what-of", "of": "animal.cat", "list": 3}` gives {text} "first".
- Givens of both: `clues`, by the library at most 6 with two lists and 8 with three. A clue of having is `{"who", "has" | "not" | "one-of"}`, `who` a name or a thing; a thing is joined to a thing of another list only, any two lists.
- A clue of places is `{"who", "is", "of", "by"}`, `is` one of `before`, `right-before`, `next-to`; `by`, 1 to 3, is the list whose things are places, written first to last. `who` and `of` are names or things of any list but that one, and the clue compares the places
  of their owners, who are two different children. `before`: anywhere earlier; `right-before`: the place just before; `next-to`: one place off, either side. Two clues may have two different `by`, so an order by age and one by height stand together: names Ana, Bo, Cy, items tallest, middle,
  shortest, second oldest, second, youngest; `{"who": "Ana", "is": "before", "of": "Bo", "by": 1}` is "Ana is taller than Bo". Refused: `who` or `of` a thing of the list `by`; the same one twice. The fifth example gives Jon.

## Not allowed
- one line of names joined from "before" and "after" alone, a line's length from two children, or two lists of three children above difficulty 1: grade 3 did that; a ring where more than one friend is seated already: grade 2 did that;
- more than six in an order or at a table, more than four children in tables, three lists for four children below difficulty 5, more than seven clues;
- `place-of` above difficulty 3, "It cannot be told" as the key below 3;
- a clue no step needs, a clue that alone gives the answer, or clues that contradict one another;
- "next to" said of a child and the child's own thing; "left" and "right" of friends who face the reader or sit at a round table: say "clockwise";
- a sentence that may be false, or a child who lies: true-and-false's; how many orders there are: enumeration's; jumps and turns round a ring: remainders';
- two children of the same age or height; a "not" that needs a fact the statement does not give;
- things that make one child poorer, or an order by looks, marks or strength; nobody is pushed or sent to the end of a queue.
