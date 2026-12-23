// The page: home, timed exam (Canvas look), results, and practice mode.
(function () {
  "use strict";
  const G = window.Grade;
  const BANK = window.BANK || {};
  const E = window.EXAM || {}; // bank/exam.js: all the text and numbers that belong to this exam
  const KEY = E.storageKey || "mock-exam-v1";
  const MAX_HISTORY = 25;
  const PRACTICE_N = 10; // questions in a practice set
  const app = document.getElementById("app");

  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const L = G.LETTERS;
  const PARTS = G.PARTS; // [{ id, type, name, n, pts, quota }]
  const PART = {};
  PARTS.forEach((p) => { PART[p.id] = p; });
  const DIRS = E.directions || [];
  const DIR_NAME = {};
  DIRS.forEach((d) => { DIR_NAME[d.id] = d.name; });
  const SITE_NAME = E.name || "Mock exam";
  const EXAM_TITLE = E.examTitle || "Mock exam";
  const ALL = G.allQuestions(BANK);
  // How many questions that match `keep` haven't been given yet in this browser.
  const fresh = (keep) => ALL.filter((q) => keep(q) && !store.seen[q.id]).length;
  const count = (type, dir) => ALL.filter((q) => (!type || q.type === type) && (!dir || q.dir === dir)).length;
  const READY = PARTS.filter((p) => count(p.type)).map((p) => p.id); // parts with questions in the bank
  const TOTAL_Q = PARTS.reduce((s, p) => s + p.n, 0);
  const TOTAL_PTS = PARTS.reduce((s, p) => s + p.n * p.pts, 0);
  const partName = (id) => (PART[id] ? PART[id].name : "Part " + id);
  const dirName = (id) => DIR_NAME[id] || id;

  // Visual lessons (bank/visual-*.js), drawn by js/visual.js. A question links to one with lesson: "id".
  const V = window.Visual;
  const LESSONS = V ? window.LESSONS || {} : {};
  const CHAPTERS = (window.CHAPTERS || []).filter((c) => Object.values(LESSONS).some((l) => l.ch === c.id));
  const LESSON_LIST = CHAPTERS.flatMap((c) => Object.values(LESSONS).filter((l) => l.ch === c.id));
  const lessonCount = (id) => ALL.filter((q) => q.lesson === id).length;

  // Legend (bank/glossary.js, bank/cloud/glossary.js): { topic: [[short form, full name, note], ...] }.
  const GLOSS_TOPICS = Object.entries(window.GLOSSARY || {});
  const GLOSS = {};
  GLOSS_TOPICS.forEach(([topic, rows]) => rows.forEach(([t, full, note]) => { GLOSS[t] = { full, note: note || "", topic }; }));
  // A short form on its own (not inside a longer word), with an optional plural "s".
  const GLOSS_RE = Object.keys(GLOSS).length ? new RegExp("(^|[^A-Za-z0-9_])(" + Object.keys(GLOSS)
    .sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(s?)(?![A-Za-z0-9_])", "g") : null;

  const ICON = {
    flag: '<svg viewBox="0 0 30 24" aria-hidden="true"><path d="M2 3h19l7 9-7 9H2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    done: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.5 8.2l2.3 2.3 4.7-4.9" fill="none" stroke="#fff" stroke-width="1.8"/></svg>',
    todo: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    navflag: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h10l4 6-4 6H1z" fill="currentColor"/></svg>'
  };

  // ------------------------------------------------------------ storage
  function loadStore() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
    // seen: ids of questions already given in an exam, practice set or drill (new sets use unseen ones first).
    return { current: s.current || null, history: s.history || [], practice: s.practice || null, seen: s.seen || {} };
  }
  let store = loadStore();
  let saveTimer = null;
  function save(now) {
    clearTimeout(saveTimer);
    const write = () => {
      try { localStorage.setItem(KEY, JSON.stringify(store)); }
      catch (e) { toast("Couldn't save your progress: browser storage is full or blocked."); }
    };
    if (now) write(); else saveTimer = setTimeout(write, 250);
  }
  window.addEventListener("beforeunload", () => save(true));

  // ------------------------------------------------------------ small helpers
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const md = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

  function canvasTime(ts) {
    const d = new Date(ts);
    const mon = d.toLocaleString("en-US", { month: "short" });
    return `${mon} ${d.getDate()} at ${clockTime(ts)}`;
  }
  function clockTime(ts) {
    const d = new Date(ts);
    let h = d.getHours();
    const ap = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return `${h}:${String(d.getMinutes()).padStart(2, "0")}${ap}`;
  }
  function clock(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(x).padStart(2, "0");
  }
  function minutesBetween(a, b) { return Math.max(1, Math.round((b - a) / 60000)); }
  const pct = (x) => (x && x.max ? Math.round((x.score / x.max) * 100) : 0);

  let toastTimer = null;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 4500);
  }

  // Short forms get a dotted underline and their full name (on hover, or a toast on tap) in explanations,
  // visual notes and answered questions. Not in a question still open: "Object Storage Service" would
  // give away "OBS".
  const GLOSS_WHERE = ".visual-body, .why, .lesson-head h1, .st-ok .qtext, .st-bad .qtext, .st-ok .opt-text, .st-bad .opt-text";
  const GLOSS_SKIP = "code, pre, a, abbr, button, .snippet";
  function glossify(root) {
    root.querySelectorAll(GLOSS_WHERE).forEach((box) => {
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      const found = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        GLOSS_RE.lastIndex = 0;
        if (GLOSS_RE.test(n.data) && !n.parentElement.closest(GLOSS_SKIP)) found.push(n);
      }
      found.forEach((n) => {
        const text = n.data, frag = document.createDocumentFragment();
        let last = 0, m;
        GLOSS_RE.lastIndex = 0;
        while ((m = GLOSS_RE.exec(text))) {
          const at = m.index + m[1].length, end = at + m[2].length + m[3].length;
          frag.append(text.slice(last, at));
          const ab = document.createElement("abbr");
          ab.className = "gl";
          ab.dataset.gl = m[2];
          ab.title = GLOSS[m[2]].full;
          ab.textContent = text.slice(at, end);
          frag.append(ab);
          last = end;
        }
        frag.append(text.slice(last));
        n.replaceWith(frag);
      });
    });
  }
  if (GLOSS_RE) {
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; glossify(app); });
    }).observe(app, { childList: true, subtree: true });
    app.addEventListener("click", (e) => {
      const ab = e.target.closest && e.target.closest("abbr.gl");
      if (!ab) return;
      const g = GLOSS[ab.dataset.gl];
      toast(`${ab.dataset.gl}: ${g.full}${g.note ? " – " + g.note : ""}`);
    });
  }

  function confirmBox(title, html, okText, danger) {
    return new Promise((resolve) => {
      const back = document.createElement("div");
      back.className = "modal-back";
      back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">${esc(title)}</h2><div class="modal-body">${html}</div>
        <div class="modal-btns"><button class="btn" data-m="0">Cancel</button>
        <button class="btn btn-primary${danger ? " btn-danger" : ""}" data-m="1">${esc(okText)}</button></div></div>`;
      const done = (v) => { back.remove(); document.removeEventListener("keydown", onKey); resolve(v); };
      const onKey = (e) => { if (e.key === "Escape") done(false); };
      back.addEventListener("click", (e) => {
        const b = e.target.closest("[data-m]");
        if (b) done(b.dataset.m === "1");
        else if (e.target === back) done(false);
      });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(back);
      back.querySelector('[data-m="1"]').focus();
    });
  }

  function keepScroll(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }

  // ------------------------------------------------------------ routing
  let view = "home";
  function go(path) {
    const target = "#/" + path;
    if (location.hash === target) route(); else location.hash = target;
  }
  function route() {
    stopTimer();
    const expired = expireIfNeeded();
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const name = parts[0], arg = parts[1];
    if (expired && name === "exam") return go("review/" + expired.id);
    window.scrollTo(0, 0);
    if (name === "exam" && store.current) { view = "exam"; return renderExam(); }
    if (name === "review" && arg) { view = "review"; return renderReview(arg); }
    if (name === "learn" && LESSON_LIST.length) { view = "learn"; return renderLearn(LESSONS[arg] ? arg : ""); }
    if (name === "drill" && LESSONS[arg]) { view = "practice"; return renderDrill(arg); }
    if (name === "practice" && PARTS.length) {
      view = "practice";
      const part = PART[Number(arg)] ? Number(arg) : (READY[0] || PARTS[0].id);
      const dir = DIR_NAME[parts[2]] ? parts[2] : "";
      return renderPractice(part, dir);
    }
    if (name === "legend" && GLOSS_RE) { view = "legend"; return renderLegend(); }
    view = "home";
    renderHome();
  }
  window.addEventListener("hashchange", route);

  // An exam whose time ran out while the page was closed is submitted on the next visit.
  function expireIfNeeded() {
    const att = store.current;
    if (att && att.deadline && Date.now() >= att.deadline) {
      const done = finalize(true);
      toast("Your last exam ran out of time and was submitted automatically.");
      return done;
    }
    return null;
  }

  function topbar(right) {
    return `<header class="topbar"><div class="wrap">
      <a class="brand" href="#/">${esc(SITE_NAME)} <span>${esc(E.tagline || "Exam simulator")}</span></a>
      <nav>${right || ""}${LESSON_LIST.length && view !== "learn" ? '<a href="#/learn">Visual notes</a>' : ""}${GLOSS_RE && view !== "legend" ? '<a href="#/legend">Legend</a>' : ""}</nav></div></header>${trackbar()}`;
  }

  // Switch between the competition tracks (js/tracks.js). Each track is its own page with its own
  // questions and saved attempts. Hidden during an exam.
  function trackbar() {
    const tracks = window.TRACKS || [];
    if (tracks.length < 2 || view === "exam") return "";
    return `<nav class="trackbar" aria-label="Competition track"><div class="wrap"><span class="track-label">Track</span>${tracks.map((t) => t.id === E.track
      ? `<span class="track on" aria-current="page">${esc(t.name)}</span>`
      : `<a class="track" href="${esc(t.page)}">${esc(t.name)}</a>`).join("")}</div></nav>`;
  }

  // ------------------------------------------------------------ home
  function renderHome() {
    document.title = SITE_NAME + " – Mock Exam";
    const cur = store.current;
    const minutes = E.minutes && E.minutes.length ? E.minutes : [60];
    const empty = !READY.length;
    const partial = !empty && READY.length < PARTS.length;
    const fmtRows = PARTS.map((p, i) => `<tr><td>${ROMAN[i + 1]}</td><td>${esc(p.name)}${count(p.type) ? "" : ' <span class="muted">(no questions yet)</span>'}</td>
      <td class="num">${p.n}</td><td class="num">${p.pts}</td><td class="num">${p.n * p.pts}</td></tr>`).join("");
    const dirRows = DIRS.map((d) => {
      const nq = PARTS.reduce((s, p) => s + (p.quota[d.id] || 0), 0);
      const pts = PARTS.reduce((s, p) => s + (p.quota[d.id] || 0) * p.pts, 0);
      const have = count(null, d.id);
      return `<tr><td>${esc(d.name)}</td><td class="num">${d.weight}%</td><td class="num">${nq}</td><td class="num">${pts}</td>
        <td class="num">${have ? have : '<span class="muted">none yet</span>'}</td></tr>`;
    }).join("");
    app.innerHTML = `${topbar(`<a href="#/practice/${READY[0] || (PARTS[0] && PARTS[0].id) || 1}">Practice</a>`)}
    <main class="wrap home">
      ${cur ? `<section class="panel resume">
        <div><h2>Exam in progress</h2>
        <p>Started ${canvasTime(cur.startedAt)} · <b>${clock(cur.deadline - Date.now())}</b> left. The timer keeps running while you're away.</p></div>
        <div class="row-btns"><button class="btn btn-primary" data-act="resume">Resume exam</button>
        <button class="btn" data-act="abandon">Submit it now</button></div></section>` : ""}

      <section class="panel">
        <h1>Mock exam</h1>
        <p class="lead">The same format as ${esc(E.realExam || "the real exam")}: ${TOTAL_Q} questions, ${minutes[0]} minutes, ${TOTAL_PTS} points. Every attempt draws different questions and shuffles the options.</p>
        ${empty ? '<p class="banner">The question bank is empty. Questions will be added soon.</p>' : ""}
        <div class="two-tables">
          <table class="fmt">
            <thead><tr><th>Part</th><th>Question type</th><th class="num">Questions</th><th class="num">Points each</th><th class="num">Points</th></tr></thead>
            <tbody>${fmtRows}<tr class="total"><td colspan="2">Total</td><td class="num">${TOTAL_Q}</td><td></td><td class="num">${TOTAL_PTS}</td></tr></tbody>
          </table>
          ${DIRS.length ? `<table class="fmt">
            <thead><tr><th>Direction</th><th class="num">Weighting</th><th class="num">Questions</th><th class="num">Points</th><th class="num">In the bank</th></tr></thead>
            <tbody>${dirRows}</tbody>
          </table>` : ""}
        </div>
        ${E.scoringNote ? `<p class="note">${md(E.scoringNote)}</p>` : ""}
        <div class="start-row">
          <label class="field">Time limit
            <select id="minutes">${minutes.map((m, i) => `<option value="${m}"${i === 0 ? " selected" : ""}>${m} minutes${i === 0 ? " (real exam)" : ""}</option>`).join("")}</select>
          </label>
          <label class="check"><input type="checkbox" id="cond" checked>
            <span><b>Exam conditions</b>: full screen, and count every time I leave the exam page (a locked exam browser would stop you)</span></label>
        </div>
        <button class="btn btn-primary btn-big" data-act="start"${cur || empty ? " disabled" : ""}>Start mock exam</button>
        ${cur ? '<p class="note">Finish or submit the exam in progress first.</p>' : ""}
        ${dirNote()}
        ${partial ? `<p class="note">Only ${READY.map((p) => esc(partName(p))).join(", ")} ${READY.length > 1 ? "have" : "has"} questions so far, so the exam has only ${READY.length > 1 ? "those parts" : "that part"}.</p>` : ""}
        <p class="note">${E.materials ? `Have your materials ready, as in the real exam (${esc(E.materials)}). ` : ""}Answers save as you choose them, so refreshing the page loses nothing.</p>
      </section>

      <section class="panel">
        <h2>Practise one question type</h2>
        <p>No timer, ${PRACTICE_N} questions at a time. Check each answer as you go and read why it's right. You can pick one direction on the practice page.</p>
        <p class="muted small">No repeats: each new exam, practice set or drill gives you questions you haven't had yet. When a pool runs out, that pool starts over.
          You've had <b>${ALL.length - fresh(() => true)}</b> of ${ALL.length} questions so far.${ALL.length - fresh(() => true) ? ' <button class="link small" data-act="reset-seen">Start over now</button>' : ""}</p>
        <div class="tiles">${PARTS.map((p, i) => `<a class="tile" href="#/practice/${p.id}">
          <span class="tile-part">Part ${ROMAN[i + 1]}</span><b>${esc(p.name)}</b>
          <small>${p.n} per exam · ${p.pts} points each</small><small class="count">${count(p.type)} in the bank</small></a>`).join("")}</div>
      </section>

      ${LESSON_LIST.length ? `<section class="panel">
        <h2>Visual notes</h2>
        <p>Every concept the questions test, drawn as diagrams: ${LESSON_LIST.length} short lessons. When you get a question wrong, its diagram opens under the explanation. Each lesson also has a drill of its own questions.</p>
        <div class="tiles">${CHAPTERS.map((c) => {
          const ls = LESSON_LIST.filter((l) => l.ch === c.id);
          const tricky = ls.filter((l) => l.tricky).length;
          return `<a class="tile" href="#/learn/${esc(ls[0].id)}"><span class="tile-part">${esc(dirName(c.dir))}</span><b>${esc(c.title)}</b>
            <small>${ls.length} lessons${tricky ? ` · ${tricky} tricky` : ""}</small></a>`;
        }).join("")}</div>
        <p class="note"><a href="#/learn">See all lessons</a></p>
      </section>` : ""}

      <section class="panel">
        <h2>Your attempts</h2>
        ${historyHtml()}
      </section>
      <p class="foot">Attempts are saved in this browser only, so everyone who opens the link keeps their own history.</p>
    </main>`;
  }

  // Some directions have no questions yet: the exam then comes from the others.
  function dirNote() {
    const have = DIRS.filter((d) => count(null, d.id));
    if (!have.length || have.length === DIRS.length) return "";
    const names = have.map((d) => esc(d.name)).join(" and ");
    const rest = DIRS.filter((d) => !count(null, d.id)).map((d) => esc(d.name)).join(" and ");
    return `<p class="note">Only ${names} ${have.length > 1 ? "have" : "has"} questions so far, so every question comes from ${names} for now. ${rest} will be added later.</p>`;
  }

  function historyHtml() {
    if (!store.history.length) return '<p class="muted">No attempts yet. Your scores will appear here.</p>';
    const rows = store.history.map((att) => {
      const r = G.grade(att);
      const parts = PARTS.map((p) => `<td class="num">${r.parts[p.id] ? r.parts[p.id].score : "–"}</td>`).join("");
      return `<tr>
        <td>${canvasTime(att.startedAt)}</td>
        <td class="num"><b>${r.total}</b> / ${r.max}</td>
        ${parts}
        <td class="num">${minutesBetween(att.startedAt, att.submittedAt)} / ${att.minutes} min</td>
        <td class="num">${att.conditions ? att.leaves || 0 : "–"}</td>
        <td><a href="#/review/${esc(att.id)}">Review</a></td></tr>`;
    }).join("");
    return `<div class="table-scroll"><table class="hist">
      <thead><tr><th>Started</th><th>Score</th>${PARTS.map((p) => `<th title="${esc(p.name)}">${esc(p.name)} /${p.n * p.pts}</th>`).join("")}<th>Time used</th><th title="Times you left the exam page">Left page</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table></div>
      <button class="link small" data-act="clear-history">Clear all attempts</button>`;
  }

  async function startExam() {
    if (!READY.length) return;
    const minutes = Number(document.getElementById("minutes").value) || 60;
    const conditions = document.getElementById("cond").checked;
    store.current = G.build(BANK, { minutes, conditions, seen: store.seen });
    save(true);
    if (conditions && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    go("exam");
  }

  // ------------------------------------------------------------ exam page
  let timerHandle = null;
  function stopTimer() { if (timerHandle) clearInterval(timerHandle); timerHandle = null; }

  function renderExam() {
    const att = store.current;
    document.title = EXAM_TITLE;
    app.innerHTML = `<div class="quiz-layout">
      <main class="quiz-main">
        <div id="leave-banner"></div>
        <h1 class="quiz-title">${esc(EXAM_TITLE)}</h1>
        <div class="started">Started: ${canvasTime(att.startedAt)}</div>
        <h2 class="instr-title">Quiz Instructions</h2>
        <div class="instr">
          <p>Please follow the instructions, including:</p>
          <ul>
            ${(E.rules || []).map((r) => `<li>${md(r)}</li>`).join("")}
            ${E.materials ? `<li>You may use only the permitted materials (${esc(E.materials)}).</li>` : ""}
            <li>Manage your time: you have ${att.minutes} minutes. The quiz submits itself when the timer reaches 0:00.</li>
          </ul>
          <p class="instr-parts">${att.parts.map((id) => `${esc(partName(id))}: ${att.q[id].length} × ${att.pts[id]} pts`).join(" · ")}</p>
          <p>Good luck and do your best</p>
        </div>
        <hr class="instr-rule">
        ${questionsHtml(att, "exam")}
        <div class="submit-bar"><span class="saved" id="saved">Quiz saved at ${clockTime(Date.now())}</span>
          <button class="btn btn-primary" data-act="submit">Submit Quiz</button></div>
      </main>
      <aside class="quiz-side" aria-label="Timer and question list">
        <div class="side-box timer-box">
          <div class="side-label">Time Remaining:</div>
          <div class="timer" id="timer" role="timer"></div>
          <button class="link small" data-act="hide-time">Hide Time</button>
        </div>
        <div class="side-box nav-box">
          <h3>Questions</h3>
          <ul class="qnav" id="qnav">${navHtml(att)}</ul>
        </div>
      </aside>
    </div>`;
    if (att.conditions && att.leaves) showLeaveBanner();
    tick();
    timerHandle = setInterval(tick, 500);
  }

  function tick() {
    const att = store.current;
    if (!att || view !== "exam") return stopTimer();
    const left = att.deadline - Date.now();
    const el = document.getElementById("timer");
    if (el) {
      el.textContent = clock(left);
      el.classList.toggle("low", left <= 5 * 60000);
    }
    if (left <= 5 * 60000 && left > 60000 && !att.warned5) { att.warned5 = true; save(); toast("5 minutes left."); }
    if (left <= 60000 && left > 0 && !att.warned1) { att.warned1 = true; save(); toast("1 minute left. The quiz submits itself at 0:00."); }
    if (left <= 0) {
      stopTimer();
      const done = finalize(true);
      go("review/" + done.id);
      toast("Time is up. Your quiz was submitted automatically.");
    }
  }

  function navHtml(att) {
    let lastPart = 0;
    return att.order.map((e) => {
      let head = "";
      if (e.part !== lastPart) { lastPart = e.part; head = `<li class="navpart">${esc(partName(e.part))}</li>`; }
      const answered = G.isAnswered(att, e);
      const flagged = !!att.flags[e.n];
      const icon = flagged ? ICON.navflag : answered ? ICON.done : ICON.todo;
      const state = (flagged ? "flagged " : "") + (answered ? "answered" : "");
      return `${head}<li><button class="${state}" data-goto="${e.n}" title="${answered ? "Answered" : "Not answered"}${flagged ? ", flagged" : ""}">${icon}<span>Question ${e.n}</span></button></li>`;
    }).join("");
  }
  function refreshNav() {
    const nav = document.getElementById("qnav");
    if (nav && store.current) nav.innerHTML = navHtml(store.current);
  }

  function finalize(auto) {
    const att = store.current;
    att.submittedAt = Math.min(Date.now(), att.deadline || Date.now());
    att.autoSubmitted = !!auto;
    store.history.unshift(att);
    if (store.history.length > MAX_HISTORY) store.history.length = MAX_HISTORY;
    store.current = null;
    save(true);
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    return att;
  }

  async function confirmSubmit() {
    const att = store.current;
    if (!att) return;
    const unanswered = att.order.filter((e) => !G.isAnswered(att, e)).length;
    const flagged = Object.keys(att.flags).filter((k) => att.flags[k]).length;
    const ok = await confirmBox("Submit quiz?",
      `<p>${unanswered ? `<b>${unanswered}</b> question(s) are not answered yet.` : "All questions are answered."}
       ${flagged ? ` <b>${flagged}</b> question(s) are still flagged.` : ""}</p>
       <p>You can't change your answers after you submit.</p>`, "Submit Quiz");
    if (ok && store.current) {
      stopTimer();
      const done = finalize(false);
      go("review/" + done.id);
    }
  }

  // Leaving the page during an exam (a locked exam browser would prevent this).
  // Counts tab switches, minimising and switching apps; opening a dropdown doesn't count.
  document.addEventListener("visibilitychange", () => {
    const att = store.current;
    if (view !== "exam" || !att || !att.conditions) return;
    if (document.hidden) {
      att.leaves = (att.leaves || 0) + 1;
      save(true);
    } else {
      showLeaveBanner();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (view === "exam" && store.current && store.current.conditions && !document.fullscreenElement) showLeaveBanner();
  });
  function showLeaveBanner() {
    const box = document.getElementById("leave-banner");
    if (!box || !store.current) return;
    const n = store.current.leaves || 0;
    const fsOff = document.documentElement.requestFullscreen && !document.fullscreenElement;
    box.innerHTML = `<div class="banner">
      ${n ? `You have left the exam page <b>${n}</b> time${n === 1 ? "" : "s"}. In a locked exam browser you couldn't switch away.` : "You left full screen."}
      ${fsOff ? '<button class="btn small" data-act="fullscreen">Back to full screen</button>' : ""}</div>`;
  }

  // ------------------------------------------------------------ question cards
  // mode: "exam" (answering), "practice" (answering, with Check buttons), "review" (marked)
  function questionsHtml(att, mode, res) {
    const checked = mode === "practice" && store.practice ? store.practice.checked : {};
    const r = res || (mode === "exam" ? null : G.grade(att));
    return att.order.map((e) => {
      const q = G.findQ(att, e.key);
      const m = mode === "practice" && checked[q.id] ? "review" : mode;
      return qCard(q, e, att, m, r);
    }).join("");
  }

  // The visual lesson under a marked question: open when the answer is wrong, folded when it's right.
  // A folded lesson is drawn only when it is opened. visOpen remembers what you opened or closed.
  const visOpen = {};
  function visualBox(q, att, ok) {
    const l = LESSONS[q.lesson];
    if (!l) return "";
    const key = att.id + ":" + q.id;
    // In a drill the lesson's diagram is already at the top, so it stays folded under each question.
    const drill = view === "practice" && store.practice && store.practice.lesson === l.id;
    const open = key in visOpen ? visOpen[key] : !ok && !drill;
    return `<details class="visual" data-lesson="${esc(l.id)}" data-key="${esc(key)}"${open ? " open" : ""}>
      <summary><span>See it visually: ${esc(l.title)}</span>${l.tricky ? '<span class="badge-tricky">Tricky</span>' : ""}</summary>
      <div class="visual-slot">${open ? lessonBody(l, true) : ""}</div></details>`;
  }
  function lessonHtml(l) {
    try { return V.render(l); } catch (e) { return `<p class="muted">This diagram couldn't be drawn (${esc(e.message)}).</p>`; }
  }
  function lessonBody(l, links) {
    const n = lessonCount(l.id);
    return lessonHtml(l) + (links ? `<p class="visual-links"><a href="#/learn/${esc(l.id)}">Open in visual notes</a>${n ? ` · <a href="#/drill/${esc(l.id)}">Drill this concept (${n} question${n === 1 ? "" : "s"})</a>` : ""}</p>` : "");
  }
  app.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.matches || !d.matches("details[data-lesson]")) return;
    if (d.dataset.key) visOpen[d.dataset.key] = d.open;
    const slot = d.querySelector(".visual-slot");
    if (d.open && slot && !slot.innerHTML.trim()) slot.innerHTML = lessonBody(LESSONS[d.dataset.lesson], !!d.dataset.key);
  }, true);

  function ptsLabel(max, got) { return got == null ? `${max} pts` : `${got} / ${max} pts`; }
  function whyBox(why) { return why ? `<div class="why"><b>Why:</b> ${md(why)}</div>` : ""; }
  // "I think the answer key is wrong": noted for a later check, never added to the score.
  function disputeBtn(att, id) {
    const on = !!(att.disputes && att.disputes[id]);
    return `<div class="dispute${on ? " on" : ""}">
      <button class="btn small" data-dispute="${esc(id)}" aria-pressed="${on}">${on ? "Marked as “key may be wrong” · undo" : "I think the answer key is wrong"}</button>
      ${on ? '<span class="muted">Not added to your score. <button class="link small" data-act="copy-disputes">Copy these questions</button> to get them checked.</span>' : ""}</div>`;
  }
  function flagBtn(n, att) {
    const on = !!att.flags[n];
    return `<button class="flag${on ? " on" : ""}" data-flag="${n}" aria-pressed="${on}" title="${on ? "Remove flag from" : "Flag"} question ${n}">${ICON.flag}<span class="sr">Flag question ${n}</span></button>`;
  }
  // A written-out answer: "True", "B", "ACD".
  function answerText(q, v) {
    if (!G.answered(v)) return "(no answer)";
    if (q.type === "tf") return v ? "True" : "False";
    return q.type === "multi" ? v.map((i) => L[i]).join("") : L[v];
  }

  function qCard(q, e, att, mode, res) {
    const n = e.n;
    const pts = (att.pts && att.pts[e.part]) || (PART[e.part] ? PART[e.part].pts : 1);
    const given = att.a[q.id];
    const review = mode === "review";
    const ok = review && res.ok[q.id];
    const multi = q.type === "multi";
    const values = q.type === "tf" ? [true, false] : q.options.map((_, i) => i);
    const isKey = (v) => (multi ? q.correct.includes(v) : v === q.correct);
    const picked = (v) => (multi ? Array.isArray(given) && given.includes(v) : given === v);
    const rows = values.map((v, i) => {
      let cls = "opt", tag = "";
      if (review && isKey(v)) { cls += " is-correct"; tag = `<span class="tag tag-ok">${picked(v) ? "Correct!" : "Correct answer"}</span>`; }
      else if (review && picked(v)) { cls += " is-wrong"; tag = '<span class="tag tag-bad">You answered</span>'; }
      const text = q.type === "tf" ? (v ? "True" : "False") : md(q.options[v]);
      return `<label class="${cls}"><input type="${multi ? "checkbox" : "radio"}" name="a-${esc(q.id)}" data-q="${esc(q.id)}" value="${v}"${picked(v) ? " checked" : ""}${review ? " disabled" : ""}>
        ${q.type === "tf" ? "" : `<span class="opt-letter">${L[i]}.</span>`}<span class="opt-text">${text}</span>${tag}</label>`;
    }).join("");
    const meta = mode === "exam" ? "" : `<p class="qmeta">${esc(dirName(q.dir))}${q.area ? " · " + esc(q.area) : ""}${q.src === "mock" ? ` · <span class="badge-mock">HCIA-${esc(dirName(q.dir))} mock exam</span>` : ""}</p>`;
    let after = "";
    if (review) {
      after = (G.answered(given) ? "" : '<p class="muted">Not answered.</p>') +
        (multi && !ok && G.answered(given) ? `<p class="answer-line">Your answer: <b>${answerText(q, given)}</b> · Correct answer: <b>${answerText(q, q.correct)}</b></p>` : "") +
        whyBox(q.why) + visualBox(q, att, ok) + (!ok && G.answered(given) ? disputeBtn(att, q.id) : "");
    } else if (mode === "practice") {
      after = `<div class="check-row"><button class="btn" data-check="${esc(q.id)}">Check answer</button></div>`;
    }
    return `<div class="qwrap" id="q-${n}">
      ${mode === "exam" ? flagBtn(n, att) : ""}
      <div class="qcard${review ? (ok ? " st-ok" : " st-bad") : ""}">
        <div class="qhead"><span class="qname">Question ${n}</span><span class="qpts">${ptsLabel(pts, review ? (ok ? pts : 0) : null)}</span></div>
        <div class="qbody">
          <p class="qpart">${esc(partName(e.part))}${multi ? ' <span class="qhint">Choose all the correct answers.</span>' : ""}</p>
          ${meta}
          <div class="qtext">${n}. ${md(q.q)}</div>
          ${q.code ? `<div class="snippet">${esc(q.code)}</div>` : ""}
          <div class="opts" role="${multi ? "group" : "radiogroup"}" aria-label="Question ${n} options">${rows}</div>
          ${after}
        </div>
      </div></div>`;
  }

  // ------------------------------------------------------------ review page
  function barRows(list) {
    return list.map(([label, x]) => `<tr><td>${label}</td><td class="num">${x.score} / ${x.max}</td>
      <td class="num muted">${x.right} of ${x.n}</td><td class="barcell"><span class="bar"><span style="width:${pct(x)}%"></span></span></td></tr>`).join("");
  }

  function renderReview(id) {
    const att = store.history.find((a) => a.id === id);
    if (!att) { view = "home"; return renderHome(); }
    document.title = "Results – " + EXAM_TITLE;
    const r = G.grade(att);
    let weakest = att.parts[0], worst = 2;
    att.parts.forEach((p) => { const x = r.parts[p]; if (x && x.max && x.score / x.max < worst) { worst = x.score / x.max; weakest = p; } });
    const partRows = barRows(att.parts.map((p) => [esc(partName(p)), r.parts[p]]));
    const dirIds = DIRS.map((d) => d.id).filter((d) => r.dirs[d]).concat(Object.keys(r.dirs).filter((d) => !DIR_NAME[d]));
    const dirRows = barRows(dirIds.map((d) => [esc(dirName(d)), r.dirs[d]]));
    app.innerHTML = `${topbar('<a href="#/">Home</a>')}
    <main class="wrap review">
      <h1 class="quiz-title">${esc(EXAM_TITLE)}: results</h1>
      <div class="score-box">
        <div class="score-big"><span class="score-num">${r.total}</span><span class="score-max"> / ${r.max}</span></div>
        <div class="score-meta">
          <p>Submitted ${canvasTime(att.submittedAt)}${att.autoSubmitted ? " (time ran out)" : ""} · took ${minutesBetween(att.startedAt, att.submittedAt)} of ${att.minutes} minutes${att.conditions ? ` · left the page ${att.leaves || 0} time${att.leaves === 1 ? "" : "s"}` : ""}</p>
          ${r.disputed.length ? `<p class="disputes">You think the answer key is wrong for <b>${r.disputed.length}</b> question${r.disputed.length === 1 ? "" : "s"}. If so, your score would be <b>${r.ifDisputesRight} / ${r.max}</b> (official: ${r.total}). <button class="link" data-act="copy-disputes">Copy them to get them checked</button></p>` : ""}
          <table class="parts"><tbody><tr><th colspan="4">By question type</th></tr>${partRows}
            ${dirRows ? `<tr><th colspan="4">By direction</th></tr>${dirRows}` : ""}</tbody></table>
        </div>
      </div>
      ${revisitHtml(att, r)}
      <div class="row-btns">
        <a class="btn btn-primary" href="#/">Take another mock exam</a>
        ${weakest ? `<a class="btn" href="#/practice/${weakest}">Practise ${esc(partName(weakest))} (your weakest)</a>` : ""}
      </div>
      ${questionsHtml(att, "review", r)}
    </main>`;
  }

  // The lessons behind the questions you got wrong, most missed first.
  function revisitHtml(att, r) {
    const miss = {};
    att.order.forEach((e) => {
      const q = G.findQ(att, e.key);
      if (!r.ok[q.id] && LESSONS[q.lesson]) miss[q.lesson] = (miss[q.lesson] || 0) + 1;
    });
    const ids = Object.keys(miss).sort((a, b) => miss[b] - miss[a]);
    if (!ids.length) return "";
    return `<section class="panel"><h2>Concepts to revisit</h2>
      <p class="muted">You missed questions on these. Each has a diagram; the drill gives you more questions on just that concept.</p>
      <ul class="revisit-list">${ids.map((id) => `<li><a href="#/learn/${esc(id)}">${esc(LESSONS[id].title)}</a>
        <span class="badge-miss">${miss[id]} wrong</span>${LESSONS[id].tricky ? '<span class="badge-tricky">Tricky</span>' : ""}
        ${lessonCount(id) ? `<a class="btn small" href="#/drill/${esc(id)}">Drill</a>` : ""}</li>`).join("")}</ul></section>`;
  }

  // ------------------------------------------------------------ visual notes
  // How often each lesson's questions were answered wrong, in saved exams and the current practice set.
  function missedByLesson() {
    const miss = {};
    const add = (att, only) => {
      const r = G.grade(att);
      att.order.forEach((e) => {
        if (only && !only[e.key]) return;
        const q = G.findQ(att, e.key);
        if (q && q.lesson && !r.ok[q.id]) miss[q.lesson] = (miss[q.lesson] || 0) + 1;
      });
    };
    store.history.forEach((att) => add(att));
    if (store.practice && store.practice.att) add(store.practice.att, store.practice.checked);
    return miss;
  }

  // ------------------------------------------------------------ legend page
  function renderLegend() {
    document.title = `Legend – ${SITE_NAME}`;
    const byShort = (a, b) => a[0].localeCompare(b[0], "en", { sensitivity: "base" });
    const eg = ["EIP", "LVM"].find((t) => GLOSS[t]) || Object.keys(GLOSS)[0];
    const gives = ["OBS", "LVM"].find((t) => GLOSS[t]);
    const topics = GLOSS_TOPICS.map(([topic, rows]) => `<section class="panel gl-topic"><h2>${esc(topic)}</h2>
      <dl class="gl-list">${rows.slice().sort(byShort).map(([t, full, note]) => `<div class="gl-row" data-short="${esc(t.toLowerCase())}" data-text="${esc((full + " " + (note || "")).toLowerCase())}">
        <dt>${esc(t)}</dt><dd><b>${esc(full)}</b>${note ? `<span>${esc(note)}</span>` : ""}</dd></div>`).join("")}</dl></section>`).join("");
    app.innerHTML = `${topbar('<a href="#/">Home</a>' + (READY.length ? `<a href="#/practice/${READY[0]}">Practice</a>` : ""))}
      <main class="wrap gl-page">
        <h1>Legend: short forms</h1>
        <p class="lead">What every short form in this track's questions and visual notes stands for, grouped by topic (${Object.keys(GLOSS).length} in all). In explanations, visual notes and answered questions, short forms have a <span class="gl-demo">dotted underline</span>: point at one, or tap it, to see its full name. A question you haven't answered yet doesn't show them, because the full name can give the answer away${gives ? ` (${esc(gives)} stands for ${esc(GLOSS[gives].full)})` : ""}.</p>
        <input type="search" id="gl-find" class="gl-find" placeholder="Find a short form, e.g. ${esc(eg)}" aria-label="Find a short form" autocomplete="off">
        <p class="muted" id="gl-none" hidden>No short form matches that.</p>
        <div class="gl-topics">${topics}</div>
      </main>`;
  }
  // Short forms that start with what you type; from 3 letters on, full names and notes that contain it too.
  app.addEventListener("input", (e) => {
    if (e.target.id !== "gl-find") return;
    const want = e.target.value.trim().toLowerCase();
    let shown = 0;
    app.querySelectorAll(".gl-topic").forEach((sec) => {
      let n = 0;
      sec.querySelectorAll(".gl-row").forEach((row) => {
        const hit = !want || row.dataset.short.startsWith(want) || (want.length >= 3 && row.dataset.text.includes(want));
        row.hidden = !hit;
        if (hit) n++;
      });
      sec.hidden = !n;
      shown += n;
    });
    document.getElementById("gl-none").hidden = shown > 0;
  });

  // ------------------------------------------------------------ visual notes search
  // Switched on per track by `lessonSearch: true` in its exam.js. A lesson matches when its title or
  // diagrams contain every word typed (at the start of a word), or when it uses a short form whose full
  // name contains what was typed: "elastic ip" finds lessons that only say EIP.
  const LESSON_SEARCH = !!E.lessonSearch && LESSON_LIST.length > 0;
  let learnQuery = "";
  let lessonIndex = null;
  const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const atWordStart = (w, flags) => new RegExp("(^|[^A-Za-z0-9])" + escRe(w), flags || "i");
  const queryWords = (q) => q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  function textOf(v, out) {
    if (typeof v === "string") { const t = v.replace(/\*\*|`/g, "").trim(); if (t) out.push(t); }
    else if (Array.isArray(v)) v.forEach((x) => textOf(x, out));
    else if (v && typeof v === "object") Object.keys(v).forEach((k) => { if (k !== "t") textOf(v[k], out); });
    return out;
  }
  function buildLessonIndex() {
    lessonIndex = LESSON_LIST.map((l) => {
      const raw = textOf([l.blocks || [], l.key || []], []).join(" · ");
      const shorts = [];
      if (GLOSS_RE) {
        GLOSS_RE.lastIndex = 0;
        for (let m = GLOSS_RE.exec(l.title + " · " + raw); m; m = GLOSS_RE.exec(l.title + " · " + raw)) if (!shorts.includes(m[2])) shorts.push(m[2]);
      }
      return { l, ch: CHAPTERS.find((c) => c.id === l.ch), raw, title: l.title.toLowerCase(), low: raw.toLowerCase(), shorts };
    });
  }
  // Matching lessons, best first; null when fewer than 2 characters are typed.
  function searchLessons(query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;
    if (!lessonIndex) buildLessonIndex();
    const words = queryWords(q);
    const phrase = atWordStart(q);
    // Typed a short form itself ("nat")? Lessons that use it rank first, above "native".
    const exact = Object.keys(GLOSS).find((t) => t.toLowerCase() === q);
    const res = [];
    for (const e of lessonIndex) {
      const hay = e.title + " · " + e.low;
      const byWords = words.every((w) => atWordStart(w).test(hay));
      const viaShort = e.shorts.filter((t) => phrase.test(GLOSS[t].full));
      if (!byWords && !viaShort.length) continue;
      const inTitle = (t) => new RegExp("(^|[^A-Za-z0-9])" + escRe(t) + "(?![A-Za-z0-9])").test(e.l.title);
      let score = (phrase.test(e.title) ? 50 : 0) + (words.length > 1 && phrase.test(hay) ? 30 : 0);
      if (viaShort.length) score += 5 + (viaShort.some(inTitle) ? 40 : 0);
      if (exact && e.shorts.includes(exact)) score += 30 + (inTitle(exact) ? 20 : 0);
      words.forEach((w) => {
        if (atWordStart(w).test(e.title)) score += 10;
        score += Math.min(10, (hay.match(atWordStart(w, "gi")) || []).length);
      });
      res.push({ e, score, terms: [...(byWords ? words : []), ...viaShort], byWords, viaShort });
    }
    return res.sort((a, b) => b.score - a.score);
  }
  // About two lines of the lesson around the first match.
  function snippet(r) {
    const raw = r.e.raw;
    let m = null;
    if (r.byWords) m = new RegExp("(^|[^A-Za-z0-9])(" + escRe(r.terms[0]) + ")", "i").exec(raw);
    if (!m && r.viaShort.length) m = new RegExp("(^|[^A-Za-z0-9])(" + escRe(r.viaShort[0]) + ")(?![A-Za-z0-9])").exec(raw);
    if (!m) return raw.length > 160 ? raw.slice(0, 160).replace(/\s+\S*$/, "") + "…" : raw;
    const at = m.index + m[1].length, len = m[2].length;
    let from = Math.max(0, at - 60), to = Math.min(raw.length, at + len + 110);
    if (from > 0) { const sp = raw.indexOf(" ", from); if (sp > -1 && sp < at) from = sp + 1; }
    if (to < raw.length) { const sp = raw.lastIndexOf(" ", to); if (sp > at + len) to = sp; }
    return (from > 0 ? "…" : "") + raw.slice(from, to) + (to < raw.length ? "…" : "");
  }
  // Escaped text with <mark> around each word that starts with one of the terms.
  function markHits(text, terms) {
    const html = esc(text);
    if (!terms.length) return html;
    const re = new RegExp("(^|[^A-Za-z0-9&#])((?:" + terms.map((t) => escRe(esc(t))).join("|") + ")[A-Za-z0-9-]*)", "gi");
    return html.replace(re, (all, pre, hit) => `${pre}<mark>${hit}</mark>`);
  }
  function lessonResultsHtml(query) {
    const res = searchLessons(query);
    if (!res) return "";
    const q = query.trim();
    if (!res.length) return `<p class="ln-count">No lesson matches “${esc(q)}”. Try another word, or browse the chapters below.</p>`;
    return `<p class="ln-count">${res.length} lesson${res.length === 1 ? " matches" : "s match"} “${esc(q)}”. Press Enter to open the first.</p>
      <ol class="ln-results">${res.map((r) => `<li><a href="#/learn/${esc(r.e.l.id)}"><span class="ln-where">${esc(dirName(r.e.ch.dir))} · ${esc(r.e.ch.title)}</span>
        <span class="ln-title">${markHits(r.e.l.title, r.terms)}</span>${r.e.l.tricky ? '<span class="badge-tricky">Tricky</span>' : ""}</a>
        <p class="ln-snip">${markHits(snippet(r), r.terms)}</p></li>`).join("")}</ol>`;
  }
  // The sidebar list shows only matching lessons while a search is on.
  function filterToc() {
    const toc = app.querySelector(".learn-toc");
    if (!toc) return;
    const res = searchLessons(learnQuery);
    const keep = res && new Set(res.map((r) => r.e.l.id));
    toc.querySelectorAll("li[data-lesson]").forEach((li) => { li.hidden = !!keep && !keep.has(li.dataset.lesson); });
    toc.querySelectorAll("h3[data-ch]").forEach((h) => {
      const ol = h.nextElementSibling;
      const any = !!ol && Array.from(ol.children).some((li) => !li.hidden);
      h.hidden = !any;
      if (ol) ol.hidden = !any;
    });
    const none = toc.querySelector(".ln-none");
    if (none) none.hidden = !(keep && keep.size === 0);
  }
  // Marks what was searched for inside the open lesson.
  function highlightLesson() {
    const main = app.querySelector(".learn-main");
    if (!main) return;
    main.querySelectorAll("mark.ln-hit").forEach((mk) => { const p = mk.parentNode; mk.replaceWith(...mk.childNodes); p.normalize(); });
    const res = searchLessons(learnQuery);
    const r = res && res.find((x) => x.e.l.id === location.hash.split("/")[2]);
    const note = main.querySelector(".ln-active");
    if (note) { note.hidden = !res; note.querySelector(".ln-q").textContent = learnQuery.trim(); }
    if (!r) return;
    const re = new RegExp("(^|[^A-Za-z0-9])((?:" + r.terms.map(escRe).join("|") + ")[A-Za-z0-9-]*)", "gi");
    main.querySelectorAll(".visual-body, .lesson-head h1").forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const found = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) { re.lastIndex = 0; if (re.test(n.data)) found.push(n); }
      found.forEach((n) => {
        const text = n.data, frag = document.createDocumentFragment();
        let last = 0, m;
        re.lastIndex = 0;
        while ((m = re.exec(text))) {
          const at = m.index + m[1].length, end = at + m[2].length;
          frag.append(text.slice(last, at));
          const mk = document.createElement("mark");
          mk.className = "ln-hit";
          mk.textContent = text.slice(at, end);
          frag.append(mk);
          last = end;
        }
        frag.append(text.slice(last));
        n.replaceWith(frag);
      });
    });
  }
  if (LESSON_SEARCH) {
    app.addEventListener("input", (e) => {
      const t = e.target;
      if (t.id !== "ln-find" && t.id !== "ln-toc-find") return;
      learnQuery = t.value;
      if (t.id === "ln-find") {
        const box = document.getElementById("ln-results");
        box.innerHTML = lessonResultsHtml(learnQuery);
        const grid = app.querySelector(".chapter-grid");
        if (grid) grid.hidden = !!box.querySelector(".ln-results");
      } else highlightLesson();
      filterToc();
    });
    app.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || (e.target.id !== "ln-find" && e.target.id !== "ln-toc-find")) return;
      const res = searchLessons(learnQuery);
      if (res && res.length) { e.preventDefault(); go("learn/" + res[0].e.l.id); }
    });
  }

  function renderLearn(id) {
    const miss = missedByLesson();
    const badges = (l) => `${l.tricky ? '<span class="badge-tricky">Tricky</span>' : ""}${miss[l.id] ? `<span class="badge-miss" title="Answered wrong ${miss[l.id]} time(s)">${miss[l.id]}×</span>` : ""}`;
    const toc = (LESSON_SEARCH && id ? `<input type="search" id="ln-toc-find" class="ln-find" placeholder="Search the notes" aria-label="Search the visual notes" autocomplete="off" value="${esc(learnQuery)}">
      <p class="ln-none muted" hidden>No lesson matches.</p>` : "") +
      CHAPTERS.map((c) => `<h3 data-ch="${esc(c.id)}">${esc(c.title)}</h3><ol>${LESSON_LIST.filter((l) => l.ch === c.id).map((l) =>
      `<li data-lesson="${esc(l.id)}"><a href="#/learn/${esc(l.id)}"${l.id === id ? ' class="on" aria-current="page"' : ""}><span>${esc(l.title)}</span>${badges(l)}</a></li>`).join("")}</ol>`).join("");
    const legend = `<p class="legend"><span><span class="badge-tricky">Tricky</span> a concept that is easy to get wrong</span>
      <span><span class="badge-miss">2×</span> how often you answered its questions wrong</span></p>`;
    let main;
    if (id) {
      const l = LESSONS[id];
      const i = LESSON_LIST.indexOf(l);
      const prev = LESSON_LIST[i - 1], next = LESSON_LIST[i + 1];
      const ch = CHAPTERS.find((c) => c.id === l.ch);
      const n = lessonCount(id);
      document.title = `${l.title} – Visual notes – ${SITE_NAME}`;
      main = `<p class="crumb"><a href="#/learn">Visual notes</a> › ${esc(dirName(ch.dir))} · ${esc(ch.title)}</p>
        ${LESSON_SEARCH ? `<p class="ln-active" hidden>Search: “<span class="ln-q"></span>” · <a href="#/learn">Back to the results</a> · <button class="link" data-act="ln-clear">Clear the search</button></p>` : ""}
        <div class="lesson-head"><h1>${esc(l.title)}</h1>${badges(l)}</div>
        ${lessonHtml(l)}
        <div class="lesson-actions">${n ? `<a class="btn btn-primary" href="#/drill/${esc(id)}">Test yourself: ${n} question${n === 1 ? "" : "s"}</a>` : '<span class="muted">No questions on this lesson yet.</span>'}</div>
        <nav class="lesson-nav">${prev ? `<a href="#/learn/${esc(prev.id)}">← ${esc(prev.title)}</a>` : ""}${next ? `<a class="next" href="#/learn/${esc(next.id)}">${esc(next.title)} →</a>` : ""}</nav>`;
    } else {
      document.title = "Visual notes – " + SITE_NAME;
      main = `<h1 class="quiz-title">Visual notes</h1>
        <p class="lead learn-intro">The concepts behind the questions, as diagrams. Read a lesson, then test yourself on just that concept.</p>
        ${LESSON_SEARCH ? `<div class="ln-search"><input type="search" id="ln-find" class="ln-find" placeholder="Search the visual notes, e.g. security group or RAG" aria-label="Search the visual notes" autocomplete="off" value="${esc(learnQuery)}">
          <div id="ln-results" aria-live="polite">${lessonResultsHtml(learnQuery)}</div></div>` : ""}
        ${legend}
        <div class="chapter-grid"${LESSON_SEARCH && (searchLessons(learnQuery) || []).length ? " hidden" : ""}>${CHAPTERS.map((c) => `<section class="chapter-card"><p class="tile-part">${esc(dirName(c.dir))}</p><h2>${esc(c.title)}</h2>
          <ol>${LESSON_LIST.filter((l) => l.ch === c.id).map((l) => `<li><a href="#/learn/${esc(l.id)}">${esc(l.title)}</a>${badges(l)}</li>`).join("")}</ol></section>`).join("")}</div>`;
    }
    app.innerHTML = `${topbar('<a href="#/">Home</a>' + (READY.length ? `<a href="#/practice/${READY[0]}">Practice</a>` : ""))}
    <main class="wrap learn"><div class="learn-layout${id ? " has-lesson" : ""}${LESSON_SEARCH ? " has-search" : ""}">
      <aside class="learn-toc" aria-label="All lessons">${toc}</aside>
      <section class="learn-main">${main}</section></div></main>`;
    if (LESSON_SEARCH) { filterToc(); if (id) highlightLesson(); }
  }

  // A practice set on one lesson: up to PRACTICE_N questions of any type.
  function newDrill(id) {
    store.practice = { lesson: id, dir: "", att: G.build(BANK, { kind: "practice", lesson: id, limit: PRACTICE_N, seen: store.seen }), checked: {} };
    save(true);
  }

  function renderDrill(id) {
    const l = LESSONS[id];
    const n = lessonCount(id);
    document.title = `Drill: ${l.title} – ${SITE_NAME}`;
    const crumb = `<p class="crumb"><a href="#/learn">Visual notes</a> › <a href="#/learn/${esc(id)}">${esc(l.title)}</a></p>`;
    if (!n) {
      app.innerHTML = `${topbar('<a href="#/">Home</a>')}<main class="wrap practice">${crumb}<h1>Drill: ${esc(l.title)}</h1>
        <p class="muted">There are no questions on this lesson yet.</p></main>`;
      return;
    }
    const P0 = store.practice;
    if (!P0 || P0.lesson !== id || !P0.att.parts || !P0.att.parts.length) newDrill(id);
    const P = store.practice, att = P.att;
    const r = G.grade(att);
    let done = 0, right = 0;
    att.order.forEach((e) => { if (P.checked[e.key]) { done++; if (r.ok[e.key]) right++; } });
    const i = LESSON_LIST.indexOf(l), next = LESSON_LIST[i + 1];
    app.innerHTML = `${topbar('<a href="#/">Home</a>')}
    <main class="wrap practice">
      ${crumb}
      <div class="pbar"><div><h1>Drill: ${esc(l.title)}</h1><p class="muted">${att.order.length} of the ${n} question${n === 1 ? "" : "s"} on this concept${n > PRACTICE_N ? ` · <b>${fresh((q) => q.lesson === id)}</b> not had yet` : ""} · mixed question types · no timer</p></div>
        <div class="pstats"><span>Checked <b>${done}</b> of ${att.order.length} · <b>${right}</b> correct</span>
        <button class="btn" data-act="check-all">Check all</button><button class="btn" data-act="new-set">${n > PRACTICE_N ? "New set" : "Shuffle again"}</button></div></div>
      <details class="visual study" data-lesson="${esc(id)}"><summary><span>Study the diagram first</span>${l.tricky ? '<span class="badge-tricky">Tricky</span>' : ""}</summary><div class="visual-slot"></div></details>
      ${questionsHtml(att, "practice")}
      <div class="row-btns center"><a class="btn" href="#/learn/${esc(id)}">Back to the lesson</a>
        ${next ? `<a class="btn btn-primary" href="#/learn/${esc(next.id)}">Next lesson: ${esc(next.title)}</a>` : ""}</div>
    </main>`;
  }

  // ------------------------------------------------------------ practice page
  function newPractice(part, dir) {
    store.practice = { part, dir, att: G.build(BANK, { kind: "practice", parts: [part], dir, n: PRACTICE_N, seen: store.seen }), checked: {} };
    save(true);
  }

  function renderPractice(part, dir) {
    const p = PART[part];
    document.title = `Practice: ${p.name} – ${SITE_NAME}`;
    const tabs = `<nav class="ptabs" aria-label="Choose a question type">${PARTS.map((x) => `<a href="#/practice/${x.id}${dir ? "/" + dir : ""}" class="${x.id === part ? "on" : ""}">${esc(x.name)}</a>`).join("")}</nav>`;
    const dirPick = DIRS.length ? `<label class="field small">Direction
      <select id="pdir"><option value="">All directions (${count(p.type)})</option>${DIRS.map((d) => `<option value="${esc(d.id)}"${d.id === dir ? " selected" : ""}>${esc(d.name)} (${count(p.type, d.id)})</option>`).join("")}</select></label>` : "";
    const head = (stats) => `<div class="pbar">
        <div><h1>Practice: ${esc(p.name)}</h1><p class="muted">${dir ? esc(dirName(dir)) : "All directions"} · no timer · <b>${fresh((q) => q.type === p.type && (!dir || q.dir === dir))}</b> of ${count(p.type, dir)} not had yet</p></div>
        ${dirPick}${stats}</div>`;
    if (!count(p.type, dir)) {
      app.innerHTML = `${topbar('<a href="#/">Home</a>')}
      <main class="wrap practice">${tabs}${head("")}
        <p class="muted">There are no ${esc(p.name.toLowerCase())} questions${dir ? " for " + esc(dirName(dir)) : ""} yet.</p></main>`;
      return;
    }
    const P0 = store.practice;
    if (!P0 || P0.lesson || P0.part !== part || (P0.dir || "") !== dir || !P0.att.parts || !P0.att.parts.length) newPractice(part, dir);
    const P = store.practice, att = P.att;
    const r = G.grade(att);
    let done = 0, right = 0;
    att.order.forEach((e) => { if (P.checked[e.key]) { done++; if (r.ok[e.key]) right++; } });
    const stats = `<div class="pstats"><span>Checked <b>${done}</b> of ${att.order.length} · <b>${right}</b> correct</span>
      <button class="btn" data-act="check-all">Check all</button><button class="btn" data-act="new-set">New set</button></div>`;
    app.innerHTML = `${topbar('<a href="#/">Home</a>')}
    <main class="wrap practice">
      ${tabs}${head(stats)}
      ${questionsHtml(att, "practice")}
      <div class="row-btns center"><button class="btn btn-primary" data-act="new-set">Give me a new set</button></div>
    </main>`;
  }

  // ------------------------------------------------------------ events
  function activeAtt() {
    if (view === "exam") return store.current;
    if (view === "practice" && store.practice) return store.practice.att;
    return null;
  }
  // The marked attempt on screen: a past exam on the results page, or the practice set.
  function markedAtt() {
    if (view === "review") return store.history.find((a) => a.id === location.hash.split("/")[2]) || null;
    if (view === "practice" && store.practice) return store.practice.att;
    return null;
  }
  function rerenderPractice() {
    const P = store.practice;
    if (P.lesson) renderDrill(P.lesson); else renderPractice(P.part, P.dir || "");
  }
  function rerenderMarked() {
    if (view === "review") keepScroll(() => renderReview(location.hash.split("/")[2]));
    else if (view === "practice") keepScroll(rerenderPractice);
  }

  // Plain text of the disputed questions, to paste into a chat or an email and get them checked.
  function disputeText(att) {
    const r = G.grade(att);
    const out = [SITE_NAME + " mock exam: questions where I think the answer key is wrong", ""];
    r.disputed.forEach((d) => {
      const q = G.findQ(att, d.key);
      out.push(`[${q.id}] ${q.q.replace(/`/g, "")}`);
      if (q.type !== "tf") q.options.forEach((o, i) => out.push(`  ${L[i]}. ${String(o).replace(/`/g, "")}`));
      out.push(`  My answer:  ${answerText(q, att.a[q.id])}`, `  Answer key: ${answerText(q, q.correct)}`, "");
    });
    return out.join("\n");
  }
  function copyText(text) {
    const fallback = () => {
      const back = document.createElement("div");
      back.className = "modal-back";
      back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Disputed questions">
        <h2>Disputed questions</h2><div class="modal-body"><p>Select all and copy:</p><textarea class="copybox" readonly rows="12">${esc(text)}</textarea></div>
        <div class="modal-btns"><button class="btn btn-primary" data-m="1">Close</button></div></div>`;
      back.addEventListener("click", (e) => { if (e.target === back || e.target.closest("[data-m]")) back.remove(); });
      document.body.appendChild(back);
      const box = back.querySelector("textarea");
      box.focus(); box.select();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast("Copied. Paste it into a message to get these questions checked."), fallback);
    } else fallback();
  }

  function touched() {
    save();
    if (view === "exam") {
      const s = document.getElementById("saved");
      if (s) s.textContent = "Quiz saved at " + clockTime(Date.now());
      refreshNav();
    }
  }

  app.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "pdir") {
      const part = Number(location.hash.split("/")[2]) || READY[0] || PARTS[0].id;
      return go(`practice/${part}${t.value ? "/" + t.value : ""}`);
    }
    const att = activeAtt();
    if (!att || !t.dataset.q) return;
    const q = G.findQ(att, t.dataset.q);
    if (!q) return;
    if (q.type === "multi") {
      const boxes = app.querySelectorAll(`input[name="a-${CSS.escape(q.id)}"]:checked`);
      att.a[q.id] = Array.from(boxes).map((b) => Number(b.value)).sort((a, b) => a - b);
    } else {
      att.a[q.id] = q.type === "tf" ? t.value === "true" : Number(t.value);
    }
    touched();
  });

  app.addEventListener("click", async (e) => {
    const el = e.target.closest("button, a");
    if (!el || el.disabled) return;
    const att = activeAtt();

    if (el.dataset.flag) {
      if (!att) return;
      const n = el.dataset.flag;
      att.flags[n] = !att.flags[n];
      el.classList.toggle("on", att.flags[n]);
      el.setAttribute("aria-pressed", String(att.flags[n]));
      touched();
      return;
    }
    if (el.dataset.goto) {
      const target = document.getElementById("q-" + el.dataset.goto);
      if (target) { target.scrollIntoView({ behavior: "smooth", block: "center" }); const f = target.querySelector("input:not([disabled])"); if (f) f.focus({ preventScroll: true }); }
      return;
    }
    if (el.dataset.check && view === "practice") {
      store.practice.checked[el.dataset.check] = true;
      save(true);
      keepScroll(rerenderPractice);
      return;
    }
    if (el.dataset.dispute) {
      const target = markedAtt();
      if (!target) return;
      target.disputes = target.disputes || {};
      target.disputes[el.dataset.dispute] = !target.disputes[el.dataset.dispute];
      save(true);
      rerenderMarked();
      return;
    }

    switch (el.dataset.act) {
      case "start": return startExam();
      case "resume": return go("exam");
      case "submit": return confirmSubmit();
      case "abandon": {
        const ok = await confirmBox("Submit the exam in progress?", "<p>It will be marked with the answers you have saved so far.</p>", "Submit it", true);
        if (ok && store.current) { const done = finalize(false); go("review/" + done.id); }
        return;
      }
      case "hide-time": {
        const t = document.getElementById("timer");
        const hidden = t.classList.toggle("hidden");
        el.textContent = hidden ? "Show Time" : "Hide Time";
        return;
      }
      case "fullscreen":
        if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
        return;
      case "ln-clear":
        learnQuery = "";
        return route();
      case "check-all":
        store.practice.att.order.forEach((x) => { store.practice.checked[x.key] = true; });
        save(true);
        keepScroll(rerenderPractice);
        return;
      case "new-set":
        if (store.practice.lesson) newDrill(store.practice.lesson);
        else newPractice(store.practice.part, store.practice.dir || "");
        rerenderPractice();
        window.scrollTo(0, 0);
        return;
      case "copy-disputes": {
        const target = markedAtt();
        if (target) copyText(disputeText(target));
        return;
      }
      case "reset-seen": {
        const ok = await confirmBox("Start over?", "<p>Every question counts as new again, so the next sets can include questions you've already had. Your scores are kept.</p>", "Start over", false);
        if (ok) { store.seen = {}; save(true); renderHome(); }
        return;
      }
      case "clear-history": {
        const ok = await confirmBox("Clear all attempts?", "<p>This deletes every saved attempt in this browser. It can't be undone.</p>", "Clear", true);
        if (ok) { store.history = []; save(true); renderHome(); }
        return;
      }
    }
  });

  // Keep several open tabs from overwriting each other's attempts.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    store = loadStore();
    if (view === "exam" && !store.current) route();
  });

  route();
})();
