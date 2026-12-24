import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { addLines, costs, type Line, main, readAttempts } from "./attempts.ts";
import { digestOf } from "./review.ts";
import { gatedSource, reviewed, sourceTask } from "./testing.ts";

const DAY = "2026-12-24";
const by = { agent: "a model", date: DAY };
const first = "a".repeat(64);
const second = "b".repeat(64);

/** The record of two tasks, one good and one waiting: three texts, and a run of the writer. */
const RECORD: Line[] = [
  {
    what: "attempt",
    task: "pear-apple",
    digest: first,
    ...by,
    refused: { G3: ["No key."], G5: ["Long."] },
  },
  { what: "attempt", task: "pear-apple", digest: second, ...by, refused: {} },
  { what: "attempt", task: "late", digest: first, ...by, refused: { G5: ["Long."] } },
  { what: "judged", task: "pear-apple", digest: second, gate: "G10", passed: true, ...by },
  {
    what: "judged",
    task: "late",
    digest: first,
    gate: "G10",
    passed: false,
    ...by,
    note: "Chose B.",
  },
  { what: "spent", work: "write", ...by, tokens: 9000, tool_uses: 40, seconds: 600 },
  { what: "spent", work: "blind", ...by, tokens: 1000 },
];

function recorded(t: { after: (fn: () => void) => void }) {
  const task = sourceTask();
  const folders = gatedSource(
    t,
    { balance: [task, sourceTask({ id: "late" })] },
    { approved: false },
  );
  reviewed(folders.source, [task]);
  addLines(folders.source, "balance", RECORD.slice(0, 3));
  addLines(folders.source, "balance", RECORD.slice(3));
  return folders;
}

test("a topic's record is a file of its own, a line for each entry, only added to", (t) => {
  const { source } = recorded(t);
  const path = join(source, "attempts", "balance.jsonl");
  assert.equal(
    readFileSync(path, "utf8"),
    RECORD.map((line) => `${JSON.stringify(line)}\n`).join(""),
  );
  assert.deepEqual(readAttempts(source, "balance"), RECORD);
  assert.deepEqual(readAttempts(source, "coins"), []);
  addLines(source, "coins", []);
  assert.deepEqual(readAttempts(source, "coins"), []);
});

test("a line the schema refuses is neither written nor read", (t) => {
  const { source, module } = recorded(t);
  const path = join(source, "attempts", "balance.jsonl");
  const before = readFileSync(path, "utf8");
  const wrong = { what: "spent", work: "write", ...by, tokens: -1 } as Line;
  assert.throws(() => addLines(source, "balance", [RECORD[0]!, wrong]), /\/tokens: must be >= 0/);
  assert.equal(readFileSync(path, "utf8"), before);
  writeFileSync(path, `${before}\n{\n{"what":"guess","agent":"a","date":"${DAY}"}\n`);
  const refused = main(["report", source, module]);
  assert.equal(refused.status, 1);
  assert.match(refused.err, /^attempts\/balance\.jsonl:9: /);
  assert.match(refused.err, /\nattempts\/balance\.jsonl:10: \//);
});

test("the report counts the texts, the refusals of each gate and the tokens of a good task", (t) => {
  const { source, module } = recorded(t);
  const { topics, all } = costs(source, module);
  assert.deepEqual(topics, [{ topic: "balance", ...all }]);
  const { gates, ...rest } = all;
  assert.deepEqual(rest, {
    tasks: 2,
    good: 1,
    attempts: 3,
    tried: 2,
    tokens: 10000,
    works: { write: 9000, blind: 1000 },
  });
  assert.deepEqual(gates.G3, { judged: 3, refused: 1 });
  assert.deepEqual(gates.G5, { judged: 3, refused: 2 });
  assert.deepEqual(gates.G10, { judged: 2, refused: 1 });
  assert.equal(gates.G11, undefined, "a gate that judged nothing is not in the report");
  assert.equal(gates.G9, undefined, "a gate of the pool judges no task");
  addLines(source, "balance", [
    { what: "attempt", task: "raw", digest: first, ...by, refused: { G0: ["No key."] } },
    { what: "attempt", task: "raw", digest: second, ...by, refused: { G2: ["Not drawn."] } },
  ]);
  const more = costs(source, module).all.gates;
  assert.deepEqual(
    ["G0", "G2", "G3", "G5"].map((gate) => more[gate as "G0"]!.judged),
    [5, 4, 3, 4],
    "a gate counts the texts that reached it",
  );
  writeFileSync(
    join(source, "attempts", "balance.jsonl"),
    RECORD.map((line) => `${JSON.stringify(line)}\n`).join(""),
  );
  const { out, status } = main(["report", source, module]);
  assert.equal(status, 0);
  assert.match(
    out,
    /\nbalance\s+2\s+1\s+3\s+1\.5\s+10000\s+10000 {2}G3 1, G5 2, G10 1\nall\s+2\s+1\s+3 /,
  );
  assert.match(out, /\nG5\s+3\s+2\s+67% {2}reading\n/);
  assert.match(out, /\nTokens by work: write 9000, blind 1000\n$/);
  const json = main(["report", source, module, "--json", "--topic", "balance"]);
  assert.deepEqual(JSON.parse(json.out), { module: "test-module", topics, all });
});

test("a report of no record says so, and one of no tokens and no good task divides by nothing", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] }, { approved: false });
  assert.equal(main(["report", source, module]).out, "test-module: no attempt is recorded yet\n");
  assert.equal(
    main(["report", source, module, "--topic", "balance"]).out,
    "balance: no attempt is recorded yet\n",
  );
  addLines(source, "balance", [
    { what: "attempt", task: "pear-apple", digest: digestOf(sourceTask()), ...by, refused: {} },
  ]);
  const { out } = main(["report", source, module]);
  assert.match(out, /\nbalance\s+1\s+0\s+1\s+1\.0\s+0\s+-\s+-\n/);
  assert.doesNotMatch(out, /Tokens by work/);
});

test("what an agent's run spent is added to its topic", (t) => {
  const { source } = gatedSource(t, { balance: [sourceTask()] });
  const run = ["spent", source, "--topic", "balance", "--agent", "a model", "--work", "write"];
  assert.deepEqual(main([...run, "--tokens", "120", "--tool-uses", "3", "--seconds", "9"], DAY), {
    out: "attempts/balance.jsonl: 120 tokens of a model, write\n",
    err: "",
    status: 0,
  });
  main([...run, "--tokens", "80"], DAY);
  const line = { what: "spent", work: "write", ...by };
  assert.deepEqual(readAttempts(source, "balance"), [
    { ...line, tokens: 120, tool_uses: 3, seconds: 9 },
    { ...line, tokens: 80 },
  ]);
  assert.equal(
    main([...run, "--tokens", "12k"]).err,
    "attempts: --tokens is a whole number, not 12k\n",
  );
  const elsewhere = run.map((arg) => (arg === "balance" ? "dice" : arg));
  assert.equal(
    main([...elsewhere, "--tokens", "1"]).err,
    "attempts: the source has no topic dice\n",
  );
  writeFileSync(join(source, "topics", "dice.md"), "");
  assert.equal(main([...elsewhere, "--tokens", "1"], DAY).status, 0, "an idea alone is a topic");
});

test("a run gives its usage", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  const script = join(import.meta.dirname, "attempts.ts");
  mkdirSync(join(source, "attempts"));
  for (const args of [
    [],
    ["draw"],
    ["report", source],
    ["report", source, module, "--topic"],
    ["spent", source, "--topic", "balance", "--agent", "a", "--work", "write"],
    ["spent", source, module, "--topic", "balance", "--tokens", "1"],
    ["spent", source, "--day", "x"],
  ])
    assert.equal(main(args).status, 2, args.join(" "));
  const run = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(run.status, 2);
  assert.match(run.stderr, /^usage: attempts\.ts report /);
});
