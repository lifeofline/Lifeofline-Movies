// lifeofline-movies-api — the small server on Render behind Lifeofline Movies.
// It decides who may play what, hands out short-lived video links (Cloudflare Stream), takes the ₹999 yearly Premium
// payment (Razorpay), lets admins upload videos, and sends emails through Brevo.
// Everything else (catalogue, watch progress, My List) the app reads and writes in Firestore directly.
//
// Routes
//   GET  /health                      wake-up + which services are live
//   POST /play     {titleId, epId?, trailer?}   → {hls, ads, …}  (sign-in optional: free titles play for guests)
//   POST /sub      {action: status|start|verify|cancel}            (signed in)
//   POST /me       {action: setDob|claimAdmin}                      (signed in)
//   POST /admin    {action: upload|video|teaserUpload|teaserReady|storage|grant|stats}   (admins)
//   POST /pay/webhook                  Razorpay webhook
const http = require("http");
const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const makeStream = require("./stream.js");
const makeAI = require("./ai.js");
const makeBilling = require("./billing.js");

const env = process.env;
const PORT = env.PORT || 10000;
const APP_URL = (env.APP_URL || "").replace(/\/$/, "");
const ID = /^[A-Za-z0-9_-]{1,128}$/;

let serviceAccount;
try { serviceAccount = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT || ""); }
catch { console.error("FIREBASE_SERVICE_ACCOUNT is missing or isn't valid JSON. Paste the whole key file into it on Render."); process.exit(1); }
initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();
const auth = getAuth();

/* ---------- email (Brevo, same as ArtistCart) ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const link = (path) => `${APP_URL}/#${path}`;

// The owner is always an admin and can't be removed. Everyone else is on the admin list kept in
// Firestore (config/adminEmails), which admins edit in Admin → Admins. Aarav is on it to start.
const OWNER_ADMINS = ["ibmhclms@gmail.com"];
const ADMIN_LIST = () => db.doc("config/adminEmails");
const norm = (e) => String(e || "").trim().toLowerCase();
async function adminEmails() {
  const snap = await ADMIN_LIST().get();
  if (!snap.exists) { const emails = ["aaravraajsingh100@gmail.com"]; await ADMIN_LIST().set({ emails }); return emails; }
  return (snap.data().emails || []).map(norm);
}

async function brevo(to, subject, text, html) {
  if (!env.BREVO_API_KEY || !env.MAIL_FROM_EMAIL) { console.warn("Email skipped: BREVO_API_KEY or MAIL_FROM_EMAIL not set"); return; }
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify({ sender: { email: env.MAIL_FROM_EMAIL, name: env.MAIL_FROM_NAME || "Lifeofline Movies" }, to: [{ email: to }], subject, textContent: text, htmlContent: html }),
  });
  if (!res.ok) console.error("Brevo error", res.status, await res.text().catch(() => ""));
}

async function sendEmail(uid, subject, lines, cta) {
  let user; try { user = await auth.getUser(uid); } catch { return false; }
  if (!user.email) return false;
  const name = (await db.doc(`users/${uid}`).get()).data()?.name || user.displayName || "there";
  const text = [`Hi ${name},`, "", ...lines, "", cta ? `${cta.label}: ${cta.url}` : "", "", "— Lifeofline Movies, a Lifeofline Pvt Ltd service"].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#140f1c;max-width:520px">
    <div style="background:#140f1c;color:#f4ad3d;font-weight:800;font-size:20px;padding:12px 16px">lifeofline <span style="font-size:12px;letter-spacing:2px">MOVIES</span></div>
    <div style="padding:16px"><p>Hi ${esc(name)},</p>${lines.map((l) => `<p>${esc(l)}</p>`).join("")}
    ${cta ? `<p><a href="${esc(cta.url)}" style="display:inline-block;background:#f4ad3d;color:#2a1a02;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:700">${esc(cta.label)}</a></p>` : ""}
    <p style="color:#777;font-size:12px">Lifeofline Movies is run by Lifeofline Pvt Ltd.</p></div></div>`;
  await brevo(user.email, subject, text, html);
  return true;
}

const stream = makeStream({ db, env });
const ai = makeAI({ db, env });
const billing = makeBilling({ db, FieldValue, env, sendEmail, link });

/* ---------- who may play what ---------- */
// Same rule the app uses to label episodes (public/access.js). Keep the two in step.
function freeEpisode(title, ep) {
  if (!title.premium) return true;
  if (ep.free === true) return true;
  if (ep.free === false) return false;
  if (title.kind === "short") return ep.n <= (title.freeEps ?? 3);
  if (title.kind === "series") return ep.n <= (title.freeEps ?? 1);
  return false;
}
const show = (msg, status = 400, extra = {}) => Object.assign(new Error(msg), { show: true, status, extra });

// Episode pictures for a title page: { epId: url }. Kept for an hour per title (the links last 24 hours).
const thumbCache = new Map();
async function thumbs({ titleId }) {
  if (!ID.test(String(titleId || ""))) throw show("bad request");
  if (!stream.LIVE) return {};
  const hit = thumbCache.get(titleId); if (hit && hit.until > Date.now()) return hit.map;
  const t = (await db.doc(`titles/${titleId}`).get()).data();
  if (!t || !t.published) return {};
  const key = await stream.signingKey(), map = {};
  const eps = await db.collection(`titles/${titleId}/episodes`).get();
  eps.forEach((d) => {
    const e = d.data(); if (!e.videoUid || String(e.videoUid).startsWith("test_") || !e.duration) return;
    const first = Array.isArray(e.shers) && e.shers.find((s) => !s.kind && isFinite(s.t));
    const sec = first ? first.t + 3 : Math.min(20, e.duration * 0.25);
    map[d.id] = stream.thumbUrl(e.videoUid, Math.min(sec, e.duration - 1), key, t.format === "v" ? 480 : 270);
  });
  thumbCache.set(titleId, { map, until: Date.now() + 60 * 60e3 });
  return map;
}

async function play(uid, { titleId, epId, trailer, portrait }) {
  if (!ID.test(String(titleId || "")) || (epId != null && !ID.test(String(epId)))) throw show("bad request");
  const tSnap = await db.doc(`titles/${titleId}`).get();
  const t = tSnap.data();
  const admin = uid ? (await db.doc(`admins/${uid}`).get()).exists : false;
  if (!t || (!t.published && !admin)) throw show("This title isn't available.", 404);
  const premium = await billing.isPremium(uid);
  const base = { ads: !premium, premium, rating: t.rating || "U", title: t.title || "", format: t.format || "h" };

  if (trailer) {
    if (!t.trailerUid) throw show("No trailer for this title yet.", 404);
    return { ...base, ads: false, ...(await stream.playUrl(t.trailerUid)) };
  }
  if (t.rating === "A") {
    if (!uid) throw show("Sign in to watch titles rated A (18+).", 401, { needSignIn: true });
    if (!(await db.doc(`users/${uid}`).get()).data()?.adult) throw show("Titles rated A are for viewers aged 18 and over. Add your date of birth in Account.", 403, { needAge: true });
  }
  const eSnap = epId ? await db.doc(`titles/${titleId}/episodes/${epId}`).get()
    : (await db.collection(`titles/${titleId}/episodes`).orderBy("n").limit(1).get()).docs[0];
  const ep = eSnap?.data();
  if (!ep || !ep.videoUid) throw show("This episode isn't uploaded yet.", 404);
  // Episodes can carry a second shape of the same video: a vertical title may add a wide 16:9 version (videoUidW) for
  // TVs, computers and phones turned sideways; a wide title may add a 9:16 version (videoUidV) for phones held upright.
  const isV = (t.format || "h") === "v";
  const sfx = isV ? (!portrait && ep.videoUidW && ep.durationW ? "W" : "") : (portrait && ep.videoUidV && ep.durationV ? "V" : "");
  const uidV = sfx ? ep["videoUid" + sfx] : ep.videoUid;
  const shape = sfx === "W" ? "h" : sfx === "V" ? "v" : base.format;
  // Lock the video down the first time it's played (signed links only, our site only).
  if (!ep["protectedAt" + sfx]) { await stream.protect(uidV).then(() => eSnap.ref.set({ ["protectedAt" + sfx]: Date.now() }, { merge: true })).catch((e) => console.error("protect", e.message)); }
  const info = { ...base, format: shape, ads: base.ads && !admin, epId: eSnap.id, n: ep.n, name: ep.name || "", duration: ep.duration || 0 };
  if (!freeEpisode(t, ep) && !premium && !admin) {
    const secs = Math.round(Number(t.previewSec) || 0);
    if (!secs) throw show(`This is in the ₹${billing.PRICE} Premium plan.`, 402, { needPlan: true });
    // A free preview: a separate short clip, made once per episode. The full video's link never leaves the server.
    let pv = ep["previewSec" + sfx] === secs ? ep["previewUid" + sfx] : "";
    if (!pv) {
      pv = await stream.previewClip(uidV, secs).catch((e) => { console.error("preview clip", e.message); return ""; });
      if (pv) await eSnap.ref.set({ ["previewUid" + sfx]: pv, ["previewSec" + sfx]: secs }, { merge: true });
    }
    const ready = pv && (await stream.status(pv).then((x) => x.ready).catch(() => false));
    if (!ready) throw show(`This is in the ₹${billing.PRICE} Premium plan.`, 402, { needPlan: true });
    return { ...info, preview: secs, ...(await stream.playUrl(pv)) };
  }
  return { ...info, ...(await stream.playUrl(uidV)) };
}

/* ---------- the signed-in person ---------- */
async function me(uid, body) {
  const { action } = body || {};
  if (action === "setDob") {
    const dob = String(body.dob || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || isNaN(Date.parse(dob))) throw show("Enter your date of birth.");
    const priv = db.doc(`users/${uid}/private/age`);
    if ((await priv.get()).exists) throw show("Your date of birth is already saved. Write to support to change it.");
    const d = new Date(dob + "T00:00:00+05:30"), n = new Date();
    let age = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) age--;
    if (age < 5 || age > 110) throw show("Check the date of birth.");
    await priv.set({ dob, at: Date.now() });
    await db.doc(`users/${uid}`).set({ adult: age >= 18 }, { merge: true });
    return { adult: age >= 18 };
  }
  // First admin: the email(s) in ADMIN_EMAILS on Render can make themselves admin once signed in.
  if (action === "claimAdmin") {
    const u = await auth.getUser(uid);
    // The owner, the admin list (Admin → Admins) and anyone in ADMIN_EMAILS on Render.
    const allowed = [...OWNER_ADMINS, ...(await adminEmails()), ...String(env.ADMIN_EMAILS || "").toLowerCase().split(/[,\s]+/)].filter(Boolean);
    if (!u.email || !allowed.includes(u.email.toLowerCase())) throw show("This account isn't on the admin list.", 403);
    if (!u.emailVerified) throw show("Verify your email first: open the link we emailed you, then try again.", 403);
    await db.doc(`admins/${uid}`).set({ email: u.email, at: Date.now() });
    return { admin: true };
  }
  throw show("bad request");
}

/* ---------- viewing numbers ---------- */
// The app reports: start (a video began playing), complete (90% watched), error, teaser (teaser played),
// report (viewer pressed "Report a problem"), signup (new account). Counted per day and per title for Admin → Numbers.
const EVENT_TYPES = new Set(["start", "complete", "error", "teaser", "report", "signup"]);
const dayKey = (ms = Date.now()) => new Date(ms + 5.5 * 36e5).toISOString().slice(0, 10); // India date
const ipHits = new Map();
function tooMany(ip) {
  const now = Date.now(), h = ipHits.get(ip) || { n: 0, t: now };
  if (now - h.t > 60e3) { h.n = 0; h.t = now; }
  h.n++; ipHits.set(ip, h);
  if (ipHits.size > 5000) ipHits.clear();
  return h.n > 60;
}
async function recordEvent(uid, body, ip) {
  const type = String(body?.type || "");
  if (!EVENT_TYPES.has(type)) throw show("bad request");
  if (tooMany(ip)) return { ok: true, skipped: true };
  const titleId = ID.test(String(body.titleId || "")) ? String(body.titleId) : "";
  const epId = ID.test(String(body.epId || "")) ? String(body.epId) : "";
  const inc = { [type]: FieldValue.increment(1) };
  const day = dayKey();
  const writes = [db.doc(`stats/day-${day}`).set({ day, ...inc }, { merge: true })];
  if (titleId) writes.push(db.doc(`titleStats/${titleId}`).set({ ...inc, updatedAt: Date.now() }, { merge: true }));
  if (type === "error" || type === "report") {
    const detail = type === "report" ? body.error || {} : { code: body.code || "" };
    writes.push(db.collection("playbackProblems").add({
      type, titleId, epId, uid: uid || "", day, at: Date.now(),
      code: String(detail.code || "").slice(0, 120), message: String(detail.msg || detail.title || "").slice(0, 300),
      title: String(body.title || "").slice(0, 120), ua: String(body.ua || "").slice(0, 200),
    }));
  }
  await Promise.all(writes);
  return { ok: true };
}

/* ---------- admins ---------- */
async function admin(uid, body) {
  if (!(await db.doc(`admins/${uid}`).get()).exists) throw show("Admins only", 403);
  const { action } = body || {};
  if (action === "upload") return stream.uploadUrl(body);
  if (ai.actions.includes(action)) return ai.handle(uid, body);
  if (action === "video") return stream.status(String(body.uid || ""));
  if (action === "teaserUpload") return stream.teaserUpload(body);
  if (action === "teaserReady") return stream.teaserReady(String(body.uid || ""));
  if (action === "storage") return stream.usage();
  if (action === "download") return stream.download(String(body.uid || ""), body.kind === "audio" ? "audio" : "video");
  if (action === "dropOldVideo") { // after an episode's video was replaced: delete the previous one from Stream
    const ref = db.doc(`titles/${String(body.titleId || "")}/episodes/${String(body.epId || "")}`);
    const ep = (await ref.get()).data();
    if (!ep) throw show("No such episode.", 404);
    const old = [ep.videoUidPrev, ep.previewUidPrev].filter((u) => /^[a-f0-9]{32}$/.test(String(u || "")));
    const inUse = new Set([ep.videoUid, ep.videoUidW, ep.videoUidV, ep.previewUid, ep.previewUidW, ep.previewUidV].filter(Boolean));
    const gone = [];
    for (const u of old) {
      if (inUse.has(u)) continue;
      const elsewhere = await Promise.all(["videoUid", "videoUidW", "videoUidV"].map((f) => ref.parent.where(f, "==", u).limit(1).get()));
      if (elsewhere.some((q) => !q.empty)) continue; // still used by another episode: keep it
      await stream.remove(u).catch((e) => { if (!/not found|404/i.test(e.message)) throw e; });
      gone.push(u);
    }
    await ref.set({ videoUidPrev: null, previewUidPrev: null, oldDroppedAt: Date.now() }, { merge: true });
    return { deleted: gone.length };
  }
  if (action === "grant") { // give someone free Premium (cast, crew, testers)
    const days = Math.min(366, Math.max(1, Math.round(Number(body.days) || 30)));
    let u; try { u = await auth.getUserByEmail(String(body.email || "").trim()); } catch { throw show("No account uses that email. Ask them to sign up first.", 404); }
    const until = await billing.grant(u.uid, { mode: "gift", days });
    await db.collection("adminLog").add({ by: uid, action: "grant", uid: u.uid, days, at: FieldValue.serverTimestamp() });
    return { until, email: u.email };
  }
  // Guest passes: a private link that opens the site signed in to its own Premium account, no password.
  // For reviewers and marketing partners. Revoking a pass ends its Premium and signs it out everywhere.
  if (action === "passCreate") {
    const name = String(body.name || "").replace(/[<>]/g, "").trim().slice(0, 60) || "Guest";
    const days = Math.min(90, Math.max(1, Math.round(Number(body.days) || 14)));
    const code = Array.from(crypto.randomBytes(12), (b) => PASS_ABC[b % PASS_ABC.length]).join("");
    const id = crypto.randomBytes(6).toString("hex");
    const until = Date.now() + days * 864e5;
    await db.doc(`passes/${id}`).set({ hash: sha(code), name, until, active: true, opens: 0, created: Date.now(), by: uid });
    await db.collection("adminLog").add({ by: uid, action: "passCreate", pass: id, days, at: FieldValue.serverTimestamp() });
    return { id, code, name, until };
  }
  if (action === "passList") {
    const snap = await db.collection("passes").orderBy("created", "desc").limit(50).get();
    return { passes: snap.docs.map((d) => { const p = d.data(); return { id: d.id, name: p.name, until: p.until, active: p.active && p.until > Date.now(), opens: p.opens || 0, lastOpen: p.lastOpen || 0, created: p.created }; }) };
  }
  if (action === "passRevoke") {
    const id = String(body.id || "").replace(/[^a-f0-9]/g, "");
    const ref = db.doc(`passes/${id}`);
    if (!id || !(await ref.get()).exists) throw show("That pass doesn't exist.", 404);
    await ref.set({ active: false, revokedAt: Date.now(), revokedBy: uid }, { merge: true });
    const guest = "guest_" + id;
    await billing.grant(guest, { mode: "gift", until: Date.now() }).catch(() => {});
    await auth.revokeRefreshTokens(guest).catch(() => {});
    await auth.updateUser(guest, { disabled: true }).catch(() => {});
    await db.collection("adminLog").add({ by: uid, action: "passRevoke", pass: id, at: FieldValue.serverTimestamp() });
    return { ok: true };
  }
  // Admin → Admins: see, add and remove admins by email.
  if (action === "admins") {
    const [list, docs] = await Promise.all([adminEmails(), db.collection("admins").get()]);
    const active = docs.docs.map((d) => ({ uid: d.id, email: norm(d.data().email) }));
    const emails = [...new Set([...OWNER_ADMINS, ...list, ...active.map((a) => a.email).filter(Boolean)])];
    return { admins: emails.map((email) => ({ email, owner: OWNER_ADMINS.includes(email), active: active.some((a) => a.email === email), you: active.some((a) => a.email === email && a.uid === uid) })) };
  }
  if (action === "addAdmin") {
    const email = norm(body.email);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw show("Enter their full email address.");
    await ADMIN_LIST().set({ emails: FieldValue.arrayUnion(email) }, { merge: true });
    let u = null; try { u = await auth.getUserByEmail(email); } catch {}
    // Signed up and verified already: admin right away. Otherwise they become admin when they sign in with a verified email.
    if (u?.emailVerified) await db.doc(`admins/${u.uid}`).set({ email, at: Date.now(), by: uid });
    await db.collection("adminLog").add({ by: uid, action: "addAdmin", email, at: FieldValue.serverTimestamp() });
    return { email, active: !!u?.emailVerified };
  }
  if (action === "removeAdmin") {
    const email = norm(body.email);
    if (OWNER_ADMINS.includes(email)) throw show("The owner's account can't be removed.");
    const me = await auth.getUser(uid);
    if (norm(me.email) === email) throw show("You can't remove yourself. Ask another admin.");
    await ADMIN_LIST().set({ emails: FieldValue.arrayRemove(email) }, { merge: true });
    const docs = await db.collection("admins").where("email", "in", [...new Set([email, String(body.email || "").trim()].filter(Boolean))]).get();
    await Promise.all(docs.docs.map((d) => d.ref.delete()));
    if (String(env.ADMIN_EMAILS || "").toLowerCase().split(/[,\s]+/).includes(email)) throw show("Removed, but this email is also in ADMIN_EMAILS on Render. Delete it there too, or they'll get admin back.");
    await db.collection("adminLog").add({ by: uid, action: "removeAdmin", email, at: FieldValue.serverTimestamp() });
    return { email };
  }
  if (action === "stats") {
    const t = Date.now();
    const [subs, titles, users] = await Promise.all([
      db.collection("subs").where("until", ">", t).count().get(),
      db.collection("titles").count().get(),
      db.collection("users").count().get(),
    ]);
    const days = Array.from({ length: 7 }, (_, k) => dayKey(t - k * 864e5));
    const [daySnaps, topSnap, problems] = await Promise.all([
      Promise.all(days.map((d) => db.doc(`stats/day-${d}`).get())),
      db.collection("titleStats").orderBy("start", "desc").limit(10).get(),
      db.collection("playbackProblems").orderBy("at", "desc").limit(15).get(),
    ]);
    return {
      premium: subs.data().count, titles: titles.data().count, users: users.data().count, billing: billing.MODE, video: stream.LIVE ? "live" : "test",
      days: daySnaps.map((d, k) => ({ day: days[k], ...(d.data() || {}) })),
      top: topSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      problems: problems.docs.map((d) => d.data()),
    };
  }
  throw show("bad request");
}

/* ---------- sign in on a TV with your phone (QR code or a short code, like Netflix) ----------
   1. The TV asks for a code (start) and shows it with a QR code. It keeps a secret only it knows.
   2. On a phone where you're signed in, you open movies.lifeofline.com/link (or scan), check the code and tap Allow.
   3. The TV asks (poll) with its secret; once allowed it gets a one-time sign-in token for that account.
   Codes last 10 minutes and work once. */
const crypto = require("crypto");
const TV_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L
const sha = (x) => crypto.createHash("sha256").update(String(x)).digest("hex");
const tvRef = (code) => db.doc(`tvLinks/${code}`);
const PASS_ABC = "abcdefghjkmnpqrstuvwxyz23456789";

/* ---------- guest passes (no password): the link's code signs in a Premium guest account ---------- */
const passTries = new Map(); // ip -> [count, windowStart]
async function pass(body, ip) {
  const t = passTries.get(ip) || [0, Date.now()];
  if (Date.now() - t[1] > 10 * 60e3) { t[0] = 0; t[1] = Date.now(); }
  if (++t[0] > 20) throw show("Too many tries. Wait a few minutes.", 429);
  passTries.set(ip, t);
  const code = String(body.code || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (code.length !== 12) throw show("This guest link isn't valid.", 404);
  const snap = await db.collection("passes").where("hash", "==", sha(code)).limit(1).get();
  const d = snap.docs[0], p = d?.data();
  if (!p || !p.active) throw show("This guest link has been switched off.", 403);
  if (p.until < Date.now()) throw show("This guest link has expired.", 403);
  const uid = "guest_" + d.id;
  try { await auth.getUser(uid); } catch { await auth.createUser({ uid, displayName: p.name + " (guest)" }); }
  await billing.grant(uid, { mode: "gift", until: p.until });
  await db.doc(`users/${uid}`).set({ name: p.name + " (guest)", guest: true, passId: d.id }, { merge: true });
  await d.ref.set({ opens: FieldValue.increment(1), lastOpen: Date.now() }, { merge: true });
  return { token: await auth.createCustomToken(uid, { guest: true }), name: p.name, until: p.until };
}
const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
async function tv(uid, body, ip) {
  const action = String(body.action || "");
  if (action === "start") {
    const name = String(body.device || "TV").replace(/[^\w .()-]/g, "").slice(0, 40) || "TV";
    for (let i = 0; i < 6; i++) {
      const code = Array.from(crypto.randomBytes(6), (b) => TV_ABC[b % TV_ABC.length]).join("");
      const secret = crypto.randomBytes(24).toString("hex");
      const ok = await db.runTransaction(async (tx) => { const d = await tx.get(tvRef(code)); if (d.exists && d.data().expires > Date.now()) return false;
        tx.set(tvRef(code), { secret: sha(secret), status: "waiting", device: name, ip: String(ip || "").slice(0, 60), created: Date.now(), expires: Date.now() + 10 * 60e3 }); return true; });
      if (ok) return { code, secret, expires: Date.now() + 10 * 60e3 };
    }
    throw show("Couldn't make a code. Try again.");
  }
  const code = normCode(body.code);
  if (code.length !== 6) throw show("Type the 6-letter code shown on your TV.");
  if (action === "poll") {
    const ref = tvRef(code), d = (await ref.get()).data();
    if (!d || d.secret !== sha(body.secret)) return { status: "expired" };
    if (d.expires < Date.now()) { await ref.delete().catch(() => {}); return { status: "expired" }; }
    if (d.status !== "approved" || !d.uid) return { status: "waiting" };
    await ref.delete(); // one time only
    return { status: "approved", token: await auth.createCustomToken(d.uid, { via: "tv" }) };
  }
  if (!uid) throw show("Sign in on this phone first.", 401);
  if (action === "check" || action === "approve") {
    const ref = tvRef(code);
    return db.runTransaction(async (tx) => {
      const d = (await tx.get(ref)).data();
      if (!d || d.expires < Date.now()) throw show("That code has expired or doesn't exist. Check the code on your TV; it changes every 10 minutes.");
      if (d.status === "approved") throw show("That TV is already signed in.");
      if (action === "check") return { device: d.device || "TV" };
      tx.update(ref, { status: "approved", uid, approvedAt: Date.now() });
      return { ok: true, device: d.device || "TV" };
    });
  }
  throw show("bad request");
}

/* ---------- web server ---------- */
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Max-Age": "86400" };
function reply(res, code, body) {
  if (code >= 502 && code <= 504) code = 500; res.writeHead(code, { ...cors, "Content-Type": "application/json" }); res.end(JSON.stringify(body)); }
let lastHourly = 0;
const hourly = () => { if (Date.now() - lastHourly < 36e5) return; lastHourly = Date.now(); billing.hourly(); };

/* ---------- chat support: alert the Helpdesk, or tell the viewer the Helpdesk replied ---------- */
async function supportAlert(caller, { id }) {
  if (typeof id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) return "bad request";
  const ref = db.doc(`support/${id}`); const t = (await ref.get()).data(); if (!t) return "not found";
  const isAdmin = (await db.doc(`admins/${caller}`).get()).exists;
  if (caller === id && t.lastFrom === id) {
    if (Date.now() - (t.mailedAt || 0) < 10 * 60e3) return "recently alerted";
    await ref.update({ mailedAt: Date.now() });
    const to = String(env.ADMIN_EMAILS || "").split(/[,\s]+/).filter(Boolean);
    const who = `${t.name || "A viewer"} (${t.role || "viewer"})`;
    for (const addr of to) await brevo(addr, `HELPDESK CHAT (Movies): ${who}`, `${who} wrote: "${t.lastText}"\n\nReply in Admin → Support: ${link("admin")}`, `<p><b>${esc(who)}</b> wrote in Lifeofline Movies chat support:</p><blockquote>${esc(t.lastText)}</blockquote><p><a href="${esc(link("admin"))}">Reply in Admin → Support</a></p>`).catch(() => {});
    return "ok";
  }
  if (!isAdmin || t.lastFrom !== "team") return "nothing to send";
  await sendEmail(id, "The Lifeofline Helpdesk replied", [`"${String(t.lastText || "").slice(0, 400)}"`, "Open the help chat in Lifeofline Movies to reply."], { label: "Open the chat", url: link("help-live") });
  return "ok";
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
  if (req.method === "GET" && (req.url === "/health" || req.url === "/")) { hourly(); return reply(res, 200, { ok: true, billing: billing.MODE, video: stream.LIVE ? "live" : "test", ai: ai.LIVE ? "on" : "off", price: billing.PRICE }); }
  const routes = ["/play", "/thumbs", "/sub", "/me", "/admin", "/event", "/support", "/pay/webhook", "/tv", "/pass"];
  if (req.method !== "POST" || !routes.includes(req.url)) return reply(res, 404, { error: "not found" });
  let raw = "";
  const cap = req.url === "/pay/webhook" ? 200000 : req.url === "/admin" ? 12e6 : 5000; // admin: AI reference pictures
  req.on("data", (c) => { raw += c; if (raw.length > cap) req.destroy(); });
  req.on("end", async () => {
    try {
      if (req.url === "/pay/webhook") { const r = await billing.webhook(raw, String(req.headers["x-razorpay-signature"] || "")); return reply(res, r.status, r.body); }
      const body = JSON.parse(raw || "{}");
      const token = (req.headers.authorization || "").replace(/^Bearer /, "");
      let uid = null;
      if (token) uid = (await auth.verifyIdToken(token)).uid;
      if (req.url === "/thumbs") return reply(res, 200, { result: await thumbs(body) });
      if (req.url === "/play") return reply(res, 200, { result: await play(uid, body) });
      if (req.url === "/tv") return reply(res, 200, { result: await tv(uid, body, String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim()) });
      if (req.url === "/pass") return reply(res, 200, { result: await pass(body, String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim()) });
      if (req.url === "/event") return reply(res, 200, { result: await recordEvent(uid, body, String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim()) });
      if (!uid) return reply(res, 401, { error: "Sign in first." });
      if (req.url === "/sub") {
        try { const r = await billing.handle(uid, body); return reply(res, r.status, r.body); }
        catch (e) { if (e.show) throw e; console.error("sub", body?.action, e); return reply(res, 400, { error: "Payment step failed: " + (e.message || "unknown error") + ". Try again, or write to us if money was taken." }); }
      }
      if (req.url === "/me") return reply(res, 200, { result: await me(uid, body) });
      if (req.url === "/support") return reply(res, 200, { result: await supportAlert(uid, body) });
      if (req.url === "/admin") {
        try { return reply(res, 200, { result: await admin(uid, body) }); }
        catch (e) { if (e.show) throw e; console.error("admin", body?.action, e); return reply(res, 400, { error: "Admin action failed: " + (e.message || "unknown error") }); }
      }
    } catch (e) {
      if (e.show) return reply(res, e.status || 400, { error: e.message, ...(e.extra || {}) });
      if (e instanceof SyntaxError) return reply(res, 400, { error: "bad request" });
      console.error(e);
      reply(res, e.code && String(e.code).startsWith("auth/") ? 401 : 500, { error: "Something went wrong. Try again." });
    }
  });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`lifeofline-movies-api on ${PORT} · billing ${billing.MODE} · video ${stream.LIVE ? "live" : "test"}`));
  setTimeout(hourly, 30e3); setInterval(hourly, 36e5);
}
module.exports = { server, play, freeEpisode, me, admin, billing, stream, pass };
