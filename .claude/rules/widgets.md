---
paths:
  - "tools/widgets/**"
  - "widgets/**"
  - "modules/*/widgets/**"
---

# The gate of widget kinds: `tools/widgets/`, and the pin of `widgets`

`tools/widgets/gate.ts`, `just widgets-check`, runs the solvers of the package of `@altnovatrail/widgets` that `package.json` pins on every module with an `interactive` segment or a task on a widget, fetching nothing of the release, and `modules-check` runs it once every module passes `module-kit`; `release-files`, with no network, does not. It proves each scene's key, holds each step's moves, parts, the parts its tap takes — named one by one, gaps for a bar or a hop —, hint, expected state and every state of its `also_right` to the kind, hides what a later step of its stage taps but what `tools/widgets/shown.yaml` keeps, maps a task's proof to its keys by `keys.ts`, as spec's `format/vectors/scene-keys/` say, and writes or compares a slot bound `widget`'s `scene-vectors/<task>.yaml` (`--write`). It also holds the width and the height of every PNG a lesson or a task shows, in every language, to the file's, by `pictures.ts`: a file written by hand holds them typed, so a picture drawn again leaves them behind, and they are mended in the file — of a translation, in its source. Its status is 0, 1 with each finding as `<module folder>: <where>: <rule>: <message>`, or 2.

- It is TypeScript beside the writer of tasks: `just tasks-lint` and `just tasks-test` hold it ([tasks](tasks.md)), each rule with a case that fails without it.
- `widgets/` at the root is the release's `SHA256SUMS` and `withdrawn-bundles.json`, byte for byte; `just widgets-verify` checks the release's signature and the copy, in the job "Tasks", and every `module-kit index` names the withdrawn bundles by `--withdrawn-bundles`.
- A raise of the package is one change: its version in `package.json` and the lock file, `widgets/`, and each module's `widgets/<kind>.*` from the release's files — `just pin-widgets <tag> <folder>` lays the last two from a folder of the verified files, as spec's `xrepo ship` runs it by `.github/pins.json`, which names the files it needs; then `just widgets-verify`, `just widgets-check` and `just tasks-test` green.
- A task on a widget is written by hand in `tasks/`; its scene's key is never written without the gate's proof.
