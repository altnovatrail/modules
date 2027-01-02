---
id: true-and-false
title: Knights and liars
prerequisites: []
types: [same-or-different, both-cases-agree, lying-days, where-the-lies-end, the-ring-falls-into-threes]
kinds: [signs, graph, grid, line, round, choices]
picture: 45
solver: [signs, enumerate]
questions: [which, two-kinds, by-answers, talk-day, told-crowd, round-talk]
read_off: []
answer: both
told:
  - {says: '\b(?:the same kind|different kinds)\b', until: 2}
---

## Idea
A knight always tells the truth and a liar always lies. Setting two sentences against each other, and counting liars without knowing them, is left to grade 5. Here words become a tie between two people, one result of two cases, a table of days, a border in a row, a piece that repeats.

`same-or-different`: "he is a liar" is said by a knight of a liar and by a liar of a knight, so it means "we are different"; "he is a knight" means "we are alike". Walk along the chain and change sides at each "liar": Ada calls Ben a liar, Ben calls Cem a liar, so Ada and Cem are alike. Round a ring one comes back to the same side, so "liar" is said an even number of times. In `the-ring-falls-into-threes` a sentence speaks of two places at once.

`both-cases-agree`: somebody lies, and it cannot be found out who. Take both cases, and see that they end alike. Of two twins one lies. Asked what the other would say, the honest one passes on a lie, and the liar turns a truth round: false both times. In `a-question-you-know`, of who-knows-what, one first finds out whether the speaker lies; here that stays open.

`lying-days`: nobody is a knight for good; whether he lies depends on the day. Write a table with the seven days. For each day ask two things: does he lie today, and is his sentence true today? It fits if just one of them is so. "I lied yesterday" fits the first lying day and the first honest day after it.

`where-the-lies-end`: each sentence in a row is weaker than the one before, "at most 1", "at most 2", "at most 3". So first come false ones, and from some place on all are true. Call the number of knights n. In a row of 7, the sentences from the n-th on are true, 8 − n of them, and 8 − n = n gives 4. In `all-but-me`, of who-knows-what,
all say one and the same sentence.

`the-ring-falls-into-threes`: everybody says the same about those who sit near him. Begin at a knight, and a piece comes out that repeats all the way round. "Of the next two, just one is a liar" gives knight, knight, liar, and so on; so 24 places hold 8 liars, and with 25 places no knight can sit there. Another sentence gives a piece of four, or of seven.

## The learner can
- turn "she is a liar" into "we are different" and "she is a knight" into "we are alike", and say who is alike in a chain;
- use that round a ring the sides change an even number of times;
- work out two cases, and keep what comes out in both;
- find a question that helps, whoever answers;
- make a table of the days, and mark where a sentence fits;
- find the place in a row from which all sentences are true;
- find the piece that repeats in a ring, and the rings it can fill.

## Harder
- `same-or-different`: five in a ring, the number of liars told (1) → nine in a ring of arrows, who is sure to be like Ada; eleven in a ring, how many said "liar" (2) → twelve in a ring and more knights than liars, how many liars; one sentence was not heard, can it be "he is a knight", and why (3) → five rings as pictures, in which one there can be just two liars (4)
- `both-cases-agree`: a bell under one of five number cards, "would Jon say that the number is above 4?" — "no": 5 (1) → three such questions; somebody whispers, and Jon says "she called herself a liar": who lies for sure (2) → asked oneself, "if I asked you whether it is even, would you say yes?", which everybody answers truly (3) → an answer goes through three friends, one of whom turns it round; which of five
  questions tells the way (4)
- `lying-days`: lies on Monday, Tuesday and Wednesday, on how many days of the week he can say "I lied yesterday": 2 (1) → on one day he says this and "I will lie tomorrow", lying on Monday, Tuesday and Friday: Friday (2) → two speakers on one day; lying on Monday to Wednesday and on Thursday to Saturday, on how many days both can say "tomorrow I shall tell the truth": 4 (3) → "I lied yesterday" said on two days running, lying on Wednesday, Saturday and Sunday: Wednesday and Thursday (4) → a robot lies on one unknown day, and talks on three days running: "my day is Wednesday or Saturday", "today is Tuesday or
  Wednesday", "my day is Thursday or Friday": it lies on Wednesday (5)
- `where-the-lies-end`: a row of 7, "at most 1, 2, 3 …": 4 (1) → who is the first to tell the truth (2) → can such a row have 30 people, and why: no, for 31 is no double; steps of three, 30 people: 23 (3) → steps of two (4) → two rows, and each speaks of all: 12 say "at most 2, 4, 6 … of us all are knights", 20 say "at least 1, 2, 3 … of us all are liars": 18 knights (5)
- `the-ring-falls-into-threes`: "just one of the next two is a liar", 24 places and a knight: 8 liars; "the next two are both liars": 10 knights of 30 (2) → which of five numbers of places can be; "the second one on from me is a liar", 18 places, can it be, and why: no, for it falls into two rings of nine (3) → "of the one before me and the second one after me, just one is a liar", 28 places and a knight: seven places repeat, 16 knights (4) → no such ring, and why (5)
- Stories, two a type at most: parrots, robots with a lamp, masks, puppets, ships that signal, a queue, owls on a wire, a fork in the road.

## Examples
1. **Difficulty 1, `same-or-different`.** "Five friends play a game on the island of knights and liars. Read the rule, and what each of them says about one of the others. Exactly two of the five are liars. Who are they?"
   Picture: signs — look people, a row, rule knights-liars: Ada, `person.girl`, "Ben is a liar."; Ben, `person.boy`, "Cem is a liar."; Cem, a boy, "Dot is a knight."; Dot, a girl, "Eli is a liar."; Eli, a boy, "Ada is a liar." Solution picture: the same.
   Answer: Ben and Eli ("liar" means different, "knight" alike; so Ada, Cem and Dot are of one kind, Ben and Eli of the other, and the two liars are the smaller group). Options: Ada and Ben; Ada and Dot; Ben and Eli; Cem and Dot; Ben and Dot.
   Trap: Ada and Ben (trusted-a-liar: then Ada says something true); Ada and Dot (missed-case: leaves out Cem); Cem and Dot (rule-unchecked: then Ben is a knight, and Ada calls him a liar); Ben and Dot (rule-unchecked: then Cem calls a liar a knight).
   Given: `{"ask": "which", "are": "liars"}` (signs), givens `{"liars": 2}`; text options.
2. **Difficulty 2, `both-cases-agree`.** "Ida and Jon play a game. One of them always tells the truth, the other always lies. They know which of them lies, but you do not. Both have seen a hidden card with a number from 1 to 9. You ask Ida: 'Would Jon say that the number is more than 5?' She says yes. 'Would Jon say that it is even?' She says yes. 'Would Jon say that it can be shared by 3 with nothing left?' She says no. Which number is on the card?"
   No picture and no scene. Solution picture: grid — the numbers 1 to 9 in a row, 3 coloured.
   Answer: 3 (an honest Ida passes on a lie of Jon's, a lying one turns his true answer round; so all three are false: the number is at most 5, odd, and can be shared by 3). Options: 3, 5, 6, 8, It cannot be told.
   Trap: 8 (trusted-a-liar: takes the three answers as they are); 5 (half-checked: turns two answers and keeps the third); 6 (half-checked: turns only the third); It cannot be told (answered-other-question: sees that nobody can say who lies, but the number is asked).
   Given: `{"ask": "by-answers"}` (enumerate), givens `{"from": 1, "to": 9, "people": ["Ida", "Jon"], "liars": 1, "answers": [{"by": ["Ida", "Jon"], "keep": {"more-than": 5}, "said": "yes"}, {"by": ["Ida", "Jon"], "keep": {"parity": "even"}, "said": "yes"}, {"by": ["Ida", "Jon"], "keep": {"leaves": {"by": 3, "left": 0}}, "said": "no"}]}`.
3. **Difficulty 3, `lying-days`.** "Two parrots talk by a rule. Kit lies on Mondays, Wednesdays and Fridays. Rio lies on Thursdays, Fridays and Saturdays. On all other days each of them tells the truth. Today Kit says: 'Tomorrow Rio will lie.' Rio says: 'Yesterday I lied.' Which day is it today?"
   No picture. Hidden scene: grid — two rows, Kit and Rio, seven columns, Mon to Sun, the lying days purple. Solution picture: the same.
   Answer: Thursday (Kit can say this on Monday, as a lie, and on Thursday, as the truth; Rio on Thursday, as a lie, and on Sunday, as the truth). Options: Monday, Wednesday, Thursday, Friday, Sunday.
   Trap: Monday (half-checked: fits Kit and not Rio); Sunday (half-checked: fits Rio and not Kit); Friday (trusted-a-liar: both sentences are true then, but both lie); Wednesday (trusted-a-liar: Kit's sentence is true, on his day for lies).
   Given: `{"ask": "talk-day", "want": "day"}` (signs), givens `{"said": [{"by": "Kit", "of": "Rio", "off": 1, "lies": true}, {"by": "Rio", "of": "Rio", "off": -1, "lies": true}]}`; text options.
4. **Difficulty 4, `where-the-lies-end`.** "Twenty-eight people stand in a row on an island. Each of them is a knight, who always tells the truth, or a liar, who always lies. The first one says that at most 2 of them are knights. The second says that at most 4 of them are knights. The third says at most 6. So it goes on, with 2 more each time, up to the last one. How many of the 28 are knights?"
   No picture and no scene. Solution picture: grid — one row, 14, 16, 18, 20 and 22, which the 7th to the 11th say, with a wall after 18.
   Answer: 19 (the 19 knights are the last 19; the 10th, who says 20, is the first of them, and the 9th says 18, which is false; with 18 knights 20 sentences would be true, with 20 knights 19). Options: 9, 10, 14, 19, 20.
   Trap: 9 (answered-other-question: gives the liars); 10 (answered-other-question: gives the place of the first knight); 14 (rule-unchecked: halves the row, and does not count the true sentences); 20 (off-by-one: gives the number that the first knight names).
   Given: `{"ask": "told-crowd", "want": "knights"}` (signs), givens `{"groups": [{"people": 28, "of": "knights", "is": "most", "number": 2, "step": 2}]}`; number options.
5. **Difficulty 5, `the-ring-falls-into-threes`.** "Eighteen friends sit round a big fire. Each of them is a knight, who always tells the truth, or a liar, who always lies. Each of them says: 'Of the next three people clockwise, just one is a liar.' Can there be a knight among them, and why?"
   No picture and no scene. Solution picture: round — 18 seats, the 1st, 5th, 9th, 13th and 17th coloured.
   Answer: Impossible: from a knight on the places go in fours, and eighteen does not (the fourth after a knight is a knight: if the next one is a knight too, both have one liar in their three; if the next one is the liar, his sentence must be false. In fours from place 1 one comes to 5, 9, 13, 17, 3, 7, 11 and 15, all knights. Of places 2, 3 and 4 one is a liar, so 2 or 4 is a knight, and then all even places are: nobody is left to lie).
   Options:
   "Possible: three knights and then one liar, again and again, go all the way round"
   "Possible: a knight needs only one liar among the next three, so there is room"
   "Impossible: from a knight on the places go in fours, and eighteen does not"
   "Impossible: an even number of people can never sit in a ring like this one"
   "Impossible: if all of them are liars, then every one of the sentences is false"
   Facts:
   - A: the piece of three knights and a liar fills eighteen places; false: four pieces take 16 places, and two are left.
   - B: after a knight sit two knights and one liar; true; the side does not follow, for those three speak too.
   - C: from a knight on the whole ring is made of fours, and 18 is no such number; true; the side follows.
   - D: no even number of places goes; false: 8 places do.
   - E: eighteen liars make every sentence false; true; the side does not follow, for that is one way of many.
   Trap: A (ring-as-line: forgets that the last place stands next to the first); B (half-checked: looks at the knight alone); D (missed-case: does not try 8 places); E (missed-case: looks at the one case in which all lie).
   Given: `{"ask": "round-talk", "want": "can"}` (signs), givens `{"people": 18, "at": [1, 2, 3], "liars": [1], "knight": true}`: no.

## Mistakes
- trusted-a-liar: takes the first sentence, or the answer of one who may lie, as it stands.
- rule-unchecked: does not go through all the sentences.
- half-checked: looks at one speaker, one day or one answer, and not at the other.
- missed-case: leaves out a speaker, a day, or the case in which all lie.
- answered-other-question: gives the knights for the liars, or a place for a number.
- ring-as-line: forgets that the last of a ring speaks of the first.
- off-by-one: lands one place too far where the false sentences end.
- wrong-denial: turns "just one of the next two is a liar", when it is false, into "both are liars".

## Ways
- sure-first: looks first for a sentence that fits both cases.
- look-for-pattern: places a knight, goes on from him, and finds the piece that repeats.
- pair-up: puts people in two groups, alike and different, and changes the group at every "liar".
- make-a-table: writes for each day whether he lies and whether the sentence is true.
- suppose-and-check: supposes a number of knights, and counts the true sentences.

## How to explain
You need not know at once who lies. Ask what the sentence tells about two people together: are they alike, or different? If there are two cases, what is the same in both? If each sentence is weaker than the last, look for the place where the lies stop. In a ring, begin with one knight and see who must sit beside him, and
beside that one.

## Pictures
- signs, look people: three to five in a row, names of at most four letters. More are told in words.
- graph: a ring of up to twelve circles with a letter each, places in steps of half a unit on a ring of radius 4, at most six circles and radius 1.5 in `choices`. An arrow goes from the speaker, a line for "is a knight", dashed for "is a liar"; the statement says so.
- grid: the speakers in rows, Mon to Sun in columns, a lying day purple. Their Russian belongs in `translations/ru.yaml`.
- line, style `row`, four to six, or grid, up to twelve: different number cards or coloured shapes, one of which is hidden.
- round: a solution's ring, at most 24 seats.
- Four tasks of arrows or speakers, four tables of days and three or four rows of cards have a picture, 11 or 12 of the 30; the two other types are told in words.
- Never drawn: who lies, the two groups, the piece that repeats, the border. Nothing is read off.

## Questions
- `which` (signs): the labels of the knights or of the liars, `are`, in the order of the picture; givens `liars` or `knights`, a number told; {text}.
- `two-kinds` (signs): everybody is a knight or a liar and speaks of one other. It reads a graph of 3 to 16 circles, at most one arrow from each, style "line" and "dashed" as in Pictures; or a signs scene of people who each say one `is`, no `liars` told. Member `want`:
  - "like", with member `of`: the one option sure to be of the kind of `of`, {text}; the options are names of the scene. "fewer", the size of the smaller group, {number}. "can", whether all the sentences can stand, {truth}, of a graph, or with no scene of givens `ring`, 3 to 1000, and `liar`, how many said "liar".
  - With no scene: "count", given `ring` alone, the one number option of sentences "liar" that can be, {number}; "ring", given `liars`, 0 to 16, the one picture option, graph scenes, in which there can be just so many, {letter}.
  - Example 1: "fewer" 2; `ring` 11, `liar` 7: no; 11, "count" of 3, 5, 6, 7 and 9: 6.
- `by-answers` (enumerate): a hidden number or shape, asked about by yes and no of people who always lie or never do. It reads a line or a grid as in Pictures; or givens `from` and `to`, 1 to 10 000. Givens `people`, one to five names; `liars`, how many of them lie, left out where any number may; `answers`, 1 to 6 of `{"by": names, "keep": a clue of a number, or the color or shape, "said": "yes" or "no"}`.
  - `by` [Ida] is Ida's own answer; [Ida, Jon] what Ida says Jon would say; [Ida, Ida] what she says she would say herself. Each liar in `by` turns it round once. A clue that all keep, or none, is allowed. `"liar": true` in place of `keep` asks whether the last of `by` lies; where nothing else is asked, leave out scene, `from` and `to`.
  - Member `want`: "hidden", when left out, {number} or {thing}; "who", the one name sure to be a liar, {text}; "question", the one option, a text, whose yes or no tells for sure whether the hidden one keeps the given `goal`, a clue that not all keep, or, with no `goal` and one person, whether he lies. It takes, for `answers`, `ask`, 2 to 5 of `{"text", "by", "keep" or "liar"}`, each text the very option, at most 40 characters.
  - Not proved where several fit. Example 2: 3. [Ida, Jon], above 4, "no", 1 to 5: 5. [Ida, Ida], above 6 "yes", even "no", shared by 3 "yes", 1 to 10: 9. [Jon, Fay], `liar`, "yes": "who" is Jon. One liar of three: the question passed through all three.
- `talk-day` (signs): what was said on a day of the week, by speakers who lie on some days. It reads a grid of 1 to 3 rows, `rowLabels` the speakers, `colLabels` Mon to Sun, filled in one colour on a lying day; or givens `lies`, for each name a list of weekdays, "Mon", or their number, 1 to 3. Givens `said`, 1 to 5 of `{"by", "on"}` with one of `{"of", "off", "lies": true or false}`, `{"is": weekdays}`, `{"lies-on": weekdays}`:
  `on`, 0 to 6, days after the first talk; `off`, −3 to 3, how many days from then it speaks of, each 0 when left out; `is`, that it is one of these days; `lies-on`, that the speaker's one lying day is. Everybody in the grid or in `lies` speaks or is spoken of. Member `want`: "day", of the first talk, {text}, "Thursday"; "lying-day", the unknown one of a speaker with `lies` 1, {text}; "how-many", on how many days of the week all can be said, {number}.
  Example 3: Thursday. The robot of Harder: Wednesday.
- `told-crowd` (signs): each sentence speaks of how many knights or liars there are. No scene. Givens `groups`, 1 to 3 of `{"people": 1 to 1000, "of": "knights" or "liars", "is": "most", "least", "exactly" or "more"}`; with the first three `number`, 0 to 1000, and `step`, 0 to 10, 0 when left out: the k-th speaker names number + step × (k − 1); "more": "more than of the other kind", or with `times`, 2 to 5, "at least so many times as many". In a group `others` true: the speaker leaves himself out. Beside `groups`, `mixed` true: both kinds are there.
  Member `want`: "knights", "liars", or "first-true", the place of the first true sentence of one group without `others`, {number}; or "can", whether any number fits, {truth}. Example 4: 19. 7 people, number 1, step 1: 4; 30 people so: "can" no. The two groups of Harder: 18.
- `round-talk` (signs): all in a ring say the same about those near them. No scene. Givens `people`, 3 to 1000; `at`, one to three places counted clockwise from the speaker, −3 to 3, not 0; `liars`, a list: so many of those are liars, one of these numbers; `knight` true: there is at least one. Member `want`: "knights" or "liars", {number}; "can", whether anybody can sit so, {truth}; "people", with no given `people`, the one number option of places where it can be, {number}.
  Not proved where several fit, as where all may lie. Example 5: no. `at` [1, 2], `liars` [1], 24 people, `knight`: 8 liars. `at` [2], `liars` [1]: 18 no, 12 yes. `at` [−1, 2], `liars` [1], 28, `knight`: 16 knights.
- What no solver proves: the facts of an option with its reason.

## Not allowed
- two who accuse each other and nothing more, a list that counts its own lines: grade 5's; a ring where each says that one neighbour is a knight and the other a liar: grades 3 and 4 asked how many;
- a chain of "the next one lies"; a ring where all may be liars and the statement does not ask for a knight;
- a statement with no picture that does not say what the two are;
- a speaker who lies with no rule; "this sentence is false";
- "knight" and "liar" as the only answers;
- a liar called bad, or blamed: a liar is a player of a game.
