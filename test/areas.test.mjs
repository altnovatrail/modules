// The test of the format version and the areas of the skills. Every module and every course is
// written in the format version of spec/ at its tag, as all of them move to a new one together. A
// skill names its area only where it differs from the fallback area of its module's subject, which
// spec's format/areas.yaml gives, and the package gives the area of every skill, the fallback filled
// in. A stub of a grade names no area. It runs the real module-kit, so it runs in the job Modules.

import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { FORMAT, ROOT, mustRun, temporaryFolder } from "./helpers.mjs";

const MODULES = readdirSync(join(ROOT, "modules"));
const COURSES = readdirSync(join(ROOT, "courses"));

// The fallback area of each subject: the block subjects of areas.yaml, a line `  <subject>: <area>`
// each.
const SUBJECTS = readFileSync(join(ROOT, "spec", "format", "areas.yaml"), "utf8").split(/^subjects:\n/m)[1] ?? "";
const FALLBACK = Object.fromEntries(
  [...SUBJECTS.matchAll(/^ {2}([a-z_]+): ([a-z_]+)$/gm)].map(([, subject, area]) => [subject, area]),
);

const built = new Map();

// The server part of a module's package, as module-kit builds it, built once.
function serverPart(t, name) {
  if (!built.has(name)) {
    const out = join(temporaryFolder(t), "package");
    mustRun("module-kit", ["build", join(ROOT, "modules", name), out]);
    built.set(name, JSON.parse(readFileSync(join(out, "server.json"), "utf8")));
  }
  return built.get(name);
}

test("every module and every course is written in the format version of spec", (t) => {
  assert.ok(FALLBACK.mathematics && FALLBACK.writing, "areas.yaml gives no fallback of mathematics or writing");
  for (const name of MODULES) {
    assert.equal(serverPart(t, name).manifest.module_format_version, FORMAT, `modules/${name}`);
  }
  for (const file of COURSES) {
    const course = readFileSync(join(ROOT, "courses", file), "utf8");
    assert.equal(/^module_format_version: "(.*)"$/m.exec(course)?.[1], FORMAT, `courses/${file}`);
  }
});

for (const name of MODULES) {
  test(`${name} names an area only where it is not its subject's fallback, and its package gives every skill's`, (t) => {
    const { manifest, skill_graph: graph, skill_areas: areas } = serverPart(t, name);
    const fallback = FALLBACK[manifest.subject];
    assert.ok(fallback, `no fallback area of ${manifest.subject}`);
    assert.deepEqual(Object.keys(areas).sort(), Object.keys(graph.skills).sort(), "skill_areas does not name each skill once");
    for (const [id, skill] of Object.entries(graph.skills)) {
      assert.notEqual(skill.area, fallback, `${id} writes out the fallback area ${fallback}`);
      assert.equal(areas[id], skill.area ?? fallback, `the area of ${id}`);
    }
    if (/^olympiad-tasks-[2-6]$/.test(name)) {
      assert.deepEqual(Object.values(areas), [fallback], "a stub's one skill names an area");
    }
  });
}
