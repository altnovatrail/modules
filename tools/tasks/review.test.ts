import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { canonical, digestOf, REVIEW, readReviews, statusOf, type Verdict } from "./review.ts";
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
      gates: { blind: { passed: true, agent: "a", date: "2026-11-30" } },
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
