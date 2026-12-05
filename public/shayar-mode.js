// Shayar mode: Ghalib Zinda Hai as a listening experience on the phone, like the Alexa skill.
// Ghalib recites each sher, then its meaning, ghazal after ghazal through the seven chapters of his life.
// It keeps playing with the screen off; the lock screen and headphone buttons do play/pause, next and back.
// Self-contained: everything lives in this file. To switch it off, set SHAYAR_MODE = false in app.js
// (or revert the pull request that added it); nothing else on the site depends on it.

const CAT = "/shayar/catalog.json";
const ART = (ep) => `/shayar/art4/ep${ep}.jpg`;
const KEY = "gzh.shayar.pos";
const FREE_TRACKS = 4; // without Premium: the opening and the first sher with its meaning, then the Premium prompt

let cat = null, list = [], at = 0, audio = null, root = null, ctx = null, heard = 0;

const el = (h) => { const d = document.createElement("div"); d.innerHTML = h.trim(); return d.firstChild; };
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hi = () => !!(ctx && ctx.hi);
const say = (h, e) => (hi() ? h : e);

async function load() {
  if (cat) return;
  cat = await (await fetch(CAT, { cache: "no-cache" })).json();
  const base = cat.base.replace(/^https?:\/\/[^/]+/, "");
  const byG = new Map(cat.ghazals.map((g) => [g.id, g]));
  const shers = new Map(); for (const s of cat.shers) { if (!shers.has(s.ghazalId)) shers.set(s.ghazalId, []); shers.get(s.ghazalId).push(s); }
  for (const ch of cat.chapters) {
    if (ch.open) list.push({ url: base + ch.open, kind: "chapter", ch, g: byG.get(ch.ghazals[0]) });
    for (const gid of ch.ghazals) {
      const g = byG.get(gid); if (!g) continue;
      if (g.intro) list.push({ url: base + g.intro, kind: "intro", ch, g });
      for (const s of (shers.get(gid) || []).sort((a, b) => a.n - b.n)) {
        list.push({ url: base + s.r, kind: "sher", ch, g, s });
        if (s.m) list.push({ url: base + s.m, kind: "meaning", ch, g, s });
      }
    }
  }
  if (cat.finale) list.push({ url: base + cat.finale, kind: "finale", ch: cat.chapters[cat.chapters.length - 1], g: byG.get(cat.chapters.at(-1).ghazals.at(-1)) });
}

const CSS = `
.shm{position:fixed;inset:0;z-index:9999;background:#140f0b;color:#fdf6e8;display:flex;flex-direction:column;font-family:inherit}
.shm .bg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.18}
.shm .top{position:relative;display:flex;justify-content:space-between;align-items:center;padding:14px 16px}
.shm .x,.shm .chb{background:#ffffff22;border:0;color:#fdf6e8;border-radius:10px;padding:10px 14px;font-size:16px;font-weight:700}
.shm .mid{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 18px;text-align:center;gap:14px;overflow:hidden}
.shm img.p{width:min(52vw,34vh);aspect-ratio:1;object-fit:cover;border-radius:16px}
.shm .tag{color:#f4ad3d;font-weight:700;font-size:15px;letter-spacing:.04em}
.shm .l{font-weight:700;line-height:1.35;font-size:clamp(18px,5.4vw,30px)}
.shm .where{color:#a89a86;font-size:13px}
.shm .bar{position:relative;display:flex;justify-content:center;align-items:center;gap:14px;padding:14px 10px calc(18px + env(safe-area-inset-bottom))}
.shm .b{width:58px;height:58px;border-radius:50%;border:0;background:#ffffff26;color:#fdf6e8;font-size:20px;font-weight:700}
.shm .b.big{width:80px;height:80px;background:#f4ad3d;color:#140f0b;font-size:30px}
.shm .sheet{position:absolute;inset:0;background:#140f0bf2;overflow:auto;padding:16px;display:none;z-index:2}
.shm .sheet.on{display:block}
.shm .sheet h3{margin:6px 0 12px}
.shm .ch{display:block;width:100%;text-align:left;background:#ffffff14;border:0;color:#fdf6e8;border-radius:12px;padding:14px;margin:0 0 10px;font-size:16px}
.shm .ch small{display:block;color:#a89a86;margin-top:4px}
.shm .gate{position:absolute;inset:0;background:#140f0bf2;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;z-index:3}
.shm .gate.on{display:flex}
.shm .gate a{background:#f4ad3d;color:#140f0b;border-radius:12px;padding:14px 22px;font-weight:700;text-decoration:none}
`;

function render() {
  const t = list[at]; if (!t || !root) return;
  const g = t.g || {}, ch = t.ch || {};
  let tag = "", l1 = "", l2 = "";
  if (t.kind === "sher" || t.kind === "meaning") { const [a, b] = String(t.s.text || "").split("\n"); l1 = a || ""; l2 = b || ""; tag = t.kind === "sher" ? say(`शेर ${t.s.n}`, `Sher ${t.s.n}`) : say("मतलब", "Meaning"); }
  else if (t.kind === "intro") { tag = say("शुरुआत", "Opening"); l1 = g.nameHi || g.title || ""; l2 = hi() ? "" : g.title || ""; }
  else if (t.kind === "chapter") { tag = say(`अध्याय ${ch.n}`, `Chapter ${ch.n}`); l1 = hi() ? ch.hi : ch.en; l2 = ch.yrs || ""; }
  else { tag = say("आख़िर में", "Finale"); l1 = say("ग़ालिब ज़िंदा है", "Ghalib Zinda Hai"); l2 = say("विजेंदर दलाल की पेशकश", "By Vijender Dalal"); }
  root.querySelector(".bg").style.backgroundImage = `url("${g.pic || ch.img || ""}")`;
  root.querySelector("img.p").src = g.ep ? ART(g.ep) : "/shayar/art4/main.jpg";
  root.querySelector(".tag").textContent = tag;
  root.querySelector(".l1").textContent = l1; root.querySelector(".l2").textContent = l2;
  root.querySelector(".where").textContent = `${say("एपिसोड", "Episode")} ${g.ep || ""} · ${say("अध्याय", "Chapter")} ${ch.n || ""}: ${hi() ? ch.hi || "" : ch.en || ""}`;
  root.querySelector(".pp").textContent = audio && !audio.paused ? "⏸" : "▶";
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: [tag, l1].filter(Boolean).join(" · "), artist: "Ghalib Zinda Hai · By Vijender Dalal",
      album: `${say("एपिसोड", "Episode")} ${g.ep || ""}`, artwork: [{ src: g.ep ? ART(g.ep) : "/shayar/art4/main.jpg", sizes: "512x512", type: "image/jpeg" }] });
  }
}

function go(i, autoplay = true) {
  if (!list.length) return;
  at = (i + list.length) % list.length;
  try { localStorage.setItem(KEY, String(at)); } catch (e) {}
  heard++; // every clip started counts toward the free taste, whether it played through or was skipped to
  const prem = typeof ctx.premium === "function" ? ctx.premium() : ctx.premium;
  if (!prem && heard > FREE_TRACKS) { audio.pause(); root.querySelector(".gate").classList.add("on"); render(); return; }
  audio.src = list[at].url;
  if (autoplay) audio.play().catch(() => {});
  render();
}
const nextGhazal = (dir) => { const cur = list[at].g?.id; let i = at; do { i = (i + dir + list.length) % list.length; } while (list[i].g?.id === cur && i !== at);
  if (dir < 0) { const gid = list[i].g?.id; while (i > 0 && list[i - 1].g?.id === gid && list[i - 1].kind !== "chapter") i--; } go(i); };

function chapters() {
  const sh = root.querySelector(".sheet");
  sh.innerHTML = `<button class="x" data-close>◀ ${say("वापस", "Back")}</button><h3>${say("सात अध्याय", "Seven chapters")}</h3>` + cat.chapters.map((c) =>
    `<button class="ch" data-ch="${c.n}">${say("अध्याय", "Chapter")} ${c.n}: ${esc(hi() ? c.hi : c.en)}<small>${esc(c.yrs)} · ${c.ghazals.length} ${say("ग़ज़लें", "ghazals")}</small></button>`).join("");
  sh.classList.add("on");
}

export async function openShayarMode(context) {
  ctx = context || {}; heard = 0;
  if (!document.getElementById("shm-css")) { const s = document.createElement("style"); s.id = "shm-css"; s.textContent = CSS; document.head.appendChild(s); }
  root = el(`<div class="shm" role="dialog" aria-label="Shayar mode"><div class="bg"></div>
    <div class="top"><button class="x" data-close>✕ ${say("बंद", "Close")}</button><button class="chb" data-chapters>☰ ${say("अध्याय", "Chapters")}</button></div>
    <div class="mid"><img class="p" alt=""><div class="tag"></div><div class="l l1"></div><div class="l l2"></div><div class="where"></div></div>
    <div class="bar"><button class="b" data-pg aria-label="Previous ghazal">◀◀</button><button class="b" data-prev aria-label="Previous">◀</button>
      <button class="b big pp" data-pp aria-label="Play or pause">▶</button><button class="b" data-next aria-label="Next">▶</button><button class="b" data-ng aria-label="Next ghazal">▶▶</button></div>
    <div class="sheet"></div>
    <div class="gate"><div class="l">${say("पूरा ग़ालिब सुनने के लिए Premium लीजिए", "Get Premium to listen to all of Ghalib")}</div><a href="#plans" data-plans>${say("Premium देखें", "See Premium")}</a><button class="x" data-close>${say("बंद", "Close")}</button></div></div>`);
  document.body.appendChild(root);
  root.querySelector(".where").textContent = say("लोड हो रहा है…", "Loading…");
  try { await load(); } catch (e) { root.querySelector(".where").textContent = say("अभी लोड नहीं हो पाया। फिर कोशिश कीजिए।", "Couldn't load right now. Please try again."); return; }
  audio = audio || new Audio(); audio.preload = "auto";
  audio.onended = () => go(at + 1);
  audio.onplay = audio.onpause = () => render();
  audio.onerror = () => setTimeout(() => go(at + 1), 800);
  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", () => audio.play()); ms.setActionHandler("pause", () => audio.pause());
    ms.setActionHandler("nexttrack", () => go(at + 1)); ms.setActionHandler("previoustrack", () => go(at - 1));
  }
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button,a"); if (!b) return;
    if (b.hasAttribute("data-close")) return close();
    if (b.hasAttribute("data-plans")) return close();
    if (b.hasAttribute("data-pp")) { if (audio.paused) { if (!audio.src) go(at); else audio.play(); } else audio.pause(); return; }
    if (b.hasAttribute("data-next")) return go(at + 1);
    if (b.hasAttribute("data-prev")) return go(at - 1);
    if (b.hasAttribute("data-ng")) return nextGhazal(1);
    if (b.hasAttribute("data-pg")) return nextGhazal(-1);
    if (b.hasAttribute("data-chapters")) return chapters();
    if (b.dataset.ch) { root.querySelector(".sheet").classList.remove("on"); const n = +b.dataset.ch; return go(list.findIndex((t) => t.ch.n === n)); }
  });
  let saved = 0; try { saved = Number(localStorage.getItem(KEY)) || 0; } catch (e) {}
  go(Math.min(saved, list.length - 1), true);
}

function close() {
  if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); }
  if ("mediaSession" in navigator) { for (const a of ["play", "pause", "nexttrack", "previoustrack"]) navigator.mediaSession.setActionHandler(a, null); navigator.mediaSession.metadata = null; }
  root?.remove(); root = null;
}

