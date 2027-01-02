---
paths:
  - "tools/tasks/gates/**"
  - "tools/tasks/schema/gates.schema.json"
  - "tools/tasks/prompts/**"
  - "tools/tasks/stamp*.ts"
  - "tools/tasks/learner*.ts"
  - "tools/tasks/record*.ts"
  - "tools/tasks/attempts*.ts"
  - "tools/tasks/schema/attempts.schema.json"
  - "sources/**"
---

# The gates of a module's tasks and the agents that write and judge them

In `tools/tasks/`, whose checks and packages are the rule [tasks](tasks.md):

- `gates/` are the gates G0–G18 of a module's tasks, by the thresholds of `sources/<module>/gates.json`, `schema/gates.schema.json`; `just tasks gates <module> [--topic <topic> [--agent <agent>]] [--json]` reports them, of one topic in seconds, and fails on a finding of a good task: a gate's threshold is an edit of `gates.json`, never of the code. A finding of a task that waits for the author is shown and fails nothing; G10, G11 and G17, which AI runs, are read from the task's `gates`, a result only on the digest of the task's present text; G17 holds only a module whose `gates.json` has `help_read` true, and grades 1 and 2 have not. G18 holds only a module whose `gates.json` has `types`, grade 6: the types of a topic, which a task names in `type` and its ID's number puts in turn, `gates/types.ts`; and G6 reads `reasons` of a task whose options give a side with a reason, `gates/reasons.ts`, by the words of `sides.ts`. The gates refuse what a build refuses: each problem the converter finds in a task is a finding of G7 in the converter's words, with module-kit on the PATH or without it. Which questions a topic reads off the picture, for G4 and G13, is its idea's `read_off`, a question by its name or with its condition, as `sources/<module>/module.md` says; its `limits` and `told` are for G15, its Mistakes are G1's traps.
- `prompts/` holds the instructions of the agents that work on a module's tasks: `write.md`, the writer's, for reference tasks and the pool; `blind.md`, the blind solve of G10, which sees only what the learner sees; `originality.md`, the check of G11 of originality and tone; `help.md`, the reading of G17 of the simpler case, the leading question and the solution beside the task whole. A change of `write.md` changes the digest a new task records; the tasks written before keep theirs.
- `stamp.ts`, `just tasks stamp <module> <file> [<id> ...]`, writes into `made.prompt` and `made.idea` of the tasks a writer has just put into a topic's file the sha256 of `prompts/write.md` and of the topic's idea; a task whose `made.idea` is not the idea's present digest is marked on the page, and no gate refuses it.
- `learner.ts`, `just tasks learner <module> --topic <topic> <folder>`, writes what the learner sees of each task of a topic, for the blind solve of G10: numbered folders, `001/`, … with `statement.txt`, `options.txt` and the converter's PNG, and the map of numbers to IDs and digests, `<folder>.map.json`, beside the folder and never in it; `--whole` adds the key and the texts that help, for G17, a view the blind solver is never given, and IDs after the folder choose the tasks. `record.ts`, `just tasks record <module> <results.json> --agent <agent> [--map <map.json>]`, writes the JSON the agents of `blind.md`, `originality.md` and `help.md` answer into `gates.blind`, `gates.originality` and `gates.help`, each with the digest of the text judged, or nothing when a result cannot be written; it is the only writer of `gates`.
- `attempts.ts` keeps the record of the attempts, `sources/<module>/attempts/<topic>.jsonl`, by `schema/attempts.schema.json`, only added to and never edited by hand: `gates --topic <topic> --agent <agent>` adds each new text of a task with what refused it, `record` each result of a gate AI runs, `just tasks spent` what an agent's run took; `just tasks attempts <module>` reports what a good task costs and what each gate refuses.
