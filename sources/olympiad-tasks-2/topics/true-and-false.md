---
id: true-and-false
title: Who tells the truth
prerequisites: [attributes, ordering]
kinds: [signs]
picture: 70
solver: signs
questions: [where, which, how-many]
read_off: []
answer: both
limits: {asks:how-many: {most: 0, until: 3}}
---

## Idea
Boxes, doors or chests stand in a row, each with a sign on it, and one of them hides a prize; or
children stand in a row, each saying one sentence. A rule says how truth goes: every sign is
false, exactly one sign is true, exactly one is false; or each child is a knight, who always tells
the truth, or a liar, who always lies. The learner finds where the prize is, who the liars or the
knights are, or how many liars there are. The olympiad step is to suppose: put the prize in box A,
or call Kai a knight, then read every sign as true or false and check the rule. A case that breaks
the rule is crossed out, and the one case left is the answer. Two shortcuts help. A false "not
here" means "here", so under "every sign is false" a sign can point straight at the prize. And a
sentence no knight can say, as "none of us is a knight", tells at once that its speaker lies.
Grade 2 keeps to two to four boxes or children and one sentence each, as the grade-2 olympiads
ask every year.

## The learner can
- read a sign as true or false once the prize's place is supposed;
- turn a false sign round: a false "the key is not here" means the key is here, a false "the key is in box A" means it is somewhere else;
- under "every sign is false", find the prize from the one sign that points to one box;
- under "exactly one is true" or "exactly one is false", try the prize in each box and count the true signs;
- read "somewhere to the left", "somewhere to the right" and "next to this one" along a row;
- tell a knight from a liar by what each says of another: if Kai is a knight, what he says of Lia is true;
- start from a sentence that no knight can say, and go on to those who speak of its speaker;
- count the liars once every speaker is known.

## Harder
- every sign false → exactly one sign true → exactly one false → knights and liars
- two boxes → three → four boxes or children
- signs about this box or one named box → "somewhere to the left" or "next to this one"
- one case tried → every case tried, and the rule counted in each
- a speaker of another ("Lia is a liar") → a speaker of everyone ("none of us is a knight") → of neighbours ("all my neighbours are liars")
- where the prize is → who the liars are → how many liars (difficulty 4 and 5)

## Examples
1. **Difficulty 1.** "Which box holds the yo-yo?"
   Picture: signs, look boxes, rule all-false, prize a yo-yo; four boxes in a row, A to D. A:
   "The yo-yo is here." B: "The yo-yo is not in box C." C: "The yo-yo is in box D." D: "The yo-yo
   is here." The banner says "One box hides the yo-yo. Every sign is false."
   Answer: C. Options: A, B, C, D, None of them.
   Trap: A (trusted-a-liar: believed sign A); D (trusted-a-liar: believed sign C).
   Given: `{"ask": "where"}`, no givens; text options "A", "B", "C", "D", "None of them".
2. **Difficulty 2.** "Who has the medal?"
   Picture: signs, look people, rule one-true, prize a medal; four children in a row: Ana (a girl)
   says "I do not have the medal."; Ben (a boy) says "Ana has the medal."; Cy (a boy) says "Ben
   does not have the medal."; Dee (a girl) says "Cy has the medal." The banner says "One of them
   has the medal. Exactly one of them tells the truth."
   Answer: Ben. Options: Ana, Ben, Cy, Dee, It cannot be told.
   Trap: Ana (rule-unchecked: made Ben's words true and did not see that Cy's are true too); Cy
   (trusted-a-liar: believed Dee).
   Given: `{"ask": "where"}`, no givens; text options "Ana", "Ben", "Cy", "Dee" and `{"undecided": true}`.
3. **Difficulty 3.** "Kai, Lia and Mo are each a knight or a liar. A knight always tells the truth, and a liar always lies. Kai says, "Lia is a knight." Lia says, "Mo is a liar." Mo says, "None of us is a knight." Who is a liar?"
   No picture: the hidden scene is the three children in a row, rule knights-liars, each with
   what the statement says. Solution picture: the same scene.
   Answer: Mo. Options: Kai, Lia, Mo, Kai and Lia, none.
   Trap: Kai and Lia (answered-other-question: named the knights); none (trusted-a-liar: believed Mo).
   Given: `{"ask": "which", "are": "liars"}`, no givens; text options "Kai", "Lia", "Mo", "Kai and Lia", "none".
4. **Difficulty 4.** "In which box is the key?"
   Picture: signs, look boxes, rule one-true, prize a key; four boxes in a row, A to D. A: "The key
   is somewhere to the right." B: "The key is in box A." C: "The key is somewhere to the left." D:
   "The key is in a box next to this one." The banner says "One box hides the key. Exactly one sign
   is true."
   Answer: D. Options: A, B, C, D, None of them.
   Trap: A (rule-unchecked: made sign B true and did not see that sign C is then true too); C
   (rule-unchecked: with the key in C, signs A and D are both true).
   Given: `{"ask": "where"}`, no givens; text options "A", "B", "C", "D", "None of them".
5. **Difficulty 5.** "How many of the children are liars?"
   Picture: signs, look people, rule knights-liars; four children in a row: Ana (a girl) says "All
   my neighbours are knights."; Ben (a boy) says "All my neighbours are knights."; Cy (a boy) says
   "Ana is a liar."; Dee (a girl) says "All my neighbours are liars." The banner says the rule of
   knights and liars.
   Answer: 3. Options: 0, 1, 2, 3, 4.
   Trap: 1 (trusted-a-liar: believed Ana and Ben); 4 (reversed-relation: took Cy's true words for a lie).
   Given: `{"ask": "how-many", "are": "liars"}`, no givens; number options.

## Mistakes
- trusted-a-liar: takes a sign the rule makes false, or a liar's words, as true.
- rule-unchecked: picks a place or a speaker that makes one sign true without counting the true signs against the rule, so two signs end up true where one is.
- one-clue-only: answers from one sign or one speaker and leaves the others out.
- reversed-relation: reads a knight as a liar, a true sign as false, or "to the left" as "to the right".
- ignored-condition: forgets the rule ("exactly one is true") or a "not" of a sign.
- answered-other-question: names the knights where the question asks for the liars, or a box where it asks for a child.
- guessed-undecided: picks one of two places that fit every sign, instead of "It cannot be told".

## Ways
- try: supposes one case — the prize in box A, or Kai a knight —, reads every sign as true or false in it, and checks the rule; a case that breaks it is crossed out. The goal for every task.
- make-a-table: draws a table, the boxes down the side and the signs along the top, and writes T or F in each place. Good for exactly one true or one false.
- mark-off: crosses out each box a false sign rules out. Good for every sign false.
- sure-first: starts from the one sentence whose truth is clear at once — a speaker no knight can be —, then goes on to those who speak of that speaker. Good for knights and liars.

## How to explain
Put a coin in box A, in your mind. Now read each sign: is it true or false with the coin in A?
Count the true signs. The rule says "exactly one sign is true": if you count two, the coin is not in
A. Try box B, then C. The box where the count fits is the answer. When every sign is false, turn
each one round: "not in box C" becomes "in box C". For knights and liars, look for the child who
says something no knight could say, such as "none of us is a knight": a knight saying it would be a
liar. So that child lies, and whoever calls that child a liar tells the truth.

## Pictures
- signs draws the statement picture: `items` in a row of two to four, `look` boxes, doors, chests
  or people, each with a `label` (A to D; 1 to 4 where the options are the items, so that an option reads
  "B: 4" and no label reads as an option's letter; or a name of at most three letters for people) and its
  `says`, one sentence of the kind's closed language; a `prize`, a thing a child knows
  (toy.yo-yo, thing.key, toy.medal, toy.gift, fruit.cherries), for `where`; and the `rule`:
  `all-false`, `one-true`, `one-false`, `knights-liars` or `gold` for chests. People carry a
  `thing`, person.girl or person.boy. The banner writes the rule, so the statement does not say it.
- A sentence says where the prize is (`here`, `not-here`, `in`, `not-in` a labelled item, `left`,
  `right`, `next`), what another is (`{"is": "liar", "of": "Kai"}`, or of `me`), what the
  neighbours are (`liars`, `knights`, `a-liar`, `a-knight`; `mixed` only for one with two
  neighbours), or a count (`{"liars": 2}`) at difficulty 5 only, never a count that is the key.
- The scene never carries `facts`: they would say the answer, and the solver does not read them.
- The alt says every sentence and the rule; it never says which sign is true or where the prize is.
  Read-off: the topic has no read-off question.
- About three tasks in ten go without a picture: knights and liars told in words, every sentence
  in the statement with its speaker and the rule in one or two short sentences. Its hidden scene is
  the same signs scene, which the solver reads.
- The solution picture draws the scene again; the solution says which signs are true.

## Questions
- `where` (signs): the label of the item that holds the prize in every way of telling truth from
  lies that fits the sentences and the rule; question members none; givens none; reads the rule,
  the prize and every item's sentence; answers {text} of the label, so text options "A", "B", …,
  or names for people, with "None of them" or "It cannot be told" as a fifth option where the row
  has four. When two places fit, it proves nothing and names both, which `{"undecided": true}`
  matches. Refused: a scene with no prize.
- `which` (signs): the labels of the liars, or of the knights, `are` "liars" or "knights", in the
  order of the row, as words list them — "Mo", "Kai and Lia", "Ana, Ben and Dee" — or "none";
  question member `are`; givens none; reads as `where`; answers {text}, so text options in those
  words exactly.
- `how-many` (signs): how many liars, or knights, there are; question member `are`; givens none;
  reads as `where`; answers {number}, so number options 0 to the number of items.
- `truthful`, `most` and `fewest` are not asked: `truthful` answers yes or no, which cannot make five
  options, and the most or fewest liars is for later grades.
- Every question reads a scene: a task with no scene is refused. A task told in words keeps a
  hidden scene.

## Not allowed
- more than four boxes or children, a grid or a ring;
- more than one sentence for a child, or a child who tells one truth and one lie: the kind gives each one sentence;
- a count of liars or knights in a sentence below difficulty 5, or a sentence that says the key;
- how many liars or knights (`how-many`) below difficulty 4;
- the scene's `facts`, which name the answer;
- a rule and sentences that no way fits, or that two ways fit, unless the key is "It cannot be told";
- a truth-or-lie question with a yes-or-no answer;
- a child who does something wrong and lies about it: the prize is a thing someone holds or hides, never a thing taken, broken or eaten;
- liars called bad, or a child called a liar in a way that mocks: the liars are a game's rule.
