import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyDictionary } from "./translation.ts";
import {
  ending,
  genderOf,
  latinWords,
  numbersInDigits,
  numbersInWords,
  russianNumber,
  sceneIds,
  stemOf,
  wordingOf,
  wordsOf,
} from "./wording.ts";

const ru = emptyDictionary("ru");
const rules = (base: string, given: string, dictionary = ru, from = "en", to = "ru") =>
  wordingOf(base, given, from, to, dictionary).map((w) => w.rule);

test("a Latin word is two Latin letters with a small one, and capitals alone are none", () => {
  assert.deepEqual(latinWords("Слово BUS и буква S, а не bus или Bus"), ["bus", "Bus"]);
  assert.deepEqual(latinWords("A, B и C"), []);
});

test("a Russian number is read in its forms, and a compound as the sum of its parts", () => {
  assert.equal(russianNumber("Семи"), 7);
  assert.equal(russianNumber("двух"), 2);
  assert.equal(russianNumber("пятью"), 5);
  assert.equal(russianNumber("восьми"), 8);
  assert.equal(russianNumber("трёх"), 3);
  assert.equal(russianNumber("утка"), undefined);
  assert.deepEqual(numbersInWords("двадцать пять уток и три гуся", "ru"), [25, 3]);
  assert.deepEqual(numbersInWords("five ducks and two geese", "en"), [5, 2]);
  assert.deepEqual(numbersInWords("один два", "ru"), [1, 2]);
  assert.deepEqual(numbersInDigits("9:30, 2,5 и 1.5"), [9, 30, 2.5, 1.5]);
});

test("an ending is the class of the last mark, quotation marks and brackets aside", () => {
  assert.equal(ending("Сколько?»"), "?");
  assert.equal(ending("Посмотри…"), "…");
  assert.equal(ending("Look..."), "…");
  assert.equal(ending("Так:"), ":");
  assert.equal(ending("Привет"), "none");
  assert.equal(ending(""), "none");
});

test("a stem is what the nominative and the genitive share, two letters at least", () => {
  assert.equal(stemOf("Том", "Тома"), "Том");
  assert.equal(stemOf("Пёс", "Пса"), "Пё");
});

test("a faithful translation breaks no rule", () => {
  assert.deepEqual(rules("Tom has 5 ducks. How many legs?", "У Тома 5 уток. Сколько ног?"), []);
});

test("each rule finds its fault", () => {
  assert.deepEqual(rules("Tap the gear.", "Нажми на gear."), ["translation.script"]);
  assert.deepEqual(rules("Tap the gear.", "Нажми на “шестерёнку”."), ["translation.form"]);
  assert.deepEqual(rules("How many?", "Сколько."), ["translation.form", "translation.form"]);
  assert.deepEqual(rules("There are 5 ducks.", "Тут утки."), ["translation.numbers"]);
  assert.deepEqual(rules("There are five ducks.", "Тут 5 уток."), []);
  assert.deepEqual(rules("There are ducks.", "Тут 5 уток."), ["translation.numbers"]);
  assert.deepEqual(rules("One two.", "Раз два три четыре пять шесть семь."), [
    "translation.length",
  ]);
  assert.deepEqual(rules("Tom counts.", "Пётр считает."), ["translation.names"]);
  assert.deepEqual(rules("Two Pibs sing.", "Две зопы поют."), ["translation.names"]);
  assert.deepEqual(rules("Two Pibs sing.", "Два пиба поют."), []);
  assert.deepEqual(rules("Ты нашёл.", "Ты нашёл."), ["translation.gender"]);
});

test("a phrase and a term of the dictionary hold their words", () => {
  const dictionary = {
    ...ru,
    phrases: { Yes: "Да" },
    terms: [{ base: ["gear", "gears"], words: ["шестер"] }],
  };
  assert.deepEqual(rules("Yes", "Ага", dictionary), ["translation.phrase"]);
  assert.deepEqual(rules("Yes", "Да", dictionary), []);
  assert.deepEqual(rules("Turn the gears.", "Поверни колёса.", dictionary), ["translation.terms"]);
  assert.deepEqual(rules("Turn the gears.", "Поверни шестерёнки.", dictionary), []);
  const extra = wordingOf("A tile.", "Плитка.", "en", "ru", ru, [
    { base: ["tile"], words: ["костяшк"] },
  ]);
  assert.deepEqual(
    extra.map((w) => w.rule),
    ["translation.terms"],
  );
});

test("into English, Cyrillic and Russian quotation marks are refused", () => {
  const en = emptyDictionary("en");
  assert.deepEqual(rules("Нажми.", "Tap «it».", en, "ru", "en"), ["translation.form"]);
  assert.deepEqual(rules("Нажми.", "Tap кнопку.", en, "ru", "en"), ["translation.script"]);
});

test("the forms of a past tense or a short adjective after ты give away the gender", () => {
  assert.equal(genderOf("Ты всё верно нашла.").length, 1);
  assert.equal(genderOf("Ты прав.").length, 1);
  assert.equal(genderOf("Нашёл!").length, 1);
  assert.deepEqual(genderOf("Верно! Получилось!"), []);
});

test("words hold their script, and leak phrases each number their base's name in words", () => {
  assert.deepEqual(wordsOf(["five ducks"], ["5 уток", "пять уток"], "en", "ru", true), []);
  assert.deepEqual(
    wordsOf(["five ducks"], ["5 уток"], "en", "ru", true).map((w) => w.rule),
    ["translation.leaks"],
  );
  assert.deepEqual(
    wordsOf(["duck"], ["duck"], "en", "ru", false).map((w) => w.rule),
    ["translation.script"],
  );
  assert.deepEqual(
    wordsOf(["утка"], ["утка"], "ru", "en", false).map((w) => w.rule),
    ["translation.script"],
  );
});

test("a scene's string changed is refused unless a kind draws it as words", () => {
  const base = { id: "g1", things: [{ id: "a", label: "Gear", colour: "red" }], title: "Gears" };
  assert.deepEqual(
    sceneIds(base, {
      id: "g1",
      things: [{ id: "a", label: "Шестерёнка", colour: "red" }],
      title: "Шестерёнки",
    }),
    [],
  );
  assert.deepEqual(
    sceneIds(base, { id: "g2", things: [{ id: "b", label: "Gear", colour: "red" }] }),
    ["id", "things/0/id"],
  );
  assert.deepEqual(sceneIds(5, 6), []);
});

test("Russian quotation marks inside «» are „“, and numbers in words take every form", () => {
  assert.deepEqual(rules('The word "Lapki" is short.', "Слово „Лапки“ короткое."), []);
  assert.deepEqual(rules("Take 1 pear.", "Возьми одну грушу."), []);
  assert.deepEqual(rules("Put 2 apples with 3 pears.", "Положи двумя руками тремя."), []);
  assert.deepEqual(numbersInWords("сто двадцать пять и две тысячи", "ru"), [125, 2000]);
  assert.deepEqual(numbersInWords("тысяча", "ru"), [1000]);
  assert.deepEqual(numbersInWords("one hundred and fifty-four, two and three", "en"), [154, 2, 3]);
  assert.deepEqual(numbersInDigits("1 000 и 2,5", "ru"), [1000, 2.5]);
  assert.deepEqual(numbersInDigits("1,000 and 2.5"), [1000, 2.5]);
  assert.deepEqual(rules("The price is 1,000 coins.", "Цена 1 000 монет."), []);
});

test("a noun in -ла after ты is no past tense", () => {
  assert.deepEqual(genderOf("Сколько ты видишь два числа?"), []);
  assert.equal(genderOf("Ты уже нашла его?").length, 1);
});
