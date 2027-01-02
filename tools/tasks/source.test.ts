import assert from "node:assert/strict";
import { mkdirSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { checkTask } from "@altnovatrail/picture-kit";
import { loadPool } from "./gates/load.ts";
import {
  byCode,
  choicesOf,
  isReference,
  offeredOf,
  proofTask,
  readIfThere,
  readSource,
  SourceError,
  schemaProblems,
  solverOptions,
  topicFiles,
  topicOfFile,
} from "./source.ts";
import {
  gatedSource,
  made,
  mirrorTask,
  reasonedTask,
  sourceTask,
  BALANCE as TESTING_BALANCE,
  temporary,
} from "./testing.ts";

const BALANCE = TESTING_BALANCE.all;

/** The problems of one task alone by the schema. */
const problemsOf = (task: unknown) => schemaProblems([task], "");

test("the schema takes the tasks of the topic balance, and a task with a scene option", () => {
  assert.deepEqual(schemaProblems(BALANCE, ""), []);
  const scene = (tilt: string) => ({
    scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
  });
  const pictured = sourceTask({
    options: [scene("left"), scene("right"), scene("level"), { letter: "B" }, { truth: true }],
  });
  assert.deepEqual(problemsOf(pictured), []);
});

test("the schema refuses a task that breaks it, and says where", () => {
  const four = sourceTask();
  four.options = four.options.slice(0, 4);
  assert.match(problemsOf(four).join("\n"), /\/0\/options: must NOT have fewer than 5 items/);

  const keyTrap = sourceTask({ key: 1 });
  assert.match(problemsOf(keyTrap).join("\n"), /\/0\/traps\/1: must be null/);
  assert.match(problemsOf(keyTrap).join("\n"), /\/0\/traps\/0: must be object/);

  const long = sourceTask();
  long.traps[1] = {
    trap: "higher-is-heavier",
    text: "one two three four five six seven eight nine",
  };
  assert.match(problemsOf(long).join("\n"), /\/0\/traps\/1\/text: must match pattern/);

  assert.match(
    problemsOf({ ...sourceTask(), colour: "red" }).join("\n"),
    /must NOT have additional properties: colour/,
  );
  assert.match(problemsOf(sourceTask({ key: 5 })).join("\n"), /\/0\/key: must be <= 4/);

  const hidden = sourceTask();
  delete hidden.scene;
  assert.match(problemsOf(hidden).join("\n"), /\/0: must have required property 'scene'/);
  hidden.show_picture = false;
  assert.deepEqual(problemsOf(hidden), []);

  const choices = sourceTask();
  choices.options[4] = { scene: { kind: "choices", options: ["fruit.pear", "fruit.apple"] } };
  assert.match(
    problemsOf(choices).join("\n"),
    /\/0\/options\/4: must match exactly one schema in oneOf/,
  );

  assert.match(
    problemsOf(sourceTask({ statement: " Which? " })).join("\n"),
    /\/0\/statement: must match pattern/,
  );
  assert.match(schemaProblems({}, "x: ").join("\n"), /^x: \/: must be array$/m);
});

test("the schema takes a type and the reasons of five options, whose texts are then longer", () => {
  assert.deepEqual(problemsOf(sourceTask({ type: "lower-pan" })), []);
  assert.match(problemsOf(sourceTask({ type: "Lower pan" })).join("\n"), /\/0\/type: must match/);
  assert.deepEqual(problemsOf(reasonedTask()), []);

  const { reasons, ...bare } = reasonedTask();
  assert.match(
    problemsOf(bare).join("\n"),
    /\/0\/options\/0\/text: must NOT have more than 40 characters/,
  );
  const long = reasonedTask();
  long.options[0] = { text: `Possible: ${"a".repeat(71)}` };
  assert.match(
    problemsOf(long).join("\n"),
    /\/0\/options\/0\/text: must NOT have more than 80 characters/,
  );
  // The outcome of a game is worded longer, and any other question's text is not.
  const ends = (ask: string, text: string) => {
    const [, ...options] = sourceTask().options;
    return problemsOf(sourceTask({ question: { ask }, options: [{ text }, ...options] })).join(
      "\n",
    );
  };
  const nobody = "Nobody, but careless moves can change that";
  assert.equal(ends("outcome", nobody), "");
  assert.equal(ends("outcome", "a".repeat(60)), "");
  assert.match(
    ends("outcome", "a".repeat(61)),
    /\/0\/options\/0\/text: must NOT have more than 60 characters/,
  );
  for (const ask of ["winner", "heavier"])
    assert.match(ends(ask, nobody), /\/0\/options\/0\/text: must NOT have more than 40 characters/);
  assert.match(
    problemsOf(reasonedTask({ reasons: reasons!.slice(1) })).join("\n"),
    /\/0\/reasons: must NOT have fewer than 5 items/,
  );
  const { proves: _, ...half } = reasons![0]!;
  assert.match(
    problemsOf({ ...bare, reasons: [half, ...reasons!.slice(1)] }).join("\n"),
    /\/0\/reasons\/0: must have required property 'proves'/,
  );
});

test("the solver of a task whose options give their reasons is asked for the side, yes or no", () => {
  const task = reasonedTask();
  assert.deepEqual(offeredOf(task), { options: [{ truth: true }, { truth: false }] });
  assert.equal(proofTask(task, "balance").key, 1);
  assert.equal(proofTask({ ...task, key: 3 }, "balance").key, 0);
  assert.deepEqual(checkTask(proofTask(task, "balance")), []);
});

test("every task of the topic balance is proved by picture-kit's balance solver", () => {
  for (const task of BALANCE) assert.deepEqual(checkTask(proofTask(task, "balance")), [], task.id);
  assert.equal(BALANCE.length, 10);
  const keys = BALANCE.map((task) => task.key).sort();
  assert.deepEqual(keys, [0, 0, 1, 1, 2, 2, 3, 3, 4, 4], "the key stands at each place twice");
});

test("a scene option is, for the solver, its letter in the picture of choices", () => {
  const scene = { kind: "balance", scales: [] };
  assert.deepEqual(
    solverOptions([{ number: 1 }, { scene }, { undecided: true }, { scene }, { scene }]),
    [{ number: 1 }, { letter: "A" }, { undecided: true }, { letter: "B" }, { letter: "C" }],
  );
  const task = sourceTask();
  delete task.scene;
  assert.deepEqual(Object.keys(proofTask(task, "order")), ["solver", "question", "options", "key"]);
  task.givens = { weights: [1, 2] };
  assert.deepEqual(proofTask(task, "order").givens, { weights: [1, 2] });
  assert.deepEqual(offeredOf(task), { options: task.options });
});

test("a task's picture options are its choices, in the order of their letters", () => {
  const scene = (tilt: string) => ({
    kind: "balance",
    scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }],
  });
  const options = [{ scene: scene("left") }, { number: 2 }, { scene: scene("right") }];
  assert.deepEqual(choicesOf(options), [scene("left"), scene("right")]);
  const task = mirrorTask();
  const given = proofTask(task, "figure");
  assert.deepEqual(
    given.options,
    ["A", "B", "C", "D", "E"].map((letter) => ({ letter })),
  );
  assert.deepEqual(
    given.choices,
    task.options.map((o) => (o as { scene: object }).scene),
  );
  assert.deepEqual(checkTask(given), []);
  assert.deepEqual(checkTask({ ...given, choices: [...given.choices!].reverse() }), [
    "key: options[3] matches, not options[1]",
  ]);
});

test("the schema refuses a copy of the options in the question or the givens", () => {
  for (const member of ["among", "choices", "option", "options"]) {
    const asked = sourceTask({ question: { ask: "heaviest", [member]: [] } });
    const refused =
      member === "among"
        ? /\/0\/question\/among: must be integer/
        : /\/0\/question: property name must be valid/;
    assert.match(problemsOf(asked).join("\n"), refused, member);
    const given = sourceTask({ givens: { [member]: [] } });
    assert.match(problemsOf(given).join("\n"), /\/0\/givens: property name must be valid/, member);
  }
  assert.deepEqual(problemsOf(sourceTask({ givens: { weights: [1] } })), []);
  assert.deepEqual(problemsOf(sourceTask({ question: { ask: "shared-left", among: 6 } })), []);
});

test("a source is its topics' tasks, each in the file of its topic", (t) => {
  const { source } = made(
    t,
    { balance: [sourceTask()], coins: [sourceTask({ id: "coins-one", topic: "coins" })] },
    ["hello-world"],
  );
  const read = readSource(source);
  assert.equal(read.module, "test-module");
  assert.deepEqual(
    read.tasks.map((p) => [p.file, p.task.id]),
    [
      ["topics/balance.tasks.json", "pear-apple"],
      ["topics/coins.tasks.json", "coins-one"],
    ],
  );
});

test("a topic's reference tasks are tasks of the source, first of their topic, known by their file", (t) => {
  const { source } = made(t, {
    balance: [sourceTask({ id: "pool-one" })],
    "balance.reference": [sourceTask()],
    "a-b": [sourceTask({ id: "ab-one", topic: "a-b" })],
  });
  writeFileSync(join(source, "topics", "balance.md"), "an idea, no file of tasks");
  const read = readSource(source);
  assert.deepEqual(
    read.tasks.map((p) => [p.file, p.task.id, isReference(p.file), topicOfFile(p.file)]),
    [
      ["topics/a-b.tasks.json", "ab-one", false, "a-b"],
      ["topics/balance.reference.json", "pear-apple", true, "balance"],
      ["topics/balance.tasks.json", "pool-one", false, "balance"],
    ],
  );
  assert.deepEqual(
    topicFiles(join(source, "topics")).map((file) => [file.name, file.topic, file.reference]),
    [
      ["a-b.tasks.json", "a-b", false],
      ["balance.reference.json", "balance", true],
      ["balance.tasks.json", "balance", false],
    ],
  );
  assert.deepEqual(topicFiles(join(source, "missing")), []);
});

test("an ID is the source's once, a reference task's or another's, and a reference task stands in its topic's file", (t) => {
  const { source } = made(t, {
    balance: [sourceTask()],
    "balance.reference": [sourceTask(), sourceTask({ id: "in-coins", topic: "coins" })],
  });
  const problems = refused(source);
  assert.match(
    problems,
    /topics\/balance\.tasks\.json: pear-apple: the ID is also a task's of topics\/balance\.reference\.json/,
  );
  assert.match(
    problems,
    /topics\/balance\.reference\.json: in-coins: its topic coins is not the file's, balance/,
  );
});

test("a source with no topics has no tasks", (t) => {
  const { source } = made(t, {});
  assert.deepEqual(readSource(source).tasks, []);
});

test("pictures.json names the sheet every task's pictures are drawn for, and nothing else", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  assert.equal(readSource(source).tasks[0]!.sheet, undefined);
  const file = join(source, "pictures.json");
  writeFileSync(file, '{ "sheet": "narrow" }');
  assert.equal(readSource(source).tasks[0]!.sheet, "narrow");
  assert.equal(loadPool(source, module).entries[0]!.sheet, "narrow");
  writeFileSync(file, '{ "sheet": "phone" }');
  assert.equal(readSource(source).tasks[0]!.sheet, "phone");
  for (const wrong of [
    '{ "sheet": "poster" }',
    '{ "sheet": "wide", "zoom": 3 }',
    "{}",
    "null",
    "[]",
  ]) {
    writeFileSync(file, wrong);
    assert.equal(
      refused(source),
      "pictures.json: must hold sheet alone, one of wide, narrow, phone",
      wrong,
    );
    assert.throws(() => loadPool(source, module), SourceError);
  }
  writeFileSync(file, "{");
  assert.match(refused(source), /^pictures\.json: /);
});

function refused(source: string): string {
  try {
    readSource(source);
  } catch (error) {
    assert.ok(error instanceof SourceError);
    return error.problems.join("\n");
  }
  assert.fail("the source was not refused");
}

test("a source is refused for an ID twice or retired, a task in another topic's file, and a file the schema refuses", (t) => {
  const { source } = made(
    t,
    {
      balance: [
        sourceTask(),
        sourceTask({ id: "hello-world" }),
        sourceTask({ id: "in-coins", topic: "coins" }),
      ],
      coins: [sourceTask({ id: "pear-apple", topic: "coins" })],
      dominoes: [{ id: "bad" }],
    },
    ["hello-world"],
  );
  writeFileSync(join(source, "topics", "clocks.tasks.json"), "[");
  const problems = refused(source);
  assert.match(problems, /topics\/balance\.tasks\.json: hello-world: the ID is retired/);
  assert.match(
    problems,
    /topics\/balance\.tasks\.json: in-coins: its topic coins is not the file's, balance/,
  );
  assert.match(
    problems,
    /topics\/coins\.tasks\.json: pear-apple: the ID is also a task's of topics\/balance\.tasks\.json/,
  );
  assert.match(problems, /topics\/dominoes\.tasks\.json: \/0: must have required property 'topic'/);
  assert.match(problems, /topics\/clocks\.tasks\.json: /);
});

test("retired.json is an array of task IDs", (t) => {
  assert.match(
    refused(made(t, {}, { ids: [] }).source),
    /retired\.json: must be an array of task IDs/,
  );
  const { source } = made(t, {});
  writeFileSync(join(source, "retired.json"), "{");
  assert.match(refused(source), /^retired\.json: /);
});

test("strings sort by their code units, as sort() with no compare function does", () => {
  const names = ["b", "B", "a", "_x", "Z", "ä", "a", "10", "9", "ab"];
  assert.deepEqual([...names].sort(byCode), [...names].sort());
  assert.deepEqual(["b", "a", "B"].sort(byCode), ["B", "a", "b"]);
  assert.equal(byCode("a", "a"), 0);
});

test("a file is read at once, and where there is none it is undefined, not an error", (t) => {
  const folder = temporary(t);
  const file = join(folder, "file.json");
  writeFileSync(file, "[]");
  mkdirSync(join(folder, "folder"));
  assert.deepEqual(readIfThere(file), Buffer.from("[]"));
  assert.equal(readIfThere(join(folder, "missing.json")), undefined);
  assert.equal(readIfThere(join(file, "under-a-file.json")), undefined);
  assert.equal(readIfThere(join(folder, "folder"), { folders: true }), undefined);
  symlinkSync("loop", join(folder, "loop"));
  assert.equal(readIfThere(join(folder, "loop")), undefined);
  assert.equal(readIfThere(join(folder, "x".repeat(300))), undefined);
  assert.throws(() => readIfThere(join(folder, "folder")), { code: "EISDIR" });
  assert.throws(() => readIfThere(`${folder}/bad\0name`), { code: "ERR_INVALID_ARG_VALUE" });
});
