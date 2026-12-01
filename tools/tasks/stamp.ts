// The stamp of where a task comes from: the sha256 of the prompt its writer wrote it by,
// tools/tasks/prompts/write.md, and of its topic's idea, topics/<topic>.md beside its file, as
// made.prompt and made.idea of the tasks a writer has just put into a file of tasks:
//
//   node tools/tasks/stamp.ts <file of tasks> [<id> ...]
//
// With IDs it stamps those tasks; with none, every task of the file that has no made.prompt or no
// made.idea yet, so that a task written before keeps the stamp of what it was written by. A task
// whose made.idea is not the digest of the topic's idea as it is now was written by an older idea:
// the review page shows it, and no gate refuses it.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { isReference, SourceError, TASKS, topicOfFile } from "./source.ts";

/** The prompt the writer of a topic's tasks writes them by. */
export const PROMPT = join(import.meta.dirname, "prompts", "write.md");

/** The sha256 of a file's bytes, or undefined when there is no such file. */
export function digestOfFile(path: string): string | undefined {
  if (!existsSync(path)) return undefined;
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

/** The digest of a topic's idea, topics/<topic>.md of the source, as it is now. */
export function ideaDigest(sourceFolder: string, topic: string): string | undefined {
  return digestOfFile(join(sourceFolder, "topics", `${topic}.md`));
}

const HEX = /^[0-9a-f]{64}$/;

type Stamped = { id?: unknown; made?: Record<string, unknown> };

/**
 * Stamp the tasks of ids in the file of tasks at path — or, with no ID, those with no digest of a
 * prompt or an idea yet — with the digests of the prompt and of the topic's idea, and write the
 * file back as the writer of tasks writes it, JSON indented by two spaces. It gives the IDs it
 * stamped, and refuses, with every problem, a file that is no file of tasks, a missing prompt or
 * idea, and an ID the file does not hold.
 */
export function stamp(path: string, ids: readonly string[] = [], prompt = PROMPT): string[] {
  const name = basename(path);
  if (!name.endsWith(TASKS) && !isReference(name))
    throw new SourceError([`${path}: no file of tasks, <topic>${TASKS} or <topic>.reference.json`]);
  const idea = join(dirname(path), `${topicOfFile(name)}.md`);
  const digests = { prompt: digestOfFile(prompt), idea: digestOfFile(idea) };
  const problems: string[] = [];
  if (!digests.prompt) problems.push(`${prompt}: no prompt to stamp the tasks with`);
  if (!digests.idea) problems.push(`${idea}: no idea of the topic to stamp the tasks with`);
  let tasks: unknown;
  try {
    tasks = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    problems.push(`${path}: ${(error as Error).message}`);
  }
  if (tasks !== undefined && !Array.isArray(tasks))
    problems.push(`${path}: must be an array of tasks`);
  const list = (Array.isArray(tasks) ? tasks : []) as Stamped[];
  const held = new Set(list.map((task) => task?.id));
  for (const id of ids) if (!held.has(id)) problems.push(`${path}: holds no task ${id}`);
  if (problems.length > 0) throw new SourceError(problems);
  const wanted = (task: Stamped) =>
    ids.length > 0
      ? ids.includes(task.id as string)
      : !HEX.test(String(task.made?.prompt)) || !HEX.test(String(task.made?.idea));
  const stamped: string[] = [];
  const out = list.map((task) => {
    if (task === null || typeof task !== "object" || !wanted(task)) return task;
    stamped.push(String(task.id));
    const { agent, prompt: _prompt, idea: _idea, date, ...rest } = task.made ?? {};
    return { ...task, made: { agent, prompt: digests.prompt, idea: digests.idea, date, ...rest } };
  });
  writeFileSync(path, `${JSON.stringify(out, null, 2)}\n`);
  return stamped;
}

/** What a run says, and the status it exits with. */
export function main(
  args: readonly string[],
  prompt = PROMPT,
): { out: string; err: string; status: number } {
  const [path, ...ids] = args;
  if (path === undefined || path.startsWith("--"))
    return { out: "", err: "usage: stamp.ts <file of tasks> [<id> ...]\n", status: 2 };
  try {
    const stamped = stamp(path, ids, prompt);
    return {
      out: `${path}: stamped ${stamped.length === 0 ? "no task" : stamped.join(", ")}\n`,
      err: "",
      status: 0,
    };
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    return { out: "", err: `${error.problems.join("\n")}\n`, status: 1 };
  }
}

if (import.meta.main) {
  const { out, err, status } = main(process.argv.slice(2));
  process.stdout.write(out);
  process.stderr.write(err);
  process.exitCode = status;
}
