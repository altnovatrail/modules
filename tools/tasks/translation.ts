// The translations of a module with a source: the texts of the module in one more language, which
// the converter writes into the module's translations/<language>/ once its manifest names the
// language, as the module format lays a translation out. What it writes comes from the source:
//
//   sources/<module>/translations/<language>.yaml         the dictionary of the language
//   sources/<module>/translations/<language>/<path>       a translation of a file the module's
//                                                         authors write by hand, at its path
//   sources/<module>/topics/<topic>.<language>.json       the texts of the topic's tasks, by ID
//
// A task of the source is converted twice, in its own words and in the language's, and its
// translation is the texts of the second at their places in the first; a picture whose drawing
// differs in the language, not only in its words for the screen reader, gets a file of its own. The
// places of the texts, the shape of a translation and the part in a language are the module
// format's, by the walks of spec's format-check, which the spec submodule holds at its tag.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { Ajv2020 } from "ajv/dist/2020.js";
import { parse } from "yaml";
import {
  convertTask,
  type Drawn,
  PICTURES,
  type Speech,
  TRANSLATED_PICTURES,
  TRANSLATIONS,
} from "./convert.ts";
import { ZOOM } from "./render.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { byCode, type Placed, readIfThere, readSource, SourceError, said } from "./source.ts";
import { document, type Yaml } from "./yaml.ts";

/** The repository's root, whose spec/ holds the module format at spec's tag. */
const ROOT = join(import.meta.dirname, "..", "..");

/** The schema of a module's part by the path of its file in the module, or none for a file of no text. */
export function partOf(path: string): string | undefined {
  if (/^tasks\/[^/]+\.yaml$/.test(path)) return "task";
  if (/^lessons\/[^/]+\.yaml$/.test(path)) return "lesson";
  const name = /^([a-z-]+)\.yaml$/.exec(path)?.[1];
  const parts = [
    "manifest",
    "skill-graph",
    "traps",
    "techniques",
    "classes",
    "memo",
    "reading-list",
  ];
  return name !== undefined && parts.includes(name) ? name : undefined;
}

/** What translations cannot do: a status 2, not a refusal. */
export class TranslationError extends Error {}

/** A place of a text in a part: its mark, the base's value there, and what a translation gives. */
export type Place = { at: (string | number)[]; mark: string; base: unknown; given: unknown };

/** The walks of a part by the marks of the format's schemas, spec's format-check's. */
export type Walks = {
  /** The skeleton of the text places of a part of the module, by the part's name. */
  skeletonOf(base: unknown, part: string): unknown;
  /** The texts of a skeleton as a translation holds them: the base's own, where a translator starts. */
  textsOf(skeleton: unknown): unknown;
  /** The part in the language of a translation that passed problemsOf. */
  translatedOf(base: unknown, skeleton: unknown, translation: unknown, part: string): unknown;
  /** What is wrong with a translation against its base's skeleton, each at a JSON Pointer. */
  problemsOf(skeleton: unknown, translation: unknown): { at: string; message: string }[];
};

type FormatCheck = {
  skeletonOf(base: unknown, schemaName: string, ctx: unknown): unknown;
  textsOf(skeleton: unknown): unknown;
  translatedOf(base: unknown, skeleton: unknown, translation: unknown, part: string): unknown;
  translationProblems(skeleton: unknown, translation: unknown): { at: string; message: string }[];
};
type Schemas = {
  readSchema(root: string, name: string): { name: string };
  compileSchemas(schemas: readonly { name: string }[]): { schemaAt: unknown };
};

const walksBySpec = new Map<string, Walks>();

/**
 * The walks of the format at spec, the spec submodule by default: its format-check, with the
 * schemas of its format/schemas/ read once.
 */
export async function walks(spec = join(ROOT, "spec")): Promise<Walks> {
  const known = walksBySpec.get(spec);
  if (known !== undefined) return known;
  const tools = join(spec, "tools", "format-check");
  if (!existsSync(join(tools, "translations.mjs")))
    throw new TranslationError(
      `${tools}/translations.mjs: spec at its tag has no walks of translations; the format 0.10 brings them`,
    );
  const check = (await import(pathToFileURL(join(tools, "translations.mjs")).href)) as FormatCheck;
  const schemas = (await import(pathToFileURL(join(tools, "schemas.mjs")).href)) as Schemas;
  const names = readdirSync(join(spec, "format", "schemas"))
    .filter((name) => name.endsWith(".schema.json"))
    .sort(byCode);
  const read = names.map((name) => schemas.readSchema(spec, name));
  const { schemaAt } = schemas.compileSchemas(read);
  const ctx = { byName: new Map(read.map((schema) => [schema.name, schema])), schemaAt };
  const found: Walks = {
    skeletonOf: (base, part) => check.skeletonOf(base, `${part}.schema.json`, ctx),
    textsOf: (skeleton) => check.textsOf(skeleton),
    translatedOf: (base, skeleton, translation, part) =>
      check.translatedOf(base, skeleton, translation, part),
    problemsOf: (skeleton, translation) => check.translationProblems(skeleton, translation),
  };
  walksBySpec.set(spec, found);
  return found;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isPlace = (node: unknown): node is { mark: string; value: unknown } =>
  isObject(node) &&
  typeof node.mark === "string" &&
  "value" in node &&
  Object.keys(node).length === 2;

/**
 * Every text place of a skeleton, with what the translation gives there, in the order of the base;
 * a place the translation does not reach is given undefined.
 */
export function placesOf(skeleton: unknown, translation: unknown, at: (string | number)[] = []) {
  const out: Place[] = [];
  if (skeleton === undefined || typeof skeleton === "symbol") return out;
  if (Array.isArray(skeleton)) {
    skeleton.forEach((inner, i) => {
      const given = Array.isArray(translation) ? translation[i] : undefined;
      out.push(...placesOf(inner, given, [...at, i]));
    });
    return out;
  }
  if (isPlace(skeleton))
    return [{ at, mark: skeleton.mark, base: skeleton.value, given: translation }];
  if (!isObject(skeleton)) return out;
  for (const [key, inner] of Object.entries(skeleton)) {
    const given = isObject(translation) ? translation[key] : undefined;
    out.push(...placesOf(inner, given, [...at, key]));
  }
  return out;
}

/** A JSON Pointer of a place. */
export const pointer = (at: readonly (string | number)[]) =>
  `#${at.map((key) => `/${String(key).replaceAll("~", "~0").replaceAll("/", "~1")}`).join("")}`;

/** A module's translation into a language: its dictionary, as its schema says. */
export type Terms = { base: string[]; words: string[]; except?: string[] }[];
export type Dictionary = {
  phrases: Record<string, string>;
  pictures: Record<string, string>;
  scenes?: Record<string, Record<string, string>>;
  terms: Terms;
  limits: { ratio: number; slack: number };
};

/** A topic's file of a translation: its terms and the texts of its tasks by ID. */
export type TaskTexts = {
  statement: string;
  facts?: string[];
  unknown: string;
  leading_question: string;
  simpler_case: string;
  solution: string;
  units?: string[];
  leak_phrases: string[];
  traps: ({ text: string } | null)[];
  options?: (string | null)[];
};
export type TopicTexts = { terms: Terms; tasks: Record<string, TaskTexts> };

const SCHEMA = JSON.parse(
  readFileSync(join(import.meta.dirname, "schema", "translation.schema.json"), "utf8"),
);
const ajv = new Ajv2020({ allErrors: true });
ajv.addSchema(SCHEMA, "translation");
const validDictionary = ajv.compile({ $ref: "translation#/$defs/dictionary" });
const validTopic = ajv.compile({ $ref: "translation#/$defs/topic" });

/**
 * The limits of length a dictionary sets when the module has none, by the language a text is
 * translated into: English says with an article and a preposition what Russian says by a form.
 */
export const LIMITS: Readonly<Record<string, Dictionary["limits"]>> = {
  ru: { ratio: 1.25, slack: 2 },
  en: { ratio: 1.6, slack: 3 },
};

/** A dictionary for a module with none: no phrases, pictures or terms, the language's limits. */
export function emptyDictionary(lang: string): Dictionary {
  return { phrases: {}, pictures: {}, terms: [], limits: LIMITS[lang] ?? { ratio: 1.6, slack: 3 } };
}

/** The dictionary of a source's translation into lang, translations/<lang>.yaml; none when it has none. */
export function readDictionary(sourceFolder: string, lang: string): Dictionary | undefined {
  const file = `${TRANSLATIONS}/${lang}.yaml`;
  const bytes = readIfThere(join(sourceFolder, file));
  if (bytes === undefined) return undefined;
  const value: unknown = parse(bytes.toString("utf8"));
  if (!validDictionary(value))
    throw new SourceError((validDictionary.errors ?? []).map((e) => `${file}: ${said(e)}`));
  return value as Dictionary;
}

/** The file of a topic's texts in lang, from the source's folder. */
export const topicFile = (topic: string, lang: string) => `topics/${topic}.${lang}.json`;

/** A topic's texts in lang, or none when the source has no file of them. */
export function readTopic(
  sourceFolder: string,
  topic: string,
  lang: string,
): TopicTexts | undefined {
  const file = topicFile(topic, lang);
  const bytes = readIfThere(join(sourceFolder, file));
  if (bytes === undefined) return undefined;
  let value: unknown;
  try {
    value = JSON.parse(bytes.toString("utf8"));
  } catch (error) {
    throw new SourceError([`${file}: ${(error as Error).message}`]);
  }
  if (!validTopic(value))
    throw new SourceError((validTopic.errors ?? []).map((e) => `${file}: ${said(e)}`));
  return value as TopicTexts;
}

/**
 * The source's task with the texts of the language in place of its own: refused, with every
 * problem, where the texts do not match the task — a member the task has and the texts lack, or
 * the other way round, or traps or options not as many as the task's.
 */
export function inLanguage(task: SourceTask, texts: TaskTexts, where: string): SourceTask {
  const problems: string[] = [];
  const both = (member: "facts" | "units") => {
    if ((task[member] === undefined) !== (texts[member] === undefined))
      problems.push(
        `${where}${member}: ${task[member] === undefined ? "the task has none" : "the task has them, and the texts lack them"}`,
      );
  };
  both("facts");
  both("units");
  if (task.facts && texts.facts && texts.facts.length !== task.facts.length)
    problems.push(`${where}facts: ${task.facts.length} facts, as the task has`);
  if (task.leak_phrases.length > 0 !== texts.leak_phrases.length > 0)
    problems.push(
      `${where}leak_phrases: ${task.leak_phrases.length > 0 ? "the task has them, and the texts give none" : "none, as the task has none"}`,
    );
  if (texts.traps.length !== task.traps.length)
    problems.push(`${where}traps: ${task.traps.length} traps, as the task has, null where its is`);
  task.traps.forEach((trap, i) => {
    if ((trap === null) !== (texts.traps[i] === null))
      problems.push(
        `${where}traps[${i}]: ${trap === null ? "null, as the task's" : "the text of the task's trap"}`,
      );
  });
  const textOptions = task.options.map((option) => "text" in option);
  if (textOptions.some(Boolean) || texts.options !== undefined) {
    const given = texts.options ?? [];
    if (given.length !== task.options.length)
      problems.push(
        `${where}options: ${task.options.length} options, as the task has, null where its is no text`,
      );
    textOptions.forEach((isText, i) => {
      if (isText !== (typeof given[i] === "string"))
        problems.push(
          `${where}options[${i}]: ${isText ? "the words of the task's text option" : "null: the converter words this option"}`,
        );
    });
  }
  if (problems.length > 0) throw new SourceError(problems);
  return {
    ...task,
    statement: texts.statement,
    ...(texts.facts ? { facts: texts.facts } : {}),
    unknown: texts.unknown,
    leading_question: texts.leading_question,
    simpler_case: texts.simpler_case,
    solution: texts.solution,
    // Forms of a word that do not change, «фото», are one unit.
    ...(texts.units ? { units: [...new Set(texts.units)] } : {}),
    leak_phrases: texts.leak_phrases,
    traps: task.traps.map((trap, i) =>
      trap === null ? null : { ...trap, text: texts.traps[i]!.text },
    ),
    options: task.options.map((option, i) =>
      "text" in option ? { ...option, text: texts.options![i]! } : option,
    ),
  };
}

const sha256 = (bytes: string | Uint8Array) => createHash("sha256").update(bytes).digest("hex");

/** An SVG without its words for the screen reader: what the eye sees of it. */
const seen = (svg: string) => svg.replace(/<title>[\s\S]*?<\/title>/g, "");

/** The path, from media/, of a picture a translation into lang draws of its own. */
export const ownPicture = (lang: string, path: string) =>
  `${TRANSLATED_PICTURES}/${lang}/${path.slice(`${PICTURES}/`.length)}`;

/** A task's translation: the file at translations/<lang>/tasks/<id>.yaml and the pictures of its own. */
export type TaskTranslation = { yaml: string; pictures: Drawn[] };

/**
 * The translation of a task of the source into the language of speech, from its texts in that
 * language: the texts of the task converted in the language at the places of the task converted in
 * its own, and a picture of its own where the language draws it differently.
 */
export function translateTask(
  placed: Placed,
  texts: TaskTexts,
  module: string,
  band: string,
  speech: Speech,
  w: Walks,
): TaskTranslation {
  const where = `${topicFile(placed.task.topic, speech.lang)}: ${placed.task.id}: `;
  const base = convertTask(placed, module, band);
  const translated = convertTask(
    { ...placed, task: inLanguage(placed.task, texts, where) },
    module,
    band,
    speech,
  );
  const baseValue = parse(base.yaml) as unknown;
  const value = parse(translated.yaml) as unknown;
  const out = w.textsOf(w.skeletonOf(value, "task")) as Record<string, Yaml>;
  const own = new Map<string, Drawn>();
  translated.pictures.forEach((picture, i) => {
    const before = base.pictures[i]!;
    if (seen(picture.svg) !== seen(before.svg))
      own.set(picture.path, { ...picture, path: ownPicture(speech.lang, picture.path) });
  });
  for (const member of ["statement", "solution"] as const) {
    const pieces = (baseValue as Record<string, { picture?: string }[]>)[member]!;
    pieces.forEach((piece, i) => {
      const drawn = piece.picture === undefined ? undefined : own.get(piece.picture);
      if (drawn === undefined) return;
      const given = (out[member] as Record<string, Yaml>[])[i]!;
      (out[member] as Record<string, Yaml>[])[i] = {
        ...given,
        picture: drawn.path,
        width: Math.round(drawn.width / ZOOM),
        height: Math.round(drawn.height / ZOOM),
      };
    });
  }
  const comment = [
    `Written by tools/tasks/convert.ts from sources/${module}/${topicFile(placed.task.topic, speech.lang)}:`,
    "edit the source and build again, never this file.",
  ];
  return { yaml: document(out, comment), pictures: [...own.values()] };
}

/** The files a source holds of its translation into lang written by hand, by their paths there. */
export function handFiles(sourceFolder: string, lang: string): string[] {
  const root = join(sourceFolder, TRANSLATIONS, lang);
  if (!existsSync(root)) return [];
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort(byCode);
}

/** The first lines of a translation the converter copies from the source. */
export function copied(module: string, lang: string, path: string, bytes: Buffer): Buffer {
  const head = [
    `# Written by tools/tasks/convert.ts from sources/${module}/${TRANSLATIONS}/${lang}/${path}:`,
    "# edit the source and build again, never this file.",
    "",
  ].join("\n");
  return Buffer.concat([Buffer.from(head), bytes]);
}

/**
 * The topic of a file of the module, by its path: of a lesson its first skill, of a task its first
 * primary skill; none for a file every topic shares.
 */
export function topicOfFile(moduleFolder: string, path: string): string | undefined {
  const part = partOf(path);
  if (part !== "task" && part !== "lesson") return undefined;
  const bytes = readIfThere(join(moduleFolder, path));
  if (bytes === undefined) return undefined;
  const value = parse(bytes.toString("utf8")) as {
    skills?: string[] | { primary?: string[] };
  };
  const skills = Array.isArray(value.skills) ? value.skills : value.skills?.primary;
  return skills?.[0];
}

/** What translationFiles writes: each file by its path from the module's folder, the lock's sums of its pictures, and the problems. */
export type Translated = {
  files: Map<string, Buffer>;
  lock: Record<string, { svg_sha256: string; png_sha256: string }>;
  problems: string[];
};

/**
 * The files of the module's translation into lang, from the source: the translations written by
 * hand, copied, and a translation of every task the build writes, from its topic's texts; with
 * topic, only the files of that topic, and with null only the files every topic shares. A task the
 * build writes that its topic's texts lack, and a text of a task that is no task of its topic, are
 * problems.
 */
export function translationFiles(
  sourceFolder: string,
  moduleFolder: string,
  module: string,
  band: string,
  lang: string,
  dictionary: Dictionary,
  w: Walks,
  written: ReadonlySet<string>,
  topic?: string | null,
): Translated {
  const out: Translated = { files: new Map(), lock: {}, problems: [] };
  for (const path of handFiles(sourceFolder, lang)) {
    if (partOf(path) === undefined) {
      out.problems.push(`${TRANSLATIONS}/${lang}/${path}: no part of a module is at this path`);
      continue;
    }
    if (topic !== undefined && topicOfFile(moduleFolder, path) !== (topic ?? undefined)) continue;
    const bytes = readFileSync(join(sourceFolder, TRANSLATIONS, lang, path));
    out.files.set(`${TRANSLATIONS}/${lang}/${path}`, copied(module, lang, path, bytes));
  }
  const speech: Speech = {
    lang: lang as Speech["lang"],
    texts: dictionary.pictures,
    ...(dictionary.scenes && { scenes: dictionary.scenes }),
    phrases: dictionary.phrases,
  };
  const source = readSource(sourceFolder);
  const topics = [...new Set(source.tasks.map(({ task }) => task.topic))].sort(byCode);
  for (const name of topic === undefined ? topics : topic === null ? [] : [topic]) {
    let texts: TopicTexts | undefined;
    try {
      texts = readTopic(sourceFolder, name, lang);
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      out.problems.push(...error.problems);
      continue;
    }
    const mine = source.tasks.filter(({ task }) => task.topic === name);
    const ids = new Set(mine.map(({ task }) => task.id));
    for (const id of Object.keys(texts?.tasks ?? {}))
      if (!ids.has(id)) out.problems.push(`${topicFile(name, lang)}: ${id}: no task of the topic`);
    for (const placed of mine.filter(({ task }) => written.has(task.id))) {
      const given = texts?.tasks[placed.task.id];
      if (given === undefined) {
        out.problems.push(`${topicFile(name, lang)}: ${placed.task.id}: no texts of the task`);
        continue;
      }
      try {
        const translation = translateTask(placed, given, module, band, speech, w);
        out.files.set(
          `${TRANSLATIONS}/${lang}/tasks/${placed.task.id}.yaml`,
          Buffer.from(translation.yaml),
        );
        for (const picture of translation.pictures) {
          out.files.set(`media/${picture.path}`, picture.png);
          out.lock[picture.path] = {
            svg_sha256: sha256(picture.svg),
            png_sha256: sha256(picture.png),
          };
        }
      } catch (error) {
        if (!(error instanceof SourceError)) throw error;
        out.problems.push(...error.problems);
      }
    }
  }
  return out;
}

/** The languages a module's manifest names in languages.translations. */
export function languagesOf(moduleFolder: string): string[] {
  const bytes = readIfThere(join(moduleFolder, "manifest.yaml"));
  if (bytes === undefined) return [];
  const manifest = parse(bytes.toString("utf8")) as { languages?: { translations?: unknown } };
  const named = manifest.languages?.translations;
  return Array.isArray(named)
    ? named.filter((lang): lang is string => typeof lang === "string")
    : [];
}
