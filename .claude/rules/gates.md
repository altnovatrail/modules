---
paths:
  - "tools/tasks/gates/**"
  - "tools/tasks/schema/gates.schema.json"
  - "tools/tasks/prompts/**"
  - "tools/tasks/stamp*.ts"
  - "tools/tasks/learner*.ts"
  - "tools/tasks/record*.ts"
  - "sources/**"
---

# The gates of a module's tasks and the agents that write and judge them

In `tools/tasks/`, whose checks and packages are the rule [tasks](tasks.md):

- `gates/` are the gates G0–G16 of a module's tasks, by the thresholds of `sources/<module>/gates.json`, `schema/gates.schema.json`; `just tasks gates <module> [--topic <topic>] [--json]` reports them, and fails on a finding of a good task: a gate's threshold is an edit of `gates.json`, never of the code. A finding of a task that waits for the author is shown and fails nothing; G10 and G11, which AI runs, are read from the task's `gates`, a result only on the digest of the task's present text. The gates refuse what a build refuses: each problem the converter finds in a task is a finding of G7 in the converter's words, with module-kit on the PATH or without it. Which questions a topic reads off the picture, for G4 and G13, is its idea's `read_off`, a question by its name or with its condition, as `sources/<module>/module.md` says; its `limits` and `told` are for G15, its Mistakes are G1's traps.
- `prompts/` holds the instructions of the agents that work on a module's tasks: `write.md`, the writer's, for reference tasks and the pool; `blind.md`, the blind solve of G10, which sees only what the learner sees; `originality.md`, the check of G11 of originality and tone. A change of `write.md` changes the digest a new task records; the tasks written before keep theirs.
- `stamp.ts`, `just tasks stamp <module> <file> [<id> ...]`, writes into `made.prompt` and `made.idea` of the tasks a writer has just put into a topic's file the sha256 of `prompts/write.md` and of the topic's idea; a task whose `made.idea` is not the idea's present digest is marked on the page, and no gate refuses it.
- `learner.ts`, `just tasks learner <module> --topic <topic> <folder>`, writes what the learner sees of each task of a topic, for the blind solve of G10: numbered folders, `001/`, … with `statement.txt`, `options.txt` and the converter's PNG, and the map of numbers to IDs and digests, `<folder>.map.json`, beside the folder and never in it. `record.ts`, `just tasks record <module> <results.json> --agent <agent> [--map <map.json>]`, writes the JSON the agents of `blind.md` and `originality.md` answer into `gates.blind` and `gates.originality`, each with the digest of the text judged, or nothing when a result cannot be written; it is the only writer of `gates`.
