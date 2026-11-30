---
paths:
  - "tools/tasks/**"
  - "sources/**"
  - "package.json"
  - "package-lock.json"
  - "tsconfig.json"
  - "biome.json"
  - "licenses.json"
  - ".npmrc"
---

# The writer of tasks: `tools/tasks/`, and the modules' sources, `sources/`

The TypeScript code of `modules` is `tools/tasks`, the writer of tasks, with `@altnovatrail/picture-kit` as its library: it writes a module's tasks from its source and draws their pictures as PNG. It is a tool of preparation and never enters a module's package. Node runs it straight from its `.ts` files, with no build: `node tools/tasks/<file>.ts`. Its Node is the `NODE_VERSION` of the stage `toolchain-core`, which `engines` of `package.json` names exactly, and `test/tasks.test.mjs` holds the two together.

- `just tasks-lint`, `just tasks-test`, `just tasks-vuln` and `just tasks-licenses` are its checks — Biome and `tsc`, then the fonts against their sums; the tests with lcov to `coverage/lcov.info`; `npm audit`; the licenses of the lock file with the exceptions of `licenses.json`, and the signature of each package of `@altnovatrail` by spec's `release-verify-npm`. CI runs them in the job "Tasks", then `just tasks-sources`, and a task that touches the code or the packages ends with all four green, and with `tasks-sources` too where it touches a source. Code comes with its tests, and the merge waits for `codecov/patch`, at least 90% of the changed lines covered.
- `convert.ts` writes a module's `tasks/` and `media/pictures/` from its source, `sources/<module>/`, whose tasks `schema/task-source.schema.json` describes — a topic's reference tasks in `topics/<topic>.reference.json`, the rest in `topics/<topic>.tasks.json`, a task a reference task by its file alone and to the build, the gates and the page a task of its topic like any —; `just tasks build <module>` writes them, with `--check` compares them byte for byte, and a change of a source or of the converter ends with the module built again and the check green. Only a task with the author's verdict `good` on its present text, `review/<topic>.json` by its digest, enters the module; a dropped one leaves the source and its ID is retired; `--all <folder>` writes every task for the review. A task's key stands only once picture-kit's `checkTask` proves it under the topic's solver.
- `gates/` are the gates G0–G14 of a module's tasks, by the thresholds of `sources/<module>/gates.json`, `schema/gates.schema.json`; `just tasks gates <module> [--topic <topic>] [--json]` reports them, and fails on a finding of a good task: a gate's threshold is an edit of `gates.json`, never of the code. A finding of a task that waits for the author is shown and fails nothing; G10 and G11, which AI runs, are read from the task's `gates`.
- `page/` is the review page, `just tasks review <module>` on http://127.0.0.1:5181 alone: `server.ts`, Node's `http` with no framework, serves `index.html`, `page.css` and `page.js`, the page in the browser, whose words are Russian, the author's, and the JSON `view.ts` reads from the source — every task as the converter draws it, the solver's proof and the gates' report, read again when a file of the source changes —; a verdict goes into `review/<topic>.json` by `fileVerdict` of `review.ts`, only on the digest the page showed. `page.js` runs in the browser alone and has no test of `node --test`: a change of it is looked at in a browser, at 400 px and in both themes, and the routes, the view and the writes are what `server.test.ts` and `view.test.ts` hold.
- `prompts/` holds the instructions of the agents that work on a module's tasks: `write.md`, the writer's, for reference tasks and the pool; `blind.md`, the blind solve of G10, which sees only what the learner sees; `originality.md`, the check of G11 of originality and tone. A change of `write.md` changes the digest a new task records; the tasks written before keep theirs.
- `stamp.ts`, `just tasks stamp <module> <file> [<id> ...]`, writes into `made.prompt` and `made.idea` of the tasks a writer has just put into a topic's file the sha256 of `prompts/write.md` and of the topic's idea; a task whose `made.idea` is not the idea's present digest is marked on the page, and no gate refuses it.
- `render.ts` draws a scene: picture-kit's SVG, rasterised by `@resvg/resvg-js` at twice its size on white with the fonts of `tools/tasks/fonts/` alone, never the machine's. Its test pins the digest of one picture: a new version of picture-kit, resvg-js or the font that changes the bytes fails it, and the modules' pictures are drawn again.
- `tools/tasks/fonts/` holds Golos Text at the commit and sums `tools/tasks/fonts.ts` pins, with its license, `OFL.txt`; `just tasks-fonts` fetches them anew after a move to another commit. A new weight that picture-kit draws in is a new file there.
- A package off spec's list of licenses enters only as a tool of development, by an entry of `licenses.json` with its reason, and only if it puts nothing of its own into what a module carries.
