import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type TestContext, test } from "node:test";
import { ZOOM } from "./render.ts";
import {
  catalogProblems,
  type Drawing,
  DrawingError,
  drawingProblems,
  drawingSvg,
  INK,
  main,
  markSvg,
  pictureOf,
  readDrawings,
} from "./techniques.ts";

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** A drawing with each kind of mark, and two things of one emoji, which share one symbol. */
const TICK: Drawing = {
  width: 120,
  height: 60,
  alt: "Apples, the first ticked.",
  things: [
    ["fruit.apple", 20, 40, 30],
    ["fruit.apple", 60, 40, 30],
    ["fruit.pear", 100, 40, 30],
  ],
  marks: [
    { tick: [20, 10, 14] },
    { cross: [60, 10, 12] },
    { ring: [100, 40, 18, 18] },
    { arrow: [20, 50, 60, 50, 6] },
    { line: [0, 58, 120, 58] },
    { dot: [100, 10] },
    { gap: [100, 40, 8] },
  ],
};

/** A source and a module in a folder of their own, the catalog naming the drawing's picture. */
function folders(t: TestContext, drawings: Record<string, unknown>, catalog?: string) {
  const root = mkdtempSync(join(tmpdir(), "techniques-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, "source");
  const module = join(root, "module");
  mkdirSync(source);
  mkdirSync(module);
  writeFileSync(join(source, "techniques.json"), JSON.stringify(drawings));
  const yaml =
    catalog ??
    `techniques:\n  mark-off:\n    title: Tick them off\n    picture:\n      picture: techniques/mark-off.png\n      alt: Apples, the first ticked.\n      width: 120\n      height: 60\n`;
  writeFileSync(join(module, "techniques.yaml"), yaml);
  return { source, module };
}

test("a drawing is its things as symbols of Noto Emoji and its marks in the pen's ink over them", () => {
  const svg = drawingSvg(TICK, "here");
  assert.match(
    svg,
    /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" xmlns:xlink=[^>]+ width="120" height="60"/,
  );
  assert.equal(svg.match(/<symbol /g)?.length, 2, "one symbol for each emoji, not each thing");
  assert.equal(svg.match(/<use /g)?.length, 3);
  assert.match(svg, /<use href="#e[0-9a-f_]+" x="5" y="25" width="30" height="30"\/>/);
  assert.ok(
    svg.indexOf("<use ") < svg.indexOf(`stroke="${INK}"`),
    "the marks are drawn over the things",
  );
  // Each id of a symbol is its emoji's own, so that two emoji never share one.
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test("each mark of the pen has its shape", () => {
  assert.match(markSvg({ tick: [10, 10, 10] }), /^<path d="M5 9.5 Q7 11.5 9 14.2 Q11.5 8 16 4"/);
  assert.match(markSvg({ cross: [10, 10, 10] }), /^<path d="M5 5.5 L15 15 M14.8 5 L5 14.5"/);
  assert.match(
    markSvg({ ring: [0, 0, 10, 10] }),
    /^<path d="M-5.\d+ -7.\d+( L-?[\d.]+ -?[\d.]+){35}"/,
  );
  // The head follows the line as it ends, coming down from its bend.
  assert.match(
    markSvg({ arrow: [0, 0, 20, 0, 5] }),
    /^<path d="M0 0 Q10 -5 20 0 M11.01 0.33 L20 0 L14.87 -7.39"/,
  );
  assert.match(markSvg({ line: [0, 0, 5, 5] }), /^<path d="M0 0 L5 5"/);
  assert.equal(markSvg({ dot: [1, 2] }), `<circle cx="1" cy="2" r="4" fill="${INK}"/>`);
  assert.match(markSvg({ gap: [1, 2, 3] }), /stroke-dasharray="4 4"/);
});

test("a drawing of a thing picture-kit has not is refused", () => {
  const drawing = { ...TICK, things: [["fruit.durian", 10, 10, 10] as const] };
  assert.throws(() => drawingSvg(drawing, "here"), {
    name: "DrawingError",
    message: "here: fruit.durian is no object of picture-kit",
  });
});

test("a drawing of the wrong shape names each problem", () => {
  assert.deepEqual(drawingProblems(null, "x"), ["x: a drawing is an object"]);
  assert.deepEqual(drawingProblems({ width: 0, height: 1.5, alt: "", things: {}, marks: 1 }, "x"), [
    "x: width is a whole number of CSS px",
    "x: height is a whole number of CSS px",
    "x: alt is what the picture shows, in words",
    "x: things is a list",
    "x: marks is a list",
  ]);
  const problems = drawingProblems(
    {
      ...TICK,
      things: [["fruit.apple", 1, 2]],
      marks: [{ tick: [1, 2] }, { blot: [1] }, { tick: [1, 2, 3], dot: [1, 2] }],
    },
    "x",
  );
  assert.equal(problems[0], "x: things[0] is [object, x, y, size]");
  assert.deepEqual(
    problems.slice(1).map((problem) => problem.slice(0, problem.indexOf(" is "))),
    ["x: marks[0]", "x: marks[1]", "x: marks[2]"],
  );
  assert.match(problems[1] as string, /tick of 3 numbers, cross of 3 numbers, ring of 4 numbers/);
  assert.deepEqual(drawingProblems(TICK, "x"), []);
});

test("a run draws each picture at twice its size, and a check finds it the same", (t) => {
  const { source, module } = folders(t, { "mark-off": TICK });
  assert.deepEqual(main([source, module]), { problems: [], status: 0 });
  const png = readFileSync(join(module, "media", "techniques", "mark-off.png"));
  assert.deepEqual(png.subarray(0, 8), PNG);
  assert.equal(png.readUInt32BE(16), 120 * ZOOM);
  assert.equal(png.readUInt32BE(20), 60 * ZOOM);
  assert.deepEqual(main([source, module, "--check"]), { problems: [], status: 0 });
});

test("a check refuses a picture missing, changed or of no drawing, and a run puts it right", (t) => {
  const { source, module } = folders(t, { "mark-off": TICK });
  const folder = join(module, "media", "techniques");
  assert.deepEqual(main([source, module, "--check"]).problems, [
    "media/techniques/mark-off.png: missing; draw the techniques again",
  ]);
  main([source, module]);
  writeFileSync(join(folder, "mark-off.png"), PNG);
  writeFileSync(join(folder, "old.png"), PNG);
  assert.deepEqual(main([source, module, "--check"]), {
    problems: [
      "media/techniques/mark-off.png: not what the source gives; draw the techniques again",
      "media/techniques/old.png: no drawing of the source gives it",
    ],
    status: 1,
  });
  assert.equal(main([source, module]).status, 0);
  assert.deepEqual(readdirSync(folder), ["mark-off.png"]);
});

test("the catalog names each picture as its drawing gives it, and has a drawing for each technique", (t) => {
  const catalog = `techniques:\n  mark-off:\n    title: Tick them off\n  point:\n    title: Point and say\n`;
  const { source, module } = folders(t, { "mark-off": TICK, chain: TICK }, catalog);
  const want = JSON.stringify(pictureOf("mark-off", TICK));
  assert.deepEqual(catalogProblems(module, readDrawings(source)), [
    `techniques.yaml: mark-off: its picture is ${want}, as techniques.json gives it`,
    "techniques.yaml: point has no drawing in techniques.json",
    "techniques.json: chain is no technique of techniques.yaml",
  ]);
  // A run draws the pictures even so, and fails on the catalog.
  assert.equal(main([source, module]).status, 1);
  assert.equal(readdirSync(join(module, "media", "techniques")).length, 2);
  writeFileSync(join(module, "techniques.yaml"), "{}\n");
  assert.deepEqual(catalogProblems(module, {}), []);
});

test("a picture of the catalog with its fields in another order is the same picture; a technique of no fields has none", (t) => {
  const reordered = `techniques:\n  mark-off:\n    title: Tick them off\n    picture:\n      height: 60\n      width: 120\n      alt: Apples, the first ticked.\n      picture: techniques/mark-off.png\n`;
  const { source, module } = folders(t, { "mark-off": TICK }, reordered);
  assert.deepEqual(catalogProblems(module, readDrawings(source)), []);
  writeFileSync(join(module, "techniques.yaml"), "techniques:\n  mark-off:\n");
  assert.deepEqual(catalogProblems(module, readDrawings(source)), [
    `techniques.yaml: mark-off: its picture is ${JSON.stringify(pictureOf("mark-off", TICK))}, as techniques.json gives it`,
  ]);
});

test("a source or a catalog that does not parse is a problem, and a run clears a folder in media/techniques/", (t) => {
  const { source, module } = folders(t, { "mark-off": TICK });
  mkdirSync(join(module, "media", "techniques", "old"), { recursive: true });
  writeFileSync(join(module, "media", "techniques", "old", "x.png"), PNG);
  assert.equal(main([source, module]).status, 0);
  assert.deepEqual(readdirSync(join(module, "media", "techniques")), ["mark-off.png"]);
  writeFileSync(join(module, "techniques.yaml"), "techniques: [\n");
  assert.match(main([source, module]).problems[0] as string, /^techniques\.yaml: /);
  writeFileSync(join(source, "techniques.json"), "{");
  assert.match(main([source, module]).problems[0] as string, /^techniques\.json: /);
});

test("a source of the wrong shape is refused with every problem, and the usage is told", (t) => {
  const { source, module } = folders(t, {
    "mark-off": { ...TICK, alt: "" },
    point: { ...TICK, width: -1 },
  });
  assert.deepEqual(main([source, module]), {
    problems: [
      "techniques.json: mark-off: alt is what the picture shows, in words",
      "techniques.json: point: width is a whole number of CSS px",
    ],
    status: 1,
  });
  writeFileSync(join(source, "techniques.json"), "[]");
  assert.deepEqual(main([source, module]).problems, [
    "techniques.json: the drawings, each under the ID of its technique",
  ]);
  writeFileSync(
    join(source, "techniques.json"),
    JSON.stringify({ "mark-off": { ...TICK, things: [["fruit.durian", 1, 1, 1]] } }),
  );
  assert.deepEqual(main([source, module]).problems, [
    "techniques.json: mark-off: fruit.durian is no object of picture-kit",
  ]);
  assert.deepEqual(main([source]), {
    problems: ["usage: techniques.ts <source folder> <module folder> [--check]"],
    status: 2,
  });
  assert.ok(new DrawingError(["a", "b"]).message === "a\nb");
});
