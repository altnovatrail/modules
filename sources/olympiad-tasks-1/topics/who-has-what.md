---
id: who-has-what
title: Who has what
prerequisites: [attributes, positions]
kinds: [puzzlegrid, line, features]
picture: 70
solver: [puzzlegrid, order, features]
questions: [whose, what-of, at-place, place-of]
read_off: []
answer: both
limits: {clues: 4, in-order: 4}
---

## Idea
Three children each have one pet, one toy or one house, and short clues say
who has what or who does not: "Ben has the fish", "Ana has no cat", "Mia lives
next to Sam". The learner works out who has a thing, what a child has, or who
lives in a given house. The olympiad steps are to cross out what a "no" clue
rules out, to see that the one thing left must be the answer, and to join two
clues through the child or the thing they share. A table of names and things,
ticked and crossed, is the tool. Putting children in one order by who is
taller or ahead is ordering; here two sets are matched, one to one.

## The learner can
- read a clue as a tick ("Ben has the fish") or a cross ("Ana has no cat");
- see that a child with one thing has none of the others, and nobody else has that thing;
- find the one thing left for a child once the others are crossed out;
- join two clues: Ben has the fish, Ana has no cat, so Ana has the dog;
- place children in a row of houses by "in the house on the left", "next to" and "not next to";
- match children to creatures by the signs a clue names: "Zoe's creature has horns".

## Harder
- a clue that says it → a clue with "no" → two clues with "no"
- the answer after one clue → after joining two clues
- things on a table of names → houses in a row, "next to" → creatures by their signs
- the thing of a child → the child of a thing → the child of a house
- options of the children's names → with "It cannot be told" and "Nobody" among them

## Examples
1. Difficulty 1. "Ana, Ben and Kim each have a pet. The pets are a cat, a dog and a fish. Ben has the fish. Kim has the cat. Who has the dog?"
   Picture: puzzlegrid — a table, the names Ana, Ben and Kim at the left, the
   pets cat, dog and fish at the top, every place empty.
   Given: `{"ask": "whose", "of": "animal.dog"}`, givens `{"clues": [{"who": "Ben", "has": "animal.fish"}, {"who": "Kim", "has": "animal.cat"}]}`;
   text options.
   Answer: Ana. Options: Ana, Ben, Kim, It cannot be told, Nobody.
   Trap: Kim (one-clue-only: used the first clue alone); It cannot be told
   (one-clue-only: thought one clue leaves two children); Ben
   (answered-other-question: named the child of the first clue); Nobody
   (ignored-condition: forgot that each child has a pet).
2. Difficulty 2. "Ana, Ben and Kim each have a pet. The pets are a cat, a dog and a fish. Ben has the fish. Ana has no cat. Who has the dog?"
   Picture: puzzlegrid — the same kind of empty table.
   Given: `{"ask": "whose", "of": "animal.dog"}`, givens with the clues
   `{"who": "Ben", "has": "animal.fish"}` and `{"who": "Ana", "not": "animal.cat"}`; text options.
   Answer: Ana. Options: Ana, Ben, Kim, It cannot be told, Nobody.
   Trap: Kim (ignored-condition: took "no cat" for "a cat"); It cannot be told
   (one-clue-only); Ben (answered-other-question); Nobody (ignored-condition).
3. Difficulty 3. "Mia, Leo and Sam live in three houses in a row. Sam lives in the house on the left. Mia does not live next to Sam. Who lives in the middle house?"
   Picture: line — three houses in a row, each with a "?".
   Given: `{"ask": "at-place"}`, givens `{"fill": ["Mia", "Leo", "Sam"], "place": 2, "clues": [{"who": "Sam", "is": "at", "place": 1}, {"who": "Mia", "is": "not-next-to", "of": "Sam"}]}`;
   text options.
   Answer: Leo. Options: Leo, Mia, Sam, It cannot be told, Nobody.
   Trap: Mia (ignored-condition: dropped the "not"); Sam (answered-other-question:
   named the child of the first clue); It cannot be told (one-clue-only: used
   the first clue alone); Nobody (ignored-condition: forgot that every house has
   a child).
4. Difficulty 4. "Zoe, Max and Ivy each drew one creature. Zoe's creature has horns. Max's creature has no hat. Whose is creature C?"
   Picture: features — three cards: A with horns and a hat; B with a hat and no
   horns; C with no horns and no hat.
   Given: `{"ask": "whose", "of": "C"}`, givens `{"children": ["Zoe", "Max", "Ivy"], "clues": [{"who": "Zoe", "has": {"feature": "horns", "is": 0, "not": true}}, {"who": "Max", "has": {"feature": "hat", "is": false}}]}`;
   text options.
   Answer: Max. Options: Zoe, Max, Ivy, It cannot be told, Nobody.
   Trap: Ivy (one-clue-only: used Zoe's clue alone); Zoe (reversed-relation:
   took "has horns" for "has no horns"); It cannot be told (one-clue-only);
   Nobody (ignored-condition).
5. Difficulty 5. "Ola, Raj and Eva each have one toy. The toys are a kite, a ball and a doll. Ola has no ball and no doll. Raj has no ball. Who has the doll?"
   Picture: none shown; the solution draws the table ticked and crossed.
   Given: `{"ask": "whose", "of": "toy.doll"}`, givens with the clues
   `{"who": "Ola", "not": "toy.soccer-ball"}`, `{"who": "Ola", "not": "toy.doll"}`,
   `{"who": "Raj", "not": "toy.soccer-ball"}`; text options.
   Answer: Raj. Options: Ola, Raj, Eva, It cannot be told, Nobody.
   Trap: Eva (one-clue-only: used Raj's clue alone); Ola (ignored-condition:
   missed "no doll"); It cannot be told (one-clue-only: did not join the clues);
   Nobody (ignored-condition).

## Mistakes
- one-clue-only: answers from one clue and leaves the other out, or stops where one clue leaves two children.
- ignored-condition: drops the "no" of a clue, or forgets that each child has exactly one thing.
- answered-other-question: names the child a clue names, or the thing where the question asks for the child.
- reversed-relation: reads "has" for "has no", or "next to" for "not next to".
- guessed-undecided: picks one child where the clues leave two, instead of "It cannot be told".

## Ways
- make-a-table: draws a table of names and things, puts a tick for each "has" and a cross for each "no", and fills in the rest. The goal for every task.
- mark-off: crosses out each thing a clue rules out for a child, and each thing another child has. Good for clues with "no".
- chain: joins two clues through the child or the thing they share. Good from difficulty 3.
- try: puts a child in a house and checks every clue. Good for houses in a row.

## How to explain
Draw a table: the children down the side, the things along the top. "Ben has
the fish" is a tick in Ben's row under the fish; then cross out the rest of
Ben's row and the rest of the fish's column, since nobody else has it. "Ana has
no cat" is a cross. A row with one empty place left gets its tick there. Read
the answer off the column of the thing asked.

## Pictures
- puzzlegrid draws the table of who has what: the names at the left, the things
  at the top, as objects or words, and every place empty; the clues are words of
  the statement and the givens, never ticks or crosses in the picture.
- line draws a row of houses or places, each "?", as many as the children,
  for a question of the order solver; the clues are words of the statement.
- features draws the creatures the children drew, each a card with a `label`.
- The alt names the names, the things and the cards with every sign; never a
  tick, a cross or who has what. No question is read off.
- A task with `show_picture: false` gives every name and thing in words; the
  solution draws the table ticked and crossed.
- Never drawn: a tick or a cross, a child at a house, a line from a child to a thing.

## Questions
- `whose` (puzzlegrid, features): which child has the thing `of`, or drew the card `of`; question members `of`; givens `clues`, each `{"who", "has"}` or `{"who", "not"}` with a thing or, on cards, a sign `{"feature", "is", "not"?}`, and `children` where the picture names none; reads the table or every card and the clues; each child has exactly one thing and each thing one child; where the clues leave two children the answer is "it cannot be told", `{"undecided": true}`; the answer {text} of a name.
- `what-of` (puzzlegrid, features): which thing the child `of` has, or which card the child drew; question members `of`; givens and reading as for `whose`; the answer {thing}, or {text} of a card's label.
- `at-place` (order): who lives at `place` of the givens, counted from the left; givens `fill`, the children of the row's "?" places, and `clues`, each `{"who", "is": "at" | "not-at", "place"}` or `{"who", "is": "next-to" | "not-next-to", "of"}`; reads the row; the answer {text} of a name.
- `place-of` (order): in which house, counted from the left, the child `child` of the givens lives; givens as for `at-place`; the answer {number}.

## Not allowed
- more than three children and three things, or more than four houses;
- more than four clues;
- a clue of "taller", "older", "ahead" or "passes", which is ordering;
- clues that contradict each other, or a key the clues do not prove;
- a tick or a cross drawn in the picture;
- a real name, a famous pet or a brand; the children have short made-up names of many origins.
