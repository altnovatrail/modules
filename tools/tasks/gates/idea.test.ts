import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { BALANCE_IDEA, temporary } from "../testing.ts";
import { frontMatter, ideaOf, markdownIds, readCatalogue, readIdeas, readSkills } from "./idea.ts";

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
  const { ideas, problems } = readIdeas(source);
  assert.deepEqual([...ideas.keys()], ["balance"]);
  assert.deepEqual([...problems.keys()], ["coins"]);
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
