import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { describe, noto, render, SceneError } from "@altnovatrail/picture-kit";
import { draw, rasterise, ZOOM } from "./render.ts";

const sha256 = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** A scene with an emoji on each pan and a label, so that both the emoji and the font are drawn. */
const BALANCE = {
  kind: "balance",
  scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt: "left", label: "1" }],
};

/** A word in one weight and family, alone on a small picture. */
function word(weight: number, family = "Golos Text"): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><text x="8" y="28" font-size="24" font-weight="${weight}" font-family="${family}">Ab 12</text></svg>`;
}

test("a scene is a PNG at twice the SVG's size, with picture-kit's words", () => {
  const picture = draw(BALANCE);
  const { width, height } = render(BALANCE, noto);
  assert.deepEqual(picture.png.subarray(0, 8), PNG);
  assert.equal(picture.width, Math.round(width * ZOOM));
  assert.equal(picture.height, Math.round(height * ZOOM));
  assert.equal(picture.alt, describe(BALANCE));
});

// The digest is the proof that a picture is the same bytes on every machine: a new version of
// picture-kit, of resvg-js or of the font that changes it fails here, and the pictures of the
// modules are drawn again with it.
test("the same scene gives the same bytes, the ones pinned here", () => {
  const first = draw(BALANCE).png;
  assert.deepEqual(draw(BALANCE).png, first);
  assert.equal(sha256(first), "91f6280246d028c2442332f0fada92ad92fcf57ad0dcd3783781523b688c907e");
});

test("a scene picture-kit refuses throws its problems", () => {
  assert.throws(
    () => draw({ kind: "balance", scales: [] }),
    (error: unknown) => error instanceof SceneError && error.problems.length > 0,
  );
});

test("each weight picture-kit draws words in has a file of its own", () => {
  const drawn = [600, 700, 800].map((weight) => sha256(rasterise(word(weight)).png));
  assert.equal(new Set(drawn).size, 3);
});

test("a family that is not pinned falls back to the pinned font, never a font of the machine", () => {
  const pinned = sha256(rasterise(word(700)).png);
  for (const family of ["DejaVu Sans", "Liberation Sans", "sans-serif", "Nowhere"]) {
    assert.equal(sha256(rasterise(word(700, family)).png), pinned, family);
  }
});

test("the ground is white where the SVG draws nothing", () => {
  const empty = `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"></svg>`;
  const white = `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><rect width="4" height="4" fill="#ffffff"/></svg>`;
  assert.deepEqual(rasterise(empty).png, rasterise(white).png);
});
