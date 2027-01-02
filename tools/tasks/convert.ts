// The converter: a module's source, sources/<module>/, turned into what the module carries — a task
// of the module format for each task of the source, tasks/<id>.yaml, and the PNG files of their
// pictures, media/pictures/ — and the sums of each picture's SVG and PNG, pictures.lock.json of the
// source. The same source gives the same bytes, so a check can build again and compare:
//
//   node tools/tasks/convert.ts <source folder> <module folder>           write the module's files
//   node tools/tasks/convert.ts <source folder> <module folder> --check   compare them, write nothing
//   node tools/tasks/convert.ts <source folder> <module folder> --all <folder>
//                                     write every task of the source into folder, for the review
//
// Only a task the author has found good, by a verdict on its present text, enters the module: one
// with no verdict, or edited after it, waits in the source. A task the author dropped leaves the
// source at a build, and its ID is retired. The converter owns the module's media/pictures/ and
// the files of tasks/ that begin with its mark, the comment it writes first: a file it owns and does
// not write is removed by a build and refused by a check. A task written by hand, as a task on a
// widget, has no mark, and the converter leaves it in place, unless the source gives a task of its
// ID, which a build and a check refuse. The rest of the module — its manifest, catalogs, lessons —
// is written by hand, and the converter reads only the band of its manifest and the languages it
// names translations in. For each such language it writes the module's translations/<language>/
// and the pictures the language draws in words of its own, media/translations/<language>/, from
// the source's translation, as translation.ts says; a language the manifest does not name stays in
// the source, however much of it is there.

import { createHash } from "node:crypto";
import {
  closeSync,
  existsSync,
  fstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readFileSync,
  readSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import {
  type Lang,
  SceneError,
  type Sheet,
  type Thing,
  unitOf,
  wordOf,
} from "@altnovatrail/picture-kit";
import { draw, ZOOM } from "./render.ts";
import { readReviews, statusOf } from "./review.ts";
import type { Scene, SourceOption, SourceTask, SourceTrap } from "./schema/task-source.ts";
import {
  byCode,
  choicesOf,
  LETTERS,
  type Placed,
  readIfThere,
  readSource,
  SourceError,
} from "./source.ts";
import {
  languagesOf,
  readDictionary,
  TranslationError,
  translationFiles,
  walks,
} from "./translation.ts";
import { document, type Yaml } from "./yaml.ts";

/** The text of the option "it cannot be told". */
export const UNDECIDED = "It cannot be told";

/** The words of the options Yes and No, of a truth. */
export const YES = "Yes";
export const NO = "No";

/**
 * The language a task is converted in other than the source's own: picture-kit's language, the
 * texts its scenes write of their own in it, those of one kind of scene that say them otherwise, by
 * the kind, and the phrases of the options the converter words itself — UNDECIDED, YES and NO —
 * each by its English text.
 */
export type Speech = {
  lang: Lang;
  texts: Readonly<Record<string, string>>;
  scenes?: Readonly<Record<string, Readonly<Record<string, string>>>>;
  phrases: Readonly<Record<string, string>>;
};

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

/**
 * A task converted: the YAML of tasks/<id>.yaml and the pictures it shows, with the text of its
 * statement and the words of its five options in the order of the source, as the learner reads them.
 */
export type Converted = {
  id: string;
  yaml: string;
  pictures: Drawn[];
  statement: string;
  options: string[];
};

/**
 * What a build writes: each file by its path from the module's folder, and the lock's text; the
 * tasks the author dropped, which a build takes out of the source; and, for a build of every task,
 * the problems of the tasks it could not convert.
 */
export type Output = {
  files: Map<string, Buffer>;
  lock: string;
  dropped: Placed[];
  problems: string[];
};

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
 * A number of an option in the words of a language: a number below zero has the sign −, and a
 * decimal the comma in Russian, 1,5, and the point elsewhere. A check's key and trap values are data,
 * written by numberText in every language.
 */
function shownNumber(text: string, lang: Lang): string {
  const signed = text.replace(/^-/, "−");
  return lang === "ru" ? signed.replace(".", ",") : signed;
}

/**
 * The words of each option, as the learner reads it on its button: a number in digits, a thing by
 * picture-kit's word for it, a text and a letter as they are, a truth as Yes or No, "it cannot be
 * told" as UNDECIDED, and a scene by its letter in the picture of choices.
 */
export function optionTexts(
  options: readonly SourceOption[],
  where: string,
  problems: string[],
  speech?: Speech,
) {
  let scenes = 0;
  const phrase = (text: string, i: number) => {
    if (speech === undefined) return text;
    const words = speech.phrases[text];
    if (words === undefined)
      problems.push(
        `${where}options[${i}]: the dictionary of ${speech.lang} has no phrase "${text}"`,
      );
    return words ?? text;
  };
  return options.map((option, i) => {
    if ("number" in option)
      return shownNumber(
        numberText(option.number, `${where}options[${i}]`, problems),
        speech?.lang ?? "en",
      );
    if ("thing" in option) return capital(wordOf(option.thing as Thing, 1, speech?.lang ?? "en"));
    if ("text" in option) return option.text;
    if ("letter" in option) return option.letter;
    if ("truth" in option) return phrase(option.truth ? YES : NO, i);
    if ("undecided" in option) return phrase(UNDECIDED, i);
    return LETTERS[scenes++]!;
  });
}

/**
 * Whether a learner cannot tell two options apart: the same once normalized as a choice is,
 * roughly — NFKC, white space as one space, and lowercase.
 */
export function alike(a: string, b: string): boolean {
  const normal = (text: string) =>
    text.normalize("NFKC").replace(/\s+/gu, " ").trim().toLowerCase();
  return normal(a) === normal(b);
}

/** textsOf is what the texts of a scene are in the language of speech, those of its kind first. */
function textsOf(scene: unknown, { texts, scenes }: Speech): Readonly<Record<string, string>> {
  const own = scenes?.[String((scene as { kind?: unknown } | null)?.kind)];
  return own === undefined ? texts : { ...texts, ...own };
}

function drawn(
  path: string,
  scene: unknown,
  where: string,
  problems: string[],
  speech?: Speech,
  sheet?: Sheet,
): Drawn | undefined {
  try {
    const picture = draw(scene, {
      ...(speech && { lang: speech.lang, texts: textsOf(scene, speech) }),
      ...(sheet && { sheet }),
    });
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
  const numbers = task.options.every((option) => "number" in option);
  if (task.units && !numbers)
    problems.push(`${where}units: only five numbers are written with units`);
  if (numbers) {
    // optionTexts has told what is wrong with a number already.
    const values = task.options.map((option) =>
      "number" in option ? numberText(option.number, where, []) : "",
    );
    return {
      binding: "anywhere",
      check: {
        kind: "number",
        key: values[task.key]!,
        ...(task.units ? { units: task.units } : {}),
        trap_values: trapValues(values, task),
      },
    };
  }
  return {
    binding: "choice",
    options: texts,
    check: { kind: "choice", key: texts[task.key]!, trap_values: trapValues(texts, task) },
  };
}

/**
 * The picture of a task's scene options: pieces that fill a hole of the task's own picture are
 * drawn with its squares, so that a child can match a piece to the hole by size.
 */
export function choicesScene(options: readonly Scene[], scene: unknown): Scene {
  const unit = options.every((o) => o.kind === "pieces") ? unitOf(scene) : undefined;
  return { kind: "choices", options: [...options], ...(unit === undefined ? {} : { unit }) };
}

/**
 * The task of the module format a task of the source is, with the pictures it shows; with speech,
 * its options worded and its pictures drawn and said in that language.
 */
export function convertTask(
  placed: Placed,
  module: string,
  band: string,
  speech?: Speech,
): Converted {
  const { task, file, sheet } = placed;
  const where = `${file}: ${task.id}: `;
  const problems: string[] = [];
  const texts = optionTexts(task.options, where, problems, speech);
  texts.forEach((text, i) => {
    const same = texts.findIndex((other) => alike(other, text));
    if (same < i)
      problems.push(`${where}options[${i}]: reads as options[${same}], "${texts[same]}"`);
  });
  const pictures: Drawn[] = [];
  const statement: Yaml[] = [{ text: task.statement }];
  const solution: Yaml[] = [{ text: task.solution }];
  const add = (into: Yaml[], name: string, scene: unknown, member: string) => {
    const picture = drawn(
      `${PICTURES}/${name}.png`,
      scene,
      `${where}${member}`,
      problems,
      speech,
      sheet,
    );
    if (!picture) return;
    pictures.push(picture);
    into.push(part(picture));
  };
  if (task.show_picture) add(statement, task.id, task.scene, "scene");
  const scenes = choicesOf(task.options);
  if (scenes.length === 1)
    problems.push(`${where}options: a picture of choices draws two scenes or more`);
  if (scenes.length > 1)
    add(statement, `${task.id}-options`, choicesScene(scenes, task.scene), "options");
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
  return {
    id: task.id,
    yaml: document(value, comment),
    pictures,
    statement: task.statement,
    options: texts,
  };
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

/**
 * Every file a build writes, from the source in sourceFolder, for the module of band: the tasks the
 * author found good on their present text, or with all every task, whose problems it then returns
 * beside the files of those it could convert rather than refusing the build.
 */
export function build(sourceFolder: string, band: string, all = false): Output {
  const source = readSource(sourceFolder);
  const topics = new Map(source.tasks.map(({ task }) => [task.id, task.topic]));
  const verdicts = readReviews(sourceFolder, (id) => topics.get(id));
  const status = (placed: Placed) => statusOf(placed.task, verdicts);
  const files = new Map<string, Buffer>();
  const lock: Record<string, { svg_sha256: string; png_sha256: string }> = {};
  const problems: string[] = [];
  for (const placed of all ? source.tasks : source.tasks.filter((p) => status(p) === "good")) {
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
  if (problems.length > 0 && !all) throw new SourceError(problems);
  const sorted = Object.fromEntries(Object.entries(lock).sort(([a], [b]) => (a < b ? -1 : 1)));
  return {
    files: new Map([...files].sort(([a], [b]) => (a < b ? -1 : 1))),
    lock: `${JSON.stringify(sorted, null, 2)}\n`,
    dropped: source.tasks.filter((p) => status(p) === "drop"),
    problems,
  };
}

/** The folder of a module and of its source that holds the translations, a folder for each language. */
export const TRANSLATIONS = "translations";

/** The folder of media/ that holds the pictures a translation draws in its own words, by language. */
export const TRANSLATED_PICTURES = TRANSLATIONS;

/** The folders of a module the converter writes its tasks into, from its folder. */
export const OWNED_TASKS = ["tasks", `media/${PICTURES}`] as const;

/** The folders of a module the converter writes into, its translations' among them. */
export const OWNED = [...OWNED_TASKS, TRANSLATIONS, `media/${TRANSLATED_PICTURES}`] as const;

/** The first line of every task the converter writes, by which it knows the files it owns. */
export const MARK = "# Written by tools/tasks/convert.ts ";

/** Whether a file of the module, by its path from the module's folder, is the converter's. */
export function owned(moduleFolder: string, path: string): boolean {
  if (!path.startsWith("tasks/") && !path.startsWith(`${TRANSLATIONS}/`)) return true;
  // One descriptor for the check and the read, so that the file read is the file checked.
  const fd = openSync(join(moduleFolder, path), "r");
  try {
    if (!fstatSync(fd).isFile()) return false;
    const head = Buffer.alloc(Buffer.byteLength(MARK));
    const read = readSync(fd, head, 0, head.length, 0);
    return head.subarray(0, read).toString("utf8") === MARK;
  } finally {
    closeSync(fd);
  }
}

/**
 * What the owned folders hold, the converter's or not: of the tasks' folders the entries, a folder
 * among them, which is never a task's file; of the translations' every file at any depth.
 */
function present(moduleFolder: string): string[] {
  return OWNED.flatMap((folder) => {
    const path = join(moduleFolder, folder);
    if (!existsSync(path)) return [];
    if ((OWNED_TASKS as readonly string[]).includes(folder))
      return readdirSync(path).map((name) => `${folder}/${name}`);
    return readdirSync(path, { recursive: true, withFileTypes: true })
      .filter((entry) => !entry.isDirectory())
      .map((entry) => `${folder}/${join(entry.parentPath, entry.name).slice(path.length + 1)}`)
      .sort(byCode);
  });
}

/** Remove each folder below an owned folder of the module that holds nothing, deepest first. */
function prune(moduleFolder: string): void {
  for (const folder of OWNED) {
    const path = join(moduleFolder, folder);
    if (!existsSync(path) || folder === "tasks" || folder === `media/${PICTURES}`) continue;
    const folders = readdirSync(path, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(entry.parentPath, entry.name))
      .sort((a, b) => b.length - a.length);
    for (const inner of [...folders, path]) if (readdirSync(inner).length === 0) rmdirSync(inner);
  }
}

const listed = (moduleFolder: string) =>
  present(moduleFolder).filter((path) => owned(moduleFolder, path));

/** Each task written by hand whose path a task of the build would take. */
function taken(output: Output, moduleFolder: string): string[] {
  return present(moduleFolder)
    .filter((path) => output.files.has(path) && !owned(moduleFolder, path))
    .map((path) => `${path}: written by hand, and the source gives a task of its ID`);
}

/**
 * Write the files of a build into a folder, after removing the files the converter owns there; a
 * task written by hand stays.
 */
export function writeFiles(output: Output, folder: string): void {
  for (const path of listed(folder)) rmSync(join(folder, path), { recursive: true, force: true });
  prune(folder);
  for (const [path, bytes] of output.files) {
    const target = join(folder, path);
    mkdirSync(join(target, ".."), { recursive: true });
    writeFileSync(target, bytes);
  }
}

/**
 * Take the tasks the author dropped out of the files of their topics, and add their IDs to
 * retired.json, so that no task is ever given one of them again. A topic's file is written as the
 * writer of tasks writes it, JSON indented by two spaces.
 */
export function retire(dropped: readonly Placed[], sourceFolder: string): void {
  if (dropped.length === 0) return;
  const ids = new Set(dropped.map(({ task }) => task.id));
  for (const file of new Set(dropped.map((placed) => placed.file))) {
    const path = join(sourceFolder, file);
    const tasks = JSON.parse(readFileSync(path, "utf8")) as SourceTask[];
    writeFileSync(
      path,
      `${JSON.stringify(
        tasks.filter((task) => !ids.has(task.id)),
        null,
        2,
      )}\n`,
    );
  }
  const path = join(sourceFolder, "retired.json");
  const there = readIfThere(path);
  const retired = there === undefined ? [] : (JSON.parse(there.toString("utf8")) as string[]);
  writeFileSync(path, `${JSON.stringify([...retired, ...ids])}\n`);
}

/**
 * Write a build into the module's folder and the lock into the source's, after clearing the owned
 * folders, and retire the tasks the author dropped.
 */
export function write(output: Output, sourceFolder: string, moduleFolder: string): void {
  const problems = taken(output, moduleFolder);
  if (problems.length > 0) throw new SourceError(problems);
  writeFiles(output, moduleFolder);
  writeFileSync(join(sourceFolder, LOCK), output.lock);
  retire(output.dropped, sourceFolder);
}

/** What differs between a build and the files there are: each file missing, changed or not the build's. */
export function compare(output: Output, sourceFolder: string, moduleFolder: string): string[] {
  const problems = taken(output, moduleFolder);
  const hand = new Set(problems.map((problem) => problem.slice(0, problem.indexOf(":"))));
  const there = new Set(listed(moduleFolder));
  for (const [path, bytes] of output.files) {
    if (hand.has(path)) continue;
    if (!there.has(path)) problems.push(`${path}: missing; build the tasks again`);
    else if (!readFileSync(join(moduleFolder, path)).equals(bytes))
      problems.push(`${path}: not what the source gives; build the tasks again`);
    there.delete(path);
  }
  for (const path of [...there].sort(byCode))
    problems.push(`${path}: no task of the source writes it`);
  for (const { task, file } of output.dropped)
    problems.push(`${file}: ${task.id}: the author dropped it; build the tasks again to retire it`);
  const lock = join(sourceFolder, LOCK);
  if (readIfThere(lock)?.toString("utf8") !== output.lock)
    problems.push(`${LOCK}: not the sums of the pictures the source gives; build the tasks again`);
  return problems;
}

/**
 * A build with the module's translations: for each language its manifest names, the files of the
 * source's translation into it, of the tasks the build writes; a language whose source has no
 * dictionary, or whose files have problems, is refused, with every problem.
 */
export async function translated(
  output: Output,
  sourceFolder: string,
  moduleFolder: string,
  band: string,
): Promise<Output> {
  const languages = languagesOf(moduleFolder);
  if (languages.length === 0) return output;
  const module = readSource(sourceFolder).module;
  const written = new Set(
    [...output.files.keys()].flatMap((path) => /^tasks\/(.+)\.yaml$/.exec(path)?.[1] ?? []),
  );
  const files = new Map(output.files);
  const lock = JSON.parse(output.lock) as Record<string, unknown>;
  const problems: string[] = [];
  const w = await walks();
  for (const lang of languages) {
    const dictionary = readDictionary(sourceFolder, lang);
    if (dictionary === undefined) {
      problems.push(
        `${TRANSLATIONS}/${lang}.yaml: the manifest names ${lang}, and the source has no dictionary of it`,
      );
      continue;
    }
    const found = translationFiles(
      sourceFolder,
      moduleFolder,
      module,
      band,
      lang,
      dictionary,
      w,
      written,
    );
    problems.push(...found.problems);
    for (const [path, bytes] of found.files) files.set(path, bytes);
    Object.assign(lock, found.lock);
  }
  if (problems.length > 0) throw new SourceError(problems);
  const sorted = Object.fromEntries(Object.entries(lock).sort(([a], [b]) => byCode(a, b)));
  return {
    ...output,
    files: new Map([...files].sort(([a], [b]) => byCode(a, b))),
    lock: `${JSON.stringify(sorted, null, 2)}\n`,
  };
}

/** The problems of a build or a check, none when it is done; the status a run exits with. */
export async function main(
  args: readonly string[],
): Promise<{ problems: string[]; status: number }> {
  const check = args.includes("--check");
  const at = args.indexOf("--all");
  const all = at < 0 ? undefined : args[at + 1];
  const rest = args.filter((arg, i) => arg !== "--check" && (at < 0 || (i !== at && i !== at + 1)));
  if (rest.length !== 2 || (at >= 0 && (all === undefined || check)))
    return {
      problems: ["usage: convert.ts <source folder> <module folder> [--check | --all <folder>]"],
      status: 2,
    };
  const [sourceFolder, moduleFolder] = rest as [string, string];
  try {
    const band = bandOf(moduleFolder);
    const built = build(sourceFolder, band, all !== undefined);
    const output =
      all === undefined ? await translated(built, sourceFolder, moduleFolder, band) : built;
    if (all !== undefined) {
      writeFiles(output, all);
      return { problems: output.problems, status: output.problems.length === 0 ? 0 : 1 };
    }
    if (check) {
      const problems = compare(output, sourceFolder, moduleFolder);
      return { problems, status: problems.length === 0 ? 0 : 1 };
    }
    write(output, sourceFolder, moduleFolder);
    return { problems: [], status: 0 };
  } catch (error) {
    if (error instanceof TranslationError) return { problems: [error.message], status: 2 };
    if (!(error instanceof SourceError)) throw error;
    return { problems: [...error.problems], status: 1 };
  }
}

if (import.meta.main) {
  const { problems, status } = await main(process.argv.slice(2));
  for (const problem of problems) console.error(problem);
  process.exitCode = status;
}
