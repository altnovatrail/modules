import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { BALANCE_IDEA, temporary } from "../testing.ts";
import {
  frontMatter,
  ideaOf,
  markdownIds,
  mistakesOf,
  readCatalogue,
  readIdeas,
  readSkills,
} from "./idea.ts";

test("an idea's header is between its first line --- and the next", () => {
  assert.equal(frontMatter("---\nid: a\n---\n# A"), "id: a");
  assert.equal(frontMatter("# A\n---\n"), undefined);
  assert.equal(frontMatter("---\nid: a\n"), undefined);
});

test("an idea gives its kinds, share of pictures, solvers, questions and questions read off", () => {
  assert.deepEqual(ideaOf(frontMatter(BALANCE_IDEA)!, "balance"), {
    id: "balance",
    kinds: ["balance", "choices"],
    picture: 100,
    solvers: ["balance"],
    questions: ["heaviest", "lightest", "how-many", "heavier"],
    readOff: [{ ask: "heavier" }],
    limits: [],
    told: [],
  });
  const many = ideaOf(
    "id: paths\nkinds: [grid]\npicture: 100\nsolver: [grid, commands]\nquestions: [reaches]  # a comment\n",
    "paths",
  );
  assert.deepEqual(many, {
    id: "paths",
    kinds: ["grid"],
    picture: 100,
    solvers: ["grid", "commands"],
    questions: ["reaches"],
    readOff: [],
    limits: [],
    told: [],
  });
  const counted = ideaOf(
    "id: c\nkinds: [groups]\npicture: 100\nsolver: groups\nquestions: [how-many, read]\nread_off: [{how-many: alt-counts-key}, read]\n",
    "c",
  );
  assert.deepEqual((counted as { readOff: unknown }).readOff, [
    { ask: "how-many", when: "alt-counts-key" },
    { ask: "read" },
  ]);
});

test("an idea names its types of task, each once, where its module sets them", () => {
  const typed = BALANCE_IDEA.replace("answer: both", "types: [lower-pan, swap]\nanswer: both");
  const given = ideaOf(frontMatter(typed)!, "balance") as { types?: string[] };
  assert.deepEqual(given.types, ["lower-pan", "swap"]);
  for (const types of ["[swap, swap]", "swap", "[3]"])
    assert.deepEqual(
      ideaOf(frontMatter(typed.replace("[lower-pan, swap]", types))!, "balance"),
      ["types: must be a list of the topic's types of task, each once"],
      types,
    );
});

const HEAD = "id: a\nkinds: []\npicture: 1\nsolver: s\nquestions: [move-one]\n";

test("an idea gives its limits, each a measure at most a number, and the rules it tells up to a difficulty", () => {
  const idea = ideaOf(
    `${HEAD}limits: {arrows: 8, key: {most: 12, from: 2, until: 4}, asks:move-one: {most: 0, until: 3}}\ntold: [{says: '\\bshares?\\b', until: 2}]\n`,
    "a",
  );
  assert.deepEqual((idea as { limits: unknown }).limits, [
    { measure: "arrows", most: 8 },
    { measure: "key", most: 12, from: 2, until: 4 },
    { measure: "asks:move-one", most: 0, until: 3 },
  ]);
  assert.deepEqual((idea as { told: unknown }).told, [{ says: "\\bshares?\\b", until: 2 }]);
});

test("limits and told are refused for what they get wrong", () => {
  const wrong = (lines: string) => ideaOf(`${HEAD}${lines}`, "a");
  assert.deepEqual(wrong("limits: [arrows]\n"), [
    "limits: must be a mapping of measures to the most each may be",
  ]);
  assert.deepEqual(wrong("limits: {cats: 3, asks:reaches: 0}\n"), [
    "limits: cats is no measure of the gates, nor asks: and a question of the topic",
    "limits: asks:reaches is no measure of the gates, nor asks: and a question of the topic",
  ]);
  for (const bound of [
    "-1",
    "2.5",
    "{most: 2, until: 6}",
    "{most: 2, from: 0}",
    "{most: 2, at: 1}",
    "{until: 2}",
    "null",
  ])
    assert.deepEqual(
      wrong(`limits: {arrows: ${bound}}\n`),
      [
        "limits: arrows must be a whole number, or {most, from, until} with difficulties from 1 to 5",
      ],
      bound,
    );
  const told = "told: must be a list of {says, until}: a regular expression and a difficulty";
  for (const rules of [
    "x",
    "[{says: a}]",
    "[{says: '(', until: 2}]",
    "[{says: a, until: 2, more: 1}]",
    "[null]",
  ])
    assert.deepEqual(wrong(`told: ${rules}\n`), [told], rules);
});

test("the mistakes of an idea are the IDs of its section Mistakes, up to the next section", () => {
  assert.deepEqual(
    mistakesOf(
      "# Balance\n- not-this: x\n## Mistakes\n- misread-balance: the high pan.\n### one-clue-only\n## Ladder\n- later: y\n",
    ),
    ["misread-balance", "one-clue-only"],
  );
  assert.deepEqual(mistakesOf("## Mistakes\n- off-by-one: one more.\n"), ["off-by-one"]);
  assert.equal(mistakesOf("## Idea\n- off-by-one: x\n"), undefined);
});

test("a header is refused for what it lacks or gets wrong", () => {
  assert.deepEqual(
    ideaOf("id: other\nkinds: 1\npicture: 120\nsolver: []\nquestions: x\nread_off: 3\n", "balance"),
    [
      "id: must be the file's topic, balance",
      "kinds: must be a list of kinds of picture-kit",
      "picture: must be a share from 0 to 100",
      "solver: must be a solver's name or a list of them",
      "questions: must be a list of questions",
      "read_off: must be a list of the topic's questions, each a name or a name with its condition, alt-counts-key",
    ],
  );
  assert.deepEqual(
    ideaOf("id: a\nkinds: []\npicture: 1\nsolver: s\nquestions: [q]\nread_off: [r]\n", "a"),
    ["read_off: r is none of the topic's questions"],
  );
  for (const wrong of ["[{q: sometimes}]", "[{q: alt-counts-key, r: alt-counts-key}]", "[3]"])
    assert.deepEqual(
      ideaOf(
        `id: a\nkinds: []\npicture: 1\nsolver: s\nquestions: [q, r]\nread_off: ${wrong}\n`,
        "a",
      ),
      [
        "read_off: must be a list of the topic's questions, each a name or a name with its condition, alt-counts-key",
      ],
      wrong,
    );
  assert.deepEqual(
    ideaOf(
      "id: a\nkinds: []\npicture: 1\nsolver: s\nquestions: [q]\nread_off: [{r: alt-counts-key}]\n",
      "a",
    ),
    ["read_off: r is none of the topic's questions"],
  );
  assert.deepEqual(ideaOf("- a list", "a"), ["the header is no mapping"]);
  assert.match(String(ideaOf("id: [", "a")), /^the header is no YAML: /);
});

test("the ideas of a source are its topics' files with a header", (t) => {
  const source = temporary(t);
  assert.equal(readIdeas(source).ideas.size, 0);
  mkdirSync(join(source, "topics"));
  writeFileSync(join(source, "topics", "balance.md"), BALANCE_IDEA);
  writeFileSync(join(source, "topics", "coins.md"), "---\nid: coin\n---\n");
  writeFileSync(join(source, "topics", "mistakes.md"), "- misread-balance: took the high pan.\n");
  writeFileSync(
    join(source, "topics", "clocks.md"),
    BALANCE_IDEA.replaceAll("balance", "clocks").concat("## Mistakes\n- hands-swapped: x\n"),
  );
  const { ideas, problems } = readIdeas(source);
  assert.deepEqual([...ideas.keys()], ["balance", "clocks"]);
  assert.deepEqual([...problems.keys()], ["coins"]);
  assert.equal(ideas.get("balance")!.mistakes, undefined);
  assert.deepEqual(ideas.get("clocks")!.mistakes, ["hands-swapped"]);
});

test("a catalogue of Markdown names its IDs by list items and headings", () => {
  assert.deepEqual(
    markdownIds(
      "# Mistakes\n- misread-balance: took the high pan.\n* `one-clue-only`: one balance.\n### swap\nno: id\n",
    ),
    ["misread-balance", "one-clue-only", "swap"],
  );
});

test("a catalogue is the module's YAML file, else the source's Markdown", (t) => {
  const module = temporary(t);
  const source = temporary(t);
  assert.equal(readCatalogue(module, source, "traps.yaml", "traps", "mistakes.md"), undefined);
  writeFileSync(join(source, "mistakes.md"), "- off-by-one: one more.\n");
  assert.deepEqual(readCatalogue(module, source, "traps.yaml", "traps", "mistakes.md"), {
    ids: new Set(["off-by-one"]),
    file: "mistakes.md",
  });
  mkdirSync(join(source, "topics"));
  writeFileSync(join(source, "topics", "mistakes.md"), "- misread-balance: the high pan.\n");
  assert.equal(
    readCatalogue(module, source, "traps.yaml", "traps", "mistakes.md")?.file,
    "topics/mistakes.md",
  );
  writeFileSync(
    join(module, "traps.yaml"),
    "traps:\n  missed-case:\n    description: x\n  Bad_ID: {}\n",
  );
  assert.deepEqual(readCatalogue(module, source, "traps.yaml", "traps", "mistakes.md"), {
    ids: new Set(["missed-case"]),
    file: "modules: traps.yaml",
  });
  writeFileSync(join(module, "traps.yaml"), "# no traps yet\n");
  assert.deepEqual(
    readCatalogue(module, source, "traps.yaml", "traps", "mistakes.md")?.ids,
    new Set(),
  );
});

test("the skills are those of the module's graph", (t) => {
  const module = temporary(t);
  assert.equal(readSkills(module), undefined);
  writeFileSync(
    join(module, "skill-graph.yaml"),
    "skills:\n  balance:\n    title: x\n  coins: {}\n",
  );
  assert.deepEqual(readSkills(module), ["balance", "coins"]);
  writeFileSync(join(module, "skill-graph.yaml"), "skills:\n");
  assert.deepEqual(readSkills(module), []);
});
