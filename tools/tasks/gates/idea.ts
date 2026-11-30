// The ideas of a module's topics, sources/<module>/topics/<topic>.md, by the header each opens with
// between two lines of ---: its ID, the share of its tasks that show a picture, its solvers, the
// questions they answer and those whose answer is read off the picture; and the module's catalogues
// of traps and techniques, by which a task's trap and technique IDs are known.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

/**
 * The conditions under which a question is read off the picture in one task and not in another,
 * each by its name in an idea's header: alt-counts-key, when the words of the statement's picture
 * count the thing the statement's "how many" asks for by the key — "9 apples" of a tree of apples
 * and birds, not the sum of its apples, pears and bananas.
 */
export const READ_OFF_WHEN = ["alt-counts-key"] as const;

/** A question read off the picture: in every task that asks it, or only in one that meets when. */
export type ReadOff = { ask: string; when?: (typeof READ_OFF_WHEN)[number] };

/** What the gates read of a topic's idea. */
export type Idea = {
  id: string;
  /** The kinds of picture-kit the topic's pictures are, the picture of choices among them. */
  kinds: string[];
  /** The share of the topic's tasks, in percent, whose statement shows a picture. */
  picture: number;
  /** The topic's solvers of picture-kit, by name; a task's question selects one. */
  solvers: string[];
  questions: string[];
  /** The questions whose answer is read off the picture: reading it is the skill. */
  readOff: ReadOff[];
};

const LOCAL_ID = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

/** The header of a text of Markdown, between its first line, ---, and the next ---; none without. */
export function frontMatter(text: string): string | undefined {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== "---") return undefined;
  const end = lines.indexOf("---", 1);
  return end < 0 ? undefined : lines.slice(1, end).join("\n");
}

function names(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

/**
 * The idea a header gives, or what is wrong with it: an id that is the file's, picture a share from
 * 0 to 100, solver a name or a list of names, kinds and questions lists of names, and read_off,
 * when given, a list of the topic's questions, each by its name or as a mapping of its name to a
 * condition of READ_OFF_WHEN, `{how-many: alt-counts-key}`.
 */
export function ideaOf(header: string, topic: string): Idea | string[] {
  let value: unknown;
  try {
    value = parse(header);
  } catch (error) {
    return [`the header is no YAML: ${(error as Error).message.split("\n")[0]}`];
  }
  if (value === null || typeof value !== "object" || Array.isArray(value))
    return ["the header is no mapping"];
  const { id, kinds, picture, solver, questions, read_off } = value as Record<string, unknown>;
  const problems: string[] = [];
  if (id !== topic) problems.push(`id: must be the file's topic, ${topic}`);
  if (!names(kinds)) problems.push("kinds: must be a list of kinds of picture-kit");
  if (typeof picture !== "number" || picture < 0 || picture > 100)
    problems.push("picture: must be a share from 0 to 100");
  const solvers = typeof solver === "string" ? [solver] : solver;
  if (!names(solvers) || solvers.length === 0)
    problems.push("solver: must be a solver's name or a list of them");
  if (!names(questions)) problems.push("questions: must be a list of questions");
  const readOff = readOffOf(read_off ?? []);
  if (readOff === undefined)
    problems.push(
      `read_off: must be a list of the topic's questions, each a name or a name with its condition, ${READ_OFF_WHEN.join(" or ")}`,
    );
  else if (names(questions))
    for (const { ask } of readOff.filter((q) => !questions.includes(q.ask)))
      problems.push(`read_off: ${ask} is none of the topic's questions`);
  if (problems.length > 0) return problems;
  return {
    id: topic,
    kinds: kinds as string[],
    picture: picture as number,
    solvers: solvers as string[],
    questions: questions as string[],
    readOff: readOff as ReadOff[],
  };
}

/** The questions of read_off, each a name or a mapping of one name to its condition; none when it is no such list. */
function readOffOf(value: unknown): ReadOff[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const out: ReadOff[] = [];
  for (const item of value) {
    if (typeof item === "string") {
      out.push({ ask: item });
      continue;
    }
    const entries: [string, unknown][] =
      item !== null && typeof item === "object" ? Object.entries(item) : [];
    const [ask, when] = entries[0] ?? ["", undefined];
    const known = READ_OFF_WHEN.find((w) => w === when);
    if (entries.length !== 1 || known === undefined) return undefined;
    out.push({ ask, when: known });
  }
  return out;
}

/**
 * The ideas of the topics of a source, by topic: each file topics/<topic>.md with a header. A file
 * with none — a catalogue of the topics' mistakes or ways — is no idea. What is wrong with a header
 * is given by topic.
 */
export function readIdeas(sourceFolder: string): {
  ideas: Map<string, Idea>;
  problems: Map<string, string[]>;
} {
  const ideas = new Map<string, Idea>();
  const problems = new Map<string, string[]>();
  const folder = join(sourceFolder, "topics");
  const files = existsSync(folder)
    ? readdirSync(folder).filter((name) => name.endsWith(".md"))
    : [];
  for (const name of files.sort()) {
    const topic = name.slice(0, -".md".length);
    const header = frontMatter(readFileSync(join(folder, name), "utf8"));
    if (header === undefined) continue;
    const idea = ideaOf(header, topic);
    if (Array.isArray(idea)) problems.set(topic, idea);
    else ideas.set(topic, idea);
  }
  return { ideas, problems };
}

/**
 * The IDs a catalogue of Markdown names: each item of a list that begins with an ID and a colon,
 * `- misread-balance: …`, and each heading that is an ID alone, `### misread-balance`.
 */
export function markdownIds(text: string): string[] {
  const ids: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const found =
      /^\s*[-*]\s+`?([a-z][a-z0-9]*(?:-[a-z0-9]+)*)`?\s*:/.exec(line) ??
      /^#{2,4}\s+`?([a-z][a-z0-9]*(?:-[a-z0-9]+)*)`?\s*$/.exec(line);
    if (found) ids.push(found[1]!);
  }
  return ids;
}

/** A catalogue of IDs, with the file it was read from; none when the module has no catalogue. */
export type Catalogue = { ids: Set<string>; file: string } | undefined;

/**
 * A catalogue of the module: the keys under its key in the module's YAML file, traps.yaml or
 * techniques.yaml, when the module has it; else the IDs of the source's Markdown catalogue,
 * mistakes.md or ways.md, beside the topics' ideas or in the source's folder.
 */
export function readCatalogue(
  moduleFolder: string,
  sourceFolder: string,
  yamlFile: string,
  key: string,
  markdown: string,
): Catalogue {
  const own = join(moduleFolder, yamlFile);
  if (existsSync(own)) {
    const value = parse(readFileSync(own, "utf8")) as Record<string, unknown> | null;
    const members = value?.[key];
    const ids =
      members !== null && typeof members === "object" ? Object.keys(members as object) : [];
    return { ids: new Set(ids.filter((id) => LOCAL_ID.test(id))), file: `modules: ${yamlFile}` };
  }
  for (const where of ["topics", "."]) {
    const path = join(sourceFolder, where, markdown);
    if (existsSync(path))
      return {
        ids: new Set(markdownIds(readFileSync(path, "utf8"))),
        file: where === "." ? markdown : `topics/${markdown}`,
      };
  }
  return undefined;
}

/** The skills of the module's graph, skill-graph.yaml, by ID; none when it has no graph. */
export function readSkills(moduleFolder: string): string[] | undefined {
  const path = join(moduleFolder, "skill-graph.yaml");
  if (!existsSync(path)) return undefined;
  const value = parse(readFileSync(path, "utf8")) as { skills?: unknown } | null;
  const skills = value?.skills;
  return skills !== null && typeof skills === "object" ? Object.keys(skills as object) : [];
}
