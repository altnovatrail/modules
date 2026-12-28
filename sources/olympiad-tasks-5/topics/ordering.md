---
id: ordering
title: Tables of clues
prerequisites: [attributes]
kinds: [puzzlegrid, line, round]
picture: 40
solver: [order, puzzlegrid, round]
questions: [at-place, place-of, last, between, whose, what-of, who-at]
read_off: []
answer: both
limits: {in-order: 5, clues: 8, "asks:place-of": {most: 0, from: 4}, "asks:between": {most: 0, from: 4}}
---

## Idea
Clues say who came before whom, who has which hat, who sits beside whom, and at some point no clue gives the next step alone. The step of this grade is to
suppose. Take one case, follow it to the end, and see: either every clue is kept, or two things cannot both be, and then the other case is true. "Juno climbs right behind Kofi. If Ines climbs before Juno, then
Kofi is last." Suppose Ines is before Juno. Then Kofi is last, and nobody can be right behind him; but Juno is. So Juno is before Ines, and that is a fact as good as a clue. A clue with "if" speaks only when its first part holds;
when that part fails, the clue says nothing. The second step is to choose WHAT to suppose: the place, the thing or the friend with just two cases left, "Ben's hat is blue or white", the guitar in the second place or in the third. The third is to stop in time.
Two orders may keep every clue and still end with the same child; then the answer is sure though the order is not. Four things hang together at most, a child, an instrument, a hat and a place.
Grade 4 joined lists and seated rings where one path always led on; here a branch has to be tried and struck out. How many have a sign is attributes'; how many
orders there are is enumeration's. All clues are true: a sentence that may be false is true-and-false's.

## The learner can
- write an order of five from "right behind", "somewhere before", "between" and "not first";
- keep two who stand together as one block and see in how many places it fits;
- find the clue, the place or the thing that leaves just two cases;
- suppose one case, note each thing that follows, and strike the case out when two things cannot both be;
- use "if … then …": what follows when the first part holds, and that nothing follows when it fails;
- turn "if" round: the second part is false, so the first is false too;
- join a table of children and things with a table of places, and carry a cross from one to the other;
- see whether all the orders left agree on what is asked, or say "It cannot be told".

## Harder
- a row of five, "right behind" and "not first" (1) → "somewhere before", one stands between (2) → an "if", its first part leads to a contradiction (3) → an "if" whose second part cannot be, two cases more to try (4)
- a table of four children and one list, two "one of two" clues (1) → two lists, one of them places (2) → the same with an "if" or a "not" that decides (3) → three lists, one supposition (4) → two, one inside the other (5)
- a ring of five from two cases, "next to" either way (2) → six, "not opposite" strikes one out (3, 4) → six, and the way round stays open while the answer is sure (4)
- who (1 to 5) → which thing, which place (2 to 4) → the number of the place, or how many stand between (2, 3)
- every way agrees (1 to 5) → "It cannot be told" (3, 4; two tasks of 26)

Of 26 tasks 10 are rows of five, 11 are tables — 2 of one list, 5 of two, 4 of three — and 5 are rings. Six have an "if". No two tables have the same lists and the same question. Rows: a climb, a
parade, a queue for a slide, books on a shelf, floors of a house, boats at a pier, birds on a wire. Lists: hats, lamps, instruments, tents, fruit, kites, days, boots, pets. Rings: a camp fire, a table, a dance, a pond.

## Examples
1. **Difficulty 1.** "Five children walk behind a flag. Ivo, Kemi, Lin and Omar walk at the question marks. Lin walks right behind Omar. Kemi walks somewhere in front of Omar. Kemi is not first. Who is second?"
   Picture: line — style row: thing.flag, "?", "?", "?", "?", a girl labelled Tess. The solution's picture: Ivo, Kemi, Omar, Lin, Tess.
   Answer: Kemi (Omar and Lin are a block of two behind Kemi, so Kemi is first or second; not first). Options: Ivo, Kemi, Lin, Omar, Tess.
   Trap: Ivo (ignored-condition: drops "not first", puts Kemi in front and Ivo behind her); Lin (wrong-end: counts the second from the back); Omar (one-clue-only: puts Omar right behind Kemi in front and
   forgets Ivo); Tess (answered-other-question: names the one whose place is seen).
   Given: `{"ask": "at-place"}`, givens `{"marker": true, "fill": ["Ivo", "Kemi", "Lin", "Omar"], "place": 2, "clues": [{"who": "Lin", "is": "right-behind", "of": "Omar"}, {"who": "Kemi", "is": "ahead", "of": "Omar"}, {"who": "Kemi", "is": "not-at", "place": 1}]}`; text options.
2. **Difficulty 2.** "Four friends camp in four tents in a row, counted from the left. Their lamps have four colours. Sami's lamp is blue or red. Lea's lamp is blue or red too. Noor's lamp is not white. The white lamp is just to the left of the green one. Lea has the first tent. The red lamp is in the fourth tent. Who has the third tent?"
   Picture: puzzlegrid, rule match, `stacked: true` — names Lea, Noor, Otto, Sami; items first, second, third, fourth; second blue, green, red, white; every place empty. The solution's picture: both tables ticked and crossed.
   Answer: Noor (Sami and Lea share blue and red, so Noor's lamp is green and Otto's white; Lea is not in the fourth tent, so hers is blue and Sami is in the fourth with red; white and green fill the
   second and third). Options: Lea, Noor, Otto, Sami, It cannot be told.
   Trap: Otto (reversed-relation: puts the white lamp to the right of the green one); Sami (tables-not-joined: does not carry the red lamp of the fourth tent to him); Lea (answered-other-question: names the one in the first tent); It cannot be told (one-clue-only: sees
   that no clue tells Noor's tent).
   Given: `{"ask": "whose", "of": "third"}`, givens `{"clues": [{"who": "Sami", "one-of": ["blue", "red"]}, {"who": "Lea", "one-of": ["blue", "red"]}, {"who": "Noor", "not": "white"}, {"who": "white", "is": "right-before", "of": "green", "by": 1}, {"who": "Lea", "has": "first"}, {"who": "red", "has": "fourth"}]}`; text options and `{"undecided": true}`.
3. **Difficulty 3.** "Ines, Juno, Kofi, Lena and Milo climb a hill, one behind another. Juno climbs right behind Kofi. Lena climbs right in front of Milo. Milo is not last. If Ines is in front of Juno, then Kofi is last. Who is last?"
   No picture. Hidden scene: line, style row, five question marks. The solution's picture: Kofi, Juno, Lena, Milo, Ines, one of the two orders.
   Answer: Ines (suppose Ines is in front of Juno: Kofi would be last, but Juno is right behind him; so Juno is in front of Ines, and Kofi too; Lena is in front of Milo, and Milo is not last). Options: Ines, Juno, Kofi, Milo, It cannot be told.
   Trap: Kofi (ignored-condition: takes "Kofi is last" for a clue and drops the "if"); Juno (one-clue-only: puts Kofi and Juno at the end, the "if" unread); Milo (half-checked: keeps the
   others and forgets "Milo is not last"); It cannot be told (guessed-undecided: sees two orders and does not see that both end alike).
   Given: `{"ask": "last"}`, givens `{"fill": ["Ines", "Juno", "Kofi", "Lena", "Milo"], "clues": [{"who": "Juno", "is": "right-behind", "of": "Kofi"}, {"who": "Lena", "is": "right-ahead", "of": "Milo"}, {"who": "Milo", "is": "not-at", "place": "last"}, {"if": {"who": "Ines", "is": "ahead", "of": "Juno"}, "then": {"who": "Kofi", "is": "at", "place": "last"}}]}`;
   text options and `{"undecided": true}`.
4. **Difficulty 4.** "Kim, Lou, Max, Nia, Ola and Pia sit round a camp fire on six logs, one on each. Max sits next to Nia. Max sits next to Lou too. Pia sits next to Lou. Ola does not sit opposite Max. Who sits opposite Kim?"
   No picture. Hidden scene: round — look table, 6 places: a girl labelled Kim at the top, "?" opposite her, the others not listed. The solution's picture: Kim, Ola, Nia, Max, Lou, Pia, clockwise.
   Answer: Max (Nia, Max, Lou and Pia are a chain of four, so Kim and Ola sit side by side; suppose Kim sits next to Pia: Max is opposite Kim; suppose she sits next to Nia: Max is opposite Ola, which cannot be).
   Options: Lou, Max, Ola, Pia, It cannot be told.
   Trap: Lou (ignored-condition: seats Kim next to Nia and drops the "not opposite"); Ola (answered-other-question: names the friend beside Kim); Pia (one-clue-only: goes by her one clue and thinks her far from Kim); It cannot be told
   (guessed-undecided: sees that the ring can go either way round, not that Max is opposite in both).
   Given: `{"ask": "who-at"}`, givens `{"fill": ["Lou", "Max", "Nia", "Ola", "Pia"], "clues": [{"who": "Nia", "is": "next-to", "of": "Max"}, {"who": "Lou", "is": "next-to", "of": "Max"}, {"who": "Pia", "is": "next-to", "of": "Lou"}, {"who": "Ola", "is": "not-opposite", "of": "Max"}]}`; text options and `{"undecided": true}`.
5. **Difficulty 5.** "Ada, Ben, Cleo and Dan play one after another. They play the drum, the flute, the guitar and the violin. Their hats are blue, green, red and white. Ada is last. Ben's hat is blue or white. The child in the blue hat plays just before or just after Ben. The guitar comes just before the flute. Cleo plays somewhere before the guitar. The green hat comes just before or just after the flute. The red hat comes just before or just after the violin. Who wears the red hat?"
   No picture. Hidden scene: puzzlegrid, rule match — names Ada, Ben, Cleo, Dan; items drum, flute, guitar, violin; second blue, green, red, white; third first, second, third, fourth; every place empty. The solution's picture: the three tables ticked and crossed.
   Answer: Dan (Ben is beside the blue hat, so his is white. Suppose the guitar is third: Ada has the flute, the green hat is third, so Ben and the blue hat are first and second; red is Ada's, but the violin is not beside her. So the guitar is second, the flute third, Cleo first. Suppose the violin is
   Cleo's: the second hat is red, so Ben is third, green is Ada's and blue is Cleo's, not beside Ben. So the violin is Ada's, and the third hat is red; Ben is second). Options: Ada, Ben, Cleo, Dan, It cannot be told.
   Trap: Ada (half-checked: puts the guitar third and never tries the violin); Cleo (one-clue-only: takes the child who may have the violin, not the one beside it); Ben (ignored-condition: finds the red hat third and forgets that Ben's is blue or white);
   It cannot be told (tables-not-joined: finds the four places and does not carry them to the hats).
   Given: `{"ask": "whose", "of": "red"}`, givens `{"clues": [{"who": "Ada", "has": "fourth"}, {"who": "Ben", "one-of": ["blue", "white"]}, {"who": "blue", "is": "next-to", "of": "Ben", "by": 3}, {"who": "guitar", "is": "right-before", "of": "flute", "by": 3}, {"who": "Cleo", "is": "before", "of": "guitar", "by": 3}, {"who": "green", "is": "next-to", "of": "flute", "by": 3}, {"who": "red", "is": "next-to", "of": "violin", "by": 3}]}`;
   text options and `{"undecided": true}`.

## Mistakes
- one-clue-only: answers from one clue, or stops because no clue names the one asked.
- ignored-condition: drops a "not" or a "one of two", or takes the second part of an "if" for a clue.
- half-checked: keeps the clues used so far and never tries the last one against the finished order.
- tables-not-joined: solves the things and the places apart, and does not carry a tick or a cross across.
- reversed-relation: takes before for after, left for right, or reads "if" from its end to its start.
- wrong-end: counts the place from the back of the row.
- guessed-undecided: names one of two that still fit, or calls it open where both ways give the same.
- answered-other-question: gives the one a clue names, a neighbour, or another place.

## Ways
- suppose-and-check: takes the clue or the place with two cases, supposes one, follows it to the end, and crosses it out when two things cannot both be. The goal of the topic.
- make-a-table: draws a table for each list with the same names, ticks what is told, crosses the rest of the row and column. The goal for two lists and more.
- chain: writes "right behind" and "next to" as a block and slides it along the row or round the ring. The goal for rows of five.
- start-where-one-fits: looks for the child, the thing or the place with the fewest cases left, and starts there.
- list-in-order: writes every order still left, one under another, and strikes out by each clue. Good for the last few.

## How to explain
First use the clues that are sure. Make blocks of those who stand together, and put ticks and crosses in your tables. Are you stuck? Look for a place with only two cases left. Pick one and say: suppose it is so.
Write what follows in pencil, step by step. If two things cannot both be, your case was wrong, so the other one is true. You have won a new clue. Take care with "if". It tells you something only when its first part is
true. At the end read every clue again, one by one, against your order.

## Pictures
- line, style row: a thing that marks the front, `marker: true`, and five places, one or two of them known, a name of at most five letters under each. Four tasks show it. Six things in a row is the most on a phone.
- round: look table, 5 or 6 places, one friend with a `label` of at most six letters at the top, one place `{"ask": true}`, the others `{"empty": true}`. Three tasks show it.
- puzzlegrid, rule match: the empty tables, the names at the left. Three or four tasks of difficulty 1 to 3 show them with one list or two; the statement then need not list the things. A name has at most 8 letters, a word of a list at most 8 small letters,
  and no word stands in two lists. On a phone three tables stand under one another by themselves; two come out side by side as small print, so stack those shown.
- So 10 or 11 tasks of 26 have a picture. The hidden scene of the others is the row of question marks, with a marker or a name of its own (G8), the ring with one friend, or the empty tables.
- The picture never shows a tick, a cross, a tried case, or a finished row or ring. The solution's picture is the finished tables, row or ring; of two orders that fit it shows one, and the steps say so. Nothing is read off.

## Questions
An answer is proved where every way that keeps the clues gives it; else the key is `{"undecided": true}`, and two answers that fit stand among the options.
- `at-place` (order): who stands at givens `place` from the front; `last` (order): who is at the back; {text}. `place-of` (order): the place of givens `child`, {number}. `between` (order), members `of`, two names, and `count: true`: how many stand
  between them, {number}. Givens `marker`, `fill`, the names at the question marks, and `clues`, at most 8, each `{"who", "is", "of"}` with ahead, behind, right-ahead, right-behind, next-to, not-next-to, or `apart` with `between`, or `{"who", "is": "at" | "not-at", "place"}`, `place` a number or "last".
  "Not first" is `not-at` 1. An empty place is refused.
- The clue `if` (order): one of `clues`, `{"if": <clue>, "then": <clue>}`, each part any clue of this list but another `if`. An order keeps it unless the first part holds and the second does not. It is one of the 8. Refused: an `if` in a part, the
  same clue in both, also said the other way round, Ana ahead of Ben and Ben behind Ana. The third example keeps two orders: `last` gives {text} "Ines", `first` cannot be told.
- `whose` (puzzlegrid): which child has the thing `of`, of any list; {text}. `what-of` (puzzlegrid): what the child or the thing `of` has of the list `list`, 1 `items`, 2 `second`, 3 `third`, left out with two lists where `of` is a thing; {thing}, or {text} for a word. Givens `clues`, at most 4 with one list, 6 with two, 8 with
  three or with five names: `{"who", "has" | "not" | "one-of"}`, `who` a name or a thing of another list, and `{"who", "is": "before" | "right-before" | "next-to", "of", "by"}`, `by` the list whose things are places, first to last. `next-to` is "just before or just after". Refused: a tick or a cross in the scene, a word in two lists.
- The clue `if` (puzzlegrid): the same form in the `clues` of a table, each part a clue of having or of places. Ana, Ben and Cem have a cat, a dog, a fish; if Ana has the cat, Ben has the dog; Ben has not the dog;
  Ana has the cat or the dog; Cem has not the cat: `whose` of the cat gives {text} "Ben".
- The names of a table (puzzlegrid): 2 to 5 with `items` alone, 3 to 5 with `second`, 3 or 4 with `third`; each list has as many things as there are names. Ana, Ben, Cem, Dot, Eli; first to fifth; blue, green, red, white, yellow; Ana just before Ben, Ben just
  before the red one, Eli just before Dot, Cem fifth, Eli blue, Ana green, white `before` yellow: `whose` of "red" gives {text} "Cem".
- `"stacked": true` (puzzlegrid) draws the table of `second` below the first, the names again at its left, its places as large as in one table. Refused: with no `second`, or with `third`.
- `who-at` (round): who sits at the "?" of a ring; givens `fill` and `clues`, at most 8, with next-to, not-next-to, opposite, not-opposite, clockwise-of, anticlockwise-of; {text}. One friend at least has a label. Refused: more than one "?". With five seats nobody sits opposite.
- The solver does not see that a case is supposed: the writer first solves the task with ticks and blocks alone, and keeps it above difficulty 2 only if that does not end.

## Not allowed
- more than five in a row, four children in tables of three lists, six at a table, eight clues; an order where the clues give the places one after another, above difficulty 2;
- an "if" below difficulty 3, two of them in one task, or one that children may read as "just when" with another answer: solve it both ways, and the key must be the same;
- `place-of` and `between` above difficulty 3; "It cannot be told" as the key below 3;
- a clue no step needs, a clue that alone gives the answer, or clues that contradict one another;
- a supposition inside a supposition below difficulty 5;
- "left" and "right" of friends who face the reader or sit at a round table: say "clockwise";
- a sentence that may be false, or a child who lies: true-and-false's; how many orders there are: enumeration's; "surely" of things not seen: sure-to-get's;
- an order by looks, marks or strength; nobody is pushed or left without a thing.
