// The pool the gates run on: every task of a module's source, its reference tasks and the tasks its
// schema refuses among them, each with where it stands with the author, and what the gates read beside them — the
// thresholds, the topics' ideas, the module's catalogues and skill graph.

import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { Sheet } from "@altnovatrail/picture-kit";
import { digestOf, type Filed, readReviews, type Status, statusOf } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { type Placed, SourceError, schemaProblems, sheetOf, topicFiles } from "../source.ts";
import { type Catalogue, type Idea, readCatalogue, readIdeas, readSkills } from "./idea.ts";
import { readThresholds, type Thresholds } from "./thresholds.ts";

/** The gates, by name, in their order, each with what it holds a task to. */
export const GATES = {
  G0: "schema",
  G1: "catalogue",
  G2: "scenes",
  G3: "proof",
  G4: "alt",
  G5: "reading",
  G6: "options",
  G7: "format",
  G8: "duplicates",
  G9: "difficulties",
  G10: "blind solve",
  G11: "originality",
  G12: "pictures",
  G13: "balance",
  G14: "author",
  G15: "limits",
  G16: "solution",
  G17: "help",
  G18: "types",
} as const;

export type GateName = keyof typeof GATES;

/**
 * What a gate found: of a task by its ID, or of a topic's pool — or of the module, its topic empty
 * — when task is null.
 */
export type Finding = { gate: GateName; topic: string; task: string | null; message: string };

/** A task of the pool: valid by the schema, or the raw value of one the schema refused. */
export type Entry = Placed & { status: Status; digest: string; valid: boolean };

/** A module's source as the gates read it. */
export type Pool = {
  module: string;
  sourceFolder: string;
  moduleFolder: string;
  /** The sheet the source's pictures are drawn for, or none for a wide one. */
  sheet?: Sheet;
  /** Every task, by topic, its reference tasks first, and in the order of each file. */
  entries: Entry[];
  /** The topics that have a file of tasks or of reference tasks. */
  topics: string[];
  /** What the gates found in reading: a file or task the schema refuses, a broken idea. */
  findings: Finding[];
  retired: Set<string>;
  thresholds: Thresholds;
  ideas: Map<string, Idea>;
  traps: Catalogue;
  techniques: Catalogue;
  /** The skills of the module's graph, when it has one. */
  skills: string[] | undefined;
  verdicts: Map<string, Filed>;
};

function json(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8"));
}

/** The valid tasks of a pool. */
export function valid(pool: Pool): Entry[] {
  return pool.entries.filter((entry) => entry.valid);
}

/**
 * The pool of the source in sourceFolder for the module in moduleFolder. Unlike the converter, it
 * refuses no task: one the schema refuses is a finding of G0, and the other gates pass over it. A
 * source whose thresholds, retired IDs or verdicts cannot be read is refused.
 */
export function loadPool(sourceFolder: string, moduleFolder: string): Pool {
  const problems: string[] = [];
  const findings: Finding[] = [];
  const thresholds = readThresholds(sourceFolder);
  const retired = new Set<string>();
  const retiredFile = join(sourceFolder, "retired.json");
  if (existsSync(retiredFile)) {
    const ids = json(retiredFile);
    if (Array.isArray(ids) && ids.every((id) => typeof id === "string"))
      for (const id of ids) retired.add(id);
    else problems.push("retired.json: must be an array of task IDs");
  }
  const sheet = sheetOf(sourceFolder, problems);
  const folder = join(sourceFolder, "topics");
  const raw: (Placed & { valid: boolean })[] = [];
  const topics: string[] = [];
  for (const { name, topic } of topicFiles(folder)) {
    const file = `topics/${name}`;
    if (!topics.includes(topic)) topics.push(topic);
    let value: unknown;
    try {
      value = json(join(folder, name));
    } catch (error) {
      findings.push({
        gate: "G0",
        topic,
        task: null,
        message: `${file}: ${(error as Error).message}`,
      });
      continue;
    }
    if (!Array.isArray(value)) {
      findings.push({
        gate: "G0",
        topic,
        task: null,
        message: `${file}: must be an array of tasks`,
      });
      continue;
    }
    value.forEach((task: unknown, i) => {
      const wrong = schemaProblems([task], "").map((p) =>
        p.replace(/^\/0(?=\/)/, "").replace(/^\/0:/, "/:"),
      );
      const object = task !== null && typeof task === "object" ? (task as { id?: unknown }) : {};
      const id = typeof object.id === "string" ? object.id : `${file}[${i}]`;
      for (const message of wrong) findings.push({ gate: "G0", topic, task: id, message });
      raw.push({
        task: { ...(object as SourceTask), id },
        file,
        ...sheet,
        valid: wrong.length === 0,
      });
    });
  }
  const topicOf = new Map(raw.map(({ task }) => [task.id, task.topic]));
  let verdicts = new Map<string, Filed>();
  try {
    verdicts = readReviews(sourceFolder, (id) => topicOf.get(id));
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    problems.push(...error.problems);
  }
  if (problems.length > 0) throw new SourceError(problems);
  const { ideas, problems: broken } = readIdeas(sourceFolder);
  for (const [topic, wrong] of broken)
    for (const message of wrong)
      findings.push({ gate: "G1", topic, task: null, message: `topics/${topic}.md: ${message}` });
  return {
    module: basename(sourceFolder),
    sourceFolder,
    moduleFolder,
    ...sheet,
    entries: raw.map((entry) => ({
      ...entry,
      status: statusOf(entry.task, verdicts),
      digest: digestOf(entry.task),
    })),
    topics,
    findings,
    retired,
    thresholds,
    ideas,
    traps: readCatalogue(moduleFolder, sourceFolder, "traps.yaml", "traps", "mistakes.md"),
    techniques: readCatalogue(
      moduleFolder,
      sourceFolder,
      "techniques.yaml",
      "techniques",
      "ways.md",
    ),
    skills: readSkills(moduleFolder),
    verdicts,
  };
}
