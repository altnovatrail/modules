// The converter: a module's source, sources/<module>/, turned into what the module carries — a task
// of the module format for each task of the source, tasks/<id>.yaml, and the PNG files of their
// pictures, media/pictures/ — and the sums of each picture's SVG and PNG, pictures.lock.json of the
// source. The same source gives the same bytes, so a check can build again and compare:
//
//   node tools/tasks/convert.ts <source folder> <module folder>           write the module's files
//   node tools/tasks/convert.ts <source folder> <module folder> --check   compare them, write nothing
//
// The converter owns the module's tasks/ and media/pictures/: a file there that it does not write
// is removed by a build and refused by a check. The rest of the module — its manifest, catalogs,
// lessons — is written by hand, and the converter reads only the band of its manifest.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SceneError, type Thing, wordOf } from "@altnovatrail/picture-kit";
import { draw, ZOOM } from "./render.ts";
import type { Scene, SourceOption, SourceTask, SourceTrap } from "./schema/task-source.ts";
import { LETTERS, type Placed, readSource, SourceError } from "./source.ts";
import { document, type Yaml } from "./yaml.ts";

/** The text of the option "it cannot be told". */
export const UNDECIDED = "It cannot be told";

/** Where the module keeps the pictures the converter draws, from its media/. */
export const PICTURES = "pictures";

/** The file of the source that holds the sums of each picture. */
export const LOCK = "pictures.lock.json";

/** A picture drawn for a task: its path from media/, its bytes, its SVG, its words and size. */
export type Drawn = {
  path: string;
  png: Buffer;
  svg: string;
  alt: string;
  width: number;
  height: number;
};

/** A task converted: the YAML of tasks/<id>.yaml and the pictures it shows. */
export type Converted = { id: string; yaml: string; pictures: Drawn[] };

/** What a build writes: each file by its path from the module's folder, and the lock's text. */
export type Output = { files: Map<string, Buffer>; lock: string };

const sha256 = (bytes: string | Uint8Array) => createHash("sha256").update(bytes).digest("hex");

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function numberText(value: number, where: string, problems: string[]): string {
  const text = String(value);
  if (Number.isSafeInteger(value) || /^-?(0|[1-9][0-9]*)\.[0-9]+$/.test(text)) return text;
  problems.push(`${where}: ${text} is no number the check number writes, an integer or a decimal`);
  return text;
}

/**
 * The words of each option, as the learner reads it on its button: a number in digits, a thing by
 * picture-kit's word for it, a text and a letter as they are, a truth as Yes or No, "it cannot be
 * told" as UNDECIDED, and a scene by its letter in the picture of choices.
 */
export function optionTexts(options: readonly SourceOption[], where: string, problems: string[]) {
  let scenes = 0;
  return options.map((option, i) => {
    if ("number" in option) return numberText(option.number, `${where}options[${i}]`, problems);
    if ("thing" in option) return capital(wordOf(option.thing as Thing));
    if ("text" in option) return option.text;
    if ("letter" in option) return option.letter;
    if ("truth" in option) return option.truth ? "Yes" : "No";
    if ("undecided" in option) return UNDECIDED;
    return LETTERS[scenes++]!;
  });
}

// Two options a learner cannot tell apart: the same once normalized as a choice is, roughly — NFKC,
// white space as one space, and lowercase.
function alike(a: string, b: string): boolean {
  const normal = (text: string) =>
    text.normalize("NFKC").replace(/\s+/gu, " ").trim().toLowerCase();
  return normal(a) === normal(b);
}

function drawn(path: string, scene: unknown, where: string, problems: string[]): Drawn | undefined {
  try {
    const picture = draw(scene);
    return { path, ...picture };
  } catch (error) {
    if (!(error instanceof SceneError)) throw error;
    problems.push(...error.problems.map((p) => `${where}: ${p}`));
    return undefined;
  }
}

/** A part of a statement or a solution that shows a picture, at the size of its SVG. */
function part(picture: Drawn): Yaml {
  return {
    picture: picture.path,
    alt: picture.alt,
    width: Math.round(picture.width / ZOOM),
    height: Math.round(picture.height / ZOOM),
  };
}

function trapValues(texts: readonly string[], task: SourceTask): Yaml[] {
  return texts.flatMap((value, i) => {
    const trap = task.traps[i] as SourceTrap | null;
    return i === task.key || !trap ? [] : [{ value, trap: trap.trap, text: trap.text }];
  });
}

/**
 * The answer slot of a task: with five numbers, a number written anywhere on the sheet, its trap
 * values the four wrong numbers, which the learner's app shows beside the key as the five options;
 * with any other options, a choice by tapping one of their texts.
 */
function answerSlot(task: SourceTask, texts: readonly string[], where: string, problems: string[]) {
  const key = texts[task.key]!;
  const numbers = task.options.every((option) => "number" in option);
  if (task.units && !numbers)
    problems.push(`${where}units: only five numbers are written with units`);
  if (numbers)
    return {
      binding: "anywhere",
      check: {
        kind: "number",
        key,
        ...(task.units ? { units: task.units } : {}),
        trap_values: trapValues(texts, task),
      },
    };
  return {
    binding: "choice",
    options: texts,
    check: { kind: "choice", key, trap_values: trapValues(texts, task) },
  };
}

/** The task of the module format a task of the source is, with the pictures it shows. */
export function convertTask(placed: Placed, module: string, band: string): Converted {
  const { task, file } = placed;
  const where = `${file}: ${task.id}: `;
  const problems: string[] = [];
  const texts = optionTexts(task.options, where, problems);
  texts.forEach((text, i) => {
    const same = texts.findIndex((other) => alike(other, text));
    if (same < i)
      problems.push(`${where}options[${i}]: reads as options[${same}], "${texts[same]}"`);
  });
  const pictures: Drawn[] = [];
  const statement: Yaml[] = [{ text: task.statement }];
  const solution: Yaml[] = [{ text: task.solution }];
  const add = (into: Yaml[], name: string, scene: unknown, member: string) => {
    const picture = drawn(`${PICTURES}/${name}.png`, scene, `${where}${member}`, problems);
    if (!picture) return;
    pictures.push(picture);
    into.push(part(picture));
  };
  if (task.show_picture) add(statement, task.id, task.scene, "scene");
  const scenes = task.options.flatMap((option) => ("scene" in option ? [option.scene] : []));
  if (scenes.length === 1)
    problems.push(`${where}options: a picture of choices draws two scenes or more`);
  if (scenes.length > 1)
    add(statement, `${task.id}-options`, { kind: "choices", options: scenes }, "options");
  const shown: Scene | undefined =
    task.solution_scene ?? (task.show_picture ? undefined : task.scene);
  if (shown)
    add(solution, `${task.id}-solution`, shown, task.solution_scene ? "solution_scene" : "scene");
  const slot = answerSlot(task, texts, where, problems);
  if (problems.length > 0) throw new SourceError(problems);
  const value: { [key: string]: Yaml } = {
    id: task.id,
    statement,
    ...(task.facts ? { givens: task.facts } : {}),
    unknown: task.unknown,
    canvas: { kind: "handwriting_sheet" },
    items: [{ answer_slots: [slot], simpler_case: task.simpler_case }],
    leading_question: task.leading_question,
    ...(task.techniques.length > 0 ? { techniques: task.techniques } : {}),
    ...(task.leak_phrases.length > 0 ? { leak_phrases: task.leak_phrases } : {}),
    solution,
    skills: { primary: [task.topic] },
    band,
    difficulty: task.difficulty,
  };
  const comment = [
    `Written by tools/tasks/convert.ts from sources/${module}/${file}:`,
    "edit the source and build again, never this file.",
  ];
  return { id: task.id, yaml: document(value, comment), pictures };
}

/**
 * The band of a module, the one its manifest names. The manifest is written by hand in block style,
 * and a module of the course has one band, so the band is the one line `  - id: <band>` under
 * `bands:`; a manifest with none or more is refused.
 */
export function bandOf(moduleFolder: string): string {
  const path = join(moduleFolder, "manifest.yaml");
  if (!existsSync(path)) throw new SourceError([`${path}: no manifest, whose band the tasks take`]);
  const lines = readFileSync(path, "utf8").split("\n");
  const start = lines.indexOf("bands:");
  const ids: string[] = [];
  for (const line of start < 0 ? [] : lines.slice(start + 1)) {
    if (!line.startsWith(" ")) break;
    const id = /^ {2}- id: ([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/.exec(line);
    if (id) ids.push(id[1]!);
  }
  if (ids.length !== 1)
    throw new SourceError([
      `${path}: names ${ids.length} bands as "  - id: <band>" under bands:, not one`,
    ]);
  return ids[0]!;
}

/** Every file a build writes, from the source in sourceFolder, for the module of band. */
export function build(sourceFolder: string, band: string): Output {
  const source = readSource(sourceFolder);
  const files = new Map<string, Buffer>();
  const lock: Record<string, { svg_sha256: string; png_sha256: string }> = {};
  const problems: string[] = [];
  for (const placed of source.tasks) {
    try {
      const converted = convertTask(placed, source.module, band);
      files.set(`tasks/${converted.id}.yaml`, Buffer.from(converted.yaml));
      for (const picture of converted.pictures) {
        const path = `media/${picture.path}`;
        if (files.has(path))
          problems.push(`${placed.file}: ${placed.task.id}: ${path} is another task's picture too`);
        files.set(path, picture.png);
        lock[picture.path] = { svg_sha256: sha256(picture.svg), png_sha256: sha256(picture.png) };
      }
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      problems.push(...error.problems);
    }
  }
  if (problems.length > 0) throw new SourceError(problems);
  const sorted = Object.fromEntries(Object.entries(lock).sort(([a], [b]) => (a < b ? -1 : 1)));
  return {
    files: new Map([...files].sort(([a], [b]) => (a < b ? -1 : 1))),
    lock: `${JSON.stringify(sorted, null, 2)}\n`,
  };
}

/** The folders of a module the converter owns, from its folder. */
export const OWNED = ["tasks", `media/${PICTURES}`] as const;

function listed(moduleFolder: string): string[] {
  return OWNED.flatMap((folder) => {
    const path = join(moduleFolder, folder);
    return existsSync(path) ? readdirSync(path).map((name) => `${folder}/${name}`) : [];
  });
}

/** Write a build into the module's folder and the lock into the source's, after clearing the owned folders. */
export function write(output: Output, sourceFolder: string, moduleFolder: string): void {
  for (const folder of OWNED) rmSync(join(moduleFolder, folder), { recursive: true, force: true });
  for (const [path, bytes] of output.files) {
    const target = join(moduleFolder, path);
    mkdirSync(join(target, ".."), { recursive: true });
    writeFileSync(target, bytes);
  }
  writeFileSync(join(sourceFolder, LOCK), output.lock);
}

/** What differs between a build and the files there are: each file missing, changed or not the build's. */
export function compare(output: Output, sourceFolder: string, moduleFolder: string): string[] {
  const problems: string[] = [];
  const there = new Set(listed(moduleFolder));
  for (const [path, bytes] of output.files) {
    if (!there.has(path)) problems.push(`${path}: missing; build the tasks again`);
    else if (!readFileSync(join(moduleFolder, path)).equals(bytes))
      problems.push(`${path}: not what the source gives; build the tasks again`);
    there.delete(path);
  }
  for (const path of [...there].sort()) problems.push(`${path}: no task of the source writes it`);
  const lock = join(sourceFolder, LOCK);
  if (!existsSync(lock) || readFileSync(lock, "utf8") !== output.lock)
    problems.push(`${LOCK}: not the sums of the pictures the source gives; build the tasks again`);
  return problems;
}

/** The problems of a build or a check, none when it is done; the status a run exits with. */
export function main(args: readonly string[]): { problems: string[]; status: number } {
  const check = args.includes("--check");
  const rest = args.filter((arg) => arg !== "--check");
  if (rest.length !== 2)
    return { problems: ["usage: convert.ts <source folder> <module folder> [--check]"], status: 2 };
  const [sourceFolder, moduleFolder] = rest as [string, string];
  try {
    const output = build(sourceFolder, bandOf(moduleFolder));
    if (check) {
      const problems = compare(output, sourceFolder, moduleFolder);
      return { problems, status: problems.length === 0 ? 0 : 1 };
    }
    write(output, sourceFolder, moduleFolder);
    return { problems: [], status: 0 };
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    return { problems: [...error.problems], status: 1 };
  }
}

if (import.meta.main) {
  const { problems, status } = main(process.argv.slice(2));
  for (const problem of problems) console.error(problem);
  process.exitCode = status;
}
