// Part III: Matching. Items per exam, points and distractors: bank/exam.js.
//
// Each entry is one meaning (Column B) with one or more items (Column A) that match it.
// An exam shows one random item for each chosen meaning, and adds the distractors
// (extra meanings that match nothing) to Column B.
//
// One entry:
//   { id: "unique-id", cat: "category", meaning: "What it means (Column B)",
//     items: ["The term (Column A)", "another way the term can be shown"] },
//
//   - cat: if the Part 3 quota in bank/exam.js is set, it must be one of its names.
//   - code: true shows the items as code (commands, file paths, log lines) instead of words.
//   - conflicts (optional): ids of meanings too close to this one to appear in the same exam.
window.BANK = window.BANK || {};
window.BANK.part3 = [
];
