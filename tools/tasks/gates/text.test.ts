import assert from "node:assert/strict";
import { test } from "node:test";
import {
  americanWords,
  askedWord,
  countPhrases,
  countsAt,
  holdsPhrase,
  isSigned,
  jaccard,
  longestRun,
  numberOf,
  numbers,
  numberWord,
  pointed,
  readingGrade,
  sentences,
  singular,
  syllables,
  trigrams,
  words,
} from "./text.ts";

test("a text's words keep an apostrophe or a hyphen inside a word, and its sentences end at . ? !", () => {
  assert.deepEqual(words("The cat's twenty-one toys, 3 of them red!"), [
    "The",
    "cat's",
    "twenty-one",
    "toys",
    "3",
    "of",
    "them",
    "red",
  ]);
  assert.deepEqual(sentences("One ball is heavy. Which one? Look!  "), [
    "One ball is heavy.",
    "Which one?",
    "Look!",
  ]);
  assert.deepEqual(sentences(" . "), []);
});

test("a number is read in digits and in words", () => {
  assert.equal(numberWord("Seven"), 7);
  assert.equal(numberWord("forty"), 40);
  assert.equal(numberWord("twenty-one"), 21);
  assert.equal(numberWord("hundred"), 100);
  assert.equal(numberWord("twenty-ten"), undefined);
  assert.equal(numberWord("one-two"), undefined);
  assert.equal(numberWord("pear"), undefined);
  assert.deepEqual(numbers("Five balls weigh 12.5 and 3, and twenty-two more."), [12.5, 3, 5, 22]);
});

test("the syllables of a word are counted by its groups of vowels", () => {
  const counts = Object.fromEntries(
    ["cat", "apple", "cake", "named", "yellow", "watermelon", "rhythm", "boxes", "the"].map((w) => [
      w,
      syllables(w),
    ]),
  );
  assert.deepEqual(counts, {
    cat: 1,
    apple: 2,
    cake: 1,
    named: 1,
    yellow: 2,
    watermelon: 4,
    rhythm: 1,
    boxes: 2,
    the: 1,
  });
});

test("the reading grade is Flesch–Kincaid's, a known word one syllable", () => {
  const text = "How many apples weigh as much as the watermelon?";
  const plain = readingGrade(text, new Set());
  assert.ok(Math.abs(plain - (0.39 * 9 + 11.8 * (14 / 9) - 15.59)) < 1e-9);
  assert.ok(readingGrade(text, new Set(["watermelon", "apple", "many"])) < plain);
  assert.equal(readingGrade("", new Set()), 0);
});

test("two texts are alike by their word trigrams", () => {
  assert.deepEqual(trigrams("Which is heavier"), new Set(["which is heavier"]));
  assert.deepEqual(trigrams("Which one"), new Set(["which one"]));
  assert.deepEqual(trigrams(""), new Set());
  const a = trigrams("Which fruit is the heaviest of all?");
  assert.equal(jaccard(a, a), 1);
  assert.equal(jaccard(a, trigrams("How many chicks are there?")), 0);
  assert.equal(jaccard(new Set(), new Set()), 0);
  assert.equal(jaccard(new Set(["a", "b"]), new Set(["b", "c"])), 1 / 3);
});

test("a regular plural is read in the singular", () => {
  assert.deepEqual(
    ["Cubes", "boxes", "candies", "matches", "glass", "bus", "fish", "cut", "days"].map(singular),
    ["cube", "box", "candy", "match", "glass", "bus", "fish", "cut", "day"],
  );
});

test("the thing a statement asks to count follows its how many", () => {
  assert.equal(askedWord("A duck swims. How many small triangles can you see?"), "triangles");
  assert.equal(askedWord("How many more animals are in pond B than in pond A?"), "animals");
  assert.equal(askedWord("How many fish are in the pond?"), "fish");
  assert.equal(askedWord("How many bands make a square?"), "bands");
  assert.equal(askedWord("How many must you take to be sure?"), undefined);
  assert.equal(askedWord("Which card goes in the circle?"), undefined);
});

test("a text counts a word by a number standing before it, two other words at most between", () => {
  assert.equal(countsAt("There are 4 small triangles.", 4, "triangles"), 1);
  assert.equal(countsAt("Three cubes long and three cubes high", 3, "cube"), 2);
  assert.equal(countsAt("A brown log with 5 cut lines across it", 5, "cuts"), 1);
  assert.equal(countsAt("2 groups: a group with 5 dogs", 2, "dogs"), 0);
  assert.equal(countsAt("a tulip (5), a tulip (6)", 5, "tulips"), 0);
  assert.equal(countsAt("cards: 1, 2 and 3 dots", 2, "dots"), 0);
  assert.equal(countsAt("4 of the big triangles", 4, "triangles"), 0);
  assert.equal(countsAt("2 3 dots", 2, "dots"), 0);
  assert.equal(countsAt("C (1.5, 4) and 4 very big red triangles", 4, "triangles"), 0);
});

test("an American word is found in the singular and a regular plural, with its British word", () => {
  const american = { cookie: "biscuit", fries: "chips", gray: "grey" };
  assert.deepEqual(americanWords("Two cookies, Fries and a gray cat; cooking.", american), [
    { word: "cookies", british: "biscuit" },
    { word: "Fries", british: "chips" },
    { word: "gray", british: "grey" },
  ]);
  assert.deepEqual(americanWords("A constructor and toString", american), []);
  assert.deepEqual(americanWords("Her maths book; a math lesson.", { math: "maths" }), [
    { word: "math", british: "maths" },
  ]);
});

test("a phrase stands in a text only as words of its own", () => {
  assert.equal(holdsPhrase("The clock shows 11:00.", "1:00"), false);
  assert.equal(holdsPhrase("At 1:00, then 11:00.", "1:00"), true);
  assert.equal(holdsPhrase("She has 18 balls", "8 balls"), false);
  assert.equal(holdsPhrase("She has 8 Balls.", "8 balls"), true);
  assert.equal(holdsPhrase("a (b) c", "(b)"), true);
  assert.equal(holdsPhrase("anything", " "), false);
});

test("the counts a text names are each number with the word right after it", () => {
  assert.deepEqual(
    countPhrases("A jar holds 2 red, 3 blue and 4 green balls. Pia wants two blue."),
    ["2 red", "3 blue", "4 green", "2 blue"],
  );
  assert.deepEqual(countPhrases("Take 3 of the 4, 5 6 7."), []);
  assert.deepEqual(longestRun(["a", "b", "c", "d"], ["x", "b", "c", "y", "a", "b", "c", "d"]), [
    "a",
    "b",
    "c",
    "d",
  ]);
  assert.deepEqual(longestRun(["a"], []), []);
});

test("a number with its thousands apart is one number, and one word", () => {
  assert.deepEqual(words("Of 1 000 000 people, 125 000 swim."), [
    "Of",
    "1000000",
    "people",
    "125000",
    "swim",
  ]);
  assert.deepEqual(
    numbers("1 000 000 people, 125\u00a0000 dogs and 3600 cats"),
    [1_000_000, 125_000, 3600],
  );
  assert.deepEqual(
    numbers("cards 5, 100 and 12 100-gram bars, 2024 125, 4 200 m lengths"),
    [5, 100, 12, 100, 2024, 125, 4, 200],
  );
  assert.deepEqual(
    numbers("two hundred thousand, a million, one hundred and four"),
    [200_000, 1_000_000, 104],
  );
  assert.equal(countsAt("There are 125 000 people.", 125_000, "people"), 1);
  assert.equal(countsAt("There are 125 000 beads.", 0, "beads"), 0);
  assert.deepEqual(countPhrases("Of 125 000 people"), ["125000 people"]);
  assert.equal(countsAt("There are 5 200 g bags", 200, "bags"), 1);
  assert.equal(holdsPhrase("She has 11 200 coins", "200 coins"), false);
  assert.equal(holdsPhrase("She has 125 000 coins", "125000 coins"), true);
  assert.equal(holdsPhrase("7 100-gram bars", "100-gram bars"), true);
  assert.equal(holdsPhrase("In 2024 125 people", "125 people"), true);
  assert.equal(holdsPhrase("It costs 12 500 coins", "costs 12"), false);
  assert.equal(holdsPhrase("Then 200 coins are left", "200 coins"), true);
});

test("an and joins the parts of one number in words, not two numbers", () => {
  assert.deepEqual(numbers("between one hundred and two hundred"), [100, 200]);
  assert.deepEqual(numbers("five hundred and eight hundred"), [500, 800]);
  assert.deepEqual(numbers("between one hundred and two thousand"), [100, 2000]);
  assert.deepEqual(numbers("one million and two million"), [1_000_000, 2_000_000]);
  assert.deepEqual(
    numbers("between six hundred thousand and eight hundred thousand"),
    [600_000, 800_000],
  );
  assert.deepEqual(numbers("between one hundred and four and two hundred and thirty"), [104, 230]);
  assert.deepEqual(
    numbers("two hundred and thirty thousand, three and four, a hundred and more"),
    [230_000, 3, 4, 100],
  );
});

test("a number, a percent and a ratio count alike however they are spaced", () => {
  const a = "Of 125 000 beads 20 % more are red and 3 : 5 are blue";
  const b = "Of 125000 beads 20% more are red and 3:5 are blue";
  assert.deepEqual(words(a), words(b));
  assert.deepEqual(countPhrases(a), countPhrases(b));
  assert.equal(jaccard(trigrams(a), trigrams(b)), 1);
  assert.equal(holdsPhrase(a, "20% more"), true);
  assert.deepEqual(words("At 3:05"), ["At", "3", "05"]);
});

test("a part, a percent, a ratio and a number with open digits are one word each, and count no thing", () => {
  assert.deepEqual(words("Mix 3 : 5, take 3/4 of it, 20 % more; 7★32, 20% and ★5★."), [
    "Mix",
    "3 : 5",
    "take",
    "3/4",
    "of",
    "it",
    "20%",
    "more",
    "7★32",
    "20%",
    "and",
    "★5★",
  ]);
  assert.deepEqual(words("At 7:00 a ★ and 1/2-litre jugs: 5 of 10a + b"), [
    ..."At 7 00 a and 1/2 litre jugs 5 of 10a b".split(" "),
  ]);
  assert.deepEqual(["3/4", "20 %", "3 : 5", "2 : 3 : 5", "★★7", "125 000 %"].map(isSigned), [
    true,
    true,
    true,
    true,
    true,
    true,
  ]);
  assert.deepEqual(["34", "125 000", "10a", "red", "★"].map(isSigned), [
    false,
    false,
    false,
    false,
    false,
  ]);
  assert.deepEqual(numbers("3/4, 20 %, 3 : 5, 7★32"), [3, 4, 20, 3, 5, 7932]);
  assert.equal(countsAt("A mug holds 3/4 litres.", 4, "litres"), 0);
  assert.equal(countsAt("2 3/4 litres", 2, "litres"), 0);
  assert.equal(countsAt("There are 20 % fewer children.", 20, "children"), 0);
  assert.equal(countsAt("Red and blue in the ratio 3 : 5 beads", 5, "beads"), 0);
  assert.equal(countsAt("The code 7★32 beads", 32, "beads"), 0);
  assert.equal(countsAt("Then 25 % is left.", 25, "percent"), 1);
  assert.equal(countsAt("Then 125 % is left.", 25, "percent"), 0);
  assert.equal(countsAt("Cards: 3 red ones", 3, "ones"), 1);
  assert.deepEqual(countPhrases("3/4 of the cake, 20 % more sweets, 3 : 5, 5 beads"), [
    "3/4",
    "20% more",
    "3 : 5",
    "5 bead",
  ]);
});

test("a phrase stands in a text only as a whole number", () => {
  assert.equal(holdsPhrase("A mug holds 3/4 litres", "4 litres"), false);
  assert.equal(holdsPhrase("in the ratio 3 : 5 beads", "5 beads"), false);
  assert.equal(holdsPhrase("falls by 20 % then", "by 20"), false);
  assert.equal(holdsPhrase("falls by 20 % then", "by 20 %"), true);
  assert.equal(holdsPhrase("eats 3/4 of it", "3/4"), true);
  assert.equal(holdsPhrase("eats 3/4 of it", "eats 3"), false);
  assert.equal(holdsPhrase("the number 7★32", "32"), false);
  assert.equal(holdsPhrase("Then 3, 5 beads", "5 beads"), true);
});

test("a decimal is one word, one number and one piece of a phrase", () => {
  assert.deepEqual(words("A rope of 1.5 m, 3.04.2030 and 7."), [
    "A",
    "rope",
    "of",
    "1.5",
    "m",
    "3",
    "04",
    "2030",
    "and",
    "7",
  ]);
  assert.equal(numberOf("1.5"), 1.5);
  assert.equal(numberOf("3/4"), undefined);
  assert.ok(holdsPhrase("It holds 1.5 litres.", "1.5 litres"));
  assert.ok(!holdsPhrase("It holds 1.5 litres.", "5 litres"));
  assert.ok(!holdsPhrase("It holds 1.5 litres.", "holds 1"));
});

test("a comma between two runs of digits alone is a decimal point, and any other a list", () => {
  assert.equal(pointed("1,5 м и 0,25 м"), "1.5 м и 0.25 м");
  for (const same of ["1, 5", "1,2,3", "2,3/4", "2,3 / 4", "1.5,2", "3.04.2030", "1,5,", "a,5"])
    assert.equal(pointed(same), same === "1,5," ? "1.5," : same);
});
