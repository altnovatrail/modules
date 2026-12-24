import assert from "node:assert/strict";
import { test } from "node:test";
import type { SourceTask } from "../schema/task-source.ts";
import { sourceTask } from "../testing.ts";
import { MEASURES, measureOf, withinLimits } from "./limits.ts";

/** A task of the pool with what a measure reads in place, whatever the schema says of it. */
function task(change: Record<string, unknown>): SourceTask {
  return sourceTask(change as Partial<SourceTask>);
}

const of = (name: string, change: Record<string, unknown>) => MEASURES[name]!.of(task(change));

const numbers = (...values: number[]) => values.map((number) => ({ number }));

test("the measures of a building, a chain of gears, a program and a board", () => {
  const cubes = {
    kind: "cubes",
    structures: [
      {
        heights: [
          [2, 3],
          [1, "x"],
        ],
      },
      {
        cubes: [
          [0, 0, 0],
          [1, 0, 0],
        ],
      },
      {},
    ],
  };
  assert.equal(of("cubes-in-building", { scene: cubes }), 6);
  assert.equal(of("cubes-in-building", { scene: cubes, givens: { length: 4, height: 3 } }), 12);
  assert.equal(of("cubes-in-building", {}), undefined, "no building");
  assert.equal(
    of("cubes-in-building", {
      scene: { kind: "choices", options: [{ kind: "cubes", structures: [{ heights: [[9]] }] }] },
    }),
    9,
    "a picture of choices is its options",
  );
  assert.equal(
    of("cubes-in-building", {
      options: [{ scene: { kind: "cubes", structures: [{ heights: [[7]] }] } }],
      solution_scene: { kind: "cubes", structures: [{ heights: [[8]] }] },
    }),
    8,
    "the options' and the solution's pictures",
  );

  const gears = {
    kind: "gears",
    gears: [
      { id: "a", teeth: 8 },
      { id: "b", teeth: 8, next: "a", at: "right" },
      { id: "c", teeth: 8, next: "b", at: "right" },
    ],
  };
  assert.equal(of("gears-in-chain", { scene: gears }), 3);
  const pulleys = [
    { id: "p", size: 10 },
    { id: "q", size: 10, next: "p", at: "right", gap: 8 },
  ];
  const belted = { kind: "gears", gears: pulleys, belts: [{ from: "p", to: "q" }] };
  assert.equal(of("gears-in-chain", { scene: belted }), 2, "a belt joins wheels that stand apart");
  // b stands apart from a, and c, set on a, meets b where the layout puts it.
  const between = [
    { id: "a", teeth: 8 },
    { id: "b", teeth: 8, next: "a", at: "right", gap: 1 },
    { id: "c", teeth: 8, next: "a", at: 47 },
  ];
  assert.equal(of("gears-in-chain", { scene: { kind: "gears", gears: between } }), 3);
  assert.equal(
    of("gears-in-chain", { scene: { kind: "gears", gears: [{ id: "a" }, "x"] } }),
    0,
    "a scene picture-kit refuses has no chain",
  );

  const program = {
    kind: "commands",
    commands: ["right", { repeat: 3, do: ["up", "right"] }, { repeat: 2, do: ["down"] }, null],
    board: { rows: 4, cols: 6 },
  };
  assert.equal(of("arrows-in-frame", { scene: program }), 2);
  assert.equal(of("repeat-frames", { scene: program }), 2);
  assert.equal(of("arrows", { scene: program }), 5);
  assert.equal(of("board-side", { scene: program }), 6);
  const branching = {
    kind: "commands",
    commands: [
      { ask: "wall?" },
      {
        if: "wall",
        yes: [{ repeat: 2, do: ["up", { repeat: 4, do: ["left", "left", "left"] }] }],
        no: ["down", "right"],
      },
    ],
  };
  assert.equal(of("arrows-in-frame", { scene: branching }), 3, "a frame inside a frame");
  assert.equal(of("repeat-frames", { scene: branching }), 2);
  assert.equal(of("arrows", { scene: branching }), 7, "a question and both branches");
  assert.equal(
    of("board-side", {
      scene: {
        kind: "grid",
        cells: [
          [1, 2],
          [1, 2, 3, 4, 5, 6, 7],
        ],
      },
    }),
    7,
  );
  assert.equal(of("board-side", { scene: { kind: "commands", commands: [], board: "x" } }), 0);
});

test("the measures of a line, its clues and its clocks", () => {
  assert.equal(of("line-from-both-ends", { givens: { fromFront: 3, fromBack: 4 } }), 6);
  assert.equal(of("line-from-both-ends", { givens: { fromFront: 3 } }), undefined);
  const two = { fromFront: 6, fromBack: 8, between: 2 };
  assert.equal(of("line-from-both-ends", { givens: { ...two, ahead: "fromFront" } }), 16);
  assert.equal(of("line-from-both-ends", { givens: { ...two, ahead: "fromBack" } }), 10);
  assert.equal(
    of("in-order", {
      givens: {
        children: ["a", "b", "c"],
        events: [{ does: "joins" }, { does: "joins" }, { does: "leaves" }, "x"],
      },
    }),
    5,
  );
  assert.equal(
    of("in-order", {
      scene: { kind: "line", things: ["a", "b", "c", "d"] },
      givens: { marker: "flag" },
    }),
    3,
    "the marker is no child",
  );
  assert.equal(of("in-order", { scene: { kind: "line", things: ["a", "b"] } }), 2);
  assert.equal(of("in-order", {}), undefined);
  assert.equal(of("clues", { givens: { clues: ["x", "y"] } }), 2);
  assert.equal(of("clues", {}), undefined);

  const clock = (face?: string) => ({ kind: "clock", clocks: [{}, {}], ...(face ? { face } : {}) });
  assert.equal(of("clocks", { scene: clock() }), 2);
  assert.equal(of("clocks", {}), undefined);
  assert.equal(
    of("marks-only-faces", {
      scene: clock("ticks"),
      options: [
        { scene: clock("quarters") },
        { scene: { kind: "choices", options: [clock("ticks"), clock()] } },
        { number: 3 },
      ],
    }),
    4,
    "the two clocks of the statement's picture and the two of an option's",
  );
  assert.equal(of("marks-only-faces", {}), undefined, "no clock");
  assert.equal(
    of("marks-only-faces", { scene: { kind: "clock", face: "ticks", clocks: [{}, {}, {}] } }),
    3,
    "each clock of a scene",
  );
});

test("the measures of dominoes, folds, walls, darts and shapes", () => {
  const domino = (layout: string, n: number) => ({
    kind: "domino",
    layout,
    tiles: Array(n).fill([1, 2]),
  });
  const both = {
    scene: domino("row", 4),
    options: [{ scene: domino("chain", 5) }, { scene: domino("ring", 7) }],
  };
  assert.equal(of("tiles-in-row", both), 4);
  assert.equal(of("tiles-in-chain", both), 7);
  assert.equal(of("tiles-in-chain", { scene: domino("row", 3) }), undefined);
  assert.equal(of("folds", { scene: { kind: "fold", folds: ["a", "b", "c"] } }), 3);
  assert.equal(of("wall-rows", { scene: { kind: "pyramid", rows: [[1], [2, 3]] } }), 2);
  const target = { kind: "target", targets: [{ hits: [1, 2, 3] }, { hits: [1] }, {}] };
  assert.equal(of("boards", { scene: target }), 3);
  assert.equal(of("darts", { scene: target }), 3);

  const shapes = {
    kind: "shapes",
    rows: [
      { items: [{ shape: "circle", color: "red" }, { shape: "star", color: "red" }, "+"] },
      {
        items: [
          { shape: "circle", color: "blue" },
          { shape: "circle", color: "red" },
        ],
      },
      {},
    ],
  };
  assert.equal(of("shape-kinds", { scene: shapes }), 3);
  assert.equal(of("shape-rows", { scene: shapes }), 3);
  assert.equal(of("shape-kinds", {}), undefined);
  assert.equal(of("shape-rows", {}), undefined);
});

test("the measures of groups, balances, pieces and options", () => {
  const groups = {
    kind: "groups",
    groups: [
      { items: [{ thing: "fruit.apple", count: 5 }, { thing: "fruit.pear" }] },
      { items: [{ thing: "fruit.apple", count: 4 }] },
    ],
  };
  assert.equal(of("colours", { scene: groups }), 2);
  assert.equal(of("of-a-kind", { scene: groups }), 5);
  const packed = {
    kind: "groups",
    groups: [
      { items: [{ thing: "food.biscuit", count: 47, packs: true }] },
      { items: [{ thing: "food.biscuit", count: 12 }] },
    ],
  };
  assert.equal(
    of("of-a-kind", { scene: packed }),
    12,
    "47 in packs draws 4 packs and 7 loose, fewer than 12 loose",
  );
  assert.equal(of("kind-in-all", { scene: packed }), 59, "packs still count every thing in all");
  assert.equal(of("kind-in-all", { scene: groups }), 9);
  const named = {
    kind: "groups",
    groups: [
      { items: [{ thing: { name: "fruit.apple", color: "red" }, count: 2 }] },
      { items: [{ thing: { color: "red", name: "fruit.apple" }, count: 3 }] },
    ],
  };
  assert.equal(of("kind-in-all", { scene: named }), 5, "a thing however its keys are ordered");
  assert.equal(of("colours", { scene: named }), 1);
  assert.equal(of("things-in-all", { scene: groups }), 10);
  assert.equal(of("colours", {}), undefined);
  assert.equal(of("things-in-all", {}), undefined);
  assert.equal(of("kind-in-all", {}), undefined);
  assert.equal(of("balances", {}), 1, "the pear and the apple");
  assert.equal(of("balances", { scene: groups }), undefined);

  const pieces = {
    kind: "pieces",
    pieces: [
      {
        cells: [
          [0, 0],
          [0, 1],
          [1, 1],
        ],
      },
      { cells: [[0, 0]] },
    ],
    board: { rows: 3, cols: 3 },
  };
  assert.equal(of("pieces", { scene: pieces }), 2);
  assert.equal(of("piece-squares", { scene: pieces }), 3);
  assert.equal(of("board-squares", { scene: pieces }), 9);
  assert.equal(
    of("board-squares", {
      scene: {
        ...pieces,
        board: {
          cells: [
            [0, 0],
            [0, 1],
          ],
        },
      },
    }),
    2,
  );
  assert.equal(of("board-squares", { scene: { kind: "pieces", pieces: [] } }), undefined);

  assert.equal(of("key", { options: numbers(3, 9, 4), key: 1 }), 9);
  assert.equal(of("key", {}), undefined, "a thing is no number");
  assert.equal(of("largest-option", { options: numbers(3, 12, 4) }), 12);
  assert.equal(of("largest-option", {}), undefined);
});

test("a measure is one of the gates', or asks: and a question of the topic", () => {
  assert.equal(measureOf("arrows", []), MEASURES.arrows);
  assert.equal(measureOf("toString", []), undefined, "no measure of an object's own");
  assert.equal(measureOf("asks:heaviest", []), undefined);
  const asks = measureOf("asks:heaviest", ["heaviest", "lightest"])!;
  assert.equal(asks.of(task({})), 1);
  assert.equal(asks.of(task({ question: { ask: "lightest" } })), 0);
  assert.equal(asks.what, "whether the task asks heaviest");
});

test("G15: a task keeps within its idea's limits at its difficulty", () => {
  const idea = {
    questions: ["heaviest"],
    told: [],
    limits: [
      { measure: "largest-option", most: 10 },
      { measure: "key", most: 5, from: 3 },
      { measure: "asks:heaviest", most: 0, until: 2 },
      { measure: "clues", most: 0, from: 2, until: 3 },
      { measure: "unknown", most: 0 },
    ],
  };
  const options = numbers(12, 8, 4);
  assert.deepEqual(withinLimits(task({ options, key: 1, difficulty: 1 }), idea), [
    "largest-option: 12, more than the idea's 10 (the largest number among the options)",
    "asks:heaviest: 1, more than the idea's 0 up to difficulty 2 (whether the task asks heaviest)",
  ]);
  assert.deepEqual(
    withinLimits(task({ options, key: 1, difficulty: 3, givens: { clues: ["a"] } }), idea),
    [
      "largest-option: 12, more than the idea's 10 (the largest number among the options)",
      "key: 8, more than the idea's 5 from difficulty 3 (the number of the key)",
      "clues: 1, more than the idea's 0 at difficulties 2 to 3 (the clues)",
    ],
  );
  assert.deepEqual(withinLimits(task({}), undefined), []);
});

test("G15: a rule the ladder tells only up to a difficulty is not told above it", () => {
  const idea = {
    questions: [],
    limits: [],
    told: [{ says: "\\bshares?\\b.*\\bsticks?\\b", until: 2 }],
  };
  const shares = "Two squares side by side share one stick.";
  assert.deepEqual(withinLimits(task({ statement: shares, difficulty: 2 }), idea), []);
  assert.deepEqual(withinLimits(task({ statement: shares, difficulty: 3 }), idea), [
    "the statement tells the rule /\\bshares?\\b.*\\bsticks?\\b/, which the idea tells only up to difficulty 2",
  ]);
  assert.equal(
    withinLimits(task({ facts: ["Squares SHARE a stick."], difficulty: 4 }), idea).length,
    1,
    "in the facts too, in any case",
  );
});
