// What the gates measure of a text in English: its words and sentences, its numbers in digits and
// in words, the syllables of a word and the Flesch–Kincaid grade, and the word trigrams by which two
// texts are near duplicates.

// A number in digits with its thousands apart, 125 000: at most three digits, then threes. A number of
// four digits is written with no space, so 4 200 m lengths are two numbers, and so are threes that
// run on into a word, 12 100-gram bars.
const SPACE = "[ \\u00a0\\u202f]";
const GROUPED = `(?:\\d{2,3}|\\d(?=(?:${SPACE}\\d{3}){2}))(?:${SPACE}\\d{3})+(?![\\d★]|['’-]\\p{L})`;
// A decimal, 1.5: two runs of digits that no point joins to a third, as it does those of a date.
const DECIMAL = "(?<!\\d|\\d\\.)\\d+\\.\\d+(?!\\d|\\.\\d)";
const WHOLE = `(?:${DECIMAL}|${GROUPED}|\\d+)`;
// What a sign makes of digits: a percent, a ratio, a part of a whole, a number with places left open.
const PERCENT = `${WHOLE}${SPACE}?%`;
// A ratio with no spaces is told from a time of the clock, 3:05, by its one digit after the colon.
const RATIO = `${WHOLE}(?:${SPACE}:${SPACE}${WHOLE})+|\\d+:\\d(?![\\d:])`;
const PART = "\\d+/\\d+";
const OPEN = "(?<!\\d)\\d+★[\\d★]*|(?<!★)★+\\d[\\d★]*";
const SIGNED = `${PERCENT}|${RATIO}|${PART}|${OPEN}`;

const WORD = new RegExp(
  `${SIGNED}|${DECIMAL}|${GROUPED}|[\\p{L}\\p{N}]+(?:['’-][\\p{L}\\p{N}]+)*`,
  "gu",
);
const ONLY_SIGNED = new RegExp(`^(?:${SIGNED})$`, "u");
const ONLY_DECIMAL = /^\d+\.\d+$/u;
const ALL_GROUPED = new RegExp(`(?<!\\d)${GROUPED}`, "gu");
const ALL_OPEN = new RegExp(OPEN, "gu");
const SPACES = new RegExp(SPACE, "gu");
/** Runs of digits joined by commas and points, whole, and followed by no line of a fraction. */
const DIGIT_RUNS = /(?<!\d|\d[.,])\d+(?:[.,]\d+)+(?!\d|[.,]\d|\s?\/\s?\d)/gu;

/** A word in the one spelling two texts are compared by: 125000 of 125 000, 20% of 20 %, 3 : 5 of 3:5. */
function spelled(word: string): string {
  if (!/^\d.*\D/u.test(word)) return word;
  if (!ONLY_SIGNED.test(word)) return ungrouped(word);
  return ungrouped(word).replace(SPACES, "").replaceAll(":", " : ");
}

/**
 * The words of a text: letters and digits, with an apostrophe or a hyphen inside a word. What is
 * read as one number is one word, in one spelling however the text spaces it: 125000 for 125 000
 * with its thousands apart, a decimal 1.5, a part of a whole 3/4, a percent 20%, a ratio 3 : 5, and
 * a number whose open digits are stars, 7★32.
 */
export function words(text: string): string[] {
  return (text.match(WORD) ?? []).map(spelled);
}

/** Whether a word is digits with a sign — 3/4, 20 %, 3 : 5, 7★32 —, and so counts no thing by its digits. */
export function isSigned(word: string): boolean {
  return ONLY_SIGNED.test(word);
}

/** A text with the thousands of its numbers put together: 125000 for 125 000. */
export function ungrouped(text: string): string {
  return text.replace(ALL_GROUPED, (number) => number.replace(SPACES, ""));
}

/**
 * A text with the decimals it writes by a comma, as Russian does, written by a point: a comma between
 * two runs of digits that no other comma or point joins to more digits, unless a fraction's line and
 * digits follow. So 1,5 is 1.5, and 1, 5, a list, and 1,2,3 and 2,3/4, lists with no space, stay as
 * they are. It is how the module format reads a Russian text from its version 0.13 on.
 */
export function pointed(text: string): string {
  return text.replace(DIGIT_RUNS, (run) => (/^\d+,\d+$/u.test(run) ? run.replace(",", ".") : run));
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

/** The place of a round number's last figure that is not 0: 1000 of 2000, 10 of 20, 1 of 25. */
function placeOf(n: number): number {
  let place = 1;
  while (n !== 0 && n % (place * 10) === 0) place *= 10;
  return place;
}

/**
 * The numbers a text names in words, each word's by numberIn: a compound counts as its parts' sum,
 * and a hundred, a thousand and a million multiply what stands before them, two hundred thousand as
 * 200000. The word that joins, as the and of one hundred and four, is passed over after a whole
 * hundred where what follows goes on with the number: not in "one hundred and two hundred", nor in
 * "between one hundred and two thousand".
 */
export function wordedNumbers(
  text: string,
  numberIn: (word: string) => number | undefined,
  joins?: string,
): number[] {
  return text.split(/[,.;:!?…—–()«»"“”„]/u).flatMap((run) => numbersInRun(run, numberIn, joins));
}

/** The number a list of words begins with; none where its first word is no number. */
function firstNumber(
  all: readonly string[],
  numberIn: (word: string) => number | undefined,
): number | undefined {
  const end = all.findIndex((word) => numberIn(word) === undefined);
  return numbersInRun((end < 0 ? all : all.slice(0, end)).join(" "), numberIn)[0];
}

/**
 * Whether the number after an "and" goes on with the one before it: smaller than its last figure's
 * place, one hundred and four, or the rest of its thousands, two hundred and thirty thousand. After
 * "between" only a number below a hundred does.
 */
function goesOn(before: number, next: number, between: boolean): boolean {
  if (next < 100) return true;
  if (between) return false;
  return next < placeOf(before) || (before < 1000 && next % 1000 === 0 && next < 100_000);
}

/** The numbers a stretch of a text with no mark of punctuation names in words. */
function numbersInRun(
  text: string,
  numberIn: (word: string) => number | undefined,
  joins?: string,
): number[] {
  const out: number[] = [];
  let run: number | undefined;
  let between = false;
  const all = words(text);
  for (const [i, word] of all.entries()) {
    const value = numberIn(word);
    if (value === undefined && word.toLowerCase() === joins && run !== undefined) {
      const next = run % 100 === 0 ? firstNumber(all.slice(i + 1), numberIn) : undefined;
      if (next !== undefined && goesOn(run, next, between)) continue;
    }
    if (value === undefined) {
      between = word.toLowerCase() === "between" || (between && word.toLowerCase() === joins);
      if (run !== undefined) out.push(run);
      run = undefined;
      continue;
    }
    // Only what stands before a large word and is not multiplied yet: the six of two thousand six hundred.
    const before = run === undefined || !Object.values(LARGE).includes(value) ? 0 : run % value;
    if (run !== undefined && before > 0 && (run === before || value > 100 || before < 10))
      run += before * (value - 1);
    else if (run !== undefined && value < placeOf(run)) run += value;
    else {
      if (run !== undefined) out.push(run);
      run = value;
    }
  }
  if (run !== undefined) out.push(run);
  return out;
}

/**
 * The numbers a text names, in digits — 7, 12.5, 125 000, and both of 3/4 and of 3 : 5 — and in
 * words — seven, twenty-one, two hundred thousand. A number with open digits is the largest it can
 * be, 7932 of 7★32.
 */
export function numbers(text: string): number[] {
  const closed = ungrouped(text).replace(ALL_OPEN, (number) => number.replaceAll("★", "9"));
  const digits = (closed.match(/\d+(?:\.\d+)?/gu) ?? []).map(Number);
  return [...digits, ...wordedNumbers(text, numberWord, "and")];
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

/** The number a word of a text is, in digits or in words; none for any other word, a signed one too. */
export function numberOf(word: string): number | undefined {
  const plain = ungrouped(word);
  return /^\d+$/.test(plain) || ONLY_DECIMAL.test(plain) ? Number(plain) : numberWord(word);
}

/** The clauses of a text, between its marks of punctuation, each as its words; the : of a ratio 3 : 5 is no such mark. */
function clauses(text: string): string[][] {
  return text
    .split(
      /[,;!?()"“”]|:(?<!\d[ \u00a0\u202f]:(?=[ \u00a0\u202f]\d))(?<!\d:(?=\d(?![\d:])))|\.(?!\d)/u,
    )
    .map(words);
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
 * the singular or the plural — "4 small triangles", "three cubes high", "5 cut lines" for cuts. The
 * digits of a part, a percent or a ratio count no thing: "3/4 litres" is no 4 litres; a percent
 * counts percents alone.
 */
export function countsAt(text: string, number: number, word: string): number {
  const thing = singular(word);
  let count = 0;
  for (const clause of clauses(text))
    clause.forEach((token, i) => {
      if (thing === "percent" && token.endsWith("%") && numbers(token)[0] === number) count++;
      if (numberOf(token) !== number) return;
      for (const next of clause.slice(i + 1, i + 4)) {
        if (numberOf(next) !== undefined || isSigned(next)) return;
        if (FUNCTION_WORDS.has(next.toLowerCase())) return;
        if (singular(next) === thing) {
          count++;
          return;
        }
      }
    });
  return count;
}

/**
 * The words of a text that a map of American words holds, as they stand or in the singular, each with
 * the British word. A word the map gives as British is none, though its singular is American: maths.
 */
export function americanWords(
  text: string,
  american: Readonly<Record<string, string>>,
): { word: string; british: string }[] {
  const british = new Set(Object.values(american));
  return words(text).flatMap((word) => {
    const lower = word.toLowerCase();
    if (british.has(lower)) return [];
    const forms = [lower, lower.replace(/s$/, ""), lower.replace(/es$/, ""), singular(lower)];
    const form = forms.find((f) => Object.hasOwn(american, f));
    return form === undefined ? [] : [{ word, british: american[form]! }];
  });
}

/**
 * Whether a text holds a phrase as words of its own, ignoring case: no letter or digit right before
 * or after it, so "1:00" stands in "at 1:00." and not in "11:00", nor "8 balls" in "18 balls". A
 * number stands only as a whole, however it is spaced: "4 litres" is not in "3/4 litres", nor "200
 * coins" in "11 200 coins", nor "by 20" in "by 20 %", nor "5 litres" in "1.5 litres".
 */
export function holdsPhrase(text: string, phrase: string): boolean {
  const spell = (t: string) => t.replace(WORD, spelled);
  const escaped = spell(phrase.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (escaped === "") return false;
  const whole = spell(text);
  const signed = [...whole.matchAll(WORD)]
    .filter(([word]) => isSigned(word) || ONLY_DECIMAL.test(word))
    .map((m) => [m.index, m.index + m[0].length] as const);
  const cuts = (at: number) => signed.some(([from, to]) => from < at && at < to);
  const found = whole.matchAll(
    new RegExp(`(?<![\\p{L}\\p{N}★])${escaped}(?![\\p{L}\\p{N}★])`, "giu"),
  );
  return [...found].some((m) => !cuts(m.index) && !cuts(m.index + m[0].length));
}

/**
 * The counts a text names, in its order: each number, in digits or in words, with the word right
 * after it in its clause when that is no number and no function word, in the singular — "2 red, 3 blue and 4 green
 * balls" is 2 red, 3 blue, 4 green. A scene told in words is these counts. A signed number is one of
 * them by itself, "3/4", with the word after it where it has one, "20 % more".
 */
export function countPhrases(text: string): string[] {
  const out: string[] = [];
  for (const clause of clauses(text))
    clause.forEach((token, i) => {
      const signed = isSigned(token);
      const n = signed ? token : numberOf(token);
      if (n === undefined) return;
      const next = clause[i + 1];
      if (
        next !== undefined &&
        numberOf(next) === undefined &&
        !isSigned(next) &&
        !FUNCTION_WORDS.has(next.toLowerCase())
      )
        out.push(`${n} ${singular(next)}`);
      else if (signed) out.push(token);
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
