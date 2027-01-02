// The review page in the browser: the list of the tasks with its filters, a task as the learner sees
// it and as the author judges it, and the author's verdict, which the server files. The interface
// speaks Russian, the author's language; the tasks' own texts stay as the module writes them.

const STATUS = {
  none: "без вердикта",
  good: "годится",
  fix: "исправить",
  drop: "выбросить",
  stale: "устарел",
};

const GATES = {
  G0: "схема",
  G1: "каталог",
  G2: "сцены",
  G3: "доказательство",
  G4: "подпись",
  G5: "чтение",
  G6: "варианты",
  G7: "формат",
  G8: "повторы",
  G9: "сложности",
  G10: "решение вслепую",
  G11: "оригинальность",
  G12: "картинки",
  G13: "баланс",
  G14: "автор",
  G15: "пределы",
  G16: "решение и картинка",
  G17: "помощь",
  G18: "типы",
};

const state = {
  list: null,
  current: null,
  task: null,
  order: [],
  tapped: new Set(),
  solved: false,
  busy: false,
};

const $ = (id) => document.getElementById(id);

/** An element with its attributes and children; text is always text, never markup. */
function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value === false || value === null || value === undefined) continue;
    if (name === "class") node.className = value;
    else if (name === "text") node.textContent = value;
    else node.setAttribute(name, value === true ? "" : String(value));
  }
  for (const child of children.flat())
    if (child !== null && child !== undefined && child !== false)
      node.append(typeof child === "string" ? document.createTextNode(child) : child);
  return node;
}

async function api(path, init) {
  const response = await fetch(path, init);
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = { error: `${response.status} ${response.statusText}` };
  }
  return { status: response.status, body };
}

function showProblems(lines) {
  const box = $("problems");
  box.hidden = lines.length === 0;
  box.textContent = lines.join("\n");
}

function percent(n) {
  return `${n}%`;
}

function filters() {
  return {
    topic: $("topic").value,
    status: $("status").value,
    findings: $("findings").checked,
    references: $("references").checked,
  };
}

function filtered() {
  if (!state.list) return [];
  const { topic, status, findings, references } = filters();
  return state.list.rows.filter(
    (row) =>
      (topic === "" || row.topic === topic) &&
      (status === "" || row.status === status) &&
      (!findings || row.findings > 0) &&
      (!references || row.reference),
  );
}

function counts(rows) {
  const out = { none: 0, good: 0, fix: 0, drop: 0, stale: 0 };
  for (const row of rows) out[row.status] += 1;
  return out;
}

function renderTotals() {
  const { rows, topics, module } = state.list;
  $("module").textContent = module ? `— ${module}` : "";
  const c = counts(rows);
  const references = rows.filter((row) => row.reference).length;
  $("totals").textContent =
    `${rows.length} задач, из них эталонов ${references}, в ${topics.length} темах: ` +
    `годится ${c.good}, исправить ${c.fix}, ` +
    `выбросить ${c.drop}, устарел ${c.stale}, без вердикта ${c.none}`;
}

function renderTopics() {
  const select = $("topic");
  const chosen = select.value;
  select.replaceChildren(el("option", { value: "", text: "Все темы" }));
  for (const topic of state.list.topics)
    select.append(
      el("option", {
        value: topic.topic,
        text: `${topic.topic} — ${topic.tasks}, эталонов ${topic.references} (годится ${topic.good})`,
      }),
    );
  select.value = state.list.topics.some((t) => t.topic === chosen) ? chosen : "";
}

function findingItem(finding) {
  return el(
    "li",
    { class: finding.failing ? "failing" : null },
    el("span", { class: "gate", text: `${finding.gate} ${GATES[finding.gate] ?? ""}` }),
    finding.message,
    finding.failing ? " — валит проверку" : "",
  );
}

/** A gate AI runs: its result on the task's present text, or none, and one an edit has voided. */
function aiItem({ gate, result, voided }) {
  const label = el("span", { class: "gate", text: `${gate} ${GATES[gate] ?? ""}` });
  if (result)
    return el(
      "li",
      { class: result.passed ? null : "failing" },
      label,
      `${result.passed ? "прошла" : "не прошла"} — ${result.agent}, ${result.date}`,
      result.note ? el("span", { class: "ai-note", text: result.note }) : null,
    );
  return el(
    "li",
    { class: "muted" },
    label,
    voided
      ? `итог ${voided.date} снят: задачу правили после него — прогоните ворота снова`
      : "итога ещё нет",
    voided?.note ? el("span", { class: "ai-note", text: voided.note }) : null,
  );
}

function renderTopicCard() {
  const card = $("topic-card");
  const { topic } = filters();
  const row = state.list.topics.find((t) => t.topic === topic);
  const pool = state.list.pool.filter((f) => f.topic === topic);
  const parts = [];
  if (row) {
    const target = row.picture_target === null ? "" : ` при цели ${percent(row.picture_target)}`;
    parts.push(
      el("p", {
        text: `Задач: ${row.tasks}, эталонов: ${row.references}, годится: ${row.good}, без замечаний: ${row.passed}`,
      }),
      el("p", { text: `С картинкой: ${percent(row.pictures)}${target}` }),
      el("p", { text: `Ответ читается с картинки: ${percent(row.read_off)}` }),
    );
  } else if (topic === "" && state.list.notes.length > 0) {
    parts.push(el("p", { class: "muted", text: "Что ворота не проверили:" }));
    for (const note of state.list.notes) parts.push(el("p", { class: "muted", text: note }));
  }
  if (pool.length > 0)
    parts.push(
      el("p", { text: topic === "" ? "Замечания о модуле:" : "Замечания о пуле темы:" }),
      el("ul", { class: "findings" }, pool.map(findingItem)),
    );
  card.replaceChildren(...parts);
  card.hidden = parts.length === 0;
}

function renderRows() {
  const rows = filtered();
  const list = $("rows");
  $("count").textContent = `В списке: ${rows.length}`;
  if (rows.length === 0) {
    list.replaceChildren(el("li", { class: "muted", text: "Нет задач с такими фильтрами." }));
    return;
  }
  list.replaceChildren(
    ...rows.map((row) =>
      el(
        "li",
        {},
        el(
          "button",
          {
            type: "button",
            "data-id": row.id,
            "aria-current": row.id === state.current ? "true" : "false",
          },
          el("span", { class: `badge ${row.status}`, text: STATUS[row.status] }),
          el(
            "span",
            { class: "id" },
            row.id,
            row.reference ? el("span", { class: "badge reference", text: "эталон" }) : null,
            row.olderIdea
              ? el("span", {
                  class: "badge older",
                  title: "Написана по старому замыслу темы",
                  text: "старый замысел",
                })
              : null,
          ),
          row.findings > 0
            ? el("span", {
                class: "badge findings",
                title: "Замечаний ворот",
                text: String(row.findings),
              })
            : el("span"),
          el("span", { class: "snippet", text: row.statement }),
        ),
      ),
    ),
  );
}

function renderList() {
  showProblems(state.list.problems);
  renderTotals();
  renderTopics();
  renderTopicCard();
  renderRows();
}

async function loadList() {
  const { status, body } = await api("/api/list");
  if (status !== 200) {
    showProblems([body.error ?? `Список не получен: ${status}`]);
    return false;
  }
  state.list = body;
  renderList();
  return true;
}

function skeleton() {
  $("task-view").replaceChildren(
    el("div", { class: "skeleton block paper" }),
    el("div", { class: "skeleton block" }),
  );
}

function figure(picture, caption) {
  const img = el("img", {
    src: picture.url,
    width: picture.width,
    height: picture.height,
    alt: picture.alt,
    class: "skeleton picture",
  });
  img.addEventListener("load", () => img.classList.remove("skeleton", "picture"));
  return el(
    "figure",
    {},
    img,
    el("figcaption", { "aria-hidden": "true" }, el("strong", { text: caption }), " ", picture.alt),
  );
}

function shuffled(n) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function field(root, name) {
  return root.querySelector(`[data-field="${name}"]`);
}

function renderOptions() {
  const root = $("task-view");
  const box = field(root, "options");
  const feedback = field(root, "feedback");
  const { options } = state.task;
  box.classList.toggle("solved", state.solved);
  box.replaceChildren(
    ...state.order.map((index, place) => {
      const option = options[index];
      const tapped = state.tapped.has(index);
      return el(
        "button",
        {
          type: "button",
          "data-option": index,
          class: tapped ? (option.key ? "right" : "wrong") : null,
          disabled: tapped || state.solved,
          "aria-keyshortcuts": String(place + 1),
        },
        el("span", { class: "n", "aria-hidden": "true", text: String(place + 1) }),
        option.text,
      );
    }),
  );
  if (state.solved) {
    feedback.className = "feedback right";
    feedback.textContent = "Верно.";
  }
}

function tap(index) {
  const option = state.task?.options[index];
  if (!option || state.solved || state.tapped.has(index)) return;
  state.tapped.add(index);
  const feedback = field($("task-view"), "feedback");
  if (option.key) state.solved = true;
  else {
    feedback.className = "feedback";
    feedback.textContent = option.says ?? "Неверно.";
  }
  renderOptions();
}

function shuffle() {
  state.order = shuffled(state.task.options.length);
  state.tapped = new Set();
  state.solved = false;
  const feedback = field($("task-view"), "feedback");
  feedback.className = "feedback";
  feedback.textContent = "";
  renderOptions();
}

/** What an option that gives its reason leans on, as the source records it, or nothing. */
function reasonOf({ reason }, i) {
  if (!reason) return [];
  const holds = reason.holds ? "верно" : "неверно";
  const proves = reason.proves ? "доказывает" : "не доказывает";
  return [[`Довод ${"ABCDE"[i]}`, `${reason.fact} — ${holds}, ${proves}`]];
}

function facts(list, entries) {
  list.replaceChildren(
    ...entries.flatMap(([name, value]) =>
      value === null || value === undefined || value === "" || value.length === 0
        ? []
        : [
            el("dt", { text: name }),
            el("dd", { text: Array.isArray(value) ? value.join(", ") : value }),
          ],
    ),
  );
}

function stateLine(task) {
  const verdict = task.verdict;
  if (task.status === "none") return "Вердикта ещё нет.";
  const said = verdict?.note ? `: ${verdict.note}` : "";
  if (task.status === "stale")
    return `Устарел: вердикт «${STATUS[verdict.verdict]}» от ${verdict.date} дан другому тексту задачи${said}. Посмотрите снова.`;
  return `Вердикт: ${STATUS[task.status]}, ${verdict.date}${said}.`;
}

function renderTask(task) {
  state.task = task;
  state.order = shuffled(task.options.length);
  state.tapped = new Set();
  state.solved = false;
  const root = $("task-view");
  root.replaceChildren($("task-template").content.cloneNode(true));
  field(root, "statement").textContent = task.statement;
  field(root, "pictures").replaceChildren(
    ...task.pictures.map((p) => figure(p, "Текст для тех, кто не видит картинку:")),
  );
  renderOptions();
  const answer = task.options.find((o) => o.key);
  facts(field(root, "facts"), [
    ["ID", task.id],
    ["Тема", task.topic],
    ["Файл", task.file],
    ["Вид", task.reference ? "эталон темы" : "задача пула"],
    [
      "Замысел",
      task.olderIdea ? "написана по старому замыслу темы: замысел с тех пор изменился" : null,
    ],
    ["Ключ", answer ? answer.text : null],
    ["Сложность", task.difficulty === null ? null : String(task.difficulty)],
    ["Тип", task.type],
    ["Неизвестное", task.unknown],
    ["Наводящий вопрос", task.leading_question],
    ["Случай попроще", task.simpler_case],
    ["Приёмы", task.techniques],
    ["Данные", task.facts],
    ...task.options.flatMap(reasonOf),
    ["Единицы", task.units],
    ["Утечки", task.leak_phrases],
    ["Написал", task.made ? `${task.made.agent}, ${task.made.date}` : null],
  ]);
  field(root, "traps").replaceChildren(
    ...task.options.map((option) =>
      el(
        "tr",
        { class: option.key ? "key" : null },
        el("td", { text: option.key ? `${option.text} — ключ` : option.text }),
        el("td", { text: option.trap ?? "—" }),
        el("td", { text: option.says ?? "—" }),
      ),
    ),
  );
  field(root, "solution").textContent = task.solution;
  field(root, "solution-pictures").replaceChildren(
    ...task.solutionPictures.map((p) => figure(p, "Подпись:")),
  );
  const { solver } = task;
  facts(field(root, "solver"), [
    ["Решатель", solver.name ?? "нет"],
    ["Ответ", solver.proved ? solver.answer : `не доказан${solver.why ? `: ${solver.why}` : ""}`],
    ["Прочитал", solver.reads],
  ]);
  const findings = [
    ...task.problems.map((message) => ({ gate: "", message: `Преобразователь: ${message}` })),
    ...task.findings,
  ];
  field(root, "findings").replaceChildren(
    ...(findings.length === 0
      ? [el("li", { class: "muted", text: "Ворота ничего не нашли." })]
      : findings.map(findingItem)),
  );
  field(root, "ai").replaceChildren(...task.ai.map(aiItem));
  const raw = field(root, "raw-box");
  raw.hidden = task.valid;
  if (!task.valid) {
    raw.open = true;
    field(root, "raw").textContent = JSON.stringify(task.raw, null, 2);
  }
  field(root, "state").textContent = stateLine(task);
  const note = field(root, "note");
  note.value = task.status === "fix" || task.status === "stale" ? (task.verdict?.note ?? "") : "";
  field(root, "verdict").querySelector('[data-action="good"]').disabled = !task.valid;
}

async function open(id, { keepSkeleton = false } = {}) {
  state.current = id;
  renderRows();
  if (id === null) {
    state.task = null;
    $("task-view").replaceChildren(el("p", { class: "muted", text: "В списке нет задач." }));
    return;
  }
  if (!keepSkeleton) skeleton();
  history.replaceState(null, "", `#${encodeURIComponent(id)}`);
  const { status, body } = await api(`/api/task/${encodeURIComponent(id)}`);
  if (state.current !== id) return;
  if (status !== 200) {
    $("task-view").replaceChildren(el("p", { class: "error", text: body.error }));
    return;
  }
  renderTask(body);
  document
    .querySelector(`#rows [data-id="${CSS.escape(id)}"]`)
    ?.scrollIntoView({ block: "nearest" });
}

function step(by) {
  const ids = filtered().map((row) => row.id);
  if (ids.length === 0) return;
  const at = ids.indexOf(state.current);
  const next = at < 0 ? 0 : Math.min(ids.length - 1, Math.max(0, at + by));
  if (ids[next] !== state.current) void open(ids[next]);
}

function showError(text) {
  const box = field($("task-view"), "error");
  if (!box) return;
  box.hidden = text === "";
  box.textContent = text;
}

function confirming(on) {
  const box = field($("task-view"), "confirm");
  if (!box) return;
  box.hidden = !on;
  if (on) box.querySelector('[data-action="drop-yes"]').focus();
}

async function submit(verdict) {
  const task = state.task;
  if (!task || state.busy) return;
  const note = field($("task-view"), "note").value.trim();
  if (verdict === "fix" && note === "") {
    showError("Напишите в заметке, что исправить.");
    field($("task-view"), "note").focus();
    return;
  }
  state.busy = true;
  const before = filtered().map((row) => row.id);
  try {
    const { status, body } = await api("/api/verdict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: task.id, digest: task.digest, verdict, note }),
    });
    if (status === 409) {
      renderTask(body.task);
      showError("Задача изменилась, пока страница её показывала. Посмотрите снова.");
      return;
    }
    if (status !== 200) {
      showError(body.error ?? `Вердикт не записан: ${status}`);
      return;
    }
    state.list = body.list;
    renderList();
    const after = new Set(filtered().map((row) => row.id));
    const at = before.indexOf(task.id);
    const next =
      before.slice(at + 1).find((id) => after.has(id)) ??
      (after.has(task.id) ? task.id : ([...after][0] ?? null));
    await open(next);
  } finally {
    state.busy = false;
  }
}

function onKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  const typing =
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement;
  if (event.key === "Escape") {
    confirming(false);
    $("keys").hidden = true;
    if (typing) target.blur();
    return;
  }
  if (typing) return;
  const actions = {
    j: () => step(1),
    k: () => step(-1),
    g: () => submit("good"),
    f: () => field($("task-view"), "note")?.focus(),
    d: () => confirming(true),
  };
  if (actions[event.key]) {
    event.preventDefault();
    if (state.task || event.key === "j" || event.key === "k") actions[event.key]();
    return;
  }
  if (/^[1-5]$/.test(event.key) && state.task) {
    const index = state.order[Number(event.key) - 1];
    if (index !== undefined) tap(index);
  }
}

function onClick(event) {
  const row = event.target.closest("#rows [data-id]");
  if (row) return open(row.dataset.id);
  const option = event.target.closest("[data-option]");
  if (option) return tap(Number(option.dataset.option));
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "good") void submit("good");
  else if (action === "drop") confirming(true);
  else if (action === "drop-yes") void submit("drop");
  else if (action === "drop-no") confirming(false);
  else if (action === "shuffle") shuffle();
}

function onSubmit(event) {
  event.preventDefault();
  void submit("fix");
}

/** What of a task an open page is drawn from again for: its text, its verdict and its pictures. */
function drawnFrom(task) {
  const pictures = [...(task?.pictures ?? []), ...(task?.solutionPictures ?? [])];
  return [task?.digest, task?.status, ...pictures.map((picture) => picture.url)].join(" ");
}

async function refresh() {
  if (!(await loadList()) || !state.current) return;
  const { status, body } = await api(`/api/task/${encodeURIComponent(state.current)}`);
  if (status === 200 && drawnFrom(body) !== drawnFrom(state.task)) renderTask(body);
}

async function start() {
  document.addEventListener("keydown", onKey);
  document.addEventListener("click", onClick);
  document.addEventListener("submit", onSubmit);
  for (const id of ["topic", "status", "findings", "references"])
    $(id).addEventListener("change", () => {
      renderTopicCard();
      renderRows();
      const ids = filtered().map((row) => row.id);
      if (!ids.includes(state.current)) void open(ids[0] ?? null);
    });
  $("keys-toggle").addEventListener("click", () => {
    const keys = $("keys");
    keys.hidden = !keys.hidden;
    $("keys-toggle").setAttribute("aria-expanded", String(!keys.hidden));
  });
  window.addEventListener("focus", refresh);
  if (!(await loadList())) return;
  const wanted = decodeURIComponent(location.hash.slice(1));
  const ids = filtered().map((row) => row.id);
  await open(ids.includes(wanted) ? wanted : (ids[0] ?? null), { keepSkeleton: true });
}

void start();
