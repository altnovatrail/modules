import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { sourceTask, temporary } from "../testing.ts";
import {
  comparedTask,
  duplicates,
  MATHTRAIL_GRADES,
  mathtrailTasks,
  moduleTasks,
  near,
  referenceTasks,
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

test("two tasks are near duplicates by their scene, or by both their words and their pictures' words", () => {
  const a = comparedTask("the pool", pear);
  assert.equal(
    near(a, comparedTask("the pool", { ...pear, id: "again" }), 0.7),
    "draws the same scene",
  );
  assert.equal(near(a, comparedTask("the pool", other), 0.7), undefined);
  const sameWords = comparedTask("the pool", { ...other, statement: pear.statement });
  assert.equal(near(a, sameWords, 0.7), undefined, "alike words, but not alike pictures");
  assert.match(
    near(a, sameWords, 0.1)!,
    /^reads alike, 1\.00 in its statement and 0\.\d\d in its pictures$/,
  );
  const told = comparedTask("the pool", {
    ...pear,
    show_picture: false,
    scene: undefined as never,
  });
  const { scene: _scene, ...words } = told;
  assert.match(near(told, { ...words, id: "b" }, 0.7)!, /^reads alike, 1\.00$/);
  assert.equal(near(told, comparedTask("x", { ...other, show_picture: false }), 0.7), undefined);
});

test("a pair of the pool is found in each of its tasks that is not good, and in both when both are", () => {
  const twin = { ...pear, id: "twin" };
  const pool = (good: [boolean, boolean]) =>
    [pear, twin].map((task, i) => ({
      compared: comparedTask("the pool", task),
      good: good[i]!,
      threshold: 0.7,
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

test("a task of the pool is compared with the others, but for itself among the reference tasks", () => {
  const a = [{ compared: comparedTask("the pool", pear), good: false, threshold: 0.7 }];
  const reference = comparedTask("reference", pear);
  assert.equal(duplicates(a, [reference]).size, 0);
  const elsewhere = { ...reference, from: "olympiad-math", id: "x" };
  assert.deepEqual(duplicates(a, [elsewhere]).get("pear-apple"), [
    "draws the same scene as x of olympiad-math",
  ]);
});

test("the reference tasks are each topic's file of them", (t) => {
  const source = temporary(t);
  assert.deepEqual(referenceTasks(source), []);
  mkdirSync(join(source, "topics"));
  writeFileSync(
    join(source, "topics", "balance.reference.json"),
    JSON.stringify([pear, { id: 1 }]),
  );
  writeFileSync(join(source, "topics", "coins.reference.json"), "{");
  writeFileSync(join(source, "topics", "dice.reference.json"), "{}");
  assert.deepEqual(
    referenceTasks(source).map((c) => [c.from, c.id]),
    [["reference", "pear-apple"]],
  );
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
      { id: "g1", grade_level: MATHTRAIL_GRADES, question: "Six trees grow in a row." },
      { id: "g2", grade_level: "3-4", question: "Older." },
      { id: "g3", grade_level: MATHTRAIL_GRADES },
    ]),
  );
  writeFileSync(join(folder, "other.json"), "{}");
  assert.deepEqual(
    mathtrailTasks(folder)!.map((c) => [c.from, c.id]),
    [["MathTrail", "g1"]],
  );
});
