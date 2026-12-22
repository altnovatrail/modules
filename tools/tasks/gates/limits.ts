// G15, the limits of a topic's idea: what its "Not allowed" bounds in numbers — the cubes of a
// building, the gears of a chain, the arrows of a repeat frame — each a measure of a task's scenes,
// question and givens by its name in the idea's header, and a rule its ladder tells only up to a
// difficulty. The ideas keep their limits in words for the writer; the header holds the same limits
// for the gates, and a measure is code, as a condition of read_off is.

import { canonical } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";

/** A limit of an idea: a measure of a task at most most, within the difficulties from and until. */
export type Limit = { measure: string; most: number; from?: number; until?: number };

/** A rule the idea's ladder tells in the statement only up to a difficulty, by a pattern of its words. */
export type Told = { says: string; until: number };

type Scene = Record<string, unknown> & { kind?: unknown };
type Measure = { what: string; of: (task: SourceTask) => number | undefined };

/** The scenes a task draws, the statement's, each option's and the solution's, a picture of choices opened into its options. */
function drawn(task: SourceTask): Scene[] {
  const scenes = [
    task.scene,
    ...task.options.flatMap((o) => ("scene" in o ? [o.scene] : [])),
    task.solution_scene,
  ].filter((s): s is NonNullable<typeof s> => s !== null && typeof s === "object") as Scene[];
  return scenes.flatMap((s) =>
    s.kind === "choices" && Array.isArray(s.options) ? (s.options as Scene[]) : [s],
  );
}

function ofKind(task: SourceTask, kind: string): Scene[] {
  return drawn(task).filter((s) => s.kind === kind);
}

/** The largest of the numbers; none for none. */
function most(values: readonly number[]): number | undefined {
  return values.length === 0 ? undefined : Math.max(...values);
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function count(value: unknown): number {
  return typeof value === "number" ? value : 0;
}

/** The cubes of a structure of picture-kit's kind cubes: its cubes, or the sum of its heights. */
function cubesOf(structure: unknown): number {
  const { cubes, heights } = record(structure);
  if (Array.isArray(cubes)) return cubes.length;
  return list(heights)
    .flatMap((row) => list(row))
    .reduce<number>((sum, h) => sum + count(h), 0);
}

/**
 * The most gears of a scene of gears that turn one another: gears joined by next, but a gear with a
 * gap, and wheels joined by a belt. A gear the layout happens to set on another's pitch circle, which
 * meshes with it too, is not counted: picture-kit's trains, which knows those, is not among its
 * exports.
 */
function longestChain(scene: Scene): number {
  const gears = list(scene.gears).map(record);
  const parent = new Map<unknown, unknown>(gears.map((g) => [g.id, g.id]));
  const root = (id: unknown): unknown => {
    let here = id;
    while (parent.has(here) && parent.get(here) !== here) here = parent.get(here);
    return here;
  };
  const join = (a: unknown, b: unknown) => {
    if (parent.has(a) && parent.has(b)) parent.set(root(a), root(b));
  };
  for (const g of gears) if (g.next !== undefined && !g.gap) join(g.id, g.next);
  for (const belt of list(scene.belts).map(record)) join(belt.from, belt.to);
  const sizes = new Map<unknown, number>();
  for (const g of gears) sizes.set(root(g.id), (sizes.get(root(g.id)) ?? 0) + 1);
  return most([...sizes.values()]) ?? 0;
}

/** The repeat frames of a list of commands, those inside a frame or a branch too, each as the commands it repeats. */
function framesOf(commands: unknown): unknown[][] {
  return list(commands).flatMap((c) => {
    const { repeat, do: body, yes, no } = record(c);
    if (repeat !== undefined) return [list(body), ...framesOf(body)];
    return [...framesOf(yes), ...framesOf(no)];
  });
}

/** The commands of a list one by one: a move or an asked command each one, a frame or a branch the commands inside it. */
function arrowsOf(commands: unknown): number {
  return list(commands).reduce<number>((n, c) => {
    if (c === null || typeof c !== "object") return n + 1;
    const { repeat, do: body, yes, no, ask } = record(c);
    if (repeat !== undefined) return n + arrowsOf(body);
    if (ask !== undefined) return n + 1;
    return n + arrowsOf(yes) + arrowsOf(no);
  }, 0);
}

/** The most children or animals in a line at once: those drawn or named, then each that joins or leaves. */
function inOrder(task: SourceTask): number | undefined {
  const givens = record(task.givens);
  let now: number;
  if (Array.isArray(givens.children)) now = givens.children.length;
  else if (task.scene?.kind === "line")
    now = list(record(task.scene).things).length - (givens.marker ? 1 : 0);
  else return undefined;
  let top = now;
  for (const event of list(givens.events)) {
    const does = record(event).does;
    if (does === "joins") now++;
    if (does === "leaves") now--;
    top = Math.max(top, now);
  }
  return top;
}

function groupItems(task: SourceTask): Record<string, unknown>[] {
  if (task.scene?.kind !== "groups") return [];
  return list(record(task.scene).groups).flatMap((g) => list(record(g).items).map(record));
}

/**
 * The marks an item of a group draws: its things one by one, or, in packs of ten, each full pack as
 * one mark and the loose ones beside it — what a child counts by eye, which is what the limit holds.
 */
function marks(item: Record<string, unknown>): number {
  const n = typeof item.count === "number" ? item.count : 1;
  return item.packs === true ? Math.floor(n / 10) + (n % 10) : n;
}

function numberOption(option: unknown): number | undefined {
  const { number } = record(option);
  return typeof number === "number" ? number : undefined;
}

/**
 * The measures an idea's limits name, each what it counts and how: of the scenes a task draws —
 * the statement's, its options' and the solution's —, or of its question, givens and options; none
 * where the task has nothing it counts.
 */
export const MEASURES: Record<string, Measure> = {
  "cubes-in-building": {
    what: "the cubes of a building, a wall the givens ask for among them",
    of: (task) => {
      const { length, height } = record(task.givens);
      return most([
        ...ofKind(task, "cubes").flatMap((s) => list(s.structures).map(cubesOf)),
        ...(typeof length === "number" && typeof height === "number" ? [length * height] : []),
      ]);
    },
  },
  "gears-in-chain": {
    what: "the gears that turn one another",
    of: (task) => most(ofKind(task, "gears").map(longestChain)),
  },
  "arrows-in-frame": {
    what: "the arrows of a repeat frame",
    of: (task) =>
      most(ofKind(task, "commands").flatMap((s) => framesOf(s.commands).map((f) => f.length))),
  },
  "repeat-frames": {
    what: "the repeat frames of a program",
    of: (task) => most(ofKind(task, "commands").map((s) => framesOf(s.commands).length)),
  },
  arrows: {
    what: "the arrows of a program",
    of: (task) => most(ofKind(task, "commands").map((s) => arrowsOf(s.commands))),
  },
  "board-side": {
    what: "the rows or the columns of a board",
    of: (task) =>
      most([
        ...ofKind(task, "commands").flatMap((s) => {
          const board = record(s.board);
          return [count(board.rows), count(board.cols)];
        }),
        ...ofKind(task, "grid").flatMap((s) => {
          const rows = list(s.cells);
          return [rows.length, ...rows.map((r) => list(r).length)];
        }),
      ]),
  },
  "line-from-both-ends": {
    what: "the line a place from the front and a place from the back make",
    of: (task) => {
      const { fromFront, fromBack } = record(task.givens);
      return typeof fromFront === "number" && typeof fromBack === "number"
        ? fromFront + fromBack - 1
        : undefined;
    },
  },
  "in-order": { what: "the children or animals in a line at once", of: inOrder },
  clues: {
    what: "the clues",
    of: (task) => {
      const { clues } = record(task.givens);
      return Array.isArray(clues) ? clues.length : undefined;
    },
  },
  clocks: {
    what: "the clocks of the statement's picture",
    of: (task) =>
      task.scene?.kind === "clock" ? list(record(task.scene).clocks).length : undefined,
  },
  "marks-only-faces": {
    what: "the clocks whose faces have marks only and no number",
    of: (task) => {
      const faces = (
        [task.scene, ...task.options.map((o) => ("scene" in o ? o.scene : undefined))].filter(
          (s) => s !== undefined && s !== null,
        ) as Scene[]
      )
        .flatMap((s) => (s.kind === "choices" ? list(s.options).map(record) : [s]))
        .filter((s) => s.kind === "clock");
      return faces.length === 0
        ? undefined
        : faces
            .filter((s) => s.face === "ticks")
            .reduce((n, s) => n + Math.max(1, list(s.clocks).length), 0);
    },
  },
  "tiles-in-row": {
    what: "the domino tiles of a row",
    of: (task) =>
      most(
        ofKind(task, "domino")
          .filter((s) => s.layout !== "chain" && s.layout !== "ring")
          .map((s) => list(s.tiles).length),
      ),
  },
  "tiles-in-chain": {
    what: "the domino tiles of a chain or a ring",
    of: (task) =>
      most(
        ofKind(task, "domino")
          .filter((s) => s.layout === "chain" || s.layout === "ring")
          .map((s) => list(s.tiles).length),
      ),
  },
  folds: {
    what: "the folds of a sheet",
    of: (task) => most(ofKind(task, "fold").map((s) => list(s.folds).length)),
  },
  "wall-rows": {
    what: "the rows of a wall of bricks",
    of: (task) => most(ofKind(task, "pyramid").map((s) => list(s.rows).length)),
  },
  boards: {
    what: "the dart boards",
    of: (task) => most(ofKind(task, "target").map((s) => list(s.targets).length)),
  },
  darts: {
    what: "the darts on a board",
    of: (task) =>
      most(
        ofKind(task, "target").flatMap((s) =>
          list(s.targets).map((b) => list(record(b).hits).length),
        ),
      ),
  },
  "shape-kinds": {
    what: "the kinds of shape of the rows",
    of: (task) => {
      if (task.scene?.kind !== "shapes") return undefined;
      const kinds = list(record(task.scene).rows)
        .flatMap((r) => list(record(r).items).map(record))
        .filter((i) => typeof i.shape === "string")
        .map((i) => `${i.shape} ${i.color}`);
      return new Set(kinds).size;
    },
  },
  "shape-rows": {
    what: "the rows of shapes",
    of: (task) =>
      task.scene?.kind === "shapes" ? list(record(task.scene).rows).length : undefined,
  },
  colours: {
    what: "the kinds of thing in the groups",
    of: (task) => {
      const items = groupItems(task);
      return items.length === 0 ? undefined : new Set(items.map((i) => canonical(i.thing))).size;
    },
  },
  "of-a-kind": {
    what: "the things of one kind a group draws",
    of: (task) => most(groupItems(task).map(marks)),
  },
  "kind-in-all": {
    what: "the things of one kind in all the groups together",
    of: (task) => {
      const sums = new Map<string, number>();
      for (const i of groupItems(task)) {
        const thing = canonical(i.thing);
        sums.set(thing, (sums.get(thing) ?? 0) + (typeof i.count === "number" ? i.count : 1));
      }
      return most([...sums.values()]);
    },
  },
  "things-in-all": {
    what: "the things of the groups, all together",
    of: (task) => {
      const items = groupItems(task);
      return items.length === 0
        ? undefined
        : items.reduce((n, i) => n + (typeof i.count === "number" ? i.count : 1), 0);
    },
  },
  balances: {
    what: "the balances",
    of: (task) =>
      task.scene?.kind === "balance" ? list(record(task.scene).scales).length : undefined,
  },
  pieces: {
    what: "the pieces",
    of: (task) => most(ofKind(task, "pieces").map((s) => list(s.pieces).length)),
  },
  "piece-squares": {
    what: "the squares of a piece",
    of: (task) =>
      most(
        ofKind(task, "pieces").flatMap((s) =>
          list(s.pieces).map((p) => list(record(p).cells).length),
        ),
      ),
  },
  "board-squares": {
    what: "the squares of a board to cover",
    of: (task) =>
      most(
        ofKind(task, "pieces")
          .filter((s) => s.board !== undefined)
          .map((s) => {
            const board = record(s.board);
            return Array.isArray(board.cells)
              ? board.cells.length
              : count(board.rows) * count(board.cols);
          }),
      ),
  },
  key: {
    what: "the number of the key",
    of: (task) => numberOption(task.options[task.key]),
  },
  "largest-option": {
    what: "the largest number among the options",
    of: (task) =>
      most(task.options.flatMap((o) => (numberOption(o) === undefined ? [] : [numberOption(o)!]))),
  },
};

/** The prefix of a measure that is 1 where the task asks a question and 0 where it does not: asks:move-one. */
const ASKS = "asks:";

/** What a measure counts, by its name; none for a name that is no measure. */
export function measureOf(name: string, questions: readonly string[]): Measure | undefined {
  if (name.startsWith(ASKS)) {
    const ask = name.slice(ASKS.length);
    if (!questions.includes(ask)) return undefined;
    return {
      what: `whether the task asks ${ask}`,
      of: (task) => (task.question.ask === ask ? 1 : 0),
    };
  }
  return Object.hasOwn(MEASURES, name) ? MEASURES[name] : undefined;
}

function difficulties(limit: Pick<Limit, "from" | "until">): string {
  if (limit.from !== undefined && limit.until !== undefined)
    return ` at difficulties ${limit.from} to ${limit.until}`;
  if (limit.from !== undefined) return ` from difficulty ${limit.from}`;
  if (limit.until !== undefined) return ` up to difficulty ${limit.until}`;
  return "";
}

/**
 * G15: the task keeps within its idea's limits — each measure at most its number at the task's
 * difficulty — and tells a rule of told only up to its difficulty, in its statement or its facts.
 */
export function withinLimits(
  task: SourceTask,
  idea:
    | { limits: readonly Limit[]; told: readonly Told[]; questions: readonly string[] }
    | undefined,
): string[] {
  if (!idea) return [];
  const out: string[] = [];
  for (const limit of idea.limits) {
    if (limit.from !== undefined && task.difficulty < limit.from) continue;
    if (limit.until !== undefined && task.difficulty > limit.until) continue;
    const measure = measureOf(limit.measure, idea.questions);
    const value = measure?.of(task);
    if (value !== undefined && value > limit.most)
      out.push(
        `${limit.measure}: ${value}, more than the idea's ${limit.most}${difficulties(limit)} (${measure!.what})`,
      );
  }
  const said = [task.statement, ...(task.facts ?? [])].join(" ");
  for (const rule of idea.told)
    if (task.difficulty > rule.until && new RegExp(rule.says, "iu").test(said))
      out.push(
        `the statement tells the rule /${rule.says}/, which the idea tells only up to difficulty ${rule.until}`,
      );
  return out;
}
