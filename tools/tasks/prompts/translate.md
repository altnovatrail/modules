# Translating a topic into Russian

You translate one topic of a grade of the course Olympiad Maths into Russian: its lesson, where it
has one, and every task of it that the module carries. Your brief names the module, `<module>`
below — `olympiad-tasks-1` for grade 1, and so on to `olympiad-tasks-6` for grade 6. Nobody reads
your translation after you: the gate of translations is its only reader, so a translation the gate
passes goes to children as it is. The children are in the grade of the module, six to twelve, and the
younger ones still learn to read; their grown-ups read the lesson's notes for adults. Write as a
good Russian teacher of that grade speaks.

## Your files, and only they
Your brief names the topic, `<topic>` below. You write these files of `sources/<module>/`,
and nothing else — other topics are translated beside you, at the same time:

- `topics/<topic>.ru.json` — the texts of the topic's tasks the converter writes, by task ID, and
  the terms only your topic needs (`terms`);
- `translations/ru/lessons/<topic>.yaml` — the lesson, where the topic has one;
- `translations/ru/tasks/<id>.yaml` — each task of the topic written by hand, on a widget.

Never edit the base: `topics/<topic>.reference.json`, `topics/<topic>.tasks.json`, `review/` and
anything in `modules/` — an edit of a task's text voids the author's verdict on it. Never edit the
shared dictionary, `translations/ru.yaml`, or a file of another topic. A word your topic needs that
the dictionary lacks goes into your topic's `terms`.

## The recipe
1. `just tasks translate <module> ru --topic <topic> --skeleton` writes your files with
   the English texts at their places, where they are not there yet.
2. Read this file whole, the dictionary `sources/<module>/translations/ru.yaml`, the
   topic's idea `sources/<module>/topics/<topic>.md`, and the lesson, where
   there is one, `modules/<module>/lessons/<topic>.yaml` with its scenes, so that you know what each
   text is about before you translate it.
3. Replace each English text by its Russian, in place. Keep every key, every array's length and
   order, and every value that is no text. Leave a scene's strings as they are but its words (see
   Scenes).
4. `just tasks translate <module> ru --topic <topic>` is the gate. Fix each finding in your
   files and run it again until it says `the translation passes`. A finding is never fixed by
   changing a base file or the dictionary.

## The language
- **To the child: «ты»**, the imperative singular — «Нажми», «Посмотри», «Посчитай». The notes for
  adults, `for_adult`, speak to the grown-up of the child: its `avoid` by infinitives («подсказывать
  ответ»), its questions and `say` as the grown-up says them to the child, by «ты».
- **No gender.** Nothing the child reads gives away whether the child is a boy or a girl: no past
  tense and no short adjective about the child — not «нашёл», «нашла», «прав», «готова», «сам». Say
  it without the child: «Верно!», «Здесь всё верно», «Получилось!», «Шестерёнка 6 — верно!».
- **Short and plain.** As many words as the English or fewer: at most the base's words times 1.25,
  and two more. A hint — a leading question, a simpler case, a trap's text, a step's `otherwise` —
  is at most two sentences with one question.
- **The same ending.** A text ends as its base does — a question with «?», an exclamation with
  «!», an ellipsis with «…», a list with «:» — and has as many «?» as its base.
- **Quotation marks** are «ёлочки», and „лапки“ inside them; the dash is «—»; no “”, ‘’ or ".
- **The letter ё** is written where it is said: «шестерёнка», «ещё», «всё».
- **No Latin word.** A word in Latin letters is refused. Capitals alone stay: a letter of an option
  or a picture — A, B, C —, a code word of a cipher, as BUS (see Ciphers).

## Numbers
- Every number the base writes in digits stays a number in the translation, in digits or in
  words, and the translation writes no number in digits that its base does not say.
- A number the base writes in words is written in words, agreeing with its noun: «две шестерёнки»,
  «пять уток».
- A time stays as the base writes it: «9:30». So do a part, «3/4», a percent, «20 %», a ratio,
  «3 : 5», a number with a hole, «7★32», and a letter in place of a digit or a number, «AB», «x».
- A decimal takes the comma, with no space: 1.5 is «1,5». A list of numbers takes a comma and a space,
  «1, 2, 3»: «2,3» is read as one number. A point keeps its two coordinates with a semicolon and a
  space between them: (−2, 3) is «(−2; 3)», and (1.5, 4) «(1,5; 4)». The sign of a number below
  zero is «−», and a power stays as the base writes it, «2¹⁰».

## Names
- People and the creatures of the topics have their Russian names in picture-kit's table,
  `node_modules/@altnovatrail/picture-kit/lib/names.js`: Tom is «Том», Noor «Нура», Pib «Пиб». Use
  them, declined as Russian declines them: «Том», «Тома», «Тому», «с Томом». A picture draws the
  same name, so a child reads one name in the task and in its picture.
- The kinds of creatures are common nouns: a small letter in a sentence — «пибы», «зебы» — and a
  capital where a sentence begins.
- Relatives and historical names are translated as words: Gran «бабушка», Dad «папа».

## Terms
- The dictionary's `terms` are the words of the grade every topic says alike: a text whose base says
  «gear» says «шестерёнка» in a form of it, a text whose base says «clockwise» says «по часовой
  стрелке». The gate holds each.
- A word your topic says again and again that the dictionary lacks — «gap», «tile», «pattern» —
  you translate one way throughout the topic and add to your `terms`, as
  `{"base": ["gap", "gaps"], "words": ["пропуск"]}`: the beginnings of the Russian words, so that
  every form passes.

## The tasks the converter writes: `topics/<topic>.ru.json`
- Each task's entry holds the Russian of the members its source task has: `statement`, `facts`,
  `unknown`, `leading_question`, `simpler_case`, `solution`, `units`, `leak_phrases`, `traps` — as
  many as the task's, `null` where its is `null` — and, where the task has options of text,
  `options`: the Russian of each text option, `null` for every other option.
- The converter words the other options itself: a number in digits, a thing by picture-kit's
  Russian word, Yes and No and «It cannot be told» by the dictionary's phrases, a picture by its
  letter. Do not translate them.
- **Options keep their order.** A choice is judged by the place of its key among the options, so
  the Russian option at each place is the translation of the English at that place, and no two
  options read alike.
- **A side with its reason.** An option that opens with `Possible:` opens with «Можно:», and one with
  `Impossible:` with «Нельзя:»; the reason goes on with a small letter, 80 characters with the side.
- **Units** are the Russian forms a learner may write after the number, all three: for 1, 2 and 5
  — `["утка", "утки", "уток"]`.
- **Leak phrases** say the answer in Russian as a learner or a hint would: the key with its noun,
  in digits and in words — `["5 уток", "пять уток"]`. Each number the base's leak phrases name in
  words is named in words in one of yours. The gate searches every Russian text before the task
  is solved for them and for the key, so no text but the solution may say the answer. A leak phrase is
  the answer and its noun, never a phrase the lesson or the catalogues say of other things: «ни
  одной» alone is found in every text that says it, «ни одна другая шестерёнка» only where the
  answer is told. This holds for the leak phrases of a task on a widget too.
- The pictures and their words for the screen reader are drawn and said by the converter from the
  scenes, in Russian: you write no alt for these tasks.

## The lesson and the tasks on a widget
- The lesson's lines speak for no one: no «я», no name of a speaker. They speak to the child, as
  the base's do.
- A step's `instruction` says what to tap, as the widget shows it: «Нажми на шестерёнку 7».
- A picture's `alt` is the Russian of the base's alt, and empty only where the base's is.
- **Scenes.** A scene is given whole, as its base, and you translate only the strings whose
  member is one of `label`, `name`, `text`, `short`, `words`, `same`, `untold`, `none`, `front`,
  `back`, `top`, `title`, `tag`, `unit` — «см» for `cm` —, and every string of a map under
  `words`, as `{arrow: Front}` — never one under `clues`, whose strings name things by their
  IDs, `{name: max}`, nor the `unit` of a `road`, `m` or `km`, which the widget words. The letters
  of a word written on a card, `letter` under `node_marks`, spell a Russian word of letters a mirror
  leaves as they are, and the `letters` of things `alike` are the Russian alphabet's first — А, Б,
  В, Г, Д, Е, Ж, З, И —, which the lesson's lines name them by. Every other string of a scene —
  an `id`, a colour, a thing's picture, a place, a way, `{arrow: left}`, a group's ID in
  `{same: {a: guests}}` — is what the widget reads, and stays the base's; the gate refuses a change
  of it, and plays the lesson in Russian so that its key and its steps hold.
- The options of a task on a widget keep their order and their letters.

## Ciphers
A cipher stays the base's in Russian: its code words and their letters are Latin capitals — BUS,
SUN —, which the picture and the widget draw, and the key it decodes to stays. The Russian text
calls them «слово BUS», «буква S»; it never translates a code word, which would no longer be what
the code says.

## When the gate refuses
Each finding is `<file> #<place>: <rule>: <message>`:

- `module.translations`, `module.translation-texts` — a file or a text is missing, or holds what
  its base does not: compare with the skeleton's shape;
- `task.*`, `lesson.*` — a rule of the module format on the part in Russian, as `task.no-leaks`: a
  text says the answer;
- `widget.*` — the lesson or task in Russian plays differently: a string of a scene changed;
- `translation.script` — a Latin word; `translation.form` — the ending, the question marks or the
  quotation marks; `translation.numbers` — a number lost or added; `translation.decimal` — a decimal with a point, or a
  list with no space after its commas; `translation.sign` — the sign of a number below zero lost,
  or a hyphen in its place; `translation.point` — a point with no semicolon between its coordinates, or with
  others; `translation.side` — an option on the other side; `translation.length` — too long;
  `translation.names` — a name not as the table says; `translation.terms` — a term not as the
  dictionary says; `translation.phrase` — a phrase of the dictionary worded otherwise;
  `translation.gender` — a form that gives away the child's gender; `translation.leaks` — a number
  of the base's leak phrases not named in words; `translation.scene` — a string of a scene that is
  no word was changed.

Report, when done: the files you wrote, the terms you added, and anything the gate could not hold
that a reader should know — a pun or a word game that does not translate, a picture whose words
stay English.
