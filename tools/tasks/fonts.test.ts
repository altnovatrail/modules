import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { type TestContext, test } from "node:test";
import {
  COMMIT,
  FILES,
  FOLDER,
  FONT_FILES,
  fetchAll,
  fromGitHub,
  type Get,
  main,
  problemsOf,
  REPOSITORY,
} from "./fonts.ts";

const ROOT = resolve(import.meta.dirname, "..", "..");

/** The files of the repository's font folder, by their path in the font's repository. */
const committed: Get = async (path) => {
  const name = Object.entries(FILES).find(([, file]) => file.path === path)?.[0];
  if (name === undefined) throw new Error(`no file ${path}`);
  return readFileSync(join(ROOT, FOLDER, name));
};

function temporaryRoot(t: TestContext): string {
  const root = mkdtempSync(join(tmpdir(), "modules-fonts-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

test("the folder holds the pinned files and nothing else", async () => {
  assert.deepEqual(await main(ROOT, true), []);
  assert.deepEqual(readdirSync(join(ROOT, FOLDER)).sort(), Object.keys(FILES).sort());
});

test("the rasteriser loads the font files, not the license", () => {
  assert.deepEqual(
    FONT_FILES.map((path) => path.slice(path.lastIndexOf("/") + 1)),
    ["GolosText-SemiBold.ttf", "GolosText-Bold.ttf", "GolosText-ExtraBold.ttf"],
  );
});

test("a file changed, missing or not pinned is a problem", () => {
  const problems = problemsOf(
    (name) => (name === "OFL.txt" ? undefined : new Uint8Array([1])),
    ["GolosText-Bold.ttf", "Other.ttf"],
  );
  assert.equal(problems.length, Object.keys(FILES).length + 1);
  assert.ok(problems.includes(`fonts: ${FOLDER}/OFL.txt is missing; run just tasks-fonts`));
  assert.ok(problems.includes(`fonts: ${FOLDER}/Other.ttf is not pinned`));
  assert.ok(
    problems.some((p) => p.endsWith(`GolosText-Bold.ttf is not the file pinned at ${COMMIT}`)),
  );
});

test("a folder that is not there lacks every file", async (t) => {
  const problems = await main(temporaryRoot(t), true);
  assert.equal(problems.length, Object.keys(FILES).length);
});

test("the fetch writes the files once each matches its sum", async (t) => {
  const root = temporaryRoot(t);
  assert.deepEqual(await main(root, false, committed), []);
  for (const name of Object.keys(FILES)) {
    assert.deepEqual(
      readFileSync(join(root, FOLDER, name)),
      readFileSync(join(ROOT, FOLDER, name)),
    );
  }
});

test("a fetched file that does not match its sum writes nothing", async (t) => {
  const root = temporaryRoot(t);
  const swapped: Get = async (path) => (path === "OFL.txt" ? new Uint8Array([1]) : committed(path));
  await assert.rejects(
    fetchAll(swapped),
    /OFL\.txt at .* is not the file pinned; nothing is written/,
  );
  await assert.rejects(main(root, false, swapped));
  assert.throws(() => readdirSync(join(root, FOLDER)));
});

test("GitHub is read at the commit, asked again after a failure, and not after a 404", async () => {
  const asked: string[] = [];
  const waits: number[] = [];
  const answers = [new Response("", { status: 502 }), new Response("font")];
  const get = fromGitHub(
    async (url) => {
      asked.push(String(url));
      return answers.shift() ?? new Response("", { status: 404 });
    },
    async (ms) => {
      waits.push(ms);
    },
  );
  assert.equal(new TextDecoder().decode(await get("OFL.txt")), "font");
  assert.deepEqual(asked, [
    `https://raw.githubusercontent.com/${REPOSITORY}/${COMMIT}/OFL.txt`,
    `https://raw.githubusercontent.com/${REPOSITORY}/${COMMIT}/OFL.txt`,
  ]);
  assert.deepEqual(waits, [1000]);
  await assert.rejects(get("gone.ttf"), /gone\.ttf is not there/);
  assert.equal(asked.length, 3);
});

test("a request that keeps failing stops after its tries", async () => {
  let asked = 0;
  const get = fromGitHub(
    async () => {
      asked++;
      throw new Error("offline");
    },
    async () => {},
  );
  await assert.rejects(get("OFL.txt"), /OFL\.txt: offline$/);
  assert.equal(asked, 4);
});

test("a file written by hand into the folder is found", async (t) => {
  const root = temporaryRoot(t);
  await main(root, false, committed);
  writeFileSync(join(root, FOLDER, "Extra.ttf"), "x");
  assert.deepEqual(await main(root, true), [`fonts: ${FOLDER}/Extra.ttf is not pinned`]);
});
