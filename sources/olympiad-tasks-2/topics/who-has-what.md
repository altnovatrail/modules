---
id: who-has-what
title: Who has what
prerequisites: [attributes, ordering]
kinds: [puzzlegrid, line, features]
picture: 50
solver: [puzzlegrid, order, features]
questions: [whose, what-of, at-place, place-of]
read_off: []
answer: both
limits: {clues: 4, in-order: 4}
---

## Idea
Three or four children each have one pet, one toy, one fruit or one colour of bike, each a
different one; or they live in houses in a row; or each drew one creature. Short clues say who has
what, who has not, who lives next to whom. The learner works out who has a thing, what a child
has, or who lives in a given house. The olympiad steps are four. A "no" clue crosses one place of
the table out. A thing one child has is crossed out for every other child. The one place left in
a row or a column must be the answer. And a clue may say "no" without the word: "the child with
the parrot is Ola's best friend" tells that Ola has not the parrot. Grade 2 adds a fourth child and
a fourth thing, clues that join through the child or the thing they share, and "a red or a blue
bike", which leaves two places open until another clue closes one. A table of names and things,
ticked and crossed, is the tool. Putting children in one order by height or by places in a queue
is ordering; here two sets are matched, one to one.

## The learner can
- read a clue as a tick ("Raj has the turtle") or a cross ("Eva has no apple");
- find the hidden "no" in a clue that names another child: "the owner of the parrot is Ola's friend";
- see that a child with one thing has none of the others, and nobody else has that thing;
- find the one place left in a row or a column once the others are crossed out, and go on with the next row;
- keep "a red or a blue bike" as two places open, and close one when another clue takes it;
- join clues through the child or the thing they share, in a table of four by four;
- place three or four children in a row of houses by "on the left end", "next to" and "not next to";
- match children to creature cards by the signs a clue names.

## Harder
- three children → four children
- a clue that says it → a clue with "no" → a "no" told without the word "no"
- the answer after one clue → after joining two clues → after a chain of three or four
- a table of things → houses in a row, "next to" and "not next to" → creatures by their signs
- tick and cross clues → "this or that" clues (difficulty 4 and 5)
- the child of a thing → the thing of a child → the child of a house, or the house of a child
- options of the children's names → with "It cannot be told" and "Nobody" among them

## Examples
1. **Difficulty 1.** "Ada, Ben and Cai each have one toy. Ben has the drum. Ada has no kite. Who has the kite?"
   Picture: puzzlegrid — a table, the names Ada, Ben and Cai at the left, a kite, a drum and a
   robot at the top, every place empty.
   Answer: Cai. Options: Ada, Ben, Cai, It cannot be told, Nobody.
   Trap: Ada (ignored-condition: dropped the "no" of Ada's clue); It cannot be told (one-clue-only:
   stopped where one clue leaves two children).
   Given: `{"ask": "whose", "of": "toy.kite"}`, givens `{"clues": [{"who": "Ben", "has": "toy.drum"}, {"who": "Ada", "not": "toy.kite"}]}`;
   text options.
2. **Difficulty 2.** "Ola, Raj and Sue each have one pet. Raj has the turtle. The child with the parrot is Ola's best friend. Who has the parrot?"
   Picture: puzzlegrid — a table, the names Ola, Raj and Sue at the left, a rabbit, a parrot and a
   turtle at the top, every place empty.
   Answer: Sue. Options: Ola, Raj, Sue, It cannot be told, Nobody.
   Trap: Ola (ignored-condition: missed the "no" hidden in "Ola's best friend"); It cannot be told
   (one-clue-only: used the clue about Raj alone).
   Given: `{"ask": "whose", "of": "animal.parrot"}`, givens `{"clues": [{"who": "Raj", "has": "animal.turtle"}, {"who": "Ola", "not": "animal.parrot"}]}`;
   text options.
3. **Difficulty 3.** "Amy, Bo, Cy and Di live in four houses in a row. Bo lives in the house on the right end. Amy lives next to Bo. Cy does not live next to Amy. Who lives in the second house from the left?"
   No picture: the solver reads no scene. Solution picture: line, style row, four houses, from the
   left Cy, Di, Amy, Bo.
   Answer: Di. Options: Amy, Bo, Cy, Di, It cannot be told.
   Trap: Cy (ignored-condition: dropped the "not" of Cy's clue); Amy (wrong-end: counted the houses
   from the right).
   Given: `{"ask": "at-place"}`, givens `{"children": ["Amy", "Bo", "Cy", "Di"], "place": 2, "clues": [{"who": "Bo", "is": "at", "place": "last"}, {"who": "Amy", "is": "next-to", "of": "Bo"}, {"who": "Cy", "is": "not-next-to", "of": "Amy"}]}`,
   no scene, the left end the front; text options.
4. **Difficulty 4.** "Eva, Ian, Jo and Kit each have one fruit. Jo has the lemon. Eva has no apple and no kiwi. Ian has no apple. Which fruit does Kit have?"
   Picture: puzzlegrid — a table of four by four, the names Eva, Ian, Jo and Kit at the left, an
   apple, a pear, a lemon and a kiwi at the top, every place empty.
   Answer: the apple. Options: apple, pear, lemon, kiwi, It cannot be told.
   Trap: kiwi (answered-other-question: gave Ian's fruit); It cannot be told (one-clue-only: stopped
   before joining Eva's row to Ian's).
   Given: `{"ask": "what-of", "of": "Kit"}`, givens `{"clues": [{"who": "Jo", "has": "fruit.lemon"}, {"who": "Eva", "not": "fruit.apple"}, {"who": "Eva", "not": "fruit.kiwi"}, {"who": "Ian", "not": "fruit.apple"}]}`;
   thing options `fruit.apple`, `fruit.pear`, `fruit.lemon`, `fruit.kiwi` and `{"undecided": true}`.
5. **Difficulty 5.** "Lou, Max, Nia and Oli each have a bike: red, blue, green or yellow. Lou's bike is red or blue. The blue bike is Max's. Nia's bike is not yellow. Who has the green bike?"
   No picture: the hidden scene is the table of four by four, the names at the left and the words
   red, blue, green and yellow at the top. Solution picture: the table ticked and crossed.
   Answer: Nia. Options: Lou, Max, Nia, Oli, It cannot be told.
   Trap: Oli (ignored-condition: dropped the "not" of Nia's clue); Lou (half-checked: kept "red or
   blue" open after the blue bike went to Max).
   Given: `{"ask": "whose", "of": "green"}`, givens `{"clues": [{"who": "Lou", "one-of": ["red", "blue"]}, {"who": "Max", "has": "blue"}, {"who": "Nia", "not": "yellow"}]}`;
   text options.

## Mistakes
- one-clue-only: answers from one clue and leaves the others out, or stops where one clue leaves two children.
- ignored-condition: drops the "no" of a clue, misses a "no" told without the word, or forgets that each child has exactly one thing.
- answered-other-question: names the child a clue names, another child's thing, or the thing where the question asks for the child.
- reversed-relation: reads "has" for "has no", or "next to" for "not next to".
- guessed-undecided: picks one child where the clues leave two, instead of "It cannot be told".
- half-checked: keeps "red or blue" as two places open after another clue has closed one, or takes it as "red".
- wrong-end: counts the houses from the right where the question counts from the left.

## Ways
- make-a-table: draws a table of names and things, puts a tick for each "has" and a cross for each "no", and fills in the rest. The goal for every table task.
- mark-off: crosses out each thing a clue rules out for a child, and each thing another child has. Good for clues with "no".
- chain: joins two clues through the child or the thing they share, then the next. Good from difficulty 3.
- try: puts a child in a house, or a thing with a child, and checks every clue. Good for houses in a row and for "this or that".
- draw: draws the houses as boxes from the left and writes each name in once it is sure. Good for houses told in words.

## How to explain
Draw a table: the children down the side, the things along the top. "Raj has the turtle" is a tick
in Raj's row under the turtle; then cross out the rest of Raj's row and the rest of the turtle's
column, since nobody else has it. "Eva has no apple" is a cross. When a clue names a child as a
friend of the owner, the owner is someone else: cross that child out. A row or a column with one
empty place left gets its tick there, and the tick crosses out its column. "Red or blue" crosses
out green and yellow in Lou's row. Read the answer off the column of the thing asked.

## Pictures
- puzzlegrid, rule `match`, draws the table of who has what: three or four `names` at the left
  (at most 8 letters each), as many `items` at the top, objects or short words of at most 7
  letters ("red", "yellow"), and every place empty; the clues are words of the statement and the
  givens, never ticks or crosses in the picture.
- line, style row, draws a row of three or four houses, each a `place.house` with the label "?",
  for a question of the `order` solver; the clues are words of the statement, and `fill` names who
  stands in the "?" places.
- features draws the creatures the children drew, three to five cards each with a `label`.
- The alt names the names, the things and the cards with every sign; never a tick, a cross or who
  has what. No question is read off.
- A task with `show_picture: false` gives every name and thing in words; its hidden scene is the
  empty table, or no scene for houses told in words, and the solution draws the table ticked and
  crossed, or the houses filled.
- Never drawn: a tick or a cross, a child at a house, a line from a child to a thing.

## Questions
- `whose` (puzzlegrid, features): which child has the item `of`, or drew the card `of`; question
  member `of`, a thing or a word of the table's items, or a card's label; givens `clues`, one to
  four, each `{"who", "has"}`, `{"who", "not"}` or, new for the table, `{"who", "one-of"}`, and on
  cards `children`, the names, where the picture names none; reads the table or every card and the
  clues; each child has exactly one item and each item one child; where the clues leave two
  children the answer is "It cannot be told", `{"undecided": true}`; answers {text} of a name.
- `what-of` (puzzlegrid, features): which item the child `of` has, or which card the child drew;
  question member `of`, a name; givens and reading as for `whose`; answers {thing} of an object
  item, {text} of a word item, or {text} of a card's label.
- A clue of a table: `{"who": "Raj", "has": "animal.turtle"}`, a tick; `{"who": "Ola", "not":
  "animal.parrot"}`, a cross; and, new, `{"who": "Lou", "one-of": ["red", "blue"]}`: the child's
  item is one of two or three items of the table, the rest of the child's row crossed. A `one-of`
  of one item, of every item, or of an item not in the table is refused. A clue on cards is
  `{"who", "has"}` or `{"who", "not"}` with a condition `{"feature", "is", "not"?}`.
- `at-place` (order): who lives at givens `place`, counted from the left; givens `fill`, the
  children of the row's "?" houses, with a row drawn, or `children` with no scene; and `clues`,
  each `{"who", "is": "at" | "not-at", "place"}` with a number or "last", or `{"who", "is":
  "next-to" | "not-next-to", "of"}`; reads the row; answers {text} of a name.
- `place-of` (order): in which house, counted from the left, the child `child` of the givens lives;
  givens as for `at-place`; answers {number}.

## Not allowed
- more than four children and four things, or more than four houses;
- more than four clues; a `one-of` clue below difficulty 4;
- a clue of "taller", "older", "ahead" or "passes", which is ordering;
- two kinds of thing for each child at once (a pet and a toy): grade 2 matches one set to another;
- clues that contradict each other, or a key the clues do not prove;
- a clue whose hidden "no" needs a fact the statement does not give (who is a boy, who is older);
- a tick or a cross drawn in the picture;
- a real name, a famous pet or a brand; the children have short made-up names of many origins.
