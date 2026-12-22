// Draws the visual lessons (bank/visual-*.js) as HTML. Pure string building, no page code,
// so tools/check-bank.js can render every lesson in Node and catch mistakes.
//
// A lesson: { id, ch, title, tricky?, blocks: [ ... ], key: ["takeaway", ...] }
// Block types (t):
//   anatomy  { parts: [[text, label, color, note?]], caption? }      a string cut into labelled pieces
//   flow     { steps: [[title, sub?, color?]], arrows?: [label], label?, broken?: index }  boxes joined by arrows
//   stack    { layers: [[title, sub?, color?, side?]], caption? }    layers, top to bottom
//   compare  { cols: [...], rows: [[...]], hi?: colIndex }           table; "yes"/"no" become ✓/✗
//   bar      { segs: [{ x, l?, w?, c?, kids? }], ends?: [left, right], caption? }  a strip of segments
//   hub      { center: [title, sub?], spokes: [{ to: [title, sub?, color?], go, back? }] }  a state map
//   tree     { items: [[depth, name, note?, color?]] }               a directory tree
//   cards    { items: [[key, title, sub?, color?]], cols? }          small labelled tiles
//   timeline { items: [[when, text, color?]] }
//   ranges   { total, rows: [[label, from, to, color?]], caption? }  which lines a command shows
//   code     { title?, term?, lines: [text | [text, note?, color?]] } a file or terminal, annotated
//   split    { cols: [{ h, c?, blocks: [...] }] }                     side-by-side panels
//   tip      { text }   p { text }
// Colors: 1 blue, 2 green, 3 orange, 4 purple, 5 teal, 6 red, 7 grey. Text supports `code`.
(function (root) {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  };
  var md = function (s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  };
  var col = function (c) { return " vc" + (c >= 1 && c <= 7 ? c : 7); };
  var arr = function (x) { return Array.isArray(x) ? x : x == null ? [] : [x]; };
  var cell = function (v) {
    var s = String(v == null ? "" : v);
    if (/^(yes|✓)$/i.test(s)) return '<span class="v-yes" aria-label="yes">✓</span>';
    if (/^(no|✗)$/i.test(s)) return '<span class="v-no" aria-label="no">✗</span>';
    return md(s);
  };

  var B = {};

  B.anatomy = function (b) {
    var parts = b.parts.map(function (p) {
      return '<span class="v-seg' + col(p[2]) + '"><span class="v-seg-x">' + esc(p[0]) + "</span>" +
        '<span class="v-seg-l">' + md(p[1] || "") + "</span>" +
        (p[3] ? '<span class="v-seg-n">' + md(p[3]) + "</span>" : "") + "</span>";
    }).join("");
    return '<div class="v-anatomy">' + parts + "</div>" + caption(b.caption);
  };

  B.flow = function (b) {
    var arrows = b.arrows || [];
    var out = b.steps.map(function (s, i) {
      s = arr(s);
      var broken = b.broken === i ? " v-broken" : "";
      var box = '<div class="v-step' + col(s[2]) + broken + '"><b>' + md(s[0]) + "</b>" + (s[1] ? "<span>" + md(s[1]) + "</span>" : "") + "</div>";
      var a = i < b.steps.length - 1 ? '<div class="v-arrow' + (b.broken === i + 1 || b.broken === i ? " v-broken" : "") + '"><span>' + md(arrows[i] || "") + "</span></div>" : "";
      return box + a;
    }).join("");
    return (b.label ? '<div class="v-flow-label">' + md(b.label) + "</div>" : "") + '<div class="v-flow">' + out + "</div>";
  };

  B.stack = function (b) {
    var out = b.layers.map(function (l) {
      return '<div class="v-layer' + col(l[2]) + '"><div><b>' + md(l[0]) + "</b>" + (l[1] ? "<span>" + md(l[1]) + "</span>" : "") + "</div>" +
        (l[3] ? '<div class="v-side">' + md(l[3]) + "</div>" : "") + "</div>";
    }).join("");
    return '<div class="v-stack">' + out + "</div>" + caption(b.caption);
  };

  B.compare = function (b) {
    var hi = b.hi;
    var th = b.cols.map(function (c, i) { return "<th" + (i === hi ? ' class="v-hi"' : "") + ">" + md(c) + "</th>"; }).join("");
    var tr = b.rows.map(function (r) {
      return "<tr>" + r.map(function (c, i) { return (i ? "<td" : "<th") + (i === hi ? ' class="v-hi"' : "") + ">" + cell(c) + (i ? "</td>" : "</th>"); }).join("") + "</tr>";
    }).join("");
    return '<div class="v-scroll"><table class="v-compare"><thead><tr>' + th + "</tr></thead><tbody>" + tr + "</tbody></table></div>" + caption(b.caption);
  };

  function segs(list) {
    return list.map(function (s) {
      var inner = s.kids ? '<div class="v-bar v-bar-in">' + segs(s.kids) + "</div>" : "";
      return '<div class="v-bseg' + col(s.c) + (s.kids ? " v-has-kids" : "") + '" style="flex:' + (s.w || 1) + '">' +
        '<b>' + md(s.x) + "</b>" + (s.l ? "<span>" + md(s.l) + "</span>" : "") + inner + "</div>";
    }).join("");
  }
  B.bar = function (b) {
    var ends = b.ends ? '<div class="v-ends"><span>' + md(b.ends[0]) + "</span><span>" + md(b.ends[1]) + "</span></div>" : "";
    return '<div class="v-bar">' + segs(b.segs) + "</div>" + ends + caption(b.caption);
  };

  // Up to 4 spokes around the centre: top, right, bottom, left.
  B.hub = function (b) {
    var pos = ["top", "right", "bottom", "left"];
    var spokes = b.spokes.map(function (s, i) {
      var to = arr(s.to);
      return '<div class="v-spoke v-' + pos[i] + '">' +
        '<div class="v-node' + col(to[2]) + '"><b>' + md(to[0]) + "</b>" + (to[1] ? "<span>" + md(to[1]) + "</span>" : "") + "</div>" +
        '<div class="v-link"><span class="v-go">' + md(s.go || "") + "</span>" + (s.back ? '<span class="v-back">' + md(s.back) + "</span>" : "") + "</div></div>";
    }).join("");
    var c = arr(b.center);
    return '<div class="v-hub">' + spokes + '<div class="v-center' + col(c[2] || 1) + '"><b>' + md(c[0]) + "</b>" + (c[1] ? "<span>" + md(c[1]) + "</span>" : "") + "</div></div>" +
      '<p class="v-hub-key">Arrows: <span class="v-go">away from the centre</span> · <span class="v-back">back to the centre</span></p>';
  };

  // Tree lines are drawn from the depths: ├─ for a middle child, └─ for the last one.
  B.tree = function (b) {
    var it = b.items;
    var lines = it.map(function (row, i) {
      var d = row[0], prefix = "";
      for (var lvl = 1; lvl <= d; lvl++) {
        var more = false;
        for (var j = i + 1; j < it.length && it[j][0] >= lvl; j++) { if (it[j][0] === lvl) { more = true; break; } }
        if (lvl < d) {
          var cont = false;
          for (var k = i + 1; k < it.length && it[k][0] >= lvl; k++) { if (it[k][0] === lvl) { cont = true; break; } }
          prefix += cont ? "│  " : "   ";
        } else prefix += more ? "├─ " : "└─ ";
      }
      return '<div class="v-tline"><span class="v-tname' + (row[3] ? col(row[3]) : "") + '"><span class="v-tpre">' + prefix + "</span>" + esc(row[1]) + "</span>" +
        '<span class="v-tnote">' + md(row[2] || "") + "</span></div>";
    }).join("");
    return '<div class="v-tree">' + lines + "</div>";
  };

  B.cards = function (b) {
    var out = b.items.map(function (c) {
      return '<div class="v-card' + col(c[3]) + '"><span class="v-card-k">' + md(c[0]) + "</span><b>" + md(c[1]) + "</b>" + (c[2] ? "<span>" + md(c[2]) + "</span>" : "") + "</div>";
    }).join("");
    return '<div class="v-cards" style="--cols:' + (b.cols || 3) + '">' + out + "</div>";
  };

  B.timeline = function (b) {
    return '<ol class="v-time">' + b.items.map(function (x) {
      return '<li class="' + col(x[2]).trim() + '"><span class="v-when">' + esc(x[0]) + "</span><span>" + md(x[1]) + "</span></li>";
    }).join("") + "</ol>";
  };

  B.ranges = function (b) {
    var n = b.total;
    var rows = b.rows.map(function (r) {
      var cells = "";
      for (var i = 1; i <= n; i++) cells += '<i class="' + (i >= r[1] && i <= r[2] ? "on" : "") + '"></i>';
      return '<div class="v-range' + col(r[3] || 1) + '"><code>' + esc(r[0]) + '</code><div class="v-cells" style="--n:' + n + '">' + cells + "</div>" +
        '<span class="v-rnote">lines ' + r[1] + "–" + r[2] + "</span></div>";
    }).join("");
    var ruler = '<div class="v-range v-ruler"><span></span><div class="v-cells" style="--n:' + n + '">' +
      Array.apply(null, Array(n)).map(function (_, i) { return "<i>" + (i === 0 || (i + 1) % 5 === 0 ? i + 1 : "") + "</i>"; }).join("") + "</div><span></span></div>";
    return '<div class="v-ranges">' + ruler + rows + "</div>" + caption(b.caption);
  };

  B.code = function (b) {
    var lines = b.lines.map(function (l) {
      l = arr(l);
      return '<div class="v-cl' + (l[2] ? col(l[2]) : "") + '"><span class="v-ct">' + esc(l[0]) + "</span>" + '<span class="v-cn">' + md(l[1] || "") + "</span></div>";
    }).join("");
    return '<div class="v-code' + (b.term ? " v-term" : "") + '">' + (b.title ? '<div class="v-code-t">' + esc(b.title) + "</div>" : "") + lines + "</div>";
  };

  B.split = function (b) {
    return '<div class="v-split">' + b.cols.map(function (c) {
      return '<div class="v-pane' + col(c.c) + '">' + (c.h ? "<h4>" + md(c.h) + "</h4>" : "") + blocks(c.blocks || []) + "</div>";
    }).join("") + "</div>";
  };

  B.tip = function (b) { return '<div class="v-tip">' + md(b.text) + "</div>"; };
  B.p = function (b) { return '<p class="v-p">' + md(b.text) + "</p>"; };

  function caption(c) { return c ? '<p class="v-cap">' + md(c) + "</p>" : ""; }

  function blocks(list) {
    return list.map(function (b) {
      var f = B[b.t];
      if (!f) throw new Error("unknown visual block type: " + b.t);
      return '<div class="v-block">' + f(b) + "</div>";
    }).join("");
  }

  // The body of one lesson: its blocks, then the key points.
  function render(lesson) {
    var key = (lesson.key || []).length ? '<div class="v-key"><b>Remember</b><ul>' + lesson.key.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul></div>" : "";
    return '<div class="visual-body">' + blocks(lesson.blocks || []) + key + "</div>";
  }

  var api = { render: render, types: Object.keys(B), md: md, esc: esc };
  root.Visual = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
