#!/usr/bin/env node
// Checks the question bank and the marking code. Run: node tools/check-bank.js
// With an empty bank it only checks that the app copes; add questions and it checks them too.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = { window: {}, console };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["bank/exam.js", "bank/part1.js", "bank/part2.js", "bank/part3.js", "bank/part4.js", "js/grade.js"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
}
const BANK = ctx.window.BANK;
const G = ctx.window.Grade;
const F = G.FORMAT;
const SIZES = G.bankSizes(BANK);

let failures = 0, checks = 0;
const fail = (msg) => { failures++; console.log("FAIL  " + msg); };
const expect = (cond, msg) => { checks++; if (!cond) fail(msg); };
const warn = (msg) => console.log("note  " + msg);
const uniq = (arr, what) => {
  const seen = new Set();
  arr.forEach((x) => { if (seen.has(x)) fail(`duplicate ${what}: ${x}`); seen.add(x); });
};
// A topic must be one of the quota's names, when the quota names any.
const topicOk = (part, topic) => { const q = Object.keys(F[part].quota || {}); return !q.length || q.includes(topic); };

// ---------------------------------------------------------------- Part I
uniq(BANK.part1.map((q) => q.id), "part1 id");
for (const q of BANK.part1) {
  if (!q.id) fail(`part1: a question has no id: ${q.q}`);
  if (!q.q) fail(`${q.id}: no question text`);
  if (!Array.isArray(q.options) || q.options.length < 2) { fail(`${q.id}: needs at least 2 options`); continue; }
  if (q.options.length !== 4) warn(`${q.id}: has ${q.options.length} options (most have 4)`);
  uniq(q.options, `option in ${q.id}`);
  if (!q.why) fail(`${q.id}: missing why`);
  if (!topicOk(1, q.topic)) fail(`${q.id}: topic ${q.topic} is not in the Part 1 quota`);
}

// ---------------------------------------------------------------- Part II
const P2 = BANK.part2;
const snapOf = (q) => ({ id: q.id, text: q.text, answers: q.answers, caseSensitive: q.caseSensitive !== false });
const p2ok = (q, a) => G.checkP2(snapOf(q), a, q);
uniq(P2.questions.map((q) => q.id), "part2 id");
for (const q of P2.questions) {
  if ((q.text.match(/___/g) || []).length !== 1) fail(`${q.id}: needs exactly one ___ blank`);
  if (!q.answers || !q.answers.length) { fail(`${q.id}: no answers`); continue; }
  if (q.scenario && !P2.scenarios[q.scenario]) fail(`${q.id}: unknown scenario ${q.scenario}`);
  if (!topicOk(2, q.topic)) fail(`${q.id}: topic ${q.topic} is not in the Part 2 quota`);
  if (q.count != null && !q.answers.some((a) => G.parseCount(a) === q.count)) fail(`${q.id}: count ${q.count} is not one of the answers`);

  G.acceptedP2(snapOf(q), q).forEach((a) => expect(p2ok(q, a), `${q.id}: accepted answer "${a}" is marked wrong`));
  (q.wrong || []).forEach((a) => expect(!p2ok(q, a), `${q.id}: wrong answer "${a}" is marked right`));
  expect(!p2ok(q, ""), `${q.id}: empty answer accepted`);
  expect(!p2ok(q, "   "), `${q.id}: blank answer accepted`);

  // Typing the whole command, or the words next to the blank, still counts.
  const m = /`([^`]*)___([^`]*)`/.exec(q.text);
  if (m) {
    expect(p2ok(q, m[1] + q.answers[0] + m[2]), `${q.id}: the whole command with the answer is marked wrong`);
    expect(p2ok(q, " " + q.answers[0] + "  "), `${q.id}: the answer with spaces around it is marked wrong`);
  }
  if (q.count != null) {
    expect(p2ok(q, `${q.count} times`), `${q.id}: "${q.count} times" is marked wrong`);
    expect(!p2ok(q, String(q.count + 1)), `${q.id}: ${q.count + 1} is marked right`);
  }
}

// ---------------------------------------------------------------- Part III
const P3 = BANK.part3;
uniq(P3.map((m) => m.id), "part3 id");
uniq(P3.map((m) => m.meaning), "part3 meaning");
for (const m of P3) {
  (m.conflicts || []).forEach((c) => { if (!P3.some((o) => o.id === c)) fail(`${m.id}: unknown conflict ${c}`); });
  if (!m.items || !m.items.length) fail(`${m.id}: no items`);
  if (!topicOk(3, m.cat)) fail(`${m.id}: cat ${m.cat} is not in the Part 3 quota`);
}

// ---------------------------------------------------------------- Part IV
uniq(BANK.part4.map((s) => s.id), "part4 id");
for (const s of BANK.part4) {
  const bugs = s.lines.map((l, i) => ({ ...l, n: i + 1 })).filter((l) => l.bug);
  if (bugs.length !== F[4].n) fail(`${s.id}: has ${bugs.length} bugs, needs ${F[4].n}`);
  for (const l of bugs) {
    const b = l.bug, at = `${s.id}:${l.n}`;
    const ok = (a) => G.checkFix(b, a, l.code);
    if (!b.why) fail(`${at} missing why`);
    if (G.canonCode(b.fix) === G.canonCode(l.code)) fail(`${at} fix is the same as the bug`);
    expect(ok(b.fix), `${at} model fix is NOT accepted: ${b.fix}`);
    expect(ok("  " + b.fix.trim() + "  "), `${at} model fix with spaces not accepted`);
    expect(ok(`${l.n}: ${b.fix.trim()}`) && ok(`Line ${l.n}: ${b.fix.trim()}`), `${at} "N: fix" form not accepted`);
    expect(!ok(l.code), `${at} buggy line IS accepted: ${l.code}`);
    const wrong = new Set((b.wrong || []).map(G.canonCode));
    (b.alts || []).forEach((a) => {
      expect(ok(a), `${at} alternative is NOT accepted: ${a}`);
      if (G.canonCode(a) === G.canonCode(l.code)) fail(`${at} alternative is the buggy line: ${a}`);
      if (wrong.has(G.canonCode(a))) fail(`${at} listed as both right and wrong: ${a}`);
    });
    (b.wrong || []).forEach((w) => expect(!ok(w), `${at} wrong fix IS accepted: ${w}`));
  }
}

// ---------------------------------------------------------------- enough questions?
const need = { 1: F[1].n, 2: F[2].n, 3: F[3].n + (F[3].distractors || 0), 4: 1 };
[1, 2, 3, 4].forEach((p) => {
  if (!SIZES[p]) warn(`Part ${p}: no questions yet (left out of the exam)`);
  else if (SIZES[p] < need[p]) warn(`Part ${p}: ${SIZES[p]} in the bank, a full exam needs ${need[p]}`);
});

// ---------------------------------------------------------------- exam building
const ready = [1, 2, 3, 4].filter((p) => SIZES[p] > 0);
for (let i = 0; i < 500; i++) {
  const att = G.build(BANK, { minutes: 75 });
  expect(JSON.stringify(att.parts) === JSON.stringify(ready), "exam: parts " + JSON.stringify(att.parts));
  if (att.q.p1) {
    if (att.q.p1.length !== Math.min(F[1].n, SIZES[1])) fail("exam: part1 size " + att.q.p1.length);
    const quota = F[1].quota || {};
    Object.keys(quota).forEach((t) => {
      const have = BANK.part1.filter((q) => q.topic === t).length;
      const got = att.q.p1.filter((q) => q.topic === t).length;
      if (got < Math.min(quota[t], have)) fail(`exam: part1 topic ${t} got ${got} of ${quota[t]}`);
    });
    const groups = att.q.p1.map((q) => BANK.part1.find((b) => b.id === q.id).group).filter(Boolean);
    uniq(groups, "part1 group in one exam");
    att.q.p1.forEach((q) => {
      const orig = BANK.part1.find((b) => b.id === q.id);
      if (q.options[q.correct] !== orig.options[0]) fail(`exam: ${q.id} correct index wrong after shuffle`);
    });
  }
  if (att.q.p2 && att.q.p2.length !== Math.min(F[2].n, SIZES[2])) fail("exam: part2 size " + att.q.p2.length);
  if (att.q.p3) {
    const ids = att.q.p3.choices.map((c) => c.key);
    P3.forEach((m) => (m.conflicts || []).forEach((c) => {
      if (ids.includes(m.id) && ids.includes(c)) fail(`exam: conflicting meanings ${m.id} + ${c}`);
    }));
  }
  const want = (att.q.p1 || []).length + (att.q.p2 || []).length + (att.q.p3 ? att.q.p3.items.length : 0) + (att.q.p4 ? F[4].n : 0);
  if (att.order.length !== want) fail(`exam: numbering ${att.order.length} vs ${want}`);
  if (failures > 20) break;
}

// ---------------------------------------------------------------- marking a full exam
{
  const att = G.build(BANK, { minutes: 75 });
  if (att.q.p1) att.q.p1.forEach((q) => { att.a.p1[q.id] = q.correct; });
  if (att.q.p2) att.q.p2.forEach((q) => { att.a.p2[q.id] = q.answers[0]; });
  if (att.q.p3) att.q.p3.items.forEach((it) => { att.a.p3[it.id] = it.answer; });
  if (att.q.p4) {
    Object.keys(att.q.p4.bugs).map(Number).forEach((n, i) => { att.a.p4[i] = { line: String(n), why: "because", fix: att.q.p4.bugs[n].fix }; });
    att.p4self = att.p4self.map(() => true);
  }
  const r = G.grade(BANK, att);
  expect(r.total === r.max, `perfect exam scored ${r.total}/${r.max}`);

  if (att.q.p4) {
    att.p4self = att.p4self.map(() => null);
    const r2 = G.grade(BANK, att);
    expect(r2.total === r.max - F[4].n && r2.pending === F[4].n, `pending self-marks: got ${r2.total}, pending ${r2.pending}`);
    att.a.p4[1] = { ...att.a.p4[0] }; // a line number used twice must not score twice
    expect(!G.grade(BANK, att).p4.rows[1].lineOk, "duplicate line number scored twice");
  }

  expect(G.grade(BANK, G.build(BANK, { minutes: 75 })).total === 0, "an unanswered exam scored more than 0");
}

const total = SIZES[1] + SIZES[2] + SIZES[3] + SIZES[4];
console.log(failures ? `\n${failures} problem(s) found.` :
  `OK  bank: ${SIZES[1]} MCQ, ${SIZES[2]} fill-ins, ${SIZES[3]} matching meanings, ${SIZES[4]} debug listings (${total} entries); ` +
  `${checks} checks passed; 500 exams built.`);
process.exit(failures ? 1 : 0);
