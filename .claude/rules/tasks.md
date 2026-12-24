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

The TypeScript code of `modules` is `tools/tasks`, the writer of tasks, with `@altnovatrail/picture-kit` as its library: it writes a module's tasks from its source and draws their pictures as PNG. It never enters a module's package. Node runs its `.ts` files with no build. Its Node is the `NODE_VERSION` of `toolchain-core`, which `engines` of `package.json` names exactly and `test/tasks.test.mjs` holds to it. The gates of the tasks, the agents' prompts and what records their results are the rule [gates](gates.md).

- `just tasks-lint`, `just tasks-test`, `just tasks-vuln` and `just tasks-licenses` are its checks — Biome and `tsc`, then the fonts against their sums; the tests with lcov to `coverage/lcov.info`; `npm audit`; the licenses of the lock file with the exceptions of `licenses.json`, and the signature of each package of `@altnovatrail` by spec's `release-verify-npm`. CI runs them in the job "Tasks", then `just tasks-sources`, and a task that touches the code or the packages ends with all four green, and with `tasks-sources` too where it touches a source. The merge waits for `codecov/patch`, 90% of the changed lines or more.
- `convert.ts` writes a module's `tasks/` and `media/pictures/` from its source, `sources/<module>/`, by `schema/task-source.schema.json` — a topic's reference tasks in `topics/<topic>.reference.json`, the rest in `topics/<topic>.tasks.json` —, and owns only the tasks it marks on their first line: one written by hand stays, and a source task of its ID is refused; `just tasks build <module>` writes them, with `--check` compares them byte for byte, and a change of a source or of the converter ends with the module built again and the check green. Only a task with the author's verdict `good` on its present text, `review/<topic>.json` by its digest, enters the module; a dropped one leaves the source and its ID is retired; `--all <folder>` writes every task for the review. A task's key stands only once picture-kit's `checkTask` proves it under the topic's solver.
- `page/` is the review page, `just tasks review <module>` on http://127.0.0.1:5181 alone: `server.ts`, Node's `http` with no framework, serves `index.html`, `page.css` and `page.js`, the page in the browser, whose words are Russian, the author's, and the JSON `view.ts` reads from the source — every task as the converter draws it, the solver's proof and the gates' report, read again when a file of the source changes —; a verdict goes into `review/<topic>.json` by `fileVerdict` of `review.ts`, only on the digest the page showed. `page.js` has no test of `node --test`: a change of it is looked at in a browser, at 400 px, in both themes.
- `translation.ts` writes a module's translations from its source; `translate.ts` — `just tasks translate`, `translations-check` — is their only reader; an agent works by `prompts/translate.md`. A finding is fixed in the translation, never in a task's text.
- `techniques.ts`, `just tasks techniques`, draws `media/techniques/` from `sources/<module>/techniques.json`, never edited by hand.
- `render.ts` draws a scene with the fonts of `tools/tasks/fonts/` alone. Its test pins the digest of one picture: a new picture-kit, resvg-js or font that changes the bytes fails it, and the modules' pictures are drawn again.
- `tools/tasks/fonts/` holds Golos Text at the commit and sums `tools/tasks/fonts.ts` pins, with its license, `OFL.txt`; `just tasks-fonts` fetches them after a move to another commit. A new weight picture-kit draws in is a new file there.
- A package off spec's list of licenses enters only as a tool of development, by an entry of `licenses.json` with its reason, and only if it puts nothing of its own into what a module carries.
