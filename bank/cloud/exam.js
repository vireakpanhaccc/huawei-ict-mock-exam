// Exam settings for the Cloud Track: every piece of text and every number that belongs to this exam.
// cloud.html loads this file instead of bank/exam.js; the page and the marking code are shared.
//
// Source: Huawei ICT Competition 2026–2027 Exam Outline, Practice Competition – Cloud Track,
// Preliminary Stage: written, 60 minutes, 60 questions, true or false, single-answer and
// multiple-answer questions, 1000 points. Weighting: Cloud 60%, AI 40%. Only the rows of the scope
// table ticked for the Preliminary Stage are covered (see the README).
window.EXAM = {
  track: "cloud",  // js/tracks.js: the track switch under the top bar
  lessonSearch: true,  // a search box on the Visual notes page (Cloud first; add it to bank/exam.js for Computing)

  // Browser storage for attempts, separate from the Computing Track's.
  storageKey: "huawei-ict-cloud-mock-v1",

  name: "Huawei ICT Competition · Cloud Track",
  tagline: "Practice exam simulator",
  examTitle: "Mock – Huawei ICT Competition – Cloud Track – Preliminary Stage",
  realExam: "the Preliminary Stage written exam",

  minutes: [60, 90, 45],
  materials: "",

  rules: [
    "Read all questions carefully before answering. No changes can be made after submission.",
    "Multiple-answer questions score only when you choose exactly the right options: no part marks.",
    "Internet access, AI tools and messaging apps are not allowed."
  ],

  scoringNote: "The outline gives only the total (1000 points for 60 questions), not the points for each question type. " +
    "This mock uses 10 points per true-or-false question and 20 per single- or multiple-answer question, " +
    "which also gives Cloud exactly 600 points and AI 400. " +
    "Certificate bonus (outline): +50 for any HCIA-Cloud/AI, +100 for HCIP, +200 for HCIE, at most +200 in all, " +
    "for certificates passed between January 1, 2026 and the end of the Preliminary Stage.",

  directions: [
    { id: "cloud", name: "Cloud", weight: 60 },
    { id: "ai", name: "AI", weight: 40 }
  ],

  // 20×10 + 25×20 + 15×20 = 1000 points; Cloud 36 questions (600 points), AI 24 (400 points).
  parts: {
    1: { type: "tf", name: "True or false", n: 20, pts: 10, quota: { cloud: 12, ai: 8 } },
    2: { type: "single", name: "Single answer", n: 25, pts: 20, quota: { cloud: 15, ai: 10 } },
    3: { type: "multi", name: "Multiple answer", n: 15, pts: 20, quota: { cloud: 9, ai: 6 } }
  }
};
