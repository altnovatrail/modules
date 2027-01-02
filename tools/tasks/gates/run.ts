// The gates in their order over a module's pool, and their report: a row of each topic, what every
// gate found, and whether the run fails. A finding fails the run only where the author has found
// the task good on its present text — the others wait in the source for the author, and no build
// puts them into the module —, and a finding of a topic's pool, or of the module, only once every
// task of the topic, or of the module, is good.

import { bandOf } from "../convert.ts";
import type { Filed, Status } from "../review.ts";
import { byCode, isReference, SourceError } from "../source.ts";
import {
  comparedTask,
  duplicates,
  MATHTRAIL_GRADES,
  mathtrailTasks,
  moduleTasks,
} from "./duplicates.ts";
import { checkFormat, convertAll } from "./format.ts";
import { withinLimits } from "./limits.ts";
import { type Entry, type Finding, GATES, type GateName, type Pool, valid } from "./load.ts";
import { balance, difficulties, modulePictures, pictured, pictures, readOff } from "./pool.ts";
import { reasoned } from "./reasons.ts";
import { solutionAgrees } from "./solution.ts";
import {
  aiGates,
  alt,
  author,
  catalogue,
  options as optionsGate,
  proof,
  reading,
  recorded,
  scenes,
} from "./task.ts";
import { limitsOf } from "./thresholds.ts";
import { typed, typesOfTopic } from "./types.ts";

/** What a run of the gates is given beyond the pool. */
export type Options = {
  /**
   * The one topic whose tasks and pool the report gives; all when none. The gates of a task run on its
   * tasks alone then, and module-kit's findings of the module as a whole are left to a run of all.
   */
  topic?: string | undefined;
  /** The module-kit that checks the format; G7 checks only the repository's own test without it. */
  moduleKit?: string | undefined;
  /** The folder of MathTrail's examples, content/examples of mathtrail-standalone; not compared without it. */
  mathtrail?: string | undefined;
};

/** A finding, and whether it fails the run. */
export type Found = Finding & { failing: boolean };

/** A task in the report: where it stands with the author, and what the gates found. */
export type TaskRow = {
  id: string;
  topic: string;
  file: string;
  /** Whether it is a reference task of its topic, by the file it stands in. */
  reference: boolean;
  status: Status;
  digest: string;
  verdict?: Filed;
  findings: Found[];
};

/** A topic in the report. */
export type TopicRow = {
  topic: string;
  tasks: number;
  /** The reference tasks among them. */
  references: number;
  good: number;
  /** The tasks no gate found anything in. */
  passed: number;
  /** By gate, the tasks it found something in. */
  failed: Partial<Record<GateName, number>>;
  /** The share of the topic's tasks that show a picture, and the idea's. */
  pictures: number;
  picture_target: number | null;
  read_off: number;
};

/** The report of a run. */
export type Report = {
  module: string;
  topics: TopicRow[];
  tasks: TaskRow[];
  /** Every finding: of tasks, of topics' pools and of the module. */
  findings: Found[];
  /** What the run did not check, and why. */
  notes: string[];
  failed: boolean;
};

/** Run the gates over the pool. */
export function runGates(pool: Pool, options: Options = {}): Report {
  const findings: Finding[] = [...pool.findings];
  const notes: string[] = [];
  const entries = valid(pool);
  const live = entries.filter((e) => e.status !== "drop");
  const inTopic = (entry: Entry) =>
    options.topic === undefined || entry.task.topic === options.topic;
  const asked = live.filter(inTopic);
  const ai = aiGates(pool.thresholds);
  const seen = new Map<string, number>();
  for (const { task } of pool.entries) seen.set(task.id, (seen.get(task.id) ?? 0) + 1);
  const twice = new Set([...seen].filter(([, n]) => n > 1).map(([id]) => id));
  const add = (gate: GateName, entry: Entry, messages: readonly string[]) => {
    for (const message of messages)
      findings.push({ gate, topic: entry.task.topic, task: entry.task.id, message });
  };

  for (const entry of entries.filter(inTopic)) {
    const { task } = entry;
    if (entry.status !== "drop") {
      const idea = pool.ideas.get(task.topic);
      const limits = limitsOf(pool.thresholds, task.topic);
      add("G1", entry, catalogue(task, { ...pool, idea, twice }));
      const drawn = scenes(task, entry.sheet);
      add("G2", entry, drawn);
      if (drawn.length === 0) {
        add("G3", entry, proof(task, idea));
        add("G4", entry, alt(task, idea, entry.sheet));
      }
      add("G5", entry, reading(task, limits));
      add("G6", entry, [...optionsGate(task, limits), ...reasoned(task)]);
      for (const [gate, name] of ai) add(gate, entry, recorded(task, name, entry.status));
      add("G15", entry, withinLimits(task, idea));
      add("G16", entry, solutionAgrees(task));
      add("G18", entry, typed(task, idea, pool.thresholds.types));
    }
    add("G14", entry, author(entry.status, pool.verdicts.get(task.id)));
  }
  for (const [id, verdict] of pool.verdicts)
    if (!seen.has(id) && verdict.verdict !== "drop")
      findings.push({
        gate: "G14",
        topic: verdict.topic,
        task: id,
        message: `review/${verdict.topic}.json: a verdict ${verdict.verdict} on a task the source does not hold`,
      });

  try {
    const { converted, refused } = convertAll(asked, pool.module, bandOf(pool.moduleFolder));
    for (const entry of asked) add("G7", entry, refused.get(entry.task.id) ?? []);
    if (options.moduleKit) {
      const found = checkFormat(pool.moduleFolder, converted, options.moduleKit);
      for (const entry of asked) add("G7", entry, found.tasks.get(entry.task.id) ?? []);
      const ofModule = options.topic === undefined ? found.module : [];
      for (const message of [...ofModule, ...(found.failed === undefined ? [] : [found.failed])])
        findings.push({ gate: "G7", topic: "", task: null, message });
      if (options.topic !== undefined)
        notes.push("G7: the format of the module as a whole is checked by a run of all its topics");
    }
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    for (const message of error.problems)
      findings.push({ gate: "G7", topic: "", task: null, message });
  }
  if (!options.moduleKit)
    notes.push("G7: module-kit is not on the PATH, so module-kit did not check the format");

  const grades = pool.thresholds.mathtrail_grades ?? MATHTRAIL_GRADES;
  const mathtrail = mathtrailTasks(options.mathtrail, grades);
  notes.push(
    mathtrail
      ? `G8: compared with ${mathtrail.length} tasks of MathTrail for grades ${grades.join(", ")}`
      : "G8: not compared with MathTrail's tasks: MATHTRAIL_EXAMPLES names no folder of them",
  );
  const others = [...moduleTasks(pool.moduleFolder), ...(mathtrail ?? [])];
  const near = duplicates(
    live.map((entry) => {
      const limits = limitsOf(pool.thresholds, entry.task.topic);
      return {
        compared: comparedTask(
          isReference(entry.file) ? "the references" : "the pool",
          entry.task,
          entry.sheet,
        ),
        good: entry.status === "good",
        likeness: {
          similarity: limits.duplicate_similarity,
          counts: limits.duplicate_counts,
          retold: { numbers: limits.retold_numbers, places: limits.retold_places },
        },
      };
    }),
    others,
    options.topic === undefined ? undefined : new Set(asked.map((e) => e.task.id)),
  );
  for (const entry of asked) add("G8", entry, near.get(entry.task.id) ?? []);

  const topics = [...new Set([...pool.topics, ...pool.ideas.keys()])].sort(byCode);
  for (const topic of topics) {
    const own = live.filter((e) => e.task.topic === topic);
    const tasks = own.map((e) => e.task);
    const idea = pool.ideas.get(topic);
    const limits = limitsOf(pool.thresholds, topic);
    const of = (gate: GateName, messages: string[]) => {
      for (const message of messages) findings.push({ gate, topic, task: null, message });
    };
    of("G9", difficulties(tasks, limits));
    of("G12", pictures(tasks, idea, limits));
    of("G13", balance(tasks, idea, limits, pool.sheet));
    of(
      "G18",
      typesOfTopic(
        own.map((e) => ({ task: e.task, reference: isReference(e.file) })),
        idea,
        limits,
        pool.thresholds.types,
      ),
    );
  }
  const share = modulePictures(
    live.map((e) => e.task),
    pool.skills,
    pool.thresholds.picture_share,
  );
  for (const message of share.findings)
    findings.push({ gate: "G12", topic: "", task: null, message });
  if (share.note) notes.push(`G12: ${share.note}`);

  return report(pool, findings, notes, topics, options.topic);
}

const ORDER = Object.keys(GATES) as GateName[];

function report(
  pool: Pool,
  findings: readonly Finding[],
  notes: string[],
  topics: readonly string[],
  only: string | undefined,
): Report {
  const status = new Map(pool.entries.map((e) => [e.task.id, e.status]));
  const live = pool.entries.filter((e) => e.status !== "drop");
  const allGood = (topic: string) => {
    const scope = live.filter((e) => topic === "" || e.task.topic === topic);
    return scope.length > 0 && scope.every((e) => e.status === "good");
  };
  const found: Found[] = findings
    .filter((f) => only === undefined || f.topic === only || (f.topic === "" && f.task === null))
    .map((f) => ({
      ...f,
      failing: f.task === null ? allGood(f.topic) : status.get(f.task) === "good",
    }))
    .sort(
      (a, b) =>
        a.topic.localeCompare(b.topic) ||
        (a.task ?? "").localeCompare(b.task ?? "") ||
        ORDER.indexOf(a.gate) - ORDER.indexOf(b.gate),
    );
  const rows: TaskRow[] = pool.entries
    .filter((e) => only === undefined || e.task.topic === only)
    .map((e) => {
      const verdict = pool.verdicts.get(e.task.id);
      return {
        id: e.task.id,
        topic: e.task.topic,
        file: e.file,
        reference: isReference(e.file),
        status: e.status,
        digest: e.digest,
        ...(verdict ? { verdict } : {}),
        findings: found.filter((f) => f.task === e.task.id),
      };
    });
  const topicRows: TopicRow[] = topics
    .filter((topic) => only === undefined || topic === only)
    .map((topic) => {
      const own = rows.filter((r) => r.topic === topic && r.status !== "drop");
      const tasks = live.filter((e) => e.task.topic === topic).map((e) => e.task);
      const failed: Partial<Record<GateName, number>> = {};
      for (const gate of ORDER) {
        const n = own.filter((r) => r.findings.some((f) => f.gate === gate)).length;
        if (n > 0) failed[gate] = n;
      }
      const idea = pool.ideas.get(topic);
      return {
        topic,
        tasks: own.length,
        references: own.filter((r) => r.reference).length,
        good: own.filter((r) => r.status === "good").length,
        passed: own.filter((r) => r.findings.length === 0).length,
        failed,
        pictures: Math.round(pictured(tasks)),
        picture_target: idea?.picture ?? null,
        read_off: Math.round(readOff(tasks, idea, pool.sheet)),
      };
    });
  return {
    module: pool.module,
    topics: topicRows,
    tasks: rows,
    findings: found,
    notes,
    failed: found.some((f) => f.failing),
  };
}
