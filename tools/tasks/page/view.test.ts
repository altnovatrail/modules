import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { digestOf, REVIEW } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { topicOfFile } from "../source.ts";
import {
  BALANCE_IDEA,
  gatedSource,
  heldToHelp,
  MADE,
  passedAI,
  reasonedTask,
  sourceTask,
} from "../testing.ts";
import { type Drawings, fingerprint, MEDIA, readView } from "./view.ts";

const scene = (tilt: string) => ({
  scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
});

/** A task whose options are scenes: which picture shows the pear heavier. */
export function choicesTask(): SourceTask {
  return sourceTask({
    id: "pear-pictures",
    statement: "Which picture shows the pear heavier?",
    show_picture: false,
    scene: {
      kind: "choices",
      options: [scene("left").scene, scene("right").scene, scene("level").scene],
    },
    question: { ask: "heaviest" },
    options: [scene("left"), scene("right"), scene("level"), { undecided: true }, { number: 3 }],
    solution_scene: scene("left").scene,
  });
}

test("a task is shown as the learner sees it, with what the author judges it by", (t) => {
  const task = sourceTask();
  const { source, module } = gatedSource(t, { balance: [task] }, { approved: false });
  const view = readView(source, module);
  assert.deepEqual(view.problems, []);
  assert.equal(view.module, "test-module");
  assert.deepEqual(view.rows, [
    {
      id: "pear-apple",
      topic: "balance",
      reference: false,
      olderIdea: true,
      status: "none",
      difficulty: 1,
      findings: view.tasks.get("pear-apple")!.findings.length,
      picture: true,
      statement: "Which fruit is heavier?",
    },
  ]);
  const shown = view.tasks.get("pear-apple")!;
  assert.equal(shown.digest, digestOf(task));
  assert.equal(shown.valid, true);
  assert.equal(shown.raw, null);
  assert.deepEqual(
    shown.options.map((o) => [o.text, o.key, o.trap, o.says]),
    [
      ["Pear", true, null, null],
      ["Apple", false, "higher-is-heavier", "The lower pan holds the heavier fruit."],
      ["They weigh the same", false, "level-as-tipped", "The balance is not level."],
      ["It cannot be told", false, "ignored-condition", "The balance tips, so it tells."],
      ["Banana", false, "ignored-condition", "There is no banana on the balance."],
    ],
  );
  assert.equal(shown.pictures.length, 1);
  const [picture] = shown.pictures;
  const png = view.pictures.get(`${MEDIA}pictures/pear-apple.png`)!;
  const bytes = createHash("sha256").update(png).digest("hex");
  assert.equal(picture!.url, `${MEDIA}pictures/pear-apple.png?png=${bytes.slice(0, 12)}`);
  assert.match(picture!.alt, /pear/);
  assert.ok(picture!.width > 0 && picture!.height > 0);
  assert.ok(png.subarray(1, 4).equals(Buffer.from("PNG")));
  assert.deepEqual(shown.solutionPictures, []);
  assert.deepEqual(shown.solver, {
    name: "balance",
    proved: true,
    answer: "Pear",
    why: null,
    reads: ["scales[0]"],
  });
  assert.equal(shown.leading_question, "Which pan is lower?");
  assert.deepEqual(shown.techniques, ["point"]);
  assert.ok(
    shown.findings.every((f) => f.gate !== "G14"),
    "the author's verdict is the status, not a finding",
  );
  assert.equal(view.topics[0]!.topic, "balance");
  assert.ok(view.notes.length > 0);
});

test("scene options are drawn as one picture of the statement, and the solution's scene as its own", (t) => {
  const { source, module } = gatedSource(t, { balance: [choicesTask()] });
  const shown = readView(source, module).tasks.get("pear-pictures")!;
  assert.deepEqual(
    shown.options.map((o) => o.text),
    ["A", "B", "C", "It cannot be told", "3"],
  );
  assert.deepEqual(
    shown.pictures.map((p) => p.url.split("?")[0]),
    [`${MEDIA}pictures/pear-pictures-options.png`],
  );
  assert.deepEqual(
    shown.solutionPictures.map((p) => p.url.split("?")[0]),
    [`${MEDIA}pictures/pear-pictures-solution.png`],
  );
  assert.equal(shown.status, "good");
  assert.equal(shown.verdict?.verdict, "good");
});

test("a task the schema refuses is shown raw, one the converter refuses with why, an unproved one with why", (t) => {
  const broken = { ...sourceTask({ id: "broken" }), statement: undefined };
  const alike = sourceTask({ id: "alike" });
  alike.options = [...alike.options];
  alike.options[2] = { text: "pear" };
  const unproved = sourceTask({ id: "unproved", question: { ask: "lightest", of: "pear" } });
  const unasked = sourceTask({ id: "unasked", question: { ask: "tallest" } });
  const { source, module } = gatedSource(
    t,
    { balance: [broken as unknown as SourceTask, alike, unproved, unasked] },
    { approved: false },
  );
  const view = readView(source, module);
  const raw = view.tasks.get("broken")!;
  assert.equal(raw.valid, false);
  assert.equal(raw.statement, "");
  assert.deepEqual(raw.options, []);
  assert.equal((raw.raw as { id: string }).id, "broken");
  assert.ok(raw.findings.some((f) => f.gate === "G0"));
  const refused = view.tasks.get("alike")!;
  assert.match(refused.problems.join("\n"), /options\[2\]: reads as options\[0\], "Pear"/);
  assert.deepEqual(refused.pictures, []);
  assert.equal(view.rows.find((r) => r.id === "alike")!.picture, false);
  assert.equal(view.tasks.get("unproved")!.solver.name, "balance");
  assert.equal(view.tasks.get("unproved")!.solver.proved, false);
  assert.ok(view.tasks.get("unproved")!.solver.why);
  assert.deepEqual(view.tasks.get("unasked")!.solver.name, null);
  assert.match(view.tasks.get("unasked")!.solver.why!, /answers tallest/);
});

test("a task twice is shown once, and the pictures of a text already drawn are not drawn again", (t) => {
  const task = sourceTask();
  const { source, module } = gatedSource(t, { balance: [task, task] }, { approved: false });
  const drawings: Drawings = new Map();
  const view = readView(source, module, {}, drawings);
  assert.deepEqual(
    view.rows.map((r) => r.id),
    ["pear-apple"],
  );
  assert.equal(drawings.size, 1);
  const kept = drawings.get(`wide ${digestOf(task)}`);
  readView(source, module, {}, drawings);
  assert.equal(drawings.get(`wide ${digestOf(task)}`), kept);
  // The same text on another sheet is another drawing.
  writeFileSync(join(source, "pictures.json"), '{ "sheet": "narrow" }');
  readView(source, module, {}, drawings);
  assert.equal(drawings.size, 2);
});

test("a source whose verdicts cannot be read is no view, only its problems", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  writeFileSync(join(source, REVIEW, "balance.json"), "{");
  const view = readView(source, module);
  assert.equal(view.rows.length, 0);
  assert.match(view.problems.join("\n"), /review\/balance\.json: /);
});

test("the fingerprint changes with a file of the source or of the module, not with a file being written", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  const first = fingerprint(source, module);
  assert.equal(fingerprint(source, module), first);
  writeFileSync(join(source, REVIEW, "balance.json.tmp"), "[]");
  assert.equal(fingerprint(source, module), first);
  const file = join(source, "topics", "balance.tasks.json");
  writeFileSync(file, readFileSync(file, "utf8").replace("heavier", "lighter"));
  const edited = fingerprint(source, module);
  assert.notEqual(edited, first);
  writeFileSync(join(module, "traps.yaml"), "traps: {}\n");
  assert.notEqual(fingerprint(source, module), edited);
});

test("a file of tasks names its topic", () => {
  assert.equal(topicOfFile("topics/balance.tasks.json"), "balance");
  assert.equal(topicOfFile("topics/balance.reference.json"), "balance");
  assert.equal(topicOfFile("balance.reference.json"), "balance");
});

test("a topic's reference tasks come first, marked, and a task of an older idea is marked so", (t) => {
  const present = createHash("sha256").update(BALANCE_IDEA).digest("hex");
  const { source, module } = gatedSource(
    t,
    {
      balance: [sourceTask({ id: "pool-one", made: { ...MADE, idea: present } })],
      "balance.reference": [sourceTask({ made: { ...MADE, idea: present } })],
      coins: [sourceTask({ id: "coins-one", topic: "coins" })],
    },
    { approved: false },
  );
  const view = readView(source, module);
  assert.deepEqual(view.problems, []);
  assert.deepEqual(
    view.rows.map((r) => [r.id, r.reference, r.olderIdea]),
    [
      ["pear-apple", true, false],
      ["pool-one", false, false],
      ["coins-one", false, false],
    ],
    "coins has no idea, so no task of it is of an older one",
  );
  assert.equal(view.tasks.get("pear-apple")!.reference, true);
  assert.equal(view.topics.find((r) => r.topic === "balance")!.references, 1);
  writeFileSync(join(source, "topics", "balance.md"), `${BALANCE_IDEA}\nMended.\n`);
  const mended = readView(source, module);
  assert.deepEqual(
    mended.rows.map((r) => r.olderIdea),
    [true, true, false],
  );
  assert.deepEqual(
    mended.tasks.get("pool-one")!.findings,
    view.tasks.get("pool-one")!.findings,
    "no gate finds more in a task of an older idea",
  );
});

test("the gates AI runs are shown with their results on the present text, and a voided one as such", (t) => {
  const passed = passedAI(sourceTask({ id: "passed" }));
  const edited = { ...passedAI(sourceTask({ id: "edited" })), difficulty: 2 };
  const { source, module } = gatedSource(t, {
    balance: [passed, edited, sourceTask({ id: "none" })],
  });
  const view = readView(source, module);
  assert.deepEqual(view.tasks.get("passed")!.ai, [
    { gate: "G10", name: "blind", result: passed.gates!.blind!, voided: null },
    { gate: "G11", name: "originality", result: passed.gates!.originality!, voided: null },
  ]);
  assert.deepEqual(
    view.tasks.get("edited")!.ai.map((a) => [a.gate, a.result, a.voided?.date]),
    [
      ["G10", null, "2026-11-30"],
      ["G11", null, "2026-11-30"],
    ],
  );
  assert.deepEqual(
    view.tasks.get("none")!.ai.map((a) => [a.result, a.voided]),
    [
      [null, null],
      [null, null],
    ],
  );
});

test("a task is shown with its type and with what each of its options leans on", (t) => {
  const task = reasonedTask({ type: "lower-pan" });
  const { source, module } = gatedSource(t, { balance: [task, sourceTask()] });
  const { tasks } = readView(source, module);
  const shown = tasks.get("apple-over-pear")!;
  assert.equal(shown.type, "lower-pan");
  assert.deepEqual(
    shown.options.map((option) => option.reason),
    task.reasons,
  );
  const plain = tasks.get("pear-apple")!;
  assert.equal(plain.type, null);
  assert.ok(plain.options.every((option) => option.reason === null));
});

test("G17 is shown where gates.json holds the module to it", (t) => {
  const { source, module } = gatedSource(t, { balance: [passedAI(sourceTask())] });
  heldToHelp(source);
  assert.deepEqual(
    readView(source, module)
      .tasks.get("pear-apple")!
      .ai.map((a) => [a.gate, a.result?.passed ?? null]),
    [
      ["G10", true],
      ["G11", true],
      ["G17", null],
    ],
  );
});

test("the fingerprint passes over a file of the module that is not there or is a folder", (t) => {
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  rmSync(join(module, "traps.yaml"), { force: true });
  const without = fingerprint(source, module);
  mkdirSync(join(module, "traps.yaml"));
  assert.equal(fingerprint(source, module), without);
  rmSync(join(module, "traps.yaml"), { recursive: true });
  writeFileSync(join(module, "traps.yaml"), "traps: {}\n");
  assert.notEqual(fingerprint(source, module), without);
});
