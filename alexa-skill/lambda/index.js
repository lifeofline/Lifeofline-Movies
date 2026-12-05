// Lifeofline Shayar: an Alexa skill that plays Ghalib's (and later other poets') shers in his recorded voice.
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
const esc = (u) => String(u).replace(/&/g, "&amp;");
const audio = (c, path) => `<audio src="${esc(S.url(c, path))}"/>`;
const ASK = (h) => say(h, "अगला शेर सुनेंगे, या इसका मतलब?", "Another sher, or its meaning?");

async function state(h) {
  const am = h.attributesManager;
  let st = am.getSessionAttributes();
  if (!st.loaded) { try { st = { ...(await am.getPersistentAttributes()), ...st, loaded: true }; } catch (e) { st.loaded = true; } am.setSessionAttributes(st); }
  return st;
}
async function save(h, st) { const am = h.attributesManager; am.setSessionAttributes(st); try { const { loaded, ...keep } = st; am.setPersistentAttributes(keep); await am.savePersistentAttributes(); } catch (e) {} }
const slot = (h, name) => { try { const s = Alexa.getSlot(h.requestEnvelope, name); const r = s?.resolutions?.resolutionsPerAuthority?.[0]; return r?.status?.code === "ER_SUCCESS_MATCH" ? r.values[0].value.id : s?.value || null; } catch (e) { return null; } };

async function playSher(h, opts = {}, intro = "") {
  const c = await S.catalog(fetchJson), st = await state(h);
  if (opts.poet) st.poet = opts.poet; if (opts.theme !== undefined) st.theme = opts.theme;
  const s = S.pick(c, st, { poet: st.poet, theme: st.theme }); S.remember(st, s); await save(h, st);
  return h.responseBuilder.speak(`${intro}${audio(c, s.r)} ${ASK(h)}`).reprompt(ASK(h)).getResponse();
}

const Launch = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "LaunchRequest",
  async handle(h) { const st = await state(h); const back = (st.count || 0) > 0;
    return playSher(h, {}, say(h, back ? "आदाब, फिर से ख़ुश-आमदीद। सुनिए। " : "आदाब। ग़ालिब ज़िंदा है, लाइफ़ऑफ़लाइन की पेशकश। ग़ालिब ख़ुद अपना शेर सुनाएँगे। सुनिए। ", back ? "Welcome back. Listen. " : "Aadaab. Ghalib Zinda Hai, from Lifeofline. Ghalib recites his own verse. Listen. ")); } };
const Next = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && ["NextSherIntent", "AMAZON.NextIntent", "AMAZON.YesIntent"].includes(Alexa.getIntentName(h.requestEnvelope)), handle: (h) => playSher(h) };
const Repeat = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && ["AMAZON.RepeatIntent", "RepeatSherIntent"].includes(Alexa.getIntentName(h.requestEnvelope)),
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last); if (!s) return playSher(h);
    return h.responseBuilder.speak(`${audio(c, s.r)} ${ASK(h)}`).reprompt(ASK(h)).getResponse(); } };
const Meaning = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "MeaningIntent",
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last);
    if (!s) return playSher(h, {}, say(h, "पहले एक शेर सुनिए। ", "First, a sher. "));
    if (!s.m) return h.responseBuilder.speak(say(h, "इस शेर का मतलब अभी तैयार नहीं है। अगला सुनेंगे?", "The meaning of this one isn't ready yet. Another?")).reprompt(ASK(h)).getResponse();
    return h.responseBuilder.speak(`${audio(c, s.m)} ${say(h, "अगला शेर सुनेंगे?", "Another sher?")}`).reprompt(ASK(h)).getResponse(); } };
const Who = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "WhoIntent",
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last);
    if (!s) return playSher(h);
    const t = say(h, `ये ${s.poetHi || "ग़ालिब"} की ग़ज़ल "${s.ghazalHi || s.ghazal}" का शेर था। पूरी ग़ज़ल सुननी है, या अगला शेर?`, `That was from ${s.poetEn || "Ghalib"}'s ghazal ${s.ghazal}. The whole ghazal, or another sher?`);
    return h.responseBuilder.speak(t).reprompt(ASK(h)).getResponse(); } };
const Poet = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "PoetIntent",
  handle: (h) => { const p = S.poetKey(slot(h, "poet")) || slot(h, "poet"); return playSher(h, { poet: p, theme: null }); } };
const Theme = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "ThemeIntent",
  handle: (h) => playSher(h, { theme: slot(h, "theme") }) };
const Today = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "SherOfDayIntent",
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = S.sherOfDay(c); st.last = s.id; await save(h, st);
    return h.responseBuilder.speak(`${say(h, "आज का शेर। ", "Today's sher. ")}${audio(c, s.r)} ${ASK(h)}`).reprompt(ASK(h)).getResponse(); } };

// Long play: the whole ghazal, or Shayar Radio, through Alexa's audio player (pause, resume, next work).
function queueToken(list) { return JSON.stringify(list.map((x) => `${x.s.id}|${x.part}`)); }
function playList(h, c, list, firstSpeech) {
  const [x, ...rest] = list; const tok = JSON.stringify({ i: 0, q: list.map((y) => `${y.s.id}|${y.part}`) });
  const rb = h.responseBuilder; if (firstSpeech) rb.speak(firstSpeech);
  return rb.addAudioPlayerPlayDirective("REPLACE_ALL", S.url(c, x.s[x.part]), tok, 0, null, { title: x.s.ghazal, subtitle: x.s.poetEn || "Ghalib" }).withShouldEndSession(true).getResponse();
}
const FullGhazal = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "FullGhazalIntent",
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), s = c.byId.get(st.last) || S.sherOfDay(c);
    const list = S.ghazalOf(c, s).flatMap((y) => [{ s: y, part: "r" }]).filter((y) => y.s.r);
    return playList(h, c, list, say(h, "पूरी ग़ज़ल सुनिए।", "The whole ghazal.")); } };
const Radio = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "RadioIntent",
  async handle(h) { const c = await S.catalog(fetchJson), st = await state(h), list = S.radioQueue(c, st, { poet: st.poet, theme: slot(h, "theme") || st.theme }); await save(h, st);
    return playList(h, c, list, say(h, "शायर रेडियो।", "Shayar Radio.")); } };
const NearlyFinished = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "AudioPlayer.PlaybackNearlyFinished",
  async handle(h) { const c = await S.catalog(fetchJson), r = h.requestEnvelope.request; let t; try { t = JSON.parse(r.token); } catch (e) { return h.responseBuilder.getResponse(); }
    let i = t.i + 1;
    if (i >= t.q.length) { const st = {}; t.q = S.radioQueue(c, st, {}).map((y) => `${y.s.id}|${y.part}`); i = 0; } // radio keeps going
    const [id, part] = t.q[i].split("|"), s = c.byId.get(id); if (!s) return h.responseBuilder.getResponse();
    const tok = JSON.stringify({ i, q: t.q });
    return h.responseBuilder.addAudioPlayerPlayDirective("ENQUEUE", S.url(c, s[part]), tok, 0, r.token, { title: s.ghazal, subtitle: s.poetEn || "Ghalib" }).getResponse(); } };
const AudioEvents = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope).startsWith("AudioPlayer."), handle: (h) => h.responseBuilder.getResponse() };
const Pause = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && ["AMAZON.PauseIntent", "AMAZON.StopIntent", "AMAZON.CancelIntent"].includes(Alexa.getIntentName(h.requestEnvelope)),
  handle: (h) => h.responseBuilder.addAudioPlayerStopDirective().speak(say(h, "शुक्रिया। फिर मिलेंगे, शेर के साथ।", "Shukriya. Until the next sher.")).withShouldEndSession(true).getResponse() };
const Resume = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "AMAZON.ResumeIntent",
  async handle(h) { const ap = h.requestEnvelope.context.AudioPlayer || {}; const c = await S.catalog(fetchJson); let t; try { t = JSON.parse(ap.token); } catch (e) { return playSher(h); }
    const [id, part] = t.q[t.i].split("|"), s = c.byId.get(id);
    return h.responseBuilder.addAudioPlayerPlayDirective("REPLACE_ALL", S.url(c, s[part]), ap.token, ap.offsetInMilliseconds || 0, null).withShouldEndSession(true).getResponse(); } };
const Help = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "AMAZON.HelpIntent",
  handle: (h) => h.responseBuilder.speak(say(h, "आप कह सकते हैं: अगला, दोबारा, मतलब बताओ, किसका है, पूरी ग़ज़ल, आज का शेर, या शायर रेडियो। क्या सुनेंगे?", "You can say: next, repeat, what does it mean, who wrote it, the whole ghazal, today's sher, or Shayar radio. What would you like?")).reprompt(ASK(h)).getResponse() };
const Fallback = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "IntentRequest" && Alexa.getIntentName(h.requestEnvelope) === "AMAZON.FallbackIntent",
  handle: (h) => h.responseBuilder.speak(say(h, "माफ़ कीजिए, समझ नहीं पाया। अगला शेर, या मतलब?", "Sorry, I didn't catch that. Another sher, or its meaning?")).reprompt(ASK(h)).getResponse() };
const Ended = { canHandle: (h) => Alexa.getRequestType(h.requestEnvelope) === "SessionEndedRequest", handle: (h) => h.responseBuilder.getResponse() };
const Errors = { canHandle: () => true, handle: (h, e) => { console.log("error", e && e.stack); return h.responseBuilder.speak(say(h, "माफ़ कीजिए, अभी कुछ गड़बड़ हुई। थोड़ी देर में फिर कोशिश कीजिए।", "Sorry, something went wrong. Please try again in a little while.")).getResponse(); } };

let b = Alexa.SkillBuilders.custom().addRequestHandlers(Launch, Next, Repeat, Meaning, Who, Poet, Theme, Today, FullGhazal, Radio, NearlyFinished, AudioEvents, Pause, Resume, Help, Fallback, Ended).addErrorHandlers(Errors);
if (Persistence) b = b.withPersistenceAdapter(Persistence);
exports.handler = b.lambda();
