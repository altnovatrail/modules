import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { readAttempts } from "./attempts.ts";
import { loadPool } from "./gates/load.ts";
import { runGates } from "./gates/run.ts";
import { writeLearner } from "./learner.ts";
import {
  type Blind,
  blindResult,
  type Help,
  helpResult,
  main,
  type Originality,
  oneLine,
  originalityResult,
  record,
} from "./record.ts";
import { digestOf } from "./review.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { gatedSource, heldToHelp, reasonedTask, sourceTask, temporary } from "./testing.ts";

const DAY = "2026-12-01";

const blind = (change: Partial<Blind> = {}): Blind => ({
  id: 1,
  chosen: "A",
  why: "The pear's pan is lower.",
  second_readings: [],
  reading: "ok",
  ...change,
});

const original = (change: Partial<Originality> = {}): Originality => ({
  id: "pear-apple",
  original: true,
  known_problem: null,
  tone: "ok",
  note: "A plain balance.",
  ...change,
});

const help = (change: Partial<Help> = {}): Help => ({
  id: 1,
  simpler_answers: ["the left pan"],
  simpler_case: [],
  leading_question: [],
  solution: [],
  ...change,
});

const tasksOf = (source: string, file = "balance.tasks.json") =>
  JSON.parse(readFileSync(join(source, "topics", file), "utf8")) as SourceTask[];

function results(t: { after: (fn: () => void) => void }, value: unknown): string {
  const path = join(temporary(t), "results.json");
  writeFileSync(path, JSON.stringify(value));
  return path;
}

test("G10 passes on the key with no second reading, and its note says what the agent said", () => {
  const task = sourceTask();
  assert.deepEqual(blindResult(task, blind()), {
    passed: true,
    note: "chose A, the key is A: The pear's pan is lower.; reading: ok",
  });
  assert.deepEqual(blindResult(task, blind({ chosen: "B", why: "The apple\n is up." })), {
    passed: false,
    note: "chose B, the key is A: The apple is up.; reading: ok",
  });
  assert.deepEqual(
    blindResult(task, blind({ second_readings: ["  ", "Banana may\nbe heavier."] })),
    {
      passed: false,
      note: "chose A, the key is A: The pear's pan is lower.; second readings: Banana may be heavier.; reading: ok",
    },
  );
  assert.equal(blindResult(task, blind({ second_readings: [" "] })).passed, true);
});

test("G11 passes a task of its own whose tone is ok", () => {
  assert.deepEqual(originalityResult(original({ tone: "OK " })), {
    passed: true,
    note: "original; tone: OK; A plain balance.",
  });
  assert.deepEqual(
    originalityResult({ id: "x", original: false, known_problem: "Kangaroo 2019, 3", tone: "ok" }),
    { passed: false, note: "not original; known problem: Kangaroo 2019, 3; tone: ok" },
  );
  assert.equal(originalityResult(original({ tone: "a child is mocked" })).passed, false);
  assert.equal(oneLine("  a\n\tb  "), "a b");
});

test("the blind solve's results go by the map into gates.blind, each on the text the view showed", (t) => {
  const pear = sourceTask();
  const other = sourceTask({ id: "other", statement: "Which of the fruit is heavier?" });
  const { source, module } = gatedSource(t, { balance: [pear, other] });
  const folder = join(temporary(t), "view");
  writeLearner(source, module, "balance", folder);
  const path = results(t, [blind(), blind({ id: "002", chosen: "C" })]);
  assert.deepEqual(record(source, path, "a model", `${folder}.map.json`, DAY), {
    gate: "blind",
    passed: ["pear-apple"],
    failed: ["other"],
  });
  const [first, second] = tasksOf(source);
  assert.deepEqual(first!.gates, {
    blind: {
      passed: true,
      agent: "a model",
      date: DAY,
      digest: digestOf(pear),
      note: "chose A, the key is A: The pear's pan is lower.; reading: ok",
    },
  });
  assert.equal(second!.gates!.blind!.passed, false);
  assert.equal(digestOf(first!), digestOf(pear), "a result keeps the author's verdict");
  const report = runGates(loadPool(source, module));
  assert.deepEqual(
    report.findings.filter((f) => f.gate === "G10").map((f) => [f.task, f.message]),
    [["other", `gates.blind: failed by a model on ${DAY}: ${second!.gates!.blind!.note}`]],
  );
  assert.deepEqual(
    report.findings.filter((f) => f.gate === "G11").map((f) => f.task),
    ["other", "pear-apple"],
  );
});

test("the originality check's results go by task ID into gates.originality, beside gates.blind", (t) => {
  const pear = sourceTask();
  const { source } = gatedSource(t, { "balance.reference": [pear] });
  record(source, results(t, [blind({ id: "pear-apple" })]), "a model", undefined, DAY);
  const path = results(t, [original()]);
  assert.deepEqual(main([source, path, "--agent", "another model"], DAY), {
    out: "gates.originality: recorded 1; passed pear-apple; failed none\n",
    err: "",
    status: 0,
  });
  const [task] = tasksOf(source, "balance.reference.json");
  assert.deepEqual(Object.keys(task!.gates!), ["blind", "originality"]);
  assert.deepEqual(task!.gates!.originality, {
    passed: true,
    agent: "another model",
    date: DAY,
    digest: digestOf(pear),
    note: "original; tone: ok; A plain balance.",
  });
});

test("G17 passes a task whose simpler case has one answer, not the task's, and whose texts nothing is found in", () => {
  const task = sourceTask();
  assert.deepEqual(helpResult(task, help({ note: "A remark." })), {
    passed: true,
    note: "the simpler case's answer: the left pan; A remark.",
  });
  assert.deepEqual(helpResult(task, help({ simpler_answers: ["left", "right"] })), {
    passed: false,
    note: "the simpler case's answer: left or right; simpler case: it has 2 answers, not one",
  });
  assert.deepEqual(
    helpResult(
      task,
      help({
        simpler_answers: [],
        simpler_case: [" "],
        leading_question: ["It names\nthe pear."],
        solution: ["The pear is up.", "It skips."],
      }),
    ),
    {
      passed: false,
      note: "the simpler case's answer: none; simpler case: it has 0 answers, not one; leading question: It names the pear.; solution: The pear is up. | It skips.",
    },
  );
  const same = (change: Partial<SourceTask>, answer: string) =>
    !helpResult(sourceTask(change), help({ simpler_answers: [answer] })).passed;
  assert.ok(same({}, "pear."));
  assert.ok(!same({}, "apple"));
  assert.ok(same({ key: 3 }, "It can't be told"));
  assert.ok(!same({}, "It cannot be told"));
  const numbered = { options: [{ number: 7 }, ...task.options.slice(1)] };
  assert.ok(same(numbered, "7 pears"));
  assert.ok(same(numbered, "seven"));
  assert.ok(!same(numbered, "17"));
  assert.ok(!same(numbered, "7 or 8"));
  const thousand = { options: [{ number: 1000 }, ...task.options.slice(1)] };
  assert.ok(same(thousand, "1,000"));
  const measured = { options: [{ text: "7 cm" }, ...task.options.slice(1)] };
  assert.ok(same(measured, "7"));
  assert.ok(!same(measured, "8 cm"));
  const decimal = { options: [{ number: 1.5 }, ...task.options.slice(1)] };
  assert.ok(same(decimal, "1.5"));
  assert.ok(same(decimal, "1,5"), "as an agent that reads the Russian writes it");
  assert.ok(!same(decimal, "15"));
  const below = { options: [{ number: -4 }, ...task.options.slice(1)] };
  assert.ok(same(below, "-4"));
  assert.ok(same(below, "−4 degrees"));
  for (const said of [
    "minus 4",
    "minus four",
    "Negative four",
    "4 degrees below zero",
    "4 below 0",
  ])
    assert.ok(same(below, said), said);
  assert.ok(!same(below, "four"));
  assert.ok(!same(numbered, "minus 7"));
  assert.ok(!same(below, "4"));
  assert.ok(same({}, "the pear"));
  assert.ok(same({ key: 3 }, "It can’t be told"));
  const drawn = { options: [{ scene: { kind: "balance" } }, ...task.options.slice(1)] };
  assert.ok(!same(drawn, "A"), "a letter of a picture option is no answer of another task");
});

test("the reading of the texts that help goes into gates.help of a module held to it, and every result into the record", (t) => {
  const pear = sourceTask();
  const other = sourceTask({ id: "other", statement: "Which of the fruit is heavier?" });
  const { source, module } = gatedSource(t, { balance: [pear, other] });
  const folder = join(temporary(t), "view");
  writeLearner(source, module, "balance", folder, { whole: true });
  const path = results(t, [help(), help({ id: 2, solution: ["The apple is heavier."] })]);
  const args = [source, path, "--agent", "a model", "--map", `${folder}.map.json`];
  assert.match(main(args, DAY).err, /gates\.json does not hold the module's tasks to G17/);
  assert.deepEqual(readAttempts(source, "balance"), []);
  heldToHelp(source);
  assert.equal(main(args, DAY).out, "gates.help: recorded 2; passed pear-apple; failed other\n");
  const note = "the simpler case's answer: the left pan; solution: The apple is heavier.";
  const [first, second] = tasksOf(source);
  assert.equal(first!.gates!.help!.passed, true);
  assert.equal(second!.gates!.help!.note, note);
  assert.deepEqual(
    runGates(loadPool(source, module))
      .findings.filter((f) => f.gate === "G17")
      .map((f) => [f.task, f.message]),
    [["other", `gates.help: failed by a model on ${DAY}: ${note}`]],
  );
  record(source, results(t, [blind({ id: "pear-apple" })]), "another", undefined, DAY);
  const judged = { what: "judged", agent: "a model", date: DAY };
  assert.deepEqual(readAttempts(source, "balance"), [
    { ...judged, task: "pear-apple", digest: digestOf(pear), gate: "G17", passed: true },
    { ...judged, task: "other", digest: digestOf(other), gate: "G17", passed: false, note },
    {
      ...judged,
      agent: "another",
      task: "pear-apple",
      digest: digestOf(pear),
      gate: "G10",
      passed: true,
    },
  ]);
});

test("nothing is recorded unless every result can be", (t) => {
  const pear = sourceTask();
  const { source, module } = gatedSource(t, { balance: [pear] });
  const folder = join(temporary(t), "view");
  writeLearner(source, module, "balance", folder);
  const map = `${folder}.map.json`;
  const before = readFileSync(join(source, "topics", "balance.tasks.json"), "utf8");
  const refused = (value: unknown, mapPath?: string) =>
    main([source, results(t, value), "--agent", "a model", ...(mapPath ? ["--map", mapPath] : [])]);
  assert.deepEqual(refused([blind(), blind({ id: 7 })], map), {
    out: "",
    err: `007: the map ${map} has no such number\n`,
    status: 1,
  });
  assert.equal(
    refused([blind()]).err,
    "001: a number of a view, which only its map, --map, names\n",
  );
  assert.equal(
    refused([original({ id: "missing" })]).err,
    "missing: the source holds no such task\n",
  );
  assert.match(refused([original(), original()]).err, /pear-apple: has a second result in /);
  assert.match(refused([{ id: "pear-apple" }]).err, /neither the blind solve's results/);
  assert.match(refused([]).err, /neither the blind solve's results/);
  assert.match(refused([blind({ chosen: "F" })]).err, /\/0\/chosen: must be equal to one of/);
  assert.match(refused([original({ note: "" }), { ...original(), extra: 1 }]).err, /extra/);
  assert.equal(readFileSync(join(source, "topics", "balance.tasks.json"), "utf8"), before);
  writeFileSync(
    join(source, "topics", "balance.tasks.json"),
    JSON.stringify([{ ...pear, statement: "Which fruit is the heavier one?" }]),
  );
  assert.equal(
    refused([blind()], map).err,
    "001 (pear-apple): edited since its view was written; write the view and judge it again\n",
  );
  writeFileSync(
    join(source, "topics", "balance.tasks.json"),
    JSON.stringify([{ ...pear, difficulty: 9 }]),
  );
  assert.match(refused([original()]).err, /topics\/balance\.tasks\.json: \/0\/difficulty/);
});

test("a run gives its usage, and refuses a source with no topics, unread JSON and no agent", (t) => {
  const { source } = gatedSource(t, { balance: [sourceTask()] });
  const path = results(t, [original()]);
  const usage = {
    out: "",
    err: "usage: record.ts <source folder> <results.json> --agent <agent> [--map <map.json>]\n",
    status: 2,
  };
  for (const args of [
    [source, path],
    [source, "--agent", "a"],
    [source, path, "--agent", "--map", "x"],
    [source, path, "--agent", "a", "--map"],
    [source, path, "--agent", "a", "--map", "--json"],
  ])
    assert.deepEqual(main(args), usage);
  assert.deepEqual(main([join(source, "topics"), path, "--agent", "a"]), {
    out: "",
    err: `record: ${join(source, "topics")} has no topics/\n`,
    status: 2,
  });
  assert.equal(main([source, path, "--agent", " "]).err, "record: --agent names the agent\n");
  const broken = join(temporary(t), "broken.json");
  writeFileSync(broken, "[");
  assert.match(main([source, broken, "--agent", "a"]).err, /broken\.json: /);
  writeFileSync(join(source, "topics", "dice.tasks.json"), "{");
  assert.match(main([source, path, "--agent", "a"]).err, /dice\.tasks\.json: /);
});

test("the answer of a task whose options give reasons is the key's reason, not its side or a number in it", () => {
  const task = reasonedTask();
  task.options[1] = { text: "Impossible: 1 pear pulls its pan down" };
  const passed = (answer: string) => helpResult(task, help({ simpler_answers: [answer] })).passed;
  assert.ok(passed("Impossible"));
  assert.ok(passed("Possible: 1 apple is enough"));
  assert.ok(passed("1"));
  assert.ok(!passed("Impossible: 1 pear pulls its pan down"));
  assert.ok(!passed("1 pear pulls its pan down"));
});
