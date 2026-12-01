import assert from "node:assert/strict";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  canonical,
  digestOf,
  fileVerdict,
  REVIEW,
  readReviews,
  statusOf,
  type Verdict,
} from "./review.ts";
import { SourceError } from "./source.ts";
import { sourceTask, temporary } from "./testing.ts";

test("the canonical JSON sorts the members of every object and has no white space", () => {
  assert.equal(
    canonical({ b: [1, { d: "x", c: null }], a: true }),
    '{"a":true,"b":[1,{"c":null,"d":"x"}]}',
  );
  assert.equal(canonical({ a: undefined, b: 1 }), '{"b":1}');
});

test("a task's digest is of what it says, not of where it comes from or what AI found", () => {
  const task = sourceTask();
  const digest = digestOf(task);
  assert.match(digest, /^[0-9a-f]{64}$/);
  const reordered = Object.fromEntries(Object.entries(task).reverse()) as typeof task;
  assert.equal(digestOf(reordered), digest);
  assert.equal(
    digestOf({
      ...task,
      made: { ...task.made, agent: "another" },
      gates: { blind: { passed: true, agent: "a", date: "2026-11-30", digest: "0".repeat(64) } },
    }),
    digest,
  );
  assert.notEqual(digestOf({ ...task, statement: "Which fruit is lighter?" }), digest);
});

const verdict = (change: Partial<Verdict> = {}): Verdict => ({
  id: "pear-apple",
  digest: digestOf(sourceTask()),
  verdict: "good",
  date: "2026-11-30",
  ...change,
});

function source(t: Parameters<typeof temporary>[0], files: Record<string, unknown>): string {
  const folder = temporary(t);
  mkdirSync(join(folder, REVIEW));
  for (const [name, value] of Object.entries(files))
    writeFileSync(
      join(folder, REVIEW, name),
      typeof value === "string" ? value : JSON.stringify(value),
    );
  return folder;
}

const topicOf = (id: string) => (id === "pear-apple" ? "balance" : undefined);

test("the verdicts are read by task, each with its topic", (t) => {
  const folder = source(t, { "balance.json": [verdict()], "notes.txt": "not a verdict" });
  const read = readReviews(folder, topicOf);
  assert.deepEqual([...read.keys()], ["pear-apple"]);
  assert.equal(read.get("pear-apple")!.topic, "balance");
  assert.equal(
    readReviews(temporary(t), topicOf).size,
    0,
    "a source with no review has no verdicts",
  );
});

test("a file of verdicts is refused for JSON, the schema, a verdict twice or in another topic's file", (t) => {
  const refused = (files: Record<string, unknown>) => {
    try {
      readReviews(source(t, files), topicOf);
    } catch (error) {
      assert.ok(error instanceof SourceError);
      return error.problems.join("\n");
    }
    assert.fail("not refused");
  };
  assert.match(refused({ "balance.json": "{" }), /review\/balance\.json: /);
  assert.match(
    refused({ "balance.json": [verdict({ verdict: "fix" })] }),
    /must have required property 'note'/,
  );
  assert.match(refused({ "balance.json": [{ ...verdict(), colour: 1 }] }), /colour/);
  assert.match(
    refused({ "balance.json": [verdict()], "coins.json": [verdict()] }),
    /review\/coins\.json: pear-apple: has a verdict in review\/balance\.json too/,
  );
  assert.match(
    refused({ "coins.json": [verdict()] }),
    /pear-apple: the task is of the topic balance, not coins/,
  );
});

test("a task is good, fix or drop on its present text, stale when edited after, and none without", () => {
  const task = sourceTask();
  const verdicts = (v: Partial<Verdict>) => new Map([["pear-apple", verdict(v)]]);
  assert.equal(statusOf(task, new Map()), "none");
  assert.equal(statusOf(task, verdicts({})), "good");
  assert.equal(statusOf(task, verdicts({ verdict: "fix", note: "Shorter." })), "fix");
  assert.equal(statusOf(task, verdicts({ verdict: "drop" })), "drop");
  assert.equal(statusOf({ ...task, statement: "Which is heavier?" }, verdicts({})), "stale");
});

test("a verdict is filed in the order of IDs, in the place of the task's, its members in order", (t) => {
  const folder = temporary(t);
  const file = join(folder, REVIEW, "balance.json");
  fileVerdict(folder, "balance", verdict({ id: "pear-apple" }));
  fileVerdict(folder, "balance", verdict({ id: "apple-melon", verdict: "drop" }));
  fileVerdict(folder, "balance", {
    date: "2026-12-01",
    note: "Shorter.",
    verdict: "fix",
    digest: "a".repeat(64),
    id: "pear-apple",
  });
  assert.equal(
    readFileSync(file, "utf8"),
    `${JSON.stringify(
      [
        verdict({ id: "apple-melon", verdict: "drop" }),
        {
          id: "pear-apple",
          digest: "a".repeat(64),
          verdict: "fix",
          note: "Shorter.",
          date: "2026-12-01",
        },
      ],
      null,
      2,
    )}\n`,
  );
  assert.deepEqual(
    readdirSync(join(folder, REVIEW)),
    ["balance.json"],
    "no file is left beside it",
  );
  assert.equal(readReviews(folder, () => "balance").size, 2);
});

test("a verdict the schema refuses, or a file there that cannot be read, is refused and nothing written", (t) => {
  const refused = (folder: string, given: Verdict) => {
    try {
      fileVerdict(folder, "balance", given);
    } catch (error) {
      assert.ok(error instanceof SourceError);
      return error.problems.join("\n");
    }
    assert.fail("not refused");
  };
  const empty = temporary(t);
  assert.match(
    refused(empty, verdict({ verdict: "fix" })),
    /review\/balance\.json: pear-apple: \/0: must have required property 'note'/,
  );
  assert.match(refused(empty, verdict({ date: "30.11.2026" })), /\/0\/date: must match pattern/);
  assert.equal(existsSync(join(empty, REVIEW, "balance.json")), false);
  assert.match(refused(source(t, { "balance.json": "[" }), verdict()), /review\/balance\.json: /);
  const odd = source(t, { "balance.json": [{ id: "pear-apple" }] });
  assert.match(refused(odd, verdict()), /must have required property 'digest'/);
  assert.equal(readFileSync(join(odd, REVIEW, "balance.json"), "utf8"), '[{"id":"pear-apple"}]');
});
