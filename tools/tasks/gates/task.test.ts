import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { describe } from "@altnovatrail/picture-kit";
import { optionTexts } from "../convert.ts";
import { digestOf } from "../review.ts";
import type { Gate, SourceTask } from "../schema/task-source.ts";
import { MIRROR_IDEA, mirrorTask, PEAR_APPLE, reasonedTask, sourceTask } from "../testing.ts";
import { comparedTask } from "./duplicates.ts";
import type { Idea } from "./idea.ts";
import { ideaOf } from "./idea.ts";
import { readOff } from "./pool.ts";
import {
  alt,
  answerOn,
  author,
  catalogue,
  countsOfFacts,
  type Known,
  options,
  pathOf,
  proof,
  proofOf,
  reading,
  readsOff,
  recorded,
  resultOf,
  scenes,
  scenesOf,
  shownAlts,
  solverFor,
  thingWords,
  unnamed,
} from "./task.ts";
import type { Limits } from "./thresholds.ts";

const IDEA: Idea = {
  id: "balance",
  kinds: ["balance", "choices"],
  picture: 100,
  solvers: ["balance"],
  questions: ["heaviest", "lightest", "how-many", "heavier"],
  readOff: [{ ask: "heavier" }],
  limits: [],
  told: [],
};

const LIMITS: Limits = {
  words_per_sentence: 12,
  words_per_statement: 35,
  largest_number: 20,
  reading_grade: 3,
  words: ["heavier"],
  trap_words: 8,
  trap_digits: false,
  picture_spread: 10,
  duplicate_similarity: 0.7,
  duplicate_counts: 3,
  retold_numbers: 3,
  retold_places: 4,
  read_off_share: 25,
  pool_minimum: 10,
  key_position_share: 30,
  american_words: { cookie: "biscuit", candy: "sweet", color: "colour", truck: "lorry" },
};

const KNOWN: Known = {
  idea: IDEA,
  traps: {
    ids: new Set(["higher-is-heavier", "level-as-tipped", "ignored-condition"]),
    file: "x.md",
  },
  techniques: { ids: new Set(["point"]), file: "y.md" },
  retired: new Set(),
  twice: new Set(),
};

const numbers = (...values: number[]) => values.map((number) => ({ number }));

/** A balance of one duck against chicks, level, and the question how many chicks weigh as much as ducks. */
function ducks(chicks: number, asked: number, values: number[], key: number): SourceTask {
  return sourceTask({
    id: "ducks",
    statement:
      asked === 1
        ? "How many chicks weigh as much as the duck?"
        : "How many chicks weigh as much as two ducks?",
    scene: {
      kind: "balance",
      scales: [{ left: ["animal.duck"], right: Array(chicks).fill("animal.chick"), tilt: "level" }],
    },
    question: {
      ask: "how-many",
      of: "animal.chick",
      balance: Array(asked).fill("animal.duck"),
    },
    options: numbers(...values),
    key,
    traps: values.map((_, i) =>
      i === key ? null : { trap: "ignored-condition", text: "Count the chicks for two ducks." },
    ),
    leak_phrases: [],
  });
}

test("G1 passes a task of a known topic, question, trap and technique, with a new ID", () => {
  assert.deepEqual(catalogue(sourceTask(), KNOWN), []);
});

test("G1 finds an unknown topic, question, trap or technique, a missing catalogue, a retired or repeated ID", () => {
  const task = sourceTask({ question: { ask: "weighs", weight: 2 }, techniques: ["guess"] });
  task.traps[1] = { trap: "made-up", text: "No." };
  assert.deepEqual(
    catalogue(task, { ...KNOWN, retired: new Set(["pear-apple"]), twice: new Set(["pear-apple"]) }),
    [
      "question.ask: weighs is none of the topic's questions, heaviest, lightest, how-many, heavier",
      "traps[1]: made-up is no trap of x.md",
      "techniques[0]: guess is no technique of y.md",
      "the ID is retired, and never given again",
      "the ID is another task's too",
    ],
  );
  assert.deepEqual(
    catalogue(sourceTask(), { ...KNOWN, idea: undefined, traps: undefined, techniques: undefined }),
    [
      "the topic balance has no idea, topics/balance.md with a header",
      "the module has no catalogue of traps: traps.yaml of the module, or mistakes.md",
      "the module has no catalogue of techniques: techniques.yaml of the module, or ways.md",
    ],
  );
});

test("G1 finds a trap that is none of the mistakes of its topic's idea, where it lists them", () => {
  const idea = KNOWN.idea!;
  const listed = {
    ...KNOWN,
    idea: { ...idea, mistakes: ["higher-is-heavier", "level-as-tipped"] },
  };
  assert.deepEqual(catalogue(sourceTask(), listed), [
    "traps[3]: ignored-condition is none of the mistakes of topics/balance.md",
    "traps[4]: ignored-condition is none of the mistakes of topics/balance.md",
  ]);
  const all = ["higher-is-heavier", "level-as-tipped", "ignored-condition"];
  assert.deepEqual(catalogue(sourceTask(), { ...KNOWN, idea: { ...idea, mistakes: all } }), []);
});

const scene = (tilt: string) => ({
  scene: { kind: "balance", scales: [{ left: ["fruit.pear"], right: ["fruit.apple"], tilt }] },
});

test("G2 passes the scenes picture-kit draws, and finds each it refuses, with where it stands", () => {
  assert.deepEqual(scenes(sourceTask()), []);
  const task = sourceTask({
    options: [scene("left"), scene("sideways"), ...numbers(1, 2, 3)],
    solution_scene: { kind: "balance", scales: [] },
  });
  assert.deepEqual(
    scenesOf(task).map((s) => s.where),
    ["scene", "options[0].scene", "options[1].scene", "options", "solution_scene"],
  );
  const found = scenes(task).join("\n");
  assert.match(found, /^options\[1\]\.scene: scales\[0\]\.tilt/m);
  assert.match(found, /^options: /m);
  assert.match(found, /^solution_scene: /m);
});

test("G3 passes a key the topic's solver proves in every order of the options", () => {
  assert.deepEqual(proof(sourceTask(), IDEA), []);
});

test("G3 finds no idea, no solver, a key the solver does not prove, and an unread fact", () => {
  assert.deepEqual(proof(sourceTask(), undefined), [
    "unproved: the topic balance has no idea to name its solver",
  ]);
  assert.deepEqual(proof(sourceTask(), { ...IDEA, solvers: ["scales"] }), [
    "unproved: no solver of the topic, scales, answers heaviest on a scene of balance; picture-kit has no solver scales yet",
  ]);
  assert.match(
    String(
      proof(sourceTask({ question: { ask: "count-triangles" } }), {
        ...IDEA,
        solvers: ["countfig", "balance"],
      }),
    ),
    /no solver of the topic, countfig, balance, answers count-triangles on a scene of balance$/,
  );
  assert.match(
    proof(sourceTask({ key: 1, traps: sourceTask().traps.reverse() }), IDEA).join(),
    /key: options\[0\] matches/,
  );
  const plates = {
    kind: "groups",
    groups: [
      { label: "A", holder: "plate", items: [{ thing: "fruit.apple", count: 2 }] },
      { label: "B", holder: "plate", items: [{ thing: "fruit.pear", count: 1 }] },
    ],
  };
  const unread = sourceTask({
    scene: plates,
    question: { ask: "how-many", in: 0 },
    options: numbers(1, 2, 3, 4, 5),
    key: 1,
  });
  assert.deepEqual(proof(unread, { ...IDEA, solvers: ["groups"] }), [
    "scene: groups[1].items[0] is a fact the solver did not read; the task does not need it",
  ]);
});

const MIRROR = ideaOf(MIRROR_IDEA.split("---")[1]!, "mirror-and-turn") as Idea;

/** The task with its options, traps and key moved by a number of places, as a writer may order them. */
function moved(task: SourceTask, by: number): SourceTask {
  const turn = <T>(list: readonly T[]) => list.map((_, i) => list[(i + by) % list.length]!);
  return {
    ...task,
    options: turn(task.options),
    traps: turn(task.traps),
    key: (task.key + 5 - by) % 5,
  };
}

/** The answer the solver proves for a task of the idea of mirrors, if it proves one. */
function answer(task: SourceTask): unknown {
  const found = proofOf(task, MIRROR);
  return found?.proved ? found.answer : found;
}

test("G3 proves a key among picture options by its letter, in whatever order the options stand", () => {
  for (let by = 0; by < 5; by++) {
    const task = moved(mirrorTask(), by);
    assert.deepEqual(proof(task, MIRROR), [], `moved by ${by}`);
    assert.deepEqual(answer(task), { letter: "ABCDE"[task.key] });
  }
  assert.deepEqual(answer(mirrorTask()), { letter: "B" });
  assert.match(
    proof(mirrorTask({ key: 2, traps: [...mirrorTask().traps].reverse() }), MIRROR).join(),
    /^key: options\[1\] matches, not options\[2\]$/,
  );
  const unlike = mirrorTask();
  unlike.options[2] = unlike.options[1]!;
  assert.match(proof(unlike, MIRROR).join(), /^choices\[2\]: looks the same as choices\[1\]/);
  assert.equal(proofOf(unlike, MIRROR), undefined);
});

test("G3 refuses a scene that copies the picture options, but not a scene of other choices", () => {
  const scenes = mirrorTask().options.map((o) => (o as { scene: object }).scene);
  const copy = mirrorTask({ scene: { kind: "choices", options: scenes } });
  assert.deepEqual(proof(copy, MIRROR), [
    "scene: copies the picture options, which the solver reads from the scene options; the statement's picture is another scene",
  ]);
  const other = mirrorTask({ scene: { kind: "choices", options: scenes.slice(0, 2) } });
  assert.match(proof(other, MIRROR).join(), /^unproved: /);
});

test("G3 holds a key 'it cannot be told' to two candidates of the solver among the options", () => {
  const open = sourceTask({
    scene: {
      kind: "balance",
      scales: [
        { left: ["fruit.pear"], right: ["fruit.apple"], tilt: "left", label: "1" },
        { left: ["fruit.pear"], right: ["fruit.lemon"], tilt: "left", label: "2" },
      ],
    },
    question: { ask: "lightest" },
    options: [
      { thing: "fruit.pear" },
      { thing: "fruit.apple" },
      { thing: "fruit.lemon" },
      { undecided: true },
      { text: "They weigh the same" },
    ],
    key: 3,
    traps: [
      { trap: "higher-is-heavier", text: "The pear is the heaviest." },
      { trap: "level-as-tipped", text: "Nothing compares the apple and lemon." },
      { trap: "level-as-tipped", text: "Nothing compares the lemon and apple." },
      null,
      { trap: "ignored-condition", text: "The balances tip." },
    ],
  });
  assert.deepEqual(proof(open, IDEA), []);
  const withoutLemon = {
    ...open,
    options: [
      open.options[0]!,
      open.options[1]!,
      { thing: "fruit.banana" },
      ...open.options.slice(3),
    ],
  };
  assert.match(
    proof(withoutLemon, IDEA).join(),
    /1 of the solver's candidates is an option, not two or more/,
  );
});

test("the solver is the topic's that answers the question on the scene's kind", () => {
  assert.deepEqual(solverFor(sourceTask(), { ...IDEA, solvers: ["groups", "balance"] }), {
    name: "balance",
  });
  assert.equal(proofOf(sourceTask(), undefined), undefined);
  assert.equal(proofOf(sourceTask({ question: { ask: "heaviest", of: 1 } }), IDEA), undefined);
  assert.equal(proofOf(sourceTask(), IDEA)?.proved, true);
});

test("of two solvers that know the question, the one that takes the givens is the task's", () => {
  const idea = { ...IDEA, solvers: ["claims", "piles"] };
  const heaps = sourceTask({
    question: { ask: "outcome" },
    givens: { heaps: [3, 4, 5, 6, 9], of: 2, into: 3, players: ["Bea", "Amir"] },
  });
  delete heaps.scene;
  assert.deepEqual(solverFor(heaps, idea), { name: "piles" });
  const nobodys = { ...heaps, givens: { beads: 3 } };
  assert.deepEqual(solverFor(nobodys, idea), { name: "claims" });
  assert.equal(proofOf(nobodys, idea), undefined);
});

test("a path of picture-kit is its members", () => {
  assert.deepEqual(pathOf("groups[1].items[0]"), ["groups", 1, "items", 0]);
});

test("the alt names a fact when changing the fact changes the alt", () => {
  assert.deepEqual(unnamed(PEAR_APPLE, ["scales[0]"]), []);
  const labelled = { kind: "balance", scales: [{ ...PEAR_APPLE.scales[0]!, label: "1" }] };
  assert.deepEqual(unnamed(labelled, ["scales[0]"]), ["scales[0].label"]);
  const byLabel = (scene: unknown) => (scene as typeof labelled).scales[0]!.label;
  assert.deepEqual(unnamed(labelled, ["scales[0]"], byLabel), ["scales[0].label"]);
  assert.deepEqual(
    unnamed(labelled, ["scales[0]"], () => "the same"),
    [],
    "no change of the label changes the answer",
  );
  assert.deepEqual(alt(sourceTask({ scene: labelled }), IDEA), []);
  assert.deepEqual(
    unnamed({ kind: "balance", scales: [{ left: [], right: [], tilt: "level" }] }, ["scales"]),
    [],
  );
});

test("G4 passes a number of the drawing alone, which changes neither the alt nor the answer", () => {
  const gears = (gap: number) => ({
    kind: "gears",
    gears: [
      { id: "Y", teeth: 12, color: "yellow", turn: "clockwise" },
      { id: "B", teeth: 10, color: "blue", next: "Y", at: "right" },
      { id: "R", teeth: 12, color: "red", next: "B", at: "right" },
      { id: "O", teeth: 10, color: "orange", next: "B", at: "down", gap },
    ],
  });
  const idea: Idea = {
    ...IDEA,
    id: "alternation",
    solvers: ["gears"],
    questions: ["how-many-same-way"],
  };
  const task = sourceTask({
    topic: "alternation",
    statement: "The yellow gear turns as the arrow shows. How many other gears turn the same way?",
    scene: gears(3),
    question: { ask: "how-many-same-way" },
    options: numbers(1, 2, 3, 0, 4),
    leak_phrases: [],
  });
  const reads = proofOf(task, idea)!.reads;
  assert.deepEqual(
    unnamed(gears(3), reads),
    ["gears[3].gap"],
    "the alt is the same at gaps 2 to 5",
  );
  assert.deepEqual(alt(task, idea), []);
  assert.equal(answerOn(task, "gears", gears(3)), answerOn(task, "gears", gears(2)));
  assert.equal(answerOn(task, "no-such-solver", gears(3)), "refused");
});

test("G4 passes an alt that names every fact and a statement and alt with no key or leak", () => {
  assert.deepEqual(alt(sourceTask(), IDEA), []);
  assert.deepEqual(alt(ducks(3, 2, [2, 3, 4, 5, 6], 4), IDEA), []);
});

test("G4 finds a key a number in the alt or the statement, unless the topic reads it off the picture", () => {
  const read = ducks(3, 1, [1, 2, 3, 4, 5], 2);
  assert.deepEqual(alt(read, IDEA), ["the alt holds the key, 3, as a count of chicks"]);
  assert.deepEqual(alt(read, { ...IDEA, readOff: [{ ask: "how-many" }] }), []);
  assert.deepEqual(
    alt(read, { ...IDEA, readOff: [{ ask: "how-many", when: "alt-counts-key" }] }),
    [],
  );
  const told = {
    ...ducks(3, 2, [2, 3, 4, 5, 6], 4),
    statement: "Two ducks weigh as much as 6 chicks. How many chicks?",
  };
  assert.deepEqual(alt(told, IDEA), ["the statement holds the key, 6, as a count of chicks"]);
});

/** A task of a topic example: its statement, scene shown, question, givens, options and key. */
type Example = Pick<
  SourceTask,
  "statement" | "scene" | "question" | "givens" | "options" | "key"
> & {
  topic: string;
  example: number;
  solver: string;
};

const EXAMPLES: Example[] = JSON.parse(
  readFileSync(join(import.meta.dirname, "key-examples.json"), "utf8"),
);

function exampleTask(example: Example, change: Partial<SourceTask> = {}): [SourceTask, Idea] {
  const { topic, example: _n, solver, ...task } = example;
  const idea: Idea = {
    id: topic,
    kinds: [],
    picture: 100,
    solvers: [solver],
    questions: [task.question.ask],
    readOff: [],
    limits: [],
    told: [],
  };
  return [sourceTask({ topic, ...task, traps: [], leak_phrases: [], ...change }), idea];
}

for (const example of EXAMPLES)
  test(`G4 passes ${example.topic} ${example.example}, whose key stands only as an input or another count`, () => {
    const [task, idea] = exampleTask(example);
    assert.deepEqual(
      alt(task, idea).filter((m) => m.includes("holds the key")),
      [],
    );
  });

test("G4 finds a number key that the statement gives as the count asked, unless the givens hold it", () => {
  const cuts = EXAMPLES.find((e) => e.topic === "posts-and-gaps")!;
  const [told, idea] = exampleTask(cuts, {
    statement: "Grandpa cuts a long stick into 6 pieces. He makes 5 cuts. How many cuts?",
    show_picture: false,
  });
  assert.deepEqual(alt(told, idea), ["the statement holds the key, 5, as a count of cuts"]);
  const given = exampleTask(cuts, {
    statement: "Grandpa makes 5 cuts in 6 pieces. How many cuts?",
    givens: { pieces: 6, cuts: 5 },
    show_picture: false,
  });
  assert.deepEqual(
    alt(...given).filter((m) => m.includes("holds the key")),
    [],
  );
});

test("G4 finds a count the alt makes of the thing asked, but not one a fact the solver read makes", () => {
  const cubes = EXAMPLES.find((e) => e.topic === "cubes-and-dice")!;
  const [task, idea] = exampleTask(cubes);
  const reads = proofOf(task, idea)!.reads;
  assert.equal(countsOfFacts(task.scene, reads, 3, "places"), 0);
  const dominoes = EXAMPLES.find((e) => e.topic === "dominoes" && e.example === 2)!;
  const [chain, chainIdea] = exampleTask(dominoes);
  assert.equal(countsOfFacts(chain.scene, proofOf(chain, chainIdea)!.reads, 2, "dots"), 1);
  const duck = {
    kind: "balance",
    scales: [{ left: ["animal.duck"], right: ["animal.chick", "animal.chick"], tilt: "level" }],
  };
  assert.equal(countsOfFacts(duck, ["scales[0]"], 2, "chicks"), 0);
});

test("G4 finds a key 'it cannot be told' or of two words in what the learner reads, and a leak phrase", () => {
  const undecided = sourceTask({
    statement: "It cannot be told which fruit is heavier, can it?",
    key: 3,
  });
  assert.ok(alt(undecided, IDEA).includes("the statement holds the key, that it cannot be told"));
  const same = sourceTask({ statement: "Do they weigh the same, or which is heavier?", key: 2 });
  assert.ok(alt(same, IDEA).includes('the statement holds the key, "They weigh the same"'));
  const leak = sourceTask({ leak_phrases: ["1 pear"] });
  assert.deepEqual(alt(leak, IDEA), ['leak_phrases[0]: "1 pear" stands in the alt']);
});

test("G4 finds a key of two words or a leak phrase only as words of their own", () => {
  const clock = (statement: string) =>
    sourceTask({
      statement,
      options: [
        { thing: "fruit.pear" },
        { thing: "fruit.apple" },
        { text: "1:00" },
        { undecided: true },
        { thing: "fruit.banana" },
      ],
      key: 2,
      traps: [
        { trap: "x", text: "x" },
        { trap: "x", text: "x" },
        null,
        { trap: "x", text: "x" },
        { trap: "x", text: "x" },
      ],
      leak_phrases: ["11:00 sharp"],
    });
  assert.deepEqual(
    alt(clock("It was 11:00. Which is heavier, 11 pears or one?"), IDEA).filter(
      (m) => !m.includes("fact"),
    ),
    [],
  );
  assert.deepEqual(
    alt(clock("At 1:00, which is heavier?"), IDEA).filter((m) => !m.includes("fact")),
    ['the statement holds the key, "1:00"'],
  );
  const people = clock("In one town live 125 000 people.");
  people.options[2] = { text: "125 000" };
  assert.deepEqual(
    alt(people, IDEA).filter((m) => !m.includes("fact")),
    ['the statement holds the key, "125 000"'],
  );
});

test("a question is read off as the idea says: by its name, or where the alt counts the key", () => {
  const fruit = (of: string | string[], statement: string, key: number) =>
    sourceTask({
      topic: "count-objects",
      statement,
      scene: {
        kind: "groups",
        groups: [
          {
            holder: "tree",
            items: [
              { thing: "fruit.apple", count: 4 },
              { thing: "fruit.pear", count: 2 },
            ],
          },
        ],
      },
      question: { ask: "how-many", of },
      options: numbers(key, 1, 3, 5, 7),
      key: 0,
    });
  const idea: Idea = { ...IDEA, readOff: [{ ask: "how-many", when: "alt-counts-key" }] };
  const apples = fruit("fruit.apple", "How many apples are on the tree?", 4);
  const both = fruit(["fruit.apple", "fruit.pear"], "How many fruits are on the tree?", 6);
  assert.equal(readsOff(apples, idea), true, "the alt says 4 apples");
  assert.equal(readsOff(both, idea), false, "the alt says 4 apples and 2 pears, never 6 fruits");
  assert.equal(readsOff(both, { ...idea, readOff: [{ ask: "how-many" }] }), true);
  assert.equal(readsOff(apples, { ...idea, readOff: [] }), false);
  assert.equal(readsOff({ ...apples, show_picture: false }, idea), false);
  assert.equal(readsOff({ ...apples, statement: "Count the apples." }, idea), false);
  assert.equal(readsOff({ ...apples, key: 2 }, idea), false, "the key 3 is no count of the alt");
  assert.equal(
    readsOff({ ...apples, options: [{ text: "4" }, ...apples.options.slice(1)] }, idea),
    false,
  );
});

test("G4 with no picture shown finds a thing of the scene the statement does not name", () => {
  const hidden = sourceTask({
    show_picture: false,
    statement: "A pear is on the lower pan. Which fruit is heavier?",
  });
  assert.deepEqual(alt(hidden, IDEA), [
    "no picture is shown, and the statement does not name the apple of scales[0]",
  ]);
  assert.deepEqual(alt({ ...hidden, facts: ["The apple is on the other pan."] }, IDEA), []);
});

test("the alts a task shows are its statement's picture and its picture of choices", () => {
  assert.deepEqual(shownAlts(sourceTask()), [describe(PEAR_APPLE)]);
  assert.deepEqual(shownAlts(sourceTask({ show_picture: false })), []);
  const pictured = sourceTask({ options: [scene("left"), scene("right"), ...numbers(1, 2, 3)] });
  assert.equal(shownAlts(pictured).length, 2);
});

/** Four clocks, in one row on a wide sheet and in two on a narrow one, whose words count the rows. */
const clockRows = () =>
  sourceTask({
    statement: "How many rows are in the picture?",
    scene: {
      kind: "clock",
      clocks: [{ time: "9:15" }, { time: "10:35" }, { time: "11:55" }, { ask: true }],
    },
    options: numbers(2, 1, 3, 4, 5),
    key: 0,
  });

test("the gates read the words of the sheet the source's pictures are drawn for", () => {
  const task = clockRows();
  const [wide, narrow] = [shownAlts(task), shownAlts(task, "narrow")];
  assert.match(wide[0]!, /^4 clocks in a row/);
  assert.match(narrow[0]!, /^4 clocks in 2 rows/);
  assert.deepEqual(scenes(task, "narrow"), []);

  const leak = "the alt holds the key, 2, as a count of rows";
  assert.ok(!alt(task, IDEA).includes(leak));
  assert.ok(alt(task, IDEA, "narrow").includes(leak));

  const idea: Idea = { ...IDEA, readOff: [{ ask: "heaviest", when: "alt-counts-key" }] };
  assert.equal(readsOff(task, idea), false);
  assert.equal(readsOff(task, idea, "narrow"), true);
  assert.ok(
    !alt(task, idea, "narrow").includes(leak),
    "a question read off its picture is no leak",
  );
  assert.equal(readOff([task], idea, "narrow"), 100);
  assert.ok(!comparedTask("the pool", task).shown.includes("2 row"));
  assert.ok(comparedTask("the pool", task, "narrow").shown.includes("2 row"));
});

test("G5 passes a short statement of small numbers, and finds long sentences, big numbers and a hard text", () => {
  assert.deepEqual(reading(sourceTask(), LIMITS), []);
  const long = sourceTask({
    statement:
      "Mother put one ripe pear and one green apple on the old kitchen balance this morning. Which fruit is heavier?",
  });
  assert.deepEqual(reading(long, LIMITS), [
    '"Mother put one ripe pear and one green apple on the old kitchen balance this morning." has 16 words, more than 12',
  ]);
  assert.deepEqual(reading(sourceTask({ facts: ["There are twenty-one pears."] }), LIMITS), [
    "the number 21 is larger than 20",
  ]);
  assert.deepEqual(reading(ducks(3, 2, [2, 3, 4, 5, 60], 4), LIMITS), [
    "the number 60 is larger than 20",
  ]);
  const city = sourceTask({ statement: "A town has 125 000 people. How many is 3/4 of 20 %?" });
  assert.deepEqual(reading(city, { ...LIMITS, largest_number: 125_000 }), []);
  assert.deepEqual(reading(city, { ...LIMITS, largest_number: 100_000 }), [
    "the number 125000 is larger than 100000",
  ]);
  const hard = sourceTask({
    statement: "Which particularly considerable vegetable is unquestionably heaviest?",
  });
  assert.match(reading(hard, LIMITS).join(), /reads at grade \d+\.\d by Flesch–Kincaid, above 3/);
  assert.deepEqual(reading(long, { ...LIMITS, words_per_sentence: 20, words_per_statement: 10 }), [
    "the statement has 20 words, more than 10",
  ]);
});

test("G5 finds an American word in the statement, a fact or an option, naming the British one", () => {
  const american = sourceTask({
    statement: "Which cookie is heavier?",
    facts: ["The candies are red."],
    options: [
      { thing: "transport.truck" },
      { text: "A big truck" },
      { text: "The same color" },
      { undecided: true },
      { number: 2 },
    ],
  });
  assert.deepEqual(reading(american, LIMITS), [
    `the statement: "cookie" is American; the module writes British English, "biscuit"`,
    `facts[0]: "candies" is American; the module writes British English, "sweet"`,
    `options[1]: "truck" is American; the module writes British English, "lorry"`,
    `options[2]: "color" is American; the module writes British English, "colour"`,
  ]);
  assert.equal(optionTexts(american.options, "", [])[0], "Lorry", "a thing by picture-kit's word");
});

test("the words of the things a task shows are those picture-kit names them by", () => {
  const task = sourceTask({
    scene: {
      kind: "balance",
      scales: [
        {
          left: ["toy.teddy", { ball: "blue", label: "A" }],
          right: ["fruit.made-up"],
          tilt: "left",
        },
      ],
    },
  });
  assert.deepEqual(thingWords(task).sort(), [
    "apple",
    "apples",
    "ball",
    "banana",
    "bananas",
    "bear",
    "bears",
    "pear",
    "pears",
    "teddy",
  ]);
});

test("G6 passes five options told apart with a short trap each, and finds what is not", () => {
  assert.deepEqual(options(sourceTask(), LIMITS), []);
  const task = sourceTask({
    options: [{ thing: "fruit.pear" }, { text: "pear" }, ...sourceTask().options.slice(2)],
  });
  task.traps[0] = { trap: "higher-is-heavier", text: "Not this." };
  task.traps[2] = { trap: "", text: "" };
  task.traps[3] = {
    trap: "level-as-tipped",
    text: "One two three four five six seven eight nine.",
  };
  task.traps[4] = { trap: "ignored-condition", text: "There is no 1 banana." };
  assert.deepEqual(options(task, LIMITS), [
    'options[1]: reads as options[0], "Pear"',
    "traps[0]: the key has no trap",
    "traps[2]: a wrong option has a trap and its text",
    "traps[3].text: 9 words, more than 8",
    "traps[4].text: holds a digit",
  ]);
  assert.deepEqual(
    options({ ...sourceTask(), options: sourceTask().options.slice(0, 4) }, LIMITS),
    ["4 options, not five"],
  );
  assert.deepEqual(options(ducks(3, 2, [2, 3, 4, 5, 1e21], 4), LIMITS), [
    "options[4]: 1e+21 is no number the check number writes, an integer or a decimal",
  ]);
});

/** The task with the result of one gate AI runs on its present text. */
function judged(task: SourceTask, name: string, change: Partial<Gate> = {}): SourceTask {
  const gate = { passed: true, agent: "b", date: "2026-11-30", digest: digestOf(task), ...change };
  return { ...task, gates: { ...task.gates, [name]: gate } };
}

test("G10 and G11 find a failed gate in any task, and a missing one in a good task", () => {
  const task = judged(sourceTask(), "blind", {
    passed: false,
    agent: "a model",
    note: "Read it as the apple.",
  });
  assert.deepEqual(recorded(task, "blind", "none"), [
    "gates.blind: failed by a model on 2026-11-30: Read it as the apple.",
  ]);
  assert.deepEqual(recorded(sourceTask(), "blind", "none"), []);
  assert.deepEqual(recorded(sourceTask(), "originality", "good"), [
    "gates.originality: no result recorded",
  ]);
  assert.deepEqual(recorded(judged(sourceTask(), "originality"), "originality", "good"), []);
  assert.deepEqual(recorded(judged(sourceTask(), "blind", { passed: false }), "blind", "good"), [
    "gates.blind: failed by b on 2026-11-30",
  ]);
});

test("G10 and G11 take a result only on the text it was given to", () => {
  const passed = judged(sourceTask(), "blind");
  assert.equal(resultOf(passed, "blind"), passed.gates!.blind);
  assert.equal(resultOf(passed, "originality"), undefined);
  const edited = { ...passed, statement: "Which fruit is lighter?" };
  assert.equal(resultOf(edited, "blind"), undefined);
  assert.deepEqual(recorded(edited, "blind", "good"), [
    "gates.blind: the result of 2026-11-30 was on another text; run the gate again",
  ]);
  assert.deepEqual(recorded(edited, "blind", "none"), []);
  const failed = { ...judged(sourceTask(), "blind", { passed: false }), statement: "Which?" };
  assert.deepEqual(recorded(failed, "blind", "none"), []);
});

test("G14 says where a task stands with the author", () => {
  const verdict = {
    id: "x",
    digest: "0".repeat(64),
    verdict: "fix" as const,
    note: "Shorter.",
    date: "2026-11-29",
  };
  assert.deepEqual(author("good", verdict), []);
  assert.deepEqual(author("none", undefined), ["no verdict of the author yet"]);
  assert.deepEqual(author("stale", verdict), [
    "the author's verdict of 2026-11-29 was on another text; review it again",
  ]);
  assert.deepEqual(author("fix", verdict), ["the author asks for a fix: Shorter."]);
  assert.deepEqual(author("drop", verdict), ["the author dropped it; a build retires its ID"]);
});

test("G3 of options that give their reasons proves the key's side alone", () => {
  assert.deepEqual(proof(reasonedTask(), IDEA), []);
  assert.match(
    proof(reasonedTask({ key: 0 }), IDEA).join("\n"),
    /key/,
    "the solver says the apple cannot be the heavier",
  );
  const asked = { ask: "heavier", a: "fruit.pear", b: "fruit.apple" };
  assert.notDeepEqual(proof(reasonedTask({ question: asked }), IDEA), []);
  assert.deepEqual(proof(reasonedTask({ question: asked, key: 0 }), IDEA), []);
});

test("G5 holds no number where the module sets no largest one", () => {
  const large = sourceTask({ statement: "One pear is worth 9000 coins. Which fruit is heavier?" });
  assert.ok(reading(large, LIMITS).includes("the number 9000 is larger than 20"));
  assert.deepEqual(reading(large, { ...LIMITS, words_per_sentence: 20, largest_number: null }), []);
});

test("G4 finds the reason of a key in the statement, without its side", () => {
  const held = (statement: string) => alt(reasonedTask({ statement }), { ...IDEA, readOff: [] });
  assert.deepEqual(held("Can the apple be heavier than the pear?"), []);
  assert.deepEqual(
    held("The pear's pan is the lower one. Can the apple be heavier than the pear?"),
    ['the statement holds the key, "the pear\'s pan is the lower one"'],
  );
});
