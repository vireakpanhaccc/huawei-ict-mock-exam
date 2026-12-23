// Builds exams from the question bank and marks answers.
// No page code in here, so tools/check-bank.js can test it with Node.
(function (root) {
  "use strict";

  var EXAM = root.EXAM || {};
  var TYPES = ["tf", "single", "multi"];
  var LETTERS = "ABCDEFGHIJ";
  var num = function (a, b) { return a - b; };

  // The parts in page order: [{ id, type, name, n, pts, quota }], from bank/exam.js.
  var PARTS = Object.keys(EXAM.parts || {}).map(Number).sort(num).map(function (id) {
    var c = EXAM.parts[id];
    return { id: id, type: c.type, name: c.name || c.type, n: c.n || 10, pts: c.pts || 1, quota: c.quota || {} };
  });
  function part(id) { return PARTS.filter(function (p) { return p.id === Number(id); })[0] || null; }

  // ------------------------------------------------------------ helpers
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  // Every question in the bank, each with its direction (the name of the list it is in).
  function allQuestions(bank) {
    var out = [];
    Object.keys(bank || {}).forEach(function (dir) {
      (Array.isArray(bank[dir]) ? bank[dir] : []).forEach(function (q) {
        var c = {};
        for (var k in q) c[k] = q[k];
        c.dir = dir;
        out.push(c);
      });
    });
    return out;
  }

  // ------------------------------------------------------------ answer keys
  // "B" -> [1], "ACD" or "A, C, D" -> [0, 2, 3]. A letter that isn't A–J becomes -1.
  function letters(s) {
    return String(s == null ? "" : s).toUpperCase().replace(/[\s,;/&+]/g, "").split("")
      .map(function (c) { return LETTERS.indexOf(c); });
  }
  // true / false / "T" / "F" / "True" / "False" -> true or false; anything else -> null.
  function tfKey(a) {
    if (a === true || a === false) return a;
    var s = String(a == null ? "" : a).trim().toLowerCase();
    return s === "t" || s === "true" ? true : s === "f" || s === "false" ? false : null;
  }
  // The right answer in the bank's own option order: true/false, an index, or sorted indexes.
  function keyOf(q) {
    if (q.type === "tf") return tfKey(q.answer);
    var idx = letters(q.answer);
    return q.type === "single" ? idx[0] : idx.slice().sort(num);
  }

  // Options that refer to other options ("All of the above", "A and B") must stay in place.
  var POINTS_AT = /\b(above|below|of these|of them|all (the )?options|options? [A-J]|[A-J] (and|or|&) [A-J])\b/i;
  function keepsOrder(q) {
    return !!q.fixed || (q.options || []).some(function (o) { return POINTS_AT.test(String(o)); });
  }

  // The question as saved in an attempt: options shuffled, and the key moved with them.
  function snap(q) {
    var s = { id: q.id, type: q.type, dir: q.dir, area: q.area || "", q: q.q, code: q.code || "", why: q.why || "",
      lesson: q.lesson || "", src: q.src || "" };
    if (q.type === "tf") { s.correct = tfKey(q.answer); return s; }
    var order = keepsOrder(q) ? range(q.options.length) : shuffle(range(q.options.length));
    var key = keyOf(q);
    s.options = order.map(function (i) { return q.options[i]; });
    s.correct = q.type === "single" ? order.indexOf(key)
      : key.map(function (k) { return order.indexOf(k); }).sort(num);
    return s;
  }

  // ------------------------------------------------------------ building an exam
  // Take n questions, filling each direction's quota first, in random order. Questions that
  // share a group never appear together; `taken` is shared by all the parts of one attempt.
  // `seen` (optional) maps question ids already given in earlier sets. Unseen questions come
  // first; only when a pool (one direction's questions of this type, or the whole pool) has no
  // unseen question left does that pool start over: its ids are cleared from `seen`. The
  // questions chosen are then added to `seen`.
  function pick(pool, n, quota, taken, seen) {
    var chosen = [];
    var ok = function (q) { return !taken.ids[q.id] && !(q.group && taken.groups[q.group]); };
    var take = function (q) { chosen.push(q); taken.ids[q.id] = 1; if (q.group) taken.groups[q.group] = 1; };
    var fill = function (cands, need) {
      var got = 0;
      var add = function (q) { if (got < need && chosen.length < n && ok(q)) { take(q); got++; } };
      if (!seen) { shuffle(cands).forEach(add); return; }
      // Unseen questions first. Facts (groups) with the most unseen questions go first, so that when a
      // pool is nearly used up its last questions are not all on one fact (only one per fact fits a set).
      var fresh = cands.filter(function (q) { return !seen[q.id]; }), left = {};
      fresh.forEach(function (q) { var u = q.group || q.id; left[u] = (left[u] || 0) + 1; });
      shuffle(fresh).sort(function (a, b) { return left[b.group || b.id] - left[a.group || a.id]; }).forEach(add);
      if (got >= need || chosen.length >= n) return;
      // Not enough unseen questions. If none is left at all, this pool has been used up: start it over.
      var unseenLeft = cands.some(function (q) { return !seen[q.id] && !taken.ids[q.id]; });
      if (!unseenLeft) cands.forEach(function (q) { if (!taken.ids[q.id]) delete seen[q.id]; });
      shuffle(cands).forEach(add);
    };
    Object.keys(quota || {}).forEach(function (dir) {
      fill(pool.filter(function (q) { return q.dir === dir; }), quota[dir]);
    });
    fill(pool, n - chosen.length);
    if (seen) chosen.forEach(function (q) { seen[q.id] = 1; });
    return shuffle(chosen);
  }

  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // Build an attempt. opts:
  //   minutes, conditions  - timed exam settings
  //   kind                 - "exam" or "practice"
  //   parts                - part ids to include (default: all)
  //   dir                  - only questions from this direction (practice)
  //   n                    - questions per part instead of the exam's number (practice)
  //   lesson               - only questions linked to this visual lesson (drill)
  //   limit                - at most this many questions in all, of any type (drill)
  //   seen                 - ids given in earlier sets, used first-unseen and updated (see pick)
  // The direction quotas apply only to a full-size exam. A part with no questions is left out.
  function build(bank, opts) {
    opts = opts || {};
    var all = allQuestions(bank).filter(function (q) {
      return (!opts.dir || q.dir === opts.dir) && (!opts.lesson || q.lesson === opts.lesson);
    });
    // A drill picks its questions here; the parts below then just take all of them.
    if (opts.limit) all = pick(all, opts.limit, {}, { ids: {}, groups: {} }, opts.seen);
    var seen = opts.limit ? null : opts.seen;
    var want = opts.parts || PARTS.map(function (p) { return p.id; });
    var att = {
      id: newId(), kind: opts.kind || "exam", dir: opts.dir || "", lesson: opts.lesson || "",
      startedAt: Date.now(), minutes: opts.minutes || 0, conditions: !!opts.conditions,
      deadline: opts.minutes ? Date.now() + opts.minutes * 60000 : 0,
      leaves: 0, flags: {}, disputes: {}, q: {}, a: {}, pts: {}
    };
    var taken = { ids: {}, groups: {} };
    att.parts = want.map(Number).filter(function (id) {
      var p = part(id);
      return p && all.some(function (q) { return q.type === p.type; });
    });
    att.parts.forEach(function (id) {
      var p = part(id);
      var pool = all.filter(function (q) { return q.type === p.type; });
      var quota = opts.dir || opts.n || opts.limit ? {} : p.quota;
      var n = opts.limit ? pool.length : opts.n || p.n;
      att.q[id] = pick(pool, n, quota, taken, seen).map(snap);
      att.pts[id] = p.pts;
    });
    att.order = numbering(att);
    return att;
  }

  // The question numbers shown to the student, in page order.
  function numbering(att) {
    var out = [], n = 0;
    att.parts.forEach(function (id) {
      att.q[id].forEach(function (q) { out.push({ n: ++n, part: id, key: q.id }); });
    });
    return out;
  }

  function findQ(att, id) {
    for (var i = 0; i < att.parts.length; i++) {
      var list = att.q[att.parts[i]];
      for (var j = 0; j < list.length; j++) if (list[j].id === id) return list[j];
    }
    return null;
  }

  // ------------------------------------------------------------ marking
  function answered(given) { return Array.isArray(given) ? given.length > 0 : given !== undefined && given !== null; }

  // Multiple answer: right only with exactly the right options (no part marks).
  function check(q, given) {
    if (!answered(given)) return false;
    if (q.type === "multi") {
      if (!Array.isArray(given)) return false;
      var g = given.map(Number).sort(num);
      return g.length === q.correct.length && g.every(function (v, i) { return v === q.correct[i]; });
    }
    if (q.type === "tf") return given === q.correct;
    return Number(given) === q.correct;
  }

  function grade(att) {
    var r = { parts: {}, dirs: {}, ok: {}, total: 0, max: 0 };
    var ptsOf = {};
    att.parts.forEach(function (id) {
      var pts = (att.pts && att.pts[id]) || (part(id) || {}).pts || 1;
      var P = r.parts[id] = { score: 0, max: 0, right: 0, n: 0 };
      att.q[id].forEach(function (q) {
        var ok = check(q, att.a[q.id]);
        var D = r.dirs[q.dir] || (r.dirs[q.dir] = { score: 0, max: 0, right: 0, n: 0 });
        r.ok[q.id] = ok;
        ptsOf[q.id] = pts;
        [P, D].forEach(function (x) { x.max += pts; x.n++; if (ok) { x.score += pts; x.right++; } });
        r.max += pts;
        if (ok) r.total += pts;
      });
    });
    // "I think the answer key is wrong": never changes the official score.
    r.disputed = Object.keys(att.disputes || {}).filter(function (id) {
      return att.disputes[id] && r.ok[id] === false && answered(att.a[id]);
    }).map(function (id) { return { key: id, pts: ptsOf[id] }; });
    r.ifDisputesRight = r.total + r.disputed.reduce(function (s, d) { return s + d.pts; }, 0);
    return r;
  }

  function isAnswered(att, entry) { return answered(att.a[entry.key]); }

  var api = {
    PARTS: PARTS, TYPES: TYPES, LETTERS: LETTERS, part: part,
    allQuestions: allQuestions, letters: letters, tfKey: tfKey, keyOf: keyOf, keepsOrder: keepsOrder, snap: snap,
    build: build, findQ: findQ, check: check, grade: grade, isAnswered: isAnswered, answered: answered, shuffle: shuffle
  };
  root.Grade = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
