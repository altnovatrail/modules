import assert from "node:assert/strict";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";
import { main, optionTexts, type Speech } from "./convert.ts";
import type { SourceTask } from "./schema/task-source.ts";
import { SourceError } from "./source.ts";
import { DICTIONARY, made, pearApple, sourceTask, temporary } from "./testing.ts";
import {
  copied,
  emptyDictionary,
  handFiles,
  inLanguage,
  languagesOf,
  partOf,
  placesOf,
  pointer,
  readDictionary,
  readTopic,
  type TaskTexts,
  TranslationError,
  topicOfFile,
  translateTask,
  translationFiles,
  walks,
} from "./translation.ts";

/** A source of balance with the tasks given, translated into Russian, and its module naming ru. */
function translatedSource(
  t: { after: (fn: () => void) => void },
  tasks: SourceTask[],
  texts: Record<string, TaskTexts>,
) {
  const folders = made(t, { balance: tasks });
  mkdirSync(join(folders.source, "translations"), { recursive: true });
  writeFileSync(join(folders.source, "translations", "ru.yaml"), JSON.stringify(DICTIONARY));
  writeFileSync(
    join(folders.source, "topics", "balance.ru.json"),
    JSON.stringify({ terms: [], tasks: texts }),
  );
  const manifest = join(folders.module, "manifest.yaml");
  writeFileSync(
    manifest,
    readFileSync(manifest, "utf8").replace(
      /^ {2}explanation: en$/m,
      "  explanation: en\n  translations: [ru]",
    ),
  );
  return folders;
}

const speech: Speech = { lang: "ru", texts: DICTIONARY.pictures, phrases: DICTIONARY.phrases };

test("a part is known by its path, and a file of no text has none", () => {
  assert.equal(partOf("tasks/a-b.yaml"), "task");
  assert.equal(partOf("lessons/gears.yaml"), "lesson");
  assert.equal(partOf("memo.yaml"), "memo");
  assert.equal(partOf("pictures.lock.json"), undefined);
  assert.equal(partOf("tasks/drafts/a.yaml"), undefined);
});

test("the places of a skeleton are given with what the translation holds there", () => {
  const skeleton = {
    title: { mark: "text", value: "Gears" },
    steps: [{ say: { mark: "text", value: "Tap" } }],
    kept: "id",
  };
  assert.deepEqual(placesOf(skeleton, { title: "Шестерёнки", steps: [] }), [
    { at: ["title"], mark: "text", base: "Gears", given: "Шестерёнки" },
    { at: ["steps", 0, "say"], mark: "text", base: "Tap", given: undefined },
  ]);
  assert.deepEqual(placesOf(undefined, {}), []);
  assert.equal(pointer(["a/b", 0, "c~d"]), "#/a~1b/0/c~0d");
});

test("the walks are spec's, read once, and a spec without them is refused", async (t) => {
  assert.equal(await walks(), await walks());
  await assert.rejects(walks(temporary(t)), TranslationError);
});

test("a dictionary and a topic's texts are read by their schema", (t) => {
  const source = temporary(t);
  assert.equal(readDictionary(source, "ru"), undefined);
  assert.equal(readTopic(source, "balance", "ru"), undefined);
  mkdirSync(join(source, "translations"));
  mkdirSync(join(source, "topics"));
  writeFileSync(join(source, "translations", "ru.yaml"), "phrases: {}\n");
  assert.throws(() => readDictionary(source, "ru"), SourceError);
  writeFileSync(join(source, "translations", "ru.yaml"), JSON.stringify(DICTIONARY));
  assert.deepEqual(readDictionary(source, "ru"), DICTIONARY);
  writeFileSync(join(source, "topics", "balance.ru.json"), "{");
  assert.throws(() => readTopic(source, "balance", "ru"), SourceError);
  writeFileSync(join(source, "topics", "balance.ru.json"), '{"terms": []}');
  assert.throws(() => readTopic(source, "balance", "ru"), SourceError);
  writeFileSync(join(source, "topics", "balance.ru.json"), '{"terms": [], "tasks": {}}');
  assert.deepEqual(readTopic(source, "balance", "ru"), { terms: [], tasks: {} });
  const none = { terms: [], tasks: { w: { ...pearApple(), leak_phrases: [] } } };
  writeFileSync(join(source, "topics", "balance.ru.json"), JSON.stringify(none));
  assert.deepEqual(
    readTopic(source, "balance", "ru"),
    none,
    "no leak phrases, for a task with none",
  );
  assert.deepEqual(emptyDictionary("xx").limits, { ratio: 1.6, slack: 3 });
});

test("a task in the language takes its texts, and texts not of its shape are refused with every problem", () => {
  const task = sourceTask();
  const ru = inLanguage(task, pearApple(), "w: ");
  assert.equal(ru.statement, "Какой фрукт тяжелее?");
  assert.deepEqual(ru.options[2], { text: "Весят одинаково" });
  assert.deepEqual(ru.options[0], task.options[0]);
  assert.equal(ru.traps[0], null);
  assert.equal(ru.traps[1]?.trap, "higher-is-heavier");
  const photos = sourceTask({ units: ["photo", "photos"] });
  assert.deepEqual(inLanguage(photos, pearApple({ units: ["фото", "фото", "фото"] }), "").units, [
    "фото",
  ]);
  try {
    inLanguage(
      task,
      pearApple({ facts: ["Груша"], traps: [{ text: "x" }], options: ["Груша"] }),
      "w: ",
    );
    assert.fail("not refused");
  } catch (error) {
    assert.ok(error instanceof SourceError);
    assert.deepEqual(error.problems, [
      "w: facts: the task has none",
      "w: traps: 5 traps, as the task has, null where its is",
      "w: traps[0]: null, as the task's",
      "w: options: 5 options, as the task has, null where its is no text",
      "w: options[0]: null: the converter words this option",
      "w: options[2]: the words of the task's text option",
    ]);
  }
  const unitless = sourceTask({ units: ["pear", "pears"], leak_phrases: [] });
  assert.throws(
    () => inLanguage(unitless, pearApple({ units: ["груша"] }), ""),
    (error: SourceError) =>
      error.problems.join("\n") === "leak_phrases: none, as the task has none",
  );
  assert.throws(
    () => inLanguage(sourceTask(), pearApple({ leak_phrases: [] }), ""),
    (error: SourceError) =>
      error.problems.join() === "leak_phrases: the task has them, and the texts give none",
  );
  const counted = sourceTask({ facts: ["A pear.", "An apple."] });
  assert.throws(() => inLanguage(counted, pearApple({ facts: ["Груша."] }), ""), SourceError);
  assert.throws(() => inLanguage(counted, pearApple(), ""), SourceError);
});

test("an option the converter words in the language comes from the dictionary's phrases", () => {
  const problems: string[] = [];
  const said = optionTexts(
    [{ truth: true }, { truth: false }, { undecided: true }, { thing: "fruit.pear" }],
    "w: ",
    problems,
    speech,
  );
  assert.deepEqual(said, ["Да", "Нет", "Нельзя сказать", "Груша"]);
  assert.deepEqual(problems, []);
  optionTexts([{ truth: true }], "w: ", problems, { ...speech, phrases: {} });
  assert.deepEqual(problems, ['w: options[0]: the dictionary of ru has no phrase "Yes"']);
});

test("a Russian option writes a decimal with a comma, and the check of five numbers keeps the point", async () => {
  const said = optionTexts([{ number: 1.5 }, { number: -2.5 }, { number: 3 }], "", [], speech);
  assert.deepEqual(said, ["1,5", "−2,5", "3"]);
  const w = await walks();
  const translated = (options: SourceTask["options"]) => {
    const placed = { task: sourceTask({ options }), file: "topics/balance.tasks.json" };
    const own = pearApple({ options: options.map(() => null) });
    return translateTask(placed, own, "m", "grade-1", speech, w).yaml;
  };
  const five = translated([1.5, 2, 3, 4, 5].map((number) => ({ number })));
  assert.doesNotMatch(five, /1[.,]5/, "the key and the trap values are the base's");
  const choice = parse(
    translated([{ number: 1.5 }, { number: 2 }, { number: 3 }, { number: 4 }, { undecided: true }]),
  ) as { items: { answer_slots: { options: string[] }[] }[] };
  assert.equal(choice.items[0]?.answer_slots[0]?.options[0], "1,5");
});

test("a task's translation is its texts in the language at the base's places", async () => {
  const w = await walks();
  const placed = { task: sourceTask(), file: "topics/balance.tasks.json" };
  const { yaml, pictures } = translateTask(placed, pearApple(), "m", "grade-1", speech, w);
  const value = parse(yaml) as {
    statement: { text?: string; picture?: string; alt?: string }[];
    items: { answer_slots: { options: string[] }[] }[];
  };
  assert.ok(
    yaml.startsWith("# Written by tools/tasks/convert.ts from sources/m/topics/balance.ru.json:"),
  );
  assert.equal(value.statement[0]?.text, "Какой фрукт тяжелее?");
  assert.equal(
    value.statement[1]?.picture,
    undefined,
    "a picture only its words change is the base's",
  );
  assert.match(value.statement[1]?.alt ?? "", /\p{Script=Cyrillic}/u);
  assert.deepEqual(value.items[0]?.answer_slots[0]?.options, [
    "Груша",
    "Яблоко",
    "Весят одинаково",
    "Нельзя сказать",
    "Банан",
  ]);
  assert.deepEqual(pictures, []);
});

test("a picture that writes words of its own is drawn again in the language, at the base's size", async () => {
  const w = await walks();
  const task = sourceTask({
    id: "farm",
    statement: "Which fruit is heavier on the farm?",
    scene: { kind: "groups", groups: [{ holder: "fence", label: "Farm", items: [] }] },
    question: { ask: "heaviest" },
  });
  const placed = { task, file: "topics/balance.tasks.json" };
  const { yaml, pictures } = translateTask(placed, pearApple(), "m", "grade-1", speech, w);
  assert.equal(pictures.length, 1);
  assert.equal(pictures[0]?.path, "translations/ru/farm.png");
  assert.match(pictures[0]?.svg ?? "", /Ферма/);
  const value = parse(yaml) as { statement: { picture?: string; width?: number }[] };
  assert.equal(value.statement[1]?.picture, "translations/ru/farm.png");
  assert.ok((value.statement[1]?.width ?? 0) > 0);
});

test("a kind of scene words a text in its own way, and every other kind as the module does", async () => {
  const w = await walks();
  const drawnAs = (words: Speech) => {
    const task = sourceTask({
      id: "farm",
      scene: { kind: "groups", groups: [{ holder: "fence", label: "Farm", items: [] }] },
      question: { ask: "heaviest" },
    });
    const placed = { task, file: "topics/balance.tasks.json" };
    return translateTask(placed, pearApple(), "m", "grade-1", words, w);
  };
  const { yaml, pictures } = drawnAs({ ...speech, scenes: { groups: { Farm: "Фермы" } } });
  assert.match(pictures[0]?.svg ?? "", /Фермы/);
  assert.match(yaml, /Фермы/);
  const other = drawnAs({ ...speech, scenes: { clock: { Farm: "Фермы" } } });
  assert.match(other.pictures[0]?.svg ?? "", /Ферма/);
});

test("the files written by hand are copied with a header, and their topic is their first skill", (t) => {
  const source = temporary(t);
  const module = temporary(t);
  assert.deepEqual(handFiles(source, "ru"), []);
  mkdirSync(join(source, "translations", "ru", "lessons"), { recursive: true });
  writeFileSync(join(source, "translations", "ru", "lessons", "gears.yaml"), "title: x\n");
  writeFileSync(join(source, "translations", "ru", "memo.yaml"), "steps: []\n");
  assert.deepEqual(handFiles(source, "ru"), ["lessons/gears.yaml", "memo.yaml"]);
  assert.equal(
    copied("m", "ru", "memo.yaml", Buffer.from("a: b\n")).toString(),
    "# Written by tools/tasks/convert.ts from sources/m/translations/ru/memo.yaml:\n# edit the source and build again, never this file.\na: b\n",
  );
  mkdirSync(join(module, "lessons"));
  mkdirSync(join(module, "tasks"));
  writeFileSync(join(module, "lessons", "gears.yaml"), "skills: [gears, turns]\n");
  writeFileSync(join(module, "tasks", "a.yaml"), "skills:\n  primary: [count]\n");
  assert.equal(topicOfFile(module, "lessons/gears.yaml"), "gears");
  assert.equal(topicOfFile(module, "tasks/a.yaml"), "count");
  assert.equal(topicOfFile(module, "tasks/none.yaml"), undefined);
  assert.equal(topicOfFile(module, "memo.yaml"), undefined);
  assert.deepEqual(languagesOf(module), []);
  writeFileSync(join(module, "manifest.yaml"), "languages:\n  translations: [ru, 7]\n");
  assert.deepEqual(languagesOf(module), ["ru"]);
  writeFileSync(join(module, "manifest.yaml"), "languages:\n  explanation: en\n");
  assert.deepEqual(languagesOf(module), []);
});

test("a topic's files, or the shared ones alone, are what the translation gives of them", async (t) => {
  const w = await walks();
  const { source, module } = translatedSource(t, [sourceTask()], { "pear-apple": pearApple() });
  mkdirSync(join(source, "translations", "ru"), { recursive: true });
  writeFileSync(join(source, "translations", "ru", "memo.yaml"), "steps: []\n");
  writeFileSync(join(source, "translations", "ru", "notes.txt"), "stray\n");
  const written = new Set(["pear-apple"]);
  const all = translationFiles(source, module, "m", "grade-1", "ru", DICTIONARY, w, written);
  assert.deepEqual(
    [...all.files.keys()],
    ["translations/ru/memo.yaml", "translations/ru/tasks/pear-apple.yaml"],
  );
  assert.deepEqual(all.problems, [
    "translations/ru/notes.txt: no part of a module is at this path",
  ]);
  const shared = translationFiles(
    source,
    module,
    "m",
    "grade-1",
    "ru",
    DICTIONARY,
    w,
    written,
    null,
  );
  assert.deepEqual([...shared.files.keys()], ["translations/ru/memo.yaml"]);
  const topic = translationFiles(
    source,
    module,
    "m",
    "grade-1",
    "ru",
    DICTIONARY,
    w,
    written,
    "balance",
  );
  assert.deepEqual([...topic.files.keys()], ["translations/ru/tasks/pear-apple.yaml"]);
});

test("a task with no texts, texts of no task, and texts refused are each a problem", async (t) => {
  const w = await walks();
  const { source, module } = translatedSource(t, [sourceTask(), sourceTask({ id: "told" })], {
    "pear-apple": pearApple({ options: ["Груша"] }),
    stray: pearApple(),
  });
  const found = translationFiles(
    source,
    module,
    "m",
    "grade-1",
    "ru",
    DICTIONARY,
    w,
    new Set(["pear-apple", "told"]),
  );
  assert.deepEqual(found.files.size, 0);
  assert.deepEqual(found.problems, [
    "topics/balance.ru.json: stray: no task of the topic",
    "topics/balance.ru.json: pear-apple: options: 5 options, as the task has, null where its is no text",
    "topics/balance.ru.json: pear-apple: options[0]: null: the converter words this option",
    "topics/balance.ru.json: pear-apple: options[2]: the words of the task's text option",
    "topics/balance.ru.json: told: no texts of the task",
  ]);
  writeFileSync(join(source, "topics", "balance.ru.json"), "[]");
  const refused = translationFiles(source, module, "m", "grade-1", "ru", DICTIONARY, w, new Set());
  assert.equal(refused.problems.length, 1);
});

test("a build writes each language the manifest names, and takes away what no build gives", async (t) => {
  const task = sourceTask({
    id: "farm",
    scene: { kind: "groups", groups: [{ holder: "fence", label: "Farm", items: [] }] },
  });
  const { source, module } = translatedSource(t, [sourceTask(), task], {
    "pear-apple": pearApple(),
    farm: pearApple(),
  });
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.deepEqual(readdirSync(join(module, "translations", "ru", "tasks")), [
    "farm.yaml",
    "pear-apple.yaml",
  ]);
  assert.deepEqual(readdirSync(join(module, "media", "translations", "ru")), ["farm.png"]);
  const lock = JSON.parse(readFileSync(join(source, "pictures.lock.json"), "utf8"));
  assert.ok("translations/ru/farm.png" in lock);
  assert.deepEqual(await main([source, module, "--check"]), { problems: [], status: 0 });

  writeFileSync(join(source, "topics", "balance.tasks.json"), JSON.stringify([sourceTask()]));
  writeFileSync(
    join(source, "topics", "balance.ru.json"),
    JSON.stringify({ terms: [], tasks: { "pear-apple": pearApple() } }),
  );
  assert.deepEqual(await main([source, module]), { problems: [], status: 0 });
  assert.ok(!existsSync(join(module, "media", "translations")), "an empty folder is taken away");

  rmSync(join(source, "translations", "ru.yaml"));
  const refused = await main([source, module]);
  assert.equal(refused.status, 1);
  assert.deepEqual(refused.problems, [
    "translations/ru.yaml: the manifest names ru, and the source has no dictionary of it",
  ]);
});
