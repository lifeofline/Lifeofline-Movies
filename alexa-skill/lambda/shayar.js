// The Shayar logic, kept free of Alexa so it can be tested on its own.
// The catalogue lists every sher with its recitation clip (r) and meaning clip (m).
const CATALOG_URL = process.env.SHAYAR_CATALOG || "https://movies.lifeofline.com/shayar/catalog.json";
let cache = null, cacheAt = 0;

async function catalog(fetchJson) {
  if (cache && Date.now() - cacheAt < 6 * 3600e3) return cache;
  const c = await fetchJson(CATALOG_URL);
  c.byId = new Map(c.shers.map((s) => [s.id, s]));
  cache = c; cacheAt = Date.now(); return c;
}
const url = (c, path) => (/^https:/.test(path) ? path : c.base.replace(/\/?$/, "/") + path);
const POETS = { ghalib: ["ghalib", "galib", "ग़ालिब", "गालिब", "mirza ghalib", "मिर्ज़ा ग़ालिब", "asad", "असद"], mir: ["mir", "meer", "मीर", "mir taqi mir", "मीर तक़ी मीर"] };
function poetKey(word) { const w = String(word || "").toLowerCase().trim(); for (const [k, v] of Object.entries(POETS)) if (v.includes(w)) return k; return null; }

// Pick the next sher for a listener: not heard in their recent list, famous first for new listeners,
// within the chosen poet and theme.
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
function remember(st, s) {
  st.last = s.id; st.count = (st.count || 0) + 1;
  st.heard = [...(st.heard || []), s.id].slice(-1500);
}
function sherOfDay(c, date = new Date()) {
  const ist = new Date(date.getTime() + 5.5 * 3600e3), day = Math.floor(ist.getTime() / 864e5);
  const pool = c.shers.filter((s) => s.famous); const p = pool.length ? pool : c.shers;
  return p[(day * 7919) % p.length];
}
function ghazalOf(c, s) { return c.shers.filter((x) => x.ghazalId === s.ghazalId).sort((a, b) => a.n - b.n); }
// A radio queue: recitation then meaning, sher after sher.
function radioQueue(c, st, opts, n = 10) {
  const out = [];
  for (let i = 0; i < n; i++) { const s = pick(c, st, opts); remember(st, s); out.push({ s, part: "r" }, { s, part: "m" }); }
  return out.filter((x) => x.s[x.part]);
}
module.exports = { catalog, url, poetKey, pick, remember, sherOfDay, ghazalOf, radioQueue };
