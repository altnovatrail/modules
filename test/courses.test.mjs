// The tests of the course files in _modules-check: the tree of courses/, each file checked by
// module-kit check-course, its ID held to novatrail/<name>, and each course tried in a module index
// of the modules of modules/ — the real module-kit on the PATH, and a stand-in where the test holds
// the calls to the call form of module-kit's own documents —; against a published index, the courses
// tried in an index built on it. How a release puts a course in its index — release-files.test.mjs.

import assert from "node:assert/strict";
import { mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { EXAMPLES, addCourse, addModule, check, published, repository, run, stubModuleKit, temporaryFolder } from "./helpers.mjs";

// A repository with two modules of the format's examples, novatrail/smallest and
// novatrail/with-tasks, and the course files that make gives it.
function withModules(t, make = () => {}) {
  const repo = repository(t);
  const modules = [addModule(repo, join(EXAMPLES, "smallest"), "smallest"), addModule(repo, join(EXAMPLES, "with-tasks"), "with-tasks")];
  make(repo);
  return { repo, modules };
}

const BOTH = ["novatrail/smallest", "novatrail/with-tasks"];

test("a course of the modules of modules/ passes check-course and stands in a module index of them", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "line", BOTH));
  const result = check(t, repo);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^courses\/line\.yaml: the course breaks no rule of the format /m);
  assert.match(result.stdout, /^courses\/line\.yaml: novatrail\/line stands in a module index of the modules of modules\/$/m);
});

test("a course whose ID is not novatrail/<name> is refused", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "line", BOTH, { id: "novatrail/other" }));
  const result = check(t, repo);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /^courses\/line\.yaml: the course's ID is novatrail\/other, and the course in courses\/line\.yaml is novatrail\/line$/m);
});

test("a course that names a module not in modules/ is refused by module-index.course-modules before any release", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "line", ["novatrail/smallest", "novatrail/missing"]));
  const result = check(t, repo);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /module-index\.course-modules/);
  assert.match(result.stderr, /^courses\/line\.yaml: the course does not stand in a module index of the modules of modules\/$/m);
});

test("a course with the ID of a module of modules/ is refused by module-index.course-id", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "smallest", BOTH));
  const result = check(t, repo);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /module-index\.course-id/);
});

test("a course file that check-course refuses is refused by the rule it breaks, and no course is tried in an index", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "line", [...BOTH].reverse().concat("novatrail/smallest")));
  const result = check(t, repo);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /course\.grades/);
  assert.match(result.stderr, /^courses\/: no course is tried in a module index, since a module or a course file is refused$/m);
});

test("courses/ holds course files <name>.yaml alone: another file, a name with a dot or a link is refused", (t) => {
  for (const [what, make] of [
    ["README.md", (repo) => writeFileSync(join(repo, "courses", "README.md"), "a file\n")],
    [".hidden.yaml", (repo) => writeFileSync(join(repo, "courses", ".hidden.yaml"), "a file\n")],
    ["link.yaml", (repo) => symlinkSync(join(repo, "courses", "line.yaml"), join(repo, "courses", "link.yaml"))],
    ["folder.yaml", (repo) => mkdirSync(join(repo, "courses", "folder.yaml"))],
  ]) {
    const { repo } = withModules(t, (repo) => addCourse(repo, "line", BOTH));
    make(repo);
    const result = check(t, repo);
    assert.equal(result.status, 1, what);
    assert.match(result.stderr, new RegExp(`^courses/${what.replaceAll(".", "\\.")}: courses/ holds the course files alone`, "m"), what);
  }
});

test("courses/ with no module in modules/ is refused, by modules-check too: a course names modules", (t) => {
  const none = repository(t);
  addCourse(none, "line", BOTH);
  const empty = repository(t);
  mkdirSync(join(empty, "modules"));
  addCourse(empty, "line", BOTH);
  for (const repo of [none, empty]) {
    for (const result of [check(t, repo), run(repo, "modules-check")]) {
      assert.equal(result.status, 1, result.stdout + result.stderr);
      assert.match(result.stderr, /^courses\/: a course names modules of modules\/, which holds none$/m);
    }
  }
});

test("courses that is a file or a link, and not a folder, is refused", (t) => {
  const file = withModules(t).repo;
  writeFileSync(join(file, "courses"), "a file\n");
  const elsewhere = temporaryFolder(t);
  const link = withModules(t).repo;
  symlinkSync(elsewhere, join(link, "courses"));
  for (const repo of [file, link]) {
    const result = check(t, repo);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /^courses: not a folder; it holds the course files$/m);
  }
});

test("check-course is called on each course file in the form module-kit documents, and its refusal is the recipe's", (t) => {
  const { repo } = withModules(t, (repo) => addCourse(repo, "line", BOTH));
  const stub = stubModuleKit(t);
  const result = check(t, repo, { ...stub.env, STUB_CHECK_STATUS: JSON.stringify({ "line.yaml": 1 }) });
  assert.equal(result.status, 1, result.stdout + result.stderr);
  const calls = stub.calls().map((call) => call.args);
  assert.deepEqual(calls.filter((args) => args[0] === "check-course"), [["check-course", "courses/line.yaml"]]);
  assert.equal(calls.filter((args) => args[0] === "index").length, 0, "a refused course file is tried in no index");
});

// A release of the two modules and of the course novatrail/line at 1.0.0, made here, and the
// repository with the same modules and the course file that make writes.
function againstPublished(t, make) {
  const { repo, modules } = withModules(t, (repo) => addCourse(repo, "line", BOTH));
  const release = published(t, modules, "v0.1.0", join(repo, "courses"));
  const index = JSON.parse(readFileSync(join(release, "module-index.json"), "utf8"));
  assert.deepEqual(Object.keys(index.courses["novatrail/line"]), ["1.0.0"]);
  make(repo);
  return check(t, repo, {}, release);
}

test("against a published index, the same course at the same version passes, and so does a new version above it", (t) => {
  for (const make of [() => {}, (repo) => addCourse(repo, "line", BOTH, { version: "1.1.0", title: "Another title" })]) {
    const result = againstPublished(t, make);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /^courses\/: the courses stand in a module index built on the published one$/m);
  }
});

test("against a published index, a course changed at its published version is refused by module-index.one-course", (t) => {
  const result = againstPublished(t, (repo) => addCourse(repo, "line", BOTH, { title: "Another title" }));
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /module-index\.one-course/);
  assert.match(result.stderr, /^courses\/: the courses do not stand in a module index built on the published one$/m);
});

test("against a published index, a course version below its published one is refused by module-index.course-version-above", (t) => {
  const result = againstPublished(t, (repo) => addCourse(repo, "line", BOTH, { version: "0.9.0" }));
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /module-index\.course-version-above/);
});
