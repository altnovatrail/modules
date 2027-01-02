// A module's source, sources/<module>/ beside its folder modules/<module>/: the tasks of each topic,
// its reference tasks, topics/<topic>.reference.json, and the rest of its pool,
// topics/<topic>.tasks.json, both valid against schema/task-source.schema.json; retired.json, the
// task IDs the module had and never gives again; and pictures.json, where the module has one, the
// sheet its pictures are drawn for. The source never enters a package.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { type Option, type Sheet, sheets, type Task } from "@altnovatrail/picture-kit";
import { Ajv2020, type ErrorObject } from "ajv/dist/2020.js";
import type { Scene, SourceOption, SourceTask } from "./schema/task-source.ts";
import { sideOf } from "./sides.ts";

/** The suffix of a topic's file of tasks in topics/, the tasks of its pool but for the reference tasks. */
export const TASKS = ".tasks.json";

/**
 * The suffix of a topic's file of reference tasks in topics/: the first tasks of the topic, which set
 * the style of the others. A task is a reference task by the file it stands in, and by nothing else.
 */
export const REFERENCE = ".reference.json";

/**
 * The order of strings by their UTF-16 code units, the order of sort() with no compare function:
 * the same on every machine and locale, which the files and reports the tools write depend on.
 */
export function byCode(a: string, b: string): number {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** The codes of a read that finds no file at a path, as existsSync would. */
const ABSENT = new Set(["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"]);

/**
 * The bytes of the file at path, or undefined where there is none — nothing at path, a file where a
 * folder of it should be, a loop of links or a name too long, and with folders a folder at path too.
 * It reads at once rather than looking first, so that the file cannot change between the look and
 * the read.
 */
export function readIfThere(path: string, { folders = false } = {}): Buffer | undefined {
  try {
    return readFileSync(path);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (ABSENT.has(code ?? "") || (folders && code === "EISDIR")) return undefined;
    throw error;
  }
}

/** Whether the task of a file of tasks, topics/<file>, is a reference task. */
export function isReference(file: string): boolean {
  return file.endsWith(REFERENCE);
}

/** A file of tasks in topics/: its name, its topic, and whether its tasks are reference tasks. */
export type TopicFile = { name: string; topic: string; reference: boolean };

/**
 * The files of tasks of the source's folder topics/, by topic and, of a topic, its reference tasks
 * first: the order every list of the tasks follows.
 */
export function topicFiles(topics: string): TopicFile[] {
  if (!existsSync(topics)) return [];
  return readdirSync(topics)
    .flatMap((name) => {
      const suffix = [REFERENCE, TASKS].find((end) => name.endsWith(end));
      return suffix
        ? [{ name, topic: name.slice(0, -suffix.length), reference: suffix === REFERENCE }]
        : [];
    })
    .sort((a, b) =>
      a.topic === b.topic ? Number(b.reference) - Number(a.reference) : a.topic < b.topic ? -1 : 1,
    );
}

/** The topic of a file of tasks, topics/<topic>.tasks.json or topics/<topic>.reference.json. */
export function topicOfFile(file: string): string {
  const name = file.slice(file.lastIndexOf("/") + 1);
  return name.slice(0, -(isReference(name) ? REFERENCE : TASKS).length);
}

/** The schema every topic's file of tasks is valid against. */
export const SCHEMA: object = JSON.parse(
  readFileSync(join(import.meta.dirname, "schema", "task-source.schema.json"), "utf8"),
);

const validate = new Ajv2020({ allErrors: true }).compile(SCHEMA);

/** A source the converter refuses, with every problem, each with its file and path. */
export class SourceError extends Error {
  readonly problems: readonly string[];
  constructor(problems: readonly string[]) {
    super(problems.join("\n"));
    this.name = "SourceError";
    this.problems = problems;
  }
}

/** A problem Ajv found, as its path and message. */
export function said(error: ErrorObject): string {
  const extra =
    error.keyword === "additionalProperties"
      ? `: ${(error.params as { additionalProperty: string }).additionalProperty}`
      : "";
  return `${error.instancePath || "/"}: ${error.message}${extra}`;
}

/** What is wrong with a topic's file of tasks by the schema, each problem after where. */
export function schemaProblems(value: unknown, where: string): string[] {
  if (validate(value)) return [];
  return [...new Set((validate.errors ?? []).map((e) => `${where}${said(e)}`))];
}

/**
 * A task with the file it stands in, from the source's folder: topics/<topic>.tasks.json, or
 * topics/<topic>.reference.json for a reference task, and the sheet the source's pictures are drawn
 * for, a wide one when it names none.
 */
export type Placed = { task: SourceTask; file: string; sheet?: Sheet };

/** A module's source, read and checked: its module's folder name and every task, by topic file. */
export type Source = { module: string; tasks: Placed[] };

function json(path: string, where: string, problems: string[]): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    problems.push(`${where}: ${(error as Error).message}`);
    return undefined;
  }
}

/** The file of the source that names the sheet its pictures are drawn for, as {"sheet": "narrow"}. */
export const SHEET = "pictures.json";

/** The sheet the pictures of the source in folder are drawn for, as a member of a Placed, or none. */
export function sheetOf(folder: string, problems: string[]): { sheet?: Sheet } {
  const path = join(folder, SHEET);
  if (!existsSync(path)) return {};
  const before = problems.length;
  const value = json(path, SHEET, problems);
  if (problems.length > before) return {};
  const { sheet, ...rest } = (value ?? {}) as { sheet?: unknown };
  const known = sheets.find((name) => name === sheet);
  if (known !== undefined && Object.keys(rest).length === 0) return { sheet: known };
  problems.push(`${SHEET}: must hold sheet alone, one of ${sheets.join(", ")}`);
  return {};
}

/**
 * readSource reads the source in folder and refuses it, with every problem, unless every file of
 * tasks, of reference tasks or not, is valid against the schema, each task stands in a file of its
 * topic, and no two tasks of any file, nor a task and an ID of retired.json, share an ID.
 */
export function readSource(folder: string): Source {
  const problems: string[] = [];
  const retired = new Set<string>();
  const retiredFile = join(folder, "retired.json");
  if (existsSync(retiredFile)) {
    const ids = json(retiredFile, "retired.json", problems);
    if (Array.isArray(ids) && ids.every((id) => typeof id === "string"))
      for (const id of ids) retired.add(id);
    else if (ids !== undefined) problems.push("retired.json: must be an array of task IDs");
  }
  const sheet = sheetOf(folder, problems);
  const topics = join(folder, "topics");
  const tasks: Placed[] = [];
  const seen = new Map<string, string>();
  for (const { name, topic } of topicFiles(topics)) {
    const file = `topics/${name}`;
    const value = json(join(topics, name), file, problems);
    if (value === undefined) continue;
    const wrong = schemaProblems(value, `${file}: `);
    if (wrong.length > 0) {
      problems.push(...wrong);
      continue;
    }
    for (const task of value as SourceTask[]) {
      if (task.topic !== topic)
        problems.push(`${file}: ${task.id}: its topic ${task.topic} is not the file's, ${topic}`);
      if (retired.has(task.id))
        problems.push(`${file}: ${task.id}: the ID is retired, and never given again`);
      const other = seen.get(task.id);
      if (other) problems.push(`${file}: ${task.id}: the ID is also a task's of ${other}`);
      seen.set(task.id, file);
      tasks.push({ task, file, ...sheet });
    }
  }
  if (problems.length > 0) throw new SourceError(problems);
  return { module: basename(folder), tasks };
}

/** The letters of a picture of choices, by the place of a scene option among the scene options. */
export const LETTERS = "ABCDE";

/**
 * The scenes of a task's picture options, its scene options in the order of their letters: what
 * the solver reads as the task's choices, and what the converter draws as its picture of choices.
 */
export function choicesOf(options: readonly SourceOption[]): Scene[] {
  return options.flatMap((option) => ("scene" in option ? [option.scene] : []));
}

/**
 * The option as picture-kit's solvers read it: a scene option is the letter it has in the picture
 * of choices, by its place among the scene options; any other option is itself.
 */
export function solverOptions(options: readonly SourceOption[]): Option[] {
  let scenes = 0;
  return options.map((option) => ("scene" in option ? { letter: LETTERS[scenes++]! } : option));
}

/**
 * What a task offers its solver: its options as the solver reads them, and the scenes of its
 * picture options, the choices, in the order of their letters — none when it has no scene option.
 * Where the options give a side each with its reason, the solver is asked for the side alone, as yes
 * or no: it proves no reason.
 */
export function offeredOf(task: SourceTask): { options: Option[]; choices?: Scene[] } {
  if (task.reasons) return { options: [{ truth: true }, { truth: false }] };
  const choices = choicesOf(task.options);
  return { options: solverOptions(task.options), ...(choices.length === 0 ? {} : { choices }) };
}

/** The place of the key's side among the two offeredOf gives: yes, it can be, and then no. */
function keySide(task: SourceTask): number {
  const key = task.options[task.key];
  return key && "text" in key && sideOf(key.text) === "can" ? 0 : 1;
}

/**
 * The task as picture-kit's checkTask reads it, by the topic's solver: its options, each scene
 * option a letter and its scene among the choices, which checkTask turns with the options itself;
 * where the options give their reasons, the key is the key's side.
 */
export function proofTask(task: SourceTask, solver: string): Task {
  return {
    solver,
    ...(task.scene === undefined ? {} : { scene: task.scene }),
    question: task.question,
    ...(task.givens === undefined ? {} : { givens: task.givens }),
    ...offeredOf(task),
    key: task.reasons ? keySide(task) : task.key,
  };
}
