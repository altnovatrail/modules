// The tests of withdrawn tasks: the recipe withdraw-task, which adds one to withdrawn-tasks.yaml
// against published versions made here by the real module-kit, what it refuses, and what
// _modules-check makes of the file and of a new version that holds a withdrawn task. The module is
// the format's example with-tasks, published twice: 0.1.0 with three tasks, 0.2.0 without
// dots-in-rows. How the release reads the file is release-files.test.mjs.

import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { EXAMPLES, ROOT, addCourse, addModule, check, mustRun, published, repository, run, stubNetwork, temporaryFolder, withSpec } from "./helpers.mjs";

const FILE = "withdrawn-tasks.yaml";
const HEADER = `# The tasks withdrawn from published versions, for the index of the next release and every later
# one: module, version, task and reason, as \`just withdraw-task\` writes them. It only grows.
`;

function edit(file, from, to) {
  const text = readFileSync(file, "utf8");
  assert.match(text, from);
  writeFileSync(file, text.replace(from, to));
}

function setVersion(module, version) {
  edit(join(module, "manifest.yaml"), /^version: .*$/m, `version: "${version}"`);
}

// A repository whose modules/with-tasks is 0.2.0, without dots-in-rows, and the release of it and of
// 0.1.0, which held the task; with withdrawn, the text of the list the release after it took.
function released(t, withdrawn = null) {
  const repo = withSpec(repository(t));
  const module = addModule(repo, join(EXAMPLES, "with-tasks"), "with-tasks");
  const before = join(temporaryFolder(t), "with-tasks");
  cpSync(module, before, { recursive: true });
  rmSync(join(module, "tasks", "dots-in-rows.yaml"));
  setVersion(module, "0.2.0");
  return { repo, module, release: published(t, [before, module], "v0.1.0", null, withdrawn) };
}

function withdraw(repo, release, ...args) {
  return run(repo, "_withdraw-task", [release, "with-tasks", ...args]);
}

function list(repo) {
  return readFileSync(join(repo, FILE), "utf8");
}

test("withdraw-task writes every published version that holds the task, and modules-check takes the file", (t) => {
  const { repo, release } = released(t);
  const both = withdraw(repo, release, "tables-page", "wrong_key");
  assert.equal(both.status, 0, both.stderr);
  assert.match(both.stdout, /^withdraw-task: novatrail\/with-tasks 0\.1\.0: the task tables-page is withdrawn for wrong_key, in withdrawn-tasks\.yaml$/m);
  assert.match(both.stdout, /stops counting as evidence/);
  assert.equal(list(repo), `${HEADER}novatrail/with-tasks:\n  "0.1.0":\n    tables-page: wrong_key\n  "0.2.0":\n    tables-page: wrong_key\n`);
  // The task left the module in 0.2.0, and is withdrawn from the older version alone.
  const older = withdraw(repo, release, "dots-in-rows", "answer_leak");
  assert.equal(older.status, 0, older.stderr);
  assert.doesNotMatch(older.stdout, /evidence/);
  assert.equal(
    list(repo),
    `${HEADER}novatrail/with-tasks:\n  "0.1.0":\n    dots-in-rows: answer_leak\n    tables-page: wrong_key\n  "0.2.0":\n    tables-page: wrong_key\n`,
  );
  const result = check(t, repo, {}, release);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^withdrawn-tasks\.yaml: the withdrawn tasks stand in a module index built on the published one$/m);
});

test("withdraw-task writes the versions named alone, once each, in the order of versions", (t) => {
  const { repo, release } = released(t);
  const result = withdraw(repo, release, "tables-page", "wrong_key", "0.2.0", "0.2.0");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(list(repo), `${HEADER}novatrail/with-tasks:\n  "0.2.0":\n    tables-page: wrong_key\n`);
});

test("a version without the task, one not published and a task no version holds are refused, and nothing is written", (t) => {
  const { repo, release } = released(t);
  for (const [args, said] of [
    [["dots-in-rows", "wrong_key", "0.1.0", "0.2.0"], /novatrail\/with-tasks 0\.2\.0 holds no task dots-in-rows/],
    [["tables-page", "wrong_key", "0.3.0"], /novatrail\/with-tasks 0\.3\.0 is not published: a version still to come drops the task instead/],
    [["no-such-task", "wrong_key"], /no published version of novatrail\/with-tasks holds a task no-such-task/],
  ]) {
    const result = withdraw(repo, release, ...args);
    assert.equal(result.status, 1, args.join(" "));
    assert.match(result.stderr, said);
    assert.equal(existsSync(join(repo, FILE)), false);
  }
});

test("a repeat changes nothing, and a withdrawal keeps its reason: the file's and the published index's", (t) => {
  const recorded = 'novatrail/with-tasks:\n  "0.1.0":\n    count-the-dots: unsuitable_content\n';
  const { repo, release } = released(t, recorded);
  assert.equal(withdraw(repo, release, "tables-page", "wrong_key").status, 0);
  const before = list(repo);
  const again = withdraw(repo, release, "tables-page", "wrong_key");
  assert.equal(again.status, 0, again.stderr);
  assert.match(again.stdout, /0\.2\.0: the task tables-page is in withdrawn-tasks\.yaml already, for wrong_key/);
  for (const [task, reason] of [["tables-page", "wrong_key"], ["count-the-dots", "unsuitable_content"]]) {
    const other = withdraw(repo, release, task, "answer_leak", "0.1.0");
    assert.equal(other.status, 1);
    assert.match(other.stderr, new RegExp(`the task ${task} is withdrawn already, for ${reason}, and a withdrawal keeps its reason`));
  }
  assert.equal(list(repo), before);
});

test("the file keeps its first comments and other modules' tasks, and one in another layout is left as it was", (t) => {
  const { repo, release } = released(t);
  writeFileSync(join(repo, FILE), '# Mine.\nnovatrail/a-module:\n  "10.0.0":\n    one: wrong_key\n  "9.0.0":\n    one: wrong_key\n');
  const result = withdraw(repo, release, "tables-page", "wrong_key", "0.1.0");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(
    list(repo),
    '# Mine.\nnovatrail/a-module:\n  "9.0.0":\n    one: wrong_key\n  "10.0.0":\n    one: wrong_key\nnovatrail/with-tasks:\n  "0.1.0":\n    tables-page: wrong_key\n',
  );
  const other = 'novatrail/with-tasks: { "0.1.0": { tables-page: wrong_key } }\n';
  writeFileSync(join(repo, FILE), other);
  const refused = withdraw(repo, release, "count-the-dots", "wrong_key");
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /line 1 is not in the layout withdraw-task writes/);
  assert.equal(list(repo), other);
});

test("a package that cannot be read gives 2, no release 1, and neither writes the file", (t) => {
  const { repo, release } = released(t);
  const first = temporaryFolder(t);
  writeFileSync(join(first, "first"), "");
  assert.equal(withdraw(repo, first, "tables-page", "wrong_key").status, 1);
  rmSync(join(release, "packages"), { recursive: true });
  const result = withdraw(repo, release, "tables-page", "wrong_key");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /is no package whose tasks can be read/);
  assert.equal(existsSync(join(repo, FILE)), false);
});

test("withdraw-task refuses a module, task, reason or version that is none before it asks the network", (t) => {
  const { repo } = released(t);
  const network = stubNetwork(t, { tags: null });
  for (const [args, said] of [
    [["no-module", "tables-page", "wrong_key"], /modules\/ holds no module no-module/],
    [["novatrail/with-tasks", "tables-page", "wrong_key"], /modules\/ holds no module novatrail\/with-tasks/],
    [["with-tasks", "Tables page", "wrong_key"], /Tables page is no ID of a task/],
    [["with-tasks", "tables-page", "dangerous_bundle"], /the reason is one of wrong_key, answer_leak, unsuitable_content, not dangerous_bundle/],
    [["with-tasks", "tables-page", "wrong_key", "v0.1.0"], /a version is X\.Y\.Z, as 8\.0\.0, not v0\.1\.0/],
  ]) {
    const result = run(repo, "withdraw-task", args, network.env);
    assert.equal(result.status, 2, args.join(" "));
    assert.match(result.stderr, said);
  }
  assert.deepEqual(network.calls(), []);
  const unread = run(repo, "withdraw-task", ["with-tasks", "tables-page", "wrong_key"], network.env);
  assert.equal(unread.status, 2);
  assert.match(unread.stderr, /the published versions of with-tasks cannot be read, so nothing is withdrawn/);
  rmSync(join(repo, "spec"));
  const lost = run(repo, "withdraw-task", ["with-tasks", "tables-page", "wrong_key"], network.env);
  assert.equal(lost.status, 2);
  assert.match(lost.stderr, /the reasons cannot be read from the format/);
});

// A release of the network of its own: git's tags, a curl that serves the files of the folder given by
// their names, and a spec whose release-verify takes any file, since no file here is signed.
test("withdraw-task downloads the published versions of its module alone, and writes the file", (t) => {
  const { repo, release } = released(t);
  addModule(repo, join(EXAMPLES, "smallest"), "smallest");
  const network = stubNetwork(t, { tags: ["v0.1.0"] });
  const files = temporaryFolder(t);
  const log = join(files, "urls.txt");
  // The index names a version of the other module too, whose archive is nowhere to be found.
  const index = JSON.parse(readFileSync(join(release, "module-index.json"), "utf8"));
  index.modules["novatrail/smallest"] = { "0.1.0": { release: "v0.1.0", package_digest: `sha256:${"a".repeat(64)}` } };
  writeFileSync(join(files, "module-index.json"), JSON.stringify(index));
  writeFileSync(join(files, "module-index.json.sigstore.json"), "{}");
  for (const name of readdirSync(join(release, "packages"))) {
    mustRun("tar", ["-czf", join(files, `${name}.tar.gz`), "-C", join(release, "packages", name), "inventory.json", "server.json", "device.json"]);
  }
  writeFileSync(
    join(network.env.PATH.split(":")[0], "curl"),
    `#!/usr/bin/env bash
while [ $# -gt 1 ]; do if [ "$1" = -o ]; then out=$2; fi; shift; done
echo "$1" >> ${JSON.stringify(log)}
if cp ${JSON.stringify(files)}/"\${1##*/}" "$out" 2> /dev/null; then printf 200; else printf 404; fi
`,
    { mode: 0o755 },
  );
  const schemas = join("spec", "format", "schemas");
  rmSync(join(repo, "spec"));
  mkdirSync(join(repo, schemas), { recursive: true });
  cpSync(join(ROOT, schemas, "module-index.schema.json"), join(repo, schemas, "module-index.schema.json"));
  writeFileSync(join(repo, "spec", "justfile"), "release-verify *args:\n    @true\n");
  const result = run(repo, "withdraw-task", ["with-tasks", "dots-in-rows", "wrong_key", "0.1.0"], network.env);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.equal(list(repo), `${HEADER}novatrail/with-tasks:\n  "0.1.0":\n    dots-in-rows: wrong_key\n`);
  assert.equal(readFileSync(log, "utf8").match(/\.tar\.gz$/gm).length, 2);
  assert.doesNotMatch(result.stdout, /novatrail\/smallest/);
});

test("before the first release withdraw-task has no version to withdraw from", (t) => {
  const { repo } = released(t);
  const result = run(repo, "withdraw-task", ["with-tasks", "tables-page", "wrong_key"], stubNetwork(t).env);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /modules has no release yet, so no version of novatrail\/with-tasks is published/);
});

test("modules-check refuses a file by hand that names an unknown version, or a task an older version does not hold", (t) => {
  const { repo, release } = released(t);
  writeFileSync(join(repo, FILE), 'novatrail/with-tasks:\n  "0.3.0":\n    tables-page: wrong_key\n');
  const version = check(t, repo, {}, release);
  assert.equal(version.status, 1);
  assert.match(version.stdout, /module-index\.known-withdrawals: novatrail\/with-tasks 0\.3\.0/);
  assert.match(version.stderr, /^withdrawn-tasks\.yaml: the withdrawn tasks do not stand in a module index built on the published one$/m);
  // The build of the index has no package of 0.1.0, so only modules-check sees the mistake.
  writeFileSync(join(repo, FILE), 'novatrail/with-tasks:\n  "0.1.0":\n    dots-in-row: wrong_key\n    dots-in-rows: wrong_key\n    dots: answer_leak\n');
  const task = check(t, repo, {}, release);
  assert.equal(task.status, 1);
  assert.match(task.stderr, /^withdrawn-tasks\.yaml: novatrail\/with-tasks 0\.1\.0 holds no task dots, dots-in-row: name the versions/m);
  assert.doesNotMatch(task.stdout, /the withdrawn tasks stand/);
});

test("a file in no form of the format, an empty one among them, is refused", (t) => {
  const { repo, release } = released(t);
  for (const text of ["", 'novatrail/with-tasks:\n  "0.1.0":\n    tables-page: dangerous_bundle\n']) {
    writeFileSync(join(repo, FILE), text);
    const result = check(t, repo, {}, release);
    assert.notEqual(result.status, 0, text);
    assert.match(result.stderr, /^withdrawn-tasks\.yaml: the withdrawn tasks do not stand/m);
  }
  rmSync(join(repo, FILE));
  symlinkSync("elsewhere.yaml", join(repo, FILE));
  const link = check(t, repo, {}, release);
  assert.equal(link.status, 2);
  assert.match(link.stderr, /^withdrawn-tasks\.yaml is no regular file$/m);
});

test("withdrawals.yaml is tried before the merge too: a version that is not known is refused", (t) => {
  const { repo, release } = released(t);
  writeFileSync(join(repo, "withdrawals.yaml"), 'novatrail/with-tasks:\n  "0.1.0": wrong_key\n');
  const known = check(t, repo, {}, release);
  assert.equal(known.status, 0, known.stdout + known.stderr);
  assert.match(known.stdout, /^withdrawals\.yaml: the withdrawals stand in/m);
  writeFileSync(join(repo, "withdrawals.yaml"), 'novatrail/with-tasks:\n  "0.1.1": wrong_key\n');
  const unknown = check(t, repo, {}, release);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stdout, /module-index\.known-withdrawals/);
});

test("a course and the withdrawn tasks are tried in one index", (t) => {
  const { repo, release } = released(t);
  addCourse(repo, "line", ["novatrail/with-tasks"]);
  assert.equal(withdraw(repo, release, "tables-page", "wrong_key").status, 0);
  const result = check(t, repo, {}, release);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^courses\/: the courses stand in .*\nwithdrawn-tasks\.yaml: the withdrawn tasks stand in/m);
});

const MEND = /^modules\/: a withdrawn task does not come back under its ID\..*under a new ID$/m;

test("a new version that holds a task the published index withdrew is refused, with what to do about it", (t) => {
  const recorded = 'novatrail/with-tasks:\n  "0.1.0":\n    dots-in-rows: wrong_key\n    tables-page: wrong_key\n';
  const { repo, module, release } = released(t, recorded);
  // The published version itself stays as it was.
  assert.equal(check(t, repo, {}, release).status, 0);
  setVersion(module, "0.3.0");
  const result = check(t, repo, {}, release);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /module-index\.tasks-not-withdrawn: .*tables-page/);
  assert.match(result.stderr, MEND);

  // The mended task under a new ID, everywhere the old one stood.
  const tasks = join(module, "tasks");
  cpSync(join(tasks, "tables-page.yaml"), join(tasks, "tables-page-mended.yaml"));
  rmSync(join(tasks, "tables-page.yaml"));
  const text = readFileSync(join(tasks, "tables-page-mended.yaml"), "utf8");
  writeFileSync(join(tasks, "tables-page-mended.yaml"), text.replace(/^id: tables-page$/m, "id: tables-page-mended"));
  edit(join(module, "manifest.yaml"), /tables-page/, "tables-page-mended");
  const mended = check(t, repo, {}, release);
  assert.equal(mended.status, 0, mended.stdout + mended.stderr);
});

test("a new version in the same change as the withdrawal is refused too, with what to do about it", (t) => {
  const { repo, module, release } = released(t);
  assert.equal(withdraw(repo, release, "tables-page", "wrong_key").status, 0);
  setVersion(module, "0.3.0");
  const result = check(t, repo, {}, release);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /module-index\.tasks-not-withdrawn: novatrail\/with-tasks 0\.3\.0/);
  assert.match(result.stderr, MEND);
});
