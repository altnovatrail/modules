import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import type { SourceTask } from "../schema/task-source.ts";
import { sourceTask, temporary } from "../testing.ts";
import {
  type Compared,
  comparedTask,
  duplicates,
  figureKey,
  figureOf,
  latticeFigure,
  MATHTRAIL,
  MATHTRAIL_GRADES,
  mathtrailTasks,
  moduleTasks,
  near,
  orderedNumbers,
  retold,
} from "./duplicates.ts";

const pear = sourceTask();
const other = sourceTask({
  id: "duck-chicks",
  statement: "How many chicks weigh as much as the duck?",
  scene: {
    kind: "balance",
    scales: [{ left: ["animal.duck"], right: ["animal.chick", "animal.chick"], tilt: "level" }],
  },
});

const L = { similarity: 0.7, counts: 3 };

test("two tasks are near duplicates by their scene, or by both their words and their pictures' words", () => {
  const a = comparedTask("the pool", pear);
  assert.equal(
    near(a, comparedTask("the pool", { ...pear, id: "again" }), L),
    "draws the same scene",
  );
  assert.equal(near(a, comparedTask("the pool", other), L), undefined);
  const sameWords = comparedTask("the pool", { ...other, statement: pear.statement });
  assert.equal(near(a, sameWords, L), undefined, "alike words, but not alike pictures");
  assert.match(
    near(a, sameWords, { ...L, similarity: 0.1 })!,
    /^reads alike, 1\.00 in its statement and 0\.\d\d in its pictures$/,
  );
  const told = comparedTask("the pool", {
    ...pear,
    show_picture: false,
    scene: undefined as never,
  });
  const { scene: _scene, ...words } = told;
  assert.match(near(told, { ...words, id: "b" }, L)!, /^reads alike, 1\.00$/);
  assert.equal(near(told, comparedTask("x", { ...other, show_picture: false }), L), undefined);
});

test("two tasks are near duplicates by the counts one tells its scene with, in the same order", () => {
  const told = (statement: string, show_picture = false) =>
    comparedTask("the pool", { ...pear, statement, show_picture, scene: undefined as never });
  const jar = told("A jar holds 2 red, 3 blue and 4 green balls. How many to be sure?");
  const box = told("A box has 2 red, 3 blue and 4 green pencils. How many must you take?");
  assert.equal(
    near(jar, box, L),
    "names the same counts in the same order, 2 red, 3 blue, 4 green,",
  );
  assert.equal(near(jar, told("A box has 4 green, 3 blue and 2 red pencils."), L), undefined);
  assert.equal(near(jar, box, { ...L, counts: 4 }), undefined);
  const shown = {
    ...comparedTask("the pool", pear),
    shown: ["2 red", "3 blue", "4 green"],
  };
  assert.match(
    near(shown, box, L)!,
    /^names the same counts/,
    "a picture's words against words alone",
  );
  assert.match(near(box, shown, L)!, /^names the same counts/);
  const otherShown = { ...comparedTask("the pool", other), shown: shown.shown };
  assert.equal(near(shown, otherShown, L), undefined, "two pictures' words");
});

test("a pair of the pool is found in each of its tasks that is not good, and in both when both are", () => {
  const twin = { ...pear, id: "twin" };
  const pool = (good: [boolean, boolean]) =>
    [pear, twin].map((task, i) => ({
      compared: comparedTask("the pool", task),
      good: good[i]!,
      likeness: L,
    }));
  const found = (good: [boolean, boolean]) => [...duplicates(pool(good), []).keys()];
  assert.deepEqual(found([false, false]), ["pear-apple", "twin"]);
  assert.deepEqual(found([true, false]), ["twin"]);
  assert.deepEqual(found([false, true]), ["pear-apple"]);
  assert.deepEqual(found([true, true]), ["pear-apple", "twin"]);
  assert.deepEqual(duplicates(pool([false, false]), []).get("twin"), [
    "draws the same scene as pear-apple of the pool",
  ]);
});

test("a pair of the source names where each of its tasks is from, a reference task or the pool", () => {
  const reference = { ...pear, id: "pear-reference" };
  const found = duplicates(
    [
      { compared: comparedTask("the references", reference), good: false, likeness: L },
      { compared: comparedTask("the pool", pear), good: false, likeness: L },
    ],
    [],
  );
  assert.deepEqual(found.get("pear-apple"), [
    "draws the same scene as pear-reference of the references",
  ]);
  assert.deepEqual(found.get("pear-reference"), ["draws the same scene as pear-apple of the pool"]);
});

test("a task of the source is compared with others beyond it", () => {
  const a = [{ compared: comparedTask("the pool", pear), good: false, likeness: L }];
  const elsewhere = { ...comparedTask("number-puzzles", pear), id: "x" };
  assert.deepEqual(duplicates(a, [elsewhere]).get("pear-apple"), [
    "draws the same scene as x of number-puzzles",
  ]);
});

test("the other modules' tasks are their statements' texts and pictures' words", (t) => {
  const root = temporary(t);
  const own = join(root, "own");
  mkdirSync(join(own, "tasks"), { recursive: true });
  writeFileSync(join(own, "tasks", "mine.yaml"), "id: mine\n");
  mkdirSync(join(root, "other", "tasks"), { recursive: true });
  mkdirSync(join(root, "none"));
  writeFileSync(
    join(root, "other", "tasks", "a.yaml"),
    "id: a\nstatement:\n  - text: Which fruit is heavier?\n  - picture: pictures/a.png\n    alt: A balance.\n",
  );
  writeFileSync(join(root, "other", "tasks", "b.yaml"), "statement:\n  - text: How many?\n");
  writeFileSync(join(root, "other", "tasks", "c.yaml"), "id: [\n");
  writeFileSync(join(root, "other", "tasks", "d.yaml"), "id: d\n");
  writeFileSync(join(root, "other", "tasks", "notes.txt"), "x");
  const found = moduleTasks(own);
  assert.deepEqual(
    found.map((c) => [c.from, c.id, [...c.all].join("|")]),
    [
      ["other", "a", "which fruit is|fruit is heavier|is heavier a|heavier a balance"],
      ["other", "b", "how many"],
    ],
  );
  assert.deepEqual(moduleTasks(join(temporary(t), "missing", "module")), []);
});

test("MathTrail's tasks are those of grades 1–2 of its examples, where the folder is there", (t) => {
  assert.equal(mathtrailTasks(undefined), undefined);
  const folder = temporary(t);
  assert.equal(mathtrailTasks(join(folder, "missing")), undefined);
  writeFileSync(join(folder, "file"), "");
  assert.equal(mathtrailTasks(join(folder, "file")), undefined);
  writeFileSync(
    join(folder, "counting.gaps.json"),
    JSON.stringify([
      { id: "g1", grade_level: MATHTRAIL_GRADES[0], question: "Six trees grow in a row." },
      { id: "g2", grade_level: "3-4", question: "Older." },
      { id: "g3", grade_level: MATHTRAIL_GRADES[0] },
    ]),
  );
  writeFileSync(join(folder, "other.json"), "{}");
  assert.deepEqual(
    mathtrailTasks(folder, ["1-2", "3-4"])!.map((task) => task.id),
    ["g1", "g2"],
  );
  writeFileSync(join(folder, "broken.json"), "{");
  assert.deepEqual(
    mathtrailTasks(folder)!.map((c) => [c.from, c.id]),
    [["MathTrail", "g1"]],
  );
});

test("the numbers of a text are those in digits, in words and as places, in its order", () => {
  assert.deepEqual(
    orderedNumbers("Sam is 3rd from the front, two from the back and the first of 12."),
    [3, 2, 1, 12],
  );
  assert.deepEqual(orderedNumbers("Twenty cats and the twelfth dog, 4th and 1st."), [20, 12, 4, 1]);
  assert.deepEqual(orderedNumbers("No number here, 3x."), []);
  assert.deepEqual(orderedNumbers("A rope of 1.5 m and 12.5 % more."), [1.5, 12.5]);
  assert.deepEqual(
    orderedNumbers("Of 125 000 beads 3/4 are red, 20 % blue, mixed 3 : 5; the code is 7★32."),
    [125_000, 3, 4, 20, 3, 5, 7, 32],
  );
  assert.deepEqual(orderedNumbers("There are 125 000 : 5 beads"), [125_000, 5]);
});

test("a figure is the same however it is moved, scaled, turned or mirrored, and its segments cut", () => {
  const square = figureKey([
    [0, 0, 2, 0],
    [2, 0, 2, 2],
    [2, 2, 0, 2],
    [0, 2, 0, 0],
  ]);
  assert.ok(square);
  assert.equal(
    figureKey([
      [5, 5, 6, 5],
      [6, 5, 6, 6],
      [5, 6, 6, 6],
      [5, 5, 5, 6],
    ]),
    square,
    "moved and shrunk",
  );
  const ell = (turn: (x: number, y: number) => [number, number]) =>
    figureKey(
      [
        [0, 0, 0, 2],
        [0, 2, 1, 2],
      ].map(
        ([a, b, c, d]) => [...turn(a!, b!), ...turn(c!, d!)] as [number, number, number, number],
      ),
    );
  const plain = ell((x, y) => [x, y]);
  assert.equal(
    ell((x, y) => [-y, x]),
    plain,
    "turned",
  );
  assert.equal(
    ell((x, y) => [-x, y]),
    plain,
    "mirrored",
  );
  assert.equal(
    figureKey([
      [0, 0, 0, 1],
      [0, 1, 0, 2],
      [0, 2, 1, 2],
    ]),
    plain,
    "a long segment is its pieces",
  );
  assert.notEqual(figureKey([[0, 0, 0, 2]], [[0, 2, 1, 2]]), plain, "a dashed segment is apart");
  assert.equal(figureKey([]), undefined);
  assert.equal(figureKey([[0, 0, 0.5, 1]]), undefined);
  assert.equal(
    figureKey([
      [0, 0, 2, 2],
      [0, 2, 2, 0],
    ]),
    figureKey([
      [0, 0, 1, 1],
      [1, 1, 2, 2],
      [0, 2, 1, 1],
      [1, 1, 2, 0],
    ]),
    "a cross is cut where its lines cross",
  );
  assert.equal(
    figureKey([
      [0, 0, 2, 0],
      [1, 0, 1, 1],
    ]),
    figureKey([
      [0, 0, 1, 0],
      [1, 0, 2, 0],
      [1, 0, 1, 1],
    ]),
    "a segment is cut where another ends on it",
  );
  assert.notEqual(
    figureKey([
      [0, 0, 2, 0],
      [1, 0, 1, 1],
    ]),
    figureKey([
      [0, 0, 2, 0],
      [0, 0, 0, 1],
    ]),
    "a T is no L",
  );
  assert.equal(
    figureKey([
      [0, 0, 1, 0],
      [1, 0, 1, 1],
    ]),
    figureKey([
      [0, 0, 2, 0],
      [2, 0, 2, 2],
    ]),
    "an L of halves is an L",
  );
  assert.equal(
    figureKey([[0, 0, 2, 0]], [[1, 0, 2, 0]]),
    figureKey([[0, 0, 2, 0]], [[1, 0, 2, 0]]),
  );
  assert.equal(figureKey([[0, 0, 0, 0]]), undefined, "a point is no figure");
});

test("the figure of a scene is its grid's cells, its sticks, a ghost dashed, or its figure's segments", () => {
  const cells = figureOf({
    kind: "grid",
    cells: [[{ fill: "green" }, null], [{ fill: "green" }, { fill: "green" }], "no row"],
  });
  const sticks = figureOf({
    kind: "matchsticks",
    grid: "square",
    sticks: [
      [0, 0, 1, 0],
      [0, 0, 0, 1],
      [1, 0, 1, 1],
      [0, 1, 1, 1],
      [0, 1, 0, 2],
      [0, 2, 1, 2],
      { at: [1, 1, 1, 2] },
      { at: [1, 1, 2, 1] },
      [2, 1, 2, 2],
      [1, 2, 2, 2],
    ],
  });
  assert.ok(cells);
  assert.equal(sticks, cells, "three squares as cells and as sticks");
  assert.equal(
    figureOf({
      kind: "grid",
      cells: [
        ["", { fill: "green" }],
        ["", "S"],
      ],
    }),
    figureKey([
      [0, 0, 1, 0],
      [1, 0, 1, 1],
      [1, 1, 0, 1],
      [0, 1, 0, 0],
    ]),
    "a board's empty and lettered cells are no figure",
  );
  const ghost = figureOf({
    kind: "matchsticks",
    sticks: [[0, 0, 1, 0], { at: [0, 0, 0, 1], mark: "ghost" }, { at: "x" }, 7],
  });
  assert.equal(ghost, figureKey([[0, 0, 1, 0]], [[0, 0, 0, 1]]));
  const triangle = figureOf({
    kind: "countfig",
    points: [
      { name: "A", at: [0, 0] },
      { name: "B", at: [0, 4] },
      { name: "C", at: [4, 4] },
      { name: "D" },
    ],
    segments: [["A", "B"], ["B", "C"], ["A", "C"], ["A", "D"], "AB"],
  });
  assert.equal(
    triangle,
    figureKey([
      [0, 0, 0, 4],
      [0, 4, 4, 4],
      [0, 0, 4, 4],
    ]),
  );
  assert.equal(figureOf(PEAR_SCENE), undefined);
  assert.equal(figureOf(undefined), undefined);
  assert.equal(figureOf({ kind: "matchsticks", text: "1+1=3" }), undefined);
});

const PEAR_SCENE = { kind: "balance", scales: [] };

test("the figure of MathTrail's picture is its lattice's lines and cells, its dashed lines apart", () => {
  assert.equal(
    latticeFigure({
      kind: "lattice",
      lines: [[0, 0, 1, 0], "x"],
      cells: [[0, 0], [1]],
      dashed: [[0, 1, 1, 1]],
    }),
    figureKey(
      [
        [0, 0, 1, 0],
        [0, 0, 1, 0],
        [0, 1, 1, 1],
        [0, 0, 0, 1],
        [1, 0, 1, 1],
      ],
      [[0, 1, 1, 1]],
    ),
  );
  assert.equal(latticeFigure({ kind: "lattice" }), undefined);
  assert.equal(latticeFigure({ kind: "photo", lines: [[0, 0, 1, 0]] }), undefined);
  assert.equal(latticeFigure(undefined), undefined);
});

test("a task's options and key are what the learner reads, where every option is words", () => {
  const a = comparedTask("the pool", pear);
  assert.deepEqual(a.options, [
    "pear",
    "apple",
    "they weigh the same",
    "it cannot be told",
    "banana",
  ]);
  assert.equal(a.key, "pear");
  assert.equal(a.figure, undefined);
  const pictures = comparedTask("the pool", {
    ...pear,
    options: [{ scene: PEAR_APPLE_SCENE }, { number: 2 }] as never,
  });
  assert.equal(pictures.options, undefined, "a picture's option is a letter of any task");
  assert.equal(pictures.key, undefined);
});

const PEAR_APPLE_SCENE = {
  kind: "balance",
  scales: [{ left: ["fruit.pear"], right: [], tilt: "left" }],
};

/** A task of MathTrail's, as mathtrailTasks reads it. */
function mathtrail(question: string, options: string[], key: number, picture?: unknown): Compared {
  const folder = mkdtempSync(join(tmpdir(), "mathtrail-"));
  try {
    writeFileSync(
      join(folder, "t.json"),
      JSON.stringify([
        {
          id: "mt",
          grade_level: MATHTRAIL_GRADES[0],
          question,
          options: Object.fromEntries(options.map((o, i) => ["ABCDE"[i], o])),
          correct_answer: "ABCDE"[key],
          picture,
        },
      ]),
    );
    return mathtrailTasks(folder)![0]!;
  } finally {
    rmSync(folder, { recursive: true });
  }
}

/** A task of the pool that tells its scene in words, with options of numbers. */
function told(statement: string, options: number[], key: number, change: Partial<SourceTask> = {}) {
  return comparedTask("the pool", {
    ...pear,
    statement,
    show_picture: false,
    scene: undefined as never,
    options: options.map((number) => ({ number })),
    key,
    ...change,
  });
}

const R = { ...L, retold: { numbers: 3, places: 4 } };

test("a retold task of MathTrail's: the same key with a run of the same numbers more than 1", () => {
  const box = mathtrail(
    "A box has 2 red, 3 blue and 4 green pencils. Without looking, how many pencils must you take to be sure to get a green one?",
    ["1", "6", "4", "5", "9"],
    1,
  );
  const jar = told(
    "A jar holds 2 red, 3 blue and 4 green balls. Pia wants two blue balls. How many must she take to be sure?",
    [8, 6, 7, 9, 10],
    1,
  );
  assert.equal(
    retold(jar, box, R.retold),
    "names the same numbers in the same order, 2, 3, 4, with the same key, 6,",
  );
  assert.equal(retold({ ...jar, key: "8" }, box, R.retold), undefined, "another key");
  const { key: _key, ...keyless } = jar;
  assert.equal(retold(keyless, box, R.retold), undefined);
  assert.equal(retold(jar, box, { ...R.retold, numbers: 4 }), undefined);
  const ones = told("1 hen, 1 cat, 1 dog and 2 owls. How many pencils?", [6], 0);
  assert.equal(
    retold(
      ones,
      mathtrail("1 hen, 1 cat, 1 dog and 3 owls. How many pencils?", ["6"], 0),
      R.retold,
    ),
    undefined,
    "1 counts for nothing",
  );
});

test("a retold task of MathTrail's: the same key, the same thing asked for and all its numbers", () => {
  const queue = mathtrail(
    "Children stand in a queue. Sam is 3rd from the front and also 3rd from the back. How many children are in the queue?",
    ["3", "4", "6", "9", "5"],
    4,
  );
  const line = told(
    "Mia stands in a line. She is third from the front and third from the back. How many children are in the line?",
    [6, 5, 4, 7, 3],
    1,
  );
  assert.equal(
    retold(line, queue, R.retold),
    "asks how many children of the same numbers, 3, 3, with the same key, 5,",
  );
  const days = told("Efe is 3rd from the front and 3rd from the back. How many days?", [5], 0);
  assert.equal(retold(days, queue, R.retold), undefined, "another thing asked for");
  const once = told("Mia is 3rd in a line of children. How many children are in the line?", [5], 0);
  assert.equal(
    retold(once, mathtrail("Sam is 3rd. How many children?", ["5"], 0), R.retold),
    undefined,
    "one number",
  );
});

test("a retold task of MathTrail's: the same key and thing asked for, with options at the same places", () => {
  const shelf = mathtrail(
    "A doll, a ball and a car stand in a row. The doll and the car are not side by side. In how many ways can they stand?",
    ["1", "3", "2", "4", "6"],
    2,
  );
  const robot = told(
    "A robot, a yo-yo and a rocket stand on a shelf. The robot and the rocket are not next to each other. In how many ways can they stand?",
    [1, 3, 2, 4, 6],
    2,
  );
  assert.equal(
    retold(robot, shelf, R.retold),
    "asks how many way with 5 of the same options at the same places with the same key, 2,",
  );
  assert.equal(retold(robot, shelf, { ...R.retold, places: 6 }), undefined);
  const { options: _options, ...optionless } = robot;
  assert.equal(retold(optionless, shelf, R.retold), undefined);
});

test("a retold task of MathTrail's: the same key and the same figure", () => {
  const squares = mathtrail(
    "How many squares are in the picture? Count the small ones and the big one.",
    ["1", "4", "5", "6", "9"],
    2,
    {
      kind: "lattice",
      width: 2,
      height: 2,
      lines: [
        [0, 0, 2, 0],
        [0, 1, 2, 1],
        [0, 2, 2, 2],
        [0, 0, 0, 2],
        [1, 0, 1, 2],
        [2, 0, 2, 2],
      ],
    },
  );
  const fill = { fill: "blue" };
  const block = comparedTask("the pool", {
    ...pear,
    statement:
      "Mei coloured a block of cells on squared paper. How many squares can you find in it?",
    scene: {
      kind: "grid",
      cells: [
        [fill, fill],
        [fill, fill],
      ],
    },
    options: [4, 6, 8, 9, 5].map((number) => ({ number })),
    key: 4,
  });
  assert.equal(retold(block, squares, R.retold), "draws the same figure with the same key, 5,");
  const triangles = mathtrail(
    "Lines go from the top of the big triangle to its base. How many triangles are there, small and big?",
    ["3", "6", "4", "5", "7"],
    1,
    {
      kind: "lattice",
      lines: [
        [0, 0, 0, 4],
        [0, 4, 4, 4],
        [0, 0, 4, 4],
        [0, 0, 1, 4],
        [0, 0, 2, 4],
      ],
    },
  );
  const point = (name: string, at: number[]) => ({ name, at });
  const fan = comparedTask("the pool", {
    ...pear,
    statement:
      "Two lines go from the top corner down to the bottom side. How many triangles can you see?",
    scene: {
      kind: "countfig",
      points: [
        point("A", [8, 0]),
        point("B", [8, 8]),
        point("C", [0, 8]),
        point("D", [6, 8]),
        point("E", [4, 8]),
      ],
      segments: [
        ["A", "B"],
        ["B", "C"],
        ["C", "A"],
        ["A", "D"],
        ["A", "E"],
      ],
    },
    options: [3, 6, 4, 5, 7].map((number) => ({ number })),
    key: 1,
  });
  assert.equal(retold(fan, triangles, R.retold), "draws the same figure with the same key, 6,");
  assert.equal(
    comparedTask("the pool", {
      ...pear,
      show_picture: false,
      scene: { kind: "grid", cells: [[fill]] },
    }).figure,
    undefined,
    "a picture the learner does not see",
  );
});

test("a retold task is found against MathTrail's alone, where the likeness has its thresholds", () => {
  const queue = mathtrail(
    "Sam is 3rd from the front and 3rd from the back. How many children are in the queue?",
    ["5"],
    0,
  );
  const line = told(
    "Mia is third from the front and third from the back. How many children are in the line?",
    [5],
    0,
  );
  assert.match(near(line, queue, R)!, /^asks how many children of the same numbers/);
  assert.equal(near(line, queue, L), undefined);
  assert.equal(near(line, { ...queue, from: "number-puzzles" }, R), undefined);
  const pool = [{ compared: line, good: false, likeness: R }];
  assert.deepEqual(duplicates(pool, [queue]).get("pear-apple"), [
    `asks how many children of the same numbers, 3, 3, with the same key, 5, as mt of ${MATHTRAIL}`,
  ]);
});

test("MathTrail's options are in the order of their letters, with the key and the figure", (t) => {
  const folder = temporary(t);
  writeFileSync(
    join(folder, "a.json"),
    JSON.stringify([
      {
        id: "a",
        grade_level: MATHTRAIL_GRADES[0],
        question: "Q?",
        options: { B: "Six", A: 5 },
        correct_answer: "B",
      },
      {
        id: "b",
        grade_level: MATHTRAIL_GRADES[0],
        question: "Q?",
        options: { A: ["5"] },
        correct_answer: "A",
      },
      {
        id: "c",
        grade_level: MATHTRAIL_GRADES[0],
        question: "Q?",
        options: ["5"],
        correct_answer: "F",
      },
    ]),
  );
  const [a, b, c] = mathtrailTasks(folder)!;
  assert.deepEqual([a!.options, a!.key], [["5", "six"], "six"]);
  assert.deepEqual([b!.options, b!.key], [undefined, undefined]);
  assert.deepEqual([c!.options, c!.key, c!.figure], [undefined, undefined, undefined]);
});
