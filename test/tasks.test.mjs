// The Node that runs tools/tasks is the one NODE_VERSION of the Dockerfile installs, and package.json
// names it exactly, with the types of the same major version: the Dockerfile moves by hand and
// Dependabot moves the packages, so nothing else would see the two drift apart.

import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { repository, ROOT, run } from "./helpers.mjs";

const NODE = /^ARG NODE_VERSION=(.*)$/m.exec(readFileSync(join(ROOT, ".devcontainer", "Dockerfile"), "utf8"))[1];
const PACKAGE = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

test("package.json's engines name the Node of the Dockerfile", () => {
  assert.equal(PACKAGE.engines.node, NODE);
});

test("the types of Node are of the Dockerfile's major version", () => {
  const types = PACKAGE.devDependencies["@types/node"];
  assert.equal(types.split(".")[0], NODE.split(".")[0]);
});

test("every package is pinned to an exact version", () => {
  for (const [name, version] of Object.entries({ ...PACKAGE.dependencies, ...PACKAGE.devDependencies })) {
    assert.match(version, /^\d+\.\d+\.\d+$/, name);
  }
});

// The recipe refuses what it cannot do before it installs a package: the converter, the gates, the
// review page, the stamp, the learner's view, the record, the pictures of techniques and the gate of
// translations themselves are tested by tools/tasks/convert.test.ts, tools/tasks/gates/*.test.ts,
// tools/tasks/page/*.test.ts, tools/tasks/stamp.test.ts, tools/tasks/learner.test.ts,
// tools/tasks/record.test.ts, tools/tasks/techniques.test.ts and tools/tasks/translate.test.ts.
test("just tasks builds, runs the gates, serves the review, stamps, writes the learner's view, records, draws techniques and translates only, and only of a module with a source", (t) => {
  const repo = repository(t);
  const other = run(repo, "tasks", ["draw", "olympiad-tasks-1"]);
  assert.equal(other.status, 2);
  assert.match(other.stderr, /tasks: the command is build, gates, review, stamp, learner, record, attempts, spent, techniques or translate, not "draw"/);
  mkdirSync(join(repo, "modules", "olympiad-tasks-1"), { recursive: true });
  const unsourced = run(repo, "tasks", ["build", "olympiad-tasks-1"]);
  assert.equal(unsourced.status, 2);
  assert.match(unsourced.stderr, /tasks: olympiad-tasks-1 needs a source sources\/olympiad-tasks-1\/ and a module/);
  const ungated = run(repo, "tasks", ["gates", "olympiad-tasks-1"]);
  assert.equal(ungated.status, 2);
  assert.match(ungated.stderr, /tasks: olympiad-tasks-1 needs a source/);
  const unreviewed = run(repo, "tasks", ["review", "olympiad-tasks-1"]);
  assert.equal(unreviewed.status, 2);
  assert.match(unreviewed.stderr, /tasks: olympiad-tasks-1 needs a source/);
  mkdirSync(join(repo, "sources", "olympiad-tasks-1"), { recursive: true });
  const unnamed = run(repo, "tasks", ["stamp", "olympiad-tasks-1"]);
  assert.equal(unnamed.status, 2);
  assert.match(unnamed.stderr, /tasks: stamp olympiad-tasks-1 needs a file of tasks of sources\/olympiad-tasks-1\/topics\//);
  const unrecorded = run(repo, "tasks", ["record", "olympiad-tasks-1"]);
  assert.equal(unrecorded.status, 2);
  assert.match(unrecorded.stderr, /tasks: record olympiad-tasks-1 needs a file of the results of an AI gate/);
  for (const args of [[], ["--topic", "gears"]]) {
    const unlanguaged = run(repo, "tasks", ["translate", "olympiad-tasks-1", ...args]);
    assert.equal(unlanguaged.status, 2);
    assert.match(unlanguaged.stderr, /tasks: translate olympiad-tasks-1 needs a language, as ru, before its options/);
  }
});

test("just tasks-sources has nothing to check without sources", (t) => {
  const repo = repository(t);
  const none = run(repo, "tasks-sources", []);
  assert.equal(none.status, 0, none.stderr);
  assert.match(none.stdout, /sources\/: no sources yet/);
});

test("just tasks-sources passes over a course's rules, a folder of sources/ with no module", (t) => {
  const repo = repository(t);
  mkdirSync(join(repo, "sources", "olympiad-tasks"), { recursive: true });
  const course = run(repo, "tasks-sources", []);
  assert.equal(course.status, 0, course.stderr);
  assert.match(course.stdout, /sources\/olympiad-tasks\/: no module modules\/olympiad-tasks\/, so no tasks to check/);
});
