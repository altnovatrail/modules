import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { delimiter, join } from "node:path";
import { test } from "node:test";
import { noto, render, unitOf } from "@altnovatrail/picture-kit";
import {
  bandOf,
  build,
  choicesScene,
  compare,
  convertTask,
  LOCK,
  MARK,
  main,
  optionTexts,
  UNDECIDED,
  write,
} from "./convert.ts";
import { ZOOM } from "./render.ts";
import { digestOf } from "./review.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { proofTask, SourceError } from "./source.ts";
import {
  BALANCE,
  balanceSource,
  made,
  manifestOf,
  PICTURE,
  ROOT,
  reviewed,
  sourceTask,
  TECHNIQUE_PNG,
  temporary,
} from "./testing.ts";

const sha256 = (bytes: string | Uint8Array) => createHash("sha256").update(bytes).digest("hex");

const at = (task: SourceTask) => ({ task, file: "topics/balance.tasks.json" });

const convert = (task: SourceTask) => convertTask(at(task), "test-module", "grade-1");

function refusal(task: SourceTask): string {
  try {
    convert(task);
  } catch (error) {
    assert.ok(error instanceof SourceError);
    return error.problems.join("\n");
  }
  assert.fail("the task was not refused");
}

const numbers = (...values: number[]) => values.map((number) => ({ number }));

const scene = (tilt: string) => ({
  scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
});

test("five numbers are a number written anywhere, its trap values the four wrong ones with their traps", () => {
  const task = sourceTask({
    id: "duck-chicks",
    statement: "How many chicks weigh as much as the duck?",
    scene: {
      kind: "balance",
      scales: [{ left: ["animal.duck"], right: ["animal.chick", "animal.chick"], tilt: "level" }],
    },
    question: { ask: "how-many", of: "animal.chick", balance: ["animal.duck"] },
    options: numbers(1, 2, 3, 4, 5),
    key: 1,
    units: ["chick", "chicks"],
    traps: [
      { trap: "answered-other-question", text: "That is how many ducks there are." },
      null,
      {
        trap: "counted-the-picture-not-the-question",
        text: "Count only the chicks, not the duck.",
      },
      { trap: "off-by-one", text: "You counted too many." },
      { trap: "off-by-one", text: "You counted far too many." },
    ],
    techniques: [],
    leak_phrases: [],
    facts: ["The balance is level."],
  });
  const { yaml, pictures } = convert(task);
  const { width, height } = render(task.scene, noto);
  assert.equal(
    yaml,
    `# Written by tools/tasks/convert.ts from sources/test-module/topics/balance.tasks.json:
# edit the source and build again, never this file.
id: duck-chicks
statement:
  - text: How many chicks weigh as much as the duck?
  - picture: pictures/duck-chicks.png
    alt: "A balance: on the left pan 1 duck, on the right pan 2 chicks; the pans are level."
    width: ${Math.round(width)}
    height: ${Math.round(height)}
givens:
  - The balance is level.
unknown: Which fruit is heavier.
canvas:
  kind: handwriting_sheet
items:
  - answer_slots:
      - binding: anywhere
        check:
          kind: number
          key: "2"
          units:
            - chick
            - chicks
          trap_values:
            - value: "1"
              trap: answered-other-question
              text: That is how many ducks there are.
            - value: "3"
              trap: counted-the-picture-not-the-question
              text: Count only the chicks, not the duck.
            - value: "4"
              trap: off-by-one
              text: You counted too many.
            - value: "5"
              trap: off-by-one
              text: You counted far too many.
    simpler_case: A balance tips to the left. Which pan holds the heavier thing?
leading_question: Which pan is lower?
solution:
  - text: The pear is on the lower pan, so it is heavier.
skills:
  primary:
    - balance
band: grade-1
difficulty: 1
`,
  );
  assert.deepEqual(
    pictures.map((p) => p.path),
    ["pictures/duck-chicks.png"],
  );
});

test("a decimal is a number too, and a number the check cannot write is refused", () => {
  const decimal = convert(sourceTask({ options: numbers(2.5, 1, 2, 3, 4) })).yaml;
  assert.match(decimal, /key: "2\.5"/);
  assert.match(
    refusal(sourceTask({ options: numbers(1e21, 1, 2, 3, 4) })),
    /options\[0\]: 1e\+21 is no number/,
  );
});

test("a number below zero is shown with its sign and checked with a hyphen", () => {
  const five = convert(sourceTask({ options: numbers(-4, -1.5, 0, 3, 4) })).yaml;
  assert.match(five, /kind: number\n {10}key: "-4"/);
  assert.match(five, /value: "-1\.5"/);
  assert.deepEqual(optionTexts(numbers(-4, 1.5, 7), "", []), ["−4", "1.5", "7"]);
  const mixed = sourceTask();
  mixed.options[1] = { number: -4 };
  assert.match(convert(mixed).yaml, /- value: "−4"\n/);
});

test("any other options are a choice by tapping, each option in its words", () => {
  const task = sourceTask({
    options: [
      { thing: "fruit.pear" },
      { text: "They weigh the same" },
      { undecided: true },
      { truth: false },
      { letter: "B" },
    ],
  });
  const { yaml } = convert(task);
  assert.match(
    yaml,
    /binding: choice\n {8}options:\n {10}- Pear\n {10}- They weigh the same\n {10}- It cannot be told\n {10}- "No"\n {10}- B\n {8}check:\n {10}kind: choice\n {10}key: Pear\n {10}trap_values:\n {12}- value: They weigh the same\n {14}trap: higher-is-heavier\n/,
  );
  assert.deepEqual(
    optionTexts([{ truth: true }, { thing: { ball: "blue", label: "A" } }, { number: 7 }], "", []),
    ["Yes", "Blue ball A", "7"],
  );
  assert.equal(UNDECIDED, "It cannot be told");
});

test("scene options are one picture of choices, and the options are their letters", () => {
  const task = sourceTask({
    id: "which-balance",
    options: [scene("left"), scene("right"), { undecided: true }, scene("level"), { number: 3 }],
  });
  const { yaml, pictures } = convert(task);
  assert.deepEqual(
    pictures.map((p) => p.path),
    ["pictures/which-balance.png", "pictures/which-balance-options.png"],
  );
  assert.match(
    yaml,
    /options:\n {10}- A\n {10}- B\n {10}- It cannot be told\n {10}- C\n {10}- "3"\n/,
  );
  assert.match(
    yaml,
    /- picture: pictures\/which-balance-options\.png\n {4}alt: "\(A\) A balance: /,
  );
  assert.match(
    refusal(sourceTask({ options: [scene("left"), ...numbers(1, 2, 3, 4)] })),
    /options: a picture of choices draws two scenes or more/,
  );
});

test("the picture of choices draws the scenes the solver reads, in the order of their letters", () => {
  const task = sourceTask({
    id: "which-balance",
    options: [scene("level"), { undecided: true }, scene("right"), scene("left"), { number: 3 }],
  });
  const { yaml, pictures } = convert(task);
  const given = proofTask(task, "balance");
  const drawn = pictures.find((p) => p.path === "pictures/which-balance-options.png")!;
  assert.equal(drawn.svg, render({ kind: "choices", options: given.choices }, noto).svg);
  assert.deepEqual(
    given.choices,
    [scene("level"), scene("right"), scene("left")].map((o) => o.scene),
  );
  assert.deepEqual(given.options, [
    { letter: "A" },
    { undecided: true },
    { letter: "B" },
    { letter: "C" },
    { number: 3 },
  ]);
  assert.match(
    yaml,
    /options:\n {10}- A\n {10}- It cannot be told\n {10}- B\n {10}- C\n {10}- "3"\n/,
  );
});

test("a task whose statement shows no picture draws its scene in the solution", () => {
  const { yaml, pictures } = convert(sourceTask({ id: "told", show_picture: false }));
  assert.doesNotMatch(yaml.split("\nsolution:")[0]!, /picture:/);
  assert.match(yaml, /solution:\n {2}- text: .*\n {2}- picture: pictures\/told-solution\.png\n/);
  assert.deepEqual(
    pictures.map((p) => p.path),
    ["pictures/told-solution.png"],
  );
  const none = sourceTask({ id: "no-scene", show_picture: false });
  delete none.scene;
  assert.deepEqual(convert(none).pictures, []);
  assert.doesNotMatch(convert(none).yaml, /picture:/);
});

test("a solution scene is the solution's picture, beside the statement's", () => {
  const solution = {
    kind: "balance",
    scales: [{ left: ["fruit.pear"], right: ["fruit.pear"], tilt: "level" }],
  };
  const { pictures } = convert(sourceTask({ id: "both", solution_scene: solution }));
  assert.deepEqual(
    pictures.map((p) => p.path),
    ["pictures/both.png", "pictures/both-solution.png"],
  );
  assert.equal(pictures[1]!.svg, render(solution, noto).svg);
});

test("a task is refused for options alike, units of words and a scene picture-kit refuses", () => {
  const alike = sourceTask();
  alike.options[2] = { text: "pear" };
  assert.match(refusal(alike), /options\[2\]: reads as options\[0\], "Pear"/);
  assert.match(
    refusal(sourceTask({ units: ["fruit"] })),
    /units: only five numbers are written with units/,
  );
  assert.match(
    refusal(sourceTask({ scene: { kind: "balance", scales: [] } })),
    /topics\/balance\.tasks\.json: pear-apple: scene: /,
  );
});

test("the band is the one band the manifest names", (t) => {
  const folder = temporary(t);
  assert.throws(() => bandOf(folder), /no manifest/);
  manifestOf(folder);
  assert.equal(bandOf(folder), "grade-1");
  writeFileSync(
    join(folder, "manifest.yaml"),
    "bands:\n  - id: one\n    title: One\n  - id: two\n    title: Two\n",
  );
  assert.throws(() => bandOf(folder), /names 2 bands/);
  writeFileSync(join(folder, "manifest.yaml"), "id: novatrail/x\n");
  assert.throws(() => bandOf(folder), /names 0 bands/);
});

test("a source of a narrow sheet has its pictures drawn for one, and its tasks say their size", () => {
  const scales = ["1", "2", "3", "4"].map((label) => ({
    left: ["fruit.pear"],
    right: ["fruit.apple"],
    tilt: "left",
    label,
  }));
  const task = sourceTask({ scene: { kind: "balance", scales } });
  const wide = convert(task);
  const narrow = convertTask({ ...at(task), sheet: "narrow" }, "test-module", "grade-1");
  assert.equal(wide.pictures[0]!.svg, render(task.scene, noto).svg);
  assert.equal(narrow.pictures[0]!.svg, render(task.scene, noto, { sheet: "narrow" }).svg);
  assert.ok(narrow.pictures[0]!.width < wide.pictures[0]!.width);
  assert.match(narrow.yaml, new RegExp(`width: ${narrow.pictures[0]!.width / ZOOM}\\b`));
});

test("two builds of the source give the same bytes", (t) => {
  const source = balanceSource(t);
  const first = build(source, "grade-1", true);
  const second = build(source, "grade-1", true);
  assert.deepEqual([...second.files.keys()], [...first.files.keys()]);
  for (const [path, bytes] of first.files) assert.ok(bytes.equals(second.files.get(path)!), path);
  assert.equal(second.lock, first.lock);
  assert.equal(first.files.size, 22, "10 tasks, their 10 pictures and 2 of their solutions");
});

test("the lock holds the sums of each picture's SVG and PNG, and of nothing else", (t) => {
  const { files, lock } = build(balanceSource(t), "grade-1", true);
  const sums = JSON.parse(lock) as Record<string, { svg_sha256: string; png_sha256: string }>;
  const pngs = [...files.keys()].filter((path) => path.startsWith("media/"));
  assert.deepEqual(
    Object.keys(sums),
    pngs.map((path) => path.slice("media/".length)),
  );
  for (const path of pngs)
    assert.equal(sums[path.slice("media/".length)]!.png_sha256, sha256(files.get(path)!));
  const tasks = BALANCE.all;
  for (const task of tasks)
    assert.equal(
      sums[`pictures/${task.id}.png`]!.svg_sha256,
      sha256(render(task.scene, noto).svg),
      task.id,
    );
});

test("a build is refused, with every problem, for a task refused or two tasks of one picture", (t) => {
  const { source } = made(t, {
    balance: [
      sourceTask({
        id: "a",
        options: [scene("left"), scene("right"), ...numbers(1, 2, 3)],
      }),
      sourceTask({ id: "a-options" }),
    ],
    coins: [sourceTask({ id: "b", topic: "coins", units: ["coin"] })],
  });
  assert.throws(
    () => build(source, "grade-1"),
    (error: unknown) =>
      error instanceof SourceError &&
      error.problems.some((p) =>
        /a-options: media\/pictures\/a-options\.png is another task's picture too/.test(p),
      ) &&
      error.problems.some((p) => /topics\/coins\.tasks\.json: b: units/.test(p)),
  );
});

test("a build writes the module's tasks and pictures and the source's lock, and a check finds every difference", async (t) => {
  const { source, module } = made(t, {
    balance: [sourceTask(), sourceTask({ id: "told", show_picture: false })],
  });
  mkdirSync(join(module, "tasks"));
  writeFileSync(join(module, "tasks", "hello-world.yaml"), "id: hello-world\n");
  mkdirSync(join(module, "media", "lessons"), { recursive: true });
  writeFileSync(join(module, "media", "lessons", "kept.png"), "lesson");
  assert.deepEqual((await main([source, module, "--check"])).status, 1);
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.deepEqual(readdirSync(join(module, "tasks")), [
    "hello-world.yaml",
    "pear-apple.yaml",
    "told.yaml",
  ]);
  assert.deepEqual(readdirSync(join(module, "media", "pictures")), [
    "pear-apple.png",
    "told-solution.png",
  ]);
  assert.ok(
    existsSync(join(module, "media", "lessons", "kept.png")),
    "a picture the converter does not own stays",
  );
  assert.ok(existsSync(join(source, LOCK)));
  assert.deepEqual(await main([source, module, "--check"]), { problems: [], status: 0 });

  writeFileSync(join(module, "tasks", "pear-apple.yaml"), `${MARK}changed`);
  writeFileSync(join(module, "tasks", "stray.yaml"), `${MARK}from a task of the source no more`);
  rmSync(join(module, "media", "pictures", "told-solution.png"));
  writeFileSync(join(module, "media", "pictures", "stray.png"), "stray");
  writeFileSync(join(source, LOCK), "{}\n");
  assert.deepEqual(compare(build(source, "grade-1"), source, module), [
    "media/pictures/told-solution.png: missing; build the tasks again",
    "tasks/pear-apple.yaml: not what the source gives; build the tasks again",
    "media/pictures/stray.png: no task of the source writes it",
    "tasks/stray.yaml: no task of the source writes it",
    `${LOCK}: not the sums of the pictures the source gives; build the tasks again`,
  ]);
  rmSync(join(source, LOCK));
  rmSync(join(module, "tasks"), { recursive: true });
  const problems = compare(build(source, "grade-1"), source, module);
  assert.ok(problems.includes("tasks/pear-apple.yaml: missing; build the tasks again"));
  assert.ok(
    problems.includes(
      `${LOCK}: not the sums of the pictures the source gives; build the tasks again`,
    ),
  );
});

test("a task written by hand stays in tasks/, and one of a source task's ID is refused", async (t) => {
  const { source, module } = made(t, { balance: [sourceTask()] });
  mkdirSync(join(module, "tasks"));
  writeFileSync(join(module, "tasks", "on-a-widget.yaml"), "id: on-a-widget\n");
  mkdirSync(join(module, "tasks", "drafts"));
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.ok(existsSync(join(module, "tasks", "drafts")), "a folder is not the converter's");
  writeFileSync(join(module, "tasks", "drafts", "copy.yaml"), `${MARK}a copy`);
  mkdirSync(join(module, "translations", "ru"), { recursive: true });
  writeFileSync(join(module, "translations", "ru", "memo.yaml"), "steps: []\n");
  writeFileSync(join(module, "translations", "ru", "old.yaml"), `${MARK}from a build`);
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.ok(
    existsSync(join(module, "tasks", "drafts", "copy.yaml")),
    "a folder of tasks/ is not looked into",
  );
  assert.ok(
    existsSync(join(module, "translations", "ru", "memo.yaml")),
    "a translation by hand stays",
  );
  assert.ok(
    !existsSync(join(module, "translations", "ru", "old.yaml")),
    "a translation of a build goes",
  );
  rmSync(join(module, "translations"), { recursive: true });
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.equal(
    readFileSync(join(module, "tasks", "on-a-widget.yaml"), "utf8"),
    "id: on-a-widget\n",
  );
  assert.deepEqual(await main([source, module, "--check"]), { problems: [], status: 0 });
  assert.ok(readFileSync(join(module, "tasks", "pear-apple.yaml"), "utf8").startsWith(MARK));

  writeFileSync(join(module, "tasks", "pear-apple.yaml"), "id: pear-apple\n");
  const taken = ["tasks/pear-apple.yaml: written by hand, and the source gives a task of its ID"];
  assert.deepEqual(await main([source, module, "--check"]), { problems: taken, status: 1 });
  assert.deepEqual(await main([source, module]), { problems: taken, status: 1 });
  assert.equal(readFileSync(join(module, "tasks", "pear-apple.yaml"), "utf8"), "id: pear-apple\n");
});

test("a run is refused with its usage, and a source refused with its problems", async (t) => {
  assert.equal((await main([])).status, 2);
  assert.equal((await main(["a", "b", "c"])).status, 2);
  const { source, module } = made(t, { balance: [sourceTask({ key: 7 })] });
  const run = await main([source, module]);
  assert.equal(run.status, 1);
  assert.match(run.problems.join("\n"), /key: must be <= 4/);
});

test("run as a script, it says each problem and exits with the status", (t) => {
  const { source, module } = made(t, { balance: [sourceTask()] });
  const script = join(import.meta.dirname, "convert.ts");
  const run = (...args: string[]) =>
    spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
  assert.equal(run(source, module).status, 0);
  assert.equal(run(source, module, "--check").status, 0);
  writeFileSync(join(module, "tasks", "pear-apple.yaml"), `${MARK}changed`);
  const failed = run(source, module, "--check");
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /tasks\/pear-apple\.yaml: not what the source gives/);
});

// The format's own gate on what the converter writes: module-kit's CLI, which the stage
// toolchain-core holds, checks a module made of grade 1's manifest, a skill graph with the topic
// balance, and catalogs of the traps and techniques the tasks name. The module of grade 1 gets its
// own graph and catalogs by hand, and modules-check checks it then.
const moduleKit = process.env.PATH?.split(delimiter).some((dir) =>
  existsSync(join(dir, "module-kit")),
);

test("module-kit finds the tasks of the topic balance valid in the module format", {
  skip: moduleKit ? false : "module-kit is not on the PATH",
}, (t) => {
  const module = join(temporary(t), "olympiad-tasks-1");
  manifestOf(module);
  cpSync(join(ROOT, "LICENSE"), join(module, "LICENSE"));
  const output = build(balanceSource(t), bandOf(module), true);
  write(output, temporary(t), module);
  const tasks = BALANCE.all;
  const traps = [
    ...new Set(tasks.flatMap((task) => task.traps.flatMap((trap) => (trap ? [trap.trap] : [])))),
  ];
  const techniques = [...new Set(tasks.flatMap((task) => task.techniques))];
  writeFileSync(
    join(module, "skill-graph.yaml"),
    "skills:\n  balance:\n    title: Which is heavier\n    assessability: verdict\n",
  );
  writeFileSync(
    join(module, "traps.yaml"),
    `traps:\n${traps.map((id) => `  ${id}:\n    description: A mistake of the test.\n    trap_advice: Look again.\n`).join("")}`,
  );
  writeFileSync(
    join(module, "techniques.yaml"),
    `techniques:\n${techniques.map((id) => `  ${id}:\n    title: A technique of the test\n${PICTURE}`).join("")}`,
  );
  cpSync(join(ROOT, TECHNIQUE_PNG), join(module, "media", "techniques", "mark-off.png"));
  const run = spawnSync("module-kit", ["check", module], { encoding: "utf8" });
  assert.equal(run.status, 0, `${run.stdout}${run.stderr}`);
  assert.match(run.stdout, /breaks no rule of the format/);
});

test("only a task the author found good on its present text enters the module", async (t) => {
  const good = sourceTask({ id: "good" });
  const edited = sourceTask({ id: "edited" });
  const fix = sourceTask({ id: "fix" });
  const waiting = sourceTask({ id: "waiting" });
  const { source, module } = made(t, { balance: [good, edited, fix, waiting] }, undefined, false);
  reviewed(source, [good, edited]);
  const verdicts = JSON.parse(readFileSync(join(source, "review", "balance.json"), "utf8"));
  verdicts.push({ ...verdicts[0], id: "fix", verdict: "fix", note: "Fewer words." });
  writeFileSync(join(source, "review", "balance.json"), JSON.stringify(verdicts));
  const tasks = JSON.parse(readFileSync(join(source, "topics", "balance.tasks.json"), "utf8"));
  tasks[1].statement = "Which fruit is the heavier one?";
  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify(tasks));
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.deepEqual(readdirSync(join(module, "tasks")), ["good.yaml"]);
  assert.deepEqual(await main([source, module, "--check"]), { problems: [], status: 0 });
  reviewed(source, [{ ...good, statement: "Which fruit is the heavier one?" }]);
  assert.deepEqual((await main([source, module, "--check"])).problems, [
    "media/pictures/good.png: no task of the source writes it",
    "tasks/good.yaml: no task of the source writes it",
    `${LOCK}: not the sums of the pictures the source gives; build the tasks again`,
  ]);
});

test("a task the author dropped leaves the source at a build, and its ID is retired", async (t) => {
  const kept = sourceTask({ id: "kept" });
  const dropped = sourceTask({ id: "dropped" });
  const { source, module } = made(t, { balance: [kept, dropped] }, ["hello-world"], false);
  reviewed(source, [kept]);
  const verdicts = JSON.parse(readFileSync(join(source, "review", "balance.json"), "utf8"));
  writeFileSync(
    join(source, "review", "balance.json"),
    JSON.stringify([
      ...verdicts,
      { ...verdicts[0], id: "dropped", digest: digestOf(dropped), verdict: "drop" },
    ]),
  );
  assert.ok(
    (await main([source, module, "--check"])).problems.includes(
      "topics/balance.tasks.json: dropped: the author dropped it; build the tasks again to retire it",
    ),
  );
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  const left = JSON.parse(readFileSync(join(source, "topics", "balance.tasks.json"), "utf8"));
  assert.deepEqual(
    left.map((task: SourceTask) => task.id),
    ["kept"],
  );
  assert.equal(
    readFileSync(join(source, "topics", "balance.tasks.json"), "utf8"),
    `${JSON.stringify(left, null, 2)}\n`,
  );
  assert.equal(readFileSync(join(source, "retired.json"), "utf8"), '["hello-world","dropped"]\n');
  assert.deepEqual(await main([source, module, "--check"]), { problems: [], status: 0 });
});

test("a source with no retired.json gets one when a task is dropped", async (t) => {
  const dropped = sourceTask({ id: "dropped" });
  const { source, module } = made(t, { balance: [dropped] }, undefined, false);
  reviewed(source, [dropped], "drop");
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.equal(readFileSync(join(source, "retired.json"), "utf8"), '["dropped"]\n');
  assert.equal(readFileSync(join(source, "topics", "balance.tasks.json"), "utf8"), "[]\n");
});

test("--all writes every task into a folder of its own, and the problems of those it cannot convert", async (t) => {
  const { source, module } = made(
    t,
    {
      balance: [
        sourceTask({ id: "one" }),
        sourceTask({ id: "two", options: [scene("left"), ...numbers(1, 2, 3, 4)] }),
      ],
    },
    undefined,
    false,
  );
  const folder = join(temporary(t), "all");
  const run = await main([source, module, "--all", folder]);
  assert.equal(run.status, 1);
  assert.match(
    run.problems.join("\n"),
    /two: options: a picture of choices draws two scenes or more/,
  );
  assert.deepEqual(readdirSync(join(folder, "tasks")), ["one.yaml"]);
  assert.ok(!existsSync(join(module, "tasks")), "the module is not written");
  assert.ok(!existsSync(join(source, LOCK)), "nor the lock");
  const { source: fine, module: other } = made(t, { balance: [sourceTask()] }, undefined, false);
  assert.deepEqual(await main([fine, other, "--all", folder]), { problems: [], status: 0 });
  assert.deepEqual(readdirSync(join(folder, "tasks")), ["pear-apple.yaml"]);
  assert.equal((await main([fine, other, "--all"])).status, 2);
  assert.equal((await main([fine, other, "--all", folder, "--check"])).status, 2);
});

test("pieces that fill a hole of square tiles are drawn with the tiles' squares, other options as they are", () => {
  const tasks = JSON.parse(
    readFileSync("sources/olympiad-tasks-1/topics/pieces.reference.json", "utf8"),
  ) as SourceTask[];
  const wall = tasks.find((t) => t.id === "pieces-wall-zigzag-hole")!;
  const pieces = wall.options.flatMap((o) => ("scene" in o ? [o.scene] : []));
  const drawn = choicesScene(pieces, wall.scene) as { unit?: number };
  assert.equal(drawn.unit, unitOf(wall.scene));
  assert.ok(drawn.unit! > 0);
  assert.deepEqual(choicesScene([scene("level").scene, scene("left").scene], wall.scene), {
    kind: "choices",
    options: [scene("level").scene, scene("left").scene],
  });
  assert.equal("unit" in choicesScene(pieces, { kind: "balance", scales: [] }), false);
});
