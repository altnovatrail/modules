import assert from "node:assert/strict";
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { delimiter, join } from "node:path";
import { test } from "node:test";
import { MARK } from "../convert.ts";
import { manifestOf, sourceTask, temporary } from "../testing.ts";
import { breaches, checkFormat, convertAll, moduleKitOnPath } from "./format.ts";

test("module-kit is found on the PATH, where it is executable", (t) => {
  const dir = temporary(t);
  assert.equal(moduleKitOnPath(`${dir}${delimiter}`), undefined);
  writeFileSync(join(dir, "module-kit"), "#!/bin/sh\n");
  assert.equal(moduleKitOnPath(dir), undefined, "not executable");
  chmodSync(join(dir, "module-kit"), 0o755);
  assert.equal(moduleKitOnPath(`/nowhere${delimiter}${dir}`), join(dir, "module-kit"));
  assert.equal(moduleKitOnPath(undefined), moduleKitOnPath(process.env.PATH ?? ""));
});

test("each breach is the task's whose file or picture it names, and the rest the module's", () => {
  const found = breaches(
    [
      "/m/tasks/a.yaml #/skills/primary/0: task.known-skills: no skill",
      "/m/media/pictures/a-solution.png: media.size: too large",
      "/m/media/pictures/stray.png: media.unused: not named",
      "/m/manifest.yaml",
      "/m: the format 0.5 refuses the module: 3 breaches",
      "/m: the module breaks no rule of the format 0.5",
      "/m: the module has no LICENSE",
      "somewhere else",
      "",
    ].join("\n"),
    "/m",
    new Map([["media/pictures/a-solution.png", "a"]]),
  );
  assert.deepEqual(Object.fromEntries(found.tasks), {
    a: ["#/skills/primary/0: task.known-skills: no skill", "media.size: too large"],
  });
  assert.deepEqual(found.module, [
    "media/pictures/stray.png media.unused: not named",
    "manifest.yaml breaks a rule",
    "the module has no LICENSE",
    "somewhere else",
  ]);
});

/** A stand-in for module-kit: it prints a breach of each task file in the module, and exits with status. */
function fakeModuleKit(dir: string, status: number): string {
  const bin = join(dir, "module-kit");
  writeFileSync(
    bin,
    `#!/bin/sh\nfor f in "$2"/tasks/*.yaml; do echo "$f #/id: task.rule: a breach"; done\n[ -f "$2/media/pictures/pear-apple.png" ] && echo "$2/media/pictures/pear-apple.png media.rule: a picture"\n[ -f "$2/tasks/hello-world.yaml" ] && echo "$2/tasks/hello-world.yaml kept"\n[ -f "$2/tasks/by-hand.yaml" ] && echo "$2: by-hand kept"\nexit ${status}\n`,
  );
  chmodSync(bin, 0o755);
  return bin;
}

test("the format is module-kit's check of the module with every task that converts in place of the converter's, and the tasks written by hand", (t) => {
  const module = join(temporary(t), "test-module");
  manifestOf(module);
  mkdirSync(join(module, "tasks"));
  writeFileSync(join(module, "tasks", "hello-world.yaml"), `${MARK}0\nid: hello-world\n`);
  writeFileSync(join(module, "tasks", "by-hand.yaml"), "id: by-hand\n");
  const place = (task = sourceTask()) => ({ task, file: "topics/balance.tasks.json" });
  const broken = sourceTask({
    id: "broken",
    options: [{ scene: { kind: "balance" } }, ...sourceTask().options.slice(1)],
  });
  const { converted, refused } = convertAll([place(), place(broken)], "test-module", "grade-1");
  assert.deepEqual([...refused.keys()], ["broken"]);
  const found = checkFormat(module, converted, fakeModuleKit(temporary(t), 1));
  assert.deepEqual(Object.fromEntries(found.tasks), {
    "by-hand": ["#/id: task.rule: a breach"],
    "pear-apple": ["#/id: task.rule: a breach", "media.rule: a picture"],
  });
  assert.deepEqual(found.module, ["by-hand kept"]);
  const failed = checkFormat(module, converted, fakeModuleKit(temporary(t), 2));
  assert.deepEqual(failed.module, ["by-hand kept"]);
  assert.equal(failed.failed, "module-kit could not check the module: exit 2");
  const missing = checkFormat(module, [], join(temporary(t), "none"));
  assert.match(missing.failed!, /module-kit could not check the module: spawnSync .* ENOENT/);
});

test("the format's check leaves the translations to their own gate, and the manifest names none", (t) => {
  const module = join(temporary(t), "test-module");
  manifestOf(module);
  const manifest = join(module, "manifest.yaml");
  writeFileSync(
    manifest,
    readFileSync(manifest, "utf8").replace(
      /^ {2}explanation: en$/m,
      "  explanation: en\n  translations: [ru]",
    ),
  );
  mkdirSync(join(module, "translations", "ru", "tasks"), { recursive: true });
  writeFileSync(join(module, "translations", "ru", "tasks", "pear-apple.yaml"), `${MARK}0\n`);
  const bin = join(temporary(t), "module-kit");
  writeFileSync(
    bin,
    `#!/bin/sh\n[ -d "$2/translations" ] && echo "$2/translations/ru/tasks/pear-apple.yaml copied"\ngrep -q "translations:" "$2/manifest.yaml" && echo "$2/manifest.yaml names a translation"\ngrep -q "version: \\"" "$2/manifest.yaml" || echo "$2/manifest.yaml lost its quotes"\nexit 0\n`,
  );
  chmodSync(bin, 0o755);
  const found = checkFormat(module, [], bin);
  assert.deepEqual(found.module, []);
  assert.deepEqual(Object.fromEntries(found.tasks), {});
});
