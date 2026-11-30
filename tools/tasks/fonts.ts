// The font the pictures' words are drawn in: Golos Text, the first family picture-kit names, from
// its repository at a commit, each file held to its sha256 here. The files lie in tools/tasks/fonts/
// beside the font's license, the SIL Open Font License 1.1, which lets them be redistributed with
// its text; they never enter a module's package, and a picture drawn with them is no Font Software
// under that license:
//
//   node tools/tasks/fonts.ts           fetch the files from GitHub at the commit, check, write
//   node tools/tasks/fonts.ts --check   read the files there are, and fail unless each is pinned
//
// The check reads no network: the sums are what the fetch held the commit's files to. Only the
// weights picture-kit draws words in are taken, static files, since resvg-js 2.6.2 draws a
// variable font at its default weight alone. Run from the repository's root, as the recipes run it.

import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

/** The font's repository and the commit its files are taken at: the one Google Fonts ships. */
export const REPOSITORY = "googlefonts/golos-text";
export const COMMIT = "58e7cb1b36693c4d017c33c2c52dc60027449053";

/** The family the files hold, as picture-kit's SVG names it. */
export const FAMILY = "Golos Text";

/** Where the files lie, from the repository's root. */
export const FOLDER = "tools/tasks/fonts";

/** Each file by its name in FOLDER: its path in the font's repository and its sha256. */
export const FILES: Readonly<Record<string, { path: string; sha256: string }>> = {
  "GolosText-SemiBold.ttf": {
    path: "fonts/ttf/GolosText-SemiBold.ttf",
    sha256: "5f97e852a85def72cd4266cc88289cf0e61a141775973321b0a0821f29e13d51",
  },
  "GolosText-Bold.ttf": {
    path: "fonts/ttf/GolosText-Bold.ttf",
    sha256: "801bf2fa45eef3665bee25e602df0484ad6b7146c7652966c9281584867b1271",
  },
  "GolosText-ExtraBold.ttf": {
    path: "fonts/ttf/GolosText-ExtraBold.ttf",
    sha256: "2fe6f74835cdeeda2a8ddad7f62cd08f67e0095bcce84c338687127602e019a2",
  },
  "OFL.txt": {
    path: "OFL.txt",
    sha256: "ff532f9e8789f09a9fdffc3c0954eedfb0a48be77b2e2eb90f5f82e4f347f50c",
  },
};

/** The font files the rasteriser loads, as absolute paths: FILES but the license. */
export const FONT_FILES: readonly string[] = Object.keys(FILES)
  .filter((name) => name.endsWith(".ttf"))
  .map((name) => resolve(import.meta.dirname, "fonts", name));

/** The bytes of a file of the font's repository at the commit, by its path there. */
export type Get = (path: string) => Promise<Uint8Array>;

export function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

/** What differs between the files of a folder and FILES: a sum, a file missing or one not pinned. */
export function problemsOf(
  read: (name: string) => Uint8Array | undefined,
  names: readonly string[],
) {
  const problems: string[] = [];
  for (const [name, { sha256: wanted }] of Object.entries(FILES)) {
    const bytes = read(name);
    if (bytes === undefined)
      problems.push(`fonts: ${FOLDER}/${name} is missing; run just tasks-fonts`);
    else if (sha256(bytes) !== wanted)
      problems.push(`fonts: ${FOLDER}/${name} is not the file pinned at ${COMMIT}`);
  }
  for (const name of names) {
    if (!Object.hasOwn(FILES, name)) problems.push(`fonts: ${FOLDER}/${name} is not pinned`);
  }
  return problems;
}

/** The files of FILES from the commit, each held to its sum before any is written. */
export async function fetchAll(get: Get): Promise<Map<string, Uint8Array>> {
  const files = new Map<string, Uint8Array>();
  for (const [name, { path, sha256: wanted }] of Object.entries(FILES)) {
    const bytes = await get(path);
    if (sha256(bytes) !== wanted) {
      throw new Error(`fonts: ${path} at ${COMMIT} is not the file pinned; nothing is written`);
    }
    files.set(name, bytes);
  }
  return files;
}

/** How often one file is asked for before the script stops. */
const TRIES = 4;

/**
 * The files of the commit from GitHub's raw files, by the commit, which no push can move. A failed
 * request is asked again, a little later each time; a file that is not there is not.
 */
export function fromGitHub(
  fetcher: typeof fetch = fetch,
  wait: (ms: number) => Promise<void> = (ms) => new Promise((done) => setTimeout(done, ms)),
): Get {
  return async (path) => {
    const url = `https://raw.githubusercontent.com/${REPOSITORY}/${COMMIT}/${path}`;
    for (let attempt = 1; ; attempt++) {
      let failure: string;
      try {
        const response = await fetcher(url);
        if (response.ok) return new Uint8Array(await response.arrayBuffer());
        if (response.status === 404) throw new Error(`fonts: ${url} is not there`);
        failure = `HTTP ${response.status}`;
      } catch (error) {
        if ((error as Error).message.startsWith("fonts:")) throw error;
        failure = (error as Error).message;
      }
      if (attempt === TRIES) throw new Error(`fonts: ${url}: ${failure}`);
      await wait(500 * 2 ** attempt);
    }
  };
}

/** The problems of the folder at root, or none once the fetched files are written there. */
export async function main(root: string, check: boolean, get: Get = fromGitHub()) {
  const folder = join(root, FOLDER);
  if (!check) {
    const files = await fetchAll(get);
    mkdirSync(folder, { recursive: true });
    for (const [name, bytes] of files) writeFileSync(join(folder, name), bytes);
  }
  let names: string[] = [];
  try {
    names = readdirSync(folder);
  } catch {
    // A missing folder is reported file by file below.
  }
  return problemsOf((name) => {
    try {
      return readFileSync(join(folder, name));
    } catch {
      return undefined;
    }
  }, names);
}

if (import.meta.main) {
  const problems = await main(process.cwd(), process.argv.includes("--check"));
  for (const problem of problems) console.log(problem);
  console.log(problems.length === 0 ? "fonts: ok" : `fonts: ${problems.length} problems`);
  process.exitCode = problems.length === 0 ? 0 : 1;
}
