---
id: true-and-false
title: Knights and liars
prerequisites: [ordering]
kinds: [signs]
picture: 40
solver: signs
questions: [where, which, how-many, most, fewest, at-place]
read_off: []
answer: both
limits: {"asks:most": {most: 0, until: 2}, "asks:fewest": {most: 0, until: 2}, "asks:at-place": {most: 0, until: 2}}
---

## Idea
On an island of a game a knight always tells the truth and a liar always lies. The step of this grade is to set two sentences against each other before asking who is who. "Ida lies", says Jon, and "Jon lies", says Ida: they
cannot both be right, and they cannot both be wrong, so there is exactly one liar among the two, whoever it is. "Exactly 1 of us is a knight", "exactly 2", "exactly 3": at most one of the three is true, for a count is one number. So the child
knows how many are false before knowing which. The second step is a list that speaks of itself. Of four sentences the first three say "exactly 1, 2, 3 of these sentences are false", and the fourth says "sentence 1 is false". If the first
were true, two others would be false at once; so it is false, the fourth is true, and with the second that makes two false and two true, just as the second says. The child supposes a count and lets the list count itself. The third step uses the
number of liars that is told: if exactly one of five is wrong, and two of them contradict each other, the wrong one is of these two, and the other three can be trusted without looking. The last step is a bound: nine sit in three rows, each says "all my
neighbours are liars", and the most liars are found from the knights each liar must have beside him, with a seating that reaches it. Grade 4 tied two sentences of one speaker, half true, half false, and read "and" and "or"; no half-true pair is asked here. Clues that are all true are ordering's.

## The learner can
- find two sentences that cannot both be true, and see that they leave at most one truth;
- tell when two sentences cannot both be false either, so that exactly one is true;
- count the liars without knowing who they are;
- suppose that a count is right, work out who lies, count, and compare;
- read a list whose lines speak of the list itself;
- use a told number of liars: shut them in one group of speakers, and trust the rest;
- say what a false sentence means: "all are liars" is false, so at least one is a knight;
- place knights and liars in a row, a square or a ring by who may stand beside whom;
- find the most and the fewest liars, with a reason and an example.

## Harder
- two who accuse each other, and one or two who speak of them, how many liars (1) → two such pairs, or a pair and a count (2) → five speakers, three counts, an "or" and an "and" (4)
- a list of four lines, which are true (1, 2) → five or six lines, counts of true and of false mixed (2, 3) → ten lines told by a rule, "at least" (4)
- exactly one of four is wrong, who has the thing (1, 2) → exactly one of five, a race (3) → exactly two of five (4)
- five in a row, each "all my neighbours are liars", the most liars (3) → a ring of nine or twelve, "my neighbours are alike, both knights or both liars" (4) → rows of three, neighbours on every side (5)
- one way fits (1 to 5) → the count is sure and the persons are not (1 to 3) → the most or the fewest (3 to 5)

Of 26 tasks 7 are lists, 6 have a told number of wrong ones — 3 a hidden thing, 3 a race —, 5 are pairs that accuse each other, 4 are counts beside other sentences, 4 ask the most or the fewest. "How many" is asked in 9, "who" or "which line" in 9, "the most" and "the fewest" in 4,
the thing or the place in 4. No two lists have the same lines in another order. The speakers change: friends, robots, parrots, dolls, snails' watchers, masks in a play, statues in a garden, cards on a table. Lists stand on a sheet, a scroll, a door, a page of a notebook. Things held: a kite, a bell, a key, a
shell, a lantern, a drum; races of snails, paper boats, toy cars and balloons.

## Examples
1. **Difficulty 1.** "Four friends play a game of knights and liars. Read the rule and what each of them says. How many of the four are liars?"
   Picture: signs — look people, a row, rule knights-liars: Ida, a girl, "Jon is a liar."; Jon, a boy, "Ida is a liar."; Mia, a girl, "Ida and Jon are knights."; Sol, a boy, "Mia is a liar." The solution's picture: the same.
   Answer: 2 (of Ida and Jon exactly one lies; so Mia, who calls both knights, lies, and Sol is right). Options: 1, 2, 3, 4, It cannot be told.
   Trap: 1 (one-clue-only: stops at Ida and Jon); 3 (wrong-denial: thinks that when Mia is wrong, both Ida and Jon are liars); 4 (rule-unchecked: then Jon's sentence would be true); It cannot be told (answered-other-question: sees that nobody can say which
   of Ida and Jon lies, but only the number is asked).
   Given: `{"ask": "how-many", "are": "liars"}`, no givens; number options and `{"undecided": true}`.
2. **Difficulty 2.** "Four sentences stand on a sheet of paper, and they speak about the sheet itself. Each of them is true or false. Which of the sentences are true?"
   Picture: signs — look list, rule knights-liars: 1 "Exactly 1 of these sentences is false."; 2 "Exactly 2 of these sentences are false."; 3 "Exactly 3 of these sentences are false."; 4 "Sentence 1 is false." The solution's picture: the same.
   Answer: 2 and 4 (if 1 were true, 2 and 3 would be false, two and not one; so 1 is false and 4 is true; then 3 cannot be true, for only 1 and 2 are left to be false; so 2 is true, or three would be false and 3 true). Options: 1, 3, 4, 2 and 4, 3 and 4.
   Trap: 1 (trusted-a-liar: believes the first line, though 2 and 3 are then false both); 4 (one-clue-only: finds that 1 is false and stops); 3 (rule-unchecked: then 4 would be false, though it is right about 1); 3 and 4 (rule-unchecked: then two are false, not three).
   Given: `{"ask": "which", "are": "knights"}`, no givens; text options.
3. **Difficulty 3.** "Four snails, Pip, Rio, Sol and Tam, had a race. No two came in together. Five children watched it. As a game, exactly one of the five tells a lie about it. Ada says that Pip was first. Ben says that Rio was first. Cem says that Sol was second. Dot says that Tam was not fourth. Eli says that Pip was third or fourth. Which snail was first?"
   No picture. Hidden scene: signs, look people, a row of Ada, Ben, Cem, Dot and Eli, rule one-false, `racers` Pip, Rio, Sol, Tam. The solution's picture: the same.
   Answer: Rio (Ada and Ben cannot both be right, so the one who lies is Ada or Ben, and the other three tell the truth; Eli says Pip was third or fourth, so Ada lies). Options: Pip, Rio, Sol, Tam, It cannot be told.
   Trap: Pip (trusted-a-liar: believes Ada, who speaks first); Tam (rule-unchecked: then Ada and Ben both lie); Sol (answered-other-question: gives the second); It cannot be told (one-clue-only: sees that Ada and Ben disagree and
   does not use the other three).
   Given: `{"ask": "at-place", "place": 1}`, no givens; text options and `{"undecided": true}`.
4. **Difficulty 4.** "Five friends play a game. Each of them is a knight or a liar. A knight always tells the truth, and a liar always lies. Ada says that exactly one of the five is a knight. Ben says that exactly two are knights. Cem says that exactly three are knights. Dot says that Ada or Ben is a knight. Eli says that Cem and Dot are both liars. Who are the knights?"
   No picture. Hidden scene: signs, look people, a row, rule knights-liars: Ada `{"knights": 1}`, Ben `{"knights": 2}`, Cem `{"knights": 3}`, Dot `{"or": [{"is": "knight", "of": "Ada"}, {"is": "knight", "of": "Ben"}]}`, Eli `{"and": [{"is": "liar", "of": "Cem"}, {"is": "liar", "of": "Dot"}]}`. The solution's picture: the same.
   Answer: Ben and Dot (at most one of Ada, Ben and Cem is right. Were it none, Dot would lie and Eli be the one knight, as Ada says. Were it Ada, Dot would be a second knight. Were it Cem, Dot and Eli would both lie. So it is Ben, with Dot). Options: Ben; Eli; Ada and Dot; Ben and Dot; Cem, Dot and Eli.
   Trap: Ada and Dot (rule-unchecked: these are two knights, and Ada says one); Cem, Dot and Eli (rule-unchecked: then Eli calls two knights liars); Eli (trusted-a-liar: believes Eli and leaves Ada's count unchecked); Ben (and-for-or: takes "Ada or Ben" for false, since Ada lies).
   Given: `{"ask": "which", "are": "knights"}`, no givens; text options.
5. **Difficulty 5.** "Nine friends sit on cushions in three rows of three. Two of them are neighbours if they sit side by side, or one right behind the other. Each of them is a knight, who always tells the truth, or a liar, who always lies. Each of the nine says: 'All my neighbours are liars.' What is the largest number of liars there can be?"
   No picture. Hidden scene: signs, look people, a grid of three columns, nine with names of at most three letters, rule knights-liars, each `says` `{"neighbours": "liars"}`. The solution's picture: the same; the steps name the knights: first in the front row, third in the middle row, second in the back row.
   Answer: 6 (a liar has a knight beside him, a knight none. Two knights are too few: to serve all four corners they must sit in the middle of two opposite sides, and the ends of the middle row then have no knight. Three are enough). Options: 3, 4, 5, 6, 8.
   Trap: 8 (rule-unchecked: with one knight in the middle, a corner has only liars beside it and says something true); 5 (first-found-not-best: knights in the middles of the four sides, one way that works); 4 (first-found-not-best: knights in the corners and the middle, which gives the fewest
   liars); 3 (answered-other-question: gives the knights).
   Given: `{"ask": "most", "are": "liars"}`, no givens; number options.

## Mistakes
- trusted-a-liar: believes the first who speaks, or a line of the list, before its count is checked.
- rule-unchecked: finds who may tell the truth and does not count them against every sentence, or against the number of wrong ones told.
- wrong-denial: turns a false "both are knights" into "both are liars", a false "all are liars" into "all are knights".
- one-clue-only: goes by the two who contradict each other, and leaves the others out.
- and-for-or: judges "or" by its one false part, or "and" by its one true part.
- guessed-undecided: names one of two who may be the liar, where the sentences leave both.
- answered-other-question: gives the knights for the liars, or says "who" cannot be told where only "how many" is asked.
- first-found-not-best: gives the first seating that works as the most, or the fewest.

## Ways
- suppose-and-check: supposes one count or one speaker right, works out all the others, counts, and strikes it out when the count differs. The goal for lists and for counts.
- sure-first: starts with two sentences that cannot both be true: at most one of them is, and the told number of liars then clears the others. The goal for "exactly one is wrong".
- make-a-table: writes a row for each number of truths and a column for each sentence, true or false, and looks for the row that agrees with itself. The goal for a list about itself.
- mark-off: marks a seat K, marks each neighbour L, and goes on to the next free seat. Good for rows, squares and rings.

## How to explain
Do not ask at once who the liar is. Look for two sentences that quarrel. Can both be true? Then at most one of them is, and you already know something about the number of liars. Is the number told? Then see whether the quarrel uses it up: all the
others can be trusted. If the sentences count themselves, take each number in turn. Suppose that so many are true, mark which ones that makes true, and count again. Only one number agrees with itself. For "the largest number", say first why
there cannot be more, and then show a way with just so many. Take care: when "all of them lie" is false, one knight is enough.

## Pictures
- signs, look people: three to five in a row, names of at most three letters, a `thing` person.girl or person.boy as the name is; one short sentence each. On a phone more than three stand in one row, their bubbles above and below by turns. A grid holds up to twelve, in two to
  four columns and two or three rows, every row full; a ring of up to twelve has one sentence, `all`.
- Under `one-false` the banner says "Exactly one of them is lying.", with racers "Exactly one speaker is lying.", in the solution's picture too. So the statement says that one lies in a game, never that one is mistaken.
- signs, look list: a sheet of four to six numbered lines, about four tasks. A list of more lines is told in words.
- So 10 or 11 tasks of 26 show a picture. The statement then does not repeat the sentences, and the banner tells the rule. The others tell who says what in the statement, one short sentence for each; a hidden speaker has no `thing`, so the solution draws children. Under `knights-liars` the banner never says how many are liars: the statement does.
- The sentence "All my neighbours are liars." fits at most five in a row; six are refused.
- Never drawn: `facts`, a tick, a K or an L, the racers in order. The words tell the rule and every sentence, and never which is true; the solution draws the same scene, and its steps name one way. Nothing is read off.

## Questions
A question that two ways answer differently is not proved: its key is `{"undecided": true}`, but for `most` and `fewest`. All read the rule and every sentence.
- `which` (signs): the labels of those whose sentences are true or false, `are` "knights" or "liars", in the order of the picture, "Ben and Dot", "Ada, Ben and Dot", or "none"; {text}; no drawn sentence may join the very labels of the key, as "Sentences 1 and 2 are false." does, for the gate finds the key in it. `how-many` (signs): how many, `are`; {number}, sure also where `which` is not. `most`, `fewest` (signs): the most or the fewest any way allows; {number}, asked only where two
  ways fit. Givens none, or `liars` or `knights`, the number the statement tells.
- `where` (signs): the one that has the `prize`; {text}; refused with no prize. `at-place` (signs): member `place`; who of the scene's `racers`, 3 to 5 names, had it; {text}. Both under the rules one-true and one-false, or knights-liars with a told number.
- Sentences: `{"is": "liar" | "knight", "of"}`; `{"liars": 3}`, `{"knights": 1}`, from 0, with `least` "at least"; `neighbours` liars, knights, mixed, a-liar, a-knight; the prize `here`, `not-here`, `in`, `not-in`; `{"place", "of", "not"?}`; two of them joined by `and` or `or`, never three.
- The look `list` (signs) is a sheet of paper with 3 to 12 `items`, one under another, labels "1", "2", … in order, each with one line; `layout` is left out, the rule is knights-liars, and its banner says "Each sentence is true or false." A true line counts as a knight, a false one as a liar; `which`, `how-many`, `most` and `fewest` are asked as of speakers, and only the words differ: `{"liars": 1}` "Exactly 1 of these
  sentences is false.", `{"knights": 2, "least": true}` "At least 2 of these sentences are true.", `{"liars": 0}` "None of these sentences is false.", `{"is": "knight", "of": "2"}` "Sentence 2 is true.", joined "Sentences 1 and 2 are false." or "Sentence 3 is true, and sentence 4 is false." Refused: a `prize`, `racers`, `all`, `columns`, a `thing`, a `fill`, `neighbours`, `of` "me", the line's own number or a place such as "above", another rule. The second example gives `which` knights
  {text} "2 and 4", `how-many` liars {number} 2.
- Lists proved: "exactly k are false" for k from 1 to n leaves one true, for every n; "at least k are false" for k from 1 to 8 leaves four true, and with an odd n no count fits, so that the scene is refused.
- Seats proved, each saying "all my neighbours are liars": five in a row 2 or 3 liars; rows of 2 × 3 3 or 4, 2 × 4 4 or 5, 3 × 3 4 to 6, 3 × 4 6 to 8. A ring where all say "both are liars, or both are knights", `or` of the two: 0 or 4 liars of six, 0 or 6 of nine, 0 or 8 of twelve; in a ring that no threes make up, 0 alone.

## Not allowed
- half-true pairs, signs on boxes and doors, a ring that says "at least one neighbour is a liar" or "one of each": grade 4 did these; opposites alone, a chain of "the next one lies", or a ring where all say "both my neighbours are liars": grade 3;
- a statement with no picture that does not say that each one is a knight or a liar;
- the counts "exactly 1, 2, 3 … of us lie" and nothing more, above difficulty 1, and more than once in the topic;
- `most`, `fewest` and a race below difficulty 3; more than five who each say something of their own, more than six lines not told by a rule;
- a list no count agrees with, or two counts where the key is one of them; a sentence "this sentence is false";
- "or" where the statement leaves open whether both will do, unless both readings give the same answer; three parts in one sentence, a sentence with "if";
- a sentence whose count is the key of `how-many`, where the child could copy it;
- "neighbour" in a square or a ring without a word on who that is;
- a liar called bad or stupid, or a child blamed for something lost or broken: a liar is a player of the game, and nobody is only mistaken, for the banner calls them a liar.
