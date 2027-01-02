---
id: who-knows-what
title: Who knows what
prerequisites: [true-and-false]
types: [i-do-not-know, if-then, a-question-you-know, every-label-lies, all-but-me]
kinds: [line, grid]
picture: 45
solver: [knows, rules, enumerate, order, labels, signs]
questions: [who-has, cards-left, must-turn, what-follows, broken, same-rule, by-answers, only-number, at-place, where-to-look, fewest-looks, told-crowd]
read_off: []
answer: both
told:
  - {says: '\b(?:cross out|crosses out|crossed out)\b', until: 1}
---

## Idea
What people say is a clue, and one has to hear just what it tells: what the speaker saw, what he could not know, and what he never promised. Knights and liars come from true-and-false; here the question is not who lies, but what follows from the words.

`i-do-not-know`: "I do not know" is a fact. Write down all the cases, and cross out those in which the speaker would have known. Two children each hold one of the cards 1 to 5, and the first does not know whose is larger: so hers is neither 1 nor 5. The other has heard it too, and goes on from there. In `catch-the-hidden`, of weighings, a test crosses out places; here it is somebody's words.

`if-then`: "if the first, then the second" is broken by one thing alone: the first without the second. It does not say that the second never comes without the first, and it says nothing where the first is missing. From "not the second" follows "not the first". If every red box holds a bell, then a box with no bell is not red, but a box with a bell may be blue. In true-and-false one judges the speaker, here
the rule itself.

`a-question-you-know`: among the questions is one whose answer is known beforehand. It tells nothing about the hidden number, and all about the speaker: if the answer is wrong, he lies, and every other answer is turned round. "Is your number more than 10?" — "yes", of a number from 1 to 8. In `both-cases-agree`, of true-and-false, nobody finds out who lies, and it does not matter.

`every-label-lies`: all the labels are wrong at once, and that is the strongest clue. Look where the label promises a mixture: there is none in there, so a single marble tells all about that box. Then the next label is wrong too, and so on. In `a-question-you-know` one tests a person by a question; here one chooses where to look.

`all-but-me`: each speaks of the others and leaves himself out. So a knight and a liar say the same sentence about different numbers: a knight sees one knight fewer, a liar one liar fewer. Write down both, one as true and one as false; together they squeeze the number. Of 10 people each says "more of the others are liars than knights": a knight's words give at least 5 liars, a liar's at most 5. In `count-yourself-out`, of
name-the-unknown, nobody lies, and one equality is enough; in `where-the-lies-end` the sentences differ.

## The learner can
- write down all the cases, and cross out those in which the speaker would have known;
- use a second "I do not know" on the cases that the first has left;
- say what breaks a rule with "if", and which cards can show it;
- turn "if the first, then the second" into "no second, so no first", and never read it backwards;
- find the question whose answer was known before, or two answers that cannot both be true;
- turn all the answers round once the speaker is known to lie;
- choose the box whose label tells most, when all labels are wrong;
- write what a knight and what a liar sees, and squeeze the number between the two.

## Harder
- `i-do-not-know`: cards 1 to 5, one speaks: how many numbers can she have (1) → both in turn do not know, which number has the second: 3; two numbers side by side from 1 to 12, one child does not know the other's, and then the other knows: how many numbers can he have: 4 (2) → cards 1 to 7, three times "I do not know": the first has 4; one of nine coloured shapes on a board, one child is told the colour, the other the form, "I do not know, and I am sure that you do not
  either" — "then I know" (3) → two numbers from 1 to 9, one child knows the product, the other the sum: no, no, and now yes: 1 and 4 (4)
- `if-then`: a promise, "if it rains, I bring a hat", and four kinds of days: on how many was it broken (1) → which cards to turn; which sentence says the same as the rule (2) → forty tickets, counted by what they show, how many must be turned (3) → four rules for five lamps, one lamp is off: which other is sure to be off; two rules about one kind of card, which cards to turn (4)
- `a-question-you-know`: the known question comes first (1) → a robot with a red and a green lamp, nobody knows which one means yes (2) → the known question is hidden among the others, "is twice your number even?"; two answers that cannot both be true: 1 to 20, more than 12 "yes", less than 10 "yes", shared by 5 "no": 10 (3) → which of five questions shows whether he lies, where "are you a liar?" does not (4) →
  three children answer, one of them lies, the known question went to one only (5)
- `every-label-lies`: three boxes, the marble is told, what is in another (1) → from which box to take a marble, the labels drawn (2) → four children in each other's coats, none in her own, and two clues; five cupboards with wrong labels, how many must be opened to know all: 3 (3) → four boxes and two marbles (4) → the same four, how many marbles must be taken out at least, whatever comes: 3 (5)
- `all-but-me`: 40 people, "just 12 of the others are liars", both kinds are there: 28 knights; 18 people, "just 6 of the others are knights", both kinds: 7 knights (2) → 61 people, "more of the others are liars than knights": 31 liars; 30 people, "at most 11 of the others are knights": 12 knights (3) → two groups with two sentences: 12 say "just 5 of the others are liars", 18 say "more of the others are liars than knights": 15 knights (4) → "at least twice as many" (5)
- Stories, two a type at most: a card trick, friends in hats, a club with a rule, tickets at a fair, a robot, mixed-up parcels, drawers in a workshop, spice jars, a ship's crew.

## Examples
1. **Difficulty 1, `i-do-not-know`.** "The five cards in the picture are turned over and mixed. Ida takes one card, and Jon takes another. Each of them looks only at their own card. Ida says: 'I do not know whose number is larger.' How many different numbers can there be on Ida's card?"
   Picture: line — style `row`, the number cards 1, 2, 3, 4, 5. Solution picture: the same with 2, 3 and 4 alone.
   Answer: 3 (with 1 she would know that Jon's is larger, with 5 that hers is; with 2, 3 or 4 it can be either). Options: 1, 2, 3, 4, 5.
   Trap: 5 (silence-tells-nothing: crosses out nothing); 4 (missed-case: crosses out the 5 and forgets the 1); 2 (answered-other-question: counts the numbers that she cannot have); 1 (knows-too-much: lets Jon speak too, who has said nothing yet).
   Given: `{"ask": "cards-left", "of": 1}` (knows), givens `{"deal": 2, "sees": [[1], [2]], "about": "larger", "says": [{"by": 1, "knows": false}]}`; number options.
2. **Difficulty 2, `if-then`.** "Each of these five cards has a shape on one side and a number on the other. Nia says that they keep a rule: if there is a star on one side, there is an even number on the other. Which cards must be turned over to find out whether she is right? Turn over no card that cannot help."
   Picture: line — style `row`, five things with the labels A to E: a blue star, a blue circle, the cards 8, 5 and 6. Solution picture: the star A and the card 5, D.
   Answer: A and D (only a star with an odd number breaks the rule; behind the star an odd number may hide, behind the 5 a star; of circles the rule says nothing, and behind 8 and 6 any shape may be). Options: A; D; A and D; A, B and D; A, C and E.
   Trap: A (missed-case: a star may hide behind the 5); D (half-checked: looks at the numbers alone); A, C and E (rule-read-backwards: thinks that every even number needs a star); A, B and D (rule-read-backwards: thinks that only a star may have an even number).
   Given: `{"ask": "must-turn"}` (rules), givens `{"rule": {"if": {"shape": "star"}, "then": {"parity": "even"}}}`; text options.
3. **Difficulty 3, `a-question-you-know`.** "A robot has picked a whole number from 10 to 40. It answers every question with the truth, or every question with a lie. 'Can your number be shared by 7 with nothing left?' it is asked, and says no. Is it even? The robot says yes. Is twice the number even? It says no. Is the number more than 30? It says yes. Which number has the robot picked?"
   No picture and no scene. Solution picture: line — style `row`, the cards 14, 21, 28 and 35.
   Answer: 21 (twice a whole number is always even, so the robot lies; turned round: the number can be shared by 7, is odd and at most 30; only 21 is left). Options: 21, 25, 28, 32, 35.
   Trap: 32 (trusted-a-liar: believes all that is said of the number); 28 (half-checked: does not turn "even" round); 35 (half-checked: does not turn "more than 30" round); 25 (missed-case: leaves the first question out).
   Given: `{"ask": "by-answers"}` (enumerate), givens `{"from": 10, "to": 40, "people": ["robot"], "answers": [{"by": ["robot"], "keep": {"leaves": {"by": 7, "left": 0}}, "said": "no"}, {"by": ["robot"], "keep": {"parity": "even"}, "said": "yes"}, {"by": ["robot"], "keep": {"more-than": 0}, "said": "no"}, {"by": ["robot"], "keep": {"more-than": 30}, "said": "yes"}]}`.
4. **Difficulty 4, `every-label-lies`.** "Four closed boxes hold two marbles each: one holds two red, one two blue, one two green, and one a red and a blue marble. The boxes have the labels 'two red', 'two blue', 'two green' and 'red and blue'. All four labels are wrong. Mia takes one marble out of the box 'red and blue': it is red. Then she takes one out of the box 'two blue': it is blue. What is in the box 'two red'?"
   No picture and no scene. Solution picture: grid — a box a column, two rows named `label` with red and red, blue and blue, green and green, red and blue balls, two named `inside` with green and green, red and blue, blue and blue, red and red.
   Answer: two green (the box "red and blue" holds no mixture, so a red marble means two red; the box "two blue" holds not two blue, so a blue marble means the mixture; two blue and two green are left, and two green are not in the box "two green"). Options: two red, two blue, two green, red and blue, It cannot be told.
   Trap: two red (trusted-a-liar: believes the label); red and blue (missed-case: does not use the second marble); two blue (half-checked: forgets that the label "two green" is wrong as well); It cannot be told (half-checked: uses the marbles and not the two labels that are left).
   Given: `{"ask": "at-place"}` (order), givens `{"children": ["two red", "two blue", "two green", "red and blue"], "place": 1, "clues": […]}`, the places the labels in this order, eight clues `not-at`: each thing not at its own label, "two blue" and "two green" not at 4, "two red" and "two green" not at 2; text options and `{"undecided": true}`.
5. **Difficulty 5, `all-but-me`.** "Fifty people stand on a square. Each of them is a knight, who always tells the truth, or a liar, who always lies. Each one looks at all the others. Each says that among the others there are at least twice as many liars as knights. How many knights are on the square?"
   No picture and no scene. Solution picture: grid — rows and columns `knight` and `liar`, who looks and whom he sees: 16, 33 and 17, 32.
   Answer: 17 (a knight sees all the liars and one knight fewer, and is right: with 18 knights she would see 17, and only 32 liars, not 34; so at most 17; a liar sees all the knights and one liar fewer, and is wrong: with 16 knights he would see 33 liars, more than twice 16; so at least 17; with 17 both fit). Options: 0, 16, 17, 25, 33.
   Trap: 0 (trusted-a-liar: if all lied, the sentence would be true); 16 (own-self-counted: shares all fifty by three, and nobody leaves himself out); 25 (half-checked: reads "more liars than knights"); 33 (answered-other-question: gives the liars).
   Given: `{"ask": "told-crowd", "want": "knights"}` (signs), givens `{"groups": [{"people": 50, "of": "liars", "is": "more", "times": 2, "others": true}]}`; number options.

## Mistakes
- silence-tells-nothing: hears "I do not know", and crosses nothing out.
- knows-too-much: gives a speaker what only the reader knows, or what is said later.
- rule-read-backwards: reads the rule from its end, or lets it speak of things it does not name.
- own-self-counted: counts the speaker among those he sees.
- trusted-a-liar: believes a label that is wrong, or the answers of one who lies.
- half-checked: turns one answer and not the other, or uses one clue of two.
- missed-case: leaves out a card, a number or a box.
- answered-other-question: gives the liars for the knights, or what is crossed out for what is left.

## Ways
- stand-in-their-shoes: writes down what each one sees and can know at the moment when he speaks. The goal of the topic.
- list-in-order: writes all the cases, and crosses out after each sentence.
- sure-first: begins with the question, the label or the card that is sure to tell something.
- suppose-and-check: supposes a number, and looks whether the words still fit.
- make-a-table: writes the things and the places, or what a knight and what a liar sees, and fills it in.

## How to explain
Put yourself in the place of the one who speaks. What do you see? What would you say, if you saw something else? "I do not know" is a good clue: you would have known in some of the cases, so they are gone. With a rule, ask only what would break it. With someone who may lie, look for a question whose answer you knew already. When all the labels are wrong, each tells where something is not. When people speak of the others, each leaves one out.

## Pictures
- line, style `row`: three to eight number cards, or shapes and cards with the letters A to E below. What hides behind a card is told by the rule alone.
- grid: nine coloured shapes, three rows of three; or three to five closed boxes, a column each: the letters A to E on top, below them coloured circles, the marbles its label shows, and the statement says so. A word beside a grid has at most 6 letters, in a cell 8, and its Russian stands in the task's `texts`.
- Four tasks of `i-do-not-know`, two of `if-then`, three or four of `a-question-you-know`, with a row of cards or shapes to ask about, and three of `every-label-lies`, with the labels drawn, have a picture, 12 or 13 of the 30.
- Never drawn: cases crossed out, a card turned over, what is in a box. Nothing is read off.

## Questions
- Solver `knows`: who can know what, when each sees a part and all hear what is said. Of all the cases, 10 000 at most, each sentence leaves those in which it is true. Givens of its two questions:
  - the cases: `deal`, 2 to 4 people each have another one of the things of the scene, a line of style row of 3 to 12 number cards or coloured shapes, two alike too; or `one` true: one thing of the scene, a grid of 4 to 12 different coloured shapes, is chosen; or `pair`, `{"from": 1, "to": 9}`, two whole numbers, the first not larger, or, with `apart`, in any order and just so far from each other. A `deal` with no scene takes `things`, all numbers or all words;
  - `sees`, for each person the list of the places he sees, his own by its number, or "color", "shape", "sum", "product";
  - `about`: "larger", which of two different numbers is larger; "own", the speaker's own thing; "all", the whole case, as the other's number of a pair;
  - `says`, 1 to 6 of `{"by": person, "knows": true or false}`; with `of` another person: "I am sure that he knows", or, false, "that he does not know".
- `who-has` (knows): the thing of the person `of`, by number; of a pair `of` is "first", "second", "sum" or "product"; of the grid "chosen"; {number}, {thing} or {text}; not proved where several are left. Cards 1 to 5, no, no: the second has 3.
  `pair` 1 to 9, `sees` product and sum, no, no, yes: first 1, second 4. Grid of red star and heart, blue star, moon and heart, green moon and circle, yellow heart and square; the colour does not know and is sure that the form does not, the form knows: the blue moon.
- `cards-left` (knows): how many different things `of` can still have; {number}. Example 1: 3. `pair` 1 to 12, `apart` 1, `about` "all", first no, second yes: 4 for the second.
- `must-turn` (rules): a line of style row, 3 to 8 coloured shapes and number cards, each with a name in `labels`; every card has a shape on one side and a number on the other, and shows one. Given `rule`, or `rules`, two of them: `if` and `then`, one a test of a shape, `shape` or `color`, one of a number, `parity` or `more-than`. The labels of all whose hidden side can break a rule, {text}, "A and D"; any whole number from 1 may hide. With `count` true how many, {number}; then also with no
  scene and `showing` as the only given, four counts: first side yes, no, second side yes, no. [9, 14, 11, 6]: 15.
- `what-follows` (rules): givens `rules`, 1 to 6 of `{"if": {"A": true}, "then": {"B": false}}`, and `known`, as `{"D": false}`, of 2 to 8 names. Member `is`, true or false: the one option, a name not in `known`, that is sure to be so; {text}; not proved where two are. A, then B; B, then C; E, then D; C, then not E; A known true: E is sure to be off, and B and C to be on.
- `broken` (rules): givens `rule`, of two names, and `days`, up to 31 lists of two truths, or four counts: both, the first alone, the second alone, neither: how many break the rule; {number}. [5, 2, 4, 3]: 2.
- `same-rule` (rules): givens `rule` and `says`, each text option as `{"text", "if", "then"}` of the same two names: the one that is broken by the same cases; {text}, 40 characters at most. "If a star, then even" and "If not even, then no star": the same.
- `by-answers` (enumerate): told in full in the idea of true-and-false: a hidden number, or a card or shape of a row or grid, asked about by yes and no of people who always lie or never do. Here `people` is mostly one, and `liars` is left out. With `want` "question", `ask` in the place of `answers`, each with its option's `text`, and no `goal`: the one question whose answer tells for sure whether he lies; to "are you a liar?", `"liar": true`, everybody says no. Lamps of unknown meaning: red stands for "yes". Example 3: 21.
- `only-number` (enumerate): the number that keeps the answers turned round; that he lies is then the writer's.
- `at-place` (order): `place`, a label by its number, and `clues`, at most eight of `not-at`; no scene; who or what belongs there, {text}; not proved where two fit. Example 4: "two green".
- Solver `labels`: three to five closed boxes, each with a wrong label, and what each label names is in one of the others. Givens `boxes`, each `{"label": "red and blue", "holds": ["red", "blue"]}`, one to four words; or no givens and a grid: a box a column, `colLabels` its name, its cells the coloured circles its label shows. No two labels name the same. Its questions:
- `where-to-look` (labels): one thing is taken out of one box without looking: the label of the one box from which it always tells all, or with a grid its name; {text}; no answer where none or two do. Red, blue and mixed: "red and blue".
- `fewest-looks` (labels): how many things must be taken out at least, from any boxes and one after another, to know all whatever comes, equally many in each box; or with the member `open` true how many boxes must be opened; {number}. The three boxes: 1; the four of example 4: 3; five different things, `open`: 3.
- `told-crowd` (signs): told in full in the idea of true-and-false. Here with `others` true in each group, `mixed` beside `groups` for "both kinds are there". Example 5: 17; 12 with "exactly" 5 liars and 18 with "more": knights 15.
- What no solver proves: that a question is one whose answer was known.

## Not allowed
- letters as vowels, the order of the alphabet, or a word play in a rule: the cards must be the same in Russian;
- "if" for "only if", a rule with "or", more than four rules;
- a speaker who guesses: above difficulty 2 the statement says that everybody reasons well;
- more than three sentences of "I do not know", more than 45 cases to write down;
- labels of which the statement does not say that all are wrong;
- one sentence for a ring or a row that grows weaker: true-and-false has both.
