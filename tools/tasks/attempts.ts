// The record of the attempts at a topic's tasks, sources/<module>/attempts/<topic>.jsonl, one JSON a
// line, valid against schema/attempts.schema.json: each text of a task its writer gave the gates,
// with what refused it, which `just tasks gates --topic <topic> --agent <agent>` adds; each result of
// a gate AI runs, which `just tasks record` adds; and what an agent's run on the topic spent, which
// this file adds, since an agent writes many tasks in one run and its tokens are known of the run
// alone. A topic has a file of its own, only ever added to, so that writers at work on different
// topics never touch one file. Its report is what an accepted task costs, and what each gate refuses:
//
//   node tools/tasks/attempts.ts report <source folder> <module folder> [--topic <topic>] [--json]
//   node tools/tasks/attempts.ts spent <source folder> --topic <topic> --agent <agent>
//       --work <work> --tokens <n> [--tool-uses <n>] [--seconds <n>]

import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { GATES, type GateName, loadPool } from "./gates/load.ts";
import type { Report } from "./gates/run.ts";
import { AI_GATES } from "./gates/task.ts";
import { today } from "./review.ts";
import { byCode, SourceError, said, topicFiles } from "./source.ts";

const USAGE = `usage: attempts.ts report <source folder> <module folder> [--topic <topic>] [--json]
       attempts.ts spent <source folder> --topic <topic> --agent <agent> --work <work> --tokens <n> [--tool-uses <n>] [--seconds <n>]
`;

/** The folder of the source that holds the record, one file for each topic. */
export const ATTEMPTS = "attempts";

const EXTENSION = ".jsonl";

/** The findings of a gate a line of an attempt holds: the first of them, which say what refused it. */
const SAID = 3;

/** A text of a task given to the gates, and what refused it, by gate. */
export type Attempt = {
  what: "attempt";
  task: string;
  digest: string;
  agent: string;
  date: string;
  refused: Partial<Record<GateName, string[]>>;
};

/** A result of a gate AI runs, with what it found where the task did not pass. */
export type Judged = {
  what: "judged";
  task: string;
  digest: string;
  gate: GateName;
  passed: boolean;
  agent: string;
  date: string;
  note?: string;
};

/** What an agent's run on the topic spent. */
export type Spent = {
  what: "spent";
  work: string;
  agent: string;
  date: string;
  tokens: number;
  tool_uses?: number;
  seconds?: number;
};

export type Line = Attempt | Judged | Spent;

const validate = new Ajv2020({ allErrors: true, strictRequired: false }).compile(
  JSON.parse(
    readFileSync(join(import.meta.dirname, "schema", "attempts.schema.json"), "utf8"),
  ) as object,
);

/** What is wrong with a line by the schema, by the shape its what names, each problem after where. */
function lineProblems(value: unknown, where: string): string[] {
  if (validate(value)) return [];
  return [...new Set((validate.errors ?? []).map((e) => `${where}${said(e)}`))];
}

/** The file of a topic's record, from the source's folder. */
const fileOf = (topic: string) => `${ATTEMPTS}/${topic}${EXTENSION}`;

/** The lines of a topic's record, none where it has none yet; a line the schema refuses is refused. */
export function readAttempts(sourceFolder: string, topic: string): Line[] {
  const path = join(sourceFolder, fileOf(topic));
  if (!existsSync(path)) return [];
  const problems: string[] = [];
  const lines: Line[] = [];
  readFileSync(path, "utf8")
    .split("\n")
    .forEach((text, i) => {
      if (text.trim() === "") return;
      const where = `${fileOf(topic)}:${i + 1}: `;
      let value: unknown;
      try {
        value = JSON.parse(text);
      } catch (error) {
        problems.push(`${where}${(error as Error).message}`);
        return;
      }
      const wrong = lineProblems(value, where);
      if (wrong.length > 0) problems.push(...wrong);
      else lines.push(value as Line);
    });
  if (problems.length > 0) throw new SourceError(problems);
  return lines;
}

/** Add lines to the end of a topic's record; nothing is written unless the schema takes them all. */
export function addLines(sourceFolder: string, topic: string, lines: readonly Line[]): void {
  if (lines.length === 0) return;
  const problems = lines.flatMap((line) => lineProblems(line, `${fileOf(topic)}: `));
  if (problems.length > 0) throw new SourceError([...new Set(problems)]);
  mkdirSync(join(sourceFolder, ATTEMPTS), { recursive: true });
  appendFileSync(
    join(sourceFolder, fileOf(topic)),
    lines.map((line) => `${JSON.stringify(line)}\n`).join(""),
  );
}

/** The gates whose findings a line of an attempt leaves out: AI's, which have their own, and the author's. */
const APART = new Set<string>([...Object.keys(AI_GATES), "G14"]);

/** The gates of a topic's pool, which judge no one task. */
const POOL = new Set<GateName>(["G9", "G12", "G13"]);

/**
 * Whether a gate a program runs judged a text, by what refused it: a text the schema refuses goes to
 * no other gate, and one whose scenes do not draw to no proof and no alt.
 */
function judgedBy(gate: GateName, refused: Attempt["refused"]): boolean {
  if (APART.has(gate) || POOL.has(gate)) return false;
  if (refused.G0) return gate === "G0";
  return !(refused.G2 && (gate === "G3" || gate === "G4"));
}

/** The name an attempt gives a task: its ID, or, where that is no line of text, the file it stands in. */
const nameOf = (row: Report["tasks"][number]) => (/^\S(.*\S)?$/u.test(row.id) ? row.id : row.file);

/**
 * Add an attempt for each task of the topic in a report of the gates whose text the record holds no
 * attempt of yet, as agent on day, and give the IDs of those tasks. A task the author dropped is no
 * attempt.
 */
export function recordAttempts(
  sourceFolder: string,
  topic: string,
  report: Report,
  agent: string,
  day: string = today(),
): string[] {
  const held = new Set(
    readAttempts(sourceFolder, topic).flatMap((line) =>
      line.what === "attempt" ? [`${line.task}\0${line.digest}`] : [],
    ),
  );
  const lines = report.tasks
    .filter((row) => row.topic === topic && row.status !== "drop")
    .filter((row) => !held.has(`${nameOf(row)}\0${row.digest}`))
    .map((row): Attempt => {
      const refused: Attempt["refused"] = {};
      for (const { gate, message } of row.findings)
        if (!APART.has(gate)) {
          refused[gate] ??= [];
          if (refused[gate].length < SAID) refused[gate].push(message);
        }
      return { what: "attempt", task: nameOf(row), digest: row.digest, agent, date: day, refused };
    });
  addLines(sourceFolder, topic, lines);
  return lines.map((line) => line.task);
}

/** How often a gate judged a text, and how often it refused one. */
export type GateCount = { judged: number; refused: number };

/** What the record says of a topic, or of them all. */
export type Cost = {
  /** The tasks of the source the author has not dropped, and those good on their present text. */
  tasks: number;
  good: number;
  /** The texts given to the gates, AI's or a program's, each once, and the tasks they are of. */
  attempts: number;
  tried: number;
  tokens: number;
  /** The tokens by the work they were spent on. */
  works: Record<string, number>;
  gates: Partial<Record<GateName, GateCount>>;
};

const ORDER = Object.keys(GATES) as GateName[];

function costOf(lines: readonly Line[], tasks: number, good: number): Cost {
  const texts = new Set<string>();
  const tried = new Set<string>();
  const works: Record<string, number> = {};
  const counts = new Map<GateName, GateCount>();
  const count = (gate: GateName, refused: boolean) => {
    const held = counts.get(gate) ?? { judged: 0, refused: 0 };
    counts.set(gate, { judged: held.judged + 1, refused: held.refused + (refused ? 1 : 0) });
  };
  let tokens = 0;
  for (const line of lines) {
    if (line.what === "spent") {
      tokens += line.tokens;
      works[line.work] = (works[line.work] ?? 0) + line.tokens;
      continue;
    }
    texts.add(`${line.task}\0${line.digest}`);
    tried.add(line.task);
    if (line.what === "judged") count(line.gate, !line.passed);
    else
      for (const gate of ORDER) if (judgedBy(gate, line.refused)) count(gate, gate in line.refused);
  }
  const gates: Cost["gates"] = {};
  for (const gate of ORDER) {
    const held = counts.get(gate);
    if (held) gates[gate] = held;
  }
  return { tasks, good, attempts: texts.size, tried: tried.size, tokens, works, gates };
}

/** The record of a module: what each topic with a record cost, and all of them together. */
export type Costs = { module: string; topics: ({ topic: string } & Cost)[]; all: Cost };

/** What the tasks of the source in sourceFolder cost, by its record: of every topic with one, or of topic. */
export function costs(sourceFolder: string, moduleFolder: string, topic?: string): Costs {
  const folder = join(sourceFolder, ATTEMPTS);
  const topics = (existsSync(folder) ? readdirSync(folder) : [])
    .filter((name) => name.endsWith(EXTENSION))
    .map((name) => name.slice(0, -EXTENSION.length))
    .filter((name) => topic === undefined || name === topic)
    .sort(byCode);
  const pool = loadPool(sourceFolder, moduleFolder);
  const problems: string[] = [];
  const read = topics.flatMap((name) => {
    try {
      const live = pool.entries.filter((e) => e.task.topic === name && e.status !== "drop");
      const good = live.filter((e) => e.status === "good").length;
      return [{ topic: name, lines: readAttempts(sourceFolder, name), tasks: live.length, good }];
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      problems.push(...error.problems);
      return [];
    }
  });
  if (problems.length > 0) throw new SourceError(problems);
  const sum = (member: "tasks" | "good") => read.reduce((n, one) => n + one[member], 0);
  return {
    module: pool.module,
    topics: read.map((one) => ({ topic: one.topic, ...costOf(one.lines, one.tasks, one.good) })),
    all: costOf(
      read.flatMap((one) => one.lines),
      sum("tasks"),
      sum("good"),
    ),
  };
}

/** Rows as columns: the first and the last to the left, the numbers between them to the right. */
export function table(rows: readonly string[][]): string[] {
  const widths = rows[0]!.map((_, i) => Math.max(...rows.map((row) => row[i]!.length)));
  return rows.map((row) =>
    row
      .map((cell, i) =>
        i === 0 || i === row.length - 1 ? cell.padEnd(widths[i]!) : cell.padStart(widths[i]!),
      )
      .join("  ")
      .trimEnd(),
  );
}

/** A quotient to digits places, or a dash where there is nothing to divide by. */
const per = (n: number, by: number, digits = 0) => (by === 0 ? "-" : (n / by).toFixed(digits));

function text(found: Costs): string {
  const row = (name: string, cost: Cost) => [
    name,
    String(cost.tasks),
    String(cost.good),
    String(cost.attempts),
    per(cost.attempts, cost.tried, 1),
    String(cost.tokens),
    cost.tokens === 0 ? "-" : per(cost.tokens, cost.good),
    Object.entries(cost.gates)
      .flatMap(([gate, { refused }]) => (refused > 0 ? [`${gate} ${refused}`] : []))
      .join(", ") || "-",
  ];
  const works = Object.entries(found.all.works).sort(([, a], [, b]) => b - a);
  return `${[
    `The attempts at the tasks of ${found.module}:`,
    "",
    ...table([
      ["topic", "tasks", "good", "attempts", "a task", "tokens", "a good task", "refused by gate"],
      ...found.topics.map((topic) => row(topic.topic, topic)),
      row("all", found.all),
    ]),
    "",
    ...table([
      ["gate", "judged", "refused", "share", "what it holds a task to"],
      ...Object.entries(found.all.gates).map(([gate, { judged, refused }]) => [
        gate,
        String(judged),
        String(refused),
        `${per(100 * refused, judged)}%`,
        GATES[gate as GateName],
      ]),
    ]),
    ...(works.length === 0
      ? []
      : ["", `Tokens by work: ${works.map(([work, tokens]) => `${work} ${tokens}`).join(", ")}`]),
  ].join("\n")}\n`;
}

/** The flags of a run by name and what is left; undefined where a flag has no value or is unknown. */
function flagsOf(args: readonly string[], valued: readonly string[]) {
  const flags = new Map<string, string>();
  const rest: string[] = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]!;
    if (!arg.startsWith("--")) {
      rest.push(arg);
      continue;
    }
    const value = args[i + 1];
    if (!valued.includes(arg) || value === undefined || value.startsWith("--")) return undefined;
    flags.set(arg, value);
    i += 1;
  }
  return { flags, rest };
}

const COUNTS = {
  "--tokens": "tokens",
  "--tool-uses": "tool_uses",
  "--seconds": "seconds",
} as const;

function spent(args: readonly string[], day: string): string | undefined {
  const parsed = flagsOf(args, ["--topic", "--agent", "--work", ...Object.keys(COUNTS)]);
  const [topic, agent, work, tokens] = ["--topic", "--agent", "--work", "--tokens"].map((flag) =>
    parsed?.flags.get(flag),
  );
  if (parsed?.rest.length !== 1 || !topic || !agent || !work || !tokens) return undefined;
  const source = parsed.rest[0]!;
  const topics = join(source, "topics");
  if (
    !topicFiles(topics).some((f) => f.topic === topic) &&
    !existsSync(join(topics, `${topic}.md`))
  )
    throw new SourceError([`attempts: the source has no topic ${topic}`]);
  const line: Spent = { what: "spent", work, agent: agent.trim(), date: day, tokens: 0 };
  for (const [flag, member] of Object.entries(COUNTS)) {
    const value = parsed.flags.get(flag);
    if (value === undefined) continue;
    if (!/^\d+$/.test(value))
      throw new SourceError([`attempts: ${flag} is a whole number, not ${value}`]);
    line[member] = Number(value);
  }
  addLines(source, topic, [line]);
  return `${fileOf(topic)}: ${tokens} tokens of ${line.agent}, ${work}\n`;
}

function reported(args: readonly string[]): string | undefined {
  const json = args.includes("--json");
  const parsed = flagsOf(
    args.filter((arg) => arg !== "--json"),
    ["--topic"],
  );
  if (parsed?.rest.length !== 2) return undefined;
  const [source, module] = parsed.rest as [string, string];
  const topic = parsed.flags.get("--topic");
  const found = costs(source, module, topic);
  if (json) return `${JSON.stringify(found, null, 2)}\n`;
  if (found.topics.length === 0)
    return `${topic === undefined ? found.module : topic}: no attempt is recorded yet\n`;
  return text(found);
}

/** What a run says, and the status it exits with. */
export function main(
  args: readonly string[],
  day: string = today(),
): { out: string; err: string; status: number } {
  const [command, ...rest] = args;
  try {
    let out: string | undefined;
    if (command === "report") out = reported(rest);
    if (command === "spent") out = spent(rest, day);
    if (out === undefined) return { out: "", err: USAGE, status: 2 };
    return { out, err: "", status: 0 };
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
