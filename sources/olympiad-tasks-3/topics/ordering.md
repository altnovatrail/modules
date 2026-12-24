---
id: ordering
title: Order from clues
prerequisites: [attributes]
kinds: [line]
picture: 30
solver: order
questions: [first, last, at-place, place-of, between, between-places, line-length]
read_off: []
answer: both
limits: {in-order: 6, clues: 6, line-from-both-ends: 60, "asks:line-length": {most: 0, until: 2}, "asks:between-places": {most: 0, from: 3}}
---

## Idea
Children, animals or things stand in one order: a queue, a race, a row by height or by age. Each
clue speaks of two of them, or of one place, and none tells the order alone. The step of this grade
is to join the clues into one line through the name they share, whatever way round and in whatever
turn they are told. "Nia is before Sam", "Sam is after Leo", "Leo is before Nia" make Leo, Nia, Sam,
though the second clue adds nothing new. The olympiad steps are three. A name no clue speaks of
still has a place, the one that is left. A line may stay open in one spot and yet be sure in
another: when Igor and Jude can change places, nobody knows who is third, but the fifth is known.
And two children tell how long a line is: one 6th from the front and one 8th from the back, two
others between them, make 16, but only 10 when the two have passed one another. A change comes last,
after the line is made: one who passes another takes that one's place and no more. Where two orders
fit and the place asked differs, "It cannot be told" is the answer. One child counted from both ends
and the fewest swaps of cards were learnt in the grade before. Two things for each child belong to
who-has-what, clues that may be false to true-and-false, the count of all orders to enumeration,
posts and what lies between them to posts-and-gaps.

## The learner can
- write a clue as two names in a line, and turn "after", "younger" or "behind" round;
- join four to six clues through the names they share, in an order the statement does not give;
- use "first", "last", "right behind", "next to" and "not" to fix a place;
- find the place of a name no clue speaks of;
- count who stands between two in a line made from clues;
- count two children from different ends of a long line, see who of the two is ahead, and find how long the line is;
- change the finished line for one who passes, two who swap, one who leaves or joins;
- look for a second order that fits, and see whether the place asked is the same in both.

## Harder
- four in the order (difficulty 1) → five (2 and 3) → six (4 and 5)
- clues told front to back → told in a mixed turn → one that adds nothing, or a name no clue speaks of
- one kind of word → "older" and "younger" mixed → "right behind", "next to", "not next to", "not last"
- every place fixed → a change after the clues (from 3) → two changes in turn (4 and 5)
- who is first or last → who is at a place in the middle → how many stand between two (from 3)
- how many stand between two places of a long line, counted from different ends (2, once) → the length of the line from two children and those between them (3) → the same when the two have passed one another (4)
- the clues decide → a place that is open, "It cannot be told" (from 3) → an open line, but a sure place (5)
- a spread of the 21: at 1 chains of four, one with a picture; at 2 chains of five, a queue with question
  marks, one line counted from both ends; at 3 a change, an open place, a length from two children; at 4 six
  in line, how many between, two changes, a length where the two have passed; at 5 an open line with a sure place

## Examples
1. **Difficulty 1.** "Four friends come to a party one by one. Nia comes before Sam. Leo comes before Nia. Eva comes last. Who comes second?"
   No picture. Hidden scene: none, the solver reads the clues. Solution: `line`, style row, four children labelled Leo, Nia, Sam, Eva.
   Answer: Nia (Leo, Nia, Sam, then Eva).
   Options: Nia, Leo, Sam, Eva, It cannot be told.
   Trap: Leo (reversed-relation: reads the second clue as Leo after Nia, so Nia is first and Leo next); Sam (wrong-end: takes the second from the end); Eva (ignored-condition: leaves out that Eva is last); It cannot be told (one-clue-only: does not join the clues through Nia).
   Given: `{"ask": "at-place"}`, givens `{"children": ["Nia", "Sam", "Leo", "Eva"], "place": 2, "clues": [{"who": "Nia", "is": "ahead", "of": "Sam"}, {"who": "Leo", "is": "ahead", "of": "Nia"}, {"who": "Eva", "is": "at", "place": "last"}]}`; text options and `{"undecided": true}`.
2. **Difficulty 2.** "The flag is at the front of the queue. Ivo, Rae and Tom stand at the question marks. Ivo is right behind Ada. Rae is not next to Ada. Who is third in the queue?"
   Picture: `line`, style row, things a flag, a boy, "?", "?", a girl, "?", a girl; labels Max, Ada and Liv under the three children. Solution: the row filled, Max, Rae, Tom, Ada, Ivo, Liv.
   Answer: Tom (Ivo is fifth; Rae cannot be third, next to Ada, so Rae is second).
   Options: Tom, Rae, Ivo, Ada, It cannot be told.
   Trap: Rae (ignored-condition: drops the "not"); Ivo (reversed-relation: puts Ivo right in front of Ada); Ada (wrong-end: counts from the back); It cannot be told (one-clue-only: uses the clue about Ivo alone).
   Given: `{"ask": "at-place"}`, givens `{"marker": true, "fill": ["Ivo", "Rae", "Tom"], "place": 3, "clues": [{"who": "Ivo", "is": "right-behind", "of": "Ada"}, {"who": "Rae", "is": "not-next-to", "of": "Ada"}]}`; text options and `{"undecided": true}`.
3. **Difficulty 3.** "Una, Bea, Kit, Dan and Raj run a race. Una is first. Bea is right in front of Kit. Dan is ahead of Bea. Kit is not last. Now Raj passes Bea. Who is fourth now?"
   No picture. Hidden scene: none. Solution: two rows, before the pass Una, Dan, Bea, Kit, Raj, and after it Una, Dan, Raj, Bea, Kit.
   Answer: Bea (Raj is left for the last place; he takes Bea's third place, and Bea is fourth).
   Options: Bea, Kit, Raj, Dan, It cannot be told.
   Trap: Kit (ignored-condition: the fourth before the pass); Raj (off-by-one: moves Raj up one place only); Dan (wrong-end: the fourth from the back); It cannot be told (one-clue-only: sees that no clue tells the place of Raj, and does not join the others).
   Given: `{"ask": "at-place"}`, givens `{"children": ["Una", "Bea", "Kit", "Dan", "Raj"], "place": 4, "clues": [{"who": "Una", "is": "at", "place": 1}, {"who": "Bea", "is": "right-ahead", "of": "Kit"}, {"who": "Dan", "is": "ahead", "of": "Bea"}, {"who": "Kit", "is": "not-at", "place": "last"}], "events": [{"who": "Raj", "does": "passes", "whom": "Bea"}]}`; text options and `{"undecided": true}`.
4. **Difficulty 4.** "Omar, Ines, Paul, Lila, Hugo and Nora queue for ice cream. Omar is first. Ines is right behind Paul. Lila is behind Ines, but not last. Hugo is ahead of Paul. How many friends stand between Hugo and Nora?"
   No picture. Hidden scene: `line`, style row, six question marks and no labels, for the six to fill. Solution: the row with the names Omar, Hugo, Paul, Ines, Lila, Nora.
   Answer: 3 (Hugo, Paul, Ines, Lila stand in this turn, only Nora can be last: Paul, Ines and Lila are between).
   Options: 1, 2, 3, 4, 5.
   Trap: 1 (reversed-relation: puts Hugo behind Paul and Ines); 2 (ignored-condition: lets Lila stand last, with Nora before her); 4 (off-by-one: counts Nora too, 6 − 2); 5 (off-by-one: counts Hugo and Nora too).
   Given: `{"ask": "between", "of": ["Hugo", "Nora"], "count": true}`, givens `{"fill": ["Omar", "Ines", "Paul", "Lila", "Hugo", "Nora"], "clues": [{"who": "Omar", "is": "at", "place": 1}, {"who": "Ines", "is": "right-behind", "of": "Paul"}, {"who": "Lila", "is": "behind", "of": "Ines"}, {"who": "Lila", "is": "not-at", "place": "last"}, {"who": "Hugo", "is": "ahead", "of": "Paul"}]}`; number options.
5. **Difficulty 5.** "Six cousins are all of different ages. Vera is older than Igor and older than Jude. Mona is younger than Igor. Jude is older than Mona. Tess is younger than Mona. Ravi is older than Vera. Who is the second youngest?"
   No picture. Hidden scene: none, the oldest is the front. Solution: a row Ravi, Vera, Igor, Jude, Mona, Tess, and one with Igor and Jude changed over.
   Answer: Mona (Igor and Jude can change places, but Mona is younger than both, and only Tess is younger than Mona).
   Options: Mona, Vera, Tess, Jude, It cannot be told.
   Trap: Vera (wrong-end: the second oldest); Tess (off-by-one: the youngest); Jude (ignored-condition: leaves out that Jude is older than Mona); It cannot be told (stopped-early: sees two orders, and does not look at the place asked).
   Given: `{"ask": "at-place"}`, givens `{"children": ["Vera", "Igor", "Jude", "Mona", "Tess", "Ravi"], "place": 5, "clues": [{"who": "Vera", "is": "ahead", "of": "Igor"}, {"who": "Vera", "is": "ahead", "of": "Jude"}, {"who": "Mona", "is": "behind", "of": "Igor"}, {"who": "Jude", "is": "ahead", "of": "Mona"}, {"who": "Tess", "is": "behind", "of": "Mona"}, {"who": "Ravi", "is": "ahead", "of": "Vera"}]}`; text options and `{"undecided": true}`.

## Mistakes
- one-clue-only: answers from one clue, or from two that share no name, and does not join them all.
- reversed-relation: reads "after" as "before", "younger" as "older", "right behind" as "right in front".
- wrong-end: counts the place from the back, or from the youngest, when the front or the oldest is asked.
- guessed-undecided: names one of two who fit the place, where the clues leave it open.
- passed-takes-ahead: puts a runner who passes one other ahead of the next one too.
- off-by-one: counts one of the two among those between, or moves a runner one place too few.
- ignored-condition: drops a "not", a "last", one clue of the list, or the change at the end.
- stopped-early: stops when the line stays open somewhere, and does not look at the place asked.

## Ways
- chain: writes each clue as two names in a line and joins the lines at the name they share. The goal for every clue of before and after.
- draw: draws as many boxes as there are names, writes in the sure ones, and puts the rest where they still fit. Good for "first", "not last" and long lines.
- try: tries a name in a place against every clue, and looks for a second order that fits. The goal for "It cannot be told".
- act-it-out: moves cards with the names, and moves them again for a change. Good for passing, swapping and leaving.

## How to explain
Write each name on a slip of paper. Read one clue and lay the two slips in a row, the one in front on
the left. Look for the next clue that shares a name with your row, not simply the next one in the
text. Read "after" and "younger" slowly: say the clue the other way round and check that it means the
same. When a slip has no clue, see which place is left. Then ask: can two slips change places and
keep every clue true? If they can, look at the place in the question. It may be the same in both rows.
Make the change of the story last of all.

## Pictures
- `line`, style row, is the one kind: a queue, a race or a shelf before any change, the front on the left. An object at the left end, such as a flag or an ice cream, marks the front and stands in no place, `marker: true`.
- A picture shows some of the line and leaves question marks for the rest: one to three known children or animals with their names, two to four places to fill. Six places at most beside the marker. Names have at most five letters under a picture.
- Out of the picture: the finished row, the changed row, places numbered where the place is asked, children drawn by size, a long line told in numbers.
- Two of three tasks show nothing, for writing the line is the skill. The solver then reads the clues alone, or a hidden row of question marks for `between`.
- The solution draws the row the clues make, a second row for a change or for the other order that fits.
- Nothing is read off: the words of a picture name the children in sight and the question marks.

## Questions
The answer is proved only when it holds in every order that keeps the clues; where two orders answer
differently, the key is `{"undecided": true}`, "It cannot be told", and two of the answers that fit
stand among the options.
- `first`, `last` (order): who is at the front or at the back after the changes; givens `children`, `clues`, `events`, or with a row `marker`, `fill`, `clues`, `events`; answers {text}, a name, or {thing} for an animal with no name.
- `at-place` (order): who stands at givens `place` from the front, or from the back with member `from: "right"`, which needs a scene; the other givens as for `first`; answers {text} or {thing}.
- `place-of` (order): the place of givens `child` from the front; the other givens as for `first`; answers {number}.
- `between` (order): with members `of`, two names, and `count: true`, how many stand between them; needs a scene, a row whose question marks the givens `fill` name, shown or hidden; answers {number}. Refused with no scene.
- `between-places` (order): how many stand between two places of a line; givens `{"length": 40, "places": [{"fromFront": 23}, {"fromBack": 21}]}`; reads no scene; answers {number}, here 2, places 20 and 23 from the front.
- `line-length` (order): how many stand in a line; givens `fromFront` and `fromBack`, each from 1 to 50; reads no scene; answers {number}. With these two alone they are the places of one child, which the grade before asks; here they are always two children, with the two members below.
- lacks member `between` (order, the givens of `line-length`): two children, one `fromFront` from the front, another `fromBack` from the back, with `between`, 0 to 20, others between them, and `ahead`, "fromFront" or "fromBack", which of the two stands nearer the front. `{"fromFront": 6, "fromBack": 8, "between": 2, "ahead": "fromFront"}` gives 16, 6 + 2 + 8; the same with `"ahead": "fromBack"` gives 10, 6 + 8 − 2 − 2. Answers {number}. Refused: one of the two members without the other; with "fromBack", a place the line does not have, where `between` + 2 is more than `fromFront` or `fromBack`.
- lacks clue `apart` (order): `{"who": "Ada", "is": "apart", "of": "Ben", "between": 2}`, exactly so many stand between the two in the start order, on either side; `between` from 1 to 4 and at most the row less two; it works beside every other clue and in every question that takes clues. Ada, Ben, Cleo, Dov and Ema with Cleo first, two between Ada and Ben, Dov right behind Ema and Ada ahead of Ben: Cleo, Ada, Ema, Dov, Ben, so Ema is third.
- Clues are `{"who", "is", "of"}` with `ahead`, `behind`, `right-ahead`, `right-behind`, `next-to`, `not-next-to`, or `{"who", "is", "place"}` with `at`, `not-at`, a number or "last". Events, after the clues, are `passes`, `swaps`, `leaves`, `joins`; one who passes must be behind the other in every order that fits.

## Not allowed
- more than six in an order, more than six clues or two changes, a line of more than 60 told in numbers;
- one place turned from front to back with nothing more, a length from one child counted from both ends, or the fewest swaps, which the grade before asks;
- a length of a line below difficulty 3; `between-places` above 2; "It cannot be told" as the key below 3, or in more than four of the 21;
- clues that contradict one another, or a clue that alone gives the answer;
- "between" where the reader cannot tell that the two themselves are left out;
- a key left open though the clues decide, or the words "cannot be told" in a statement;
- left and right of children who face the reader; two ages, heights or times that are the same;
- a second thing for each child, a clue that may be false, posts, lamps or metres;
- children compared unkindly, pushed, or sent to the end of a queue.
