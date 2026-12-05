// Shayar mode: Ghalib Zinda Hai as a listening experience on the phone, like the Alexa skill.
// Ghalib recites each sher, then its meaning, ghazal after ghazal through the seven chapters of his life.
// Radio-style: it keeps playing with the screen off and in other apps, the lock screen and headphones do
// play/pause, next and back, and after a phone call (or another app's sound) it carries on by itself.
// Self-contained: everything lives in this file, and every class name starts with "shm-" so the site's own
// styles never touch it. To switch it off, set SHAYAR_MODE = false in app.js (or revert its pull request).

const CAT = "/shayar/catalog.json";
const ART = (ep) => `/shayar/art4/ep${ep}.jpg`;
const KEY = "gzh.shayar.pos";
const FREE_TRACKS = 4; // without Premium: the opening and the first sher with its meaning, then the Premium prompt

let cat = null, list = [], at = 0, audio = null, root = null, ctx = null, heard = 0;
let userPaused = false, sysPaused = false, arT = 0, devChangedAt = 0, pausedAt = 0;

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hi = () => !!(ctx && ctx.hi);
const say = (h, e) => (hi() ? h : e);
const IC = {
  play: '<svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" width="34" height="34"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 6l9 6-9 6zM16 6h2v12h-2z" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M18 6l-9 6 9 6zM6 6h2v12H6z" fill="currentColor"/></svg>',
  nextG: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 6l8 6-8 6zM12 6l8 6-8 6z" fill="currentColor"/></svg>',
  prevG: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M21 6l-8 6 8 6zM12 6l-8 6 8 6z" fill="currentColor"/></svg>',
};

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
  const last = cat.chapters[cat.chapters.length - 1];
  if (cat.finale) list.push({ url: base + cat.finale, kind: "finale", ch: last, g: byG.get(last.ghazals[last.ghazals.length - 1]) });
}

const CSS = `
#shm{position:fixed;inset:0;z-index:2147483000;background:#140f0b;color:#fdf6e8;display:flex;flex-direction:column;font-family:inherit;-webkit-user-select:none;user-select:none}
#shm *{box-sizing:border-box}
#shm .shm-bg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.16;pointer-events:none}
#shm .shm-head{position:relative;display:flex;justify-content:space-between;align-items:center;padding:calc(10px + env(safe-area-inset-top)) 14px 6px}
#shm .shm-btn{background:#ffffff22;border:0;color:#fdf6e8;border-radius:12px;padding:11px 15px;font-size:16px;font-weight:700;font-family:inherit}
#shm .shm-mid{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 18px;text-align:center;gap:12px;overflow:hidden}
#shm .shm-art{width:min(50vw,30vh);aspect-ratio:1;object-fit:cover;border-radius:16px;box-shadow:0 8px 30px #0008}
#shm .shm-tag{color:#f4ad3d;font-weight:700;font-size:16px;letter-spacing:.04em;font-family:inherit}
#shm .shm-line{font-weight:700;line-height:1.35;font-size:clamp(19px,5.6vw,32px)}
#shm .shm-where{color:#b8aa95;font-size:13px}
#shm .shm-ctl{position:relative;display:flex;justify-content:space-evenly;align-items:center;padding:12px 8px calc(22px + env(safe-area-inset-bottom));background:linear-gradient(#140f0b00,#140f0b 30%)}
#shm .shm-c{width:56px;height:56px;border-radius:50%;border:0;background:#ffffff24;color:#fdf6e8;display:flex;align-items:center;justify-content:center;padding:0}
#shm .shm-c.shm-pp{width:78px;height:78px;background:#f4ad3d;color:#140f0b}
#shm .shm-sheet{position:absolute;inset:0;background:#140f0bf5;overflow:auto;padding:calc(12px + env(safe-area-inset-top)) 16px 24px;display:none;z-index:2}
#shm .shm-sheet.on{display:block}
#shm .shm-sheet h3{margin:14px 0 12px;font-size:20px}
#shm .shm-chap{display:block;width:100%;text-align:left;background:#ffffff14;border:0;color:#fdf6e8;border-radius:12px;padding:14px;margin:0 0 10px;font-size:16px;font-family:inherit}
#shm .shm-chap small{display:block;color:#b8aa95;margin-top:4px}
#shm .shm-gate{position:absolute;inset:0;background:#140f0bf5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;z-index:3}
#shm .shm-gate.on{display:flex}
#shm .shm-gate a{background:#f4ad3d;color:#140f0b;border-radius:12px;padding:14px 22px;font-weight:700;text-decoration:none}
`;

function render() {
  const t = list[at]; if (!t || !root) return;
  const g = t.g || {}, ch = t.ch || {};
  let tag = "", l1 = "", l2 = "";
  if (t.kind === "sher" || t.kind === "meaning") { const [a, b] = String(t.s.text || "").split("\n"); l1 = a || ""; l2 = b || ""; tag = t.kind === "sher" ? say(`शेर ${t.s.n}`, `Sher ${t.s.n}`) : say("मतलब", "Meaning"); }
  else if (t.kind === "intro") { tag = say("शुरुआत", "Opening"); l1 = g.nameHi || g.title || ""; l2 = hi() ? "" : g.title || ""; }
  else if (t.kind === "chapter") { tag = say(`अध्याय ${ch.n}`, `Chapter ${ch.n}`); l1 = hi() ? ch.hi : ch.en; l2 = ch.yrs || ""; }
  else { tag = say("आख़िर में", "Finale"); l1 = say("ग़ालिब ज़िंदा है", "Ghalib Zinda Hai"); l2 = say("विजेंदर दलाल की पेशकश", "By Vijender Dalal"); }
  const q = (s) => root.querySelector(s);
  q(".shm-bg").style.backgroundImage = g.pic || ch.img ? `url("${g.pic || ch.img}")` : "";
  q(".shm-art").src = g.ep ? ART(g.ep) : "/shayar/art4/main.jpg";
  q(".shm-tag").textContent = tag;
  q(".shm-l1").textContent = l1; q(".shm-l2").textContent = l2;
  q(".shm-where").textContent = `${say("एपिसोड", "Episode")} ${g.ep || ""} · ${say("अध्याय", "Chapter")} ${ch.n || ""}: ${hi() ? ch.hi || "" : ch.en || ""}`;
  const playing = audio && !audio.paused;
  q(".shm-pp").innerHTML = playing ? IC.pause : IC.play;
  q(".shm-pp").setAttribute("aria-label", playing ? "Pause" : "Play");
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: [tag, l1].filter(Boolean).join(" · "), artist: "Ghalib Zinda Hai · By Vijender Dalal",
        album: `${say("एपिसोड", "Episode")} ${g.ep || ""} · ${hi() ? ch.hi || "" : ch.en || ""}`, artwork: [{ src: g.ep ? ART(g.ep) : "/shayar/art4/main.jpg", sizes: "512x512", type: "image/jpeg" }] });
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    } catch (e) {}
  }
}

function posState() {
  try { if (navigator.mediaSession?.setPositionState && audio.duration && isFinite(audio.duration)) navigator.mediaSession.setPositionState({ duration: audio.duration, position: Math.min(audio.currentTime, audio.duration), playbackRate: 1 }); } catch (e) {}
}

function premium() { return typeof ctx.premium === "function" ? !!ctx.premium() : !!ctx.premium; }

function go(i, autoplay = true) {
  if (!list.length || !root) return;
  at = (i + list.length) % list.length;
  try { localStorage.setItem(KEY, String(at)); } catch (e) {}
  heard++; // every clip started counts toward the free taste, whether it played through or was skipped to
  if (!premium() && heard > FREE_TRACKS) { userPaused = true; audio.pause(); root.querySelector(".shm-gate").classList.add("on"); render(); return; }
  audio.src = list[at].url;
  if (autoplay) { userPaused = false; play(); }
  render();
}
function play() { const p = audio.play(); if (p && p.catch) p.catch(() => render()); }
function pause() { userPaused = true; audio.pause(); }
function nextGhazal(dir) {
  const cur = list[at].g?.id; let i = at;
  do { i = (i + dir + list.length) % list.length; } while (list[i].g?.id === cur && list[i].kind !== "chapter" && i !== at);
  if (dir < 0) { const gid = list[i].g?.id; while (i > 0 && list[i - 1].g?.id === gid && list[i - 1].kind !== "chapter") i--; }
  go(i);
}

// A phone call (or another app's sound) paused us without the listener asking: keep trying to carry on, quietly, a
// couple of seconds back so no words are lost. The phone refuses while the call is on and allows it once it ends.
// Stops after 30 minutes, or if the listener pressed pause or pulled out the headphones.
function autoResume() {
  clearTimeout(arT); const since = Date.now(); let n = 0;
  const tryIt = () => {
    if (!root || !sysPaused || !audio.paused || userPaused) return;
    if (devChangedAt && Math.abs(devChangedAt - (pausedAt || since)) < 3000) { sysPaused = false; return; }
    if (Date.now() - since > 30 * 60 * 1000) return;
    const back = Math.max(0, (audio.currentTime || 0) - 2);
    const p = audio.play();
    if (p && p.then) p.then(() => { sysPaused = false; try { if (back) audio.currentTime = back; } catch (e) {} }).catch(() => { arT = setTimeout(tryIt, Math.min(10000, 1500 + n++ * 1000)); });
  };
  arT = setTimeout(tryIt, 1500);
}
const onResume = () => { if (!document.hidden && root && sysPaused && audio.paused && !userPaused) { sysPaused = false; play(); } };
const onDevices = () => { devChangedAt = Date.now(); };

function chapters() {
  const sh = root.querySelector(".shm-sheet");
  sh.innerHTML = `<button class="shm-btn" data-shut>◀ ${say("वापस", "Back")}</button><h3>${say("सात अध्याय", "Seven chapters")}</h3>` + cat.chapters.map((c) =>
    `<button class="shm-chap" data-ch="${c.n}">${say("अध्याय", "Chapter")} ${c.n}: ${esc(hi() ? c.hi : c.en)}<small>${esc(c.yrs)} · ${c.ghazals.length} ${say("ग़ज़लें", "ghazals")}</small></button>`).join("");
  sh.classList.add("on");
}

function mediaKeys(on) {
  if (!("mediaSession" in navigator)) return;
  const ms = navigator.mediaSession;
  const set = (a, f) => { try { ms.setActionHandler(a, on ? f : null); } catch (e) {} };
  set("play", () => play()); set("pause", () => pause());
  set("nexttrack", () => go(at + 1)); set("previoustrack", () => go(at - 1));
  // iPhone shows "skip 10 s" instead of next/back while these are set, so they stay off.
  try { ms.setActionHandler("seekforward", null); ms.setActionHandler("seekbackward", null); ms.setActionHandler("seekto", null); } catch (e) {}
  if (!on) { try { ms.metadata = null; } catch (e) {} }
}

export async function openShayarMode(context) {
  if (root) return;
  ctx = context || {}; heard = 0; userPaused = false; sysPaused = false;
  if (!document.getElementById("shm-css")) { const s = document.createElement("style"); s.id = "shm-css"; s.textContent = CSS; document.head.appendChild(s); }
  root = document.createElement("div"); root.id = "shm"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "Shayar mode");
  root.innerHTML = `<div class="shm-bg"></div>
    <div class="shm-head"><button class="shm-btn" data-close>✕ ${say("बंद", "Close")}</button><button class="shm-btn" data-chapters>☰ ${say("अध्याय", "Chapters")}</button></div>
    <div class="shm-mid"><img class="shm-art" alt=""><div class="shm-tag"></div><div class="shm-line shm-l1"></div><div class="shm-line shm-l2"></div><div class="shm-where"></div></div>
    <div class="shm-ctl"><button class="shm-c" data-pg aria-label="Previous ghazal">${IC.prevG}</button><button class="shm-c" data-prev aria-label="Back">${IC.prev}</button>
      <button class="shm-c shm-pp" data-pp aria-label="Play">${IC.play}</button><button class="shm-c" data-next aria-label="Next">${IC.next}</button><button class="shm-c" data-ng aria-label="Next ghazal">${IC.nextG}</button></div>
    <div class="shm-sheet"></div>
    <div class="shm-gate"><div class="shm-line">${say("पूरा ग़ालिब सुनने के लिए Premium लीजिए", "Get Premium to listen to all of Ghalib")}</div><a href="#plans" data-plans>${say("Premium देखें", "See Premium")}</a><button class="shm-btn" data-close>${say("बंद", "Close")}</button></div>`;
  document.body.appendChild(root);
  root.querySelector(".shm-where").textContent = say("लोड हो रहा है…", "Loading…");
  try { await load(); } catch (e) { root.querySelector(".shm-where").textContent = say("अभी लोड नहीं हो पाया। फिर कोशिश कीजिए।", "Couldn't load right now. Please try again."); return; }
  if (!audio) {
    audio = new Audio(); audio.preload = "auto"; audio.setAttribute("playsinline", "");
    audio.addEventListener("ended", () => go(at + 1));
    audio.addEventListener("error", () => { if (root && audio.getAttribute("src")) setTimeout(() => go(at + 1), 800); });
    audio.addEventListener("play", () => { userPaused = false; sysPaused = false; render(); });
    audio.addEventListener("pause", () => {
      sysPaused = !!root && !userPaused && !audio.ended;
      pausedAt = Date.now();
      if (sysPaused) autoResume();
      render();
    });
    audio.addEventListener("loadedmetadata", posState);
    audio.addEventListener("timeupdate", () => { if (Date.now() - (audio._pt || 0) > 5000) { audio._pt = Date.now(); posState(); } });
  }
  document.addEventListener("visibilitychange", onResume); window.addEventListener("focus", onResume); window.addEventListener("pageshow", onResume);
  try { navigator.mediaDevices?.addEventListener?.("devicechange", onDevices); } catch (e) {}
  mediaKeys(true);
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button,a"); if (!b) return;
    if (b.hasAttribute("data-close") || b.hasAttribute("data-plans")) return close();
    if (b.hasAttribute("data-shut")) return root.querySelector(".shm-sheet").classList.remove("on");
    if (b.hasAttribute("data-pp")) { if (audio.paused) { if (!audio.getAttribute("src")) go(at); else { userPaused = false; play(); } } else pause(); return; }
    if (b.hasAttribute("data-next")) return go(at + 1);
    if (b.hasAttribute("data-prev")) return go(at - 1);
    if (b.hasAttribute("data-ng")) return nextGhazal(1);
    if (b.hasAttribute("data-pg")) return nextGhazal(-1);
    if (b.hasAttribute("data-chapters")) return chapters();
    if (b.dataset.ch) { root.querySelector(".shm-sheet").classList.remove("on"); const n = +b.dataset.ch; return go(list.findIndex((t) => t.ch.n === n)); }
  });
  let saved = 0; try { saved = Number(localStorage.getItem(KEY)) || 0; } catch (e) {}
  go(Math.min(saved, list.length - 1), true);
}

function close() {
  clearTimeout(arT); userPaused = true; sysPaused = false;
  if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); }
  document.removeEventListener("visibilitychange", onResume); window.removeEventListener("focus", onResume); window.removeEventListener("pageshow", onResume);
  try { navigator.mediaDevices?.removeEventListener?.("devicechange", onDevices); } catch (e) {}
  mediaKeys(false);
  root?.remove(); root = null;
}
