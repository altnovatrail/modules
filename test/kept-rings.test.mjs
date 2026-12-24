// A step of a lesson that asks for one part of a row — a number, a picture, a piece — finds no ring
// of an earlier question on that row. A ring stays for its stage on the part it was put on: it would
// look like the answer to the new question, and the part under it takes no tap. A lesson then lays
// the picture again on a scene of its own, whose row names the part anew or leaves it out. A ring
// may stay where the step's own view has spent the thing ringed, as a card laid on its place.
// Grade 3 alone is held to it: a released lesson of a lower grade does not change.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";

import { ROOT } from "./helpers.mjs";

const lessons = join(ROOT, "modules", "olympiad-tasks-3", "lessons");

/** The row a part stands in, by the kind's own name before the part's: "box" of "box-9". */
const row = (place) => place.split("-")[0];

/** Whether a move of the step's view has laid the thing of the part, by its number or its ID. */
const spent = (place, moves) =>
  moves.some(({ fill }) => fill && `box-${fill.number ?? fill.thing}` === place);

/** The steps of a lesson that ask for one part of a row where a ring put earlier still lies. */
function kept(lesson) {
  const found = [];
  for (const [segment, { interactive }] of lesson.segments.entries()) {
    // The rings of each stage: the part, and the scene it was ringed on.
    const stages = new Map();
    for (const [i, step] of (interactive?.walkthrough?.steps ?? []).entries()) {
      const { marks, view } = step;
      const rings = stages.get(step.stage) ?? new Map();
      stages.set(step.stage, rings);
      const names = [...(marks?.places ?? []), ...(marks?.lays ?? [])];
      const loops = names.filter(({ mark }) => mark === "loop").map(({ place }) => place);
      if (marks?.pick === "one") {
        const asked = new Set(marks.tap_on.map(row));
        for (const [place, scene] of rings) {
          const stands =
            loops.includes(place) || (scene === view.scene && !view.hidden?.includes(place));
          if (asked.has(row(place)) && stands && !spent(place, view.moves ?? [])) {
            found.push(`${lesson.id}, segment ${segment + 1}, step ${i + 1}: ${place}`);
          }
        }
      }
      for (const place of loops) if (!rings.has(place)) rings.set(place, view.scene);
    }
  }
  return found;
}

test("no step of grade 3 asks for a part of a row where an earlier ring lies", () => {
  const files = readdirSync(lessons).filter((name) => name.endsWith(".yaml"));
  assert.ok(files.length > 0);
  const found = files.flatMap((name) => kept(parse(readFileSync(join(lessons, name), "utf8"))));
  assert.deepEqual(found, []);
});

test("a ring kept under a new question of its row is found, and one on a spent card is not", () => {
  const pick = (scene, tap_on, places, moves = []) => ({
    stage: "key",
    view: { scene, moves },
    marks: { tap: "loop", pick: "one", tap_on, places: places.map((place) => ({ place, mark: "loop" })) },
  });
  const lesson = (...steps) => ({ id: "l", segments: [{ interactive: { walkthrough: { steps } } }] });
  const first = pick("key", ["box-1", "box-2", "box-3"], ["box-1"]);
  const stays = pick("key", ["box-2", "box-3"], ["box-1", "box-2"]);
  assert.deepEqual(kept(lesson(first, stays)), ["l, segment 1, step 2: box-1"]);
  assert.deepEqual(kept(lesson(first, pick("key", ["box-2", "box-3"], ["box-2"]))), [
    "l, segment 1, step 2: box-1",
  ]);
  assert.deepEqual(kept(lesson(first, pick("other", ["box-one", "box-2"], ["box-2"]))), []);
  assert.deepEqual(kept(lesson(first, pick("key", ["side-1", "side-2"], ["box-1", "side-1"]))), []);
  const laid = [{ fill: { at: "place-3", number: 1 } }];
  assert.deepEqual(kept(lesson(first, pick("key", ["box-2"], ["box-1", "box-2"], laid))), []);
});
