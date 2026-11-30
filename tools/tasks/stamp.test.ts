import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { SourceError } from "./source.ts";
import { digestOfFile, ideaDigest, main, PROMPT, stamp } from "./stamp.ts";
import { BALANCE_IDEA, MADE, sourceTask, temporary } from "./testing.ts";

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

const WRITE = "# Write the tasks of a topic\n";

/** A source's topics/ with the idea of balance, and a prompt beside it, in a temporary folder. */
function folders(t: { after: (fn: () => void) => void }) {
  const root = temporary(t);
  const topics = join(root, "topics");
  mkdirSync(topics);
  writeFileSync(join(topics, "balance.md"), BALANCE_IDEA);
  const prompt = join(root, "write.md");
  writeFileSync(prompt, WRITE);
  return { root, topics, prompt };
}

const unstamped = (id: string) => {
  const { prompt: _prompt, idea: _idea, ...made } = MADE;
  return { ...sourceTask({ id }), made };
};

function refused(fn: () => unknown): string {
  try {
    fn();
  } catch (error) {
    assert.ok(error instanceof SourceError);
    return error.problems.join("\n");
  }
  assert.fail("not refused");
}

test("a stamp writes the digests of the prompt and of the topic's idea into the new tasks alone", (t) => {
  const { topics, prompt } = folders(t);
  const file = join(topics, "balance.reference.json");
  const old = sourceTask({ id: "old" });
  writeFileSync(
    file,
    JSON.stringify([old, unstamped("new"), { ...unstamped("bare"), made: undefined }]),
  );
  assert.deepEqual(stamp(file, [], prompt), ["new", "bare"]);
  const tasks = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(readFileSync(file, "utf8"), `${JSON.stringify(tasks, null, 2)}\n`);
  assert.deepEqual(tasks[0], old, "a task stamped before keeps its stamp");
  assert.deepEqual(tasks[1].made, {
    agent: MADE.agent,
    prompt: sha256(WRITE),
    idea: sha256(BALANCE_IDEA),
    date: MADE.date,
  });
  assert.deepEqual(Object.keys(tasks[1].made), ["agent", "prompt", "idea", "date"]);
  assert.deepEqual(tasks[2].made, { prompt: sha256(WRITE), idea: sha256(BALANCE_IDEA) });
  assert.deepEqual(stamp(file, [], prompt), []);
  assert.deepEqual(stamp(file, ["old"], prompt), ["old"]);
  assert.equal(JSON.parse(readFileSync(file, "utf8"))[0].made.idea, sha256(BALANCE_IDEA));
});

test("a stamp is refused a file that is no file of tasks, a missing prompt or idea, and an unknown ID", (t) => {
  const { root, topics, prompt } = folders(t);
  assert.match(
    refused(() => stamp(join(topics, "balance.md"), [], prompt)),
    /no file of tasks/,
  );
  const coins = join(topics, "coins.tasks.json");
  writeFileSync(coins, "[]");
  assert.match(
    refused(() => stamp(coins, [], join(root, "none.md"))),
    /none\.md: no prompt to stamp the tasks with\n.*coins\.md: no idea of the topic/,
  );
  const balance = join(topics, "balance.tasks.json");
  writeFileSync(balance, "{");
  assert.match(
    refused(() => stamp(balance, [], prompt)),
    /balance\.tasks\.json: /,
  );
  writeFileSync(balance, "{}");
  assert.match(
    refused(() => stamp(balance, [], prompt)),
    /must be an array of tasks/,
  );
  writeFileSync(balance, JSON.stringify([unstamped("one")]));
  assert.match(
    refused(() => stamp(balance, ["two"], prompt)),
    /holds no task two/,
  );
  assert.equal(JSON.parse(readFileSync(balance, "utf8"))[0].made.prompt, undefined);
});

test("a run stamps and says which tasks, or why it cannot", (t) => {
  const { topics, prompt } = folders(t);
  const file = join(topics, "balance.tasks.json");
  writeFileSync(file, JSON.stringify([unstamped("one")]));
  assert.deepEqual(main([file], prompt), {
    out: `${file}: stamped one\n`,
    err: "",
    status: 0,
  });
  assert.equal(main([file], prompt).out, `${file}: stamped no task\n`);
  assert.equal(main([]).status, 2);
  assert.match(main(["--help"]).err, /^usage: /);
  const missing = main([file, "two"], prompt);
  assert.equal(missing.status, 1);
  assert.match(missing.err, /holds no task two/);
});

test("the digest of a file and of a topic's idea are of their bytes, none when there is no file", (t) => {
  const { root, topics } = folders(t);
  assert.equal(digestOfFile(join(topics, "balance.md")), sha256(BALANCE_IDEA));
  assert.equal(ideaDigest(root, "balance"), sha256(BALANCE_IDEA));
  assert.equal(ideaDigest(root, "coins"), undefined);
  assert.equal(PROMPT, join(import.meta.dirname, "prompts", "write.md"));
});

test("run as a script, it stamps with the writer's prompt", (t) => {
  const { topics } = folders(t);
  const file = join(topics, "balance.tasks.json");
  writeFileSync(file, JSON.stringify([unstamped("one")]));
  const script = join(import.meta.dirname, "stamp.ts");
  const ran = spawnSync(process.execPath, [script, file, "nobody"], { encoding: "utf8" });
  assert.equal(ran.status, 1);
  assert.match(ran.stderr, /holds no task nobody/);
});
