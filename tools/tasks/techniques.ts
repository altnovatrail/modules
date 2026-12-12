// The pictures of a module's techniques: each the things of a small problem, Noto Emoji's as in the
// pictures of tasks, and the marks a pen makes on them — ticks, crosses, rings, arrows — in the ink
// of the learner's pen, so that the card of a technique shows what the learner does on the sheet.
// A drawing is data in the source, sources/<module>/techniques.json; this program draws each as
// the PNG media/techniques/<id>.png of the module, the same drawing always the same bytes:
//
//   node tools/tasks/techniques.ts <source folder> <module folder>           write the pictures
//   node tools/tasks/techniques.ts <source folder> <module folder> --check   compare them, write nothing
//
// It owns media/techniques/: a file there that no drawing gives is removed by a run and refused by a
// check. The catalog techniques.yaml is written by hand, and both runs refuse it unless each of its
// techniques has a drawing and names its picture as the drawing gives it — the path, the alt and
// the size in CSS px —, and unless every drawing is of a technique of the catalog.

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { noto, objects } from "@altnovatrail/picture-kit";
import { parse } from "yaml";
import { rasterise } from "./render.ts";

/** The folder of the module's media/ the pictures of its techniques stand in. */
export const FOLDER = "techniques";

/** The file of a module's source that holds the drawings of its techniques. */
export const SOURCE = "techniques.json";

/** The ink of the learner's pen. */
export const INK = "#23308C";

/** A thing of the list of objects of picture-kit, by its ID, centred at x, y, size units square. */
export type Thing = readonly [object: string, x: number, y: number, size: number];

/** A mark of the pen, by its kind and its numbers. */
export type Mark =
  | { readonly tick: readonly [x: number, y: number, size: number] }
  | { readonly cross: readonly [x: number, y: number, size: number] }
  | { readonly ring: readonly [x: number, y: number, rx: number, ry: number] }
  | { readonly arrow: readonly [x1: number, y1: number, x2: number, y2: number, bend: number] }
  | { readonly line: readonly [x1: number, y1: number, x2: number, y2: number] }
  | { readonly dot: readonly [x: number, y: number] }
  | { readonly gap: readonly [x: number, y: number, r: number] };

/** The drawing of a technique: its size in CSS px, its words, its things and its marks over them. */
export type Drawing = {
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly things: readonly Thing[];
  readonly marks: readonly Mark[];
};

/** A source of drawings refused, with every problem in it. */
export class DrawingError extends Error {
  readonly problems: readonly string[];
  constructor(problems: readonly string[]) {
    super(problems.join("\n"));
    this.name = "DrawingError";
    this.problems = problems;
  }
}

const n = (value: number) => Number(value.toFixed(2)).toString();
const stroke = `fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;

/** The head of an arrow that ends at x, y, coming at the angle a. */
function head(x: number, y: number, a: number): string {
  const side = (turn: number) =>
    `${n(x - 9 * Math.cos(a + turn))} ${n(y - 9 * Math.sin(a + turn))}`;
  return `M${side(-0.5)} L${n(x)} ${n(y)} L${side(0.5)}`;
}

// A ring as a pen draws it: once round, a little past where it began, wider on one side than on the
// other, so that it reads as drawn by hand and not as a shape of the picture.
function ring(cx: number, cy: number, rx: number, ry: number): string {
  const steps = 32;
  const points: string[] = [];
  for (let i = 0; i <= steps + 3; i++) {
    const a = -2.2 + (i / steps) * 2 * Math.PI;
    const k = 1 + 0.04 * Math.sin(3 * a) + (i > steps ? 0.05 : 0);
    points.push(`${n(cx + Math.cos(a) * rx * k)} ${n(cy + Math.sin(a) * ry * k)}`);
  }
  return `<path d="M${points.join(" L")}" ${stroke}/>`;
}

/** A mark of the pen as SVG. */
export function markSvg(mark: Mark): string {
  if ("tick" in mark) {
    const [x, y, s] = mark.tick;
    return `<path d="M${n(x - 0.5 * s)} ${n(y - 0.05 * s)} Q${n(x - 0.3 * s)} ${n(y + 0.15 * s)} ${n(x - 0.1 * s)} ${n(y + 0.42 * s)} Q${n(x + 0.15 * s)} ${n(y - 0.2 * s)} ${n(x + 0.6 * s)} ${n(y - 0.6 * s)}" ${stroke}/>`;
  }
  if ("cross" in mark) {
    const [x, y, s] = mark.cross;
    return `<path d="M${n(x - 0.5 * s)} ${n(y - 0.45 * s)} L${n(x + 0.5 * s)} ${n(y + 0.5 * s)} M${n(x + 0.48 * s)} ${n(y - 0.5 * s)} L${n(x - 0.5 * s)} ${n(y + 0.45 * s)}" ${stroke}/>`;
  }
  if ("ring" in mark) return ring(...mark.ring);
  if ("arrow" in mark) {
    const [x1, y1, x2, y2, bend] = mark.arrow;
    // The bend lifts the middle of the line by its units: up for a positive one, down for a negative.
    const qx = (x1 + x2) / 2;
    const qy = (y1 + y2) / 2 - bend;
    const a = Math.atan2(y2 - qy, x2 - qx);
    return `<path d="M${n(x1)} ${n(y1)} Q${n(qx)} ${n(qy)} ${n(x2)} ${n(y2)} ${head(x2, y2, a)}" ${stroke}/>`;
  }
  if ("line" in mark) {
    const [x1, y1, x2, y2] = mark.line;
    return `<path d="M${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)}" ${stroke}/>`;
  }
  if ("dot" in mark) {
    const [x, y] = mark.dot;
    return `<circle cx="${n(x)}" cy="${n(y)}" r="4" fill="${INK}"/>`;
  }
  const [x, y, r] = mark.gap;
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>`;
}

// An emoji's SVG file as a <symbol>: the contents of its <svg>, each id and each reference to one
// prefixed by the emoji's code, so that two emoji of a picture never share an id.
function symbol(code: string): string {
  const file = noto(code);
  const open = file.indexOf(">", file.indexOf("<svg"));
  const inner = file
    .slice(open + 1, file.lastIndexOf("</svg>"))
    .replaceAll(/\bid="([^"]+)"/g, `id="${code}-$1"`)
    .replaceAll(/url\(#([^)]+)\)/g, `url(#${code}-$1)`)
    .replaceAll(/((?:xlink:)?href)="#([^"]+)"/g, `$1="#${code}-$2"`);
  return `<symbol id="e${code}" viewBox="0 0 128 128">${inner}</symbol>`;
}

/** The code of the emoji of a thing of the list of objects, or a problem. */
function codeOf(id: string, where: string, problems: string[]): string | undefined {
  const entry = (objects as Record<string, { code: string } | undefined>)[id];
  if (entry === undefined) problems.push(`${where}: ${id} is no object of picture-kit`);
  return entry?.code;
}

/** A drawing as SVG: its things, each emoji once as a symbol, and its marks over them. */
export function drawingSvg(drawing: Drawing, where: string): string {
  const problems: string[] = [];
  const codes = drawing.things.map(([id]) => codeOf(id, where, problems));
  if (problems.length > 0) throw new DrawingError(problems);
  const defs = [...new Set(codes as string[])].map(symbol).join("");
  const things = drawing.things
    .map(([, x, y, size], i) => {
      const at = (value: number) => n(value - size / 2);
      return `<use href="#e${codes[i]}" x="${at(x)}" y="${at(y)}" width="${n(size)}" height="${n(size)}"/>`;
    })
    .join("");
  const { width, height } = drawing;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs>${things}${drawing.marks.map(markSvg).join("")}</svg>`;
}

const MARKS = { tick: 3, cross: 3, ring: 4, arrow: 5, line: 4, dot: 2, gap: 3 } as const;
const isNumber = (value: unknown) => typeof value === "number" && Number.isFinite(value);

/** What is wrong with a drawing of the source, by its shape. */
export function drawingProblems(value: unknown, where: string): string[] {
  if (typeof value !== "object" || value === null) return [`${where}: a drawing is an object`];
  const drawing = value as Record<string, unknown>;
  const problems: string[] = [];
  for (const key of ["width", "height"])
    if (!Number.isInteger(drawing[key]) || (drawing[key] as number) < 1)
      problems.push(`${where}: ${key} is a whole number of CSS px`);
  if (typeof drawing.alt !== "string" || drawing.alt.length === 0)
    problems.push(`${where}: alt is what the picture shows, in words`);
  if (!Array.isArray(drawing.things)) problems.push(`${where}: things is a list`);
  else
    drawing.things.forEach((thing, i) => {
      const ok =
        Array.isArray(thing) &&
        thing.length === 4 &&
        typeof thing[0] === "string" &&
        thing.slice(1).every(isNumber);
      if (!ok) problems.push(`${where}: things[${i}] is [object, x, y, size]`);
    });
  if (!Array.isArray(drawing.marks)) problems.push(`${where}: marks is a list`);
  else
    drawing.marks.forEach((mark, i) => {
      const keys = typeof mark === "object" && mark !== null ? Object.keys(mark) : [];
      const kind = keys[0] as keyof typeof MARKS | undefined;
      const numbers = kind === undefined ? undefined : (mark as Record<string, unknown>)[kind];
      const ok =
        keys.length === 1 &&
        kind !== undefined &&
        kind in MARKS &&
        Array.isArray(numbers) &&
        numbers.length === MARKS[kind] &&
        numbers.every(isNumber);
      if (!ok)
        problems.push(
          `${where}: marks[${i}] is one of ${Object.entries(MARKS)
            .map(([key, count]) => `${key} of ${count} numbers`)
            .join(", ")}`,
        );
    });
  return problems;
}

/** The drawings of a source, by the ID of their technique. */
export function readDrawings(sourceFolder: string): Record<string, Drawing> {
  const path = join(sourceFolder, SOURCE);
  let value: unknown;
  try {
    value = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new DrawingError([`${SOURCE}: ${(error as Error).message}`]);
  }
  if (typeof value !== "object" || value === null || Array.isArray(value))
    throw new DrawingError([`${SOURCE}: the drawings, each under the ID of its technique`]);
  const problems = Object.entries(value).flatMap(([id, drawing]) =>
    drawingProblems(drawing, `${SOURCE}: ${id}`),
  );
  if (problems.length > 0) throw new DrawingError(problems);
  return value as Record<string, Drawing>;
}

/** The picture of a technique, as its catalog names it, that a drawing gives. */
export function pictureOf(id: string, drawing: Drawing) {
  return {
    picture: `${FOLDER}/${id}.png`,
    alt: drawing.alt,
    width: drawing.width,
    height: drawing.height,
  };
}

/** What the catalog of a module gets wrong against the drawings of its source. */
export function catalogProblems(moduleFolder: string, drawings: Record<string, Drawing>): string[] {
  let catalog: { techniques?: Record<string, { picture?: unknown } | null> } | null;
  try {
    catalog = parse(readFileSync(join(moduleFolder, "techniques.yaml"), "utf8"));
  } catch (error) {
    throw new DrawingError([`techniques.yaml: ${(error as Error).message}`]);
  }
  const techniques = catalog?.techniques ?? {};
  const problems: string[] = [];
  for (const [id, technique] of Object.entries(techniques)) {
    const drawing = drawings[id];
    if (drawing === undefined) {
      problems.push(`techniques.yaml: ${id} has no drawing in ${SOURCE}`);
      continue;
    }
    const want = pictureOf(id, drawing);
    const there = (technique?.picture ?? {}) as Record<string, unknown>;
    const keys = Object.keys(there);
    // The same fields in another order are the same picture.
    if (keys.length !== 4 || keys.some((key) => there[key] !== want[key as keyof typeof want]))
      problems.push(
        `techniques.yaml: ${id}: its picture is ${JSON.stringify(want)}, as ${SOURCE} gives it`,
      );
  }
  for (const id of Object.keys(drawings))
    if (!(id in techniques)) problems.push(`${SOURCE}: ${id} is no technique of techniques.yaml`);
  return problems;
}

/** Strings by their UTF-16 code units, as a sort with no compare function orders them, and not by a locale. */
const byCodeUnits = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** The PNG of each drawing, by its path from the module's folder. */
export function build(drawings: Record<string, Drawing>): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  for (const id of Object.keys(drawings).sort(byCodeUnits)) {
    const { png } = rasterise(drawingSvg(drawings[id] as Drawing, `${SOURCE}: ${id}`));
    files.set(`media/${FOLDER}/${id}.png`, png);
  }
  return files;
}

/** The files of media/techniques/ there are, by their paths from the module's folder. */
function present(moduleFolder: string): string[] {
  const folder = join(moduleFolder, "media", FOLDER);
  return existsSync(folder) ? readdirSync(folder).map((name) => `media/${FOLDER}/${name}`) : [];
}

/** What differs between the pictures drawn and the files there are. */
export function compare(files: Map<string, Buffer>, moduleFolder: string): string[] {
  const problems: string[] = [];
  const there = new Set(present(moduleFolder));
  for (const [path, bytes] of files) {
    if (!there.has(path)) problems.push(`${path}: missing; draw the techniques again`);
    else if (!readFileSync(join(moduleFolder, path)).equals(bytes))
      problems.push(`${path}: not what the source gives; draw the techniques again`);
    there.delete(path);
  }
  for (const path of [...there].sort(byCodeUnits))
    problems.push(`${path}: no drawing of the source gives it`);
  return problems;
}

/** Write the pictures into the module, after removing everything in media/techniques/. */
export function write(files: Map<string, Buffer>, moduleFolder: string): void {
  for (const path of present(moduleFolder))
    rmSync(join(moduleFolder, path), { force: true, recursive: true });
  mkdirSync(join(moduleFolder, "media", FOLDER), { recursive: true });
  for (const [path, bytes] of files) writeFileSync(join(moduleFolder, path), bytes);
}

/** The problems of a run, none when it is done; the status it exits with. */
export function main(args: readonly string[]): { problems: string[]; status: number } {
  const check = args.includes("--check");
  const rest = args.filter((arg) => arg !== "--check");
  if (rest.length !== 2)
    return {
      problems: ["usage: techniques.ts <source folder> <module folder> [--check]"],
      status: 2,
    };
  const [sourceFolder, moduleFolder] = rest as [string, string];
  try {
    const drawings = readDrawings(sourceFolder);
    const files = build(drawings);
    const problems = catalogProblems(moduleFolder, drawings);
    if (check) problems.push(...compare(files, moduleFolder));
    else write(files, moduleFolder);
    return { problems, status: problems.length === 0 ? 0 : 1 };
  } catch (error) {
    if (!(error instanceof DrawingError)) throw error;
    return { problems: [...error.problems], status: 1 };
  }
}

if (import.meta.main) {
  const { problems, status } = main(process.argv.slice(2));
  for (const problem of problems) console.error(problem);
  process.exitCode = status;
}
