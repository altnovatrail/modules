import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyDictionary } from "./translation.ts";
import {
  ending,
  genderOf,
  isSceneWord,
  latinWords,
  numbersInDigits,
  numbersInWords,
  russianNumber,
  sceneIds,
  stemsOf,
  wordingOf,
  wordsOf,
  wrongCommas,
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
});

test("a comma makes a decimal in Russian alone, and the exponent of a power is a number", () => {
  assert.deepEqual(numbersInDigits("9:30, 2,5 и 1.5", "ru"), [9, 30, 2.5, 1.5]);
  assert.deepEqual(numbersInDigits("числа 1, 5 и 2,3/4", "ru"), [1, 5, 2, 3, 4]);
  assert.deepEqual(numbersInDigits("boxes 1,5 and 1.5, and 1,000"), [1, 5, 1.5, 1000]);
  assert.deepEqual(numbersInDigits("2¹⁰ + (3)², 7 cm²"), [2, 3, 7, 10, 2]);
});

test("a Russian text writes a decimal with a comma, and a list with a space after it", () => {
  assert.deepEqual(wrongCommas("1,5 и 2, 3; 03.04 и 3.04.2030, в 9:30"), {
    points: [],
    lists: [],
  });
  assert.deepEqual(wrongCommas("1.5 и 0.25, карточки 1,2,3 и 2,3/4"), {
    points: ["1.5", "0.25"],
    lists: ["1,2,3", "2,3/4"],
  });
  assert.deepEqual(rules("A rope of 1.5 m.", "Верёвка в 1,5 м."), []);
  assert.deepEqual(rules("A rope of 1.5 m.", "Верёвка в 1.5 м."), ["translation.decimal"]);
  assert.deepEqual(rules("Cards 1, 2, 3.", "Карточки 1, 2, 3."), []);
  assert.deepEqual(rules("Cards 1, 2, 3.", "Карточки 1,2,3."), ["translation.decimal"]);
  assert.deepEqual(rules("Cards 1 and 5.", "Карточки 1,5."), [
    "translation.numbers",
    "translation.numbers",
  ]);
  const en = emptyDictionary("en");
  assert.deepEqual(rules("Верёвка в 1,5 м.", "A rope of 1.5 m.", en, "ru", "en"), []);
});

test("an option that names a side names the same one in its translation", () => {
  const base = "Impossible: the sum is odd";
  assert.deepEqual(rules(base, "Нельзя: сумма нечётная"), []);
  for (const given of ["Можно: сумма нечётная", "Невозможно: сумма нечётная"])
    assert.deepEqual(rules(base, given), ["translation.side"], given);
  assert.deepEqual(rules("Possible: the sum is even", "Можно: сумма чётная"), []);
});

test("an ending is the class of the last mark, quotation marks and brackets aside", () => {
  assert.equal(ending("Сколько?»"), "?");
  assert.equal(ending("Посмотри…"), "…");
  assert.equal(ending("Look..."), "…");
  assert.equal(ending("Так:"), ":");
  assert.equal(ending("Привет"), "none");
  assert.equal(ending(""), "none");
  assert.equal(ending("Он спросил: «Да?»)"), "?");
  assert.equal(ending('Say "yes."’)]'), ".");
  assert.equal(ending("»”"), "none");
});

test("a stem is what the nominative and the genitive share, and a name that loses its vowel has two", () => {
  assert.deepEqual(stemsOf("Том", "Тома"), ["Том"]);
  assert.deepEqual(stemsOf("Лев", "Льва"), ["Лев", "Льв"]);
  for (const given of ["Лев считает.", "Бабушка Льва.", "Приехали ко Льву."])
    assert.deepEqual(rules("Lev counts.", given), [], given);
  for (const given of ["Лена считает.", "Лёд считает.", "Нальём."])
    assert.deepEqual(rules("Lev counts.", given), ["translation.names"], given);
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
  assert.deepEqual(rules("Two Pibs sing.", "Две зебы поют."), ["translation.names"]);
  assert.deepEqual(rules("Dot paper: two bags.", "Бумага: два мешка."), []);
  assert.deepEqual(rules("Dot has two bags.", "У Тома два мешка."), ["translation.names"]);
  assert.deepEqual(rules("Jun", "Июн"), []);
  assert.deepEqual(rules("Jun", "Том"), ["translation.names"]);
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
  assert.deepEqual(rules('Words "a" and "b".', "Слова „а“ и „б“."), []);
  assert.notDeepEqual(rules('The word "Lapki" is short.', "Слово „Лапки” короткое."), []);
  assert.notDeepEqual(rules('The word "Lapki" is short.', "Слово „Лапки короткое“ — “вот”."), []);
  assert.deepEqual(rules("Take 1 pear.", "Возьми одну грушу."), []);
  assert.deepEqual(rules("Put 2 apples with 3 pears.", "Положи двумя руками тремя."), []);
  assert.deepEqual(numbersInWords("сто двадцать пять и две тысячи", "ru"), [125, 2000]);
  assert.deepEqual(numbersInWords("тысяча", "ru"), [1000]);
  assert.deepEqual(numbersInWords("one hundred and fifty-four, two and three", "en"), [154, 2, 3]);
  assert.deepEqual(
    numbersInWords("two thousand six hundred and eighty-five, four thousand six hundred", "en"),
    [2685, 4600],
  );
  assert.deepEqual(
    numbersInWords("ten thousand and five, two hundred thousand", "en"),
    [10005, 200000],
  );
  assert.deepEqual(
    numbersInWords("миллион, два миллиона и сто двадцать пять тысяч", "ru"),
    [1_000_000, 2_000_000, 125_000],
  );
  assert.deepEqual(numbersInWords("a million and three hundred thousand", "en"), [1_300_000]);
  assert.deepEqual(rules("A city has 1 000 000 people.", "В городе миллион человек."), []);
  assert.deepEqual(rules("Take 3/4 or 20 % of 3 : 5.", "Возьми 3/4 или 20 % от 3 : 5."), []);
  assert.deepEqual(rules("Eat 3/4 of 7★32.", "Съешь 3/5 от 7★32."), [
    "translation.numbers",
    "translation.numbers",
  ]);
  assert.deepEqual(numbersInDigits("1 000 и 2,5", "ru"), [1000, 2.5]);
  assert.deepEqual(numbersInDigits("1,000 and 2.5"), [1000, 2.5]);
  assert.deepEqual(rules("The price is 1,000 coins.", "Цена 1 000 монет."), []);
});

test("a noun in -ла after ты is no past tense", () => {
  assert.deepEqual(genderOf("Сколько ты видишь два числа?"), []);
  assert.equal(genderOf("Ты уже нашла его?").length, 1);
  assert.deepEqual(genderOf("Ты сначала считаешь, потом проверяешь."), []);
  assert.equal(genderOf("Ты сначала нашла его?").length, 1);
});

test("a term's excepted phrase and a code in capitals are no use of the term", () => {
  const dictionary = {
    ...ru,
    terms: [
      { base: ["ear", "ears"], words: ["уш", "ух"], except: ["ear of corn", "ears of corn"] },
      { base: ["star", "stars"], words: ["звезд"] },
    ],
  };
  assert.deepEqual(
    rules("A crow pecks an ear of corn.", "Ворона клюёт початок кукурузы.", dictionary),
    [],
  );
  assert.deepEqual(rules("The ear of the cat.", "Початок кошки.", dictionary), [
    "translation.terms",
  ]);
  assert.deepEqual(rules("An ear of corn and an ear.", "Початок и початок.", dictionary), [
    "translation.terms",
  ]);
  assert.deepEqual(rules("The code word is STAR.", "Кодовое слово — STAR.", dictionary), []);
  assert.deepEqual(rules("A Star shines.", "Светит луна.", dictionary), ["translation.terms"]);
});

test("Russian ordinals are their numbers, and no number joins across a mark", () => {
  assert.deepEqual(numbersInWords("у первого и третьей, двадцать второй", "ru"), [1, 3, 22]);
  assert.deepEqual(numbersInWords("четвёртое и сотых", "ru"), [4, 100]);
  assert.deepEqual(numbersInWords("тридцать, шесть", "ru"), [30, 6]);
  assert.deepEqual(numbersInWords("тридцать шесть", "ru"), [36]);
  assert.deepEqual(rules("The 1st and the 2nd symbol.", "Знак первого и второго символа."), []);
});

test("the words picture-kit and the converter write keep their own ending and question marks", () => {
  const picture = (base: string, given: string) =>
    wordingOf(base, given, "en", "ru", ru, [], { ending: true }).map((w) => w.rule);
  assert.deepEqual(picture("A post is marked ?", "Столб подписан знаком вопроса."), []);
  assert.deepEqual(picture("A post.", "A post."), ["translation.script"]);
});

test("a string under a member of words is a word, and one under clues is an ID", () => {
  const views = { words: { arrow: "Front" } };
  assert.deepEqual(sceneIds(views, { words: { arrow: "Спереди" } }), []);
  const arrows = { symbols: { "arrow-left": { arrow: "left" } } };
  assert.deepEqual(sceneIds(arrows, { symbols: { "arrow-left": { arrow: "влево" } } }), [
    "symbols/arrow-left/arrow",
  ]);
  const line = {
    things: { max: { picture: "boy", name: "Max" } },
    clues: [{ id: "max-not-first", name: "max", not: [1] }],
  };
  assert.deepEqual(
    sceneIds(line, {
      things: { max: { picture: "boy", name: "Макс" } },
      clues: [{ id: "max-not-first", name: "max", not: [1] }],
    }),
    [],
  );
  assert.deepEqual(
    sceneIds(line, {
      things: { max: { picture: "boy", name: "Макс" } },
      clues: [{ id: "max-not-first", name: "макс", not: [1] }],
    }),
    ["clues/0/name"],
  );
  assert.equal(isSceneWord(["clues", "0", "name"]), false);
  assert.equal(isSceneWord(["goal", "same", "a"]), false, "a group's ID under same");
  assert.equal(isSceneWord(["words", "same"]), true);
  assert.equal(isSceneWord(["things", "max", "name"]), true);
  assert.equal(isSceneWord(["sheets", "0", "tag"]), true, "the words on a sheet of cycle");
  assert.equal(isSceneWord(["plane", "unit"]), true, "the unit dots writes after a length");
  assert.equal(isSceneWord(["road", "unit"]), false, "what a road of moves is told in");
  const brace = ["strips", "braces", "2", "same"];
  assert.equal(isSceneWord(brace), false, "the strip a brace of bars takes the equal part of");
  assert.equal(isSceneWord(["job", "unit"]), false, "what a job of bars is told in");
  const mark = ["sheet", "node_marks", "v1:h1", "letter"];
  assert.equal(isSceneWord(mark), true, "a letter of a word written on a card of cells");
  assert.equal(isSceneWord(["things", "red", "letter"]), false, "the letter that names a thing");
  assert.equal(isSceneWord(["alike", "letters", "0"]), true, "a letter written on a thing alike");
  assert.equal(isSceneWord(["letters", "0"]), false, "letters that are no things alike");
  assert.equal(isSceneWord(["spread", "boxes", "0"]), true, "the name of a box things go into");
  assert.equal(isSceneWord(["boxes", "0"]), false, "boxes that no things are shared out among");
  assert.equal(isSceneWord(["plans", "who"]), true, "who gets in two plans of bars");
  assert.equal(isSceneWord(["plans", "what"]), true, "what two plans of bars share out");
  assert.equal(isSceneWord(["clue", "who"]), false, "who a clue is about");
});

test("a translation keeps the sign of each number below zero", () => {
  const base = "The point is −4, and 3 + (−1.5) is 7 − 5.5.";
  assert.deepEqual(rules(base, "Точка −4, а 3 + (−1,5) — это 7 − 5,5."), []);
  assert.deepEqual(rules(base, "Точка 4, а 3 + 1,5 — это 7 − 5,5."), ["translation.sign"]);
  assert.deepEqual(rules("It is −4.", "Это -4."), ["translation.sign", "translation.sign"]);
  assert.deepEqual(rules("Rooms 7-9 and 4.", "Комнаты 7-9 и −4."), ["translation.sign"]);
});

test("a point keeps its two coordinates, which Russian parts by a semicolon", () => {
  const base = "The pin is at (−2, 3).";
  assert.deepEqual(rules(base, "Булавка в точке (−2; 3)."), []);
  // The semicolon lost, the comma of a list, and the one of a decimal; the two swapped.
  for (const given of ["(−2, 3)", "(−2;3)", "(3; −2)", "(−2 и 3)"])
    assert.deepEqual(rules(base, `Булавка в точке ${given}.`), ["translation.point"], given);
  assert.deepEqual(rules("(−2, 3)", "(−2; 3)"), []);
  assert.deepEqual(rules("(−2, 3)", "(−2, 3)"), ["translation.point"]);
  assert.deepEqual(rules("From (1.5, 4) to (x, 1/2).", "Из (1,5; 4) в (x; 1/2)."), []);
  assert.deepEqual(rules("From (1.5, 4) to (4, ?).", "Из (1,5; 4) в (4, ?)."), [
    "translation.point",
  ]);
  const [found] = wordingOf("(0, 5) and (0, 5)", "(0, 5) и (0, 5)", "en", "ru", ru);
  assert.match(
    found!.message,
    /^the point \(0, 5\) of its base is not here: write a point as \(−2; 3\)/,
  );

  // No point: three numbers, and words in brackets. Into English the comma comes back.
  assert.deepEqual(rules("Cards (1, 2, 3) go.", "Карточки (1, 2, 3) уходят."), []);
  assert.deepEqual(rules("Rows (2, then 3).", "Ряды (2, потом 3)."), []);
  const en = emptyDictionary("en");
  assert.deepEqual(rules("Точка (1,5; 4).", "The point (1.5, 4).", en, "ru", "en"), []);
  assert.deepEqual(rules("Точка (1,5; 4).", "The point (1.5; 4).", en, "ru", "en"), [
    "translation.point",
  ]);
});

test("the words of a picture are picture-kit's, its places with a point", () => {
  const of = (given: string, free = {}) =>
    wordingOf("A dot at (7.5, 2)?", given, "en", "ru", ru, [], free).map((w) => w.rule);
  assert.deepEqual(of("Точка на (7.5, 2)", { ending: true, signs: true }), []);
  const refused = ["translation.decimal", "translation.point"];
  assert.deepEqual(of("Точка на (7.5, 2)", { ending: true }), refused);
  assert.deepEqual(of("Точка на (7.5, 2)?"), refused);
});
