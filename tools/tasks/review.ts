// The author's verdicts on a module's tasks, sources/<module>/review/<topic>.json, valid against
// schema/review.schema.json: each the verdict on one text of a task, held by the task's digest. A
// task enters the module only while its verdict is good on its present text.

import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import type { SourceTask } from "./schema/task-source.ts";
import { byCode, SourceError, said } from "./source.ts";

/** The folder of the source that holds the verdicts, one file for each topic. */
export const REVIEW = "review";

const SCHEMA: object = JSON.parse(
  readFileSync(join(import.meta.dirname, "schema", "review.schema.json"), "utf8"),
);

const validate = new Ajv2020({ allErrors: true }).compile(SCHEMA);

/** The day of a verdict or of a gate's result, YYYY-MM-DD, by the machine's clock and time zone. */
export function today(now = new Date()): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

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
        .sort(byCode)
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
    const wrong = verdictProblems(value, `${file}: `);
    if (wrong.length > 0) {
      problems.push(...wrong);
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

/** What is wrong with a topic's file of verdicts by the schema, each problem after where. */
export function verdictProblems(value: unknown, where: string): string[] {
  if (validate(value)) return [];
  return [...new Set((validate.errors ?? []).map((e) => `${where}${said(e)}`))];
}

/**
 * File a verdict into review/<topic>.json of the source in folder, in the place of the task's
 * verdict there, so that the newest is the one. The file holds its verdicts in the order of their
 * IDs, each with its members in the schema's order, as JSON indented by two spaces; it is written
 * only once the schema takes it, through a file beside it renamed into its place, so that an
 * interrupted write leaves the old file whole. A file there is now that cannot be read, or that
 * the schema refuses, is refused, and left as it is.
 */
export function fileVerdict(folder: string, topic: string, verdict: Verdict): void {
  const where = join(folder, REVIEW);
  const file = `${REVIEW}/${topic}.json`;
  const path = join(where, `${topic}.json`);
  let held: unknown = [];
  if (existsSync(path))
    try {
      held = JSON.parse(readFileSync(path, "utf8"));
    } catch (error) {
      throw new SourceError([`${file}: ${(error as Error).message}`]);
    }
  const wrong = verdictProblems(held, `${file}: `);
  if (wrong.length > 0) throw new SourceError(wrong);
  const verdicts = [...(held as Verdict[]).filter((other) => other.id !== verdict.id), verdict]
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .map(({ id, digest, verdict: given, note, date }) => ({
      id,
      digest,
      verdict: given,
      ...(note === undefined ? {} : { note }),
      date,
    }));
  const refused = verdictProblems(verdicts, `${file}: ${verdict.id}: `);
  if (refused.length > 0) throw new SourceError(refused);
  mkdirSync(where, { recursive: true });
  writeFileSync(`${path}.tmp`, `${JSON.stringify(verdicts, null, 2)}\n`);
  renameSync(`${path}.tmp`, path);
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
