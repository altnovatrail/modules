// G8, near duplicates: a task of the source, a reference task or another, is too like another task of
// the source, a task of another module of this repository or a task of MathTrail for grades 1–2,
// by the word trigrams of what the learner reads, by the counts it names in the same order, or by
// the scene its picture is drawn from.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { canonical } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { shownAlts } from "./task.ts";
import { countPhrases, jaccard, longestRun, trigrams } from "./text.ts";

/**
 * What a task gives to compare: where it is from, its statement, its pictures' words, the counts
 * both name, its scene's digest.
 */
export type Compared = {
  from: string;
  id: string;
  statement: Set<string>;
  alt: Set<string>;
  /** The trigrams of the statement and the pictures' words together, as the learner reads them. */
  all: Set<string>;
  /** The counts the statement names, in their order: 2 red, 3 blue. */
  told: string[];
  /** The counts the pictures' words name, in their order. */
  shown: string[];
  scene?: string;
};

function compared(from: string, id: string, statement: string, alt: string, scene?: unknown) {
  return {
    from,
    id,
    statement: trigrams(statement),
    alt: trigrams(alt),
    all: trigrams(`${statement} ${alt}`),
    told: countPhrases(statement),
    shown: countPhrases(alt),
    ...(scene === undefined
      ? {}
      : { scene: createHash("sha256").update(canonical(scene)).digest("hex") }),
  };
}

/** A task of a source, to compare: what it shows is its statement and the words of its pictures. */
export function comparedTask(from: string, task: SourceTask): Compared {
  return compared(from, task.id, task.statement, shownAlts(task).join(" "), task.scene);
}

/** How alike two tasks may be: the Jaccard index of their trigrams, and the counts they name in a row. */
export type Likeness = { similarity: number; counts: number };

/**
 * The longest run of counts two tasks name in the same order where one tells its scene in words:
 * statement against statement, and a picture's words against the statement of a task that shows
 * none. Two pictures' words are not held to it: picture-kit words every picture of a kind alike.
 */
function sharedCounts(a: Compared, b: Compared): string[] {
  const runs = [longestRun(a.told, b.told)];
  if (b.shown.length === 0) runs.push(longestRun(a.shown, b.told));
  if (a.shown.length === 0) runs.push(longestRun(a.told, b.shown));
  return runs.reduce((best, run) => (run.length > best.length ? run : best));
}

/**
 * Whether two tasks are near duplicates: the same scene; the same counts, likeness.counts of them or
 * more, named one after another in the same order where one tells its scene in words — "2 red, 3
 * blue and 4 green" —; or, when both show a picture, statements and pictures' words each alike at
 * the threshold of similarity; or else what the learner reads alike.
 */
export function near(a: Compared, b: Compared, likeness: Likeness): string | undefined {
  if (a.scene !== undefined && a.scene === b.scene) return "draws the same scene";
  const run = sharedCounts(a, b);
  if (run.length >= likeness.counts)
    return `names the same counts in the same order, ${run.join(", ")},`;
  const threshold = likeness.similarity;
  if (a.alt.size > 0 && b.alt.size > 0) {
    const s = jaccard(a.statement, b.statement);
    const p = jaccard(a.alt, b.alt);
    return s >= threshold && p >= threshold
      ? `reads alike, ${s.toFixed(2)} in its statement and ${p.toFixed(2)} in its pictures`
      : undefined;
  }
  const j = jaccard(a.all, b.all);
  return j >= threshold ? `reads alike, ${j.toFixed(2)}` : undefined;
}

/**
 * The near duplicates of each task of the source, by its ID: against the others of the source, the
 * reference tasks among them — a pair is found in each of its tasks that is not good, and in both
 * when both are —, and against others.
 */
export function duplicates(
  pool: readonly { compared: Compared; good: boolean; likeness: Likeness }[],
  others: readonly Compared[],
): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const add = (id: string, message: string) => out.set(id, [...(out.get(id) ?? []), message]);
  pool.forEach((a, i) => {
    for (const b of pool.slice(i + 1)) {
      const why = near(a.compared, b.compared, {
        similarity: Math.min(a.likeness.similarity, b.likeness.similarity),
        counts: Math.min(a.likeness.counts, b.likeness.counts),
      });
      if (!why) continue;
      if (!a.good || b.good) add(a.compared.id, `${why} as ${b.compared.id} of ${b.compared.from}`);
      if (!b.good || a.good) add(b.compared.id, `${why} as ${a.compared.id} of ${a.compared.from}`);
    }
    for (const other of others) {
      const why = near(a.compared, other, a.likeness);
      if (why) add(a.compared.id, `${why} as ${other.id} of ${other.from}`);
    }
  });
  return out;
}

function json(path: string): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return undefined;
  }
}

type Part = { text?: unknown; alt?: unknown };

/**
 * The tasks of every other module of the repository, modules/<module>/tasks/*.yaml, each with the
 * text of its statement and the words of its statement's pictures.
 */
export function moduleTasks(moduleFolder: string): Compared[] {
  const modules = join(moduleFolder, "..");
  const own = basename(moduleFolder);
  if (!existsSync(modules)) return [];
  return readdirSync(modules)
    .filter((name) => name !== own && existsSync(join(modules, name, "tasks")))
    .sort()
    .flatMap((name) => {
      const folder = join(modules, name, "tasks");
      return readdirSync(folder)
        .filter((file) => file.endsWith(".yaml"))
        .sort()
        .flatMap((file) => {
          let task: { id?: unknown; statement?: unknown } | null;
          try {
            task = parse(readFileSync(join(folder, file), "utf8"));
          } catch {
            return [];
          }
          if (!task || !Array.isArray(task.statement)) return [];
          const parts = task.statement as Part[];
          const text = parts.flatMap((p) => (typeof p?.text === "string" ? [p.text] : []));
          const alt = parts.flatMap((p) => (typeof p?.alt === "string" ? [p.alt] : []));
          const id = typeof task.id === "string" ? task.id : file.slice(0, -".yaml".length);
          return [compared(name, id, text.join(" "), alt.join(" "))];
        });
    });
}

/** The grade level of MathTrail's tasks that the gates compare with: grades 1 and 2. */
export const MATHTRAIL_GRADES = "1-2";

/**
 * MathTrail's tasks of grades 1–2, from the folder of its examples, content/examples/*.json of
 * mathtrail-standalone, each an array of tasks with a question; none when the folder is not there.
 */
export function mathtrailTasks(folder: string | undefined): Compared[] | undefined {
  if (!folder || !existsSync(folder) || !statSync(folder).isDirectory()) return undefined;
  return readdirSync(folder)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .flatMap((name) => {
      const tasks = json(join(folder, name));
      if (!Array.isArray(tasks)) return [];
      return tasks.flatMap((task: { id?: unknown; question?: unknown; grade_level?: unknown }) =>
        task?.grade_level === MATHTRAIL_GRADES &&
        typeof task.id === "string" &&
        typeof task.question === "string"
          ? [compared("MathTrail", task.id, task.question, "")]
          : [],
      );
    });
}
