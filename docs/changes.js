// Balance changes page: draws DATA (changes_data.js).
const A = "changes/";
// The mod icon of that release: its own (r.icon, e.g. an old icon) or the current one.
const MOD_ICON = r => A + (r.icon || "mod_" + r.mod + ".png");
const TAGS = { buff:"▲ BUFF", nerf:"▼ NERF", adjust:"⇄ ADJUST", new:"✨ NEW", rework:"◆ ICONS" };
const FILTER = { buff:"▲ Buff", nerf:"▼ Nerf", adjust:"⇄ Adjust", new:"✨ New", rework:"◆ Icons" };
const DEBUFF_RED = "rgb(255,0,55)";            // Frailty red (1, 0, 0.216)
const mods = ["All", ...new Set(DATA.map(r => r.mod))];
let mod = "All", tag = "all";
// Escapes text; the Company Credits symbol ▮ is drawn as the game's narrow bar (fonts draw it as a wide square).
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))
  .replace(/▮/g, '<span class="cr" aria-label="credits"></span>');

function chips(el, items, cur, set) {
  el.innerHTML = "";
  for (const [val, label] of items) {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = label; b.setAttribute("aria-pressed", val === cur);
    b.onclick = () => { set(val); render(); };
    el.appendChild(b);
  }
}

const table = st => st && st.length ? `<table class="stats">${st.map(([k, o, n]) => `<tr><td class="k">${esc(k)}</td>` +
  (o ? `<td class="old">${esc(o)}</td><td class="arrow">→</td>` : `<td></td><td></td>`) + `<td class="new">${esc(n)}</td></tr>`).join("")}</table>` : "";
// Sentence labels in bold colour: New / Now / Renamed / Reworked / Removed in the tag's colour, Before in grey.
const noteList = ns => ns && ns.length ? `<ul class="notes">${ns.map(n => `<li>${esc(n)
  .replace(/^(New|Now|Removed|Renamed|Reworked):/, "<b>$1:</b>").replace(/^Before:/, '<b class="before">Before:</b>')}</li>`).join("")}</ul>` : "";
// "New: ..." sentences go above the numbers, the rest below.
const body = (stats, notes) => {
  const ns = notes || [], top = ns.filter(n => n.startsWith("New:")), rest = ns.filter(n => !n.startsWith("New:"));
  return noteList(top) + table(stats) + noteList(rest);
};

// A buff/debuff picture in the HUD frame: effect colour, alpha 0.5 buff / 0.22 debuff, picture 3/4 of the frame.
function slot(icon, col, extra) {
  const de = col === "debuff";
  return `<div class="slot${de ? " debuff" : ""}${extra ? " " + extra : ""}" style="--c:${de ? DEBUFF_RED : col};--a:${de ? 0.22 : 0.5};--img:url('${A + icon}')">` +
    `<div class="frame"></div><div class="icon"></div></div>`;
}
const nameColour = col => col === "debuff" ? "var(--danger)" : col;

function fxGroup(g) {
  const [name, icon, col] = g.e;
  return `<div class="fxgroup" style="--c2:${nameColour(col)}"><div class="fxhead">${slot(icon, col)}` +
    `<span class="name">${esc(name)}</span>${g.n ? '<span class="newfx">✨ NEW</span>' : ""}</div>` +
    `<div class="fxbody">${body(g.stats, g.notes)}</div></div>`;
}

// Pair: [name, oldIcon, newIcon, newColour, oldColour (only when the frame colour changed)].
const pairs = ps => ps && ps.length ? `<div class="pairs">${ps.map(([name, o, n, col, oldCol]) =>
  `<div class="pair" style="--c2:${nameColour(col)}"><div class="row">${slot(o, oldCol || col, "old")}<span class="arrow">→</span>${slot(n, col)}</div>` +
  `<span class="name">${esc(name)}</span></div>`).join("")}</div>` : "";

function line(r, c) {
  const pic = c.pic ? `<img class="pic" src="${A + c.pic}" alt="">` : `<img class="pic fallback" src="${MOD_ICON(r)}" alt="">`;
  const fx = (c.fx || []).slice().sort((a, b) => (b.n ? 1 : 0) - (a.n ? 1 : 0));   // new buffs first
  return `<li class="${c.tag}">${pic}<div><div class="head"><span class="item">${esc(c.item)}</span><span class="tag ${c.tag}">${TAGS[c.tag]}</span></div>` +
    body(c.stats, c.notes) + pairs(c.pairs) + fx.map(fxGroup).join("") +
    (c.why ? `<p class="why">${esc(c.why)}</p>` : "") + `</div></li>`;
}

function render() {
  chips(modChips, mods.map(m => [m, m]), mod, v => mod = v);
  chips(tagChips, [["all","All"], ...Object.entries(FILTER)], tag, v => tag = v);
  const out = [];
  for (const r of DATA) {
    if (mod !== "All" && r.mod !== mod) continue;
    const lines = r.changes.filter(c => tag === "all" || c.tag === tag);
    if (!lines.length) continue;
    out.push(`<section class="release"><header><img class="modicon" src="${MOD_ICON(r)}" alt="">` +
      `<div><h2>${esc(r.name || r.mod)}<span class="ver">v${esc(r.version)}</span>${r.first ? '<span class="first">First release</span>' : ""}</h2>` +
      `${r.date ? `<span class="date">${esc(r.date)}</span>` : ""}</div></header>` +
      `<ul class="lines">${lines.map(c => line(r, c)).join("")}</ul></section>`);
  }
  list.innerHTML = out.join("") || '<p class="empty">No changes match.</p>';
}
render();

// Frame dash animation: same 4 frames and timing as the HUD (FrameAnim.cs), one shared clock for every icon.
const ENDS = [0.1333, 0.2667, 0.3667, 0.4833];
const frames = [1,2,3,4].map(i => `url(${A}BuffFrame_${i}.png)`);
frames.forEach(f => { const i = new Image(); i.src = f.slice(4, -1); });
let last = -1;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  (function tick(ms) {
    const t = (ms / 1000) % ENDS[3];
    const k = ENDS.findIndex(e => t < e);
    if (k !== last) { last = k; document.documentElement.style.setProperty("--frame", frames[k]); }
    requestAnimationFrame(tick);
  })(0);
}
