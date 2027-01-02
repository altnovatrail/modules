import assert from "node:assert/strict";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { parse, stringify } from "yaml";
import {
  checkModule,
  type Finding,
  GateError,
  installedWidgets,
  main,
  packaged,
  partsOfKind,
  readRelease,
  readShown,
  readSums,
  type Shown,
  sceneVectors,
  type Widgets,
} from "./gate.ts";

const ROOT = join(import.meta.dirname, "..", "..");
const widgets = installedWidgets();

function temporary(t: { after: (fn: () => void) => void }): string {
  const folder = mkdtempSync(join(tmpdir(), "widgets-gate-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

const SIGNS = [
  {
    id: "horns",
    label: "horns",
    values: [
      { id: "no", label: "no horns" },
      { id: "yes", label: "horns" },
    ],
  },
  {
    id: "hat",
    label: "hat",
    values: [
      { id: "no", label: "no hat" },
      { id: "yes", label: "a hat" },
    ],
  },
];
const card = (id: string, horns: string, hat: string) => ({ id, signs: { horns, hat } });
const CARDS = [
  card("A", "yes", "yes"),
  card("B", "yes", "no"),
  card("C", "no", "yes"),
  card("D", "no", "no"),
];
const GOAL = {
  signs: {
    all: [
      { sign: "horns", is: "yes" },
      { sign: "hat", not: "yes" },
    ],
  },
};

/** A scene of four cards, B alone with horns and no hat, which taps may choose when asked. */
const scene = (extra: object = {}) => ({
  signs: SIGNS,
  groups: [{ id: "cards", cards: CARDS }],
  table: { columns: [{ id: "horns", label: "horns", sign: "horns", is: "yes" }] },
  goal: GOAL,
  ...extra,
});

const step = (extra: object = {}) => ({
  stage: "key",
  lines: ["Look."],
  view: { scene: "signs", moves: [] },
  ...extra,
});

/** A lesson of one segment, a walkthrough of the kind's scenes by its steps. */
const lessonOn = (
  id: string,
  skill: string,
  widget: { kind: string; scene_schema: number; scenes: object },
  steps: object[],
) => ({
  id,
  title: id,
  skills: [skill],
  segments: [{ interactive: { ...widget, walkthrough: { steps } } }],
});

const lesson = (steps: object[], scenes: object = { signs: { scene: scene(), key: ["B"] } }) =>
  lessonOn("signs", "attributes", { kind: "cards", scene_schema: 1, scenes }, steps);

/** A step on a scene that ends in a state, with words for any other. */
const stateStep = (scene: string, state: object, held: object = {}) =>
  step({ view: { scene, moves: [] }, state: { state, ...held, otherwise: "No." } });

const OPTION_KEYS = ["A", "B", "C", "D"].map((option) => ({ option, key: [option] }));

const NEITHER = {
  signs: {
    all: [
      { sign: "horns", not: "yes" },
      { sign: "hat", not: "yes" },
    ],
  },
};

/** A task on a board of its own, a walkthrough's four cards and E, with a hat: D alone has neither. */
const choiceTask = (
  id: string,
  key = "D",
  widgetScene: object = scene({
    groups: [{ id: "cards", cards: [...CARDS, card("E", "no", "yes")] }],
    goal: NEITHER,
  }),
) => ({
  id,
  widget: { kind: "cards", scene_schema: 1, scene: widgetScene },
  items: [
    {
      answer_slots: [
        {
          binding: "choice",
          options: ["A", "B", "C", "D"],
          check: { kind: "choice", key, option_keys: OPTION_KEYS },
        },
      ],
    },
  ],
});

const stateTask = (id: string) => ({
  id,
  widget: { kind: "cards", scene_schema: 1, scene: scene({ choose: { from: ["cards"] } }) },
  items: [{ answer_slots: [{ binding: "widget", check: { kind: "state", predicate: "True" } }] }],
});

/** A module of a lesson and tasks, with the release's files of cards, and the release's own folder. */
function moduleOf(t: { after: (fn: () => void) => void }, lessons: object[], tasks: object[] = []) {
  const root = temporary(t);
  const folder = join(root, "module");
  mkdirSync(join(folder, "lessons"), { recursive: true });
  mkdirSync(join(folder, "tasks"));
  mkdirSync(join(folder, "scene-vectors"));
  cpSync(join(ROOT, "modules", "olympiad-tasks-1", "widgets"), join(folder, "widgets"), {
    recursive: true,
  });
  for (const l of lessons)
    writeFileSync(join(folder, "lessons", `${(l as { id: string }).id}.yaml`), stringify(l));
  for (const task of tasks)
    writeFileSync(join(folder, "tasks", `${(task as { id: string }).id}.yaml`), stringify(task));
  const release = join(root, "release");
  cpSync(join(ROOT, "widgets"), release, { recursive: true });
  return { folder, release };
}

const sums = readRelease(join(ROOT, "widgets"), widgets);
const rules = (findings: Finding[]) => findings.map((f) => `${f.where}: ${f.rule}`);

/** The findings of a module of one lesson, each by its place, its rule and the gist of its message. */
async function gistsOf(t: { after: (fn: () => void) => void }, oneLesson: object) {
  const { folder } = moduleOf(t, [oneLesson]);
  const why = (f: Finding) =>
    /never reaches|meets no goal|no state of the kind/.exec(f.message)?.[0] ?? f.message;
  return (await checkModule(folder, widgets, sums)).map((f) => `${f.where}: ${f.rule}: ${why(f)}`);
}

test("the module of grade 1 passes the gate, with its lesson and its tasks on cards", async () => {
  const folder = join(ROOT, "modules", "olympiad-tasks-1");
  assert.deepEqual(await checkModule(folder, widgets, sums, false, readShown()), []);
});

test("a module with no lesson over a widget and no task on one has nothing to check", async () => {
  assert.deepEqual(await checkModule(join(ROOT, "modules", "check-board"), widgets, sums), []);
});

test("a lesson whose steps lay, move, mark and hint as the kind allows passes", async (t) => {
  const tapped = scene({ choose: { from: ["cards"] } });
  const { folder } = moduleOf(
    t,
    [
      lesson(
        [
          step({
            statement: [{ text: "Which has " }, { word: "horns", text: "horns" }],
            view: { scene: "signs", moves: [], parts: ["row:A"], solver: ["best_path"] },
            hint: { handle: "highlight", arguments: { parts: ["A", "cell:A:horns"] } },
            marks: {
              tap: "loop",
              places: [
                { place: "horns", mark: "mark" },
                { place: "A", mark: "loop" },
                { place: "B", mark: "loop" },
              ],
              otherwise: "No.",
            },
          }),
          step({
            view: { scene: "tapped", moves: [{ choose: "A" }], path: [{ choose: "B" }] },
            fork: { options: [{ text: "B", move: { choose: "B" }, right: true }, { text: "C" }] },
          }),
          step({
            view: { scene: "tapped", moves: [] },
            state: {
              state: { chosen: ["B"] },
              wrong: [{ state: { chosen: ["A"] }, text: "No." }],
              otherwise: "No.",
            },
          }),
          step({
            view: { scene: "tapped", moves: [] },
            state: {
              state: { chosen: ["D"] },
              goal: {
                signs: {
                  all: [
                    { sign: "horns", not: "yes" },
                    { sign: "hat", not: "yes" },
                  ],
                },
              },
              key: ["D"],
              otherwise: "No.",
            },
          }),
        ],
        { signs: { scene: scene(), key: ["B"] }, tapped: { scene: tapped, key: ["B"] } },
      ),
    ],
    [choiceTask("no-horns-no-hat")],
  );
  assert.deepEqual(await checkModule(folder, widgets, sums), []);
});

test("a scene the kind does not read, a wrong key, a key missing and a key with no goal are refused", async (t) => {
  const { folder } = moduleOf(t, [
    lesson(
      [
        step(),
        step({ view: { scene: "wrong", moves: [] } }),
        step({ view: { scene: "none", moves: [] } }),
        step({ view: { scene: "free", moves: [] } }),
        step({ view: { scene: "bad", moves: [] } }),
      ],
      {
        signs: { scene: scene() },
        wrong: { scene: scene(), key: ["A"] },
        none: { scene: scene({ goal: undefined }), key: ["B"] },
        free: { scene: scene({ goal: undefined }) },
        bad: { scene: { groups: "none" } },
      },
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 scene bad: widget.scene",
    "lessons/signs.yaml segment 1 scene none: widget.key",
    "lessons/signs.yaml segment 1 scene signs: widget.key",
    "lessons/signs.yaml segment 1 scene wrong: widget.key",
  ]);
});

test("a move that is no move, a move the rules refuse, and a solver shown with no goal are refused", async (t) => {
  const { folder } = moduleOf(t, [
    lesson(
      [
        step({ view: { scene: "signs", moves: [{ choose: "A" }] } }),
        step({ view: { scene: "signs", moves: [{ fly: true }] } }),
        step({ view: { scene: "signs", moves: [], path: [{ choose: "B" }] } }),
        step({
          view: { scene: "signs", moves: [] },
          fork: { options: [{ text: "A", move: { choose: "A" }, right: true }, { text: "B" }] },
        }),
        step({ view: { scene: "free", moves: [], solver: ["graph"] } }),
      ],
      { signs: { scene: scene(), key: ["B"] }, free: { scene: scene({ goal: undefined }) } },
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 step 1 view.moves move 1: widget.moves",
    "lessons/signs.yaml segment 1 step 2 view.moves move 1: widget.moves",
    "lessons/signs.yaml segment 1 step 3 view.path move 1: widget.moves",
    "lessons/signs.yaml segment 1 step 4 fork option 1 move 1: widget.moves",
    "lessons/signs.yaml segment 1 step 5: widget.solver",
  ]);
});

test("a part not laid, a handle of another class or none, and arguments its schema refuses are refused", async (t) => {
  const { folder } = moduleOf(t, [
    lesson([
      step({ view: { scene: "signs", moves: [], parts: ["Z"] } }),
      step({
        marks: {
          tap: "loop",
          places: [
            { place: "Q", mark: "loop" },
            { place: "R", mark: "loop" },
          ],
          otherwise: "No.",
        },
      }),
      step({ hint: { handle: "highlight", arguments: { parts: ["A-horns"] } } }),
      step({
        marks: {
          tap: "cross_out",
          places: [{ place: "A", mark: "cross_out" }],
          lays: [{ place: "c", mark: "loop" }],
          wrong: [{ place: "X", mark: "cross_out", text: "No." }],
          otherwise: "No.",
        },
      }),
      step({ hint: { handle: "undo", arguments: {} } }),
      step({ hint: { handle: "wave", arguments: {} } }),
      step({ hint: { handle: "highlight", arguments: { parts: [] } } }),
    ]),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 step 1: widget.parts",
    "lessons/signs.yaml segment 1 step 2: widget.parts",
    "lessons/signs.yaml segment 1 step 2: widget.parts",
    "lessons/signs.yaml segment 1 step 3: widget.parts",
    "lessons/signs.yaml segment 1 step 4: widget.parts",
    "lessons/signs.yaml segment 1 step 4: widget.parts",
    "lessons/signs.yaml segment 1 step 5: widget.hint",
    "lessons/signs.yaml segment 1 step 6: widget.hint",
    "lessons/signs.yaml segment 1 step 7: widget.hint",
  ]);
});

test("tap_on names parts of the scene, each new mark of the tap the step expects or has words for on a part it names", async (t) => {
  const clues = scene({
    groups: [
      { id: "clues", cards: [card("P", "no", "no")] },
      { id: "cards", cards: CARDS },
    ],
  });
  const { folder } = moduleOf(t, [
    lesson(
      [
        // The cards and the cells named take the tap; a card crossed out on the step before
        // stays and needs none.
        step({
          marks: {
            tap: "cross_out",
            tap_on: ["A", "B", "C", "D"],
            places: [{ place: "C", mark: "cross_out" }],
            otherwise: "No.",
          },
        }),
        step({
          marks: {
            tap: "cross_out",
            tap_on: ["D"],
            places: [
              { place: "C", mark: "cross_out" },
              { place: "D", mark: "cross_out" },
            ],
            otherwise: "No.",
          },
        }),
        step({
          stage: "fork",
          marks: {
            tap: "tick",
            tap_on: ["cell:A:horns", "cell:B:horns"],
            others: "ignored",
            places: [{ place: "cell:A:horns", mark: "tick" }],
            otherwise: "No.",
          },
        }),
        // A clue's card is no card to sift: words for a cross on it are refused, and a part
        // tap_on names that is none of the scene.
        step({
          stage: "box",
          marks: {
            tap: "cross_out",
            tap_on: ["A", "B", "C", "D", "Z"],
            places: [{ place: "C", mark: "cross_out" }],
            wrong: [{ place: "P", mark: "cross_out", text: "No." }],
            otherwise: "No.",
          },
        }),
        // A row holds its cells, not the card at its head: a cross on A is no tap row:A takes.
        step({
          stage: "row",
          marks: {
            tap: "cross_out",
            tap_on: ["row:A"],
            places: [{ place: "A", mark: "cross_out" }],
            otherwise: "No.",
          },
        }),
        // A group named takes the tap itself, not its cards; a column, not its cells.
        step({
          stage: "group",
          marks: {
            tap: "cross_out",
            tap_on: ["cards"],
            places: [{ place: "C", mark: "cross_out" }],
            otherwise: "No.",
          },
        }),
        step({
          stage: "column",
          marks: {
            tap: "tick",
            tap_on: ["col:horns"],
            others: "ignored",
            places: [{ place: "cell:A:horns", mark: "tick" }],
            otherwise: "No.",
          },
        }),
      ],
      { signs: { scene: clues, key: ["B"] } },
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 step 4: widget.parts",
    "lessons/signs.yaml segment 1 step 4: widget.parts",
    "lessons/signs.yaml segment 1 step 5: widget.parts",
    "lessons/signs.yaml segment 1 step 6: widget.parts",
    "lessons/signs.yaml segment 1 step 7: widget.parts",
  ]);
});

test("the tap_on of a step of bar or hop names only gaps that the kind reports", async (t) => {
  const beads = {
    line: {
      places: 4,
      first: 1,
      things: { red: { bead: "red" }, blue: { bead: "blue" } },
      holds: ["red", "blue", "red", "blue"],
      box: ["red", "blue"],
    },
    operations: {},
  };
  const onLine = (stage: string, marks: object) => ({
    stage,
    lines: ["Look."],
    view: { scene: "beads", moves: [] },
    marks: { ...marks, otherwise: "No." },
  });
  const { folder } = moduleOf(t, [
    lessonOn(
      "beads",
      "patterns",
      { kind: "line", scene_schema: 1, scenes: { beads: { scene: beads } } },
      [
        onLine("key", {
          tap: "bar",
          tap_on: ["1-2", "2-3", "3-4"],
          places: [{ place: "2-3", mark: "bar" }],
        }),
        // A place is no gap, nor a thing of the box.
        onLine("fork", {
          tap: "bar",
          tap_on: ["2", "2-3"],
          places: [{ place: "2-3", mark: "bar" }],
        }),
        onLine("box", {
          tap: "hop",
          tap_on: ["box-red"],
          places: [{ place: "box-red", mark: "hop" }],
        }),
      ],
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/beads.yaml segment 1 step 2: widget.gap",
    "lessons/beads.yaml segment 1 step 3: widget.gap",
  ]);
});

test("a part hidden is one the kind hides, one part stays shown, and a step names no part it hides", async (t) => {
  const columns = ["col:horns", "col:hat"];
  const twoColumns = scene({
    table: {
      columns: [
        { id: "horns", label: "horns", sign: "horns", is: "yes" },
        { id: "hat", label: "hat", sign: "hat", is: "yes" },
      ],
    },
  });
  const { folder } = moduleOf(t, [
    lesson(
      [
        step({
          view: { scene: "signs", moves: [], hidden: columns, parts: ["A"] },
          hint: { handle: "highlight", arguments: { parts: ["B"] } },
          marks: { places: [{ place: "C", mark: "cross_out" }], otherwise: "No." },
        }),
        step({ view: { scene: "signs", moves: [], hidden: ["A"] } }),
        step({ view: { scene: "signs", moves: [], hidden: ["Z"] } }),
        step({
          view: { scene: "signs", moves: [], hidden: ["col:horns"], parts: ["cell:A:horns"] },
        }),
        step({
          view: { scene: "signs", moves: [], hidden: columns },
          marks: { places: [{ place: "cell:B:hat", mark: "tick" }], otherwise: "No." },
        }),
        step({ view: { scene: "signs", moves: [], parts: ["cell:A:hat"] } }),
      ],
      { signs: { scene: twoColumns, key: ["B"] } },
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 step 2: widget.hidden",
    "lessons/signs.yaml segment 1 step 3: widget.hidden",
    "lessons/signs.yaml segment 1 step 4: widget.parts",
    "lessons/signs.yaml segment 1 step 5: widget.parts",
  ]);
  const cards = await widgets.kind("cards");
  const hidesAll: Widgets = {
    version: widgets.version,
    kind: async (name) =>
      name === "cards" && cards
        ? { ...cards, parts: (_scene, hidden = []) => (hidden.length > 0 ? [] : [{ id: "A" }]) }
        : undefined,
  };
  const bare = moduleOf(t, [
    lesson([step({ view: { scene: "signs", moves: [], hidden: ["A"] } })]),
  ]);
  assert.deepEqual(rules(await checkModule(bare.folder, hidesAll, sums)), [
    "lessons/signs.yaml segment 1 step 1: widget.hidden",
  ]);
});

/** Four cards under a table of two columns, horns and hat, whose cells a tap of tick fills. */
const twoColumns = {
  signs: {
    scene: scene({
      table: {
        columns: [
          { id: "horns", label: "horns", sign: "horns", is: "yes" },
          { id: "hat", label: "hat", sign: "hat", is: "yes" },
        ],
      },
    }),
    key: ["B"],
  },
};
const HORNS = ["cell:A:horns", "cell:B:horns"];
const tickHorns = step({
  marks: {
    tap: "tick",
    tap_on: HORNS,
    places: [{ place: "cell:B:horns", mark: "tick" }],
    otherwise: "No.",
  },
});

test("a step hides what a later step of its stage taps and the kind hides, alone or with another, but what it names itself", async (t) => {
  const { folder } = moduleOf(t, [
    lesson(
      [
        step({ stage: "riddle" }),
        step(),
        step({ view: { scene: "signs", moves: [], hidden: ["col:horns"] } }),
        step({ view: { scene: "signs", moves: [], parts: ["cell:A:horns"] } }),
        tickHorns,
      ],
      twoColumns,
    ),
  ]);
  const findings = await checkModule(folder, widgets, sums);
  assert.deepEqual(rules(findings), ["lessons/signs.yaml segment 1 step 2: widget.hide-later"]);
  const elsewhere = moduleOf(t, [
    lesson([step(), { ...tickHorns, view: { scene: "other", moves: [] } }], {
      ...twoColumns,
      other: twoColumns.signs,
    }),
  ]);
  assert.deepEqual(await checkModule(elsewhere.folder, widgets, sums), []);
  assert.match(
    findings[0]!.message,
    /shows cell:A:horns \(with col:horns\), cell:B:horns \(with col:horns\), which step 5 takes/,
  );
});

test("shown.yaml keeps parts for a fork or a step's own moves, and an entry that keeps nothing is refused", async (t) => {
  const { folder } = moduleOf(t, [
    lesson(
      [step({ fork: { options: [{ text: "B", right: true }, { text: "C" }] } }), step(), tickHorns],
      twoColumns,
    ),
  ]);
  const at = (n: number) => `lessons/signs.yaml segment 1 step ${n}`;
  const shown: Shown[] = [
    { module: "module", step: at(1), parts: HORNS, why: "fork" },
    { module: "module", step: at(2), parts: [...HORNS, "D"], why: "move" },
    { module: "module", step: at(3), parts: ["A"], why: "fork" },
    { module: "module", step: at(9), parts: ["A"], why: "fork" },
    { module: "another", step: at(2), parts: ["A"], why: "fork" },
  ];
  const findings = await checkModule(folder, widgets, sums, false, shown);
  const unread = moduleOf(t, [
    lesson([step({ view: { scene: "signs", moves: [{ fly: true }] } }), tickHorns], twoColumns),
  ]);
  assert.deepEqual(
    rules(await checkModule(unread.folder, widgets, sums, false, [{ ...shown[0]!, why: "move" }])),
    [
      "lessons/signs.yaml segment 1 step 1 view.moves move 1: widget.moves",
      "lessons/signs.yaml segment 1 step 1: widget.shown",
    ],
  );
  assert.deepEqual(
    findings.map((f) => `${f.where}: ${f.rule}: ${f.message}`),
    [
      `${at(2)}: widget.shown: shown.yaml keeps parts for the own moves of a step that expects no state`,
      `${at(3)}: widget.shown: shown.yaml keeps parts for the fork of a step with none`,
      `${at(2)}: widget.shown: shown.yaml keeps D, which the step would not show against the rule`,
      `${at(3)}: widget.shown: shown.yaml keeps A, which the step would not show against the rule`,
      `${at(9)}: widget.shown: shown.yaml keeps A, which the step would not show against the rule`,
    ],
  );
});

test("shown.yaml is read as a list of entries, none with no file, and a bad entry stops the gate", (t) => {
  assert.ok(Array.isArray(readShown()));
  const root = temporary(t);
  assert.deepEqual(readShown(join(root, "none.yaml")), []);
  const file = join(root, "shown.yaml");
  writeFileSync(file, "module: olympiad-tasks-1\n");
  assert.throws(() => readShown(file), GateError);
  writeFileSync(file, "- {module: m, step: s, parts: [], why: fork}\n");
  assert.throws(() => readShown(file), /entry 1/);
  writeFileSync(file, "- {module: m, step: s, parts: [a], why: tap}\n");
  assert.throws(() => readShown(file), /entry 1/);
  writeFileSync(file, "- {module: m, step: s, parts: [a], why: fork}\n".repeat(2));
  assert.throws(() => readShown(file), /entry 2: a second entry/);
  writeFileSync(file, "- {module: m, step: s, parts: [a], why: move}\n");
  assert.deepEqual(readShown(file), [{ module: "m", step: "s", parts: ["a"], why: "move" }]);
});

test("count-objects with no parts hidden on the steps of its key before the tap is refused", async (t) => {
  const folder = join(temporary(t), "olympiad-tasks-1");
  cpSync(join(ROOT, "modules", "olympiad-tasks-1"), folder, { recursive: true });
  const file = join(folder, "lessons", "count-objects.yaml");
  const lesson = parse(readFileSync(file, "utf8"));
  const steps = lesson.segments[0].interactive.walkthrough.steps as {
    view: { hidden?: string[] };
  }[];
  const bare = steps.flatMap((s, at) => (s.view.hidden?.includes("n3") ? [at + 1] : []));
  for (const at of bare) delete steps[at - 1]!.view.hidden;
  writeFileSync(file, stringify(lesson));
  assert.ok(bare.length > 0);
  assert.deepEqual(
    rules(await checkModule(folder, widgets, sums, false, readShown())),
    bare.map((at) => `lessons/count-objects.yaml segment 1 step ${at}: widget.hide-later`),
  );
});

test("a state that is none, one never reached, one that meets no goal, and a step's own wrong key are refused", async (t) => {
  const tapped = { scene: scene({ choose: { from: ["cards"] } }), key: ["B"] };
  const own = {
    signs: {
      all: [
        { sign: "horns", not: "yes" },
        { sign: "hat", not: "yes" },
      ],
    },
  };
  const { folder } = moduleOf(t, [
    lesson(
      [
        step({
          view: { scene: "signs", moves: [] },
          state: { state: { chosen: "B" }, otherwise: "No." },
        }),
        step({
          view: { scene: "signs", moves: [] },
          state: { state: { chosen: ["B"] }, otherwise: "No." },
        }),
        step({
          view: { scene: "signs", moves: [] },
          state: {
            state: { chosen: ["B"] },
            wrong: [{ state: { picked: 1 }, text: "No." }],
            otherwise: "No.",
          },
        }),
        step({
          view: { scene: "tapped", moves: [] },
          state: { state: { chosen: ["A"] }, otherwise: "No." },
        }),
        step({
          view: { scene: "tapped", moves: [] },
          state: { state: { chosen: ["D"] }, goal: own, key: ["C"], otherwise: "No." },
        }),
        step({
          view: { scene: "tapped", moves: [] },
          state: { state: { chosen: ["D"] }, goal: { what: 1 }, key: ["D"], otherwise: "No." },
        }),
      ],
      { signs: { scene: scene(), key: ["B"] }, tapped },
    ),
  ]);
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1 step 1: widget.state",
    "lessons/signs.yaml segment 1 step 2: widget.state",
    "lessons/signs.yaml segment 1 step 2: widget.state",
    "lessons/signs.yaml segment 1 step 3: widget.state",
    "lessons/signs.yaml segment 1 step 4: widget.state",
    "lessons/signs.yaml segment 1 step 5 state.key: widget.key",
    "lessons/signs.yaml segment 1 step 6 state.goal: widget.scene",
  ]);
});

test("each state of also_right is held to the kind as the state expected, and none is wrong as well", async (t) => {
  // Three rings, of which A went down against B: C is ordinary, and weighed with either it finds the odd one.
  const made = { left: [1], right: [2], tilt: "left" };
  const rings = {
    alike: { look: { picture: "ring" }, letters: ["A", "B", "C"], odd: "unknown", log: 2 },
    goal: { possible: 1 },
  };
  const found = (left: number, right: number) => ({
    left: [left],
    right: [right],
    weighed: true,
    log: [made, { left: [left], right: [right], tilt: "level" }],
  });
  const laid = { left: [3], right: [1], weighed: false, log: [made] };
  const tipped = { ...found(2, 3), log: [made, { left: [2], right: [3], tilt: "left" }] };
  const words = (...states: object[]) => states.map((state) => ({ state, text: "No." }));
  const { folder } = moduleOf(t, [
    lessonOn(
      "rings",
      "balance",
      { kind: "balance", scene_schema: 1, scenes: { box: { scene: rings, key: 2 } } },
      [
        // Another letter and the pans changed over settle it too, each proved by the solver.
        stateStep("box", found(3, 1), {
          also_right: [found(2, 3), found(3, 2), found(1, 3)],
          wrong: words(laid),
        }),
        // Laid and not weighed settles nothing.
        stateStep("box", found(3, 1), { also_right: [found(2, 3), laid] }),
        // The balance answers against the learner, and never tips so.
        stateStep("box", found(3, 1), { also_right: [tipped] }),
        // No state of the kind at all.
        stateStep("box", found(3, 1), { also_right: [{ left: 1 }] }),
        // Words for a state that is right never come, whichever list has it.
        stateStep("box", found(3, 1), {
          also_right: [found(2, 3)],
          wrong: words(found(2, 3), laid, found(3, 1)),
        }),
      ],
    ),
  ]);
  const at = "lessons/rings.yaml segment 1 step";
  const all = await checkModule(folder, widgets, sums);
  assert.deepEqual(
    all.map((f) => `${f.where}: ${f.rule}: ${f.message.replace(/\{.*\}/, "…")}`),
    [
      `${at} 2: widget.state: the state … meets no goal of its step`,
      `${at} 3: widget.state: the scene box never reaches the state …`,
      `${at} 3: widget.state: the state … meets no goal of its step`,
      `${at} 4: widget.state: no state of the kind: …`,
      `${at} 5: widget.state: the wrong state … is one the step takes as right, so its words never come`,
      `${at} 5: widget.state: the wrong state … is one the step takes as right, so its words never come`,
    ],
  );
  assert.ok(all[0]!.message.includes(JSON.stringify(packaged(laid))));
  assert.ok(all[4]!.message.includes(JSON.stringify(packaged(found(2, 3)))));
  assert.ok(all[5]!.message.includes(JSON.stringify(packaged(found(3, 1)))));
});

test("a part is read as its package writes it, the members of each object by the UTF-16 code units of their names", () => {
  assert.equal(
    JSON.stringify(
      packaged({ b: [{ d: 1, c: null }, "z", "a"], "\uff5e": 1, "\u{1f600}": 2, a: "" }),
    ),
    '{"a":"","b":[{"c":null,"d":1},"z","a"],"\u{1f600}":2,"\uff5e":1}',
  );
});

test("a state lists a pan's things as the widget reports them for the packaged scene, not in the YAML's order", async (t) => {
  // The names stand here in the opposite of the order the package gives them.
  const swapped = {
    things: { melon: { picture: "melon" }, apple: { picture: "apple" } },
    balances: [
      { left: [{ thing: "melon" }], right: [{ thing: "apple", count: 3 }], tilt: "level" },
    ],
    moves: ["swap"],
    goal: { count: "apple", as: [{ thing: "melon", count: 2 }] },
  };
  const beside = {
    count: "apple",
    as: [{ thing: "melon", count: 2 }],
    beside: [{ thing: "melon" }],
  };
  const [melon, apples] = [
    { thing: "melon", count: 1 },
    { thing: "apple", count: 3 },
  ];
  const of = (...asked: object[]) => ({ balances: [{ left: [melon], right: [apples] }], asked });
  const [reported, written] = [of(apples, melon), of(melon, apples)];
  const both = of({ thing: "apple", count: 6 });
  const wrong = (state: object) => ({ wrong: [{ state, text: "Swap the other one too." }] });
  const { folder } = moduleOf(t, [
    lessonOn(
      "scales",
      "balance",
      { kind: "balance", scene_schema: 1, scenes: { key: { scene: swapped, key: [6] } } },
      [
        stateStep("key", reported, { goal: beside, key: [3] }),
        stateStep("key", both, wrong(reported)),
        stateStep("key", written, { goal: beside, key: [3] }),
        stateStep("key", both, wrong(written)),
        // A state's schema may let a member the kind does not write through, which no state equals.
        stateStep("key", { ...both, note: 1.5 }, wrong({ ...written, note: 1.5 })),
      ],
    ),
  ]);
  const found = await checkModule(folder, widgets, sums);
  assert.deepEqual(rules(found), [
    "lessons/scales.yaml segment 1 step 3: widget.state",
    "lessons/scales.yaml segment 1 step 3: widget.state",
    "lessons/scales.yaml segment 1 step 4: widget.state",
    "lessons/scales.yaml segment 1 step 5: widget.state",
    "lessons/scales.yaml segment 1 step 5: widget.state",
  ]);
  assert.match(found[0]!.message, /never reaches the state/);
  assert.match(found[1]!.message, /meets no goal/);
  assert.match(found[2]!.message, /never reaches the wrong state/);
  for (const at of [0, 2]) {
    const told = found[at]!.message.split(": the widget reports ")[1]!;
    assert.deepEqual(JSON.parse(told), reported);
  }
});

test("a state of what a learner writes, which no search reaches, is held to the goal that names it alone", async (t) => {
  const sheet = {
    rows: 2,
    cols: 2,
    things: { drum: { picture: "drum" }, boat: { picture: "boat" }, bell: { picture: "bell" } },
    holds: { A1: "drum", B1: "boat", B2: "bell" },
  };
  const goal = { thing_at: { from: "drum", go: ["down", "right"] } };
  const strip = { from: "A1", arrows: [null, null], box: ["up", "down", "left", "right"] };
  const written = { strip_end: { written: ["down", "right"] } };
  const filled = (second: string) => ({ "1": "down", "2": second });
  const at = (scene: string, state: object, own: object, key: unknown) =>
    stateStep(scene, state, { goal: own, key });
  const scenes = {
    strip: { scene: { sheet, view: "flat", operations: { strip }, goal }, key: ["thing-bell"] },
    way: {
      scene: { sheet, view: "flat", operations: { path: { from: "A1" } }, goal },
      key: ["thing-bell"],
    },
    written: {
      scene: { sheet, view: "flat", operations: { strip }, goal: written },
      key: ["thing-bell"],
    },
  };
  const strip2 = { marks: {}, strip_at: 2, strip_filled: filled("right") };
  const cells = lessonOn("cells", "positions", { kind: "cells", scene_schema: 3, scenes }, [
    at("strip", strip2, written, ["thing-bell"]),
    at("strip", { marks: {}, strip_at: 1, strip_filled: filled("right") }, written, ["thing-bell"]),
    at("way", { marks: {}, path: ["A1", "B1"] }, { path_to: { cell: "B1" } }, 1),
    at("way", { marks: {}, path: ["A1", "B2", "B1"] }, { path_to: { cell: "B1" } }, 1),
    // A goal no state of the search meets, which names nothing written: a jump is refused.
    at("way", { marks: {}, path: ["A1", "B2"] }, goal, ["thing-bell"]),
    stateStep("written", strip2),
  ]);
  assert.deepEqual(await gistsOf(t, cells), [
    "lessons/cells.yaml segment 1 step 2: widget.state: meets no goal",
    "lessons/cells.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/cells.yaml segment 1 step 4: widget.state: meets no goal",
    "lessons/cells.yaml segment 1 step 5: widget.state: never reaches",
    "lessons/cells.yaml segment 1 step 5: widget.state: meets no goal",
  ]);
});

test("a wall filled place by place, which the search of sums never plays, is reached by its fills played from the start", async (t) => {
  // The search of sums fills the "?" alone, so a wall filled brick by brick is in no graph.
  const wall = {
    wall: [[15], [null, null], [2, "?", 7]],
    box: [2, 3, 4, 5, 6, 7, 9, 10, 12],
    choose: false,
    goal: { value: "brick-1-2" },
  };
  const filled = (fills: object, chosen: number | null = null) => ({ filled: fills, chosen });
  const wallOf = (under: number, left: number, right: number) =>
    filled({ "brick-1-2": under, "brick-2-1": left, "brick-2-2": right });
  const at = (state: object, own: object, key: unknown) =>
    stateStep("wall", state, { goal: own, key });
  const full = { fill: true };
  const scenes = { wall: { scene: wall, key: 3 } };
  const lessonOfWall = lessonOn(
    "wall",
    "number-puzzles",
    { kind: "sums", scene_schema: 1, scenes },
    [
      at(wallOf(5, 7, 12), { fill: { "brick-1-2": 5 } }, [5, 7, 12]),
      at(wallOf(3, 5, 10), full, [3, 5, 10]),
      // Reached, and held to its own goal still: the right brick is not 3 and 7.
      at(wallOf(3, 5, 12), full, [3, 5, 10]),
      // A card chosen on a scene that takes no choice, a fill of a brick given and a number the box
      // lacks are laid by no fill.
      at(filled({ "brick-1-2": 3, "brick-2-1": 5, "brick-2-2": 10 }, 3), full, [3, 5, 10]),
      at(
        filled({ "brick-1-1": 2, "brick-1-2": 3, "brick-2-1": 5, "brick-2-2": 10 }),
        full,
        [3, 5, 10],
      ),
      at(wallOf(3, 5, 11), full, [3, 5, 10]),
      // A wall with no member of its fills at all, which the widget never reports.
      at({ chosen: null }, full, [3, 5, 10]),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfWall), [
    "lessons/wall.yaml segment 1 step 3: widget.state: meets no goal",
    "lessons/wall.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/wall.yaml segment 1 step 5: widget.state: never reaches",
    "lessons/wall.yaml segment 1 step 6: widget.state: never reaches",
    "lessons/wall.yaml segment 1 step 6: widget.state: meets no goal",
    "lessons/wall.yaml segment 1 step 7: widget.state: never reaches",
    "lessons/wall.yaml segment 1 step 7: widget.state: meets no goal",
  ]);
});

test("a product of letters filled, its result taken apart, which the search of sums never plays, is reached by its button and its fills", async (t) => {
  const product = {
    product: {
      factors: [
        ["A", "B"],
        ["C", "B"],
      ],
      result: ["D", "D", "D"],
      apart: true,
      smaller: 1,
    },
    box: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    choose: false,
    goal: { fill: true },
  };
  const state = ([a, b, c, d]: readonly number[], apart: boolean) => ({
    filled: {
      "cell-1-2": a,
      "cell-1-1": b,
      "cell-2-2": c,
      "cell-2-1": b,
      "cell-3-3": d,
      "cell-3-2": d,
      "cell-3-1": d,
    },
    chosen: null,
    apart,
  });
  const right = state([2, 7, 3, 9], true);
  const scenes = { product: { scene: product, key: [2, 7, 3, 7, 9, 9, 9] } };
  const lessonOfProduct = lessonOn(
    "product",
    "missing-digits",
    { kind: "sums", scene_schema: 1, scenes },
    [
      stateStep(
        "product",
        { filled: {}, chosen: null, apart: true },
        { goal: { apart: true }, key: 1 },
      ),
      stateStep("product", right),
      stateStep("product", state([2, 7, 3, 9], false)),
      // Reached, and the first factor is the larger one.
      stateStep("product", state([3, 7, 2, 9], true)),
      // One letter with two digits, which no fill lays.
      stateStep("product", { ...right, filled: { ...right.filled, "cell-3-1": 8 } }),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfProduct), [
    "lessons/product.yaml segment 1 step 4: widget.state: meets no goal",
    "lessons/product.yaml segment 1 step 5: widget.state: never reaches",
  ]);
});

test("copies kept out of the count's order, which the search of dots never plays, are reached by their picks and keeps played from the start", async (t) => {
  // The search of dots keeps the figures of the count in its order alone, small ones first.
  const triangle = {
    points: { T: [6, 0], A: [0, 9], P: [4, 9], Q: [8, 9], B: [12, 9] },
    lines: [
      ["T", "A"],
      ["T", "P"],
      ["T", "Q"],
      ["T", "B"],
      ["A", "P", "Q", "B"],
    ],
    box: [3, 5, 6, 7],
    operations: { pick: {}, keep: {} },
    goal: { count: { of: "triangle" } },
  };
  const at = (picked: number[], kept: number[][], chosen?: number) =>
    chosen === undefined
      ? stateStep("triangle", { picked, kept })
      : stateStep("choosing", { picked, kept, chosen });
  const pairs = [
    [1, 2],
    [2, 3],
  ];
  const scenes = {
    triangle: { scene: triangle, key: 6 },
    choosing: { scene: { ...triangle, operations: { pick: {}, keep: {}, choose: {} } }, key: 6 },
  };
  const lessonOfCopies = lessonOn(
    "copies",
    "figure-counting",
    { kind: "dots", scene_schema: 1, scenes },
    [
      // Every triangle, a piece shaded besides: met, and reached by the search too.
      at([2], [[1], [1, 2], [1, 2, 3], [2], [2, 3], [3]]),
      // The pairs alone and a piece shaded: reached by their picks and keeps, and no goal met.
      at([3], pairs),
      // Copies in an order the widget never reports, and a piece the drawing lacks.
      at([], pairs.toReversed()),
      at([], [[4]]),
      // The pairs alone beside the count chosen: reached by the choice played after them.
      at([], pairs, 6),
      // A scene that keeps reports its pieces shaded and its copies both: a state that lacks either
      // is none it reports, whatever its copies.
      stateStep("triangle", { picked: [1] }),
      stateStep("triangle", { kept: pairs }),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfCopies), [
    "lessons/copies.yaml segment 1 step 2: widget.state: meets no goal",
    "lessons/copies.yaml segment 1 step 3: widget.state: never reaches",
    "lessons/copies.yaml segment 1 step 3: widget.state: meets no goal",
    "lessons/copies.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/copies.yaml segment 1 step 4: widget.state: meets no goal",
    "lessons/copies.yaml segment 1 step 6: widget.state: never reaches",
    "lessons/copies.yaml segment 1 step 6: widget.state: meets no goal",
    "lessons/copies.yaml segment 1 step 7: widget.state: never reaches",
    "lessons/copies.yaml segment 1 step 7: widget.state: meets no goal",
  ]);
});

test("a sheet of dots drawn apart, a triangle's height drawn and its top slid, which its search never plays, are reached by their moves", async (t) => {
  const box = [9, 12, 21];
  const sheet = {
    sheet: { across: 12, down: 9, cuts: [{ down: 4 }] },
    box,
    operations: { apart: {}, choose: {} },
    goal: { cut: { of: 1 } },
  };
  const triangle = {
    triangle: { base: 7, height: 6, tops: [3] },
    box: [21, 42],
    operations: { height: {}, choose: {} },
    goal: { area: {} },
  };
  const slid = { ...triangle, operations: { height: {}, slide: {}, choose: {} } };
  const scenes = {
    sheet: { scene: sheet, key: 9 },
    triangle: { scene: triangle, key: 21 },
    slid: { scene: slid, key: 21 },
  };
  const at = (apart: boolean, chosen: number | null) => stateStep("sheet", { apart, chosen });
  const lessonOfSheet = lessonOn("sheet", "lengths", { kind: "dots", scene_schema: 1, scenes }, [
    at(true, 9),
    at(false, 9),
    // Reached, and the goal not met; then a number the box lacks.
    at(true, null),
    at(true, 10),
    stateStep("triangle", { height: true, chosen: 21 }),
    // A sheet draws no height.
    stateStep("sheet", { height: true, chosen: 9 }),
    stateStep("slid", { height: true, top: 0, chosen: 21 }),
    stateStep("slid", { height: false, top: 7, chosen: 21 }),
    // The height drawn, the top where it stood.
    stateStep("slid", { height: true, top: 3, chosen: 21 }),
    // No place of the side across, and a triangle whose top stays.
    stateStep("slid", { height: false, top: 8, chosen: 21 }),
    stateStep("triangle", { height: false, top: 0, chosen: 21 }),
  ]);
  assert.deepEqual(await gistsOf(t, lessonOfSheet), [
    "lessons/sheet.yaml segment 1 step 3: widget.state: meets no goal",
    "lessons/sheet.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/sheet.yaml segment 1 step 4: widget.state: meets no goal",
    "lessons/sheet.yaml segment 1 step 6: widget.state: never reaches",
    "lessons/sheet.yaml segment 1 step 10: widget.state: never reaches",
    "lessons/sheet.yaml segment 1 step 11: widget.state: never reaches",
  ]);
});

test("a square filled square by square, which the search of cells never plays, is reached by its fills played from the start", async (t) => {
  // The search of cells fills the "?" alone and tries no candidates, so a square filled whole is in
  // no graph.
  const square = {
    sheet: {
      rows: 3,
      cols: 3,
      things: { owl: { picture: "owl" }, fox: { picture: "fox" }, rabbit: { picture: "rabbit" } },
      holds: { A1: "owl", A2: "fox", B3: "owl", C1: "rabbit" },
      asked: "B2",
    },
    view: "flat",
    operations: { fill: { box: ["owl", "fox", "rabbit"] }, candidates: {} },
    goal: { latin: {} },
  };
  const at = (filled: object, shown: string | null = null) =>
    stateStep("square", { marks: {}, filled, candidates_at: shown });
  const whole = { A3: "rabbit", B1: "fox", B2: "rabbit", C2: "owl", C3: "fox" };
  const scenes = { square: { scene: square, key: ["thing-rabbit"] } };
  const lessonOfSquare = lessonOn(
    "square",
    "rows-and-columns",
    { kind: "cells", scene_schema: 3, scenes },
    [
      // Every empty square filled: reached by its fills, and the goal met.
      at(whole),
      // The candidates of a square shown before the fills, which a fill keeps.
      at(whole, "C3"),
      // A thing twice in a row is no refusal: reached, and no goal met.
      at({ B1: "owl", B2: "rabbit" }),
      // A square the sheet gives, a thing out of the row of options and no square of the sheet are filled by
      // no move, whether or not the rabbit on the "?" meets the goal.
      at({ A1: "fox", B2: "rabbit" }),
      at({ B2: "bell" }),
      at({ D1: "owl", B2: "rabbit" }),
      // A state with no member of its fills at all, which the widget never reports.
      stateStep("square", { marks: {}, candidates_at: null }),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfSquare), [
    "lessons/square.yaml segment 1 step 3: widget.state: meets no goal",
    "lessons/square.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/square.yaml segment 1 step 5: widget.state: never reaches",
    "lessons/square.yaml segment 1 step 5: widget.state: meets no goal",
    "lessons/square.yaml segment 1 step 6: widget.state: never reaches",
    "lessons/square.yaml segment 1 step 7: widget.state: never reaches",
    "lessons/square.yaml segment 1 step 7: widget.state: meets no goal",
  ]);
});

test("heaps off the one line the search of boxes tries are reached by their things given from the fullest box", async (t) => {
  // The search gives only the next thing toward 1, 6, 7, 8 and 9.
  const example = {
    heaps: { total: 31, boxes: 5 },
    moves: ["give"],
    goal: { fullest: "least" },
  };
  const at = (heaps: number[]) => stateStep("example", { heaps });
  const scenes = { example: { scene: example, key: 9 } };
  const lessonOfHeaps = lessonOn(
    "heaps",
    "sure-to-get",
    { kind: "boxes", scene_schema: 1, scenes },
    [
      at([1, 6, 7, 8, 9]),
      at([4, 5, 6, 7, 9]),
      // Laid by the learner, and not the example: two boxes alike.
      at([4, 5, 7, 7, 8]),
      // More than the things there are, a box fuller than the next, and too few boxes.
      at([5, 6, 7, 8, 9]),
      at([5, 4, 6, 7, 9]),
      at([6, 7, 8, 10]),
      stateStep("example", { chosen: null }),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfHeaps), [
    "lessons/heaps.yaml segment 1 step 3: widget.state: meets no goal",
    "lessons/heaps.yaml segment 1 step 4: widget.state: never reaches",
    "lessons/heaps.yaml segment 1 step 4: widget.state: meets no goal",
    "lessons/heaps.yaml segment 1 step 5: widget.state: never reaches",
    "lessons/heaps.yaml segment 1 step 5: widget.state: meets no goal",
    "lessons/heaps.yaml segment 1 step 6: widget.state: never reaches",
    "lessons/heaps.yaml segment 1 step 6: widget.state: meets no goal",
    "lessons/heaps.yaml segment 1 step 7: widget.state: never reaches",
    "lessons/heaps.yaml segment 1 step 7: widget.state: meets no goal",
  ]);
});

test("the parts a step names are those of the state its view lays, as a tree lays a node only once its parent is grown", async (t) => {
  // A tree lays a leaf only once its ride is grown, so the parts of tree follow the state.
  const trips = {
    things: {
      bus: { picture: "bus" },
      ship: { picture: "ship" },
      kite: { picture: "kite" },
      drum: { picture: "drum" },
    },
    levels: [
      { label: "Go by", things: ["bus", "ship"] },
      { label: "Take", things: ["kite", "drum"] },
    ],
    options: [
      { id: "2", label: "2" },
      { id: "4", label: "4" },
    ],
    moves: ["grow"],
    goal: { ways: { ask: "count" } },
  };
  const grownBus = [{ grow: "bus" }];
  const cross = (places: object[], tapOn = ["bus.kite", "bus.drum"]) => ({
    tap: "cross_out",
    tap_on: tapOn,
    places,
    otherwise: "No.",
  });
  const lessonOfTrips = lessonOn(
    "trips",
    "enumeration",
    {
      kind: "tree",
      scene_schema: 1,
      scenes: { trips: { scene: trips, key: 4 } },
    },
    [
      // The bus grown by the view: its leaves are parts, to hint at and to tap.
      step({
        view: { scene: "trips", moves: grownBus },
        hint: { handle: "highlight", arguments: { parts: ["bus.kite", "bus.drum"] } },
        marks: cross([{ place: "bus.drum", mark: "cross_out" }]),
      }),
      // The bus not grown: no leaf of it is laid, whatever the step names.
      step({
        view: { scene: "trips", moves: [] },
        hint: { handle: "highlight", arguments: { parts: ["bus.kite"] } },
      }),
      // A leaf laid that the tap takes is one tap_on names: the tap rests on the state, too. A stage
      // of its own, as the crosses of the first step would stay fixed on its stage.
      step({
        stage: "box",
        view: { scene: "trips", moves: grownBus },
        marks: cross([{ place: "bus.drum", mark: "cross_out" }], ["bus.kite"]),
      }),
      // A move of the view refused: the refusal is the finding, not each leaf the step names.
      step({
        stage: "fork",
        view: { scene: "trips", moves: [{ grow: "boat" }] },
        hint: { handle: "highlight", arguments: { parts: ["bus.kite"] } },
        marks: cross([{ place: "bus.drum", mark: "cross_out" }], ["bus.kite"]),
      }),
    ],
  );
  assert.deepEqual(await gistsOf(t, lessonOfTrips), [
    "lessons/trips.yaml segment 1 step 2: widget.parts: hint names bus.kite, which is no part of the scene trips",
    "lessons/trips.yaml segment 1 step 3: widget.parts: marks expect a tap on bus.drum, which tap_on does not name",
    'lessons/trips.yaml segment 1 step 4 view.moves move 1: widget.moves: the move {"grow":"boat"} is refused: no-node',
  ]);
});

test("a task whose key the proof does not map to, with no goal, or a walkthrough's scene, by any goal, is refused", async (t) => {
  const walkthrough = scene({ table: undefined });
  const { folder } = moduleOf(
    t,
    [lesson([step()], { signs: { scene: walkthrough, key: ["B"] } })],
    [
      choiceTask("wrong-key", "A"),
      choiceTask("no-goal", "A", scene({ goal: undefined })),
      choiceTask("shown", "B", walkthrough),
      choiceTask("unread", "A", { groups: 1 }),
      choiceTask("other-goal", "D", { ...walkthrough, goal: NEITHER }),
      {
        ...choiceTask("two-items"),
        items: [...choiceTask("two-items").items, ...choiceTask("two-items", "A").items],
      },
    ],
  );
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "tasks/no-goal.yaml: widget.key",
    "tasks/other-goal.yaml: widget.reach",
    "tasks/shown.yaml: widget.reach",
    "tasks/two-items.yaml item 2: widget.task-key",
    "tasks/unread.yaml: widget.scene",
    "tasks/wrong-key.yaml: widget.task-key",
  ]);
});

test("the scene vectors of a task answered by its state are written, then held to what the gate writes", async (t) => {
  const { folder } = moduleOf(t, [], [stateTask("tap-b")]);
  rmSync(join(folder, "scene-vectors"), { recursive: true });
  const file = join(folder, "scene-vectors", "tap-b.yaml");
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "tasks/tap-b.yaml: widget.scene-vectors",
  ]);
  assert.deepEqual(await checkModule(folder, widgets, sums, true), []);
  const written = readFileSync(file, "utf8");
  assert.match(written, /^# Written by tools\/widgets\/gate\.ts/);
  assert.match(written, /state: \{ chosen: \[ B \] \}\n {4}meets: true/);
  assert.match(written, /state: \{ chosen: \[\] \}\n {4}meets: false/);
  assert.deepEqual(await checkModule(folder, widgets, sums), []);
  writeFileSync(file, written.replace("meets: true", "meets: false"));
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "tasks/tap-b.yaml: widget.scene-vectors",
  ]);
});

test("a scene whose every state meets its goal, or none, gives no scene vectors", async () => {
  const cards = await widgets.kind("cards");
  assert.ok(cards);
  const never = scene();
  assert.deepEqual(sceneVectors(cards, "never", never), {
    why: "the kind solver finds no state that meets the goal and one that does not",
  });
  assert.match(
    (sceneVectors(cards, "unread", { groups: 1 }) as { why: string }).why,
    /builds no graph of the scene's states \(invalid\)/,
  );
  const { folder } = moduleOf(
    { after: () => {} },
    [],
    [{ ...stateTask("never"), widget: { kind: "cards", scene_schema: 1, scene: never } }],
  );
  const findings = rules(await checkModule(folder, widgets, sums));
  rmSync(join(folder, ".."), { recursive: true, force: true });
  assert.ok(findings.includes("tasks/never.yaml: widget.scene-vectors"), findings.join("\n"));
});

test("files of the kind not the release's, one the release lacks and a bundle of another schema are refused", async (t) => {
  const { folder } = moduleOf(
    t,
    [lesson([step()])],
    [
      {
        ...choiceTask("odd"),
        widget: { kind: "cards", scene_schema: 2, scene: choiceTask("odd").widget.scene },
      },
    ],
  );
  writeFileSync(join(folder, "widgets", "cards.html"), "<html></html>");
  rmSync(join(folder, "widgets", "cards.handles.json"));
  const lacking = new Map(sums);
  lacking.delete("cards.bundle.json");
  assert.deepEqual(rules(await checkModule(folder, widgets, lacking)), [
    "widgets/cards.html: widget.files",
    "widgets/cards.bundle.json: widget.files",
    "widgets/cards.handles.json: widget.files",
    "widgets/cards.bundle.json: widget.files",
  ]);
});

test("a kind the package has not is refused, and one whose parts the gate cannot read stops it", async (t) => {
  const { folder } = moduleOf(
    t,
    [
      {
        ...lesson([step()]),
        segments: [
          {
            interactive: {
              kind: "unicorns",
              scene_schema: 1,
              scenes: {},
              walkthrough: { steps: [] },
            },
          },
        ],
      },
    ],
    [{ ...choiceTask("odd"), widget: { kind: "Bad kind", scene_schema: 1, scene: {} } }],
  );
  assert.deepEqual(rules(await checkModule(folder, widgets, sums)), [
    "lessons/signs.yaml segment 1: widget.kind",
    "tasks/odd.yaml: widget.kind",
  ]);
  const unparsed = moduleOf(t, []);
  writeFileSync(join(unparsed.folder, "lessons", "broken.yaml"), "a: [b\n");
  await assert.rejects(checkModule(unparsed.folder, widgets, sums), GateError);
});

test("a package that gives no parts of a kind fails the gate, whatever the lesson names", async () => {
  const parts = () => [];
  assert.equal(await partsOfKind("1.2.3", "cards", async () => ({ parts })), parts);
  await assert.rejects(
    partsOfKind("1.2.3", "cards", async (entry) => {
      throw new Error(`no ${entry}`);
    }),
    (error: unknown) =>
      error instanceof GateError &&
      error.message ===
        "widgets 1.2.3: kinds/cards/parts does not load: no @altnovatrail/widgets/kinds/cards/parts",
  );
  await assert.rejects(
    partsOfKind("1.2.3", "cards", async () => ({ hiddenParts: parts })),
    /kinds\/cards\/parts exports no function parts$/,
  );
  // Every kind the package lays has them.
  for (const kind of readdirSync(join(ROOT, "node_modules", "@altnovatrail", "widgets", "kinds")))
    assert.equal(typeof (await widgets.kind(kind))?.parts, "function", kind);
});

test("the release's sums are read line by line, and the release is the one package.json pins", (t) => {
  assert.deepEqual(
    [...readSums(`${"a".repeat(64)}  x.html\n\n${"b".repeat(64)} *y.json\n`)],
    [
      ["x.html", "a".repeat(64)],
      ["y.json", "b".repeat(64)],
    ],
  );
  assert.throws(() => readSums("not a sum\n"), GateError);
  const root = temporary(t);
  assert.throws(() => readRelease(root, widgets), /no SHA256SUMS/);
  cpSync(join(ROOT, "widgets"), root, { recursive: true });
  assert.throws(
    () => readRelease(root, { ...widgets, version: "9.9.9" }),
    /lists no altnovatrail-widgets-9\.9\.9\.tgz/,
  );
  writeFileSync(join(root, "withdrawn-bundles.json"), '{"withdrawn":[]}');
  assert.throws(() => readRelease(root, widgets), /not the withdrawn-bundles\.json/);
});

test("the command says each finding and exits with 0, 1 or 2", async (t) => {
  const errors: string[] = [];
  const logs: string[] = [];
  t.mock.method(console, "error", (line: string) => errors.push(line));
  t.mock.method(console, "log", (line: string) => logs.push(line));
  assert.equal(await main([]), 2);
  assert.equal(await main(["--bogus", "x"]), 2);
  const good = moduleOf(t, [lesson([step()], { signs: { scene: scene(), key: ["B"] } })]);
  assert.equal(await main(["--release", good.release, good.folder], widgets), 0);
  assert.match(logs.at(-1)!, /accept it/);
  const bad = moduleOf(t, [lesson([step()], { signs: { scene: scene(), key: ["A"] } })]);
  assert.equal(await main(["--release", bad.release, bad.folder], widgets), 1);
  assert.match(errors.at(-1)!, /widget\.key/);
  const shownFile = join(temporary(t), "shown.yaml");
  writeFileSync(shownFile, "- {module: gone, step: s, parts: [a], why: fork}\n");
  assert.equal(await main(["--release", good.release, good.folder], widgets, shownFile), 1);
  assert.match(errors.at(-1)!, /^shown\.yaml: s: widget\.shown: no module gone$/);
  const state = moduleOf(t, [], [stateTask("tap-b")]);
  assert.equal(await main(["--write", "--release", state.release, state.folder], widgets), 0);
  assert.equal(await main(["--release", join(state.release, "none"), state.folder], widgets), 2);
  assert.match(errors.at(-1)!, /^widgets gate: /);
  const thrower: Widgets = {
    version: widgets.version,
    kind: async () => {
      throw new Error("boom");
    },
  };
  await assert.rejects(main(["--release", state.release, state.folder], thrower), /boom/);
});
