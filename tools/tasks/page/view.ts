// What the review page shows of a module's source: every task as the learner sees it — its
// statement, its pictures with their words, its five options with the words of each trap — and
// what the author judges it by — the key, the solution and its picture, the solver's proof, what
// helps, and what the gates found —, with a row of each topic. A topic's reference tasks come first,
// each marked as one, and a task written by an older idea of its topic than the present one is
// marked so. It is read from the source again
// whenever a file it reads changes, and the pictures of a text already drawn are kept.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { type Converted, convertTask, optionTexts } from "../convert.ts";
import { loadPool, type Pool } from "../gates/load.ts";
import { type Found, type Report, runGates, type TopicRow } from "../gates/run.ts";
import { aiGates, proofOf, resultOf, solverFor } from "../gates/task.ts";
import { ZOOM } from "../render.ts";
import type { Filed, Status } from "../review.ts";
import type { Gate, Reason, SourceTask, SourceTrap } from "../schema/task-source.ts";
import {
  byCode,
  isReference,
  type Placed,
  readIfThere,
  SourceError,
  topicOfFile,
} from "../source.ts";
import { ideaDigest } from "../stamp.ts";

/** What a run of the gates is given beyond the pool, as the gates' own run takes it. */
export type GateOptions = { moduleKit?: string | undefined; mathtrail?: string | undefined };

/**
 * A picture a task shows, by the address the page fetches it from, at the size the module gives it.
 * The address names the picture's bytes: the same text on another sheet is another picture.
 */
export type Shown = { url: string; alt: string; width: number; height: number };

/**
 * An option of a task: its words on the button, whether it is the key, its trap, and, where the
 * options give their reasons, what it leans on.
 */
export type ShownOption = {
  text: string;
  key: boolean;
  trap: string | null;
  says: string | null;
  reason: Reason | null;
};

/**
 * A gate AI runs, G10, G11 or G17, as the page shows it for a task: its result on the task's present
 * text, or none, and a result given to another text, which an edit has voided.
 */
export type AiView = { gate: string; name: string; result: Gate | null; voided: Gate | null };

/** A task as the page shows it. */
export type TaskView = {
  id: string;
  topic: string;
  file: string;
  /** Whether it is a reference task of its topic, by the file it stands in. */
  reference: boolean;
  /** Whether it was written by an idea of its topic other than the present one, by made.idea. */
  olderIdea: boolean;
  status: Status;
  digest: string;
  /** Whether the schema takes the task; the page shows the raw task of one it refuses. */
  valid: boolean;
  verdict: Filed | null;
  difficulty: number | null;
  /** The type of the task, where the module sets types. */
  type: string | null;
  statement: string;
  /** The pictures of the statement: its scene, and the picture of choices. */
  pictures: Shown[];
  options: ShownOption[];
  solution: string;
  solutionPictures: Shown[];
  solver: {
    name: string | null;
    proved: boolean;
    answer: string | null;
    why: string | null;
    reads: string[];
  };
  unknown: string;
  leading_question: string;
  simpler_case: string;
  techniques: string[];
  leak_phrases: string[];
  facts: string[];
  units: string[];
  question: unknown;
  made: unknown;
  /** The gates AI runs, in their order, each with its result. */
  ai: AiView[];
  /** What the gates found in the task, but for the author's verdict, which status is. */
  findings: Found[];
  /** Why the converter cannot write the task. */
  problems: string[];
  /** The task as its file holds it, for one the schema refuses. */
  raw: unknown;
};

/** A task in the list. */
export type Row = {
  id: string;
  topic: string;
  reference: boolean;
  olderIdea: boolean;
  status: Status;
  difficulty: number | null;
  /** The findings of the gates, but for the author's verdict. */
  findings: number;
  picture: boolean;
  statement: string;
};

/** The page's view of a module's source, or why it cannot be read. */
export type View = {
  module: string;
  topics: TopicRow[];
  rows: Row[];
  tasks: Map<string, TaskView>;
  /** The PNG of each picture, by the address the page fetches it from. */
  pictures: Map<string, Buffer>;
  /** What the gates found of a topic's pool or of the module. */
  pool: Found[];
  notes: string[];
  /** Why the source cannot be read; the rest is empty then. */
  problems: string[];
};

/** Where the page fetches a picture of media/pictures/ from. */
export const MEDIA = "/media/";

function files(folder: string, from: string, out: string[]): string[] {
  if (!existsSync(folder)) return out;
  for (const name of readdirSync(folder).sort(byCode)) {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) files(path, `${from}${name}/`, out);
    else if (!name.endsWith(".tmp")) out.push(`${from}${name}`);
  }
  return out;
}

/**
 * The digest of every file the view is read from: the source's, and the files of the module that
 * the gates read beside it. The tasks of the other modules, which near duplicates are sought
 * among, are not in it: the page reads them again only when the source or the module changes.
 */
export function fingerprint(sourceFolder: string, moduleFolder: string): string {
  const hash = createHash("sha256");
  const read = (folder: string, names: readonly string[], prefix: string) => {
    for (const name of names) {
      const path = join(folder, name);
      const bytes = readIfThere(path, { folders: true });
      if (bytes === undefined) continue;
      hash.update(`${prefix}${name}\0`);
      hash.update(bytes);
      hash.update("\0");
    }
  };
  read(sourceFolder, files(sourceFolder, "", []), "source/");
  read(
    moduleFolder,
    ["manifest.yaml", "skill-graph.yaml", "traps.yaml", "techniques.yaml"],
    "module/",
  );
  return hash.digest("hex");
}

/** The tasks the converter has written, or why it cannot, by their sheet and the digest of their text. */
export type Drawings = Map<string, Converted | string[]>;

function converted(placed: Placed, digest: string, module: string, drawings: Drawings) {
  const key = `${placed.sheet ?? "wide"} ${digest}`;
  const known = drawings.get(key);
  if (known) return known;
  let made: Converted | string[];
  try {
    made = convertTask(placed, module, "review");
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    made = [...error.problems];
  }
  drawings.set(key, made);
  return made;
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function list(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function solverOf(task: SourceTask, pool: Pool): TaskView["solver"] {
  const idea = pool.ideas.get(task.topic);
  const chosen = solverFor(task, idea);
  if (!("name" in chosen))
    return { name: null, proved: false, answer: null, why: chosen.why, reads: [] };
  const proof = proofOf(task, idea);
  if (!proof)
    return {
      name: chosen.name,
      proved: false,
      answer: null,
      why: "the solver refuses the scene, the question, the givens or the options",
      reads: [],
    };
  if (proof.proved)
    return {
      name: chosen.name,
      proved: true,
      answer: optionTexts([proof.answer], "", [])[0]!,
      why: null,
      reads: proof.reads,
    };
  return { name: chosen.name, proved: false, answer: null, why: proof.why, reads: proof.reads };
}

function aiOf(task: SourceTask, valid: boolean, pool: Pool): AiView[] {
  return aiGates(pool.thresholds).map(([gate, name]) => {
    const result = valid ? (resultOf(task, name) ?? null) : null;
    const held = valid ? (task.gates?.[name] ?? null) : null;
    return { gate, name, result, voided: result ? null : held };
  });
}

function optionsOf(task: SourceTask): ShownOption[] {
  const texts = optionTexts(task.options, "", []);
  return texts.map((words, i) => {
    const trap = (task.traps[i] ?? null) as SourceTrap | null;
    return {
      text: words,
      key: i === task.key,
      trap: trap?.trap ?? null,
      says: trap?.text ?? null,
      reason: task.reasons?.[i] ?? null,
    };
  });
}

function shownOf(made: Converted, pictures: Map<string, Buffer>) {
  const statement: Shown[] = [];
  const solution: Shown[] = [];
  for (const picture of made.pictures) {
    const url = `${MEDIA}${picture.path}`;
    pictures.set(url, picture.png);
    const shown = {
      url: `${url}?png=${createHash("sha256").update(picture.png).digest("hex").slice(0, 12)}`,
      alt: picture.alt,
      width: Math.round(picture.width / ZOOM),
      height: Math.round(picture.height / ZOOM),
    };
    (picture.path.endsWith("-solution.png") ? solution : statement).push(shown);
  }
  return { statement, solution };
}

/** Read the view of the source in sourceFolder for the module in moduleFolder. */
export function readView(
  sourceFolder: string,
  moduleFolder: string,
  options: GateOptions = {},
  drawings: Drawings = new Map(),
): View {
  let pool: Pool;
  let report: Report;
  try {
    pool = loadPool(sourceFolder, moduleFolder);
    report = runGates(pool, options);
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    return {
      module: "",
      topics: [],
      rows: [],
      tasks: new Map(),
      pictures: new Map(),
      pool: [],
      notes: [],
      problems: [...error.problems],
    };
  }
  const pictures = new Map<string, Buffer>();
  const tasks = new Map<string, TaskView>();
  const rows: Row[] = [];
  const reported = new Map(report.tasks.map((row) => [row.id, row]));
  const ideas = new Map<string, string | undefined>();
  const ideaOf = (topic: string) => {
    if (!ideas.has(topic)) ideas.set(topic, ideaDigest(sourceFolder, topic));
    return ideas.get(topic);
  };
  for (const entry of pool.entries) {
    const { task, file, valid, status, digest } = entry;
    const row = reported.get(task.id);
    const findings = (row?.findings ?? []).filter((f) => f.gate !== "G14");
    const topic = typeof task.topic === "string" ? task.topic : topicOfFile(file);
    const idea = (task.made as { idea?: unknown } | undefined)?.idea;
    const present = ideaOf(topic);
    const view: TaskView = {
      id: task.id,
      topic,
      file,
      reference: isReference(file),
      olderIdea: typeof idea === "string" && present !== undefined && idea !== present,
      status,
      digest,
      valid,
      verdict: pool.verdicts.get(task.id) ?? null,
      difficulty: typeof task.difficulty === "number" ? task.difficulty : null,
      type: text(task.type) || null,
      statement: text(task.statement),
      pictures: [],
      options: [],
      solution: text(task.solution),
      solutionPictures: [],
      solver: { name: null, proved: false, answer: null, why: null, reads: [] },
      unknown: text(task.unknown),
      leading_question: text(task.leading_question),
      simpler_case: text(task.simpler_case),
      techniques: list(task.techniques),
      leak_phrases: list(task.leak_phrases),
      facts: list(task.facts),
      units: list(task.units),
      question: task.question ?? null,
      made: task.made ?? null,
      ai: aiOf(task, valid, pool),
      findings,
      problems: [],
      raw: valid ? null : task,
    };
    if (valid) {
      view.options = optionsOf(task);
      view.solver = solverOf(task, pool);
      const made = converted(entry, digest, pool.module, drawings);
      if (Array.isArray(made)) view.problems = made;
      else {
        const shown = shownOf(made, pictures);
        view.pictures = shown.statement;
        view.solutionPictures = shown.solution;
      }
    }
    if (!tasks.has(task.id)) {
      tasks.set(task.id, view);
      rows.push({
        id: task.id,
        topic,
        reference: view.reference,
        olderIdea: view.olderIdea,
        status,
        difficulty: view.difficulty,
        findings: findings.length,
        picture: view.pictures.length > 0,
        statement: view.statement,
      });
    }
  }
  return {
    module: pool.module,
    topics: report.topics,
    rows,
    tasks,
    pictures,
    pool: report.findings.filter((f) => f.task === null),
    notes: report.notes,
    problems: [],
  };
}
