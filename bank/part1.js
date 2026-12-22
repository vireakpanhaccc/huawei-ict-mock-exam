// Part I: Multiple choice. Questions per exam and points: bank/exam.js.
//
// One question:
//   {
//     id: "unique-id", topic: "topic-name",
//     q: "The question. Wrap commands or code in `backticks` to show them as code.",
//     code: "optional code block shown under the question",
//     options: ["the correct answer", "wrong answer", "wrong answer", "wrong answer"],
//     why: "Why the correct answer is right, shown after marking."
//   },
//
//   - The FIRST option is always the correct one. The app shuffles the options.
//   - topic: if the Part 1 quota in bank/exam.js is set, it must be one of its names.
//   - group (optional): questions with the same group never appear in the same exam.
window.BANK = window.BANK || {};
window.BANK.part1 = [
];
