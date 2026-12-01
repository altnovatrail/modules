// The test of the reading lists. olympiad-math, grade 1 of the course Olympiad tasks and
// english-essays each recommend books, and their packages carry them, each book once, with no
// link and no price. module-kit's rules see that each skill a book names is the module's; this
// test sees that the list is there, that the package holds its books in the file's order, and that every
// area a skill of the module stands in has a book. It runs the real module-kit, so it runs in the
// job Modules.

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { ROOT, mustRun, temporaryFolder } from "./helpers.mjs";

// The modules with a reading list; no other module has one.
const WITH_BOOKS = ["english-essays", "olympiad-math", "olympiad-tasks-1"];

// The fields a book may have: no link, no price, no identifier.
const FIELDS = new Set(["title", "author", "helps", "skills", "areas"]);

// The server part of a module's package, as module-kit builds it.
function serverPart(t, name) {
  const out = join(temporaryFolder(t), "package");
  mustRun("module-kit", ["build", join(ROOT, "modules", name), out]);
  return JSON.parse(readFileSync(join(out, "server.json"), "utf8"));
}

test("only olympiad-math, grade 1 and english-essays have a reading list", () => {
  const having = readdirSync(join(ROOT, "modules"))
    .filter((name) => existsSync(join(ROOT, "modules", name, "reading-list.yaml")))
    .sort();
  assert.deepEqual(having, WITH_BOOKS);
});

for (const name of WITH_BOOKS) {
  test(`the package of ${name} carries its reading list, and its books serve its areas`, (t) => {
    // The titles of the file's books, in order. A book opens with its title in double quotes,
    // a line `  - title: "…"`, whose escapes are those of JSON.
    const file = readFileSync(join(ROOT, "modules", name, "reading-list.yaml"), "utf8");
    const titles = [...file.matchAll(/^ {2}- title: (".*")$/gm)].map(([, title]) => JSON.parse(title));
    assert.equal(
      titles.length,
      file.match(/^ {2}- /gm)?.length ?? 0,
      'a book of the file does not open with its title in double quotes, `  - title: "…"`',
    );
    const { reading_list: list, skill_areas: areas } = serverPart(t, name);
    assert.deepEqual(
      list.books.map((book) => book.title),
      titles,
      "reading_list does not hold the file's books in order",
    );
    assert.ok(list.books.length >= 4 && list.books.length <= 8, `${list.books.length} books`);
    const served = new Set();
    for (const book of list.books) {
      const extra = Object.keys(book).filter((field) => !FIELDS.has(field));
      assert.deepEqual(extra, [], `${book.title} has a field of its own`);
      for (const skill of book.skills ?? []) {
        assert.ok(areas[skill], `${book.title} names ${skill}, no skill of ${name}`);
        served.add(areas[skill]);
      }
      for (const area of book.areas ?? []) served.add(area);
    }
    const own = new Set(Object.values(areas));
    for (const area of own) assert.ok(served.has(area), `no book serves the area ${area}`);
  });
}
