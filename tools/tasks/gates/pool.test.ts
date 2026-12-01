import assert from "node:assert/strict";
import { test } from "node:test";
import type { SourceTask } from "../schema/task-source.ts";
import { sourceTask } from "../testing.ts";
import type { Idea } from "./idea.ts";
import {
  balance,
  difficulties,
  modulePictures,
  pictured,
  pictures,
  readOff,
  share,
} from "./pool.ts";
import type { Limits } from "./thresholds.ts";

const LIMITS = {
  pool_minimum: 10,
  picture_spread: 10,
  key_position_share: 30,
  read_off_share: 25,
} as Limits;

const IDEA: Idea = {
  id: "balance",
  kinds: ["balance"],
  picture: 100,
  solvers: ["balance"],
  questions: ["heaviest", "heavier"],
  readOff: [{ ask: "heavier" }],
  limits: [],
  told: [],
};

/** Ten tasks: each difficulty twice, the key at each place twice, every picture shown. */
function ten(change: (i: number) => Partial<SourceTask> = () => ({})): SourceTask[] {
  return Array.from({ length: 10 }, (_, i) =>
    sourceTask({ id: `t${i}`, difficulty: (i % 5) + 1, key: i % 5, ...change(i) }),
  );
}

test("the shares are of the tasks that show a picture, and of those whose question is read off", () => {
  const tasks = ten((i) => ({
    show_picture: i < 7,
    question: { ask: i < 2 ? "heavier" : "heaviest" },
  }));
  assert.equal(pictured(tasks), 70);
  assert.equal(readOff(tasks, IDEA), 20);
  assert.equal(readOff(tasks, undefined), 0);
  assert.equal(
    share([], () => true),
    0,
  );
});

test("G9 holds a topic of pool_minimum tasks to every difficulty", () => {
  assert.deepEqual(difficulties(ten(), LIMITS), []);
  assert.deepEqual(
    difficulties(
      ten(() => ({ difficulty: 2 })),
      LIMITS,
    ),
    ["no task of difficulty 1, 3, 4, 5"],
  );
  assert.deepEqual(
    difficulties(
      ten()
        .slice(0, 9)
        .map((t) => ({ ...t, difficulty: 1 })),
      LIMITS,
    ),
    [],
  );
});

test("G12 holds a topic to its idea's share of pictures within the spread", () => {
  assert.deepEqual(pictures(ten(), IDEA, LIMITS), []);
  assert.deepEqual(
    pictures(
      ten((i) => ({ show_picture: i < 8 })),
      IDEA,
      LIMITS,
    ),
    ["80% of the tasks show a picture, more than 10 points from the idea's 100%"],
  );
  assert.deepEqual(
    pictures(
      ten(() => ({ show_picture: false })),
      undefined,
      LIMITS,
    ),
    [],
  );
});

test("G12 holds the module to its share of pictures once every skill of its graph has tasks", () => {
  const tasks = ten((i) => ({ show_picture: i < 8 }));
  assert.deepEqual(modulePictures(tasks, ["balance"], 85), {
    findings: ["80% of the module's tasks show a picture, less than 85%"],
  });
  assert.deepEqual(modulePictures(tasks, ["balance"], 80), { findings: [] });
  assert.deepEqual(modulePictures(tasks, ["balance", "coins"], 85), {
    findings: [],
    note: "the module's share of pictures is held once every skill of the graph has tasks: coins has none",
  });
  assert.match(modulePictures(tasks, ["coins", "dice"], 85).note!, /coins, dice have none$/);
  assert.match(modulePictures(tasks, undefined, 85).note!, /once it has a skill graph/);
});

test("G13 holds a topic to keys spread over the places, traps, kinds drawn and few read off", () => {
  assert.deepEqual(balance(ten(), IDEA, LIMITS), []);
  assert.deepEqual(balance(ten().slice(0, 9), { ...IDEA, kinds: ["coins"] }, LIMITS), []);
  const lopsided = ten((i) => ({
    key: i < 4 ? 0 : i % 5,
    question: { ask: i < 3 ? "heavier" : "heaviest" },
    traps: [null, ...Array(4).fill({ trap: "one", text: "No." })],
  }));
  assert.deepEqual(balance(lopsided, { ...IDEA, kinds: ["balance", "choices", "coins"] }, LIMITS), [
    "the key is option 1 in 50% of the tasks, more than 30%",
    "every wrong option shows one trap, one",
    "no task draws the kind choices, coins of the topic",
    "30% of the tasks read the answer off the picture, more than 25%",
  ]);
  const scene = (tilt: string) => ({
    scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
  });
  const drawn = ten((i) =>
    i === 0
      ? {
          options: [scene("left"), scene("right"), { number: 1 }, { number: 2 }, { number: 3 }],
          solution_scene: { kind: "coins" },
        }
      : {},
  );
  assert.deepEqual(balance(drawn, { ...IDEA, kinds: ["balance", "choices", "coins"] }, LIMITS), []);
  assert.deepEqual(balance(ten(), undefined, LIMITS), []);
});
