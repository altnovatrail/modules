---
id: ordering
title: Who is first, who is taller
prerequisites: [balance, count-objects, positions]
kinds: [line]
picture: 60
solver: order
questions: [first, last, at-place, place-of, line-length]
read_off: []
answer: both
limits: {in-order: 4, line-from-both-ends: 6, clues: 4}
---

## Idea
Three or four children or animals stand in a queue, run a race or are compared
by height or age, and the statement says only how pairs of them compare: "Ana
is taller than Mei", "Raj stands right behind Mei", "the turtle passes the dog".
The learner joins the clues into one order and finds who is first or last,
who stands in a given place, in which place someone is, or how long the line
is. The aha is that clues join through the one they share, that a "not" rules a
place out, that passing a runner takes that runner's place, that a line is
counted from both ends with the child in the middle once, and that sometimes
the clues do not decide, which is itself the answer. This topic owns counting
a place from both ends of a line; posts-and-gaps does not ask it.

## The learner can
- read one clue both ways: "Ana is taller than Mei" is "Mei is shorter than Ana";
- join two clues through the child they share into an order of three;
- place children in a queue from "first", "last", "right behind" and "right in front of";
- use "not first" and "not last" to rule a place out, and fill the place that is left;
- tell a place after a change: passing the runner ahead takes that runner's place;
- count a line from both ends without counting the child in the middle twice;
- say "we cannot tell" when two orders fit every clue.

## Harder
- a line drawn, one change → two clues → three clues with one not needed
- three children → four children
- one word ("taller") → mixed words ("taller" and "shorter", "older" and "younger")
- the order asked from one end → a place in the middle ("who stands second?")
- only "is" clues → a "not" clue that rules one place out
- a still line → one change (a pass, a child who leaves, a child who joins the end)
- the order decided → an order the clues leave open ("we cannot tell")
- names asked → a number asked (a place, or how many children in the line)

## Examples
1. Difficulty 1. "The animals wait in line for ice cream. The hen gets its ice
   cream and goes away. Who is first now?"
   Picture: line, style row, things an ice cream cone (the front), a hen, a duck,
   a cat, a dog; no labels. The solver reads the row as the line before the change.
   Answer: the duck. Options: hen, duck, cat, dog, It cannot be told.
   Trap: hen (ignored-condition: answers from the line before the hen went away);
   dog (reversed-relation: reads the line from the back).
   Solution picture: the row again without the hen.
   Given: `{"ask": "first"}`, givens `{"marker": true, "events": [{"who": "animal.hen", "does": "leaves"}]}`; options things `animal.hen`, `animal.duck`, `animal.cat`, `animal.dog` and `{"undecided": true}` (the child reads Hen, Duck, Cat, Dog, It cannot be told).
2. Difficulty 2. "The picture shows a race to the flag. Then the turtle passes
   the dog. In which place is the turtle now?"
   Picture: line, style row, things a flag (the front), rabbit, fox, dog, turtle;
   no labels. The solver reads the row as the start order. No place labels: a
   label 3rd would put the key 3 in the alt.
   Answer: 3, the third place. Options: 1, 2, 3, 4, It cannot be told.
   Trap: 2 (passed-takes-ahead: puts the turtle ahead of the fox too); 4
   (ignored-condition: the place before the pass).
   Given: `{"ask": "place-of"}`, givens `{"marker": true, "child": "animal.turtle", "events": [{"who": "animal.turtle", "does": "passes", "whom": "animal.dog"}]}`; number options 1–4 and `{"undecided": true}` (a place is a number: the child reads 3, not "third").
3. Difficulty 3. "Children stand in a line for the slide. Raj is second from the
   front. He is fourth from the back. How many children are in the line?"
   No picture: the solver reads no scene. Solution picture: line, style row, a
   flag at the front and five children, Raj the second.
   Answer: 5 (one in front of Raj, Raj, three behind). Options: 2, 4, 5, 6, 7.
   Trap: 6 (double-count: 2 + 4 counts Raj twice); 4 (number-from-text: the
   number the statement says).
   Given: `{"ask": "line-length"}`, givens `{"fromFront": 2, "fromBack": 4}`, no scene; number options.
4. Difficulty 4. "Ana is taller than Mei. Ali is taller than Mei. Mei is taller
   than Raj. Who is the tallest?"
   No picture: the solver reads no scene. Solution picture: two stairs of 4
   steps, from the bottom up Raj, Mei, Ana, Ali and Raj, Mei, Ali, Ana: both fit.
   Answer: It cannot be told (Ana or Ali). Options: Ana, Ali, Mei, Raj, It cannot be told.
   Trap: Ali (guessed-undecided: picks one of the two who fit); Mei
   (one-clue-only: uses the last clue alone).
   Given: `{"ask": "first"}`, givens `{"children": ["Ana", "Mei", "Ali", "Raj"], "clues": [{"who": "Ana", "is": "ahead", "of": "Mei"}, {"who": "Ali", "is": "ahead", "of": "Mei"}, {"who": "Mei", "is": "ahead", "of": "Raj"}]}`, no scene (the tallest is the front); options text "Ana", "Ali", "Mei", "Raj" and `{"undecided": true}`, the key.
5. Difficulty 5. "Ali, Mei and Raj stand behind Ola. Raj stands right behind
   Mei. Ali is not last. Who is last?"
   Picture: line, style row, things an ice cream cone (the front), a girl
   labelled Ola, and three question marks. The solver reads Ola's place and the
   three places to fill from the row.
   Answer: Raj (Ola, Ali, Mei, Raj; with Mei second Ali would be last).
   Options: Ola, Ali, Mei, Raj, It cannot be told.
   Trap: Ali (ignored-condition: drops the "not"); Mei (reversed-relation: puts
   Mei behind Raj).
   Solution picture: the row with Ola, Ali, Mei and Raj in their places.
   Given: `{"ask": "last"}`, givens `{"marker": true, "fill": ["Ali", "Mei", "Raj"], "clues": [{"who": "Raj", "is": "right-behind", "of": "Mei"}, {"who": "Ali", "is": "not-at", "place": "last"}]}` (the clue "behind Ola" is the row itself); options text "Ola", "Ali", "Mei", "Raj" and `{"undecided": true}`.

## Mistakes
- reversed-relation: reads taller as shorter, behind as in front, the front as the back.
- one-clue-only: answers from one clue and does not join it to the others.
- guessed-undecided: picks one of the children who fit when the clues do not decide.
- ignored-condition: drops a clue, often a "not", or the change the story makes.
- double-count: counts the child in the middle once from each end.
- number-from-text: answers with a number the statement says (second, 4).
- passed-takes-ahead: thinks passing a runner puts you ahead of the runner in front of them too.
- wrong-operation: takes one place from the other, 5 - 2, where the places from both ends are added and the shared one taken once.
- off-by-one: counts the thing at the front of the line as a place, or leaves the child asked out of the count, and lands one place off.
- answered-other-question: gives the place of another child the task names, not the one asked.

## Ways
- chain: writes the names as a chain "Ana > Mei > Raj" and reads the ends. The goal for three or four children.
- draw: draws the places as boxes 1, 2, 3, 4 and writes each name in once it is sure. Good for queues and "not" clues.
- act-it-out: lines up toys or fingers and moves them as the story says. Good for a pass or a child who leaves.
- try: tries each option against every clue. Good for "we cannot tell": two orders that both fit.

## How to explain
Put three toys on the table and say each clue aloud while you move them: "the
bear is taller than the cat, so the bear goes on this side." A new clue joins
the toy it shares with the line. For a queue, draw four boxes and write a name
only in a box it must go in; a "not" crosses a box out. For a race, act it out:
the turtle steps past the dog and stands where the dog stood. When two lines
both fit every clue, show both and say "the clues do not tell us".

## Pictures
- line, style row, draws a race or a queue as it is before the change asked
  about: things (person.girl, person.boy, person.child, animals) in their places,
  labels on them (names of at most three letters, or 1st, 2nd …); a question mark
  (ask) stands in a place the child fills, and an object such as food.ice-cream
  or thing.flag at the left end marks the front. The `order` solver reads such a
  row as the start order, front at the left: every thing and every label. A
  thing labelled with a name is that child, answered by the name; a thing with
  no label or a place label (1st, 2nd …) is answered as the thing, so it must be
  the only one of its kind in the row; a question mark is a place `fill` names
  who stands in. The thing at the front is in the first place unless the givens
  say `"marker": true`: then it only marks the front, stands in no place, and
  carries no label and no question mark.
- A place label must be the place it stands on, counted from the front after a
  marker: 1st on the first place, 2nd on the second. A question mark carries no
  name. The row holds only `things` and `labels`: no `gaps`, `lengths`, `total`,
  `jumps` or `unseen`, and no empty place, which the solver refuses. A
  `place-of` task draws no place labels: the alt says them,
  and the gate refuses an alt or a statement that holds a number key.
- line, style stairs, draws the order of heights in the solution: count steps,
  labels the names from the bottom up (at most three letters).
- Names are short and of many origins: Ana, Ali, Mei, Raj, Ola, Ben, Kim, Leo,
  Eva, Tom.
- `lanes` is not used: it draws a ladder or a sorting network, not race lanes,
  and following one is not this topic.
- A picture shows only what the clues give before the change asked about: the
  places of a race before the pass, a queue before someone leaves, the front of
  a queue and its places to fill. It never shows the answer's order, children
  drawn at different heights, or a whole line whose length is asked.
- Height and age clues are told in words: picture-kit draws every child at one
  size, so a picture cannot show who is taller. Races and queues are drawn as
  rows, so about three tasks in five have a picture.
- Read-off: the topic has no read-off question. The alt lists the row from the
  front, never the order after a change or a clue, so every question keeps its
  key step out of both the picture and the alt. A read-off question, where one
  comes, is at most a quarter of a topic's tasks.
- A task without a picture tells every clue; its solution picture draws the
  order the clues give (stairs for height, a row for a queue or a race).

## Questions
- `first` (order): who is at the front after the events — the tallest, the oldest, the one ahead; question members none; givens `children`, `clues`, `events` with no scene, or `marker`, `fill`, `clues`, `events` with a row; reads a `line` row (style row) as the start order — its things and labels —, or no scene, which is allowed; the answer is a name as `{text: "Ana"}` (a name of `children` or `fill`, or a thing's label) or a thing with no name as `{thing: "animal.duck"}`, so the options are text or thing options, with `{undecided: true}`, "It cannot be told".
- `last` (order): who is at the back after the events; question members, givens, scene and answer as for `first`.
- `at-place` (order): who stands at a place counted from the front after the events; question members none; givens as for `first` and `place`, a number from 1 to the length of the line after the events; scene and answer as for `first`.
- `place-of` (order): the place of a child counted from the front after the events; question members none; givens as for `first` and `child`, a name or a thing of the row, who must still be in the line; scene as for `first`; the answer is `{number: 3}`, so number options, the child reading 3, not "third".
- `line-length` (order): how many stand in a line where one child is `fromFront` from the front and `fromBack` from the back; question members none; givens `{"fromFront": 2, "fromBack": 4}` and nothing else; reads no scene and refuses one; the answer `{number}`, `fromFront + fromBack − 1`.
- A clue (`OrderClue`) is about the start order, before the events: `{"who": "Ana", "is": "ahead" | "behind" | "right-ahead" | "right-behind", "of": "Mei"}`, or `{"who": "Ali", "is": "at" | "not-at", "place": 2 | "last"}`. An order of heights or ages is an order too, its front the tallest or the oldest: "Ana is taller than Mei" is Ana `ahead` of Mei, "Raj is younger than Mei" Raj `behind` Mei.
- An event (`OrderEvent`) changes the line after the clues, in the order given: `{"who": "animal.turtle", "does": "passes", "whom": "animal.dog"}` takes the place of the one passed, who must be ahead, the others between moving back one; `{"who": "animal.hen", "does": "leaves"}`; `{"who": "Tom", "does": "joins"}` puts one new at the end.
- A who is a name, `"Ana"`, or a thing of the row, `"animal.hen"`, where that thing stands in the row once with no name. With no scene `children` names everyone in the order; with a row `children` is refused, `fill` names who stands in the question marks (exactly one for each, in an order the clues decide), and `marker: true` says the first thing only marks the front. `fill` and `marker` with no scene are refused.
- The solver tries every order of the children, or every way to fill the question marks, that keeps every clue and lets every pass happen, and proves what holds in all of them; when they answer differently, the key is `{undecided: true}`, and at least two of the answers that fit must stand among the options too. Clues that no order keeps prove nothing, so no option is right.

## Not allowed
- more than four children or animals in an order, more than six in a line counted from both ends, or more than four clues;
- clues that contradict each other, or an "It cannot be told" key when the clues decide;
- a statement that says "cannot tell" or "cannot be told": it would hold the key;
- a pass of a runner who is behind, or an event about one who has left or is not in the line;
- the same thing twice in a row with no name label on either: the solver refuses it as one child in the line twice;
- left and right of a child who faces the reader;
- a picture whose drawing gives the order asked (sizes, a finished line);
- a race or a queue that is unkind: pushing, falling, someone left out on purpose.
