// The test of the answer options of olympiad-math and of every module the writer of tasks writes
// from its source, sources/<module>/: api shows a task's options behind a button — a choice's own
// options, and for any other check its key and its first four trap values, as the module writes
// them, with nothing added. So every task shows five: a choice has five options, and any other
// check four trap values, none equal to its key or to another, in every instance of a template. A
// module whose author has found none of its tasks good yet has no tasks, and the package then no
// member tasks, which holds the test to nothing. It runs the real module-kit, so it runs in the
// job Modules.

import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";

import { ROOT, mustRun, temporaryFolder } from "./helpers.mjs";

const MODULES = [
  "olympiad-math",
  ...readdirSync(join(ROOT, "sources"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(ROOT, "modules", entry.name)))
    .map((entry) => entry.name)
    .sort(),
];

// The options api shows: five, a choice's own or the key and its first four trap values.
const SHOWN = 5;

// A text of a template with the numbers of an instance in place of its placeholders.
function fillIn(text, instance) {
  return text.replace(/\{([a-z][a-z0-9_]*)\}/g, (found, name) => (name in instance ? String(instance[name]) : found));
}

// A value as its check compares it: a number by its number, a fraction by its value, a time or a
// word as it is written.
function valueOf(kind, text) {
  if (kind !== "number" && kind !== "fraction") return text;
  const [top, bottom] = text.split("/");
  return bottom === undefined ? Number(top) : Number(top) / Number(bottom);
}

for (const module of MODULES) {
  test(`every task of ${module} shows five distinct answer options`, (t) => {
    const out = join(temporaryFolder(t), "package");
    mustRun("module-kit", ["build", join(ROOT, "modules", module), out]);
    const server = JSON.parse(readFileSync(join(out, "server.json"), "utf8"));
    const short = [];
    for (const [id, task] of Object.entries(server.tasks ?? {})) {
      const slots = task.items.flatMap((item) => item.answer_slots);
      if (slots.length !== 1) continue;
      const { binding, check, options } = slots[0];
      const own = binding === "choice" || (check.kind === "choice" && check.options?.length > 0);
      for (const instance of server.instances?.[id] ?? [{}]) {
        const written = own ? (options ?? check.options) : [check.key, ...(check.trap_values ?? []).map((trap) => trap.value)];
        const values = written.map((each) => fillIn(String(each), instance));
        const distinct = new Set(values.slice(0, SHOWN).map((each) => valueOf(check.kind, each)));
        if (values.length < SHOWN || distinct.size < SHOWN) short.push(`${id} ${JSON.stringify(instance)}: ${values.join(", ")}`);
      }
    }
    assert.deepEqual(short, [], "these tasks show fewer than five distinct options");
  });
}
