// The gate of a module's translation into a language: the only reader of a translation no one
// proofreads. It puts the translation into a copy of the module — the files the source's
// translation gives, or the module's own when it has no source of them —, names the language in the
// copy's manifest, and holds it to three checks:
//
//   - module-kit's: every file the translation owes and nothing else, each text at its place, and
//     every rule of a part on the part in the language, its leaks among them;
//   - the gate of widget kinds on each lesson and task on a widget in the language, so that a
//     translated scene proves the base's key and plays every step as the base's does;
//   - the words, text by text against the base's, by wording.ts, and each string of a scene that is
//     no word of its kind left as the base's.
//
//   node tools/tasks/translate.ts [--source <folder>] [--topic <topic> | --shared] [--skeleton] <module folder> <language>
//   node tools/tasks/translate.ts --all <modules folder> <sources folder>
//
// With --topic the gate holds the files of one topic of a module with a source — its lesson and its
// tasks —, so that a topic is checked while others are still being translated, and with --shared
// the files every topic shares; with neither, the whole language. --skeleton writes, for each file
// of the topic, or with no topic each file every topic shares, the source's file of its translation
// with the base's texts at their places, where there is none yet: what a translator starts from.
// --all gates each language every module's manifest names, and each language a source translates
// that its module's manifest does not name yet in what the source holds of it so far: the files
// every topic shares, and each topic whose texts it has. Each runs in a process of its own: the
// pictures drawn in the language take memory that is given back only as the process ends, some
// 7 GB for a module of a thousand tasks. The status is 0 when everything passes, 1 with each
// finding, 2 when the gate could not do its work.

import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, delimiter, dirname, join, relative } from "node:path";
import { parse, parseDocument, stringify, type YAMLSeq } from "yaml";
import { checkModule, installedWidgets, readShown, type Widgets } from "../widgets/gate.ts";
import { bandOf, owned, TRANSLATED_PICTURES, TRANSLATIONS } from "./convert.ts";
import { moduleKitOnPath } from "./gates/format.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { byCode, readIfThere, readSource, SourceError } from "./source.ts";
import {
  copied,
  type Dictionary,
  emptyDictionary,
  handFiles,
  languagesOf,
  partOf,
  placesOf,
  pointer,
  readDictionary,
  readTopic,
  type Terms,
  TranslationError,
  topicFile,
  topicOfFile,
  translationFiles,
  type Walks,
  walks,
} from "./translation.ts";
import {
  isSceneWord,
  SCENE_IDS,
  SCENE_VALUES,
  SCENE_WORDS,
  sceneIds,
  type Wording,
  wordingOf,
  wordsOf,
} from "./wording.ts";

/** What the gate holds: a module, the language, its source, a topic, and how it reaches the tools. */
export type Gated = {
  moduleFolder: string;
  lang: string;
  sourceFolder?: string | undefined;
  /** One topic's files, or with null the files every topic shares; every file when undefined. */
  topic?: string | null | undefined;
  w: Walks;
  bin: string;
  widgets?: Widgets | undefined;
};

/** The files of the module that hold a text, by their paths from its folder, translations aside. */
export function textFiles(moduleFolder: string): string[] {
  return readdirSync(moduleFolder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(moduleFolder, join(entry.parentPath, entry.name)))
    .filter((path) => !path.startsWith(`${TRANSLATIONS}/`) && partOf(path) !== undefined)
    .sort(byCode);
}

/** The explanation language of a module, by its manifest. */
function explanationOf(moduleFolder: string): string {
  const manifest = parse(readFileSync(join(moduleFolder, "manifest.yaml"), "utf8")) as {
    languages?: { explanation?: string };
  };
  return manifest.languages?.explanation ?? "en";
}

/** The source's translation, when it has one of lang: its dictionary is its mark. */
function staged(sourceFolder: string | undefined, lang: string): Dictionary | undefined {
  return sourceFolder === undefined ? undefined : readDictionary(sourceFolder, lang);
}

/** The files the translation gives, by their paths from the module's folder, and the problems of making them. */
function givenFiles(g: Gated, dictionary: Dictionary | undefined) {
  if (dictionary !== undefined && g.sourceFolder !== undefined) {
    const tasks = join(g.moduleFolder, "tasks");
    const written = new Set(
      (existsSync(tasks) ? readdirSync(tasks) : [])
        .filter((name) => owned(g.moduleFolder, `tasks/${name}`))
        .map((name) => name.slice(0, -".yaml".length)),
    );
    const module = readSource(g.sourceFolder).module;
    const found = translationFiles(
      g.sourceFolder,
      g.moduleFolder,
      module,
      bandOf(g.moduleFolder),
      g.lang,
      dictionary,
      g.w,
      written,
      g.topic,
    );
    return { files: found.files, problems: found.problems };
  }
  const files = new Map<string, Buffer>();
  for (const folder of [`${TRANSLATIONS}/${g.lang}`, `media/${TRANSLATED_PICTURES}/${g.lang}`]) {
    const root = join(g.moduleFolder, folder);
    if (!existsSync(root)) continue;
    for (const entry of readdirSync(root, { recursive: true, withFileTypes: true }))
      if (entry.isFile()) {
        const path = relative(g.moduleFolder, join(entry.parentPath, entry.name));
        files.set(path, readFileSync(join(g.moduleFolder, path)));
      }
  }
  return { files, problems: [] as string[] };
}

/**
 * The terms the topics of the source add to its dictionary, by the file of the module they hold: a
 * file of a topic takes its topic's alone, since a word one topic fixes may mean another thing in
 * another, and a file every topic shares takes none.
 */
export function topicTerms(g: Gated): (path: string) => Terms {
  const read = new Map<string, Terms>();
  return (path) => {
    const topic = g.sourceFolder === undefined ? undefined : topicOfFile(g.moduleFolder, path);
    if (topic === undefined) return [];
    if (!read.has(topic)) {
      try {
        read.set(topic, readTopic(g.sourceFolder!, topic, g.lang)?.terms ?? []);
      } catch (error) {
        if (!(error instanceof SourceError)) throw error;
        read.set(topic, []);
      }
    }
    return read.get(topic)!;
  };
}

const topicsOf = (sourceFolder: string) =>
  [...new Set(readSource(sourceFolder).tasks.map(({ task }) => task.topic))].sort(byCode);

/** The manifest of the module with lang among the languages of its translations. */
function naming(manifest: string, lang: string): string {
  // The document is edited in place, so that every other scalar keeps the quotes the format's
  // YAML asks of it, as "7.0.0".
  const doc = parseDocument(manifest);
  const named = (doc.getIn(["languages", "translations"]) as YAMLSeq | undefined)?.toJSON() ?? [];
  if ((named as string[]).includes(lang)) return manifest;
  doc.setIn(
    ["languages", "translations"],
    doc.createNode([...(named as string[]), lang], { flow: true }),
  );
  return doc.toString({ lineWidth: 0 });
}

/** A copy of the module in folder with the translation's files and the language named. */
function assemble(g: Gated, files: ReadonlyMap<string, Buffer>, folder: string): void {
  cpSync(g.moduleFolder, folder, {
    recursive: true,
    filter: (path) => {
      const at = relative(g.moduleFolder, path);
      return ![`${TRANSLATIONS}/${g.lang}`, `media/${TRANSLATED_PICTURES}/${g.lang}`].some(
        (owned) => at === owned || at.startsWith(`${owned}/`),
      );
    },
  });
  const manifest = join(folder, "manifest.yaml");
  writeFileSync(manifest, naming(readFileSync(manifest, "utf8"), g.lang));
  for (const [path, bytes] of files) {
    mkdirSync(join(folder, path, ".."), { recursive: true });
    writeFileSync(join(folder, path), bytes);
  }
}

/**
 * The lines of module-kit's check of the copy in folder, each with the path of its file from the
 * module's folder; the line that sums them up is none.
 */
export function moduleKitLines(output: string, folder: string): { path: string; line: string }[] {
  return output
    .split("\n")
    .filter((line) => line.trim() !== "" && !/refuses the module|breaks no rule/.test(line))
    .map((line) => {
      if (!line.startsWith(`${folder}/`))
        return { path: "", line: line.replace(`${folder}: `, "") };
      const rest = line.slice(folder.length + 1);
      return { path: rest.slice(0, rest.search(/[ :]/)), line: rest };
    });
}

/** Whether a file of the module, base or translation, belongs to the files the gate holds. */
function inScope(path: string, lang: string, scope: ReadonlySet<string>): boolean {
  const prefix = `${TRANSLATIONS}/${lang}/`;
  if (path.startsWith(prefix)) return scope.has(path.slice(prefix.length));
  if (path.startsWith(`media/${TRANSLATED_PICTURES}/`)) return scope.size > 0;
  return scope.has(path);
}

/** The findings of the words and the scenes of one file of the translation against its base. */
export function wordingFindings(
  base: unknown,
  translation: unknown,
  part: string,
  file: string,
  from: string,
  to: string,
  dictionary: Dictionary,
  terms: Terms,
  w: Walks,
  converted = false,
): string[] {
  const out: string[] = [];
  // Of a task the converter writes, the pictures' words and the options it words itself are
  // picture-kit's and the dictionary's, not the translator's: their ending and question marks are
  // picture-kit's to choose, «знак вопроса» for "?". A task written by hand repeats its words of a
  // picture, with their points.
  const freeOf = (at: readonly (string | number)[]) => {
    const alt = at.at(-1) === "alt";
    return { ending: converted && (alt || at.includes("options")), signs: alt };
  };
  const say = (at: (string | number)[], found: readonly Wording[]) => {
    for (const { rule, message } of found) out.push(`${file} ${pointer(at)}: ${rule}: ${message}`);
  };
  const skeleton = w.skeletonOf(base, part);
  for (const place of placesOf(skeleton, translation)) {
    if (place.mark === "text") {
      const bases = Array.isArray(place.base) ? place.base : [place.base];
      const given = Array.isArray(place.given) ? place.given : [place.given];
      bases.forEach((text, i) => {
        if (typeof text === "string" && typeof given[i] === "string" && text !== "")
          say(
            Array.isArray(place.base) ? [...place.at, i] : place.at,
            wordingOf(text, given[i] as string, from, to, dictionary, terms, freeOf(place.at)),
          );
      });
    } else if (place.mark === "words" && Array.isArray(place.given)) {
      const leaks = place.at.at(-1) === "leak_phrases";
      say(place.at, wordsOf(place.base as string[], place.given as string[], from, to, leaks));
    } else if (place.mark === "strings") {
      for (const id of sceneIds(place.base, place.given))
        out.push(
          `${file} ${pointer([...place.at, ...id.split("/")])}: translation.scene: changes a string that is no word the kind draws (one under ${[...SCENE_WORDS].join(", ")}, a node mark's letter, the letters of things alike, the names of the boxes of spread, who and what of plans, none under ${[...SCENE_IDS].join(", ")} and not ${[...SCENE_VALUES].join(", ")}): an ID, a reference or a value of the scene stays the base's`,
        );
      for (const leaf of sceneWords(place.base, place.given))
        say(
          [...place.at, ...leaf.at],
          wordingOf(leaf.base, leaf.given, from, to, dictionary, terms),
        );
    }
  }
  return out;
}

/** The words of a scene, base and translated, each at its place, as isSceneWord tells them. */
function sceneWords(base: unknown, given: unknown, at: string[] = []) {
  const out: { at: string[]; base: string; given: string }[] = [];
  if (typeof base === "string") {
    if (isSceneWord(at) && typeof given === "string") out.push({ at, base, given });
    return out;
  }
  if (Array.isArray(base))
    base.forEach((inner, i) => {
      out.push(
        ...sceneWords(inner, Array.isArray(given) ? given[i] : undefined, [...at, String(i)]),
      );
    });
  else if (typeof base === "object" && base !== null)
    for (const [key, inner] of Object.entries(base))
      out.push(
        ...sceneWords(inner, (given as Record<string, unknown> | undefined)?.[key], [...at, key]),
      );
  return out;
}

/** The findings of the gate of widget kinds on the lessons and tasks of scope in the language. */
async function widgetFindings(
  g: Gated,
  scope: ReadonlySet<string>,
  inLanguage: ReadonlyMap<string, unknown>,
): Promise<string[]> {
  const files = [...scope].filter((path) => inLanguage.has(path));
  if (files.length === 0) return [];
  const root = mkdtempSync(join(tmpdir(), "translate-widgets-"));
  try {
    const folder = join(root, basename(g.moduleFolder));
    // The kinds' handles, which a step's hint names, are the module's files of widgets/.
    if (existsSync(join(g.moduleFolder, "widgets")))
      cpSync(join(g.moduleFolder, "widgets"), join(folder, "widgets"), { recursive: true });
    for (const path of files) {
      mkdirSync(join(folder, path, ".."), { recursive: true });
      writeFileSync(
        join(folder, path),
        stringify(inLanguage.get(path), { lineWidth: 0, aliasDuplicateObjects: false }),
      );
    }
    const widgets = g.widgets ?? installedWidgets();
    const findings = await checkModule(folder, widgets, new Map(), false, readShown());
    return findings
      .filter((f) => f.rule !== "widget.files" && f.rule !== "widget.shown")
      .map((f) => `${TRANSLATIONS}/${g.lang}/${f.where}: ${f.rule}: ${f.message}`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/** Whether a module's file holds a widget the gate of widget kinds plays: a lesson's or a task's. */
function hasWidget(value: unknown): boolean {
  const v = value as { widget?: unknown; segments?: { interactive?: unknown }[] };
  return v.widget !== undefined || (v.segments ?? []).some((s) => s.interactive !== undefined);
}

/**
 * The translation of every file outside scope added to files, so that module-kit finds the
 * language whole and holds every rule of a part on the parts in it — it holds none on a language
 * with a file missing: the source's own where it has one, and the base's texts where none is
 * written yet. What module-kit finds outside scope is not the gate's to tell.
 */
function wholeAround(g: Gated, files: Map<string, Buffer>, scope: ReadonlySet<string>): void {
  const module = readSource(g.sourceFolder!).module;
  for (const path of textFiles(g.moduleFolder)) {
    const at = `${TRANSLATIONS}/${g.lang}/${path}`;
    if (scope.has(path) || files.has(at)) continue;
    const own = readIfThere(join(g.sourceFolder!, at));
    if (own !== undefined) {
      files.set(at, copied(module, g.lang, path, own));
      continue;
    }
    const base = parse(readFileSync(join(g.moduleFolder, path), "utf8")) as unknown;
    const texts = g.w.textsOf(g.w.skeletonOf(base, partOf(path)!));
    if (texts !== undefined) files.set(at, Buffer.from(editable(texts)));
  }
}

/** Every finding of the gate on a module's translation into a language. */
export async function gate(g: Gated): Promise<string[]> {
  const dictionary = staged(g.sourceFolder, g.lang);
  const out: string[] = [];
  if (g.topic !== undefined && (dictionary === undefined || g.sourceFolder === undefined))
    throw new SourceError([
      `--topic holds a topic of a source's translation, and ${g.lang} has none`,
    ]);
  const { files, problems } = givenFiles(g, dictionary);
  out.push(...problems.map((p) => `sources/${basename(g.moduleFolder)}/${p}`));
  const all = textFiles(g.moduleFolder);
  const scope = new Set(
    g.topic === undefined
      ? all
      : all.filter((path) => topicOfFile(g.moduleFolder, path) === (g.topic ?? undefined)),
  );
  if (g.topic !== undefined) wholeAround(g, files, scope);
  const root = mkdtempSync(join(tmpdir(), "translate-"));
  try {
    const folder = join(root, basename(g.moduleFolder));
    assemble(g, files, folder);
    const run = spawnSync(g.bin, ["check", folder], { encoding: "utf8" });
    if (run.status !== 0 && run.status !== 1)
      throw new SourceError([
        `module-kit could not check the module: ${run.error?.message ?? `exit ${run.status}`}`,
      ]);
    for (const { path, line } of moduleKitLines(`${run.stdout ?? ""}${run.stderr ?? ""}`, folder))
      if (g.topic === undefined || (path !== "" && inScope(path, g.lang, scope))) out.push(line);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
  const from = explanationOf(g.moduleFolder);
  const termsOf = topicTerms(g);
  const inLanguage = new Map<string, unknown>();
  for (const path of scope) {
    const bytes = files.get(`${TRANSLATIONS}/${g.lang}/${path}`);
    if (bytes === undefined) continue;
    const base = parse(readFileSync(join(g.moduleFolder, path), "utf8")) as unknown;
    let translation: unknown;
    try {
      translation = parse(bytes.toString("utf8"));
    } catch {
      continue;
    }
    const part = partOf(path)!;
    const skeleton = g.w.skeletonOf(base, part);
    if (g.w.problemsOf(skeleton, translation).length > 0) continue;
    out.push(
      ...wordingFindings(
        base,
        translation,
        part,
        `${TRANSLATIONS}/${g.lang}/${path}`,
        from,
        g.lang,
        dictionary ?? emptyDictionary(g.lang),
        termsOf(path),
        g.w,
        partOf(path) === "task" && owned(g.moduleFolder, path),
      ),
    );
    if (hasWidget(base)) inLanguage.set(path, g.w.translatedOf(base, skeleton, translation, part));
  }
  out.push(...(await widgetFindings(g, scope, inLanguage)));
  return [...new Set(out)];
}

/** The texts of a task of the source as its topic's file of a translation holds them: its own. */
export function sourceTexts(task: SourceTask) {
  return {
    statement: task.statement,
    ...(task.facts ? { facts: task.facts } : {}),
    unknown: task.unknown,
    leading_question: task.leading_question,
    simpler_case: task.simpler_case,
    solution: task.solution,
    ...(task.units ? { units: task.units } : {}),
    leak_phrases: task.leak_phrases,
    traps: task.traps.map((trap) => (trap === null ? null : { text: trap.text })),
    ...(task.options.some((option) => "text" in option)
      ? { options: task.options.map((option) => ("text" in option ? option.text : null)) }
      : {}),
  };
}

/** YAML a translator edits: each string in double quotes, so that no text is read as anything else. */
export const editable = (value: unknown) =>
  stringify(value, {
    lineWidth: 0,
    aliasDuplicateObjects: false,
    defaultStringType: "QUOTE_DOUBLE",
    defaultKeyType: "PLAIN",
  });

/**
 * Write the files a translator starts from, where the source has none yet, and give their paths
 * from the source's folder: of a topic, its lesson's and its hand-written tasks' files at their
 * paths, and its tasks' texts in its topic's file; with no topic, the files every topic shares.
 */
export function skeletons(
  sourceFolder: string,
  moduleFolder: string,
  lang: string,
  w: Walks,
  topic?: string,
): string[] {
  const written: string[] = [];
  const there = new Set(handFiles(sourceFolder, lang));
  for (const path of textFiles(moduleFolder)) {
    if (topicOfFile(moduleFolder, path) !== topic || there.has(path)) continue;
    if (partOf(path) === "task" && owned(moduleFolder, path)) continue;
    const base = parse(readFileSync(join(moduleFolder, path), "utf8")) as unknown;
    const texts = w.textsOf(w.skeletonOf(base, partOf(path)!));
    if (texts === undefined) continue;
    const target = join(sourceFolder, TRANSLATIONS, lang, path);
    mkdirSync(join(target, ".."), { recursive: true });
    writeFileSync(target, editable(texts));
    written.push(`${TRANSLATIONS}/${lang}/${path}`);
  }
  if (
    topic !== undefined &&
    readIfThere(join(sourceFolder, topicFile(topic, lang))) === undefined
  ) {
    const tasks = readSource(sourceFolder)
      .tasks.filter(
        ({ task }) =>
          task.topic === topic && existsSync(join(moduleFolder, "tasks", `${task.id}.yaml`)),
      )
      .map(({ task }) => [task.id, sourceTexts(task)] as const);
    writeFileSync(
      join(sourceFolder, topicFile(topic, lang)),
      `${JSON.stringify({ terms: [], tasks: Object.fromEntries(tasks) }, null, 2)}\n`,
    );
    written.push(topicFile(topic, lang));
  }
  return written;
}

/** The languages a source translates its module into: each that has a dictionary. */
export function stagedLanguages(sourceFolder: string): string[] {
  const root = join(sourceFolder, TRANSLATIONS);
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .filter((name) => /^[a-z]{2,3}(?:-[A-Za-z0-9]+)*\.yaml$/.test(name))
    .map((name) => name.slice(0, -".yaml".length))
    .sort(byCode);
}

/** The topics of a source whose texts in lang it holds: those a translation has begun. */
export function startedTopics(sourceFolder: string, lang: string): string[] {
  return topicsOf(sourceFolder).filter((topic) =>
    existsSync(join(sourceFolder, topicFile(topic, lang))),
  );
}

const USAGE = [
  "usage: node tools/tasks/translate.ts [--source <folder>] [--topic <topic> | --shared] [--skeleton] <module folder> <language>",
  "       node tools/tasks/translate.ts --all <modules folder> <sources folder>",
];

/** The arguments of each run of --all: a language a manifest names whole, one only staged in parts. */
function runsOf(modules: string, sources: string): string[][] {
  return readdirSync(modules)
    .sort(byCode)
    .flatMap((name) => {
      const module = join(modules, name);
      const source = join(sources, name);
      const held = existsSync(source);
      const named = languagesOf(module);
      const from = held ? ["--source", source] : [];
      const whole = named.map((lang) => [...from, module, lang]);
      if (!held) return whole;
      const parts = stagedLanguages(source)
        .filter((lang) => !named.includes(lang))
        .flatMap((lang) => [
          [...from, "--shared", module, lang],
          ...startedTopics(source, lang).map((topic) => [...from, "--topic", topic, module, lang]),
        ]);
      return [...whole, ...parts];
    });
}

/** Each run in a process of its own, one after another, with this module-kit first on its PATH. */
function apart(runs: readonly string[][], bin: string) {
  const env = { ...process.env, PATH: `${dirname(bin)}${delimiter}${process.env.PATH ?? ""}` };
  const lines = (text: string) => text.split("\n").filter((line) => line !== "");
  const out: string[] = [];
  const err: string[] = [];
  let status = 0;
  for (const args of runs) {
    const run = spawnSync(process.execPath, [import.meta.filename, ...args], {
      encoding: "utf8",
      env,
      maxBuffer: 2 ** 28,
    });
    out.push(...lines(run.stdout ?? ""));
    err.push(...lines(run.stderr ?? ""));
    if (run.status !== 0 && run.status !== 1)
      err.push(`${args.join(" ")}: ${run.error?.message ?? run.signal ?? `exit ${run.status}`}`);
    status = Math.max(status, run.status ?? 2);
  }
  return { out, err, status };
}

/** The command: its output, its errors and the status it exits with. */
export async function main(
  args: readonly string[],
  options: { w?: Walks; bin?: string; widgets?: Widgets } = {},
): Promise<{ out: string[]; err: string[]; status: number }> {
  let source: string | undefined;
  let topic: string | null | undefined;
  let skeleton = false;
  let every = false;
  const rest: string[] = [];
  for (let at = 0; at < args.length; at++) {
    const arg = args[at]!;
    if (arg === "--source" && at + 1 < args.length) source = args[++at];
    else if (arg === "--topic" && at + 1 < args.length) topic = args[++at];
    else if (arg === "--shared" && topic === undefined) topic = null;
    else if (arg === "--skeleton") skeleton = true;
    else if (arg === "--all") every = true;
    else if (arg.startsWith("-")) return { out: [], err: USAGE, status: 2 };
    else rest.push(arg);
  }
  if (rest.length !== 2 || (every && (source !== undefined || topic !== undefined || skeleton)))
    return { out: [], err: USAGE, status: 2 };
  try {
    const w = options.w ?? (await walks());
    if (skeleton) {
      if (source === undefined)
        return {
          out: [],
          err: ["--skeleton writes into a source: name it by --source"],
          status: 2,
        };
      return {
        out: skeletons(source, rest[0]!, rest[1]!, w, topic ?? undefined),
        err: [],
        status: 0,
      };
    }
    const bin = options.bin ?? moduleKitOnPath();
    if (bin === undefined)
      return {
        out: [],
        err: ["module-kit is not on the PATH: the stage toolchain-core installs it"],
        status: 2,
      };
    if (every) return apart(runsOf(rest[0]!, rest[1]!), bin);
    const run = {
      moduleFolder: rest[0]!,
      lang: rest[1]!,
      sourceFolder: source,
      topic,
      w,
      bin,
      widgets: options.widgets,
    };
    const findings = await gate(run);
    const what = `${run.moduleFolder} ${run.lang}${topic === null ? " shared" : topic ? ` ${topic}` : ""}`;
    if (findings.length === 0)
      return { out: [`${what}: the translation passes`], err: [], status: 0 };
    return { out: [], err: findings.map((f) => `${what}: ${f}`), status: 1 };
  } catch (error) {
    if (error instanceof SourceError) return { out: [], err: [...error.problems], status: 2 };
    if (error instanceof TranslationError) return { out: [], err: [error.message], status: 2 };
    throw error;
  }
}

if (import.meta.main) {
  const { out, err, status } = await main(process.argv.slice(2));
  for (const line of out) console.log(line);
  for (const line of err) console.error(line);
  process.exitCode = status;
}
