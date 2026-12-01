// The learner's view of a topic's tasks, for the blind solve of G10: what the learner sees of each
// task and nothing else, as the converter writes it, so that the agent that solves the tasks sees
// no key, solution, scene, trap or ID:
//
//   node tools/tasks/learner.ts <source folder> <module folder> --topic <topic> <folder>
//
// Each task of the topic that the author has not dropped and the converter can write gets a folder
// of its number, 001/, 002/, … in the order of the topic's tasks, its reference tasks first, with
// statement.txt, the statement; options.txt, the five options in the order of the source, one a line
// from A to E, a picture option as "picture option <its letter in the picture of choices>"; and,
// when the task shows them, statement.png, the statement's picture, and options.png, the picture of
// choices. The numbers lead back to the tasks only through the map beside the folder,
// <folder>.map.json, never in it: each number's task ID and the digest of the text the view was
// written from, so that a result recorded on it goes to that text alone.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { convertTask, PICTURES } from "./convert.ts";
import { loadPool, valid } from "./gates/load.ts";
import { LETTERS, SourceError } from "./source.ts";

const USAGE = "usage: learner.ts <source folder> <module folder> --topic <topic> <folder>";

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

/**
 * Write the learner's view of the topic's tasks of the source into folder, which must be empty or
 * not yet be, and its map beside it. It gives the map and the problems of the tasks the converter
 * could not write, which have no number; a source that cannot be read, a topic it has not, and a
 * folder that holds files already, are refused.
 */
export function writeLearner(
  sourceFolder: string,
  moduleFolder: string,
  topic: string,
  folder: string,
): { map: LearnerMap; problems: string[] } {
  const pool = loadPool(sourceFolder, moduleFolder);
  if (!pool.topics.includes(topic))
    throw new SourceError([`learner: the source has no topic ${topic}`]);
  if (existsSync(folder) && readdirSync(folder).length > 0)
    throw new SourceError([`learner: ${folder} is not empty; give a new folder`]);
  const map: LearnerMap = {};
  const problems: string[] = [];
  const entries = valid(pool).filter((e) => e.task.topic === topic && e.status !== "drop");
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
    for (const picture of converted.pictures) {
      if (picture.path === `${PICTURES}/${entry.task.id}.png`)
        writeFileSync(join(into, "statement.png"), picture.png);
      if (picture.path === `${PICTURES}/${entry.task.id}-options.png`)
        writeFileSync(join(into, "options.png"), picture.png);
    }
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
  const rest = args.filter((_, i) => at < 0 || (i !== at && i !== at + 1));
  if (rest.length !== 3 || topic === undefined || topic.startsWith("--"))
    return { out: "", err: `${USAGE}\n`, status: 2 };
  const [sourceFolder, moduleFolder, folder] = rest as [string, string, string];
  try {
    const { map, problems } = writeLearner(sourceFolder, moduleFolder, topic, folder);
    const count = Object.keys(map).length;
    return {
      out: `${folder}: the learner's view of ${count} ${count === 1 ? "task" : "tasks"} of ${topic}; the map is ${mapOf(folder)}\n`,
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
