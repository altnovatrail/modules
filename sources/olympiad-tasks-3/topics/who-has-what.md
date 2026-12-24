---
id: who-has-what
title: Who has what
prerequisites: [attributes, ordering]
kinds: [puzzlegrid, features]
picture: 40
solver: [puzzlegrid, features]
questions: [whose, what-of, pair-of]
read_off: []
answer: choice
limits: {clues: 6, "asks:pair-of": {most: 0, until: 1}}
---

## Idea
Three or four children each have two things: a pet and a house, an instrument and a drink, a hat and a
place in a queue. Within each list every child has one thing, and no two share it. The clues speak of both lists,
and some name no child at all: "the parrot lives in the red house". The olympiad step is to keep two tables at
once and to carry what one tells into the other. If the parrot lives in the red house and Lin's house is
yellow, then Lin has no parrot, though no clue says so. One such cross often leaves a single empty place, that place
gets a tick, and the tick goes back through the same clue into the other table. Two things can also be joined before either has a
child: when the owners of the cat, the dog and the duck all have other hats, the green hat goes with the fish. The
creature tasks take a like step on cards. A clue tells one sign, and several of the five cards have it; so the child looks
for the card that only one of the five children can have. Grade 2 matched children to one list or to four cards at
most; here there are two lists, or five cards. All clues are true: a clue that may be false is true-and-false's. One row and one
thing for each child is ordering's; how many have a sign is attributes'.

## The learner can
- draw two tables with the same names, one for each list, and tick and cross in both;
- read a clue that joins two things and names no child: "the dog's owner rides the red bike";
- turn that clue into crosses: a child with another bike has no dog, a child with another pet does not ride the red bike;
- carry a tick from one table into the other through such a clue;
- find the one place left in a row or a column, tick it, and look at both tables again;
- find what goes with a thing — the pet of the green house — before knowing whose it is;
- find the card, or the thing, that only one child can still have, and see that a child with no clue may have a card no clue fits;
- see that a clue says "no" without the word: "Mei waved to the owner of the cat";
- say "it cannot be told" when two ways keep every clue.

## Harder
- three children, two lists, a clue that joins them, 3 clues (1) → one "no" clue (2) → two "no" clues, 4 or 5 clues (3) →
  four children, 5 clues (4) → four children, and two things joined before any child has them (5)
- a clue names a child → a clue joins two things → a clue says what two things do not go together (3) → "red or blue" (4)
- "who has the rabbit?" (1) → "what does Ben have?" (1, 2) → "which pet lives in the green house?" (2, 3) → both
  things of one child (2 to 4)
- creatures, always five cards: one clue fits one card alone and opens a chain of four (2) → no clue fits one card
  alone, but one card fits one child alone (3) → the same, and other cards stay open, not the one asked (4)
- every clue used → the clues leave two ways, and "It cannot be told" is the key (3, 4; once or twice in 21)
- pairs of lists, such as pet and house, pet and hat, pet and bike, fruit and cup, instrument and hat, toy and shelf (first, second, third), sport and
  bag, cake and candle colour, flower and pot. No two tasks of 21 have the same pair of lists and the same question.

Of 21 tasks 15 or 16 have two lists, 5 or 6 are creatures.

## Examples
1. **Difficulty 1.** "Ana, Ben and Cleo each have one pet and one bike. The pets are a cat, a dog and a rabbit. The bikes are red, blue and green. Ana has the cat. The dog's owner rides the red bike. Ben rides the blue bike. Who has the rabbit?"
   No picture. Hidden scene: puzzlegrid, rule match — names Ana, Ben, Cleo; items a cat, a dog, a rabbit; second list
   red, blue, green; every place empty. The solution's picture: both tables ticked and crossed.
   Answer: Ben (his bike is blue, so he has no dog; the cat is Ana's). Options: Ana, Ben, Cleo, It cannot be told, Nobody.
   Trap: Cleo (tables-not-joined: does not carry Ben's blue bike to the dog); It cannot be told (one-clue-only: sees that Ana
   has the cat and stops); Ana (answered-other-question: names the child with the cat); Nobody (ignored-condition: forgets
   that each child has one of the three pets).
   Given: `{"ask": "whose", "of": "animal.rabbit"}`, givens `{"clues": [{"who": "Ana", "has": "animal.cat"}, {"who": "animal.dog", "has": "red"}, {"who": "Ben", "has": "blue"}]}`;
   text options.
2. **Difficulty 2.** "Ola, Raj, Sue, Tim and Una each have one of these toy creatures. Ola's has horns. Raj's is blue. Sue's has 4 legs. Tim's has no hat. Which creature is Sue's?"
   Picture: features — five round cards: A blue, 2 horns, a hat, 2 legs; B red, 1 horn, no hat, 2 legs; C blue, no
   horns, a hat, 4 legs; D red, no horns, a hat, 4 legs; E red, no horns, a hat, 2 legs.
   Answer: D (only B has no hat, so B is Tim's; the other with horns is A, Ola's; the other blue one is C, Raj's; the other with
   4 legs is D). Options: A, B, C, D, E.
   Trap: C (one-clue-only: takes the first creature with 4 legs); A (answered-other-question: gives Ola's); B
   (answered-other-question: gives Tim's); E (ignored-condition: forgets the 4 legs, and gives the one no clue fits).
   Given: `{"ask": "what-of", "of": "Sue"}`, givens `{"children": ["Ola", "Raj", "Sue", "Tim", "Una"], "clues": [{"who": "Ola", "not": {"feature": "horns", "is": 0}}, {"who": "Raj", "has": {"feature": "color", "is": "blue"}}, {"who": "Sue", "has": {"feature": "legs", "is": 4}}, {"who": "Tim", "has": {"feature": "hat", "is": false}}]}`;
   text options "A" to "E".
3. **Difficulty 3.** "Ada, Kofi and Lin each have one pet and one house. The pets are a parrot, a turtle and a hamster. The houses are red, yellow and green. Ada has no hamster, and her house is not red. The parrot lives in the red house. Lin lives in the yellow house. Which pet lives in the green house?"
   No picture. Hidden scene: puzzlegrid, rule match — names Ada, Kofi, Lin; items a parrot, a turtle, a hamster; second
   list red, yellow, green; every place empty. The solution's picture: both tables ticked and crossed.
   Answer: the turtle (Lin's house is yellow and Ada's is not red, so Ada's is green; the parrot is in the red one, and
   Ada has no hamster). Options: parrot, turtle, hamster, It cannot be told, No pet.
   Trap: hamster (ignored-condition: drops the "no" of Ada's clue); parrot (answered-other-question: gives the pet of the red
   house); It cannot be told (tables-not-joined: finds Ada's house and does not carry it to the pets); No pet
   (ignored-condition: forgets that each child has one pet).
   Given: `{"ask": "what-of", "of": "green"}`, givens `{"clues": [{"who": "Ada", "not": "animal.hamster"}, {"who": "Ada", "not": "red"}, {"who": "animal.parrot", "has": "red"}, {"who": "Lin", "has": "yellow"}]}`;
   thing options, `{"undecided": true}` and the text "No pet".
4. **Difficulty 4.** "Ivo, Mia, Ned, Ola and Pia each painted one of these creatures. Ivo's creature has no horns. Mia's has no hat. Ned's is blue. Ola's has 4 legs. Which creature did Mia paint?"
   Picture: features — five round cards: A red, 2 horns, a hat, 2 legs; B red, no horns, a hat, 4 legs; C blue, 2 horns,
   no hat, 4 legs; D blue, no horns, a hat, 2 legs; E red, 2 horns, no hat, 2 legs.
   Answer: E (A fits none of the four clues, so A is Pia's; then only Mia can have E). Options: A, B, C, E, It cannot be told.
   Trap: C (one-clue-only: has no hat, but then nobody is left for E); It cannot be told (guessed-undecided: stops at C
   or E); A (answered-other-question: gives Pia's creature); B (ignored-condition: drops the "no" of Mia's clue).
   Given: `{"ask": "what-of", "of": "Mia"}`, givens `{"children": ["Ivo", "Mia", "Ned", "Ola", "Pia"], "clues": [{"who": "Ivo", "has": {"feature": "horns", "is": 0}}, {"who": "Mia", "has": {"feature": "hat", "is": false}}, {"who": "Ned", "has": {"feature": "color", "is": "blue"}}, {"who": "Ola", "has": {"feature": "legs", "is": 4}}]}`;
   text options "A", "B", "C", "E" and `{"undecided": true}`.
5. **Difficulty 5.** "Eda, Jon, Mei and Sol each have one pet and one hat. The pets are a cat, a dog, a fish and a duck. The hats are red, blue, green and white. Eda has the blue hat and no duck. The dog's owner has the white hat. The green hat is not the cat owner's or the duck owner's. Which pet does Eda have?"
   No picture. Hidden scene: puzzlegrid, rule match — names Eda, Jon, Mei, Sol; items a cat, a dog, a fish, a duck; second
   list red, blue, green, white; every place empty. The solution's picture: both
   tables, Eda's row full in each and the crosses the clues give; the places the clues leave open stay empty.
   Answer: the cat (green is not the cat's, the duck's or the dog's, so it goes with the fish; Eda's hat is blue, so she has no
   fish and no dog, and she has no duck). Options: cat, dog, fish, duck, It cannot be told.
   Trap: fish (tables-not-joined: does not see that the fish goes with the green hat); dog (tables-not-joined: does not carry the
   white hat to Eda's row); duck (ignored-condition: drops the "no" of Eda's clue); It cannot be told (one-clue-only: uses
   Eda's own clue alone).
   Given: `{"ask": "what-of", "of": "Eda", "list": 1}`, givens `{"clues": [{"who": "Eda", "has": "blue"}, {"who": "Eda", "not": "animal.duck"}, {"who": "animal.dog", "has": "white"}, {"who": "animal.cat", "not": "green"}, {"who": "animal.duck", "not": "green"}]}`;
   thing options and `{"undecided": true}`.

## Mistakes
- tables-not-joined: solves the pets and the houses apart, and does not carry a clue that joins them from one table to the other.
- one-clue-only: answers from the clue that names the child asked, and leaves out the clues about the others.
- ignored-condition: drops a "no", or forgets that each child has exactly one thing of each list.
- answered-other-question: gives another child's thing, the child a clue names, or the thing of the other house.
- reversed-relation: reads "has" for "has no", or gives the first thing of a clue to the child who has not the second.
- guessed-undecided: picks one of two that fit, or says it cannot be told while a clue is still unused.

## Ways
- make-a-table: draws two tables with the same names, ticks each "has", crosses each "no", and crosses the rest of a ticked row and column. The goal for every task with two lists.
- mark-off: crosses out each card or thing a clue rules out for a child, then looks for the one that only one child can still have. Good for creatures and for "no" clues.
- chain: joins two clues through the thing they share: the green house is Ada's, Ada has no hamster. Good from difficulty 2.
- try: gives a child one of the two things left and follows every clue; two things in one place cross it out. Good for the last two ways and for "It cannot be told".

## How to explain
Draw two tables with the same children down the side: the pets above one, the houses above the other. Put in what
is told straight away. A tick crosses out the rest of its row and its column. Now take the clue that joins a pet to a house.
Look at each child in turn. Has this child another house? Then cross that pet out. Has this child another pet? Then
cross that house out. Look for a row or a column with one empty place: tick it. Each new tick may open the other table, so
go back to the joining clue again. With creatures, look for a card that nobody can have but one child, and give it first.

## Pictures
- features: five creature cards in a row, `label` A to E, two to four signs that differ — colour, horns, hat, legs,
  spots —, every other sign alike; a hat leaves room for 2 horns. These tasks always show their picture.
- puzzlegrid, rule `match`, with two lists: the two empty tables side by side with the same names. Shown in three or four tasks
  of difficulty 1 and 2, to teach the form; then the statement does not list the things. In every other task the child
  draws the tables, and the statement lists every thing of both lists.
- So eight or nine tasks of 21 show a picture. The hidden scene of the others is the empty tables.
- The picture never shows a tick, a cross, a child beside a card or a line between two things. The alt names the
  children, the things and the cards' signs only. The solution's picture is the tables ticked and crossed.
- No question is read off.

## Questions
- `whose` (puzzlegrid, features): which child has the thing `of`, or drew the card `of`; `of` is a thing or word of either list, or
  a card's label. Givens `clues`; on cards also `children`, as many names as cards. Reads the names and lists, or every card;
  answers {text} of the name. Ways that differ give `{"undecided": true}`.
- `what-of` (puzzlegrid, features): which card the child `of` drew, {text} of its label; or on tables the thing that goes with `of`:
  {thing} of an object, {text} of a word. Members and givens as below.
- A clue on cards, one to four in all: `{"who": "Raj", "has": {"feature": "color", "is": "blue"}}`, or with `not`; one
  child may have two clues.
- lacks member `second` (puzzlegrid, the kind, rule `match`): a second list, things or short words as `items` has them, as many
  as the names, none of them in `items`; a word is of small letters, seven at most, as now. `cells` then has twice as many columns: the first half under `items`, the second under
  `second`. Drawn as two tables side by side with a gap, the names once at the left; ticks and crosses keep their rule in each half apart;
  the alt names both lists. With no `second` nothing changes. Three or four names. A place in a queue is a word: "first", "second", "third".
- lacks range (puzzlegrid): `clues` one to six where the scene has `second`, now one to four; and `who` of a clue a name or a
  thing of either list, now a name only. `{"who": "animal.dog", "has": "red"}`: the child with the dog has the red one;
  `{"who": "animal.cat", "not": "green"}`: the child with the cat has not the green one; `{"who": "Eda", "one-of": ["red", "blue"]}`
  as now, and with a thing for `who` too. A name starts with a capital and a word does not, so none is both. Refused: `who` and its thing of one list; the things of a `one-of` from two lists or
  every thing of one; a thing for `who` where there is no `second`. The solver tries every way of giving out the first list with
  every way of giving out the second, at most 576.
- lacks member `list` (puzzlegrid): of `what-of`, 1 for `items` or 2 for `second`: which thing of the child `of`. Needed where `of`
  is a name and the scene has `second`, refused elsewhere, also for `whose`. Where `of` is a thing, the answer is the thing of the other list that goes with it.
  Example: names Ada, Kofi, Lin, `items` a parrot, a turtle, a hamster, `second` red, yellow, green, the clues of the third example:
  one way in all, Ada turtle green, Kofi parrot red, Lin hamster yellow. `{"ask": "what-of", "of": "green"}` gives `{"thing": "animal.turtle"}`;
  `{"ask": "what-of", "of": "Kofi", "list": 2}` gives `{"text": "red"}`; `{"ask": "whose", "of": "yellow"}` gives `{"text": "Lin"}`.
- lacks question `pair-of` (puzzlegrid): both things of the child `of`, a name, where the scene has `second`; givens and reading as
  for `what-of`; answers {text}: the word of the first thing, "and", the word of the second, with no article, "parrot and red" for
  Kofi above. It gives three children five true options, five of the nine pairs. Until it exists those tasks ask `what-of`,
  with "It cannot be told" and a thing nobody has.

## Not allowed
- two lists with four children below difficulty 4; creature cards other than five, or below difficulty 2;
- a third list, or more than four children in tables;
- more than four clues at difficulties 1 and 2, more than six at any; a "red or blue" clue below difficulty 4;
- one list alone, as "each has one toy": that was grade 2's, unless the things are creature cards;
- places in a row as both lists, or a clue "next to", "before", "taller": those are ordering's; a place may be one list, told by
  its word alone;
- a clue that may be false, or a child who lies: that is true-and-false's;
- a hidden "no" that needs a fact the statement does not give, such as who is a boy;
- the answer told by one clue, or a clue that no step needs, but for one extra at difficulties 4 and 5;
- clues that contradict each other, or that leave two answers when the key is not "It cannot be told";
- houses, bikes or clothes that make one child look poorer than another: the things of a list are of one worth.
