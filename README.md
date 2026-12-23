# Huawei ICT Competition – Mock Exams (Computing and Cloud tracks)

Timed practice exams in the format of the **Preliminary Stage** written exam of the Huawei ICT Competition 2026–2027 (Practice Competition), laid out like an online quiz. Each track has its own page, and the **Track** switch under the top bar moves between them.

- **Computing Track: https://vireakpanhaccc.github.io/huawei-ict-mock-exam/**
- **Cloud Track: https://vireakpanhaccc.github.io/huawei-ict-mock-exam/cloud.html**

## Computing Track

**Status:** 1069 questions and 109 visual lessons, all at Preliminary (HCIA) level:

| Direction | Questions | Of which from a mock exam | Visual lessons | Sources |
|---|---|---|---|---|
| openEuler | 556 | 62 (HCIA-openEuler mock) | 68 | course PDFs v1–v3 (chapters 1–7) + chapter 8 for outline items the slides don't cover |
| openGauss | 350 | 42 (HCIA-openGauss V2.0 mock) | 29 | the outline's HCIA items + the mock exam |
| Kunpeng Application Developer | 163 | — | 12 | the course summary (Kunpeng.txt) + the outline's HCIA items |

Questions taken from a mock exam carry an "HCIA-… mock exam" badge in practice and on the results page. Where a mock's answer key was wrong (openEuler Q12, Q18, Q35, Q38, Q43, Q52; openGauss Q22, Q33), the question uses the right answer and its explanation says what was changed. Facts were checked on real systems where possible: openEuler 24.03 LTS SP1 and openGauss 7.0 in containers, GCC 12 on aarch64.

Every row of the outline's exam scope table that has a tick in the Preliminary (HCIA) column has a visual lesson and questions. That includes the openEuler rows the slides skip (Kunpeng processor architecture, memory, processes, networks, performance monitoring, installing from source), openGauss access control (connection limits, timeouts, connection tools) and Porting Advisor installation and deployment. Some lessons go beyond the ticked rows because your course material or a mock exam covers those topics (iSula containers, openEuler Intelligence, VACUUM/MOT/WDR, BoostKit names).

## Cloud Track

**Status:** 384 questions and 49 visual lessons, all at Preliminary (HCIA) level:

| Direction | Questions | Visual lessons | Outline rows covered (the ones ticked for the Preliminary Stage) |
|---|---|---|---|
| Cloud | 248 | 32 | cloud computing basics; Huawei Cloud (regions, AZs, billing modes, IAM); compute (ECS, BMS, IMS, AS); networking (VPC, security groups, network ACLs, EIP, NAT Gateway, ELB, VPN); storage (EVS, OBS, SFS); databases (RDS, GeminiDB); cloud native architecture and infrastructure (containers, Kubernetes, Istio, CCE, CCI, SWR, ASM) |
| AI | 136 | 17 | basic AI concepts; technology fields (computer vision, NLP, speech); cutting-edge AI (intelligent driving, reinforcement learning, AI agents); basics of large models (training, layering, RAG); Huawei full-stack AI and ModelArts (development environment, data management, training, inference, AI Gallery) |

The questions are written from the outline's scope table and Huawei Cloud's own documentation. No course slides or mock exam were available for this track, so no question carries a mock-exam badge. Rows that are not ticked for the Preliminary Stage are left out: cloud migration, cloud service architecture design, AI algorithms (machine learning, deep learning), AI application development and large-model application development. Details that differ between Huawei Cloud versions or regions are avoided.

## Format

From the exam outlines: written exam, 60 minutes, 60 questions, 1000 points, with true-or-false, single-answer and multiple-answer questions. Both tracks use the same parts and points:

| Part | Question type | Questions | Points each | Points |
|---|---|---|---|---|
| I | True or false | 20 | 10 | 200 |
| II | Single answer | 25 | 20 | 500 |
| III | Multiple answer | 15 | 20 | 300 |
| | **Total** | **60** | | **1000** |

| Computing Track direction | Weighting | Questions | Points |
|---|---|---|---|
| openEuler | 50% | 30 | 500 |
| openGauss | 30% | 18 | 300 |
| Kunpeng Application Developer | 20% | 12 | 200 |

| Cloud Track direction | Weighting | Questions | Points |
|---|---|---|---|
| Cloud | 60% | 36 | 600 |
| AI | 40% | 24 | 400 |

The outlines give only the total, not the points for each question type or the number of each type. The split above is this mock's choice: it adds up to 60 questions and 1000 points and gives each direction exactly its weighting. Change it in `bank/exam.js` (Computing) or `bank/cloud/exam.js` (Cloud).

- **Mock exam**: 60 minutes by default, flags, autosave, auto-submit at 0:00. A part with no questions yet is left out.
- **Multiple answer**: scores only when you choose exactly the right options. There are no part marks.
- **Practice**: one question type at a time, 10 questions per set, optionally one direction, no timer. Check each answer and read why.
- Every attempt draws new questions and shuffles the options. Options such as "All of the above" stay in place.
- **No repeats**: a new exam, practice set or drill takes questions you haven't had yet in this browser. Only when a pool (one question type of one direction, or one lesson) has none left does it start over. Questions on the same fact never share a set, so near the end of a pool a set may repeat one. The home page shows how many you've had, and **Start over now** resets it.
- **Answer patterns**: multiple-answer questions have 2, 3, 4 or all of the options right (and some have 5 options), about half the true-or-false answers are false, and some questions ask which option is *not* true, so guessing by pattern doesn't pay.
- **Results**: score by question type and by direction.
- **Disputes**: if you think the answer key is wrong, press **I think the answer key is wrong**. The official score doesn't change. The results page shows what the score would be, and **Copy** gives you a list of those questions to get checked.
- **Visual notes**: every concept the questions test, drawn as diagrams (flows, state maps, tables, annotated commands and terminal output). A wrong answer opens its diagram under the explanation; a right one keeps it folded. Lessons marked **Tricky** cover concepts that are easy to get wrong.
- **Legend**: the **Legend** link in the top bar lists every short form the track uses (226 for Computing, 133 for Cloud), by topic, with its full name and what it is, and has a search box. In explanations, visual notes and answered questions, short forms have a dotted underline: point at one or tap it to see its full name. A question you haven't answered yet doesn't show them, because the full name can give the answer away.
- **Search the visual notes** (Cloud Track for now): a search box on the Visual notes page finds lessons by title or by any word in their diagrams, and knows the short forms, so "elastic ip" also finds lessons that only say EIP. Each result shows where the words appear; opening a lesson highlights them, and the sidebar has its own search box. To turn it on for another track, add `lessonSearch: true` to its exam settings.
- **Drills**: each lesson has a "Test yourself" set of up to 10 questions on just that concept, of any question type. The results page lists the concepts to revisit, with a drill for each.
- Scores are saved in the browser only. Nothing is sent anywhere. Each track keeps its own attempts and its own no-repeat list.
- Certification bonus points (up to +200 in the real Preliminary Stage) are not part of the mock score.

## Run it

Open `index.html` (Computing Track) or `cloud.html` (Cloud Track) in a browser. No server or build step is needed.

## Add questions

- `bank/exam.js`: the format (parts, points, time, rules, directions and their quotas).
- `bank/openeuler.js`, `bank/opengauss.js`, `bank/kunpeng.js`: the questions for each direction. The comment at the top of `bank/openeuler.js` shows the format. Answers are written as letters, as in most question sources: `answer: "B"`, `answer: "ACD"`; true-or-false questions use `answer: true` or `answer: false`. `lesson: "id"` links a question to its visual lesson.
- `bank/visual-openeuler.js`, `bank/visual-opengauss.js`, `bank/visual-kunpeng.js`: the visual lessons and chapters for each direction. `js/visual.js` draws them; the comment at its top lists the diagram types. A new direction gets its own `bank/visual-<direction>.js`, loaded in `index.html`.
- `bank/cloud/`: the Cloud Track, loaded by `cloud.html`. `exam.js` is its format; `cloud.js` and `ai.js` are the questions, in a compact form described at the top of `cloud.js`; `visual-cloud.js` and `visual-ai.js` are the lessons.
- `bank/glossary.js` (Computing) and `bank/cloud/glossary.js` (Cloud): the legend of short forms, by topic: `[short form, full name, what it is]`.
- `js/tracks.js`: the tracks the switch shows. A new track needs its own page, its own exam settings with a `track` id and `storageKey`, and an entry here.

After editing, run:

```bash
node tools/check-bank.js
```

With no argument it checks every page that loads a question bank (`index.html` and `cloud.html`); `node tools/check-bank.js cloud.html` checks one page. It checks every question (ids, types, answer letters, duplicate options), checks that shuffling never moves the answer, and builds 500 exams to check the direction quotas. It also draws every visual lesson, checks that each question's lesson exists, and builds drills for each lesson.

## Hosting

The site is published with GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.
