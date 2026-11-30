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
  const elsewhere = { ...comparedTask("olympiad-math", pear), id: "x" };
  assert.deepEqual(duplicates(a, [elsewhere]).get("pear-apple"), [
    "draws the same scene as x of olympiad-math",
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
      { id: "g1", grade_level: MATHTRAIL_GRADES, question: "Six trees grow in a row." },
      { id: "g2", grade_level: "3-4", question: "Older." },
      { id: "g3", grade_level: MATHTRAIL_GRADES },
    ]),
  );
  writeFileSync(join(folder, "other.json"), "{}");
  writeFileSync(join(folder, "broken.json"), "{");
  assert.deepEqual(
    mathtrailTasks(folder)!.map((c) => [c.from, c.id]),
    [["MathTrail", "g1"]],
  );
});
