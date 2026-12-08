import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";
import { type Item, type Json, mapsToItem, mapsToSlot } from "./keys.ts";

// The vectors of the mapping are spec's, at the commit of the submodule: every one of them is held.
const VECTORS = join(import.meta.dirname, "..", "..", "spec", "format", "vectors", "scene-keys");

const vectors = readdirSync(VECTORS)
  .filter((name) => name.endsWith(".yaml"))
  .sort();

test("spec has vectors of the mapping of a proof to the keys of an item", () => {
  assert.ok(vectors.length >= 7, vectors.join(", "));
});

for (const name of vectors) {
  test(`the scene-keys vector ${name}`, () => {
    const vector = parse(readFileSync(join(VECTORS, name), "utf8")) as {
      item: Item;
      proofs: { proof: Json; maps: boolean }[];
    };
    for (const { proof, maps } of vector.proofs) {
      assert.equal(mapsToItem(proof, vector.item), maps, `${JSON.stringify(proof)}`);
    }
  });
}

test("a slot with no check, a number with no whole key and a choice of an option twice map to nothing", () => {
  assert.equal(mapsToSlot(3, {}), false);
  assert.equal(mapsToSlot(3, { check: { kind: "number", key: "3.5" } }), false);
  assert.equal(mapsToSlot(3, { check: { kind: "number", key: 3 } }), false);
  assert.equal(mapsToSlot(-3, { check: { kind: "number", key: "-3" } }), true);
  assert.equal(mapsToSlot([8, "5"], { check: { kind: "time", key: "8:05" } }), false);
  const twice = {
    binding: "choice",
    options: ["A", "B"],
    check: {
      kind: "choice",
      key: "A",
      option_keys: [
        { option: "A", key: ["A"] },
        { option: "B", key: ["A"] },
      ],
    },
  };
  assert.equal(mapsToSlot(["A"], twice), false);
  const unbound = {
    check: {
      kind: "choice",
      key: "A",
      options: ["A", "B"],
      option_keys: [{ option: "A", key: 1 }],
    },
  };
  assert.equal(mapsToSlot(1, unbound), true);
  assert.equal(mapsToSlot(1.5, unbound), false);
  assert.equal(mapsToItem(1, { answer_slots: [] }), false);
  assert.equal(mapsToItem(1, {}), false);
});
