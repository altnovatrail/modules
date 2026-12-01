---
paths:
  - "modules/**"
  - "courses/**"
---

# The modules and the courses: `modules/`, `courses/`

Each folder of `modules/` is one module in the module format, `spec/format/` at spec's tag; its ID is `novatrail/<folder>`. The format's text is [spec/format/README.md](../../spec/format/README.md).

- `just modules-check` checks every module with module-kit's CLI of the stage `toolchain-core`, which `toolchain` holds too, and compares each with its published versions, from the newest release's module index and the archives it names. A version that changes what a published one holds gets a new version number, as `module-kit diff` says.
- Each file of `courses/` is one course of the module format, `courses/<name>.yaml` with the ID `novatrail/<name>`. `just modules-check` checks it with `module-kit check-course` and tries it in a module index of the modules of `modules/`, and against the newest release's index: a course changed at a published version gets a new one, above it.
- `just lesson-pictures <module>` draws the pictures of the module's lessons, from `tools/port/pictures/<the module's folder>/`, into its `media/lessons/`, and `just template-pictures <module>` the picture of every instance of the module's templates, from `tools/port/template-pictures/<the module's folder>/`, into its `media/pictures/`. CI runs both on `modules/olympiad-math` with `--check`.
- `just test` holds the recipes, and with them the tests of content: `test/templates.test.mjs` builds `olympiad-math` and checks each template against the task it came from, `test/lesson-pictures.test.mjs` checks the size of each picture of a lesson against its file, `test/answer-options.test.mjs` the five answer options of each task of `olympiad-math`, and `test/module-page.test.mjs` what the page of a module shows: the tagline and the description of `olympiad-math`, `english-essays` and `check-board`, with no digit, and their examples, one of each band, or one or two in a module of one band; and the tagline of each grade of the course, with no digit, none the same as another's; and `test/areas.test.mjs` that every module and course is in the format version of `spec/`, that a skill names its area only where it is not its subject's fallback, and that the skills of grade 1 and of `olympiad-math` that train the same stand in one area; and `test/reading-list.test.mjs` that only `olympiad-math`, grade 1 and `english-essays` have a reading list, that the package carries its books in order, with no field beyond the format's, and that a book serves every area a skill of the module stands in.
- A task that touches `modules/` ends with `just modules-check`, `just test` and the picture checks green.
- **A merge publishes a release.** A merge into `main` that changes anything in `modules/` outside `modules/*/eval/` — or `courses/`, `withdrawals.yaml`, `justfile`, `LICENSE` or `.github/workflows/release.yml` — puts out the next immutable release of `modules` after CI: the pull request and the report name it, and after the merge `gh release view` and `release-verify` confirm it. A change of what the index carries — a new module version, a course, a new format — waits for the author's word, and a new format may need a new release line.
- A withdrawn version goes into `withdrawals.yaml` at the root, which grows only; while nothing is withdrawn, there is no file.
- The eval sets, `modules/*/eval/`, have a rule of their own: [eval](eval.md).
