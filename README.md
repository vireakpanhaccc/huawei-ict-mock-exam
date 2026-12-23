# Huawei ICT Competition · Computing Track – Mock Exam

A timed practice exam in the format of the **Preliminary Stage** written exam of the Huawei ICT Competition 2026–2027 (Practice Competition, Computing Track), laid out like an online quiz.

**Take it here: https://vireakpanhaccc.github.io/huawei-ict-mock-exam/**

**Status:** 1069 questions and 109 visual lessons, all at Preliminary (HCIA) level:

| Direction | Questions | Of which from a mock exam | Visual lessons | Sources |
|---|---|---|---|---|
| openEuler | 556 | 62 (HCIA-openEuler mock) | 68 | course PDFs v1–v3 (chapters 1–7) + chapter 8 for outline items the slides don't cover |
| openGauss | 350 | 42 (HCIA-openGauss V2.0 mock) | 29 | the outline's HCIA items + the mock exam |
| Kunpeng Application Developer | 163 | — | 12 | the course summary (Kunpeng.txt) + the outline's HCIA items |

Questions taken from a mock exam carry an "HCIA-… mock exam" badge in practice and on the results page. Where a mock's answer key was wrong (openEuler Q12, Q18, Q35, Q38, Q43, Q52; openGauss Q22, Q33), the question uses the right answer and its explanation says what was changed. Facts were checked on real systems where possible: openEuler 24.03 LTS SP1 and openGauss 7.0 in containers, GCC 12 on aarch64.

Every row of the outline's exam scope table that has a tick in the Preliminary (HCIA) column has a visual lesson and questions. That includes the openEuler rows the slides skip (Kunpeng processor architecture, memory, processes, networks, performance monitoring, installing from source), openGauss access control (connection limits, timeouts, connection tools) and Porting Advisor installation and deployment. Some lessons go beyond the ticked rows because your course material or a mock exam covers those topics (iSula containers, openEuler Intelligence, VACUUM/MOT/WDR, BoostKit names).

## Format

From the exam outline: written exam, 60 minutes, 60 questions, 1000 points, with true-or-false, single-answer and multiple-answer questions.

| Part | Question type | Questions | Points each | Points |
|---|---|---|---|---|
| I | True or false | 20 | 10 | 200 |
| II | Single answer | 25 | 20 | 500 |
| III | Multiple answer | 15 | 20 | 300 |
| | **Total** | **60** | | **1000** |

| Direction | Weighting | Questions | Points |
|---|---|---|---|
| openEuler | 50% | 30 | 500 |
| openGauss | 30% | 18 | 300 |
| Kunpeng Application Developer | 20% | 12 | 200 |

The outline gives only the total, not the points for each question type or the number of each type. The split above is this mock's choice: it adds up to 60 questions and 1000 points and gives each direction exactly its weighting. Change it in `bank/exam.js`.

- **Mock exam**: 60 minutes by default, flags, autosave, auto-submit at 0:00. A part with no questions yet is left out.
- **Multiple answer**: scores only when you choose exactly the right options. There are no part marks.
- **Practice**: one question type at a time, 10 questions per set, optionally one direction, no timer. Check each answer and read why.
- Every attempt draws new questions and shuffles the options. Options such as "All of the above" stay in place.
- **No repeats**: a new exam, practice set or drill takes questions you haven't had yet in this browser. Only when a pool (one question type of one direction, or one lesson) has none left does it start over. Questions on the same fact never share a set, so near the end of a pool a set may repeat one. The home page shows how many you've had, and **Start over now** resets it.
- **Answer patterns**: multiple-answer questions have 2, 3, 4 or all of the options right (and some have 5 options), about half the true-or-false answers are false, and some questions ask which option is *not* true, so guessing by pattern doesn't pay.
- **Results**: score by question type and by direction.
- **Disputes**: if you think the answer key is wrong, press **I think the answer key is wrong**. The official score doesn't change. The results page shows what the score would be, and **Copy** gives you a list of those questions to get checked.
- **Visual notes**: every concept the questions test, drawn as diagrams (flows, state maps, tables, annotated commands and terminal output). A wrong answer opens its diagram under the explanation; a right one keeps it folded. Lessons marked **Tricky** cover concepts that are easy to get wrong.
- **Drills**: each lesson has a "Test yourself" set of up to 10 questions on just that concept, of any question type. The results page lists the concepts to revisit, with a drill for each.
- Scores are saved in the browser only. Nothing is sent anywhere.
- Certification bonus points (up to +200 in the real Preliminary Stage) are not part of the mock score.

## Run it

Open `index.html` in a browser. No server or build step is needed.

## Add questions

- `bank/exam.js`: the format (parts, points, time, rules, directions and their quotas).
- `bank/openeuler.js`, `bank/opengauss.js`, `bank/kunpeng.js`: the questions for each direction. The comment at the top of `bank/openeuler.js` shows the format. Answers are written as letters, as in most question sources: `answer: "B"`, `answer: "ACD"`; true-or-false questions use `answer: true` or `answer: false`. `lesson: "id"` links a question to its visual lesson.
- `bank/visual-openeuler.js`, `bank/visual-opengauss.js`, `bank/visual-kunpeng.js`: the visual lessons and chapters for each direction. `js/visual.js` draws them; the comment at its top lists the diagram types. A new direction gets its own `bank/visual-<direction>.js`, loaded in `index.html`.

After editing, run:

```bash
node tools/check-bank.js
```

It checks every question (ids, types, answer letters, duplicate options), checks that shuffling never moves the answer, and builds 500 exams to check the direction quotas. It also draws every visual lesson, checks that each question's lesson exists, and builds drills for each lesson.

## Hosting

The site is published with GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.
