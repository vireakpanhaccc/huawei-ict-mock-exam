// Part II: Fill in the blanks. Questions per exam and points: bank/exam.js.
//
// One question:
//   {
//     id: "unique-id", topic: "topic-name",
//     text: "A sentence with ___ where the blank goes. The blank can sit inside `code ___`.",
//     answers: ["model answer", "another answer shown as correct"],
//     why: "Why, shown after marking."
//   },
//
//   - Write ___ (three underscores) exactly once.
//   - answers: the first one is the model answer.
//   - caseSensitive: false for words where upper/lower case doesn't matter. Default: true.
//   - topic: if the Part 2 quota in bank/exam.js is set, it must be one of its names.
//     Questions are shown in the order of the topics in that quota.
//   - scenario (optional): the name of an entry in `scenarios`, shown above the question,
//     e.g. a directory listing or a short case that several questions share.
//   - wrong (optional): answers that must be marked wrong; tools/check-bank.js tests them.
//
// The marking (js/grade.js) also accepts:
//   - for a blank inside `code`: the same shell words, so '{}' = "{}" = {} and 2> x = 2>x,
//     and the words around the blank typed again ("-n 5" for `-n ___`);
//   - for a blank in a sentence: "the X", "X (long name)", and the words around the blank;
//   - count: N  - the blank is a number: "3", "three", "3 times", "once" ...;
//   - opts      - command options in any order or grouping (-sh = -hs = -s -h), see optKey in grade.js;
//   - alts      - other answers that are also right but not shown as the model answer.
window.BANK = window.BANK || {};
window.BANK.part2 = {
  scenarios: {
    // name: { title: "Shown in bold above the listing", tree: "the listing, kept as typed" }
  },
  questions: [
  ]
};
