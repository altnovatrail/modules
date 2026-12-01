// The results of the gates AI runs, written into the tasks of a module's source as gates.blind, G10,
// and gates.originality, G11, from the JSON their agents answer, by tools/tasks/prompts/blind.md and
// originality.md:
//
//   node tools/tasks/record.ts <source folder> <results.json> --agent <agent> [--map <map.json>]
//
// The blind solve's results name each task by its number in the learner's view, with the view's
// map, <folder>.map.json, or by its ID; the originality check's by its ID. A result holds the digest
// of the text the agent judged — the map's for a number, the present one for an ID — so that an edit
// of the task voids it, as it voids the author's verdict. G10 passes when the option chosen is the
// key and no second reading stands; G11 when the task is the module's own and its tone is ok. What
// the agent said goes into the note, each field on one line. Nothing is written unless every result
// can be: a task the source lacks, a number the map lacks, a task edited since its learner's view was
// written, and a result of the wrong shape are each refused.

import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { AI_GATES } from "./gates/task.ts";
import { type LearnerMap, numbered } from "./learner.ts";
import { digestOf, today } from "./review.ts";
import type { Gate, SourceTask } from "./schema/task-source.ts";
import { byCode, LETTERS, SourceError, said, schemaProblems, topicFiles } from "./source.ts";

const USAGE = "usage: record.ts <source folder> <results.json> --agent <agent> [--map <map.json>]";

/** A result of the blind solve, as the agent of blind.md answers it. */
export type Blind = {
  id: number | string;
  chosen: string;
  why: string;
  second_readings: string[];
  reading: string;
};

/** A result of the check of originality and tone, as the agent of originality.md answers it. */
export type Originality = {
  id: string;
  original: boolean;
  known_problem: string | null;
  tone: string;
  note?: string;
};

const text = { type: "string" };

const BLIND = new Ajv2020({ allErrors: true }).compile({
  type: "array",
  minItems: 1,
  items: {
    type: "object",
    properties: {
      id: {
        oneOf: [
          { type: "integer", minimum: 1 },
          { type: "string", minLength: 1 },
        ],
      },
      chosen: { enum: [...LETTERS] },
      why: text,
      second_readings: { type: "array", items: text },
      reading: text,
    },
    required: ["id", "chosen", "why", "second_readings", "reading"],
    additionalProperties: false,
  },
});

const ORIGINALITY = new Ajv2020({ allErrors: true }).compile({
  type: "array",
  minItems: 1,
  items: {
    type: "object",
    properties: {
      id: { type: "string", minLength: 1 },
      original: { type: "boolean" },
      known_problem: { type: ["string", "null"] },
      tone: text,
      note: text,
    },
    required: ["id", "original", "known_problem", "tone"],
    additionalProperties: false,
  },
});

/** Which gate a file of results is of, by what its first result holds. */
function kindOf(results: unknown): keyof typeof RUNS | undefined {
  const first = Array.isArray(results) ? (results[0] as Record<string, unknown>) : undefined;
  if (first && typeof first === "object" && "chosen" in first) return "blind";
  if (first && typeof first === "object" && "original" in first) return "originality";
  return undefined;
}

/** A text on one line: white space of any kind as one space, none at either end. */
export function oneLine(value: string): string {
  return value.replace(/\s+/gu, " ").trim();
}

function joined(parts: readonly (string | null | undefined | false)[]): string {
  return parts
    .flatMap((part) => (part ? [oneLine(part)] : []))
    .filter((part) => part !== "")
    .join("; ");
}

/** Whether an agent's word is "ok", in any case. */
const ok = (word: string) => oneLine(word).toLowerCase() === "ok";

/** G10: the result of the blind solve of a task, by the task's key. */
export function blindResult(task: SourceTask, result: Blind): { passed: boolean; note: string } {
  const key = LETTERS[task.key]!;
  const seconds = result.second_readings.map(oneLine).filter((reading) => reading !== "");
  return {
    passed: result.chosen === key && seconds.length === 0,
    note: joined([
      `chose ${result.chosen}, the key is ${key}: ${result.why}`,
      seconds.length > 0 && `second readings: ${seconds.join(" | ")}`,
      `reading: ${result.reading}`,
    ]),
  };
}

/** G11: the result of the check of originality and tone of a task. */
export function originalityResult(result: Originality): { passed: boolean; note: string } {
  return {
    passed: result.original && ok(result.tone),
    note: joined([
      result.original ? "original" : "not original",
      result.known_problem && `known problem: ${result.known_problem}`,
      `tone: ${result.tone}`,
      result.note,
    ]),
  };
}

const RUNS = { blind: BLIND, originality: ORIGINALITY } as const;

/** A task of a file of the source, as the file holds it. */
type Held = { file: string; tasks: SourceTask[] };

function readJson(path: string, problems: string[]): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    problems.push(`${path}: ${(error as Error).message}`);
    return undefined;
  }
}

/**
 * Record the results in the file at resultsPath into the tasks of the source in sourceFolder, as
 * agent on day, and give, by gate, the IDs of the tasks that passed and of those that failed. It
 * writes nothing, and refuses with every problem, unless every result can be recorded.
 */
export function record(
  sourceFolder: string,
  resultsPath: string,
  agent: string,
  mapPath?: string,
  day: string = today(),
): { gate: string; passed: string[]; failed: string[] } {
  const problems: string[] = [];
  const results = readJson(resultsPath, problems);
  const map =
    mapPath === undefined ? undefined : (readJson(mapPath, problems) as LearnerMap | undefined);
  if (problems.length > 0) throw new SourceError(problems);
  const kind = kindOf(results);
  if (!kind)
    throw new SourceError([
      `${resultsPath}: neither the blind solve's results, each with chosen, nor the originality check's, each with original`,
    ]);
  const validate = RUNS[kind];
  if (!validate(results))
    throw new SourceError(
      [...new Set((validate.errors ?? []).map((e) => `${resultsPath}: ${said(e)}`))].sort(byCode),
    );
  if (oneLine(agent) === "") throw new SourceError(["record: --agent names the agent"]);

  const held = new Map<string, Held>();
  const byId = new Map<string, { held: Held; at: number }>();
  for (const { name } of topicFiles(join(sourceFolder, "topics"))) {
    const file = `topics/${name}`;
    const tasks = readJson(join(sourceFolder, file), problems);
    if (!Array.isArray(tasks)) continue;
    const one: Held = { file, tasks: tasks as SourceTask[] };
    held.set(file, one);
    one.tasks.forEach((task, at) => {
      if (typeof task?.id === "string") byId.set(task.id, { held: one, at });
    });
  }
  const name = AI_GATES[kind === "blind" ? "G10" : "G11"];
  const seen = new Set<string>();
  const passed: string[] = [];
  const failed: string[] = [];
  const changed = new Set<Held>();
  for (const result of results as (Blind | Originality)[]) {
    const number = typeof result.id === "number" || /^[0-9]+$/u.test(result.id);
    const label = number ? numbered(Number(result.id)) : String(result.id);
    let id = String(result.id);
    let digest: string | undefined;
    if (number) {
      const mapped = map?.[label];
      if (!map) {
        problems.push(`${label}: a number of a learner's view, which only its map, --map, names`);
        continue;
      }
      if (!mapped) {
        problems.push(`${label}: the map ${mapPath} has no such number`);
        continue;
      }
      ({ id, digest } = mapped);
    }
    const where = number ? `${label} (${id})` : id;
    if (seen.has(id)) {
      problems.push(`${where}: has a second result in ${resultsPath}`);
      continue;
    }
    seen.add(id);
    const found = byId.get(id);
    if (!found) {
      problems.push(`${where}: the source holds no such task`);
      continue;
    }
    const task = found.held.tasks[found.at]!;
    const present = digestOf(task);
    if (digest !== undefined && digest !== present) {
      problems.push(
        `${where}: edited since its learner's view was written; write the view and solve it again`,
      );
      continue;
    }
    const { passed: pass, note } =
      kind === "blind"
        ? blindResult(task, result as Blind)
        : originalityResult(result as Originality);
    const gate: Gate = {
      passed: pass,
      agent: oneLine(agent),
      date: day,
      digest: present,
      ...(note === "" ? {} : { note }),
    };
    found.held.tasks[found.at] = { ...task, gates: { ...task.gates, [name]: gate } };
    changed.add(found.held);
    (pass ? passed : failed).push(id);
  }
  for (const one of changed) problems.push(...schemaProblems(one.tasks, `${one.file}: `));
  if (problems.length > 0) throw new SourceError(problems);
  for (const one of changed) {
    const path = join(sourceFolder, one.file);
    writeFileSync(`${path}.tmp`, `${JSON.stringify(one.tasks, null, 2)}\n`);
    renameSync(`${path}.tmp`, path);
  }
  return { gate: name, passed, failed };
}

/** What a run says, and the status it exits with. */
export function main(
  args: readonly string[],
  day?: string,
): { out: string; err: string; status: number } {
  const value = (flag: string) => {
    const at = args.indexOf(flag);
    return at < 0 ? undefined : (args[at + 1] ?? "");
  };
  const agent = value("--agent");
  const map = value("--map");
  const flags = new Set(
    ["--agent", "--map"].flatMap((flag) => {
      const at = args.indexOf(flag);
      return at < 0 ? [] : [at, at + 1];
    }),
  );
  const rest = args.filter((_, i) => !flags.has(i));
  if (
    rest.length !== 2 ||
    agent === undefined ||
    agent.startsWith("--") ||
    map?.startsWith("--") ||
    map === ""
  )
    return { out: "", err: `${USAGE}\n`, status: 2 };
  const [sourceFolder, resultsPath] = rest as [string, string];
  if (!existsSync(join(sourceFolder, "topics")))
    return { out: "", err: `record: ${sourceFolder} has no topics/\n`, status: 2 };
  try {
    const { gate, passed, failed } = record(sourceFolder, resultsPath, agent, map, day);
    const list = (ids: string[]) => (ids.length === 0 ? "none" : ids.join(", "));
    return {
      out: `gates.${gate}: recorded ${passed.length + failed.length}; passed ${list(passed)}; failed ${list(failed)}\n`,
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
