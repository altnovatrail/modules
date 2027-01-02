// The types of a task of a module's source, as task-source.schema.json beside this file describes
// it: what the schema lets through has these types, and the converter reads nothing else.

import type { Option } from "@altnovatrail/picture-kit";

/** A scene of picture-kit, which picture-kit checks when it draws it. */
export type Scene = { kind: string; [member: string]: unknown };

/**
 * An option of a task: an Option of picture-kit's solvers, or a scene, a picture option that the
 * converter draws with the other scene options in one picture of choices and names by its letter.
 */
export type SourceOption = Option | { scene: Scene };

/** The trap of a wrong option: the mistake it shows, and what the learner reads, at most 8 words. */
export type SourceTrap = { trap: string; text: string };

/**
 * What an option that names a side with a reason leans on: the fact its reason says, whether it is
 * true in the task, and whether the option's side follows from it.
 */
export type Reason = { fact: string; holds: boolean; proves: boolean };

/** Where a task comes from: none of it enters the module. */
export type Made = { agent: string; prompt: string; idea: string; date: string };

/**
 * The result of a gate that AI runs, on the text of the task whose digest it holds, as the
 * author's verdict holds one: on another digest it is no result.
 */
export type Gate = { passed: boolean; agent: string; date: string; digest: string; note?: string };

/** A task of a module's source, one of the array of sources/<module>/topics/<topic>.tasks.json. */
export type SourceTask = {
  id: string;
  topic: string;
  difficulty: number;
  /** The key step the task needs, one of the types of the topic's idea where the module sets types. */
  type?: string;
  statement: string;
  scene?: Scene;
  show_picture: boolean;
  /** The solver reads the options and picture options from options: neither member copies them. */
  question: {
    ask: string;
    /** Among how many things are shared, a number: never a copy of the options. */
    among?: number;
    choices?: never;
    option?: never;
    options?: never;
    [member: string]: unknown;
  };
  givens?: {
    among?: never;
    choices?: never;
    option?: never;
    options?: never;
    [member: string]: unknown;
  };
  facts?: string[];
  options: SourceOption[];
  key: number;
  /** One for each option, where each names a side and its reason. */
  reasons?: Reason[];
  units?: string[];
  /** One for each option: null for the key. */
  traps: (SourceTrap | null)[];
  solution: string;
  solution_scene?: Scene;
  unknown: string;
  leading_question: string;
  simpler_case: string;
  techniques: string[];
  leak_phrases: string[];
  made: Made;
  gates?: Record<string, Gate>;
};
