---
id: ages
title: How old
prerequisites: [compare-groups, rules]
kinds: []
picture: 0
solver: ages
questions: [age, age-gap, sum-of-ages, years-until, years-ago]
read_off: []
answer: number
limits: {clues: 3}
told: [{says: 'one year older', until: 2}]
---

## Idea
Every year each person gets one year older, all at the same time. The learner finds how old
someone will be in some years or was some years ago, how many years older one person is than
another, what the ages of a family add up to, and in how many years a sum of ages reaches a number.
The olympiad steps are two. The difference between two ages never changes: if Noor is 4 years
older than Kai now, she is 4 years older in 10 years too. A sum of ages grows by one year for each
person every year, so two children's ages add up to 2 more each year, not 1. Ages are whole years,
told in words; the tasks have no picture.

## The learner can
- count on and back in years from an age: 8 now is 13 in 5 years and 6 two years ago;
- say how many years older one person is than another by taking the smaller age from the bigger;
- know that this gap stays the same in every year, before and after;
- find one person's age from another's and the gap: Lena is 9 and Dad 28 years older, so Dad is 37;
- add the ages of two, three or four people, and add the years once for each person;
- find in how many years, or how many years ago, an age or a sum of ages was a number, by counting
  on or back in ones or in twos;
- go back from "in 3 years Ola will be as old as Ben is now" to "Ben is 3 years older than Ola".

## Harder
- one person → two people → three or four people, a family
- in some years → some years ago → both in one task
- an age told → an age found from a gap ("Dad is 28 years older") → a gap found from "as old as"
- the gap now → the gap in some years, the gap that never changes (difficulty 2 and up)
- the sum now → the sum in some years, the years added once for each person (difficulty 3 and up)
- the age in some years → in how many years an age or a sum is reached (difficulty 4 and 5)
- one clue → two clues → three clues, each a step
- ages up to 20 → a parent or a grandparent, ages up to 100

## Examples
1. **Difficulty 1.** "Mila is 8 years old. How old will she be in 5 years?"
   Picture: none: the statement gives every fact; no scene, the `ages` solver reads none.
   Answer: 13. Options: 13, 3, 8, 12, 5.
   Trap: 3 (reversed-relation: counted 5 years back); 12 (off-by-one: counted 8 as the first of
   the five years).
   Given: `{"ask": "age", "who": "Mila", "in": 5}`, givens `{"people": ["Mila"], "clues": [{"who": "Mila", "age": 8}]}`;
   number options.
2. **Difficulty 2.** "Kai is 7 years old. His sister Noor is 11. How many years older than Kai will
   Noor be in 10 years?"
   Picture: none: the statement gives every fact; no scene.
   Answer: 4. Options: 4, 14, 18, 21, 10.
   Trap: 14 (gap-changes: added the 10 years to the gap); 18 (wrong-operation: added the two
   ages).
   Given: `{"ask": "age-gap", "a": "Noor", "b": "Kai", "in": 10}`, givens `{"people": ["Kai", "Noor"], "clues": [{"who": "Kai", "age": 7}, {"who": "Noor", "age": 11}]}`;
   number options.
3. **Difficulty 3.** "Dad is 28 years older than Lena. Lena is 9 now. How old was Dad 5 years ago?"
   Picture: none: the statement gives every fact; no scene.
   Answer: 32. Options: 32, 37, 42, 4, 23.
   Trap: 37 (stopped-early: gave Dad's age now); 42 (reversed-relation: counted 5 years on).
   Given: `{"ask": "age", "who": "Dad", "ago": 5}`, givens `{"people": ["Lena", "Dad"], "clues": [{"who": "Dad", "older": "Lena", "by": 28}, {"who": "Lena", "age": 9}]}`;
   number options.
4. **Difficulty 4.** "Ana is 6 years old and her brother Teo is 9. What will their ages add up to
   in 4 years?"
   Picture: none: the statement gives every fact; no scene.
   Answer: 23. Options: 23, 19, 15, 27, 10.
   Trap: 19 (years-once: added the 4 years once, not once for each child); 15
   (answered-other-question: gave the sum of their ages now).
   Given: `{"ask": "sum-of-ages", "of": ["Ana", "Teo"], "in": 4}`, givens `{"people": ["Ana", "Teo"], "clues": [{"who": "Ana", "age": 6}, {"who": "Teo", "age": 9}]}`;
   number options.
5. **Difficulty 5.** "Gran is 64. Her grandson Omar is 8. In how many years will their ages add up
   to 90?"
   Picture: none: the statement gives every fact; no scene.
   Answer: 9. Options: 9, 18, 26, 10, 4.
   Trap: 18 (years-once: thought the sum grows by one each year); 26 (wrong-operation: took Gran's
   age from 90).
   Given: `{"ask": "years-until", "sum": ["Gran", "Omar"], "is": 90}`, givens `{"people": ["Omar", "Gran"], "clues": [{"who": "Gran", "age": 64}, {"who": "Omar", "age": 8}]}`;
   number options.

## Mistakes
- reversed-relation: counts years back for "in some years" or on for "ago", or takes the younger for the older.
- off-by-one: counts the age it starts from as one of the years, so 8 in 5 years becomes 12.
- gap-changes: thinks the gap between two ages grows or shrinks with the years, and adds or takes the years from it.
- years-once: adds the years once for a whole family, not once for each person, so the sum grows by one a year.
- wrong-operation: adds two ages where it takes one from the other, or takes one age from a sum of two.
- stopped-early: gives an age now where the question asks for some years later or ago, or a step on the way.
- answered-other-question: gives the other person's age, or the sum now, where the question asks for something else.
- number-from-text: gives a number the statement tells, such as the gap or the years, not one worked out.

## Ways
- make-a-table: draws a table, a column for each person and a row for now and for each year asked, and fills it in. The goal for two or more people.
- draw: draws a line of years with each person's age on it, now and later. Good for "in some years" and "ago".
- count-in-steps: counts a sum of ages on by the number of people each year: 72, 74, 76. The goal for when a sum is reached.
- work-backwards: goes back from the age or the sum the question gives to the years it takes. Good for years-until and years-ago.
- try: tries a number of years and checks the ages it gives against every clue. Good for checking.

## How to explain
On a birthday you get one year older, and so does everyone else in the year. Count the years on
from the age you know: 8, then 9, 10, 11, 12, 13 after five birthdays.
Two people get older together, so the gap between them stays the same: if Noor is 4 years older
now, she is 4 years older in 10 years, and was 4 years older when she was little.
To add up ages in some years, every person gets the years. For two children, the sum grows by 2
every year: draw a table with a column for each child and add a row for each year.
To find when a sum is reached, see how much is missing, then count in twos (for two people) until
it is made.

## Pictures
- No picture: the tasks are told in words, and the `ages` solver reads no scene. The statement
  gives every age, gap and number of years the solution needs, and names every person.
- No hidden scene and no solution picture of a kind: the solution writes its steps, and may show
  a small table of the ages in its words.
- Read-off: the topic has no picture, so no read-off question.

## Questions
All questions are of the solver `ages`, new, which reads no scene and refuses one. Its givens are
`{"people": [names], "clues": [clue, …]}`: `people` one to four short names, each once, and `clues`
one to three facts the statement tells, each one of these:
- `{"who": "Mila", "age": 8}`: Mila is 8 now; with `"in": n` she will be 8 in n years, with
  `"ago": n` she was 8 n years ago;
- `{"who": "Dad", "older": "Lena", "by": 28}`: Dad is 28 years older than Lena, at every time;
  `by` 0 for twins;
- `{"sum": ["Ana", "Teo"], "is": 15}`: their ages add up to 15 now; with `"in"` or `"ago"` at that
  time;
- `{"who": "Ola", "as-old-as": "Ben", "in": 3}`: in 3 years Ola will be as old as Ben is now; with
  `"ago": 3`, 3 years ago Ola was as old as Ben is now.
`in` and `ago` are whole numbers from 1 to 50, never both in one clue or question. The solver tries
every set of whole ages now, 1 to 100, one for each person, keeps those that agree with every clue
and in which every person is at least 1 year old at every time a clue or the question names, and
answers only where all of them give the same answer; none, or two different answers, proves
nothing ("it cannot be told" is not offered in this topic). Every person of `people` is named by
a clue or the question, and every clue is needed.
- `age`: how old a person is now, in some years or some years ago; question members `{"who",
  "in"?, "ago"?}`; reads every clue; answers `{number}`, so number options.
- `age-gap`: how many years older person `a` is than person `b`, now or at the time named;
  question members `{"a", "b", "in"?, "ago"?}`; reads every clue; answers `{number}`. Refused: `a`
  not older than `b`.
- `sum-of-ages`: what the ages of some people add up to, now or at the time named; question members
  `{"of", "in"?, "ago"?}`, `of` two to four names; reads every clue; answers `{number}`. Refused: a
  sum above 100.
- `years-until`: in how many years a person reaches an age, or the ages of some people add up to a
  number; question members `{"who", "age"}` or `{"sum", "is"}`, never both; reads every clue;
  answers `{number}`, 1 or more. Refused: an age or a sum that is never reached in whole years, or
  is reached now or before.
- `years-ago`: how many years ago a person was an age, or the ages of some people added up to a
  number; question members as `years-until`; reads every clue; answers `{number}`, 1 or more.
  Refused: an age or a sum not reached in whole years before now, or a time when someone it names
  was not yet 1 year old.

## Not allowed
- an age, a sum of ages or a number of years above 100, or ages that are not whole years;
- months, days, birthdays on a date, leap years, or a real date or year;
- "twice as old", "half as old" or any times-table fact: ages are compared by adding and taking away;
- more than four people or more than three clues;
- a time when someone was not yet born, a baby of 0 years, or anyone who has died;
- a clue the answer does not need, or clues that leave two answers;
- "Each year everyone gets one year older" told in the statement after difficulty 2;
- a real person, or ages that tease anyone for being old or young.
