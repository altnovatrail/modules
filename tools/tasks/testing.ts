// What the tests of the writer of tasks share: a task of a source to vary, a source folder and a
// module folder made in a temporary folder, and the source of grade 1 that this repository holds.

import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { SourceTask } from "./schema/task-source.ts";

/** The repository's root, from which the recipes run the writer. */
export const ROOT = resolve(import.meta.dirname, "..", "..");

/** The source of grade 1 of the course and its module, in this repository. */
export const GRADE_1 = {
  source: join(ROOT, "sources", "olympiad-tasks-1"),
  module: join(ROOT, "modules", "olympiad-tasks-1"),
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

/** A new temporary folder, removed after the test. */
export function temporary(t: { after: (fn: () => void) => void }): string {
  const folder = mkdtempSync(join(tmpdir(), "tasks-test-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

/** The manifest of grade 1, which names one band, grade-1. */
export function manifestOf(moduleFolder: string): void {
  mkdirSync(moduleFolder, { recursive: true });
  cpSync(join(GRADE_1.module, "manifest.yaml"), join(moduleFolder, "manifest.yaml"));
}

/**
 * A source of the module "test-module" and its module folder with the manifest of grade 1, in a
 * temporary folder: each topic's tasks as its file, and retired.json when retired is given.
 */
export function made(
  t: { after: (fn: () => void) => void },
  topics: Record<string, unknown>,
  retired?: unknown,
): { source: string; module: string } {
  const root = temporary(t);
  const source = join(root, "sources", "test-module");
  const module = join(root, "modules", "test-module");
  mkdirSync(join(source, "topics"), { recursive: true });
  for (const [topic, tasks] of Object.entries(topics))
    writeFileSync(join(source, "topics", `${topic}.tasks.json`), JSON.stringify(tasks));
  if (retired !== undefined) writeFileSync(join(source, "retired.json"), JSON.stringify(retired));
  manifestOf(module);
  return { source, module };
}
