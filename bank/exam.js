// Exam settings: every piece of text and every number that belongs to this particular exam.
// The page (js/app.js) and the marking (js/grade.js) read them from here, so a new exam only
// needs this file and the question files next to it.
//
// TODO: fill in from the Huawei ICT Competition (Computing Track) material:
//   topics for each part, the time limit, what you may bring, and the exam rules.
window.EXAM = {
  // Browser storage for attempts. Change it if the format changes so old attempts don't clash.
  storageKey: "huawei-ict-computing-mock-v1",

  name: "Huawei ICT Competition · Computing Track",   // top bar and browser tab
  tagline: "Practice exam simulator",                   // small text next to the name
  examTitle: "Mock – Huawei ICT Competition – Computing Track",  // heading on the exam page
  realExam: "the Huawei ICT Competition Computing Track practice exam",  // "The same format as ..."

  // Time limit choices in minutes. The first one is selected by default.
  minutes: [75, 90, 60],

  // What you may bring, shown before the exam and in the instructions. "" to leave it out.
  materials: "",

  // Exam rules listed under "Quiz Instructions". The time limit line is added automatically.
  rules: [
    "Read all questions carefully before answering. No changes can be made after submission.",
    "Internet access, AI tools and messaging apps are not allowed."
  ],

  // The 4 parts. n = questions per exam, pts = points each.
  // quota: how many questions to take from each topic (topic names as used in the question files).
  // An empty quota takes questions at random. Part III: distractors = extra meanings in Column B.
  // Part IV is always 3 points per error (1 line number, 1 corrected code, 1 explanation);
  // its n is the number of errors in each listing.
  // name: shown on the page. label: small grey line on each question card.
  // topics: one line in the format table on the home page.
  parts: {
    1: { name: "Multiple choice", label: "Part 1 - MCQ", topics: "To be added", n: 10, pts: 2, quota: {} },
    2: { name: "Fill in the blanks", label: "Part 2 - Fill in the blank", topics: "To be added", n: 10, pts: 3, quota: {} },
    3: { name: "Matching", label: "Part 3 - Matching", topics: "To be added", n: 10, pts: 2, quota: {}, distractors: 2 },
    4: { name: "Error debugging", label: "Part 4 - Error debugging", topics: "To be added", n: 10, pts: 3 }
  }
};
