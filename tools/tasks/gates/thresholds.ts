// The thresholds of a module's gates, sources/<module>/gates.json, valid against
// schema/gates.schema.json, and those of each topic: the module's with the topic's in their place.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { SourceError, said } from "../source.ts";

/** The file of the source that holds the thresholds. */
export const GATES_FILE = "gates.json";

const SCHEMA: object = JSON.parse(
  readFileSync(join(import.meta.dirname, "..", "schema", "gates.schema.json"), "utf8"),
);

const validate = new Ajv2020({ allErrors: true }).compile(SCHEMA);

/** The thresholds of one topic, as the gates read them. */
export type Limits = {
  words_per_sentence: number;
  words_per_statement: number;
  /** None where any number may stand in a text. */
  largest_number: number | null;
  reading_grade: number;
  words: string[];
  trap_words: number;
  trap_digits: boolean;
  picture_spread: number;
  duplicate_similarity: number;
  duplicate_counts: number;
  retold_numbers: number;
  retold_places: number;
  read_off_share: number;
  pool_minimum: number;
  key_position_share: number;
  /** Words of American English, each with the British word the module writes in its place. */
  american_words: Record<string, string>;
};

/** The types of task a topic of a module has, and how its tasks are spread over them. */
export type TypeRule = {
  of_topic: number;
  /** The tasks of a type, one of them a reference task. */
  tasks: number;
  /** The fewest difficulties the tasks of a type stand at. */
  difficulties: number;
  /** The tasks of a topic at each difficulty, from 1 to 5. */
  spread: number[];
};

/** The thresholds of a module, as gates.json holds them. */
export type Thresholds = Limits & {
  picture_share: number;
  /** Whether the module's tasks are held to G17, the reading of the texts that help. */
  help_read?: boolean;
  /** The types of task of every topic; without it no task names a type. */
  types?: TypeRule;
  /** The grade levels of MathTrail's tasks the module's are compared with; MATHTRAIL_GRADES without it. */
  mathtrail_grades?: string[];
  topics?: Record<string, Partial<Limits>>;
};

/** The thresholds of the source in folder; a source without them, or with a file the schema refuses, is refused. */
export function readThresholds(folder: string): Thresholds {
  const path = join(folder, GATES_FILE);
  if (!existsSync(path))
    throw new SourceError([`${GATES_FILE}: missing; the gates have no thresholds`]);
  let value: unknown;
  try {
    value = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new SourceError([`${GATES_FILE}: ${(error as Error).message}`]);
  }
  if (!validate(value))
    throw new SourceError([
      ...new Set((validate.errors ?? []).map((e) => `${GATES_FILE}: ${said(e)}`)),
    ]);
  return value as Thresholds;
}

/** The thresholds of a topic: the module's, each that the topic sets in its place, and the words of both. */
export function limitsOf(thresholds: Thresholds, topic: string): Limits {
  const {
    picture_share: _share,
    help_read: _help,
    mathtrail_grades: _grades,
    types: _types,
    topics,
    ...module
  } = thresholds;
  const own = topics?.[topic] ?? {};
  return { ...module, ...own, words: [...new Set([...module.words, ...(own.words ?? [])])] };
}
