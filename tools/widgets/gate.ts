// The gate of widget kinds: what module-kit cannot check of a module's lessons over a widget and
// tasks on a widget, since only the kind knows it — its parts, moves, states and solver. It runs
// the kind solver of the release of widgets that package.json pins, as the module format asks of
// modules' gate, and holds each module to it:
//
//   node tools/widgets/gate.ts [--write] [--release <folder>] <module folder>...
//
// <folder>, widgets/ by default, holds the release's SHA256SUMS and withdrawn-bundles.json, as
// just widgets-verify holds them to the release's signature; the gate reads no network. With
// --write it writes the scene vectors of each task whose answer is its widget's state, which it
// otherwise holds to those it would write. shown.yaml beside it keeps the parts a step shows on
// purpose though a later step takes them, by the rule it opens with. It holds the size of each
// picture a lesson or a task shows to its file too, since a file written by hand holds it typed. It exits with 0 when every
// module passes, 1 when one is refused, each finding with the ID of its rule, and 2 when it could
// not do its work.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, resolve } from "node:path";
import { canonicalKey } from "@altnovatrail/widgets/cores/key";
import type { Json, Kind, SceneError } from "@altnovatrail/widgets/cores/kind";
import { type GraphResult, proofJson, prove, stateGraph } from "@altnovatrail/widgets/cores/search";
import { Ajv2020, type ValidateFunction } from "ajv/dist/2020.js";
import { parse, stringify } from "yaml";
import { type Item, mapsToItem } from "./keys.ts";
import { pictureSizes } from "./pictures.ts";

/** What the gate could not do: a status 2, not a refusal of the module. */
export class GateError extends Error {}

/** A rule a module breaks, where, and why. */
export interface Finding {
  readonly rule: string;
  readonly where: string;
  readonly message: string;
}

// biome-ignore lint/suspicious/noExplicitAny: a kind is read whatever its scene, state and move
type AnyKind = Kind<any, Json, Json>;

/**
 * A kind of the pinned package: its rules and solver, its schema and its parts —
 * those a step lays at the state its view reaches, with the parts named hidden, where a part the
 * kind cannot hide stays. A kind whose parts follow the scene alone ignores the state.
 */
export interface LoadedKind {
  readonly kind: AnyKind;
  readonly validState: ValidateFunction;
  readonly validMove: ValidateFunction;
  readonly parts: (
    // biome-ignore lint/suspicious/noExplicitAny: the scene as the kind reads it
    scene: any,
    hidden?: readonly string[],
    state?: Json,
  ) => readonly { readonly id: string }[];
}

/** The pinned package of widgets: its version and its kinds by name. */
export interface Widgets {
  readonly version: string;
  kind(name: string): Promise<LoadedKind | undefined>;
}

const require = createRequire(import.meta.url);
const KIND_NAME = /^[a-z][a-z0-9_]{0,63}$/;

/**
 * A kind's parts by the package's entry point `kinds/<kind>/parts`. A package that lacks it fails
 * the gate: with no parts, a lesson's marks, hints and hidden parts would go unchecked and no
 * finding would say so.
 */
export async function partsOfKind(
  version: string,
  name: string,
  load: (entry: string) => Promise<unknown>,
): Promise<LoadedKind["parts"]> {
  const at = `widgets ${version}: kinds/${name}/parts`;
  const { parts } = (await load(`@altnovatrail/widgets/kinds/${name}/parts`).catch(
    (error: unknown) => {
      throw new GateError(`${at} does not load: ${(error as Error).message}`);
    },
  )) as { parts?: LoadedKind["parts"] };
  if (typeof parts !== "function") throw new GateError(`${at} exports no function parts`);
  return parts;
}

/** The package of widgets that package.json pins, as npm ci laid it. */
export function installedWidgets(): Widgets {
  const manifest = require.resolve("@altnovatrail/widgets/package.json");
  const root = dirname(manifest);
  const version = (JSON.parse(readFileSync(manifest, "utf8")) as { version: string }).version;
  const cache = new Map<string, Promise<LoadedKind | undefined>>();
  const load = async (name: string): Promise<LoadedKind | undefined> => {
    if (!KIND_NAME.test(name) || !existsSync(join(root, "lib", "kinds", name, "index.js"))) {
      return undefined;
    }
    const module = (await import(`@altnovatrail/widgets/kinds/${name}`)) as Record<string, unknown>;
    const kind = module[name] as AnyKind | undefined;
    if (kind === undefined)
      throw new GateError(`widgets ${version}: kinds/${name} exports no kind ${name}`);
    const schema = JSON.parse(
      readFileSync(join(root, "kinds", name, `${name}.schema.json`), "utf8"),
    );
    const ajv = new Ajv2020({ strict: false, allErrors: true });
    ajv.addSchema(schema);
    const ref = (def: string) => ajv.compile({ $ref: `${schema.$id}#/$defs/${def}` });
    const parts = await partsOfKind(version, name, (entry) => import(entry));
    return { kind, validState: ref("state"), validMove: ref("move"), parts };
  };
  return {
    version,
    kind(name) {
      let loaded = cache.get(name);
      if (loaded === undefined) {
        loaded = load(name);
        cache.set(name, loaded);
      }
      return loaded;
    },
  };
}

const sha256 = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");

/** The sums of a release's SHA256SUMS, by file name. */
export function readSums(text: string): Map<string, string> {
  const sums = new Map<string, string>();
  for (const line of text.split("\n")) {
    if (line.trim() === "") continue;
    const match = /^([0-9a-f]{64}) [ *]?(\S+)$/.exec(line);
    if (match === null) throw new GateError(`SHA256SUMS: a line that is no sum and name: ${line}`);
    sums.set(match[2]!, match[1]!);
  }
  return sums;
}

/** The release the gate holds modules to: its sums, and its withdrawn bundles' file checked by them. */
export function readRelease(folder: string, widgets: Widgets): Map<string, string> {
  const sumsFile = join(folder, "SHA256SUMS");
  if (!existsSync(sumsFile))
    throw new GateError(`${sumsFile}: no SHA256SUMS of the release of widgets`);
  const sums = readSums(readFileSync(sumsFile, "utf8"));
  const archive = `altnovatrail-widgets-${widgets.version}.tgz`;
  if (!sums.has(archive)) {
    throw new GateError(
      `${sumsFile} lists no ${archive}: it is not the release of the widgets ${widgets.version} that package.json pins`,
    );
  }
  const withdrawn = join(folder, "withdrawn-bundles.json");
  if (
    !existsSync(withdrawn) ||
    sha256(readFileSync(withdrawn)) !== sums.get("withdrawn-bundles.json")
  ) {
    throw new GateError(`${withdrawn}: not the withdrawn-bundles.json that ${sumsFile} lists`);
  }
  return sums;
}

/**
 * Parts a step shows on purpose though a later step of its stage takes them by its tap: those its
 * fork's options are compared with, `fork`, or those its own moves take toward the state it
 * expects, `move`, which no kind reports. `step` names the step as a finding does.
 */
export interface Shown {
  readonly module: string;
  readonly step: string;
  readonly parts: readonly string[];
  readonly why: "fork" | "move";
}

/**
 * The parts steps show on purpose, from the gate's file beside it; with no file, none. A step has
 * one entry at most, so that each part it keeps has one reason.
 */
export function readShown(file = join(import.meta.dirname, "shown.yaml")): Shown[] {
  if (!existsSync(file)) return [];
  const read = readYaml<unknown>(file) ?? [];
  if (!Array.isArray(read)) throw new GateError(`${file}: not a list of entries`);
  return read.map((entry: Partial<Shown>, at) => {
    const strings = (value: unknown) =>
      Array.isArray(value) && value.length > 0 && value.every((id) => typeof id === "string");
    if (
      typeof entry?.module !== "string" ||
      typeof entry.step !== "string" ||
      !strings(entry.parts) ||
      (entry.why !== "fork" && entry.why !== "move")
    )
      throw new GateError(
        `${file} entry ${at + 1}: module, step, parts and why, fork or move, each as the file's opening says`,
      );
    if (
      read
        .slice(0, at)
        .some(
          (other: Partial<Shown>) => other?.module === entry.module && other?.step === entry.step,
        )
    )
      throw new GateError(
        `${file} entry ${at + 1}: a second entry of ${entry.module} ${entry.step}`,
      );
    return entry as Shown;
  });
}

// The shapes of a module's files that the gate reads; module-kit has held them to the format.
interface View {
  readonly scene: string;
  readonly moves?: readonly Json[];
  readonly path?: readonly Json[];
  readonly solver?: readonly string[];
  readonly parts?: readonly string[];
  readonly hidden?: readonly string[];
}
interface Step {
  readonly statement?: readonly { readonly word?: string }[];
  readonly view: View;
  readonly hint?: { readonly handle: string; readonly arguments: Json };
  readonly stage?: string;
  readonly marks?: {
    readonly tap?: string;
    readonly tap_on?: readonly string[];
    readonly places: readonly { readonly place: string; readonly mark?: string }[];
    readonly lays?: readonly { readonly place: string; readonly mark?: string }[];
    readonly wrong?: readonly { readonly place: string; readonly mark?: string }[];
  };
  readonly state?: {
    readonly state: Json;
    readonly also_right?: readonly Json[];
    readonly wrong?: readonly { readonly state: Json }[];
    readonly goal?: Json;
    readonly key?: Json;
  };
  readonly fork?: { readonly options: readonly { readonly move?: Json }[] };
}
interface Interactive {
  readonly kind: string;
  readonly scene_schema: number;
  readonly scenes: Readonly<Record<string, { readonly scene: Json; readonly key?: Json }>>;
  readonly walkthrough: { readonly steps: readonly Step[] };
}
interface TaskFile {
  readonly id: string;
  readonly widget?: { readonly kind: string; readonly scene_schema: number; readonly scene: Json };
  readonly items: readonly (Item & {
    readonly answer_slots?: readonly { readonly binding?: string }[];
  })[];
}

const SEED = "0";
const errorsOf = (errors: readonly SceneError[]) =>
  errors.map((e) => `${e.path || "/"} ${e.message}`).join("; ");
const canonical = (value: Json) => {
  try {
    return canonicalKey(value);
  } catch {
    return undefined;
  }
};

/**
 * A scene as the reach of a walkthrough reads it: with no goal, since a goal changes what is asked
 * and not where a play goes. No kind of the package starts a scene's state anywhere but by its rules.
 */
const board = (scene: Json) => {
  if (scene === null || typeof scene !== "object" || Array.isArray(scene)) return canonical(scene);
  const { goal: _goal, ...rest } = scene as { readonly [k: string]: Json };
  return canonical(rest);
};

function readYaml<T>(path: string): T {
  try {
    return parse(readFileSync(path, "utf8")) as T;
  } catch (error) {
    throw new GateError(`${path}: ${(error as Error).message}`);
  }
}

/**
 * A part as its reader meets it: the package writes the canonical text of its JSON, the members of
 * each object by the UTF-16 code units of their names, and a kind may order what a state lists by
 * a scene's members, as `balance` a pan's things. In the order of the YAML a state would be proved
 * that the widget never reports.
 */
export function packaged<T>(value: T): T {
  if (Array.isArray(value)) return value.map(packaged) as T;
  if (value === null || typeof value !== "object") return value;
  const members = value as Readonly<Record<string, unknown>>;
  return Object.fromEntries(
    Object.keys(members)
      .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
      .map((name) => [name, packaged(members[name])]),
  ) as T;
}

const yamlFiles = (folder: string) =>
  existsSync(folder)
    ? readdirSync(folder)
        .filter((name) => name.endsWith(".yaml"))
        .sort()
    : [];

/** A scene read by its kind, with its proof where it has a goal: the key it asks, or why none. */
interface Proven {
  // biome-ignore lint/suspicious/noExplicitAny: the scene as the kind reads it
  readonly scene: any;
  readonly hasGoal: boolean;
  readonly key?: Json;
}

function proveScene(
  loaded: LoadedKind,
  json: Json,
  where: string,
  out: Finding[],
): Proven | undefined {
  const read = loaded.kind.read(json);
  if (!read.ok) {
    out.push({
      rule: "widget.scene",
      where,
      message: `the kind does not read the scene: ${errorsOf(read.errors)}`,
    });
    return undefined;
  }
  const hasGoal = loaded.kind.hasGoal(read.scene);
  if (!hasGoal) return { scene: read.scene, hasGoal };
  const proof = prove(loaded.kind, json, SEED);
  if ("undecided" in proof) {
    out.push({
      rule: "widget.key",
      where,
      message: `the kind solver does not decide the scene: ${proof.undecided}`,
    });
    return undefined;
  }
  // A decided proof's JSON always has its key; only an undecided one, refused above, has none.
  const { key } = proofJson(proof) as { readonly key: Json };
  return { scene: read.scene, hasGoal, key };
}

function checkKey(proven: Proven, key: Json | undefined, where: string, out: Finding[]): void {
  if (!proven.hasGoal) {
    if (key !== undefined)
      out.push({ rule: "widget.key", where, message: "a scene with no goal has a key" });
    return;
  }
  if (key === undefined) {
    out.push({
      rule: "widget.key",
      where,
      message: `the scene has a goal and no key; the kind solver proves ${JSON.stringify(proven.key)}`,
    });
  } else if (canonical(key) !== canonical(proven.key!)) {
    out.push({
      rule: "widget.key",
      where,
      message: `the key is ${JSON.stringify(key)}, and the kind solver proves ${JSON.stringify(proven.key)}`,
    });
  }
}

/** Plays moves from a state; the state reached, or undefined with a finding at the first refused. */
function play(
  loaded: LoadedKind,
  proven: Proven,
  from: Json,
  moves: readonly Json[],
  where: string,
  out: Finding[],
): Json | undefined {
  let state = from;
  for (const [at, move] of moves.entries()) {
    if (!loaded.validMove(move)) {
      out.push({
        rule: "widget.moves",
        where: `${where} move ${at + 1}`,
        message: `no move of the kind: ${JSON.stringify(move)}`,
      });
      return undefined;
    }
    const played = loaded.kind.play(proven.scene, state, move, { version: at, seed: SEED });
    if (!played.ok) {
      out.push({
        rule: "widget.moves",
        where: `${where} move ${at + 1}`,
        message: `the move ${JSON.stringify(move)} is refused: ${played.reason}`,
      });
      return undefined;
    }
    state = played.state;
  }
  return state;
}

interface Handle {
  readonly name: string;
  readonly class: string;
  readonly inputSchema: object;
}

/** The handles of a kind, from the module's copy of its handles file. */
function handlesOf(moduleFolder: string, kind: string): Map<string, Handle> {
  const file = join(moduleFolder, "widgets", `${kind}.handles.json`);
  if (!existsSync(file)) return new Map();
  const handles = (JSON.parse(readFileSync(file, "utf8")) as { handles: Handle[] }).handles;
  return new Map(handles.map((handle) => [handle.name, handle]));
}

/**
 * Checks a step against its scene, and gives the state its view lays, or undefined where its scene
 * is not proven or a move of its view is refused: the parts are those of a state, and the refusal,
 * which it reports, is what is wrong, not each part the step names.
 */
function checkStep(
  step: Step,
  where: string,
  segment: Interactive,
  loaded: LoadedKind,
  proven: ReadonlyMap<string, Proven>,
  handles: ReadonlyMap<string, Handle>,
  out: Finding[],
): Json | undefined {
  const scene = proven.get(step.view.scene);
  if (scene === undefined) return undefined;
  const start = loaded.kind.start(scene.scene);
  const position = play(loaded, scene, start, step.view.moves ?? [], `${where} view.moves`, out);
  if (position !== undefined) {
    play(loaded, scene, position, step.view.path ?? [], `${where} view.path`, out);
    for (const [at, option] of (step.fork?.options ?? []).entries()) {
      if (option.move !== undefined)
        play(loaded, scene, position, [option.move], `${where} fork option ${at + 1}`, out);
    }
  }
  if ((step.view.solver ?? []).length > 0 && !scene.hasGoal) {
    out.push({
      rule: "widget.solver",
      where,
      message: "the view shows the solver on a scene with no goal",
    });
  }
  const words = new Set(
    (step.statement ?? []).flatMap((piece) => (piece.word === undefined ? [] : [piece.word])),
  );
  const named: (readonly [string, string])[] = [
    ...(step.view.parts ?? []).map((id) => [id, "view.parts"] as const),
    ...[
      ...(step.marks?.places ?? []).map((p) => p.place),
      ...(step.marks?.lays ?? []).map((laid) => laid.place),
      ...(step.marks?.wrong ?? []).map((entry) => entry.place),
    ]
      .filter((id) => !words.has(id))
      .map((id) => [id, "marks"] as const),
    ...(step.marks?.tap_on ?? []).map((id) => [id, "marks.tap_on"] as const),
  ];
  if (step.hint !== undefined) {
    const handle = handles.get(step.hint.handle);
    if (handle === undefined || handle.class !== "show") {
      out.push({
        rule: "widget.hint",
        where,
        message: `${step.hint.handle} is no handle of the class show of the kind ${segment.kind}`,
      });
    } else {
      const ajv = new Ajv2020({ strict: false, allErrors: true });
      const valid = ajv.compile(handle.inputSchema);
      if (!valid(step.hint.arguments)) {
        out.push({
          rule: "widget.hint",
          where,
          message: `the arguments of ${handle.name} break its inputSchema: ${ajv.errorsText(valid.errors)}`,
        });
      }
      const args = step.hint.arguments as { parts?: unknown };
      if (Array.isArray(args?.parts)) {
        named.push(...(args.parts as string[]).map((id) => [id, "hint"] as const));
      }
    }
  }
  const hidden = step.view.hidden ?? [];
  if (position !== undefined && (named.length > 0 || hidden.length > 0)) {
    const partsOf = loaded.parts;
    const all = new Set(partsOf(scene.scene, [], position).map((part) => part.id));
    for (const id of hidden) {
      if (!all.has(id) || partsOf(scene.scene, [id], position).some((part) => part.id === id))
        out.push({
          rule: "widget.hidden",
          where,
          message: `view.hidden names ${id}, which is no part of the scene ${step.view.scene} that the kind ${segment.kind} hides`,
        });
    }
    const shown = new Set(partsOf(scene.scene, hidden, position).map((part) => part.id));
    if (hidden.length > 0 && shown.size === 0) {
      out.push({
        rule: "widget.hidden",
        where,
        message: `view.hidden leaves no part of the scene ${step.view.scene} shown`,
      });
    }
    for (const [id, what] of named) {
      if (!all.has(id))
        out.push({
          rule: "widget.parts",
          where,
          message: `${what} names ${id}, which is no part of the scene ${step.view.scene}`,
        });
      else if (!shown.has(id))
        out.push({
          rule: "widget.parts",
          where,
          message: `${what} names ${id}, which the step's view hides`,
        });
    }
  }
  if (step.state !== undefined)
    checkState(step.state, where, step.view.scene, segment, loaded, scene, out);
  return position;
}

/** The parts a step names itself: those it highlights, its places, its tap_on and its hint's. */
function namedBy(step: Step): string[] {
  const hinted = (step.hint?.arguments as { parts?: unknown } | undefined)?.parts;
  return [
    ...(step.view.parts ?? []),
    ...(step.marks?.places ?? []).map((p) => p.place),
    ...(step.marks?.lays ?? []).map((laid) => laid.place),
    ...(step.marks?.wrong ?? []).map((entry) => entry.place),
    ...(step.marks?.tap_on ?? []),
    ...(Array.isArray(hinted) ? (hinted as string[]) : []),
  ];
}

/**
 * A step shows no part, by its ID, that the tap of a later step of its stage on its scene takes and
 * its own tap does not, where the kind hides the part with no part the step names itself, as the learner would
 * tap the answer in place of the step. A part the kind cannot hide stays, as does one whose hiding
 * takes a part the step names — a gap of a line takes every place after it —, and one that its
 * entry of shown.yaml keeps, whose use it adds to used. The parts are those of the state the step's
 * view lays, from checkStep; a step whose parts cannot be read, for a finding of its own, goes into
 * unread, and its entry keeps what it lists.
 */
function checkHideLater(
  steps: readonly Step[],
  at: number,
  where: string,
  loaded: LoadedKind,
  proven: ReadonlyMap<string, Proven>,
  laid: Json | undefined,
  shown: readonly Shown[],
  used: Map<Shown, Set<string>>,
  unread: Set<string>,
  out: Finding[],
): void {
  const step = steps[at]!;
  const entries = shown.filter((entry) => entry.step === where);
  for (const entry of entries) {
    if (entry.why === "fork" ? step.fork === undefined : step.state === undefined)
      out.push({
        rule: "widget.shown",
        where,
        message: `shown.yaml keeps parts for the ${entry.why === "fork" ? "fork of a step with none" : "own moves of a step that expects no state"}`,
      });
  }
  const scene = proven.get(step.view.scene);
  if (scene === undefined || laid === undefined) {
    unread.add(where);
    return;
  }
  const taken = new Map<string, number>();
  for (let next = at + 1; next < steps.length; next++) {
    const later = steps[next]!;
    if ((later.stage ?? "") !== (step.stage ?? "") || later.view.scene !== step.view.scene)
      continue;
    for (const id of later.marks?.tap_on ?? []) if (!taken.has(id)) taken.set(id, next + 1);
  }
  if (taken.size === 0) return;
  const hidden = step.view.hidden ?? [];
  const partsOf = loaded.parts;
  const shownNow = new Set(partsOf(scene.scene, hidden, laid).map((part) => part.id));
  const own = new Set(step.marks?.tap_on ?? []);
  const named = namedBy(step).filter((id) => shownNow.has(id));
  const afterHiding = new Map<string, Set<string>>();
  const without = (id: string) => {
    let after = afterHiding.get(id);
    if (after === undefined) {
      after = new Set(partsOf(scene.scene, [...hidden, id], laid).map((part) => part.id));
      afterHiding.set(id, after);
    }
    return after;
  };
  const hides = (by: string, id: string) =>
    !without(by).has(id) && named.every((name) => without(by).has(name));
  const refused = new Map<number, string[]>();
  for (const [id, by] of taken) {
    if (own.has(id) || !shownNow.has(id)) continue;
    // A part the kind hides only with another, as a cell of cards with its column, is hidden by the
    // part that takes the fewest with it.
    const with_ = hides(id, id)
      ? id
      : [...shownNow]
          .filter((other) => other !== id && hides(other, id))
          .sort((a, b) => without(b).size - without(a).size || (a < b ? -1 : 1))[0];
    if (with_ === undefined) continue;
    const entry = entries.find((e) => e.parts.includes(id));
    if (entry !== undefined) used.set(entry, (used.get(entry) ?? new Set()).add(id));
    else refused.set(by, [...(refused.get(by) ?? []), with_ === id ? id : `${id} (with ${with_})`]);
  }
  for (const [by, ids] of refused)
    out.push({
      rule: "widget.hide-later",
      where,
      message: `the view shows ${ids.join(", ")}, which step ${by} takes by its tap and the kind hides: view.hidden names each, or the part it goes with, or shown.yaml keeps it`,
    });
}

/**
 * A step's tap lands only on the parts its tap_on names, each by its ID: a part the kind lays
 * inside one it names takes none, so that the step, not an area, says whether a tap rings a group
 * or a card in it. Each new mark of its tap that the step expects, and each its words for a wrong
 * mark name, stands on such a part; a mark an earlier step of the stage expects or lays last on a
 * place, in earlier, stays fixed and takes no tap. A bar or a hop goes across a gap, so every part
 * the tap_on of such a step names is one the kind reports as a gap. A place that is no part of the
 * scene is checkStep's to report. The parts are those of the state the step's view lays, from
 * checkStep, and none is held where a move of the view is refused. With no tap_on, which module-kit refuses beside a tap, there is nothing to hold.
 */
function checkTapOn(
  step: Step,
  where: string,
  loaded: LoadedKind,
  proven: ReadonlyMap<string, Proven>,
  earlier: ReadonlyMap<string, string | undefined>,
  laid: Json | undefined,
  out: Finding[],
): void {
  const marks = step.marks;
  const scene = proven.get(step.view.scene);
  if (
    marks?.tap === undefined ||
    marks.tap_on === undefined ||
    scene === undefined ||
    laid === undefined
  )
    return;
  const taps = marks.tap === "tick" ? ["tick", "cross"] : [marks.tap];
  const parts = loaded.parts(scene.scene, step.view.hidden ?? [], laid) as readonly {
    readonly id: string;
    readonly of?: unknown;
  }[];
  const byId = new Map(parts.map((part) => [part.id, part]));
  const on = new Set(marks.tap_on);
  const tapped = [
    ...marks.places.filter((entry) => earlier.get(entry.place) !== entry.mark),
    ...(marks.wrong ?? []),
  ].filter((entry) => entry.mark !== undefined && taps.includes(entry.mark));
  for (const id of new Set(tapped.map((entry) => entry.place))) {
    if (byId.has(id) && !on.has(id))
      out.push({
        rule: "widget.parts",
        where,
        message: `marks expect a tap on ${id}, which tap_on does not name`,
      });
  }
  if (marks.tap === "bar" || marks.tap === "hop") {
    for (const id of on) {
      const part = byId.get(id);
      if (part !== undefined && part.of !== "gap")
        out.push({
          rule: "widget.gap",
          where,
          message: `tap_on names ${id} for a tap of ${marks.tap}, which goes on a gap, and the kind reports ${id} as no gap`,
        });
    }
  }
}

/**
 * Whether a goal names what the learner is to write, as `strip_end {written}` names the arrows of
 * a strip to fill: a member of the goal whose options give `written`.
 */
const writes = (goal: Json | undefined): boolean =>
  goal !== null &&
  typeof goal === "object" &&
  !Array.isArray(goal) &&
  Object.values(goal).some(
    (options) =>
      options !== null &&
      typeof options === "object" &&
      !Array.isArray(options) &&
      Object.hasOwn(options, "written"),
  );

/** The moves that lay a state from a scene's start; undefined where none are written for it. */
type Written = (state: Json, start: Json) => readonly Json[] | undefined;

/**
 * The moves that write a state of a kind whose search does not play them, in the order they lay
 * it: `sums` searches the fill of the "?" alone, as every fill of every place would pass its
 * limits, and a learner fills each place of a wall or a figure by a tap on it, then on a card, a
 * letter's every cell at once; a product's result is taken apart by its button, first;
 * `dots` searches the copies of the count in its order alone, small figures first, and a learner
 * keeps any figure on a copy by its pieces shaded, then the empty copy; the thing chosen beside the
 * copies is played after them. A scene that keeps copies draws its pieces, so it lays no stick and
 * checks no band: a state of copies with sticks laid or bands checked is none the widget reports; its
 * search presses no button that only draws and slides no top, so a sheet drawn apart, a triangle's
 * height drawn or its top slid is reached by those moves, then by the number chosen;
 * `cells` searches the fill of the "?" alone and tries no candidates, and a learner fills any empty
 * square of a square to fill by a tap on it, then on a thing of the options, after the candidates of
 * the cell the state names, which a fill keeps;
 * `boxes` searches heaps along one line to its answer alone, as every way to lay the things would
 * pass its limits, and a learner puts one thing into any box, the fullest first, for no box may
 * pass the next;
 * `balance` weighs of things alike one of each way to lay them, the first in the letters' order, and
 * a learner takes any letters, on either pan: the weighings past those the scene gives are made in
 * turn, each with the tilt the balance answers, then the things laid and not weighed.
 */
const WRITTEN: Readonly<Record<string, Written>> = {
  balance: (state, start) => {
    const { left, right, weighed, log } = state as { readonly [member: string]: Json };
    const given = (start as { readonly log?: Json }).log;
    if (!Array.isArray(log) || !Array.isArray(given)) return undefined;
    const made = (log as readonly { readonly left: Json; readonly right: Json }[])
      .slice(given.length)
      .map((one) => ({ weigh: { left: one.left, right: one.right } }));
    const put = (things: Json | undefined, on: string) =>
      (things as readonly Json[]).map((n) => ({ put: n, on }));
    return weighed === true ? made : [...made, ...put(left, "left"), ...put(right, "right")];
  },
  boxes: (state) => {
    const { heaps } = state as { readonly heaps?: Json };
    // A heap past any the kind lays, or no count at all, is no state of the widget.
    const counts = (n: Json): n is number => typeof n === "number" && n >= 0 && n <= 100;
    if (!Array.isArray(heaps) || !heaps.every(counts)) return undefined;
    return heaps
      .map((held, i) => Array.from({ length: held }, () => ({ give: { box: i + 1, count: 1 } })))
      .reverse()
      .flat();
  },
  cells: (state) => {
    const { filled, candidates_at: shown } = state as {
      readonly filled?: Json;
      readonly candidates_at?: Json;
    };
    if (filled === null || typeof filled !== "object" || Array.isArray(filled)) return undefined;
    return [
      ...(typeof shown === "string" ? [{ candidates: { cell: shown } }] : []),
      ...Object.entries(filled).map(([at, thing]) => ({ fill: { at, thing } })),
    ];
  },
  sums: (state) => {
    const { filled, apart } = state as { readonly filled?: Json; readonly apart?: Json };
    if (filled === null || typeof filled !== "object" || Array.isArray(filled)) return undefined;
    return [
      ...(apart === true ? [{ "take-apart": true }] : []),
      ...Object.entries(filled).map(([at, number]) => ({ fill: { at, number } })),
    ];
  },
  dots: (state, start) => {
    const { picked, kept, chosen, apart, height, top } = state as {
      readonly picked?: Json;
      readonly kept?: Json;
      readonly chosen?: Json;
      readonly apart?: Json;
      readonly height?: Json;
      readonly top?: Json;
    };
    const choice = chosen === undefined || chosen === null ? [] : [{ choose: chosen }];
    if (apart === true) return [{ apart: {} }, ...choice];
    const drawn = height === true ? [{ height: {} }] : [];
    // A top slides to no place it stands at already.
    const stands = (start as { readonly top?: Json }).top;
    if (typeof top === "number")
      return [...(top === stands ? [] : [{ slide: top }]), ...drawn, ...choice];
    if (height === true) return [...drawn, ...choice];
    const pieces = (list: Json | undefined) =>
      Array.isArray(list) ? list.map((piece) => ({ pick: piece })) : undefined;
    if (!Array.isArray(kept)) return undefined;
    const copies = kept.map((copy) => pieces(copy));
    const shaded = pieces(picked);
    if (shaded === undefined || copies.some((moves) => moves === undefined)) return undefined;
    return [...copies.flatMap((moves) => [...moves!, { keep: {} }]), ...shaded, ...choice];
  },
};

/**
 * Whether the written moves of state, played in turn from the scene's start, lay state itself, as
 * the widget reports it whole — a choice, a supposition or a fill it never makes is no such state.
 */
function writtenReaches(kind: string, loaded: LoadedKind, scene: Proven, state: Json): boolean {
  const start = loaded.kind.start(scene.scene) as Json;
  const moves = Object.hasOwn(WRITTEN, kind) ? WRITTEN[kind]?.(state, start) : undefined;
  if (moves === undefined) return false;
  const laid = play(loaded, scene, start, moves, "", []);
  return (
    laid !== undefined && canonical(laid) !== undefined && canonical(laid) === canonical(state)
  );
}

/**
 * A state with each of its lists of objects, as a pan's things, in one order whatever its own. A
 * list of numbers or of names keeps its order, which may be what the learner made: the lengths
 * written on the sides, a queue.
 */
const inOneOrder = (state: Json): Json => {
  if (state === null || typeof state !== "object") return state;
  if (!Array.isArray(state))
    return Object.fromEntries(Object.entries(state).map(([name, v]) => [name, inOneOrder(v)]));
  const items = (state as readonly Json[]).map(inOneOrder);
  if (!items.every((v) => v !== null && typeof v === "object" && !Array.isArray(v))) return items;
  return items
    .map((v) => [canonical(v) ?? "", v] as const)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, v]) => v);
};

/** The scene a step's state is judged on, with its state graph or why the solver builds none. */
interface Judged {
  readonly kind: string;
  readonly loaded: LoadedKind;
  readonly name: string;
  readonly scene: Proven;
  readonly goal: Json | undefined;
  readonly graph: GraphResult<Json, Json>;
}

/** The state of the graph that lists the same objects in another order, as a finding tells it. */
function reported({ graph }: Judged, state: Json): string | undefined {
  const lists = graph.ok ? canonical(inOneOrder(state)) : undefined;
  if (!graph.ok || lists === undefined) return undefined;
  const node = graph.graph.nodes.find((n) => canonical(inOneOrder(n.state)) === lists);
  return node && `: the widget reports ${JSON.stringify(node.state)}`;
}

/** Holds a state a step takes as right, its own or one of also_right, to the kind: reached, and meeting the goal. */
function checkRight(judged: Judged, state: Json, where: string, out: Finding[]): void {
  const { kind, loaded, name, scene, goal, graph } = judged;
  if (
    graph.ok &&
    graph.graph.at(state) === undefined &&
    !(writes(goal) && !graph.graph.nodes.some((node) => node.goal)) &&
    !writtenReaches(kind, loaded, scene, state)
  ) {
    // A kind's search plays no move of what a learner writes, as the arrows put on a strip to
    // fill, so its graph holds no state of such writing. A goal that names what is written, and
    // that no state the search reaches meets, holds such a state alone; a state whose written
    // moves, played from the start, lay it exactly is reached; any other state the search lacks
    // is one the widget never reports.
    out.push({
      rule: "widget.state",
      where,
      message: `the scene ${name} never reaches the state ${JSON.stringify(state)}${reported(judged, state) ?? ""}`,
    });
  }
  if (!scene.hasGoal || !loaded.kind.meets(scene.scene, state)) {
    out.push({
      rule: "widget.state",
      where,
      message: `the state ${JSON.stringify(state)} meets no goal of its step`,
    });
  }
}

/** Holds a wrong state of a step to the kind, and out of the states the step takes as right. */
function checkWrong(
  judged: Judged,
  state: Json,
  right: ReadonlySet<string>,
  where: string,
  out: Finding[],
): void {
  const key = canonical(state);
  if (key !== undefined && right.has(key)) {
    out.push({
      rule: "widget.state",
      where,
      message: `the wrong state ${JSON.stringify(state)} is one the step takes as right, so its words never come`,
    });
    return;
  }
  // A wrong state the search lacks may be one the learner writes, so only one that lists a reached
  // state's objects in another order is refused: app compares lists in order, and its words would
  // never come.
  const { graph } = judged;
  if (!graph.ok || graph.graph.at(state) !== undefined) return;
  const other = reported(judged, state);
  if (other !== undefined && !writtenReaches(judged.kind, judged.loaded, judged.scene, state))
    out.push({
      rule: "widget.state",
      where,
      message: `the scene ${judged.name} never reaches the wrong state ${JSON.stringify(state)}${other}`,
    });
}

function checkState(
  expected: NonNullable<Step["state"]>,
  where: string,
  sceneName: string,
  segment: Interactive,
  loaded: LoadedKind,
  scene: Proven,
  out: Finding[],
): void {
  const right = [expected.state, ...(expected.also_right ?? [])];
  const wrong = (expected.wrong ?? []).map((w) => w.state);
  const none = [...right, ...wrong].find((state) => !loaded.validState(state));
  if (none !== undefined) {
    out.push({
      rule: "widget.state",
      where,
      message: `no state of the kind: ${JSON.stringify(none)}`,
    });
    return;
  }
  let own = scene;
  let json = segment.scenes[sceneName]!.scene;
  if (expected.goal !== undefined) {
    json = { ...(json as Record<string, Json>), goal: expected.goal };
    const proven = proveScene(loaded, json, `${where} state.goal`, out);
    if (proven === undefined) return;
    checkKey(proven, expected.key, `${where} state.key`, out);
    own = proven;
  }
  const graph = stateGraph(loaded.kind, json, SEED);
  if (!graph.ok) {
    out.push({
      rule: "widget.state",
      where,
      message: `the kind solver builds no graph of the scene ${sceneName}'s states (${graph.undecided}), so no state of it is proved reachable`,
    });
  }
  const judged: Judged = {
    kind: segment.kind,
    loaded,
    name: sceneName,
    scene: own,
    goal: (json as { readonly goal?: Json }).goal,
    graph,
  };
  for (const state of right) checkRight(judged, state, where, out);
  // A state with no canonical form, as one that holds a fraction, equals none by it.
  const keys = new Set(right.map(canonical).filter((key) => key !== undefined));
  for (const state of wrong) checkWrong(judged, state, keys, where, out);
}

/**
 * The scene vectors the gate writes of a task's scene: every state that meets the goal and those on
 * the way to them, or why there are none.
 */
export function sceneVectors(
  loaded: LoadedKind,
  id: string,
  scene: Json,
): string | { readonly why: string } {
  const result = stateGraph(loaded.kind, scene, SEED);
  if (!result.ok)
    return { why: `the kind solver builds no graph of the scene's states (${result.undecided})` };
  const nodes = result.graph.nodes;
  const chosen = new Set<number>();
  for (const node of nodes.filter((n) => n.goal)) {
    chosen.add(node.index);
    for (let parent = node.parent; parent !== null; parent = nodes[parent.from]!.parent) {
      chosen.add(parent.from);
    }
  }
  if (![...chosen].some((index) => !nodes[index]!.goal)) {
    const other = nodes.find((n) => !n.goal);
    if (other !== undefined) chosen.add(other.index);
  }
  const states = [...chosen].sort((a, b) => a - b).map((index) => nodes[index]!);
  if (!states.some((n) => n.goal) || !states.some((n) => !n.goal))
    return { why: "the kind solver finds no state that meets the goal and one that does not" };
  const lines = [
    "# Written by tools/widgets/gate.ts from the task's scene by the kind solver: run the gate with",
    "# --write again, never edit this file.",
    `id: ${id}`,
    "states:",
    ...states.flatMap((n) => [
      `  - state: ${stringify(n.state, { collectionStyle: "flow", lineWidth: 0 }).trimEnd()}`,
      `    meets: ${n.goal}`,
    ]),
  ];
  return `${lines.join("\n")}\n`;
}

/** Every finding of one module, writing its scene vectors when asked. */
export async function checkModule(
  folder: string,
  widgets: Widgets,
  sums: ReadonlyMap<string, string>,
  write = false,
  shown: readonly Shown[] = [],
): Promise<Finding[]> {
  const out: Finding[] = pictureSizes(folder).map((found) => ({ rule: "picture.size", ...found }));
  const mine = shown.filter((entry) => entry.module === basename(resolve(folder)));
  const used = new Map<Shown, Set<string>>();
  const unread = new Set<string>();
  const uses = new Map<string, Set<number>>();
  const use = (kind: string, schema: number) =>
    uses.set(kind, (uses.get(kind) ?? new Set()).add(schema));
  const walkthroughScenes = new Map<string, Set<string>>();

  for (const file of yamlFiles(join(folder, "lessons"))) {
    const lesson = packaged(
      readYaml<{ segments?: readonly { interactive?: Interactive }[] }>(
        join(folder, "lessons", file),
      ),
    );
    for (const [place, segment] of (lesson.segments ?? []).entries()) {
      const interactive = segment.interactive;
      if (interactive === undefined) continue;
      const where = `lessons/${file} segment ${place + 1}`;
      const loaded = await widgets.kind(interactive.kind);
      if (loaded === undefined) {
        out.push({
          rule: "widget.kind",
          where,
          message: `widgets ${widgets.version} has no kind ${interactive.kind}`,
        });
        for (const at of interactive.walkthrough.steps.keys())
          unread.add(`${where} step ${at + 1}`);
        continue;
      }
      use(interactive.kind, interactive.scene_schema);
      const proven = new Map<string, Proven>();
      const seen = walkthroughScenes.get(interactive.kind) ?? new Set<string>();
      walkthroughScenes.set(interactive.kind, seen);
      for (const [name, entry] of Object.entries(interactive.scenes)) {
        const key = board(entry.scene);
        if (key !== undefined) seen.add(key);
        const p = proveScene(loaded, entry.scene, `${where} scene ${name}`, out);
        if (p === undefined) continue;
        checkKey(p, entry.key, `${where} scene ${name}`, out);
        proven.set(name, p);
      }
      const handles = handlesOf(folder, interactive.kind);
      const stays = new Map<string, Map<string, string | undefined>>();
      const steps = interactive.walkthrough.steps;
      for (const [at, step] of steps.entries()) {
        const laid = checkStep(
          step,
          `${where} step ${at + 1}`,
          interactive,
          loaded,
          proven,
          handles,
          out,
        );
        const earlier = stays.get(step.stage ?? "") ?? new Map<string, string | undefined>();
        checkTapOn(step, `${where} step ${at + 1}`, loaded, proven, earlier, laid, out);
        checkHideLater(
          steps,
          at,
          `${where} step ${at + 1}`,
          loaded,
          proven,
          laid,
          mine,
          used,
          unread,
          out,
        );
        for (const entry of [...(step.marks?.places ?? []), ...(step.marks?.lays ?? [])])
          earlier.set(entry.place, entry.mark);
        stays.set(step.stage ?? "", earlier);
      }
    }
  }

  for (const entry of mine.filter((e) => !unread.has(e.step))) {
    for (const id of entry.parts.filter((part) => !used.get(entry)?.has(part)))
      out.push({
        rule: "widget.shown",
        where: entry.step,
        message: `shown.yaml keeps ${id}, which the step would not show against the rule`,
      });
  }

  for (const file of yamlFiles(join(folder, "tasks"))) {
    const task = packaged(readYaml<TaskFile>(join(folder, "tasks", file)));
    if (task.widget === undefined) continue;
    const where = `tasks/${file}`;
    const loaded = await widgets.kind(task.widget.kind);
    if (loaded === undefined) {
      out.push({
        rule: "widget.kind",
        where,
        message: `widgets ${widgets.version} has no kind ${task.widget.kind}`,
      });
      continue;
    }
    use(task.widget.kind, task.widget.scene_schema);
    const sceneKey = board(task.widget.scene);
    if (sceneKey !== undefined && walkthroughScenes.get(task.widget.kind)?.has(sceneKey)) {
      out.push({
        rule: "widget.reach",
        where,
        message: "the task's scene is a walkthrough's, but for its goal: the walkthrough plays it",
      });
    }
    const proven = proveScene(loaded, task.widget.scene, where, out);
    if (proven === undefined) continue;
    if (!proven.hasGoal) {
      out.push({ rule: "widget.key", where, message: "the task's scene has no goal" });
      continue;
    }
    let byState = false;
    for (const [at, item] of task.items.entries()) {
      if ((item.answer_slots ?? []).some((slot) => slot.binding === "widget")) byState = true;
      else if (!mapsToItem(proven.key!, item)) {
        out.push({
          rule: "widget.task-key",
          where: task.items.length > 1 ? `${where} item ${at + 1}` : where,
          message: `the kind solver proves ${JSON.stringify(proven.key)}, which maps to no key of the item's answer slots`,
        });
      }
    }
    const vectorsFile = join(folder, "scene-vectors", `${task.id}.yaml`);
    if (byState) {
      const vectors = sceneVectors(loaded, task.id, task.widget.scene);
      if (typeof vectors !== "string") {
        out.push({ rule: "widget.scene-vectors", where, message: vectors.why });
      } else if (write) {
        mkdirSync(join(folder, "scene-vectors"), { recursive: true });
        writeFileSync(vectorsFile, vectors);
      } else if (!existsSync(vectorsFile) || readFileSync(vectorsFile, "utf8") !== vectors) {
        out.push({
          rule: "widget.scene-vectors",
          where,
          message: `scene-vectors/${task.id}.yaml is not what the gate writes: run it with --write`,
        });
      }
    }
  }

  for (const [kind, schemas] of uses) {
    for (const suffix of [".html", ".bundle.json", ".handles.json"]) {
      const name = `${kind}${suffix}`;
      const file = join(folder, "widgets", name);
      const wanted = sums.get(name);
      if (wanted === undefined) {
        out.push({
          rule: "widget.files",
          where: `widgets/${name}`,
          message: `the release of widgets ${widgets.version} has no ${name}`,
        });
      } else if (!existsSync(file) || sha256(readFileSync(file)) !== wanted) {
        out.push({
          rule: "widget.files",
          where: `widgets/${name}`,
          message: `not the ${name} of the release of widgets ${widgets.version}`,
        });
      }
    }
    const bundleFile = join(folder, "widgets", `${kind}.bundle.json`);
    if (!existsSync(bundleFile)) continue;
    const bundle = JSON.parse(readFileSync(bundleFile, "utf8")) as {
      kind?: string;
      kind_version?: string;
    };
    const major = Number(/^(\d+)\./.exec(bundle.kind_version ?? "")?.[1]);
    for (const schema of schemas) {
      if (bundle.kind !== kind || major !== schema) {
        out.push({
          rule: "widget.files",
          where: `widgets/${kind}.bundle.json`,
          message: `the bundle is of ${bundle.kind} ${bundle.kind_version}, and the module writes ${kind} by scene schema ${schema}`,
        });
      }
    }
  }
  return out;
}

/** The command: its status, with each finding and failure on stderr. */
export async function main(
  args: readonly string[],
  widgets: Widgets = installedWidgets(),
  shownFile?: string,
): Promise<number> {
  let write = false;
  let release = "widgets";
  const modules: string[] = [];
  for (let at = 0; at < args.length; at++) {
    const arg = args[at]!;
    if (arg === "--write") write = true;
    else if (arg === "--release" && at + 1 < args.length) release = args[++at]!;
    else if (arg.startsWith("-")) {
      console.error(
        "usage: node tools/widgets/gate.ts [--write] [--release <folder>] <module folder>...",
      );
      return 2;
    } else modules.push(arg);
  }
  if (modules.length === 0) {
    console.error(
      "usage: node tools/widgets/gate.ts [--write] [--release <folder>] <module folder>...",
    );
    return 2;
  }
  try {
    const sums = readRelease(release, widgets);
    const shown = readShown(shownFile);
    let refused = false;
    for (const entry of shown) {
      if (!existsSync(join(import.meta.dirname, "..", "..", "modules", entry.module))) {
        console.error(`shown.yaml: ${entry.step}: widget.shown: no module ${entry.module}`);
        refused = true;
      }
    }
    for (const folder of modules) {
      const findings = await checkModule(folder, widgets, sums, write, shown);
      for (const f of findings) console.error(`${folder}: ${f.where}: ${f.rule}: ${f.message}`);
      if (findings.length > 0) refused = true;
      else console.log(`${folder}: the kinds of widgets ${widgets.version} accept it`);
    }
    return refused ? 1 : 0;
  } catch (error) {
    if (error instanceof GateError) {
      console.error(`widgets gate: ${error.message}`);
      return 2;
    }
    throw error;
  }
}

if (import.meta.main) process.exitCode = await main(process.argv.slice(2));
