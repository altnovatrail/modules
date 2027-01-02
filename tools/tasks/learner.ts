// The learner's view of a topic's tasks, for the blind solve of G10: what the learner sees of each
// task and nothing else, as the converter writes it, so that the agent that solves the tasks sees
// no key, solution, scene, trap or ID:
//
//   node tools/tasks/learner.ts <source folder> <module folder> --topic <topic> [--whole] <folder>
//       [<id> ...]
//
// Each task of the topic that the author has not dropped and the converter can write gets a folder
// of its number, 001/, 002/, … in the order of the topic's tasks, its reference tasks first, with
// statement.txt, the statement; options.txt, the five options in the order of the source, one a line
// from A to E, a picture option as "picture option <its letter in the picture of choices>"; and,
// when the task shows them, statement.png, the statement's picture, and options.png, the picture of
// choices. The numbers lead back to the tasks only through the map beside the folder,
// <folder>.map.json, never in it: each number's task ID and the digest of the text the view was
// written from, so that a result recorded on it goes to that text alone. With IDs the view is of
// those tasks alone, as when the tasks a gate refused are mended and judged again.
//
// With --whole it is the view of G17, whose agent judges the texts that help beside the task: each
// folder holds task.txt too — the ID, the type, the key, what the task gives and asks, the fact each
// option leans on where the options give their reasons, the leading question, the simpler case, the solution and the words of each picture, which name every fact the solver read —
// and solution.png, the picture of the solution, where it has one.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { type Converted, convertTask, PICTURES } from "./convert.ts";
import { loadPool, valid } from "./gates/load.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { LETTERS, SourceError } from "./source.ts";

const USAGE =
  "usage: learner.ts <source folder> <module folder> --topic <topic> [--whole] <folder> [<id> ...]";

/** A number of the learner's view: the task ID and the digest of the text its view shows. */
export type Mapped = { id: string; digest: string };

/** The map of a learner's view, by the number of each task's folder. */
export type LearnerMap = Record<string, Mapped>;

/** The map of a learner's view written into folder: the file beside it. */
export function mapOf(folder: string): string {
  let end = folder.length;
  while (end > 0 && folder[end - 1] === "/") end -= 1;
  return `${folder.slice(0, end)}.map.json`;
}

/** The folder of the nth task of a learner's view, from 1: 001, 002, … */
export function numbered(n: number): string {
  return String(n).padStart(3, "0");
}

/** The pictures of a task a view may hold, each by its file in the view and its name in the module. */
const SHOWN = [
  ["statement.png", (id: string) => `${PICTURES}/${id}.png`],
  ["options.png", (id: string) => `${PICTURES}/${id}-options.png`],
  ["solution.png", (id: string) => `${PICTURES}/${id}-solution.png`],
] as const;

/** What task.txt of a whole view says of a task beside what the learner sees. */
function wholeText(task: SourceTask, converted: Converted, pictures: Map<string, string>): string {
  return [
    `ID: ${task.id}`,
    ...(task.type === undefined ? [] : [`Type: ${task.type}`]),
    `Key: ${LETTERS[task.key]}, ${converted.options[task.key]}`,
    ...(task.facts ?? []).map((fact) => `It gives: ${fact}`),
    `It asks: ${task.unknown}`,
    ...(task.reasons ?? []).map(
      ({ fact, holds, proves }, i) =>
        `Option ${LETTERS[i]} leans on: ${fact} Recorded as ${holds ? "true" : "false"}, and ${proves ? "its side follows" : "its side does not follow"} from it.`,
    ),
    `Leading question: ${task.leading_question}`,
    `Simpler case: ${task.simpler_case}`,
    `Solution: ${task.solution}`,
    ...[...pictures].map(([file, alt]) => `The words of ${file}: ${alt}`),
    "",
  ].join("\n");
}

/** What a view is of beyond its topic: the task whole, for G17, and the IDs of the only tasks it holds. */
export type ViewOptions = { whole?: boolean; ids?: readonly string[] };

/**
 * Write the learner's view of the topic's tasks of the source into folder, which must be empty or
 * not yet be, and its map beside it. It gives the map and the problems of the tasks the converter
 * could not write, which have no number; a source that cannot be read, a topic it has not, an ID of
 * none of its tasks, and a folder that holds files already, are refused.
 */
export function writeLearner(
  sourceFolder: string,
  moduleFolder: string,
  topic: string,
  folder: string,
  { whole = false, ids = [] }: ViewOptions = {},
): { map: LearnerMap; problems: string[] } {
  const pool = loadPool(sourceFolder, moduleFolder);
  if (!pool.topics.includes(topic))
    throw new SourceError([`learner: the source has no topic ${topic}`]);
  if (existsSync(folder) && readdirSync(folder).length > 0)
    throw new SourceError([`learner: ${folder} is not empty; give a new folder`]);
  const map: LearnerMap = {};
  const problems: string[] = [];
  const live = valid(pool).filter((e) => e.task.topic === topic && e.status !== "drop");
  const missing = ids.filter((id) => !live.some((e) => e.task.id === id));
  if (missing.length > 0)
    throw new SourceError(missing.map((id) => `learner: ${topic} has no valid task ${id}`));
  const entries = live.filter((e) => ids.length === 0 || ids.includes(e.task.id));
  for (const entry of entries) {
    let converted: ReturnType<typeof convertTask>;
    try {
      converted = convertTask(entry, pool.module, "learner");
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      problems.push(...error.problems);
      continue;
    }
    const number = numbered(Object.keys(map).length + 1);
    const into = join(folder, number);
    mkdirSync(into, { recursive: true });
    writeFileSync(join(into, "statement.txt"), `${converted.statement}\n`);
    const lines = converted.options.map((text, i) => {
      const option = entry.task.options[i]!;
      return `${LETTERS[i]}: ${"scene" in option ? `picture option ${text}` : text}`;
    });
    writeFileSync(join(into, "options.txt"), `${lines.join("\n")}\n`);
    const alts = new Map<string, string>();
    for (const [file, pathOf] of SHOWN) {
      const picture = converted.pictures.find((p) => p.path === pathOf(entry.task.id));
      if (!picture || (file === "solution.png" && !whole)) continue;
      writeFileSync(join(into, file), picture.png);
      alts.set(file, picture.alt);
    }
    if (whole) writeFileSync(join(into, "task.txt"), wholeText(entry.task, converted, alts));
    map[number] = { id: entry.task.id, digest: entry.digest };
  }
  mkdirSync(folder, { recursive: true });
  writeFileSync(mapOf(folder), `${JSON.stringify(map, null, 2)}\n`);
  return { map, problems };
}

/** What a run says, and the status it exits with: 1 when a task could not be written, 2 when nothing could. */
export function main(args: readonly string[]): { out: string; err: string; status: number } {
  const at = args.indexOf("--topic");
  const topic = at < 0 ? undefined : args[at + 1];
  const whole = args.includes("--whole");
  const rest = args.filter((arg, i) => arg !== "--whole" && (at < 0 || (i !== at && i !== at + 1)));
  if (
    rest.length < 3 ||
    topic === undefined ||
    [topic, ...rest].some((arg) => arg.startsWith("--"))
  )
    return { out: "", err: `${USAGE}\n`, status: 2 };
  const [sourceFolder, moduleFolder, folder, ...ids] = rest as [string, string, string];
  try {
    const { map, problems } = writeLearner(sourceFolder, moduleFolder, topic, folder, {
      whole,
      ids,
    });
    const count = Object.keys(map).length;
    return {
      out: `${folder}: ${whole ? "the whole view" : "the learner's view"} of ${count} ${count === 1 ? "task" : "tasks"} of ${topic}; the map is ${mapOf(folder)}\n`,
      err: problems.map((problem) => `${problem}\n`).join(""),
      status: problems.length === 0 ? 0 : 1,
    };
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    return { out: "", err: `${error.problems.join("\n")}\n`, status: 2 };
  }
}

if (import.meta.main) {
  const { out, err, status } = main(process.argv.slice(2));
  process.stdout.write(out);
  process.stderr.write(err);
  process.exitCode = status;
}
