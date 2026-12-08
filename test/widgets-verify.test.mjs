// The tests of the copy of the sums that widgets-verify holds to the release's SHA256SUMS: made-up
// files, no network. The signature itself is not tried here: release-verify is spec's recipe, with
// tests of its own on files of real releases, and the job "Tasks" of ci.yml runs widgets-verify on
// the real release, on every pull request and push to main.

import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { ROOT, run, temporaryFolder } from "./helpers.mjs";

const SUMS = `${"a".repeat(64)}  cards.html\n${"b".repeat(64)}  withdrawn-bundles.json\n`;

// _widgets-sums of this repository's justfile, on a release's SHA256SUMS and a copy of it.
function sums(t, release, copy) {
  const folder = temporaryFolder(t);
  writeFileSync(join(folder, "release"), release);
  if (copy !== undefined) writeFileSync(join(folder, "copy"), copy);
  return run(ROOT, "_widgets-sums", [join(folder, "release"), join(folder, "copy")]);
}

test("a copy of the release's SHA256SUMS, byte for byte, passes", (t) => {
  const result = sums(t, SUMS, SUMS);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /is the release's SHA256SUMS/);
});

test("a copy that differs by a byte, or none, is refused", (t) => {
  for (const copy of [SUMS.replace("a", "c"), `${SUMS}\n`, undefined]) {
    const result = sums(t, SUMS, copy);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /is not the SHA256SUMS of the release/);
  }
});

test("the copy in widgets/ lists the archive of the package that package.json pins", async () => {
  const { readFileSync } = await import("node:fs");
  const pinned = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).devDependencies["@altnovatrail/widgets"];
  const copy = readFileSync(join(ROOT, "widgets", "SHA256SUMS"), "utf8");
  assert.match(copy, new RegExp(`^[0-9a-f]{64}  altnovatrail-widgets-${pinned.replaceAll(".", "\\.")}\\.tgz$`, "m"));
});
