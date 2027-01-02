// G18, the types of task: in a module whose gates.json sets types, a topic has so many, each by the
// key step it needs, with so many tasks of each. An ID carries a number that goes up with the
// difficulty, and among the tasks of one difficulty the types take turns in the order of their IDs:
// the learner's app gives the tasks of one difficulty in that order, so no key step comes twice
// running.

import type { SourceTask } from "../schema/task-source.ts";
import type { Idea } from "./idea.ts";
import type { Limits, TypeRule } from "./thresholds.ts";

/** The number in a task's ID, two digits right after its topic — 7 of remainders-07-lamps —, or none. */
export function numberOfId(task: Pick<SourceTask, "id" | "topic">): number | undefined {
  const after = task.id.startsWith(`${task.topic}-`) ? task.id.slice(task.topic.length + 1) : "";
  return /^\d\d-./.test(after) ? Number(after.slice(0, 2)) : undefined;
}

/** The difficulty of the task of a number, by the spread of a topic's tasks; none past the last. */
function difficultyOf(number: number, { spread }: TypeRule): number | undefined {
  let last = 0;
  const at = spread.findIndex((tasks) => {
    last += tasks;
    return number <= last;
  });
  return number < 1 || at < 0 ? undefined : at + 1;
}

/**
 * G18 of a task: its type is one of its topic's, and the number in its ID is one of its difficulty's.
 * A module that sets no types has no task that names one.
 */
export function typed(
  task: SourceTask,
  idea: Idea | undefined,
  rule: TypeRule | undefined,
): string[] {
  if (!rule)
    return task.type === undefined
      ? []
      : ["type: the module's gates.json sets no types, so no task names one"];
  const out: string[] = [];
  if (task.type === undefined) out.push("type: missing; a task names the key step it needs");
  else if (idea && !(idea.types ?? []).includes(task.type))
    out.push(
      `type: ${task.type} is none of the types of topics/${task.topic}.md, ${(idea.types ?? []).join(", ") || "which names none"}`,
    );
  const number = numberOfId(task);
  if (number === undefined)
    return [...out, `the ID is not ${task.topic}-<a number of two digits>-<a few words>`];
  const difficulty = difficultyOf(number, rule);
  if (difficulty === undefined)
    out.push(`the number ${number} of the ID is past the ${total(rule)} tasks of a topic`);
  else if (difficulty !== task.difficulty)
    out.push(
      `the number ${number} of the ID is of difficulty ${difficulty}, not ${task.difficulty}`,
    );
  return out;
}

const total = (rule: TypeRule) => rule.spread.reduce((sum, tasks) => sum + tasks, 0);

const byId = (a: { task: SourceTask }, b: { task: SourceTask }) => (a.task.id < b.task.id ? -1 : 1);

/** A task of a topic, and whether it is one of its reference tasks. */
export type Filed = { task: SourceTask; reference: boolean };

/** The tasks whose type stands twice running at a difficulty: each pair of neighbours by their IDs. */
function twiceRunning(tasks: readonly Filed[], whole: boolean): string[] {
  const out: string[] = [];
  for (const difficulty of [1, 2, 3, 4, 5]) {
    const row = tasks.filter(({ task }) => task.difficulty === difficulty).map(({ task }) => task);
    row.slice(1).forEach((task, i) => {
      const before = row[i]!;
      if (task.type === undefined || task.type !== before.type) return;
      // Before the topic is whole, a task that is still to come may stand between the two.
      const next = numberOfId(task) === (numberOfId(before) ?? Number.NaN) + 1;
      if (whole || next)
        out.push(
          `${before.id} and ${task.id} are both ${task.type}, one after the other at difficulty ${difficulty}`,
        );
    });
  }
  return out;
}

/** What is wrong with the tasks of one type, in number, in reference tasks and in difficulties. */
function oneType(type: string, tasks: readonly Filed[], rule: TypeRule): string[] {
  const own = tasks.filter(({ task }) => task.type === type);
  const out: string[] = [];
  if (own.length !== rule.tasks) out.push(`${own.length} tasks of ${type}, not ${rule.tasks}`);
  const references = own.filter(({ reference }) => reference).length;
  if (references !== 1) out.push(`${references} reference tasks of ${type}, not one`);
  const difficulties = new Set(own.map(({ task }) => task.difficulty)).size;
  if (difficulties < rule.difficulties)
    out.push(`${type} stands at ${difficulties} difficulties, fewer than ${rule.difficulties}`);
  return out;
}

/**
 * G18 of a topic: its idea names as many types as the module sets, no number stands in two IDs, and no
 * type twice running among the tasks of one difficulty; and once the topic has pool_minimum tasks,
 * each type has its tasks, one of them a reference task, at difficulties enough, and each difficulty
 * its number of tasks.
 */
export function typesOfTopic(
  tasks: readonly Filed[],
  idea: Idea | undefined,
  limits: Limits,
  rule: TypeRule | undefined,
): string[] {
  if (!rule) return [];
  const out: string[] = [];
  const types = idea?.types ?? [];
  if (idea && types.length !== rule.of_topic)
    out.push(`topics/${idea.id}.md: names ${types.length} types, not ${rule.of_topic}`);
  const sorted = [...tasks].sort(byId);
  const numbers = new Map<number, string>();
  for (const { task } of sorted) {
    const number = numberOfId(task);
    if (number === undefined) continue;
    const first = numbers.get(number);
    if (first === undefined) numbers.set(number, task.id);
    else out.push(`the number ${number} stands in ${first} and in ${task.id}`);
  }
  out.push(...twiceRunning(sorted, tasks.length >= total(rule)));
  if (tasks.length < limits.pool_minimum) return out;
  for (const type of types) out.push(...oneType(type, tasks, rule));
  rule.spread.forEach((most, i) => {
    const own = tasks.filter(({ task }) => task.difficulty === i + 1).length;
    if (own !== most) out.push(`${own} tasks of difficulty ${i + 1}, not ${most}`);
  });
  return out;
}
