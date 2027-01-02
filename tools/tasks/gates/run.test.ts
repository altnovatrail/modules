import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { noto, render } from "@altnovatrail/picture-kit";
import { type Attempt, readAttempts } from "../attempts.ts";
import { build } from "../convert.ts";
import { digestOf } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { readSource, SourceError } from "../source.ts";
import {
  BALANCE_IDEA,
  GRADE_1,
  gatedSource,
  heldToHelp,
  MIRROR_IDEA,
  mirrorTask,
  PICTURE,
  passedAI,
  ROOT,
  reasonedTask,
  reviewed,
  sourceTask,
  TECHNIQUE_PNG,
  BALANCE as TESTING_BALANCE,
  temporary,
} from "../testing.ts";
import { moduleKitOnPath } from "./format.ts";
import { loadPool, valid } from "./load.ts";
import { main, text } from "./main.ts";
import { runGates } from "./run.ts";
import { limitsOf, readThresholds } from "./thresholds.ts";

const BALANCE = TESTING_BALANCE.all;

const run = (source: string, module: string, options = {}) =>
  runGates(loadPool(source, module), options);

// The tasks of balance the tests hold, its reference tasks and the rest of its pool, under the idea of balance, pass
// every gate of a task and of the pool. G7 has its own test, with module-kit; G14 waits for the
// author.
test("the tasks of balance pass the gates of a task and of the pool under their idea", (t) => {
  const idea = readFileSync(join(GRADE_1.source, "topics", "balance.md"), "utf8");
  const { source, module } = gatedSource(
    t,
    { "balance.reference": TESTING_BALANCE.reference, balance: TESTING_BALANCE.pool },
    { approved: false, ideas: { balance: idea } },
  );
  const report = run(source, module);
  const found = report.findings
    .filter((f) => f.gate !== "G14")
    .map((f) => `${f.gate} ${f.task ?? "pool"}: ${f.message}`);
  assert.deepEqual(found, []);
  assert.equal(report.failed, false, "no task is good, so nothing fails");
  assert.deepEqual(report.topics, [
    {
      topic: "balance",
      tasks: 10,
      references: 4,
      good: 0,
      passed: 0,
      failed: { G14: 10 },
      pictures: 100,
      picture_target: 100,
      read_off: 0,
    },
  ]);
  assert.deepEqual(report.notes, [
    "G7: module-kit is not on the PATH, so module-kit did not check the format",
    "G8: not compared with MathTrail's tasks: MATHTRAIL_EXAMPLES names no folder of them",
    "G12: the module's share of pictures is held once it has a skill graph and every skill has tasks",
  ]);
});

test("a run reads the words of the pictures as the source's sheet draws them", (t) => {
  const task = sourceTask({
    statement: "How many rows are in the picture?",
    scene: {
      kind: "clock",
      clocks: [{ time: "9:15" }, { time: "10:35" }, { time: "11:55" }, { ask: true }],
    },
    options: [2, 1, 3, 4, 5].map((number) => ({ number })),
    key: 0,
  });
  const { source, module } = gatedSource(t, { balance: [task] });
  const leaks = () =>
    run(source, module).findings.filter((f) => f.message.includes("as a count of rows"));
  assert.deepEqual(leaks(), []);
  writeFileSync(join(source, "pictures.json"), '{ "sheet": "narrow" }');
  assert.deepEqual(
    leaks().map((f) => [f.gate, f.task]),
    [["G4", task.id]],
  );
});

// A task of picture options goes from its source through the gates of a task and into the module:
// the solver proves the key by its letter, and the converter draws the scenes in that order. The five
// orders of one task are near duplicates of one another, which G8 finds.
test("a task of picture options passes the gates of a task and is converted as the solver read it", (t) => {
  const tasks = [0, 1, 2, 3, 4].map((by) => {
    const turn = <T>(list: readonly T[]) => list.map((_, i) => list[(i + by) % 5]!);
    const task = mirrorTask();
    return passedAI(
      mirrorTask({
        id: `card-in-mirror-${by}`,
        options: turn(task.options),
        traps: turn(task.traps),
        key: (task.key + 5 - by) % 5,
      }),
    );
  });
  const { source, module } = gatedSource(
    t,
    { "mirror-and-turn": tasks },
    { ideas: { "mirror-and-turn": MIRROR_IDEA } },
  );
  const report = run(source, module, { topic: "mirror-and-turn" });
  const found = report.findings
    .filter((f) => f.task !== undefined && f.gate !== "G8")
    .map((f) => `${f.gate} ${f.task}: ${f.message}`);
  assert.deepEqual(found, []);
  const output = build(source, "grade-1");
  assert.deepEqual(output.problems, []);
  const mirrored = mirrorTask().options[1];
  for (const task of tasks) {
    const yaml = output.files.get(`tasks/${task.id}.yaml`)!.toString();
    assert.deepEqual(task.options[task.key], mirrored, task.id);
    assert.match(
      yaml,
      new RegExp(`check:\\n {10}kind: choice\\n {10}key: ${"ABCDE"[task.key]}\\n`),
    );
    const scenes = task.options.map((o) => (o as { scene: object }).scene);
    const { alt } = render({ kind: "choices", options: scenes }, noto);
    assert.ok(
      yaml.includes(`- picture: pictures/${task.id}-options.png\n    alt: "${alt}"`),
      task.id,
    );
    assert.ok(output.files.has(`media/pictures/${task.id}-options.png`), task.id);
  }
});

test("a finding fails the run only of a good task, and of a pool or module only once all of it is good", (t) => {
  const good = passedAI(sourceTask({ id: "good" }));
  const waiting = sourceTask({ id: "waiting", statement: "Which of the fruit is heavier?" });
  const { source, module } = gatedSource(t, { balance: [good, waiting] }, { approved: false });
  reviewed(source, [good]);
  let report = run(source, module);
  assert.equal(report.failed, false);
  assert.deepEqual(
    report.findings.map((f) => [f.gate, f.task, f.failing]),
    [
      ["G8", "waiting", false],
      ["G14", "waiting", false],
    ],
  );
  const bad = passedAI({
    ...good,
    statement: "Which fruit is heavier? Say it: the pear is heavier.",
  });
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([bad, waiting]));
  reviewed(source, [bad]);
  report = run(source, module);
  assert.equal(report.failed, true);
  assert.deepEqual(
    report.findings.filter((f) => f.failing).map((f) => [f.gate, f.task, f.message]),
    [["G4", "good", 'leak_phrases[0]: "pear is heavier" stands in the statement']],
  );
  assert.equal(report.tasks.find((r) => r.id === "good")!.verdict!.verdict, "good");

  writeFileSync(join(module, "skill-graph.yaml"), "skills:\n  balance: {}\n");
  const unpictured = passedAI({
    ...good,
    show_picture: false,
    statement: "A pear and an apple are on a balance. Which fruit is heavier?",
  });
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([unpictured]));
  rmSync(join(source, "review"), { recursive: true });
  report = run(source, module);
  const share = report.findings.find((f) => f.gate === "G12");
  assert.deepEqual(share && [share.topic, share.task, share.failing], ["", null, false]);
  reviewed(source, [unpictured]);
  report = run(source, module);
  assert.deepEqual(
    report.findings.filter((f) => f.failing).map((f) => f.message),
    ["0% of the module's tasks show a picture, less than 85%"],
  );
});

test("a task the schema refuses is a finding of G0, and the other gates pass over it", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  writeFileSync(
    join(source, "topics", "coins.tasks.json"),
    JSON.stringify([{ id: "coin", topic: "coins" }, 7]),
  );
  writeFileSync(join(source, "topics", "dice.tasks.json"), "{");
  writeFileSync(join(source, "topics", "pens.tasks.json"), "{}");
  const pool = loadPool(source, module);
  assert.deepEqual(
    valid(pool).map((e) => e.task.id),
    ["pear-apple"],
  );
  const g0 = pool.findings.filter((f) => f.gate === "G0");
  assert.ok(
    g0.some(
      (f) => f.task === "coin" && /^\/: must have required property 'difficulty'/.test(f.message),
    ),
  );
  assert.ok(
    g0.some(
      (f) => f.task === "topics/coins.tasks.json[1]" && /^\/: must be object/.test(f.message),
    ),
  );
  assert.ok(g0.some((f) => f.task === null && /^topics\/dice\.tasks\.json: /.test(f.message)));
  assert.ok(
    g0.some(
      (f) => f.task === null && f.message === "topics/pens.tasks.json: must be an array of tasks",
    ),
  );
  const report = runGates(pool);
  assert.deepEqual(
    [...new Set(report.findings.filter((f) => f.task === "coin").map((f) => f.gate))],
    ["G0"],
  );
});

test("an ID twice, a broken idea, a verdict on no task and a dropped task are found", (t) => {
  const twice = sourceTask({ id: "twice" });
  const dropped = sourceTask({ id: "dropped" });
  const { source, module } = gatedSource(
    t,
    { balance: [twice, dropped], coins: [{ ...twice, topic: "coins" }] },
    { approved: false, ideas: { balance: "---\nid: balance\n---\n" } },
  );
  mkdirSync(join(source, "review"), { recursive: true });
  writeFileSync(
    join(source, "review", "balance.json"),
    JSON.stringify([
      { id: "dropped", digest: digestOf(dropped), verdict: "drop", date: "2026-11-30" },
      { id: "gone", digest: digestOf(dropped), verdict: "good", date: "2026-11-30" },
      { id: "gone-too", digest: digestOf(dropped), verdict: "drop", date: "2026-11-30" },
    ]),
  );
  const report = run(source, module);
  const of = (task: string | null) =>
    report.findings.filter((f) => f.task === task).map((f) => `${f.gate} ${f.message}`);
  assert.deepEqual(of("dropped"), ["G14 the author dropped it; a build retires its ID"]);
  assert.deepEqual(of("gone"), [
    "G14 review/balance.json: a verdict good on a task the source does not hold",
  ]);
  assert.ok(of("twice").includes("G1 the ID is another task's too"));
  assert.ok(
    report.findings.some(
      (f) => f.gate === "G1" && f.task === null && /^topics\/balance\.md: kinds: /.test(f.message),
    ),
  );
  assert.equal(
    report.topics.find((r) => r.topic === "balance")!.tasks,
    1,
    "a dropped task leaves the pool",
  );
});

test("a source is refused without its thresholds, with a file of them the schema refuses, or broken verdicts", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  const refused = () => {
    try {
      loadPool(source, module);
    } catch (error) {
      assert.ok(error instanceof SourceError);
      return error.problems.join("\n");
    }
    assert.fail("not refused");
  };
  writeFileSync(join(source, "retired.json"), "{}");
  writeFileSync(join(source, "review", "balance.json"), "[{}]");
  assert.match(refused(), /retired\.json: must be an array of task IDs\nreview\/balance\.json: /);
  rmSync(join(source, "retired.json"));
  rmSync(join(source, "review"), { recursive: true });
  writeFileSync(join(source, "gates.json"), "{");
  assert.match(refused(), /^gates\.json: /);
  writeFileSync(join(source, "gates.json"), JSON.stringify({ words_per_sentence: 0 }));
  assert.match(refused(), /gates\.json: \/words_per_sentence: must be >= 1/);
  rmSync(join(source, "gates.json"));
  assert.equal(refused(), "gates.json: missing; the gates have no thresholds");
});

test("a topic's thresholds are the module's with its own in their place and its words added", () => {
  const thresholds = readThresholds(GRADE_1.source);
  const calendar = limitsOf(thresholds, "calendar");
  assert.equal(calendar.largest_number, 31);
  assert.equal(limitsOf(thresholds, "coins").largest_number, 20);
  assert.ok(limitsOf(thresholds, "balance").words.includes("heavier"));
  assert.ok(limitsOf(thresholds, "balance").words.includes("many"));
  assert.equal("picture_share" in calendar, false);
});

test("the gates of one topic report that topic and the module alone", (t) => {
  const { source, module } = gatedSource(t, {
    balance: [sourceTask()],
    coins: [sourceTask({ id: "coin", topic: "coins" })],
  });
  const report = run(source, module, { topic: "coins" });
  assert.deepEqual(
    report.topics.map((r) => r.topic),
    ["coins"],
  );
  assert.deepEqual([...new Set(report.findings.map((f) => f.topic))], ["coins"]);
  assert.deepEqual(
    report.tasks.map((r) => r.id),
    ["coin"],
  );
});

test("the gates of one topic find in its tasks what a run of all finds, and leave the module's format to it", (t) => {
  const twin = sourceTask({ id: "coin", topic: "coins" });
  const bin = join(temporary(t), "module-kit");
  writeFileSync(
    bin,
    '#!/bin/sh\necho "$2/tasks/coin.yaml #/id: task.rule: a breach"\necho "$2/skill-graph.yaml: graph.rule: no graph"\nexit 1\n',
  );
  chmodSync(bin, 0o755);
  const { source, module } = gatedSource(
    t,
    { balance: [sourceTask()], coins: [twin] },
    { approved: false },
  );
  const all = run(source, module, { moduleKit: bin });
  const one = run(source, module, { moduleKit: bin, topic: "coins" });
  const coin = all.tasks.find((r) => r.id === "coin")!;
  assert.deepEqual(one.tasks, [coin]);
  assert.ok(
    coin.findings.some((f) => f.gate === "G8" && f.message.includes("as pear-apple of the pool")),
  );
  assert.ok(coin.findings.some((f) => f.gate === "G7"));
  const ofModule = (report: typeof all) =>
    report.findings.filter((f) => f.gate === "G7" && f.task === null).length;
  assert.equal(ofModule(all), 1);
  assert.equal(ofModule(one), 0);
  assert.ok(one.notes.some((note) => /^G7: the format of the module as a whole/.test(note)));
  const broken = run(source, module, { moduleKit: join(source, "none"), topic: "coins" });
  assert.match(
    broken.findings.find((f) => f.gate === "G7" && f.task === null)!.message,
    /^module-kit could not check the module: /,
  );
});

test("G17 holds the tasks of a module whose gates.json says help_read, and of no other", (t) => {
  const task = passedAI(sourceTask());
  const { source, module } = gatedSource(t, { balance: [task] });
  const found = () => run(source, module).findings.filter((f) => f.gate === "G17");
  assert.deepEqual(found(), []);
  heldToHelp(source);
  assert.deepEqual(
    found().map((f) => [f.task, f.message, f.failing]),
    [["pear-apple", "gates.help: no result recorded", true]],
  );
  const gates = { ...task.gates, help: task.gates!.blind! };
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([{ ...task, gates }]));
  assert.deepEqual(found(), []);
});

test("with the agent at work on a topic a run records each new text of its tasks, with what refused it", (t) => {
  const bad = sourceTask({ id: "bad", statement: "Which store is heavier?" });
  const { source, module } = gatedSource(t, { balance: [sourceTask(), bad] }, { approved: false });
  const record = () => readAttempts(source, "balance");
  const args = [source, module, "--topic", "balance", "--agent", " a model "];
  const env = { PATH: "" };
  assert.match(main(args, env, "2026-12-24").out, /attempts: recorded pear-apple, bad\n/);
  assert.match(main(args, env, "2026-12-25").out, /attempts: no text is new to the record\n/);
  const lines = record() as Attempt[];
  assert.deepEqual(
    lines.map(({ task, agent, date }) => [task, agent, date]),
    [
      ["pear-apple", "a model", "2026-12-24"],
      ["bad", "a model", "2026-12-24"],
    ],
  );
  assert.deepEqual(Object.keys(lines[0]!.refused), ["G8"], "neither G14 nor a gate AI runs");
  assert.match(lines[1]!.refused.G5![0]!, /"store" is American/);
  const mended = { ...bad, statement: "Which shop is heavier?" };
  writeFileSync(
    join(source, "topics", "balance.tasks.json"),
    JSON.stringify([sourceTask(), mended]),
  );
  main(args, env);
  assert.deepEqual(
    record().map((line) => line.what === "attempt" && line.digest),
    [digestOf(sourceTask()), digestOf(bad), digestOf(mended)],
  );
  const nameless = { ...mended, id: "" };
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([nameless]));
  const refused = main(args, env);
  assert.match(refused.out, /G0 /, "a task with no ID does not take the report away");
  const last = record().at(-1) as Attempt;
  assert.equal(last.task, "topics/balance.tasks.json");
  assert.deepEqual(Object.keys(last.refused), ["G0"]);
  for (const wrong of [
    [source, module, "--agent", "a model"],
    [source, module, "--topic", "balance", "--agent"],
    [source, module, "--topic", "balance", "--agent", "--json"],
  ])
    assert.equal(main(wrong, env).status, 2);
});

test("G7 is module-kit's check, each breach in its task, the others in the module", (t) => {
  const { source, module } = gatedSource(t, { balance: [passedAI(sourceTask())] });
  const bin = join(temporary(t), "module-kit");
  writeFileSync(
    bin,
    '#!/bin/sh\necho "$2/tasks/pear-apple.yaml #/id: task.rule: a breach"\necho "$2/skill-graph.yaml: graph.rule: no graph"\nexit 1\n',
  );
  chmodSync(bin, 0o755);
  const report = run(source, module, { moduleKit: bin });
  assert.deepEqual(
    report.findings
      .filter((f) => f.gate === "G7")
      .map((f) => [f.topic, f.task, f.message, f.failing]),
    [
      ["", null, "skill-graph.yaml graph.rule: no graph", true],
      ["balance", "pear-apple", "#/id: task.rule: a breach", true],
    ],
  );
  rmSync(join(module, "manifest.yaml"));
  const unbanded = run(source, module, { moduleKit: bin });
  assert.match(
    unbanded.findings
      .filter((f) => f.gate === "G7")
      .map((f) => f.message)
      .join(),
    /no manifest, whose band the tasks take/,
  );
});

// The converter refuses a task the other gates may pass — units with an option that is no number —,
// and a build would refuse it: G7 finds it in the task, in the converter's words, with module-kit
// or without it.
test("G7 finds what the converter refuses in a task, in the converter's words", (t) => {
  const numbers = [1, 2, 3, 4].map((number) => ({ number }));
  const never = sourceTask({
    id: "never",
    statement: "How many pears?",
    question: { ask: "how-many", of: "fruit.pear" },
    options: [...numbers, { text: "never" }],
    units: ["pear", "pears"],
  });
  const { source, module } = gatedSource(t, { balance: [never] });
  const message =
    "topics/balance.tasks.json: never: units: only five numbers are written with units";
  const found = (report: ReturnType<typeof run>) =>
    report.findings.filter((f) => f.gate === "G7").map((f) => [f.task, f.message]);
  assert.deepEqual(found(run(source, module)), [["never", message]]);
  const bin = join(temporary(t), "module-kit");
  writeFileSync(bin, "#!/bin/sh\nexit 0\n");
  chmodSync(bin, 0o755);
  assert.deepEqual(found(run(source, module, { moduleKit: bin })), [["never", message]]);
  assert.throws(
    () => build(source, "grade-1"),
    (error: SourceError) => error.problems.includes(message),
  );
});

// A reference task is a task of its topic: G8 compares it with the pool and the other reference
// tasks, and a pool's task with both, never a task with itself; G9 counts it among its topic's.
test("reference tasks are tasks of their topic to every gate", (t) => {
  const { source, module } = gatedSource(
    t,
    {
      "balance.reference": [sourceTask(), sourceTask({ id: "twin-reference" })],
      balance: [sourceTask({ id: "twin-pool" })],
    },
    { approved: false },
  );
  const report = run(source, module);
  const g8 = (task: string) =>
    report.findings.filter((f) => f.gate === "G8" && f.task === task).map((f) => f.message);
  assert.deepEqual(g8("pear-apple"), [
    "draws the same scene as twin-reference of the references",
    "draws the same scene as twin-pool of the pool",
  ]);
  assert.deepEqual(g8("twin-pool"), [
    "draws the same scene as pear-apple of the references",
    "draws the same scene as twin-reference of the references",
  ]);
  const row = report.topics.find((r) => r.topic === "balance")!;
  assert.equal(row.tasks, 3);
  assert.equal(row.references, 2);
  assert.deepEqual(
    report.tasks.map((r) => [r.id, r.reference]),
    [
      ["pear-apple", true],
      ["twin-reference", true],
      ["twin-pool", false],
    ],
  );
  const pool = [2, 3, 4, 5, 2, 3, 4, 5, 2, 3].map((difficulty, i) =>
    sourceTask({ id: `pool-${i}`, difficulty }),
  );
  const g9 = (topics: Record<string, SourceTask[]>) => {
    const made = gatedSource(t, topics, { approved: false });
    return run(made.source, made.module)
      .findings.filter((f) => f.gate === "G9")
      .map((f) => f.message);
  };
  assert.deepEqual(g9({ balance: pool }), ["no task of difficulty 1"]);
  assert.deepEqual(g9({ balance: pool, "balance.reference": [sourceTask()] }), []);
});

test("G8 compares with MathTrail's tasks where their folder is given", (t) => {
  const { source, module } = gatedSource(t, {
    balance: [
      sourceTask({
        show_picture: false,
        statement: "A pear and an apple are on a balance. Which fruit is heavier?",
      }),
    ],
  });
  const mathtrail = temporary(t);
  writeFileSync(
    join(mathtrail, "logic.json"),
    JSON.stringify([
      {
        id: "m1",
        grade_level: "1-2",
        question: "A pear and an apple are on a balance. Which fruit is heavier?",
      },
    ]),
  );
  const report = run(source, module, { mathtrail });
  assert.equal(report.notes[1], "G8: compared with 1 tasks of MathTrail for grades 1-2");
  assert.deepEqual(
    report.findings.filter((f) => f.gate === "G8").map((f) => f.message),
    ["reads alike, 1.00 as m1 of MathTrail"],
  );
});

test("G8 finds a task of MathTrail's retold, by the source's thresholds", (t) => {
  const { source, module } = gatedSource(t, {
    balance: [sourceTask({ statement: "The pans hang at 2, 3 and 4. Which fruit is heavier?" })],
  });
  const mathtrail = temporary(t);
  writeFileSync(
    join(mathtrail, "logic.json"),
    JSON.stringify([
      {
        id: "m2",
        grade_level: "1-2",
        question: "Weights 2, 3 and 4 lie on a shelf. Which is the heaviest?",
        options: { A: "Pear", B: "Apple" },
        correct_answer: "A",
      },
    ]),
  );
  assert.deepEqual(
    run(source, module, { mathtrail })
      .findings.filter((f) => f.gate === "G8")
      .map((f) => f.message),
    [
      "names the same numbers in the same order, 2, 3, 4, with the same key, pear, as m2 of MathTrail",
    ],
  );
});

test("G15 holds a task to its idea's limits, and G16 its solution to the solution's picture", (t) => {
  const limited = BALANCE_IDEA.replace("answer: both\n", "answer: both\nlimits: {balances: 0}\n");
  const { source, module } = gatedSource(
    t,
    {
      balance: [
        sourceTask({
          solution: "Go right 2, then up 1. The pear is on the lower pan, so it is heavier.",
          solution_scene: {
            kind: "grid",
            rows: 3,
            cols: 3,
            path: {
              through: [
                [2, 0],
                [1, 0],
                [1, 1],
                [1, 2],
              ],
            },
          },
        } as Partial<SourceTask>),
      ],
    },
    { ideas: { balance: limited } },
  );
  const found = run(source, module)
    .findings.filter((f) => f.gate === "G15" || f.gate === "G16")
    .map((f) => `${f.gate} ${f.task}: ${f.message}`);
  assert.deepEqual(found, [
    "G15 pear-apple: balances: 1, more than the idea's 0 (the balances)",
    "G16 pear-apple: the solution walks right 2, up 1, and its picture draws up 1, right 2",
  ]);
});

test("the report is a table of the topics, the findings and the notes, as text or JSON, and the run's status", (t) => {
  const { source, module } = gatedSource(
    t,
    { balance: [passedAI(sourceTask()), sourceTask({ id: "late" })] },
    { approved: false },
  );
  reviewed(source, [passedAI(sourceTask())]);
  const ok = main([source, module], { PATH: "" });
  assert.equal(ok.status, 0, ok.err);
  assert.match(ok.out, /^The gates of test-module: 2 tasks in 1 topic, 1 of them good\n/);
  assert.match(ok.out, /\nbalance\s+2\s+0\s+1\s+1\s+100% of 100%\s+0%\s+G8 1, G14 1\n/);
  assert.match(ok.out, /\n {2}wait {2}G14 {2}late: no verdict of the author yet\n/);
  assert.match(ok.out, /\nNotes:\n {2}G7: /);
  assert.match(ok.out, /The gates pass\.\n$/);
  const json = main([source, module, "--json", "--topic", "balance"], { PATH: "" });
  const report = JSON.parse(json.out);
  assert.equal(report.module, "test-module");
  assert.deepEqual(Object.keys(report), [
    "module",
    "topics",
    "tasks",
    "findings",
    "notes",
    "failed",
  ]);
  assert.deepEqual(Object.keys(report.tasks[0]), [
    "id",
    "topic",
    "file",
    "reference",
    "status",
    "digest",
    "verdict",
    "findings",
  ]);

  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([sourceTask()]));
  const failing = main([source, module], { PATH: "" });
  assert.equal(failing.status, 1);
  assert.match(failing.out, /FAIL {2}G10 {2}pear-apple: gates\.blind: no result recorded/);
  assert.match(failing.out, /The gates fail\.\n$/);
  assert.match(
    text({ module: "m", topics: [], tasks: [], findings: [], notes: [], failed: false }),
    /0 tasks in 0 topics/,
  );
});

test("a run is refused with its usage, an unknown topic or a source it cannot read", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  assert.equal(main([]).status, 2);
  assert.match(main([source]).err, /^usage: /);
  assert.equal(main([source, module, "--topic"]).status, 2);
  assert.equal(main([source, module, "--topic", "--json"]).status, 2);
  assert.deepEqual(main([source, module, "--topic", "dice"], { PATH: "" }), {
    out: "",
    err: "gates: the source has no topic dice\n",
    status: 2,
  });
  rmSync(join(source, "gates.json"));
  assert.equal(main([source, module]).status, 2);
});

test("the source of grade 1 runs through the gates, and waits for the author", () => {
  const report = run(GRADE_1.source, GRADE_1.module);
  assert.equal(report.module, "olympiad-tasks-1");
  assert.equal(report.tasks.length, readSource(GRADE_1.source).tasks.length);
  assert.equal(report.failed, false);
});

test("run as a script, it prints the report and exits with the status", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] }, { approved: false });
  const script = join(import.meta.dirname, "main.ts");
  const gates = (...args: string[]) =>
    spawnSync(process.execPath, [script, ...args], { encoding: "utf8", env: { PATH: "" } });
  const passed = gates(source, module);
  assert.equal(passed.status, 0, passed.stderr);
  assert.match(passed.stdout, /The gates pass\./);
  const usage = gates(source);
  assert.equal(usage.status, 2);
  assert.match(usage.stderr, /^usage: /);
});

// module-kit, which the stage toolchain-core holds, finds no breach in a module of the tasks of
// balance with a skill graph and catalogues of their own.
const moduleKit = moduleKitOnPath();

test("G7 finds the tasks of balance valid in the module format", {
  skip: moduleKit ? false : "module-kit is not on the PATH",
}, (t) => {
  const { source, module } = gatedSource(t, { balance: BALANCE }, { approved: false });
  cpSync(join(ROOT, "LICENSE"), join(module, "LICENSE"));
  writeFileSync(
    join(module, "skill-graph.yaml"),
    "skills:\n  balance:\n    title: Which is heavier\n    assessability: verdict\n",
  );
  const ids = (list: Iterable<string>) => [...new Set(list)];
  const traps = ids(
    BALANCE.flatMap((task) => task.traps.flatMap((trap) => (trap ? [trap.trap] : []))),
  );
  const techniques = ids(BALANCE.flatMap((task) => task.techniques));
  writeFileSync(
    join(module, "traps.yaml"),
    `traps:\n${traps.map((id) => `  ${id}:\n    description: A mistake of the test.\n    trap_advice: Look again.\n`).join("")}`,
  );
  writeFileSync(
    join(module, "techniques.yaml"),
    `techniques:\n${techniques.map((id) => `  ${id}:\n    title: A technique of the test\n${PICTURE}`).join("")}`,
  );
  cpSync(join(ROOT, TECHNIQUE_PNG), join(module, "media", "techniques", "mark-off.png"));
  const report = run(source, module, { moduleKit });
  assert.deepEqual(
    report.findings.filter((f) => f.gate === "G7"),
    [],
  );
});

test("a module whose gates.json sets types is held to them, and its options' reasons are read", (t) => {
  const idea = BALANCE_IDEA.replace("answer: both", "types: [lower-pan, swap]\nanswer: both");
  const first = sourceTask({ id: "balance-01-pear", type: "lower-pan" });
  const { source, module } = gatedSource(t, { balance: [first] }, { ideas: { balance: idea } });
  const second = (task: SourceTask) =>
    writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([first, task]));
  const found = () =>
    run(source, module)
      .findings.filter((f) => f.gate === "G18")
      .map((f) => `${f.task ?? f.topic}: ${f.message}`);
  const unset = "type: the module's gates.json sets no types, so no task names one";
  assert.deepEqual(found(), [`balance-01-pear: ${unset}`]);
  const path = join(source, "gates.json");
  const thresholds = JSON.parse(readFileSync(path, "utf8"));
  const types = { of_topic: 2, tasks: 2, difficulties: 1, spread: [3, 1, 1, 1, 1] };
  writeFileSync(path, JSON.stringify({ ...thresholds, largest_number: null, types }));
  assert.equal("types" in limitsOf(readThresholds(source), "balance"), false);
  second(reasonedTask({ id: "balance-02-apple", type: "lower-pan" }));
  assert.deepEqual(found(), [
    "balance: balance-01-pear and balance-02-apple are both lower-pan, one after the other at difficulty 1",
  ]);
  const spoiled = reasonedTask({ id: "balance-02-apple", type: "swap" });
  spoiled.reasons![2]!.holds = true;
  second(spoiled);
  assert.deepEqual(found(), []);
  const reasons = run(source, module).findings.filter((f) => f.message.startsWith("reasons"));
  assert.deepEqual(
    reasons.map((f) => [f.gate, f.task]),
    [["G6", "balance-02-apple"]],
  );
  writeFileSync(path, JSON.stringify({ ...thresholds, types: { ...types, spread: [1, 2] } }));
  assert.throws(() => readThresholds(source), /types\/spread: must NOT have fewer than 5 items/);
});
