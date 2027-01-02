import assert from "node:assert/strict";
import { test } from "node:test";
import type { SourceTask } from "../schema/task-source.ts";
import { sourceTask } from "../testing.ts";
import type { Idea } from "./idea.ts";
import type { Limits, TypeRule } from "./thresholds.ts";
import { type Filed, numberOfId, typed, typesOfTopic } from "./types.ts";

const LIMITS = { pool_minimum: 10 } as Limits;
const RULE: TypeRule = { of_topic: 5, tasks: 6, difficulties: 3, spread: [4, 8, 9, 6, 3] };
const TYPES = ["lower-pan", "same-both-sides", "swap", "chain", "odd-one"];

const IDEA: Idea = {
  id: "balance",
  kinds: ["balance"],
  picture: 100,
  solvers: ["balance"],
  questions: ["heaviest"],
  types: TYPES,
  readOff: [],
  limits: [],
  told: [],
};

const DIFFICULTIES = RULE.spread.flatMap((tasks, i) => Array<number>(tasks).fill(i + 1));

const id = (number: number) => `balance-${String(number).padStart(2, "0")}-pans`;

/** A topic of thirty tasks, the types in turn by the numbers of the IDs, the first five its reference tasks. */
function topic(change: (number: number) => Partial<SourceTask> = () => ({})): Filed[] {
  return DIFFICULTIES.map((difficulty, i) => ({
    task: sourceTask({ id: id(i + 1), difficulty, type: TYPES[i % 5]!, ...change(i + 1) }),
    reference: i < 5,
  }));
}

const found = (tasks: readonly Filed[], idea: Idea | undefined = IDEA) =>
  typesOfTopic(tasks, idea, LIMITS, RULE);

test("the number of an ID is its two digits right after the topic", () => {
  const numberIn = (own: string) => numberOfId({ id: own, topic: "balance" });
  assert.equal(numberIn("balance-07-lamps"), 7);
  for (const own of ["balance-7-lamps", "balance-007-lamps", "balance-07", "balance-07-", "b-07-x"])
    assert.equal(numberIn(own), undefined, own);
});

test("a topic of five types with six tasks of each, in turn, passes, and so does each of its tasks", () => {
  assert.deepEqual(found(topic()), []);
  for (const { task } of topic()) assert.deepEqual(typed(task, IDEA, RULE), [], task.id);
});

test("a module that sets no types holds no topic to them, and no task of it names one", () => {
  assert.deepEqual(typesOfTopic(topic(), IDEA, LIMITS, undefined), []);
  assert.deepEqual(typed(sourceTask(), IDEA, undefined), []);
  assert.deepEqual(typed(sourceTask({ type: "swap" }), IDEA, undefined), [
    "type: the module's gates.json sets no types, so no task names one",
  ]);
});

test("a task names a type of its topic, and the number of its ID is of its difficulty", () => {
  const held = (change: Partial<SourceTask>) =>
    typed(sourceTask({ id: id(5), difficulty: 2, type: "swap", ...change }), IDEA, RULE);
  assert.deepEqual(held({}), []);
  const { type: _, ...untyped } = sourceTask({ id: id(1), type: "swap" });
  assert.deepEqual(typed(untyped, IDEA, RULE), [
    "type: missing; a task names the key step it needs",
  ]);
  assert.deepEqual(held({ type: "other" }), [
    `type: other is none of the types of topics/balance.md, ${TYPES.join(", ")}`,
  ]);
  const { types: __, ...plain } = IDEA;
  assert.match(
    typed(sourceTask({ id: id(1), type: "swap" }), plain, RULE).join("\n"),
    /topics\/balance\.md, which names none$/,
  );
  assert.deepEqual(typed(sourceTask({ id: id(1), type: "other" }), undefined, RULE), []);
  assert.deepEqual(held({ id: "pear-apple" }), [
    "the ID is not balance-<a number of two digits>-<a few words>",
  ]);
  assert.deepEqual(held({ difficulty: 3 }), ["the number 5 of the ID is of difficulty 2, not 3"]);
  assert.deepEqual(held({ id: id(31) }), [
    "the number 31 of the ID is past the 30 tasks of a topic",
  ]);
  assert.deepEqual(held({ id: id(0) }), ["the number 0 of the ID is past the 30 tasks of a topic"]);
});

test("a topic names as many types as the module sets", () => {
  assert.deepEqual(found([], { ...IDEA, types: TYPES.slice(1) }), [
    "topics/balance.md: names 4 types, not 5",
  ]);
  const { types: _, ...none } = IDEA;
  assert.deepEqual(found([], none), ["topics/balance.md: names 0 types, not 5"]);
  assert.deepEqual(typesOfTopic([], undefined, LIMITS, RULE), []);
});

test("no type stands twice running among the tasks of one difficulty", () => {
  // 7 takes the type of 6, and 16 and 19 give back what the two types lose.
  const moved = new Map([
    [7, TYPES[0]!],
    [16, TYPES[3]!],
    [19, TYPES[1]!],
  ]);
  const swapped = topic((number) => (moved.has(number) ? { type: moved.get(number)! } : {}));
  assert.deepEqual(found(swapped), [
    `${id(6)} and ${id(7)} are both lower-pan, one after the other at difficulty 2`,
  ]);
  // The last task of one difficulty and the first of the next may be of one type.
  const across = topic((number) =>
    number === 13 ? { type: TYPES[1]! } : number === 27 ? { type: TYPES[2]! } : {},
  );
  assert.deepEqual(found(across), []);
});

test("before the topic is whole, two of a type with a number missing between them are not yet twice running", () => {
  const some = (numbers: number[], own: (number: number) => string) =>
    numbers.map((number) => ({
      task: sourceTask({ id: id(number), difficulty: 2, type: own(number) }),
      reference: false,
    }));
  assert.deepEqual(found(some([6, 8], () => "swap")), []);
  assert.deepEqual(found(some([6, 7], () => "swap")), [
    `${id(6)} and ${id(7)} are both swap, one after the other at difficulty 2`,
  ]);
});

test("a number stands in one ID alone", () => {
  const tasks = topic((number) => (number === 2 ? { id: "balance-01-twin" } : {}));
  assert.deepEqual(found(tasks), ["the number 1 stands in balance-01-pans and in balance-01-twin"]);
  const unnumbered = topic((number) => (number <= 2 ? { id: `old-${number}` } : {}));
  assert.deepEqual(
    found(unnumbered),
    [],
    "what is wrong with such an ID is the task's own finding",
  );
});

test("a topic of pool_minimum tasks has six of each type, one of them for reference, at three difficulties", () => {
  const references = topic().map((filed, i) => ({ ...filed, reference: i < 4 || i === 5 }));
  assert.deepEqual(found(references), [
    "2 reference tasks of lower-pan, not one",
    "0 reference tasks of odd-one, not one",
  ]);
  const one = topic((number) => (number === 30 ? { type: TYPES[1]! } : {}));
  assert.deepEqual(found(one), ["7 tasks of same-both-sides, not 6", "5 tasks of odd-one, not 6"]);
  const flat: Filed[] = topic((number) => ({
    difficulty: number % 5 === 1 ? (number < 20 ? 1 : 2) : DIFFICULTIES[number - 1]!,
  }));
  assert.ok(found(flat).includes("lower-pan stands at 2 difficulties, fewer than 3"));
  assert.ok(found(flat).some((message) => /^\d+ tasks of difficulty 1, not 4$/.test(message)));
  assert.deepEqual(found(topic().slice(0, 9)), [], "a topic still being written is not counted");
  assert.match(found(topic().slice(0, 10)).join("\n"), /2 tasks of lower-pan, not 6/);
});
