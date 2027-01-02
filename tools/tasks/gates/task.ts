// The gates of one task, each a pure function of the task and what it is checked against, giving
// what it found as messages: none when the task passes.

import {
  check,
  checkTask,
  describe,
  objects,
  type Proof,
  prove,
  type Sheet,
  sameValue,
  solvers,
  type Value,
} from "@altnovatrail/picture-kit";
import { alike, optionTexts } from "../convert.ts";
import type { Status, Verdict } from "../review.ts";
import { canonical, digestOf } from "../review.ts";
import type { Gate, SourceTask, SourceTrap } from "../schema/task-source.ts";
import { reasonOf } from "../sides.ts";
import { choicesOf, offeredOf, proofTask, solverOptions } from "../source.ts";
import type { Catalogue, Idea } from "./idea.ts";
import {
  americanWords,
  askedWord,
  countsAt,
  holdsPhrase,
  isSigned,
  numbers,
  readingGrade,
  sentences,
  words,
} from "./text.ts";
import type { Limits, Thresholds } from "./thresholds.ts";

/** What G1 checks a task against: its topic's idea, the module's catalogues, the pool's IDs. */
export type Known = {
  idea: Idea | undefined;
  traps: Catalogue;
  techniques: Catalogue;
  retired: ReadonlySet<string>;
  /** The IDs that more than one task of the pool has. */
  twice: ReadonlySet<string>;
};

/**
 * G1: the topic has an idea that asks the question, every trap and technique is the module's, each
 * trap among the mistakes the idea lists where it lists them, and the ID is new.
 */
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
    else if (idea?.mistakes && !idea.mistakes.includes(id))
      out.push(`traps[${i}]: ${id} is none of the mistakes of topics/${task.topic}.md`);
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
  const options = choicesOf(task.options);
  task.options.forEach((option, i) => {
    if ("scene" in option) out.push({ where: `options[${i}].scene`, scene: option.scene });
  });
  if (options.length > 1) out.push({ where: "options", scene: { kind: "choices", options } });
  if (task.solution_scene) out.push({ where: "solution_scene", scene: task.solution_scene });
  return out;
}

/** G2: picture-kit draws every scene of the task, on the sheet the source's pictures are drawn for. */
export function scenes(task: SourceTask, sheet: Sheet = "wide"): string[] {
  return scenesOf(task).flatMap(({ where, scene }) =>
    check(scene, { sheet }).map((p) => `${where}: ${p}`),
  );
}

/**
 * The solver of the topic's idea that answers the task's question on its scene, or why there is none.
 * Two solvers may know a question of one name, each with its own givens: the first that takes the
 * task is its solver, and where none takes it, the first is named, to say what it refuses.
 */
export function solverFor(
  task: SourceTask,
  idea: Idea | undefined,
): { name: string } | { why: string } {
  if (!idea) return { why: `the topic ${task.topic} has no idea to name its solver` };
  const { ask } = task.question;
  const kind = task.scene?.kind;
  const able = idea.solvers.filter((name) => {
    const solver = solvers.find((s) => s.name === name);
    return (
      solver?.questions.includes(ask) &&
      (kind === undefined || solver.kinds.length === 0 || solver.kinds.includes(kind))
    );
  });
  const name = able.length > 1 ? (able.find((n) => takenBy(n, task)) ?? able[0]) : able[0];
  if (name !== undefined) return { name };
  const missing = idea.solvers.filter((name) => !solvers.some((s) => s.name === name));
  const of = kind === undefined ? "" : ` on a scene of ${kind}`;
  return {
    why:
      `no solver of the topic, ${idea.solvers.join(", ")}, answers ${ask}${of}` +
      (missing.length > 0 ? `; picture-kit has no solver ${missing.join(", ")} yet` : ""),
  };
}

function takenBy(name: string, task: SourceTask): boolean {
  try {
    prove(name, task.scene, task.question, task.givens, offeredOf(task));
    return true;
  } catch {
    return false;
  }
}

/**
 * The solver's proof of the task's question, given what the task offers — its options and the
 * scenes of its picture options —, or none when the task gives the solver what it refuses.
 */
export function proofOf(task: SourceTask, idea: Idea | undefined): Proof | undefined {
  const chosen = solverFor(task, idea);
  if (!("name" in chosen)) return undefined;
  try {
    return prove(chosen.name, task.scene, task.question, task.givens, offeredOf(task));
  } catch {
    return undefined;
  }
}

/**
 * A scene that copies the task's picture options: a picture of choices of its scene options in
 * their order. The solver reads the picture options from the options, and the converter draws them
 * once, under the statement; a copy would show them twice and stay put when the options turn.
 */
function copiesChoices(task: SourceTask): boolean {
  const choices = choicesOf(task.options);
  const { scene } = task;
  return scene?.kind === "choices" && canonical(scene.options) === canonical(choices);
}

/**
 * G3: the scene is no copy of the picture options; the topic's solver proves the key by
 * picture-kit's checkTask, which reads every fact of the scene and finds exactly one option
 * matching, the key, in every order the options can be turned to, each picture option's scene
 * moving with its option and lettered anew; and a key "it cannot be told" stands on two candidates
 * of the solver or more among the options. Of a key that gives its reason it proves the side alone.
 */
export function proof(task: SourceTask, idea: Idea | undefined): string[] {
  if (copiesChoices(task))
    return [
      "scene: copies the picture options, which the solver reads from the scene options; the statement's picture is another scene",
    ];
  const chosen = solverFor(task, idea);
  if (!("name" in chosen)) return [`unproved: ${chosen.why}`];
  const problems = checkTask(proofTask(task, chosen.name));
  if (problems.length > 0) return problems;
  const key = task.options[task.key]!;
  if (!("undecided" in key)) return [];
  // checkTask has passed with the key "it cannot be told", which matches only a proof not proved.
  const found = prove(
    chosen.name,
    task.scene,
    task.question,
    task.givens,
    offeredOf(task),
  ) as Extract<Proof, { proved: false }>;
  const options = solverOptions(task.options).filter((o): o is Value => !("undecided" in o));
  const among = found.candidates.filter((c) => options.some((o) => sameValue(o, c)));
  if (among.length < 2)
    return [
      `the key is "it cannot be told", and ${among.length} of the solver's candidates is an option, not two or more`,
    ];
  return [];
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
 * scene; a fact no such change keeps drawable is not judged. Given answers, the solver's answer on
 * a scene, nor is a fact whose drawable changes all leave the answer as it is: it belongs to the
 * drawing alone, as the gap of a gear apart from the others, or where a sheet of a pile lies while
 * every overlap stays. The words are those of the sheet given: a sheet may lay a picture out another
 * way, and its words say the places.
 */
export function unnamed(
  scene: unknown,
  reads: readonly string[],
  answers?: (scene: unknown) => string,
  sheet: Sheet = "wide",
): string[] {
  const answer = answers?.(scene);
  const alt = describe(scene, { sheet });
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
      let matters = answers === undefined;
      for (const to of tries) {
        const other = changed(scene, leaf.path, to);
        if (check(other, { sheet }).length > 0) continue;
        drawable = true;
        if (describe(other, { sheet }) !== alt) {
          named = true;
          break;
        }
        if (answers && answers(other) !== answer) matters = true;
      }
      if (drawable && !named && matters)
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

/**
 * The alternative texts of the pictures a task shows before it is answered, its statement's and its
 * choices', drawn for the sheet given.
 */
export function shownAlts(task: SourceTask, sheet: Sheet = "wide"): string[] {
  const out: string[] = [];
  if (task.show_picture && task.scene && check(task.scene, { sheet }).length === 0)
    out.push(describe(task.scene, { sheet }));
  const options = choicesOf(task.options);
  const choices = { kind: "choices", options };
  if (options.length > 1 && check(choices, { sheet }).length === 0)
    out.push(describe(choices, { sheet }));
  return out;
}

/**
 * What the solver answers on a scene in place of the task's, given the task's question, givens and
 * options: its answer, the candidates it could not tell apart, or that it refused.
 */
export function answerOn(task: SourceTask, name: string, scene: unknown): string {
  try {
    const found = prove(name, scene, task.question, task.givens, offeredOf(task));
    return canonical(found.proved ? { answer: found.answer } : { candidates: found.candidates });
  } catch {
    return "refused";
  }
}

/**
 * Whether the task's question is read off its picture, as the topic's idea says: a question of its
 * read_off, in every task, or, with the condition alt-counts-key, where the words of the statement's
 * picture count the thing the statement's "how many" asks for by the key.
 */
export function readsOff(task: SourceTask, idea: Idea | undefined, sheet: Sheet = "wide"): boolean {
  const entry = idea?.readOff.find((r) => r.ask === task.question.ask);
  if (!entry) return false;
  if (entry.when === undefined) return true;
  const key = task.options[task.key];
  const word = askedWord(task.statement);
  if (!key || !("number" in key) || word === undefined) return false;
  if (!task.show_picture || !task.scene || check(task.scene, { sheet }).length > 0) return false;
  return countsAt(describe(task.scene, { sheet }), key.number, word) > 0;
}

const UNDECIDED_WORDS = /\b(?:cannot|can not|can't) (?:be told|tell)\b/i;

/** The number a leaf of a scene, a question or givens holds: a number, or digits, as a label "5". */
function numberIn(value: Leaf["value"]): number | undefined {
  if (typeof value === "number") return value;
  return typeof value === "string" && /^\d+$/.test(value) ? Number(value) : undefined;
}

/** The numbers of the question and the givens: what the statement tells the learner to work from. */
function toldNumbers(task: SourceTask): Set<number> {
  const out = new Set<number>();
  for (const leaf of leavesOf([task.question, task.givens ?? null], [], [])) {
    const value = numberIn(leaf.value);
    if (value !== undefined) out.add(value);
  }
  return out;
}

/**
 * How many times picture-kit's words for a scene count a word by the number n because a fact the
 * solver read holds n: each such fact, changed to the nearest value picture-kit still draws, takes
 * away the counts it made. A count no read fact makes — "3 chicks" of three chicks drawn — is
 * picture-kit's own, a result, not an input.
 */
export function countsOfFacts(
  scene: unknown,
  reads: readonly string[],
  n: number,
  word: string,
  sheet: Sheet = "wide",
): number {
  const before = countsAt(describe(scene, { sheet }), n, word);
  let made = 0;
  for (const read of reads) {
    const path = pathOf(read);
    for (const leaf of leavesOf(at(scene, path), path, [])) {
      if (numberIn(leaf.value) !== n) continue;
      const tries = [n + 1, n - 1, n + 2].map((to) =>
        typeof leaf.value === "number" ? to : String(to),
      );
      for (const to of tries) {
        const other = changed(scene, leaf.path, to);
        if (check(other, { sheet }).length > 0) continue;
        made += Math.max(0, before - countsAt(describe(other, { sheet }), n, word));
        break;
      }
    }
  }
  return made;
}

/**
 * The places where what the learner reads names a number key as the answer: a count of the thing
 * the statement's "how many" asks for by the key — "4 small triangles" for how many triangles —,
 * in the statement unless the key is a number the question or the givens hold, in the alt of the
 * statement's picture unless every such count is a fact the solver read, as "2 dots on the left
 * half" of a domino. A key that stands as another count, a label or a place — "2 groups", "tulip
 * (5)", "(4, 0)" — is no leak; nor is any number of a question that asks no "how many" of a thing,
 * which the blind solve of G10 judges.
 */
function numberLeaks(
  task: SourceTask,
  key: number,
  texts: { what: string; text: string }[],
  reads: readonly string[] | undefined,
  sheet: Sheet,
): string[] {
  const word = askedWord(task.statement);
  if (word === undefined) return [];
  const told = toldNumbers(task).has(key);
  const sceneAlt =
    task.show_picture && task.scene && check(task.scene, { sheet }).length === 0
      ? describe(task.scene, { sheet })
      : undefined;
  const out: string[] = [];
  for (const { what, text } of texts) {
    const count = countsAt(text, key, word);
    if (count === 0) continue;
    const input =
      what === "the statement"
        ? told
        : text === sceneAlt &&
          reads !== undefined &&
          countsOfFacts(task.scene, reads, key, word, sheet) >= count;
    if (!input) out.push(`${what} holds the key, ${key}, as a count of ${word}`);
  }
  return out;
}

/**
 * What a text would say to give away a key that is a text: the key, or of one with its reason the
 * reason, for no text opens with its side; none where it is one word, which stands anywhere.
 */
function saidKey(key: string): string | undefined {
  const said = reasonOf(key) ?? key;
  return words(said).length > 1 || isSigned(said) || /\d\s\d/u.test(said) ? said : undefined;
}

/**
 * G4: the alternative text of the statement's picture names every fact the solver read, and with no
 * picture shown the statement names every thing; neither the statement nor an alternative text
 * names the key — a number as the count the question asks for, two words or more, a part 3/8 or
 * another signed number, the reason of a key that gives one, "it cannot be told" — unless the topic reads the question's answer off the
 * picture; and no leak phrase stands in either.
 */
export function alt(task: SourceTask, idea: Idea | undefined, sheet: Sheet = "wide"): string[] {
  const out: string[] = [];
  const found = proofOf(task, idea);
  const solver = solverFor(task, idea);
  if (
    task.show_picture &&
    task.scene &&
    found &&
    check(task.scene, { sheet }).length === 0 &&
    "name" in solver
  )
    for (const fact of unnamed(
      task.scene,
      found.reads,
      (scene) => answerOn(task, solver.name, scene),
      sheet,
    ))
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
  const alts = shownAlts(task, sheet);
  const texts = [
    { what: "the statement", text: task.statement },
    ...alts.map((text) => ({ what: "the alt", text })),
  ];
  if (!readsOff(task, idea, sheet)) {
    const key = task.options[task.key]!;
    const said = "text" in key ? saidKey(key.text) : undefined;
    if ("number" in key) out.push(...numberLeaks(task, key.number, texts, found?.reads, sheet));
    for (const { what, text } of texts) {
      if ("undecided" in key && UNDECIDED_WORDS.test(text))
        out.push(`${what} holds the key, that it cannot be told`);
      if (said !== undefined && holdsPhrase(text, said))
        out.push(`${what} holds the key, "${said}"`);
    }
  }
  task.leak_phrases.forEach((phrase, i) => {
    for (const { what, text } of texts)
      if (holdsPhrase(text, phrase)) out.push(`leak_phrases[${i}]: "${phrase}" stands in ${what}`);
  });
  return [...new Set(out)];
}

/**
 * G5: a learner of the module reads the statement alone — words in a sentence and in the statement,
 * the largest number in it, its facts and its options where the module sets one, and its Flesch–Kincaid grade, the module's
 * and the topic's words and the words of the things it shows counted as one syllable —, and reads
 * British English: no word of american_words in the statement, a fact or an option as the converter
 * writes it, a thing by picture-kit's word.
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
  if (limits.largest_number !== null && largest > limits.largest_number)
    out.push(`the number ${largest} is larger than ${limits.largest_number}`);
  const known = new Set([...limits.words, ...thingWords(task)]);
  const grade = readingGrade(task.statement, known);
  if (grade > limits.reading_grade)
    out.push(
      `the statement reads at grade ${grade.toFixed(1)} by Flesch–Kincaid, above ${limits.reading_grade}`,
    );
  const read = [
    { where: "the statement", text: task.statement },
    ...(task.facts ?? []).map((text, i) => ({ where: `facts[${i}]`, text })),
    ...optionTexts(task.options, "", []).map((text, i) => ({ where: `options[${i}]`, text })),
  ];
  for (const { where, text } of read)
    for (const { word, british } of americanWords(text, limits.american_words))
      out.push(`${where}: "${word}" is American; the module writes British English, "${british}"`);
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
export const AI_GATES = { G10: "blind", G11: "originality", G17: "help" } as const;

/** The gates AI runs on a module's tasks, by its thresholds: G17 only where help_read is true. */
export function aiGates(
  thresholds: Pick<Thresholds, "help_read">,
): [keyof typeof AI_GATES, string][] {
  return (Object.entries(AI_GATES) as [keyof typeof AI_GATES, string][]).filter(
    ([gate]) => gate !== "G17" || thresholds.help_read === true,
  );
}

/**
 * The result of a gate AI runs that a task records in gates, when it was given on the task's
 * present text; one given on another text is none, since the edit may have changed what the agent
 * judged.
 */
export function resultOf(task: SourceTask, name: string): Gate | undefined {
  const gate = task.gates?.[name];
  return gate && gate.digest === digestOf(task) ? gate : undefined;
}

/**
 * G10, G11 or G17: the result of a gate AI runs, which a task records in gates on its present text: a
 * failure is found in every task, and a task the author found good has the gate's result, a pass.
 */
export function recorded(task: SourceTask, name: string, status: Status): string[] {
  const gate = resultOf(task, name);
  if (gate && !gate.passed)
    return [
      `gates.${name}: failed by ${gate.agent} on ${gate.date}${gate.note ? `: ${gate.note}` : ""}`,
    ];
  if (gate || status !== "good") return [];
  const old = task.gates?.[name];
  return [
    old
      ? `gates.${name}: the result of ${old.date} was on another text; run the gate again`
      : `gates.${name}: no result recorded`,
  ];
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
