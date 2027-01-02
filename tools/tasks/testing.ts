// What the tests of the writer of tasks share: a task of a source to vary, a source folder and a
// module folder made in a temporary folder, and the source of grade 1 that this repository holds.

import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { digestOf, REVIEW, type Verdict } from "./review.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { LIMITS, type TaskTexts } from "./translation.ts";

/** The repository's root, from which the recipes run the writer. */
export const ROOT = resolve(import.meta.dirname, "..", "..");

/** A picture of grade 1 that a technique of a test names, as the format wants of each technique:
 * the test copies the file to media/techniques/mark-off.png of its module. */
export const TECHNIQUE_PNG = join(
  "modules",
  "olympiad-tasks-1",
  "media",
  "techniques",
  "mark-off.png",
);
export const PICTURE =
  "    picture:\n      picture: techniques/mark-off.png\n      alt: A picture of the test.\n      width: 350\n      height: 112\n";

/** The source of grade 1 of the course and its module, in this repository. */
export const GRADE_1 = {
  source: join(ROOT, "sources", "olympiad-tasks-1"),
  module: join(ROOT, "modules", "olympiad-tasks-1"),
};

/**
 * The tasks of balance as the tests know them: a copy of the topic's files, held still so that a test
 * does not change as the author reviews the topic or its pool grows.
 */
const TESTDATA = join(ROOT, "tools", "tasks", "testdata");
const BALANCE_FILES = ["balance.reference.json", "balance.tasks.json"];

const tasksOf = (file: string) =>
  JSON.parse(readFileSync(join(TESTDATA, file), "utf8")) as SourceTask[];

/** The tasks of the topic balance of grade 1: its reference tasks, then the rest of its pool. */
export const BALANCE = {
  reference: tasksOf("balance.reference.json"),
  pool: tasksOf("balance.tasks.json"),
  all: [...tasksOf("balance.reference.json"), ...tasksOf("balance.tasks.json")],
};

export const MADE = {
  agent: "a test",
  prompt: "0".repeat(64),
  idea: "1".repeat(64),
  date: "2026-11-30",
};

/** One balance: the pear on the lower, left pan. */
export const PEAR_APPLE = {
  kind: "balance",
  scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt: "left" }],
};

/** A task of the source that the schema takes and the balance solver proves, with what is given in place. */
export function sourceTask(change: Partial<SourceTask> = {}): SourceTask {
  return {
    id: "pear-apple",
    topic: "balance",
    difficulty: 1,
    statement: "Which fruit is heavier?",
    scene: PEAR_APPLE,
    show_picture: true,
    question: { ask: "heaviest" },
    options: [
      { thing: "fruit.pear" },
      { thing: "fruit.apple" },
      { text: "They weigh the same" },
      { undecided: true },
      { thing: "fruit.banana" },
    ],
    key: 0,
    traps: [
      null,
      { trap: "higher-is-heavier", text: "The lower pan holds the heavier fruit." },
      { trap: "level-as-tipped", text: "The balance is not level." },
      { trap: "ignored-condition", text: "The balance tips, so it tells." },
      { trap: "ignored-condition", text: "There is no banana on the balance." },
    ],
    solution: "The pear is on the lower pan, so it is heavier.",
    unknown: "Which fruit is heavier.",
    leading_question: "Which pan is lower?",
    simpler_case: "A balance tips to the left. Which pan holds the heavier thing?",
    techniques: ["point"],
    leak_phrases: ["pear is heavier"],
    made: MADE,
    ...change,
  };
}

/**
 * A task whose options give a side with its reason: whether the apple can be the heavier, which the
 * balance solver refutes. The key is the second option.
 */
export function reasonedTask(change: Partial<SourceTask> = {}): SourceTask {
  return sourceTask({
    id: "apple-over-pear",
    statement: "Can the apple be heavier than the pear?",
    question: { ask: "heavier", a: "fruit.apple", b: "fruit.pear" },
    options: [
      { text: "Possible: the apple's pan is the higher one" },
      { text: "Impossible: the pear's pan is the lower one" },
      { text: "Impossible: an apple is never heavier than any pear at all" },
      { text: "Possible: the balance is level" },
      { text: "Impossible: the pear is green" },
    ],
    key: 1,
    reasons: [
      { fact: "The apple's pan is the higher one.", holds: true, proves: false },
      { fact: "The pear's pan is the lower one.", holds: true, proves: true },
      { fact: "No apple is heavier than a pear.", holds: false, proves: true },
      { fact: "The balance is level.", holds: false, proves: false },
      { fact: "The pear is green.", holds: true, proves: false },
    ],
    traps: [
      { trap: "higher-is-heavier", text: "The lower pan holds the heavier fruit." },
      null,
      { trap: "ignored-condition", text: "Some apples are heavier than some pears." },
      { trap: "level-as-tipped", text: "The balance is not level." },
      { trap: "ignored-condition", text: "The colour tells nothing of the weight." },
    ],
    unknown: "Whether the apple can be heavier than the pear.",
    leak_phrases: [],
    ...change,
  });
}

/** The task with both gates AI runs passed on its present text, as just tasks record writes them. */
export function passedAI(task: SourceTask): SourceTask {
  const gate = { passed: true, agent: "a test", date: "2026-11-30", digest: digestOf(task) };
  return { ...task, gates: { blind: gate, originality: gate } };
}

/** Hold the module of the source to G17 too, as gates.json of a module does. */
export function heldToHelp(source: string): void {
  const path = join(source, "gates.json");
  const thresholds = JSON.parse(readFileSync(path, "utf8"));
  writeFileSync(path, JSON.stringify({ ...thresholds, help_read: true }));
}

/** A new temporary folder, removed after the test. */
export function temporary(t: { after: (fn: () => void) => void }): string {
  const folder = mkdtempSync(join(tmpdir(), "tasks-test-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

/**
 * A copy of the source of grade 1 in a temporary folder with the tasks of the topic balance alone,
 * those the tests hold still, so that a test of the whole source does not change as the topics do.
 */
export function balanceSource(t: { after: (fn: () => void) => void }): string {
  const source = join(temporary(t), "olympiad-tasks-1");
  cpSync(GRADE_1.source, source, { recursive: true });
  const topics = join(source, "topics");
  for (const name of readdirSync(topics)) if (name.endsWith(".json")) rmSync(join(topics, name));
  for (const name of BALANCE_FILES) cpSync(join(TESTDATA, name), join(topics, name));
  return source;
}

/**
 * The manifest of grade 1, which names one band, grade-1, with no examples and no translation: a
 * module of a test holds only some of the tasks, an example must be a task of its module, and a
 * test names a language where it gives its translation.
 */
export function manifestOf(moduleFolder: string): void {
  mkdirSync(moduleFolder, { recursive: true });
  const manifest = readFileSync(join(GRADE_1.module, "manifest.yaml"), "utf8");
  writeFileSync(
    join(moduleFolder, "manifest.yaml"),
    manifest.replace(/^examples:\n(?: {2}- .*\n)+/m, "").replace(/^ {2}translations: .*\n/m, ""),
  );
}

/**
 * The author's verdicts on tasks, written into the source's review/<topic>.json: each task's
 * verdict, good unless given, on its present text.
 */
export function reviewed(
  source: string,
  tasks: readonly SourceTask[],
  verdict: Verdict["verdict"] = "good",
): void {
  mkdirSync(join(source, REVIEW), { recursive: true });
  const topics = new Map<string, Verdict[]>();
  for (const task of tasks)
    topics.set(task.topic, [
      ...(topics.get(task.topic) ?? []),
      {
        id: task.id,
        digest: digestOf(task),
        verdict,
        ...(verdict === "fix" ? { note: "Say it in fewer words." } : {}),
        date: "2026-11-30",
      },
    ]);
  for (const [topic, verdicts] of topics)
    writeFileSync(join(source, REVIEW, `${topic}.json`), JSON.stringify(verdicts));
}

/**
 * A source of the module "test-module" and its module folder with the manifest of grade 1, in a
 * temporary folder: each topic's tasks as its file, topics/<topic>.tasks.json — or, by a key
 * <topic>.reference, its reference tasks as topics/<topic>.reference.json —, retired.json when
 * retired is given, and, unless approved is false, the author's verdict good on every task.
 */
export function made(
  t: { after: (fn: () => void) => void },
  topics: Record<string, unknown>,
  retired?: unknown,
  approved = true,
): { source: string; module: string } {
  const root = temporary(t);
  const source = join(root, "sources", "test-module");
  const module = join(root, "modules", "test-module");
  mkdirSync(join(source, "topics"), { recursive: true });
  for (const [topic, tasks] of Object.entries(topics))
    writeFileSync(
      join(
        source,
        "topics",
        topic.endsWith(".reference") ? `${topic}.json` : `${topic}.tasks.json`,
      ),
      JSON.stringify(tasks),
    );
  if (retired !== undefined) writeFileSync(join(source, "retired.json"), JSON.stringify(retired));
  if (approved)
    reviewed(
      source,
      Object.values(topics).flatMap((tasks) =>
        Array.isArray(tasks)
          ? (tasks as SourceTask[]).filter((task) => task?.id && task.topic)
          : [],
      ),
    );
  manifestOf(module);
  return { source, module };
}

/** The header of the idea of the topic balance, as its idea opens. */
export const BALANCE_IDEA = [
  "---",
  "id: balance",
  "title: Which is heavier",
  "prerequisites: []",
  "kinds: [balance, choices]",
  "picture: 100",
  "solver: balance",
  "questions: [heaviest, lightest, how-many, heavier]",
  "read_off: [heavier]",
  "answer: both",
  "---",
  "",
  "## Idea",
  "A pan balance tips to the heavier side.",
  "",
].join("\n");

/**
 * A source made as made makes it, for the gates: with grade 1's thresholds, the idea of balance
 * unless ideas give the topics' own, and catalogues of mistakes and ways that name every trap and
 * technique of the tasks.
 */
export function gatedSource(
  t: { after: (fn: () => void) => void },
  topics: Record<string, SourceTask[]>,
  options: { approved?: boolean; ideas?: Record<string, string>; retired?: string[] } = {},
): { source: string; module: string } {
  const folders = made(t, topics, options.retired, options.approved ?? true);
  cpSync(join(GRADE_1.source, "gates.json"), join(folders.source, "gates.json"));
  for (const [topic, idea] of Object.entries(options.ideas ?? { balance: BALANCE_IDEA }))
    writeFileSync(join(folders.source, "topics", `${topic}.md`), idea);
  const tasks = Object.values(topics).flat();
  const traps = new Set(
    tasks.flatMap((task) => task.traps.flatMap((trap) => (trap ? [trap.trap] : []))),
  );
  const ways = new Set(tasks.flatMap((task) => task.techniques));
  writeFileSync(
    join(folders.source, "topics", "mistakes.md"),
    [...traps].map((id) => `- ${id}: a mistake of the test.\n`).join(""),
  );
  writeFileSync(
    join(folders.source, "topics", "ways.md"),
    [...ways].map((id) => `- ${id}: a way of the test.\n`).join(""),
  );
  return folders;
}

/** A card of picture-kit's figure after its own change, shown as a picture option. */
const card = (colors: string[], at: string) => ({
  kind: "figure",
  card: { shape: "square", cut: "vertical", colors, marks: [{ at, dot: "blue" }] },
  show: "result",
});

/** The header of an idea of mirrors, whose solver answers by the letter of a picture option. */
export const MIRROR_IDEA = [
  "---",
  "id: mirror-and-turn",
  "title: Mirrors and turns",
  "prerequisites: []",
  "kinds: [figure, choices]",
  "picture: 100",
  "solver: figure",
  "questions: [mirror-image, turned]",
  "answer: choice",
  "---",
  "",
  "## Idea",
  "A card is held to a mirror.",
  "",
].join("\n");

/**
 * A task of picture options that the figure solver proves: the card in a mirror, its five options
 * scenes of the card, the key the second, B.
 */
export function mirrorTask(change: Partial<SourceTask> = {}): SourceTask {
  return sourceTask({
    id: "card-in-mirror",
    topic: "mirror-and-turn",
    statement: "A mirror stands to the right of the card. Which card is in the mirror?",
    scene: {
      kind: "figure",
      card: {
        shape: "square",
        cut: "vertical",
        colors: ["red", "white"],
        marks: [{ at: "top-right", dot: "blue" }],
      },
      flip: "horizontal",
      show: "ask",
    },
    question: { ask: "mirror-image" },
    options: [
      { scene: card(["red", "white"], "top-right") },
      { scene: card(["white", "red"], "top-left") },
      { scene: card(["white", "red"], "top-right") },
      { scene: card(["white", "red"], "bottom-left") },
      { scene: card(["red", "white"], "bottom-right") },
    ],
    key: 1,
    traps: [
      { trap: "unchanged", text: "The mirror changes the card." },
      null,
      { trap: "half-checked", text: "The dot moves too." },
      { trap: "turn-for-mirror", text: "That card is turned, not mirrored." },
      { trap: "wrong-axis", text: "The mirror stands to the right." },
    ],
    solution: "The mirror swaps left and right: white on the left, the dot at the top left.",
    unknown: "Which card the mirror shows.",
    leading_question: "Which side of the card is next to the mirror?",
    simpler_case: "A red dot is on the left of a card. Where is it in a mirror?",
    techniques: ["point"],
    leak_phrases: [],
    ...change,
  });
}

/** The dictionary of the tests' Russian: the phrases the converter words options by. */
export const DICTIONARY = {
  phrases: {
    "It cannot be told": "Нельзя сказать",
    Yes: "Да",
    No: "Нет",
    "They weigh the same": "Весят одинаково",
  },
  pictures: { Farm: "Ферма" },
  terms: [{ base: ["pan", "pans"], words: ["чаш"] }],
  limits: LIMITS.ru!,
};

/** The Russian texts of sourceTask(), as a topic's file holds them. */
export function pearApple(change: Partial<TaskTexts> = {}): TaskTexts {
  return {
    statement: "Какой фрукт тяжелее?",
    unknown: "Какой фрукт тяжелее.",
    leading_question: "Какая чаша ниже?",
    simpler_case: "Весы наклонились влево. На какой чаше более тяжёлая вещь?",
    solution: "Груша на нижней чаше, поэтому она тяжелее.",
    leak_phrases: ["груша тяжелее"],
    traps: [
      null,
      { text: "Более тяжёлый фрукт на нижней чаше." },
      { text: "Весы не в равновесии." },
      { text: "Весы наклонились, значит, сказать можно." },
      { text: "Банана на весах нет." },
    ],
    options: [null, null, "Весят одинаково", null, null],
    ...change,
  };
}
