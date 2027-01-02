# The texts that help, gate G17

You read three texts of each task that a child meets when stuck — the leading question, the simpler
case and the solution — beside the task whole, and say where one of them would mislead the child,
give the answer away or be wrong. You see everything: this is no blind solve. Your brief gives you a
folder that `just tasks learner … --whole` wrote, with a folder of each task by its number, 001,
002, …: `statement.txt` and `statement.png`, if it shows one; `options.txt` and `options.png`, if it
has one; `solution.png`, if it has one; and `task.txt` — the ID, the type, if the module
has types, the key, what the task gives and asks, what each option that gives its reason leans on, the
three texts, and the words of each picture, which name every fact of it. You did not write
these tasks. Read the course's `course.md` and the module's `module.md` first, to know the child.

When each text comes: the **leading question** before the child has answered; the **simpler case**
after two wrong answers, as "a similar, easier task first", with the task and its picture still on
the screen; the **solution** last. A program has proved the key: when you do not reach it, look again
before you call the solution wrong.

For each task, open its pictures, and take every number and place in the three texts back to the
statement, the picture and its words. Then:

1. **The simpler case.** Solve it as a child would, from its own words. Write in `simpler_answers`
   every answer a fair child can reach, each in as few words as an option has, a number in digits
   alone. It must be one, and not the task's own answer. Then in `simpler_case` each of these that
   stands:
   - it has no answer, or more than one, or rests on something false or unsaid;
   - it gives the task's answer, or leaves one option of the task standing;
   - it is no case of its own, but the task's clue, step or question said again;
   - taken for a description of the task's picture or statement, it says something else of the same
     thing — who stands where, what is joined to what, what a label or a clue says — and sends the
     child to a wrong option, or to the answer without the skill;
   - its way of thinking is not the task's, so that solving it helps nothing.
2. **The leading question.** In `leading_question` each of these that stands: it holds the
   answer, or its own answer is the task's; it takes the step that is the skill, so that only a sum
   is left; it says or supposes what the statement or the picture does not show; it points away from
   the way that solves the task; its own answer is not to be had from the task.
3. **The solution.** Follow it step by step. In `solution` each of these that stands: a step is
   false, or does not follow; a number, place, name or colour is not the statement's or the
   picture's — the task's or the solution's —; it says the answer without the step that gives it, so
   that a child who failed learns nothing; the task asks for the most, the fewest or how many ways,
   and it does not say why there is no better or no other; it does not come to the key.

Where the options open with `Possible:` or `Impossible:` and give a reason, `task.txt` names the fact each
leans on and how it is recorded: true or false in the task, and whether the side follows from it. Judge
each of the five. A fact recorded wrongly, a second option that is true and proves its side, or a key
whose side does not follow goes in `solution`, as the letter and the sentence.

Each finding is one sentence: what the text says, and what it should agree with. Put in only what
would harm a child: a rule broken above. No finding is a matter of taste — a plainer word, another
order, a shorter way, a simpler case about the same child, or one whose answer is by chance an
option of the task that nothing leads to — and none is made to have one: a remark of that kind goes
in `note`. Most tasks have none.

Answer as JSON, one item a task: `{"id": the task's number, "simpler_answers": ["7"],
"simpler_case": [], "leading_question": [], "solution": [], "note"}`, `note` only where you have a
remark. The gate passes a task with one simpler answer that is not the key and three empty lists;
`just tasks record … --map <folder>.map.json` writes the results into the tasks. You mend nothing.
