// Lifeofline Movies — the app people open on phones, computers and TVs.
// Hash routes: #home #reels #movies #series #search #t/<titleId> #plans #account #signin #grievance #admin
import { firebaseConfig, appConfig } from "./config.js";
import { $, $$, esc, day, dur, posterStyle, isSoon, loadScript, toast, isTV, spatialPick } from "./util.js";
import { STARTER_TITLES, withStarter } from "./starter-titles.js";
import { DEMO_SERIES, isDemo, demoEpisodes } from "./demo-series.js";
const SHOW_DEMOS = false;
import { vPitch, slotRail } from "./pitch.js";
import { LANGS, KINDS, KIDS_OK, freeEpisode } from "./access.js";
import { openPlayer } from "./player.js";
import { isPoetry, fmt as tfmt } from "./shers.js";
import { searchShers, soundKey, listenOnce, canListen, loadIndex as loadSherIndex } from "./sher-search.js";
/* [MEANING_LAYER] */ import { meaningFor } from "./sher-meanings.js"; const MEANING_LAYER = true; /* [/MEANING_LAYER] */
import { createHelp } from "./help-widget.js";
import { initInstall, installCard, markEngaged, STORE_APP } from "./install.js";
import { chapterMeta, SERIES_CHAPTERS } from "./chapters.js";
import { PEOPLE, PEOPLE_GROUPS } from "./people.js";

const DEMO = String(firebaseConfig.apiKey || "").startsWith("PASTE");
// Sign-in pages served from movies.lifeofline.com itself (Render forwards /__/auth to Firebase), so Google sign-in
// works on iPhone Safari, which blocks the separate firebaseapp.com address. Only used once those pages really answer here.
async function authConfig() {
  if (location.hostname !== "movies.lifeofline.com") return firebaseConfig;
  try {
    const r = await Promise.race([fetch("/__/auth/iframe", { cache: "no-store" }), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 3000))]);
    const t = r.ok ? await r.text() : "";
    if (t.length > 200 && !t.includes("Lifeofline Movies")) return { ...firebaseConfig, authDomain: location.host }; // Firebase's page, not ours
  } catch { /* keep the Firebase address */ }
  return firebaseConfig;
}
const api = DEMO ? (await import("./api-demo.js")).createDemoApi() : (await import("./api-firebase.js")).createFirebaseApi(await authConfig(), appConfig);
const PRICE = 999; // Premium is paid once a year

/* ---------- chat support: quick answers, then the Lifeofline Helpdesk ---------- */
const HELP_FAQS = [
  { id: "price", q: "How much is Premium?", keys: /\b(premium|price|cost|499|999|plan|subscri|how much|charge)\w*/, a: STORE_APP ? "Premium isn't sold in this app. If you already have Premium, sign in with the same account and everything unlocks here too. Free titles play with short ad breaks." : `<b>Premium is ₹${PRICE} a year</b> (prices include GST): every available film, series and short drama, no ads, Full HD where available, on phone, computer and TV. There's also a free plan with ads.`, links: [["See plans", "#lh:go:#plans"]], next: ["free", "pay", "cancel"] },
  { id: "free", q: "What can I watch free?", keys: /\b(free|without pay|no money|ads?|advert)\b/, a: "Titles marked <b>Free</b>, the first episodes of many series and short dramas, and every poster teaser and trailer play free with short ad breaks. Premium removes the ads and unlocks everything.", next: ["price"] },
  { id: "pay", q: "How can I pay?", keys: /\b(pay|payment|upi|card|netbank|gpay|phonepe|paytm|razorpay|failed|declined|deducted)\w*/, a: STORE_APP ? "Nothing can be bought in this app. Free titles play with short ad breaks, and if you already have Premium, sign in with the same account to unlock everything." : "Pay with UPI (GPay, PhonePe, Paytm and others), debit or credit card, or netbanking through Razorpay. If money was deducted but Premium didn't start, wait 10 minutes and reopen the app; if it still hasn't, chat with the Helpdesk and we'll fix it.", next: ["price", "refund"] },
  { id: "cancel", q: "How do I cancel?", keys: /\b(cancel|stop|unsubscri|autopay|mandate|renew)\w*/, a: "Open <b>Account → Plan → Cancel renewal</b>. No more charges are made and Premium keeps working until the end of the period you paid for. You can also cancel the UPI Autopay mandate in your UPI app.", links: [["Open Account", "#lh:go:#account"]], next: ["refund"] },
  { id: "refund", q: "Refunds", keys: /\b(refund|money back|charged twice|double|wrong charge|by mistake)\w*/, a: "A Premium period that has started isn't refunded. <b>Charged twice, after cancelling or by mistake?</b> Tell us within 30 days and we refund the extra payment in full. Refunds reach your bank in 5–7 working days.", links: [["Refund policy", "refund.html"]], next: ["pay"] },
  { id: "tv", q: "Watch on my TV", keys: /\b(tv|television|fire ?tv|android tv|google tv|smart tv|chromecast|cast|big screen)\w*/, a: "Open <b>movies.lifeofline.com</b> in the browser of your Android TV, Google TV or Fire TV (or the Lifeofline Movies TV app) and go to Sign in: <b>scan the QR code with your phone</b>, or open <b>movies.lifeofline.com/link</b> on your phone and type the code shown on the TV, then tap Allow. No typing on the TV. It switches to a TV layout you can use with the remote. Store apps for TV and phones are coming.", next: ["devices"] },
  { id: "devices", q: "Which devices work?", keys: /\b(device|phone|iphone|android|laptop|computer|screen|install|app|download|household|share)\w*/, a: "Android phones and iPhones (in the browser, or add it to your home screen), computers and smart TVs with a browser. Sign in with the same account everywhere and Continue watching follows you. Premium is for you and your household.", next: ["tv", "play"] },
  { id: "play", q: "Video isn't playing", keys: /\b(not play|won.?t play|buffer|loading|stuck|error|black screen|no sound|lag|slow|quality)\w*/, a: "Try: 1) check your internet, 2) pick a lower quality from the ⚙ menu in the player, 3) reload the page, 4) update your browser. Still stuck? Tap <b>Report a problem</b> in the player or chat with the Helpdesk with the title name.", next: ["devices"] },
  { id: "age", q: "Age ratings and Kids mode", keys: /\b(kid|child|age|rated|rating|adult|18|pin|parental)\w*/, a: "Every title shows its age rating (U, U/A 7+, 13+, 16+, A). To watch A-rated titles, add your date of birth in Account. <b>Kids mode</b> (Account) shows only U and U/A 7+ titles and needs a 4-digit PIN to leave.", links: [["Open Account", "#lh:go:#account"]], next: ["account"] },
  { id: "account", q: "Sign in or password help", keys: /\b(sign ?in|login|log in|password|forgot|account|email|verify)\w*/, a: "Use <b>Sign in</b> with your email and password, or Google. Forgot it? Tap <b>Forgot password</b> on the sign-in screen and check your email (and spam). A free account keeps your place in every title across your devices.", links: [["Sign in", "#lh:go:#signin"]], next: ["price"] },
  { id: "new", q: "What's new and coming soon?", keys: /\b(new|coming|release|when|upcoming|concept|request|add a (movie|film|show))\w*/, a: "New films and series are added regularly; titles marked <b>Coming soon</b> show their release date. Want a film added? Tell the Helpdesk.", next: ["free"] },
  { id: "complaint", q: "Complaint about a title", keys: /\b(complain|grievance|offensive|objection|copyright|report (a )?title)\w*/, a: "Use the <b>Grievance form</b>: we reply within 24 hours and resolve within 15 days, as required by the IT Rules 2021.", links: [["Grievance form", "#lh:go:#grievance"]], next: ["account"] },
];
const HELP_STARTERS = ["price", "free", "cancel", "tv", "play", "pay"];

/* ---------- state ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("lm_" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("lm_" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const S = {
  user: null, profile: null, premium: false, sub: null, billing: DEMO ? "test" : "", admin: false,
  titles: [], progress: {}, list: [], ads: [],
  lang: store.get("lang", "All"), rlang: store.get("rlang", "en"), back: ((b) => (b && Date.now() - b.at < 7.2e6 ? b : null))(store.get("backTo", null)), kids: store.get("kids", null), tv: store.get("tv", isTV()), heroI: 0, ready: false,
  after: null, // where to go after signing in
};
// The concept-film showcase (posters + animated teasers) is off for viewers: the site now leads with Ghalib Zinda Hai.
const SHOW_CONCEPTS = false;
// [SHER_OF_DAY] opt-in: a rotating "Sher of the day" card on the home screen. Set to false to switch off.
const SHER_OF_DAY = true;
// [/SHER_OF_DAY]
// [SHAYAR_MODE] opt-in: "Shayar mode" on the Ghalib Zinda Hai page: listen to Ghalib like the Alexa skill (sher, then meaning,
// through his life), playing on with the screen off. All of it lives in shayar-mode.js. Set to false to switch it off.
const SHAYAR_MODE = true;
// [/SHAYAR_MODE]
// Reels (short dramas) and Movies are switched off for viewers for now: the titles stay in the system (and in Admin),
// but no tab, row, search result or "Coming soon" card shows them. Remove a kind from this list to bring it back.
const HIDDEN_KINDS = new Set(["short", "movie"]);
const visible = () => S.titles.filter((t) => !HIDDEN_KINDS.has(t.kind) && (!S.kids?.on || KIDS_OK.has(t.rating || "U")) && (SHOW_CONCEPTS || !t.concept));
const byId = (id) => S.titles.find((t) => t.id === id);
const inLang = (list) => (S.lang === "All" ? list : list.filter((t) => t.lang === S.lang));

async function loadCatalogue() {
  const [titles, ads] = await Promise.all([api.titles().catch(() => []), api.ads().catch(() => [])]);
  // The demo series ship with the site; a Firestore title with the same id (edited in Admin) wins.
  const have = new Set(titles.map((t) => t.id));
  // The demo story cards are off: viewers see our real Original (Ghalib Zinda Hai) and the films marked "Coming soon".
  S.titles = [...titles.map(withStarter), ...(SHOW_DEMOS ? DEMO_SERIES.filter((d) => !have.has(d.id)) : [])]; S.ads = ads;
}
// Demo series carry their own episodes; everything else asks the server.
// Episodes planned ahead (no video yet) stay hidden from viewers until their video is uploaded.
const episodesOf = (id) => (demoEpisodes(id) ? Promise.resolve(demoEpisodes(id)) : api.episodes(id).then((eps) => (S.admin ? eps : eps.filter((e) => e.videoUid))).catch(() => []));
async function loadMine() {
  if (!S.user) { S.progress = {}; S.premium = false; S.sub = null; S.admin = false; S.profile = null; return; }
  const [progress, st, admin, profile] = await Promise.all([
    api.getProgress().catch(() => ({})),
    api.subStatus().catch(() => null), api.isAdmin().catch(() => false), api.profile().catch(() => null),
  ]);
  Object.assign(S, { progress, admin, profile });
  // Admins are set by email on the server (ADMIN_EMAILS). An allowlisted account becomes admin silently on sign-in;
  // everyone else never sees any admin option.
  if (!S.admin && !DEMO) S.admin = await api.claimAdmin().then(() => true, () => false);
  if (st) { S.premium = st.premium; S.sub = st.sub; S.billing = st.mode; }
}

/* ---------- shell ---------- */
const NAV = [["home", "Home"], ["series", "Series"], ["search", "Search"], ["plans", "Plans"], ["pitch", "Pitch to us"]];
const TABS = [["home", "Home", "M3 11 12 4l9 7v9h-6v-6H9v6H3z"], ["series", "Series", "M3 7h18v12H3zM7 3l5 4 5-4"], ["search", "Search", "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm5 11.5L20 20"], ["account", "Account", "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c1-4 4-6 8-6s7 2 8 6"]];

function shell(route) {
  const nav = S.admin ? [...NAV, ["admin", "Admin"]] : NAV;
  const tabs = S.admin ? [...TABS.slice(0, -1), ["admin", "Admin", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"], TABS.at(-1)] : TABS;
  $("#nav").innerHTML = nav.map(([k, l]) => `<a href="#${k}" data-nav class="${route === k ? "on" : ""}">${l}</a>`).join("");
  $("#tabbar").innerHTML = tabs.map(([k, l, d]) => `<a href="#${k}" class="${route === k ? "on" : ""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="${d}"/></svg>${l}</a>`).join("");
  $("#tabbar").hidden = false;
  $("#me").innerHTML = S.premium ? `<a href="#account" class="badge prem" data-nav>Premium</a>`
    : STORE_APP ? "" : `<a href="#plans" class="btn gold sm" data-nav>Subscribe ₹${PRICE}/yr</a>`;
  $("#acct").innerHTML = S.user ? `<a href="#account" class="avatar" data-nav aria-label="Account">${esc((S.user.name || "?").slice(0, 1).toUpperCase())}</a>` : `<a href="#signin" class="btn ghost sm" data-nav>Sign in</a>`;
  $("#demo").hidden = !DEMO;
  document.body.classList.toggle("tv", !!S.tv);
  document.body.classList.toggle("kids", !!S.kids?.on);
}

/* ---------- pieces ---------- */
// Available now = has a video and isn't marked Coming soon. Concept = a fictional film shown only as artwork.
const avail = (t) => !isSoon(t);
const isConcept = (t) => !!t?.concept;
const relDate = (t) => (t.releaseDate && !isNaN(Date.parse(t.releaseDate)) ? new Date(t.releaseDate + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
// How many episodes a free viewer can watch, from the title's own data.
function freeCount(t) {
  const n = Number(t.episodeCount) || 0;
  if (!t.premium) return n;
  if (t.kind === "short") return Math.min(n, t.freeEps ?? 3);
  if (t.kind === "series") return Math.min(n, t.freeEps ?? 1);
  return Math.min(n, t.freeEps ?? 0);
}
const freeNow = (t) => avail(t) && freeCount(t) > 0;
function eyebrow(t) {
  if (isConcept(t)) return "Concept showcase · Fictional film";
  if (isDemo(t)) return `Demo series · Season ${t.season || 1} · Fictional story cards`;
  const parts = [t.original ? "Lifeofline Original" : "", KINDS[t.kind] || ""];
  if (isSoon(t)) parts.push(relDate(t) ? `Releasing ${relDate(t)}` : "Coming soon");
  return parts.filter(Boolean).join(" · ");
}
// The one accurate main action for this viewer.
function mainAction(t) {
  if (isConcept(t) || isSoon(t)) return t.teaser || t.trailerUid ? `<button class="btn gold" data-trailer="${esc(t.id)}" data-nav>▶ ${t.trailerUid ? "Watch trailer" : "Watch poster teaser"}</button>` : "";
  if (isDemo(t)) return `<button class="btn gold" data-play="${esc(t.id)}" data-nav>▶ Play demo episode 1</button>`;
  if (S.premium) return `<button class="btn gold" data-play="${esc(t.id)}" data-nav>▶ Play</button>`;
  if (!t.premium) return `<button class="btn gold" data-play="${esc(t.id)}" data-nav>▶ Watch free</button>`;
  if (freeCount(t) > 0) return `<button class="btn gold" data-play="${esc(t.id)}" data-nav>▶ Watch episode 1 free</button>`;
  return STORE_APP ? `<a class="btn gold" href="#plans" data-nav>Premium title</a>` : `<a class="btn gold" href="#plans" data-nav>Subscribe to watch · ₹${PRICE}</a>`;
}
function tile(t, shape = "tall", cont = false) {
  const p = S.progress[t.id];
  const tag = isConcept(t) ? `<span class="tag concept">Concept</span>`
    : isDemo(t) ? `<span class="tag demo">Demo</span>`
    : isSoon(t) ? `<span class="tag soon">${relDate(t) ? esc(relDate(t)) : "Coming soon"}</span>`
    : !t.premium ? `<span class="tag">Free</span>` : freeCount(t) > 0 && !S.premium ? `<span class="tag">Ep 1 free</span>` : `<span class="tag prem">Premium</span>`;
  const pct = p?.dur ? Math.min(100, (p.pos / p.dur) * 100) : 0;
  const flip = t.kind === "series" && (t.episodeCount || 0) >= 6 && !isDemo(t) && !isConcept(t) && !isSoon(t);
  // In Continue watching, a tap resumes the video straight away (the title page is one tap away from the title itself).
  const resume = cont && p && !isSoon(t);
  return `<a class="tile" href="#t/${esc(t.id)}"${resume ? ` data-play="${esc(t.id)}"` : ""} data-nav aria-label="${resume ? `Continue ${esc(t.title)}` : esc(t.title)}"${t.teaser ? ` data-teaser="${esc(t.teaser)}"` : ""}${flip ? ` data-flip="${esc(t.id)}"` : ""}>
    <div class="poster ${shape}" style="${posterStyle(t)}">${tag}${t.format === "v" ? '<span class="tag r">9:16</span>' : ""}${t.poster ? "" : `<div class="pt">${esc(t.title)}</div>`}</div>
    ${p ? `<div class="prog"><i style="width:${pct}%"></i></div>` : ""}
    <div class="cap">${t.poster ? `<b>${esc(t.title)}</b>` : ""}${cont && p ? contLine(t, p) : `<span>${isConcept(t) ? "Concept" : isDemo(t) ? "Demo series · 3 short episodes" : `${esc(KINDS[t.kind] || "")} · ${esc(t.lang || "")}`}</span>`}</div></a>`;
}
// Older progress saved without the episode name: look the name up and fill it in.
async function fillContNames() {
  for (const el of $$("[data-contname]")) {
    const eps = await episodesOf(el.dataset.contname); if (!el.isConnected) return;
    const e = eps.find((x) => x.id === el.dataset.ep) || eps.find((x) => String(x.n) === el.dataset.n);
    if (e?.name && !/^(Episode|Ep\.?)\s*\d+$/i.test(e.name)) el.textContent = `Ep ${e.n || el.dataset.n} · ${e.name}`;
    el.removeAttribute("data-contname");
  }
}
// Ghalib Zinda Hai's 7 chapters as poster tiles. When Continue watching has only one or two titles, the chapters
// fill the rest of that row (so it isn't half empty); otherwise they get a row of their own.
const chapTile = (id, n, m, count, total) => `<a class="tile chtile" href="#t/${esc(id)}/c${esc(n)}" data-nav aria-label="Chapter ${esc(n)} of ${total}: ${esc(m.en || "")}${count ? `, ${count} episodes` : ""}">
    <div class="poster tall" style="${m.img ? `background-image:url('${esc(m.img)}')` : ""}"><span class="chtn">${esc(n)}</span>
      <span class="chtov"><small>Chapter ${esc(n)}${m.yrs ? ` · ${esc(m.yrs)}` : ""}</small><b>${esc(m.dev || "")}</b></span></div>
    <div class="cap"><b>${esc(m.en || `Chapter ${n}`)}</b><span>${count ? `${count} episodes` : "Ghalib Zinda Hai"}</span></div></a>`;
async function fillGhalibEps() {
  const host = $("#ghEpsRail"); if (!host) return;
  const t = byId(GHALIB_HERO); const chs = SERIES_CHAPTERS[GHALIB_HERO];
  if (!t || !chs) { host.hidden = true; return; }
  const eps = await episodesOf(GHALIB_HERO).catch(() => []); if (!host.isConnected) return;
  const ns = Object.keys(chs).sort((a, b) => a - b);
  const count = (n) => eps.filter((e) => String(e.chapter) === String(n)).length;
  const tiles = ns.map((n) => chapTile(GHALIB_HERO, n, chapterMeta(t, n) || {}, count(n), ns.length)).join("");
  const cont = $("#contTrack");
  if (cont && cont.children.length < 3) {
    cont.insertAdjacentHTML("beforeend", `<div class="chsep" aria-hidden="true"><span>Ghalib Zinda Hai</span><b>${ns.length} chapters of his life</b></div>${tiles}`);
    cont.closest(".rail").querySelector(".rail-h span").textContent = "Pick up where you left off, or start any chapter";
    host.hidden = true; return;
  }
  host.innerHTML = `<div class="rail-h"><h2>Ghalib Zinda Hai · ${ns.length} chapters of his life</h2><a href="#t/${esc(GHALIB_HERO)}" data-nav>All episodes</a></div>
    <div class="rowwrap"><button class="rarr l" data-scroll="-1" aria-label="Scroll left" tabindex="-1">‹</button>
    <div class="track tall">${tiles}</div>
    <button class="rarr r" data-scroll="1" aria-label="Scroll right" tabindex="-1">›</button></div>`;
  host.hidden = false;
}
// Poet worlds: a series with its own life story, people and pictures pages and the "About this episode" sheet.
// Ghalib keeps the plain addresses (#life, #people, #pictures); other poets put their slug in front (#mir/life …).
const WORLDS = [
  { id: "ghalib-zinda-hai", slug: "", label: "Ghalib Zinda Hai", picDir: "series/ghalib/pics",
    life: () => import("./ghalib-life.js"), pics: () => import("./ghalib-pictures.js"), people: async () => ({ PEOPLE, PEOPLE_GROUPS }),
    txt: {
      world: ["Ghalib's world", "ग़ालिब की दुनिया"], words: ["In Ghalib's words", "ग़ालिब की ज़बानी"],
      peopleLead: ["The people in Ghalib's life and in his verse: family and teachers, kings, friends he wrote to, rivals, the poets he looked up to, and the legends in his shers. Open anyone to read more and play the episodes where they come up.", "ग़ालिब की ज़िंदगी और शायरी के लोग: घर-परिवार और उस्ताद, बादशाह, दोस्त जिन्हें उन्होंने ख़त लिखे, हरीफ़, वो शायर जिन्हें वो मानते थे, और उनके शेरों के किरदार। किसी पर भी टैप करें, उनके बारे में पढ़ें और वो एपिसोड चलाएँ जिनमें उनका ज़िक्र है।"],
      peopleNote: ["Pictures are period paintings, documents and photographs of places from public-domain collections. They are not portraits of the people named.", "तस्वीरें उस दौर की पेंटिंग, दस्तावेज़ और जगहों की फ़ोटो हैं, सार्वजनिक संग्रहों से। ये उन लोगों के चित्र नहीं हैं।"],
      lifeTitle: ["Ghalib's life, year by year", "ग़ालिब की ज़िंदगी, साल-दर-साल"],
      lifeLead: ["From Agra in 1797 to Delhi in 1869: the events of his life, and every episode placed where it belongs, with the ghazal, letter or story it holds.", "1797 के आगरा से 1869 की दिल्ली तक: उनकी ज़िंदगी के वाक़िए, और हर एपिसोड अपनी जगह पर, उसकी ग़ज़ल, ख़त या क़िस्से के साथ।"],
      picHow: ["In ghazal episodes the paintings behind each sher are chosen to match its mood: love, longing, wine, the desert of Majnun, the court. They are Mughal, Rajput and Persian paintings, most of them older than Ghalib.", "ग़ज़ल वाले एपिसोड में हर शेर के पीछे की पेंटिंग उसके मूड से चुनी गई है: इश्क़, इंतज़ार, मय, मजनूँ का सहरा, दरबार। ये मुग़ल, राजपूत और फ़ारसी पेंटिंग हैं, ज़्यादातर ग़ालिब से पुरानी।"],
      picLead: (n) => `All ${n} paintings, photographs and documents you see in Ghalib Zinda Hai: what each one is, who made it and when, and why it is there. Pictures of Delhi, Agra, the Red Fort and 1857 are from Ghalib's own time; the miniature paintings behind the shers are older Mughal, Rajput and Persian art, chosen to match the mood of the verse. For letters and stories, the episodes they appear in are listed. (Ghazal episodes pick pictures by the mood of each sher, so they aren't listed per episode.)`,
    } },
  { id: "mir-khuda-e-sukhan-mrxh", slug: "mir", label: "Mir — Khuda-e-Sukhan", picDir: "series/mir/pics",
    life: () => import("./mir-life.js"), pics: () => import("./mir-pictures.js"), people: () => import("./mir-people.js"),
    lineup: "series/mir/lineup.json", works: { total: 2156, kinds: ["ghazal", "ghazals"], ch7: ["poem", "poems"] }, poet: ["Mir", "मीर"],
    txt: {
      seriesNote: (made, total) => [`Season 1 brings ${made} of his most loved ghazals and an intro to each chapter of his life. Mir's complete works run to ${total.toLocaleString("en-IN")} ghazals and poems in six diwans and other forms, and episode numbers follow that order — open a chapter to see every one in its place, and request the ones you want next.`, `पहले सीज़न में उनकी ${made} सबसे मशहूर ग़ज़लें हैं और उनकी ज़िंदगी के हर अध्याय की शुरुआत। मीर का पूरा कलाम छह दीवानों और दूसरी सिन्फ़ों में ${total.toLocaleString("en-IN")} ग़ज़लों और नज़्मों का है, और एपिसोड नंबर उसी क्रम से हैं — कोई अध्याय खोलें, हर एक अपनी जगह दिखेगा; जो अगली चाहिए, माँग लें।`],
      world: ["Mir's world", "मीर की दुनिया"], words: ["In Mir's words", "मीर की ज़बानी"],
      peopleLead: ["The people in Mir's life and in his verse: his father the dervish, the uncle who was harsh to him, the patrons who kept him and the invaders who ruined his Delhi, the Nawabs of Lucknow, the poets of his time, and the lovers and legends in his shers. Open anyone to read more and play the episodes where they come up.", "मीर की ज़िंदगी और शायरी के लोग: दरवेश वालिद, सख़्त मामूँ, सरपरस्त और वो हमलावर जिन्होंने उनकी देहली उजाड़ी, लखनऊ के नवाब, उनके दौर के शायर, और उनके शेरों के आशिक़ और किरदार। किसी पर भी टैप करें, उनके बारे में पढ़ें और वो एपिसोड चलाएँ जिनमें उनका ज़िक्र है।"],
      peopleNote: ["Pictures are period paintings of the 17th–19th centuries from public-domain collections. Apart from Mir's own likeness and a few named portraits, they are not portraits of the people named.", "तस्वीरें सत्रहवीं से उन्नीसवीं सदी की पेंटिंग हैं, सार्वजनिक संग्रहों से। मीर की अपनी तस्वीर और कुछ नामज़द चित्रों के अलावा, ये उन लोगों के चित्र नहीं हैं।"],
      lifeTitle: ["Mir's life, year by year", "मीर की ज़िंदगी, साल-दर-साल"],
      lifeLead: ["From Agra in 1723 to Lucknow in 1810: the events of his life as he tells them in his memoir Zikr-e-Mir, and every episode placed in the diwan it comes from.", "1723 के आगरे से 1810 के लखनऊ तक: उनकी ज़िंदगी के वाक़िए, जैसे उन्होंने अपनी आत्मकथा ज़िक्र-ए-मीर में लिखे, और हर एपिसोड उस दीवान में जिससे वो आया है।"],
      picHow: ["Behind each sher is a painting chosen for its mood: night and longing, the river, the garden, the court, the dervish, ruin. They are Mughal, Rajput, Awadh and Persian paintings and 18th-century views of Agra, Delhi and Lucknow.", "हर शेर के पीछे की पेंटिंग उसके मूड से चुनी गई है: रात और इंतज़ार, दरिया, बाग़, दरबार, दरवेश, वीरानी। ये मुग़ल, राजपूत, अवध और फ़ारसी पेंटिंग हैं, और आगरे, देहली और लखनऊ के अठारहवीं सदी के नज़ारे।"],
      picLead: (n) => `All ${n} paintings and views you see in Mir — Khuda-e-Sukhan: what each one is, where it comes from, why it is there, and every episode it appears in. Views of Agra, Delhi and Lucknow come from Mir's own century; the miniature paintings behind the shers are Mughal, Rajput, Awadh and Persian art, chosen to match the mood of each sher.`,
    } },
];
const WG = WORLDS[0];
// Other poets are worlds made from data: a title with `world: "<slug>"` reads everything from series/<slug>/world.json
// (life events, chapter readings, people, pictures, page texts) and its complete works from series/<slug>/lineup.json.
const DYN = new Map();
function dynWorld(t) {
  if (!t?.world) return null;
  if (DYN.has(t.id)) return DYN.get(t.id);
  const base = `series/${t.world}/`, name = String(t.title || "").split(" — ")[0];
  let got = null;
  const W = { id: t.id, slug: t.world, label: t.title, picDir: base + "pics", lineup: base + "lineup.json", dyn: true,
    poet: [name, name], works: { total: 0, kinds: ["ghazal", "ghazals"] },
    txt: { world: [`${name}'s world`], words: [`In ${name}'s words`], peopleLead: [""], peopleNote: [""], lifeTitle: [`${name}'s life`], lifeLead: [""], picHow: [""], picLead: () => "" } };
  W.life = W.pics = W.people = () => (got ||= fetch(base + "world.json").then((r) => { if (!r.ok) throw new Error("world"); return r.json(); }).then((d) => {
    if (d.poet) W.poet = d.poet; if (d.works) W.works = d.works;
    Object.assign(W.txt, d.txt || {}, { picLead: (n) => String(d.txt?.picLead || "").replace("{n}", n) });
    return d; }).catch((e) => { got = null; throw e; }));
  DYN.set(t.id, W); return W;
}
const worldOf = (id) => WORLDS.find((w) => w.id === id) || dynWorld(byId(id));
const worldBySlug = (slug) => { if (!slug) return null; const w = WORLDS.find((x) => x.slug === slug); if (w) return w; const t = S.titles.find((x) => x.world === slug); return t ? worldOf(t.id) : null; };
const kindsFor = (W, cn) => (String(cn) === "7" && W.works.ch7) || W.works.kinds;
const wh = (W, path) => "#" + (W.slug ? W.slug + "/" : "") + path;
// People are loaded with the world (Ghalib's are bundled already).
async function loadWorld(W) { if (!W.PEOPLE) { const m = await W.people(); W.PEOPLE = m.PEOPLE; W.GROUPS = m.PEOPLE_GROUPS; } return W; }
// The poet's complete works in order ([n, chapter, roman title, English line, shers, first line]); episode numbers follow it.
async function loadLineup(W) { if (W.lineup && !W.LINEUP) { try { W.LINEUP = await (await fetch(W.lineup)).json(); } catch { W.LINEUP = null; } } return W.LINEUP; }
// Pictures for works not made yet: the world's own paintings and views (not portraits of people).
async function loadThumbs(W) { if (W.THUMBS) return; try { const { PICTURES } = await W.pics(); const ok = PICTURES.filter((p) => !/^(People|The poet)$/.test(p.grp)); W.THUMBS = (ok.length ? ok : PICTURES).map((p) => `${W.picDir}/${p.id}.jpg`); } catch { W.THUMBS = []; } }
const isOpening = (e) => /^CH\d/.test(String(e?.key || ""));
// A chapter's episode list with the works not made yet shown in their places as "coming soon", so the numbers add up.
function withGaps(W, cn, mine, epRow) {
  const L = W?.LINEUP; if (!L) return mine.map(epRow).join("");
  const made = new Set(mine.filter((e) => !isOpening(e)).map((e) => Number(e.n)));
  const todo = L.filter((x) => String(x[1]) === String(cn) && !made.has(x[0]));
  const all = [...mine.map((e) => [Number(e.n), isOpening(e) ? -1 : 0, e]), ...todo.map((x) => [x[0], 1, x])].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return all.map((it) => it[1] === 1 ? soonCard(W, it[2]) : epRow(it[2])).join("");
}
// A work not made yet, shown like an episode: a picture, its number and title, and a Request button.
function soonCard(W, x) {
  const P = W.THUMBS || [], art = P.length ? P[(x[0] * 7919) % P.length] : "";
  return `<a class="ep soon" data-n="${x[0]}" href="${wh(W, `w/${x[0]}`)}" data-nav data-q="${esc(`${x[0]} ${x[2]} ${x[3] || ""} ${x[5] || ""}`.toLowerCase())}">
      <span class="ethumb real" style="${art ? `background-image:url('${String(art).replace(/'/g, "%27")}')` : ""}"><span class="esoon">${tr("Coming soon", "जल्द आ रहा है")}</span></span>
      <span class="einfo"><span class="etop"><span class="en">${x[0]}</span></span>
        <b class="et">${esc(x[2])}</b>
        ${x[5] ? `<span class="edev">${esc(x[5])}</span>` : ""}
        <span class="emeta">${x[4] ? `${x[4]} ${x[4] === 1 ? "sher" : "shers"}` : ""}</span>
        <span class="row ereqs"><span class="btn sm gold">${tr("Read it now", "अभी पढ़ें")}</span><button class="btn sm ghost ereq" data-askwork="${esc(W.id)}|${x[0]}|${esc(x[2])}" data-nav>${tr("Request the episode", "एपिसोड माँगें")}</button></span></span>
      ${x[3] ? `<span class="ed">${esc(x[3])}</span>` : ""}</a>`;
}
// "Request" on a coming-soon work: a note to the team through the help chat, once per work on this device.
document.addEventListener("click", async (ev) => {
  const b = ev.target.closest("[data-askwork]"); if (!b) return;
  ev.preventDefault(); ev.stopPropagation();
  const [tid, n, name] = b.dataset.askwork.split("|"); const t = byId(tid);
  if (!S.user) { toast(tr("Sign in to request an episode.", "एपिसोड माँगने के लिए साइन इन करें।")); location.hash = "#signin"; return; }
  let asked = []; try { asked = JSON.parse(localStorage.getItem("askedWorks") || "[]"); } catch { /* storage off */ }
  if (asked.includes(`${tid}|${n}`)) { toast(tr("You've already asked for this one. Thank you!", "आप ये पहले ही माँग चुके हैं। शुक्रिया!")); return; }
  b.disabled = true;
  try {
    await api.supportSend(`Episode request: ${t?.title || tid} · Episode ${n} · ${name}`, "", { name: S.user?.name || "", premium: !!S.premium });
    asked.push(`${tid}|${n}`); try { localStorage.setItem("askedWorks", JSON.stringify(asked.slice(-200))); } catch { /* storage off */ }
    b.textContent = tr("Requested ✓", "माँग लिया ✓"); toast(tr("Thanks! Your request has reached the team.", "शुक्रिया! आपकी माँग टीम तक पहुँच गई।"));
  } catch { b.disabled = false; toast(tr("Couldn't send the request. Try again.", "माँग नहीं भेजी जा सकी। फिर कोशिश करें।")); }
});
// Ghalib's world: one section nav shared by the series page, life story, people and pictures.
const worldNav = (on, W = WG) => `<nav class="stabs" aria-label="${esc(W.label)}">${[["chapters", `#t/${W.id}`, tr("Chapters", "अध्याय")], ["life", wh(W, "life"), tr("Life story", "जीवन कथा")], ["people", wh(W, "people"), tr("People", "लोग")], ["pictures", wh(W, "pictures"), tr("Pictures", "तस्वीरें")]].map(([k, h, l]) => `<a href="${h}" class="${on === k ? "on" : ""}" data-nav${on === k ? ' aria-current="page"' : ""}>${l}</a>`).join("")}${langSwitch()}</nav>`;
// Reading language for the Ghalib pages (English or Hindi), remembered on this device.
const tr = (en, hi) => (S.rlang === "hi" && hi ? hi : en);
const pf = (p, k) => (S.rlang === "hi" && p[k + "_hi"]) || p[k];
const langSwitch = () => `<span class="rlang" role="group" aria-label="Reading language"><button class="${S.rlang !== "hi" ? "on" : ""}" data-rlang="en" data-nav>EN</button><button class="${S.rlang === "hi" ? "on" : ""}" data-rlang="hi" data-nav>हिं</button></span>`;
// Episode number → the people who come up in it.
const peopleIn = (n, W = WG) => { if (!W.PEOPLE) return []; if (!W.pep) { W.pep = new Map(); for (const p of W.PEOPLE) for (const [m] of p.eps) { const k = Number(m); if (!W.pep.has(k)) W.pep.set(k, []); W.pep.get(k).push(p); } } return W.pep.get(Number(n)) || []; };
const faces = (n, max = 4, W = WG) => { const ps = peopleIn(n, W); if (!ps.length) return "";
  return `<span class="efaces" aria-label="People in this episode: ${esc(ps.map((p) => p.name).join(", "))}">${ps.slice(0, max).map((p) => `<i style="background-image:url('${esc(p.img)}')" title="${esc(p.name)}"></i>`).join("")}${ps.length > max ? `<em>+${ps.length - max}</em>` : ""}</span>`; };
// Wide (16:9) Ghalib episodes whose bottom title line is too long for the frame: the player redraws it to fit.
const GH_FOOT = {"126": "दर्द से मेरे है तुझ को बे-क़रारी हाए हाए   ·   Dard Se Mere Hai Tujh Ko Beqarari   ·   Mirza Ghalib", "127": "मुद्दत हुई है यार को मेहमाँ किए हुए   ·   Muddat Hui Hai Yaar Ko Mehman Kiye   ·   Mirza Ghalib", "133": "ज़ोफ़-ए-जुनूँ को वक़्त-ए-तपिश दर भी दूर था   ·   Aaina Dekh Apna Sa Munh Le Ke   ·   Mirza Ghalib", "147": "इशरत-ए-क़तरा है दरिया में फ़ना हो जाना   ·   Ishrat-e-Qatra Hai Dariya Mein Fana   ·   Mirza Ghalib", "161": "सादगी पर उस की मर जाने की हसरत दिल में है   ·   Sadgi Par Us Ki Mar Jaane Ki Hasrat   ·   Mirza Ghalib", "175": "और तो रखने को हम दह्र में क्या रखते थे   ·   Zindagi Apni Jab Is Shakl Se Guzri   ·   Mirza Ghalib", "191": "घर जब बना लिया तिरे दर पर कहे बग़ैर   ·   Ghar Jab Bana Liya Tere Dar Par   ·   Mirza Ghalib", "194": "हुई ताख़ीर तो कुछ बाइस-ए-ताख़ीर भी था   ·   Hui Taakhir To Kuchh Bais-e-Taakhir   ·   Mirza Ghalib", "197": "हुस्न-ए-मह गरचे ब-हंगाम-ए-कमाल अच्छा है   ·   Hum Ko Maloom Hai Jannat Ki Haqiqat   ·   Mirza Ghalib", "199": "न था कुछ तो ख़ुदा था कुछ न होता तो ख़ुदा होता   ·   Na Tha Kuchh To Khuda Tha   ·   Mirza Ghalib", "201": "ये न थी हमारी क़िस्मत कि विसाल-ए-यार होता   ·   Ye Na Thi Hamari Qismat   ·   Mirza Ghalib", "212": "लाज़िम था कि देखो मिरा रस्ता कोई दिन और   ·   Lazim Tha Ki Dekho Mera Rasta   ·   Mirza Ghalib", "213": "है बस-कि हर इक उन के इशारे में निशाँ और   ·   Hain Aur Bhi Duniya Mein Sukhanwar   ·   Mirza Ghalib", "215": "नुक्ता-चीं है ग़म-ए-दिल उस को सुनाए न बने   ·   Nukta-Cheen Hai Gham-e-Dil   ·   Mirza Ghalib", "225": "दर-ख़ुर-ए-क़हर-ओ-ग़ज़ब जब कोई हम सा न हुआ   ·   Dar-Khur-e-Qahr-o-Ghazab   ·   Mirza Ghalib", "231": "नहीं कि मुझ को क़यामत का ए'तिक़ाद नहीं   ·   Nahin Ki Mujh Ko Qayamat Ka   ·   Mirza Ghalib"};
// "About this episode" in the player. Everything opens inside the same sheet (the episode keeps playing above it),
// with a short intro and a "Back" to the summary; "Read more" leaves for the full page and offers a way back to the episode.
async function aboutEpisode(ep, view = "main", W = WG) {
  if (!ep) return "";
  const [L, Pc] = await Promise.all([W.life(), W.pics(), loadWorld(W)]);
  const x = L.EPISODE_TIMES.find((y) => Number(y.n) === Number(ep.n)); const t = byId(W.id);
  const m = x ? chapterMeta(t, x.ch) || {} : {};
  const ps = peopleIn(ep.n, W), pics = Pc.PICTURES.filter((q) => q.eps.includes(Number(ep.n)));
  const more = (h, l) => `<button class="btn gold sm" data-pnav="${esc(h)}">${l} ›</button>`;
  const back = `<button class="abtback" data-pview="main">‹ ${tr("Back", "वापस")}</button>`;
  const leaveNote = `<p class="abtnote">${tr("The full page opens outside the player. A “Back to episode” button there brings you right back to this moment.", "पूरा पेज प्लेयर के बाहर खुलेगा। वहाँ “एपिसोड पर वापस” बटन आपको ठीक इसी पल पर लौटा देगा।")}</p>`;
  if (view.startsWith("person:")) {
    const p = W.PEOPLE.find((q) => q.id === view.slice(7)); if (!p) return back;
    return `<div class="abt">${back}
      <div class="abtphero" style="background-image:url('${esc(p.img)}')"></div>
      <span class="ptag">${esc(pf(p, "tag"))}</span><h3 class="abth">${esc(p.name)}</h3><p class="pdev">${esc(p.dev)}${p.yrs ? ` <span>· ${esc(p.yrs)}</span>` : ""}</p>
      <p class="abti">${esc(pf(p, "intro"))}</p>
      <p class="small">${tr(`Comes up in ${p.eps.length} episode${p.eps.length === 1 ? "" : "s"}`, `${p.eps.length} एपिसोड में ज़िक्र`)}</p>
      <div class="row">${more(wh(W, `people/${p.id}`), tr("Read more about them", "इनके बारे में और पढ़ें"))}</div>${leaveNote}</div>`;
  }
  if (view === "chapter" && x) {
    const ms = L.MILESTONES.filter((q) => String(q.ch) === String(x.ch));
    return `<div class="abt">${back}
      <div class="abtphero" style="background-image:url('${esc(m.img || "")}')"></div>
      <span class="eyebrow">${tr("Chapter", "अध्याय")} ${esc(x.ch)}${m.yrs ? ` · ${esc(m.yrs)}` : ""}</span><h3 class="abth dev">${esc(m.dev || "")}</h3><p class="pdev">${esc(m.en || "")}</p>
      <p class="abti">${esc(m.text || "")}</p>
      ${ms.length ? `<ol class="crtime sm">${ms.slice(0, 4).map((q) => `<li><b>${q.y}</b><span>${esc(pf(q, "t"))}</span></li>`).join("")}</ol>` : ""}
      <div class="row">${more(`#t/${W.id}/c${x.ch}`, tr("Read the whole chapter", "पूरा अध्याय पढ़ें"))}</div>${leaveNote}</div>`;
  }
  if (view === "life" && x) {
    const y = x.y0 || 0; const all = L.MILESTONES;
    let k = all.findIndex((q) => q.y > y); if (k < 0) k = all.length;
    const near = all.slice(Math.max(0, k - 2), k + 2);
    return `<div class="abt">${back}
      <span class="eyebrow">${tr("Where this episode sits in his life", "उनकी ज़िंदगी में ये एपिसोड कहाँ है")}</span>
      <h3 class="abth">${esc(x.y || "")}</h3>
      <ol class="crtime sm">${near.map((q) => `<li${q.y <= y && (all[all.indexOf(q) + 1]?.y ?? 9999) > y ? ' class="now"' : ""}><b>${q.y}</b><span>${esc(pf(q, "t"))}</span></li>`).join("")}</ol>
      <div class="row">${more(wh(W, `life/${x.ch}`), tr("Open his whole life story", "पूरी जीवन कथा खोलें"))}</div>${leaveNote}</div>`;
  }
  if (view === "pictures") {
    return `<div class="abt">${back}
      <span class="eyebrow">${tr("Pictures in this episode", "इस एपिसोड की तस्वीरें")}</span>
      ${pics.length ? `<div class="abtpl">${pics.map((q) => `<figure><img src="${W.picDir}/${esc(q.id)}.jpg" alt="" loading="lazy"><figcaption><b>${esc(q.t)}</b><span>${esc([q.by, q.when].filter(Boolean).join(" · "))}</span><em>${esc(q.why)}</em></figcaption></figure>`).join("")}</div>`
        : `<p class="abti">${tr(...W.txt.picHow)}</p>`}
      <div class="row">${more(wh(W, "pictures"), tr("See every picture in the series", "सीरीज़ की सारी तस्वीरें देखें"))}</div>${leaveNote}</div>`;
  }
  return `<div class="abt">
    ${x ? `<p class="abtch"><span class="eyebrow">${tr("Chapter", "अध्याय")} ${esc(x.ch)}${x.y ? ` · ${esc(x.y)}` : ""}</span><b>${esc(m.dev || "")}</b> ${esc(m.en || "")}</p>` : ""}
    ${x ? x.items.map((i) => i.k === "g" ? (i.t ? `<p class="abti">${tr("Ghazal", "ग़ज़ल")} · “${esc(i.t)}”</p>` : "") : i.k === "Z" ? `<p class="abti">${tr("Chapter opening: the poet tells this part of his life in his own words.", "अध्याय की शुरुआत: शायर अपनी ज़िंदगी का ये हिस्सा अपनी ज़बानी सुनाते हैं।")}</p>` : `<p class="abti"><b>${i.k === "K" ? `${tr("Letter", "ख़त")}${i.to ? " · " + esc(i.to) : ""}` : tr("Story", "क़िस्सा")}: ${esc(i.t)}</b><br>${esc(i.s || "")}</p>`).join("") : ""}
    ${ps.length ? `<h4>${tr("People in this episode", "इस एपिसोड के लोग")}</h4><div class="abtppl">${ps.map((p) => `<button class="abtp" data-pview="person:${esc(p.id)}"><i style="background-image:url('${esc(p.img)}')"></i><span><b>${esc(p.name)}</b><small>${esc(pf(p, "tag"))}</small></span><em aria-hidden="true">›</em></button>`).join("")}</div>` : ""}
    <h4>${tr("Know more", "और जानें")}</h4>
    <div class="abtmore">
      ${x ? `<button data-pview="chapter"><b>${tr("This chapter", "यह अध्याय")}</b><small>${esc(m.en || "")}</small></button><button data-pview="life"><b>${tr("In his life", "उनकी ज़िंदगी में")}</b><small>${esc(x.y || "")}</small></button>` : ""}
      <button data-pview="pictures"><b>${tr("Pictures", "तस्वीरें")}</b><small>${pics.length ? tr(`${pics.length} in this episode`, `इस एपिसोड में ${pics.length}`) : tr("How they're chosen", "कैसे चुनी गईं")}</small></button>
    </div></div>`;
}
// "Ghalib's world": the people in his life and in his verse, each linked to the episodes where they come up.
const KIND = { g: "ghazal", K: "letter", Q: "story", Z: "chapter opening" };
const shortName = (p) => (p.name.match(/‘(.+)’/) || [])[1] || p.name.replace(/^(Nawab|Munshi|Hakim|Maulvi|Mufti|Mirza|Khwaja|Chaudhri|Shaikh) /, "");
function peopleRail() {
  const top = ["zafar", "zauq", "umrao", "tafta", "majrooh", "rampur", "bedil", "mir", "azurda", "shefta", "haqir", "arif", "momin", "majnun", "farhad", "khizr"];
  const list = top.map((id) => PEOPLE.find((p) => p.id === id)).filter(Boolean);
  return `<section class="rail"><div class="rail-h"><h2>Ghalib's world · people in his life</h2><a href="#people" data-nav>See all ${PEOPLE.length}</a></div>
    <div class="rowwrap"><button class="rarr l" data-scroll="-1" aria-label="Scroll left" tabindex="-1">‹</button>
    <div class="track ppl">${list.map((p) => `<a class="pface" href="#people/${esc(p.id)}" data-nav aria-label="${esc(p.name)}, ${esc(p.tag)}"><span class="pimg" style="background-image:url('${esc(p.img)}')"></span><b>${esc(shortName(p))}</b><small>${esc(pf(p, "tag"))}</small></a>`).join("")}
    <a class="pface more" href="#people" data-nav><span class="pimg">→</span><b>Everyone</b><small>${PEOPLE.length} people</small></a></div>
    <button class="rarr r" data-scroll="1" aria-label="Scroll right" tabindex="-1">›</button></div></section>`;
}
async function vPeople(sel, W = WG) {
  await loadWorld(W); const PEOPLE = W.PEOPLE, PEOPLE_GROUPS = W.GROUPS;
  if (sel) return vPerson(sel, W);
  const g = S.pgroup || "all";
  const shown = PEOPLE.filter((p) => g === "all" || p.g === g);
  const card = (p) => `<a class="gwcard" href="${wh(W, "people/")}${esc(p.id)}" data-nav id="p-${esc(p.id)}">
      <span class="pcimg" style="background-image:url('${esc(p.img)}')"><span class="ptag">${esc(pf(p, "tag"))}</span></span>
      <span class="pcbody"><b class="pname">${esc(p.name)}</b><span class="pdev">${esc(p.dev)}${p.yrs ? ` <span>· ${esc(p.yrs)}</span>` : ""}</span>
        <span class="pintro">${esc(pf(p, "intro"))}</span>
        <span class="pcfoot">${p.eps.length ? tr(`${p.eps.length} episode${p.eps.length === 1 ? "" : "s"}`, `${p.eps.length} एपिसोड`) : tr("Not in an episode yet", "अभी किसी एपिसोड में नहीं")} ›</span></span></a>`;
  return `<section class="ppage">${worldNav("people", W)}
    <h1>${tr(...W.txt.world)}</h1>
    <p class="plead">${tr(...W.txt.peopleLead)}</p>
    <div class="chips" role="group" aria-label="Show">${[["all", tr("Everyone", "सब")], ...PEOPLE_GROUPS.map(([k, l, h]) => [k, tr(l, h)])].map(([k, l]) => `<button class="chip ${g === k ? "on" : ""}" data-pgroup="${k}" data-nav>${esc(l)}</button>`).join("")}</div>
    ${PEOPLE_GROUPS.filter(([k]) => shown.some((p) => p.g === k)).map(([k, l, h]) => `<h2 class="pgh">${esc(tr(l, h))}</h2><div class="pgrid">${shown.filter((p) => p.g === k).map(card).join("")}</div>`).join("")}
    <p class="small pnote">${tr(...W.txt.peopleNote)}</p>
  </section>`;
}
// One person's page: who they were, their place in his life, the people around them, and every episode they come up in.
async function vPerson(id, W = WG) {
  await loadWorld(W); const PEOPLE = W.PEOPLE, PEOPLE_GROUPS = W.GROUPS;
  const p = PEOPLE.find((x) => x.id === id); if (!p) return empty("We couldn't find that person.", `<a class="btn ghost" href="${wh(W, "people")}">${esc(W.txt.world[0])}</a>`);
  const [L, eps] = await Promise.all([W.life(), episodesOf(W.id).catch(() => [])]);
  const byN = new Map(eps.map((e) => [Number(e.n), e])); const T = new Map(L.EPISODE_TIMES.map((x) => [Number(x.n), x]));
  const cs = chapOf(p, byN).sort((a, b) => a - b);
  const grp = PEOPLE_GROUPS.find(([k]) => k === p.g) || [];
  const ms = L.MILESTONES.filter((m) => m.p.includes(p.id));
  const linked = p.links.map((l) => PEOPLE.find((x) => x.id === l)).filter(Boolean);
  const also = PEOPLE.filter((x) => x.links.includes(p.id) && !p.links.includes(x.id));
  const face = (x) => `<a class="pface" href="${wh(W, "people/")}${esc(x.id)}" data-nav><span class="pimg" style="background-image:url('${esc(x.img)}')"></span><b>${esc(shortName(x))}</b><small>${esc(pf(x, "tag"))}</small></a>`;
  const KD = { g: tr("ghazal", "ग़ज़ल"), K: tr("letter", "ख़त"), Q: tr("story", "क़िस्सा"), Z: tr("chapter opening", "अध्याय की शुरुआत") };
  const row = ([n, k]) => { const e = byN.get(Number(n)); if (!e) return ""; const x = T.get(Number(n));
    return `<button class="prow" data-play="${esc(W.id)}" data-ep="${esc(e.id)}" data-nav><span class="prn">Ep ${n}</span><span><b>${esc(e.name || "")}</b><small>${esc(KD[k] || "")}${x?.y ? ` · ${esc(x.y)}` : ""} · ${tr("Chapter", "अध्याय")} ${esc(e.chapter || x?.ch || "")}</small></span><span class="prplay" aria-hidden="true">▶</span></button>`; };
  const i = PEOPLE.indexOf(p), prev = PEOPLE[i - 1], next = PEOPLE[i + 1];
  return `<section class="ppage person">${worldNav("people", W)}
    <div class="phero"><div class="phimg" style="background-image:url('${esc(p.img)}')"></div>
      <div class="phbody"><a class="chback" href="${wh(W, "people")}" data-nav>‹ ${tr(...W.txt.world)}${grp[1] ? " · " + esc(tr(grp[1], grp[2])) : ""}</a>
        <span class="ptag">${esc(pf(p, "tag"))}</span><h1>${esc(p.name)}</h1><p class="pdev">${esc(p.dev)}${p.yrs ? ` <span>· ${esc(p.yrs)}</span>` : ""}</p>
        <small class="pcap2">${tr("Picture", "तस्वीर")}: ${esc(p.pic)}</small></div></div>
    <div class="pcols"><div>
      <p class="pintro big">${esc(pf(p, "intro"))}</p>
      ${pf(p, "more") ? `<p class="pmore">${esc(pf(p, "more"))}</p>` : ""}
      ${ms.length ? `<h3 class="crh">${tr("In his life", "ज़िंदगी में")}</h3><ol class="crtime">${ms.map((m) => `<li><b>${m.y}</b><span>${esc(pf(m, "t"))}</span></li>`).join("")}</ol>` : ""}
      ${cs.length ? `<p class="plinks"><span>${tr("In the chapters", "इन अध्यायों में")}</span>${cs.map((c) => `<a href="#t/${esc(W.id)}/c${esc(c)}" data-nav>${esc(c)}. ${esc((chapterMeta(byId(W.id), c) || {}).en || "")}</a>`).join("")}</p>` : ""}
      ${p.src?.length ? `<p class="psrc">${tr("Sources", "स्रोत")}: ${p.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}</p>` : ""}
    </div><div>
      <h3 class="crh">${p.eps.length ? tr(`Comes up in ${p.eps.length} episode${p.eps.length === 1 ? "" : "s"}`, `${p.eps.length} एपिसोड में ज़िक्र`) : tr("Not in an episode yet", "अभी किसी एपिसोड में नहीं")}</h3>
      <div class="prows">${p.eps.map(row).join("")}</div>
    </div></div>
    ${linked.length || also.length ? `<h3 class="crh">${tr("Connected people", "जुड़े हुए लोग")}</h3><div class="track ppl crppl">${[...linked, ...also].map(face).join("")}</div>` : ""}
    <nav class="chnav">${prev ? `<a class="chmini prev" href="${wh(W, "people/")}${esc(prev.id)}" data-nav><span class="chmimg" style="background-image:url('${esc(prev.img)}')"></span><span><span class="small">‹ ${tr("Previous", "पिछला")}</span><b>${esc(prev.name)}</b></span></a>` : "<span></span>"}${next ? `<a class="chmini next" href="${wh(W, "people/")}${esc(next.id)}" data-nav><span class="chmimg" style="background-image:url('${esc(next.img)}')"></span><span><span class="small">${tr("Next", "अगला")} ›</span><b>${esc(next.name)}</b></span></a>` : "<span></span>"}</nav>
  </section>`;
}
// Reading for a Ghalib chapter: his own telling (the chapter opening), the year-by-year events, and the people in it.
const chapOf = (p, epsByN) => [...new Set(p.eps.map(([n]) => epsByN.get(Number(n))?.chapter).filter(Boolean).map(String))];
async function fillChapterRead() {
  const host = $("#chread"); if (!host) return;
  const cn = host.dataset.ch; const W = worldOf(host.dataset.title) || WG; await loadWorld(W); const PEOPLE = W.PEOPLE;
  const [L, eps] = await Promise.all([W.life(), episodesOf(W.id).catch(() => [])]); if (!host.isConnected) return;
  const byN = new Map(eps.map((e) => [Number(e.n), e]));
  const ms = L.MILESTONES.filter((m) => String(m.ch) === cn);
  const ppl = PEOPLE.filter((p) => chapOf(p, byN).includes(cn));
  const txt = L.CHAPTER_READ[cn] || "";
  host.innerHTML = `<div class="deps-h"><h2>${tr("Read this chapter", "यह अध्याय पढ़ें")}</h2><a class="small" href="${wh(W, "life/")}${esc(cn)}" data-nav>${tr("Year by year, with every episode", "साल-दर-साल, हर एपिसोड के साथ")} ›</a></div>
    <div class="crgrid">
      ${txt ? `<article class="crtell"><span class="eyebrow">${tr(...W.txt.words)}</span>${txt.split("\n").map((l) => `<p>${esc(l)}</p>`).join("")}</article>` : ""}
      ${ms.length ? `<ol class="crtime">${ms.map((m) => `<li><b>${m.y}</b><span>${esc(pf(m, "t"))}</span></li>`).join("")}</ol>` : ""}
    </div>
    ${ppl.length ? `<h3 class="crh">${tr("People in this chapter", "इस अध्याय के लोग")}</h3><div class="track ppl crppl">${ppl.map((p) => `<a class="pface" href="${wh(W, "people/")}${esc(p.id)}" data-nav><span class="pimg" style="background-image:url('${esc(p.img)}')"></span><b>${esc(shortName(p))}</b><small>${esc(pf(p, "tag"))}</small></a>`).join("")}</div>` : ""}`;
}
// Ghalib's life year by year: the events, and under each chapter every episode in order with its year and contents.
async function vLife(only, W = WG) {
  await Promise.all([loadWorld(W), loadLineup(W)]); const PEOPLE = W.PEOPLE;
  const [L, eps] = await Promise.all([W.life(), episodesOf(W.id).catch(() => [])]);
  const t = byId(W.id); const byN = new Map(eps.map((e) => [Number(e.n), e]));
  const chs = SERIES_CHAPTERS[W.id] ? Object.keys(SERIES_CHAPTERS[W.id]) : (t?.chapters || []).map((c) => String(c.n));
  const pname = (id) => { const p = PEOPLE.find((x) => x.id === id); return p ? `<a href="${wh(W, "people/")}${esc(id)}" data-nav>${esc(shortName(p))}</a>` : ""; };
  const epLine = (x) => { const e = byN.get(x.n); if (!e) return "";
    return `<li class="lfep${x.n === hereN ? " here" : ""}"${x.n === hereN ? ' id="lfhere"' : ""}>${x.n === hereN ? `<span class="lfyou">${tr("You are here", "आप यहाँ हैं")}</span>` : ""}<button class="epchip" data-play="${esc(W.id)}" data-ep="${esc(e.id)}" data-nav>Ep ${x.n}<small>${esc(x.y || "")}</small></button>
      <div><b>${esc(x.name || e.name || "")}</b>${x.items.map((i) => i.k === "g" ? (i.t ? `<p>Ghazal · ${esc(i.t)}</p>` : "") : i.k === "Z" ? `<p><span class="lfk">${tr("Chapter opening", "अध्याय की शुरुआत")}</span></p>` : `<p><span class="lfk">${i.k === "K" ? `Letter${i.to ? " to " + esc(i.to) : ""}` : "Story"}</span> ${esc(i.t)}. ${esc(i.s || "")}</p>`).join("")}</div></li>`; };
  const block = (cn) => { const m = chapterMeta(t, cn) || {};
    const mine = L.EPISODE_TIMES.filter((x) => String(x.ch) === cn); const isHere = hereCh === cn;
    return `<section class="lfch" id="life-${esc(cn)}"><div class="lfhead" style="${m.img ? `background-image:url('${esc(m.img)}')` : ""}"><span class="eyebrow">Chapter ${esc(cn)}${m.yrs ? ` · ${esc(m.yrs)}` : ""}</span><h2>${esc(m.dev || "")}</h2><p>${esc(m.en || "")}</p></div>
      <ol class="crtime">${L.MILESTONES.filter((x) => String(x.ch) === cn).map((x) => `<li><b>${x.y}</b><span>${esc(pf(x, "t"))}${x.p.length ? `<small class="lfp">${x.p.map(pname).join("")}</small>` : ""}</span></li>`).join("")}</ol>
      ${mine.length ? `<details class="lfeps"${only === cn || (!only && isHere) ? " open" : ""}><summary data-nav>${tr(`All ${mine.length} episodes of this chapter, in order`, `इस अध्याय के सारे ${mine.length} एपिसोड, क्रम से`)}${isHere ? ` · <span class="lfhere">${tr("you are here", "आप यहाँ हैं")}</span>` : ""}</summary><ol>${mine.map(epLine).join("")}</ol></details>` : ""}
      ${L.CHAPTER_READ?.[cn] && W.dyn ? `<article class="crtell"><span class="eyebrow">${tr(...W.txt.words)}</span>${L.CHAPTER_READ[cn].split("\n").map((l) => `<p>${esc(l)}</p>`).join("")}</article>` : ""}
      <a class="small" href="#t/${esc(W.id)}/c${esc(cn)}" data-nav>${(() => { const n = W.LINEUP ? W.LINEUP.filter((x) => String(x[1]) === cn).length : 0; return !mine.length && n ? tr(`See the ${n} ${kindsFor(W, cn)[n === 1 ? 0 : 1]} of this chapter`, `इस अध्याय के ${n} कलाम देखें`) : tr(`Open chapter ${cn}`, `अध्याय ${cn} खोलें`); })()} ›</a></section>`; };
  const here = S.progress[W.id]; const hereN = here ? Number(here.n || byN.get(Number(here.n))?.n) : 0;
  const hereCh = hereN ? String(L.EPISODE_TIMES.find((x) => x.n === hereN)?.ch || "") : "";
  return `<section class="ppage lfpage">${worldNav("life", W)}
    <h1>${tr(...W.txt.lifeTitle)}</h1>
    <p class="plead">${tr(...W.txt.lifeLead)}${hereN ? ` <a href="${wh(W, "life/")}${esc(hereCh)}" data-nav>${tr(`You are at episode ${hereN}`, `आप एपिसोड ${hereN} पर हैं`)} ›</a>` : ""}</p>
    <div class="chips" role="group" aria-label="Chapters">${chs.map((cn) => `<a class="chip" href="${wh(W, "life/")}${esc(cn)}" data-nav>${esc(cn)}. ${esc((chapterMeta(t, cn) || {}).en || "")}</a>`).join("")}</div>
    ${chs.map(block).join("")}</section>`;
}
// Every picture used in the series: what it shows, by whom and when, why it is used, and the episodes it appears in.
async function vPictures(sel, W = WG) {
  const { PICTURES } = await W.pics();
  const eps = await episodesOf(W.id).catch(() => []); const byN = new Map(eps.map((e) => [Number(e.n), e]));
  const groups = [...new Set(PICTURES.map((x) => x.grp))];
  const g = S.picgroup || "all";
  const card = (x) => `<article class="gpic" id="pic-${esc(x.id)}">
      <img src="${W.picDir}/${esc(x.id)}.jpg" alt="${esc(x.t)}" loading="lazy">
      <div><b>${esc(x.t)}</b><p class="small">${[x.by, x.when].filter(Boolean).map(esc).join(" · ")}${x.lic ? ` · ${esc(x.lic)}` : ""}</p>
        <p class="pwhy">${esc(x.why)}</p>
        ${x.eps.length ? `<div class="peps">${x.eps.map((n) => { const e = byN.get(Number(n)); return e ? `<button class="epchip" data-play="${esc(W.id)}" data-ep="${esc(e.id)}" data-nav>Ep ${n}</button>` : ""; }).join("")}</div>` : ""}
        <a class="small" href="${esc(x.src)}" target="_blank" rel="noopener">Source: Wikimedia Commons ↗</a></div></article>`;
  const shown = PICTURES.filter((x) => g === "all" || x.grp === g);
  return `<section class="ppage">${worldNav("pictures", W)}
    <h1>${tr("Pictures in the series", "सीरीज़ की तस्वीरें")}</h1>
    <p class="plead">${esc(W.txt.picLead(PICTURES.length))}</p>
    <div class="chips" role="group" aria-label="Show">${[["all", "All"], ...groups.map((x) => [x, x])].map(([k, l]) => `<button class="chip ${g === k ? "on" : ""}" data-picgroup="${esc(k)}" data-nav>${esc(l)}</button>`).join("")}</div>
    ${groups.filter((k) => shown.some((x) => x.grp === k)).map((k) => `<h2 class="pgh">${esc(k)}</h2><div class="gpicgrid">${shown.filter((x) => x.grp === k).map(card).join("")}</div>`).join("")}
  </section>`;
}
// After "Read more" from the player: a button on every page that goes back to the same moment of the episode.
function backPill(r) {
  $("#backpill")?.remove();
  const b = S.back; if (!b || Date.now() - b.at > 7.2e6 || r === "admin") return;
  const mm = Math.floor((b.pos || 0) / 60), ss = String((b.pos || 0) % 60).padStart(2, "0");
  const el = document.createElement("div"); el.id = "backpill"; el.className = "backpill";
  el.innerHTML = `<button class="bpgo" data-backgo data-nav><span aria-hidden="true">▶</span><span><b>${tr("Back to episode", "एपिसोड पर वापस")} ${esc(b.n || "")}</b><small>${tr("from", "यहाँ से")} ${mm}:${ss}${b.name ? " · " + esc(b.name) : ""}</small></span></button><button class="bpx" data-backx aria-label="${tr("Dismiss", "हटाएँ")}" data-nav>×</button>`;
  document.body.append(el);
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-backx]")) { S.back = null; store.set("backTo", null); $("#backpill")?.remove(); return; }
  if (e.target.closest("[data-backgo]")) { const b = S.back; S.back = null; store.set("backTo", null); $("#backpill")?.remove(); if (b) play(b.titleId, b.epId, false, false, b.pos || 0); }
});
// Search: people from Ghalib's world whose names match.
function peopleHits(q) {
  const k = String(q || "").toLowerCase().trim(); if (k.length < 3) return "";
  const hits = PEOPLE.filter((p) => `${p.name} ${p.dev} ${p.tag}`.toLowerCase().includes(k)).slice(0, 8);
  return hits.length ? `<h2 class="rowh">${tr("People in Ghalib's world", "ग़ालिब की दुनिया के लोग")}</h2><div class="track ppl crppl">${hits.map((p) => `<a class="pface" href="#people/${esc(p.id)}" data-nav><span class="pimg" style="background-image:url('${esc(p.img)}')"></span><b>${esc(shortName(p))}</b><small>${esc(pf(p, "tag"))}</small></a>`).join("")}</div>` : "";
}
// Continue watching: exactly where they stopped, episode number and name, and the time left.
function contLine(t, p) {
  const name = String(p.name || "").trim();
  const ep = t.kind === "movie" ? "" : `Ep ${p.n || 1}${name && !/^(Episode|Ep\.?)\s*\d+$/i.test(name) ? " · " + name : ""}`;
  const left = p.dur && p.pos ? Math.max(0, Math.round((p.dur - p.pos) / 60)) : 0;
  return `<span class="cont-ep"${!name && ep ? ` data-contname="${esc(t.id)}" data-ep="${esc(p.epId || "")}" data-n="${esc(p.n || 1)}"` : ""}>${esc(ep)}</span>${left ? `<span class="cont-left">${left < 1 ? "Less than a minute" : left + " min"} left</span>` : ""}`;
}
function rail(title, items, { shape = "tall", sub = "", more = "", cont = false } = {}) {
  if (!items.length) return "";
  return `<section class="rail"><div class="rail-h"><h2>${title}</h2>${more ? `<a href="${more}" data-nav>See all</a>` : `<span>${sub}</span>`}</div>
    <div class="rowwrap"><button class="rarr l" data-scroll="-1" aria-label="Scroll left" tabindex="-1">‹</button>
    <div class="track ${shape}"${cont ? ' id="contTrack"' : ""}>${items.map((t) => tile(t, shape, cont)).join("")}</div>
    <button class="rarr r" data-scroll="1" aria-label="Scroll right" tabindex="-1">›</button></div></section>`;
}
// Ten picks with big rank numbers, like a streaming "Top 10" row (an editorial list, set by the order in Admin).
function top10(items) {
  if (items.length < 5) return "";
  return `<section class="rail"><div class="rail-h"><h2>Top 10 picks on Lifeofline</h2><span>Chosen by our team</span></div>
    <div class="rowwrap"><button class="rarr l" data-scroll="-1" aria-label="Scroll left" tabindex="-1">‹</button>
    <div class="track top10">${items.slice(0, 10).map((t, i) => `<div class="rank"><span class="num" aria-hidden="true">${i + 1}</span>${tile(t, "tall")}</div>`).join("")}</div>
    <button class="rarr r" data-scroll="1" aria-label="Scroll right" tabindex="-1">›</button></div></section>`;
}
const chips = () => `<div class="chips" role="group" aria-label="Language">${["All", ...LANGS.filter((l) => visible().some((t) => t.lang === l))].map((l) => `<button class="chip ${S.lang === l ? "on" : ""}" data-lang="${esc(l)}" data-nav>${l === "All" ? "All languages" : esc(l)}</button>`).join("")}</div>`;
const empty = (msg, cta = "") => `<div class="empty"><p>${msg}</p>${cta}</div>`;

/* ---------- views ---------- */
// The 5-second silent animated poster, looping. Still poster instead when the viewer prefers less motion.
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const teaserVideo = (t, cls = "tvid") => calm() ? "" :
  `<video class="${cls}" src="${esc(t.teaser)}" poster="${esc(t.poster || "")}" muted loop autoplay playsinline preload="metadata" aria-hidden="true"></video>`;
const GENRE_RAILS = [
  ["Thrillers and crime", /thriller|crime|mystery|heist|underworld/i],
  ["Family and feel-good", /family|comedy|slice of life|friendship/i],
  ["Romance", /romance|love/i],
  ["Action", /action|war|patriot/i],
  ["Drama", /drama|social|courtroom/i],
];
function vHome() {
  const all = visible();
  if (!all.length) return empty(S.ready ? (S.admin ? "No titles published yet. Add the first one in Admin." : "New titles are on the way. Check back soon.") : `<span class="spin"></span>`, S.admin ? `<a class="btn gold" href="#admin">Open Admin</a>` : "");
  // Demo series play, but they are kept out of the banner, Top 10, "free now" and the counts so they never pass for releases.
  const ready = all.filter((t) => avail(t) && !isDemo(t));
  const R = inLang(ready);
  const demos = inLang(all.filter(isDemo));
  const upcoming = inLang(all.filter((t) => isSoon(t) && !isConcept(t)));
  const concepts = inLang(all.filter(isConcept));
  // Banner: Ghalib Zinda Hai takes centre stage, one slide per chapter, with a house ad (ArtistCart, then SafetyFirst)
  // after every 3 slides. Without the Ghalib title (or in kids mode) it falls back to the titles people can watch now.
  const art = (t) => !!(t.banner || t.poster || t.teaser);
  const pool = [];
  const g = all.find((t) => t.id === GHALIB_HERO);
  const gch = g ? Object.keys(SERIES_CHAPTERS[g.id] || {}).sort((x, y) => x - y) : [];
  const ads = S.kids?.on ? [] : [AC_PROMO, KYC_PROMO];
  const base = gch.length ? gch.map((n) => ({ chap: true, t: g, n, m: chapterMeta(g, n), id: g.id, title: `${g.title} · Chapter ${n}` }))
    : [...new Set([...ready.filter(art), ...all.filter((t) => isSoon(t) && !isConcept(t) && art(t))])].slice(0, 8);
  base.forEach((h, k) => { pool.push(h); if ((k + 1) % 3 === 0 && ads.length && k < base.length - 1) pool.push(ads[(((k + 1) / 3) - 1) % ads.length]); });
  if (pool.length && pool.length < 4 && ads.length) pool.splice(1, 0, ...ads);
  const cont = Object.entries(S.progress).sort((a, b) => b[1].at - a[1].at).map(([id]) => byId(id)).filter(Boolean).filter((t) => visible().includes(t) && avail(t));
  const newest = [...R].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0) || (a.order ?? 999) - (b.order ?? 999));
  const many = R.length >= 8; // collections only once there's enough to fill them without repeating
  const row = (name, list2, opts) => (list2.length >= 3 ? rail(name, list2, opts) : "");
  return `${pool.length ? heroCarousel(pool) : ""}
    ${chips()}
    ${/* [SHER_OF_DAY] */ SHER_OF_DAY ? `<section class="rail" id="sherOfDay" hidden></section>` : "" /* [/SHER_OF_DAY] */}
    ${S.premium ? "" : rail("Watch free now", R.filter(freeNow), { sub: "No plan needed · short ad breaks" })}
    ${rail("Continue watching", cont, { cont: true })}
    <section class="rail" id="ghEpsRail" hidden></section>
    ${byId(GHALIB_HERO) ? peopleRail() : ""}
    ${rail("New on Lifeofline", newest.slice(0, 12))}
    ${many ? "" : rail("Series · demo", demos, { sub: "Fictional animated story cards · free, no ads" })}
    ${top10(ready)}
    ${rail("Reels · short dramas", R.filter((t) => t.kind === "short"), { more: "#reels", sub: "Two-minute episodes" })}
    ${many ? row("Lifeofline Originals", R.filter((t) => t.original && t.kind !== "short"), { shape: "wide" }) : ""}
    ${many ? row("Movies", R.filter((t) => t.kind === "movie"), { shape: "wide", more: "#movies" }) : ""}
    ${many ? row("Web series", R.filter((t) => t.kind === "series"), { shape: "wide", more: "#series" }) : ""}
    ${many ? GENRE_RAILS.map(([name, re]) => row(name, R.filter((t) => re.test(t.genre || "")))).join("") : ""}
    ${many ? LANGS.map((l) => row(`In ${l}`, ready.filter((t) => t.lang === l))).join("") : ""}
    ${R.length ? "" : `<div class="note-strip"><b>New films and series are being added.</b> Check back soon.</div>`}
    ${many ? rail("Demo series", demos, { sub: "Fictional animated story cards · 3 silent 5-second episodes each · free, no ads" }) : ""}
    ${rail("Coming soon", upcoming, { sub: "Release dates where confirmed" })}
    ${S.kids?.on ? "" : slotRail()}
    ${S.premium || S.kids?.on ? "" : planStrip(ready)}`;
}
// The ₹999 yearly plan, explained with what is actually available today.
function planStrip(ready) {
  if (STORE_APP) return ""; // Google Play / App Store apps don't sell Premium or show its price
  const n = ready.length;
  return `<section class="planbox"><div class="pb-main"><div class="price">₹${PRICE}<small> / year</small></div>
      <p>${n ? `${n} title${n === 1 ? "" : "s"} available today. Premium unlocks all of them with no ads, in Full HD, on your phone, computer and TV.` : "Premium unlocks every film and series as it's released, with no ads."} Prices include GST. Cancel anytime.</p>
      <a class="btn gold" href="#plans" data-nav>See plan and FAQ</a></div>
    ${faqHtml(ready, 3)}</section>`;
}
// Full-width banner that rotates through up to 6 titles, playing each one's teaser, like the big streaming apps.
const GHALIB_HERO = "ghalib-zinda-hai";
const AC_PROMO = { promo: true, id: "artistcart", title: "ArtistCart app", link: "https://lifeofline.com", art: "posters/artistcart-promo-v2.jpg",
  eyebrow: "From Lifeofline · ArtistCart app", h1: "Free to work? <em>Get booked.</em>", tag: "Actors · Models · Dancers · Musicians · Crew",
  text: "The app for India's artists. Show makers you're free, get offers, and find castings, auditions and workshops in your city. Production houses and creators can post what they need.",
  go: "Join ArtistCart free", go2: "I'm hiring" };
const KYC_PROMO = { promo: true, id: "safetyfirst", title: "SafetyFirst", link: "https://kyc.lifeofline.com", art: "posters/safetyfirst-promo.jpg", cls: "kyc",
  eyebrow: "From Lifeofline · SafetyFirst", h1: "Before you say yes, <em>check.</em>", tag: "Matrimony · Dating · Jobs · Scams",
  text: "Meeting someone from a matrimony site or a dating app? Check their profile first: identity, employer, education and social accounts, with a trust score. Quick, private, and they aren't told.",
  go: "Check a profile", go2: "How it works" };
function promoSlide(h, i, n) {
  const bg = `background-image:url('${h.art}')`;
  return `<article class="slide promo ${h.cls || ""} ${i === 0 ? "on" : ""}" data-i="${i}" aria-roledescription="slide" aria-label="${i + 1} of ${n}: ${esc(h.title)}" ${i ? 'aria-hidden="true"' : ""}>
      <div class="sbg" style="${bg}"></div>
      <a class="sart" href="${h.link}" target="_blank" rel="noopener" style="${bg};background-size:cover;background-position:center" aria-label="Open ${esc(h.title)}"></a>
      <div class="hshade"></div>
      <div class="hcopy">
        <span class="eyebrow">${esc(h.eyebrow)}</span>
        <h1>${h.h1}</h1>
        <div class="meta"><span class="rating">Free</span><span>${esc(h.tag)}</span></div>
        <p>${esc(h.text)}</p>
        <div class="row">
          <a class="btn gold" href="${h.link}" target="_blank" rel="noopener">${esc(h.go)}</a>
          <a class="btn ghost" href="${h.link}" target="_blank" rel="noopener">${esc(h.go2)}</a>
        </div>
      </div>
    </article>`;
}
// One Ghalib Zinda Hai chapter as a banner slide: the chapter's picture, its Hindustani name and story, and a way in.
function chapterSlide(h, i, n) {
  const { t, m } = h; const img = `url('${String(m.img).replace(/'/g, "%27")}')`;
  const total = Object.keys(SERIES_CHAPTERS[t.id] || {}).length;
  return `<article class="slide chap ${i === 0 ? "on" : ""}" data-i="${i}" aria-roledescription="slide" aria-label="${i + 1} of ${n}: ${esc(t.title)}, chapter ${esc(h.n)}" ${i ? 'aria-hidden="true"' : ""}>
      <div class="sbg wide" style="background-image:${img}"></div>
      <a class="sart mob" href="#t/${esc(t.id)}/c${esc(h.n)}" style="background:#000 ${img} center/cover" aria-label="Open chapter ${esc(h.n)}" data-nav></a>
      <div class="hshade"></div>
      <div class="hcopy">
        <span class="eyebrow">Lifeofline Original · ${esc(t.title)} · Chapter ${esc(h.n)} of ${total}</span>
        <h1 class="hdev">${esc(m.dev)}</h1>
        <div class="meta"><span class="rating">${esc(t.rating || "U")}</span><span class="hen">${esc(m.en)}</span><span>${esc(m.yrs)}</span></div>
        <p>${esc(m.text)}</p>
        <div class="row">
          <a class="btn gold" href="#t/${esc(t.id)}/c${esc(h.n)}" data-nav>▶ Watch chapter ${esc(h.n)}</a>
          <a class="btn ghost" href="#t/${esc(t.id)}" data-nav>ⓘ All chapters</a>
        </div>
      </div>
    </article>`;
}
function heroCarousel(pool) {
  const slide = (h, i) => {
    if (h.promo) return promoSlide(h, i, pool.length);
    if (h.chap) return chapterSlide(h, i, pool.length);
    // A purpose-made 16:9 banner fills the whole slide. The demo series' landscape images are text cards with the
    // poster inside, which get cropped and zoomed when stretched to fill, so those slides use the poster layout.
    const wide = !!h.banner && !isDemo(h);
    const img = wide ? h.banner : h.poster || h.banner;
    const bg = img ? `background-image:url('${String(img).replace(/'/g, "%27")}')` : posterStyle(h);
    return `<article class="slide ${i === 0 ? "on" : ""}" data-i="${i}" aria-roledescription="slide" aria-label="${i + 1} of ${pool.length}: ${esc(h.title)}" ${i ? 'aria-hidden="true"' : ""}>
      <div class="sbg ${wide ? "wide" : ""}" style="${bg}"></div>
      ${wide && h.poster ? `<div class="sart mob" style="background:#000 url('${String(h.poster).replace(/'/g, "%27")}') center 18%/cover"></div>` : ""}
      ${wide ? "" : `<div class="sart" style="${posterStyle(h)}">${h.teaser && !calm() ? `<video src="${esc(h.teaser)}" poster="${esc(h.poster || "")}" muted loop playsinline preload="${i === 0 ? "auto" : "none"}" aria-hidden="true"></video>` : ""}${isConcept(h) && h.teaser ? `<span class="artlbl">Animated poster teaser</span>` : ""}</div>`}
      <div class="hshade"></div>
      <div class="hcopy">
        <span class="eyebrow">${esc(eyebrow(h))}</span>
        <h1>${esc(h.title)}</h1>
        <div class="meta"><span class="rating">${esc(h.rating || "U")}</span><span>${esc(h.genre || "")}</span><span>${esc(h.lang || "")}</span></div>
        <p>${esc(h.synopsis || h.desc || "")}</p>
        <div class="row">
          ${mainAction(h)}
          <a class="btn ghost" href="#t/${esc(h.id)}" data-nav>ⓘ More info</a>
        </div>
      </div>
    </article>`;
  };
  return `<section class="hero" id="hero" aria-roledescription="carousel" aria-label="Featured on Lifeofline">
    ${pool.map(slide).join("")}
    ${pool.length > 1 ? `<button class="harrow prev" data-slide="-1" aria-label="Previous">‹</button><button class="harrow next" data-slide="1" aria-label="Next">›</button>
    <div class="dots">${pool.map((t, i) => `<button class="${i === 0 ? "on" : ""}" data-goslide="${i}" aria-label="Show ${esc(t.title)}"><i></i></button>`).join("")}</div>` : ""}
  </section>`;
}

let heroTimer = 0;
const HERO_MS = 3000; // a new banner every 3 seconds
function mountHero() {
  clearInterval(heroTimer);
  const hero = $("#hero"); if (!hero) return;
  const slides = $$(".slide", hero), dots = $$(".dots button", hero);
  let i = 0, paused = false;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((sl, k) => {
      const on = k === i; sl.classList.toggle("on", on); sl.toggleAttribute("aria-hidden", !on);
      const v = $("video", sl); if (v) { if (on) { v.preload = "auto"; v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }
    });
    dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.classList.remove("run"); if (k === i) { void d.offsetWidth; d.classList.add("run"); } });
  };
  const next = () => { if (!paused && !document.hidden && !document.body.classList.contains("playing")) show(i + 1); };
  show(0);
  // Rotates on its own like Netflix, also when the mouse rests on it or after a tap on a phone
  // (phones report a tap as the mouse "entering" and never leaving, which used to stop it for good).
  // Only keyboard/TV focus on a banner button holds it still, so the button doesn't slide away.
  const auto = slides.length > 1;
  if (auto) heroTimer = setInterval(next, HERO_MS);
  hero.classList.toggle("auto", auto);
  hero.addEventListener("focusin", (e) => { if (e.target.matches?.(":focus-visible")) { paused = true; hero.classList.add("paused"); } });
  hero.addEventListener("focusout", () => { paused = false; hero.classList.remove("paused"); });
  hero.addEventListener("click", (e) => {
    const b = e.target.closest("[data-slide],[data-goslide]"); if (!b) return;
    e.stopPropagation();
    show(b.dataset.slide ? i + Number(b.dataset.slide) : Number(b.dataset.goslide));
    clearInterval(heroTimer); if (auto) heroTimer = setInterval(next, HERO_MS);
  });
  let x0 = null;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) { show(i + (dx < 0 ? 1 : -1)); clearInterval(heroTimer); if (auto) heroTimer = setInterval(next, HERO_MS); } });
}

function vGrid(kind) {
  const base = inLang(visible().filter((t) => (kind === "movies" ? t.kind === "movie" : t.kind !== "movie")));
  const f = S.avail || "all";
  const real = (t) => avail(t) && !isDemo(t);
  const rank = (t) => (real(t) ? 0 : isDemo(t) ? 1 : 2);
  const items = base.filter((t) => f === "now" ? real(t) : f === "demo" ? isDemo(t) : f === "soon" ? !avail(t) : true).sort((a, b) => rank(a) - rank(b));
  const nNow = base.filter(real).length, nDemo = base.filter(isDemo).length, nSoon = base.filter((t) => !avail(t)).length;
  const label = { all: "All", now: `Available now (${nNow})`, demo: `Demo series (${nDemo})`, soon: `Coming soon (${nSoon})` };
  const keys = ["all", "now", ...(nDemo ? ["demo"] : []), ...(nSoon ? ["soon"] : [])];
  return `<div class="ptitle"><h1>${kind === "movies" ? "Movies" : "Series and short dramas"}</h1><span>${items.length} title${items.length === 1 ? "" : "s"}</span></div>
    <div class="chips" role="group" aria-label="Availability">${keys.map((k) => `<button class="chip ${f === k ? "on" : ""}" data-avail="${k}" data-nav>${label[k]}</button>`).join("")}</div>
    ${chips()}
    <div class="grid">${items.map((t) => tile(t, "tall")).join("")}</div>${items.length ? "" : empty(f === "now" ? "Nothing available here yet." : "Nothing here yet.")}`;
}

function vReels() {
  const items = inLang(visible().filter((t) => t.kind === "short"));
  if (!items.length) return `${chips()}${empty("No short dramas yet.")}`;
  return `<div class="reels" id="reels">${items.map((t) => {
    const p = S.progress[t.id];
    return `<section class="reel"><div class="rframe" style="${posterStyle(t)}">
      <div class="rover"><span class="eyebrow">${esc(t.genre || "")} · ${t.episodeCount || "?"} episodes</span><h3>${esc(t.title)}</h3><p>${esc(t.desc || "")}</p>
        <div class="row"><button class="btn gold" data-play="${esc(t.id)}" data-nav>▶ ${p ? `Continue ep ${p.n}` : "Watch ep 1"}</button>${!S.premium && t.premium && freeCount(t) > 0 ? `<span class="free">${freeCount(t) === 1 ? "Ep 1" : `Ep 1–${freeCount(t)}`} free</span>` : ""}</div></div>
      <div class="rside"><a href="#t/${esc(t.id)}" aria-label="All episodes" data-nav>≡</a><span>Episodes</span>
        <button data-share="${esc(t.id)}" aria-label="Share" data-nav>↗</button><span>Share</span></div>
    </div></section>`;
  }).join("")}</div>`;
}

function vSearch(q = "") {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? visible().filter((t) => words.every((w) => `${t.title} ${t.genre} ${t.lang} ${t.desc} ${(t.cast || []).join(" ")}`.toLowerCase().includes(w))) : [];
  return `<div class="ptitle"><h1>Search</h1></div>
    <div class="searchrow"><label class="search"><span class="sr">Search titles or shers</span><input id="q" type="search" placeholder="Titles, actors, or any line of a sher" value="${esc(q)}" autocomplete="off" data-nav></label>
    ${canListen() ? `<button class="qmic" id="qmic" type="button" data-qmic aria-label="Say a sher" title="Say a line of a sher" data-nav><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>` : ""}</div>
    ${words.length ? "" : `<p class="qhint">Remember a sher but not the ghazal? Type or say any part of it, in Hindi, Urdu or English letters: <button class="linkish" data-qtry="dil e nadan" data-nav>dil e nadan</button> · <button class="linkish" data-qtry="नींद क्यूँ रात भर नहीं आती" data-nav>नींद क्यूँ रात भर</button> · <button class="linkish" data-qtry="qarz ki peete the" data-nav>qarz ki peete the</button></p>`}
    <div id="pplhits">${peopleHits(q)}</div>
    <div id="shers" class="sherhits" aria-live="polite"></div>
    <div id="linehits" aria-live="polite"></div>
    <div id="workhits" aria-live="polite"></div>
    <div class="grid" id="hits">${(words.length ? hits : visible().slice(0, 12)).map((t) => tile(t)).join("")}</div>
    ${words.length && !hits.length ? `<div id="qnone">${empty(`No titles or shers match “${esc(q)}”.`)}</div>` : ""}`;
}

async function vTitle(id, sub = "") {
  markEngaged();
  const t = withStarter(byId(id) || (await api.title(id).catch(() => null)));
  if (!t) return empty("This title isn't available.", `<a class="btn ghost" href="#home">Go home</a>`);
  if (S.kids?.on && !KIDS_OK.has(t.rating)) return empty(`This title is rated ${esc(t.rating)}. Leave Kids mode to watch it.`, `<a class="btn ghost" href="#account">Account</a>`);
  const eps = await episodesOf(id);
  const TW = worldOf(t.id); if (TW) await Promise.all([loadWorld(TW).catch(() => null), loadLineup(TW), loadThumbs(TW)]);
  S.eps = { id, eps };
  const p = S.progress[id];
  const demo = isDemo(t);
  const first = p ? eps.find((e) => e.id === p.epId) || eps[0] : eps[0];
  const locked = (e) => !S.premium && !freeEpisode(t, e);
  const concept = isConcept(t);
  const soon = (concept || isSoon(t)) && !(S.admin && first); // admins can still test a title once a video is uploaded
  // What a free viewer gets, worked out from the actual episodes.
  const free = eps.filter((e) => freeEpisode(t, e));
  const run = free.length && free.every((e, k) => e.n === k + 1);
  const what = t.kind === "movie" ? "movie" : "episodes";
  let access;
  if (concept) access = "Concept showcase · not scheduled for release";
  else if (demo) access = `Demo series · ${eps.length} short silent episodes · free to watch, no ads`;
  else if (soon) access = relDate(t) ? `Coming soon · releasing ${relDate(t)}` : "Coming soon · release date to be announced";
  else if (!t.premium) access = "Available now · free with ads";
  else if (S.premium) access = "Available now · included in your Premium plan";
  else if (!free.length) access = STORE_APP ? "Available now · Premium" : `Available now · in the ₹${PRICE} Premium plan`;
  else if (free.length === eps.length) access = "Available now · free with ads";
  else access = `Available now · ${run ? (free.length === 1 ? "episode 1" : `episodes 1–${free.length}`) : `${free.length} of ${eps.length} episodes`} free with ads, the rest ${STORE_APP ? "with Premium" : `in the ₹${PRICE} plan`}`;
  const locks = !S.premium && t.premium && free.length < eps.length;
  const note = concept ? "This is a concept for a fictional film in development. The video is an animated poster teaser, not footage from a film."
    : demo ? "This is a fictional demo series. Each episode is a 5-second animated story card with on-screen text: not filmed, no actors, no dialogue."
    : soon ? "Not out yet — check back on release."
    : locks && STORE_APP ? "If you have Premium, sign in with the same account to watch everything here."
    : locks ? `Get Premium for ₹${PRICE} a year to watch ${t.kind === "movie" ? "this movie" : free.length ? "the rest" : "all episodes"} without ads.` : "";
  const runtime = t.kind === "movie" ? dur(eps[0]?.duration) : eps.length ? `${demo ? `Season ${t.season || 1} · ` : ""}${eps.length} episode${eps.length === 1 ? "" : "s"}` : "";
  const words = (x) => new Set(String(x.genre || "").toLowerCase().split(/[^a-z-]+/).filter((w) => w.length > 2));
  const mine = words(t);
  const like = visible().filter((x) => x.id !== t.id).map((x) => [x, [...words(x)].filter((w) => mine.has(w)).length + (x.lang === t.lang ? 0.5 : 0) + (avail(x) ? 1 : 0)])
    .filter(([, n]) => n >= 1.5).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([x]) => x);
  const facts = [
    ["Runtime", runtime],
    ["Release", t.releaseDate && !soon ? relDate(t) : t.year || ""],
    ["Director", t.director || ""],
    ["Cast", (t.cast || []).join(", ")],
    ["Audio", t.audio || (avail(t) ? t.lang : "")],
    ["Subtitles", t.subtitles || (avail(t) ? "None yet" : "")],
    ["Genre", t.genre || ""],
    ["Age rating", `${t.rating || "U"}${t.descriptor ? ` · ${t.descriptor}` : ""}`],
  ].filter(([, v]) => v);
  const playLabel = p ? (t.kind === "movie" ? "Resume" : `Continue ep ${first?.n}`) : demo ? "Play episode 1" : S.premium || !t.premium ? (t.kind === "movie" ? "Play" : "Play episode 1") : free.length ? (t.kind === "movie" ? "Watch free" : "Watch episode 1 free") : "";
  const url = (u) => `url('${String(u).replace(/'/g, "%27")}')`;
  const wide = t.banner && !demo ? t.banner : "";
  const vert = t.format === "v";
  let chs = chapterList(eps);
  // A poet world lists every chapter of the poet's works, even ones with no episodes yet.
  if (TW?.LINEUP && t.chapters?.length) chs = t.chapters.map((c) => ({ n: c.n, name: c.en || `Chapter ${c.n}`, count: eps.filter((e) => String(e.chapter) === String(c.n)).length }));
  const epRow = (e) => {
    const ep = S.progress[id]?.epId === e.id ? S.progress[id] : null;
    const pct = ep && ep.dur ? Math.min(100, Math.round((ep.pos / ep.dur) * 100)) : 0;
    const done = pct > 90;
    const lockd = !demo && locked(e);
    const badge = demo ? `<span class="echip">Demo</span>` : lockd ? `<span class="echip lockc">🔒 Premium</span>` : !S.premium && t.premium ? `<span class="echip freec">Free</span>` : "";
    const meta = [dur(e.duration), e.year || "", lockd && t.previewSec ? `${t.previewSec}s preview` : "", done ? "Watched" : ep ? "Watching" : ""].filter(Boolean).join(" · ");
    const art = e.thumb ? `background-image:${url(e.thumb)}` : t.poster ? `background-image:${url(t.poster)}` : posterStyle(t);
    return `<button class="ep" data-play="${esc(t.id)}" data-ep="${esc(e.id)}" data-epid="${esc(e.id)}"${e.chapter ? ` data-ch="${esc(e.chapter)}"` : ""} data-nav aria-label="Episode ${e.n}: ${esc(e.name || "")}">
      <span class="ethumb${e.thumb ? " real" : ""}" style="${art}"><span class="eplay" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>${e.duration ? `<span class="edur">${esc(dur(e.duration))}</span>` : ""}${pct ? `<span class="eprog"><i style="width:${pct}%"></i></span>` : ""}</span>
      <span class="einfo"><span class="etop"><span class="en">${isOpening(e) ? `<small>${tr("Intro", "शुरुआत")}</small>` : e.n}</span>${badge}</span>
        <b class="et">${esc(e.name || "Episode " + e.n)}</b>${worldOf(t.id) ? faces(e.n, 4, worldOf(t.id)) : ""}
        ${meta ? `<span class="emeta">${esc(meta)}</span>` : ""}</span>
      ${e.desc ? `<span class="ed">${esc(e.desc)}</span>` : ""}</button>`;
  };
  const synopsis = t.synopsis || t.desc || "";
  const big = (chs.length > 1 || (TW?.LINEUP && chs.length > 0)) && t.kind !== "movie";
  const cn = /^c(\d+)$/.exec(sub || "")?.[1];
  const playBtn = (e, label) => soon ? "" : e && playLabel ? `<button class="btn gold big" data-play="${esc(t.id)}" data-ep="${esc(e.id)}" data-nav>▶ ${esc(label)}</button>` : !e ? "" : STORE_APP ? `<a class="btn gold big" href="#plans" data-nav>Premium title</a>` : `<a class="btn gold big" href="#plans" data-nav>Subscribe to watch · ₹${PRICE}</a>`;
  if (big && cn && chs.some((c) => String(c.n) === cn)) return vChapter({ t, eps, chs, cn, epRow, playBtn, vert, url });
  return `<section class="dhero ${wide ? "wide" : "tall"}${vert ? " v" : ""}">
    <div class="dback" style="${wide || t.poster ? `background-image:${url(wide || t.poster)}` : posterStyle(t)}" aria-hidden="true"></div>
    ${wide ? `<div class="dart" style="background-image:${url(wide)}" aria-hidden="true"></div>`
      : `<div class="dposter" style="${posterStyle(t)}">${t.teaser ? teaserVideo(t) : t.poster ? "" : `<div class="pt">${esc(t.title)}</div>`}${concept && t.teaser ? `<span class="artlbl">Animated poster teaser</span>` : ""}</div>`}
    <div class="dbody">
      <span class="eyebrow">${esc(eyebrow(t))}${vert ? " · vertical" : ""}</span>
      <h1>${esc(t.title)}</h1>
      <div class="meta"><span class="rating" title="Age rating">${esc(t.rating || "U")}</span>${t.year ? `<span>${esc(t.year)}</span>` : ""}${runtime ? `<span>${esc(runtime)}</span>` : ""}${chs.length > 1 ? `<span>${chs.length} chapters</span>` : ""}${chs.length > 1 ? "" : `<span>${esc(t.lang || "")}</span>`}</div>
      <p class="avail ${soon ? "no" : "yes"}">${esc(access)}</p>
      <div class="row dact">
        ${soon ? "" : first && playLabel ? `<button class="btn gold big" data-play="${esc(t.id)}" data-ep="${esc(first.id)}" data-nav>▶ ${playLabel}</button>` : !first ? "" : STORE_APP ? `<a class="btn gold big" href="#plans" data-nav>Premium title</a>` : `<a class="btn gold big" href="#plans" data-nav>Subscribe to watch · ₹${PRICE}</a>`}
        ${t.trailerUid || t.teaser ? `<button class="btn ${soon ? "gold big" : "ghost"}" data-trailer="${esc(t.id)}" data-nav>▶ ${t.trailerUid ? "Trailer" : "Poster teaser"}</button>` : ""}
      </div>
      <div class="dicons">
        ${!soon && first && playLabel && t.kind !== "movie" && (!vert || isPoetry(t)) ? `<button class="dico" data-play="${esc(t.id)}" data-ep="${esc(first.id)}" data-listen data-nav title="Plays the sound only, so you can lock your phone"><span aria-hidden="true">🎧</span>Listen</button>` : ""}
        <button class="dico" data-share="${esc(t.id)}" data-nav><span aria-hidden="true">↗</span>Share</button>
        ${t.kind !== "movie" && eps.length > 1 ? `<a class="dico" href="#episodes" data-jump="episodes" data-nav><span aria-hidden="true">≡</span>${big ? "Chapters" : "Episodes"}</a>` : ""}
      </div>
      ${synopsis ? `<p class="desc clamp" id="dsyn">${esc(synopsis)}</p><button class="linkish dmore" data-more="dsyn" data-nav>More</button>` : ""}
      ${t.synopsis && t.desc && t.desc !== t.synopsis ? `<p class="tagline">“${esc(t.desc)}”</p>` : ""}
      ${note ? `<p class="small">${esc(note)}${locks ? ` <a href="#plans">See the plan</a>` : ""}</p>` : ""}
      ${soon && S.admin ? `<p class="small">Admin: ${concept ? "untick “Concept showcase” and add a release date when this becomes a real production. " : ""}Upload the film in <a href="#admin">Admin</a>, then untick “Coming soon”.</p>` : ""}
    </div>
  </section>
  ${big ? `${worldOf(t.id) ? worldNav("chapters", worldOf(t.id)) : ""}<section class="chaps" id="episodes">
    <div class="deps-h"><h2>${chs.length === 1 ? tr("The works", "कलाम") : tr("Chapters", "अध्याय")}</h2><span class="small">${eps.length ? `${eps.length} episodes in ${chs.length} chapters · pick one to see its episodes` : TW?.LINEUP ? tr(`${TW.LINEUP.length} ${TW.works.kinds[TW.LINEUP.length === 1 ? 0 : 1]}${chs.length > 1 ? ` in ${chs.length} chapters of his life` : ""} · episodes coming soon`, `${TW.LINEUP.length} कलाम · एपिसोड जल्द`) : ""}</span></div>
    ${TW?.works ? `<p class="small gapnote">${seriesNote(TW, eps, chs.length)}</p>` : ""}
    <div class="chgrid">${chs.map((c) => chapterCard(t, eps, c, chs.length)).join("")}</div>
  </section>` : t.kind !== "movie" && eps.length ? `<section class="deps" id="episodes">
    <div class="deps-h"><h2>Episodes</h2><span class="small">${eps.length} episode${eps.length === 1 ? "" : "s"}</span></div>
    <div class="eps${vert ? " v" : ""}">${eps.map(epRow).join("")}</div>
  </section>` : ""}
  <section class="dabout"><h3>About ${esc(t.title)}</h3><dl class="facts">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></section>
    ${like.length ? `<section class="rail"><div class="rail-h"><h2>More like this</h2></div><div class="grid">${like.map((x) => tile(x, "tall")).join("")}</div></section>` : ""}`;
}

// The note under a poet's chapters: how many works there are and what the episode numbers mean.
function seriesNote(W, eps, nch) {
  const made = eps.filter((e) => !isOpening(e)).length, total = W.LINEUP?.length || W.works.total || 0;
  if (W.txt.seriesNote) return tr(...W.txt.seriesNote(made, total));
  const [en, hi] = W.poet || ["the poet", "शायर"], k = W.works.kinds[total === 1 ? 0 : 1];
  return tr(`${made ? `${made} episodes are ready. ` : ""}${en}'s works in our collection run to ${total} ${k}${nch > 1 ? `, in ${nch} chapters of his life` : ""}. Episode numbers follow that order and are being made one by one — open ${nch > 1 ? "a chapter" : "the list"} to see every work in its place, read his story, and tap Request on the ones you want first.`,
    `${made ? `${made} एपिसोड तैयार हैं। ` : ""}हमारे संग्रह में ${hi} का कलाम ${total} ${k === "ghazals" ? "ग़ज़लों" : "रचनाओं"} का है${nch > 1 ? `, उनकी ज़िंदगी के ${nch} अध्यायों में` : ""}। एपिसोड नंबर उसी क्रम से हैं और एक-एक कर बन रहे हैं — हर रचना अपनी जगह देखें, उनकी कहानी पढ़ें, और जो पहले चाहिए उस पर माँगें दबाएँ।`);
}
// Reading a work before its episode exists: the full text in Devanagari and Roman, with meanings where we have them.
const TEXTS = new Map();
async function workText(W, n) {
  const b = Math.floor((n - 1) / 50), key = `${W.slug || "ghalib"}/${b}`;
  if (!TEXTS.has(key)) TEXTS.set(key, fetch(`series/${W.slug}/texts/${b}.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
  return (await TEXTS.get(key))[n] || null;
}
async function vWork(W, n) {
  const t = byId(W.id); if (!t) return empty("We couldn't find that poet.", `<a class="btn ghost" href="#home">Go home</a>`);
  await Promise.all([loadWorld(W).catch(() => null), loadLineup(W), loadThumbs(W)]);
  const L = W.LINEUP || [], i = L.findIndex((x) => x[0] === n), x = L[i];
  if (!x) return empty("We couldn't find that work.", `<a class="btn ghost" href="#t/${esc(W.id)}">${esc(t.title)}</a>`);
  const [txt, eps] = await Promise.all([workText(W, n), episodesOf(W.id).catch(() => [])]);
  const ep = eps.find((e) => Number(e.n) === n && !isOpening(e));
  const m = chapterMeta(t, x[1]) || {}, art = (W.THUMBS || [])[(n * 7919) % Math.max(1, (W.THUMBS || []).length)] || m.img || "";
  const mode = S.wscript || "both", prev = L[i - 1], next = L[i + 1];
  const sh = txt?.s || [];
  const sher = (lines, k) => `<li class="wsher" id="s${k + 1}"><span class="wsn">${k + 1}</span><div>
      ${mode !== "ro" ? `<p class="wdev" lang="hi">${lines.map(esc).join("<br>")}</p>` : ""}
      ${mode !== "dev" && txt.r?.[k] ? `<p class="wro">${txt.r[k].map(esc).join("<br>")}</p>` : ""}
      ${txt.x?.[k] ? `<details class="wexp"${S.wopen ? " open" : ""}><summary data-nav>${tr("Meaning", "मतलब")}</summary><p lang="hi">${esc(txt.x[k])}</p></details>` : ""}
      <button class="linkish wshare" data-wshare="${k}" data-nav>${tr("Share this sher", "ये शेर भेजें")}</button></div></li>`;
  const nav = (y, d) => y ? `<a class="wnav ${d}" href="${wh(W, `w/${y[0]}`)}" data-nav><span class="small">${d === "prev" ? "‹ " + tr("Previous", "पिछला") : tr("Next", "अगला") + " ›"} · ${y[0]}</span><b>${esc(y[2])}</b></a>` : "<span></span>";
  S.wcur = { W, n, x, txt };
  return `<section class="wpage">${worldNav("chapters", W)}
    <header class="whero"${art ? ` style="--wart:url('${String(art).replace(/'/g, "%27")}')"` : ""}>
      <a class="chback" href="#t/${esc(W.id)}/c${esc(x[1])}" data-nav>‹ ${esc(t.title)} · ${tr("Chapter", "अध्याय")} ${esc(x[1])}${m.en ? ` · ${esc(m.en)}` : ""}</a>
      <span class="eyebrow">${n} · ${esc(txt?.f || kindsFor(W, x[1])[0])}${sh.length ? ` · ${sh.length} ${sh.length === 1 ? "sher" : "shers"}` : ""}</span>
      <h1>${esc(x[2])}</h1>
      ${x[5] ? `<p class="wfirst" lang="hi">${esc(x[5])}</p>` : ""}
      ${x[3] ? `<p class="wen">“${esc(x[3])}”</p>` : ""}
      ${txt?.g ? `<p class="wgist" lang="hi">${esc(txt.g)}</p>` : ""}
      <div class="row">${ep ? `<button class="btn gold" data-play="${esc(W.id)}" data-ep="${esc(ep.id)}" data-nav>▶ ${tr("Watch the episode", "एपिसोड देखें")}</button>` : `<button class="btn gold" data-askwork="${esc(W.id)}|${n}|${esc(x[2])}" data-nav>${tr("Request the episode", "एपिसोड माँगें")}</button><span class="small wsoon">${tr("The episode, recited and explained, is coming soon. Read it here meanwhile.", "एपिसोड, पढ़ कर और समझा कर, जल्द आ रहा है। तब तक यहाँ पढ़ें।")}</span>`}</div>
    </header>
    <div class="wbar" role="group" aria-label="Script">${[["both", tr("Both", "दोनों")], ["dev", "देवनागरी"], ["ro", "Roman"]].map(([k, l]) => `<button class="chip ${mode === k ? "on" : ""}" data-wscript="${k}" data-nav>${l}</button>`).join("")}${txt?.x ? `<button class="chip ${S.wopen ? "on" : ""}" data-wopen data-nav>${tr("All meanings", "सारे मतलब")}</button>` : ""}${langSwitch()}</div>
    ${sh.length ? `<ol class="wtext">${sh.map(sher).join("")}</ol>` : `<p class="small">${tr("The text of this work isn't in our collection yet.", "इस कलाम का मतन अभी हमारे संग्रह में नहीं है।")}</p>`}
    ${sh.length && !txt?.x ? `<p class="small wnote">${tr("Line-by-line meanings arrive with the episode.", "हर शेर का मतलब एपिसोड के साथ आएगा।")}</p>` : ""}
    <nav class="chnav">${nav(prev, "prev")}${nav(next, "next")}</nav>
  </section>`;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-wscript]"); if (a) { S.wscript = a.dataset.wscript; S.keepScroll = true; route(); return; }
  if (e.target.closest("[data-wopen]")) { S.wopen = !S.wopen; S.keepScroll = true; route(); return; }
  const sb = e.target.closest("[data-wshare]"); if (sb && S.wcur) { const { W, x, txt } = S.wcur, k = Number(sb.dataset.wshare);
    import("./sher-card.js").then((m) => m.shareSherCard({ text: (txt.s[k] || []).join("\n") }, { series: byId(W.id)?.title || "", title: x[2] })).catch(() => {}); }
});
// Filter a chapter's works as you type (title, first line, English line).
document.addEventListener("input", (e) => {
  const q = e.target.closest?.("[data-wfind]"); if (!q) return;
  const v = q.value.trim().toLowerCase(), key = v ? soundKey(v) : "";
  let shown = 0, all = 0;
  for (const el of document.querySelectorAll(".eps .ep")) { all++; const hay = (el.dataset.q || el.textContent).toLowerCase();
    const ok = !v || hay.includes(v) || (key && soundKey(hay).includes(key)); el.hidden = !ok; if (ok) shown++; }
  const n = $("#wfindn"); if (n) n.textContent = v ? tr(`${shown} of ${all}`, `${all} में से ${shown}`) : "";
});
// Chapters (folders) inside a series: episodes carry `chapter` (number) and `chapterName`.
// The title page shows one chip per chapter and lists that chapter's episodes; series without chapters look as before.
function chapterList(eps) {
  const chs = [];
  for (const e of eps) if (e.chapter && !chs.some((c) => String(c.n) === String(e.chapter))) chs.push({ n: e.chapter, name: e.chapterName || `Chapter ${e.chapter}`, count: 0 });
  for (const e of eps) { const c = chs.find((c) => String(c.n) === String(e.chapter)); if (c) c.count++; }
  return chs;
}
// One big card per chapter on the series page; tapping it opens #t/<id>/c<n> with that chapter's episodes.
function chapterArt(t, eps, n) {
  const m = chapterMeta(t, n);
  if (m?.img) return m.img;
  const e = eps.find((x) => String(x.chapter) === String(n) && x.thumb);
  return e?.thumb || t.banner || t.poster || "";
}
function chapterCard(t, eps, c, total) {
  const m = chapterMeta(t, c.n) || {};
  const mine = eps.filter((e) => String(e.chapter) === String(c.n));
  const p = S.progress[t.id]; const here = p && mine.find((e) => e.id === p.epId);
  const art = chapterArt(t, eps, c.n);
  const W = worldOf(t.id), all = W?.LINEUP ? W.LINEUP.filter((x) => String(x[1]) === String(c.n)) : null;
  const made = mine.filter((e) => !isOpening(e)).length, k = W?.LINEUP ? kindsFor(W, c.n) : null;
  const range = all?.length ? `Episodes ${all[0][0]}–${all[all.length - 1][0]}` : mine.length ? `Episodes ${mine[0].n}–${mine[mine.length - 1].n}` : "";
  const count = all ? (made ? `${made} of ${all.length} ${k[1]}` : `${all.length} ${k[all.length === 1 ? 0 : 1]} · coming soon`) : `${c.count} episodes`;
  return `<a class="chcard${here ? " here" : ""}" href="#t/${esc(t.id)}/c${esc(c.n)}" data-nav aria-label="Chapter ${esc(c.n)}: ${esc(m.en || c.name)}, ${esc(count)}">
    <span class="chimg"${art ? ` style="background-image:url('${String(art).replace(/'/g, "%27")}')"` : ""}><span class="chnum" aria-hidden="true">${esc(c.n)}</span>
      <span class="chover"><span class="chno">Chapter ${esc(c.n)} of ${total}${m.yrs ? ` · ${esc(m.yrs)}` : ""}</span>${m.dev ? `<b class="chdev">${esc(m.dev)}</b>` : ""}<span class="chen">${esc(m.en || c.name)}</span></span></span>
    <span class="chtxt">${m.text ? `<span class="chp">${esc(m.text)}</span>` : ""}
      <span class="chfoot"><span>${esc(count)}${range ? ` · ${range}` : ""}</span><span class="chgo">${here ? `▶ Continue ep ${here.n}` : "Open ›"}</span></span></span>
  </a>`;
}
function vChapter({ t, eps, chs, cn, epRow, playBtn, vert, url }) {
  const m = chapterMeta(t, cn) || {};
  const c = chs.find((x) => String(x.n) === cn); const k = chs.indexOf(c);
  const mine = eps.filter((e) => String(e.chapter) === cn);
  const p = S.progress[t.id]; const here = p && mine.find((e) => e.id === p.epId);
  const art = chapterArt(t, eps, cn);
  const prev = chs[k - 1], next = chs[k + 1];
  const mini = (x, dir) => { const mm = chapterMeta(t, x.n) || {}; const a = chapterArt(t, eps, x.n);
    return `<a class="chmini ${dir}" href="#t/${esc(t.id)}/c${esc(x.n)}" data-nav><span class="chmimg"${a ? ` style="background-image:${url(a)}"` : ""}></span><span><span class="small">${dir === "prev" ? "‹ Previous" : "Next ›"} · Chapter ${esc(x.n)}</span><b>${esc(mm.dev || "")}</b><span>${esc(mm.en || x.name)}</span></span></a>`; };
  return `<section class="chhero">
    <div class="chhimg"${art ? ` style="background-image:${url(art)}"` : ""} aria-hidden="true"></div>
    <div class="chhbody">
      <a class="chback" href="#t/${esc(t.id)}" data-tochaps data-nav>‹ ${esc(t.title)} · all chapters</a>
      <span class="eyebrow">Chapter ${esc(cn)} of ${chs.length}${m.yrs ? ` · ${esc(m.yrs)}` : ""}</span>
      ${m.dev ? `<h1 class="chdev">${esc(m.dev)}</h1><p class="chen">${esc(m.en || c.name)}</p>` : `<h1>${esc(m.en || c.name)}</h1>`}
      ${m.text ? `<p class="chp">${esc(m.text)}</p>` : ""}
      <div class="row dact">${playBtn(here || mine[0], here ? `Continue ep ${here.n}` : `Play episode ${mine[0]?.n}`)}</div>
    </div>
  </section>
  ${worldOf(t.id) ? `<div class="chsw" role="tablist"><button role="tab" class="${S.chtab !== "read" ? "on" : ""}" data-chtab="eps" data-nav>${!mine.length && worldOf(t.id)?.LINEUP ? `${tr("Works", "कलाम")} · ${worldOf(t.id).LINEUP.filter((x) => String(x[1]) === cn).length}` : `${tr("Episodes", "एपिसोड")} · ${mine.length}`}</button><button role="tab" class="${S.chtab === "read" ? "on" : ""}" data-chtab="read" data-nav>${tr("Read this chapter", "यह अध्याय पढ़ें")}</button>${langSwitch()}</div>
  <section class="chread" id="chread" data-ch="${esc(cn)}" data-title="${esc(t.id)}"${S.chtab === "read" ? "" : " hidden"}></section>` : ""}
  <section class="deps" id="episodes"${worldOf(t.id) && S.chtab === "read" ? " hidden" : ""}>
    ${worldOf(t.id)?.LINEUP ? (() => { const W = worldOf(t.id), tot = W.LINEUP.filter((x) => String(x[1]) === cn).length, made = mine.filter((e) => !isOpening(e)).length, k = kindsFor(W, cn);
      return `<div class="wfind"><input type="search" data-wfind placeholder="${tr(`Search the ${tot} ${k[1]} of this chapter: a word, a line, a title…`, `इस अध्याय के ${tot} कलाम में खोजें: कोई लफ़्ज़, मिसरा, उनवान…`)}" aria-label="Search this chapter" data-nav><span class="small" id="wfindn"></span></div>
      <div class="deps-h"><h2>Episodes</h2><span class="small">${tr(`${made} of ${tot} ${k[1]} now${mine.some(isOpening) ? " · plus the chapter intro" : ""}`, `${tot} में से ${made} अभी${mine.some(isOpening) ? " · और अध्याय की शुरुआत" : ""}`)}</span></div>
      <p class="small gapnote">${tr(`Episode numbers follow ${W.poet[0]}'s ${W.dyn ? "works" : "complete works"} in order. The ${tot - made} ${k[tot - made === 1 ? 0 : 1]} not made yet ${tot - made === 1 ? "is" : "are"} shown in ${tot - made === 1 ? "its place" : "their places"} as “coming soon”. Tap any one to read it now, with its full text, and Request the ones you'd like as episodes sooner.`, `एपिसोड नंबर ${W.poet[1]} के कलाम के क्रम से हैं। जो ${tot - made} अभी नहीं बने, वो अपनी जगह “जल्द आ रही हैं” दिखते हैं। जो जल्दी देखना चाहें, उस पर माँगें दबाएँ।`)}</p>
      <div class="eps${vert ? " v" : ""}">${withGaps(W, cn, mine, epRow)}</div>`; })() : `<div class="deps-h"><h2>Episodes</h2><span class="small">${mine.length} episodes · ${mine[0]?.n}–${mine[mine.length - 1]?.n} of ${eps.length}</span></div>
    <div class="eps${vert ? " v" : ""}">${mine.map(epRow).join("")}</div>`}
  </section>
  <nav class="chnav" aria-label="Other chapters">${prev ? mini(prev, "prev") : "<span></span>"}${next ? mini(next, "next") : "<span></span>"}</nav>`;
}
document.addEventListener("click", (e) => { if (e.target.closest("[data-tochaps]")) S.toChaps = true; });
// Title page: "More" opens the full synopsis; "Episodes" scrolls down to the list (without changing the address).
document.addEventListener("click", (e) => {
  const m = e.target.closest("[data-more]");
  if (m) { const p = document.getElementById(m.dataset.more); if (p) { const open = p.classList.toggle("clamp") === false; m.textContent = open ? "Less" : "More"; } return; }
  const j = e.target.closest("[data-jump]");
  if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); }
});
// Series tiles come alive: the poster flips through stills from the episodes (signed frames from /thumbs),
// a new one every 1.6 seconds while the tile is on screen. Off for "reduce motion".
let flipTimer = 0; const FLIPS = {}; // titleId -> { pics, k }
async function thumbsFor(id) {
  if (!api.thumbs) return {};
  const c = S.thumbs?.[id]; if (c && c.until > Date.now()) return c.map;
  let map = {}; try { map = (await api.thumbs(id)) || {}; } catch { return {}; }
  (S.thumbs ||= {})[id] = { map, until: Date.now() + 60 * 60e3 }; return map;
}
// One ticker for the whole app; it works on whatever tiles are on screen at each tick, so re-drawn pages keep flipping.
let lastTouch = 0;
document.addEventListener("touchstart", () => { lastTouch = Date.now(); }, { passive: true, capture: true });
async function mountFlips() {
  if (calm()) return;
  const ids = [...new Set($$(".tile[data-flip]").map((x) => x.dataset.flip))].slice(0, 6);
  await Promise.all(ids.filter((id) => !FLIPS[id]).map(async (id) => {
    const urls = Object.values(await thumbsFor(id)); if (urls.length < 3) { FLIPS[id] = { pics: [] }; return; }
    const pics = []; const n = Math.min(9, urls.length);
    for (let k = 0; k < n; k++) pics.push(urls[Math.floor((k * urls.length) / n)]);
    pics.forEach((u) => { const im = new Image(); im.src = u; }); // warm the cache so each change is instant
    FLIPS[id] = { pics, k: -1 };
  }));
  if (flipTimer) return;
  flipTimer = setInterval(() => {
    if (document.hidden || document.body.classList.contains("playing") || Date.now() - lastTouch < 1500) return;
    for (const [id, F] of Object.entries(FLIPS)) {
      if (!F.pics?.length) continue;
      F.k = (F.k + 1) % (F.pics.length + 1); // one step on the poster itself after each round
      for (const tl of $$(`.tile[data-flip="${CSS.escape(id)}"]`)) {
        const box = $(".poster", tl); if (!box) continue;
        let fl = box.querySelector(".flip");
        if (!fl) { box.insertAdjacentHTML("afterbegin", `<span class="flip" aria-hidden="true"><i></i><i></i></span>`); fl = box.querySelector(".flip"); }
        const [a, b] = fl.querySelectorAll("i");
        if (F.k === F.pics.length) { a.classList.remove("on"); b.classList.remove("on"); continue; }
        const show = a.classList.contains("on") ? b : a, hide = show === a ? b : a;
        show.style.backgroundImage = `url('${F.pics[F.k].replace(/'/g, "%27")}')`; show.classList.add("on"); hide.classList.remove("on");
      }
    }
  }, 1600);
}
// Episode pictures: a frame from each episode's own video, signed by the server (videos only play through signed links).
async function fillThumbs(id) {
  if (!api.thumbs) return;
  const c = S.thumbs?.[id];
  let map = c && c.until > Date.now() ? c.map : null;
  if (!map) { try { map = (await api.thumbs(id)) || {}; } catch { return; } (S.thumbs ||= {})[id] = { map, until: Date.now() + 60 * 60e3 }; }
  if (location.hash.slice(1).split("/")[1] !== id) return;
  // Pictures load as rows scroll into view (a chapter can have 80 episodes).
  const io = new IntersectionObserver((ents) => {
    for (const en of ents) {
      if (!en.isIntersecting) continue; io.unobserve(en.target);
      const box = en.target, src = map[box.closest(".ep")?.dataset.epid]; if (!src) continue;
      const img = new Image(); img.decoding = "async";
      img.onload = () => { box.style.backgroundImage = `url('${src.replace(/'/g, "%27")}')`; box.classList.add("real"); };
      img.src = src;
    }
  }, { rootMargin: "400px 0px" });
  document.querySelectorAll(".deps .ep .ethumb:not(.real)").forEach((b) => io.observe(b));
}

// Plain answers to what people ask before paying. `limit` shows the first few (Home); Plans shows them all.
function faqHtml(ready, limit = 99) {
  const names = ready.slice(0, 4).map((t) => t.title);
  const renew = S.billing === "subscription"
    ? `Premium is ₹${PRICE} for a full year, charged once a year through UPI Autopay, card or netbanking. Your bank or UPI app notifies you before each yearly charge.`
    : `Premium is a 1-year pass for ₹${PRICE}: you pay once and watch for 365 days. It doesn't renew by itself; we email you a week before it ends and you pay again to continue.`;
  const qa = [
    ["What can I watch today?", ready.length ? `${ready.length} title${ready.length === 1 ? " is" : "s are"} available now${names.length ? `, including ${names.join(", ")}` : ""}. New films and series are added regularly; the concept showcase is not available to watch yet.` : "New films and series are being added now. The concept showcase shows films in development; their animated poster teasers are free to watch."],
    ["How do I cancel?", `Open Account → Plan → Cancel renewal. You keep Premium until the end of the period you paid for, and you can also cancel the UPI Autopay mandate in your UPI app.`],
    ["Can I watch on my TV?", "Yes. Open movies.lifeofline.com in the browser of an Android TV, Google TV or Fire TV and sign in; it switches to a TV layout you can use with the remote. TV and phone apps in the stores are coming."],
    ["Which devices work?", "Android phones and iPhones (in the browser, or add it to your home screen), computers (Chrome, Edge, Safari or Firefox) and smart TVs with a browser. Sign in with the same account everywhere; Continue watching follows you."],
    ["How many screens at once?", "Premium is for you and your household. Sign in on your own devices; please don't share your account outside your home."],
    ["How does renewal work?", renew],
    ["How can I pay?", "UPI (GPay, PhonePe, Paytm and others), debit and credit cards, and netbanking, through Razorpay. Prices include GST."],
    ["What is free?", "Titles marked Free, and the first episodes of some series, play with short ad breaks. Poster teasers and trailers are free for everyone."],
  ];
  return `<div class="faq">${qa.slice(0, limit).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}${limit < qa.length ? `<a class="small" href="#plans" data-nav>All questions</a>` : ""}</div>`;
}

function vPlans() {
  const s = S.sub, active = S.premium;
  // Store apps (Google Play / App Store): Premium isn't sold inside them; people who have it just sign in.
  if (STORE_APP) return `<div class="ptitle"><div><span class="eyebrow">Premium</span><h1>${active ? "You have Premium" : "Premium isn't available in this app"}</h1></div></div>
    <div class="cards"><div class="card hl">${active ? `<p>Everything is unlocked on this account${s?.until ? ` till ${day(s.until)}` : ""}.</p>` : `<p>Free titles play right away. If you already have Premium, sign in with the same account and everything unlocks here too.</p>${S.user ? "" : `<a class="btn gold" href="#signin" data-nav>Sign in</a>`}`}</div></div>`;
  const ready = visible().filter((t) => avail(t) && !isDemo(t));
  return `<div class="ptitle"><div><span class="eyebrow">Plans</span><h1>One payment a year. Everything unlocked.</h1></div></div>
  <div class="plans two">
    <div class="plan"><span class="pk">Always free</span><h3>Free with ads</h3><div class="amt">₹0</div>
      <ul><li>Titles marked Free and some first episodes</li><li>Poster teasers and trailers</li><li>Short ad breaks</li><li>Phone, computer and TV browser</li><li class="no">Premium titles</li></ul>
      <a class="btn ghost" href="#home" data-nav>Keep watching free</a></div>
    <div class="plan hl"><span class="pk gold">Premium</span><h3>Premium</h3><div class="amt">₹${PRICE}<small> / year</small></div>
      <ul><li>Every available film, series and short drama${ready.length ? ` (${ready.length} today)` : ""}</li><li>No ads</li><li>Full HD where the video has it</li><li>Phone, computer and TV browser</li><li>Pay once, watch for 12 months</li><li>Cancel anytime</li></ul>
      ${active ? `<a class="btn" href="#account" data-nav>Your plan · till ${day(s?.until)}</a>` : `<button class="btn gold" data-subscribe data-nav>Subscribe for ₹${PRICE} a year</button>`}
      <p class="small">${S.billing === "subscription" ? "One payment a year. Renews yearly through UPI Autopay, card or netbanking, with a notice before each charge." : S.billing === "pass" ? "One payment for a full year (365 days). We email you before it ends; pay again to renew. It never charges you by itself." : DEMO ? "Demo mode: no money is taken." : "Pay with UPI, card or netbanking."}</p></div>
  </div>
  <h2 class="faqh">Questions</h2>
  ${faqHtml(ready)}
  <p class="small">Prices include GST. Lifeofline Movies is run by Lifeofline Pvt Ltd. <a href="refund.html">Cancellation and refunds</a> · <a href="terms.html">Terms</a></p>`;
}

function vSignin(mode = "in") {
  const up = mode === "up", reset = mode === "reset";
  const tvPanel = S.tv && !up && !reset ? `<div class="tvlink"><div class="tvq" id="tvq" aria-hidden="true"></div><div class="tvl-t">
      <h2>Sign in with your phone</h2>
      <ol><li><b>Scan</b> this code with your phone's camera</li><li>or open <b>movies.lifeofline.com/link</b> and type <span class="tvcode" id="tvcode">······</span></li><li>Tap <b>Allow</b> on your phone. This TV signs in by itself.</li></ol>
      <p class="small" id="tvst">Getting a code…</p></div></div><p class="small or">or sign in with email</p>` : "";
  return `<div class="auth${tvPanel ? " tvauth" : ""}"><span class="eyebrow">Lifeofline Movies</span><h1>${up ? "Create your account" : reset ? "Reset your password" : "Sign in"}</h1>
    ${tvPanel}
    <form id="authf" novalidate>
      ${up ? `<label class="f">Your name<input id="an" autocomplete="name" required maxlength="60" data-nav></label>` : ""}
      <label class="f">Email<input id="ae" type="email" autocomplete="email" required data-nav></label>
      ${reset ? "" : `<label class="f">Password<input id="ap" type="password" autocomplete="${up ? "new-password" : "current-password"}" minlength="6" required data-nav></label>`}
      <p class="err" id="aerr" hidden></p>
      <button class="btn gold wide" type="submit" data-nav>${up ? "Create account" : reset ? "Email me a reset link" : "Sign in"}</button>
    </form>
    ${reset ? "" : `<div class="auth-alt"><p class="small or">or</p>
      <button class="btn ghost wide" data-phone data-nav>📱 Continue with mobile number</button>
      <button class="btn ghost wide" data-google data-nav><span class="ai g" aria-hidden="true">G</span> Continue with Google</button>
      <button class="btn ghost wide" data-facebook data-nav><span class="ai fb" aria-hidden="true">f</span> Continue with Facebook</button></div>`}
    <p class="small">${up ? `Have an account? <a href="#signin">Sign in</a>` : `New here? <a href="#signup">Create an account</a>`}${up || reset ? "" : ` · <a href="#reset">Forgot password?</a>`}</p>
    ${up ? `<p class="small">By continuing you agree to the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy Policy</a>.</p>` : ""}</div>`;
}

/* ---------- sign in on a TV with your phone ---------- */
let tvT = null, tvSeq = 0, tvCur = null;
function tvPairStop() { clearTimeout(tvT); tvT = null; tvSeq++; tvCur = null; }
// The sign-in page can be redrawn (catalogue loads, account changes); keep the same code and just paint it again.
function tvPaint() {
  const p = tvCur; if (!p) return;
  if ($("#tvcode")) $("#tvcode").textContent = p.code.slice(0, 3) + " " + p.code.slice(3);
  if ($("#tvst")) $("#tvst").textContent = "Waiting for your phone… The code changes every 10 minutes.";
  if ($("#tvq") && !$("#tvq svg")) import("./qr.js").then(({ qrSvg }) => { if (tvCur === p && $("#tvq")) $("#tvq").innerHTML = qrSvg(`${location.origin}/#link/${p.code}`); })
    .catch(() => { $("#tvq") && ($("#tvq").innerHTML = `<p class="small">Open movies.lifeofline.com/link on your phone</p>`); });
}
async function tvPair(fresh = false) {
  if (!fresh && tvCur && tvT && Date.now() < tvCur.expires - 5000) return tvPaint();
  tvPairStop(); const my = tvSeq;
  const st = (m) => { const e = $("#tvst"); if (e) e.textContent = m; };
  let pair;
  try { pair = await api.tvStart(/fire|AFT/i.test(navigator.userAgent) ? "Fire TV" : "TV"); }
  catch { if (my === tvSeq) { st("Couldn't get a code. Retrying…"); tvT = setTimeout(() => tvPair(true), 8000); } return; }
  if (my !== tvSeq) return;
  tvCur = pair; tvPaint();
  const poll = async () => {
    if (my !== tvSeq || S.user || !/^#signin/.test(location.hash)) return;
    if (Date.now() > pair.expires - 5000) return tvPair(true); // fresh code
    try {
      const r = await api.tvPoll(pair.code, pair.secret);
      if (my !== tvSeq) return;
      if (r.status === "approved") { st("Allowed! Signing you in…"); await api.tvSignIn(r.token); return; }
      if (r.status === "expired") return tvPair(true);
    } catch { /* keep trying */ }
    tvT = setTimeout(poll, 3000);
  };
  tvT = setTimeout(poll, 3000);
}
function vLink(code) {
  code = String(code).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  if (!S.user) { S.after = "#link" + (code ? "/" + code : ""); return `<div class="auth"><span class="eyebrow">Sign in on your TV</span><h1>First, sign in on this phone</h1>
    <p>Sign in here with the account you want on the TV. You'll come straight back to allow the TV.</p>
    <div class="row"><a class="btn gold" href="#signin" data-nav>Sign in</a><a class="btn ghost" href="#signup" data-nav>Create free account</a></div></div>`; }
  return `<div class="auth"><span class="eyebrow">Sign in on your TV</span><h1>Allow your TV?</h1>
    <p>Signed in as <b>${esc(S.user.email || S.user.phone || S.user.name)}</b>. Type the code shown on your TV${code ? " (already filled in from the QR)" : ""}.</p>
    <label class="f">Code on the TV<input id="tvin" value="${esc(code)}" maxlength="7" autocapitalize="characters" autocomplete="one-time-code" placeholder="ABC 123" style="text-transform:uppercase;letter-spacing:.2em;font-size:22px"></label>
    <p class="err" id="tverr" hidden></p>
    <button class="btn gold wide" data-tvallow>Allow this TV</button>
    <p class="small">Only allow a code that's on <b>your own</b> TV right now. Never type a code someone sent you. To sign the TV out later, use Sign out on the TV.</p></div>`;
}

function vAccount() {
  const s = S.sub;
  const planLine = S.premium ? (s?.status === "cancelling" ? `Premium till ${day(s.until)} · won't renew` : s?.mode === "subscription" ? `Premium · ₹${PRICE}/year · renews once a year` : `Premium till ${day(s?.until)}`) : "Free with ads";
  const adult = S.profile?.adult;
  return `<div class="ptitle"><h1>Account</h1>${S.premium ? `<span class="badge prem">Premium</span>` : `<span class="badge free">Free with ads</span>`}</div>
  <div class="cards">
    ${S.user ? `<div class="card"><h3>${esc(S.user.name || "You")}</h3>${S.user.email ? `<div class="kv"><span>Email</span><span>${esc(S.user.email)}</span></div>` : ""}${S.user.phone ? `<div class="kv"><span>Mobile</span><span>${esc(S.user.phone)}</span></div>` : ""}
      ${S.user.emailVerified || DEMO ? "" : `<p class="small">Check your inbox to verify your email. <button class="link" data-verify>Send again</button></p>`}
      <button class="btn ghost" data-signout data-nav>Sign out</button></div>`
    : `<div class="card hl"><h3>You're browsing as a guest</h3><p class="small">Everything is open to explore and free titles play right away. A free account saves your place in every title on all your devices, and is needed for Premium.</p>
      <div class="row"><a class="btn gold" href="#signup" data-nav>Create free account</a><a class="btn ghost" href="#signin" data-nav>Sign in</a></div></div>`}
    <div class="card"><h3>Plan</h3><div class="kv"><span>Current plan</span><span>${esc(planLine)}</span></div>
      ${S.premium ? (s?.status === "cancelling" ? `<a class="btn gold" href="#plans" data-nav>Renew</a>` : s?.mode === "subscription" || s?.mode === "test" ? `<button class="btn ghost" data-cancel data-nav>Cancel renewal</button>` : `<a class="btn ghost" href="#plans" data-nav>Renew early</a>`) : STORE_APP ? "" : `<a class="btn gold" href="#plans" data-nav>Get Premium · ₹${PRICE} a year</a>`}</div>
    <div class="card"><h3>Age</h3>
      ${adult == null ? `<p class="small">Add your date of birth to watch titles rated A (18+). It can't be changed later.</p>
        <label class="f">Date of birth<input type="date" id="dob" max="${new Date().toISOString().slice(0, 10)}" data-nav></label><button class="btn ghost" data-dob data-nav>Save</button>`
        : `<div class="kv"><span>Titles rated A</span><span>${adult ? "Allowed" : "Not allowed (under 18)"}</span></div>`}</div>
    <div class="card"><h3>Kids mode</h3><p class="small">Shows only titles rated U and U/A 7+ on this device. A 4-digit PIN is needed to leave it.</p>
      ${S.kids?.on ? `<button class="btn ghost" data-kidsoff data-nav>Leave Kids mode</button>` : `<label class="f">Choose a 4-digit PIN<input id="kpin" inputmode="numeric" maxlength="4" pattern="\\d{4}" autocomplete="off" data-nav></label><button class="btn ghost" data-kidson data-nav>Turn on Kids mode</button>`}</div>
    <div class="card"><h3>This device</h3><div class="kv"><span>TV layout</span><span>${S.tv ? "On" : "Off"}</span></div>
      <p class="small">Big tiles and remote-control arrows. Turns on by itself on Android TV, Fire TV and smart TVs.</p><button class="btn ghost" data-tvtog data-nav>${S.tv ? "Turn off" : "Turn on"} TV layout</button></div>
    ${S.tv ? "" : `<div class="card"><h3>Get the app</h3><div id="install-slot">${installCard()}</div></div>`}
    <div class="card"><h3>Help</h3><p class="small">Quick answers any time, or chat, call or WhatsApp the Lifeofline Helpdesk (9 AM – 9 PM, every day). Complaints about a title: we reply within 24 hours and resolve within 15 days.</p>
      <a class="btn gold" href="#help" data-nav>💬 Chat support</a>
      <a class="btn ghost" href="#grievance" data-nav>Contact the grievance officer</a>
      ${S.admin ? `<a class="btn gold" href="#admin" data-nav>Open Admin</a>` : ""}</div>
  </div>`;
}

function vGrievance() {
  return `<div class="auth wide"><span class="eyebrow">Grievance redressal</span><h1>Tell us what went wrong</h1>
    <p class="small">Lifeofline Pvt Ltd · Grievance Officer · ${esc(appConfig.supportEmail || "")}<br>We acknowledge every complaint within 24 hours and decide within 15 days, as the IT Rules 2021 require. Read our <a href="content-policy.html">content classification policy</a>.</p>
    <form id="grf" novalidate>
      <label class="f">Your name<input id="gn" required maxlength="80" value="${esc(S.user?.name || "")}" data-nav></label>
      <label class="f">Email for our reply<input id="ge" type="email" required value="${esc(S.user?.email || "")}" data-nav></label>
      <label class="f">Title it is about (optional)<input id="gt" maxlength="120" data-nav></label>
      <label class="f">What happened<textarea id="gx" rows="6" required maxlength="3000" data-nav></textarea></label>
      <p class="err" id="gerr" hidden></p>
      <button class="btn gold" type="submit" data-nav>Send</button>
    </form></div>`;
}

/* ---------- router ---------- */
let renderSeq = 0;
async function route() {
  const seq = ++renderSeq;
  const h = decodeURIComponent((location.hash || "#home").slice(1));
  let [r, arg, sub] = h.split("/");
  // Another poet's world: #mir/life/2 → the life page of Mir's world.
  const RW = worldBySlug(r); if (RW) [r, arg, sub] = h.split("/").slice(1);
  // Deep link to a moment: #play/<titleId>/<episodeId>/<seconds> opens the title and plays that episode from that second.
  if (r === "play" && arg && sub) { const at = Math.max(0, Number(h.split("/")[3]) || 0); location.replace("#t/" + encodeURIComponent(arg)); setTimeout(() => play(arg, sub, false, false, at), 400); return; }
  if (r === "help" || r === "help-live") { location.replace("#home"); setTimeout(() => (r === "help-live" && S.user ? help.goLive() : help.open()), 300); return; }
  let html = "", tab = r;
  /* [SHAYAR_MODE] */ if (SHAYAR_MODE && r === "shayar") { location.replace("#t/" + GHALIB_HERO); import("./shayar-mode.js").then((m) => m.openShayarMode({ premium: () => !!(S.premium || S.admin), hi: S.rlang === "hi" })); return; } /* [/SHAYAR_MODE] */
  if (r === "t") { html = await vTitle(arg, sub); tab = ""; }
  else if (r === "reels" || r === "movies") { location.replace("#home"); return; } // switched off for now (see HIDDEN_KINDS)
  else if (r === "series") html = vGrid(r);
  else if (r === "search") html = vSearch(S.q || "");
  else if (r === "people") { html = await vPeople(arg, RW || WG); tab = ""; }
  else if (r === "life") { html = await vLife(arg, RW || WG); tab = ""; }
  else if (r === "pictures") { html = await vPictures(arg, RW || WG); tab = ""; }
  else if (r === "w" && RW) { html = await vWork(RW, Number(arg)); tab = ""; }
  else if (r === "plans") html = vPlans();
  else if (r === "pitch") { html = vPitch(); tab = "pitch"; }
  else if (r === "account") html = vAccount();
  else if (r === "signin" || r === "signup" || r === "reset") { html = S.user ? vAccount() : vSignin(r === "signup" ? "up" : r === "reset" ? "reset" : "in"); tab = "account"; }
  else if (r === "grievance") html = vGrievance();
  else if (r === "link") { html = vLink(arg || ""); tab = "account"; }
  else if (r === "admin") {
    if (!S.admin) html = empty("Admins only.", `<a class="btn ghost" href="#account">Account</a>`);
    else { const m = await import("./admin.js"); if (seq !== renderSeq) return; html = `<div id="adm"></div>`; setTimeout(() => m.mountAdmin($("#adm"), { api, S, reload: async () => { await loadCatalogue(); } }), 0); }
  } else { html = vHome(); tab = "home"; }
  if (seq !== renderSeq) return;
  clearInterval(heroTimer);
  $("#app").innerHTML = html;
  shell(tab === "signin" ? "account" : tab);
  // Space above the page (header + demo bar): the banner and title backdrop slide up under it.
  document.documentElement.style.setProperty("--toph", ($(".top").offsetHeight + ($("#demo").hidden ? 0 : $("#demo").offsetHeight)) + "px");
  document.body.classList.toggle("home", tab === "home" && !!$("#hero"));
  document.body.classList.toggle("titlepg", r === "t");
  onScroll();
  if ($("#hero")) mountHero();
  clearTimeout(peekT);
  if (!S.keepScroll) window.scrollTo(0, 0);
  S.keepScroll = false;
  if (r === "life" && arg) { const c = document.getElementById("life-" + arg); if (c) setTimeout(() => c.scrollIntoView({ block: "start" }), 60); }
  if (r === "t") fillChapterRead();
  if (r === "w" && S.wfocus) { const el = document.getElementById("s" + S.wfocus); S.wfocus = 0; if (el) setTimeout(() => { el.scrollIntoView({ block: "center" }); el.classList.add("wfocus"); }, 80); }
  if (r === "people" && arg) { const c = document.getElementById("p-" + arg); if (c) setTimeout(() => { c.scrollIntoView({ block: "center" }); if (S.tv) c.querySelector("[data-nav]")?.focus({ preventScroll: true }); }, 60); }
  if (S.toChaps) { S.toChaps = false; $("#episodes")?.scrollIntoView({ block: "start" }); }
  if (S.tv) setTimeout(() => { const f = $("#app [data-nav]:not(input):not(textarea)"); if (f && !document.activeElement?.closest("#app")) f.focus({ preventScroll: true }); }, 30);
  if (r === "t") fillThumbs(arg);
  /* [SHAYAR_MODE] */ if (SHAYAR_MODE && r === "t" && arg === GHALIB_HERO) $(".dact")?.insertAdjacentHTML("beforeend", `<a class="btn ghost" href="#shayar" data-nav>🎧 ${tr("Shayar mode", "शायर मोड")}</a>`); /* [/SHAYAR_MODE] */
  /* [ALEXA_PROMO] */ if (r === "t" && arg === GHALIB_HERO) $(".dact")?.insertAdjacentHTML("afterend", `<a class="alexa-promo" href="https://www.amazon.in/dp/B0HTV6Y3R4/" target="_blank" rel="noopener"><span class="ap-ic" aria-hidden="true">🔊</span><span><b>${tr("Now on Alexa", "अब Alexa पर")}</b> · ${tr("Say", "बोलिए")} <q>Alexa, Ghalib Zinda Hai</q><small class="ap-alt">${tr("If Alexa doesn't open it, say: “Alexa, open Ghalib Zinda Hai”", "अगर Alexa न खोले तो बोलिए: “Alexa, open Ghalib Zinda Hai”")}</small><small>${tr("Ghalib recites every sher with its meaning, chapter by chapter. Free on any Echo or the Alexa app.", "ग़ालिब हर शेर मतलब के साथ सुनाते हैं, अध्याय दर अध्याय। किसी भी Echo या Alexa ऐप पर मुफ़्त।")}</small></span></a>`); /* [/ALEXA_PROMO] */
  if (r === "signin" && S.tv && !S.user) tvPair(); else tvPairStop();
  backPill(r);
  mountFlips(); fillContNames(); if (tab === "home") fillGhalibEps();
  /* [SHER_OF_DAY] */ if (SHER_OF_DAY && tab === "home") fillSherOfDay(); /* [/SHER_OF_DAY] */
  if (r === "search") { const q = $("#q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); loadSherIndex().catch(() => {}); fillShers(S.q || ""); }
}
window.addEventListener("hashchange", () => { if (history.state?.player) return; route(); });

// Header is see-through over the banner and turns solid once the page scrolls.
function onScroll() { document.querySelector(".top")?.classList.toggle("solid", window.scrollY > 40); }
window.addEventListener("scroll", onScroll, { passive: true });

// Row arrows (computer): scroll a row by almost a screen.
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-scroll]"); if (!b) return;
  const tr = b.parentElement.querySelector(".track"); tr.scrollBy({ left: Number(b.dataset.scroll) * tr.clientWidth * 0.85, behavior: calm() ? "auto" : "smooth" });
});

// Hover preview (computer) and focus preview (TV): the tile grows a little and plays its teaser.
const canHover = matchMedia("(hover: hover) and (pointer: fine)");
let peekT = 0;
function peek(tileEl) {
  clearTimeout(peekT);
  if (!tileEl?.dataset.teaser || calm()) return;
  peekT = setTimeout(() => {
    if (tileEl.classList.contains("peek")) return;
    $$(".tile.peek").forEach(unpeek);
    const box = $(".poster", tileEl); if (!box) return;
    const v = document.createElement("video");
    Object.assign(v, { src: tileEl.dataset.teaser, muted: true, loop: true, playsInline: true, autoplay: true });
    v.className = "tvid"; v.setAttribute("aria-hidden", "true");
    box.append(v); v.play().catch(() => {});
    tileEl.classList.add("peek");
  }, 450);
}
function unpeek(tileEl) { clearTimeout(peekT); if (!tileEl) return; tileEl.classList.remove("peek"); $$("video.tvid", tileEl).forEach((v) => v.remove()); }
// Only on computers with a mouse: on a phone, any listener on "mouseover" makes the iPhone treat the first tap as a
// hover (and wait for a second tap) whenever something on the page changes at that moment.
if (canHover.matches) document.addEventListener("mouseover", (e) => { const t = e.target.closest(".tile"); if (t) peek(t); });
if (canHover.matches) document.addEventListener("mouseout", (e) => { const t = e.target.closest(".tile"); if (t && !t.contains(e.relatedTarget)) unpeek(t); });
document.addEventListener("focusin", (e) => { if (!S.tv) return; const t = e.target.closest?.(".tile"); $$(".tile.peek").forEach((x) => x !== t && unpeek(x)); if (t) peek(t); });

/* ---------- actions ---------- */
async function play(titleId, epId, trailer = false, listen = false, at = null) {
  const t = withStarter(byId(titleId) || (await api.title(titleId)));
  if (!t) return toast("This title isn't available.");
  markEngaged();
  if (!trailer && isSoon(t) && !S.admin) return toast(`${t.title} is coming soon.`);
  const eps = S.eps?.id === titleId ? S.eps.eps : await episodesOf(titleId);
  S.eps = { id: titleId, eps };
  const p = S.progress[titleId];
  if (!epId && !trailer) epId = p?.epId || eps[0]?.id;
  const startAt = at != null ? at : !trailer && p && p.epId === epId && p.pos < (p.dur || 0) - 30 ? p.pos : 0;
  openPlayer({
    api, title: t, episodes: eps, epId, trailer, startAt, listen, about: worldOf(t.id) ? (ep, view) => aboutEpisode(ep, view, worldOf(t.id)) : undefined, footFix: t.id === GHALIB_HERO ? (ep) => GH_FOOT[String(ep?.n)] || null : undefined, onLeave: (r) => { S.back = { ...r, at: Date.now() }; store.set("backTo", S.back); }, exactStart: at != null, ads: S.ads, direct: !t.trailerUid && t.teaser ? t.teaser : "",
    onNeedPlan: () => { location.hash = "#plans"; },
    onNeedSignIn: () => joinSheet("Create a free account to watch this", "This title is rated A (18+), so we need an account with your date of birth first."),
    onNeedAge: () => { location.hash = "#account"; },
    onClosed: async () => { if (S.user) { S.progress = await api.getProgress().catch(() => S.progress); S.keepScroll = true; route(); } else if (!trailer) nudgeJoin(); },
  });
}

async function subscribe(btn) {
  if (STORE_APP) { location.hash = "#plans"; return; }
  if (!S.user) return joinSheet(`Create a free account to get Premium`, `Your ₹${PRICE} yearly plan is linked to your account, so it works on your phone, computer and TV.`, "#plans");
  if (btn) btn.disabled = true;
  try {
    const o = await api.subStart();
    if (o.mode === "test") return confirmSheet(`<span class="eyebrow">${DEMO ? "Demo mode" : "Test mode"}</span><h2>Start Premium?</h2><p>No money is taken${DEMO ? " in the demo" : " until Razorpay keys are added on Render"}.</p>`, "Start Premium", async () => { await api.subVerify({}); await afterPaid(); });
    await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    const opts = {
      key: o.keyId, name: "Lifeofline Movies", description: o.mode === "subscription" ? `Premium · ₹${o.price}/year` : `Premium · 1 year`,
      prefill: { name: S.user.name, email: S.user.email }, theme: { color: "#f4ad3d" },
      handler: async (r) => { try { await api.subVerify(r); await afterPaid(); } catch (e) { toast(e.message, 5000); } },
      modal: { ondismiss: () => { if (btn) btn.disabled = false; } },
    };
    if (o.mode === "subscription") opts.subscription_id = o.subscriptionId; else { opts.order_id = o.orderId; opts.amount = o.price * 100; opts.currency = "INR"; }
    const rz = new window.Razorpay(opts);
    // Razorpay's own reason (card declined, UPI timed out, website not approved …) instead of a generic error.
    rz.on("payment.failed", (r) => { const er = r?.error || {}; toast(`Payment didn't go through: ${er.description || er.reason || "unknown reason"}${er.reason ? ` (${er.reason})` : ""}`, 7000); if (btn) btn.disabled = false; });
    rz.open();
  } catch (e) { toast(e.message, 7000); }
  finally { if (btn) btn.disabled = false; }
}
async function afterPaid() { await loadMine(); toast("You're Premium. Everything is unlocked and ads are off.", 4000); location.hash = "#home"; route(); }

// In-page confirmation (no browser dialogs).
// Guests can open everything. When they do something that needs an account, this asks them to make one,
// then brings them back to where they were.
function joinSheet(title, why, back = location.hash || "#home") {
  $$(".sheet-ov.join").forEach((x) => x.remove());
  const ov = document.createElement("div"); ov.className = "sheet-ov join";
  ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Create an account"><span class="eyebrow">Free account</span><h2>${esc(title)}</h2><p>${esc(why)}</p>
    <div class="row"><button class="btn gold" data-jgo="#signup">Create free account</button><button class="btn ghost" data-jgo="#signin">Sign in</button></div>
    <p class="small"><button class="link" data-jno>Not now, keep browsing</button></p></div>`;
  document.body.append(ov);
  ov.addEventListener("click", (e) => {
    const go = e.target.closest("[data-jgo]");
    if (go) { S.after = back; ov.remove(); location.hash = go.dataset.jgo; return; }
    if (e.target === ov || e.target.closest("[data-jno]")) ov.remove();
  });
  $("[data-jgo]", ov).focus();
}
let nudged = false;
try { nudged = sessionStorage.getItem("lm_nudged") === "1"; } catch { /* private mode */ }
function nudgeJoin() {
  if (S.user || nudged) return;
  nudged = true; try { sessionStorage.setItem("lm_nudged", "1"); } catch { /* private mode */ }
  joinSheet("Enjoying Lifeofline Movies?", "Create a free account to keep your place in every title and get new releases first. It takes 30 seconds.");
}

function confirmSheet(html, okLabel, onOk) {
  const ov = document.createElement("div"); ov.className = "sheet-ov";
  ov.innerHTML = `<div class="sheet" role="dialog">${html}<p class="err" hidden></p><div class="row"><button class="btn gold" data-ok>${esc(okLabel)}</button><button class="btn ghost" data-no>Cancel</button></div></div>`;
  document.body.append(ov);
  const close = () => ov.remove();
  ov.addEventListener("click", async (e) => {
    if (e.target === ov || e.target.closest("[data-no]")) return close();
    if (e.target.closest("[data-ok]")) { const b = e.target.closest("[data-ok]"); b.disabled = true; try { await onOk(ov); close(); } catch (er) { const p = $(".err", ov); p.textContent = er.message; p.hidden = false; b.disabled = false; } }
  });
  $("[data-ok]", ov).focus();
  return ov;
}

// Mobile number + OTP: one sheet, two steps (send the SMS, then type the 6-digit code).
function phoneSheet() {
  $$(".sheet-ov.phone").forEach((x) => x.remove());
  const ov = document.createElement("div"); ov.className = "sheet-ov phone";
  ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Continue with mobile number"><span class="eyebrow">Lifeofline Movies</span><h2>Continue with mobile number</h2>
    <p class="small" style="margin:0">We'll send a 6-digit OTP by SMS. New here? This creates your free account.</p>
    <label class="f">Mobile number<div class="ph-row"><span class="ph-cc">+91</span><input id="ph-num" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="12" placeholder="98765 43210" data-nav></div></label>
    <label class="f" id="ph-code-wrap" hidden>OTP<input id="ph-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit code" data-nav></label>
    <p class="err" id="ph-err" hidden></p>
    <button class="btn gold wide" data-ph="send" data-nav>Send OTP</button>
    <button class="btn gold wide" data-ph="verify" hidden data-nav>Verify and continue</button>
    <button class="link" data-ph="resend" hidden>Resend OTP</button>
    <p class="small" style="margin:0">Standard SMS rates may apply. Protected by reCAPTCHA: Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms</a> apply.</p>
    <button class="btn ghost wide" data-ph="close" data-nav>Cancel</button></div>`;
  document.body.append(ov);
  let timer = 0;
  const q = (s) => $(s, ov), err = (m) => { q("#ph-err").textContent = m; q("#ph-err").hidden = !m; };
  const close = () => { clearInterval(timer); ov.remove(); };
  async function send(btn) {
    const n = q("#ph-num").value.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(n)) return err("Enter your 10-digit mobile number.");
    btn.disabled = true; err("");
    try {
      await api.phoneStart("+91" + n);
      q("[data-ph=send]").hidden = true; q("#ph-code-wrap").hidden = false; q("[data-ph=verify]").hidden = false; q("#ph-code").focus();
      const rs = q("[data-ph=resend]"); let left = 30; rs.hidden = false; rs.disabled = true; rs.textContent = `Resend OTP in ${left}s`;
      clearInterval(timer); timer = setInterval(() => { left--; if (left <= 0) { clearInterval(timer); rs.disabled = false; rs.textContent = "Resend OTP"; } else rs.textContent = `Resend OTP in ${left}s`; }, 1000);
    } catch (e) { err(e.message); }
    finally { btn.disabled = false; }
  }
  ov.addEventListener("click", async (e) => {
    if (e.target === ov) return close();
    const b = e.target.closest("[data-ph]"); if (!b) return;
    const a = b.dataset.ph;
    if (a === "close") close();
    else if (a === "send") send(b);
    else if (a === "resend") { q("#ph-code-wrap").hidden = true; q("[data-ph=verify]").hidden = true; b.hidden = true; q("[data-ph=send]").hidden = false; send(q("[data-ph=send]")); }
    else if (a === "verify") {
      const code = q("#ph-code").value.replace(/\D/g, ""); if (code.length !== 6) return err("Enter the 6-digit OTP.");
      b.disabled = true; err("");
      try { await api.phoneConfirm(code); close(); toast("Signed in."); } catch (er) { err(er.message); b.disabled = false; }
    }
  });
  q("#ph-code").addEventListener("input", (e) => { if (e.target.value.replace(/\D/g, "").length === 6) q("[data-ph=verify]").click(); });
  q("#ph-num").focus();
}

const pinHash = async (pin) => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("lm-kids:" + pin)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); };

document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-play],[data-trailer],[data-lang],[data-pgroup],[data-picgroup],[data-rlang],[data-chtab],[data-avail],[data-hero],[data-share],[data-subscribe],[data-signout],[data-cancel],[data-dob],[data-kidson],[data-kidsoff],[data-tvtog],[data-google],[data-facebook],[data-phone],[data-verify],[data-claim],[data-demo-reset]");
  if (!el) return;
  if (el.dataset.play) { if (el.tagName === "A") e.preventDefault(); return play(el.dataset.play, el.dataset.ep, false, el.hasAttribute("data-listen")); }
  if (el.dataset.trailer) return play(el.dataset.trailer, null, true);
  if (el.dataset.rlang) { S.rlang = el.dataset.rlang; store.set("rlang", S.rlang); S.keepScroll = true; return route(); }
  if (el.dataset.chtab) { S.chtab = el.dataset.chtab; const rd = el.dataset.chtab === "read"; $("#chread").hidden = !rd; $("#episodes").hidden = rd; $$("[data-chtab]").forEach((b) => b.classList.toggle("on", b === el)); return; }
  if (el.dataset.picgroup) { S.picgroup = el.dataset.picgroup; S.keepScroll = true; return route(); }
  if (el.dataset.pgroup) { S.pgroup = el.dataset.pgroup; S.keepScroll = true; return route(); }
  if (el.dataset.lang) { S.lang = el.dataset.lang; store.set("lang", S.lang); S.keepScroll = true; return route(); }
  if (el.dataset.avail) { S.avail = el.dataset.avail; S.keepScroll = true; return route(); }
  if (el.dataset.share) {
    const t = byId(el.dataset.share); const url = `${location.origin}${location.pathname}#t/${el.dataset.share}`;
    try { if (navigator.share) await navigator.share({ title: t?.title, text: `Watch ${t?.title} on Lifeofline Movies`, url }); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch { /* cancelled */ }
    return;
  }
  if (el.hasAttribute("data-subscribe")) return subscribe(el);
  if (el.hasAttribute("data-signout")) { await api.signOut(); toast("Signed out"); location.hash = "#home"; return; }
  if (el.hasAttribute("data-cancel")) return confirmSheet(`<h2>Cancel renewal?</h2><p>You keep Premium till ${day(S.sub?.until)}. After that, free titles still play with ads.</p>`, "Cancel renewal", async () => { await api.subCancel(); await loadMine(); toast("Renewal cancelled"); route(); });
  if (el.hasAttribute("data-dob")) {
    if (!S.user) return joinSheet("Create a free account first", "Your date of birth is saved to your account.");
    const v = $("#dob")?.value; if (!v) return toast("Pick your date of birth.");
    return confirmSheet(`<h2>Save ${esc(new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }))}?</h2><p>Your date of birth can't be changed later.</p>`, "Save", async () => { const r = await api.setDob(v); S.profile = { ...(S.profile || {}), adult: r.adult }; toast("Saved"); route(); });
  }
  if (el.hasAttribute("data-kidson")) {
    const pin = $("#kpin")?.value || ""; if (!/^\d{4}$/.test(pin)) return toast("Enter 4 digits for the PIN.");
    S.kids = { on: true, pin: await pinHash(pin) }; store.set("kids", S.kids); toast("Kids mode is on"); location.hash = "#home"; return route();
  }
  if (el.hasAttribute("data-kidsoff")) {
    return confirmSheet(`<h2>Leave Kids mode</h2><label class="f">PIN<input id="kout" inputmode="numeric" maxlength="4" autocomplete="off"></label>`, "Leave Kids mode", async (ov) => {
      if ((await pinHash($("#kout", ov).value)) !== S.kids.pin) throw new Error("That PIN isn't right.");
      S.kids = null; store.set("kids", null); toast("Kids mode is off"); route();
    });
  }
  if (el.hasAttribute("data-tvtog")) { S.tv = !S.tv; store.set("tv", S.tv); return route(); }
  if (el.hasAttribute("data-google")) { try { await api.google(); } catch (er) { const p = $("#aerr"); if (p) { p.textContent = er.message; p.hidden = false; } } return; }
  if (el.hasAttribute("data-facebook")) { try { await api.facebook(); } catch (er) { const p = $("#aerr"); if (p) { p.textContent = er.message; p.hidden = false; } } return; }
  if (el.hasAttribute("data-phone")) return phoneSheet();
  if (el.hasAttribute("data-verify")) { try { await api.sendVerify(); toast("Verification email sent"); } catch (er) { toast(er.message); } return; }
  if (el.hasAttribute("data-claim")) { try { await api.claimAdmin(); S.admin = true; toast("You're an admin now"); location.hash = "#admin"; } catch (er) { toast(er.message, 4000); } return; }
  if (el.hasAttribute("data-demo-reset")) { api.resetDemo?.(); location.reload(); }
});

document.addEventListener("input", (e) => {
  if (e.target.id !== "q") return;
  S.q = e.target.value;
  clearTimeout(S.qT); S.qT = setTimeout(() => { const pos = e.target.selectionStart; route().then(() => { const q = $("#q"); if (q) q.setSelectionRange(pos, pos); }); }, 220);
});

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-tvallow]"); if (!b) return;
  const err = $("#tverr"); err.hidden = true;
  const code = ($("#tvin").value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) { err.textContent = "Type the 6 letters and numbers shown on your TV."; err.hidden = false; return; }
  b.disabled = true;
  try { const r = await api.tvApprove(code); $("#app").innerHTML = `<div class="auth"><span class="eyebrow">Done</span><h1>✓ Your ${esc(r?.device || "TV")} is signing in</h1><p>It will show your account in a few seconds. You can put your phone away.</p><a class="btn ghost" href="#home">Back to Home</a></div>`; }
  catch (er) { err.textContent = er.message; err.hidden = false; b.disabled = false; }
});

document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "authf") {
    const err = $("#aerr"); err.hidden = true;
    const show = (m) => { err.textContent = m; err.hidden = false; };
    const email = $("#ae").value.trim(), pass = $("#ap")?.value || "", name = $("#an")?.value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return show("Enter a valid email address.");
    const b = $("button[type=submit]", f); b.disabled = true;
    try {
      if (location.hash === "#reset") { await api.resetPassword(email); show("Check your inbox for a reset link."); return; }
      if (pass.length < 6) return show("Use a password of at least 6 characters.");
      if (location.hash === "#signup") { if (!name) return show("Enter your name."); await api.signUp(name, email, pass); }
      else await api.signIn(email, pass);
    } catch (er) { show(er.message); } finally { b.disabled = false; }
  }
  if (f.id === "grf") {
    const err = $("#gerr"); err.hidden = true;
    const d = { name: $("#gn").value.trim(), email: $("#ge").value.trim(), title: $("#gt").value.trim(), text: $("#gx").value.trim() };
    if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || d.text.length < 10) { err.textContent = "Add your name, a valid email and a few words about the problem."; err.hidden = false; return; }
    try { await api.grievance(d); $("#app").innerHTML = `<div class="auth"><span class="eyebrow">Received</span><h1>Thanks, we have your complaint</h1><p>We'll reply to ${esc(d.email)} within 24 hours and resolve it within 15 days.</p><a class="btn ghost" href="#home">Back to Home</a></div>`; }
    catch (er) { err.textContent = er.message; err.hidden = false; }
  }
});

/* ---------- TV remote: arrow keys move between tiles and buttons ---------- */
document.addEventListener("keydown", (e) => {
  if (!S.tv || document.body.classList.contains("playing") || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  if (e.target.matches?.("input, textarea, select") && ["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const all = $$("[data-nav], .sheet-ov button, .sheet-ov input").filter((x) => x.offsetParent !== null);
  const cur = document.activeElement;
  if (!all.includes(cur)) { all[0]?.focus(); e.preventDefault(); return; }
  const best = spatialPick(all, cur, e.key);
  if (best) { e.preventDefault(); best.focus({ preventScroll: true }); best.scrollIntoView({ block: e.key === "ArrowUp" || e.key === "ArrowDown" ? "center" : "nearest", inline: "center", behavior: "smooth" }); }
});

/* ---------- start ---------- */
if ("serviceWorker" in navigator && !DEMO && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
initInstall();
// A Google/Facebook sign-in that came back with a problem: say so on the sign-in screen.
window.addEventListener("lm-auth-error", (e) => { const p = $("#aerr"); if (p) { p.textContent = e.detail; p.hidden = false; } else toast(e.detail, 5000); });
shell("home");
// Chat support: the helper answers right away; "Chat with us" reaches the Lifeofline Helpdesk (shared with ArtistCart).
const HELPDESK = { email: appConfig.supportEmail || "ibmhclms@gmail.com" };
const help = createHelp({
  brand: "Lifeofline Movies", accent: "#f4ad3d", accentInk: "#2a1a02", ink: "#2a2237", faqs: HELP_FAQS, starters: HELP_STARTERS, hours: { from: 9, to: 21 },
  theme: { surface: "var(--ink-2)", text: "var(--fg)", bg: "var(--ink)", line: "var(--line)", muted: "var(--muted)" },
  contact: () => HELPDESK, user: () => (S.user ? { uid: S.user.uid, name: S.user.name } : null),
  live: {
    watch: (cb) => api.watchSupportMsgs(S.user.uid, (l) => cb(l.map((m) => ({ from: m.from === S.user.uid ? "me" : m.from, name: m.name || "", text: m.kind === "transcript" ? "📋 " + m.text : m.text })))),
    send: (text, transcript) => api.supportSend(text, transcript, { name: S.user?.name || "", premium: S.premium }),
    seen: () => api.supportSeen(),
  },
  signIn: () => { location.hash = "#signin"; },
  bottom: () => (getComputedStyle($("#tabbar") || document.body).display !== "none" && $("#tabbar")?.offsetHeight ? $("#tabbar").offsetHeight + 12 : 16),
  hidden: () => !!history.state?.player || location.hash.startsWith("#admin") || S.tv,
});
window.__help = help;
// The Helpdesk number and email are set once in ArtistCart Admin → Support and used by both apps.
fetch("https://firestore.googleapis.com/v1/projects/aaj-ke-kalakaar/databases/(default)/documents/config/support").then((r) => (r.ok ? r.json() : null)).then((d) => {
  const f = d?.fields || {}; for (const k of ["phone", "whatsapp", "email"]) if (f[k]?.stringValue) HELPDESK[k] = f[k].stringValue; help.refresh();
}).catch(() => {});
let helpStop = null;
await loadCatalogue();
S.ready = true;
route();
// First time an admin opens the app: add the 20 Lifeofline films as "Coming soon" titles (only if none are there yet).
async function addStarterTitles({ force = false } = {}) {
  const have = new Set((await api.allTitles()).map((t) => t.id));
  const missing = STARTER_TITLES.filter((t) => !have.has(t.id));
  if (!missing.length || (!force && missing.length < STARTER_TITLES.length)) return 0;
  for (const t of missing) await api.saveTitle({ ...t, episodeCount: 0 });
  await loadCatalogue();
  return missing.length;
}
window.__addStarterTitles = addStarterTitles;

/* ---------- guest pass: movies.lifeofline.com/?pass=CODE signs in a Premium guest account, no password ---------- */
{
  const q = new URLSearchParams(location.search), code = q.get("pass");
  if (code) {
    q.delete("pass"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    api.passSignIn(code)
      .then((r) => toast(`Welcome, ${r.name}! You have full Premium access till ${new Date(r.until).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}.`, 6000))
      .catch((e) => toast(e.message || "This guest link didn't work.", 6000));
  }
}

api.onAuth(async (u) => {
  help.reset(); help.setUnread(0); helpStop?.(); helpStop = u ? api.watchSupportThread(u.uid, (t) => help.setUnread(t?.userUnread ? 1 : 0)) : null;
  S.user = u;
  await loadMine();
  if (S.admin) addStarterTitles().then((n) => { if (n) { toast(`Added ${n} Lifeofline films as “Coming soon”.`, 4000); route(); } }).catch((e) => console.warn("starter titles", e));
  if (u && S.after) { const go = S.after; S.after = null; location.hash = go; }
  else if (u && /^#(signin|signup|reset)$/.test(location.hash)) location.hash = "#home";
  route();
});

/* ---------- search inside the ghazals: any part of a sher, typed or spoken ---------- */
const GHALIB = "ghalib-zinda-hai";
const gnum = (x) => String(parseInt(x, 10) || "");
async function ghalibEpisodes() {
  if (S.ghalibEps && Date.now() - S.ghalibEps.at < 5 * 60e3) return S.ghalibEps.list;
  const list = await episodesOf(GHALIB).catch(() => []);
  S.ghalibEps = { at: Date.now(), list }; return list;
}
// Where this sher is recited in the episode (from the episode's sher timings), or null.
function sherTime(ep, hit) {
  const sh = Array.isArray(ep?.shers) ? ep.shers : [];
  if (!sh.length) return null;
  const want = soundKey(hit.text.split("\n")[0]);
  const byText = sh.find((x) => x.text && soundKey(String(x.text).split("\n")[0]) === want);
  if (byText) return byText.t;
  return sh.length === hit.of ? sh[hit.n - 1]?.t ?? null : null;
}
// [SHER_OF_DAY] Pick one sher a day (same all day, changes daily) and show it on the home screen.
let SHER_DAY = null; // the chosen sher, kept for the Share button
async function fillSherOfDay() {
  const host = $("#sherOfDay"); if (!host) return;
  const idx = await loadSherIndex().catch(() => null); if (!idx || !host.isConnected) return;
  const eps = await ghalibEpisodes().catch(() => []); if (!host.isConnected) return;
  // Map ghazal number -> a playable episode, so the daily sher can always be played.
  const epByG = new Map();
  for (const e of eps) { if (e.uid || e.video || e.duration) { const k = gnum(e.ghazal); if (k && !epByG.has(k)) epByG.set(k, e); } }
  const playable = idx.rows.filter((r) => epByG.has(gnum(r.g)));
  const pool = playable.length ? playable : idx.rows;
  if (!pool.length) { host.hidden = true; return; }
  const d = new Date(); const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  const row = pool[h % pool.length];
  SHER_DAY = row;
  const ep = epByG.get(gnum(row.g));
  const at = ep ? sherTime(ep, { text: row.text, n: row.n, of: row.of }) : null;
  const lines = esc(row.text).replace(/\n/g, "<br>");
  const where = ep ? `${tr("Episode", "एपिसोड")} ${ep.n}${ep.name ? ": " + esc(ep.name) : ""}` : "";
  host.innerHTML = `<div class="rail-h"><h2>${tr("Sher of the day", "आज का शेर")}</h2></div>
    <div class="sod">
      <p class="sod-t" lang="hi">${lines}</p>
      <p class="sod-m">${tr("Mirza Ghalib", "मिर्ज़ा ग़ालिब")}${row.title ? ` · “${esc(row.title)}”` : ""}${where ? ` · ${where}` : ""}</p>
      <div class="sod-r">
        ${ep ? `<button class="btn gold sm" data-shplay="${esc(ep.id)}" data-at="${at ?? ""}" data-nav>▶ ${at != null ? tr("Play from this sher", "यहीं से सुनें") : tr("Play the ghazal", "ग़ज़ल सुनें")}</button>` : ""}
        <button class="btn ghost sm" data-sherday-share>${tr("Share", "शेयर")}</button>
      </div>
    </div>`;
  host.hidden = false;
}
// [/SHER_OF_DAY]
let WIDX = null;
async function fillWorks(q) {
  const box = $("#workhits"); if (!box) return;
  const qq = String(q || "").trim(); if (qq.length < 3) { box.innerHTML = ""; return; }
  WIDX ||= fetch("series/works-index.json").then((r) => r.json()).then((rows) => rows.map((r) => ({ r, k: soundKey(`${r[3]} ${r[5]}`), e: String(r[4] || "").toLowerCase() }))).catch(() => { WIDX = null; return []; });
  const rows = await WIDX; if ($("#q")?.value.trim() !== qq && S.q !== qq) return;
  const key = soundKey(qq), low = qq.toLowerCase();
  const hits = rows.filter((x) => (key.length >= 3 && x.k.includes(key)) || x.e.includes(low)).slice(0, 24);
  if (!hits.length) { box.innerHTML = ""; return; }
  const none = $("#qnone"); if (none) none.hidden = true;
  box.innerHTML = `<h2 class="rowh">${tr("Ghazals and poems", "ग़ज़लें और नज़्में")} <span class="small">${hits.length === 24 ? "24+" : hits.length}</span></h2><div class="whits">${hits.map(({ r }) => {
    const W = worldBySlug(r[0]); const t = W && byId(W.id); if (!W || !t) return "";
    return `<a class="whit" href="${wh(W, `w/${r[1]}`)}" data-nav><b>${esc(r[3])}</b><span lang="hi">${esc(r[5] || "")}</span><small>${esc(t.title.split(" — ")[0])} · ${r[1]}${r[4] ? ` · ${esc(r[4])}` : ""}</small></a>`; }).join("")}</div>`;
}
// Any line of any sher, across every poet: each poet's sher list (as sound keys) loads the first time someone searches.
const LINE_SLUGS = ["mir", "dagh", "zauq", "momin", "zafar", "dard", "hasrat", "jigar", "majaz", "nazeer", "akbar", "anees", "sauda", "aatish", "ameer", "hali", "wali", "mushafi", "nasikh", "shefta"];
let LKEYS = null;
const lsk = (k) => k.replace(/[aeiouyh]/g, ""); // consonant skeleton: "chupke" and "chupake" meet
const LSTOP = new Set(["ki", "ke", "ka", "ko", "se", "me", "men", "hun", "he", "hen", "to", "bhi", "na", "n", "ne", "jo", "o", "ye", "vo", "ik", "ek", "hai", "hain", "main"]);
async function fillLines(q) {
  const box = $("#linehits"); if (!box) return;
  const qq = String(q || "").trim(), toks = soundKey(qq).split(" ").filter(Boolean);
  const need = toks.filter((t) => !LSTOP.has(t) && lsk(t).length >= 2);
  if (toks.length < 2 || !need.length) { box.innerHTML = ""; return; }
  const my = (S.lineQ = qq);
  if (!LKEYS) box.innerHTML = `<div class="shload" role="status"><span class="spin" aria-hidden="true"></span>${tr("Searching every sher of 20 poets…", "20 शायरों के हर शेर में खोज रहे हैं…")}</div>`;
  LKEYS ||= Promise.all(LINE_SLUGS.map((sl) => fetch(`series/${sl}/keys.json`).then((r) => r.json()).then((rows) => rows.map((x) => { const k = " " + x[2].replace(/\|/g, " | ") + " "; return [sl, x[0], x[1], k, lsk(k)]; })).catch(() => []))).then((a) => a.flat());
  const all = await LKEYS; if (S.lineQ !== my) return;
  const hits = [];
  for (const r of all) {
    const k = r[3]; let at = -1, inOrder = 0, ok = true;
    let exact = 0;
    for (const t of need) { let p = k.indexOf(" " + t); if (p >= 0) exact++; else { p = r[4].indexOf(" " + lsk(t)); if (p >= 0) p = p * k.length / r[4].length; }
      if (p < 0) { ok = false; break; } if (p > at) inOrder++; at = p; }
    if (!ok) continue;
    const extra = toks.filter((t) => !need.includes(t) && k.includes(" " + t + " ")).length;
    const phrase = k.includes(" " + toks.join(" ")) ? 12 : r[4].includes(" " + lsk(toks.join(" "))) ? 8 : 0;
    hits.push([phrase + exact * 3 + inOrder * 2 + extra, r]); if (hits.length > 2000) break;
  }
  hits.sort((a, b) => b[0] - a[0]);
  const top = hits.slice(0, 10).map((h) => h[1]);
  if (!top.length) { box.innerHTML = ""; return; }
  const none = $("#qnone"); if (none) none.hidden = true;
  const rows = await Promise.all(top.map(async ([sl, n, k]) => { const W = worldBySlug(sl); if (!W) return ""; const t = byId(W.id); const tx = await workText(W, n);
    await loadLineup(W); const x = (W.LINEUP || []).find((y) => y[0] === n) || [];
    const lines = tx?.s?.[k - 1] || []; if (!lines.length) return "";
    return `<a class="whit lhit" href="${wh(W, `w/${n}`)}" data-wfocus="${k}" data-nav><span lang="hi">${lines.map(esc).join("<br>")}</span><small>${esc((t?.title || "").split(" — ")[0])} · ${esc(x[2] || "")} · ${tr(`sher ${k}`, `शेर ${k}`)}</small></a>`; }));
  if (S.lineQ !== my) return;
  box.innerHTML = `<h2 class="rowh">${tr("Shers of all poets", "सभी शायरों के शेर")} <span class="small">${hits.length > 10 ? (hits.length > 2000 ? "2000+" : hits.length) : top.length}</span></h2><div class="whits">${rows.join("")}</div>`;
}
document.addEventListener("click", (e) => { const a = e.target.closest("[data-wfocus]"); if (a) S.wfocus = Number(a.dataset.wfocus); });
async function fillShers(q) {
  fillWorks(q); fillLines(q);
  const box = $("#shers"); if (!box) return;
  const qq = String(q || "").trim();
  { const ph = $("#pplhits"); if (ph) { ph.innerHTML = peopleHits(qq); if (ph.innerHTML) { const nn = $("#qnone"); if (nn) nn.hidden = true; } } }
  if (qq.length < 3) { box.innerHTML = ""; return; }
  const my = (S.sherQ = qq);
  // show "searching" straight away if the answer takes more than a moment (first search loads the sher list)
  const spinT = setTimeout(() => { if (S.sherQ === my && $("#shers")) $("#shers").innerHTML = `<div class="shload" role="status"><span class="spin" aria-hidden="true"></span>Searching 2,047 shers of Ghalib for “${esc(qq)}”…</div>`; }, 120);
  let hits;
  try { hits = await searchShers(qq, 6); } catch { clearTimeout(spinT); box.innerHTML = ""; return; }
  clearTimeout(spinT);
  if (S.sherQ !== my || !$("#shers")) return;
  if (!hits.length) { const b2 = $("#shers"); if (b2) b2.innerHTML = qq.split(/\s+/).length >= 2 ? `<p class="shnone">No sher matches “${esc(qq)}”. Try a few more words, or another part of the line.</p>` : ""; return; }
  const none = $("#qnone"); if (none) none.hidden = true;
  const eps = await ghalibEpisodes();
  if (S.sherQ !== my) return;
  const title = byId(GHALIB);
  box.innerHTML = `<h2 class="rowh">Shers</h2>` + hits.map((h, qi) => {
    const ep = eps.find((e) => gnum(e.ghazal) === gnum(h.g) && (e.uid || e.video || e.duration));
    const at = ep ? sherTime(ep, h) : null;
    const lines = h.text.split("\n").map((l, i) => `<span class="${i === h.line ? "on" : ""}">${esc(l)}</span>`).join("");
    const where = ep ? `${esc(title?.title || "Ghalib Zinda Hai")} · Episode ${ep.n}${ep.name ? ": " + esc(ep.name) : ""}` : "Coming soon on Lifeofline";
    /* [MEANING_LAYER] */ const mean = MEANING_LAYER ? meaningFor(h.g, h.n) : null; /* [/MEANING_LAYER] */
    return `<article class="sherhit">
      <p class="sht" lang="hi">${lines}</p>
      <p class="shm">Mirza Ghalib · ${h.n === 1 ? "opening sher (matla)" : `from the ghazal “${esc(h.title)}”`}${h.year ? " · " + esc(h.year) : ""} · sher ${h.n} of ${h.of}</p>
      <p class="shm">${where}</p>
      <div class="row">${ep ? `<button class="btn gold sm" data-shplay="${esc(ep.id)}" data-at="${at ?? ""}" data-nav>▶ ${at != null ? `Play from this sher (${tfmt(at)})` : "Play the ghazal"}</button>` : ""}${/* [MEANING_LAYER] */ mean ? `<button class="btn ghost sm" data-qmean="${qi}" aria-expanded="false">${tr("Meaning", "मतलब")}</button>` : "" /* [/MEANING_LAYER] */}<a class="btn ghost sm" href="#t/${GHALIB}" data-nav>${ep ? "All episodes" : tr("See the series", "सीरीज़ देखें")}</a></div>
      ${/* [MEANING_LAYER] */ mean ? `<div class="shexp" id="qexp${qi}" hidden>${qMeaningHtml(mean)}</div>` : "" /* [/MEANING_LAYER] */}
    </article>`;
  }).join("");
}
/* [MEANING_LAYER] Meaning panel for a search hit, in the app's reading language (EN/हिं). */
function qMeaningHtml(m) {
  const lang = S.rlang === "hi" ? "hi" : "en";
  const text = m[lang] || m.en || m.hi || "";
  const ws = (m.words && (m.words[lang] || m.words.en || m.words.hi)) || [];
  return `<div class="shexp-in"><p class="mex ${lang}"${lang === "hi" ? ' lang="hi"' : ""}>${esc(text)}</p>${ws.length ? `<p class="mwords ${lang}">${ws.map(([t, g]) => `<span><b>${esc(t)}</b> ${esc(g)}</span>`).join("")}</p>` : ""}</div>`;
}
/* [/MEANING_LAYER] */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-shplay], [data-qmic], [data-qtry], [data-vsdone], [data-vsx], [data-sherday-share], [data-qmean]"); if (!t) return;
  /* [MEANING_LAYER] */ if (t.dataset.qmean !== undefined) { const p = document.getElementById("qexp" + t.dataset.qmean); if (p) { const open = p.hidden; p.hidden = !open; t.setAttribute("aria-expanded", String(open)); } return; } /* [/MEANING_LAYER] */
  /* [SHER_OF_DAY] */ if (t.hasAttribute("data-sherday-share")) { if (SHER_DAY) import("./sher-card.js").then((m) => m.shareSherCard({ text: SHER_DAY.text }, { series: "Ghalib Zinda Hai", title: SHER_DAY.title })).catch(() => {}); return; } /* [/SHER_OF_DAY] */
  if (t.hasAttribute("data-vsdone")) { S.qrec?.done(); return; }
  if (t.hasAttribute("data-vsx")) { S.qrec?.stop(); closeVoiceSheet(); return; }
  if (t.dataset.shplay) { const at = t.dataset.at === "" ? null : Math.max(0, Number(t.dataset.at)); play(GHALIB, t.dataset.shplay, false, false, at); return; }
  if (t.dataset.qtry) { S.q = t.dataset.qtry; route(); return; }
  if (t.hasAttribute("data-qmic")) voiceSearch();
});

// The listening sheet: shows that the mic is on, the words as they're heard, then "searching", then the results.
function closeVoiceSheet() { $("#vsheet")?.remove(); S.qrec = null; }
function voiceSearch() {
  closeVoiceSheet();
  loadSherIndex().catch(() => {});
  const el = document.createElement("div");
  el.id = "vsheet"; el.className = "vsheet"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Search by voice");
  el.innerHTML = `<div class="vsbox">
      <div class="vsmic" id="vsmic"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></div>
      <p class="vsstate" id="vsstate">Starting the microphone…</p>
      <p class="vstext" id="vstext" lang="hi" aria-live="polite"></p>
      <p class="vstip">Say any line of a sher, in Hindi or Urdu. e.g. “dil-e-nadan tujhe hua kya hai”</p>
      <div class="row"><button class="btn gold" data-vsdone>Search now</button><button class="btn ghost" data-vsx>Cancel</button></div></div>`;
  document.body.appendChild(el);
  const st = (m) => { const x = $("#vsstate"); if (x) x.textContent = m; };
  S.qrec = listenOnce({
    onStart: () => { st("Listening… say the line"); $("#vsmic")?.classList.add("on"); },
    onText: (txt) => { const x = $("#vstext"); if (x) x.textContent = "“" + txt + "”"; st("Heard you. Keep going, or pause to search"); },
    onEnd: async (final) => {
      if (!$("#vsheet")) return;
      $("#vsmic")?.classList.remove("on");
      if (!final) { st("Didn't catch that. Tap the mic and try again, a little louder."); setTimeout(closeVoiceSheet, 2200); return; }
      st("Searching the ghazals…"); $("#vsmic")?.classList.add("busy");
      S.q = final;
      if ((location.hash || "") !== "#search") location.hash = "#search";
      await route(); await fillShers(final);
      closeVoiceSheet();
      const n = document.querySelectorAll(".sherhit").length;
      toast(n ? `Found ${n === 1 ? "the sher" : n + " shers"} for “${final}”` : `No sher found for “${final}”. Try another line.`, 3500);
      $("#shers")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    onError: (err) => { st(err === "not-allowed" || err === "service-not-allowed" ? "Microphone is blocked. Allow it for this site in your browser settings, or type the line instead." : err === "no-speech" ? "Didn't hear anything. Tap the mic and say a line." : err === "network" ? "Voice search needs the internet. Check your connection." : "Voice search isn't working here. Type the line instead."); $("#vsmic")?.classList.remove("on"); S.qrec = null; setTimeout(closeVoiceSheet, 3500); },
  });
  if (!S.qrec) { st("Voice search isn't available in this browser. Use your keyboard's mic, or type the line."); setTimeout(closeVoiceSheet, 3500); }
}
