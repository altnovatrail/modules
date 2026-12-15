// The tests of pin-widgets, which spec's xrepo ship runs by .github/pins.json on the verified files
// of a release of widgets: made-up repositories and files, no network. The download and the
// signature are spec's, with tests of their own.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";

import { ROOT, repository, run, temporaryFolder } from "./helpers.mjs";

const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8" });

// A made-up repository whose package.json pins the version given, 0.4.0 by default, and which keeps
// the files of widgets 0.3.0, committed.
function pinned(t, version = "0.4.0") {
  const repo = repository(t);
  const files = {
    "package.json": JSON.stringify({ devDependencies: { "@altnovatrail/widgets": version } }),
    "widgets/SHA256SUMS": "sums v0.3.0\n",
    "widgets/withdrawn-bundles.json": "withdrawn v0.3.0\n",
    "modules/a/widgets/cards.html": "cards v0.3.0\n",
    "modules/a/widgets/cards.bundle.json": "bundle v0.3.0\n",
    "modules/b/widgets/cards.html": "cards v0.3.0\n",
  };
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(repo, name)), { recursive: true });
    writeFileSync(join(repo, name), text);
  }
  git(repo, "init", "--quiet");
  git(repo, "add", "--", ".");
  git(repo, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "--quiet", "-m", "pinned to widgets v0.3.0");
  return repo;
}

// The folder of a release's files, as ship hands it over.
function release(t, names) {
  const folder = temporaryFolder(t);
  for (const name of names) writeFileSync(join(folder, name), `${name} v0.4.0\n`);
  return folder;
}

const read = (repo, name) => readFileSync(join(repo, name), "utf8");

test("the files modules keeps and the release's SHA256SUMS are laid from the folder, and nothing else", (t) => {
  const repo = pinned(t);
  const folder = release(t, ["SHA256SUMS", "SHA256SUMS.sigstore.json", "withdrawn-bundles.json", "cards.html", "cards.bundle.json", "bars.html"]);
  const result = run(repo, "pin-widgets", ["v0.4.0", folder]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(read(repo, "widgets/SHA256SUMS"), "SHA256SUMS v0.4.0\n");
  assert.equal(read(repo, "widgets/withdrawn-bundles.json"), "withdrawn-bundles.json v0.4.0\n");
  assert.equal(read(repo, "modules/a/widgets/cards.html"), "cards.html v0.4.0\n");
  assert.equal(read(repo, "modules/a/widgets/cards.bundle.json"), "cards.bundle.json v0.4.0\n");
  assert.equal(read(repo, "modules/b/widgets/cards.html"), "cards.html v0.4.0\n");
  // bars.html, which no module keeps, and the signature stay out.
  assert.deepEqual(git(repo, "status", "--porcelain", "--untracked-files=all").split("\n").filter(Boolean).map((l) => l.slice(3)).sort(), [
    "modules/a/widgets/cards.bundle.json",
    "modules/a/widgets/cards.html",
    "modules/b/widgets/cards.html",
    "widgets/SHA256SUMS",
    "widgets/withdrawn-bundles.json",
  ]);
});

test("a release without a file modules keeps, or without its sums, is refused before anything is written", (t) => {
  for (const [names, lacks] of [
    [["SHA256SUMS", "withdrawn-bundles.json", "cards.html"], "cards.bundle.json"],
    [["withdrawn-bundles.json", "cards.html", "cards.bundle.json"], "SHA256SUMS"],
  ]) {
    const repo = pinned(t);
    const result = run(repo, "pin-widgets", ["v0.4.0", release(t, names)]);
    assert.equal(result.status, 1);
    assert.match(result.stderr, new RegExp(`pin-widgets: the files of widgets v0\\.4\\.0 hold no ${lacks.replaceAll(".", "\\.")}, which modules keeps`));
    assert.equal(git(repo, "status", "--porcelain").trim(), "");
    assert.equal(read(repo, "widgets/SHA256SUMS"), "sums v0.3.0\n");
  }
});

test("a tag package.json does not pin is refused", (t) => {
  const repo = pinned(t, "0.3.0");
  const result = run(repo, "pin-widgets", ["v0.4.0", release(t, ["SHA256SUMS", "withdrawn-bundles.json", "cards.html", "cards.bundle.json"])]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /pin-widgets: package\.json pins @altnovatrail\/widgets 0\.3\.0, not v0\.4\.0/);
  assert.equal(read(repo, "modules/a/widgets/cards.html"), "cards v0.3.0\n");
});

test(".github/pins.json names pin-widgets, a file of each kind modules keeps, and the paths it writes", () => {
  const pins = JSON.parse(readFileSync(join(ROOT, ".github", "pins.json"), "utf8"));
  assert.deepEqual(Object.keys(pins), ["widgets"]);
  assert.equal(pins.widgets.recipe, "pin-widgets");
  assert.deepEqual(pins.widgets.paths, ["widgets", "modules"]);
  const patterns = pins.widgets.files.map((f) => new RegExp(`^${f.replaceAll(".", "\\.").replaceAll("*", ".*")}$`));
  const kept = git(ROOT, "ls-files", "--", "widgets/withdrawn-bundles.json", ":(glob)modules/*/widgets/*").split("\n").filter(Boolean);
  for (const file of kept) {
    const name = file.split("/").at(-1);
    assert.ok(patterns.some((p) => p.test(name)), `${file}: no file of the pins matches ${name}`);
  }
});
