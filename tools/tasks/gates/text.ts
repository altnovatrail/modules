// What the gates measure of a text in English: its words and sentences, its numbers in digits and
// in words, the syllables of a word and the Flesch–Kincaid grade, and the word trigrams by which two
// texts are near duplicates.

/** The words of a text: letters and digits, with an apostrophe or a hyphen inside a word. */
export function words(text: string): string[] {
  return text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];
}

/** The sentences of a text, each ending at a full stop, a question or an exclamation mark. */
export function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => words(sentence).length > 0);
}

const UNITS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const LARGE: Record<string, number> = { hundred: 100, thousand: 1000, million: 1_000_000 };

/** The number a word names, as seven, twenty-one or hundred; none for any other word. */
export function numberWord(word: string): number | undefined {
  const lower = word.toLowerCase();
  if (UNITS.includes(lower)) return UNITS.indexOf(lower);
  if (TENS.includes(lower) && lower !== "") return TENS.indexOf(lower) * 10;
  if (lower in LARGE) return LARGE[lower];
  const [tens, unit] = lower.split("-");
  if (unit !== undefined && TENS.indexOf(tens!) >= 2) {
    const one = UNITS.indexOf(unit);
    if (one >= 1 && one <= 9) return TENS.indexOf(tens!) * 10 + one;
  }
  return undefined;
}

/** The numbers a text names, in digits — 7, 12.5 — and in words — seven, twenty-one. */
export function numbers(text: string): number[] {
  const digits = (text.match(/\d+(?:\.\d+)?/gu) ?? []).map(Number);
  const named = words(text).flatMap((word) => {
    const value = numberWord(word);
    return value === undefined ? [] : [value];
  });
  return [...digits, ...named];
}

/**
 * The syllables of a word, counted as the groups of vowels it is spelled with: a final e after a
 * consonant is silent, and so is the e of a final -es or -ed, but in -le and -les, -es after s, x,
 * z, ch or sh, and -ed after t or d; a y that begins a word is no vowel, and every word has one
 * syllable at least. An estimate, as every count of syllables by spelling is, and the same for the
 * same word.
 */
export function syllables(word: string): number {
  let w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return 1;
  const sounded = /[^aeiouy]les?$|(?:[sxz]|ch|sh)es$|[td]ed$/.test(w);
  if (!sounded) w = w.replace(/([^aeiouy])e[sd]?$/, "$1");
  w = w.replace(/^y/, "");
  return Math.max(1, w.match(/[aeiouy]+/g)?.length ?? 0);
}

/**
 * The Flesch–Kincaid grade of a text: 0.39 words a sentence and 11.8 syllables a word, less 15.59.
 * A word that known holds, in lower case, or that begins with one of known's words — chicks for
 * chick —, counts as one syllable.
 */
export function readingGrade(text: string, known: ReadonlySet<string>): number {
  const all = words(text);
  const count = sentences(text).length;
  if (all.length === 0 || count === 0) return 0;
  const isKnown = (word: string) => {
    const lower = word.toLowerCase();
    return known.has(lower) || [...known].some((k) => k.length > 2 && lower.startsWith(k));
  };
  const total = all.reduce((sum, word) => sum + (isKnown(word) ? 1 : syllables(word)), 0);
  return 0.39 * (all.length / count) + 11.8 * (total / all.length) - 15.59;
}

/** The word trigrams of a text, in lower case; a text of fewer than three words is one trigram. */
export function trigrams(text: string): Set<string> {
  const all = words(text).map((word) => word.toLowerCase());
  if (all.length < 3) return new Set(all.length === 0 ? [] : [all.join(" ")]);
  const out = new Set<string>();
  for (let i = 0; i + 3 <= all.length; i++) out.add(all.slice(i, i + 3).join(" "));
  return out;
}

/** The Jaccard index of two sets: what they share over what either holds; 0 for two empty sets. */
export function jaccard(a: ReadonlySet<string>, b: ReadonlySet<string>): number {
  if (a.size === 0 && b.size === 0) return 0;
  let shared = 0;
  for (const item of a) if (b.has(item)) shared++;
  return shared / (a.size + b.size - shared);
}
