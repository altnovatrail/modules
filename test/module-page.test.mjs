// The test of what the page of a module shows, for the module that has one, the check board: a
// tagline, a description and example tasks. The format checks that each example is a task of the module, no
// template and with no age categories of its own; this test holds what the format leaves to the
// author. A module of several bands names one example of each band, in the order of its bands, and
// a module of one band one or two; a written grade of the course Olympiad Maths names six of its
// own, outside this test. Each grade, written or still a stub, has a tagline, which the grade's
// tile shows, none the same as another grade's, and an icon whose glyph and colour are its own,
// neither the course's nor another grade's. A tagline and a description hold no digit: the leak
// check searches them for the key of every task and only warns of a number. It runs the real
// module-kit, so it runs in the job Modules.

import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { readFileSync } from "node:fs";

import { ROOT, mustRun, temporaryFolder } from "./helpers.mjs";

const PAGES = ["check-board"];

// The server part of a module's package, as module-kit builds it.
function serverPart(t, name) {
  const out = join(temporaryFolder(t), "package");
  mustRun("module-kit", ["build", join(ROOT, "modules", name), out]);
  return JSON.parse(readFileSync(join(out, "server.json"), "utf8"));
}

for (const name of PAGES) {
  test(`${name} has a tagline, a description and an example of each band`, (t) => {
    const { manifest, tasks } = serverPart(t, name);
    assert.ok(manifest.tagline, "no tagline");
    assert.ok(manifest.description?.length > 0, "no description");
    for (const text of [manifest.tagline, ...manifest.description]) {
      assert.doesNotMatch(text, /\d/, `a digit in "${text}"`);
    }
    const examples = manifest.examples ?? [];
    const bands = examples.map((id) => tasks[id]?.band);
    if (manifest.bands.length > 1) {
      assert.deepEqual(bands, manifest.bands.map((band) => band.id), "not one example of each band, in their order");
    } else {
      assert.ok(examples.length >= 1 && examples.length <= 2, `${examples.length} examples of one band`);
    }
  });
}

test("each grade of the course Olympiad Maths has a tagline of its own, with no digit", (t) => {
  const taglines = [1, 2, 3, 4, 5, 6].map((grade) => serverPart(t, `olympiad-tasks-${grade}`).manifest.tagline);
  for (const [i, tagline] of taglines.entries()) {
    assert.ok(tagline, `no tagline of grade ${i + 1}`);
    assert.doesNotMatch(tagline, /\d/, `a digit in "${tagline}"`);
  }
  assert.equal(new Set(taglines).size, taglines.length, "two grades have the same tagline");
});

// The icon of a course file, its glyph and colour, from the indented lines under `icon:` alone:
// the tests of the recipes run with Node and no npm package, so with no reader of YAML.
function iconOf(text) {
  const lines = text.split("\n");
  const start = lines.indexOf("icon:");
  if (start < 0) return undefined;
  const icon = {};
  for (const line of lines.slice(start + 1)) {
    const field = /^ {2}([a-z]+): *(\S+)$/.exec(line);
    if (!field) break;
    icon[field[1]] = field[2];
  }
  return icon;
}

test("each grade of the course Olympiad Maths has an icon of its own, apart from the course's", (t) => {
  const course = iconOf(readFileSync(join(ROOT, "courses", "olympiad-tasks.yaml"), "utf8"));
  assert.ok(course, "the course has no icon");
  const icons = [1, 2, 3, 4, 5, 6].map((grade) => serverPart(t, `olympiad-tasks-${grade}`).manifest.icon);
  for (const [i, icon] of icons.entries()) {
    assert.ok(icon, `no icon of grade ${i + 1}`);
  }
  for (const part of ["glyph", "colour"]) {
    const codes = [course, ...icons].map((icon) => icon[part]);
    assert.equal(new Set(codes).size, codes.length, `two of the course and its grades have the same ${part}`);
  }
});
