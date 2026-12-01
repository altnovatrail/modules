// The review page of a module's tasks: a server on 127.0.0.1 alone that shows the author every task
// of the source as the learner sees it, with what the author judges it by, and files the author's
// verdict on it into review/<topic>.json of the source:
//
//   node tools/tasks/page/server.ts <source folder> <module folder> [--port <port>]
//
// It answers only a request whose Host is its own address, and takes a verdict only as JSON from a
// page of its own origin, so that no other site the browser has open can write a verdict through
// it.

import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { moduleKitOnPath } from "../gates/format.ts";
import { fileVerdict, today, type Verdict } from "../review.ts";
import { SourceError } from "../source.ts";
import { type Drawings, fingerprint, type GateOptions, readView, type View } from "./view.ts";

/** The port the page is served on unless another is given. */
export const PORT = 5181;

/** The one address the page is served on. */
export const HOST = "127.0.0.1";

/** The files of the page, by the path it is fetched at: what each is and where it lies. */
const STATIC: Record<string, { file: string; type: string }> = {
  "/": { file: "index.html", type: "text/html; charset=utf-8" },
  "/page.css": { file: "page.css", type: "text/css; charset=utf-8" },
  "/page.js": { file: "page.js", type: "text/javascript; charset=utf-8" },
};

/** The largest verdict the page takes, in bytes. */
const LIMIT = 64 * 1024;

/** What the page is served from. */
export type Setup = {
  source: string;
  module: string;
  gates?: GateOptions;
  /** The day a verdict is given on. */
  day?: () => string;
};

/**
 * The view of the source, read again only when a file it is read from has changed since; the
 * pictures of a text already drawn are drawn no more.
 */
export class Reviewer {
  readonly setup: Setup;
  #view: View | undefined;
  #print = "";
  readonly #drawings: Drawings = new Map();

  constructor(setup: Setup) {
    this.setup = setup;
  }

  view(): View {
    const print = fingerprint(this.setup.source, this.setup.module);
    if (!this.#view || print !== this.#print) {
      this.#view = readView(this.setup.source, this.setup.module, this.setup.gates, this.#drawings);
      this.#print = print;
    }
    return this.#view;
  }

  /**
   * File the author's verdict on the task of id, given to the text whose digest the page showed:
   * what it answers, and the status it answers with.
   */
  verdict(body: unknown): { status: number; answer: unknown } {
    if (body === null || typeof body !== "object" || Array.isArray(body))
      return refused(400, "a verdict is an object: id, digest, verdict and note");
    const { id, digest, verdict, note } = body as Record<string, unknown>;
    const view = this.view();
    const task = typeof id === "string" ? view.tasks.get(id) : undefined;
    if (!task) return refused(404, `the source has no task ${String(id)}`);
    if (verdict !== "good" && verdict !== "fix" && verdict !== "drop")
      return refused(400, "the verdict is good, fix or drop");
    if (note !== undefined && typeof note !== "string") return refused(400, "the note is a text");
    const said = (note ?? "").replace(/\s+/gu, " ").trim();
    if (verdict === "fix" && said === "")
      return refused(400, "a verdict fix says in its note what to fix");
    if (digest !== task.digest)
      return {
        status: 409,
        answer: { error: "the task has changed since the page showed it: look at it again", task },
      };
    if (verdict === "good" && !task.valid)
      return refused(422, "the schema refuses the task, so it cannot be good");
    const filed: Verdict = {
      id: task.id,
      digest: task.digest,
      verdict,
      ...(said === "" ? {} : { note: said }),
      date: (this.setup.day ?? today)(),
    };
    try {
      fileVerdict(this.setup.source, task.topic, filed);
    } catch (error) {
      if (!(error instanceof SourceError)) throw error;
      return { status: 400, answer: { error: error.problems.join("\n") } };
    }
    const now = this.view();
    return { status: 200, answer: { task: now.tasks.get(task.id) ?? null, list: listOf(now) } };
  }
}

function refused(status: number, error: string) {
  return { status, answer: { error } };
}

/** What the list of the page is given: the topics, the tasks, and what holds of the pools. */
export function listOf(view: View) {
  return {
    module: view.module,
    topics: view.topics,
    rows: view.rows,
    pool: view.pool,
    notes: view.notes,
    problems: view.problems,
  };
}

function send(res: ServerResponse, status: number, type: string, body: string | Buffer): void {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(body);
}

function json(res: ServerResponse, status: number, value: unknown): void {
  send(res, status, "application/json; charset=utf-8", JSON.stringify(value));
}

function body(req: IncomingMessage): Promise<string | undefined> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size <= LIMIT) chunks.push(chunk);
    });
    req.on("end", () => resolve(size > LIMIT ? undefined : Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

/** The addresses a request may name as its Host, or as its Origin with http://, at a port. */
export function ownHosts(port: number): string[] {
  return [`${HOST}:${port}`, `localhost:${port}`];
}

/** Answer one request of the page. */
export async function answer(
  reviewer: Reviewer,
  port: number,
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const hosts = ownHosts(port);
  if (!hosts.includes(req.headers.host ?? ""))
    return send(res, 421, "text/plain; charset=utf-8", "not this server's address\n");
  const path = new URL(req.url ?? "/", `http://${HOST}`).pathname;
  if (req.method === "POST" && path === "/api/verdict") {
    const origin = req.headers.origin;
    if (origin !== undefined && !hosts.some((host) => origin === `http://${host}`))
      return json(res, 403, { error: "a verdict comes from the page itself" });
    if (!(req.headers["content-type"] ?? "").startsWith("application/json"))
      return json(res, 415, { error: "a verdict is sent as JSON" });
    const text = await body(req);
    if (text === undefined) return json(res, 413, { error: "the verdict is too large" });
    let value: unknown;
    try {
      value = JSON.parse(text);
    } catch {
      return json(res, 400, { error: "the verdict is no JSON" });
    }
    const { status, answer: said } = reviewer.verdict(value);
    return json(res, status, said);
  }
  if (req.method !== "GET" && req.method !== "HEAD")
    return send(
      res,
      405,
      "text/plain; charset=utf-8",
      "the page takes GET, and POST of a verdict\n",
    );
  const page = STATIC[path];
  if (page) return send(res, 200, page.type, readFileSync(join(import.meta.dirname, page.file)));
  if (path === "/api/list") return json(res, 200, listOf(reviewer.view()));
  if (path.startsWith("/api/task/")) {
    const id = decodeURIComponent(path.slice("/api/task/".length));
    const task = reviewer.view().tasks.get(id);
    return task ? json(res, 200, task) : json(res, 404, { error: `the source has no task ${id}` });
  }
  const picture = reviewer.view().pictures.get(path);
  if (picture) return send(res, 200, "image/png", picture);
  return send(res, 404, "text/plain; charset=utf-8", "no such page\n");
}

/**
 * What the page is told of an error the server did not expect: its message alone, never its stack,
 * which goes to the server's log.
 */
export function failed(error: unknown): string {
  return error instanceof Error && error.message !== ""
    ? error.message
    : "the server could not answer";
}

/** What the server's log says of an error it did not expect: its stack, where it has one. */
export function logged(error: unknown): string {
  return error instanceof Error ? (error.stack ?? error.message) : String(error);
}

/** A server of the page, not yet listening, that writes the errors it did not expect by warn. */
export function reviewServer(
  reviewer: Reviewer,
  port: () => number,
  warn: (error: unknown) => void = console.error,
): Server {
  return createServer((req, res) => {
    answer(reviewer, port(), req, res).catch((error: unknown) => {
      if (!res.headersSent) json(res, 500, { error: failed(error) });
      else res.destroy();
      warn(error);
    });
  });
}

/** The folders and port of a run, or why the arguments are wrong; port 0 takes a free one. */
export function argsOf(
  args: readonly string[],
): { source: string; module: string; port: number } | { usage: string } {
  const usage = "usage: page/server.ts <source folder> <module folder> [--port <port>]";
  const at = args.indexOf("--port");
  const port = at < 0 ? PORT : Number(args[at + 1]);
  const rest = args.filter((_, i) => at < 0 || (i !== at && i !== at + 1));
  if (rest.length !== 2 || !Number.isInteger(port) || port < 0 || port > 65535) return { usage };
  return { source: rest[0]!, module: rest[1]!, port };
}

/**
 * Serve the page by the arguments of a run, with module-kit where it is on the PATH and MathTrail's
 * tasks where MATHTRAIL_EXAMPLES names them, as the gates' own run: the server once it listens,
 * or the status to exit with.
 */
export function serve(
  args: readonly string[],
  env: Readonly<Record<string, string | undefined>> = process.env,
  say: (line: string) => void = console.log,
  warn: (line: string) => void = console.error,
): Promise<Server> | number {
  const run = argsOf(args);
  if ("usage" in run) {
    warn(run.usage);
    return 2;
  }
  const reviewer = new Reviewer({
    source: run.source,
    module: run.module,
    gates: { moduleKit: moduleKitOnPath(env.PATH), mathtrail: env.MATHTRAIL_EXAMPLES },
  });
  for (const problem of reviewer.view().problems) warn(problem);
  const server = reviewServer(
    reviewer,
    () => (server.address() as AddressInfo).port,
    (error) => warn(logged(error)),
  );
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(run.port, HOST, () => {
      const { port } = server.address() as AddressInfo;
      say(`The review of ${run.module}: http://${HOST}:${port}/ — Ctrl+C stops it.`);
      resolve(server);
    });
  });
}

if (import.meta.main) {
  const served = serve(process.argv.slice(2));
  if (typeof served === "number") process.exitCode = served;
  else
    served.catch((error: unknown) => {
      console.error(`The review page cannot listen: ${(error as Error).message}`);
      process.exitCode = 1;
    });
}
