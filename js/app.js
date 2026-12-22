// The page: home, timed exam (Canvas look), results, and practice mode.
(function () {
  "use strict";
  const G = window.Grade;
  const BANK = window.BANK || {};
  const E = window.EXAM || {}; // bank/exam.js: all the text that belongs to this exam
  const KEY = E.storageKey || "mock-exam-v1";
  const MAX_HISTORY = 25;
  const app = document.getElementById("app");

  const ROMAN = { 1: "I", 2: "II", 3: "III", 4: "IV" };
  const PART_NAME = { 1: "Multiple choice", 2: "Fill in the blanks", 3: "Matching", 4: "Error debugging" };
  const PART_LABEL = { 1: "Part 1 - MCQ", 2: "Part 2 - Fill in the blank", 3: "Part 3 - Matching", 4: "Part 4 - Error debugging" };
  const PART_TOPICS = { 1: "", 2: "", 3: "", 4: "" };
  [1, 2, 3, 4].forEach((p) => {
    const c = (E.parts && E.parts[p]) || {};
    if (c.name) PART_NAME[p] = c.name;
    if (c.label) PART_LABEL[p] = c.label;
    if (c.topics) PART_TOPICS[p] = c.topics;
  });
  const SITE_NAME = E.name || "Mock exam";
  const EXAM_TITLE = E.examTitle || "Mock exam";
  const F = G.FORMAT;
  const SIZES = G.bankSizes(BANK);
  const READY = [1, 2, 3, 4].filter((p) => SIZES[p] > 0); // parts with questions in the bank
  const partMax = (p) => F[p].n * F[p].pts;
  // The parts in an attempt, in order (older attempts may not list them).
  const partsOf = (att) => [1, 2, 3, 4].filter((p) => att.q["p" + p]);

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
    return { current: s.current || null, history: s.history || [], practice: s.practice || null };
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
  const md = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

  // Like md(), but swaps the ___ blank for an input, even inside `code`.
  function mdBlank(s, blankHtml) {
    let out = "", inCode = false, i = 0;
    while (i < s.length) {
      if (s.startsWith("___", i)) {
        out += (inCode ? "</code>" : "") + blankHtml + (inCode ? "<code>" : "");
        i += 3;
        while (s[i] === "_") i++;
        continue;
      }
      if (s[i] === "`") { out += inCode ? "</code>" : "<code>"; inCode = !inCode; i++; continue; }
      out += esc(s[i]); i++;
    }
    if (inCode) out += "</code>";
    return out.replace(/<code>\s*<\/code>/g, "");
  }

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

  let toastTimer = null;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 4500);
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
    if (name === "practice") { view = "practice"; return renderPractice(Math.min(4, Math.max(1, Number(arg) || 1))); }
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
      <nav>${right || ""}</nav></div></header>`;
  }

  // ------------------------------------------------------------ home
  function renderHome() {
    document.title = SITE_NAME + " – Mock Exam";
    const cur = store.current;
    const unit = { 1: "questions", 2: "questions", 3: "terms", 4: "listings" };
    const nQuestions = [1, 2, 3, 4].reduce((s, p) => s + F[p].n, 0);
    const total = [1, 2, 3, 4].reduce((s, p) => s + partMax(p), 0);
    const minutes = (E.minutes && E.minutes.length ? E.minutes : [75, 90, 60]);
    const empty = !READY.length;
    const partial = !empty && READY.length < 4;
    app.innerHTML = `${topbar(`<a href="#/practice/${READY[0] || 1}">Practice</a>`)}
    <main class="wrap home">
      ${cur ? `<section class="panel resume">
        <div><h2>Exam in progress</h2>
        <p>Started ${canvasTime(cur.startedAt)} · <b>${clock(cur.deadline - Date.now())}</b> left. The timer keeps running while you're away.</p></div>
        <div class="row-btns"><button class="btn btn-primary" data-act="resume">Resume exam</button>
        <button class="btn" data-act="abandon">Submit it now</button></div></section>` : ""}

      <section class="panel">
        <h1>Mock exam</h1>
        <p class="lead">The same format as ${esc(E.realExam || "the real exam")}: 4 parts, ${nQuestions} questions, ${total} points. Every attempt draws different questions and shuffles the options.</p>
        ${empty ? '<p class="banner">The question bank is empty. Questions will be added soon.</p>' : ""}
        <table class="fmt">
          <thead><tr><th>Part</th><th>Question type</th><th>Topics</th><th>Points</th></tr></thead>
          <tbody>${[1, 2, 3, 4].map((p) => `<tr><td>${ROMAN[p]}</td><td>${esc(PART_NAME[p])}</td><td>${esc(PART_TOPICS[p])}${SIZES[p] ? "" : ' <span class="muted">(no questions yet)</span>'}</td><td>${F[p].n} × ${F[p].pts} = ${partMax(p)}</td></tr>`).join("")}
          <tr class="total"><td colspan="3">Total</td><td>${total}</td></tr></tbody>
        </table>
        <div class="start-row">
          <label class="field">Time limit
            <select id="minutes">${minutes.map((m, i) => `<option value="${m}"${i === 0 ? " selected" : ""}>${m} minutes</option>`).join("")}</select>
          </label>
          <label class="check"><input type="checkbox" id="cond" checked>
            <span><b>Exam conditions</b>: full screen, and count every time I leave the exam page (a locked exam browser would stop you)</span></label>
        </div>
        <button class="btn btn-primary btn-big" data-act="start"${cur || empty ? " disabled" : ""}>Start mock exam</button>
        ${cur ? '<p class="note">Finish or submit the exam in progress first.</p>' : ""}
        ${partial ? `<p class="note">Only Part${READY.length > 1 ? "s" : ""} ${READY.map((p) => ROMAN[p]).join(", ")} ${READY.length > 1 ? "have" : "has"} questions so far, so the exam has only ${READY.length > 1 ? "those parts" : "that part"}.</p>` : ""}
        <p class="note">${E.materials ? `Have your materials ready, as in the real exam (${esc(E.materials)}). ` : ""}Answers save as you type, so refreshing the page loses nothing.</p>
      </section>

      <section class="panel">
        <h2>Practise one part</h2>
        <p>No timer. Check each answer as you go and read why it's right.</p>
        <div class="tiles">${[1, 2, 3, 4].map((p) => `<a class="tile" href="#/practice/${p}">
          <span class="tile-part">Part ${ROMAN[p]}</span><b>${esc(PART_NAME[p])}</b>
          <small>${esc(PART_TOPICS[p])}</small><small class="count">${SIZES[p]} ${unit[p]} in the bank</small></a>`).join("")}</div>
      </section>

      <section class="panel">
        <h2>Your attempts</h2>
        ${historyHtml()}
      </section>
      <p class="foot">Attempts are saved in this browser only, so everyone who opens the link keeps their own history.</p>
    </main>`;
  }

  function historyHtml() {
    if (!store.history.length) return '<p class="muted">No attempts yet. Your scores will appear here.</p>';
    const rows = store.history.map((att) => {
      const r = G.grade(BANK, att);
      const parts = [1, 2, 3, 4].map((p) => `<td class="num">${r.parts[p] ? r.parts[p].score : "–"}</td>`).join("");
      return `<tr>
        <td>${canvasTime(att.startedAt)}</td>
        <td class="num"><b>${r.total}</b> / ${r.max}${r.pending ? ` <span class="pill" title="Part IV explanations still to mark">+${r.pending}?</span>` : ""}</td>
        ${parts}
        <td class="num">${minutesBetween(att.startedAt, att.submittedAt)} / ${att.minutes} min</td>
        <td class="num">${att.conditions ? att.leaves || 0 : "–"}</td>
        <td><a href="#/review/${esc(att.id)}">Review</a></td></tr>`;
    }).join("");
    return `<div class="table-scroll"><table class="hist">
      <thead><tr><th>Started</th><th>Score</th>${[1, 2, 3, 4].map((p) => `<th>${ROMAN[p]} /${partMax(p)}</th>`).join("")}<th>Time used</th><th title="Times you left the exam page">Left page</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table></div>
      <button class="link small" data-act="clear-history">Clear all attempts</button>`;
  }

  async function startExam() {
    if (!READY.length) return;
    const minutes = Number(document.getElementById("minutes").value) || 75;
    const conditions = document.getElementById("cond").checked;
    const last = store.history[0];
    store.current = G.build(BANK, { minutes, conditions, avoidScript: last && last.q.p4 && last.q.p4.id });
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
        <h1 class="quiz-title">${EXAM_TITLE}</h1>
        <div class="started">Started: ${canvasTime(att.startedAt)}</div>
        <h2 class="instr-title">Quiz Instructions</h2>
        <div class="instr">
          <p>Please follow the instructions, including:</p>
          <ul>
            ${(E.rules || []).map((r) => `<li>${md(r)}</li>`).join("")}
            ${E.materials ? `<li>You may use only the permitted materials (${esc(E.materials)}).</li>` : ""}
            <li>Manage your time: you have ${att.minutes} minutes. The quiz submits itself when the timer reaches 0:00.</li>
          </ul>
          <p class="instr-parts">${partsOf(att).map((p) => `Part ${ROMAN[p]}: ${F[p].n} × ${F[p].pts} pts`).join(" · ")}</p>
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
      if (e.part !== lastPart) { lastPart = e.part; head = `<li class="navpart">Part ${ROMAN[e.part]}</li>`; }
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
    const cardMode = (key) => (mode === "practice" && checked[key] ? "review" : mode);
    const r = res || (mode === "practice" ? G.grade(BANK, att) : null);
    let n = 0;
    const html = [];
    (att.q.p1 || []).forEach((q) => html.push(p1Card(q, ++n, att, cardMode("p1:" + q.id), r)));
    (att.q.p2 || []).forEach((q) => html.push(p2Card(q, ++n, att, cardMode("p2:" + q.id), r)));
    if (att.q.p3) { html.push(p3Card(att, cardMode("p3"), r, n + 1)); n += att.q.p3.items.length; }
    if (att.q.p4) { html.push(p4Card(att, cardMode("p4"), r, n + 1)); n += att.a.p4.length; }
    return html.join("");
  }

  function ptsLabel(max, got) { return got == null ? `${max} pts` : `${got} / ${max} pts`; }
  // "I think my answer is also right": noted for a later check, never added to the score.
  function disputeBtn(att, key) {
    const on = !!(att.disputes && att.disputes[key]);
    return `<div class="dispute${on ? " on" : ""}">
      <button class="btn small" data-dispute="${esc(key)}" aria-pressed="${on}">${on ? "Marked as “also right” · undo" : "I think my answer is also right"}</button>
      ${on ? '<span class="muted">Not added to your score. <button class="link small" data-act="copy-disputes">Copy disputed answers</button> to get them checked.</span>' : ""}</div>`;
  }
  function whyBox(why) { return why ? `<div class="why"><b>Why:</b> ${md(why)}</div>` : ""; }
  function checkBtn(mode, key, label) {
    return mode === "practice" ? `<div class="check-row"><button class="btn" data-check="${esc(key)}">${label || "Check answer"}</button></div>` : "";
  }
  function flagBtn(n, att, small) {
    const on = !!att.flags[n];
    return `<button class="flag${small ? " flag-sm" : ""}${on ? " on" : ""}" data-flag="${n}" aria-pressed="${on}" title="${on ? "Remove flag from" : "Flag"} question ${n}">${ICON.flag}<span class="sr">Flag question ${n}</span></button>`;
  }
  function card(n, att, mode, o) {
    return `<div class="qwrap" id="q-${n}">
      ${mode === "exam" ? flagBtn(n, att) : ""}
      <div class="qcard${o.status ? " st-" + o.status : ""}">
        <div class="qhead"><span class="qname">${o.title || "Question " + n}</span><span class="qpts">${o.pts}</span></div>
        <div class="qbody">${o.body}</div>
      </div></div>`;
  }

  function p1Card(q, n, att, mode, res) {
    const given = att.a.p1[q.id];
    const review = mode === "review";
    const ok = review && res.p1[q.id];
    const opts = q.options.map((o, i) => {
      let cls = "opt", tag = "";
      if (review && i === q.correct) { cls += " is-correct"; tag = `<span class="tag tag-ok">${given === i ? "Correct!" : "Correct answer"}</span>`; }
      else if (review && given === i) { cls += " is-wrong"; tag = '<span class="tag tag-bad">You answered</span>'; }
      return `<label class="${cls}"><input type="radio" name="p1-${esc(q.id)}" data-p1="${esc(q.id)}" value="${i}"${given === i ? " checked" : ""}${review ? " disabled" : ""}>
        <span class="opt-text">${md(o)}</span>${tag}</label>`;
    }).join("");
    return card(n, att, mode, {
      pts: ptsLabel(F[1].pts, review ? (ok ? F[1].pts : 0) : null),
      status: review ? (ok ? "ok" : "bad") : "",
      body: `<p class="qpart">${PART_LABEL[1]}</p>
        <div class="qtext">${n}. ${md(q.q)}</div>
        ${q.code ? `<div class="snippet">${esc(q.code)}</div>` : ""}
        <div class="opts" role="radiogroup" aria-label="Question ${n} options">${opts}</div>
        ${review ? (given == null ? '<p class="muted">Not answered.</p>' : "") + whyBox(q.why) : checkBtn(mode, "p1:" + q.id)}`
    });
  }

  function p2Card(q, n, att, mode, res) {
    const given = att.a.p2[q.id] || "";
    const review = mode === "review";
    const ok = review && res.p2[q.id];
    const input = `<input class="blank${review ? (ok ? " ok" : " bad") : ""}" data-p2="${esc(q.id)}" value="${esc(given)}"${review ? " disabled" : ""}
      autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Blank for question ${n}">`;
    const scen = q.scenario ? `<p class="scen-title">${esc(q.scenario.title)}</p><pre class="tree">${esc(q.scenario.tree)}</pre>` : "";
    let feedback = checkBtn(mode, "p2:" + q.id);
    if (review) {
      const full = G.findP2(BANK, q.id);
      const others = G.acceptedP2(q, full).slice(1);
      const main = `<code>${esc(q.answers[0])}</code>`;
      const listed = others.slice(0, 6).map((a) => `<code>${esc(a)}</code>`).join(", ") + (others.length > 6 ? ` and ${others.length - 6} more` : "");
      const also = others.length ? ` <span class="muted">(also accepted: ${listed})</span>` : "";
      const rule = full && full.count != null ? `Any way of writing the number counts: <code>${full.count}</code>, the word, or “${full.count} times”.`
        : full && full.opts ? "The options can come in any order, together or apart (e.g. <code>-sh</code>, <code>-hs</code>, <code>-s -h</code>)."
        : "";
      const dispute = !ok && given.trim() ? disputeBtn(att, "p2:" + q.id) : "";
      feedback = `<div class="answer-line">${ok ? "" : `Your answer: <code>${esc(given || "(blank)")}</code> · `}Correct answer: ${main}${also}</div>
        ${rule ? `<p class="rule">${rule}</p>` : ""}${whyBox(q.why)}${dispute}`;
    }
    return card(n, att, mode, {
      pts: ptsLabel(F[2].pts, review ? (ok ? F[2].pts : 0) : null),
      status: review ? (ok ? "ok" : "bad") : "",
      body: `<p class="qpart">${PART_LABEL[2]}</p>${scen}
        <div class="qtext fill">${n}. ${mdBlank(q.text, input)}</div>${feedback}`
    });
  }

  function p3Card(att, mode, res, startN) {
    const P = att.q.p3;
    const review = mode === "review";
    const endN = startN + P.items.length - 1;
    let got = 0;
    const rows = P.items.map((it, i) => {
      const n = startN + i;
      const given = att.a.p3[it.id] || "";
      const ok = review && res.p3[it.id];
      if (ok) got += F[3].pts;
      const correct = P.choices.find((c) => c.key === it.answer);
      const options = P.choices.map((c) => `<option value="${esc(c.key)}"${given === c.key ? " selected" : ""}>${c.letter}. ${esc(c.text)}</option>`).join("");
      // Terms read as words; entries marked code: true (commands, paths, log lines) read as code.
      const itemHtml = it.code ? `<code class="cwrap">${esc(it.text)}</code>` : `<b>${esc(it.text)}</b>`;
      return `<div class="mrow${review ? (ok ? " st-ok" : " st-bad") : ""}" id="q-${n}">
        ${mode === "exam" ? flagBtn(n, att, true) : '<span class="flag-space"></span>'}
        <div class="mnum">${n}.</div>
        <div class="mitem">${itemHtml}</div>
        <div class="mpick"><select class="match${review ? (ok ? " ok" : " bad") : ""}" data-p3="${esc(it.id)}"${review ? " disabled" : ""} aria-label="Match for question ${n}">
          <option value="">[ Choose ]</option>${options}</select>
          ${review && !ok ? `<div class="mfix">Correct: <b>${correct.letter}.</b> ${esc(correct.text)}</div>` : ""}</div></div>`;
    }).join("");
    return `<div class="qwrap wide" id="p3">
      <div class="qcard">
        <div class="qhead"><span class="qname">Questions ${startN}–${endN}</span><span class="qpts">${review ? `${got} / ${P.items.length * F[3].pts} pts` : `${F[3].pts} pts each`}</span></div>
        <div class="qbody">
          <p class="qpart">${PART_LABEL[3]}</p>
          <p>Match each item in Column A with its meaning in Column B. Column B has ${P.choices.length - P.items.length} extra meanings that match nothing.</p>
          <p class="colB-title">Column B</p>
          <ol class="colB">${P.choices.map((c) => `<li><b>${c.letter}.</b> ${esc(c.text)}</li>`).join("")}</ol>
          <div class="mhead"><span></span><span></span><span>Column A</span><span>Your match</span></div>
          ${rows}
          ${checkBtn(mode, "p3", `Check all ${P.items.length}`)}
        </div></div></div>`;
  }

  function p4Card(att, mode, res, startN) {
    const S = att.q.p4;
    const review = mode === "review";
    const live = !review;
    const endN = startN + att.a.p4.length - 1;
    const bugLines = new Set(Object.keys(S.bugs).map(Number));
    const picked = new Set(att.a.p4.map((r) => parseInt(r.line, 10)).filter((x) => !isNaN(x)));
    const lines = S.lines.map((code, i) => {
      const ln = i + 1;
      let cls = "sl";
      if (review) {
        if (bugLines.has(ln)) cls += picked.has(ln) ? " bug-found" : " bug-missed";
        else if (picked.has(ln)) cls += " not-bug";
      } else if (picked.has(ln)) cls += " picked";
      return `<div class="${cls}" data-ln="${ln}"${live ? ` title="Click to use line ${ln}"` : ""}><span class="ln">${ln}</span><span class="lc">${esc(code) || " "}</span></div>`;
    }).join("");
    const rows = att.a.p4.map((row, i) => p4Row(att, row, i, startN + i, mode, res)).join("");
    const score = review ? res.p4.rows.reduce((s, r) => s + r.pts, 0) : 0;
    const missed = review && res.p4.missed.length ? `<div class="missed"><h4>Errors you didn't list (${res.p4.missed.length})</h4>
      ${res.p4.missed.map((m) => `<div class="miss"><b>Line ${m.line}</b><pre class="fixline">${esc(m.fix.trim())}</pre><p>${md(m.why)}</p></div>`).join("")}</div>` : "";
    return `<div class="qwrap wide" id="p4">
      <div class="qcard">
        <div class="qhead"><span class="qname">Questions ${startN}–${endN}</span><span class="qpts">${review ? `${score} / ${att.a.p4.length * F[4].pts} pts` : `${F[4].pts} pts each`}</span></div>
        <div class="qbody">
          <p class="qpart">${PART_LABEL[4]}</p>
          <p>${esc(S.intro)} The listing contains <b>${att.a.p4.length} errors</b>, each on a different line. For each error, give the line number, explain what is wrong, and write the corrected code.</p>
          ${live ? '<p class="hint">Tip: click a line in the script to put its number into the next empty answer.</p>' : '<p class="hint">Green lines: errors you found. Red lines: errors you missed. Yellow lines: lines you listed that were correct.</p>'}
          <div class="p4-grid">
            <div class="p4-script"><div class="script-title">${esc(S.title)}</div><div class="script">${lines}</div></div>
            <div class="p4-answers">${rows}${missed}${checkBtn(mode, "p4", `Check my ${att.a.p4.length} answers`)}</div>
          </div>
        </div></div></div>`;
  }

  function p4Row(att, r, i, n, mode, res) {
    const review = mode === "review";
    const dis = review ? " disabled" : "";
    let marks = "", pts = "3 pts", status = "";
    if (review) {
      const g = res.p4.rows[i];
      pts = `${g.pts} / 3 pts`;
      status = g.lineOk ? (g.pts === 3 ? " st-ok" : " st-part") : " st-bad";
      const lineMsg = g.line == null ? "No line number given (0)"
        : g.lineOk ? `Line ${g.line} has an error ✓ (1 pt)`
        : g.dup ? `Line ${g.line} is already used in another answer (0)`
        : `Line ${g.line} has no error (0)`;
      marks = `<ul class="p4marks"><li class="${g.lineOk ? "ok" : "bad"}">${lineMsg}</li>`;
      if (g.lineOk) {
        const bug = G.findBug(BANK, att.q.p4.id, g.line);
        const alts = (bug && bug.alts) || [];
        const altsHtml = alts.length ? `<details class="alts"><summary>Also accepted (${alts.length} more ways)</summary>
          <pre class="fixline">${alts.map((a) => esc(a.trim())).join("\n")}</pre>
          <p class="muted">Different spacing, and writing only the corrected part of the line, count too.</p></details>` : "";
        const dispute = !g.fixOk && String(r.fix).trim() ? disputeBtn(att, "p4:" + i) : "";
        marks += `<li class="${g.fixOk ? "ok" : "bad"}">Corrected code ${g.fixOk ? "✓ (1 pt)" : "✗ (0)"}<pre class="fixline">${esc(g.model.fix.trim())}</pre>${altsHtml}${dispute}</li>`;
        if (!g.hasWhy) {
          marks += '<li class="bad">No explanation written (0)</li>';
        } else {
          marks += `<li class="${g.self === true ? "ok" : g.self === false ? "bad" : "ask"}">Explanation: does yours say the same as this?
            <div class="model-why">${md(g.model.why)}</div>
            <div class="self-btns" role="group" aria-label="Mark your explanation for question ${n}">
              <button class="btn small${g.self === true ? " chosen-ok" : ""}" data-self="${i}" data-val="1">Yes, mine says that (+1)</button>
              <button class="btn small${g.self === false ? " chosen-bad" : ""}" data-self="${i}" data-val="0">No (0)</button></div></li>`;
        }
      }
      marks += "</ul>";
    }
    return `<div class="p4row${status}" id="q-${n}" data-row="${i}">
      <div class="p4row-head">${mode === "exam" ? flagBtn(n, att, true) : ""}<b>Question ${n}</b><span class="muted">Error ${i + 1}</span><span class="qpts">${pts}</span></div>
      <div class="p4fields">
        <label class="f-line">Line no.<input type="text" inputmode="numeric" data-p4="${i}" data-field="line" value="${esc(r.line)}"${dis} autocomplete="off"></label>
        <label class="f-fix">Corrected code<input type="text" class="mono" data-p4="${i}" data-field="fix" value="${esc(r.fix)}"${dis} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
        <label class="f-why">What is wrong?<textarea data-p4="${i}" data-field="why" rows="2"${dis}>${esc(r.why)}</textarea></label>
      </div>${marks}</div>`;
  }

  // ------------------------------------------------------------ review page
  function renderReview(id) {
    const att = store.history.find((a) => a.id === id);
    if (!att) { view = "home"; return renderHome(); }
    document.title = "Results – " + EXAM_TITLE;
    const r = G.grade(BANK, att);
    const parts = partsOf(att);
    let weakest = parts[0] || 1, worst = 2;
    parts.forEach((p) => { const x = r.parts[p]; if (x && x.score / x.max < worst) { worst = x.score / x.max; weakest = p; } });
    const partRows = parts.map((p) => {
      const x = r.parts[p];
      const pct = Math.round((x.score / x.max) * 100);
      return `<tr><td>Part ${ROMAN[p]} · ${PART_NAME[p]}</td><td class="num">${x.score} / ${x.max}</td>
        <td class="barcell"><span class="bar"><span style="width:${pct}%"></span></span></td></tr>`;
    }).join("");
    app.innerHTML = `${topbar('<a href="#/">Home</a>')}
    <main class="wrap review">
      <h1 class="quiz-title">${EXAM_TITLE}: results</h1>
      <div class="score-box">
        <div class="score-big"><span class="score-num">${r.total}</span><span class="score-max"> / ${r.max}</span></div>
        <div class="score-meta">
          <p>Submitted ${canvasTime(att.submittedAt)}${att.autoSubmitted ? " (time ran out)" : ""} · took ${minutesBetween(att.startedAt, att.submittedAt)} of ${att.minutes} minutes${att.conditions ? ` · left the page ${att.leaves || 0} time${att.leaves === 1 ? "" : "s"}` : ""}</p>
          ${r.pending ? `<p class="pending">You still need to mark <b>${r.pending}</b> Part IV explanation${r.pending === 1 ? "" : "s"} yourself (up to +${r.pending} pts). <button class="link" data-goto-id="p4">Go to Part IV</button></p>` : ""}
          ${r.disputed.length ? `<p class="disputes">You think <b>${r.disputed.length}</b> answer${r.disputed.length === 1 ? " marked wrong is" : "s marked wrong are"} also right. If so, your score would be <b>${r.ifDisputesRight} / ${r.max}</b> (official: ${r.total}). <button class="link" data-act="copy-disputes">Copy them to get them checked</button></p>` : ""}
          <table class="parts">${partRows}</table>
        </div>
      </div>
      <div class="row-btns">
        <a class="btn btn-primary" href="#/">Take another mock exam</a>
        <a class="btn" href="#/practice/${weakest}">Practise Part ${ROMAN[weakest]} (your weakest)</a>
      </div>
      ${questionsHtml(att, "review", r)}
    </main>`;
  }

  // ------------------------------------------------------------ practice page
  function newPractice(part) {
    const old = store.practice;
    const avoid = old && old.att.q.p4 ? old.att.q.p4.id : undefined;
    store.practice = { part, att: G.build(BANK, { kind: "practice", parts: [part], avoidScript: avoid }), checked: {} };
    save(true);
  }

  function renderPractice(part) {
    document.title = `Practice Part ${ROMAN[part]} – ${SITE_NAME}`;
    const tabs = `<nav class="ptabs" aria-label="Choose a part">${[1, 2, 3, 4].map((p) => `<a href="#/practice/${p}" class="${p === part ? "on" : ""}">Part ${ROMAN[p]} · ${esc(PART_NAME[p])}</a>`).join("")}</nav>`;
    if (!SIZES[part]) {
      app.innerHTML = `${topbar('<a href="#/">Home</a>')}
      <main class="wrap practice">${tabs}
        <div class="pbar"><div><h1>Practice: Part ${ROMAN[part]}, ${esc(PART_NAME[part])}</h1>
        <p class="muted">There are no questions in this part yet.</p></div></div>
      </main>`;
      return;
    }
    // A saved set from before this part had questions has nothing in it: make a new one.
    if (!store.practice || store.practice.part !== part || !partsOf(store.practice.att).length) newPractice(part);
    const P = store.practice, att = P.att;
    const r = G.grade(BANK, att);

    let done = 0, right = 0, total = 0;
    if (att.q.p1) att.q.p1.forEach((q) => { total++; if (P.checked["p1:" + q.id]) { done++; if (r.p1[q.id]) right++; } });
    if (att.q.p2) att.q.p2.forEach((q) => { total++; if (P.checked["p2:" + q.id]) { done++; if (r.p2[q.id]) right++; } });
    if (att.q.p3) att.q.p3.items.forEach((it) => { total++; if (P.checked.p3) { done++; if (r.p3[it.id]) right++; } });
    const stats = att.q.p4
      ? (P.checked.p4 ? `Score: <b>${r.parts[4].score}</b> / ${r.parts[4].max}${r.pending ? ` (+${r.pending} to self-mark)` : ""}` : `Find all ${att.a.p4.length} errors, then check.`)
      : `Checked <b>${done}</b> of ${total} · <b>${right}</b> correct`;

    app.innerHTML = `${topbar('<a href="#/">Home</a>')}
    <main class="wrap practice">
      ${tabs}
      <div class="pbar">
        <div><h1>Practice: Part ${ROMAN[part]}, ${esc(PART_NAME[part])}</h1><p class="muted">${PART_TOPICS[part] ? esc(PART_TOPICS[part]) + " · " : ""}no timer</p></div>
        <div class="pstats">${stats}</div>
        <button class="btn" data-act="new-set">New set</button>
      </div>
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
  function rerenderMarked() {
    if (view === "review") keepScroll(() => renderReview(location.hash.split("/")[2]));
    else if (view === "practice") keepScroll(() => renderPractice(store.practice.part));
  }

  // Plain text of the disputed answers, to paste into a chat or an email and get them checked.
  function disputeText(att) {
    const r = G.grade(BANK, att);
    const out = [SITE_NAME + " mock exam: answers marked wrong that I think are right", ""];
    r.disputed.forEach((d) => {
      const part = d.key.slice(0, 2), id = d.key.slice(3);
      if (part === "p2") {
        const q = att.q.p2.find((x) => x.id === id);
        out.push(`Part II [${id}] ${q.text.replace(/`/g, "")}`, `  My answer:    ${att.a.p2[id]}`, `  Model answer: ${q.answers[0]}`, "");
      } else {
        const row = att.a.p4[Number(id)], n = parseInt(row.line, 10);
        out.push(`Part IV [${att.q.p4.id}] ${att.q.p4.title}, line ${n}: ${att.q.p4.lines[n - 1].trim()}`,
          `  My fix:    ${String(row.fix).trim()}`, `  Model fix: ${att.q.p4.bugs[n].fix.trim()}`, "");
      }
    });
    return out.join("\n");
  }
  function copyText(text) {
    const fallback = () => {
      const back = document.createElement("div");
      back.className = "modal-back";
      back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Disputed answers">
        <h2>Disputed answers</h2><div class="modal-body"><p>Select all and copy:</p><textarea class="copybox" readonly rows="12">${esc(text)}</textarea></div>
        <div class="modal-btns"><button class="btn btn-primary" data-m="1">Close</button></div></div>`;
      back.addEventListener("click", (e) => { if (e.target === back || e.target.closest("[data-m]")) back.remove(); });
      document.body.appendChild(back);
      const box = back.querySelector("textarea");
      box.focus(); box.select();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast("Copied. Paste it into a message to get these answers checked."), fallback);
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
  function markPicked(att) {
    const picked = new Set(att.a.p4.map((r) => parseInt(r.line, 10)));
    app.querySelectorAll(".sl").forEach((el) => el.classList.toggle("picked", picked.has(Number(el.dataset.ln))));
  }

  let lastRow = null;
  app.addEventListener("focusin", (e) => {
    const row = e.target.closest && e.target.closest(".p4row");
    if (row) lastRow = Number(row.dataset.row);
  });

  app.addEventListener("change", (e) => {
    const t = e.target, att = activeAtt();
    if (!att) return;
    if (t.dataset.p1) { att.a.p1[t.dataset.p1] = Number(t.value); touched(); }
    else if (t.dataset.p3) { att.a.p3[t.dataset.p3] = t.value; touched(); }
  });

  app.addEventListener("input", (e) => {
    const t = e.target, att = activeAtt();
    if (!att) return;
    if (t.dataset.p2) { att.a.p2[t.dataset.p2] = t.value; touched(); }
    else if (t.dataset.p4 !== undefined && t.dataset.field) {
      att.a.p4[Number(t.dataset.p4)][t.dataset.field] = t.value;
      if (t.dataset.field === "line") markPicked(att);
      touched();
    }
  });

  app.addEventListener("click", async (e) => {
    const el = e.target.closest("button, [data-ln], a");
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
      if (target) { target.scrollIntoView({ behavior: "smooth", block: "center" }); const f = target.querySelector("input:not([disabled]), select, textarea"); if (f) f.focus({ preventScroll: true }); }
      return;
    }
    if (el.dataset.gotoId) {
      const target = document.getElementById(el.dataset.gotoId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (el.dataset.ln && att && view !== "review") {
      if (view === "practice" && store.practice.checked.p4) return; // already marked
      const sel = window.getSelection && String(window.getSelection());
      if (sel) return; // the student is selecting text, not picking a line
      const rows = att.a.p4;
      let row = lastRow != null && String(rows[lastRow].line).trim() === "" ? lastRow : rows.findIndex((r) => String(r.line).trim() === "");
      if (row < 0) { toast(`All ${rows.length} answers already have a line number. Change one by typing in it.`); return; }
      rows[row].line = el.dataset.ln;
      const input = app.querySelector(`[data-p4="${row}"][data-field="line"]`);
      if (input) input.value = el.dataset.ln;
      markPicked(att);
      touched();
      const fix = app.querySelector(`[data-p4="${row}"][data-field="fix"]`);
      if (fix) { fix.focus({ preventScroll: true }); lastRow = row; }
      return;
    }
    if (el.dataset.check && view === "practice") {
      store.practice.checked[el.dataset.check] = true;
      save(true);
      keepScroll(() => renderPractice(store.practice.part));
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
    if (el.dataset.self !== undefined) {
      const i = Number(el.dataset.self), val = el.dataset.val === "1";
      if (view === "review") {
        const id = location.hash.split("/")[2];
        const h = store.history.find((a) => a.id === id);
        if (h) { h.p4self[i] = val; save(true); keepScroll(() => renderReview(id)); }
      } else if (view === "practice") {
        store.practice.att.p4self[i] = val; save(true);
        keepScroll(() => renderPractice(store.practice.part));
      }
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
      case "new-set":
        newPractice(store.practice.part);
        renderPractice(store.practice.part);
        window.scrollTo(0, 0);
        return;
      case "copy-disputes": {
        const target = markedAtt();
        if (target) copyText(disputeText(target));
        return;
      }
      case "clear-history": {
        const ok = await confirmBox("Clear all attempts?", "<p>This deletes every saved attempt in this browser. It can't be undone.</p>", "Clear", true);
        if (ok) { store.history = []; save(true); renderHome(); }
        return;
      }
    }
  });

  // Enter in a fill-in blank jumps to the next blank instead of doing nothing.
  app.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.matches("input.blank, .p4fields input")) return;
    e.preventDefault();
    const all = Array.from(app.querySelectorAll("input:not([disabled]), select:not([disabled]), textarea:not([disabled])"));
    const next = all[all.indexOf(e.target) + 1];
    if (next) next.focus();
  });

  // Keep several open tabs from overwriting each other's attempts.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    store = loadStore();
    if (view === "exam" && !store.current) route();
  });

  route();
})();
