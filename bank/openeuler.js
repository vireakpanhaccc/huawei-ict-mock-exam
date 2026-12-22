// openEuler questions (50% of the exam). Format, the same in every question file:
//
//   True or false:
//     { id: "oe-tf-1", type: "tf", area: "Processes",
//       q: "The statement to judge. Wrap commands in `backticks` to show them as code.",
//       answer: true,
//       why: "Why, shown after marking." },
//
//   Single answer (exactly one right option):
//     { id: "oe-s-1", type: "single", area: "Permissions",
//       q: "The question?",
//       code: "optional code or output shown under the question",
//       options: ["option A", "option B", "option C", "option D"],
//       answer: "B",
//       why: "..." },
//
//   Multiple answer (two or more right options; no part marks):
//     { id: "oe-m-1", type: "multi", area: "File systems and storage",
//       q: "Which of the following ...?",
//       options: ["option A", "option B", "option C", "option D"],
//       answer: "ACD",
//       why: "..." },
//
//   - id: unique across all question files.
//   - answer: the letters of the right options, as in the source (A = first option).
//   - The app shuffles the options, except when one says "all of the above" or similar,
//     or the question has fixed: true.
//   - area (optional): the outline's key item, e.g. "Memory", "Shell script basics".
//   - group (optional): questions with the same group never appear in the same exam.
window.BANK = window.BANK || {};
window.BANK.openEuler = [
];
