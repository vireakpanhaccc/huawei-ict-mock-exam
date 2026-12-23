// The competition tracks this site covers. Each page loads its own exam settings (bank/exam.js for
// index.html, bank/cloud/exam.js for cloud.html), whose `track` names its entry here. The switch under
// the top bar links the pages; each track keeps its own attempts and its own "questions seen" list.
window.TRACKS = [
  { id: "computing", name: "Computing Track", page: "index.html" },
  { id: "cloud", name: "Cloud Track", page: "cloud.html" }
];
