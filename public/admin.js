// Admin: add titles and episodes, upload videos to Cloudflare Stream, posters and ad images, give free Premium.
// Opens at #admin for accounts listed in the admins collection (see SETUP.md).
import { $, esc, dur, posterStyle, toast, hues } from "./util.js";
import { LANGS, KINDS, RATINGS } from "./access.js";
import { withStarter } from "./starter-titles.js";
import { GHALIB_ID, GHALIB_TITLE, GHALIB_EPISODES } from "./ghalib.js";
import { parseTimings, isPoetry, fmt as sfmt } from "./shers.js";

export async function mountAdmin(root, { api, reload }) {
  const A = { tab: "titles", titles: [], editing: null, eps: [], ads: [], busy: false };

  async function refresh() { A.titles = await api.allTitles(); render(); }
  const tabs = [["titles", "Titles"], ["ai", "✨ AI studio"], ["support", "Support"], ["ads", "Ads"], ["gifts", "Free Premium"], ["stats", "Numbers"], ["team", "Admins"]];
  // AI studio: make a short clip or a picture with Google's AI, preview it, then use it as a trailer, poster or banner.
  const AI = { kind: "video", st: null, stErr: "", busy: false, out: null, err: "", pic: null, prompt: "", aspect: "16:9", res: "720p", shape: "2:3" };
  const AI_IDEAS = {
    video: ["Cinematic teaser: rain-soaked Mumbai street at night, a lone figure under neon signs, slow push-in, moody background score", "Opening shot for a family drama: sunrise over a village in Haryana, kids running through mustard fields, warm folk music", "Logo sting: golden light sweeps across a dark stage and reveals the words LIFEOFLINE MOVIES, short orchestral hit"],
    image: ["Movie poster, portrait: a young woman holding a cricket bat in a dusty small-town ground at golden hour, title text \"GALLI KI RANI\" at the bottom in bold Hindi-film style lettering", "Wide banner: popcorn, film reel and a TV remote on a dark background with gold light, the words \"Premium ₹999/year\" on the left", "Poster for a thriller series: a train window at night reflecting a worried face, title \"LAST LOCAL\" in red"],
  };
  const usd = (n) => "$" + (+n || 0).toFixed(2) + " (≈₹" + Math.round((+n || 0) * 88) + ")";
  async function aiLoad() { AI.stErr = ""; try { AI.st = await api.ai("aiStatus"); } catch (e) { AI.stErr = e.message; } if (A.tab === "ai") render(); }
  function aiCost() { const p = AI.st?.prices; if (!p) return ""; return AI.kind === "video" ? usd(p.videoPerSecond[AI.res] * p.clipSeconds) + " for a clip of up to " + p.clipSeconds + " s" : usd(p.image) + " per picture"; }
  function aiView() {
    if (!AI.st && !AI.stErr) { aiLoad(); return `<div class="card"><span class="spin"></span> Checking AI setup… the server can take a minute to wake up.</div>`; }
    const st = AI.st || {};
    const head = AI.stErr ? `<div class="card"><p class="err">${esc(AI.stErr)}</p><button class="btn" data-ai="reload">Try again</button></div>`
      : !st.live ? `<div class="card"><h3>AI isn't set up yet</h3><p class="small">In Render, open <b>lifeofline-movies-api</b> → Environment and add <code>GEMINI_API_KEY</code> (your Gemini API key). Optional: <code>AI_DAILY_USD</code> sets the spending cap per day (now $${esc(st.cap || 5)}).</p><button class="btn" data-ai="reload">Check again</button></div>`
      : `<div class="card aist"><div><b>Today:</b> ${usd(st.usedToday)} used of ${usd(st.cap)} · ${st.countToday || 0} made</div><div class="small">Video: ${esc(st.videoModel)} · Pictures: ${esc(st.imageModel)}. Mark AI-made trailers and posters as AI-generated in the synopsis.</div></div>`;
    const sel = (id, opts, cur) => `<select id="${id}" data-nav>${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    const form = `<div class="card aiform">
      <div class="chips"><button class="chip ${AI.kind === "video" ? "on" : ""}" data-ai="kind" data-k="video" data-nav>🎬 Video clip</button><button class="chip ${AI.kind === "image" ? "on" : ""}" data-ai="kind" data-k="image" data-nav>🖼️ Picture</button></div>
      <label class="f">Describe it<textarea id="ai_p" rows="4" maxlength="2000" placeholder="${AI.kind === "video" ? "What happens, the place, the mood, camera movement, music or sounds…" : "What's in the picture, the style, and any words to show on it…"}">${esc(AI.prompt)}</textarea></label>
      <div class="aiideas">${AI_IDEAS[AI.kind].map((t, i) => `<button class="chip" data-ai="idea" data-i="${i}" data-nav>Idea ${i + 1}</button>`).join("")}</div>
      ${AI.kind === "video" ? `<div class="row2"><label class="f">Shape${sel("ai_a", [["16:9", "Wide 16:9 (TV, trailer)"], ["9:16", "Vertical 9:16 (shorts, reels)"]], AI.aspect)}</label><label class="f">Quality${sel("ai_r", [["720p", "720p (cheaper)"], ["1080p", "1080p"]], AI.res)}</label></div>
        ${AI.pic ? `<label class="check"><input type="checkbox" id="ai_ref" data-nav ${AI.useRef ? "checked" : ""}> Start from the last picture you made</label>` : ""}`
      : `<label class="f">Use${sel("ai_s", [["2:3", "Poster, portrait 2:3"], ["9:16", "Vertical poster 9:16"], ["16:9", "Wide banner 16:9"], ["1:1", "Square 1:1"]], AI.shape)}</label>`}
      <p class="small">Cost: about ${aiCost() || "…"}. ${AI.kind === "video" ? "Clips come with sound and take 1–3 minutes. Keep this page open." : "Pictures take about 20 seconds."}</p>
      <button class="btn gold" data-ai="go" data-nav ${AI.busy || !st.live ? "disabled" : ""}>${AI.busy ? `<span class="spin"></span> Making it…` : AI.kind === "video" ? "Make the clip" : "Make the picture"}</button>
      ${AI.err ? `<p class="err">${esc(AI.err)}</p>` : ""}</div>`;
    const tsel = `<select id="ai_t" data-nav><option value="">Choose a title…</option>${A.titles.map((t) => `<option value="${esc(t.id)}">${esc(t.title)}</option>`).join("")}</select>`;
    const out = !AI.out ? "" : `<div class="card aiout"><h3>Result</h3>
      ${AI.out.kind === "video" ? `<video src="${AI.out.url}" controls playsinline class="aiprev"></video>` : `<img src="${AI.out.url}" alt="AI picture" class="aiprev">`}
      <div class="row2"><label class="f">Use it for${tsel}</label></div>
      <div class="btnrow">${AI.out.kind === "video" ? `<button class="btn gold" data-ai="use" data-as="trailer" data-nav>Set as trailer</button>` : `<button class="btn gold" data-ai="use" data-as="poster" data-nav>Set as poster</button><button class="btn" data-ai="use" data-as="banner" data-nav>Set as wide banner</button>`}
        <a class="btn" href="${AI.out.url}" download="lifeofline-ai.${AI.out.kind === "video" ? "mp4" : "png"}">Download</a></div>
      <div class="bar" id="aibar" hidden><i></i></div></div>`;
    const rec = (st.recent || []).length ? `<div class="card"><h3>Recently made</h3>${st.recent.map((r) => `<div class="small airec">${r.kind === "video" ? "🎬" : "🖼️"} ${esc(new Date(r.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }))} · ${usd(r.usd)} · ${esc(r.prompt.slice(0, 110))}</div>`).join("")}</div>` : "";
    return head + form + out + rec;
  }
  const b64Blob = (data, mime) => { const bin = atob(data); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime }); };
  function aiRead() { AI.prompt = $("#ai_p")?.value ?? AI.prompt; AI.aspect = $("#ai_a")?.value || AI.aspect; AI.res = $("#ai_r")?.value || AI.res; AI.shape = $("#ai_s")?.value || AI.shape; AI.useRef = !!$("#ai_ref")?.checked; }
  async function aiClick(b) {
    const act = b.dataset.ai; aiRead();
    if (act === "reload") { AI.st = null; AI.stErr = ""; return render(); }
    if (act === "kind") { AI.kind = b.dataset.k; AI.err = ""; return render(); }
    if (act === "idea") { AI.prompt = AI_IDEAS[AI.kind][+b.dataset.i]; return render(); }
    if (act === "go") {
      if (AI.prompt.trim().length < 8) { AI.err = "Describe what you want in a sentence or two."; return render(); }
      AI.busy = true; AI.err = ""; render();
      try {
        const r = AI.kind === "video"
          ? await api.ai("aiVideo", { prompt: AI.prompt, aspect: AI.aspect, resolution: AI.res, ref: AI.useRef && AI.pic ? AI.pic : undefined })
          : await api.ai("aiImage", { prompt: AI.prompt, aspect: AI.shape, size: "2K" });
        if (AI.out?.url) URL.revokeObjectURL(AI.out.url);
        const blob = b64Blob(r.data, r.mime);
        AI.out = { kind: AI.kind, blob, mime: r.mime, url: URL.createObjectURL(blob) };
        if (AI.kind === "image") AI.pic = `data:${r.mime};base64,${r.data}`;
        toast(AI.kind === "video" ? "Clip ready. Check it, then use it." : "Picture ready.");
      } catch (e) { AI.err = e.message; }
      AI.busy = false; AI.st = null; return render(); // refresh today's total
    }
    if (act === "use") {
      const t = A.titles.find((x) => x.id === $("#ai_t")?.value); if (!t) return toast("Choose the title first.");
      const as = b.dataset.as; b.disabled = true;
      try {
        const file = new File([AI.out.blob], `ai-${as}-${Date.now()}.${AI.out.kind === "video" ? "mp4" : "png"}`, { type: AI.out.mime });
        if (as === "trailer") {
          const bar = $("#aibar"); bar.hidden = false;
          const uidV = await api.uploadVideo(file, (p) => { bar.firstElementChild.style.width = p + "%"; });
          await api.saveTitle({ ...t, trailerUid: uidV });
        } else {
          toast("Uploading…"); const url = await api.uploadImage(file, { wide: as === "banner" });
          await api.saveTitle({ ...t, [as]: url });
        }
        toast(`Done: ${as} set for ${t.title}`); await reload(); A.titles = await api.allTitles();
      } catch (e) { toast(e.message, 5000); }
      b.disabled = false;
    }
  }
  // Support inbox: live chats from the help chat (Lifeofline Helpdesk).
  const SUP = { threads: null, sel: "", msgs: null, stopAll: null, stop: null };
  const QUICK = ["Thanks for reaching out! Looking into this now.", "Could you share the title name and what you see on screen?", "Done. Please reopen the app and let us know if anything else is needed.", "We've checked with Razorpay; you'll get an update within one working day."];
  function supportView() {
    if (!SUP.stopAll) SUP.stopAll = api.watchSupportThreads((l) => { SUP.threads = l; if (A.tab === "support") $("#abody") && ($("#abody").innerHTML = supportView()); });
    if (SUP.sel) {
      const t = (SUP.threads || []).find((x) => x.id === SUP.sel) || {};
      return `<div class="card sup"><div class="row"><button class="btn ghost sm" data-sback data-nav>‹ All chats</button><span class="spacer"></span><button class="btn ${t.status === "solved" ? "ghost" : "gold"} sm" data-ssolve="${t.status === "solved" ? "open" : "solved"}" data-nav>${t.status === "solved" ? "Reopen" : "Mark solved"}</button></div>
        <h3>${esc(t.name || "Viewer")} <span class="small">${esc(t.role || "")}${t.email ? " · " + esc(t.email) : ""}</span></h3>
        <div class="supm" id="supm">${SUP.msgs === null ? `<span class="spin"></span>` : SUP.msgs.map((m) => `<div class="sm ${m.from === "team" ? "t" : "u"}">${m.from === "team" ? `<small>Helpdesk${m.name ? " · " + esc(m.name) : ""}</small>` : ""}${esc(m.text)}</div>`).join("")}</div>
        <div class="chips">${QUICK.map((q) => `<button class="chip" data-squick="${esc(q)}" data-nav>${esc(q.slice(0, 30))}…</button>`).join("")}</div>
        <label class="f">Reply<textarea id="supin" maxlength="2000" rows="3" data-nav></textarea></label><button class="btn gold" data-ssend data-nav>Send reply</button>
        <p class="small">They get an email and see your reply in their chat. Call, WhatsApp and email details are set in ArtistCart Admin → Support.</p></div>`;
    }
    const list = SUP.threads;
    return list === null ? `<div class="card"><span class="spin"></span></div>` : list.length ? `<div class="card">${list.map((x) => `<button class="suprow ${x.teamUnread ? "new" : ""}" data-sopen="${esc(x.id)}" data-nav><b>${x.status === "solved" ? "✅" : x.teamUnread ? "🔴" : "💬"} ${esc(x.name || "Viewer")} · ${esc(x.role || "")}</b><span class="small">${x.lastFrom === "team" ? "You: " : ""}${esc((x.lastText || "").slice(0, 90))}</span></button>`).join("")}</div>`
      : `<div class="card"><p class="small">No chats yet. When a viewer taps "Chat with us" in the help chat, it shows up here.</p></div>`;
  }

  function render() {
    root.innerHTML = `<div class="ptitle"><div><span class="eyebrow">Admin</span><h1>Lifeofline Movies</h1></div><span>${api.mode === "demo" ? "Demo mode: changes stay in this browser" : ""}</span></div>
      <div class="chips">${tabs.map(([k, l]) => `<button class="chip ${A.tab === k ? "on" : ""}" data-atab="${k}" data-nav>${l}</button>`).join("")}</div>
      <div id="abody">${A.tab === "titles" ? (A.editing ? editor() : titleList()) : A.tab === "ads" ? adsView() : A.tab === "support" ? supportView() : A.tab === "ai" ? aiView() : A.tab === "gifts" ? giftView() : A.tab === "team" ? teamView() : `<div class="card" id="vstore"><span class="spin"></span></div><div class="card" id="stats"><span class="spin"></span></div>`}</div>`;
    if (A.tab === "gifts" && api.passList) loadPasses();
    if (A.tab === "team") api.listAdmins().then((x) => { A.team = x; const el = $("#teamlist"); if (el) el.innerHTML = teamRows(); }).catch((e) => { const el = $("#teamlist"); if (el) el.textContent = e.message; });
    if (A.tab === "stats") {
      api.stats().then((x) => { const el = $("#stats"); if (el) el.innerHTML = statsHtml(x); }).catch((e) => { const el = $("#stats"); if (el) el.textContent = e.message; });
      api.storage?.().then((x) => { const el = $("#vstore"); if (el) el.innerHTML = storageHtml(x); }).catch((e) => { const el = $("#vstore"); if (el) el.innerHTML = `<p class="small">${esc(e.message)}</p>`; });
    }
  }

  // Video storage (Cloudflare Stream): minutes stored against the plan, minutes watched this month, monthly estimate.
  function storageHtml(x) {
    if (x.test) return `<h3>Video storage</h3><p class="small">Cloudflare isn't connected yet (test mode).</p>`;
    const n = (v) => Number(v || 0).toLocaleString("en-IN"), usd = (v) => "$" + Number(v || 0).toFixed(2);
    const pct = x.limit ? Math.min(100, Math.round((x.stored / x.limit) * 100)) : 0, warn = pct >= 80;
    return `<h3>Video storage <span class="small">Cloudflare Stream · ${esc(x.month || "")}${x.demo ? " · sample numbers" : ""}</span></h3>
      <div class="vmeter ${warn ? "warn" : ""}" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Storage used"><i style="width:${pct}%"></i></div>
      <div class="kv"><span>Minutes stored</span><span>${n(x.stored)} of ${n(x.limit)} (${pct}%) · ${n(x.videos)} videos</span></div>
      ${warn ? `<p class="err" style="margin:4px 0">Storage is ${pct}% full. Buy the next 1,000-minute block in Cloudflare (Stream → Plans) before uploading more.</p>` : ""}
      <div class="kv"><span>Minutes watched this month</span><span>${x.viewed == null ? "–" : n(x.viewed)}${x.projected != null ? ` · on track for ${n(x.projected)}` : ""}</span></div>
      ${x.viewedErr ? `<p class="small">${esc(x.viewedErr)}</p>` : ""}
      <div class="kv"><span>Storage cost</span><span>${usd(x.storageUsd)} a month</span></div>
      <div class="kv"><span>Watching cost so far</span><span>${x.watchUsd == null ? "–" : usd(x.watchUsd)}</span></div>
      <div class="kv"><b>Estimated bill this month</b><b>${x.projectedUsd == null ? usd(x.storageUsd) + " + watching" : usd(x.projectedUsd)}</b></div>
      <p class="small">Cloudflare charges $5 a month per 1,000 minutes stored and $1 per 1,000 minutes watched. Watching numbers are sampled, so the invoice may differ slightly. Set a spending alert in Cloudflare → Notifications.</p>`;
  }

  // Viewing numbers: last 7 days, top titles and the latest playback problems.
  function statsHtml(x) {
    const n = (v) => Number(v || 0);
    const days = (x.days || []).slice().reverse();
    const sum = (k) => days.reduce((a, d) => a + n(d[k]), 0);
    const pct = (a, b) => (b ? Math.round((a / b) * 100) + "%" : "–");
    const name = (id) => A.titles.find((t) => t.id === id)?.title || id;
    return `<h3>Right now</h3>
      <div class="kv"><span>People with Premium</span><span>${n(x.premium)}</span></div><div class="kv"><span>Accounts</span><span>${n(x.users)}</span></div>
      <div class="kv"><span>Titles</span><span>${n(x.titles)}</span></div><div class="kv"><span>Payments · video</span><span>${esc(x.billing)} · ${esc(x.video)}</span></div>
      <h3>Last 7 days</h3>
      <div class="kv"><span>Videos started</span><span>${sum("start")}</span></div>
      <div class="kv"><span>Playback errors</span><span>${sum("error")} (${pct(sum("error"), sum("start") + sum("error"))} of attempts)</span></div>
      <div class="kv"><span>Watched to the end (90%+)</span><span>${sum("complete")} (${pct(sum("complete"), sum("start"))} of starts)</span></div>
      <div class="kv"><span>Teasers played</span><span>${sum("teaser")}</span></div>
      <div class="kv"><span>New accounts → new Premium</span><span>${sum("signup")} → ${sum("newPremium")} (${pct(sum("newPremium"), sum("signup"))})</span></div>
      <div class="tbl"><table class="atable"><thead><tr><th>Day</th><th>Starts</th><th>Errors</th><th>Completed</th><th>Teasers</th><th>Sign-ups</th><th>New Premium</th><th>Reports</th></tr></thead><tbody>
        ${days.map((d) => `<tr><td>${esc(d.day)}</td><td>${n(d.start)}</td><td>${n(d.error)}</td><td>${n(d.complete)}</td><td>${n(d.teaser)}</td><td>${n(d.signup)}</td><td>${n(d.newPremium)}</td><td>${n(d.report)}</td></tr>`).join("")}
      </tbody></table></div>
      <h3>Most started titles</h3>
      ${(x.top || []).length ? `<div class="tbl"><table class="atable"><thead><tr><th>Title</th><th>Starts</th><th>Completed</th><th>Errors</th></tr></thead><tbody>${x.top.map((t) => `<tr><td>${esc(name(t.id))}</td><td>${n(t.start)}</td><td>${n(t.complete)}</td><td>${n(t.error)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="small">No plays yet.</p>`}
      <h3>Latest playback problems</h3>
      ${(x.problems || []).length ? `<div class="tbl"><table class="atable"><thead><tr><th>When</th><th>Title</th><th>What</th><th>Device</th></tr></thead><tbody>${x.problems.map((p) => `<tr><td>${esc(new Date(p.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))}</td><td>${esc(name(p.titleId) || p.title)}${p.type === "report" ? " · reported" : ""}</td><td>${esc(p.message || p.code)}${p.message && p.code ? ` <span class="small">(${esc(p.code)})</span>` : ""}</td><td class="small">${esc((p.ua || "").replace(/^Mozilla\/5.0 /, "").slice(0, 70))}</td></tr>`).join("")}</tbody></table></div>` : `<p class="small">None reported.</p>`}`;
  }

  function titleList() {
    return `<div class="row"><button class="btn gold" data-anew data-nav>＋ Add a title</button><button class="btn ghost" data-astarter data-nav>Add the 20 Lifeofline films (Coming soon)</button><button class="btn ghost" data-aghalib data-nav>${A.titles.some((t) => t.id === GHALIB_ID) ? "Ghalib Zinda Hai: add missing episodes" : "Set up Ghalib Zinda Hai (72 episodes)"}</button></div>
      <div class="tbl"><table class="atable"><thead><tr><th></th><th>Title</th><th>Type</th><th>Language</th><th>Rating</th><th>Plan</th><th>Episodes</th><th>Status</th><th></th></tr></thead><tbody>
      ${A.titles.map((t) => `<tr><td><span class="mini" style="${posterStyle(t)}"></span></td><td><b>${esc(t.title)}</b>${t.original ? ` <span class="small">Original</span>` : ""}</td><td>${esc(KINDS[t.kind] || "")}</td><td>${esc(t.lang || "")}</td><td><span class="rating">${esc(t.rating || "")}</span></td>
        <td>${t.premium ? "Premium" : "Free"}</td><td>${t.episodeCount || 0}</td><td>${!t.published ? `<span class="small">Draft</span>` : t.comingSoon ? `<span class="small">Coming soon</span>` : `<span class="ok">Live</span>`}</td>
        <td><button class="btn sm ghost" data-aedit="${esc(t.id)}" data-nav>Edit</button></td></tr>`).join("") || `<tr><td colspan="9" class="small">No titles yet. Add the first one.</td></tr>`}
      </tbody></table></div>`;
  }

  function editor() {
    const t = A.editing; const isNew = !t.id;
    const opt = (list, v) => list.map((x) => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join("");
    return `<form id="tform" class="aform" novalidate>
      <div class="row"><button type="button" class="btn ghost sm" data-aback data-nav>‹ All titles</button><span class="spacer"></span>${isNew ? "" : `<button type="button" class="btn ghost sm danger" data-adel data-nav>Delete title</button>`}</div>
      <h2>${isNew ? "New title" : esc(t.title)}</h2>
      <div class="cols">
        <div class="col">
          <label class="f">Title<input id="f_title" required maxlength="80" value="${esc(t.title || "")}" data-nav></label>
          <div class="two"><label class="f">Type<select id="f_kind" data-nav>${Object.entries(KINDS).map(([k, l]) => `<option value="${k}" ${t.kind === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            <label class="f">Screen<select id="f_format" data-nav><option value="h" ${t.format !== "v" ? "selected" : ""}>Horizontal 16:9</option><option value="v" ${t.format === "v" ? "selected" : ""}>Vertical 9:16</option></select></label></div>
          <div class="two"><label class="f">Language<select id="f_lang" data-nav>${opt(LANGS, t.lang || "Hindi")}</select></label>
            <label class="f">Age rating<select id="f_rating" data-nav>${opt(RATINGS, t.rating || "U/A 13+")}</select></label></div>
          <label class="f">Content descriptor (shown before playing)<input id="f_descriptor" maxlength="120" placeholder="e.g. Mild violence, strong language" value="${esc(t.descriptor || "")}" data-nav></label>
          <label class="f">Genre<input id="f_genre" maxlength="60" placeholder="e.g. Romance · Thriller" value="${esc(t.genre || "")}" data-nav></label>
          <label class="f">Tagline or one-line story (shown on cards and the banner)<textarea id="f_desc" rows="2" maxlength="200" data-nav>${esc(t.desc || "")}</textarea></label>
          <label class="f">Synopsis (the full story on the title page, 3–6 sentences)<textarea id="f_synopsis" rows="5" maxlength="1500" data-nav>${esc(t.synopsis || "")}</textarea></label>
          <div class="two"><label class="f">Director<input id="f_director" maxlength="100" value="${esc(t.director || "")}" data-nav></label>
            <label class="f">Release date (leave empty if not confirmed)<input id="f_release" type="date" value="${esc(t.releaseDate || "")}" data-nav></label></div>
          <div class="two"><label class="f">Audio languages<input id="f_audio" maxlength="100" placeholder="e.g. Hindi" value="${esc(t.audio || "")}" data-nav></label>
            <label class="f">Subtitles<input id="f_subs" maxlength="100" placeholder="e.g. English, Hindi" value="${esc(t.subtitles || "")}" data-nav></label></div>
          <div class="two"><label class="f">Cast (commas between names)<input id="f_cast" maxlength="300" value="${esc((t.cast || []).join(", "))}" data-nav></label>
            <label class="f">Year<input id="f_year" inputmode="numeric" maxlength="4" value="${esc(t.year || "")}" data-nav></label></div>
        </div>
        <div class="col">
          <div class="pprev ${t.format === "v" ? "v" : ""}" id="pprev" style="${posterStyle(t)}">${t.poster ? "" : `<div class="pt">${esc(t.title || "Poster")}</div>`}</div>
          <label class="f">Poster image (${t.format === "v" ? "9:16" : "2:3 portrait"})<input type="file" id="f_poster" accept="image/*" data-nav></label>
          <label class="f">Banner image for the top of Home (16:9 wide, no text near the left side)${t.banner ? " · uploaded" : ""}<input type="file" id="f_banner" accept="image/*" data-nav></label>
          <label class="check"><input type="checkbox" id="f_premium" ${t.premium !== false ? "checked" : ""} data-nav> In the ₹999 yearly Premium plan</label>
          <label class="f">Free episodes for free users (blank = default: short dramas 3, series 1, movies 0)<input id="f_freeEps" inputmode="numeric" maxlength="2" value="${t.freeEps ?? ""}" data-nav></label>
          <label class="f">Free preview for locked episodes, in seconds (blank = none; e.g. 30)<input id="f_previewSec" inputmode="numeric" maxlength="3" value="${t.previewSec ?? ""}" data-nav></label>
          <label class="check"><input type="checkbox" id="f_original" ${t.original ? "checked" : ""} data-nav> Lifeofline Original</label>
          <label class="f">Order on the home screen (lower shows first)<input id="f_order" inputmode="numeric" value="${t.order ?? ""}" data-nav></label>
          <label class="check"><input type="checkbox" id="f_published" ${t.published ? "checked" : ""} data-nav> Published (visible in the app)</label>
          <label class="check"><input type="checkbox" id="f_soon" ${t.comingSoon ? "checked" : ""} data-nav> Coming soon (shows the poster; can't be played yet)</label>
          <label class="check"><input type="checkbox" id="f_concept" ${t.concept ? "checked" : ""} data-nav> Concept showcase (fictional film, not scheduled; poster teaser only)</label>
          <p class="small">Test uploads: untick “Published” so only admins see them.</p>
          <div class="upl"><b>Trailer</b> <span class="small">${t.trailerUid ? "Uploaded" : "None"} · always free</span><input type="file" id="f_trailer" accept="video/*" data-nav><div class="bar" id="trbar" hidden><i></i></div></div>
          <div class="upl"><b>Teaser</b> <span class="small" id="tzstate">${t.teaser ? (t.teaserUid ? "On Cloudflare ✓" : "Built into the site") : "None"} · silent loop on the poster and home banner, 5–30 seconds</span>
            ${t.teaser ? `<video class="tzprev" src="${esc(t.teaser)}" muted loop autoplay playsinline></video>` : ""}
            <input type="file" id="f_teaser" accept="video/*" data-nav><div class="bar" id="tzbar" hidden><i></i></div>
            ${t.teaser ? `<button type="button" class="link" data-tzclear>Remove teaser</button>` : ""}</div>
        </div>
      </div>
      <p class="err" id="terr" hidden></p>
      <div class="row"><button class="btn gold" type="submit" data-nav>${isNew ? "Save and add episodes" : "Save changes"}</button></div>
    </form>
    ${isNew ? "" : episodesView()}`;
  }

  // Sher timings: where each sher starts, for "↺ Sher", the sher shown while listening, and looping a sher.
  function sherPanel(e) {
    const prev = A.shDraft?.id === e.id ? A.shDraft.list : e.shers || [];
    return `<div class="epsh" style="flex-basis:100%;display:grid;gap:8px;padding:10px;border-radius:10px;background:rgba(255,255,255,.04)">
      <p class="small" style="margin:0">Add the caption file made with this video (.srt or .vtt, captions on the shers only), or paste lines like <code>0:42 first line / second line</code>, one sher per line. Nothing changes in the video.</p>
      <input type="file" class="shfile" accept=".srt,.vtt,.txt,.json,text/plain" aria-label="Caption file" data-nav>
      <textarea class="shtext" rows="4" placeholder="0:42 दिल-ए-नादाँ तुझे हुआ क्या है / आख़िर इस दर्द की दवा क्या है" aria-label="Sher times" data-nav></textarea>
      <div class="row"><button class="btn sm gold" data-shcheck data-nav>Read the times</button>${A.shDraft?.id === e.id ? `<button class="btn sm gold" data-shsave data-nav>Save ${A.shDraft.list.length} shers</button>` : ""}${e.shers?.length ? `<button class="btn sm ghost danger" data-shdel data-nav>Remove timings</button>` : ""}<button class="btn sm ghost" data-epshers data-nav>Close</button></div>
      ${prev.length ? `<div class="small" style="display:grid;gap:4px;max-height:220px;overflow:auto">${A.shDraft?.id === e.id ? "<b>Check before saving:</b>" : "<b>Saved:</b>"}${prev.map((x, i) => `<div><code>${sfmt(x.t)}${x.e ? "–" + sfmt(x.e) : ""}</code> Sher ${i + 1}: ${esc((x.text || "").replace(/\n/g, " / ")).slice(0, 140)}</div>`).join("")}</div>` : ""}
    </div>`;
  }
  function sherBulk() {
    const t = A.editing, byGhazal = A.eps.some((e) => e.ghazal);
    const have = A.eps.filter((e) => e.shers?.length).length;
    return `<div class="card" style="display:grid;gap:8px;margin-top:12px"><h3 style="margin:0">♪ Sher timings for many episodes at once</h3>
      <p class="small" style="margin:0">${have} of ${A.eps.length} episodes have sher timings. Choose the caption files (.srt / .vtt) together; each file name must contain the ${byGhazal ? "episode number or the ghazal number from the production files" : "episode number"} (e.g. <code>ep05.srt</code>${byGhazal ? " or <code>ghazal-202.srt</code>" : ""}). You'll see the matches before anything is saved.</p>
      <div class="row"><input type="file" id="shbulk" multiple accept=".srt,.vtt,.txt,.json,text/plain" data-nav>
      ${byGhazal ? `<select id="shmatch" aria-label="Match files by" data-nav><option value="ghazal">Match by ghazal number</option><option value="n">Match by episode number</option></select>` : ""}
      <button class="btn sm gold" data-shbulk data-nav>Read the files</button></div>
      ${A.shBulk ? `<div class="small" style="display:grid;gap:3px;max-height:260px;overflow:auto">${A.shBulk.map((r) => `<div>${r.ep ? `✅ <b>Ep ${r.ep.n}</b> ${esc(r.ep.name || "")}: ${r.list.length} shers` : "❌"} <span class="small">(${esc(r.file)})</span>${r.err ? ` · ${esc(r.err)}` : ""}${r.ep?.shers?.length ? " · replaces the saved timings" : ""}</div>`).join("")}</div>
        <div class="row"><button class="btn sm gold" data-shbulksave data-nav ${A.shBulk.some((r) => r.ep && !r.err) ? "" : "disabled"}>Save ${A.shBulk.filter((r) => r.ep && !r.err).length} episodes</button><button class="btn sm ghost" data-shbulkx data-nav>Cancel</button></div>` : ""}
    </div>`;
  }
  // ---- Arrange many episodes from a plan file (order, names, chapters, sher timings) ----
  // Plan JSON: { "episodes": [ { "n": 1, "name": "…", "chapter": 1, "chapterName": "Agra to Delhi", "ghazal": "002",
  //   "key": "L001" (optional: stable id; a plan applied again updates the episode with the same key),
  //   "from": 37 (optional: reuse the existing episode now numbered 37, keeping its video, timings and viewers' progress),
  //   "shers": [ {"t": 26.2, "e": 32.4, "text": "…"} ] (optional) } ], "deleteOthers": false }
  function planCard() {
    const P = A.plan;
    return `<div class="card" style="display:grid;gap:8px;margin-top:12px"><h3 style="margin:0">☰ Arrange episodes from a plan</h3>
      <p class="small" style="margin:0">Choose a plan file (.json) with every episode's number, name and chapter. Existing episodes are renumbered in place (videos, sher timings and viewers' progress stay); new numbers are added without a video. You'll see the changes before anything is saved.</p>
      <div class="row"><input type="file" id="planfile" accept=".json,application/json" data-nav><button class="btn sm gold" data-planread data-nav>Read the plan</button></div>
      ${P ? `<div class="small" id="planlist" style="display:grid;gap:3px;max-height:280px;overflow:auto">
          <div><b>${P.items.length} episodes in ${new Set(P.items.map((x) => x.chapter)).size} chapters</b> · ${P.items.filter((x) => x.reuse).length} reuse an uploaded episode · ${P.items.filter((x) => !x.reuse).length} new${P.drop.length ? ` · ${P.drop.length} existing not in the plan (${P.deleteOthers ? "will be deleted" : "kept, moved after the plan"})` : ""}</div>
          ${P.items.map((x) => `<div>${x.reuse ? "↻" : "＋"} <b>${x.n}</b> Ch ${esc(x.chapter || "")} · ${esc(x.name)}${x.reuse ? ` <span class="small">(was ${x.reuse.n}${x.reuse.videoUid ? ", has video" : ""})</span>` : ""}${x.shers?.length ? ` · ♪ ${x.shers.length}` : ""}</div>`).join("")}</div>
        <div class="row"><button class="btn sm gold" data-plansave data-nav>Apply the plan</button><button class="btn sm ghost" data-planx data-nav>Cancel</button></div>` : ""}
    </div>`;
  }
  async function planRead() {
    const f = $("#planfile")?.files?.[0]; if (!f) return toast("Choose the plan file first.");
    let j; try { j = JSON.parse(await f.text()); } catch { return toast("That isn't a valid plan file (JSON)."); }
    const list = Array.isArray(j) ? j : j.episodes; if (!Array.isArray(list) || !list.length) return toast("The plan has no episodes.");
    const used = new Set(), items = [];
    for (const x of list) {
      const n = Number(x.n); if (!n) return toast("Every episode in the plan needs a number (n).");
      let reuse = null;
      if (x.id) reuse = A.eps.find((e) => e.id === x.id) || null;
      else if (x.key && A.eps.some((e) => e.key === x.key)) reuse = A.eps.find((e) => e.key === x.key);
      else if (x.from != null) reuse = A.eps.find((e) => e.n === Number(x.from)) || null;
      else reuse = A.eps.find((e) => e.ghazal && x.ghazal && String(e.ghazal) === String(x.ghazal) && !used.has(e.id)) || null;
      if (reuse && used.has(reuse.id)) return toast(`Two plan entries point at the same existing episode (${reuse.n}).`);
      if (reuse) used.add(reuse.id);
      items.push({ ...x, n, reuse });
    }
    A.plan = { items: items.sort((a, b) => a.n - b.n), drop: A.eps.filter((e) => !used.has(e.id)), deleteOthers: !!j.deleteOthers };
    render();
  }
  async function planSave(b) {
    const P = A.plan; if (!P) return; b.disabled = true; let k = 0;
    const max = Math.max(...P.items.map((x) => x.n));
    try {
      for (const x of P.items) {
        const data = { n: x.n, name: x.name || `Episode ${x.n}`, chapter: x.chapter ?? null, chapterName: x.chapterName || "", key: x.key || "" };
        if (x.ghazal) data.ghazal = x.ghazal;
        if (x.desc != null) data.desc = x.desc;
        if (x.shers) { data.shers = x.shers; data.shersAt = Date.now(); }
        await api.saveEpisode(A.editing.id, x.reuse ? { id: x.reuse.id, ...data } : { ...data, videoUid: "", duration: 0 });
        k++; b.textContent = `Saving… ${k}/${P.items.length}`;
      }
      let extra = max;
      for (const e of P.drop) { if (P.deleteOthers) await api.deleteEpisode(A.editing.id, e.id); else await api.saveEpisode(A.editing.id, { id: e.id, n: ++extra }); }
      toast(`Plan applied: ${k} episodes`);
    } catch (er) { toast(er.message, 6000); }
    A.plan = null; A.eps = await api.episodes(A.editing.id); render();
  }

  // ---- Upload videos that arrive in pieces ----
  // Files named like "E123.p03of10.bin" (pieces of one video, any order). When every piece of an episode is here,
  // they're joined back into the original MP4, uploaded to Cloudflare and attached to the episode with that number.
  function partsCard() {
    return `<div class="card" style="display:grid;gap:8px;margin-top:12px"><h3 style="margin:0">⇪ Upload videos in pieces</h3>
      <p class="small" style="margin:0">For big batches: choose the pieces of one or more videos (names like <code>E123.p01of10.bin</code>), or whole finished videos named like <code>Episode 123 - Title - 16x9.mp4</code> / <code>- 9x16.mp4</code> (both shapes go on the same episode) or <code>Chapter 2 Opening - Title - 16x9.mp4</code> (the episode with plan key CH2). Each video is uploaded and attached as soon as it's complete. Keep this page open.</p>
      <input type="file" id="partsin" multiple data-nav>
      <div class="small" id="partslog" style="display:grid;gap:2px;max-height:220px;overflow:auto">${(A.partsLog || []).slice(-40).map((l) => `<div>${esc(l)}</div>`).join("")}</div>
    </div>`;
  }
  const PARTS = (A.parts = A.parts || {});
  const partsQueue = [];
  let partsBusy = false;
  function plog(m) { (A.partsLog = A.partsLog || []).push(m); const el = $("#partslog"); if (el) { const d = document.createElement("div"); d.textContent = m; el.appendChild(d); el.scrollTop = el.scrollHeight; } }
  async function partsAdd(files) {
    for (const f of files) {
      // Whole finished videos: "Episode 123 - … - 16x9.mp4" or "Chapter 2 Opening - … - 9x16.mp4". The title's own shape
      // goes on videoUid; the other shape on videoUidW (vertical titles) or videoUidV (wide titles).
      const w = f.name.match(/^(Episode|Chapter) (\d+)( Opening)?\b.*?(16x9|9x16)\.mp4$/i);
      if (w) {
        const isCh = /^chapter/i.test(w[1]);
        const ep = isCh ? A.eps.find((e) => e.key === `CH${Number(w[2])}`) : A.eps.find((e) => e.n === Number(w[2]));
        if (!ep) { plog(`✗ ${f.name}: no matching episode in this title. Apply the plan first.`); continue; }
        const own = (A.editing.format || "h") === "v" ? "9x16" : "16x9";
        const sfx = w[4].toLowerCase() === own ? "" : own === "9x16" ? "W" : "V";
        const k = `${ep.n}${sfx}`;
        PARTS[k] = { of: 1, got: { 1: f }, size: f.size, n: ep.n, sfx, queued: true }; partsQueue.push(k);
        plog(`· E${ep.n}${sfx ? " (" + w[4] + ")" : ""}: whole video ${(f.size / 1048576).toFixed(1)} MB`);
        continue;
      }
      const m = f.name.match(/^E(\d+)\.p(\d+)of(\d+)\.bin$/i); if (!m) { plog(`✗ ${f.name}: name not understood`); continue; }
      const n = Number(m[1]), i = Number(m[2]), of = Number(m[3]);
      const P = (PARTS[n] = PARTS[n] || { of, got: {}, size: 0, n, sfx: "" });
      if (!P.got[i]) { P.got[i] = f; P.size += f.size; }
      const have = Object.keys(P.got).length;
      plog(`· E${n}: piece ${i}/${of} (${have}/${of})`);
      if (have === of && !P.queued) { P.queued = true; partsQueue.push(n); }
    }
    partsRun();
  }
  async function partsRun() {
    if (partsBusy) return; partsBusy = true;
    try {
      while (partsQueue.length) {
        const key = partsQueue.shift(), P = PARTS[key], n = P.n ?? Number(key), sfx = P.sfx || "";
        const ep = A.eps.find((e) => e.n === n);
        if (!ep) { plog(`✗ E${n}: no episode ${n} in this title. Apply the plan first.`); delete PARTS[n]; continue; }
        const blobs = []; for (let i = 1; i <= P.of; i++) blobs.push(P.got[i]);
        const file = new File(blobs, `E${n}.mp4`, { type: "video/mp4" });
        plog(`⇪ E${n}: uploading ${(file.size / 1048576).toFixed(1)} MB…`);
        A.busy = true;
        try {
          let last = -10; const uid = await api.uploadVideo(file, (p) => { if (p - last >= 25) { last = p; plog(`  E${n}: ${p}%`); } });
          await api.saveEpisode(A.editing.id, { id: ep.id, ["videoUid" + sfx]: uid, ["duration" + sfx]: 0, ["previewUid" + sfx]: "", previewSec: 0, ["protectedAt" + sfx]: 0 });
          ep["videoUid" + sfx] = uid; ep["duration" + sfx] = 0; plog(`✓ E${n}${sfx ? " (" + sfx + ")" : ""}: uploaded (${uid})`);
        } catch (er) { plog(`✗ E${n}${sfx}: ${er.message}`); P.queued = false; continue; } finally { A.busy = false; }
        delete PARTS[key];
      }
    } finally { partsBusy = false; }
  }
  // Fill in durations for every episode whose video Cloudflare has finished preparing.
  async function checkAll(b) {
    const todo = [];
    for (const e of A.eps) for (const x of ["", "W", "V"]) if (e["videoUid" + x] && !e["duration" + x]) todo.push([e, x]);
    let k = 0, ready = 0; b.disabled = true;
    for (const [e, x] of todo) {
      try { const s = await api.videoStatus(e["videoUid" + x]); if (s.ready) { await api.saveEpisode(A.editing.id, { id: e.id, ["duration" + x]: s.duration || 1 }); ready++; } } catch {}
      b.textContent = `Checking… ${++k}/${todo.length}`;
    }
    toast(`${ready} of ${todo.length} videos ready`); A.eps = await api.episodes(A.editing.id); render();
  }

  function episodesView() {
    const t = A.editing, movie = t.kind === "movie";
    const shersOn = !movie && (isPoetry(t) || A.eps.some((e) => e.shers?.length));
    return `<section class="aeps"><h2>${movie ? "The film" : "Episodes"}</h2>
      ${A.eps.map((e) => `<div class="aep" data-epid="${esc(e.id)}">
        <span class="n">${String(e.n).padStart(2, "0")}</span>${e.chapter ? `<span class="small" title="${esc(e.chapterName || "")}">Ch ${esc(e.chapter)}</span>` : ""}
        <input class="epname" value="${esc(e.name || "")}" aria-label="Episode name" maxlength="80" data-nav>
        <select class="epfree" aria-label="Who can watch" data-nav><option value="" ${e.free == null ? "selected" : ""}>Default rule</option><option value="free" ${e.free === true ? "selected" : ""}>Free for everyone</option><option value="prem" ${e.free === false ? "selected" : ""}>Premium only</option></select>
        <span class="small vstat">${e.videoUid ? (e.duration ? "Ready · " + dur(e.duration) : "Processing…") : "No video"}</span>
        <input type="file" class="epfile" accept="video/*" aria-label="${e.videoUid ? "New video for this episode" : "Video for this episode"}" data-nav><button class="btn sm ${e.videoUid ? "ghost" : "gold"}" data-epup data-nav>${e.videoUid ? "Replace video" : "Upload"}</button><div class="bar" id="epbar_${esc(e.id)}" hidden><i></i></div>
        <button class="btn sm ghost" data-epsave data-nav>Save</button><button class="btn sm ghost" data-epcheck data-nav>Check video</button>${shersOn ? `<button class="btn sm ${e.shers?.length ? "ghost" : "ghost"}" data-epshers data-nav>♪ Sher timings${e.shers?.length ? ` · ${e.shers.length}` : " · none"}</button>` : ""}<button class="btn sm ghost danger" data-epdel data-nav>Delete</button>
        ${shersOn && A.shOpen === e.id ? sherPanel(e) : ""}
      </div>`).join("") || `<p class="small">No ${movie ? "video" : "episodes"} yet.</p>`}
      ${movie && A.eps.length ? "" : `<div class="aep new"><span class="n">${String((A.eps.at(-1)?.n || 0) + 1).padStart(2, "0")}</span>
        <input id="nep_name" placeholder="${movie ? "Full movie" : "Episode name (optional)"}" maxlength="80" data-nav>
        <input type="file" id="nep_file" accept="video/*" data-nav>
        <button class="btn sm gold" data-epadd data-nav>Upload ${movie ? "the film" : "episode"}</button>
        <div class="bar" id="nepbar" hidden><i></i></div></div>`}
      ${shersOn && A.eps.length ? sherBulk() : ""}
      ${movie ? "" : planCard() + partsCard()}
      ${(() => { const c = A.eps.reduce((k, e) => k + ["", "W", "V"].filter((x) => e["videoUid" + x] && !e["duration" + x]).length, 0); return c ? `<div class="row" style="margin-top:8px"><button class="btn sm ghost" data-checkall data-nav>Check all processing videos (${c})</button></div>` : ""; })()}
      <p class="small">Videos go straight to Cloudflare Stream. Keep this page open until the bar is full; a dropped connection resumes when you upload the same file again. After upload, Cloudflare needs a few minutes to prepare the video: press “Check video” to see when it's ready.</p>
    </section>`;
  }

  function adsView() {
    return `<p class="small">Free-plan viewers see one of these before each title (and halfway through titles over 10 minutes). With no ads here, the slot shows a “Go ad-free for ₹999 a year” message.</p>
      <div class="cards">${A.ads.map((a) => `<div class="card"><div class="adprev" style="${a.imageUrl ? `background:#000 url('${esc(a.imageUrl)}') center/contain no-repeat` : ""}">${a.imageUrl ? "" : esc(a.title || "")}</div>
        <div class="kv"><span>${esc(a.title || "Ad")}</span><span>${a.active ? `<span class="ok">Running</span>` : "Paused"}</span></div><div class="kv"><span>Length</span><span>${a.seconds || 6}s</span></div>
        <div class="row"><button class="btn sm ghost" data-adtog="${esc(a.id)}" data-nav>${a.active ? "Pause" : "Run"}</button><button class="btn sm ghost danger" data-addel="${esc(a.id)}" data-nav>Delete</button></div></div>`).join("")}</div>
      <form id="adform" class="aform card" novalidate><h3>New ad</h3>
        <label class="f">Advertiser / ad name<input id="ad_title" required maxlength="80" data-nav></label>
        <label class="f">Image (16:9 works best)<input type="file" id="ad_img" accept="image/*" data-nav></label>
        <div class="two"><label class="f">Link (optional)<input id="ad_link" type="url" placeholder="https://" data-nav></label><label class="f">Button words<input id="ad_cta" maxlength="24" placeholder="Learn more" data-nav></label></div>
        <label class="f">Seconds on screen (5–30)<input id="ad_sec" inputmode="numeric" value="8" data-nav></label>
        <p class="err" id="aderr" hidden></p><button class="btn gold" type="submit" data-nav>Add ad</button></form>`;
  }

  function giftView() {
    return `<form id="giftform" class="aform card" novalidate><h3>Give free Premium</h3><p class="small">For cast, crew, partners and testers. They must have signed up first. It doesn't renew.</p>
      <label class="f">Their email<input id="g_email" type="email" required data-nav></label><label class="f">Days<input id="g_days" inputmode="numeric" value="30" data-nav></label>
      <p class="err" id="gerr2" hidden></p><button class="btn gold" type="submit" data-nav>Give Premium</button></form>
      <form id="passform" class="aform card" novalidate><h3>Guest pass (no password)</h3><p class="small">A private link that opens the site already signed in, with full Premium. For reviewers, marketing partners and press. No sign-up, no password. Switch it off any time.</p>
      <div class="two"><label class="f">Who is it for<input id="p_name" maxlength="60" placeholder="e.g. Marketing review" data-nav></label><label class="f">Days (1–90)<input id="p_days" inputmode="numeric" value="14" data-nav></label></div>
      <p class="err" id="perr" hidden></p><button class="btn gold" type="submit" data-nav>Make guest link</button><div id="pnew"></div></form>
      <div class="card"><h3>Guest passes</h3><div id="passlist"><span class="spin"></span></div></div>`;
  }
  function passRows() {
    if (!A.passes?.length) return `<p class="small">No guest passes yet.</p>`;
    return A.passes.map((p) => `<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)"><span><b>${esc(p.name)}</b> <span class="small">${p.active ? "Active till " + new Date(p.until).toLocaleDateString("en-IN") : "Off"} · opened ${p.opens} time${p.opens === 1 ? "" : "s"}${p.lastOpen ? ", last " + new Date(p.lastOpen).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : ""}</span></span>${p.active ? `<button class="btn sm ghost" data-passoff="${esc(p.id)}" data-nav>Switch off</button>` : ""}</div>`).join("");
  }
  const loadPasses = () => api.passList().then((x) => { A.passes = x; const el = $("#passlist"); if (el) el.innerHTML = passRows(); }).catch((e) => { const el = $("#passlist"); if (el) el.textContent = e.message; });

  function teamRows() {
    return (A.team || []).map((a) => `<div class="kv"><span>${esc(a.email)}${a.owner ? ` <span class="small">· owner</span>` : ""}${a.you ? ` <span class="small">· you</span>` : ""}</span>
      <span>${a.active ? `<span class="ok">Admin</span>` : `<span class="small">Becomes admin on first sign-in</span>`} ${a.owner || a.you ? "" : `<button class="btn sm ghost danger" data-tdel="${esc(a.email)}" data-nav>Remove</button>`}</span></div>`).join("") || `<p class="small">No admins.</p>`;
  }
  function teamView() {
    return `<div class="card"><h3>Admins</h3><p class="small">Admins see the Admin tab and can change everything here. Nobody else sees any admin option.</p><div id="teamlist"><span class="spin"></span></div></div>
      <form id="teamform" class="aform card" novalidate><h3>Add an admin</h3><p class="small">Use the email they sign in with. If they haven't signed up yet, they become admin the first time they sign in (with Google, or after verifying their email).</p>
      <label class="f">Their email<input id="t_email" type="email" required data-nav></label><p class="err" id="terr2" hidden></p><button class="btn gold" type="submit" data-nav>Add admin</button></form>`;
  }

  /* ---------- helpers ---------- */
  const fail = (id, m) => { const p = $("#" + id); if (p) { p.textContent = m; p.hidden = false; } else toast(m, 4000); };
  const progressBar = (id) => { const b = $("#" + id); if (b) b.hidden = false; return (pct) => { const i = $("#" + id + " i"); if (i) i.style.width = pct + "%"; }; };
  const guardLeave = (e) => { if (A.busy) { e.preventDefault(); e.returnValue = ""; } };
  window.addEventListener("beforeunload", guardLeave);

  async function openTitle(id) {
    A.editing = id ? { ...withStarter(await api.title(id)) } : { kind: "short", format: "v", premium: true, published: false, hue: hues(Date.now()) };
    A.eps = id ? await api.episodes(id) : [];
    render(); window.scrollTo(0, 0);
  }

  function readForm() {
    const v = (id) => $("#f_" + id)?.value.trim() ?? "";
    const t = A.editing;
    const num = (s) => (s === "" ? null : Math.max(0, Math.round(Number(s) || 0)));
    return {
      ...(t.id ? { id: t.id } : {}), title: v("title"), kind: v("kind"), format: v("format"), lang: v("lang"), rating: v("rating"),
      descriptor: v("descriptor"), genre: v("genre"), desc: v("desc"), cast: v("cast").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 20),
      year: v("year"), premium: $("#f_premium").checked, original: $("#f_original").checked, published: $("#f_published").checked,
      comingSoon: $("#f_soon").checked, concept: $("#f_concept").checked,
      synopsis: v("synopsis"), director: v("director"), releaseDate: v("release"), audio: v("audio"), subtitles: v("subs"), banner: t.banner || "",
      freeEps: num(v("freeEps")), previewSec: Math.min(300, num(v("previewSec")) || 0), order: num(v("order")) ?? 99, poster: t.poster || "", trailerUid: t.trailerUid || "", teaser: t.teaser || "", teaserUid: t.teaserUid || "", hue: t.hue || hues(v("title")),
    };
  }

  root.addEventListener("change", (e) => { if (["ai_a", "ai_r", "ai_s"].includes(e.target.id)) { aiRead(); render(); } });
  root.addEventListener("click", async (e) => {
    if (e.target.closest("[data-tzclear]") && A.editing) { A.editing.teaser = ""; A.editing.teaserUid = ""; render(); toast("Teaser removed. Save to keep the change."); return; }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.ai) return aiClick(b);
    if (b.dataset.passoff) { if (!confirm("Switch off this guest link? Whoever has it loses access straight away.")) return; b.disabled = true; try { await api.passRevoke(b.dataset.passoff); toast("Guest link switched off"); loadPasses(); } catch (er) { toast(er.message, 4000); b.disabled = false; } return; }
    if (b.dataset.passcopy) { try { await navigator.clipboard.writeText(b.dataset.passcopy); toast("Link copied"); } catch { toast(b.dataset.passcopy, 8000); } return; }
    if (b.dataset.sopen != null) { SUP.sel = b.dataset.sopen; SUP.msgs = null; SUP.stop?.(); SUP.stop = api.watchSupportMsgs(SUP.sel, (l) => { SUP.msgs = l; if (A.tab === "support") { $("#abody").innerHTML = supportView(); const m = $("#supm"); if (m) m.scrollTop = m.scrollHeight; } }); api.supportMarkRead(SUP.sel); return render(); }
    if (b.dataset.sback != null) { SUP.sel = ""; SUP.stop?.(); SUP.stop = null; return render(); }
    if (b.dataset.squick != null) { const t = $("#supin"); t.value = b.dataset.squick; t.focus(); return; }
    if (b.dataset.ssolve != null) { await api.supportStatus(SUP.sel, b.dataset.ssolve); toast(b.dataset.ssolve === "solved" ? "Marked solved" : "Reopened"); return; }
    if (b.dataset.ssend != null) { const t = $("#supin"); const text = t.value.trim(); if (!text) return; b.disabled = true; try { await api.supportReply(SUP.sel, text, "Helpdesk"); t.value = ""; } catch (er) { toast(er.message); } b.disabled = false; return; }
    if (b.dataset.atab) { A.tab = b.dataset.atab; A.editing = null; if (A.tab === "ads") A.ads = await api.allAds(); return render(); }
    if (b.hasAttribute("data-anew")) return openTitle(null);
    if (b.hasAttribute("data-astarter")) {
      b.disabled = true;
      try { const n = await window.__addStarterTitles({ force: true }); toast(n ? `Added ${n} films as Coming soon` : "All 20 films are already here"); await reload(); return refresh(); }
      catch (er) { toast(er.message, 5000); b.disabled = false; }
      return;
    }
    if (b.dataset.tdel) {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Press again to remove"; return; }
      b.disabled = true;
      try { await api.removeAdmin(b.dataset.tdel); toast(`${b.dataset.tdel} is no longer an admin`); } catch (er) { toast(er.message, 6000); }
      return render();
    }
    if (b.hasAttribute("data-aghalib")) {
      b.disabled = true;
      try {
        const have = A.titles.find((t) => t.id === GHALIB_ID);
        if (!have) await api.saveTitle({ ...GHALIB_TITLE, episodeCount: 0 });
        const eps = have ? await api.episodes(GHALIB_ID) : [], got = new Set(eps.map((e) => e.n));
        let added = 0;
        for (const e of GHALIB_EPISODES) if (!got.has(e.n)) { await api.saveEpisode(GHALIB_ID, { id: "e" + String(e.n).padStart(2, "0"), n: e.n, name: e.name, desc: e.desc, year: e.year, ghazal: e.ghazal, duration: 0 }); added++; b.textContent = `Adding episodes… ${added}`; }
        toast(added ? `Ghalib Zinda Hai: added ${added} episodes. Upload each video from the title's page.` : "All 72 episodes are already there."); await reload(); return openTitle(GHALIB_ID);
      } catch (er) { toast(er.message, 5000); b.disabled = false; }
      return;
    }
    if (b.dataset.aedit) return openTitle(b.dataset.aedit);
    if (b.hasAttribute("data-aback")) { A.editing = null; return refresh(); }
    if (b.hasAttribute("data-adel")) {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Press again to delete"; return; }
      await api.deleteTitle(A.editing.id); toast("Title deleted"); A.editing = null; await reload(); return refresh();
    }
    const row = b.closest(".aep");
    if (b.hasAttribute("data-epadd")) {
      const file = $("#nep_file").files[0]; if (!file) return toast("Choose the video file first.");
      const n = (A.eps.at(-1)?.n || 0) + 1, name = $("#nep_name").value.trim() || (A.editing.kind === "movie" ? A.editing.title : `Episode ${n}`);
      b.disabled = true; A.busy = true;
      try {
        const set = progressBar("nepbar");
        const uid = await api.uploadVideo(file, set);
        await api.saveEpisode(A.editing.id, { n, name, videoUid: uid, duration: 0 });
        toast("Uploaded. Cloudflare is preparing it."); A.eps = await api.episodes(A.editing.id); render();
      } catch (er) { toast(er.message, 6000); b.disabled = false; } finally { A.busy = false; }
      return;
    }
    if (row && b.hasAttribute("data-epup")) {
      const file = $(".epfile", row).files[0]; if (!file) return toast("Choose the video file first.");
      b.disabled = true; A.busy = true;
      try {
        const uid = await api.uploadVideo(file, progressBar("epbar_" + row.dataset.epid));
        // A replaced video gets a fresh preview clip and is locked down again on its first play.
        await api.saveEpisode(A.editing.id, { id: row.dataset.epid, videoUid: uid, duration: 0, previewUid: "", previewSec: 0, protectedAt: 0 });
        toast("Uploaded. Cloudflare is preparing it."); A.eps = await api.episodes(A.editing.id); render();
      } catch (er) { toast(er.message, 6000); b.disabled = false; } finally { A.busy = false; }
      return;
    }
    if (row && b.hasAttribute("data-epsave")) {
      const fv = $(".epfree", row).value;
      await api.saveEpisode(A.editing.id, { id: row.dataset.epid, name: $(".epname", row).value.trim(), free: fv === "free" ? true : fv === "prem" ? false : null });
      return toast("Episode saved");
    }
    // ---- sher timings ----
    if (row && b.hasAttribute("data-epshers")) { A.shOpen = A.shOpen === row.dataset.epid ? null : row.dataset.epid; A.shDraft = null; return render(); }
    if (row && b.hasAttribute("data-shcheck")) {
      const f = $(".shfile", row).files[0];
      try {
        const text = f ? await f.text() : $(".shtext", row).value;
        A.shDraft = { id: row.dataset.epid, list: parseTimings(text, f?.name || "") };
        const ep = A.eps.find((x) => x.id === row.dataset.epid);
        const last = A.shDraft.list.at(-1)?.t || 0;
        if (ep?.duration && last > ep.duration) toast(`The last sher is at ${sfmt(last)} but the video is ${sfmt(ep.duration)} long. Is this the right file?`, 6000);
        return render();
      } catch (er) { return toast(er.message, 6000); }
    }
    if (row && b.hasAttribute("data-shsave")) {
      if (A.shDraft?.id !== row.dataset.epid) return;
      b.disabled = true;
      try { await api.saveEpisode(A.editing.id, { id: row.dataset.epid, shers: A.shDraft.list, shersAt: Date.now() }); A.shDraft = null; A.eps = await api.episodes(A.editing.id); toast("Sher timings saved"); return render(); }
      catch (er) { b.disabled = false; return toast(er.message, 6000); }
    }
    if (row && b.hasAttribute("data-shdel")) {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Tap again to remove"; return; }
      await api.saveEpisode(A.editing.id, { id: row.dataset.epid, shers: [], shersAt: Date.now() }); A.eps = await api.episodes(A.editing.id); toast("Timings removed"); return render();
    }
    if (b.hasAttribute("data-planread")) return planRead();
    if (b.hasAttribute("data-planx")) { A.plan = null; return render(); }
    if (b.hasAttribute("data-plansave")) return planSave(b);
    if (b.hasAttribute("data-checkall")) return checkAll(b);
    if (b.hasAttribute("data-shbulkx")) { A.shBulk = null; return render(); }
    if (b.hasAttribute("data-shbulk")) {
      const files = [...($("#shbulk")?.files || [])]; if (!files.length) return toast("Choose the caption files first.");
      const by = $("#shmatch")?.value || "n", used = new Set(), out = [];
      for (const f of files) {
        const nums = (f.name.replace(/\.[^.]+$/, "").match(/\d+/g) || []).map(Number);
        const ep = A.eps.find((e) => nums.some((k) => by === "ghazal" ? String(e.ghazal || "") === String(k) : e.n === k));
        const r = { file: f.name, ep: ep || null, list: [], err: "" };
        if (!ep) r.err = `no episode with ${by === "ghazal" ? "ghazal" : "episode"} number ${nums.join(" or ") || "(no number in the name)"}`;
        else if (used.has(ep.id)) r.err = "another file already matched this episode";
        else { used.add(ep.id); try { r.list = await f.text().then((x) => parseTimings(x, f.name)); } catch (er) { r.err = er.message; } }
        out.push(r);
      }
      A.shBulk = out.sort((a, b2) => (a.ep?.n || 999) - (b2.ep?.n || 999)); return render();
    }
    if (b.hasAttribute("data-shbulksave")) {
      const ok = (A.shBulk || []).filter((r) => r.ep && !r.err); b.disabled = true; let n = 0;
      try { for (const r of ok) { await api.saveEpisode(A.editing.id, { id: r.ep.id, shers: r.list, shersAt: Date.now() }); n++; b.textContent = `Saving… ${n}/${ok.length}`; } }
      catch (er) { toast(er.message, 6000); }
      A.shBulk = null; A.eps = await api.episodes(A.editing.id); toast(`Sher timings saved for ${n} episodes`); return render();
    }
    if (row && b.hasAttribute("data-epcheck")) {
      const ep = A.eps.find((x) => x.id === row.dataset.epid); if (!ep?.videoUid) return toast("No video uploaded for this one.");
      try {
        const s = await api.videoStatus(ep.videoUid);
        if (s.ready) { await api.saveEpisode(A.editing.id, { id: ep.id, duration: s.duration || ep.duration || 0 }); ep.duration = s.duration || ep.duration || 1; $(".vstat", row).textContent = "Ready" + (s.duration ? " · " + dur(s.duration) : ""); toast("Ready to play"); }
        else $(".vstat", row).textContent = `Processing ${Math.round(s.pct || 0)}%`;
      } catch (er) { toast(er.message); }
      return;
    }
    if (row && b.hasAttribute("data-epdel")) {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Sure?"; return; }
      await api.deleteEpisode(A.editing.id, row.dataset.epid); A.eps = await api.episodes(A.editing.id); return render();
    }
    if (b.dataset.adtog) { const a = A.ads.find((x) => x.id === b.dataset.adtog); await api.saveAd({ id: a.id, active: !a.active }); A.ads = await api.allAds(); return render(); }
    if (b.dataset.addel) { await api.deleteAd(b.dataset.addel); A.ads = await api.allAds(); return render(); }
  });

  root.addEventListener("change", async (e) => {
    if (e.target.id === "partsin" && e.target.files.length) { const fs = [...e.target.files]; e.target.value = ""; return partsAdd(fs); }
    if (e.target.id === "f_banner" && e.target.files[0]) {
      try { toast("Uploading banner…"); A.editing.banner = await api.uploadImage(e.target.files[0], { wide: true }); toast("Banner ready. Save to keep it."); }
      catch (er) { toast(er.message, 4000); }
    }
    if (e.target.id === "f_poster" && e.target.files[0]) {
      try { toast("Uploading poster…"); A.editing.poster = await api.uploadImage(e.target.files[0]); const p = $("#pprev"); p.setAttribute("style", posterStyle(A.editing)); p.innerHTML = ""; toast("Poster ready. Save to keep it."); }
      catch (er) { toast(er.message, 4000); }
    }
    if (e.target.id === "f_trailer" && e.target.files[0]) {
      A.busy = true;
      try { const set = progressBar("trbar"); A.editing.trailerUid = await api.uploadVideo(e.target.files[0], set); toast("Trailer uploaded. Save to keep it."); }
      catch (er) { toast(er.message, 6000); } finally { A.busy = false; }
    }
    // Teaser: upload to Cloudflare, wait while it's processed and its MP4 is made, then keep the MP4 address.
    if (e.target.id === "f_teaser" && e.target.files[0]) {
      A.busy = true; const st = $("#tzstate"); const say = (m) => { if (st) st.textContent = m; };
      try {
        const set = progressBar("tzbar"); say("Uploading…");
        const uidV = await api.uploadVideo(e.target.files[0], set, "teaser");
        say("Cloudflare is processing it…");
        let r = null;
        for (let i = 0; i < 120; i++) { r = await api.teaserReady(uidV); if (r.ready) break; say(r.stage === "mp4" ? `Making the MP4… ${Math.round(r.pct || 0)}%` : `Processing… ${Math.round(r.pct || 0)}%`); await new Promise((ok) => setTimeout(ok, 5000)); }
        if (!r?.ready) throw new Error("Cloudflare is still working on it. Open this title again in a few minutes and upload once more if it doesn't show.");
        A.editing.teaser = r.url; A.editing.teaserUid = uidV;
        say("Teaser ready on Cloudflare ✓ · Save to keep it"); toast("Teaser ready. Save to keep it.");
      } catch (er) { say("Upload failed"); toast(er.message, 6000); } finally { A.busy = false; }
    }
    if (e.target.id === "f_kind") { const f = $("#f_format"); if (f) f.value = e.target.value === "short" ? "v" : "h"; }
  });

  root.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, btn = $("button[type=submit]", f);
    if (f.id === "tform") {
      const d = readForm();
      if (!d.title) return fail("terr", "Add a title.");
      if (d.published && !d.desc) return fail("terr", "Add a short story line before publishing.");
      btn.disabled = true;
      try { const id = await api.saveTitle(d); toast("Saved"); await reload(); await openTitle(id); }
      catch (er) { fail("terr", er.message); btn.disabled = false; }
    }
    if (f.id === "adform") {
      const file = $("#ad_img").files[0], title = $("#ad_title").value.trim();
      if (!title) return fail("aderr", "Name the ad.");
      btn.disabled = true;
      try {
        const imageUrl = file ? await api.uploadImage(file) : "";
        await api.saveAd({ title, imageUrl, link: $("#ad_link").value.trim(), cta: $("#ad_cta").value.trim(), seconds: Math.min(30, Math.max(5, Number($("#ad_sec").value) || 8)), active: true });
        A.ads = await api.allAds(); toast("Ad added"); render();
      } catch (er) { fail("aderr", er.message); btn.disabled = false; }
    }
    if (f.id === "teamform") {
      btn.disabled = true;
      try { const r = await api.addAdmin($("#t_email").value.trim()); toast(r.active ? `${r.email} is an admin now` : `${r.email} will become admin on first sign-in`, 5000); return render(); }
      catch (er) { fail("terr2", er.message); btn.disabled = false; }
      return;
    }
    if (f.id === "passform") {
      btn.disabled = true;
      try {
        const r = await api.passCreate($("#p_name").value.trim() || "Guest", Number($("#p_days").value) || 14);
        const link = `${location.origin}/?pass=${r.code}`;
        $("#pnew").innerHTML = `<div class="card" style="margin-top:10px"><p class="small">Send this link. Anyone who has it gets Premium till ${new Date(r.until).toLocaleDateString("en-IN")}. It is shown only now; make a new one if lost.</p><p style="word-break:break-all"><b>${esc(link)}</b></p><button class="btn sm gold" type="button" data-passcopy="${esc(link)}" data-nav>Copy link</button></div>`;
        f.querySelector("#p_name").value = ""; loadPasses();
      } catch (er) { fail("perr", er.message); } finally { btn.disabled = false; }
      return;
    }
    if (f.id === "giftform") {
      btn.disabled = true;
      try { const r = await api.grant($("#g_email").value.trim(), Number($("#g_days").value) || 30); toast(`${r.email} has Premium till ${new Date(r.until).toLocaleDateString("en-IN")}`, 4000); f.reset(); }
      catch (er) { fail("gerr2", er.message); } finally { btn.disabled = false; }
    }
  });

  await refresh();
}
