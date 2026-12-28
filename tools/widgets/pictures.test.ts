import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { stringify } from "yaml";
import { checkModule, installedWidgets } from "./gate.ts";
import { pictureSizes, pngSize } from "./pictures.ts";

/** The header of a PNG so many pixels wide and high: all that is read of a picture. */
function png(width: number, height: number): Buffer {
  const head = Buffer.alloc(24);
  head.write("89504e470d0a1a0a0000000d49484452", "hex");
  head.writeUInt32BE(width, 16);
  head.writeUInt32BE(height, 20);
  return head;
}

/** A module's folder with the files given, each by its path. */
function moduleOf(
  t: { after: (fn: () => void) => void },
  files: Readonly<Record<string, Buffer | object>>,
): string {
  const folder = mkdtempSync(join(tmpdir(), "pictures-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  for (const [path, value] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), Buffer.isBuffer(value) ? value : stringify(value));
  }
  return folder;
}

const showing = (picture: string, width: number, height: number) => ({
  solution: [{ text: "Look." }, { picture, alt: "Two bars.", width, height }],
});

test("a picture shown at half its pixels, rounded, passes, and at any other size is found", (t) => {
  const folder = moduleOf(t, {
    "media/pictures/a.png": png(848, 201),
    "media/translations/ru/a.png": png(848, 260),
    "tasks/good.yaml": showing("pictures/a.png", 424, 101),
    "tasks/high.yaml": showing("pictures/a.png", 424, 112),
    "tasks/wide.yaml": showing("pictures/a.png", 594, 101),
    "tasks/words.yaml": { solution: [{ text: "No picture: here." }] },
    "lessons/deep.yaml": { segments: [{ steps: [showing("pictures/a.png", 1, 101)] }] },
    "translations/ru/tasks/high.yaml": showing("translations/ru/a.png", 424, 131),
  });
  assert.deepEqual(pictureSizes(folder), [
    { where: "lessons/deep.yaml", message: "pictures/a.png is 424 by 101, not 1 by 101" },
    { where: "tasks/high.yaml", message: "pictures/a.png is 424 by 101, not 424 by 112" },
    { where: "tasks/wide.yaml", message: "pictures/a.png is 424 by 101, not 594 by 101" },
    {
      where: "translations/ru/tasks/high.yaml",
      message: "translations/ru/a.png is 424 by 130, not 424 by 131",
    },
  ]);
});

test("a picture that is not there, or no PNG, and a folder of nothing are left to module-kit", (t) => {
  const folder = moduleOf(t, {
    "media/pictures/a.png": Buffer.from("<svg/>"),
    "tasks/a.yaml": showing("pictures/a.png", 1, 1),
    "tasks/b.yaml": showing("pictures/none.png", 1, 1),
  });
  assert.equal(pngSize(join(folder, "media/pictures/a.png")), undefined);
  assert.deepEqual(pictureSizes(folder), []);
  assert.deepEqual(pictureSizes(join(folder, "none")), []);
});

test("the gate refuses a module by such a picture", async (t) => {
  const folder = moduleOf(t, {
    "media/pictures/a.png": png(20, 20),
    "tasks/a.yaml": { id: "a", ...showing("pictures/a.png", 10, 12) },
  });
  assert.deepEqual(await checkModule(folder, installedWidgets(), new Map()), [
    {
      rule: "picture.size",
      where: "tasks/a.yaml",
      message: "pictures/a.png is 10 by 10, not 10 by 12",
    },
  ]);
});
