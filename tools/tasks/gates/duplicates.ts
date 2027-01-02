// G8, near duplicates: a task of the source, a reference task or another, is too like another task of
// the source, a task of another module of this repository or a task of MathTrail of the module's grades,
// by the word trigrams of what the learner reads, by the counts it names in the same order, or by
// the scene its picture is drawn from; and a task of MathTrail retold — a short task whose words
// share too little to tell — by the same key with the same numbers, options or figure.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import type { Sheet } from "@altnovatrail/picture-kit";
import { parse } from "yaml";
import { optionTexts } from "../convert.ts";
import { canonical } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { byCode } from "../source.ts";
import { shownAlts } from "./task.ts";
import {
  askedWord,
  countPhrases,
  isSigned,
  jaccard,
  longestRun,
  numberOf,
  singular,
  trigrams,
  ungrouped,
  words,
} from "./text.ts";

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
  /** The numbers the statement names, in digits or in words, in their order. */
  numbers: number[];
  /** The word of the thing the statement's "how many" asks for, in the singular. */
  asked?: string;
  /** The options as the learner reads them, in their order, and the key among them, in lower case. */
  options?: string[];
  key?: string;
  /** The figure the statement's picture draws in lines, as figureOf gives it. */
  figure?: string;
};

/** What a task may give beyond its words, each left out of what is compared where it is none. */
type Extra = {
  options?: string[] | undefined;
  key?: string | undefined;
  figure?: string | undefined;
};

function compared(
  from: string,
  id: string,
  statement: string,
  alt: string,
  scene?: unknown,
  extra: Extra = {},
): Compared {
  const asked = askedWord(statement);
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
    numbers: orderedNumbers(statement),
    ...(asked === undefined ? {} : { asked: singular(asked) }),
    ...Object.fromEntries(Object.entries(extra).filter(([, v]) => v !== undefined)),
  };
}

const ORDINALS = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
  "ninth",
  "tenth",
  "eleventh",
  "twelfth",
];

/**
 * The numbers a text names, in digits or in words, the digits of 3/4, 3 : 5 and 7★32 each a number,
 * and as places, 3rd or third, in the order it names them: "5 cats and the third dog", 5, 3.
 */
export function orderedNumbers(text: string): number[] {
  return words(text).flatMap((word) => {
    const lower = word.toLowerCase();
    if (isSigned(word)) return (ungrouped(word).match(/\d+(?:\.\d+)?/gu) ?? []).map(Number);
    const digits = /^(\d+)(?:st|nd|rd|th)$/.exec(lower);
    const place = ORDINALS.indexOf(lower);
    const value = digits ? Number(digits[1]) : place >= 0 ? place + 1 : numberOf(lower);
    return value === undefined ? [] : [value];
  });
}

const WORDED = ["number", "thing", "text", "letter", "truth", "undecided"];

/**
 * A task of a source, to compare: what it shows is its statement and the words of its pictures;
 * its options and key as the learner reads them, where every option is words — a picture's option
 * is a letter the learner reads alike in any task —, and the figure its statement's picture draws.
 * The words are those of the sheet the source's pictures are drawn for.
 */
export function comparedTask(from: string, task: SourceTask, sheet?: Sheet): Compared {
  const worded = task.options.every((o) => WORDED.some((k) => k in o));
  const options = worded
    ? optionTexts(task.options, "", []).map((o) => o.toLowerCase())
    : undefined;
  return compared(from, task.id, task.statement, shownAlts(task, sheet).join(" "), task.scene, {
    options,
    key: options?.[task.key],
    figure: task.show_picture ? figureOf(task.scene) : undefined,
  });
}

/** A segment between two points of a plane, x then y of each. */
type Segment = [number, number, number, number];

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** A point whose coordinates are fractions over one denominator: x / d, y / d, d above 0. */
type Point = { x: number; y: number; d: number };

/**
 * The points where two segments meet, as fractions: where they cross or one ends on the other; none
 * for parallel segments, whose shared points are the ends of one on the other.
 */
function meeting([ax, ay, bx, by]: Segment, [cx, cy, ex, ey]: Segment): Point | undefined {
  const [rx, ry, sx, sy] = [bx - ax, by - ay, ex - cx, ey - cy];
  const denominator = rx * sy - ry * sx;
  if (denominator === 0) return undefined;
  const t = (cx - ax) * sy - (cy - ay) * sx;
  const u = (cx - ax) * ry - (cy - ay) * rx;
  const sign = Math.sign(denominator);
  const [d, tn, un] = [Math.abs(denominator), t * sign, u * sign];
  if (tn < 0 || tn > d || un < 0 || un > d) return undefined;
  return { x: ax * d + tn * rx, y: ay * d + tn * ry, d };
}

/**
 * A figure of segments, the same for the same figure however it is drawn: each segment cut where
 * another ends on it or crosses it, pieces in a line through a point no other piece meets joined
 * again, the figure moved to the corner and shrunk by the greatest common divisor of its points'
 * coordinates, and the least of its eight turns and mirror images; the segments of removed sticks,
 * dashed, after a bar. None for a figure of no segment, or of a point off the lattice.
 */
export function figureKey(
  solid: readonly Segment[],
  dashed: readonly Segment[] = [],
): string | undefined {
  const all = [
    ...solid.map((s) => ({ s, dashed: false })),
    ...dashed.map((s) => ({ s, dashed: true })),
  ];
  if (solid.length === 0 || all.some(({ s }) => s.some((n) => !Number.isInteger(n))))
    return undefined;
  // Every point where the figure's lines meet, over one denominator, so that each is whole.
  const points: Point[] = all.flatMap(({ s }) => [
    { x: s[0], y: s[1], d: 1 },
    { x: s[2], y: s[3], d: 1 },
  ]);
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      const p = meeting(all[i]!.s, all[j]!.s);
      if (p) points.push(p);
    }
  const scale = points.reduce((m, p) => (m * p.d) / gcd(m, p.d), 1);
  const whole = (p: Point): [number, number] => [(p.x * scale) / p.d, (p.y * scale) / p.d];
  const nodes = [...new Map(points.map((p) => [whole(p).join(), whole(p)])).values()];
  type Piece = { a: [number, number]; b: [number, number]; dashed: boolean };
  const pieces = new Map<string, Piece>();
  const keyOf = (a: number[], b: number[]) => (a.join() < b.join() ? `${a}|${b}` : `${b}|${a}`);
  for (const { s, dashed: d } of all) {
    const [a, b] = [
      [s[0] * scale, s[1] * scale] as [number, number],
      [s[2] * scale, s[3] * scale] as [number, number],
    ];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const length = dx * dx + dy * dy;
    if (length === 0) continue;
    const on = nodes
      .filter(([x, y]) => (x - a[0]) * dy === (y - a[1]) * dx)
      .map((p) => ({ p, t: (p[0] - a[0]) * dx + (p[1] - a[1]) * dy }))
      .filter(({ t }) => t >= 0 && t <= length)
      .sort((p, q) => p.t - q.t);
    for (let i = 1; i < on.length; i++) {
      const [p, q] = [on[i - 1]!.p, on[i]!.p];
      pieces.set(`${d}:${keyOf(p, q)}`, { a: p, b: q, dashed: d });
    }
  }
  // Join two pieces in a line of one kind through a point that no other piece meets.
  let joined = true;
  while (joined) {
    joined = false;
    const at = new Map<string, string[]>();
    for (const [k, { a, b }] of pieces)
      for (const end of [a, b]) at.set(end.join(), [...(at.get(end.join()) ?? []), k]);
    for (const [point, ks] of at) {
      if (ks.length !== 2) continue;
      const [p, q] = [pieces.get(ks[0]!)!, pieces.get(ks[1]!)!];
      if (p.dashed !== q.dashed) continue;
      const far = (r: Piece) => (r.a.join() === point ? r.b : r.a);
      const [u, v] = [far(p), far(q)];
      const [m] = [point.split(",").map(Number)];
      if ((u[0] - m![0]!) * (v[1] - m![1]!) !== (u[1] - m![1]!) * (v[0] - m![0]!)) continue;
      pieces.delete(ks[0]!);
      pieces.delete(ks[1]!);
      pieces.set(`${p.dashed}:${keyOf(u, v)}`, { a: u, b: v, dashed: p.dashed });
      joined = true;
      break;
    }
  }
  const list = [...pieces.values()];
  if (!list.some((p) => !p.dashed)) return undefined;
  const ends = list.flatMap(({ a, b }) => [a, b]);
  const [x0, y0] = [Math.min(...ends.map((e) => e[0])), Math.min(...ends.map((e) => e[1]))];
  const g = ends.flatMap(([x, y]) => [x - x0, y - y0]).reduce((a, b) => gcd(a, b), 0) || 1;
  const turns: ((x: number, y: number) => [number, number])[] = [
    (x, y) => [x, y],
    (x, y) => [-y, x],
    (x, y) => [-x, -y],
    (x, y) => [y, -x],
    (x, y) => [-x, y],
    (x, y) => [y, x],
    (x, y) => [x, -y],
    (x, y) => [-y, -x],
  ];
  const keys = turns.map((turn) => {
    const moved = list.map(({ a, b, dashed: d }) => ({
      a: turn((a[0] - x0) / g, (a[1] - y0) / g),
      b: turn((b[0] - x0) / g, (b[1] - y0) / g),
      dashed: d,
    }));
    const mx = Math.min(...moved.flatMap(({ a, b }) => [a[0], b[0]]));
    const my = Math.min(...moved.flatMap(({ a, b }) => [a[1], b[1]]));
    const text = (d: boolean) =>
      moved
        .filter((m) => m.dashed === d)
        .map(({ a, b }) => {
          const p = [a[0] - mx, a[1] - my];
          const q = [b[0] - mx, b[1] - my];
          const [u, v] = p[0]! < q[0]! || (p[0] === q[0] && p[1]! <= q[1]!) ? [p, q] : [q, p];
          return `${u}-${v}`;
        })
        .sort(byCode)
        .join(" ");
    return `${text(false)}|${text(true)}`;
  });
  return keys.sort(byCode)[0];
}

/** The edges of unit squares at cells, x then y of each cell's corner. */
function cellEdges(cells: readonly [number, number][]): Segment[] {
  return cells.flatMap(([x, y]) => [
    [x, y, x + 1, y] as Segment,
    [x, y + 1, x + 1, y + 1] as Segment,
    [x, y, x, y + 1] as Segment,
    [x + 1, y, x + 1, y + 1] as Segment,
  ]);
}

function segment(value: unknown): Segment | undefined {
  return Array.isArray(value) && value.length === 4 && value.every((n) => typeof n === "number")
    ? (value as Segment)
    : undefined;
}

/**
 * The figure a scene of picture-kit draws in lines, by figureKey: the filled cells of a grid — a
 * board of a walker's cells, all of them a rectangle, is no figure —, the sticks of
 * a grid of matchsticks — a ghost stick, one taken away, dashed —, or the segments of a figure to
 * count; none for any other scene.
 */
export function figureOf(scene: unknown): string | undefined {
  const s = (scene ?? {}) as Record<string, unknown>;
  if (s.kind === "grid" && Array.isArray(s.cells))
    return figureKey(
      cellEdges(
        s.cells.flatMap((row, y) =>
          Array.isArray(row)
            ? row.flatMap((cell, x) =>
                cell !== null && typeof cell === "object" && "fill" in cell
                  ? [[x, y] as [number, number]]
                  : [],
              )
            : [],
        ),
      ),
    );
  if (s.kind === "matchsticks" && Array.isArray(s.sticks)) {
    const solid: Segment[] = [];
    const dashed: Segment[] = [];
    for (const stick of s.sticks) {
      const plain = segment(stick);
      if (plain) solid.push(plain);
      else {
        const { at, mark } = (stick ?? {}) as { at?: unknown; mark?: unknown };
        const placed = segment(at);
        if (placed) (mark === "ghost" ? dashed : solid).push(placed);
      }
    }
    return figureKey(solid, dashed);
  }
  if (s.kind === "countfig" && Array.isArray(s.points) && Array.isArray(s.segments)) {
    const at = new Map<unknown, [number, number]>();
    for (const p of s.points as { name?: unknown; at?: unknown }[])
      if (Array.isArray(p?.at)) at.set(p.name, p.at as [number, number]);
    const solid = (s.segments as unknown[]).flatMap((seg) => {
      const [a, b] = Array.isArray(seg) ? seg : [];
      const [p, q] = [at.get(a), at.get(b)];
      return p && q ? [[...p, ...q] as Segment] : [];
    });
    return figureKey(solid);
  }
  return undefined;
}

/** The figure of a picture of MathTrail's kind lattice, its lines, its dashed lines and its cells, by figureKey. */
export function latticeFigure(picture: unknown): string | undefined {
  const p = (picture ?? {}) as Record<string, unknown>;
  if (p.kind !== "lattice") return undefined;
  const lines = (Array.isArray(p.lines) ? p.lines : []).flatMap((l) => {
    const placed = segment(l);
    return placed ? [placed] : [];
  });
  const cells = (Array.isArray(p.cells) ? p.cells : []).flatMap((c) =>
    Array.isArray(c) && c.length === 2 ? [c as [number, number]] : [],
  );
  const dashed = (Array.isArray(p.dashed) ? p.dashed : []).flatMap((l) => {
    const placed = segment(l);
    return placed ? [placed] : [];
  });
  return figureKey([...lines, ...cellEdges(cells)], dashed);
}

/** How alike two tasks may be: the Jaccard index of their trigrams, and the counts they name in a row. */
export type Likeness = {
  similarity: number;
  counts: number;
  /** How alike a task may be to MathTrail's with the same key: the numbers in a row, the options at the same places. */
  retold?: { numbers: number; places: number };
};

/**
 * The longest run of counts two tasks name in the same order where one tells its scene in words:
 * statement against statement, and a picture's words against the statement of a task that shows
 * none. Two pictures' words are not held to it: picture-kit words every picture of a kind alike.
 */
function sharedCounts(a: Compared, b: Compared): string[] {
  const runs = [longestRun(a.told, b.told)];
  if (b.shown.length === 0) runs.push(longestRun(a.shown, b.told));
  if (a.shown.length === 0) runs.push(longestRun(a.told, b.shown));
  return runs.reduce((best, run) => (run.length > best.length ? run : best), [] as string[]);
}

/**
 * Whether a task retells a task of MathTrail's, which is short, so that the words of the two share
 * too little to tell. Each rule wants the same key, and of the numbers the two name it counts only
 * those more than 1, as 1 is in every task: the numbers share a run in the same order, numbers of
 * them or more; or the "how many" asks for the same thing, and the numbers are all the same, two
 * or more of them — "3rd from the front and 3rd from the back", with children as the thing —, or
 * the options are the same at places of them or more; or its picture draws the same figure.
 */
export function retold(
  a: Compared,
  b: Compared,
  likeness: { numbers: number; places: number },
): string | undefined {
  if (a.key === undefined || a.key !== b.key) return undefined;
  const key = `with the same key, ${a.key},`;
  if (a.figure !== undefined && a.figure === b.figure) return `draws the same figure ${key}`;
  const big = (c: Compared) => c.numbers.filter((n) => n > 1).map(String);
  const run = longestRun(big(a), big(b));
  if (run.length >= likeness.numbers)
    return `names the same numbers in the same order, ${run.join(", ")}, ${key}`;
  if (a.asked === undefined || a.asked !== b.asked) return undefined;
  if (big(a).length >= 2 && big(a).join() === big(b).join())
    return `asks how many ${a.asked} of the same numbers, ${big(a).join(", ")}, ${key}`;
  const places = a.options?.filter((o, i) => o === b.options?.[i]).length ?? 0;
  return places >= likeness.places
    ? `asks how many ${a.asked} with ${places} of the same options at the same places ${key}`
    : undefined;
}

/**
 * Whether two tasks are near duplicates: the same scene; a task of MathTrail's retold, by retold,
 * when likeness has its thresholds; the same counts, likeness.counts of them or
 * more, named one after another in the same order where one tells its scene in words — "2 red, 3
 * blue and 4 green" —; or, when both show a picture, statements and pictures' words each alike at
 * the threshold of similarity; or else what the learner reads alike.
 */
export function near(a: Compared, b: Compared, likeness: Likeness): string | undefined {
  if (a.scene !== undefined && a.scene === b.scene) return "draws the same scene";
  if (likeness.retold && b.from === MATHTRAIL) {
    const why = retold(a, b, likeness.retold);
    if (why) return why;
  }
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
 * when both are —, and against others. Given only, a set of IDs, it seeks those of these tasks alone.
 */
export function duplicates(
  pool: readonly { compared: Compared; good: boolean; likeness: Likeness }[],
  others: readonly Compared[],
  only?: ReadonlySet<string>,
): Map<string, string[]> {
  const sought = (id: string) => only === undefined || only.has(id);
  const out = new Map<string, string[]>();
  const add = (id: string, message: string) => out.set(id, [...(out.get(id) ?? []), message]);
  pool.forEach((a, i) => {
    for (const b of pool.slice(i + 1)) {
      if (!sought(a.compared.id) && !sought(b.compared.id)) continue;
      const why = near(a.compared, b.compared, {
        similarity: Math.min(a.likeness.similarity, b.likeness.similarity),
        counts: Math.min(a.likeness.counts, b.likeness.counts),
      });
      if (!why) continue;
      if (!a.good || b.good) add(a.compared.id, `${why} as ${b.compared.id} of ${b.compared.from}`);
      if (!b.good || a.good) add(b.compared.id, `${why} as ${a.compared.id} of ${a.compared.from}`);
    }
    for (const other of sought(a.compared.id) ? others : []) {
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
    .sort(byCode)
    .flatMap((name) => {
      const folder = join(modules, name, "tasks");
      return readdirSync(folder)
        .filter((file) => file.endsWith(".yaml"))
        .sort(byCode)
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

type MathTrailTask = {
  id?: unknown;
  question?: unknown;
  grade_level?: unknown;
  options?: unknown;
  correct_answer?: unknown;
  picture?: unknown;
};

/** The options of a task of MathTrail's, in the order of their letters, its key and its figure. */
function mathtrailExtra(task: MathTrailTask): Extra {
  const given = task.options;
  const entries =
    given !== null && typeof given === "object" && !Array.isArray(given)
      ? Object.entries(given).sort(([a], [b]) => a.localeCompare(b))
      : [];
  const options = entries.every(([, v]) => typeof v === "string" || typeof v === "number")
    ? entries.map(([, v]) => String(v).toLowerCase())
    : [];
  const at = entries.findIndex(([letter]) => letter === task.correct_answer);
  return {
    ...(options.length > 0 ? { options } : {}),
    ...(at >= 0 && options.length > 0 ? { key: options[at] } : {}),
    figure: latticeFigure(task.picture),
  };
}

/** The source the gates name MathTrail's tasks by. */
export const MATHTRAIL = "MathTrail";

/** The grade levels of MathTrail's tasks that the gates compare with where gates.json names none. */
export const MATHTRAIL_GRADES: readonly string[] = ["1-2"];

/**
 * MathTrail's tasks of the grade levels, from the folder of its examples, content/examples/*.json of
 * mathtrail-standalone, each an array of tasks with a question, its options by letter, its correct
 * answer's letter and its picture; none when the folder is not there.
 */
export function mathtrailTasks(
  folder: string | undefined,
  grades: readonly string[] = MATHTRAIL_GRADES,
): Compared[] | undefined {
  if (!folder || !existsSync(folder) || !statSync(folder).isDirectory()) return undefined;
  return readdirSync(folder)
    .filter((name) => name.endsWith(".json"))
    .sort(byCode)
    .flatMap((name) => {
      const tasks = json(join(folder, name));
      if (!Array.isArray(tasks)) return [];
      return tasks.flatMap((task: MathTrailTask) =>
        grades.some((grade) => grade === task?.grade_level) &&
        typeof task.id === "string" &&
        typeof task.question === "string"
          ? [compared(MATHTRAIL, task.id, task.question, "", undefined, mathtrailExtra(task))]
          : [],
      );
    });
}
