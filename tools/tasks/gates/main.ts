// The gates of a module's tasks, run over its source, and their report, a table of each topic and
// every finding, as text or as JSON:
//
//   node tools/tasks/gates/main.ts <source folder> <module folder> [--topic <topic>] [--json]
//       [--agent <agent>]
//
// With --agent, the writer of the topic's tasks, it adds to the topic's record of attempts,
// attempts/<topic>.jsonl of the source, each task whose text the record does not hold yet, with what
// refused it. It exits 1 when a finding fails the run, 2 when it cannot run, and 0 otherwise. module-kit checks
// the format where it is on the PATH, and MathTrail's tasks are compared where MATHTRAIL_EXAMPLES
// names the folder of their examples.

import { recordAttempts, table } from "../attempts.ts";
import { SourceError } from "../source.ts";
import { moduleKitOnPath } from "./format.ts";
import { loadPool } from "./load.ts";
import { type Report, runGates } from "./run.ts";

const USAGE =
  "usage: gates/main.ts <source folder> <module folder> [--topic <topic> [--agent <agent>]] [--json]";

/** The report as text: a line of the module, the table of the topics, the findings and the notes. */
export function text(report: Report): string {
  const tasks = report.topics.reduce((n, t) => n + t.tasks, 0);
  const good = report.topics.reduce((n, t) => n + t.good, 0);
  const lines = [
    `The gates of ${report.module}: ${tasks} tasks in ${report.topics.length} ${report.topics.length === 1 ? "topic" : "topics"}, ${good} of them good`,
    "",
    ...table([
      ["topic", "tasks", "references", "good", "passed", "pictures", "read-off", "failed by gate"],
      ...report.topics.map((t) => [
        t.topic,
        String(t.tasks),
        String(t.references),
        String(t.good),
        String(t.passed),
        `${t.pictures}%${t.picture_target === null ? "" : ` of ${t.picture_target}%`}`,
        `${t.read_off}%`,
        Object.entries(t.failed)
          .map(([gate, n]) => `${gate} ${n}`)
          .join(", ") || "-",
      ]),
    ]),
  ];
  if (report.findings.length > 0) {
    lines.push(
      "",
      "Findings; FAIL is of a good task, or of a pool every task of which is good, and fails the run:",
    );
    for (const f of report.findings) {
      const where = f.task ?? (f.topic === "" ? "the module" : `the pool of ${f.topic}`);
      lines.push(`  ${f.failing ? "FAIL" : "wait"}  ${f.gate.padEnd(3)}  ${where}: ${f.message}`);
    }
  }
  if (report.notes.length > 0) lines.push("", "Notes:", ...report.notes.map((n) => `  ${n}`));
  lines.push("", report.failed ? "The gates fail." : "The gates pass.");
  return `${lines.join("\n")}\n`;
}

/** The output of a run and the status it exits with. */
export function main(
  args: readonly string[],
  env: Readonly<Record<string, string | undefined>> = process.env,
  day?: string,
): { out: string; err: string; status: number } {
  const json = args.includes("--json");
  const at = args.indexOf("--topic");
  const topic = at < 0 ? undefined : args[at + 1];
  const by = args.indexOf("--agent");
  const agent = by < 0 ? undefined : args[by + 1]?.trim();
  const taken = new Set([at, by].flatMap((i) => (i < 0 ? [] : [i, i + 1])));
  const rest = args.filter((arg, i) => arg !== "--json" && !taken.has(i));
  if (
    rest.length !== 2 ||
    (at >= 0 && (!topic || topic.startsWith("--"))) ||
    (by >= 0 && (!agent || agent.startsWith("--") || topic === undefined))
  )
    return { out: "", err: `${USAGE}\n`, status: 2 };
  const [sourceFolder, moduleFolder] = rest as [string, string];
  let report: Report;
  try {
    const pool = loadPool(sourceFolder, moduleFolder);
    if (topic !== undefined && !pool.topics.includes(topic) && !pool.ideas.has(topic))
      return { out: "", err: `gates: the source has no topic ${topic}\n`, status: 2 };
    report = runGates(pool, {
      topic,
      moduleKit: moduleKitOnPath(env.PATH),
      mathtrail: env.MATHTRAIL_EXAMPLES,
    });
    if (agent !== undefined && topic !== undefined) {
      const added = recordAttempts(sourceFolder, topic, report, agent, day);
      report.notes.push(
        `attempts: ${added.length === 0 ? "no text is new to the record" : `recorded ${added.join(", ")}`}`,
      );
    }
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    return { out: "", err: `${error.problems.join("\n")}\n`, status: 2 };
  }
  return {
    out: json ? `${JSON.stringify(report, null, 2)}\n` : text(report),
    err: "",
    status: report.failed ? 1 : 0,
  };
}

if (import.meta.main) {
  const { out, err, status } = main(process.argv.slice(2));
  process.stdout.write(out);
  process.stderr.write(err);
  process.exitCode = status;
}
