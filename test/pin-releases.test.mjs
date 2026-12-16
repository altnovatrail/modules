// The tests of pin-module-kit, pin-canvas and pin-sim, which spec's xrepo ship runs by
// .github/pins.json on a release of module-kit, canvas or sim: made-up repositories, releases and
// installed files, no network. The download and the signature are spec's, with tests of their own.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { ROOT, repository, run, temporaryFolder } from "./helpers.mjs";

const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8" });
const sha256 = (text) => createHash("sha256").update(text).digest("hex");
const read = (file) => readFileSync(file, "utf8");
const arg = (repo, name) => new RegExp(`^ARG ${name}=(.*)$`, "m").exec(read(join(repo, ".devcontainer", "Dockerfile")))[1];

// A made-up repository with this one's justfile, Dockerfile and ci.yml, committed.
function committed(t) {
  const repo = repository(t);
  mkdirSync(join(repo, ".github", "workflows"), { recursive: true });
  cpSync(join(ROOT, ".github", "workflows", "ci.yml"), join(repo, ".github", "workflows", "ci.yml"));
  git(repo, "init", "--quiet");
  git(repo, "add", "--", ".");
  git(repo, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "--quiet", "-m", "pinned");
  return repo;
}

const changed = (repo) => git(repo, "status", "--porcelain", "--untracked-files=all").split("\n").filter(Boolean).map((l) => l.slice(3));

// The folder of a release's files, as ship hands it over: each file with its text, and SHA256SUMS
// listing them, or the lines given.
function release(t, files, sums = null) {
  const folder = temporaryFolder(t);
  for (const [name, text] of Object.entries(files)) writeFileSync(join(folder, name), text, { mode: 0o755 });
  const lines = sums ?? Object.entries(files).map(([name, text]) => `${sha256(text)}  ${name}`);
  writeFileSync(join(folder, "SHA256SUMS"), `${lines.join("\n")}\n`);
  writeFileSync(join(folder, "SHA256SUMS.sigstore.json"), "{}\n");
  return folder;
}

// A module-kit that says the tag given, as the binary of a release does.
const binary = (tag) => `#!/bin/sh\necho "module-kit ${tag}"\necho "Unicode 17.0.0"\n`;

// The module-kit the stage installed, first on the PATH, in a folder the user may write.
function installed(t, tag) {
  const bin = join(temporaryFolder(t), "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "module-kit"), binary(tag));
  chmodSync(join(bin, "module-kit"), 0o755);
  return { bin, env: { PATH: `${bin}:${process.env.PATH}` } };
}

const kit = (tag, amd64 = binary(tag), arm64 = binary(tag)) => ({ [`module-kit_${tag}_linux_amd64`]: amd64, [`module-kit_${tag}_linux_arm64`]: arm64 });

test("pin-module-kit writes the tag and both sums into the Dockerfile and lays the binary over the installed one", (t) => {
  const repo = committed(t);
  const { bin, env } = installed(t, arg(repo, "MODULE_KIT_VERSION"));
  const files = kit("v9.8.7", binary("v9.8.7"), `${binary("v9.8.7")}# arm64\n`);
  const folder = release(t, files);
  const result = run(repo, "pin-module-kit", ["v9.8.7", folder], env);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(arg(repo, "MODULE_KIT_VERSION"), "v9.8.7");
  assert.equal(arg(repo, "MODULE_KIT_SHA256_AMD64"), sha256(files["module-kit_v9.8.7_linux_amd64"]));
  assert.equal(arg(repo, "MODULE_KIT_SHA256_ARM64"), sha256(files["module-kit_v9.8.7_linux_arm64"]));
  assert.match(read(join(bin, "module-kit")), /module-kit v9\.8\.7/);
  assert.deepEqual(changed(repo), [".devcontainer/Dockerfile"]);
  // The same tag again writes the same.
  const dockerfile = read(join(repo, ".devcontainer", "Dockerfile"));
  assert.equal(run(repo, "pin-module-kit", ["v9.8.7", folder], env).status, 0);
  assert.equal(read(join(repo, ".devcontainer", "Dockerfile")), dockerfile);
});

test("pin-module-kit refuses, before it writes anything, a binary not as listed, one missing, one of another tag and a tag out of form", (t) => {
  const listedOther = kit("v9.8.7");
  const cases = [
    ["v9.8.7", release(t, kit("v9.8.7"), Object.keys(listedOther).map((n) => `${sha256("other")}  ${n}`)), /is [0-9a-f]{64}, and SHA256SUMS lists/],
    ["v9.8.7", release(t, { "module-kit_v9.8.7_linux_amd64": binary("v9.8.7") }), /lists module-kit_v9\.8\.7_linux_arm64 not once/],
    ["v9.8.7", release(t, kit("v9.8.7", binary("v9.8.6"), binary("v9.8.6"))), /says "module-kit v9\.8\.6", not module-kit v9\.8\.7/],
    ["9.8.7", release(t, kit("9.8.7")), /is no tag vX\.Y\.Z/],
  ];
  for (const [tag, folder, message] of cases) {
    const repo = committed(t);
    const before = arg(repo, "MODULE_KIT_VERSION");
    const { bin, env } = installed(t, before);
    const result = run(repo, "pin-module-kit", [tag, folder], env);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, message);
    assert.deepEqual(changed(repo), []);
    assert.equal(read(join(bin, "module-kit")), binary(before));
  }
});

test("pin-canvas writes the tag and the sum into the Dockerfile and lays the generator beside the installed ones", (t) => {
  const repo = committed(t);
  const lib = temporaryFolder(t);
  const files = { "synthetic-module_v9.8.7.mjs": "export {};\n", "synthetic-samples_v9.8.7.tsv": "rows\n" };
  const result = run(repo, "pin-canvas", ["v9.8.7", release(t, files)], { CANVAS_LIB: lib });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(arg(repo, "CANVAS_VERSION"), "v9.8.7");
  assert.equal(arg(repo, "CANVAS_SYNTHETIC_SHA256"), sha256("export {};\n"));
  assert.equal(read(join(lib, "synthetic-module_v9.8.7.mjs")), "export {};\n");
  assert.deepEqual(changed(repo), [".devcontainer/Dockerfile"]);
});

test("pin-canvas refuses, before it writes anything, a generator not as listed or not listed", (t) => {
  for (const [sums, message] of [
    [[`${sha256("other")}  synthetic-module_v9.8.7.mjs`], /is [0-9a-f]{64}, and SHA256SUMS lists/],
    [[`${sha256("x")}  synthetic-samples_v9.8.7.tsv`], /lists synthetic-module_v9\.8\.7\.mjs not once/],
  ]) {
    const repo = committed(t);
    const lib = temporaryFolder(t);
    const result = run(repo, "pin-canvas", ["v9.8.7", release(t, { "synthetic-module_v9.8.7.mjs": "export {};\n" }, sums)], { CANVAS_LIB: lib });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, message);
    assert.deepEqual(changed(repo), []);
    assert.equal(execFileSync("ls", [lib], { encoding: "utf8" }), "");
  }
});

// A made-up sim: a commit with an annotated tag and one with a tag of its own.
function sim(t) {
  const remote = temporaryFolder(t);
  git(remote, "init", "--quiet");
  const commit = (message) => {
    git(remote, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "--quiet", "--allow-empty", "-m", message);
    return git(remote, "rev-parse", "HEAD").trim();
  };
  const annotated = commit("one");
  git(remote, "-c", "user.name=t", "-c", "user.email=t@example.com", "tag", "-a", "v9.8.7", "-m", "v9.8.7");
  const light = commit("two");
  git(remote, "tag", "v9.8.8");
  return { remote, annotated, light };
}

const simPin = (repo) => {
  const ci = read(join(repo, ".github", "workflows", "ci.yml"));
  return [/^\s*SIM_TAG: (.*)$/m.exec(ci)[1], /^\s*SIM_COMMIT: (.*)$/m.exec(ci)[1]];
};

test("pin-sim writes SIM_TAG and the commit its tag is on into ci.yml, annotated or not", (t) => {
  const { remote, annotated, light } = sim(t);
  for (const [tag, commit] of [["v9.8.7", annotated], ["v9.8.8", light]]) {
    const repo = committed(t);
    const result = run(repo, "pin-sim", [tag, temporaryFolder(t)], { SIM_REMOTE: remote });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(simPin(repo), [tag, commit]);
    assert.deepEqual(changed(repo), [".github/workflows/ci.yml"]);
    assert.equal(git(repo, "diff", "--numstat").trim().split(/\s+/).slice(0, 2).join(" "), "2 2");
  }
});

test("pin-sim refuses a tag sim does not have, and one out of form, before it writes anything", (t) => {
  const { remote } = sim(t);
  for (const [tag, message] of [["v9.9.9", /sim has no tag v9\.9\.9/], ["main", /is no tag vX\.Y\.Z/]]) {
    const repo = committed(t);
    const before = simPin(repo);
    const result = run(repo, "pin-sim", [tag, temporaryFolder(t)], { SIM_REMOTE: remote });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, message);
    assert.deepEqual(simPin(repo), before);
    assert.deepEqual(changed(repo), []);
  }
});

test(".github/pins.json names the recipes, files that each release has, and the paths they write", () => {
  const pins = JSON.parse(read(join(ROOT, ".github", "pins.json")));
  assert.deepEqual(Object.keys(pins).sort(), ["canvas", "module-kit", "sim", "widgets"]);
  assert.deepEqual(pins["module-kit"], { files: ["module-kit_*_linux_amd64", "module-kit_*_linux_arm64"], recipe: "pin-module-kit", paths: [".devcontainer/Dockerfile"] });
  assert.deepEqual(pins.canvas, { files: ["synthetic-module_*.mjs"], recipe: "pin-canvas", paths: [".devcontainer/Dockerfile"] });
  assert.deepEqual(pins.sim, { files: [], recipe: "pin-sim", paths: [".github/workflows/ci.yml"] });
});
