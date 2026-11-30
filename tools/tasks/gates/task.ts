// The gates of one task, each a pure function of the task and what it is checked against, giving
// what it found as messages: none when the task passes.

import {
  check,
  checkTask,
  describe,
  objects,
  type Proof,
  prove,
  sameValue,
  solvers,
  type Value,
} from "@altnovatrail/picture-kit";
import { alike, optionTexts } from "../convert.ts";
import type { Status, Verdict } from "../review.ts";
import { canonical } from "../review.ts";
import type { Scene, SourceOption, SourceTask, SourceTrap } from "../schema/task-source.ts";
import { proofTask, solverOptions } from "../source.ts";
import type { Catalogue, Idea } from "./idea.ts";
import { numbers, readingGrade, sentences, words } from "./text.ts";
import type { Limits } from "./thresholds.ts";

/** What G1 checks a task against: its topic's idea, the module's catalogues, the pool's IDs. */
export type Known = {
  idea: Idea | undefined;
  traps: Catalogue;
  techniques: Catalogue;
  retired: ReadonlySet<string>;
  /** The IDs that more than one task of the pool has. */
  twice: ReadonlySet<string>;
};

/** G1: the topic has an idea that asks the question, every trap and technique is the module's, and the ID is new. */
export function catalogue(task: SourceTask, known: Known): string[] {
  const out: string[] = [];
  const { idea } = known;
  if (!idea) out.push(`the topic ${task.topic} has no idea, topics/${task.topic}.md with a header`);
  else if (!idea.questions.includes(task.question.ask))
    out.push(
      `question.ask: ${task.question.ask} is none of the topic's questions, ${idea.questions.join(", ")}`,
    );
  const traps = task.traps.flatMap((trap, i) => (trap ? [[i, trap.trap] as const] : []));
  if (traps.length > 0 && !known.traps)
    out.push("the module has no catalogue of traps: traps.yaml of the module, or mistakes.md");
  for (const [i, id] of traps)
    if (known.traps && !known.traps.ids.has(id))
      out.push(`traps[${i}]: ${id} is no trap of ${known.traps.file}`);
  if (task.techniques.length > 0 && !known.techniques)
    out.push(
      "the module has no catalogue of techniques: techniques.yaml of the module, or ways.md",
    );
  task.techniques.forEach((id, i) => {
    if (known.techniques && !known.techniques.ids.has(id))
      out.push(`techniques[${i}]: ${id} is no technique of ${known.techniques.file}`);
  });
  if (known.retired.has(task.id)) out.push("the ID is retired, and never given again");
  if (known.twice.has(task.id)) out.push("the ID is another task's too");
  return out;
}

/** The scenes of a task that are drawn, each with where it stands: the picture of choices among them. */
export function scenesOf(task: SourceTask): { where: string; scene: unknown }[] {
  const out: { where: string; scene: unknown }[] = [];
  if (task.scene) out.push({ where: "scene", scene: task.scene });
  const options = optionScenes(task.options);
  task.options.forEach((option, i) => {
    if ("scene" in option) out.push({ where: `options[${i}].scene`, scene: option.scene });
  });
  if (options.length > 1) out.push({ where: "options", scene: { kind: "choices", options } });
  if (task.solution_scene) out.push({ where: "solution_scene", scene: task.solution_scene });
  return out;
}

function optionScenes(options: readonly SourceOption[]): Scene[] {
  return options.flatMap((option) => ("scene" in option ? [option.scene] : []));
}

/** G2: picture-kit draws every scene of the task. */
export function scenes(task: SourceTask): string[] {
  return scenesOf(task).flatMap(({ where, scene }) => check(scene).map((p) => `${where}: ${p}`));
}

/** The solver of the topic's idea that answers the task's question on its scene, or why there is none. */
export function solverFor(
  task: SourceTask,
  idea: Idea | undefined,
): { name: string } | { why: string } {
  if (!idea) return { why: `the topic ${task.topic} has no idea to name its solver` };
  const { ask } = task.question;
  const kind = task.scene?.kind;
  for (const name of idea.solvers) {
    const solver = solvers.find((s) => s.name === name);
    if (
      solver?.questions.includes(ask) &&
      (kind === undefined || solver.kinds.length === 0 || solver.kinds.includes(kind))
    )
      return { name };
  }
  const missing = idea.solvers.filter((name) => !solvers.some((s) => s.name === name));
  const of = kind === undefined ? "" : ` on a scene of ${kind}`;
  return {
    why:
      `no solver of the topic, ${idea.solvers.join(", ")}, answers ${ask}${of}` +
      (missing.length > 0 ? `; picture-kit has no solver ${missing.join(", ")} yet` : ""),
  };
}

/** The solver's proof of the task's question, or none when the task gives the solver what it refuses. */
export function proofOf(task: SourceTask, idea: Idea | undefined): Proof | undefined {
  const chosen = solverFor(task, idea);
  if (!("name" in chosen)) return undefined;
  try {
    return prove(chosen.name, task.scene, task.question, task.givens);
  } catch {
    return undefined;
  }
}

/**
 * The task with its options turned by a number of places: the option at place i goes to place
 * i - by, its trap with it, and the key with its option. A picture of choices that is the task's
 * scene, of the task's scene options in their order, turns with them.
 */
export function turned(task: SourceTask, by: number): SourceTask {
  const n = task.options.length;
  const turn = <T>(list: readonly T[]) => list.map((_, i) => list[(i + by) % n]!);
  const options = turn(task.options);
  let { scene } = task;
  if (
    scene?.kind === "choices" &&
    canonical(scene.options) === canonical(optionScenes(task.options))
  )
    scene = { ...scene, options: optionScenes(options) };
  return {
    ...task,
    ...(scene === undefined ? {} : { scene }),
    options,
    traps: turn(task.traps),
    key: (task.key - by + n) % n,
  };
}

/**
 * G3: the topic's solver proves the key by picture-kit's checkTask — every fact of the scene read,
 * exactly one option matching, the key — and does so with the options in every order they can be
 * turned to; a key "it cannot be told" stands on two candidates of the solver or more among the
 * options.
 */
export function proof(task: SourceTask, idea: Idea | undefined): string[] {
  const chosen = solverFor(task, idea);
  if (!("name" in chosen)) return [`unproved: ${chosen.why}`];
  const problems = checkTask(proofTask(task, chosen.name));
  if (problems.length > 0) return problems;
  const out: string[] = [];
  for (let by = 1; by < task.options.length; by++) {
    const wrong = checkTask(proofTask(turned(task, by), chosen.name));
    if (wrong.length > 0) out.push(`with the options turned by ${by}: ${wrong.join("; ")}`);
  }
  const key = task.options[task.key]!;
  const found = prove(chosen.name, task.scene, task.question, task.givens);
  if ("undecided" in key && !found.proved) {
    const options = solverOptions(task.options).filter((o): o is Value => !("undecided" in o));
    const among = found.candidates.filter((c) => options.some((o) => sameValue(o, c)));
    if (among.length < 2)
      out.push(
        `the key is "it cannot be told", and ${among.length} of the solver's candidates is an option, not two or more`,
      );
  }
  return out;
}

type Leaf = { path: (string | number)[]; value: string | number | boolean };

/** The members of a scene at a path of picture-kit's, as groups[1].items[0]. */
export function pathOf(path: string): (string | number)[] {
  return [...path.matchAll(/([A-Za-z_][A-Za-z0-9_]*)|\[(\d+)\]/g)].map((m) =>
    m[1] === undefined ? Number(m[2]) : m[1],
  );
}

function at(value: unknown, path: readonly (string | number)[]): unknown {
  let here = value;
  for (const step of path) here = (here as Record<string | number, unknown> | undefined)?.[step];
  return here;
}

function leavesOf(value: unknown, path: (string | number)[], out: Leaf[]): Leaf[] {
  if (Array.isArray(value)) {
    for (const [i, item] of value.entries()) leavesOf(item, [...path, i], out);
  } else if (value !== null && typeof value === "object") {
    for (const [name, member] of Object.entries(value))
      if (name !== "kind") leavesOf(member, [...path, name], out);
  } else if (["string", "number", "boolean"].includes(typeof value)) {
    out.push({ path, value: value as Leaf["value"] });
  }
  return out;
}

function changed<T>(value: T, path: readonly (string | number)[], to: unknown): T {
  const copy = structuredClone(value) as Record<string | number, unknown>;
  let here = copy;
  for (const step of path.slice(0, -1)) here = here[step] as Record<string | number, unknown>;
  here[path.at(-1)!] = to;
  return copy as T;
}

const OTHER_STRINGS = ["left", "right", "level", "red", "blue", "green", "A", "B", "fruit.apple"];

/**
 * The facts of a scene, among those a proof read, that its words do not name. A fact is named when
 * changing it — a number by one, a truth to the other, a word to another word the scene holds or
 * to a few common ones — to a value picture-kit still draws changes picture-kit's words for the
 * scene; a fact no such change keeps drawable is not judged.
 */
export function unnamed(scene: unknown, reads: readonly string[]): string[] {
  const alt = describe(scene);
  const strings = leavesOf(scene, [], [])
    .map((leaf) => leaf.value)
    .filter((v): v is string => typeof v === "string");
  const out: string[] = [];
  for (const read of reads) {
    const path = pathOf(read);
    for (const leaf of leavesOf(at(scene, path), path, [])) {
      const v = leaf.value;
      const tries =
        typeof v === "number"
          ? [v + 1, v - 1, v + 2]
          : typeof v === "boolean"
            ? [!v]
            : [...new Set([...strings, ...OTHER_STRINGS])].filter((s) => s !== v);
      let drawable = false;
      let named = false;
      for (const to of tries) {
        const other = changed(scene, leaf.path, to);
        if (check(other).length > 0) continue;
        drawable = true;
        if (describe(other) !== alt) {
          named = true;
          break;
        }
      }
      if (drawable && !named)
        out.push(
          leaf.path
            .map((s) => (typeof s === "number" ? `[${s}]` : `.${s}`))
            .join("")
            .slice(1),
        );
    }
  }
  return out;
}

/** The words of the things a task's scene and options show, as picture-kit names them. */
export function thingWords(task: SourceTask): string[] {
  const out = new Set<string>();
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      const entry = objects[value];
      if (entry)
        for (const word of words(`${entry.word} ${entry.words}`)) out.add(word.toLowerCase());
    } else if (Array.isArray(value)) value.forEach(walk);
    else if (value !== null && typeof value === "object") {
      for (const name of ["ball", "shape", "card"]) if (name in value) out.add(name);
      Object.values(value).forEach(walk);
    }
  };
  walk(task.scene);
  walk(task.options);
  return [...out];
}

/** The alternative texts of the pictures a task shows before it is answered: its statement's and its choices'. */
export function shownAlts(task: SourceTask): string[] {
  const out: string[] = [];
  if (task.show_picture && task.scene && check(task.scene).length === 0)
    out.push(describe(task.scene));
  const options = optionScenes(task.options);
  const choices = { kind: "choices", options };
  if (options.length > 1 && check(choices).length === 0) out.push(describe(choices));
  return out;
}

const UNDECIDED_WORDS = /\b(?:cannot|can not|can't) (?:be told|tell)\b/i;

/**
 * G4: the alternative text of the statement's picture names every fact the solver read, and with no
 * picture shown the statement names every thing; neither the statement nor an alternative text
 * holds the key — a number, two words or more, "it cannot be told" — unless the topic reads the
 * question's answer off the picture; and no leak phrase stands in either.
 */
export function alt(task: SourceTask, idea: Idea | undefined): string[] {
  const out: string[] = [];
  const found = proofOf(task, idea);
  if (task.show_picture && task.scene && found && check(task.scene).length === 0)
    for (const fact of unnamed(task.scene, found.reads))
      out.push(`the alt does not name ${fact}, a fact the solver read`);
  if (!task.show_picture && found && task.scene) {
    const said = [task.statement, ...(task.facts ?? [])].join(" ").toLowerCase();
    for (const read of found.reads)
      for (const leaf of leavesOf(at(task.scene, pathOf(read)), [], []))
        if (typeof leaf.value === "string" && objects[leaf.value]) {
          const word = objects[leaf.value]!.word.toLowerCase();
          if (!said.includes(word))
            out.push(`no picture is shown, and the statement does not name the ${word} of ${read}`);
        }
  }
  const alts = shownAlts(task);
  const texts = [
    { what: "the statement", text: task.statement },
    ...alts.map((text) => ({ what: "the alt", text })),
  ];
  if (!idea?.readOff.includes(task.question.ask)) {
    const key = task.options[task.key]!;
    for (const { what, text } of texts) {
      if ("number" in key && numbers(text).includes(key.number))
        out.push(`${what} holds the key, ${key.number}`);
      if ("undecided" in key && UNDECIDED_WORDS.test(text))
        out.push(`${what} holds the key, that it cannot be told`);
      if (
        "text" in key &&
        words(key.text).length > 1 &&
        text.toLowerCase().includes(key.text.toLowerCase())
      )
        out.push(`${what} holds the key, "${key.text}"`);
    }
  }
  task.leak_phrases.forEach((phrase, i) => {
    for (const { what, text } of texts)
      if (text.toLowerCase().includes(phrase.toLowerCase()))
        out.push(`leak_phrases[${i}]: "${phrase}" stands in ${what}`);
  });
  return [...new Set(out)];
}

/**
 * G5: a learner of the module reads the statement alone — words in a sentence and in the statement,
 * the largest number in it, its facts and its options, and its Flesch–Kincaid grade, the module's
 * and the topic's words and the words of the things it shows counted as one syllable.
 */
export function reading(task: SourceTask, limits: Limits): string[] {
  const out: string[] = [];
  for (const sentence of sentences(task.statement)) {
    const count = words(sentence).length;
    if (count > limits.words_per_sentence)
      out.push(`"${sentence}" has ${count} words, more than ${limits.words_per_sentence}`);
  }
  const count = words(task.statement).length;
  if (count > limits.words_per_statement)
    out.push(`the statement has ${count} words, more than ${limits.words_per_statement}`);
  const shown = [
    ...numbers([task.statement, ...(task.facts ?? [])].join(" ")),
    ...task.options.flatMap((option) => ("number" in option ? [option.number] : [])),
  ];
  const largest = Math.max(-Infinity, ...shown);
  if (largest > limits.largest_number)
    out.push(`the number ${largest} is larger than ${limits.largest_number}`);
  const known = new Set([...limits.words, ...thingWords(task)]);
  const grade = readingGrade(task.statement, known);
  if (grade > limits.reading_grade)
    out.push(
      `the statement reads at grade ${grade.toFixed(1)} by Flesch–Kincaid, above ${limits.reading_grade}`,
    );
  return out;
}

/** G6: five options a learner tells apart, and each wrong one a trap with a short text. */
export function options(task: SourceTask, limits: Limits): string[] {
  const out: string[] = [];
  const texts = optionTexts(task.options, "", out);
  if (texts.length !== 5) out.push(`${texts.length} options, not five`);
  texts.forEach((text, i) => {
    const same = texts.findIndex((other) => alike(other, text));
    if (same < i) out.push(`options[${i}]: reads as options[${same}], "${texts[same]}"`);
  });
  task.options.forEach((_, i) => {
    const trap = task.traps[i] as SourceTrap | null | undefined;
    if (i === task.key) {
      if (trap) out.push(`traps[${i}]: the key has no trap`);
      return;
    }
    if (!trap?.trap || !trap.text) {
      out.push(`traps[${i}]: a wrong option has a trap and its text`);
      return;
    }
    const count = words(trap.text).length;
    if (count > limits.trap_words)
      out.push(`traps[${i}].text: ${count} words, more than ${limits.trap_words}`);
    if (!limits.trap_digits && /\d/.test(trap.text)) out.push(`traps[${i}].text: holds a digit`);
  });
  return out;
}

/** The gates AI runs, each by the name the task records its result under. */
export const AI_GATES = { G10: "blind", G11: "originality" } as const;

/**
 * G10 or G11: the result of a gate AI runs, which a task records in gates: a failure is found in
 * every task, and a task the author found good has the gate's result, a pass.
 */
export function recorded(task: SourceTask, name: string, status: Status): string[] {
  const gate = task.gates?.[name];
  if (gate && !gate.passed)
    return [
      `gates.${name}: failed by ${gate.agent} on ${gate.date}${gate.note ? `: ${gate.note}` : ""}`,
    ];
  if (!gate && status === "good") return [`gates.${name}: no result recorded`];
  return [];
}

/** G14: the author's verdict on the task's present text is good. */
export function author(status: Status, verdict: Verdict | undefined): string[] {
  if (status === "none") return ["no verdict of the author yet"];
  if (status === "stale")
    return [`the author's verdict of ${verdict!.date} was on another text; review it again`];
  if (status === "fix") return [`the author asks for a fix: ${verdict!.note ?? "no note"}`];
  if (status === "drop") return ["the author dropped it; a build retires its ID"];
  return [];
}
