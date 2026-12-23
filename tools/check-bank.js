#!/usr/bin/env node
// Checks the question banks and the marking code. Run: node tools/check-bank.js
// It checks every page that loads a question bank (index.html: Computing Track, cloud.html: Cloud
// Track), each in its own process. node tools/check-bank.js cloud.html checks one page.
// With an empty bank it only checks that the app copes; add questions and it checks them too.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
if (!process.argv[2]) {
  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html") && /<script src="bank\//.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  let bad = 0;
  for (const p of pages.sort()) {
    const r = require("child_process").spawnSync(process.execPath, [__filename, p], { stdio: "inherit" });
    if (r.status !== 0) bad++;
  }
  process.exit(bad ? 1 : 0);
}
const PAGE = process.argv[2];
// Load the same files, in the same order, as the page.
const html = fs.readFileSync(path.join(ROOT, PAGE), "utf8");
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((f) => f !== "js/app.js");
const ctx = { window: {}, console };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const EXAM = ctx.window.EXAM;
const BANK = ctx.window.BANK || {};
const G = ctx.window.Grade;

let failures = 0, checks = 0;
const fail = (msg) => { failures++; console.log("FAIL  " + msg); };
const expect = (cond, msg) => { checks++; if (!cond) fail(msg); };
const note = (msg) => console.log("note  " + msg);

// ---------------------------------------------------------------- the exam settings
const DIRS = (EXAM.directions || []).map((d) => d.id);
const PARTS = G.PARTS;
expect(PARTS.length > 0, "bank/exam.js has no parts");
PARTS.forEach((p) => {
  expect(G.TYPES.includes(p.type), `part ${p.id}: unknown type ${p.type}`);
  const q = Object.values(p.quota).reduce((s, x) => s + x, 0);
  if (Object.keys(p.quota).length) expect(q === p.n, `part ${p.id}: quotas add up to ${q}, not ${p.n}`);
  Object.keys(p.quota).forEach((d) => expect(DIRS.includes(d), `part ${p.id}: quota for unknown direction ${d}`));
});
const weightSum = (EXAM.directions || []).reduce((s, d) => s + d.weight, 0);
if (DIRS.length) expect(weightSum === 100, `direction weights add up to ${weightSum}%`);
// Each direction's share of the points should match its weighting.
const totalPts = PARTS.reduce((s, p) => s + p.n * p.pts, 0);
(EXAM.directions || []).forEach((d) => {
  const pts = PARTS.reduce((s, p) => s + (p.quota[d.id] || 0) * p.pts, 0);
  expect(Math.abs(pts / totalPts * 100 - d.weight) < 0.5, `${d.id}: ${pts} of ${totalPts} points is not ${d.weight}%`);
});

// ---------------------------------------------------------------- every question
Object.keys(BANK).forEach((dir) => expect(DIRS.includes(dir), `bank list "${dir}" is not a direction in bank/exam.js`));
const ALL = G.allQuestions(BANK);
const seen = new Set();
for (const q of ALL) {
  const at = q.id || `(no id) ${String(q.q).slice(0, 40)}`;
  if (!q.id) fail(`${at}: no id`);
  else if (seen.has(q.id)) fail(`${q.id}: id used twice`);
  seen.add(q.id);
  if (!G.TYPES.includes(q.type)) { fail(`${at}: type must be tf, single or multi, not ${q.type}`); continue; }
  if (!q.q || !String(q.q).trim()) fail(`${at}: no question text`);
  if (!q.why) note(`${at}: no explanation (why)`);
  if (q.type === "tf") {
    if (G.tfKey(q.answer) === null) fail(`${at}: answer must be true or false, not ${JSON.stringify(q.answer)}`);
    if (q.options) fail(`${at}: a true-or-false question has no options`);
    continue;
  }
  if (!Array.isArray(q.options) || q.options.length < 2) { fail(`${at}: needs at least 2 options`); continue; }
  if (q.options.length > G.LETTERS.length) fail(`${at}: more than ${G.LETTERS.length} options`);
  if (new Set(q.options.map((o) => String(o).trim())).size !== q.options.length) fail(`${at}: two options are the same`);
  const key = G.letters(q.answer);
  if (!key.length) { fail(`${at}: no answer`); continue; }
  if (key.some((i) => i < 0 || i >= q.options.length)) { fail(`${at}: answer ${q.answer} is not one of its ${q.options.length} options`); continue; }
  if (new Set(key).size !== key.length) fail(`${at}: answer ${q.answer} repeats a letter`);
  if (q.type === "single" && key.length !== 1) fail(`${at}: single answer needs exactly one letter, not ${q.answer}`);
  if (q.type === "multi" && key.length < 2) note(`${at}: multiple answer with only one right option (${q.answer})`);
  if (q.type === "multi" && key.length === q.options.length) note(`${at}: every option is right`);

  // Shuffling keeps the right options right: 50 shuffles, each marked with the key and without it.
  for (let i = 0; i < 50; i++) {
    const s = G.snap(q);
    const want = G.keyOf(q).map ? G.keyOf(q).map((k) => q.options[k]).sort() : [q.options[G.keyOf(q)]];
    const got = (Array.isArray(s.correct) ? s.correct : [s.correct]).map((k) => s.options[k]).sort();
    expect(JSON.stringify(got) === JSON.stringify(want), `${at}: shuffle moved the answer`);
    expect(G.check(s, s.correct), `${at}: the key is marked wrong`);
    if (q.type === "multi") {
      expect(!G.check(s, s.correct.slice(1)), `${at}: part of the answer is marked right`);
      const extra = s.options.map((_, k) => k).find((k) => !s.correct.includes(k));
      if (extra !== undefined) expect(!G.check(s, s.correct.concat(extra)), `${at}: an extra option is marked right`);
    } else {
      expect(!G.check(s, (s.correct + 1) % s.options.length), `${at}: a wrong option is marked right`);
    }
    if (failures > 30) break;
  }
}
expect(!G.check({ type: "tf", correct: false }, undefined), "an unanswered true-or-false question is marked right");
expect(G.check({ type: "tf", correct: false }, false), "False is not accepted as an answer");

// ---------------------------------------------------------------- enough questions?
const have = (type, dir) => ALL.filter((q) => q.type === type && (!dir || q.dir === dir)).length;
// How many of them can be in one exam: questions that share a group count once.
const slots = (type, dir) => {
  const list = ALL.filter((q) => q.type === type && (!dir || q.dir === dir));
  return list.filter((q) => !q.group).length + new Set(list.filter((q) => q.group).map((q) => q.group)).size;
};
PARTS.forEach((p) => {
  if (!have(p.type)) { note(`${p.name}: no questions yet (left out of the exam)`); return; }
  Object.keys(p.quota).forEach((d) => {
    if (have(p.type, d) < p.quota[d]) note(`${p.name}: ${have(p.type, d)} ${d} questions, an exam needs ${p.quota[d]}`);
  });
});

// ---------------------------------------------------------------- exam building
const ready = PARTS.filter((p) => have(p.type)).map((p) => p.id);
for (let i = 0; i < 500 && failures <= 30; i++) {
  const att = G.build(BANK, { minutes: 60 });
  expect(JSON.stringify(att.parts) === JSON.stringify(ready), "exam: parts " + JSON.stringify(att.parts));
  const ids = new Set(), groups = new Set();
  att.parts.forEach((id) => {
    const p = G.part(id), list = att.q[id];
    expect(list.length === Math.min(p.n, slots(p.type)), `exam: ${p.name} has ${list.length} questions, expected ${Math.min(p.n, slots(p.type))} (a group shared with another question type can block questions)`);
    list.forEach((q) => {
      expect(q.type === p.type, `exam: ${q.id} (${q.type}) in ${p.name}`);
      expect(!ids.has(q.id), `exam: ${q.id} twice`); ids.add(q.id);
      const g = ALL.find((x) => x.id === q.id).group;
      if (g) { expect(!groups.has(g), `exam: group ${g} twice`); groups.add(g); }
    });
    Object.keys(p.quota).forEach((d) => {
      const got = list.filter((q) => q.dir === d).length;
      expect(got >= Math.min(p.quota[d], slots(p.type, d)), `exam: ${p.name} has ${got} ${d}, quota ${p.quota[d]} (a group shared with another question type can block questions)`);
    });
  });
  expect(att.order.length === att.parts.reduce((s, id) => s + att.q[id].length, 0), "exam: numbering");
}
// Practice sets: one direction, at most 10.
for (const p of PARTS) for (const d of DIRS) {
  const att = G.build(BANK, { kind: "practice", parts: [p.id], dir: d, n: 10 });
  if (!have(p.type, d)) { expect(att.parts.length === 0, `practice ${p.name}/${d}: built from nothing`); continue; }
  expect(att.q[p.id].length === Math.min(10, slots(p.type, d)), `practice ${p.name}/${d}: size`);
  expect(att.q[p.id].every((q) => q.dir === d), `practice ${p.name}/${d}: other direction`);
}

// ---------------------------------------------------------------- no repeats until a pool is used up
// With a shared `seen`, a new set takes questions not given before. Only when a pool (one question
// type of one direction, or one lesson for drills) has none left does it start over.
{
  const ids = (att) => att.parts.flatMap((id) => att.q[id].map((q) => q.id));
  const runs = (make, max) => { const seen = {}, sets = []; for (let i = 0; i < max; i++) sets.push(ids(make(seen))); return sets; };
  const disjoint = (sets) => { const all = sets.flat(); return new Set(all).size === all.length; };
  // Practice sets of 10, per type and direction.
  for (const p of PARTS) for (const d of DIRS) {
    const pool = ALL.filter((q) => q.type === p.type && q.dir === d);
    if (pool.length < 10) continue;
    const full = Math.floor(pool.length / 10), cover = Math.ceil(pool.length / 10) + 1;
    const sets = runs((seen) => G.build(BANK, { kind: "practice", parts: [p.id], dir: d, n: 10, seen }), cover + 3);
    expect(disjoint(sets.slice(0, full)), `no-repeat practice ${p.name}/${d}: a question came back within the first ${full} sets`);
    expect(new Set(sets.slice(0, cover).flat()).size === pool.length, `no-repeat practice ${p.name}/${d}: not every question was given within ${cover} sets`);
    expect(sets.every((x) => x.length === 10), `no-repeat practice ${p.name}/${d}: a set after the restart has the wrong size`);
  }
  // Full exams: as many exams as the smallest quota pool allows share no question.
  const fullExams = Math.min(...PARTS.flatMap((p) => Object.keys(p.quota).map((d) => Math.floor(have(p.type, d) / p.quota[d]))));
  const exams = runs((seen) => G.build(BANK, { minutes: 60, seen }), fullExams + 5);
  expect(fullExams < 1 || disjoint(exams.slice(0, fullExams)), `no-repeat exams: a question came back within the first ${fullExams} exams`);
  expect(exams.every((x) => x.length === exams[0].length), "no-repeat exams: an exam after a restart has the wrong size");
  // Drills on the lessons with more than 10 questions. Questions on the same fact (one group) never
  // share a set, so a drill holds at most one question per fact (as before this feature), and a repeat
  // is allowed only once fewer unseen facts are left than a set holds.
  const unit = (q) => q.group || q.id;
  [...new Set(ALL.map((q) => q.lesson).filter(Boolean))].forEach((id) => {
    const pool = ALL.filter((q) => q.lesson === id);
    if (pool.length <= 10) return;
    const biggest = Math.max(1, ...Object.values(pool.reduce((m, q) => (m[unit(q)] = (m[unit(q)] || 0) + 1, m), {})));
    const size = Math.min(10, new Set(pool.map(unit)).size);
    const seen = {}, given = new Set();
    for (let i = 0; i < Math.ceil(pool.length / size) + biggest + 1; i++) {
      const before = new Set(Object.keys(seen));
      const freshUnits = new Set(pool.filter((q) => !before.has(q.id)).map(unit)).size;
      const got = ids(G.build(BANK, { kind: "practice", lesson: id, limit: 10, seen }));
      if (freshUnits >= size) expect(got.every((x) => !before.has(x)), `no-repeat drill ${id}: set ${i + 1} repeats a question while unseen ones were left`);
      expect(got.length === size, `no-repeat drill ${id}: set ${i + 1} has ${got.length} questions, not ${size}`);
      got.forEach((x) => given.add(x));
    }
    expect(given.size === pool.length, `no-repeat drill ${id}: ${pool.length - given.size} question(s) never given`);
  });
}

// ---------------------------------------------------------------- marking a full exam
{
  const att = G.build(BANK, { minutes: 60 });
  att.parts.forEach((id) => att.q[id].forEach((q) => { att.a[q.id] = Array.isArray(q.correct) ? q.correct.slice() : q.correct; }));
  const r = G.grade(att);
  expect(r.total === r.max, `perfect exam scored ${r.total}/${r.max}`);
  if (att.parts.length === PARTS.length && PARTS.every((p) => have(p.type) >= p.n)) {
    expect(r.max === totalPts, `full exam is out of ${r.max}, not ${totalPts}`);
  }
  // Disputes never change the score and count only answers marked wrong.
  const first = att.order[0];
  if (first) {
    const q = G.findQ(att, first.key);
    att.a[q.id] = q.type === "tf" ? !q.correct : q.type === "multi" ? q.correct.slice(1) : (q.correct + 1) % q.options.length;
    att.disputes = { [q.id]: true, "no-such-question": true };
    const rd = G.grade(att);
    const pts = att.pts[first.part];
    expect(rd.total === r.total - pts, `disputed exam: score ${rd.total}`);
    expect(rd.disputed.length === 1 && rd.ifDisputesRight === r.total, `disputes: ${JSON.stringify(rd.disputed)}`);
  }
  expect(G.grade(G.build(BANK, { minutes: 60 })).total === 0, "an unanswered exam scored more than 0");
}

// ---------------------------------------------------------------- visual lessons
const LESSONS = ctx.window.LESSONS || {};
const CHAPTERS = ctx.window.CHAPTERS || [];
const V = ctx.window.Visual;
const lessonIds = Object.keys(LESSONS);
if (lessonIds.length) {
  expect(!!V, "lessons exist but js/visual.js isn't loaded");
  const chIds = new Set(CHAPTERS.map((c) => c.id));
  CHAPTERS.forEach((c) => expect(DIRS.includes(c.dir), `chapter ${c.id}: unknown direction ${c.dir}`));
  for (const id of lessonIds) {
    const l = LESSONS[id];
    expect(l.id === id, `lesson ${id}: id mismatch`);
    expect(!!l.title, `lesson ${id}: no title`);
    expect(chIds.has(l.ch), `lesson ${id}: unknown chapter ${l.ch}`);
    expect(Array.isArray(l.blocks) && l.blocks.length > 0, `lesson ${id}: no blocks`);
    try {
      const html = V.render(l);
      expect(html.includes("visual-body") && !/undefined|NaN|\[object Object\]/.test(html), `lesson ${id}: odd output`);
    } catch (e) { fail(`lesson ${id}: ${e.message}`); }
  }
  for (const q of ALL) {
    if (!q.lesson) note(`${q.id}: no visual lesson`);
    else expect(!!LESSONS[q.lesson], `${q.id}: lesson ${q.lesson} doesn't exist`);
  }
  const used = new Set(ALL.map((q) => q.lesson));
  lessonIds.filter((id) => !used.has(id)).forEach((id) => note(`lesson ${id}: no questions use it`));
  // Drills: up to 10 questions of any type, all on the lesson.
  for (const id of lessonIds) {
    const mine = ALL.filter((q) => q.lesson === id);
    if (!mine.length) continue;
    const room = mine.filter((q) => !q.group).length + new Set(mine.filter((q) => q.group).map((q) => q.group)).size;
    for (let i = 0; i < 20; i++) {
      const att = G.build(BANK, { kind: "practice", lesson: id, limit: 10 });
      const qs = att.parts.flatMap((p) => att.q[p]);
      expect(qs.length === Math.min(10, room), `drill ${id}: ${qs.length} questions, expected ${Math.min(10, room)}`);
      expect(qs.every((q) => q.lesson === id), `drill ${id}: a question from another lesson`);
      expect(att.order.length === qs.length, `drill ${id}: numbering`);
    }
  }
}

// ---------------------------------------------------------------- legend (short forms)
// bank/glossary.js: { topic: [[short form, full name, note?], ...] }; each short form once per page.
const GLOSSARY = ctx.window.GLOSSARY || {};
const glossTopic = new Map();
for (const [topic, rows] of Object.entries(GLOSSARY)) {
  expect(Array.isArray(rows) && rows.length > 0, `legend topic ${topic}: no rows`);
  for (const r of Array.isArray(rows) ? rows : []) {
    expect(Array.isArray(r) && r.length >= 2 && r.length <= 3, `legend ${topic}: bad row ${JSON.stringify(r)}`);
    const [t, full, extra] = r;
    expect(typeof t === "string" && /^[A-Za-z0-9]+$/.test(t), `legend: bad short form ${JSON.stringify(t)}`);
    expect(typeof full === "string" && full.trim().length > 0, `legend ${t}: no full name`);
    expect(extra === undefined || typeof extra === "string", `legend ${t}: the note isn't text`);
    expect(!glossTopic.has(t), `legend: ${t} is listed twice (${glossTopic.get(t)} and ${topic})`);
    glossTopic.set(t, topic);
  }
}

const by = (t) => ALL.filter((q) => q.type === t).length;
const byDir = DIRS.map((d) => `${d} ${ALL.filter((q) => q.dir === d).length}`).join(", ");
console.log(failures ? `\n${failures} problem(s) found.` :
  `OK  ${PAGE}: ${ALL.length} questions (${by("tf")} true/false, ${by("single")} single, ${by("multi")} multiple; ${byDir}); ` +
  `${checks} checks passed; 500 exams built; ${lessonIds.length} visual lessons drawn; ${glossTopic.size} short forms in the legend.`);
process.exit(failures ? 1 : 0);
