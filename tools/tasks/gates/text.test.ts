import assert from "node:assert/strict";
import { test } from "node:test";
import {
  jaccard,
  numbers,
  numberWord,
  readingGrade,
  sentences,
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
