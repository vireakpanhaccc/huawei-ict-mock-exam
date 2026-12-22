// Part IV: Error debugging. Number of errors and points: bank/exam.js.
//
// One listing (a script or config) with exactly as many buggy lines as the exam asks
// for (10 by default), each bug on a different line:
//   {
//     id: "unique-id", title: "file-name.sh",
//     intro: "One or two sentences on what the listing is meant to do.",
//     lines: [
//       { code: "a correct line" },
//       { code: "a line with a bug",
//         bug: { fix: "the corrected line", why: "what was wrong",
//                alts: ["another correct way to write the line"],
//                wrong: ["a plausible fix that is still wrong"] } },
//       ...
//     ]
//   },
//
// How js/grade.js marks a fix (checkFix):
//   - The same code as the fix or one of the alts, ignoring differences that change nothing
//     in a shell: spaces outside quotes, `cmd` vs $(cmd), ${VAR} vs $VAR, "Line 4:" in front.
//   - Never one of the `wrong` answers, and never the buggy line itself.
//   - A piece of a correct line that contains the whole change also counts.
//   - Otherwise it must match one of the bug's `accept` patterns (regular expressions)
//     and none of its `reject` patterns.
// The line number and the fix are marked automatically; the explanation is self-marked.
window.BANK = window.BANK || {};
window.BANK.part4 = [
];
