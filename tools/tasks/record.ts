// The results of the gates AI runs, written into the tasks of a module's source as gates.blind, G10,
// gates.originality, G11, and gates.help, G17, from the JSON their agents answer, by
// tools/tasks/prompts/blind.md, originality.md and help.md:
//
//   node tools/tasks/record.ts <source folder> <results.json> --agent <agent> [--map <map.json>]
//
// The results name each task by its number in the view its agent was given, with the view's map,
// <folder>.map.json, or by its ID, as the originality check's do. A result holds the digest
// of the text the agent judged — the map's for a number, the present one for an ID — so that an edit
// of the task voids it, as it voids the author's verdict. G10 passes when the option chosen is the
// key and no second reading stands; G11 when the task is the module's own and its tone is ok; G17
// when the simpler case has one answer, not the task's, and nothing is found in the texts that help.
// What the agent said goes into the note, each field on one line, and each result into the topic's
// record of attempts, where the next result does not replace it. Nothing is written unless every result
// can be: a task the source lacks, a number the map lacks, a task edited since its learner's view was
// written, a result of the wrong shape, and one of G17 for a module gates.json does not hold to it are
// each refused.

import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { addLines, type Line } from "./attempts.ts";
import { alike, optionTexts } from "./convert.ts";
import { AI_GATES, aiGates } from "./gates/task.ts";
import { numbers, pointed } from "./gates/text.ts";
import { readThresholds } from "./gates/thresholds.ts";
import { type LearnerMap, numbered } from "./learner.ts";
import { digestOf, today } from "./review.ts";
import type { Gate, SourceTask } from "./schema/task-source.ts";
import { reasonOf } from "./sides.ts";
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
  id: number | string;
  original: boolean;
  known_problem: string | null;
  tone: string;
  note?: string;
};

/** A result of the reading of the texts that help, as the agent of help.md answers it. */
export type Help = {
  id: number | string;
  /** Every answer a fair child can reach in the simpler case. */
  simpler_answers: string[];
  /** What is wrong in each text; empty where nothing is. */
  simpler_case: string[];
  leading_question: string[];
  solution: string[];
  note?: string;
};

const text = { type: "string" };
const texts = { type: "array", items: text };
const id = {
  oneOf: [
    { type: "integer", minimum: 1 },
    { type: "string", minLength: 1 },
  ],
};

const BLIND = new Ajv2020({ allErrors: true }).compile({
  type: "array",
  minItems: 1,
  items: {
    type: "object",
    properties: {
      id,
      chosen: { enum: [...LETTERS] },
      why: text,
      second_readings: texts,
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
      id,
      original: { type: "boolean" },
      known_problem: { type: ["string", "null"] },
      tone: text,
      note: text,
    },
    required: ["id", "original", "known_problem", "tone"],
    additionalProperties: false,
  },
});

const HELP = new Ajv2020({ allErrors: true }).compile({
  type: "array",
  minItems: 1,
  items: {
    type: "object",
    properties: {
      id,
      simpler_answers: texts,
      simpler_case: texts,
      leading_question: texts,
      solution: texts,
      note: text,
    },
    required: ["id", "simpler_answers", "simpler_case", "leading_question", "solution"],
    additionalProperties: false,
  },
});

/** Which gate a file of results is of, by what its first result holds. */
function kindOf(results: unknown): keyof typeof RUNS | undefined {
  const first = Array.isArray(results) ? (results[0] as Record<string, unknown>) : undefined;
  if (first && typeof first === "object" && "chosen" in first) return "blind";
  if (first && typeof first === "object" && "original" in first) return "originality";
  if (first && typeof first === "object" && "simpler_answers" in first) return "help";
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

/** The words "it cannot be told", as an agent may say them. */
const UNTOLD = /\b(?:cannot|can ?not|can't) (?:be told|tell)\b/iu;

/**
 * An answer without what does not tell two apart: an article, the last stop, a comma of thousands,
 * and the comma of a decimal, which an agent that reads the Russian writes.
 */
const plain = (answer: string) =>
  pointed(answer.replace(/’/gu, "'").replace(/(?<=\d),(?=\d{3}(?!\d))/gu, ""))
    .replace(/^(?:an?|the)\s+/iu, "")
    .replace(/\.$/u, "");

/** What puts a number below zero: the sign before its digits, or the words an agent says it by. */
const BELOW =
  /(?<![\p{L}\p{N}])(?:[−-](?=\d)|(?:minus|negative) )|(?<=[\p{L}\p{N}]) below (?:zero|0)(?![\p{L}\p{N}])/iu;

/** The one number an answer names, a number below zero with its sign; none where it names more or fewer. */
function oneNumber(answer: string): number | undefined {
  const [number, ...more] = numbers(answer.replace(BELOW, " "));
  if (number === undefined || more.length > 0) return undefined;
  return BELOW.test(answer) ? -number : number;
}

/**
 * Whether an answer to the simpler case is the answer of the task: its words, or its one number. Of a
 * key that gives its reason it is the reason: the side alone is half an answer, and a number in a
 * reason is none.
 */
function isKey(task: SourceTask, answer: string): boolean {
  const key = task.options[task.key]!;
  if ("scene" in key) return false;
  if ("text" in key && task.reasons)
    return alike(reasonOf(answer) ?? answer, reasonOf(key.text) ?? key.text);
  const words = plain(optionTexts(task.options, "", [])[task.key]!);
  const said = plain(answer);
  if ("undecided" in key && UNTOLD.test(said)) return true;
  const [asked, told] = [oneNumber(words), oneNumber(said)];
  if (asked !== undefined && told !== undefined) return asked === told;
  return alike(said, words);
}

/** G17: the result of the reading of the texts that help beside a task, by the task's key. */
export function helpResult(task: SourceTask, result: Help): { passed: boolean; note: string } {
  const clean = (list: readonly string[]) => list.map(oneLine).filter((said) => said !== "");
  const answers = clean(result.simpler_answers);
  const simpler = clean(result.simpler_case);
  if (answers.length !== 1) simpler.push(`it has ${answers.length} answers, not one`);
  if (answers.some((answer) => isKey(task, answer))) simpler.push("its answer is the task's");
  const leading = clean(result.leading_question);
  const solution = clean(result.solution);
  return {
    passed: simpler.length + leading.length + solution.length === 0,
    note: joined([
      `the simpler case's answer: ${answers.join(" or ") || "none"}`,
      simpler.length > 0 && `simpler case: ${simpler.join(" | ")}`,
      leading.length > 0 && `leading question: ${leading.join(" | ")}`,
      solution.length > 0 && `solution: ${solution.join(" | ")}`,
      result.note,
    ]),
  };
}

const RUNS = { blind: BLIND, originality: ORIGINALITY, help: HELP } as const;

/** The gate of each kind of results, by the name the tasks record it under. */
const GATE_OF = Object.fromEntries(
  Object.entries(AI_GATES).map(([gate, name]) => [name, gate]),
) as Record<keyof typeof RUNS, keyof typeof AI_GATES>;

function resultFor(kind: keyof typeof RUNS, task: SourceTask, result: Blind | Originality | Help) {
  if (kind === "blind") return blindResult(task, result as Blind);
  if (kind === "help") return helpResult(task, result as Help);
  return originalityResult(result as Originality);
}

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
      `${resultsPath}: neither the blind solve's results, each with chosen, nor the originality check's, each with original, nor those of the texts that help, each with simpler_answers`,
    ]);
  const validate = RUNS[kind];
  if (!validate(results))
    throw new SourceError(
      [...new Set((validate.errors ?? []).map((e) => `${resultsPath}: ${said(e)}`))].sort(byCode),
    );
  if (oneLine(agent) === "") throw new SourceError(["record: --agent names the agent"]);
  if (kind === "help" && !aiGates(readThresholds(sourceFolder)).some(([, held]) => held === "help"))
    throw new SourceError([
      "record: gates.json does not hold the module's tasks to G17, help_read, so its tasks take no result of it",
    ]);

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
  const lines = new Map<string, Line[]>();
  const seen = new Set<string>();
  const passed: string[] = [];
  const failed: string[] = [];
  const changed = new Set<Held>();
  for (const result of results as (Blind | Originality | Help)[]) {
    const number = typeof result.id === "number" || /^[0-9]+$/u.test(result.id);
    const label = number ? numbered(Number(result.id)) : String(result.id);
    let id = String(result.id);
    let digest: string | undefined;
    if (number) {
      const mapped = map?.[label];
      if (!map) {
        problems.push(`${label}: a number of a view, which only its map, --map, names`);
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
        `${where}: edited since its view was written; write the view and judge it again`,
      );
      continue;
    }
    const { passed: pass, note } = resultFor(kind, task, result);
    const gate: Gate = {
      passed: pass,
      agent: oneLine(agent),
      date: day,
      digest: present,
      ...(note === "" ? {} : { note }),
    };
    found.held.tasks[found.at] = { ...task, gates: { ...task.gates, [kind]: gate } };
    changed.add(found.held);
    (pass ? passed : failed).push(id);
    lines.set(task.topic, [
      ...(lines.get(task.topic) ?? []),
      {
        what: "judged",
        task: id,
        digest: present,
        gate: GATE_OF[kind],
        passed: pass,
        agent: gate.agent,
        date: day,
        ...(pass || note === "" ? {} : { note }),
      },
    ]);
  }
  for (const one of changed) problems.push(...schemaProblems(one.tasks, `${one.file}: `));
  if (problems.length > 0) throw new SourceError(problems);
  for (const one of changed) {
    const path = join(sourceFolder, one.file);
    writeFileSync(`${path}.tmp`, `${JSON.stringify(one.tasks, null, 2)}\n`);
    renameSync(`${path}.tmp`, path);
  }
  for (const [topic, added] of lines) addLines(sourceFolder, topic, added);
  return { gate: kind, passed, failed };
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
