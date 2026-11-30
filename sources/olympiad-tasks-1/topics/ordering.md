---
id: ordering
title: Who is first, who is taller
prerequisites: [balance]
kinds: [line]
picture: 60
solver: order
questions: [first, last, at-place, place-of, line-length]
read_off: []
answer: both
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
   Answer: the duck. Options: hen, duck, cat, dog, We cannot tell (option words).
   Trap: hen (ignored-condition: answers from the line before the hen went away);
   dog (reversed-relation: reads the line from the back).
   Solution picture: the row again without the hen.
2. Difficulty 2. "The picture shows a race. Then the turtle passes the dog. In
   which place is the turtle now?"
   Picture: line, style row, things rabbit, fox, dog, turtle, labels 1st, 2nd,
   3rd, 4th. The solver reads the row as the start order.
   Answer: third. Options: first, second, third, fourth, We cannot tell.
   Trap: second (passed-takes-ahead: puts the turtle ahead of the fox too); fourth
   (ignored-condition: the place before the pass).
3. Difficulty 3. "Children stand in a line for the slide. Raj is second from the
   front. He is fourth from the back. How many children are in the line?"
   No picture: the solver reads no scene. Solution picture: line, style row, a
   flag at the front and five children, Raj the second.
   Answer: 5 (one in front of Raj, Raj, three behind). Options: 2, 4, 5, 6, 7.
   Trap: 6 (double-count: 2 + 4 counts Raj twice); 4 (number-from-text: the
   number the statement says).
4. Difficulty 4. "Ana is taller than Mei. Ali is taller than Mei. Mei is taller
   than Raj. Who is the tallest?"
   No picture: the solver reads no scene. Solution picture: two stairs of 4
   steps, from the bottom up Raj, Mei, Ana, Ali and Raj, Mei, Ali, Ana: both fit.
   Answer: We cannot tell (Ana or Ali). Options: Ana, Ali, Mei, Raj, We cannot tell.
   Trap: Ali (guessed-undecided: picks one of the two who fit); Mei
   (one-clue-only: uses the last clue alone).
5. Difficulty 5. "Ali, Mei and Raj stand behind Ola. Raj stands right behind
   Mei. Ali is not last. Who is last?"
   Picture: line, style row, things an ice cream cone (the front), a girl
   labelled Ola, and three question marks. The solver reads Ola's place and the
   three empty places from the row.
   Answer: Raj (Ola, Ali, Mei, Raj; with Mei second Ali would be last).
   Options: Ola, Ali, Mei, Raj, We cannot tell.
   Trap: Ali (ignored-condition: drops the "not"); Mei (reversed-relation: puts
   Mei behind Raj).
   Solution picture: the row with Ola, Ali, Mei and Raj in their places.

## Mistakes
- reversed-relation: reads taller as shorter, behind as in front, the front as the back.
- one-clue-only: answers from one clue and does not join it to the others.
- guessed-undecided: picks one of the children who fit when the clues do not decide.
- ignored-condition: drops a clue, often a "not", or the change the story makes.
- double-count: counts the child in the middle once from each end.
- number-from-text: answers with a number the statement says (second, 4).
- passed-takes-ahead: thinks passing a runner puts you ahead of the runner in front of them too.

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
  row as the start order, its labelled things as placed and its question marks
  as the places to fill.
- line, style stairs, draws the order of heights in the solution: count steps,
  labels the names from the bottom up (at most three letters).
- Names are short and of many origins: Ana, Ali, Mei, Raj, Ola, Ben, Kim, Leo,
  Eva, Tom.
- `lanes` is not used: it draws a ladder or a sorting network, not race lanes,
  and following one is not this topic.
- A picture shows only what the clues give before the change asked about: the
  places of a race before the pass, a queue before someone leaves, the front of
  a queue and its empty places. It never shows the answer's order, children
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
- `first` (order): who is at the front of the order the statement names, the tallest, the oldest or the one ahead, or "we cannot tell"; givens the clues and the events; reads a `line` row as the start order where one is drawn, no scene otherwise.
- `last` (order): who is at the back of that order, or "we cannot tell"; givens and scene as for `first`.
- `at-place` (order): who stands at a place counted from the front, or "we cannot tell"; givens the place, the clues and the events; reads a `line` row as for `first`.
- `place-of` (order): the place, counted from the front, of a named child after the events; givens the child, the clues and the events (one passes another, one leaves, one joins the end); reads a `line` row as the start order.
- `line-length` (order): how many stand in the line, from places counted from the front and from the back; givens those places; reads no scene.
- The solver tries every order of the children that fits the clues, and of the line's length where the statement leaves it open, and answers only what holds in every order that fits; otherwise it answers "we cannot tell".

## Not allowed
- more than four children or animals in an order, more than six in a line counted from both ends, or more than four clues;
- clues that contradict each other, or a "we cannot tell" answer when the clues decide;
- left and right of a child who faces the reader;
- a picture whose drawing gives the order asked (sizes, a finished line);
- a race or a queue that is unkind: pushing, falling, someone left out on purpose.
