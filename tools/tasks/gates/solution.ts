// G16, the solution against its picture: where a solution's words and its picture both tell the
// same steps or numbers, they tell them alike — the way a walker goes, the order and the numbers of
// the shapes a solution finds, the things a move between groups keeps.

import { canonical } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { numberWord, words } from "./text.ts";

type Rec = Record<string, unknown>;

function record(value: unknown): Rec {
  return value !== null && typeof value === "object" ? (value as Rec) : {};
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function cell(value: unknown): [number, number] | undefined {
  const [row, col] = list(value);
  return typeof row === "number" && typeof col === "number" ? [row, col] : undefined;
}

/** A number of a solution's words, whole or a decimal. */
const NUMBER = "\\d+(?:\\.\\d+)?";
const ONLY_NUMBER = new RegExp(`^${NUMBER}$`);

/** A way of so many squares in one direction. */
type Run = { way: string; steps: number };

/**
 * The way a solution's picture draws a walker going, in runs of one direction: a grid's path
 * through its cells, the walker's cell first, or a program's path from its start; none without one.
 */
export function drawnWay(scene: unknown): Run[] | undefined {
  const s = record(scene);
  const cells = (values: unknown[]) =>
    values.map(cell).filter((c): c is [number, number] => c !== undefined);
  let way: [number, number][] = [];
  if (s.kind === "grid") way = cells(list(record(s.path).through));
  else if (s.kind === "commands") way = cells([record(s.start).at, ...list(record(s.board).path)]);
  if (way.length < 2) return undefined;
  const runs: Run[] = [];
  for (let i = 1; i < way.length; i++) {
    const [r0, c0] = way[i - 1]!;
    const [r1, c1] = way[i]!;
    const step =
      r1 === r0 - 1 && c1 === c0
        ? "up"
        : r1 === r0 + 1 && c1 === c0
          ? "down"
          : r1 === r0 && c1 === c0 + 1
            ? "right"
            : r1 === r0 && c1 === c0 - 1
              ? "left"
              : undefined;
    if (step === undefined) return undefined;
    const last = runs.at(-1);
    if (last?.way === step) last.steps++;
    else runs.push({ way: step, steps: 1 });
  }
  return runs;
}

/**
 * The runs a text walks, each a direction and a number right after it, "down 1, right 3"; one after
 * another of one direction joined. "left" after a form of "be" is what remains, "3 are left", no way.
 */
export function toldWay(text: string): Run[] {
  const runs: Run[] = [];
  const tokens = words(text).map((w) => w.toLowerCase());
  tokens.forEach((token, i) => {
    if (!["up", "down", "left", "right"].includes(token)) return;
    if (token === "left" && ["is", "are", "was", "were", "be"].includes(tokens[i - 1] ?? ""))
      return;
    const next = tokens[i + 1] ?? "";
    const steps = /^\d+$/.test(next) ? Number(next) : numberWord(next);
    if (steps === undefined || steps === 0) return;
    const last = runs.at(-1);
    if (last?.way === token) last.steps += steps;
    else runs.push({ way: token, steps });
  });
  return runs;
}

function wayWords(runs: readonly Run[]): string {
  return runs.map((r) => `${r.way} ${r.steps}`).join(", ");
}

/**
 * The way: where the solution walks the whole way its picture draws — two runs or more, as many
 * squares as the picture's — the runs are the picture's, in its order.
 */
function sameWay(task: SourceTask): string[] {
  const drawn = drawnWay(task.solution_scene);
  if (!drawn) return [];
  const told = toldWay(task.solution);
  const steps = (runs: readonly Run[]) => runs.reduce((n, r) => n + r.steps, 0);
  if (told.length < 2 || steps(told) !== steps(drawn)) return [];
  return wayWords(told) === wayWords(drawn)
    ? []
    : [`the solution walks ${wayWords(told)}, and its picture draws ${wayWords(drawn)}`];
}

/** The shapes a picture of shapes marks with a number, row by row: each row's shapes not marked in a row before it. */
export function markedRows(scene: unknown): { shape: string; value: number }[][] {
  const s = record(scene);
  if (s.kind !== "shapes") return [];
  const seen = new Set<string>();
  return list(s.rows).map((row) => {
    const found: { shape: string; value: number }[] = [];
    for (const item of list(record(row).items).map(record)) {
      if (typeof item.shape !== "string" || typeof item.label !== "string") continue;
      if (!ONLY_NUMBER.test(item.label) || seen.has(item.shape)) continue;
      seen.add(item.shape);
      found.push({ shape: item.shape, value: Number(item.label) });
    }
    return found;
  });
}

/**
 * The shapes a text finds, in its order, each the first time it says what the shape is: "the
 * circle is 3", "so a star is 5", "the star is 15 − 7 = 8" or "3 + 2 + 1 = 6", the number after the
 * sum's =; "the star is 3 more than the moon" says no number of the star.
 */
export function foundShapes(
  text: string,
  shapes: readonly string[],
): { shape: string; value: number }[] {
  if (shapes.length === 0) return [];
  const names = shapes.map((s) => s.replace(/[^a-z-]/g, "")).join("|");
  const pattern = new RegExp(
    `\\b(?:the|a|each)\\s+(?:[a-z]+\\s+)?(${names})\\s+is\\s+(${NUMBER})(?!\\d|\\.\\d|\\s+(?:more|less|fewer|times)\\b)(?:(?:\\s*[−+×*-]\\s*${NUMBER})+\\s*=\\s*(${NUMBER}))?`,
    "giu",
  );
  const out: { shape: string; value: number }[] = [];
  for (const m of text.matchAll(pattern)) {
    const shape = m[1]!.toLowerCase();
    if (out.some((f) => f.shape === shape)) continue;
    out.push({ shape, value: Number(m[3] ?? m[2]) });
  }
  return out;
}

/**
 * The shapes: the solution's picture draws the rows in the order the solution finds the shapes,
 * each row marking one shape not marked before, at most; and the solution finds them in that order,
 * each the number its picture marks.
 */
function sameShapes(task: SourceTask): string[] {
  const rows = markedRows(task.solution_scene);
  if (rows.length === 0) return [];
  const out: string[] = [];
  rows.forEach((row, i) => {
    if (row.length > 1)
      out.push(
        `row ${i + 1} of the solution's picture marks ${row.map((f) => f.shape).join(" and ")} at once; a row finds one shape`,
      );
  });
  const drawn = rows.flat();
  const found = foundShapes(
    task.solution,
    drawn.map((f) => f.shape),
  );
  for (const f of found) {
    const marked = drawn.find((d) => d.shape === f.shape)!;
    if (marked.value !== f.value)
      out.push(
        `the solution says the ${f.shape} is ${f.value}, and its picture marks ${marked.value}`,
      );
  }
  const order = drawn.map((d) => d.shape).filter((s) => found.some((f) => f.shape === s));
  if (found.map((f) => f.shape).join() !== order.join())
    out.push(
      `the solution finds ${found.map((f) => f.shape).join(", ")}, and its picture marks ${order.join(", ")}`,
    );
  return out;
}

/** The things of a picture of groups, each by its thing, all its groups together. */
function totals(scene: unknown): Map<string, number> {
  const out = new Map<string, number>();
  for (const group of list(record(scene).groups))
    for (const item of list(record(group).items).map(record)) {
      const thing = canonical(item.thing);
      out.set(thing, (out.get(thing) ?? 0) + (typeof item.count === "number" ? item.count : 1));
    }
  return out;
}

/**
 * The groups: where things move between groups — the question to-equal, or givens with moves —, the
 * solution's picture of the groups after the move holds the same things as the statement's.
 */
function sameThings(task: SourceTask): string[] {
  if (record(task.scene).kind !== "groups" || record(task.solution_scene).kind !== "groups")
    return [];
  if (task.question.ask !== "to-equal" && record(task.givens).moves === undefined) return [];
  const before = totals(task.scene);
  const after = totals(task.solution_scene);
  const out: string[] = [];
  for (const thing of new Set([...before.keys(), ...after.keys()]))
    if ((before.get(thing) ?? 0) !== (after.get(thing) ?? 0))
      out.push(
        `the move keeps every thing, and the solution's picture holds ${after.get(thing) ?? 0} of ${thing}, the statement's ${before.get(thing) ?? 0}`,
      );
  return out;
}

/** G16: the solution's words and its picture tell the same way, shapes and things. */
export function solutionAgrees(task: SourceTask): string[] {
  if (!task.solution_scene) return [];
  return [...sameWay(task), ...sameShapes(task), ...sameThings(task)];
}
