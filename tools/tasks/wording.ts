// The words of a translation held to its base's, text by text: what a program can tell of a
// translation that no one reads — its letters, its numbers, its names and terms, its length, how it
// ends, and in Russian the forms that would give away a learner's gender. A rule here is a
// heuristic only where its comment says so; each finds a fault the module format cannot see.

import { creatures, names } from "@altnovatrail/picture-kit";
import { numberWord, pointed, wordedNumbers, words } from "./gates/text.ts";
import { SIDES, sideOf } from "./sides.ts";
import type { Dictionary } from "./translation.ts";

/** A rule a text of a translation breaks, and why. */
export type Wording = { rule: string; message: string };

/**
 * The Latin words of a text: a word with two Latin letters or more, one of them small, as
 * picture-kit tells a word from a code. Capitals alone — a letter of an option, a code word of a
 * cipher — are no words.
 */
export function latinWords(text: string): string[] {
  return (text.match(/\p{L}+/gu) ?? []).filter(
    (word) =>
      (word.match(/\p{Script=Latin}/gu) ?? []).length >= 2 &&
      /(?=\p{Script=Latin})\p{Ll}/u.test(word),
  );
}

const CYRILLIC = /\p{Script=Cyrillic}/u;

/**
 * The quotation marks each language does not write, by its tag: Russian writes «» and „“ inside
 * them, whose closing mark is English's opening one, English “” and ‘’.
 */
const FOREIGN_QUOTES: Readonly<Record<string, RegExp>> = { ru: /[“”‘"]/u, en: /[«»„]/u };

/** A Russian text without its inner pairs „“, whose closing mark is English's opening one. */
function withoutInnerPairs(text: string): string {
  let out = "";
  let from = 0;
  for (let open = text.indexOf("„"); open >= 0; open = text.indexOf("„", from)) {
    let at = open + 1;
    while (at < text.length && !'“”"'.includes(text[at] ?? "")) at++;
    if (text[at] === "“") {
      out += text.slice(from, open);
      from = at + 1;
    } else {
      out += text.slice(from, open + 1);
      from = open + 1;
    }
  }
  return out + text.slice(from);
}

/** The text with what closes it — quotation marks and brackets — taken off its end. */
function withoutClosing(text: string): string {
  let end = text.length;
  while (end > 0 && "»”\"’')]".includes(text[end - 1] ?? "")) end--;
  return text.slice(0, end);
}

const lower = (text: string) => text.toLowerCase().replaceAll("ё", "е");

const RU_UNITS: Readonly<Record<string, number>> = {
  ноль: 0,
  нуль: 0,
  один: 1,
  одна: 1,
  одно: 1,
  одного: 1,
  одной: 1,
  одному: 1,
  одну: 1,
  одним: 1,
  одних: 1,
  одними: 1,
  одном: 1,
  одною: 1,
  два: 2,
  две: 2,
  двух: 2,
  двум: 2,
  двумя: 2,
  двое: 2,
  двоих: 2,
  три: 3,
  трех: 3,
  трем: 3,
  тремя: 3,
  трое: 3,
  троих: 3,
  четыре: 4,
  четырех: 4,
  четырем: 4,
  четырьмя: 4,
  четверо: 4,
  четверых: 4,
  пятеро: 5,
  шестеро: 6,
  семеро: 7,
  сорок: 40,
  сорока: 40,
  сто: 100,
  ста: 100,
  двести: 200,
  двухсот: 200,
  триста: 300,
  трехсот: 300,
  четыреста: 400,
  четырехсот: 400,
  пятьсот: 500,
  пятисот: 500,
  шестьсот: 600,
  шестисот: 600,
  семьсот: 700,
  семисот: 700,
  восемьсот: 800,
  восьмисот: 800,
  девятьсот: 900,
  девятисот: 900,
  тысяча: 1000,
  тысячи: 1000,
  тысячу: 1000,
  тысяч: 1000,
  тысячей: 1000,
  миллион: 1_000_000,
  миллиона: 1_000_000,
  миллионов: 1_000_000,
  девяносто: 90,
  девяноста: 90,
};
// The numbers whose words end in the soft sign and change it in other forms: пять, пяти.
const RU_SOFT: Readonly<Record<string, number>> = {
  пять: 5,
  шесть: 6,
  семь: 7,
  восемь: 8,
  девять: 9,
  десять: 10,
  одиннадцать: 11,
  двенадцать: 12,
  тринадцать: 13,
  четырнадцать: 14,
  пятнадцать: 15,
  шестнадцать: 16,
  семнадцать: 17,
  восемнадцать: 18,
  девятнадцать: 19,
  двадцать: 20,
  тридцать: 30,
  пятьдесят: 50,
  шестьдесят: 60,
  семьдесят: 70,
  восемьдесят: 80,
};

/** The number a Russian word names in one of its forms — семь, семи, двух —, or none. */
export function russianNumber(word: string): number | undefined {
  const w = lower(word);
  if (w in RU_UNITS) return RU_UNITS[w];
  if (w in RU_SOFT) return RU_SOFT[w];
  for (const [nominative, value] of Object.entries(RU_SOFT)) {
    const stem = nominative.slice(0, -1);
    if (w === `${stem}и` || w === `${stem}ью`) return value;
  }
  if (w === "восьми" || w === "восемью") return 8;
  return russianOrdinal(w);
}

// The stems of the Russian ordinals, the forms of each its stem and an adjective's ending: первый,
// второго, двадцатой. третий declines on its own stem, трет- with -ий, -ья, -ье, -ьего and so on.
const RU_ORDINALS: Readonly<Record<string, number>> = {
  перв: 1,
  втор: 2,
  четверт: 4,
  пят: 5,
  шест: 6,
  седьм: 7,
  восьм: 8,
  девят: 9,
  десят: 10,
  одиннадцат: 11,
  двенадцат: 12,
  тринадцат: 13,
  четырнадцат: 14,
  пятнадцат: 15,
  шестнадцат: 16,
  семнадцат: 17,
  восемнадцат: 18,
  девятнадцат: 19,
  двадцат: 20,
  тридцат: 30,
  сороков: 40,
  пятидесят: 50,
  шестидесят: 60,
  семидесят: 70,
  восьмидесят: 80,
  девяност: 90,
  сот: 100,
};
const ADJECTIVE = /^(.+?)(ый|ой|ий|ая|ое|ые|ого|ому|ым|ом|ую|ых|ыми)$/u;
const THIRD = /^трет(ий|ья|ье|ьи|ьего|ьему|ьим|ьем|ью|ьей|ьих|ьими)$/u;

/** The number a Russian ordinal names in one of its forms — первого, третья —, or none. */
function russianOrdinal(w: string): number | undefined {
  if (THIRD.test(w)) return 3;
  const stem = ADJECTIVE.exec(w)?.[1];
  return stem === undefined ? undefined : RU_ORDINALS[stem];
}

/**
 * The numbers a text names in words, in the language of lang; a compound counts as its parts' sum,
 * «сто двадцать пять» as 125, and hundreds, thousands and millions as a product, «две тысячи» as
 * 2000. English joins the tens to the hundreds by "and": one hundred and fifty-four.
 */
export function numbersInWords(text: string, lang: string): number[] {
  return lang === "ru"
    ? wordedNumbers(text, russianNumber)
    : wordedNumbers(text, numberWord, "and");
}

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/**
 * The numbers a text writes in digits: a full stop between digits makes a decimal, and in Russian,
 * where pointed reads it so, a comma; a space, or in English a comma, before three digits and no more
 * parts thousands, «1 000», "1,000". An English 1,5 is a list, 1 and 5. The exponent of a power is a
 * number too, 10 of 2¹⁰, and the raised figure of a unit, cm², is none.
 */
export function numbersInDigits(text: string, lang = "en"): number[] {
  const groups =
    lang === "en"
      ? /(?<=\d)[,\s\u00a0\u202f](?=\d{3}(?!\d))/gu
      : /(?<=\d)[\s\u00a0\u202f](?=\d{3}(?!\d))/gu;
  const whole = text.replace(groups, "");
  const digits = (lang === "ru" ? pointed(whole) : whole).match(/\d+(?:\.\d+)?/gu) ?? [];
  const exponents = text.match(/(?<=[\d)])[⁰¹²³⁴⁵⁶⁷⁸⁹]+/gu) ?? [];
  const lowered = exponents.map((n) => [...n].map((d) => SUPERSCRIPTS.indexOf(d)).join(""));
  return [...digits, ...lowered].map(Number);
}

/** The numbers below zero a text writes, by the sign − right before the digits and after no number or letter. */
function belowZero(text: string, lang: string): string[] {
  const whole = lang === "ru" ? pointed(text) : text;
  return whole.match(/(?<![\p{L}\p{N})\]])−\d+(?:\.\d+)?/gu) ?? [];
}

/** The numbers below zero a text writes with a hyphen for the sign. */
const hyphened = (text: string) => text.match(/(?<![^\s(«„])-\d+(?:[.,]\d+)?/gu) ?? [];

/**
 * The decimals a Russian text writes by a point, 1.5, and the lists it writes with no space after a
 * comma, 1,2,3, where the learner would read a decimal: what the format reads without a word. A day
 * and its month, 03.04, and a date, 3.04.2030, are no decimals.
 */
export function wrongCommas(text: string): { points: string[]; lists: string[] } {
  const runs = text.match(/\d+(?:[.,]\d+)+(?:\s?\/\s?\d+)?/gu) ?? [];
  const points = runs.filter((run) => /^(?:0|[1-9]\d*)\.\d+$/u.test(run));
  const lists = runs.filter((run) => run.includes(",") && !/^\d+,\d+$/u.test(run));
  return { points, lists };
}

/** What parts the two coordinates of a point: in Russian a semicolon, since its comma is the decimal's. */
const partsPoint = (lang: string) => (lang === "ru" ? ";" : ",");
// A coordinate: a number, a fraction among them, a letter that stands for one, or a "?".
const COORDINATE = "−?(?:\\d+(?:[./]\\d+)?|[a-z])|\\?";

/** The points a text in lang writes by their two coordinates, (−2, 3) or in Russian (−2; 3), each as English writes it. */
function pointsOf(text: string, lang: string): string[] {
  const point = new RegExp(`\\((${COORDINATE})${partsPoint(lang)}\\s(${COORDINATE})\\)`, "gu");
  return [...(lang === "ru" ? pointed(text) : text).matchAll(point)].map(
    ([, x, y]) => `(${x}, ${y})`,
  );
}

/**
 * The class of how a text ends, once closing quotation marks and brackets are taken off: a
 * question, an exclamation, an ellipsis, a full stop, a colon, or none of them.
 */
export function ending(text: string): string {
  const end = withoutClosing(text.trimEnd());
  if (end.endsWith("…") || end.endsWith("...")) return "…";
  const last = end.at(-1) ?? "";
  return "?!.:;".includes(last) && last !== "" ? last : "none";
}

/** A name of the table in a text: the English name as a word, with a capital and nothing after it but no letter. */
const named = (text: string, name: string) =>
  new RegExp(`(?<!\\p{L})${name}(?!\\p{L})`, "u").test(text);

/**
 * The beginnings of a Russian name, one of which each form of it has: what its nominative and
 * genitive share. A name whose vowel falls out, as Лев and Льва, shares one letter, which marks
 * nobody: it has two, the nominative and the genitive less its ending, Льв.
 */
export function stemsOf(nom: string, gen: string): string[] {
  let i = 0;
  while (i < nom.length && nom[i] === gen[i]) i++;
  return i < 2 ? [nom, gen.slice(0, -1)] : [nom.slice(0, i)];
}

/** Whether a Russian text has a word that begins as a name of the table does in one of its forms. */
const says = (text: string, stems: readonly string[]) =>
  new RegExp(`(?<!\\p{L})(?:${stems.join("|")})`, "u").test(text);

/**
 * What a text is free of, since picture-kit words it in the language and not the translator: the
 * ending and question marks of its base, as of a picture's words and the options of a task the
 * converter writes; and the signs of decimals, of numbers below zero and of points, as of the words
 * of every picture, which write a place by a point, (7.5, 2.6), in Russian too.
 */
export type Free = { ending?: boolean; signs?: boolean };

/**
 * The rules a translated text breaks against its base's, by the language of each: base in from,
 * given in to. A program reads no meaning, so the rules hold what can be counted and matched.
 */
export function wordingOf(
  base: string,
  given: string,
  from: string,
  to: string,
  dictionary: Dictionary,
  extraTerms: Dictionary["terms"] = [],
  free: Free = {},
): Wording[] {
  const out: Wording[] = [];
  const add = (rule: string, message: string) => out.push({ rule, message });
  if (to === "ru") {
    const latin = latinWords(given);
    if (latin.length > 0)
      add("translation.script", `Latin words in a Russian text: ${[...new Set(latin)].join(", ")}`);
  } else if (to === "en" && CYRILLIC.test(given)) {
    add("translation.script", "Cyrillic letters in an English text");
  }
  const quotes = FOREIGN_QUOTES[to];
  if (quotes?.test(to === "ru" ? withoutInnerPairs(given) : given))
    add(
      "translation.form",
      `quotation marks of another language: ${to === "ru" ? "«» and „“" : "“” and ‘’"} here`,
    );
  if (to === "ru" && !free.signs) {
    const { points, lists } = wrongCommas(given);
    if (points.length > 0)
      add(
        "translation.decimal",
        `a decimal written with a point, ${points.join(", ")}: Russian writes the comma`,
      );
    if (lists.length > 0)
      add("translation.decimal", `a list with no space after its commas, ${lists.join("; ")}`);
  }
  const side = sideOf(base, from);
  const opens = side && SIDES[to]?.[side];
  if (opens && !given.startsWith(opens))
    add(
      "translation.side",
      `its base opens as "${SIDES[from]![side]}", and it does not as "${opens}"`,
    );
  const phrase = dictionary.phrases[base.trim()];
  if (phrase !== undefined && given.trim() !== phrase)
    add("translation.phrase", `the dictionary translates "${base.trim()}" as "${phrase}" alone`);
  if (!free.ending && ending(base) !== ending(given))
    add("translation.form", `ends as "${ending(given)}", and its base as "${ending(base)}"`);
  const questions = (text: string) => (text.match(/\?/gu) ?? []).length;
  if (!free.ending && questions(base) !== questions(given))
    add("translation.form", `${questions(given)} question marks, and its base ${questions(base)}`);
  const said = (text: string, lang: string) =>
    new Set([...numbersInDigits(text, lang), ...numbersInWords(text, lang)]);
  const baseDigits = numbersInDigits(base, from);
  const givenDigits = numbersInDigits(given, to);
  const givenAll = said(given, to);
  const baseAll = said(base, from);
  const lost = baseDigits.filter((n) => !givenAll.has(n));
  const added = givenDigits.filter((n) => !baseAll.has(n));
  if (lost.length > 0)
    add("translation.numbers", `says no ${[...new Set(lost)].join(", ")}, which its base writes`);
  if (added.length > 0)
    add(
      "translation.numbers",
      `writes ${[...new Set(added)].join(", ")}, which its base does not say`,
    );
  const signed = (list: readonly string[]) => [...new Set(list)].sort().join(", ") || "none";
  const [below, kept] = [signed(belowZero(base, from)), signed(belowZero(given, to))];
  if (!free.signs && below !== kept)
    add("translation.sign", `the numbers below zero are ${kept}, and its base's ${below}`);
  if (!free.signs && hyphened(given).length > hyphened(base).length)
    add("translation.sign", `${hyphened(given).join(", ")} with a hyphen: the sign is −`);
  const places = pointsOf(given, to);
  const unkept = new Set(pointsOf(base, from).filter((point) => !places.includes(point)));
  if (!free.signs && unkept.size > 0)
    add(
      "translation.point",
      `the point ${[...unkept].join(", ")} of its base is not here: write a point as ${to === "ru" ? "(−2; 3) or (1,5; 4)" : "(−2, 3) or (1.5, 4)"}`,
    );
  const most = Math.ceil(words(base).length * dictionary.limits.ratio) + dictionary.limits.slack;
  const length = words(to === "ru" ? pointed(given) : given).length;
  if (length > most)
    add(
      "translation.length",
      `${length} words, and at most ${most} for the ${words(base).length} of its base`,
    );
  if (from === "en" && to === "ru") {
    // Dot paper, as a picture's words call it, is no girl named Dot.
    const people = base.replaceAll("Dot paper", "dot paper");
    for (const [name, entry] of Object.entries(names)) {
      if (!named(people, name)) continue;
      // Jun alone, as a box among the months, and worded as the month, is no child named Jun.
      if (name === "Jun" && base === "Jun" && given === "Июн") continue;
      if (!says(given, stemsOf(entry.ru.nom, entry.ru.gen)))
        add(
          "translation.names",
          `names ${name}, whom the table of names calls ${entry.ru.nom} (${entry.ru.gen})`,
        );
    }
    for (const [name, entry] of Object.entries(creatures)) {
      if (!named(base, name)) continue;
      if (!says(lower(given), stemsOf(entry.ru.nom, entry.ru.gen).map(lower)))
        add(
          "translation.names",
          `names the creatures ${name}, which the table of names calls ${entry.ru.nom}`,
        );
    }
  }
  for (const term of [...dictionary.terms, ...extraTerms]) {
    // A phrase the term excepts is no use of it, and a word in capitals is a code, as STAR.
    const read = (term.except ?? []).reduce(
      (text, phrase) =>
        text.replace(new RegExp(`(?<!\\p{L})${escaped(phrase)}(?!\\p{L})`, "giu"), " "),
      base,
    );
    const holds = term.base.some((word) =>
      [...read.matchAll(new RegExp(`(?<!\\p{L})${escaped(word)}(?!\\p{L})`, "giu"))].some(
        ([found]) => found.length < 2 || found !== found.toUpperCase(),
      ),
    );
    if (!holds) continue;
    const said = term.words.some((word) =>
      new RegExp(`(?<!\\p{L})${escaped(lower(word))}`, "u").test(lower(given)),
    );
    if (!said)
      add(
        "translation.terms",
        `its base says ${term.base[0]}, which the dictionary words as ${term.words.join(" or ")}`,
      );
  }
  if (to === "ru") out.push(...genderOf(given));
  return out;
}

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The forms that give away the learner's gender in Russian, said to the learner: the past tense
// after ты, with at most two of the words that may stand between, a short adjective after ты, and
// a past tense alone before an exclamation mark, as «Нашёл!». A heuristic: a word in -л or -ла right
// after ты and those words is taken for a past tense, so «ты видишь два числа» is none, and a noun
// there, as «ты стола», would be taken for one; an adverb in -ла, as «сначала», is none.
const GENDERED = [
  /(?<!\p{L})ты\s+(?:(?:не|уже|ещё|еще|всё|все|верно|правильно|сразу|сначала|потом|тоже|только|точно|сам|сама)\s+){0,2}(?!(?:сначала|дотла)(?!\p{L}))\p{L}+(?:л|ла|лся|лась)(?!\p{L})/iu,
  /(?<!\p{L})ты\s+(?:\p{L}+\s+)?(?:прав|права|готов|готова|уверен|уверена|рад|рада|должен|должна|сам|сама)(?!\p{L})/iu,
  /(?:^|[.!?…]\s+|[«"]\s*)\p{L}+(?:л|ла|лся|лась)!/u,
];

/** The forms of a Russian text that give away the gender of whom it speaks to. */
export function genderOf(text: string): Wording[] {
  return GENDERED.some((form) => form.test(text))
    ? [
        {
          rule: "translation.gender",
          message: "a form that gives away the learner's gender: say it in a form without gender",
        },
      ]
    : [];
}

/** The words of a leak phrase that name a number, in the language of lang. */
function namedNumbers(phrases: readonly string[], lang: string): Set<number> {
  return new Set(phrases.flatMap((phrase) => numbersInWords(phrase, lang)));
}

/**
 * The rules the words of a translation — its units or its leak phrases — break against the base's:
 * the script of the language, and of leak phrases, a number the base's name in words that the
 * translation's name in none of theirs, so that the answer in words leaks in no language.
 */
export function wordsOf(
  base: readonly string[],
  given: readonly string[],
  from: string,
  to: string,
  leaks: boolean,
): Wording[] {
  const out: Wording[] = [];
  for (const word of given) {
    if (to === "ru" && latinWords(word).length > 0)
      out.push({ rule: "translation.script", message: `Latin words in a Russian word: ${word}` });
    if (to === "en" && CYRILLIC.test(word))
      out.push({
        rule: "translation.script",
        message: `Cyrillic letters in an English word: ${word}`,
      });
  }
  if (leaks) {
    const said = namedNumbers(given, to);
    for (const n of namedNumbers(base, from))
      if (!said.has(n))
        out.push({
          rule: "translation.leaks",
          message: `no leak phrase names ${n} in words, as one of its base's does`,
        });
  }
  return out;
}

// Of a widget's scene, the members whose strings a translation may change: the words a kind draws
// or says. Every other string of a scene is an ID, a reference or a value the kind reads, which the
// translation keeps, so that its parts and its key stay the base's. A kind that draws words under
// another member needs it here before its scene is translated; a letter of a node's mark, one of a
// word written on a card, the letters written on balance's things alike, which the kind reads by
// their places, the names of the boxes things are shared out among, given by place too, and who gets
// and what is shared out in the plans of bars, are words as well, and any other letter names a thing.
export const SCENE_WORDS = new Set([
  "label",
  "name",
  "text",
  "short",
  "words",
  "same",
  "untold",
  "none",
  "front",
  "back",
  "top",
  "title",
  "tag",
  "unit",
]);

// The members under which every string is an ID the kind reads, whatever member holds it: a clue
// of line names its thing by the thing's ID, {name: max}.
export const SCENE_IDS = new Set(["clues"]);

// The values a kind reads under a member that holds a word elsewhere, by the member above: a road of
// moves is told in m or km, and a job of bars in hours or minutes, which the kinds word themselves,
// while a unit of dots is the word it draws; a brace of bars names under same the strip whose equal
// part it takes.
export const SCENE_VALUES = new Set(["road.unit", "job.unit", "braces.same"]);

// The members that hold a map of words, each of its strings a word whatever its key: views' words,
// {arrow: Front}.
const WORD_MAPS = new Set(["words"]);

/**
 * Whether a string of a scene at its place is a word the kind draws: its member is one of
 * SCENE_WORDS, or a member above it holds a map of words — so {words: {arrow: Front}} is a word,
 * and {arrow: left} and the group IDs of {same: {a: guests}} are none —, or it is the letter of a
 * node's mark, {node_marks: {"v1:h1": {letter: O}}}, or one of the letters of things alike, {alike:
 * {letters: [A, B, C]}}, or the name of a box things are shared out among, {spread: {boxes: [Mon,
 * Tue]}}, or who gets or what is shared out in plans, {plans: {who: Vases, what: Flowers}}, and no
 * member above it is one of SCENE_IDS, nor is it one of SCENE_VALUES.
 */
export function isSceneWord(at: readonly string[]): boolean {
  const keys = at.filter((key) => !/^\d+$/.test(key));
  const member = keys.at(-1);
  return (
    !keys.some((key) => SCENE_IDS.has(key)) &&
    !SCENE_VALUES.has(keys.slice(-2).join(".")) &&
    ((member !== undefined && SCENE_WORDS.has(member)) ||
      keys.some((key) => WORD_MAPS.has(key)) ||
      (member === "letter" && keys.includes("node_marks")) ||
      (member === "letters" && keys.includes("alike")) ||
      (member === "boxes" && keys.includes("spread")) ||
      ((member === "who" || member === "what") && keys.at(-2) === "plans"))
  );
}

/** Each string of a translated scene that changes what no word of the kind is, by its place. */
export function sceneIds(base: unknown, given: unknown, at: string[] = []): string[] {
  if (typeof base === "string") return given === base || isSceneWord(at) ? [] : [at.join("/")];
  if (Array.isArray(base))
    return base.flatMap((inner, i) =>
      sceneIds(inner, Array.isArray(given) ? given[i] : undefined, [...at, String(i)]),
    );
  if (typeof base === "object" && base !== null)
    return Object.entries(base).flatMap(([key, inner]) =>
      sceneIds(inner, (given as Record<string, unknown> | undefined)?.[key], [...at, key]),
    );
  return [];
}
