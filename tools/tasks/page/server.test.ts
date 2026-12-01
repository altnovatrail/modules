import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { test } from "node:test";
import { digestOf, REVIEW, today } from "../review.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { gatedSource, sourceTask } from "../testing.ts";
import { argsOf, failed, HOST, logged, PORT, Reviewer, reviewServer, serve } from "./server.ts";

type Answer = { status: number; type: string; text: string; json: () => unknown; bytes: Buffer };

/** A server of the page over a source of balance, listening on a free port, closed after the test. */
async function served(
  t: { after: (fn: () => void) => void },
  tasks: SourceTask[] = [
    sourceTask(),
    sourceTask({
      id: "apple-pear",
      statement: "Which fruit is lighter?",
      question: { ask: "lightest" },
      key: 1,
    }),
  ],
) {
  const folders = gatedSource(t, { balance: tasks }, { approved: false });
  const reviewer = new Reviewer({ ...folders, day: () => "2026-12-01" });
  const server = reviewServer(reviewer, () => (server.address() as AddressInfo).port);
  await new Promise<void>((resolve) => server.listen(0, HOST, resolve));
  t.after(() => server.close());
  const port = (server.address() as AddressInfo).port;
  const ask = (
    path: string,
    options: { method?: string; body?: string; headers?: Record<string, string> } = {},
  ) =>
    new Promise<Answer>((resolve, reject) => {
      const req = request(
        { host: HOST, port, path, method: options.method ?? "GET", headers: options.headers },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (chunk: Buffer) => chunks.push(chunk));
          res.on("end", () => {
            const bytes = Buffer.concat(chunks);
            resolve({
              status: res.statusCode ?? 0,
              type: String(res.headers["content-type"]),
              text: bytes.toString("utf8"),
              json: () => JSON.parse(bytes.toString("utf8")),
              bytes,
            });
          });
        },
      );
      req.on("error", reject);
      req.end(options.body);
    });
  const post = (value: unknown, headers: Record<string, string> = {}) =>
    ask("/api/verdict", {
      method: "POST",
      body: typeof value === "string" ? value : JSON.stringify(value),
      headers: { "Content-Type": "application/json", ...headers },
    });
  return { ...folders, reviewer, port, ask, post };
}

test("the page is its HTML with every view, its style and its script", async (t) => {
  const { ask } = await served(t);
  const page = await ask("/");
  assert.equal(page.status, 200);
  assert.match(page.type, /^text\/html/);
  for (const part of [
    'lang="ru"',
    'id="topic"',
    'id="status"',
    'id="findings"',
    'id="rows"',
    'class="skeleton row"',
    'id="task-view"',
    'class="learner"',
    'data-field="options"',
    'class="author"',
    'data-field="traps"',
    'data-field="solver"',
    'data-field="findings"',
    'data-field="ai"',
    'data-action="good"',
    'data-action="fix"',
    'data-action="drop"',
    'data-action="drop-yes"',
    'data-field="note"',
  ])
    assert.ok(page.text.includes(part), part);
  assert.match((await ask("/page.css")).type, /^text\/css/);
  const script = await ask("/page.js");
  assert.match(script.type, /^text\/javascript/);
  assert.match(script.text, /Текст для тех, кто не видит картинку/);
  assert.equal((await ask("/nothing")).status, 404);
  assert.equal((await ask("/", { method: "PUT" })).status, 405);
});

test("the page answers only at its own address", async (t) => {
  const { ask, post } = await served(t);
  assert.equal((await ask("/api/list", { headers: { Host: "example.com" } })).status, 421);
  const local = await ask("/api/list", { headers: { Host: `localhost:${PORT}` } });
  assert.equal(local.status, 421, "another port is another server");
  const foreign = await post({}, { Origin: "http://example.com" });
  assert.equal(foreign.status, 403);
  const form = await post("id=pear-apple", { "Content-Type": "text/plain" });
  assert.equal(form.status, 415);
  assert.equal((await post("x".repeat(70 * 1024))).status, 413);
});

test("the list gives the topics and the tasks, and a task and its picture come by ID", async (t) => {
  const { ask } = await served(t);
  const list = (await ask("/api/list")).json() as {
    module: string;
    topics: { topic: string; tasks: number }[];
    rows: { id: string; status: string }[];
    problems: string[];
  };
  assert.equal(list.module, "test-module");
  assert.deepEqual(
    list.rows.map((r) => [r.id, r.status]),
    [
      ["pear-apple", "none"],
      ["apple-pear", "none"],
    ],
  );
  assert.equal(list.topics[0]!.tasks, 2);
  assert.deepEqual(list.problems, []);
  const task = (await ask("/api/task/pear-apple")).json() as {
    digest: string;
    pictures: { url: string }[];
  };
  assert.equal(task.digest, digestOf(sourceTask()));
  const picture = await ask(task.pictures[0]!.url);
  assert.equal(picture.status, 200);
  assert.equal(picture.type, "image/png");
  assert.ok(picture.bytes.subarray(1, 4).equals(Buffer.from("PNG")));
  const none = await ask("/api/task/nothing");
  assert.equal(none.status, 404);
  assert.match((none.json() as { error: string }).error, /no task nothing/);
});

test("a verdict is filed with the task's digest and the day, the newest in its place", async (t) => {
  const { source, post } = await served(t);
  const digest = digestOf(sourceTask());
  const good = await post({ id: "pear-apple", digest, verdict: "good", note: "  Fine.\n " });
  assert.equal(good.status, 200, good.text);
  const answer = good.json() as {
    task: { status: string };
    list: { rows: { id: string; status: string }[] };
  };
  assert.equal(answer.task.status, "good");
  assert.deepEqual(
    answer.list.rows.map((r) => r.status),
    ["good", "none"],
  );
  const file = join(source, REVIEW, "balance.json");
  const filed = () => JSON.parse(readFileSync(file, "utf8"));
  assert.deepEqual(filed(), [
    { id: "pear-apple", digest, verdict: "good", note: "Fine.", date: "2026-12-01" },
  ]);
  const other = sourceTask({
    id: "apple-pear",
    statement: "Which fruit is lighter?",
    question: { ask: "lightest" },
    key: 1,
  });
  assert.equal(
    (await post({ id: "apple-pear", digest: digestOf(other), verdict: "drop" })).status,
    200,
  );
  const fix = await post({
    id: "pear-apple",
    digest,
    verdict: "fix",
    note: "Say  which pan\nis lower.",
  });
  assert.equal(fix.status, 200);
  assert.deepEqual(filed(), [
    { id: "apple-pear", digest: digestOf(other), verdict: "drop", date: "2026-12-01" },
    {
      id: "pear-apple",
      digest,
      verdict: "fix",
      note: "Say which pan is lower.",
      date: "2026-12-01",
    },
  ]);
});

test("a task edited after its verdict is stale, and a verdict on the text the page showed before is refused", async (t) => {
  const { source, ask, post } = await served(t);
  const digest = digestOf(sourceTask());
  assert.equal((await post({ id: "pear-apple", digest, verdict: "good" })).status, 200);
  const file = join(source, "topics", "balance.tasks.json");
  writeFileSync(
    file,
    readFileSync(file, "utf8").replace("Which fruit is heavier?", "Which fruit weighs more?"),
  );
  const list = (await ask("/api/list")).json() as { rows: { id: string; status: string }[] };
  assert.equal(list.rows.find((r) => r.id === "pear-apple")!.status, "stale");
  const late = await post({ id: "pear-apple", digest, verdict: "good" });
  assert.equal(late.status, 409);
  const changed = late.json() as { task: { digest: string; statement: string } };
  assert.equal(changed.task.statement, "Which fruit weighs more?");
  assert.notEqual(changed.task.digest, digest);
  assert.equal(
    (await post({ id: "pear-apple", digest: changed.task.digest, verdict: "good" })).status,
    200,
  );
  const now = (await ask("/api/task/pear-apple")).json() as { status: string };
  assert.equal(now.status, "good");
});

test("a verdict is refused, and nothing filed, unless it is one the schema takes on a task there is", async (t) => {
  const broken = { ...sourceTask({ id: "broken" }), statement: undefined } as unknown as SourceTask;
  const { source, ask, post } = await served(t, [sourceTask(), broken]);
  const digest = digestOf(sourceTask());
  const refusal = async (value: unknown, status: number, error: RegExp) => {
    const answer = await post(value);
    assert.equal(answer.status, status, answer.text);
    assert.match((answer.json() as { error: string }).error, error);
  };
  await refusal("{", 400, /no JSON/);
  await refusal([1], 400, /is an object/);
  await refusal({ id: "nothing", digest, verdict: "good" }, 404, /no task nothing/);
  await refusal({ id: "pear-apple", digest, verdict: "fine" }, 400, /good, fix or drop/);
  await refusal({ id: "pear-apple", digest, verdict: "good", note: 3 }, 400, /the note is a text/);
  await refusal({ id: "pear-apple", digest, verdict: "fix", note: "  " }, 400, /says in its note/);
  await refusal({ id: "pear-apple", digest: "0".repeat(64), verdict: "good" }, 409, /has changed/);
  const brokenDigest = ((await ask("/api/task/broken")).json() as { digest: string }).digest;
  await refusal({ id: "broken", digest: brokenDigest, verdict: "good" }, 422, /schema refuses/);
  assert.equal((await post({ id: "broken", digest: brokenDigest, verdict: "drop" })).status, 200);
  const filed = JSON.parse(readFileSync(join(source, REVIEW, "balance.json"), "utf8"));
  assert.deepEqual(
    filed.map((v: { id: string }) => v.id),
    ["broken"],
  );
});

test("the view is read again only when a file it is read from changes", (t) => {
  const folders = gatedSource(t, { balance: [sourceTask()] }, { approved: false });
  const reviewer = new Reviewer(folders);
  const first = reviewer.view();
  assert.equal(reviewer.view(), first);
  writeFileSync(
    join(folders.source, "gates.json"),
    readFileSync(join(folders.source, "gates.json")),
  );
  assert.equal(reviewer.view(), first, "the same bytes are the same view");
  reviewer.verdict({ id: "pear-apple", digest: digestOf(sourceTask()), verdict: "good" });
  assert.notEqual(reviewer.view(), first);
});

test("the arguments name the source, the module and the port, 5181 unless given", () => {
  assert.deepEqual(argsOf(["s", "m"]), { source: "s", module: "m", port: PORT });
  assert.deepEqual(argsOf(["s", "m", "--port", "0"]), { source: "s", module: "m", port: 0 });
  for (const wrong of [
    ["s"],
    ["s", "m", "--port"],
    ["s", "m", "--port", "x"],
    ["s", "m", "--port", "70000"],
  ])
    assert.ok("usage" in argsOf(wrong), wrong.join(" "));
  assert.equal(today(new Date(2026, 0, 5)), "2026-01-05");
});

test("a run serves the page on 127.0.0.1 and says where, or says what is wrong", async (t) => {
  const warned: string[] = [];
  assert.equal(
    serve(
      ["s"],
      {},
      () => {},
      (line) => warned.push(line),
    ),
    2,
  );
  assert.match(warned[0]!, /^usage: /);
  const { source, module } = gatedSource(t, { balance: [sourceTask()] });
  const said: string[] = [];
  const server = await (serve([source, module, "--port", "0"], {}, (line) =>
    said.push(line),
  ) as Promise<import("node:http").Server>);
  t.after(() => server.close());
  const { address, port } = server.address() as AddressInfo;
  assert.equal(address, HOST);
  assert.deepEqual(said, [`The review of ${module}: http://${HOST}:${port}/ — Ctrl+C stops it.`]);
  const busy = serve([source, module, "--port", String(port)], {}, () => {});
  await assert.rejects(busy as Promise<unknown>, /EADDRINUSE/);
  writeFileSync(join(source, REVIEW, "balance.json"), "{");
  const unread: string[] = [];
  const broken = await (serve(
    [source, module, "--port", "0"],
    {},
    () => {},
    (l) => unread.push(l),
  ) as Promise<import("node:http").Server>);
  broken.close();
  assert.match(unread.join("\n"), /review\/balance\.json/);
});

test("an error the server did not expect tells the page its message alone, and its stack goes to the log", async (t) => {
  const folders = gatedSource(t, { balance: [sourceTask()] }, { approved: false });
  let thrown: unknown = new Error("the view broke");
  class Broken extends Reviewer {
    override view(): never {
      throw thrown;
    }
  }
  const warned: unknown[] = [];
  const server = reviewServer(
    new Broken(folders),
    () => (server.address() as AddressInfo).port,
    (error) => warned.push(error),
  );
  await new Promise<void>((resolve) => server.listen(0, HOST, resolve));
  t.after(() => server.close());
  const port = (server.address() as AddressInfo).port;
  const list = () =>
    new Promise<{ status: number; text: string }>((resolve, reject) => {
      request({ host: HOST, port, path: "/api/list" }, (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () =>
          resolve({ status: res.statusCode ?? 0, text: Buffer.concat(chunks).toString("utf8") }),
        );
      })
        .on("error", reject)
        .end();
    });
  const answer = await list();
  assert.equal(answer.status, 500);
  assert.deepEqual(JSON.parse(answer.text), { error: "the view broke" });
  assert.equal(warned[0], thrown);
  thrown = "not an Error";
  assert.deepEqual(JSON.parse((await list()).text), { error: "the server could not answer" });
  assert.equal(failed(new Error("")), "the server could not answer");
  const error = new Error("the view broke");
  assert.equal(logged(error), error.stack);
  assert.match(logged(error), /the view broke\n\s+at /);
  assert.equal(logged("not an Error"), "not an Error");
});
