import assert from "node:assert/strict";
import { test } from "node:test";
import {
  americanWords,
  askedWord,
  countPhrases,
  countsAt,
  holdsPhrase,
  jaccard,
  longestRun,
  numbers,
  numberWord,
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
