---
id: true-and-false
title: True and false
prerequisites: [attributes, ordering]
kinds: [signs]
picture: 60
solver: signs
questions: [where, which, how-many, most, fewest]
read_off: []
answer: both
limits: {"asks:how-many": {most: 0, until: 2}, "asks:most": {most: 0, until: 3}, "asks:fewest": {most: 0, until: 3}}
---

## Idea
Boxes carry signs, or children each say one sentence, and the task tells how many are true: exactly one, all but
one, exactly two of four; or each child always tells the truth or always lies. The learner finds the prize, or who tells
the truth. Grade 2 put the prize in every place in turn and read each sign. The step here is to look first at how
two sentences stand to each other. "Ben has it" and "I do not have it", said by Ben, are opposites: one is true and one is
false, whatever happens. If just one child lies, the liar is one of these two, and all the others tell the truth. Two
signs that say the same are true together or false together, so with one true sign both are false. The second step is to suppose and to
follow: say Kim tells the truth, then Leo lies, then Max tells the truth, until all agree or two things cannot both be. The third is
to deny with care. If "both my neighbours are liars" is false, then at least one of them is a knight, not both. The hardest tasks have more
than one way that fits, and ask for the most or the fewest liars. Two things for each child, all clues true, are
who-has-what's; one line, all clues true, is ordering's.

## The learner can
- find two sentences that are opposites, and know that exactly one of them is true;
- find two that say the same, and know that they are both true or both false;
- use the number of true sentences: take off the opposites, and see what the others must be;
- suppose one sentence true, follow what comes of it, and cross it out when two things cannot both be;
- turn a false sentence round: not "all" is "at least one is not"; not "in box 1" is "in another box";
- read "above", "below", "next to" in two rows of boxes, "to the left" and "to the right" in a row;
- follow a chain of children who each speak of the next;
- check a sentence that counts, "exactly three of us lie", against the count that comes out;
- say "it cannot be told" when two cases fit, and find the most or the fewest liars among them.

## Harder
- opposites and one false sentence (1) → two alike and one true sign (1, 2) → opposites, and two true of four (3, 4)
- three or four in a row (1, 2) → two rows of two or three with "above", "below", "next to" (2, 3) → five or six children (3 to 5)
  → a ring where all say the same (4, 5)
- sentences about the prize (1, 2) → one of them about another sentence, "Cal lies" (3, 4) → all about the speakers (2 to 5)
- a chain of three speakers (2) → a chain of four closed by a count (3) → "all my neighbours are liars" (3, 4) → two counts that
  cannot both be true (4)
- where is the prize (1 to 4) → who tells the truth (2 to 4) → how many lie (3, 4) → the most, the fewest (4, 5)
- the rule on a sign: one true, one false, none true → chests where a full one has a true sign and an empty one a false one
  (2, 3) → a count of truth-tellers told in the statement (3, 4)
- one case fits → two fit, and "It cannot be told" is the key (3, 4; once or twice in 21)

Of 21 tasks 11 or 12 ask where the prize is, or which chests are full; 6 or 7 who tells the truth or who lies; 3 or 4 how many.

## Examples
1. **Difficulty 1.** "Look for two children whose sentences cannot both be true. Who has the kite?"
   Picture: signs, look people, a row, rule one-false, prize a kite. Ana, a girl: "Ben has the kite." Ben, a boy: "I do
   not have the kite." Cy, a boy: "I have the kite." Di, a girl: "I do not have the kite." The banner tells the rule.
   Answer: Cy (Ana and Ben are opposites, so the one lie is there; Cy tells the truth). Options: Ana, Ben, Cy, Di, It
   cannot be told.
   Trap: Ben (trusted-a-liar: believes Ana, and then Cy lies too); Ana (one-clue-only: goes by Ben's sentence alone, and then Cy lies too);
   Di (rule-unchecked: then Ana, Cy and Di would all lie); It cannot be told (guessed-undecided: stops at the two opposites).
   Given: `{"ask": "where"}`, no givens; text options and `{"undecided": true}`.
2. **Difficulty 2.** "Which box hides the ring? Look for two signs that say the same."
   Picture: signs, look boxes, a grid of two columns, rule one-true, prize a ring. Top: 1 "The ring is in the box below.", 2 "The
   ring is not in box 4." Bottom: 3 "The ring is here.", 4 "The ring is in a box next to this one."
   Answer: 1 (signs 1 and 3 both say "in box 3", so both are false; with the ring in box 2, signs 2 and 4 are both true; in
   box 4, no sign is true). Options: 1, 2, 3, 4, None of them.
   Trap: 3 (rule-unchecked: then signs 1 and 3 are both true); 2 (one-clue-only: goes by sign 4 alone); 4
   (rule-unchecked: turns sign 2 round and does not see that no sign is then true); None of them
   (guessed-undecided: stops before every box is tried).
   Given: `{"ask": "where"}`, no givens; text options "1" to "4" and "None of them".
3. **Difficulty 3.** "Kim, Leo, Max and Zoe each always tell the truth or always lie. Kim says that Leo lies. Leo says that Max lies. Max says that Zoe lies. Zoe says that exactly three of the four lie. Who tells the truth?"
   No picture. Hidden scene: signs, look people, a row, rule knights-liars; Kim, Leo and Max each `{"is": "liar", "of": …}` of
   the next, Zoe `{"liars": 3}`. The solution's picture: the same scene.
   Answer: Kim and Max (truth and lies take turns along the chain, so two lie, not three: Zoe lies, Max does not, Leo does, Kim
   does not). Options: Kim, Zoe, Kim and Max, Leo and Zoe, "Kim, Leo and Max".
   Trap: Zoe (trusted-a-liar: believes that the other three lie); Leo and Zoe (rule-unchecked: then only two lie, and Zoe said
   three); Kim (one-clue-only: goes by Kim's sentence and does not follow the chain); Kim, Leo and Max (wrong-denial: turns "three lie"
   into "three tell the truth").
   Given: `{"ask": "which", "are": "knights"}`, no givens; text options.
4. **Difficulty 4.** "Ada, Bo, Cal and Di stand in a row, from left to right. One of them has the medal. Ada says that Cal lies. Bo says that someone to the right of him has the medal. Cal says that Di has it. Di says that Bo does not have it. Exactly two of them tell the truth. Who has the medal?"
   No picture. Hidden scene: signs, look people, a row, rule knights-liars, prize a medal; Ada `{"is": "liar", "of": "Cal"}`, Bo
   `{"prize": "right"}`, Cal `{"prize": "in", "at": "Di"}`, Di `{"prize": "not-in", "at": "Bo"}`. The solution's picture: the same.
   Answer: Ada (Ada and Cal are opposites, so one of them is right; then just one of Bo and Di is right; if Cal or Di had
   the medal, both would be, and if Bo had it, neither). Options: Ada, Bo, Cal, Di, It cannot be told.
   Trap: Di (trusted-a-liar: believes Cal, and then three are right); Cal (rule-unchecked: three tell the truth, not two); Bo
   (rule-unchecked: then only Ada tells the truth); It cannot be told (guessed-undecided:
   stops at the opposites).
   Given: `{"ask": "where"}`, givens `{"knights": 2}`; text options and `{"undecided": true}`.
5. **Difficulty 5.** "Six children stand in a ring. All six say the same sentence. What is the smallest number of knights there can be?"
   Picture: signs, look people, a ring of Ann, Bo, Cy, Dan, Di and Jo, rule knights-liars, `all` "Both my neighbours are liars."
   Answer: 2 (a knight stands between two liars; a liar needs one knight beside him at least; one knight serves himself and
   two neighbours, and 3 + 3 is 6). Options: 0, 1, 2, 3, 4.
   Trap: 3 (wrong-denial: thinks a liar must stand between two knights, so knight and liar take turns); 0 (rule-unchecked: then
   every sentence would be true); 1 (rule-unchecked: the liar across the ring would tell the truth); 4
   (answered-other-question: counts the liars).
   Given: `{"ask": "fewest", "are": "knights"}`, no givens; number options.

## Mistakes
- wrong-denial: turns a false sentence into the wrong one: false "both are liars" into "both are knights", false "not here" into "in the last".
- trusted-a-liar: takes a sentence for true at once, though the rule makes it false.
- rule-unchecked: finds a place that makes one sentence true and does not count the true ones against the rule.
- one-clue-only: goes by one sign or one speaker and leaves the others out.
- guessed-undecided: picks one of two cases that fit, or says it cannot be told before every case is tried.
- answered-other-question: names the liars where the truth-tellers are asked, counts the knights for the liars, or gives the speaker for the one spoken of.

## Ways
- suppose-and-check: supposes one sentence true, or the prize in one place, follows it to the end, and crosses it out when two things cannot both be. The goal for every task.
- sure-first: starts from what is clear at once: two opposites hold one truth and one lie, two alike go together, "I am a liar" nobody can say. The goal from difficulty 2 on.
- make-a-table: writes the places down the side and the sentences along the top, T or F in each square, and counts the T of each row. Good for a count of true sentences.
- mark-off: crosses out each place a sure sentence rules out. Good once one or two sentences are known.

## How to explain
Before you try anything, look for a pair. Do two of them say opposite things? Then one is right and one is wrong,
even if you do not know which. Do two say the same? Then they are right together or wrong together. Now use the
rule: how many may be right in all? Take the pair off and see what is left for the others. If you still do not know,
suppose. Say "this one tells the truth" and follow it from child to child. If it ends in something that cannot
be, go back and take the other way. Take care when you turn a sentence round. If "both are liars" is wrong, it
only means that at least one is not.

## Pictures
- signs: `look` boxes, doors, chests or burrows, two to six, each with a `label` 1 to 6, for a letter would read as an option's; or people, three to six, with a name of at
  most three letters and a `thing`, person.girl or person.boy. `layout` row (at most five; five need short sentences), grid with
  `columns` 2 or 3 (at most two rows), or ring with `all`, one sentence for everyone (five or six people; the first stands at the top, and the names at the sides have
  two narrow letters, Cy and not Mo, for the circles cover the last of three: the second and the last of five, all but the first and the fourth of six).
- `rule` one-true, one-false or all-false with a `prize`; `gold` for chests, where a full chest has a true sign; knights-liars for
  people alone, with or without a prize. The banner writes the rule, and the picture writes every sentence, so the statement repeats
  neither; a count of truth-tellers told by the givens is in the statement.
- `says`, one sentence each: the prize `here`, `not-here`, `in`, `not-in` with `at`, `left`, `right`, `next`, in a grid `above` and
  `below`; `{"is": "liar", "of": "Cal"}`, or of `left`, `right`, `above`, `below`, `opposite`; `neighbours` `liars`, `knights`,
  `a-liar`, `a-knight`, in a ring `mixed`; `{"liars": 3}` or `{"knights": 1}`.
- About eight tasks of 21 have no picture: three to five children whose sentences the statement tells, "Kim says that Leo lies".
  Their hidden scene is the signs scene, and the solution draws it.
- Never drawn: `facts`, a tick or a cross on a sign, the prize in its place. The alt tells the rule and every sentence, never which is true.
- No question is read off.

## Questions
- `where` (signs): the label of the one that holds the prize in every way of truth and lies that fits; no members; givens none, or `knights` or
  `liars`, how many the statement tells; reads the rule, the prize and every sentence; answers {text}. Places that differ
  give `{"undecided": true}`. Refused: a scene with no prize.
- `which` (signs): the labels of those whose sentences are true, or false, `are` "knights" or "liars"; under the rule gold "knights"
  are the full chests; givens as for `where`; answers {text}, the labels in the order of the picture, "Kim and Max", "1, 2 and 4", or "none".
- `how-many` (signs): how many knights or liars there are, `are`; givens as for `where`; answers {number}. Ways that differ
  leave it undecided, as for `where` and `which`; two of them at least are then among the options.
- `most`, `fewest` (signs): the most or the fewest knights or liars that any way allows, `are`; answers {number}. Asked only where
  at least two ways fit.
- `truthful` is not asked: yes or no cannot make five options.
- `givens.knights` stands with the rule knights-liars, for children: "exactly two of them tell the truth". The banner words that rule by
  knights and liars, so these tasks have no picture, or the statement names knights and liars too.

## Not allowed
- more than six boxes or children, more than five in a row, more than two rows;
- `how-many` below difficulty 3, `most` and `fewest` below difficulty 4;
- boxes or doors with the rule knights-liars: their banner would call a box a knight;
- a prize in a ring, or a ring where each says something else: the picture draws one sentence for all;
- two sentences for one child, or a child who lies on some days: one sentence, always true or always false;
- a sentence with "and", "or" or "if": the picture has none of these;
- every sign false with a sign that points to the prize by itself: that was grade 2's first step;
- a sentence whose count is the key of `how-many`, or a hint in the statement above difficulty 2;
- sentences no way fits, or two ways where the key is not "It cannot be told", the most or the fewest;
- a thing broken, taken or eaten, and a child blamed for it: the prize is hidden or held, and lying is the game's rule;
- a liar called bad or stupid; frightening places behind doors.
