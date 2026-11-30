---
paths:
  - "tools/tasks/**"
  - "package.json"
  - "package-lock.json"
  - "tsconfig.json"
  - "biome.json"
  - "licenses.json"
  - ".npmrc"
---

# The writer of tasks: `tools/tasks/`

The TypeScript code of `modules` is `tools/tasks`, the writer of tasks, with `@altnovatrail/picture-kit` as its library: it writes a module's tasks from its source and draws their pictures as PNG. It is a tool of preparation and never enters a module's package. Node runs it straight from its `.ts` files, with no build: `node tools/tasks/<file>.ts`. Its Node is the `NODE_VERSION` of the stage `toolchain-core`, which `engines` of `package.json` names exactly, and `test/tasks.test.mjs` holds the two together.

- `just tasks-lint`, `just tasks-test`, `just tasks-vuln` and `just tasks-licenses` are its checks — Biome and `tsc`, then the fonts against their sums; the tests with lcov to `coverage/lcov.info`; `npm audit`; the licenses of the lock file with the exceptions of `licenses.json`, and the signature of each package of `@altnovatrail` by spec's `release-verify-npm`. CI runs them in the job "Tasks", and a task that touches the code or the packages ends with all four green. Code comes with its tests, and the merge waits for `codecov/patch`, at least 90% of the changed lines covered.
- `render.ts` draws a scene: picture-kit's SVG, rasterised by `@resvg/resvg-js` at twice its size on white with the fonts of `tools/tasks/fonts/` alone, never the machine's. Its test pins the digest of one picture: a new version of picture-kit, resvg-js or the font that changes the bytes fails it, and the modules' pictures are drawn again.
- `tools/tasks/fonts/` holds Golos Text at the commit and sums `tools/tasks/fonts.ts` pins, with its license, `OFL.txt`; `just tasks-fonts` fetches them anew after a move to another commit. A new weight that picture-kit draws in is a new file there.
- A package off spec's list of licenses enters only as a tool of development, by an entry of `licenses.json` with its reason, and only if it puts nothing of its own into what a module carries.
