---
id: averages
title: The mean
prerequisites: []
kinds: [bars, groups]
picture: 30
solver: [bars, groups]
questions: [value, in-each, mean, number-from-mean, count-from-mean]
read_off: []
answer: number
limits: {of-a-kind: 24, colours: 1, "asks:in-each": {most: 0, from: 3}, "asks:count-from-mean": {most: 0, until: 2}}
told:
  - {says: "shared out evenly", until: 2}
---

## Idea
The mean is what each would have if all were shared out evenly: 3, 5 and 10 are 18 together, so their mean is 6, though none of them is 6. The olympiad step is to go the other way at once: a mean tells a SUM. Four numbers with a mean of 7 are 28 together, whatever they are, so a story of means becomes a story of sums. A fifth number comes and the mean is 8: the sum is 5 × 8 = 40 now, and the new number is 12. The same is seen as a gap filled: it lifts the other four by 1 each, so it is 8 + 4 × 1 = 12.

Two groups come together: 2 children with a mean of 10 cards and 6 with a mean of 2 have 20 + 12 = 32 cards, 4 each, not 6, for the larger group pulls harder. Means of groups that share a member overlap, and their sums tell the shared one. Numbers that go up by the same step have the middle one for their mean. The hardest stories do not tell how many there are: then the change of the mean, once for each, tells it.

The topic is new in grade 5. It takes from grade 4 only that equal parts are shared and multiplied. Things that pass from one to another until all have the same, and amounts told by each other, are compare-groups'; how large or how small ONE of the numbers can be is largest-smallest's, for here every answer is one exact number; a mean speed is motion's.

## The learner can
- find the mean of a few numbers, and say what it means for them;
- turn a mean into a sum, with the right count, and a sum into a mean;
- find a number that joined, left or was changed from the sums before and after;
- put two groups together by their sums, and divide by how many there are in both;
- find a number that two groups share from three means;
- write a row of numbers with equal steps when its mean is told;
- find how many there were when one more changes the mean by a told amount;
- check by levelling: what lies over the mean fills what lies under it.

## Harder
- the mean of four or five numbers in sight (1) → the mean is told, one number hidden (1, 2) → two bars hidden, one told by the other (3)
- one joins, both means told (2) → one leaves, or one takes another's place (2, 3) → two leave, their mean asked (3) → one number was copied wrong, the right mean asked (3, 4)
- two groups told, the mean of all (2, 3) → the mean of all and of one group told, the other group's mean (3) → its count (4)
- three numbers by the means of each two of them (3) → the first three and the last three of five numbers (4)
- five numbers in a row, or five even ones, their mean told, the largest asked (2, 3) → the row told by the mean of its first three (4)
- one more joins, told by the change of the mean, how many there were (3, 4) → two "if" stories about the same next number (5)
- the word explained in the statement (1, 2) → used as known (3 to 5)
- of the 26 tasks about 9 of one that joins, leaves or changes, 6 of two groups, 4 of numbers in sight, 4 of rows and overlaps, 3 of a count.
- things to change the story: points in rounds, pages in a week, passengers in boats, heights of towers of blocks, eggs in nests, litres of rain, chestnuts, ages in a dance group and its teacher, lengths of ribbons, seeds in pods, minutes of songs, visitors of a small museum.

## Examples
1. **Difficulty 1.** "The bars show how many pages Noa reads on four days. The dashed line stands at the mean. The mean is what each day would have if all the pages were shared out evenly. What is the mean?"
   Picture: `bars` — "Mon" 12, "Tue" 24, "Wed" 10, "Thu" 18, each one part with its number; the member `mean`, a dashed line across the four, "?". Solution's: "All" of parts 12, 24, 10, 18 over "Even" of four parts 16, a line through their right ends.
   Answer: 16 (12 + 24 + 10 + 18 = 64, 64 ÷ 4 = 16).
   Options: 12, 16, 17, 32, 64.
   Trap: 12 (number-from-text: gives the pages of Monday); 17 (wrong-operation: adds the longest and the shortest day and halves); 32 (parts-miscounted: shares 64 by 2, not by the 4 days); 64 (stopped-early: gives all the pages).
   Given: solver `bars`, `{"ask": "value"}`, givens none. The solution's scene with "?" on the first of the 4 equal parts proves the same key.
2. **Difficulty 2.** "Kai plays 5 rounds of a game, and his mean score is 8 points. The mean is what each round would bring if all his points were shared out evenly. After round 6 his mean score is 9 points. How many points does Kai get in round 6?"
   No picture. Hidden scene: `bars` — "5 rounds" five parts 8 and a part "?"; "6 rounds" six parts 9; a line through their right ends. The solution draws it.
   Answer: 14 (5 × 8 = 40 points before, 6 × 9 = 54 after, 54 − 40 = 14).
   Options: 5, 9, 10, 14, 54.
   Trap: 5 (parts-miscounted: takes 9 five times for the sum after, 45 − 40); 9 (number-from-text: gives the new mean); 10 (mean-of-means: looks for a number that makes 9 with 8 alone); 54 (stopped-early: gives all the points of 6 rounds).
   Given: solver `bars`, `{"ask": "value"}`, givens none.
3. **Difficulty 3.** "Eight boats cross a lake. In the 5 small boats the mean number of people is 6. In the 3 large boats the mean number of people is 14. What is the mean number of people in all 8 boats?"
   No picture. Hidden scene: `bars` — "Boats" five parts 6 and three parts 14; "Even" one unit "?" and 7 units; a line through their right ends. The solution draws it.
   Answer: 9 (5 × 6 = 30 and 3 × 14 = 42, together 72 people, 72 ÷ 8 = 9).
   Options: 9, 10, 20, 24, 72.
   Trap: 10 (mean-of-means: halves 6 + 14, though the groups are not equally large); 20 (wrong-operation: adds the two means); 24 (parts-miscounted: shares 72 by the 3 large boats); 72 (stopped-early: gives all the people).
   Given: solver `bars`, `{"ask": "value"}`, givens none; as facts alone: solver `groups`, `{"ask": "mean", "of": ["small", "large"]}`, givens `{"groups": {"small": 5, "large": 3}, "means": [{"of": ["small"], "is": 6}, {"of": ["large"], "is": 14}]}`.
4. **Difficulty 4.** "Five towers of blocks stand in a row. The mean height of all five towers is 24 blocks. The mean height of the first three is 20 blocks, and that of the last three is 29 blocks. How many blocks high is the middle tower?"
   No picture and no scene. Solution's: `bars` — "Threes" a part 60 and a part 87; "All" a part 120 and a part 27; a line through their right ends.
   Answer: 27 (3 × 20 = 60 and 3 × 29 = 87 hold the middle tower twice, 60 + 87 = 147; all five are 5 × 24 = 120; 147 − 120 = 27).
   Options: 24, 27, 33, 49, 147.
   Trap: 24 (number-from-text: takes the mean of all for the tower in the middle); 33 (answered-other-question: gives the first two towers together, 120 − 87); 49 (wrong-operation: adds the means 20 and 29); 147 (stopped-early: gives the two threes together).
   Given: solver `groups`, `{"ask": "number-from-mean", "of": ["middle"]}`, givens `{"groups": {"first": 2, "middle": 1, "last": 2}, "means": [{"of": ["first", "middle", "last"], "is": 24}, {"of": ["first", "middle"], "is": 20}, {"of": ["middle", "last"], "is": 29}]}`.
5. **Difficulty 5.** "Lin has played some games and looks at her mean score. If she gets 24 points in the next game, her mean for all the games will be 14. If she gets 6 points in it, her mean will be 11. What is her mean score now?"
   No picture and no scene. Solution's: `bars` — "Good" a part 60 and a part 24, "Other" a part 60 and a part 6, a brace 18 between the ends.
   Answer: 12 (24 − 6 = 18 points more lift the mean by 14 − 11 = 3, so there are 18 ÷ 3 = 6 games with the next one; 6 × 14 = 84, 84 − 24 = 60 points now in 5 games, 60 ÷ 5 = 12).
   Options: 6, 10, 12, 15, 60.
   Trap: 6 (answered-other-question: gives how many games there will be); 10 (parts-miscounted: shares the 60 points by 6 games); 15 (wrong-operation: adds 24 and 6 and halves); 60 (stopped-early: gives the points she has).
   Given: solver `groups`, `{"ask": "mean", "of": ["played"]}`, givens `{"groups": {"played": "?", "good": 1, "other": 1}, "means": [{"of": ["good"], "is": 24}, {"of": ["other"], "is": 6}, {"of": ["played", "good"], "is": 14}, {"of": ["played", "other"], "is": 11}]}`.

## Mistakes
- mean-of-means: adds two means and halves, though one group is larger, or though one of them stands for a single number.
- parts-miscounted: multiplies or shares by the count of before when one has joined or left, or by the count of one group.
- stopped-early: gives the sum, or a sum of two groups, and does not go on.
- wrong-operation: adds the means, or takes the middle of the largest and the smallest.
- number-from-text: gives one of the means told, or a number of the picture.
- answered-other-question: gives the count for the mean, or the numbers beside the one asked.

## Ways
- sum-from-mean: multiplies each mean by how many it is of, and works with the sums. The topic's own way.
- draw-bars: draws the numbers end to end over as many equal parts, or cuts off what stands over the mean and fills the gaps with it.
- make-a-table: writes a line for each moment or group: how many, the mean, the sum.
- one-first: asks by how much the mean of each one rises, and then how much that is for all.
- try: takes a likely number, works out the new mean, and corrects.

## How to explain
A mean says little about each number, but it knows all of them together. So change every mean into a sum first: multiply it by how many numbers it is of. Write how many, the mean and the sum side by side, with a line for each part of the story. Then compare the sums and never the means. Before you multiply, count again: did one join or leave? When two groups come together, add their sums and count everybody. At the end look at the bars: what stands over the mean must just fill the gaps under it.

## Pictures
- `bars` shows two to five bars with whole numbers of at most three digits, or a bar with "?", and the dashed line of the mean across them, with its number or with "?". One thing alone is asked. Two bars may be equal units, one of them with a part more. The library takes 5 bars and 8 parts in a bar, a name of at most 8 characters.
- A bar with "?" is drawn to its true length, as the line is, so a child can measure it by eye. Where a hidden bar is asked, at least two wrong options lie near the key, on the same side of the line and of every numbered bar as the key.
- `groups` shows three to five baskets, boxes, jars or plates with 1 to 24 like things in each, two of them side by side on a phone: how many would each hold if all were shared out evenly. It is for difficulties 1 and 2, in at most 3 tasks; no basket may show as many things as the key.
- Of the 26 tasks 8 show a picture: all of difficulty 1, three of 2, one or two of 3. There a picture carries the numbers, and the statement does not repeat them.
- What stays out: the sum, the count of the numbers, two bars end to end with a line through their ends, a gap over the line with its number. All of these are the way, and the solution's picture draws them.
- A hidden scene holds each number of the story as a part, as if all of a group were equal to their mean, up to 8 of them; larger counts have no scene, and the solver reads the facts alone.
- Nothing is read off: the picture's words name the bars, their numbers and the line, never the mean that is asked.

## Questions
- `value` (bars): the number the one "?" stands for; question members none; givens none; answers `{number}`; refused when the numbers leave it open or a number or a line shown is not needed. Beside `bars` the picture takes the member `mean`, `{"label": 16}` or `{"label": "?"}`: a dashed line down across all its bars at their mean, the label at its foot, which says that all the bars together are the label times the number of bars. It goes with 2 to 5 bars, with no `after`, no `offset` and no dashed part; the facts must give a whole mean, and the picture holds one "?" in all. The words say "A dashed line stands at the mean of the 4 bars and shows 16". Examples: 12, 24, 10, 18 and the line "?" give 16; 14, 26, 17, a bar of one unit, a bar of one unit and 5 with a brace "?", and the line 20 give 24; one unit and 0, 2, 4, 6, 8 more with the line 24 and "?" on the last give 28.
- `value` without the line at the mean: numbers end to end over equal parts with one line through the right ends, as in the second and the third example — a line at the left ends, where the bars start level anyway, is refused as not needed; a number copied wrong — one unit 52 and 8 units, a move of 27 away, after it one unit "?" and 8 units: 49.
- `in-each` (groups): `{"ask": "in-each", "into": 4}` with no `in` counts the things of all the holders and shares them by `into`, here the number of holders, or one more for an empty holder that the words alone add, since the picture draws empty ones only two or more at a time; answers `{number}`; a rest is refused. Example: baskets of 7, 12, 4 and 9 give 8.
- The three questions below read no scene. Their givens: `groups`, a mapping of 1 to 4 names to how many numbers each holds, 1 to 1000, one of them at most "?"; `means`, 1 to 5 facts `{"of": [names], "is": 1 to 10 000}`, the mean of all the numbers of the named groups together. A name has at most 20 characters, a single number is a group of 1. The sums and the unknown count are solved exactly; `of` in the question names 1 to 4 groups, none twice. Not proved: an answer the facts leave open, an answer or a "?" that comes out not whole or below 1, an answer over 1 000 000, a group whose numbers would make less than 0. Refused: a name that is not in `groups`, a group no fact names, a fact the answer holds without, two facts of the same groups, facts that contradict each other, a scene.
- `mean` (groups): the mean of all the numbers of the groups `of`; answers `{number}`; refused where a fact tells that very mean. Examples: the third and the fifth; `{"a": 1, "b": 1, "c": 1}` with means 10 of a and b, 14 of b and c, 12 of a and c, of all three: 12.
- `number-from-mean` (groups): what the numbers of the groups `of` add up to, so for a group of 1 that number itself; answers `{number}`. Examples: the fourth; `{"left": 9, "gone": 1}` with means 30 of left and 32 of both, of gone: 50.
- `count-from-mean` (groups): how many numbers the one group of "?" holds, `of` naming it; answers `{number}`; refused where that group has no "?". Example: `{"dancers": "?", "teacher": 1}` with means 11 of dancers, 41 of teacher, 13 of both: 14.
- What no solver proves, the words tell: that the count and the scores are of the same games, and that nobody else came or left.

## Not allowed
- a mean that is not whole, in the story or on the way; a decimal, a number below zero, "average", which also means "usual";
- the largest or the smallest a number can be, "at least", "at most": largest-smallest's;
- a mean speed, or a mean price of a mixture told by the kilogram; a mean told as a percent;
- the mean asked of five numbers that the statement lists, at difficulty 3 or more: it is a sum and no olympiad step;
- what a mean is, told after difficulty 2; `in-each` after difficulty 2, `count-from-mean` before difficulty 3;
- the words "find the sum first", "multiply", or a table of counts and sums in the statement;
- a letter for a number, an equation, a formula for the mean;
- more than three groups told apart in the words, more than four means, more than two "if" stories;
- marks of a child that shame, a weight or a height of a child, a child who pulls the mean down: rounds, blocks, eggs and boats carry the story.
