// The author's verdicts on a module's tasks, sources/<module>/review/<topic>.json, valid against
// schema/review.schema.json: each the verdict on one text of a task, held by the task's digest. A
// task enters the module only while its verdict is good on its present text.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import type { SourceTask } from "./schema/task-source.ts";
import { SourceError, said } from "./source.ts";

/** The folder of the source that holds the verdicts, one file for each topic. */
export const REVIEW = "review";

const SCHEMA: object = JSON.parse(
  readFileSync(join(import.meta.dirname, "schema", "review.schema.json"), "utf8"),
);

const validate = new Ajv2020({ allErrors: true }).compile(SCHEMA);

/** A verdict of the author, as review/<topic>.json holds it. */
export type Verdict = {
  id: string;
  digest: string;
  verdict: "good" | "fix" | "drop";
  note?: string;
  date: string;
};

/** A verdict with the topic of the file it stands in. */
export type Filed = Verdict & { topic: string };

/**
 * The JSON of a value with the members of every object sorted by name and no white space, so that
 * the same value is always the same text, whatever order its file wrote it in.
 */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const members = Object.entries(value as Record<string, unknown>)
      .filter(([, member]) => member !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${members.map(([name, member]) => `${JSON.stringify(name)}:${canonical(member)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

/**
 * The digest a verdict holds: the sha256 of the task's canonical JSON without made and gates, which
 * say where the task comes from and what AI found, so that a gate's result recorded after the
 * verdict keeps it, and any edit of what the learner sees, or of what proves it, does not.
 */
export function digestOf(task: SourceTask): string {
  const { made: _made, gates: _gates, ...text } = task;
  return createHash("sha256").update(canonical(text)).digest("hex");
}

/**
 * The verdicts of the source in folder, by task ID. A file the schema refuses, a verdict in the file
 * of another topic than its task's and an ID with two verdicts are refused, with every problem.
 */
export function readReviews(folder: string, topicOf: (id: string) => string | undefined) {
  const problems: string[] = [];
  const verdicts = new Map<string, Filed>();
  const where = join(folder, REVIEW);
  const files = existsSync(where)
    ? readdirSync(where)
        .filter((name) => name.endsWith(".json"))
        .sort()
    : [];
  for (const name of files) {
    const file = `${REVIEW}/${name}`;
    const topic = name.slice(0, -".json".length);
    let value: unknown;
    try {
      value = JSON.parse(readFileSync(join(where, name), "utf8"));
    } catch (error) {
      problems.push(`${file}: ${(error as Error).message}`);
      continue;
    }
    if (!validate(value)) {
      problems.push(...new Set((validate.errors ?? []).map((e) => `${file}: ${said(e)}`)));
      continue;
    }
    for (const verdict of value as Verdict[]) {
      const other = verdicts.get(verdict.id);
      if (other)
        problems.push(`${file}: ${verdict.id}: has a verdict in review/${other.topic}.json too`);
      const own = topicOf(verdict.id);
      if (own !== undefined && own !== topic)
        problems.push(`${file}: ${verdict.id}: the task is of the topic ${own}, not ${topic}`);
      verdicts.set(verdict.id, { ...verdict, topic });
    }
  }
  if (problems.length > 0) throw new SourceError(problems);
  return verdicts;
}

/**
 * Where a task stands with the author: good, fix or drop by a verdict on its present text; stale
 * when its verdict was given to another text; none with no verdict.
 */
export type Status = "good" | "fix" | "drop" | "stale" | "none";

/** The status of a task by the verdicts. */
export function statusOf(task: SourceTask, verdicts: ReadonlyMap<string, Verdict>): Status {
  const verdict = verdicts.get(task.id);
  if (!verdict) return "none";
  return verdict.digest === digestOf(task) ? verdict.verdict : "stale";
}
