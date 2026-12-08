// How the gate maps a kind solver's proof of a task's scene to the keys of the task's answer slots,
// as the module format says a task on a widget is checked: the task writes no key of its scene,
// and its own keys must be what the proof maps to. spec's format/vectors/scene-keys/ hold the
// mapping, and keys.test.ts passes every one of them.

import { canonicalKey } from "@altnovatrail/widgets/cores/key";

/** A JSON value as YAML gives it. */
export type Json =
  | null
  | boolean
  | number
  | string
  | readonly Json[]
  | { readonly [k: string]: Json };

/** An answer slot as the format writes it, with only what the mapping reads. */
export interface Slot {
  readonly binding?: string;
  readonly options?: readonly string[];
  readonly check?: {
    readonly kind?: string;
    readonly key?: Json;
    readonly options?: readonly string[];
    readonly option_keys?: readonly { readonly option: string; readonly key: Json }[];
  };
}

/** An item as the format writes it, with only what the mapping reads. */
export interface Item {
  readonly answer_slots?: readonly Slot[];
}

const isWhole = (value: Json): value is number =>
  typeof value === "number" && Number.isSafeInteger(value);

const same = (a: Json, b: Json): boolean => {
  try {
    return canonicalKey(a) === canonicalKey(b);
  } catch {
    return false;
  }
};

/** Whether a proof maps to the key of one answer slot. */
export function mapsToSlot(proof: Json, slot: Slot): boolean {
  const check = slot.check;
  if (check === undefined) return false;
  switch (check.kind) {
    case "number": {
      if (!isWhole(proof) || typeof check.key !== "string") return false;
      return /^-?\d+$/.test(check.key) && Number(check.key) === proof;
    }
    case "time": {
      if (!Array.isArray(proof) || proof.length !== 2) return false;
      const [hours, minutes] = proof as Json[];
      if (!isWhole(hours ?? null) || !isWhole(minutes ?? null)) return false;
      const h = hours as number;
      const m = minutes as number;
      if (h < 0 || h > 23 || m < 0 || m > 59) return false;
      return check.key === `${h}:${String(m).padStart(2, "0")}`;
    }
    case "choice": {
      const options = slot.binding === "choice" ? slot.options : check.options;
      const named = (check.option_keys ?? []).filter((entry) => same(entry.key, proof));
      if (named.length !== 1) return false;
      const option = named[0]!.option;
      return (options ?? []).includes(option) && check.key === option;
    }
    default:
      return false;
  }
}

/**
 * Whether a proof maps to the keys of an item: to its one answer slot, or, to two or more, as a
 * list of as many members, each to its slot in order.
 */
export function mapsToItem(proof: Json, item: Item): boolean {
  const slots = item.answer_slots ?? [];
  if (slots.length === 1) return mapsToSlot(proof, slots[0]!);
  if (slots.length < 2 || !Array.isArray(proof) || proof.length !== slots.length) return false;
  return slots.every((slot, at) => mapsToSlot((proof as Json[])[at]!, slot));
}
