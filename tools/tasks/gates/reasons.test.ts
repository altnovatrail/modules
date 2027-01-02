import assert from "node:assert/strict";
import { test } from "node:test";
import type { Reason, SourceTask } from "../schema/task-source.ts";
import { reasonedTask, sourceTask } from "../testing.ts";
import { reasoned } from "./reasons.ts";

/** The task with the option at a place saying another text. */
function saying(texts: Record<number, string>): SourceTask {
  const task = reasonedTask();
  return {
    ...task,
    options: task.options.map((option, i) =>
      texts[i] === undefined ? option : { text: texts[i] },
    ),
  };
}

/** The task with the fact at a place recorded otherwise. */
function leaning(at: number, change: Partial<Reason>): SourceTask {
  const task = reasonedTask();
  return {
    ...task,
    reasons: task.reasons!.map((reason, i) => (i === at ? { ...reason, ...change } : reason)),
  };
}

test("five options with their reasons, one of them right, pass, and so does a task that names no side", () => {
  assert.deepEqual(reasoned(reasonedTask()), []);
  assert.deepEqual(reasoned(sourceTask()), []);
});

test("once an option names a side, all five do, and two at least stand on each", () => {
  assert.deepEqual(reasoned(saying({ 4: "The pear is green" })), [
    'options[4]: opens with neither "Possible:" nor "Impossible:", as others do',
  ]);
  assert.deepEqual(reasoned(saying({ 3: "Impossible: the balance is level" })), [
    'options: 1 open with "Possible:", fewer than two, so the side gives the answer away',
  ]);
  const drawn = reasonedTask();
  drawn.options[4] = { undecided: true };
  assert.match(reasoned(drawn).join("\n"), /^options\[4\]: opens with neither/);
});

test("a side alone, or with one word, is no reason", () => {
  assert.deepEqual(reasoned(saying({ 4: "Impossible: colour" })), [
    "options[4]: gives no reason of two words or more after its side",
  ]);
  assert.deepEqual(reasoned(saying({ 4: "Impossible:" })), [
    "options[4]: gives no reason of two words or more after its side",
  ]);
});

test("the key stands out neither as the longest option nor as the only one with a number", () => {
  const long =
    "Impossible: the pear's pan is the lower one, and it holds the pear and nothing else";
  assert.deepEqual(reasoned(saying({ 1: long })), [
    "options[1]: the key is the longest option, and stands out",
  ]);
  const counted = { 1: "Impossible: 1 pear pulls its pan down" };
  assert.deepEqual(reasoned(saying(counted)), [
    "options[1]: the key alone gives a number, and stands out",
  ]);
  assert.deepEqual(reasoned(saying({ ...counted, 3: "Possible: both pans hold 1 fruit" })), []);
});

test("the facts recorded differ, and the key's alone holds and proves its side", () => {
  assert.deepEqual(reasoned(leaning(4, { fact: "the balance is level." })), [
    "reasons[4].fact: is the fact of reasons[3]",
  ]);
  for (const change of [{ holds: false }, { proves: false }])
    assert.deepEqual(reasoned(leaning(1, change)), [
      "reasons[1]: the key's fact must hold, and its side follow from it",
    ]);
  assert.deepEqual(reasoned(leaning(2, { holds: true })), [
    "reasons[2]: holds and proves its side, so the option is right beside the key",
  ]);
});

test("the facts are recorded where the options name sides, and nowhere else", () => {
  const { reasons, ...bare } = reasonedTask();
  assert.deepEqual(reasoned(bare), [
    "reasons: missing; the source records the fact each option leans on",
  ]);
  assert.deepEqual(reasoned(sourceTask({ reasons: reasons! })), [
    'reasons: the options name no side; each opens with "Possible:" or "Impossible:"',
  ]);
  assert.deepEqual(reasoned({ ...reasonedTask(), key: 9 }).slice(0, 1), [
    "reasons[1]: holds and proves its side, so the option is right beside the key",
  ]);
});
