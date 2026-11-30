import assert from "node:assert/strict";
import { test } from "node:test";
import { document, scalar } from "./yaml.ts";

test("a string is plain only where the format's YAML reads it as that string", () => {
  assert.equal(scalar("Which fruit is heavier?"), "Which fruit is heavier?");
  assert.equal(scalar("pictures/pear-apple.png"), "pictures/pear-apple.png");
  assert.equal(scalar("answer_slots"), "answer_slots");
  for (const quoted of [
    "6",
    "-3",
    "no",
    "Yes",
    "NULL",
    "y",
    "Balance 1: the cat",
    "a # b",
    "end ",
    ".5",
    "<",
  ])
    assert.equal(scalar(quoted), JSON.stringify(quoted), quoted);
  assert.equal(scalar("2 + 2 = 4"), '"2 + 2 = 4"');
  assert.equal(scalar("It’s — fine"), '"It’s — fine"');
});

test("a character the format refuses even in quotes is never written", () => {
  const nonCharacters = [0xfdd0, 0xffff, 0x1fffe].map((code) => String.fromCodePoint(code));
  for (const bad of ["a\u0007b", "a\u007fb", "\ud800", ...nonCharacters])
    assert.throws(() => scalar(bad), /refuses/, JSON.stringify(bad));
  assert.equal(scalar("tab\there"), '"tab\\there"');
});

test("a document is block mappings and sequences in the value's order, after its comment", () => {
  const text = document(
    {
      id: "pear-apple",
      statement: [{ text: "Which is heavier?" }, { picture: "pictures/a.png", width: 10 }],
      items: [{ answer_slots: [{ binding: "choice", options: ["Pear", "Apple"] }] }],
      shown: true,
    },
    ["Written by a test:", "", "never by hand."],
  );
  assert.equal(
    text,
    `# Written by a test:
#
# never by hand.
id: pear-apple
statement:
  - text: Which is heavier?
  - picture: pictures/a.png
    width: 10
items:
  - answer_slots:
      - binding: choice
        options:
          - Pear
          - Apple
shown: true
`,
  );
});

test("an empty collection and a number that is no safe integer are never written", () => {
  assert.throws(() => document({ list: [] }), /empty sequence/);
  assert.throws(() => document({ map: {} }), /empty mapping/);
  assert.throws(() => document({}), /empty mapping/);
  assert.throws(() => document({ n: 2.5 }), /no safe integer/);
});
