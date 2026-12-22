// Builds exams from the question bank and marks answers.
// No page code in here, so tools/check-bank.js can test it with Node.
(function (root) {
  "use strict";

  // The format comes from bank/exam.js (window.EXAM.parts); these are the defaults.
  var DEFAULTS = {
    1: { n: 10, pts: 2, quota: {} },
    2: { n: 10, pts: 3, quota: {} },
    3: { n: 10, pts: 2, quota: {}, distractors: 2 },
    4: { n: 10, pts: 3 }
  };
  var CONF = (root.EXAM && root.EXAM.parts) || {};
  var FORMAT = {};
  [1, 2, 3, 4].forEach(function (p) {
    var d = DEFAULTS[p], c = CONF[p] || {};
    FORMAT[p] = {
      n: c.n || d.n, pts: c.pts || d.pts, quota: c.quota || d.quota || {},
      distractors: c.distractors != null ? c.distractors : d.distractors
    };
  });
  FORMAT[4].pts = 3; // Part IV marking: 1 for the line, 1 for the fix, 1 for the explanation
  var TOPIC_ORDER = Object.keys(FORMAT[2].quota);

  // How many questions the bank holds for each part (Part III: meanings, Part IV: listings).
  function bankSizes(bank) {
    bank = bank || {};
    return {
      1: (bank.part1 || []).length,
      2: ((bank.part2 && bank.part2.questions) || []).length,
      3: (bank.part3 || []).length,
      4: (bank.part4 || []).length
    };
  }

  // ------------------------------------------------------------ helpers
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }

  function normQuotes(s) {
    return String(s == null ? "" : s)
      .replace(/[‘’‚′]/g, "'")
      .replace(/[“”„″]/g, "\"")
      .replace(/[–—]/g, "-")
      .replace(/ /g, " ");
  }
  function normText(s, caseSensitive) {
    var t = normQuotes(s).replace(/\s+/g, " ").trim();
    return caseSensitive ? t : t.toLowerCase();
  }
  // For Part IV: squeeze spaces and drop a leading "Line 4:" / "4)" the student may have typed.
  // A bare number needs the ":" "." or ")" after it, so the "3" in "3 ]" stays.
  function normCode(s) {
    var t = normQuotes(s).replace(/\s+/g, " ").trim();
    t = t.replace(/^line\s*\d+\s*[:.)\-]?\s*/i, "");
    t = t.replace(/^\d+\s*[:.)]\s*(?=\S)/, "");
    return t;
  }

  // ------------------------------------------------------------ reading a typed command
  var OP = "\u0001", GLOB = "\u0002";

  // Splits a command line into words the way bash does and removes the quoting, so
  // '{}', "{}" and {} are the same word, and so are \; ';' and ";".
  // An unquoted operator (; | & < > and redirections such as 2>) becomes its own word marked
  // with OP, so a bare ; is not the same as \;. A word with an unquoted * ? or [ is marked
  // with GLOB, because the shell would expand it. Returns null if a quote is left open.
  function shellWords(s) {
    s = normQuotes(s);
    var out = [], cur = "", has = false, quoted = false, glob = false, i = 0, n = s.length, c;
    function push() {
      if (has) out.push((glob ? GLOB : "") + cur);
      cur = ""; has = false; quoted = false; glob = false;
    }
    while (i < n) {
      c = s.charAt(i);
      if (c === "\\") {
        cur += i + 1 < n ? s.charAt(i + 1) : c;
        i += 2; has = true; quoted = true; continue;
      }
      if (c === "'") {
        var j = s.indexOf("'", i + 1);
        if (j < 0) return null;
        cur += s.slice(i + 1, j); i = j + 1; has = true; quoted = true; continue;
      }
      if (c === "\"") {
        i++; has = true; quoted = true;
        while (i < n && s.charAt(i) !== "\"") {
          if (s.charAt(i) === "\\" && i + 1 < n && "$`\"\\".indexOf(s.charAt(i + 1)) >= 0) { cur += s.charAt(i + 1); i += 2; }
          else { cur += s.charAt(i); i++; }
        }
        if (i >= n) return null;
        i++; continue;
      }
      if (/\s/.test(c)) { push(); i++; continue; }
      if (";|&<>()".indexOf(c) >= 0) {
        var fd = "";
        if ((c === "<" || c === ">") && has && !quoted && /^\d+$/.test(cur)) { fd = cur; cur = ""; has = false; }
        else push();
        var op = c;
        i++;
        if (/^(>>|>&|&>|&&|\|\||<<|<&|;;)$/.test(c + s.charAt(i))) { op += s.charAt(i); i++; }
        if (op === "&>" && s.charAt(i) === ">") { op += ">"; i++; }
        out.push(OP + fd + op);
        continue;
      }
      if ("*?[".indexOf(c) >= 0) glob = true;
      cur += c; has = true; i++;
    }
    push();
    return out;
  }
  function bareWord(w) { return w.charAt(0) === GLOB ? w.slice(1) : w; }

  // Words of an ordinary sentence, without the full stop or comma after them.
  function proseWords(t) {
    return normText(t, false).split(" ").map(function (w) { return w.replace(/[.,:;!?]+$/, ""); }).filter(Boolean);
  }

  // The words written just before and after the blank, so an answer that repeats them still
  // counts: "-mtime +30" for `-mtime ___`, "wc -l" for `| ___ -l`, "3 files" for "prints ___ file(s)".
  function blankContext(text) {
    text = String(text || "");
    var i = text.indexOf("___");
    if (i < 0) return null;
    var before = text.slice(0, i), after = text.slice(i).replace(/^_+/, "");
    if ((before.match(/`/g) || []).length % 2) {
      var end = after.indexOf("`");
      var pre = shellWords(before.slice(before.lastIndexOf("`") + 1));
      var post = shellWords(end < 0 ? after : after.slice(0, end));
      return pre && post ? { code: true, pre: pre, post: post } : null;
    }
    return { code: false, pre: proseWords(before.slice(before.lastIndexOf("`") + 1)), post: proseWords(after.split("`")[0]) };
  }

  // Drop the longest run of context words the answer starts or ends with (at least one word stays).
  function stripContext(words, pre, post, same) {
    var w = words.slice(), k;
    var eq = function (a, b) { return a.length === b.length && a.every(function (x, j) { return same(x, b[j]); }); };
    for (k = Math.min(pre.length, w.length - 1); k > 0; k--) {
      if (eq(w.slice(0, k), pre.slice(pre.length - k))) { w = w.slice(k); break; }
    }
    for (k = Math.min(post.length, w.length - 1); k > 0; k--) {
      if (eq(w.slice(w.length - k), post.slice(0, k))) { w = w.slice(0, w.length - k); break; }
    }
    return w;
  }

  // "3", "three", "3 times", "once", "3 lines" -> 3. Anything else -> NaN.
  var NUMBER = { zero: 0, none: 0, one: 1, once: 1, single: 1, two: 2, twice: 2, three: 3, thrice: 3, four: 4,
    five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
  var FILLER = /^(times?|lines?|files?|runs?|results?|outputs?|entries|entry|only|just|exactly|total|x)$/;
  function parseCount(s) {
    var w = normText(s, false).replace(/\(s\)/g, "").split(" ")
      .map(function (x) { return x.replace(/^[^\w]+|[^\w]+$/g, ""); })
      .filter(function (x) { return x && !FILLER.test(x); });
    if (w.length !== 1) return NaN;
    var t = w[0].replace(/^(\d+)x$/, "$1");
    if (/^\d+$/.test(t)) return Number(t);
    return Object.prototype.hasOwnProperty.call(NUMBER, t) ? NUMBER[t] : NaN;
  }

  // The forms of a written (not code) answer worth comparing: as typed, without a part in
  // brackets ("PID (process ID)"), without the words around the blank, without "the".
  function proseForms(raw, ctx) {
    var forms = [raw];
    var add = function (f) { f = f.trim(); if (f && forms.indexOf(f) < 0) forms.push(f); };
    add(raw.replace(/\s*\([^)]*\)\s*/g, " "));
    if (ctx) forms.slice().forEach(function (f) {
      add(stripContext(proseWords(f), ctx.pre, ctx.post, function (a, b) { return a === b; }).join(" "));
    });
    forms.slice().forEach(function (f) { add(f.replace(/^(the|a|an) /, "")); });
    return forms;
  }

  // Options in any order or grouping: -sh = -hs = -s -h. spec.dash: letters that take no value
  // and can be grouped behind one dash; spec.bsd: the same for ps-style options with no dash;
  // spec.alias: other spellings, e.g. { "--summarize": "-s", "-d 0": "-s" }.
  function optKey(words, spec) {
    var alias = spec.alias || {}, out = [], i = 0, m, w;
    var onlyFrom = function (letters, set) { return !!set && letters.split("").every(function (c) { return set.indexOf(c) >= 0; }); };
    while (i < words.length) {
      w = words[i];
      if (i + 1 < words.length && alias[w + " " + words[i + 1]]) { out.push(alias[w + " " + words[i + 1]]); i += 2; continue; }
      i++;
      if (alias[w]) { out.push(alias[w]); continue; }
      if ((m = /^-([A-Za-z]+)$/.exec(w)) && onlyFrom(m[1], spec.dash)) {
        m[1].split("").forEach(function (c) { out.push("-" + c); });
      } else if (/^[A-Za-z]+$/.test(w) && onlyFrom(w, spec.bsd)) {
        w.split("").forEach(function (c) { out.push("bsd:" + c); });
      } else out.push(w);
    }
    var seen = {};
    return out.filter(function (x) { return seen[x] ? false : (seen[x] = true); }).sort().join(OP);
  }

  // ------------------------------------------------------------ reading a Part IV fix
  // A fixed form of one line of shell code, so differences that change nothing don't matter:
  // spaces outside quotes, `cmd` vs $(cmd), ${VAR} vs $VAR, "] ;then" vs "]; then",
  // "a|b" vs "a | b", "> file" vs ">file", and a ; at the end of the line.
  function canonCode(s) {
    var t = normCode(s), out = "", i = 0, n = t.length, q = "", tick = false, c, m;
    var trimEnd = function () { out = out.replace(/ $/, ""); };
    var skipSpace = function () { while (i < n && /\s/.test(t.charAt(i))) i++; };
    while (i < n) {
      c = t.charAt(i);
      if (q === "'") { out += c; if (c === "'") q = ""; i++; continue; }
      if (c === "\\" && i + 1 < n) { out += c + t.charAt(i + 1); i += 2; continue; }
      if (c === "$" && (m = /^\$\{([A-Za-z_][A-Za-z0-9_]*)\}/.exec(t.slice(i))) && !/[A-Za-z0-9_]/.test(t.charAt(i + m[0].length))) {
        out += "$" + m[1]; i += m[0].length; continue;
      }
      if (c === "`") { if (tick) { trimEnd(); out += ")"; } else out += "$("; tick = !tick; i++; if (tick) skipSpace(); continue; }
      if (q === "\"") { out += c; if (c === "\"") q = ""; i++; continue; }
      if (c === "'" || c === "\"") { q = c; out += c; i++; continue; }
      if (/\s/.test(c)) { skipSpace(); if (out && i < n) out += " "; continue; }
      if (c === ";") { trimEnd(); out += ";"; i++; skipSpace(); if (i < n && t.charAt(i) !== ";") out += " "; continue; }
      if (c === "|") {
        trimEnd();
        var pipe = t.charAt(i + 1) === "|" ? "||" : "|";
        out += " " + pipe + " "; i += pipe.length; skipSpace(); continue;
      }
      if (c === "(") { out += "("; i++; skipSpace(); continue; }
      if (c === ")") { trimEnd(); out += ")"; i++; continue; }
      if (c === ">" || c === "<") {
        out += c; i++;
        if (t.charAt(i) === c || t.charAt(i) === "&") { out += t.charAt(i); i++; }
        skipSpace(); continue;
      }
      out += c; i++;
    }
    out = out.trim();
    if (/[^\\];$/.test(out) && !/;;$/.test(out)) out = out.slice(0, -1).trim();
    return out;
  }

  // Is the answer a piece of a correct line that shows the whole correction? It must
  //   - appear in the correct line and cover every character that changed:
  //     `\;` for "... {}" -> "... {} \;", `uniq -c` for "unique -c", `3 ]` for "3]";
  //     but not `"$count" -gt "$LIMIT"` for "[$count -gt $LIMIT]", where the fix is the
  //     spaces next to the brackets;
  //   - not cut a word or number in two: "-type f" counts for "-type d", but "f" doesn't;
  //   - not appear in the buggy line already: "=" doesn't show how to fix "LIMIT = 5".
  function coversFix(answer, fixed, buggy) {
    if (!answer || buggy.indexOf(answer) >= 0) return false;
    var p = 0, s = 0, lim = Math.min(fixed.length, buggy.length);
    while (p < lim && fixed.charAt(p) === buggy.charAt(p)) p++;
    while (s < lim - p && fixed.charAt(fixed.length - 1 - s) === buggy.charAt(buggy.length - 1 - s)) s++;
    var from = p, to = fixed.length - s;
    // An added word brings a space along ("gzip \;" -> "gzip {} \;" adds "{} "). When the
    // other side of the change is a space (or the end of the line) too, that space only
    // separates words, so the piece doesn't need to show it. Next to "[" or "]" it is the fix.
    var ws = function (i) { return i < 0 || i >= fixed.length || /\s/.test(fixed.charAt(i)); };
    if (ws(to)) while (from < to && /\s/.test(fixed.charAt(from))) from++;
    if (ws(from - 1)) while (to > from && /\s/.test(fixed.charAt(to - 1))) to--;
    var word = function (c) { return /[A-Za-z0-9_]/.test(c); };
    var cut = function (i) { return i <= 0 || i >= fixed.length || !(word(fixed.charAt(i - 1)) && word(fixed.charAt(i))); };
    for (var at = fixed.indexOf(answer); at >= 0; at = fixed.indexOf(answer, at + 1)) {
      var end = at + answer.length;
      // If something was only deleted, the piece must reach past the gap on both sides.
      var covers = to > from ? at <= from && end >= to : at < from && end > from;
      if (covers && cut(at) && cut(end)) return true;
    }
    return false;
  }

  // Take n items, filling each topic's quota first. Items sharing a group never appear together.
  function pickStratified(items, n, quota, topicKey) {
    var chosen = [], ids = {}, groups = {};
    var ok = function (it) { return !ids[it.id] && !(it.group && groups[it.group]); };
    var take = function (it) { chosen.push(it); ids[it.id] = 1; if (it.group) groups[it.group] = 1; };
    var pool = shuffle(items);
    Object.keys(quota || {}).forEach(function (topic) {
      var need = quota[topic];
      pool.forEach(function (it) {
        if (need > 0 && chosen.length < n && it[topicKey] === topic && ok(it)) { take(it); need--; }
      });
    });
    pool.forEach(function (it) { if (chosen.length < n && ok(it)) take(it); });
    return chosen;
  }

  // ------------------------------------------------------------ building an exam
  function snapP1(q) {
    var order = shuffle(q.options.map(function (_, i) { return i; }));
    return {
      id: q.id, topic: q.topic, q: q.q, code: q.code || "",
      options: order.map(function (i) { return q.options[i]; }),
      correct: order.indexOf(0), why: q.why || ""
    };
  }
  function buildP1(bank) {
    return shuffle(pickStratified(bank.part1, FORMAT[1].n, FORMAT[1].quota, "topic")).map(snapP1);
  }

  function buildP2(bank) {
    var src = bank.part2;
    var picked = pickStratified(src.questions, FORMAT[2].n, FORMAT[2].quota, "topic");
    picked.sort(function (a, b) {
      var t = TOPIC_ORDER.indexOf(a.topic) - TOPIC_ORDER.indexOf(b.topic);
      if (t) return t;
      return (a.scenario ? 0 : 1) - (b.scenario ? 0 : 1);
    });
    return picked.map(function (q) {
      return {
        id: q.id, topic: q.topic, text: q.text, answers: q.answers.slice(),
        caseSensitive: q.caseSensitive !== false, why: q.why || "",
        scenario: q.scenario ? src.scenarios[q.scenario] : null
      };
    });
  }

  function buildP3(bank) {
    var all = bank.part3, cfg = FORMAT[3];
    var blocked = {}, chosen = [];
    var block = function (m) {
      blocked[m.id] = 1;
      (m.conflicts || []).forEach(function (c) { blocked[c] = 1; });
      all.forEach(function (o) { if ((o.conflicts || []).indexOf(m.id) >= 0) blocked[o.id] = 1; });
    };
    var pool = shuffle(all);
    Object.keys(cfg.quota).forEach(function (cat) {
      var need = cfg.quota[cat];
      pool.forEach(function (m) {
        if (need > 0 && chosen.length < cfg.n && m.cat === cat && !blocked[m.id]) { chosen.push(m); block(m); need--; }
      });
    });
    pool.forEach(function (m) { if (chosen.length < cfg.n && !blocked[m.id]) { chosen.push(m); block(m); } });
    var extra = [];
    pool.forEach(function (m) { if (extra.length < cfg.distractors && !blocked[m.id]) { extra.push(m); block(m); } });

    var letters = "abcdefghijklmnopqrstuvwxyz";
    var choices = shuffle(chosen.concat(extra)).map(function (m, i) {
      return { key: m.id, letter: letters[i], text: m.meaning };
    });
    var items = shuffle(chosen).map(function (m) {
      return { id: m.id, cat: m.cat, code: !!m.code, text: pickOne(m.items), answer: m.id };
    });
    return { items: items, choices: choices };
  }

  function snapP4(script) {
    var bugs = {};
    script.lines.forEach(function (ln, i) {
      if (ln.bug) bugs[i + 1] = { fix: ln.bug.fix, why: ln.bug.why };
    });
    return {
      id: script.id, title: script.title, intro: script.intro || "",
      lines: script.lines.map(function (ln) { return ln.code; }),
      bugs: bugs
    };
  }
  function buildP4(bank, avoidId) {
    var options = bank.part4.filter(function (s) { return s.id !== avoidId; });
    return snapP4(pickOne(options.length ? options : bank.part4));
  }

  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // Build an attempt. parts: which parts to include, e.g. [1,2,3,4] or [2].
  // A part with no questions in the bank is left out.
  function build(bank, opts) {
    opts = opts || {};
    var sizes = bankSizes(bank);
    var parts = (opts.parts || [1, 2, 3, 4]).filter(function (p) { return sizes[p] > 0; });
    var att = {
      id: newId(), kind: opts.kind || "exam", parts: parts,
      startedAt: Date.now(), minutes: opts.minutes || 0, conditions: !!opts.conditions,
      deadline: opts.minutes ? Date.now() + opts.minutes * 60000 : 0,
      leaves: 0, flags: {},
      q: {}, a: { p1: {}, p2: {}, p3: {}, p4: [] }, p4self: []
    };
    if (parts.indexOf(1) >= 0) att.q.p1 = buildP1(bank);
    if (parts.indexOf(2) >= 0) att.q.p2 = buildP2(bank);
    if (parts.indexOf(3) >= 0) att.q.p3 = buildP3(bank);
    if (parts.indexOf(4) >= 0) {
      att.q.p4 = buildP4(bank, opts.avoidScript);
      for (var i = 0; i < FORMAT[4].n; i++) { att.a.p4.push({ line: "", why: "", fix: "" }); att.p4self.push(null); }
    }
    att.order = numbering(att);
    return att;
  }

  // The question numbers shown to the student, in page order.
  function numbering(att) {
    var out = [], n = 0;
    (att.q.p1 || []).forEach(function (q) { out.push({ n: ++n, part: 1, key: q.id }); });
    (att.q.p2 || []).forEach(function (q) { out.push({ n: ++n, part: 2, key: q.id }); });
    if (att.q.p3) att.q.p3.items.forEach(function (it) { out.push({ n: ++n, part: 3, key: it.id }); });
    if (att.q.p4) att.a.p4.forEach(function (_, i) { out.push({ n: ++n, part: 4, key: String(i) }); });
    return out;
  }

  // ------------------------------------------------------------ marking
  function checkP1(q, given) { return given !== undefined && given !== null && Number(given) === q.correct; }

  function findP2(bank, id) {
    var list = (bank && bank.part2 && bank.part2.questions) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // Everything marked correct for a Part II question: its answers, then its other right answers (alts).
  function acceptedP2(q, full) {
    return (full ? full.answers : q.answers).concat((full && full.alts) || []);
  }

  // q: the question as saved in the attempt. full: the same question in the bank, which can hold
  // more ways to accept an answer (alts, count, opts) than the saved copy.
  function checkP2(q, given, full) {
    var src = full || q;
    var cs = src.caseSensitive !== false;
    var raw = normText(given, cs).replace(/^`+|`+$/g, "").trim();
    if (!raw) return false;
    var accepted = acceptedP2(q, full);
    var ctx = blankContext(q.text);
    var code = !!(ctx && ctx.code);
    // Spaces only matter in code: "4.0 K" is 4.0K, but "{ }" is not {}.
    var same = function (a, b) { return a === b || (!code && a.replace(/\s+/g, "") === b.replace(/\s+/g, "")); };

    // 1. The same text.
    if (accepted.some(function (x) { return same(normText(x, cs), raw); })) return true;

    // 2. A number of runs, lines or files: "3", "three", "3 times", "once".
    if (src.count != null) {
      return proseForms(raw, code ? null : ctx).some(function (f) { return parseCount(f) === src.count; });
    }

    // 3. A word in a sentence: "the SUID bit" for "the ___ bit", "PID (process ID)".
    if (!code) {
      return proseForms(raw, ctx).some(function (f) {
        return accepted.some(function (x) { return same(normText(x, cs), f); });
      });
    }

    // 4. Shell code: the same words once bash has removed the quotes, with any words from
    //    around the blank dropped, and (for some questions) options in any order.
    var words = shellWords(raw);
    if (!words || !words.length) return false;
    var fold = function (list) { return cs ? list : list.map(function (w) { return w.toLowerCase(); }); };
    words = stripContext(words, fold(ctx.pre), fold(ctx.post), function (a, b) { return bareWord(a) === bareWord(b); });
    var key = src.opts ? function (w) { return optKey(w, src.opts); } : function (w) { return w.join(OP); };
    var mine = key(words);
    return accepted.some(function (x) {
      var w = shellWords(normText(x, cs));
      return !!w && key(w) === mine;
    });
  }

  function checkP3(item, given) { return !!given && given === item.answer; }

  function findBug(bank, scriptId, line) {
    var s = (bank.part4 || []).filter(function (x) { return x.id === scriptId; })[0];
    if (!s) return null;
    var ln = s.lines[line - 1];
    return ln && ln.bug ? ln.bug : null;
  }

  // Is this a correct fix for the bug? buggy: the line as it was in the script.
  //   1. The same code as the model fix or an alternative (bug.alts), ignoring spacing
  //      and other differences that change nothing (see canonCode).
  //   2. Never one of the answers listed as wrong (bug.wrong), nor the buggy line itself.
  //   3. A piece of a correct line that includes the whole change (see coversFix).
  //   4. Otherwise it must match one of the bug's accept patterns and none of its reject patterns.
  function checkFix(bug, given, buggy) {
    var t = normCode(given);
    if (!t) return false;
    var c = canonCode(t);
    var good = [bug.fix].concat(bug.alts || []).map(canonCode);
    if (good.indexOf(c) >= 0) return true;
    if ((bug.wrong || []).map(canonCode).indexOf(c) >= 0) return false;
    if (buggy != null) {
      var b = canonCode(buggy);
      if (c === b) return false;
      if (good.some(function (g) { return coversFix(c, g, b); })) return true;
    }
    if ((bug.reject || []).some(function (r) { return r.test(t) || r.test(c); })) return false;
    return (bug.accept || []).some(function (r) { return r.test(t) || r.test(c); });
  }

  // Mark the 10 Part IV answer rows. A line number only counts the first time it is used.
  function gradeP4(bank, att) {
    var snap = att.q.p4, seen = {};
    var rows = att.a.p4.map(function (r, i) {
      var line = parseInt(String(r.line).trim(), 10);
      var model = snap.bugs[line];
      var dup = !!seen[line];
      var lineOk = !!model && !dup;
      if (model) seen[line] = 1;
      var bug = lineOk ? (findBug(bank, snap.id, line) || { fix: model.fix }) : null;
      var fixOk = lineOk && checkFix(bug, r.fix, snap.lines[line - 1]);
      var hasWhy = normText(r.why, false).length > 0;
      var mark = att.p4self && att.p4self[i] != null ? att.p4self[i] : null;
      var self = lineOk && hasWhy ? mark : false;
      var pts = (lineOk ? 1 : 0) + (fixOk ? 1 : 0) + (self === true ? 1 : 0);
      return {
        line: isNaN(line) ? null : line, dup: dup && !!model, lineOk: lineOk, fixOk: fixOk,
        hasWhy: hasWhy, self: self, pending: lineOk && hasWhy && self === null, pts: pts,
        model: lineOk ? model : null
      };
    });
    var missed = Object.keys(snap.bugs).map(Number).filter(function (n) { return !seen[n]; })
      .map(function (n) { return { line: n, fix: snap.bugs[n].fix, why: snap.bugs[n].why }; });
    return { rows: rows, missed: missed };
  }

  // Answers the student marked "I think mine is also right" that are still marked wrong.
  // They never change the official score; the review page shows what the score would be.
  function disputed(att, r) {
    var out = [], d = att.disputes || {};
    Object.keys(d).forEach(function (key) {
      if (!d[key]) return;
      var part = key.slice(0, 2), id = key.slice(3);
      if (part === "p2" && r.p2[id] === false && normText(att.a.p2[id], true)) out.push({ key: key, pts: FORMAT[2].pts });
      if (part === "p4" && r.p4) {
        var row = r.p4.rows[Number(id)];
        if (row && row.lineOk && !row.fixOk && normText(att.a.p4[Number(id)].fix, true)) out.push({ key: key, pts: 1 });
      }
    });
    return out;
  }

  function grade(bank, att) {
    var r = { parts: {}, p1: {}, p2: {}, p3: {}, p4: null, total: 0, max: 0, pending: 0 };
    function add(part, got, max) {
      r.parts[part] = { score: got, max: max };
      r.total += got; r.max += max;
    }
    if (att.q.p1) {
      var s1 = 0;
      att.q.p1.forEach(function (q) { var ok = checkP1(q, att.a.p1[q.id]); r.p1[q.id] = ok; if (ok) s1 += FORMAT[1].pts; });
      add(1, s1, att.q.p1.length * FORMAT[1].pts);
    }
    if (att.q.p2) {
      var s2 = 0;
      att.q.p2.forEach(function (q) { var ok = checkP2(q, att.a.p2[q.id], findP2(bank, q.id)); r.p2[q.id] = ok; if (ok) s2 += FORMAT[2].pts; });
      add(2, s2, att.q.p2.length * FORMAT[2].pts);
    }
    if (att.q.p3) {
      var s3 = 0;
      att.q.p3.items.forEach(function (it) { var ok = checkP3(it, att.a.p3[it.id]); r.p3[it.id] = ok; if (ok) s3 += FORMAT[3].pts; });
      add(3, s3, att.q.p3.items.length * FORMAT[3].pts);
    }
    if (att.q.p4) {
      r.p4 = gradeP4(bank, att);
      var s4 = 0;
      r.p4.rows.forEach(function (row) { s4 += row.pts; if (row.pending) r.pending++; });
      add(4, s4, att.a.p4.length * FORMAT[4].pts);
    }
    r.disputed = disputed(att, r);
    r.ifDisputesRight = r.total + r.disputed.reduce(function (s, d) { return s + d.pts; }, 0);
    return r;
  }

  function isAnswered(att, entry) {
    if (entry.part === 1) { var v = att.a.p1[entry.key]; return v !== undefined && v !== null; }
    if (entry.part === 2) return normText(att.a.p2[entry.key], true).length > 0;
    if (entry.part === 3) return !!att.a.p3[entry.key];
    var row = att.a.p4[Number(entry.key)];
    return !!row && String(row.line).trim() !== "" && normText(row.fix, true).length > 0;
  }

  var api = {
    FORMAT: FORMAT, bankSizes: bankSizes, build: build, grade: grade, isAnswered: isAnswered,
    checkP1: checkP1, checkP2: checkP2, checkP3: checkP3, checkFix: checkFix, gradeP4: gradeP4,
    findP2: findP2, acceptedP2: acceptedP2, findBug: findBug,
    normCode: normCode, normText: normText, canonCode: canonCode, shellWords: shellWords,
    blankContext: blankContext, parseCount: parseCount, shuffle: shuffle
  };
  root.Grade = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
