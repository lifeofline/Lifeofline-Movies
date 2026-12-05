// The Shayar logic, kept free of Alexa so it can be tested on its own.
// The catalogue lists every ghazal (with a full-recitation clip) and every sher (recitation r, meaning m).
const CATALOG_URL = process.env.SHAYAR_CATALOG || "https://movies.lifeofline.com/shayar/catalog.json";
let cache = null, cacheAt = 0;

function index(c) {
  c.byId = new Map(c.shers.map((s) => [s.id, s]));
  c.byG = new Map(); for (const s of c.shers) { if (!c.byG.has(s.ghazalId)) c.byG.set(s.ghazalId, []); c.byG.get(s.ghazalId).push(s); }
  for (const l of c.byG.values()) l.sort((a, b) => a.n - b.n);
  if (!c.ghazals || !c.ghazals.length) { // older catalogue: work the ghazals out from the shers
    const m = new Map();
    for (const s of c.shers) { if (!m.has(s.ghazalId)) m.set(s.ghazalId, { id: s.ghazalId, poet: s.poet, name: s.ghazal, nameHi: String(s.text).split("\n")[0], roman: "", ep: s.ep, famous: !!s.famous, shers: 0 }); m.get(s.ghazalId).shers += 1; }
    c.ghazals = [...m.values()].sort((a, b) => (b.famous - a.famous) || a.ep - b.ep);
  }
  c.gById = new Map(c.ghazals.map((g) => [g.id, g]));
  c.gIdx = new Map(c.ghazals.map((g, i) => [g.id, i]));
  c.chapters = c.chapters || [];
  return c;
}
async function catalog(fetchJson) {
  if (cache && Date.now() - cacheAt < 30 * 60e3) return cache;
  cache = index(await fetchJson(CATALOG_URL)); cacheAt = Date.now(); return cache;
}
const url = (c, path) => (/^https:/.test(path) ? path : c.base.replace(/\/?$/, "/") + path);
const POETS = { ghalib: ["ghalib", "galib", "ग़ालिब", "गालिब", "mirza ghalib", "मिर्ज़ा ग़ालिब", "asad", "असद"], mir: ["mir", "meer", "मीर", "mir taqi mir", "मीर तक़ी मीर"] };
function poetKey(word) { const w = String(word || "").toLowerCase().trim(); for (const [k, v] of Object.entries(POETS)) if (v.includes(w)) return k; return null; }

// Pick a sher the listener hasn't heard lately: famous ones first for new listeners, within poet/theme.
function pick(c, st, { poet, theme } = {}) {
  const heard = new Set(st.heard || []);
  let pool = c.shers.filter((s) => (!poet || s.poet === poet) && (!theme || (s.themes || []).includes(theme)));
  if (!pool.length) pool = c.shers;
  let fresh = pool.filter((s) => !heard.has(s.id));
  if (!fresh.length) { st.heard = []; fresh = pool; }
  const newbie = (st.count || 0) < 20, famous = fresh.filter((s) => s.famous);
  const from = newbie && famous.length ? famous : fresh;
  return from[Math.floor(Math.random() * from.length)];
}
function remember(st, s) { st.last = s.id; st.count = (st.count || 0) + 1; st.heard = [...(st.heard || []), s.id].slice(-1500); }

// The listener's trail, so "back" (pichla) and "next" (agla) walk through what they've heard.
function push(st, s) {
  st.trail = st.trail || []; if (st.ptr === undefined) st.ptr = st.trail.length - 1;
  st.trail = st.trail.slice(0, st.ptr + 1); st.trail.push(s.id);
  if (st.trail.length > 50) st.trail = st.trail.slice(-50);
  st.ptr = st.trail.length - 1; remember(st, s);
}
function next(c, st, opts) {
  st.trail = st.trail || [];
  if (st.ptr !== undefined && st.ptr < st.trail.length - 1) { st.ptr += 1; const s = c.byId.get(st.trail[st.ptr]); if (s) { st.last = s.id; return s; } }
  const s = pick(c, st, opts); push(st, s); return s;
}
function prev(c, st) {
  if (!st.trail || !st.ptr) return null;
  st.ptr -= 1; const s = c.byId.get(st.trail[st.ptr]); if (s) st.last = s.id; return s || null;
}

function sherOfDay(c, date = new Date()) {
  const ist = new Date(date.getTime() + 5.5 * 3600e3), day = Math.floor(ist.getTime() / 864e5);
  const pool = c.shers.filter((s) => s.famous); const p = pool.length ? pool : c.shers;
  return p[(day * 7919) % p.length];
}
function ghazalOf(c, s) { return c.shers.filter((x) => x.ghazalId === s.ghazalId).sort((a, b) => a.n - b.n); }
function radioQueue(c, st, opts, n = 10) {
  const out = [];
  for (let i = 0; i < n; i++) { const s = pick(c, st, opts); remember(st, s); out.push({ s, part: "r" }, { s, part: "m" }); }
  return out.filter((x) => x.s[x.part]);
}

// Find a ghazal from whatever the listener said: its name, its opening words (Roman or Devanagari),
// even half-remembered. Words are reduced to consonants so "nadan", "naadaan" and "नादाँ" all meet.
const DEV = { "क": "k", "ख": "k", "ग": "g", "घ": "g", "च": "c", "छ": "c", "ज": "j", "झ": "j", "ट": "t", "ठ": "t", "ड": "d", "ढ": "d", "ण": "n", "त": "t", "थ": "t", "द": "d", "ध": "d", "न": "n", "प": "p", "फ": "f", "ब": "b", "भ": "b", "म": "m", "य": "", "र": "r", "ल": "l", "व": "v", "श": "s", "ष": "s", "स": "s", "ह": "", "ं": "n", "ँ": "n" };
function skel(word) {
  let w = String(word).toLowerCase().normalize("NFD").replace(/़/g, "");
  // nasal endings come and go in spelling (nahi / nahin / नहीं), and so do doubled letters (ummeed / umid)
  if (/[ऀ-ॿ]/.test(w)) return [...w.replace(/[ँं]$/, "")].map((ch) => (ch in DEV ? DEV[ch] : "")).join("").replace(/(.)\1+/g, "$1");
  w = w.replace(/([aeiou])n$/, "$1");
  return w.replace(/ph/g, "f").replace(/kh/g, "k").replace(/gh/g, "g").replace(/ch/g, "c").replace(/sh/g, "s").replace(/w/g, "v").replace(/q/g, "k").replace(/z/g, "j").replace(/[^a-z]/g, "").replace(/[aeiouyh]/g, "").replace(/(.)\1+/g, "$1");
}
const words = (t) => String(t || "").split(/[\s\-,.'"!?।]+/).map(skel).filter((x) => x.length > 0);
// two words match if their consonants are the same, or differ by one sound ("vafa"/"wafa", "ummeed"/"umid", "naadaan"/"nadan")
function lev(a, b) { if (Math.abs(a.length - b.length) > 1) return 2; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
const near = (a, b) => a === b || (a.length >= 3 && b.length >= 3 && lev(a, b) <= 1);
function hits(q, f) { let h = 0; for (const w of q) if (f.some((x) => near(w, x))) h += 1; return h; }
function findGhazal(c, query) {
  const q = words(query); if (!q.length) return null;
  let best = null, bestScore = 0;
  for (const g of c.ghazals) {
    for (const field of [g.name, g.roman, g.nameHi]) {
      const f = words(field); if (!f.length) continue;
      const hit = hits(q, f);
      const score = hit / q.length + (hit / f.length) * 0.5;
      if (hit && score > bestScore) { best = g; bestScore = score; }
    }
  }
  return bestScore >= 0.5 ? best : null;
}

// Moods and topics: what a listener might say, mapped to the themes the shers are tagged with.
const MOODS = {
  dard: ["sad", "sadness", "udaas", "udas", "dukhi", "dukh", "upset", "low", "down", "depressed", "gham", "dard", "pain", "hurt", "rona", "crying", "tears", "aansu",
    "उदास", "दुखी", "दुख", "ग़म", "गम", "दर्द", "रोना", "आँसू", "परेशान"],
  bewafai: ["heartbreak", "heartbroken", "breakup", "dil toota", "toota", "dhokha", "cheated", "betrayal", "bewafa", "bewafai", "wafa", "धोखा", "बेवफ़ा", "बेवफा", "टूटा", "बेवफ़ाई"],
  ishq: ["love", "romantic", "romance", "pyaar", "pyar", "ishq", "mohabbat", "crush", "beloved", "mehboob", "प्यार", "इश्क़", "इश्क", "मोहब्बत", "महबूब", "रोमांटिक"],
  yaad: ["missing", "miss", "yaad", "memories", "nostalgic", "याद", "यादें"],
  tanhai: ["lonely", "alone", "akela", "akeli", "tanha", "tanhai", "अकेला", "अकेली", "तन्हा", "तन्हाई"],
  intezar: ["waiting", "wait", "intezaar", "intezar", "इंतज़ार", "इंतजार"],
  umeed: ["hope", "hopeful", "motivated", "motivation", "umeed", "ummeed", "inspire", "inspiring", "हौसला", "उम्मीद", "उम्मेद"],
  mazah: ["happy", "khush", "cheerful", "funny", "witty", "fun", "mast", "mazedaar", "joke", "laugh", "ख़ुश", "खुश", "मज़ेदार", "मजेदार", "हँसी", "मस्त"],
  sharab: ["wine", "drink", "drunk", "sharab", "sharaab", "party", "saqi", "mai", "peena", "शराब", "साक़ी", "पार्टी"],
  sufi: ["spiritual", "god", "khuda", "allah", "peace", "sukoon", "sukun", "ruhani", "sufi", "prayer", "dua", "ख़ुदा", "खुदा", "सुकून", "रूहानी", "सूफ़ी", "दुआ"],
  zindagi: ["life", "zindagi", "philosophical", "deep", "thoughtful", "duniya", "world", "ज़िंदगी", "जिंदगी", "दुनिया"],
  maut: ["death", "dying", "maut", "मौत"],
  dilli: ["delhi", "dilli", "दिल्ली"],
};
function themeOf(text) {
  const t = " " + String(text || "").toLowerCase().normalize("NFC") + " ";
  for (const [theme, ws] of Object.entries(MOODS)) for (const w of ws) if (t.includes(" " + w.toLowerCase() + " ") || t.includes(" " + w.toLowerCase() + "़") ) return theme;
  for (const [theme, ws] of Object.entries(MOODS)) for (const w of ws) if (w.length > 3 && t.includes(w.toLowerCase())) return theme;
  return null;
}
// Free search: score every ghazal name and every line of every sher against what the listener said (word by word,
// forgiving one-sound slips), take the best. A sher line wins over a name when it fits as well, since it is more exact.
function search(c, st, text) {
  const q = words(text); if (!q.length) return null;
  let best = null, bestS = null;
  const consider = (kind, item, field) => { const f = words(field); if (!f.length) return; const hit = hits(q, f); if (!hit) return;
    const exact = q.filter((w) => f.includes(w)).length;
    const score = hit / q.length + 0.3 * (hit / f.length) + 0.25 * (exact / q.length) + (kind === "s" ? 0.01 : 0) + (item.famous ? 0.005 : 0);
    const cand = { kind, item, score, cover: hit / q.length };
    if (!best || score > best.score) best = cand;
    if (kind === "s" && (!bestS || score > bestS.score)) bestS = cand; };
  for (const g of c.ghazals) for (const f of [g.title, g.name, g.roman, g.nameHi]) consider("g", g, f);
  for (const x of c.shers) for (const f of String(x.text || "").split("\n").concat(String(x.roman || "").split(" / "))) consider("s", x, f);
  const theme = themeOf(text);
  if (theme && (!best || best.cover < 0.6 || q.length <= 2)) return { theme, sher: pick(c, st, { theme }) };
  if (!best) return null;
  if (best.kind === "g" && bestS && bestS.cover >= best.cover && bestS.score >= best.score - 0.15) best = bestS;
  if (best.kind === "g") return { ghazal: best.item, loose: best.cover < 0.75 };
  return { sher: best.item, loose: best.cover < 0.75 };
}

// A line the listener remembers from anywhere in a ghazal: find that sher.
function findSher(c, query) {
  const q = words(query); if (q.length < 2) return null;
  let best = null, bestScore = 0;
  for (const s of c.shers) {
    for (const line of String(s.text || "").split("\n").concat([s.roman || ""])) {
      const f = words(line); if (!f.length) continue;
      const hit = hits(q, f);
      const score = hit / q.length;
      if (hit >= 2 && score > bestScore) { best = s; bestScore = score; }
    }
  }
  return bestScore >= 0.6 ? best : null;
}

// Continuous play. A position is { g: ghazal id, n: sher number, p, m, t } where p is
// "c" (Ghalib's chapter opening), "i" (the episode's own opening, which introduces the ghazal), "r" (recitation) or "m" (meaning);
// m is "full" (with meanings, the default) or "recite" (ghazal only); t is a mood/theme stream or null.
function sherAt(c, pos) { const l = c.byG.get(pos.g) || []; return l.find((x) => x.n === pos.n) || l[0]; }
function firstOf(c, gid, pos) { const l = c.byG.get(gid) || []; return { ...pos, g: gid, n: l[0] ? l[0].n : 1, p: "r" }; }
// The start of a ghazal: its episode opening first (when there is one), then sher 1.
function openingOf(c, gid, pos) { const g = c.gById.get(gid); const f = firstOf(c, gid, pos); return g && g.intro ? { ...f, p: "i" } : f; }
function chapterOf(c, gid) { const g = c.gById.get(gid); return c.chapters.find((x) => x.n === (g && g.ch)) || c.chapters[0]; }
function nextGhazal(c, pos) {
  const gi = c.gIdx.get(pos.g) ?? -1, g = c.ghazals[(gi + 1) % c.ghazals.length];
  const from = chapterOf(c, pos.g), to = chapterOf(c, g.id);
  // a new chapter begins with Ghalib's own chapter opening; after the very last ghazal comes the finale
  if (gi + 1 >= c.ghazals.length && c.finale) return { ...pos, g: g.id, n: 1, p: "c", c: "finale" };
  if (from && to && from.n !== to.n && to.open) return { ...pos, g: g.id, n: 1, p: "c", c: to.n };
  return openingOf(c, g.id, pos);
}
function nextSher(c, pos) {
  if (pos.t) { const s = pick(c, { heard: [] }, { theme: pos.t }); return { ...pos, g: s.ghazalId, n: s.n, p: "r" }; }
  if (pos.p === "c" && pos.c === "finale") {  // after the finale, the life story begins again with chapter 1
    const ch1 = c.chapters[0]; const g1 = c.ghazals[0];
    return ch1 && ch1.open ? { ...pos, g: g1.id, n: 1, p: "c", c: ch1.n } : openingOf(c, g1.id, { ...pos, c: undefined });
  }
  if (pos.p === "c") return openingOf(c, pos.g, { ...pos, c: undefined });
  if (pos.p === "i") return firstOf(c, pos.g, pos);
  const l = c.byG.get(pos.g) || [], i = l.findIndex((x) => x.n === pos.n);
  if (i >= 0 && i + 1 < l.length) return { ...pos, n: l[i + 1].n, p: "r" };
  return nextGhazal(c, pos);
}
function nextPos(c, pos) { if (pos.p === "c" || pos.p === "i") return nextSher(c, pos); const s = sherAt(c, pos); if (pos.p === "r" && pos.m !== "recite" && s && s.m) return { ...pos, p: "m" }; return nextSher(c, pos); }
function prevSher(c, pos) {
  if (pos.p === "m") return { ...pos, p: "r" };
  const l = c.byG.get(pos.g) || [], i = l.findIndex((x) => x.n === pos.n);
  if (pos.p === "r" && i > 0) return { ...pos, n: l[i - 1].n, p: "r" };
  if (pos.p === "r") return openingOf(c, pos.g, pos);
  const gi = c.gIdx.get(pos.g) ?? 0, g = c.ghazals[(gi - 1 + c.ghazals.length) % c.ghazals.length];
  return openingOf(c, g.id, pos);
}
// What file a position plays.
function pathOf(c, pos) {
  if (pos.p === "c") { if (pos.c === "finale") return c.finale; const ch = c.chapters.find((x) => x.n === pos.c); return ch && ch.open; }
  if (pos.p === "i") { const g = c.gById.get(pos.g); return g && g.intro; }
  const s = sherAt(c, pos); return pos.p === "m" && s.m ? s.m : s.r;
}


// A chapter named in the listener's words ("calcutta", "1857", "zafar ka darbar"), for search.
const CHAPTER_WORDS = { 1: ["agra", "आगरा", "bachpan", "बचपन"], 2: ["bedil", "बेदिल"], 3: ["calcutta", "kolkata", "kalkatta", "कलकत्ता", "कलकत्ते", "कोलकाता"],
  4: ["qaid", "prison", "jail", "क़ैद", "कैद", "जेल", "qarz", "karz", "debts", "क़र्ज़", "कर्ज़"], 5: ["zafar", "ज़फ़र", "जफर", "darbar", "दरबार"],
  6: ["1857", "ghadar", "gadar", "mutiny", "ग़दर", "गदर", "सत्तावन"], 7: ["last years", "old age", "aakhri baras", "आख़िरी बरस", "बुढ़ापा"] };
function findChapter(c, text) {
  const t = String(text || "").toLowerCase(); if (!t || t.split(/\s+/).length > 4) return null;
  for (const [n, ws] of Object.entries(CHAPTER_WORDS)) if (ws.some((w) => t.includes(w))) return c.chapters.find((x) => x.n === +n) || null;
  return null;
}
module.exports = { findChapter, sherAt, firstOf, openingOf, nextGhazal, nextSher, nextPos, prevSher, chapterOf, pathOf, search, themeOf, MOODS, findSher, catalog, index, url, poetKey, pick, remember, push, next, prev, sherOfDay, ghazalOf, radioQueue, findGhazal, skel };
