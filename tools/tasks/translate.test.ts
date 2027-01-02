import assert from "node:assert/strict";
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";
import { main as convert } from "./convert.ts";
import { moduleKitOnPath } from "./gates/format.ts";
import {
  BALANCE,
  DICTIONARY,
  made,
  PICTURE,
  pearApple,
  ROOT,
  sourceTask,
  TECHNIQUE_PNG,
  temporary,
} from "./testing.ts";
import {
  editable,
  main,
  moduleKitLines,
  sourceTexts,
  stagedLanguages,
  startedTopics,
  textFiles,
  topicTerms,
  wordingFindings,
} from "./translate.ts";
import { emptyDictionary, TranslationError, type Walks } from "./translation.ts";

const bin = moduleKitOnPath();
const needsModuleKit = { skip: bin ? false : "module-kit is not on the PATH" };

/**
 * A source of balance with one task, translated into Russian, and its module built from it with
 * what the format asks beside its tasks, so that module-kit finds the base valid.
 */
async function translated(t: { after: (fn: () => void) => void }, named = false) {
  const folders = made(t, { balance: [sourceTask()] });
  const { source, module } = folders;
  cpSync(join(ROOT, "LICENSE"), join(module, "LICENSE"));
  writeFileSync(
    join(module, "skill-graph.yaml"),
    "skills:\n  balance:\n    title: Which is heavier\n    assessability: verdict\n",
  );
  const task = sourceTask();
  const traps = task.traps.flatMap((trap) => (trap ? [trap.trap] : []));
  writeFileSync(
    join(module, "traps.yaml"),
    `traps:\n${[...new Set(traps)].map((id) => `  ${id}:\n    description: A mistake of the test.\n    trap_advice: Look again.\n`).join("")}`,
  );
  writeFileSync(
    join(module, "techniques.yaml"),
    `techniques:\n${task.techniques.map((id) => `  ${id}:\n    title: A technique of the test\n${PICTURE}`).join("")}`,
  );
  mkdirSync(join(module, "media", "techniques"), { recursive: true });
  cpSync(join(ROOT, TECHNIQUE_PNG), join(module, "media", "techniques", "mark-off.png"));
  mkdirSync(join(source, "translations"), { recursive: true });
  writeFileSync(join(source, "translations", "ru.yaml"), JSON.stringify(DICTIONARY));
  writeFileSync(
    join(source, "topics", "balance.ru.json"),
    JSON.stringify({ terms: [], tasks: { "pear-apple": pearApple() } }),
  );
  assert.deepEqual(await convert([source, module]), { problems: [], status: 0 });
  if (named) {
    const manifest = join(module, "manifest.yaml");
    writeFileSync(
      manifest,
      readFileSync(manifest, "utf8").replace(
        /^ {2}explanation: en$/m,
        "  explanation: en\n  translations: [ru]",
      ),
    );
  }
  return folders;
}

test("a run is refused with its usage", async () => {
  for (const args of [
    [],
    ["a"],
    ["--bad", "a", "b"],
    ["--all", "--topic", "t", "a", "b"],
    ["--all", "--skeleton", "a", "b"],
  ])
    assert.equal((await main(args)).status, 2, args.join(" "));
  const skeleton = await main(["--skeleton", "a", "ru"]);
  assert.deepEqual(skeleton.err, ["--skeleton writes into a source: name it by --source"]);
});

test("the files of text, module-kit's lines and the texts a translator starts from", (t) => {
  const folder = temporary(t);
  mkdirSync(join(folder, "tasks"));
  mkdirSync(join(folder, "translations", "ru"), { recursive: true });
  for (const path of ["manifest.yaml", "tasks/a.yaml", "translations/ru/memo.yaml", "LICENSE"])
    writeFileSync(join(folder, path), "");
  assert.deepEqual(textFiles(folder), ["manifest.yaml", "tasks/a.yaml"]);
  assert.deepEqual(
    moduleKitLines(
      `/m/x/tasks/a.yaml: task.no-leaks: it leaks\n/m/x: module.translations: missing\nmodule-kit refuses the module\n\n`,
      "/m/x",
    ),
    [
      { path: "tasks/a.yaml", line: "tasks/a.yaml: task.no-leaks: it leaks" },
      { path: "", line: "module.translations: missing" },
    ],
  );
  assert.equal(editable({ a: "b", c: ["d"] }), 'a: "b"\nc:\n  - "d"\n');
  const texts = sourceTexts(sourceTask({ facts: ["A pear."], units: ["pear", "pears"] }));
  assert.deepEqual(texts.options, [null, null, "They weigh the same", null, null]);
  assert.deepEqual(texts.facts, ["A pear."]);
  assert.equal(
    "options" in sourceTexts(BALANCE.all.find((task) => !task.options.some((o) => "text" in o))!),
    false,
  );
});

test("the words of a file are held text by text, and a scene's strings that are no words stay", () => {
  const w: Walks = {
    skeletonOf: () => ({
      title: { mark: "text", value: "Tom counts." },
      lines: { mark: "text", value: ["Tap.", ""] },
      leak_phrases: { mark: "words", value: ["five ducks"] },
      units: { mark: "words", value: ["duck"] },
      scene: { mark: "strings", value: { id: "s", label: "Farm", things: [{ id: "a" }] } },
    }),
    textsOf: () => undefined,
    translatedOf: () => undefined,
    problemsOf: () => [],
  };
  const found = wordingFindings(
    {},
    {
      title: "Пётр считает.",
      lines: ["Tap!", ""],
      leak_phrases: ["5 уток"],
      units: ["утка"],
      scene: { id: "t", label: "Farm", things: [{ id: "b" }] },
    },
    "lesson",
    "f.yaml",
    "en",
    "ru",
    emptyDictionary("ru"),
    [],
    w,
  );
  assert.deepEqual(
    found.map((line) => /^\S+ \S+: [a-z-]+\.[a-z-]+/.exec(line)?.[0]),
    [
      "f.yaml #/title: translation.names",
      "f.yaml #/lines/0: translation.script",
      "f.yaml #/lines/0: translation.form",
      "f.yaml #/leak_phrases: translation.leaks",
      "f.yaml #/scene/id: translation.scene",
      "f.yaml #/scene/things/0/id: translation.scene",
      "f.yaml #/scene/label: translation.script",
    ],
  );
});

test("a source's languages are those with a dictionary, and its topics begun those with texts", (t) => {
  const source = temporary(t);
  assert.deepEqual(stagedLanguages(source), []);
  const { source: made_ } = made(t, {
    balance: [sourceTask()],
    gears: [sourceTask({ id: "g", topic: "gears" })],
  });
  mkdirSync(join(made_, "translations", "ru"), { recursive: true });
  writeFileSync(join(made_, "translations", "ru.yaml"), "");
  writeFileSync(join(made_, "translations", "notes.md"), "");
  writeFileSync(join(made_, "topics", "gears.ru.json"), "{}");
  assert.deepEqual(stagedLanguages(made_), ["ru"]);
  assert.deepEqual(startedTopics(made_, "ru"), ["gears"]);
});

test("a skeleton is the base's texts at their places, written where the source has none", async (t) => {
  const { source, module } = await translated(t);
  rmSync(join(source, "topics", "balance.ru.json"));
  const topic = await main(["--source", source, "--topic", "balance", "--skeleton", module, "ru"]);
  assert.deepEqual(topic, { out: ["topics/balance.ru.json"], err: [], status: 0 });
  const texts = JSON.parse(readFileSync(join(source, "topics", "balance.ru.json"), "utf8"));
  assert.equal(texts.tasks["pear-apple"].statement, "Which fruit is heavier?");
  const shared = await main(["--source", source, "--skeleton", module, "ru"]);
  assert.deepEqual(shared.out, [
    "translations/ru/manifest.yaml",
    "translations/ru/skill-graph.yaml",
    "translations/ru/techniques.yaml",
    "translations/ru/traps.yaml",
  ]);
  const graph = parse(readFileSync(join(source, "translations", "ru", "skill-graph.yaml"), "utf8"));
  assert.deepEqual(graph, { skills: { balance: { title: "Which is heavier" } } });
  assert.deepEqual((await main(["--source", source, "--skeleton", module, "ru"])).out, []);
});

test(
  "the gate passes a topic translated well, and names each fault of one translated badly",
  needsModuleKit,
  async (t) => {
    const { source, module } = await translated(t);
    const run = (...args: string[]) =>
      main(["--source", source, ...args, module, "ru"], { bin: bin! });
    assert.deepEqual(await run("--topic", "balance"), {
      out: [`${module} ru balance: the translation passes`],
      err: [],
      status: 0,
    });
    writeFileSync(
      join(source, "topics", "balance.ru.json"),
      JSON.stringify({
        terms: [],
        tasks: {
          "pear-apple": pearApple({
            statement: "Какой fruit тяжелее",
            leading_question: "Груша тяжелее?",
          }),
        },
      }),
    );
    const bad = await run("--topic", "balance");
    assert.equal(bad.status, 1);
    const rules = bad.err.map((line) => /: ([a-z-]+\.[a-z-]+): /.exec(line)?.[1]);
    assert.ok(rules.includes("translation.script"), bad.err.join("\n"));
    assert.ok(rules.includes("translation.form"), bad.err.join("\n"));
    assert.ok(rules.includes("task.no-leaks"), bad.err.join("\n"));
    const shared = await run("--shared");
    assert.deepEqual(
      shared.err.map((line) => / ([a-z-]+)\.yaml: module\.translations: /.exec(line)?.[1]),
      ["manifest", "skill-graph", "techniques", "traps"],
      "a file every topic shares that the source has not translated yet",
    );
  },
);

test(
  "--all gates a language the manifest names whole, and one only staged in what it holds",
  needsModuleKit,
  async (t) => {
    const { source, module } = await translated(t);
    const modules = join(module, "..");
    const sources = join(source, "..");
    const staged = await main(["--all", modules, sources], { bin: bin! });
    assert.deepEqual(staged.out, [`${module} ru balance: the translation passes`]);
    assert.equal(staged.err.length, 4, staged.err.join("\n"));
    assert.ok(staged.err.every((line) => line.startsWith(`${module} ru shared: `)));
    const manifest = join(module, "manifest.yaml");
    writeFileSync(
      manifest,
      readFileSync(manifest, "utf8").replace(
        /^ {2}explanation: en$/m,
        "  explanation: en\n  translations: [ru]",
      ),
    );
    const whole = await main(["--all", modules, sources], { bin: bin! });
    assert.equal(whole.status, 1);
    assert.ok(
      whole.err.some((line) => line.includes("module.translations")),
      whole.err.join("\n"),
    );
    assert.ok(!existsSync(join(source, "translations", "ru", "manifest.yaml")));
  },
);

test("a topic's terms hold its own files, and none every topic shares", async (t) => {
  const { source, module } = await translated(t);
  const term = { base: ["pan", "pans"], words: ["чаш"] };
  writeFileSync(
    join(source, "topics", "balance.ru.json"),
    JSON.stringify({ terms: [term], tasks: { "pear-apple": pearApple() } }),
  );
  const termsOf = topicTerms({
    moduleFolder: module,
    lang: "ru",
    sourceFolder: source,
    w: {} as Walks,
    bin: "",
  });
  assert.deepEqual(termsOf("tasks/pear-apple.yaml"), [term]);
  assert.deepEqual(termsOf("traps.yaml"), []);
  assert.deepEqual(termsOf("tasks/none.yaml"), []);
  writeFileSync(join(source, "topics", "balance.ru.json"), "{");
  assert.deepEqual(
    topicTerms({ moduleFolder: module, lang: "ru", sourceFolder: source, w: {} as Walks, bin: "" })(
      "tasks/pear-apple.yaml",
    ),
    [],
  );
  assert.deepEqual(
    topicTerms({ moduleFolder: module, lang: "ru", w: {} as Walks, bin: "" })(
      "tasks/pear-apple.yaml",
    ),
    [],
  );
});

test("a module with no source is gated by its own translations", needsModuleKit, async (t) => {
  const folder = join(temporary(t), "m");
  // A module of no source whose base is Russian; the tests need none of its evaluation sets.
  const board = join(ROOT, "modules", "check-board");
  cpSync(board, folder, { recursive: true, filter: (path) => path !== join(board, "eval") });
  const passes = await main([folder, "en"], { bin: bin! });
  assert.equal(passes.status, 0, passes.err.join("\n"));
  const graph = join(folder, "translations", "en", "skill-graph.yaml");
  const text = readFileSync(graph, "utf8");
  writeFileSync(graph, text.replace('"Linear equation"', '"Linear уравнение"'));
  const refused = await main([folder, "en"], { bin: bin! });
  assert.equal(refused.status, 1);
  assert.match(
    refused.err.join("\n"),
    /skill-graph\.yaml #\/skills\/linear-equation\/title: translation\.script/,
  );
  assert.equal(
    (await main(["--topic", "x", folder, "en"], { bin: bin! })).status,
    2,
    "a topic needs a source's translation",
  );
});

test("a gate of a source not built yet, and walks that cannot read the format, are told, not thrown", async (t) => {
  const { source, module } = made(t, { balance: [sourceTask()] });
  mkdirSync(join(source, "translations"), { recursive: true });
  writeFileSync(join(source, "translations", "ru.yaml"), JSON.stringify(DICTIONARY));
  const fake = join(temporary(t), "module-kit");
  writeFileSync(fake, "#!/bin/sh\nexit 0\n");
  chmodSync(fake, 0o755);
  const unbuilt = await main(["--source", source, module, "ru"], { bin: fake });
  assert.deepEqual(unbuilt.err, [], "no task is built, so none is owed");
  assert.equal(unbuilt.status, 0);
  const broken: Walks = {
    skeletonOf: () => {
      throw new TranslationError("spec at its tag has no walks of translations");
    },
    textsOf: () => undefined,
    translatedOf: () => undefined,
    problemsOf: () => [],
  };
  assert.deepEqual(await main(["--source", source, "--skeleton", module, "ru"], { w: broken }), {
    out: [],
    err: ["spec at its tag has no walks of translations"],
    status: 2,
  });
});

test("of a task the converter writes, the alts and options keep picture-kit's ending and question marks", () => {
  const w: Walks = {
    skeletonOf: () => ({
      statement: [{ alt: { mark: "text", value: "A post is marked ?" } }],
      items: [{ answer_slots: [{ options: { mark: "text", value: ["?", "Yes"] } }] }],
      solution: [{ text: { mark: "text", value: "So?" } }],
    }),
    textsOf: () => undefined,
    translatedOf: () => undefined,
    problemsOf: () => [],
  };
  const given = {
    statement: [{ alt: "Столб подписан знаком вопроса." }],
    items: [{ answer_slots: [{ options: ["знак вопроса", "Да"] }] }],
    solution: [{ text: "Значит." }],
  };
  const run = (converted: boolean) =>
    wordingFindings(
      {},
      given,
      "task",
      "t.yaml",
      "en",
      "ru",
      emptyDictionary("ru"),
      [],
      w,
      converted,
    ).map((line) => /^\S+ (\S+):/.exec(line)?.[1]);
  assert.deepEqual([...new Set(run(true))], ["#/solution/0/text"]);
  assert.deepEqual(
    [...new Set(run(false))],
    ["#/statement/0/alt", "#/items/0/answer_slots/0/options/0", "#/solution/0/text"],
  );
});
