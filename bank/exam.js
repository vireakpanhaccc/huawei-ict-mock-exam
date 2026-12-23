// Exam settings: every piece of text and every number that belongs to this exam.
// The page (js/app.js) and the marking (js/grade.js) read them from here.
//
// Source: Huawei ICT Competition 2026–2027 Exam Outline, Practice Competition – Computing Track,
// Preliminary Stage: written, 60 minutes, 60 questions, true or false, single-answer and
// multiple-answer questions, 1000 points. Weighting: openEuler 50%, openGauss 30%,
// Kunpeng Application Developer 20%. The Preliminary Stage tests the HCIA items of the scope.
window.EXAM = {
  track: "computing",  // js/tracks.js: the track switch under the top bar

  // Browser storage for attempts. Change it when the format changes so old attempts don't clash.
  storageKey: "huawei-ict-computing-mock-v2",

  name: "Huawei ICT Competition · Computing Track",          // top bar and browser tab
  tagline: "Practice exam simulator",                          // small text next to the name
  examTitle: "Mock – Huawei ICT Competition – Computing Track – Preliminary Stage",  // exam page heading
  realExam: "the Preliminary Stage written exam",              // "The same format as ..."

  // Time limit choices in minutes. The first is the real exam's and is selected by default.
  minutes: [60, 90, 45],

  // What you may bring, shown before the exam and in the instructions. "" to leave it out.
  materials: "",

  // Exam rules listed under "Quiz Instructions". The time limit line is added automatically.
  rules: [
    "Read all questions carefully before answering. No changes can be made after submission.",
    "Multiple-answer questions score only when you choose exactly the right options: no part marks.",
    "Internet access, AI tools and messaging apps are not allowed."
  ],

  // Shown under the format table. The outline gives only the total, so the split is our choice.
  scoringNote: "The outline gives only the total (1000 points for 60 questions), not the points for each question type. " +
    "This mock uses 10 points per true-or-false question and 20 per single- or multiple-answer question, " +
    "which also gives each direction exactly its weighting.",

  // Technical directions. id: the name used in the question files and the quotas.
  directions: [
    { id: "openEuler", name: "openEuler", weight: 50 },
    { id: "openGauss", name: "openGauss", weight: 30 },
    { id: "kunpeng", name: "Kunpeng Application Developer", weight: 20 }
  ],

  // The parts of the exam, in the order they appear.
  //   type: tf (true or false) | single (one right option) | multi (two or more right options)
  //   n: questions per exam, pts: points each, quota: questions from each direction.
  // 20×10 + 25×20 + 15×20 = 1000 points; openEuler 30, openGauss 18, Kunpeng 12 questions.
  parts: {
    1: { type: "tf", name: "True or false", n: 20, pts: 10, quota: { openEuler: 10, openGauss: 6, kunpeng: 4 } },
    2: { type: "single", name: "Single answer", n: 25, pts: 20, quota: { openEuler: 13, openGauss: 7, kunpeng: 5 } },
    3: { type: "multi", name: "Multiple answer", n: 15, pts: 20, quota: { openEuler: 7, openGauss: 5, kunpeng: 3 } }
  }
};
