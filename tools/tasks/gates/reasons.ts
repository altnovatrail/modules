// An answer with its reason: where a task asks whether something can be, each of its five options
// names a side and gives the reason, "Impossible: …" or "Possible: …", since the side alone is a
// guess. What a program can tell of them is here: the sides, the reasons and the facts the source
// records for them. Whether a fact is true, and what follows from it, is for those who read.

import { alike } from "../convert.ts";
import type { SourceTask } from "../schema/task-source.ts";
import { reasonOf, SIDES, type Side, sideOf } from "../sides.ts";
import { words } from "./text.ts";

/** An option with its side and the reason after it, where it names one. */
type Said = { text: string; side: Side | undefined; reason: string };

function saidOf(task: SourceTask): Said[] {
  return task.options.map((option) => {
    const text = "text" in option ? option.text : "";
    return { text, side: sideOf(text), reason: reasonOf(text) ?? "" };
  });
}

/** What is wrong with the options themselves: the sides, the reasons after them, and a key that stands out. */
function wrongOptions(said: readonly Said[], key: number): string[] {
  const out: string[] = [];
  said.forEach(({ side, reason }, i) => {
    if (side === undefined)
      out.push(
        `options[${i}]: opens with neither "${SIDES.en!.can}" nor "${SIDES.en!.cannot}", as others do`,
      );
    else if (words(reason).length < 2)
      out.push(`options[${i}]: gives no reason of two words or more after its side`);
  });
  for (const side of ["can", "cannot"] as const) {
    const own = said.filter((option) => option.side === side).length;
    if (own < 2)
      out.push(
        `options: ${own} open with "${SIDES.en![side]}", fewer than two, so the side gives the answer away`,
      );
  }
  const others = said.filter((_, i) => i !== key);
  const right = said[key];
  if (!right) return out;
  if (others.every(({ text }) => text.length < right.text.length))
    out.push(`options[${key}]: the key is the longest option, and stands out`);
  const counts = (reason: string) => /\d/.test(reason);
  if (counts(right.reason) && !others.some(({ reason }) => counts(reason)))
    out.push(`options[${key}]: the key alone gives a number, and stands out`);
  return out;
}

/** What is wrong with the facts recorded: two alike, and any but the key's alone that holds and proves. */
function wrongReasons(task: SourceTask): string[] {
  const out: string[] = [];
  const reasons = task.reasons ?? [];
  reasons.forEach(({ fact, holds, proves }, i) => {
    const same = reasons.findIndex((other) => alike(other.fact, fact));
    if (same < i) out.push(`reasons[${i}].fact: is the fact of reasons[${same}]`);
    const right = holds && proves;
    if (i === task.key && !right)
      out.push(`reasons[${i}]: the key's fact must hold, and its side follow from it`);
    if (i !== task.key && right)
      out.push(`reasons[${i}]: holds and proves its side, so the option is right beside the key`);
  });
  return out;
}

/**
 * G6 of the options that give a reason: once one names a side, all five do, two at least on each side,
 * each with a reason of two words or more; the source records what each leans on, five different
 * facts, of which the key's alone holds and proves its side; and the key stands out neither as the
 * longest nor as the only one with a number. A task whose options name no side records no reasons.
 */
export function reasoned(task: SourceTask): string[] {
  const said = saidOf(task);
  if (said.every(({ side }) => side === undefined))
    return task.reasons === undefined
      ? []
      : [
          `reasons: the options name no side; each opens with "${SIDES.en!.can}" or "${SIDES.en!.cannot}"`,
        ];
  return [
    ...wrongOptions(said, task.key),
    ...(task.reasons === undefined
      ? ["reasons: missing; the source records the fact each option leans on"]
      : wrongReasons(task)),
  ];
}
