// The Node that runs tools/tasks is the one NODE_VERSION of the Dockerfile installs, and package.json
// names it exactly, with the types of the same major version: the Dockerfile moves by hand and
// Dependabot moves the packages, so nothing else would see the two drift apart.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { ROOT } from "./helpers.mjs";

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
