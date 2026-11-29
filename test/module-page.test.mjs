// The test of what the page of a module shows, for the three modules that have one: a tagline, a
// description and example tasks. The format checks that each example is a task of the module, no
// template and with no age categories of its own; this test holds what the format leaves to the
// author. A module of several bands names one example of each band, in the order of its bands, and
// a module of one band one or two. Every example of olympiad-math has a picture, since the page
// shows it on its sheet. Each grade of the course Olympiad tasks, a stub with no page of its own yet,
// has a tagline, which the grade's tile shows, none the same as another grade's. A tagline and a
// description hold no digit: the leak check searches them for the key of every task and only warns
// of a number. It runs the real module-kit, so it runs in the job Modules.

import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { readFileSync } from "node:fs";

import { ROOT, mustRun, temporaryFolder } from "./helpers.mjs";

const PAGES = ["olympiad-math", "english-essays", "check-board"];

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
    if (name === "olympiad-math") {
      const bare = examples.filter((id) => !tasks[id]?.statement?.some((part) => part.picture));
      assert.deepEqual(bare, [], "these examples have no picture");
    }
  });
}

test("each grade of the course Olympiad tasks has a tagline of its own, with no digit", (t) => {
  const taglines = [1, 2, 3, 4, 5, 6].map((grade) => serverPart(t, `olympiad-tasks-${grade}`).manifest.tagline);
  for (const [i, tagline] of taglines.entries()) {
    assert.ok(tagline, `no tagline of grade ${i + 1}`);
    assert.doesNotMatch(tagline, /\d/, `a digit in "${tagline}"`);
  }
  assert.equal(new Set(taglines).size, taglines.length, "two grades have the same tagline");
});
