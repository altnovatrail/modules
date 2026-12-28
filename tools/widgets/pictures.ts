// The sizes of the pictures a module's files show. The converter writes the width and the height of
// each picture it draws, but a task or a lesson written by hand that shows the same picture holds
// them typed, and a picture drawn again leaves those behind: the page then stretches it or jumps.

import { closeSync, existsSync, openSync, readdirSync, readFileSync, readSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { ZOOM } from "../tasks/render.ts";

/** A picture shown at a size other than its file's: the file that shows it, and why it is wrong. */
export interface SizeFound {
  readonly where: string;
  readonly message: string;
}

const SIGNATURE = "89504e470d0a1a0a";

/** pngSize is the size in pixels that the header of a PNG gives, none when the file is no PNG. */
export function pngSize(file: string): { width: number; height: number } | undefined {
  const head = Buffer.alloc(24);
  const open = openSync(file, "r");
  try {
    readSync(open, head, 0, head.length, 0);
  } finally {
    closeSync(open);
  }
  if (head.toString("hex", 0, 8) !== SIGNATURE) return undefined;
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

type Shown = { picture: string; width: number; height: number };

/** shownIn lists every picture a part of a file shows with its size, wherever it stands. */
function shownIn(value: unknown): Shown[] {
  if (value === null || typeof value !== "object") return [];
  const { picture, width, height } = value as Partial<Shown>;
  const own =
    typeof picture === "string" && typeof width === "number" && typeof height === "number"
      ? [{ picture, width, height }]
      : [];
  return [...own, ...Object.values(value).flatMap(shownIn)];
}

/** The folders of a module that hold its lessons and tasks, in its own language and in the others. */
function foldersOf(module: string): string[] {
  const languages = join(module, "translations");
  const roots = [
    "",
    ...(existsSync(languages) ? readdirSync(languages).map((l) => `translations/${l}/`) : []),
  ];
  return roots
    .flatMap((root) => [`${root}lessons`, `${root}tasks`])
    .filter((folder) => existsSync(join(module, folder)));
}

/** pictureSizes finds each picture a lesson or a task of a module shows at a size not its file's. */
export function pictureSizes(module: string): SizeFound[] {
  const out: SizeFound[] = [];
  for (const folder of foldersOf(module))
    for (const name of readdirSync(join(module, folder)).sort()) {
      if (!name.endsWith(".yaml")) continue;
      const text = readFileSync(join(module, folder, name), "utf8");
      if (!text.includes("picture:")) continue;
      for (const shown of shownIn(parse(text))) {
        const file = join(module, "media", shown.picture);
        // That a picture is there is module-kit's to say.
        const size = existsSync(file) ? pngSize(file) : undefined;
        if (!size) continue;
        const [width, height] = [Math.round(size.width / ZOOM), Math.round(size.height / ZOOM)];
        if (shown.width !== width || shown.height !== height)
          out.push({
            where: `${folder}/${name}`,
            message: `${shown.picture} is ${width} by ${height}, not ${shown.width} by ${shown.height}`,
          });
      }
    }
  return out;
}
