---
id: ordering
title: Places, order and swaps
prerequisites: [balance, lengths]
kinds: [line]
picture: 50
solver: order
questions: [first, last, at-place, place-of, line-length, from-other-end, between-places, fewest-swaps]
read_off: []
answer: both
limits: {in-order: 6, clues: 5, line-from-both-ends: 20, asks:fewest-swaps: {most: 0, until: 3}}
---

## Idea
Children or animals stand in a queue, run a race, wait in a long line or are compared by height,
and cards with numbers lie in a row. The statement says how pairs compare ("Ola is taller than
Kai"), where one stands from the front or the back, and what changes: one passes another, one
leaves, two swap places. The learner joins the clues into one order, finds who stands at a place
or the place of one, finds a place from the other end of a long line, counts who stands between
two, and finds the fewest swaps of two neighbours that put a row in order. The olympiad steps are
these. Clues join through the one they share. A "not" rules a place out. Passing takes the place
of the one passed, and a swap moves two at once. A line is counted from both ends with the child in
the middle once. The children between two are the line less the two places counted, each from its
own end. Each swap of neighbours fixes one pair that stands the wrong way round. And sometimes the
clues do not decide, which is itself the answer. Matching children to things is who-has-what;
here everyone stands in one order.

## The learner can
- read a clue both ways: "Ola is taller than Kai" is "Kai is shorter than Ola";
- join three or four clues into an order of five, and say who is at a place in the middle;
- use "not first", "not last" and "right behind" to fill the places of a queue;
- follow up to three changes in turn: a pass, a swap of two, one who leaves or joins;
- add the places from both ends of a line and take away the one counted twice;
- turn a place from the front into a place from the back: in a line of 14, 5th from the front is 10th from the back;
- count the children between two places, each counted from its own end;
- count the swaps of neighbours a row needs, one pair at a time, the smallest moved first;
- say "It cannot be told" when two orders fit every clue.

## Harder
- a line drawn, one change → two clues → four clues, one of them not needed
- four children → five → six in a row of cards
- one word ("taller") → mixed words ("taller" and "shorter", "older" and "younger")
- a place from the front → from the back → from the other end of a line of up to 20
- a line drawn → a long line told in numbers (places from both ends, the children between two)
- one change → two or three changes in turn, a swap among them
- swaps given, a place asked → the fewest swaps of neighbours asked (difficulty 4 and 5)
- the order decided → an order the clues leave open ("It cannot be told")

## Examples
1. **Difficulty 1.** "The animals wait in a queue behind the flag. The dog and the hen swap places. In which place is the hen now?"
   Picture: line, style row, things a flag (the front), a rabbit, a fox, a dog, a cat, a hen, a
   duck; no labels. The solver reads the row as the queue before the swap.
   Answer: 3. Options: 2, 3, 4, 5, 6.
   Trap: 5 (ignored-condition: the hen's place before the swap); 4 (wrong-end: counted from the
   back).
   Solution picture: the row again with the hen and the dog swapped.
   Given: `{"ask": "place-of"}`, givens `{"marker": true, "child": "animal.hen", "events": [{"who": "animal.dog", "does": "swaps", "whom": "animal.hen"}]}`;
   number options.
2. **Difficulty 2.** "Fourteen children stand in a line. Mia is 5th from the front. What is her place from the back?"
   No picture: the solver reads no scene. Solution picture: line, style row, 14 children, Mia
   the fifth, the places numbered from both ends.
   Answer: 10. Options: 5, 9, 10, 11, 19.
   Trap: 9 (off-by-one: 14 take away 5, Mia left out); 19 (wrong-operation: added 14 and 5).
   Given: `{"ask": "from-other-end"}`, givens `{"length": 14, "fromFront": 5}`, no scene; number options.
3. **Difficulty 3.** "Ola is taller than Kai. Kai is taller than Rui. Ben is shorter than Rui. Ada is taller than Ola. Who is the second tallest?"
   No picture: the solver reads no scene. Solution picture: line, style stairs, five steps, from
   the bottom up Ben, Rui, Kai, Ola, Ada.
   Answer: Ola. Options: Ada, Ola, Kai, Rui, Ben.
   Trap: Rui (reversed-relation: counted from the shortest); Kai (ignored-condition: left out
   the last clue, about Ada).
   Given: `{"ask": "at-place"}`, givens `{"children": ["Ola", "Kai", "Rui", "Ben", "Ada"], "place": 2, "clues": [{"who": "Ola", "is": "ahead", "of": "Kai"}, {"who": "Kai", "is": "ahead", "of": "Rui"}, {"who": "Ben", "is": "behind", "of": "Rui"}, {"who": "Ada", "is": "ahead", "of": "Ola"}]}`,
   no scene (the tallest is the front); text options.
4. **Difficulty 4.** "Leo puts the cards in order, the smallest on the left. Each time he swaps two cards next to each other. What is the smallest number of swaps he needs?"
   Picture: line, style row, things four number cards, from the left 40, 15, 32, 21.
   Answer: 4. Options: 2, 3, 4, 5, 6.
   Trap: 3 (counted-misplaced: counted the three cards out of place); 2 (ignored-condition: swapped
   cards that are not next to each other).
   Solution picture: four rows of the cards, one after each swap: 15 40 32 21, 15 32 40 21,
   15 32 21 40, 15 21 32 40.
   Given: `{"ask": "fewest-swaps"}`, givens `{"target": [{"card": "15"}, {"card": "21"}, {"card": "32"}, {"card": "40"}]}`;
   number options.
5. **Difficulty 5.** "Sixteen children stand in a line. Ivo is 4th from the front. Nia is 5th from the back. How many children stand between Ivo and Nia?"
   No picture: the solver reads no scene. Solution picture: line, style row, 16 children, Ivo the
   fourth from the front and Nia the twelfth, the seven between them marked.
   Answer: 7. Options: 6, 7, 8, 9, 12.
   Trap: 8 (off-by-one: 12 take away 4, Nia's place counted); 12 (answered-other-question: Nia's
   place from the front).
   Given: `{"ask": "between-places"}`, givens `{"length": 16, "places": [{"fromFront": 4}, {"fromBack": 5}]}`,
   no scene; number options.

## Mistakes
- reversed-relation: reads taller as shorter, behind as in front, the front as the back.
- one-clue-only: answers from one clue and does not join it to the others.
- guessed-undecided: picks one of the children who fit when the clues do not decide.
- ignored-condition: drops a clue, often a "not", or the change the story makes, or swaps cards that are not neighbours.
- double-count: counts the child in the middle once from each end.
- number-from-text: answers with a number the statement says (5th, 14).
- passed-takes-ahead: thinks passing a runner puts you ahead of the runner in front of them too.
- wrong-operation: adds where it takes away, as 14 + 5 for a place from the back, or adds two places that the line asks to take away.
- off-by-one: counts the flag at the front as a place, leaves the child asked out of the count, or counts one end of the children between two.
- answered-other-question: gives the place of another child the task names, or that child's place from the other end.
- wrong-end: counts places from the other end of the line or the row.
- skipped-a-step: leaves out one change of two or three in turn.
- counted-misplaced: counts the cards out of place instead of the swaps of neighbours that put them in order.

## Ways
- chain: writes the names as a chain "Ada > Ola > Kai" and reads the place asked. The goal for clues of height or age.
- draw: draws the places as boxes, or a long line as a strip with both ends marked, and writes each name in once it is sure. Good for queues, "not" clues and places from both ends.
- act-it-out: lines up toys or cards and moves them as the story says, a swap two at once. Good for passes, swaps and the fewest swaps.
- try: tries each option against every clue. Good for "It cannot be told": two orders that both fit.
- count-in-order: counts the places one by one from the end the question names. Good for a place from the back.

## How to explain
Put toys on the table and say each clue aloud while you move them: "Ola is taller than Kai, so Ola
goes on this side." A new clue joins the toy it shares with the line. A swap moves two toys: pick
them both up and put each where the other stood. For a long line, draw a strip and write "front"
and "back" at its ends. Mia is 5th from the front, so 4 stand before her; 14 take away those 4 and
Mia herself leaves 9 behind her, and she is the 10th from the back. For the children between two,
take from the line the places counted from each end. For swaps, take the smallest card and walk it
to the left one step at a time, counting each step; then the next smallest.

## Pictures
- line, style row, draws a queue, a race or a row of cards as it is before the changes asked
  about: things (person.girl, person.boy, person.child, animals, number cards `{"card": "40"}`) in
  their places, labels on them (names of at most three letters, or 1st, 2nd …); a question mark
  stands in a place the child fills, and an object such as thing.flag or food.ice-cream at the left
  end marks the front. The `order` solver reads such a row as the start order, front at the left:
  every thing and every label. A thing labelled with a name is that child, answered by the name; a
  thing with no label is answered as the thing, so it must be the only one of its kind in the
  row; a card is the only card with its number. With `"marker": true` the first thing only marks
  the front, stands in no place and carries no label.
- A place label must be the place it stands on, counted from the front after a marker. A
  `place-of` task draws no place labels: the alt would say the key. The row holds only `things` and
  `labels`: no `gaps`, `lengths`, `total`, `jumps` or `unseen`, and no empty place.
- line, style stairs, draws the order of heights in the solution: steps from the bottom up, the
  names as labels.
- Names are short and of many origins: Ada, Ben, Kai, Mia, Ola, Rui, Ivo, Nia, Leo, Eva.
- A picture shows only what stands before the changes: a race before the pass, a queue before the
  swap, the cards before they are sorted. It never shows the answer's order, children drawn at
  different heights, a whole long line whose places are asked, or a card moved.
- Height and age clues, and long lines of up to 20, are told in words: picture-kit draws every child
  at one size, and a line of 20 numbered places would count for the child. About half the tasks
  have a picture: races, queues with swaps and rows of cards.
- Read-off: the topic has no read-off question. The alt lists the row from the front, never the
  order after a change or the order of the cards sorted, so every question keeps its key step out of
  both the picture and the alt.
- A task without a picture tells every fact. Its solution picture draws the order the clues give
  (stairs for height, a row for a queue), or the long line as a row with its places numbered.

## Questions
- `first`, `last` (order): who is at the front, or at the back, after the events — the tallest,
  the oldest, the one ahead; question members none; givens `children`, `clues`, `events` with no
  scene, or `marker`, `fill`, `clues`, `events` with a row; reads a `line` row (style row) as the
  start order — its things and labels —, or no scene, which is allowed; answers a name as
  `{text: "Ola"}` or a thing with no name as `{thing: "animal.duck"}`, so text or thing options,
  with `{"undecided": true}`, "It cannot be told".
- `at-place` (order): who stands at givens `place` counted from the front after the events, or
  with question member `from: "right"` from the back; givens as for `first` and `place`; scene and
  answer as for `first`.
- `place-of` (order): the place of givens `child` counted from the front after the events, or with
  `from: "right"` from the back; givens as for `first` and `child`, one still in the line; answers
  `{number}`, so number options, the child reading 3, not "third".
- `line-length` (order): how many stand in a line where one child is `fromFront` from the front
  and `fromBack` from the back; question members none; givens `{"fromFront": 6, "fromBack": 9}`
  and nothing else; reads no scene and refuses one; answers `{number}`, `fromFront + fromBack − 1`.
- `from-other-end` (order, new): the place of a child from the back of a line of `length` when it
  is `fromFront` from the front, or from the front when it is `fromBack` from the back; question
  members none; givens `{"length": 14, "fromFront": 5}` or `{"length": 14, "fromBack": 3}`, exactly
  one of the two places, each from 1 to `length`, `length` from 2 to 100, nothing else; reads no
  scene and refuses one; answers `{number}`, `length − place + 1`.
- `between-places` (order, new): how many stand between two children of a line; question members
  none; givens `{"length": 16, "places": [{"fromFront": 4}, {"fromBack": 5}]}`, `places` two
  places each `{"fromFront"}` or `{"fromBack"}`, `length` from 2 to 100, needed when a place is
  from the back and optional otherwise; reads no scene and refuses one; turns each place into a
  place from the front, `length − fromBack + 1`, and answers `{number}`, the difference of the two
  less 1. Refused: two places that are the same place, a place beyond `length`, other givens.
- `fewest-swaps` (order, new): the fewest swaps that put the row in the order of givens `target`;
  question members `swap`, optional, "neighbours" (the default: two that stand next to each other)
  or "any" (any two); givens `{"target": [...]}`, every one of the row once, front first, each a
  name or a thing of the row as a who of `clues` is; reads every thing and label of a `line` row
  (style row, no marker, no question mark), and needs one; answers `{number}`: with neighbours,
  the pairs that stand the wrong way round compared with `target`; with any, the row's length less
  the number of rings the moves make. Refused: a `target` that misses or repeats one of the row,
  `events`, `clues` or `fill` beside it, a row of more than six.
- A clue (`OrderClue`) is about the start order, before the events: `{"who": "Ola", "is": "ahead" |
  "behind" | "right-ahead" | "right-behind" | "next-to" | "not-next-to", "of": "Kai"}`, or
  `{"who": "Ben", "is": "at" | "not-at", "place": 2 | "last"}`. An order of heights or ages is an
  order too, its front the tallest or the oldest: "Ola is taller than Kai" is Ola `ahead` of Kai.
- An event (`OrderEvent`) changes the line after the clues, in the order given:
  `{"who": "animal.turtle", "does": "passes", "whom": "animal.dog"}` takes the place of the one
  passed, who must be ahead, the others between moving back one; `{"who": "animal.hen", "does":
  "leaves"}`; `{"who": "Tom", "does": "joins"}` puts one new at the end; and, new,
  `{"who": "animal.dog", "does": "swaps", "whom": "animal.hen"}`: the two trade places, wherever
  they stand, and nobody else moves. A swap of one with itself, or with one not in the line, is
  refused.
- The solver tries every order of the children, or every way to fill the row's question marks,
  that keeps every clue and lets every event happen, at most six in an order, and proves what
  holds in all of them; when they answer differently, the key is `{"undecided": true}`, and at
  least two of the answers that fit stand among the options too.

## Not allowed
- more than five children or animals in an order of clues, more than six in a row, or more than five clues;
- more than three events, or a swap and a pass of the same two in one task;
- a line of more than 20 told in numbers, or a place beyond the line;
- the fewest swaps (`fewest-swaps`) below difficulty 4, or swaps of any two below difficulty 5;
- clues that contradict each other, or an "It cannot be told" key when the clues decide;
- a statement that says "cannot tell" or "cannot be told": it would hold the key;
- a pass of a runner who is behind, or an event about one who has left or is not in the line;
- the same thing twice in a row with no name label on either, or two cards with the same number;
- left and right of a child who faces the reader;
- a picture whose drawing gives the order asked (sizes, a finished line, cards already sorted);
- a race or a queue that is unkind: pushing, falling, someone left out on purpose.
