import assert from "node:assert/strict";
import { test } from "node:test";
import type { SourceTask } from "../schema/task-source.ts";
import { sourceTask } from "../testing.ts";
import { drawnWay, foundShapes, markedRows, solutionAgrees, toldWay } from "./solution.ts";

function task(change: Record<string, unknown>): SourceTask {
  return sourceTask(change as Partial<SourceTask>);
}

test("the way a picture draws: a grid's path through its cells, or a program's from its start", () => {
  assert.deepEqual(
    drawnWay({
      kind: "grid",
      path: { through: [[2, 0], [1, 0], [1, 1], [1, 2], "x", [2, 2], [2, 1]] },
    }),
    [
      { way: "up", steps: 1 },
      { way: "right", steps: 2 },
      { way: "down", steps: 1 },
      { way: "left", steps: 1 },
    ],
  );
  assert.deepEqual(
    drawnWay({
      kind: "commands",
      start: { at: [0, 0] },
      board: {
        path: [
          [0, 1],
          [0, 2],
        ],
      },
    }),
    [{ way: "right", steps: 2 }],
  );
  assert.equal(drawnWay({ kind: "grid", path: { through: [[0, 0]] } }), undefined, "no step");
  assert.equal(
    drawnWay({
      kind: "grid",
      path: {
        through: [
          [0, 0],
          [1, 1],
        ],
      },
    }),
    undefined,
    "a jump",
  );
  assert.equal(drawnWay({ kind: "balance" }), undefined);
  assert.equal(drawnWay(null), undefined);
});

test("the way a text walks, in digits or words, one run after another of one direction joined", () => {
  assert.deepEqual(
    toldWay("Go down 1, then down two, right 3 and up zero. Left is wrong, right x."),
    [
      { way: "down", steps: 3 },
      { way: "right", steps: 3 },
    ],
  );
  assert.deepEqual(toldWay("No way."), []);
  assert.deepEqual(
    toldWay("Two are left 2 times. Go left 2."),
    [{ way: "left", steps: 2 }],
    "are left",
  );
});

test("G16: the solution walks the way its picture draws, where it walks all of it", () => {
  const way = {
    kind: "grid",
    path: {
      through: [
        [2, 0],
        [1, 0],
        [1, 1],
        [1, 2],
      ],
    },
  };
  const walked = (solution: string) => solutionAgrees(task({ solution, solution_scene: way }));
  assert.deepEqual(walked("Go up 1, then right 2."), []);
  assert.deepEqual(walked("Go right 2, then up 1."), [
    "the solution walks right 2, up 1, and its picture draws up 1, right 2",
  ]);
  assert.deepEqual(walked("Go up 1 and right 1."), [], "a part of the way");
  assert.deepEqual(walked("Go right 3."), [], "one run");
  assert.deepEqual(solutionAgrees(task({ solution: "Go right 2, up 1." })), [], "no picture");
  assert.deepEqual(
    solutionAgrees(task({ solution: "Go right 2, up 1.", solution_scene: { kind: "balance" } })),
    [],
  );
});

const shapes = (...rows: [string, string?][][]) => ({
  kind: "shapes",
  rows: rows.map((items) => ({
    items: items.map(([shape, label]) => (label === undefined ? { shape } : { shape, label })),
  })),
});

test("the shapes a picture marks, row by row, each the first time; and those a text finds", () => {
  assert.deepEqual(
    markedRows(
      shapes(
        [["star", "5"], ["star", "5"], ["moon"]],
        [
          ["star", "5"],
          ["moon", "x"],
          ["circle", "3"],
        ],
      ),
    ),
    [[{ shape: "star", value: 5 }], [{ shape: "circle", value: 3 }]],
  );
  assert.deepEqual(markedRows({ kind: "shapes", rows: [{ items: ["+", { label: "3" }] }] }), [[]]);
  assert.deepEqual(markedRows({ kind: "balance" }), []);
  assert.deepEqual(
    foundShapes("So a star is 5. Then the red circle is 15 − 7 = 8, and the star is 6.", [
      "star",
      "circle",
    ]),
    [
      { shape: "star", value: 5 },
      { shape: "circle", value: 8 },
    ],
  );
  assert.deepEqual(foundShapes("A star is 5.", []), []);
  assert.deepEqual(
    foundShapes("The star is 3 + 2 + 1 = 6. A circle is 3 more than a star; the circle is 9.", [
      "star",
      "circle",
    ]),
    [
      { shape: "star", value: 6 },
      { shape: "circle", value: 9 },
    ],
    "a sum of several, and no comparison",
  );
});

test("a shape's number may be a decimal, in the picture and in the solution", () => {
  assert.deepEqual(
    markedRows(
      shapes([
        ["star", "1.5"],
        ["moon", "1.5.2"],
      ]),
    ),
    [[{ shape: "star", value: 1.5 }]],
  );
  assert.deepEqual(
    foundShapes("The star is 1.5. The circle is 4 − 1.5 = 2.5; a star is 2.5 more.", [
      "star",
      "circle",
    ]),
    [
      { shape: "star", value: 1.5 },
      { shape: "circle", value: 2.5 },
    ],
  );
});

test("G16: the solution finds the shapes in the order its picture marks them, each by its number", () => {
  const rows = shapes(
    [
      ["star", "5"],
      ["star", "5"],
    ],
    [
      ["star", "5"],
      ["circle", "3"],
    ],
  );
  const solved = (solution: string, scene: unknown = rows) =>
    solutionAgrees(task({ solution, solution_scene: scene }));
  assert.deepEqual(solved("The star is 5. The circle is 3."), []);
  assert.deepEqual(solved("The circle is 3. The star is 5."), [
    "the solution finds circle, star, and its picture marks star, circle",
  ]);
  assert.deepEqual(solved("The star is 4. The circle is 3."), [
    "the solution says the star is 4, and its picture marks 5",
  ]);
  assert.deepEqual(
    solved(
      "The star is 5.",
      shapes([
        ["star", "5"],
        ["circle", "3"],
      ]),
    ),
    ["row 1 of the solution's picture marks star and circle at once; a row finds one shape"],
  );
});

test("G16: a move between groups keeps every thing", () => {
  const groups = (a: number, b: number) => ({
    kind: "groups",
    groups: [
      { items: [{ thing: "fruit.apple", count: a }] },
      { items: [{ thing: "fruit.apple", count: b }, { thing: "fruit.pear" }] },
    ],
  });
  const moved = (change: Record<string, unknown>, after: unknown = groups(4, 4)) =>
    solutionAgrees(task({ scene: groups(6, 2), solution_scene: after, ...change }));
  assert.deepEqual(moved({ question: { ask: "to-equal" } }), []);
  assert.deepEqual(moved({ question: { ask: "to-equal" } }, groups(4, 3)), [
    "the move keeps every thing, and the solution's picture holds 7 of \"fruit.apple\", the statement's 8",
  ]);
  assert.deepEqual(
    moved(
      { givens: { moves: 2 } },
      { kind: "groups", groups: [{ items: [{ thing: "fruit.plum" }] }] },
    ),
    [
      "the move keeps every thing, and the solution's picture holds 0 of \"fruit.apple\", the statement's 8",
      "the move keeps every thing, and the solution's picture holds 0 of \"fruit.pear\", the statement's 1",
      "the move keeps every thing, and the solution's picture holds 1 of \"fruit.plum\", the statement's 0",
    ],
  );
  assert.deepEqual(moved({}, groups(4, 3)), [], "no move");
  assert.deepEqual(moved({ question: { ask: "to-equal" } }, { kind: "balance" }), []);
});
