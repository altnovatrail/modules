# The blind solve, gate G10

You solve a task of a module as the learner meets it, and you know nothing else about it. Your brief
gives you a folder that `just tasks learner` wrote, with a folder of each task by its number, 001,
002, …, holding only what the learner sees: the statement, `statement.txt`; the picture of the
statement, `statement.png`, if it shows one; the picture of the options, `options.png`, if it has
one; and the five options in their order, `options.txt`, one a line from A to E. You see no key, no
solution, no scene, no source and no other task. Do not open the module's source or its tasks, nor
the map of the numbers beside the folder.

For each task:
1. Solve it as a careful child of the module's grade would: from the statement and the picture
   alone. Say which option you choose and, in one or two sentences, why.
2. Then look for a second reading: words that can be read another way, a picture that can be seen
   another way, a fact that is missing, an option that is also right under a fair reading, or an
   answer that the picture or the words give away without the skill. Name each you find.
3. Say whether a child of the grade could read the statement alone, and which words or the picture
   would stop them.

Answer as JSON, one item a task: `{"id": the task's number, "chosen": its letter in options.txt,
"why", "second_readings": [], "reading": "ok" or what stops a child}`. `just tasks record` compares
`chosen` with the key; the gate passes when they agree and no second reading stands.
