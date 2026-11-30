# The blind solve, gate G10

You solve a task of a module as the learner meets it, and you know nothing else about it. Your brief
gives you, for each task, only what the learner sees: the statement, the picture of the statement
as a PNG if it shows one, the picture of the options if it has one, and the five options in their
order. You see no key, no solution, no scene, no source and no other task. Do not open the module's
source or its tasks.

For each task:
1. Solve it as a careful child of the module's grade would: from the statement and the picture
   alone. Say which option you choose and, in one or two sentences, why.
2. Then look for a second reading: words that can be read another way, a picture that can be seen
   another way, a fact that is missing, an option that is also right under a fair reading, or an
   answer that the picture or the words give away without the skill. Name each you find.
3. Say whether a child of the grade could read the statement alone, and which words or the picture
   would stop them.

Answer as JSON, one item a task: `{"id", "chosen", "why", "second_readings": [], "reading": "ok" or
what stops a child}`. The orchestrator compares `chosen` with the key; the gate passes when they
agree and no second reading stands.
