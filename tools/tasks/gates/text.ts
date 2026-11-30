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

/**
 * Words that end the words of a thing: a verb that asks, an article, a preposition, a conjunction,
 * a pronoun. "How many must you take" names no thing, and "3 green balls and 2" counts balls.
 */
const FUNCTION_WORDS = new Set(
  (
    "a an the and or but of in on at to for from with by into onto under over as than then " +
    "is are was were be been do does did can could must will would should may might has have had " +
    "there here it its you he she they we i his her their them this that these those not no each"
  ).split(" "),
);

/** A word in the singular where its plural is regular — cubes, boxes, candies —, in lower case. */
export function singular(word: string): string {
  const w = word.toLowerCase();
  if (/[^aeiou]ies$/.test(w)) return `${w.slice(0, -3)}y`;
  if (/(?:ch|sh|ss|x|z)es$/.test(w)) return w.slice(0, -2);
  if (/[^su]s$/.test(w) && w.length > 3) return w.slice(0, -1);
  return w;
}

/** The number a word of a text is, in digits or in words; none for any other word. */
function numberOf(word: string): number | undefined {
  return /^\d+$/.test(word) ? Number(word) : numberWord(word);
}

/** The clauses of a text, between its marks of punctuation, each as its words. */
function clauses(text: string): string[][] {
  return text.split(/[,;:!?()"“”]|\.(?!\d)/u).map(words);
}

/**
 * The word of the thing a statement asks to count: after "how many", and "more", "fewer" or
 * "less", the first of the next words up to a function word that is a plural in -s, or the first
 * of them — dots, small triangles, fish; none where the question is no "how many" or counts no
 * named thing, as "How many must you take?".
 */
export function askedWord(statement: string): string | undefined {
  for (const clause of clauses(statement)) {
    const lower = clause.map((word) => word.toLowerCase());
    const at = lower.findIndex((word, i) => word === "how" && lower[i + 1] === "many");
    if (at < 0) continue;
    let i = at + 2;
    if (["more", "fewer", "less"].includes(lower[i] ?? "")) i++;
    const span: string[] = [];
    for (; i < lower.length && span.length < 3 && !FUNCTION_WORDS.has(lower[i]!); i++)
      span.push(lower[i]!);
    return span.find((word) => /[^su]s$/.test(word)) ?? span[0];
  }
  return undefined;
}

/**
 * How many times a text counts a word by a number: the number, in digits or in words, then at
 * most two other words of its clause that are no number and no function word, then the word, in
 * the singular or the plural — "4 small triangles", "three cubes high", "5 cut lines" for cuts.
 */
export function countsAt(text: string, number: number, word: string): number {
  const thing = singular(word);
  let count = 0;
  for (const clause of clauses(text))
    clause.forEach((token, i) => {
      if (numberOf(token) !== number) return;
      for (const next of clause.slice(i + 1, i + 4)) {
        if (numberOf(next) !== undefined || FUNCTION_WORDS.has(next.toLowerCase())) return;
        if (singular(next) === thing) {
          count++;
          return;
        }
      }
    });
  return count;
}

/** The words of a text that a map of American words holds, as they stand or in the singular, each with the British word. */
export function americanWords(
  text: string,
  american: Readonly<Record<string, string>>,
): { word: string; british: string }[] {
  return words(text).flatMap((word) => {
    const lower = word.toLowerCase();
    const forms = [lower, lower.replace(/s$/, ""), lower.replace(/es$/, ""), singular(lower)];
    const form = forms.find((f) => Object.hasOwn(american, f));
    return form === undefined ? [] : [{ word, british: american[form]! }];
  });
}

/**
 * Whether a text holds a phrase as words of its own, ignoring case: no letter or digit right before
 * or after it, so "1:00" stands in "at 1:00." and not in "11:00", nor "8 balls" in "18 balls".
 */
export function holdsPhrase(text: string, phrase: string): boolean {
  const escaped = phrase.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (escaped === "") return false;
  return new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, "iu").test(text);
}

/**
 * The counts a text names, in its order: each number, in digits or in words, with the word right
 * after it in its clause when that is no number and no function word, in the singular — "2 red, 3 blue and 4 green
 * balls" is 2 red, 3 blue, 4 green. A scene told in words is these counts.
 */
export function countPhrases(text: string): string[] {
  const out: string[] = [];
  for (const clause of clauses(text))
    clause.forEach((token, i) => {
      const n = numberOf(token);
      if (n === undefined) return;
      const next = clause[i + 1];
      if (
        next !== undefined &&
        numberOf(next) === undefined &&
        !FUNCTION_WORDS.has(next.toLowerCase())
      )
        out.push(`${n} ${singular(next)}`);
    });
  return out;
}

/** The longest run of items two lists share in the same order, one after another. */
export function longestRun(a: readonly string[], b: readonly string[]): string[] {
  let best: string[] = [];
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < b.length; j++) {
      let n = 0;
      while (i + n < a.length && j + n < b.length && a[i + n] === b[j + n]) n++;
      if (n > best.length) best = a.slice(i, i + n);
    }
  return best;
}
