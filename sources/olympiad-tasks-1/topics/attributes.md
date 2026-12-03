---
id: attributes
title: Find it by its signs
prerequisites: []
kinds: [features, groups, choices]
picture: 100
solver: [features, groups]
questions: [fits-rules, how-many, odd-one-out, belongs, which-holder-fits, box-of]
read_off: []
answer: both
limits: {asks:box-of: {most: 0, until: 4}, things-in-all: 20}
---

## Idea
Made-up creatures stand on cards: each has a body of some shape and colour,
one to three eyes, horns or none, legs, spots or stripes, a hat, a tail. Or
baskets hold fruit. The learner finds the one that fits a description of two
or three signs at once, counts the cards that keep every sign, finds the card
that is not like the others, and finds which creature belongs to a group that
has a name ("These are Bips"). The olympiad step is to check every sign of the
description on every card, not only the first or the most striking one, and to
read a "no" sign ("no hat") as carefully as a "yes" sign. Counting things of
one kind is count-objects; here a card or a basket is chosen by several signs
together.

## The learner can
- name the signs of a creature: its colour, its eyes, its horns, its legs, its spots or stripes, a hat, a tail;
- check one sign on every card and cross out the cards without it;
- check two or three signs in turn, a "no" sign among them;
- count the cards that keep every sign of a description;
- find the card that differs from all the others in one sign they share;
- see what every creature of a named group has and the others do not, and find another one;
- find the basket whose fruit is just as the statement says;
- follow a tree of yes-or-no questions down to a box.

## Harder
- one sign → two signs → three signs
- only "yes" signs → a "no" sign among them ("no hat", "not red")
- four cards → five → six
- the odd one out by a sign that stands out → by a small sign, the colours all different as a distraction
- a named group told by one sign → by two signs together, one of which the others share
- the card asked of a description → a count of the cards → the box a tree sends a card to (difficulty 5)

## Examples
1. Difficulty 1. "Which creature has horns but no hat?"
   Picture: features — five cards A to E; the rules drawn beside them: horns ✓, hat ✗.
   A has horns and a hat; B has horns and no hat; C has a hat and no horns; D has
   neither; E has horns and a hat.
   Given: `{"ask": "fits-rules"}`, givens none; text options "A" to "E".
   Answer: B. Options: A, B, C, D, E.
   Trap: A and E (half-checked: saw the horns and not the hat); C (reversed-relation:
   took the signs the wrong way round, a hat and no horns); D (one-clue-only: kept only the "no hat" sign).
2. Difficulty 2. "How many creatures have spots and two eyes?"
   Picture: features — six cards: three with spots, two of them with two eyes;
   three with stripes, two of them with two eyes.
   Given: `{"ask": "how-many", "with": [{"feature": "pattern", "is": "spots"}, {"feature": "eyes", "is": 2}]}`,
   givens none; number options.
   Answer: 2. Options: 1, 2, 3, 4, 6.
   Trap: 3 (one-clue-only: counted every spotted card); 4 (one-clue-only: counted
   every card with two eyes); 1 (off-by-one: missed a card); 6
   (counted-the-picture-not-the-question: counted every card).
3. Difficulty 3. "Which creature is the odd one out?"
   Picture: features — five cards A to E of five colours, each with two eyes;
   A and E wear a hat; B and C have spots; every card has two legs but D, which
   has three.
   Given: `{"ask": "odd-one-out"}`, givens none; text options "A" to "E".
   Answer: D. Options: A, B, C, D, E.
   Trap: A (missed-case: did not see that E wears a hat too); B (missed-case:
   did not see that C has spots too); C and E (judged-by-look: chose by a
   bright colour, and every card has a colour of its own).
4. Difficulty 4. "These are Bips. These are not Bips. Which one is a Bip?"
   Picture: features — the group "Bips": three striped creatures with two eyes,
   of three colours; the group "Not Bips": a striped creature with three eyes and
   a spotted creature with two eyes; below them five picture options A to E, one
   creature each.
   Given: `{"ask": "belongs", "yes": "Bips", "no": "Not Bips"}`, givens none;
   picture options (`choices`), five features scenes of one creature each.
   Answer: C, striped with two eyes, green. Options: A to E.
   Trap: A (half-checked: striped with three eyes); B (half-checked: two eyes and
   spots); D (judged-by-look: the colour of a Bip, no stripes); E (one-clue-only:
   striped and with a hat, three eyes).
5. Difficulty 5. "Which basket holds three apples and no pears?"
   Picture: groups — baskets A to D: A holds 3 apples and 1 pear; B 2 apples and
   2 lemons; C 3 apples and 2 lemons; D 4 apples.
   Given: `{"ask": "which-holder-fits", "fits": [{"of": "fruit.apple", "count": 3}, {"of": "fruit.pear", "count": 0}]}`,
   givens none; text options "A", "B", "C", "D", "None of them".
   Answer: C. Options: A, B, C, D, None of them.
   Trap: A (ignored-condition: missed the "no pears"); D (off-by-one: counted four
   apples as three); B (half-checked: no pears but not three apples); None of them
   (missed-case: passed a basket by).

## Mistakes
- one-clue-only: checks one sign of the description and leaves the others out.
- half-checked: keeps one of two signs and not the other: horns but a hat as well.
- ignored-condition: drops the "no" of a sign, as if "no hat" said "a hat".
- judged-by-look: chooses by the colour or the sign that stands out, not by the signs asked.
- off-by-one: misses or adds one card or one fruit when it counts.
- missed-case: passes a card or a basket by without checking it.
- counted-the-picture-not-the-question: counts every card drawn, not those that keep the signs.
- reversed-relation: takes the box of "yes" for the box of "no" on a tree of questions.

## Ways
- mark-off: crosses out every card without the first sign, then every card without the next. Good for every description.
- point: points at each card and says its signs aloud before choosing. Good for a first try.
- try: checks each option against every sign of the description, one by one. Good with picture options.
- count-in-order: counts the cards that keep every sign row by row, so none is missed. Good for "how many".

## How to explain
Say the description as a list: "horns, yes; hat, no". Take the first sign and
cover every card without it with your finger. Then take the next sign and
cover again. The card left is the one. For the odd one out, look for a sign
every card has but one. For a named group, ask "what do all of these have that
none of those has?", then look for it below.

## Pictures
- features draws the statement picture: `cards`, each a creature with a `label`
  A to E or F and its signs — `color`, `body`, `eyes` 1 to 3, `mouth`, `horns`
  0 to 3, `legs` 0 to 6, `pattern`, `hat`, `tail`; `rules` beside them, each a
  sign with a tick to keep or a cross to avoid; or `groups`, each framed with a
  `title` such as "Bips" and "Not Bips"; or a `tree` of yes-or-no questions down
  to labelled boxes. Keep to at most six cards and at most three signs that
  differ between the cards, so that a child of six can check them.
- groups draws baskets or plates of fruit, each with a `label` A to D, for
  `which-holder-fits`; at most 20 things in all.
- choices draws picture options of `belongs`: five features scenes of one
  creature each, lettered A to E.
- The alt names every sign of every card; it never says which card keeps the
  rules, which is the odd one out, or what a group's rule is.
- Read-off: the topic has no read-off question. Every question keeps its key
  step — checking several signs on each card — out of both the picture and the
  alt.
- Never drawn: a tick on the right card, the rule of a group in words, a count.
  The solution picture draws the cards again with those that fail a sign crossed out.
- Every task shows its picture.

## Questions
- `fits-rules` (features): which card keeps every rule drawn beside the cards; question members none; givens none; reads every card and every rule; the answer {text} of the card's label, so text options "A", "B", …. None or two cards that fit prove nothing.
- `how-many` (features): how many cards keep every condition of `with`, one to three, each `{"feature", "is", "not"?}`; givens none; reads every card; the answer {number}, so number options.
- `odd-one-out` (features): the card that differs from all the others in a sign the others share; question members none; givens none; reads every card; the answer {text} of its label; where cards differ so in different signs it cannot be told, which the topic does not ask.
- `belongs` (features): which creature belongs to the group `yes` and not to `no`, by the rule of one or two signs that tells them apart; question members `yes`, `no` (the groups' titles), and `among` for a group of candidates, or none with picture options; givens none; reads every creature of the groups and the options; the answer {text} of a label, or {letter} of a picture option.
- `which-holder-fits` (groups): the one basket or plate whose things are exactly as `fits` says, each `{"of": <thing>, "count": n}`, a count of 0 for "no pears"; givens none; reads every group and its label; no basket, or two, has no answer and is refused; the answer {text} of the label, so text options "A", "B", … and "None of them" as a wrong option.
- `box-of` (features): the box the tree of questions sends the creature `card` to; question members `card`; givens none; reads the tree and the card; the answer {text} of the box's label.

## Not allowed
- more than six cards, or more than three signs in a description;
- a sign that a child cannot see at a glance: a creature's signs are drawn apart so that they can be counted;
- two cards that both fit, or a named group whose rule two different signs give with different answers;
- a "no" sign written as "not no" or two "no" signs in one sentence;
- more than 20 things in the baskets of `which-holder-fits`;
- `box-of` below difficulty 5;
- real animals sorted by how they look: the creatures are made up.
