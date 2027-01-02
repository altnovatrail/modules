import assert from "node:assert/strict";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { convertTask } from "./convert.ts";
import { main, mapOf, numbered, writeLearner } from "./learner.ts";
import { digestOf } from "./review.ts";
import {
  gatedSource,
  MIRROR_IDEA,
  mirrorTask,
  reasonedTask,
  reviewed,
  sourceTask,
  temporary,
} from "./testing.ts";

const scene = (tilt: string) => ({
  scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
});

/** Picture options among others, and no picture of the statement. */
const pictures = sourceTask({
  id: "pear-pictures",
  statement: "Which picture shows the pear heavier?",
  show_picture: false,
  options: [scene("left"), scene("right"), scene("level"), { undecided: true }, { number: 3 }],
});

const read = (path: string) => readFileSync(path, "utf8");

test("the learner's view holds what the learner sees of each task, numbered, and the map beside it", (t) => {
  const plain = sourceTask();
  const dropped = sourceTask({ id: "dropped", statement: "Which of the fruit is heavier?" });
  const broken = sourceTask({ id: "alike" });
  broken.options = [...broken.options];
  broken.options[2] = { text: "pear" };
  const { source, module } = gatedSource(
    t,
    { balance: [plain, dropped, broken, pictures] },
    { approved: false },
  );
  reviewed(source, [dropped], "drop");
  const folder = join(temporary(t), "view");
  const { map, problems } = writeLearner(source, module, "balance", folder);
  assert.deepEqual(problems, [
    'topics/balance.tasks.json: alike: options[2]: reads as options[0], "Pear"',
  ]);
  assert.deepEqual(map, {
    "001": { id: "pear-apple", digest: digestOf(plain) },
    "002": { id: "pear-pictures", digest: digestOf(pictures) },
  });
  assert.deepEqual(JSON.parse(read(mapOf(folder))), map);
  assert.deepEqual(readdirSync(folder), ["001", "002"]);
  assert.deepEqual(readdirSync(join(folder, "001")), [
    "options.txt",
    "statement.png",
    "statement.txt",
  ]);
  assert.equal(read(join(folder, "001", "statement.txt")), "Which fruit is heavier?\n");
  assert.equal(
    read(join(folder, "001", "options.txt")),
    "A: Pear\nB: Apple\nC: They weigh the same\nD: It cannot be told\nE: Banana\n",
  );
  const converted = convertTask({ task: plain, file: "topics/balance.tasks.json" }, "m", "b");
  assert.ok(readFileSync(join(folder, "001", "statement.png")).equals(converted.pictures[0]!.png));
  assert.deepEqual(readdirSync(join(folder, "002")), [
    "options.png",
    "options.txt",
    "statement.txt",
  ]);
  assert.equal(
    read(join(folder, "002", "options.txt")),
    "A: picture option A\nB: picture option B\nC: picture option C\nD: It cannot be told\nE: 3\n",
  );
  const everything = readdirSync(folder, { recursive: true })
    .map(String)
    .filter((name) => name.endsWith(".txt"))
    .map((name) => read(join(folder, name)))
    .join("\n");
  for (const hidden of ["pear-apple", "pear-pictures", plain.solution, "higher-is-heavier"])
    assert.ok(!everything.includes(hidden), hidden);
});

test("the learner's view is of the one topic, its reference tasks first", (t) => {
  const reference = mirrorTask({ id: "card-reference" });
  const { source, module } = gatedSource(
    t,
    { "mirror-and-turn.reference": [reference], "mirror-and-turn": [mirrorTask()] },
    { ideas: { "mirror-and-turn": MIRROR_IDEA } },
  );
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([sourceTask()]));
  const folder = join(temporary(t), "mirror");
  const { map } = writeLearner(source, module, "mirror-and-turn", folder);
  assert.deepEqual(
    Object.entries(map).map(([n, { id }]) => [n, id]),
    [
      ["001", "card-reference"],
      ["002", "card-in-mirror"],
    ],
  );
  assert.equal(
    read(join(folder, "002", "options.txt")),
    "A: picture option A\nB: picture option B\nC: picture option C\nD: picture option D\nE: picture option E\n",
  );
});

test("a run says what it wrote, refuses a topic the source lacks and a folder with files, and gives its usage", (t) => {
  const plain = sourceTask();
  const broken = sourceTask({ id: "alike" });
  broken.options = [...broken.options];
  broken.options[2] = { text: "pear" };
  const { source, module } = gatedSource(t, { balance: [plain] });
  const root = temporary(t);
  const ok = main([source, module, "--topic", "balance", join(root, "one/")]);
  assert.deepEqual(ok, {
    out: `${join(root, "one/")}: the learner's view of 1 task of balance; the map is ${join(root, "one.map.json")}\n`,
    err: "",
    status: 0,
  });
  writeFileSync(
    join(source, "topics", "balance.tasks.json"),
    JSON.stringify([plain, broken, pictures]),
  );
  const partly = main([source, module, join(root, "two"), "--topic", "balance"]);
  assert.equal(partly.status, 1);
  assert.match(partly.out, /the learner's view of 2 tasks of balance/);
  assert.match(partly.err, /alike: options\[2\]/);
  assert.deepEqual(main([source, module, "--topic", "dice", join(root, "three")]), {
    out: "",
    err: "learner: the source has no topic dice\n",
    status: 2,
  });
  mkdirSync(join(root, "full"));
  writeFileSync(join(root, "full", "x"), "");
  assert.equal(main([source, module, "--topic", "balance", join(root, "full")]).status, 2);
  const usage =
    "usage: learner.ts <source folder> <module folder> --topic <topic> [--whole] <folder> [<id> ...]\n";
  for (const args of [
    [source, module, join(root, "four")],
    [source, module, "--topic", "balance"],
    [source, module, join(root, "four"), "--topic"],
    [source, module, join(root, "four"), "--topic", "--json"],
  ])
    assert.deepEqual(main(args), { out: "", err: usage, status: 2 });
});

test("a whole view adds the key, the texts that help and the solution's picture, and IDs choose its tasks", (t) => {
  const hidden = sourceTask({
    id: "hidden",
    statement: "A pear is heavier than an apple. Which fruit is heavier?",
    show_picture: false,
    facts: ["The pear is heavier than the apple."],
  });
  const { source, module } = gatedSource(t, { balance: [sourceTask(), hidden] });
  const folder = join(temporary(t), "whole");
  const ok = main([source, module, "--topic", "balance", "--whole", folder, "hidden"]);
  assert.match(ok.out, /: the whole view of 1 task of balance; /);
  assert.deepEqual(JSON.parse(read(mapOf(folder))), {
    "001": { id: "hidden", digest: digestOf(hidden) },
  });
  assert.deepEqual(readdirSync(join(folder, "001")), [
    "options.txt",
    "solution.png",
    "statement.txt",
    "task.txt",
  ]);
  const { pictures: drawn } = convertTask(
    { task: hidden, file: "topics/balance.tasks.json" },
    "m",
    "b",
  );
  assert.equal(
    read(join(folder, "001", "task.txt")),
    [
      "ID: hidden",
      "Key: A, Pear",
      "It gives: The pear is heavier than the apple.",
      `It asks: ${hidden.unknown}`,
      `Leading question: ${hidden.leading_question}`,
      `Simpler case: ${hidden.simpler_case}`,
      `Solution: ${hidden.solution}`,
      `The words of solution.png: ${drawn[0]!.alt}`,
      "",
    ].join("\n"),
  );
  writeLearner(source, module, "balance", `${folder}-learner`, { ids: ["hidden"] });
  assert.deepEqual(readdirSync(join(`${folder}-learner`, "001")), ["options.txt", "statement.txt"]);
  assert.equal(
    main([source, module, "--topic", "balance", `${folder}-no`, "coin"]).err,
    "learner: balance has no valid task coin\n",
  );
});

test("the folder of a number is three digits", () => {
  assert.equal(numbered(1), "001");
  assert.equal(numbered(42), "042");
  assert.equal(numbered(1000), "1000");
  assert.equal(mapOf("a/view/"), "a/view.map.json");
});

test("the map of a folder drops its trailing slashes in time linear in the name", () => {
  assert.equal(mapOf("a/view"), "a/view.map.json");
  assert.equal(mapOf("a/view///"), "a/view.map.json");
  const long = `${"/".repeat(100_000)}x`;
  const started = performance.now();
  assert.equal(mapOf(long), `${long}.map.json`);
  assert.ok(performance.now() - started < 1500, "a name of many slashes is read at once");
});

test("a whole view names the type of the task and what each option leans on", (t) => {
  const task = reasonedTask({ type: "lower-pan" });
  const { source, module } = gatedSource(t, { balance: [task] });
  const folder = join(temporary(t), "whole");
  main([source, module, "--topic", "balance", "--whole", folder]);
  const whole = read(join(folder, "001", "task.txt"));
  assert.match(whole, /^ID: apple-over-pear\nType: lower-pan\nKey: B, Impossible: the pear's pan/);
  assert.match(
    whole,
    /^Option B leans on: The pear's pan is the lower one\. Recorded as true, and its side follows from it\.$/m,
  );
  assert.match(
    whole,
    /^Option D leans on: The balance is level\. Recorded as false, and its side does not follow from it\.$/m,
  );
});
