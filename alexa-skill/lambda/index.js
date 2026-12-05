// Ghalib Zinda Hai (Lifeofline): an Alexa skill where Ghalib recites his own shers and talks with the listener
// the way a mushaira does: "wah wah", "mukarrar", "irshaad", "agla", "pichla", "poori ghazal".
const Alexa = require("ask-sdk-core");
const https = require("https");
const S = require("./shayar");
let Persistence = null;
try { const { DynamoDbPersistenceAdapter } = require("ask-sdk-dynamodb-persistence-adapter"); const AWS = require("aws-sdk");
  if (process.env.DYNAMODB_PERSISTENCE_TABLE_NAME) Persistence = new DynamoDbPersistenceAdapter({ tableName: process.env.DYNAMODB_PERSISTENCE_TABLE_NAME, createTable: false, dynamoDBClient: new AWS.DynamoDB({ apiVersion: "latest", region: process.env.DYNAMODB_PERSISTENCE_REGION }) });
} catch (e) { Persistence = null; }

const fetchJson = (u) => new Promise((ok, no) => https.get(u, (r) => { let d = ""; r.on("data", (c) => (d += c)); r.on("end", () => { try { ok(JSON.parse(d)); } catch (e) { no(e); } }); }).on("error", no));
const hi = (h) => (Alexa.getLocale(h.requestEnvelope) || "").startsWith("hi");
const say = (h, hiText, enText) => (hi(h) ? hiText : enText);
const any = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const audio = (c, path) => `<audio src="${esc(S.url(c, path))}"/>`;
const pause = (ms = 400) => `<break time="${ms}ms"/>`;
const isType = (h, t) => Alexa.getRequestType(h.requestEnvelope) === t;
const isIntent = (h, ...names) => isType(h, "IntentRequest") && names.includes(Alexa.getIntentName(h.requestEnvelope));

async function state(h) {
  const am = h.attributesManager; let st = am.getSessionAttributes();
  if (!st.loaded) { try { st = { ...(await am.getPersistentAttributes()), ...st, loaded: true }; } catch (e) { st.loaded = true; } am.setSessionAttributes(st); }
  return st;
}
async function save(h, st) { const am = h.attributesManager; am.setSessionAttributes(st); try { const { loaded, offer, listAt, ...keep } = st; am.setPersistentAttributes(keep); await am.savePersistentAttributes(); } catch (e) {} }
const slotRaw = (h, name) => { try { return Alexa.getSlotValue(h.requestEnvelope, name) || null; } catch (e) { return null; } };
const slotId = (h, name) => { try { const s = Alexa.getSlot(h.requestEnvelope, name); const r = s?.resolutions?.resolutionsPerAuthority?.[0]; return r?.status?.code === "ER_SUCCESS_MATCH" ? r.values[0].value.id : null; } catch (e) { return null; } };

// What Ghalib offers after each sher; the listener answers "haan / irshaad / zaroor" or "nahi".
const OFFER = {
  meaning: ["इसका मतलब सुनाऊँ?", "Shall I tell you what it means?"],
  ghazal: ["पूरी ग़ज़ल सुनाऊँ?", "Shall I recite the whole ghazal?"],
  next: ["अगला शेर सुनाऊँ?", "Shall I recite another?"],
  repeat: ["मुकर्रर?", "Mukarrar? Shall I say it again?"],
  more: ["और नाम सुनेंगे?", "Shall I read more names?"],
  list: ["ग़ज़लों की लिस्ट सुनाऊँ?", "Shall I list the ghazals I have?"],
};
const ask = (h, st, kind) => { st.offer = kind; return say(h, OFFER[kind][0], OFFER[kind][1]); };
const HINT = (h) => say(h, "आप कह सकते हैं: हाँ, नहीं, अगला, पिछला, मतलब, पूरी ग़ज़ल, या ग़ज़लों की लिस्ट।", "You can say yes, no, next, back, meaning, the whole ghazal, or list the ghazals.");

// On an Echo Show: what is playing (ghazal, sher n of N, episode), the sher itself, what Ghalib is asking,
// and buttons to tap: back, mukarrar, meaning, whole ghazal, next.
function screen(h, c, s, text, ask, g) {
  const ifs = h.requestEnvelope.context?.System?.device?.supportedInterfaces || {};
  if (!ifs["Alexa.Presentation.APL"]) return;
  const H = hi(h); g = g || (s && c.gById.get(s.ghazalId));
  const now = g ? `${H ? "अभी" : "Now"}: ${g.nameHi}${s ? ` · ${H ? "शेर" : "sher"} ${s.n}/${g.shers}` : ""}${g.ep ? ` · ${H ? "एपिसोड" : "Episode"} ${g.ep}` : ""}` : (H ? "ग़ालिब ज़िंदा है" : "Ghalib Zinda Hai");
  const btn = (label, arg) => ({ type: "TouchWrapper", onPress: { type: "SendEvent", arguments: [arg] }, item: { type: "Frame", backgroundColor: "#2a2018", borderRadius: "1.5vh", borderColor: "#d8b46a", borderWidth: 1, marginRight: "1.6vw",
    item: { type: "Text", text: label, color: "#fdf6e8", fontSize: "3.6vh", paddingLeft: "2vw", paddingRight: "2vw", paddingTop: "1.4vh", paddingBottom: "1.4vh" } } });
  const B = H ? [["◀ पिछला", "prev"], ["मुकर्रर", "repeat"], ["मतलब", "meaning"], ["पूरी ग़ज़ल", "ghazal"], ["अगला ▶", "next"]]
    : [["◀ Back", "prev"], ["Mukarrar", "repeat"], ["Meaning", "meaning"], ["Whole ghazal", "ghazal"], ["Next ▶", "next"]];
  h.responseBuilder.addDirective({ type: "Alexa.Presentation.APL.RenderDocument", token: "sher", document: {
    type: "APL", version: "2023.2", mainTemplate: { parameters: ["d"], items: [{ type: "Container", width: "100vw", height: "100vh", items: [
      { type: "Frame", position: "absolute", width: "100vw", height: "100vh", backgroundColor: "#140f0b" },
      { type: "Image", position: "absolute", source: "https://movies.lifeofline.com/shayar/icon-512.png", width: "24vh", height: "24vh", top: "4vh", right: "3vw", opacity: 0.85 },
      { type: "Container", paddingLeft: "5vw", paddingRight: "30vh", paddingTop: "5vh", items: [
        { type: "Text", text: "${d.now}", color: "#d8b46a", fontSize: "3.6vh", maxLines: 1 },
        { type: "Text", text: "${d.text}", color: "#fdf6e8", fontSize: "6.4vh", lineHeight: 1.3, paddingTop: "3vh", maxLines: 6 },
        { type: "Text", text: "${d.ask}", color: "#a89a86", fontSize: "3.4vh", paddingTop: "2.5vh", maxLines: 1 },
      ] },
      { type: "Container", position: "absolute", bottom: "4vh", left: "5vw", direction: "row", items: B.map(([l, a]) => btn(l, a)) },
    ] }] } },
    datasources: { d: { now, text: String(text || "").replace(/\n/g, "<br>"), ask: ask || "" } } });
}
const ghazalTitle = (c, s) => { const g = c.gById.get(s.ghazalId); return g ? g.nameHi : s.ghazal; };

// Recite a sher, then offer the next thing: its meaning, the whole ghazal, or another sher.
function recite(h, c, st, s, intro = "", kind) {
  st.turn = (st.turn || 0) + 1;
  const offer = kind || (st.turn % 3 === 0 ? "ghazal" : s.m ? "meaning" : "next");
  const q = ask(h, st, offer);
  screen(h, c, s, s.text, `${q}  ·  ${say(h, "वाह वाह कहिए, या कोई मूड बताइए", "Say wah wah, or tell me your mood")}`);
  return h.responseBuilder.speak(`${intro}${audio(c, s.r)}${pause(500)} ${q}`).reprompt(`${q} ${HINT(h)}`).getResponse();
}
async function doNext(h, intro = "", opts) {
  const c = await S.catalog(fetchJson), st = await state(h);
  if (opts) { if (opts.poet !== undefined) st.poet = opts.poet; if (opts.theme !== undefined) st.theme = opts.theme; }
  const s = S.next(c, st, { poet: st.poet, theme: st.theme }); const out = recite(h, c, st, s, intro); await save(h, st); return out;
}
async function doMeaning(h) {
  const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last);
  if (!s) return doNext(h, say(h, "पहले एक शेर सुनिए। ", "First, a sher. "));
  if (!s.m) { const q = ask(h, st, "next"); await save(h, st); return h.responseBuilder.speak(say(h, `इस शेर का मतलब अभी तैयार नहीं है। ${q}`, `The meaning of this one isn't ready yet. ${q}`)).reprompt(q).getResponse(); }
  const q = ask(h, st, (st.turn || 0) % 2 ? "ghazal" : "next"); await save(h, st);
  screen(h, c, s, s.text, `${say(h, "मतलब", "Meaning")}  ·  ${q}`);
  return h.responseBuilder.speak(`${audio(c, s.m)}${pause(400)} ${q}`).reprompt(`${q} ${HINT(h)}`).getResponse();
}
async function doRepeat(h) {
  const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last);
  if (!s) return doNext(h);
  const out = recite(h, c, st, s, say(h, "मुकर्रर अर्ज़ है। ", "Once more. "), s.m ? "meaning" : "next"); await save(h, st); return out;
}
async function doPrev(h) {
  const c = await S.catalog(fetchJson), st = await state(h), s = S.prev(c, st);
  if (!s) { const q = ask(h, st, "next"); await save(h, st); return h.responseBuilder.speak(say(h, `ये तो पहला शेर था। ${q}`, `That was the first one. ${q}`)).reprompt(q).getResponse(); }
  const out = recite(h, c, st, s, say(h, "पिछला शेर। ", "The one before. ")); await save(h, st); return out;
}
// The whole ghazal, inside the conversation (one clip of every sher back to back), then talk resumes.
async function doGhazal(h, g, intro) {
  const c = await S.catalog(fetchJson), st = await state(h);
  if (!g) { const s = c.byId.get(st.last); g = s ? c.gById.get(s.ghazalId) : c.ghazals[0]; }
  if (!g) return doNext(h);
  const first = c.shers.find((x) => x.ghazalId === g.id && x.n === 1); if (first) { st.last = first.id; }
  if (!g.full || g.fullDur > 235) { // too long for one reply: hand over to the audio player
    const list = S.ghazalOf(c, first).map((y) => ({ s: y, part: "r" }));
    await save(h, st); return playList(h, c, list, say(h, `पूरी ग़ज़ल: ${g.nameHi}`, `The whole ghazal: ${g.name}`));
  }
  const q = ask(h, st, "next"); await save(h, st);
  screen(h, c, null, S.ghazalOf(c, first || { ghazalId: g.id }).map((x) => x.text.split("\n")[0]).slice(0, 5).join("\n") + "\n…", `${say(h, `पूरी ग़ज़ल · ${g.shers} शेर`, `The whole ghazal · ${g.shers} shers`)}  ·  ${q}`, g);
  return h.responseBuilder.speak(`${intro || say(h, "अर्ज़ किया है। ", "Arz kiya hai. ")}${audio(c, g.full)}${pause(500)} ${say(h, "वाह! ", "")}${q}`).reprompt(`${q} ${HINT(h)}`).getResponse();
}
// Read out the ghazals five at a time; the listener can pick by number or by name.
async function doList(h, more) {
  const c = await S.catalog(fetchJson), st = await state(h), all = c.ghazals;
  const from = more ? st.listAt || 0 : 0, page = all.slice(from, from + 5);
  if (!page.length) { const q = ask(h, st, "next"); await save(h, st); return h.responseBuilder.speak(say(h, `बस इतनी ही हैं। ${q}`, `That's all of them. ${q}`)).reprompt(q).getResponse(); }
  st.listAt = from + page.length;
  const items = page.map((g, i) => `${from + i + 1}. ${hi(h) ? g.nameHi : g.name}`).join(`${pause(350)} `);
  const head = from ? "" : say(h, `मेरे पास अभी ${all.length} ग़ज़लें हैं। `, `I have ${all.length} ghazals for you right now. `);
  const tail = say(h, "कोई नंबर या ग़ज़ल का नाम बोलिए।", "Say a number, or the name of a ghazal.");
  const q = st.listAt < all.length ? ask(h, st, "more") : (st.offer = "pickghazal", "");
  screen(h, c, null, page.map((g, i) => `${from + i + 1}. ${g.nameHi}`).join("\n"), tail);
  await save(h, st);
  return h.responseBuilder.speak(`${head}${items}.${pause(400)} ${tail} ${q}`).reprompt(`${tail} ${q}`).getResponse();
}

const PRAISE_HI = ["शुक्रिया, शुक्रिया! आपकी दाद ही शायर की दौलत है।", "आदाब! करम है आपका।", "नवाज़िश! दाद देने वाले अब कम मिलते हैं।", "शुक्रिया हुज़ूर।"];
const PRAISE_EN = ["Shukriya, shukriya! Your praise is a poet's only wealth.", "Aadaab! You are too kind.", "Nawazish! Few still know how to praise a verse.", "Shukriya, huzoor."];

const Launch = { canHandle: (h) => isType(h, "LaunchRequest"),
  async handle(h) { const st = await state(h); const back = (st.count || 0) > 0; st.ptr = undefined; st.trail = []; st.theme = null; st.poet = null;
    return doNext(h, back ? say(h, `आदाब, फिर से ख़ुश-आमदीद। ${pause()}`, `Aadaab, welcome back. ${pause()}`)
      : say(h, `आदाब। ग़ालिब ज़िंदा है, लाइफ़ऑफ़लाइन की पेशकश। ग़ालिब ख़ुद अपना शेर सुनाएँगे। पसंद आए तो वाह वाह कहिए। अर्ज़ किया है। ${pause(600)}`,
        `Aadaab. Ghalib Zinda Hai, from Lifeofline. Ghalib recites his own verse. If you like it, say wah wah. Arz kiya hai. ${pause(600)}`)); } };
const Next = { canHandle: (h) => isIntent(h, "NextSherIntent", "AMAZON.NextIntent"), handle: (h) => doNext(h) };
const Prev = { canHandle: (h) => isIntent(h, "PreviousSherIntent", "AMAZON.PreviousIntent"), handle: (h) => doPrev(h) };
const Repeat = { canHandle: (h) => isIntent(h, "RepeatSherIntent", "AMAZON.RepeatIntent"), handle: (h) => doRepeat(h) };
const Meaning = { canHandle: (h) => isIntent(h, "MeaningIntent"), handle: (h) => doMeaning(h) };
const Praise = { canHandle: (h) => isIntent(h, "PraiseIntent"),
  async handle(h) { const st = await state(h); const q = ask(h, st, "repeat"); await save(h, st);
    return h.responseBuilder.speak(`${say(h, any(PRAISE_HI), any(PRAISE_EN))} ${q}`).reprompt(`${q} ${HINT(h)}`).getResponse(); } };
const Yes = { canHandle: (h) => isIntent(h, "AMAZON.YesIntent", "IrshadIntent"),
  async handle(h) { const st = await state(h);
    switch (st.offer) { case "meaning": return doMeaning(h); case "ghazal": return doGhazal(h); case "repeat": return doRepeat(h);
      case "more": return doList(h, true); case "list": return doList(h, false); default: return doNext(h); } } };
const No = { canHandle: (h) => isIntent(h, "AMAZON.NoIntent"),
  async handle(h) { const st = await state(h);
    if (st.offer === "next" || st.offer === "more" || st.offer === "list") { st.offer = "next"; await save(h, st);
      return h.responseBuilder.speak(say(h, "ठीक है। जब जी चाहे 'अगला' कहिए, या 'ग़ज़लों की लिस्ट'।", "Alright. Say 'next' whenever you like, or 'list the ghazals'.")).reprompt(HINT(h)).getResponse(); }
    return doNext(h, say(h, "कोई बात नहीं, ये सुनिए। ", "No matter, listen to this one. ")); } };
const More = { canHandle: (h) => isIntent(h, "MoreIntent"),
  async handle(h) { const st = await state(h); return st.offer === "more" ? doList(h, true) : doNext(h); } };
const Who = { canHandle: (h) => isIntent(h, "WhoIntent"),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last);
    if (!s) return doNext(h); const g = c.gById.get(s.ghazalId); const q = ask(h, st, "ghazal"); await save(h, st);
    const t = say(h, `ये ${s.poetHi || "ग़ालिब"} की ग़ज़ल '${g ? g.nameHi : s.ghazal}' का शेर था${g ? `, जिसमें ${g.shers} शेर हैं` : ""}। ${q}`,
      `That was ${s.poetEn || "Ghalib"}, from the ghazal ${s.ghazal}${g ? `, which has ${g.shers} shers` : ""}. ${q}`);
    return h.responseBuilder.speak(t).reprompt(q).getResponse(); } };
const FullGhazal = { canHandle: (h) => isIntent(h, "FullGhazalIntent"), handle: (h) => doGhazal(h) };
const List = { canHandle: (h) => isIntent(h, "ListGhazalsIntent"), handle: (h) => doList(h, false) };
const PlayGhazal = { canHandle: (h) => isIntent(h, "PlayGhazalIntent"),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h);
    const id = slotId(h, "ghazal"), raw = slotRaw(h, "ghazal"); const g = (id && c.gById.get(id)) || S.findGhazal(c, raw);
    if (g) return doGhazal(h, g, say(h, `'${g.nameHi}'। अर्ज़ किया है। `, `${g.name}. Arz kiya hai. `));
    const sh = S.findSher(c, raw);
    if (sh) { S.push(st, sh); const gg = c.gById.get(sh.ghazalId); const out = recite(h, c, st, sh, say(h, `'${gg ? gg.nameHi : sh.ghazal}' से, ये शेर। `, `From ${sh.ghazal}, this sher. `), "ghazal"); await save(h, st); return out; }
    return doSearch(h, raw); } };
const Pick = { canHandle: (h) => isIntent(h, "NumberIntent"),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), n = parseInt(slotRaw(h, "num"), 10);
    const g = c.ghazals[n - 1]; if (g) return doGhazal(h, g, say(h, `${n} नंबर, '${g.nameHi}'। `, `Number ${n}, ${g.name}. `));
    const q = ask(h, st, "list"); await save(h, st);
    return h.responseBuilder.speak(say(h, `${n || "ये"} नंबर की ग़ज़ल नहीं है। ${q}`, `There's no ghazal number ${n || ""}. ${q}`)).reprompt(q).getResponse(); } };
const Poet = { canHandle: (h) => isIntent(h, "PoetIntent"), handle: (h) => { const p = slotId(h, "poet") || S.poetKey(slotRaw(h, "poet")); return doNext(h, "", { poet: p, theme: null }); } };
const MOOD_LINE = {
  dard: ["उदास हैं? ग़ालिब भी थे। सुनिए। ", "Feeling low? So was Ghalib. Listen. "],
  bewafai: ["दिल टूटा है? ये ग़ालिब से बेहतर कौन समझेगा। ", "Heartbroken? Nobody knew it better than Ghalib. "],
  ishq: ["इश्क़ की बात है, तो सुनिए। ", "Ah, love. Listen. "],
  yaad: ["किसी की याद आ रही है? ये सुनिए। ", "Missing someone? Listen. "],
  tanhai: ["तन्हाई में ग़ालिब आपके साथ हैं। ", "Alone? Ghalib keeps you company. "],
  intezar: ["इंतज़ार... ग़ालिब ने भी बहुत किया। ", "Waiting? Ghalib knew all about it. "],
  umeed: ["हौसला रखिए, और ये सुनिए। ", "Keep your hopes up, and listen. "],
  mazah: ["मूड अच्छा है? ग़ालिब की शोख़ी सुनिए। ", "In a good mood? Here's Ghalib being witty. "],
  sharab: ["साक़ी, जाम भरो! ", "Saqi, fill the cup! "],
  sufi: ["रूहानी बात, ग़ालिब की ज़बानी। ", "Something for the soul. "],
  zindagi: ["ज़िंदगी पर ग़ालिब कहते हैं... ", "On life, Ghalib says... "],
  maut: ["ग़ालिब मौत से भी मज़ाक़ करते थे। सुनिए। ", "Ghalib even joked with death. Listen. "],
  dilli: ["दिल्ली, ग़ालिब की दिल्ली। ", "Delhi, Ghalib's Delhi. "],
};
async function doMood(h, theme) {
  const c = await S.catalog(fetchJson), st = await state(h); st.theme = theme;
  const s = S.pick(c, st, { theme }); S.push(st, s);
  const line = MOOD_LINE[theme] || ["", ""]; const out = recite(h, c, st, s, say(h, line[0], line[1])); await save(h, st); return out;
}
async function doSearch(h, text) {
  const c = await S.catalog(fetchJson), st = await state(h);
  if (!text) { const q = ask(h, st, "list"); await save(h, st); return h.responseBuilder.speak(say(h, `क्या ढूँढूँ? किसी ग़ज़ल का नाम, कोई लफ़्ज़, या अपना मूड बताइए। ${q}`, `What shall I look for? Say a ghazal's name, a word, or your mood. ${q}`)).reprompt(q).getResponse(); }
  const r = S.search(c, st, text);
  if (r && r.ghazal) return doGhazal(h, r.ghazal, say(h, `'${r.ghazal.nameHi}'। अर्ज़ किया है। `, `${r.ghazal.name}. Arz kiya hai. `));
  if (r && r.theme) { st.theme = r.theme; S.push(st, r.sher); const line = MOOD_LINE[r.theme] || ["", ""]; const out = recite(h, c, st, r.sher, say(h, line[0], line[1])); await save(h, st); return out; }
  if (r && r.sher) { S.push(st, r.sher); const g = c.gById.get(r.sher.ghazalId); const out = recite(h, c, st, r.sher, say(h, `'${g ? g.nameHi : r.sher.ghazal}' से। `, `From ${r.sher.ghazal}. `), "ghazal"); await save(h, st); return out; }
  return doNext(h, say(h, `'${text}' पर कुछ नहीं मिला, पर ये सुनिए। `, `I found nothing on '${text}', but listen to this. `));
}
const Mood = { canHandle: (h) => isIntent(h, "MoodIntent"),
  handle: (h) => { const id = slotId(h, "mood"); const raw = slotRaw(h, "mood"); const th = id || S.themeOf(raw); return th ? doMood(h, th) : doSearch(h, raw); } };
const Search = { canHandle: (h) => isIntent(h, "SearchIntent"), handle: (h) => doSearch(h, slotRaw(h, "q")) };
// Taps on the Echo Show buttons.
const Tap = { canHandle: (h) => isType(h, "Alexa.Presentation.APL.UserEvent"),
  handle: (h) => { const a = (h.requestEnvelope.request.arguments || [])[0];
    return a === "prev" ? doPrev(h) : a === "repeat" ? doRepeat(h) : a === "meaning" ? doMeaning(h) : a === "ghazal" ? doGhazal(h) : doNext(h); } };
const Today = { canHandle: (h) => isIntent(h, "SherOfDayIntent"),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = S.sherOfDay(c); S.push(st, s);
    const out = recite(h, c, st, s, say(h, `आज का शेर। ${pause()}`, `Today's sher. ${pause()}`)); await save(h, st); return out; } };

// Shayar Radio: sher and meaning, one after another, through the audio player (pause, resume work).
function playList(h, c, list, firstSpeech) {
  const x = list[0]; const tok = JSON.stringify({ i: 0, q: list.map((y) => `${y.s.id}|${y.part}`) });
  const rb = h.responseBuilder; if (firstSpeech) rb.speak(firstSpeech);
  return rb.addAudioPlayerPlayDirective("REPLACE_ALL", S.url(c, x.s[x.part]), tok, 0, null, { title: x.s.ghazal, subtitle: x.s.poetEn || "Ghalib" }).withShouldEndSession(true).getResponse();
}
const Radio = { canHandle: (h) => isIntent(h, "RadioIntent"),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), list = S.radioQueue(c, st, { poet: st.poet, theme: slotId(h, "theme") || st.theme }); await save(h, st);
    return playList(h, c, list, say(h, "शायर रेडियो।", "Shayar Radio.")); } };
const NearlyFinished = { canHandle: (h) => isType(h, "AudioPlayer.PlaybackNearlyFinished"),
  async handle(h) { const c = await S.catalog(fetchJson), r = h.requestEnvelope.request; let t; try { t = JSON.parse(r.token); } catch (e) { return h.responseBuilder.getResponse(); }
    let i = t.i + 1;
    if (i >= t.q.length) { t.q = S.radioQueue(c, {}, {}).map((y) => `${y.s.id}|${y.part}`); i = 0; }
    const [id, part] = t.q[i].split("|"), s = c.byId.get(id); if (!s) return h.responseBuilder.getResponse();
    return h.responseBuilder.addAudioPlayerPlayDirective("ENQUEUE", S.url(c, s[part]), JSON.stringify({ i, q: t.q }), 0, r.token, { title: s.ghazal, subtitle: s.poetEn || "Ghalib" }).getResponse(); } };
const AudioEvents = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope).startsWith("AudioPlayer.") || Alexa.getRequestType(h.requestEnvelope).startsWith("PlaybackController."), handle: (h) => h.responseBuilder.getResponse() };
const Stop = { canHandle: (h) => isIntent(h, "AMAZON.PauseIntent", "AMAZON.StopIntent", "AMAZON.CancelIntent"),
  handle: (h) => h.responseBuilder.addAudioPlayerStopDirective().speak(say(h, "शुक्रिया। ख़ुदा हाफ़िज़, फिर मिलेंगे शेर के साथ।", "Shukriya. Khuda hafiz, until the next sher.")).withShouldEndSession(true).getResponse() };
const Resume = { canHandle: (h) => isIntent(h, "AMAZON.ResumeIntent"),
  async handle(h) { const ap = h.requestEnvelope.context.AudioPlayer || {}; const c = await S.catalog(fetchJson); let t; try { t = JSON.parse(ap.token); } catch (e) { return doNext(h); }
    const [id, part] = t.q[t.i].split("|"), s = c.byId.get(id); if (!s) return doNext(h);
    return h.responseBuilder.addAudioPlayerPlayDirective("REPLACE_ALL", S.url(c, s[part]), ap.token, ap.offsetInMilliseconds || 0, null).withShouldEndSession(true).getResponse(); } };
const Help = { canHandle: (h) => isIntent(h, "AMAZON.HelpIntent"),
  async handle(h) { const st = await state(h); const q = ask(h, st, "next"); await save(h, st);
    return h.responseBuilder.speak(say(h, `ये मुशायरा है, और शायर ख़ुद ग़ालिब। शेर पसंद आए तो 'वाह वाह' कहिए, दोबारा सुनना हो तो 'मुकर्रर'। 'अगला' या 'पिछला' कहिए, 'मतलब' पूछिए, 'पूरी ग़ज़ल' सुनिए, 'ग़ज़लों की लिस्ट' माँगिए, किसी ग़ज़ल का नाम लीजिए, या अपना मूड बताइए, जैसे 'मैं उदास हूँ' या 'कुछ रोमांटिक सुनाओ'। ${q}`,
      `This is a mushaira, and the poet is Ghalib himself. Say 'wah wah' when you like a sher, and 'mukarrar' to hear it again. Say 'next' or 'back', ask for the 'meaning', 'the whole ghazal', or 'list the ghazals', ask for one by name, or tell me your mood, like 'I am sad' or 'something romantic'. ${q}`)).reprompt(q).getResponse(); } };
const Fallback = { canHandle: (h) => isIntent(h, "AMAZON.FallbackIntent"),
  async handle(h) { const st = await state(h); const q = st.offer ? say(h, OFFER[st.offer][0], OFFER[st.offer][1]) : ask(h, st, "next");
    return h.responseBuilder.speak(say(h, `माफ़ कीजिए, समझ नहीं पाया। ${q}`, `Sorry, I didn't catch that. ${q}`)).reprompt(HINT(h)).getResponse(); } };
const Ended = { canHandle: (h) => isType(h, "SessionEndedRequest"), handle: (h) => h.responseBuilder.getResponse() };
const Errors = { canHandle: () => true, handle: (h, e) => { console.log("error", e && e.stack); return h.responseBuilder.speak(say(h, "माफ़ कीजिए, अभी कुछ गड़बड़ हुई। थोड़ी देर में फिर कोशिश कीजिए।", "Sorry, something went wrong. Please try again in a little while.")).getResponse(); } };

let b = Alexa.SkillBuilders.custom().addRequestHandlers(Launch, Next, Prev, Repeat, Meaning, Praise, Yes, No, More, Who, FullGhazal, List, PlayGhazal, Pick, Poet, Mood, Search, Tap, Today, Radio, NearlyFinished, AudioEvents, Stop, Resume, Help, Fallback, Ended).addErrorHandlers(Errors);
if (Persistence) b = b.withPersistenceAdapter(Persistence);
exports.handler = b.lambda();
