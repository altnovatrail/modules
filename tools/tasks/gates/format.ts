// G7, the format: what the converter refuses in a task, each problem in its task, and module-kit's
// check of the module with every task of the source in it, each breach of a rule found in the task
// whose file or picture breaks it, and the others in the module.

import { spawnSync } from "node:child_process";
import {
  accessSync,
  constants,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, relative } from "node:path";
import { parseDocument } from "yaml";
import {
  type Converted,
  convertTask,
  OWNED_TASKS,
  owned,
  TRANSLATED_PICTURES,
  TRANSLATIONS,
} from "../convert.ts";
import { type Placed, SourceError } from "../source.ts";

/** The module-kit on the PATH, as the stage toolchain-core holds it; none when it is not there. */
export function moduleKitOnPath(path = process.env.PATH ?? ""): string | undefined {
  for (const dir of path.split(delimiter).filter(Boolean)) {
    const bin = join(dir, "module-kit");
    try {
      accessSync(bin, constants.X_OK);
      return bin;
    } catch {
      // Not in this folder.
    }
  }
  return undefined;
}

/** A file's text, or null where there is none: read at once, with no check before it to race. */
function readIfThere(file: string): string | null {
  try {
    return readFileSync(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/**
 * What module-kit found: the breaches of each task, by its ID, and those of the module; and failed,
 * why it could not check the module, when it could not.
 */
export type FormatFound = { tasks: Map<string, string[]>; module: string[]; failed?: string };

/**
 * The breaches module-kit's check prints for the module in folder, one a line, `<file> <where>:
 * <rule>: <message>` or `<file>: <rule>: <message>`, each in the task whose tasks/<id>.yaml it
 * names or whose picture it names by pictures, and the rest in the module; the line that sums them
 * up is no breach.
 */
export function breaches(
  output: string,
  folder: string,
  pictures: ReadonlyMap<string, string>,
): FormatFound {
  const found: FormatFound = { tasks: new Map(), module: [] };
  for (const line of output.split("\n").filter((l) => l.trim() !== "")) {
    if (line.startsWith(`${folder}:`)) {
      if (!/refuses the module|breaks no rule/.test(line))
        found.module.push(line.slice(folder.length + 2));
      continue;
    }
    if (!line.startsWith(`${folder}/`)) {
      found.module.push(line);
      continue;
    }
    const space = line.indexOf(" ");
    const file = relative(folder, (space < 0 ? line : line.slice(0, space)).replace(/:$/, ""));
    const message = space < 0 ? "breaks a rule" : line.slice(space + 1);
    const id = /^tasks\/([^/]+)\.yaml$/.exec(file)?.[1] ?? pictures.get(file);
    if (id === undefined) found.module.push(`${file} ${message}`);
    else found.tasks.set(id, [...(found.tasks.get(id) ?? []), message]);
  }
  return found;
}

/** The tasks the converter turns into the module's, and the problems of each it refuses, by its ID: a build's words. */
export function convertAll(
  tasks: readonly Placed[],
  module: string,
  band: string,
): { converted: Converted[]; refused: Map<string, string[]> } {
  const converted: Converted[] = [];
  const refused = new Map<string, string[]>();
  for (const placed of tasks) {
    try {
      converted.push(convertTask(placed, module, band));
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      refused.set(placed.task.id, [...error.problems]);
    }
  }
  return { converted, refused };
}

/**
 * The module in moduleFolder, with the converted tasks in place of its own, checked by the
 * module-kit at bin, in a temporary folder.
 */
export function checkFormat(
  moduleFolder: string,
  tasks: readonly Converted[],
  bin: string,
): FormatFound {
  const root = mkdtempSync(join(tmpdir(), "tasks-gates-"));
  try {
    const folder = join(root, "module");
    // The converter's files give way to the tasks as the source converts them now; a task written by
    // hand in tasks/ stays, as build leaves it, since a lesson may name it. The translations go, and
    // the manifest names none: the gate of translations holds them, and a language with a file
    // missing — of a task not built yet — would be a breach of the module here.
    cpSync(moduleFolder, folder, {
      recursive: true,
      filter: (path) => {
        const at = relative(moduleFolder, path);
        const under = (o: string) => at === o || at.startsWith(`${o}/`);
        if ([TRANSLATIONS, `media/${TRANSLATED_PICTURES}`].some(under)) return false;
        if (at === "tasks" || !OWNED_TASKS.some(under)) return true;
        return !owned(moduleFolder, at);
      },
    });
    const manifest = join(folder, "manifest.yaml");
    const text = readIfThere(manifest);
    if (text !== null) {
      const doc = parseDocument(text);
      if (doc.hasIn(["languages", "translations"])) {
        doc.deleteIn(["languages", "translations"]);
        writeFileSync(manifest, doc.toString({ lineWidth: 0 }));
      }
    }
    const pictures = new Map<string, string>();
    mkdirSync(join(folder, "tasks"), { recursive: true });
    for (const converted of tasks) {
      writeFileSync(join(folder, "tasks", `${converted.id}.yaml`), converted.yaml);
      for (const picture of converted.pictures) {
        const path = `media/${picture.path}`;
        mkdirSync(join(folder, path, ".."), { recursive: true });
        writeFileSync(join(folder, path), picture.png);
        pictures.set(path, converted.id);
      }
    }
    const run = spawnSync(bin, ["check", folder], { encoding: "utf8" });
    const found = breaches(`${run.stdout ?? ""}${run.stderr ?? ""}`, folder, pictures);
    if (run.status !== 0 && run.status !== 1)
      found.failed = `module-kit could not check the module: ${run.error?.message ?? `exit ${run.status}`}`;
    return found;
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
