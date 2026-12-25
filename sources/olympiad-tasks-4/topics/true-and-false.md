---
id: true-and-false
title: True and false
prerequisites: [attributes, ordering]
kinds: [signs]
picture: 65
solver: signs
questions: [where, which, how-many, most, fewest, at-place]
read_off: []
answer: both
limits: {"asks:most": {most: 0, until: 2}, "asks:fewest": {most: 0, until: 2}, "asks:at-place": {most: 0, until: 2}}
---

## Idea
Children speak, or boxes carry signs, and a rule tells how many of the sentences are true. The step of this grade is a sentence
with two parts, and a speaker with two sentences. When each child says one true thing and one false thing, no single sentence can be
trusted, but the two are tied: if "Pom was third" is true, then "Rio was first" is false, and the other way round. So the child
supposes the first of the two, follows it into the other children's pairs, and stops when both sentences of one pair come out true, or
both false. The second step is "and" and "or". "Ola and Pia both lie" is true only if both parts are; it is false as soon as one of them
tells the truth, and that one need not be both. "The bell is in box 2 or box 3" is true when one part is. The third step is counting:
of "exactly 1 of us lies", "exactly 2 of us lie", up to four, no two can be true together, so at least three children lie, and exactly
three do. In a ring each speaks of two neighbours, and the liars are placed by what they may not have beside them: eleven who all say "at least one of my
neighbours is a liar" hold 4 or 5 liars, since a liar stands between two knights and no knight between two knights. Grade 3 gave each speaker one plain sentence, looked for
opposites, and stopped at six in a ring; here a pair, a double sentence, or a count over the whole group carries the task. Clues that are all true, about places or about who
has what, are ordering's.

## The learner can
- find two sentences that cannot both be true, and two that must stand or fall together;
- use "one of the two is true": from a true one get a false one, and from a false one a true one;
- suppose a sentence, follow it from speaker to speaker, and strike it out when two things cannot both be;
- say when "A and B" is false, and when "A or B" is: one part false, both parts false;
- set a count told by a speaker against the count that comes out;
- place knights and liars round a ring by who may stand beside whom, and count them;
- put four racers in order from guesses that are half right;
- find the most and the fewest liars where more than one way fits, and say "it cannot be told" where the answers differ.

## Harder
- "exactly 1, 2, 3, 4 of us lie" (1) → the same counts in another order, or with 0 (2) → "at least 1, 2, 3 … of us lie", six or eight of them (3, 4)
- one sign with "or", exactly one sign true, four boxes, for three make no five options (1, 2) → one with "and", one with "or", four boxes (3) → two rows of boxes, "above", "below", and a double sign (4)
- half-true, three or four children, who has the thing (2) → "a neighbour of mine" and "someone to the right of me" among the sentences (3) → who came first, three racers (3) → four racers (4, 5)
- knights and liars, one double sentence (2) → an "and" and an "or" (3, 4) → a double sentence of the speaker too: "I am a liar or Bo is a knight" (4)
- a ring of seven that all say one thing, how many (3) → eight, the most or the fewest (4) → nine to twelve told in words, "my neighbours are a knight and a liar" among them (4, 5)
- one way fits (1 to 5) → two ways, "It cannot be told" (3, 4; once or twice in 26) → the most or the fewest (3 to 5)

Of 26 tasks 8 are half-true pairs, 5 for a hidden thing and 3 for a race; 6 are signs with "and" or "or"; 5 are knights with a double sentence;
4 are counts; 3 are rings. "Who" or "which box" is asked in 16, "how many", "the most", "the fewest" in 6, a place in a race in 3 or 4.
Things hidden or held: a bell, a key, a kite, a shell, a book, a lantern, a gem, a trumpet; races of snails, paper boats, kites and toy
cars, a jigsaw won, a queue at a museum. The speakers change too: children, robots, parrots, dolls.

## Examples
1. **Difficulty 1.** "Read what the four children say. Can two of these sentences be true at the same time? Who tells the truth?"
   Picture: signs — look people, a row, rule knights-liars: Ada, a girl, "Exactly 1 of us is a liar."; Bo, a boy, "Exactly 2 of us are
   liars."; Cy, a boy, "Exactly 3 of us are liars."; Di, a girl, "Exactly 4 of us are liars." The banner tells the rule. The
   solution's picture: the same.
   Answer: Cy (at most one is right; if nobody were, all four would lie, and Di would be right; so one tells the truth and three lie).
   Options: Ada, Bo, Cy, Di, Nobody.
   Trap: Ada (answered-other-question: takes "1 of us is a liar" for "1 of us tells the truth"); Bo (rule-unchecked: with Bo right, three
   lie and not two); Di (trusted-a-liar: believes that all four lie, Di too); Nobody (rule-unchecked: then Di's sentence would be true).
   Given: `{"ask": "which", "are": "knights"}`, no givens; text options.
2. **Difficulty 2.** "Each of the four children says two things. One of the two is true, and the other is false. Who has the bell?"
   Picture: signs — look people, a row, rule half-true, prize a bell. Ada: "I do not have the bell. Bo does not have the bell."
   Bo: "Ada has the bell. Cy has the bell." Cy: "I do not have the bell. Di has the bell." Di: "Ada has the bell. I have
   the bell." The solution's picture: the same.
   Answer: Ada (one of Ada's two is false, so she or Bo has it; one of Bo's two is true, so Ada or Cy has it; Ada stands in both).
   Options: Ada, Bo, Cy, Di, It cannot be told.
   Trap: Bo (rule-unchecked: then both of Bo's sentences are false); Cy (trusted-a-liar: takes both of Ada's sentences and Bo's second for
   true); Di (trusted-a-liar: takes both of Cy's sentences for true); It cannot be told (one-clue-only: stops after Ada's two sentences).
   Given: `{"ask": "where"}`, no givens; text options and `{"undecided": true}`.
3. **Difficulty 3.** "Seven robots hold hands in a ring, and every robot tells you the same thing. How many of them are liars?"
   Picture: signs — look people, a ring of Bop, Zak, Tup, Mip, Pip, Kit and Dot, each toy.robot, rule knights-liars, `all` "At least one of my neighbours is a liar."
   The solution's picture: the same ring; the steps name one way, Bop, Tup and Pip.
   Answer: 3 (a liar stands between two knights, and no knight stands between two knights; two liars reach only six places, and four cannot all
   stand apart). Options: 1, 2, 3, 4, 7.
   Trap: 4 (answered-other-question: counts the knights); 2 (rule-unchecked: then one knight stands between two knights and says a false thing); 7
   (rule-unchecked: then every sentence would be true); 1 (one-clue-only: looks at one liar and the two beside it, and not at the others).
   Given: `{"ask": "how-many", "are": "liars"}`, no givens; number options.
4. **Difficulty 4.** "Ned, Ola and Pia each always tell the truth or always lie. Ned says that Ola and Pia both lie. Ola says that Ned lies, or Pia lies, or both of them do. Pia says that Ola lies. Who tells the truth?"
   No picture. Hidden scene: signs, look people, a row, rule knights-liars: Ned `{"and": [{"is": "liar", "of": "Ola"}, {"is": "liar", "of": "Pia"}]}`, Ola
   `{"or": [{"is": "liar", "of": "Ned"}, {"is": "liar", "of": "Pia"}]}`, Pia `{"is": "liar", "of": "Ola"}`. The solution's picture: the same.
   Answer: Ola (if Ned were right, Pia would lie, so Ola's "or" would be true, but Ned says she lies; so Ned lies, then Ola is right, and Pia lies).
   Options: Ned, Ola, Pia, Ola and Pia, Nobody.
   Trap: Pia (and-for-or: reads Ola's "or" as "and", and takes her for a liar); Ola and Pia (wrong-denial: turns "both lie" into "both tell the truth");
   Ned (trusted-a-liar: believes the first who speaks); Nobody (rule-unchecked: then Ned's sentence would be true).
   Given: `{"ask": "which", "are": "knights"}`, no givens; text options.
5. **Difficulty 5.** "Four toy snails, Suki, Dot, Pom and Rio, had a race. No two came in together. Kai said: Pom was fourth, Dot was second. Leo said: Pom was third, Rio was first. Mia said: Suki was third, Rio was fourth. Each child was right once and wrong once. Which snail was first?"
   No picture. Hidden scene: signs, look people, a row of Kai, Leo and Mia, rule half-true, `racers` Suki, Dot, Pom, Rio, each with two `place` sentences. The
   solution's picture: the same.
   Answer: Suki (if Pom was fourth, he was not third, so Rio was first and Suki third; then Dot is second, and Kai is right twice. So Dot was second
   and Pom not fourth. If Rio was first, Pom was third, and Leo is right twice. So Pom was third, Rio fourth). Options: Dot, Pom, Rio, Suki, It cannot be told.
   Trap: Rio (one-clue-only: takes Leo's word about the first place alone); Dot (answered-other-question: gives the second); Pom (rule-unchecked: then Leo is
   wrong twice); It cannot be told (one-clue-only: stops after Kai, where either guess may be the right one).
   Given: `{"ask": "at-place", "place": 1}`, no givens; text options and `{"undecided": true}`.

## Mistakes
- wrong-denial: turns a false "both lie" into "both tell the truth", a false "in 2 or 3" into "not in 2", "at least one" into "none but one".
- and-for-or: judges "and" by one part that is true, or "or" by one part that is false.
- trusted-a-liar: takes both sentences of a pair for true, or a speaker at his word before the rule is used.
- rule-unchecked: finds a place that makes one sentence true and does not count the true ones of every speaker against the rule.
- one-clue-only: goes by one speaker or one sign, and leaves the others out.
- guessed-undecided: names one of two that fit, where the sentences leave both.
- answered-other-question: counts knights for liars, names the liars for those who tell the truth, or gives another place in the race.

## Ways
- suppose-and-check: supposes the first sentence of a pair true, or one speaker a knight, follows it to the end, and strikes it out when two things cannot both be; then takes the other. The goal for every task.
- sure-first: starts with sentences that cannot both be true, or with the double sentence that is easiest to break: an "and" falls by one part. The goal for counts and double sentences.
- make-a-table: writes the places down the side and the sentences along the top, true or false in each square, and reads which row keeps the rule. Good for boxes and for half-true pairs.
- mark-off: strikes out each child, box or place that a speaker's two sentences rule out. Good for a hidden thing.

## How to explain
Read the rule first: how many of the sentences may be true? Then look for the speaker who tells you most. If each child says one true
thing and one false thing, take one child and say: suppose the first is true. Then the second is false. Write down what that means
and go on to the next child. Is someone right twice, or wrong twice? Then go back and suppose the other one. Take care with small
words. "And" needs both parts. "Or" needs one part, and both will do too. If "both of them lie" is false, at least one tells the truth, but
perhaps not both. At the end, check every sentence against your answer.

## Pictures
- signs, look boxes, doors, chests or burrows: three or four in a row, up to six in a grid of three columns, labels 1 to 6, for a letter would read as an
  option's. A double sign is long: four in a row, or a grid of two columns, is the most with an "and" or an "or".
- signs, look people: three or four in a row, five where every sentence is short, with a name of at most three letters and a `thing`, person.girl, person.boy or an animal. Take names of picture-kit's table, which has their Russian, and a boy or a girl as the name is there: Bo and Cy are boys, Di and Ola girls. Two sentences stand in one bubble, so four speakers at most. On a phone more
  than three stand in one row with their bubbles above and below by turns.
- A ring, seven or eight people or robots, shows one sentence for all, `all`; nine to twelve are told in words, with the hidden ring. A label has three letters at most.
- The banner writes the rule and the picture every sentence, so the statement repeats neither, but for the rule of half-true pairs, which it says in plain words.
- About nine tasks of 26 have no picture: the double sentences of three children and most races, since the child's own table is the work. Their hidden scene is the
  signs scene, and the solution draws it. Its speakers have no `thing`: the gate wants every thing of a hidden scene named in the statement.
- Never drawn: `facts`, a tick on a sign, the thing in its place, the racers in order. The words tell the rule and every sentence, and never which is true. Nothing is read off.

## Questions
A question that two ways answer differently is not proved: its key is `{"undecided": true}`, "It cannot be told", but for `most` and `fewest`.
- `where` (signs): the label of the one that has the prize; no members; {text}. `which` (signs): the labels of those whose sentences are true or false, `are` "knights" or "liars", in the order of the picture, "Ola and Pia", or "none", so an option "Nobody" can only be a wrong one; {text}. `how-many`
  (signs): how many there are, `are`; {number}. `most`, `fewest` (signs): the most or the fewest any way allows, `are`; {number}, asked only where two ways fit. Givens none, or `knights` or `liars`, a count the
  statement tells. Read the rule, the prize and every sentence. Refused: `where` with no prize.
- The sentences there are: the prize `here`, `not-here`, `in`, `not-in` with `at`, `left`, `right`, `next`, in a grid `above`, `below`; `{"is": "liar" | "knight", "of"}`; `neighbours` `liars`, `knights`, `a-liar`, `a-knight`, in a ring `mixed`; `{"liars": 3}`, `{"knights": 1}`; in a race `place`.
- Rule `half-true` (signs): each of 2 to 6 items has in `says` a list of just two different sentences of the prize, or of `place`; a way fits when of each item's two one is true and one false. The banner: "One of them has the bell. Each one says two things: one is true, one is false.", for boxes and doors "Each sign says two things: …", for a race "Each speaker says two things: …". It answers `where` and `at-place`; refused with
  `which`, `how-many`, `most`, `fewest`, givens, `all`, a joined sentence, and sentences of who is a liar. The second example gives Ada.
- Sentences `and`, `or` (signs): `{"and": [S, S]}`, `{"or": [S, S]}`, two different sentences of the list above, neither of them joined itself; `and` is true when both are, `or` when one is or both. For every rule but half-true. The words are short where the parts are alike: "The bell is in box 2 or in box 3.", "Ola and Pia are liars.", "Ned or Pia is a liar.", "Neither Ola nor Pia has the bell.";
  else both sentences stand in full. The picture never says "or both": the statement does. The fourth example gives Ola. Exactly one true of 1 "in box 2 or in box 3", 2 "not here", 3 "in box 1": the bell is in box 2.
- `at-place` (signs): with the scene's `racers`, 3 to 5 names of at most 8 letters, each of them in one place and no two together; no `prize` and no `all` then. The banner says "Suki, Dot, Pom and Rio took places 1 to 4 in some order.", which suits a queue too. A sentence is `{"place": 3, "of": "Pom"}`, "Pom was third.", or with `"not": true`, "Pom was not third."; a speaker who is a racer says "I was
  third." Member `place`, 1 to as many as race; answers {text}, the racer who was there. Every order is tried, under every rule but gold. Refused: no `racers`, a place there is not. The fifth example gives Suki.
- Sentence `{"liars": 3, "least": true}` (signs), "At least 3 of us are liars.", and so with `knights`; from 1 up. Six who say at least 1, 2, 3, 4, 5, 6: 3 liars; with an odd number of them no way fits, and the scene is refused.
- Rings proved: of all who say "at least one of my neighbours is a liar", seven hold 3 liars, eight 3 or 4, nine 3 or 4, ten and eleven 4 or 5, twelve 4 to 6. Those who say "a knight and a liar" are all liars, or in a
  ring of nine or twelve every third one is. "A knight", or "both knights", fits every one a knight and every one a liar: leave it out.
- With four children and a hidden thing two of the plain pairs always settle it, and the others agree: use all three pairs of names that hold the key, so that most starts lead on. A race can need every speaker: see that it does.

## Not allowed
- opposites and nothing more, a chain of "the next one lies", a ring of fewer than seven, or a ring where all say "both my neighbours are liars": grade 3 did these;
- `most`, `fewest` and a race below difficulty 3; more than six signs, four speakers with pairs, twelve in a ring;
- a double sentence and a pair in one task, three parts in one sentence, a sentence with "if";
- "or" where the statement leaves open whether both will do: it says "or both" at every difficulty, unless both readings lead to the same answer;
- boxes or doors with the rule knights-liars; a prize in a ring;
- a sentence whose count is the key of `how-many`; a hint above difficulty 2;
- sentences no way fits, or two ways where the key is not "It cannot be told", the most or the fewest;
- a thing broken, taken or eaten, and a child blamed for it: the thing is hidden or held, and lying is the game's rule;
- a liar called bad or stupid; anything frightening behind a door.
