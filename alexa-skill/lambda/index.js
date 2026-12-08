// Ghalib Zinda Hai on Alexa, by Vijender Dalal. Ghalib recites his ghazals in his own voice, each sher followed by its meaning,
// ghazal after ghazal through the seven chapters of his life, without stopping to ask. The listener steers only when
// they want to: "Alexa, next / back / pause", or "Alexa, ask Ghalib Zinda Hai for chapter three / which chapters /
// the whole ghazal only / I am sad / play koi ummeed / what's playing / tell me about his times".
const Alexa = require("ask-sdk-core");
const https = require("https");
const S = require("./shayar");
let Persistence = null;
try { const { DynamoDbPersistenceAdapter } = require("ask-sdk-dynamodb-persistence-adapter"); const AWS = require("aws-sdk");
  if (process.env.DYNAMODB_PERSISTENCE_TABLE_NAME) Persistence = new DynamoDbPersistenceAdapter({ tableName: process.env.DYNAMODB_PERSISTENCE_TABLE_NAME, createTable: false, dynamoDBClient: new AWS.DynamoDB({ apiVersion: "latest", region: process.env.DYNAMODB_PERSISTENCE_REGION }) });
} catch (e) { Persistence = null; }

const fetchJson = (u) => new Promise((ok, no) => https.get(u, (r) => { let d = ""; r.on("data", (c) => (d += c)); r.on("end", () => { try { ok(JSON.parse(d)); } catch (e) { no(e); } }); }).on("error", no));
const cat = () => S.catalog(fetchJson);
const hi = (h) => (Alexa.getLocale(h.requestEnvelope) || "").startsWith("hi");
const say = (h, hiText, enText) => (hi(h) ? hiText : enText);
const any = (a) => a[Math.floor(Math.random() * a.length)];
const pause = (ms = 400) => `<break time="${ms}ms"/>`;
const type = (h) => Alexa.getRequestType(h.requestEnvelope);
const isIntent = (h, ...names) => type(h) === "IntentRequest" && names.includes(Alexa.getIntentName(h.requestEnvelope));
const slotRaw = (h, n) => { try { return Alexa.getSlotValue(h.requestEnvelope, n) || null; } catch (e) { return null; } };
const slotId = (h, n) => { try { const s = Alexa.getSlot(h.requestEnvelope, n); const r = s?.resolutions?.resolutionsPerAuthority?.[0]; return r?.status?.code === "ER_SUCCESS_MATCH" ? r.values[0].value.id : null; } catch (e) { return null; } };

// Out-of-session requests (e.g. "Alexa, next" after the session closed) have no session attributes: use the saved ones.
const inSession = (h) => !!h.requestEnvelope.session;
async function state(h) {
  const am = h.attributesManager; let st = inSession(h) ? (am.getSessionAttributes() || {}) : {};
  if (!st.loaded) { try { st = { ...(await am.getPersistentAttributes()), ...st, loaded: true }; } catch (e) { st.loaded = true; } if (inSession(h)) am.setSessionAttributes(st); }
  return st;
}
async function save(h, st) { const am = h.attributesManager; if (inSession(h)) am.setSessionAttributes(st); try { const { loaded, listing, listIds, listAt, ...keep } = st; am.setPersistentAttributes(keep); await am.savePersistentAttributes(); } catch (e) {} }

// ---- playing ----
const chName = (h, ch) => (ch ? (hi(h) ? ch.hi : ch.en) : "");
function meta(h, c, pos) {
  const g = c.gById.get(pos.g), ch = pos.p === "c" ? (c.chapters.find((x) => x.n === pos.c) || S.chapterOf(c, pos.g)) : S.chapterOf(c, pos.g);
  const where = `${say(h, "एपिसोड", "Episode")} ${g ? g.ep : ""} · ${say(h, "अध्याय", "Chapter")} ${ch ? ch.n : ""}: ${chName(h, ch)}${g && g.year ? ` · ${say(h, "सन", "c.")} ${g.year}` : ""}`;
  let title, sub;
  if (pos.p === "c" && pos.c === "finale") { title = say(h, "आख़िरी बात: 1869", "Finale: 1869"); sub = say(h, "ग़ालिब ज़िंदा है · विजेंदर दलाल की पेशकश", "Ghalib Zinda Hai by Vijender Dalal"); }
  else if (pos.p === "c") { title = say(h, `अध्याय ${ch.n}: ${ch.hi}`, `Chapter ${ch.n}: ${ch.en}`); sub = ch.yrs; }
  else if (pos.p === "i") { title = g ? g.nameHi : ""; sub = where; }
  else { const s = S.sherAt(c, pos); const lines = String(s.text || "").split("\n");
    // the sher alone on screen: first misra on the first line, second on the second
    title = lines[0] || ""; sub = pos.p === "m" ? `${say(h, "मतलब", "Meaning")} · ${lines[1] || ""}` : (lines[1] || ""); }
  // Ghalib's portrait with movies.lifeofline.com and the episode (or chapter) number
  const ART = "https://movies.lifeofline.com/shayar/art4/";
  const artName = pos.p === "c" ? (pos.c === "finale" ? "main.jpg" : `ch${pos.c}.jpg`) : g && g.ep ? `ep${g.ep}.jpg` : "main.jpg";
  // Ghalib's portrait in the small picture slot (instead of the default music icon); the painting stays behind
  const m = { title, subtitle: sub, art: { sources: [{ url: ART + artName }] } };
  // picture only in the background, so the text has the full width
  const bg = pos.p === "c" ? ch && ch.img : (g && g.pic) || (ch && ch.img);
  if (bg) m.backgroundImage = { sources: [{ url: bg }] };
  return m;
}
function play(h, c, pos, behavior = "REPLACE_ALL", offset = 0, prevToken = null) {
  let path = S.pathOf(c, pos);
  if (!path) { pos = S.firstOf(c, pos.g, pos); path = S.pathOf(c, pos); }
  if (pos.p === "r" || pos.p === "m") { const s = S.sherAt(c, pos); pos = { ...pos, g: s.ghazalId, n: s.n, p: pos.p === "m" && s.m ? "m" : "r" }; }
  return h.responseBuilder.addAudioPlayerPlayDirective(behavior, S.url(c, path), JSON.stringify(pos), offset, behavior === "ENQUEUE" ? prevToken : null, meta(h, c, pos));
}
const ctxPos = (h) => { try { return JSON.parse(h.requestEnvelope.context.AudioPlayer.token); } catch (e) { return null; } };
const ctxOff = (h) => h.requestEnvelope.context?.AudioPlayer?.offsetInMilliseconds || 0;
async function current(h) { const st = await state(h); if (playerMode(h)) return (st.resume && st.resume.pos) || null; return ctxPos(h) || (st.resume && st.resume.pos) || null; }
const startPos = (c) => S.openingOf(c, (c.chapters[0] && c.chapters[0].ghazals[0]) || c.ghazals[0].id, { m: "full", t: null });
// A chapter starts with Ghalib's own chapter opening (when we have it), then its first ghazal's episode opening.
const chapterStart = (c, ch) => (ch.open ? { g: ch.ghazals[0], n: 1, p: "c", c: ch.n, m: "full", t: null } : S.openingOf(c, ch.ghazals[0], { m: "full", t: null }));
// Say something, then carry on playing from where the listener was (or from a new position).
async function speakThenPlay(h, text, pos, fresh) {
  const c = await cat(); const st = await state(h);
  let off = 0; if (!pos) { pos = ctxPos(h) || (st.resume && st.resume.pos); off = ctxOff(h) || (st.resume && st.resume.off) || 0; }
  if (!pos) pos = startPos(c);
  if (fresh) off = 0;
  if (playerMode(h)) {
    // Echo Show: stay inside the skill's own player screen. Nothing new to play → just speak and carry on.
    if (!fresh && st.ptracks && st.ptracks.length && st.screen === "player") { if (text) h.responseBuilder.speak(text); return playerControl(h, "play", text).getResponse(); }
    return playerDoc(h, c, st, pos, text);
  }
  st.resume = { pos, off }; await save(h, st);
  if (text) h.responseBuilder.speak(text);
  const r = play(h, c, pos, "REPLACE_ALL", off); return (inSession(h) ? r.withShouldEndSession(true) : r).getResponse();
}
const chapterIntro = (h, ch) => say(h, `अध्याय ${ch.n}: ${ch.hi}, ${ch.yrs.replace("–", " से ")}। ${pause(300)} ${ch.textHi} ${pause(500)}`, `Chapter ${ch.n}: ${ch.en}, ${ch.yrs.replace("–", " to ")}. ${pause(300)} ${ch.textEn} ${pause(500)}`);

const Launch = { canHandle: (h) => type(h) === "LaunchRequest",
  async handle(h) { const c = await cat(), st = await state(h); const back = st.resume && st.resume.pos && c.gById.get(st.resume.pos.g);
    if (back) { const g = c.gById.get(st.resume.pos.g); const pos = { ...st.resume.pos, p: "r", t: null };
      return speakThenPlay(h, say(h, `इरशाद। ग़ालिब ज़िंदा है, विजेंदर दलाल की पेशकश। फिर से ख़ुश-आमदीद। वहीं से शुरू करते हैं: '${g.nameHi}'।`, `Irshaad. Ghalib Zinda Hai, by Vijender Dalal. Welcome back. Picking up where you left off: ${g.title}.`), pos, true); }
    const ch = c.chapters[0];
    const intro = say(h, `इरशाद। ग़ालिब ज़िंदा है, विजेंदर दलाल की पेशकश। मिर्ज़ा ग़ालिब, सत्रह सौ सत्तानवे से अठारह सौ उनहत्तर, अपनी ग़ज़लें ख़ुद सुनाएँगे, हर शेर के बाद उसका मतलब, उनकी ज़िंदगी के सात अध्यायों में, एक के बाद एक। ${pause(300)} बीच में कभी भी कहिए: अलेक्सा अगला, अलेक्सा पिछला, या अलेक्सा रुको। अध्याय, ग़ज़लों की लिस्ट, या अपने मूड का शेर चाहिए, तो कहिए: अलेक्सा, ग़ालिब ज़िंदा है से पूछो, अध्याय कौन से हैं। ${pause(500)} शुरू करते हैं। `,
      `Irshaad. Ghalib Zinda Hai, by Vijender Dalal. Mirza Ghalib, 1797 to 1869, recites his own ghazals, each sher followed by its meaning, through the seven chapters of his life. ${pause(300)} Any time, say: Alexa, next. Alexa, back. Or Alexa, pause. For chapters, a list of ghazals, or a sher for your mood, say: Alexa, ask Ghalib Zinda Hai which chapters. ${pause(500)} Let us begin. `);
    return speakThenPlay(h, intro + say(h, `अध्याय एक: ${ch.hi}, ${ch.yrs.replace("–", " से ")}।`, `Chapter one: ${ch.en}, ${ch.yrs.replace("–", " to ")}.`), chapterStart(c, ch), true); } };

// ---- the audio player's own events ----
const NearlyFinished = { canHandle: (h) => type(h) === "AudioPlayer.PlaybackNearlyFinished",
  async handle(h) { const c = await cat(); let pos; try { pos = JSON.parse(h.requestEnvelope.request.token); } catch (e) { return h.responseBuilder.getResponse(); }
    return play(h, c, S.nextPos(c, pos), "ENQUEUE", 0, h.requestEnvelope.request.token).getResponse(); } };
const Started = { canHandle: (h) => type(h) === "AudioPlayer.PlaybackStarted",
  async handle(h) { const st = await state(h); try { st.resume = { pos: JSON.parse(h.requestEnvelope.request.token), off: 0 }; await save(h, st); } catch (e) {} return h.responseBuilder.getResponse(); } };
const Stopped = { canHandle: (h) => type(h) === "AudioPlayer.PlaybackStopped",
  async handle(h) { const st = await state(h); try { st.resume = { pos: JSON.parse(h.requestEnvelope.request.token), off: h.requestEnvelope.request.offsetInMilliseconds || 0 }; await save(h, st); } catch (e) {} return h.responseBuilder.getResponse(); } };
const Failed = { canHandle: (h) => type(h) === "AudioPlayer.PlaybackFailed",
  async handle(h) { console.log("playback failed", JSON.stringify(h.requestEnvelope.request.error || {}), h.requestEnvelope.request.token);
    const c = await cat(); let pos; try { pos = JSON.parse(h.requestEnvelope.request.token); } catch (e) { return h.responseBuilder.getResponse(); }
    return play(h, c, S.nextSher(c, pos)).getResponse(); } };
const OtherAudio = { canHandle: (h) => type(h).startsWith("AudioPlayer."), handle: (h) => h.responseBuilder.getResponse() };
// Buttons on the Echo Show screen / remote.
const Buttons = { canHandle: (h) => type(h).startsWith("PlaybackController."),
  async handle(h) { const c = await cat(), t = type(h); const pos = ctxPos(h) || (await current(h)) || startPos(c);
    if (t.endsWith("NextCommandIssued")) return play(h, c, S.nextSher(c, pos)).getResponse();
    if (t.endsWith("PreviousCommandIssued")) return play(h, c, S.prevSher(c, pos)).getResponse();
    if (t.endsWith("PauseCommandIssued")) return h.responseBuilder.addAudioPlayerStopDirective().getResponse();
    if (t.endsWith("PlayCommandIssued")) return play(h, c, pos, "REPLACE_ALL", ctxOff(h)).getResponse();
    return h.responseBuilder.getResponse(); } };

// ---- steering by voice ----
const Next = { canHandle: (h) => isIntent(h, "AMAZON.NextIntent", "NextSherIntent"), async handle(h) { const c = await cat(); return speakThenPlay(h, "", S.nextSher(c, (await current(h)) || startPos(c)), true); } };
const NextG = { canHandle: (h) => isIntent(h, "NextGhazalIntent"), async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c); return speakThenPlay(h, "", S.nextGhazal(c, p), true); } };
const Prev = { canHandle: (h) => isIntent(h, "AMAZON.PreviousIntent", "PreviousSherIntent"), async handle(h) { const c = await cat(); return speakThenPlay(h, "", S.prevSher(c, (await current(h)) || startPos(c)), true); } };
const Pause = { canHandle: (h) => isIntent(h, "AMAZON.PauseIntent"), async handle(h) { if (playerMode(h)) return playerControl(h, "pause").getResponse(); const st = await state(h); const p = ctxPos(h); if (p) { st.resume = { pos: p, off: ctxOff(h) }; await save(h, st); } return h.responseBuilder.addAudioPlayerStopDirective().getResponse(); } };
const Stop = { canHandle: (h) => isIntent(h, "AMAZON.StopIntent", "AMAZON.CancelIntent"),
  async handle(h) { const st = await state(h); const p = ctxPos(h); if (p) { st.resume = { pos: p, off: ctxOff(h) }; await save(h, st); }
    // Out of session (normal audio playing): just stop, silently.
    if (!inSession(h)) return h.responseBuilder.addAudioPlayerStopDirective().getResponse();
    // Echo Show player screen: the sound comes from the screen's video player, so stop that and close the screen.
    const bye = say(h, "ज़रूर। जब वापस आना हो, फिर से बोलिए: Alexa, ग़ालिब ज़िंदा है। मैं यहीं से सुनाऊँगा।", "Sure. Say Alexa, Ghalib Zinda Hai again when you want to come back, and I will play from here.");
    if (playerMode(h)) return playerControl(h, "pause").speak(bye).withShouldEndSession(true).getResponse();
    return h.responseBuilder.addAudioPlayerStopDirective().speak(bye).withShouldEndSession(true).getResponse(); } };
const Resume = { canHandle: (h) => isIntent(h, "AMAZON.ResumeIntent"), handle: (h) => speakThenPlay(h, "") };
// ---- the Echo Show player (session stays open: the listener can say "Alexa, chapter two" without the skill's name) ----
const playerMode = (h) => { const v = h.requestEnvelope.context?.Viewport; return inSession(h) && hasScreen(h) && !!(v && v.video && v.video.codecs && v.video.codecs.length); };
const speechMs = (text) => Math.min(70000, 700 + 80 * String(text || "").replace(/<[^>]*>/g, "").length);
// The clips from pos to the end of its ghazal (with the chapter opening before it, and the finale after the last one).
function trackList(c, pos) {
  const out = []; let p = pos;
  for (let i = 0; i < 90; i++) {
    let path = S.pathOf(c, p); if (!path) { p = S.firstOf(c, p.g, p); path = S.pathOf(c, p); }
    if (p.p === "r" || p.p === "m") { const sh = S.sherAt(c, p); p = { ...p, g: sh.ghazalId, n: sh.n, p: p.p === "m" && sh.m ? "m" : "r" }; }
    out.push({ pos: p, url: S.url(c, path) });
    const nx = S.nextPos(c, p);
    if (p.t) { if (out.length >= 12) return { tracks: out, next: nx }; p = nx; continue; }
    if ((nx.p === "c" && nx.c !== "finale") || (nx.g !== p.g && nx.c !== "finale")) return { tracks: out, next: nx };
    p = nx;
  }
  return { tracks: out, next: S.nextPos(c, p) };
}
function trackText(h, c, pos) {
  if (pos.p === "c" || pos.p === "i") { const m = meta(h, c, pos); const g = c.gById.get(pos.g);
    return { l1: m.title, l2: pos.p === "i" ? (hi(h) ? "" : (g && g.title) || "") : m.subtitle, tag: pos.p === "i" ? say(h, "शुरुआत", "Opening") : "" }; }
  const sh = S.sherAt(c, pos); const lines = String(sh.text || "").split("\n");
  return { l1: lines[0] || "", l2: lines[1] || "", tag: pos.p === "m" ? say(h, "मतलब", "Meaning") : say(h, `शेर ${sh.n}`, `Sher ${sh.n}`) };
}
async function playerDoc(h, c, st, pos, text) {
  const { tracks, next } = trackList(c, pos);
  const gid = (tracks.find((t) => t.pos.p !== "c") || tracks[0]).pos.g; const g = c.gById.get(gid); const ch = S.chapterOf(c, gid);
  st.ptracks = tracks.map((t) => t.pos); st.pnext = next; st.screen = "player"; st.resume = { pos: tracks[0].pos, off: 0 }; await save(h, st);
  if (text) h.responseBuilder.speak(text);
  const head = `${say(h, "एपिसोड", "Episode")} ${g.ep} · ${say(h, "अध्याय", "Chapter")} ${ch.n}: ${hi(h) ? ch.hi : ch.en}${g.year ? ` · ${say(h, "सन", "c.")} ${g.year}` : ""}`;
  const art = `https://movies.lifeofline.com/shayar/art4/ep${g.ep}.jpg`;
  const vis = (t) => String(t || "").replace(/[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963]/g, "").length; // letters you see
  const fit = (x) => { const L = Math.max(vis(x.l1), vis(x.l2), 1); return `${Math.max(4, Math.min(8.5, 175 / L)).toFixed(1)}vh`; }; // each misra on one line
  playerScreen(h, { tracks: tracks.map((t) => { const x = trackText(h, c, t.pos); return { url: t.url, ...x, fs: fit(x) }; }), head, name: hi(h) ? g.nameHi : `${g.nameHi}  ·  ${g.title}`, art, bg: g.pic || ch.img }, text ? speechMs(text) : 400);
  // no AudioPlayer directive here: it would close the session, and then "Alexa, next" would go to Alexa instead of us
  return h.responseBuilder.getResponse();
}
function playerControl(h, command, text) {
  return h.responseBuilder.addDirective({ type: "Alexa.Presentation.APL.ExecuteCommands", token: "player", commands: [{ type: "ControlMedia", componentId: "player", command, delay: text ? speechMs(text) : 0 }] });
}
// The player screen: Ghalib's portrait (episode number on it), the sher in large letters, and buttons to touch.
function playerScreen(h, d, delay) {
  const btn = (label, cmds, wide) => ({ type: "TouchWrapper", onPress: cmds, item: { type: "Frame", backgroundColor: "#ffffff22", borderRadius: "1.2vh", paddingLeft: wide ? "2vw" : "1.6vw", paddingRight: wide ? "2vw" : "1.6vw", paddingTop: "1.2vh", paddingBottom: "1.2vh",
    item: { type: "Text", text: label, color: CREAM, fontSize: wide ? "5vh" : "3.6vh", fontWeight: "700", textAlign: "center" } } });
  const media = (cmd) => [{ type: "ControlMedia", componentId: "player", command: cmd }];
  const big = (icon, cmds, z = 15, bg = GOLD, fg = INK) => ({ type: "TouchWrapper", onPress: cmds, item: { type: "Frame", backgroundColor: bg, borderRadius: `${z / 2}vh`, width: `${z}vh`, height: `${z}vh`, justifyContent: "center",
    item: { type: "Text", text: icon, color: fg, fontSize: `${(z * 0.5).toFixed(1)}vh`, fontWeight: "700", textAlign: "center", textAlignVertical: "center", width: `${z}vh`, height: `${z}vh` } } });
  const side = (icon, ev) => big(icon, [{ type: "SendEvent", arguments: [ev] }], 12, "#ffffff33", CREAM);
  h.responseBuilder.addDirective({ type: "Alexa.Presentation.APL.RenderDocument", token: "player", datasources: { gz: d },
    document: { type: "APL", version: "2023.2", theme: "dark", settings: { idleTimeout: 3600000 },
      onMount: [{ type: "ControlMedia", componentId: "player", command: "play", delay }],
      mainTemplate: { parameters: ["gz"], items: [{ type: "Container", id: "root", width: "100vw", height: "100vh", bind: [{ name: "idx", value: 0 }, { name: "paused", value: true }], items: [
        { type: "Image", position: "absolute", source: "${gz.bg}", width: "100vw", height: "100vh", scale: "best-fill", opacity: 0.25 },
        { type: "Frame", position: "absolute", width: "100vw", height: "100vh", backgroundColor: "#140f0bd0" },
        { type: "Video", id: "player", width: "1px", height: "1px", audioTrack: "foreground", autoplay: false, source: d.tracks.map((t) => ({ url: t.url })),
          onTrackUpdate: [{ type: "SetValue", componentId: "root", property: "idx", value: "${event.source.trackIndex}" }, { type: "SendEvent", arguments: ["track", "${event.source.trackIndex}"] }],
          onEnd: [{ type: "SendEvent", arguments: ["ended"] }],
          onPlay: [{ type: "SetValue", componentId: "root", property: "paused", value: false }], onPause: [{ type: "SetValue", componentId: "root", property: "paused", value: true }] },
        { type: "Container", direction: "row", width: "100vw", height: "68vh", paddingLeft: "3vw", paddingRight: "3vw", paddingTop: "4vh", alignItems: "center", items: [
          { type: "Image", source: "${gz.art}", width: "30vw", height: "30vw", scale: "best-fit", borderRadius: "2vh" },
          { type: "Container", grow: 1, shrink: 1, paddingLeft: "3vw", justifyContent: "center", items: [
            { type: "Text", text: "${gz.tracks[idx].tag}", color: GOLD, fontSize: "3.6vh", fontWeight: "700" },
            { type: "Text", text: "${gz.tracks[idx].l1}", color: CREAM, fontSize: "${gz.tracks[idx].fs}", fontWeight: "700", paddingTop: "2vh", maxLines: 2 },
            { type: "Text", text: "${gz.tracks[idx].l2}", color: CREAM, fontSize: "${gz.tracks[idx].fs}", fontWeight: "700", paddingTop: "1.5vh", maxLines: 2 } ] } ] },
        { type: "Text", width: "100vw", height: "10vh", paddingLeft: "3vw", paddingRight: "3vw", color: DIM, fontSize: "2.4vh", maxLines: 2, textAlignVertical: "center",
          text: say(h, "बोलिए:  “Alexa, next” अगला शेर  ·  “Alexa, back” पिछला शेर  ·  “Alexa, next ghazal” या “next song” अगली ग़ज़ल  ·  “Alexa, previous ghazal”  ·  “Alexa, next chapter”  ·  “Alexa, episode 150”  ·  “Alexa, pause”  ·  “Alexa, stop”",
            "Say:  “Alexa, next” next sher  ·  “Alexa, back” last sher  ·  “Alexa, next ghazal” or “next song” next ghazal  ·  “Alexa, previous ghazal”  ·  “Alexa, next chapter”  ·  “Alexa, episode 150”  ·  “Alexa, pause”  ·  “Alexa, stop”") },
        { type: "Container", direction: "row", width: "100vw", height: "22vh", paddingLeft: "3vw", alignItems: "center", items: [
          side("◀◀", "prevG"), { type: "Frame", width: "2.5vw" },
          big("${paused ? '▶' : '⏸'}", [{ type: "ControlMedia", componentId: "player", command: "${paused ? 'play' : 'pause'}" }]), { type: "Frame", width: "2.5vw" },
          side("▶▶", "nextG"), { type: "Frame", width: "4vw" },
          btn(say(h, "☰ अध्याय", "☰ Chapters"), [{ type: "SendEvent", arguments: ["chapters"] }], true),
          { type: "Container", grow: 1, shrink: 1, paddingLeft: "3vw", paddingRight: "3vw", items: [
            { type: "Text", text: "${gz.head}", color: GOLD, fontSize: "3vh", fontWeight: "700", textAlign: "right", maxLines: 1 },
            { type: "Text", text: "${gz.name}", color: DIM, fontSize: "2.8vh", textAlign: "right", maxLines: 1, paddingTop: "0.6vh" } ] } ] } ] }] } } });
}
const StartOver = { canHandle: (h) => isIntent(h, "AMAZON.StartOverIntent", "FullGhazalIntent"),
  async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c); const g = c.gById.get(p.g);
    return speakThenPlay(h, say(h, `पूरी ग़ज़ल, शुरू से: '${g.nameHi}'।`, `The whole ghazal from the start: ${g.title}.`), S.openingOf(c, p.g, { ...p, t: null }), true); } };
const Repeat = { canHandle: (h) => isIntent(h, "AMAZON.RepeatIntent", "RepeatSherIntent"),
  async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c); return speakThenPlay(h, say(h, "मुकर्रर अर्ज़ है।", "Once more."), p.p === "c" || p.p === "i" ? p : { ...p, p: "r" }, true); } };
const PRAISE_HI = ["शुक्रिया, शुक्रिया! आपकी दाद ही शायर की दौलत है।", "आदाब! करम है आपका।", "नवाज़िश! दाद देने वाले अब कम मिलते हैं।", "शुक्रिया हुज़ूर।"];
const PRAISE_EN = ["Shukriya, shukriya! Your praise is a poet's only wealth.", "Aadaab! You are too kind.", "Nawazish! Few still know how to praise a verse.", "Shukriya, huzoor."];
const Praise = { canHandle: (h) => isIntent(h, "PraiseIntent"),
  async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c); return speakThenPlay(h, say(h, `${any(PRAISE_HI)} मुकर्रर!`, `${any(PRAISE_EN)} Mukarrar!`), { ...p, p: "r" }, true); } };
const Meaning = { canHandle: (h) => isIntent(h, "MeaningIntent", "WithMeaningIntent"),
  async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c); const s = S.sherAt(c, p);
    const pos = { ...p, m: "full", p: s && s.m ? "m" : "r" };
    return speakThenPlay(h, isIntent(h, "WithMeaningIntent") ? say(h, "ठीक है, अब हर शेर के साथ उसका मतलब भी।", "Alright, each sher with its meaning again.") : "", pos, true); } };
const ReciteOnly = { canHandle: (h) => isIntent(h, "ReciteOnlyIntent"),
  async handle(h) { const c = await cat(); const p = (await current(h)) || startPos(c);
    return speakThenPlay(h, say(h, "ठीक है, अब सिर्फ़ ग़ज़ल, बिना मतलब के। मतलब फिर चाहिए तो कहिए: मतलब के साथ।", "Alright, just the ghazals now, no meanings. Say 'with meanings' to bring them back."), { ...p, m: "recite", p: "r" }, p.p === "r"); } };

// What's playing, and the times it comes from.
const NowPlaying = { canHandle: (h) => isIntent(h, "WhoIntent"),
  async handle(h) { const c = await cat(); const p = await current(h); if (!p) return speakThenPlay(h, "");
    const g = c.gById.get(p.g), ch = S.chapterOf(c, p.g), s = S.sherAt(c, p); if (p.p === "c" || p.p === "i") return speakThenPlay(h, say(h, `अब आ रही है ग़ज़ल '${g.nameHi}', एपिसोड ${g.ep}, अध्याय ${ch.n}, ${ch.hi}${g.year ? `, सन ${g.year} के आसपास` : ""}।`, `Coming up: ${g.title}, episode ${g.ep}, chapter ${ch.n}, ${ch.en}${g.year ? `, around ${g.year}` : ""}.`));
    const t = say(h, `ये ग़ालिब की ग़ज़ल '${g.nameHi}' है, शेर ${s.n} में से ${g.shers}। एपिसोड ${g.ep}, अध्याय ${ch.n}, ${ch.hi}${g.year ? `, सन ${g.year} के आसपास` : ""}।`,
      `This is Ghalib's ghazal ${g.title}, sher ${s.n} of ${g.shers}. Episode ${g.ep}, chapter ${ch.n}, ${ch.en}${g.year ? `, around ${g.year}` : ""}.`);
    return speakThenPlay(h, t); } };
const Times = { canHandle: (h) => isIntent(h, "TimesIntent"),
  async handle(h) { const c = await cat(); const p = await current(h); const ch = p ? S.chapterOf(c, p.g) : c.chapters[0];
    const life = (ch.life || []).slice(0, 4).map((x) => `${x.y}: ${hi(h) ? x.hi || x.en : x.en}`).join(` ${pause(300)} `);
    return speakThenPlay(h, `${chapterIntro(h, ch)} ${life} ${pause(500)}`, p ? null : chapterStart(c, ch), !p); } };

// ---- browsing: chapters, ghazals, search, moods ----
async function listChapters(h) {
  const c = await cat(), st = await state(h); st.listing = "chapters"; st.screen = "browse"; await save(h, st);
  const items = c.chapters.map((x) => say(h, `${x.n}, ${x.hi}, ${x.yrs.replace("–", " से ")}`, `${x.n}, ${x.en}, ${x.yrs.replace("–", " to ")}`)).join(`${pause(350)} `);
  const q = say(h, "कौन सा अध्याय सुनेंगे? नंबर या नाम बोलिए, या स्क्रीन पर छूकर चुनिए।", "Which chapter would you like? Say its number or name, or tap one on the screen.");
  chaptersScreen(h, c);
  return h.responseBuilder.speak(say(h, `ग़ालिब की ज़िंदगी सात अध्यायों में है, और इनमें ${c.ghazals.length} ग़ज़लें। ${items}। ${pause(400)} ${q}`, `Ghalib's life is told in seven chapters, with ${c.ghazals.length} ghazals. ${items}. ${pause(400)} ${q}`)).reprompt(q).getResponse();
}
async function playChapter(h, n) {
  const c = await cat(); const ch = c.chapters.find((x) => x.n === n);
  if (!ch || !ch.ghazals.length) return listChapters(h);
  return speakThenPlay(h, ch.open ? say(h, `अध्याय ${ch.n}: ${ch.hi}, ${ch.yrs.replace("–", " से ")}।`, `Chapter ${ch.n}: ${ch.en}, ${ch.yrs.replace("–", " to ")}.`) : chapterIntro(h, ch), chapterStart(c, ch), true);
}
async function listGhazals(h, more, chN) {
  const c = await cat(), st = await state(h); const p = await current(h);
  const ch = chN ? c.chapters.find((x) => x.n === chN) : more && st.listCh ? c.chapters.find((x) => x.n === st.listCh) : p ? S.chapterOf(c, p.g) : c.chapters[0];
  if (!ch) return listChapters(h);
  if (!more) { st.listIds = ch.ghazals; st.listAt = 0; st.listCh = ch.n; }
  const ids = st.listIds || ch.ghazals, from = st.listAt || 0, page = ids.slice(from, from + 5).map((id) => c.gById.get(id));
  st.listing = "ghazals"; st.listAt = from + page.length; st.screen = "browse"; await save(h, st);
  const items = page.map((g) => say(h, `एपिसोड ${g.ep}, ${g.nameHi}`, `Episode ${g.ep}, ${g.title}`)).join(`${pause(350)} `);
  const head = more ? "" : say(h, `अध्याय ${ch.n}, ${ch.hi}, में ${ids.length} ग़ज़लें हैं। `, `Chapter ${ch.n}, ${ch.en}, has ${ids.length} ghazals. `);
  const q = say(h, `एपिसोड नंबर या नाम बोलिए${st.listAt < ids.length ? ", या 'और'" : ""}, या स्क्रीन पर छूकर चुनिए।`, `Say the episode number or a name${st.listAt < ids.length ? ", or 'more'" : ""}, or tap one on the screen.`);
  chapterScreen(h, c, ch);
  return h.responseBuilder.speak(`${head}${items}. ${pause(400)} ${q}`).reprompt(q).getResponse();
}
async function playGhazal(h, g, intro) { const c = await cat(); return speakThenPlay(h, intro || say(h, `'${g.nameHi}'।`, `${g.title}.`), S.openingOf(c, g.id, { m: "full", t: null }), true); }
const MOOD_LINE = {
  dard: ["उदास हैं? ग़ालिब भी थे। सुनिए।", "Feeling low? So was Ghalib. Listen."], bewafai: ["दिल टूटा है? ये ग़ालिब से बेहतर कौन समझेगा।", "Heartbroken? Nobody knew it better than Ghalib."],
  ishq: ["इश्क़ की बात है, तो सुनिए।", "Ah, love. Listen."], yaad: ["किसी की याद आ रही है? ये सुनिए।", "Missing someone? Listen."], tanhai: ["तन्हाई में ग़ालिब आपके साथ हैं।", "Alone? Ghalib keeps you company."],
  intezar: ["इंतज़ार... ग़ालिब ने भी बहुत किया।", "Waiting? Ghalib knew all about it."], umeed: ["हौसला रखिए, और ये सुनिए।", "Keep your hopes up, and listen."], mazah: ["मूड अच्छा है? ग़ालिब की शोख़ी सुनिए।", "In a good mood? Here's Ghalib being witty."],
  sharab: ["साक़ी, जाम भरो!", "Saqi, fill the cup!"], sufi: ["रूहानी बात, ग़ालिब की ज़बानी।", "Something for the soul."], zindagi: ["ज़िंदगी पर ग़ालिब कहते हैं...", "On life, Ghalib says..."],
  maut: ["ग़ालिब मौत से भी मज़ाक़ करते थे। सुनिए।", "Ghalib even joked with death. Listen."], dilli: ["दिल्ली, ग़ालिब की दिल्ली।", "Delhi, Ghalib's Delhi."],
};
const moodLine = (h, th) => { const l = MOOD_LINE[th] || ["", ""]; return say(h, l[0], l[1]) + say(h, " इसी मूड के शेर चलते रहेंगे; पूरी ज़िंदगी पर लौटने के लिए कहिए: अध्याय एक।", " More shers in this mood will follow; say 'chapter one' to go back to his life story."); };
async function playMood(h, theme) { const c = await cat(); const s = S.pick(c, { heard: [] }, { theme }); return speakThenPlay(h, moodLine(h, theme), { g: s.ghazalId, n: s.n, p: "r", m: "full", t: theme }, true); }
// Search: whatever the listener said, play the closest ghazal or sher, and say first what was found.
async function doSearch(h, text) {
  const c = await cat();
  if (!text) return listChapters(h);
  const r = S.search(c, { heard: [] }, text);
  const chN = S.findChapter(c, text);
  if (chN && (!r || r.loose || r.theme)) return playChapter(h, chN.n);
  if (r && r.ghazal) return playGhazal(h, r.ghazal, r.loose ? say(h, `आपने कहा '${text}'। सबसे क़रीब ये ग़ज़ल मिली: '${r.ghazal.nameHi}'।`, `You said '${text}'. The closest is the ghazal ${r.ghazal.title}.`) : say(h, `ये मिला: ग़ज़ल '${r.ghazal.nameHi}'। अर्ज़ किया है।`, `Found it: the ghazal ${r.ghazal.title}. Arz kiya hai.`));
  if (r && r.theme) return playMood(h, r.theme);
  if (r && r.sher) { const g = c.gById.get(r.sher.ghazalId);
    const t = r.loose ? say(h, `आपने कहा '${text}'। सबसे क़रीब ये शेर मिला, ग़ज़ल '${g.nameHi}' से। पूरी ग़ज़ल यहीं से चलेगी।`, `You said '${text}'. The closest I found is this sher, from ${g.title}. The ghazal carries on from here.`)
      : say(h, `ये मिला: ग़ज़ल '${g.nameHi}' का शेर ${r.sher.n}। पूरी ग़ज़ल यहीं से चलेगी।`, `Found it: sher ${r.sher.n} of ${g.title}. The ghazal carries on from here.`);
    return speakThenPlay(h, t, { g: g.id, n: r.sher.n, p: "r", m: "full", t: null }, true); }
  return speakThenPlay(h, say(h, `'${text}' से मिलता कुछ नहीं मिला, तो जहाँ थे वहीं से सुनिए। किसी शेर के कुछ लफ़्ज़ बोलिए, या ग़ज़ल का नाम।`, `I couldn't find anything like '${text}', so let's carry on where you were. Try a few words of a sher, or the ghazal's name.`));
}
const Chapters = { canHandle: (h) => isIntent(h, "ListChaptersIntent"), handle: (h) => listChapters(h) };
const Chapter = { canHandle: (h) => isIntent(h, "ChapterIntent"), handle: (h) => playChapter(h, parseInt(slotRaw(h, "num"), 10)) };
// "Episode 150": the episode numbers are the series' own (1 is the first episode of chapter 1), never a position in a list.
const Episode = { canHandle: (h) => isIntent(h, "EpisodeIntent"), async handle(h) { const c = await cat(), n = parseInt(slotRaw(h, "num"), 10);
  const g = c.ghazals.find((x) => x.ep === n);
  if (g) return playGhazal(h, g, say(h, `एपिसोड ${n}: '${g.nameHi}'।`, `Episode ${n}: ${g.title}.`));
  const near = c.ghazals.map((x) => x.ep).filter((e) => e > n).sort((a, b) => a - b)[0];
  const t = say(h, `एपिसोड ${n} अभी Alexa पर नहीं है।${near ? ` अगला है एपिसोड ${near}।` : ""} कोई दूसरा नंबर बोलिए।`, `Episode ${n} isn't on Alexa yet.${near ? ` The next one is episode ${near}.` : ""} Say another number.`);
  return h.responseBuilder.speak(t).reprompt(t).getResponse(); } };
const NextChapter = { canHandle: (h) => isIntent(h, "NextChapterIntent", "PreviousChapterIntent"), async handle(h) { const c = await cat(), p = (await current(h)) || startPos(c);
  const cur = S.chapterOf(c, p.g) || c.chapters[0], d = isIntent(h, "NextChapterIntent") ? 1 : -1;
  const ch = c.chapters[(c.chapters.indexOf(cur) + d + c.chapters.length) % c.chapters.length]; return playChapter(h, ch.n); } };
const PrevGhazal = { canHandle: (h) => isIntent(h, "PreviousGhazalIntent"), async handle(h) { const c = await cat(), p = (await current(h)) || startPos(c);
  const gi = c.ghazals.findIndex((x) => x.id === p.g); const g = c.ghazals[(Math.max(gi, 0) - 1 + c.ghazals.length) % c.ghazals.length];
  return playGhazal(h, g, say(h, `एपिसोड ${g.ep}: '${g.nameHi}'।`, `Episode ${g.ep}: ${g.title}.`)); } };
const List = { canHandle: (h) => isIntent(h, "ListGhazalsIntent"), handle: (h) => listGhazals(h, false) };
const chapterFromSlots = async (h) => { const c = await cat(); const id = slotId(h, "chname"); const n = parseInt(slotRaw(h, "num"), 10);
  return (id && c.chapters.find((x) => x.n === +id)) || (n && c.chapters.find((x) => x.n === n)) || S.findChapter(c, slotRaw(h, "chname")); };
const ChapterName = { canHandle: (h) => isIntent(h, "ChapterNameIntent"), async handle(h) { const ch = await chapterFromSlots(h); return ch ? playChapter(h, ch.n) : listChapters(h); } };
const ChapterGhazals = { canHandle: (h) => isIntent(h, "ChapterGhazalsIntent"), async handle(h) { const ch = await chapterFromSlots(h); return ch ? listGhazals(h, false, ch.n) : listChapters(h); } };
// Touch on the Echo Show screen: a chapter card opens its ghazals; a ghazal or "Play chapter" starts playing; "Chapters" goes back.
const Touch = { canHandle: (h) => type(h) === "Alexa.Presentation.APL.UserEvent",
  async handle(h) { const c = await cat(); const [what, arg] = h.requestEnvelope.request.arguments || [];
    if (what === "chapter") { const ch = c.chapters.find((x) => x.n === +arg); if (!ch) return listChapters(h);
      const st = await state(h); st.listing = "ghazals"; st.listIds = ch.ghazals; st.listAt = 0; st.listCh = ch.n; st.screen = "browse"; await save(h, st);
      chapterScreen(h, c, ch);
      return h.responseBuilder.speak(say(h, `अध्याय ${ch.n}, ${ch.hi}: ${ch.ghazals.length} ग़ज़लें। किसी को छूकर चलाइए।`, `Chapter ${ch.n}, ${ch.en}: ${ch.ghazals.length} ghazals. Tap one to play it.`)).getResponse(); }
    if (what === "playChapter") return playChapter(h, +arg);
    if (what === "resume") { const p = (await current(h)) || startPos(c); return speakThenPlay(h, "", p, true); }
    if (what === "track") { const st = await state(h); const p = st.ptracks && st.ptracks[+arg]; if (p) { st.resume = { pos: p, off: 0 }; await save(h, st); } return h.responseBuilder.getResponse(); }
    if (what === "ended") { const st = await state(h); return speakThenPlay(h, "", st.pnext || startPos(c), true); }
    if (what === "nextG") { const p = (await current(h)) || startPos(c); return speakThenPlay(h, "", S.nextGhazal(c, p), true); }
    if (what === "prevG") { const p = (await current(h)) || startPos(c); const gi = c.ghazals.findIndex((x) => x.id === p.g);
      const g = c.ghazals[(Math.max(gi, 0) - 1 + c.ghazals.length) % c.ghazals.length]; return speakThenPlay(h, "", S.openingOf(c, g.id, { m: "full", t: null }), true); }
    if (what === "next") { const p = (await current(h)) || startPos(c); return speakThenPlay(h, "", S.nextSher(c, p), true); }
    if (what === "prev") { const p = (await current(h)) || startPos(c); return speakThenPlay(h, "", S.prevSher(c, p), true); }
    if (what === "exit") return h.responseBuilder.speak(say(h, "शुक्रिया। ख़ुदा हाफ़िज़। अगली बार वहीं से शुरू करेंगे।", "Shukriya. Khuda hafiz. Next time we'll pick up right here.")).withShouldEndSession(true).getResponse();
    if (what === "ghazal") { const g = c.gById.get(arg); if (g) return playGhazal(h, g, say(h, `एपिसोड ${g.ep}: '${g.nameHi}'।`, `Episode ${g.ep}: ${g.title}.`)); }
    if (what === "chapters") { chaptersScreen(h, c); const st = await state(h); st.listing = "chapters"; st.screen = "browse"; await save(h, st);
      return h.responseBuilder.speak(say(h, "सात अध्याय। किसी को छूकर खोलिए।", "Seven chapters. Tap one to open it.")).getResponse(); }
    return listChapters(h); } };
const More = { canHandle: (h) => isIntent(h, "MoreIntent"), async handle(h) { const st = await state(h); return st.listing === "ghazals" ? listGhazals(h, true) : speakThenPlay(h, ""); } };
const Pick = { canHandle: (h) => isIntent(h, "NumberIntent"),
  async handle(h) { const c = await cat(), st = await state(h), n = parseInt(slotRaw(h, "num"), 10);
    if (st.listing === "chapters") return playChapter(h, n);
    const g = c.ghazals.find((x) => x.ep === n); if (g) return playGhazal(h, g, say(h, `एपिसोड ${n}: '${g.nameHi}'।`, `Episode ${n}: ${g.title}.`));
    if (st.listing === "ghazals" && st.listIds && st.listIds[n - 1]) return playGhazal(h, c.gById.get(st.listIds[n - 1]));
    return listChapters(h); } };
const PlayGhazal = { canHandle: (h) => isIntent(h, "PlayGhazalIntent"),
  async handle(h) { const c = await cat(); const id = slotId(h, "ghazal"); const g = id && c.gById.get(id); return g ? playGhazal(h, g, say(h, `ये मिला: ग़ज़ल '${g.nameHi}'। अर्ज़ किया है।`, `Found it: the ghazal ${g.title}. Arz kiya hai.`)) : doSearch(h, slotRaw(h, "ghazal")); } };
const Search = { canHandle: (h) => isIntent(h, "SearchIntent"), handle: (h) => doSearch(h, slotRaw(h, "q")) };
const Mood = { canHandle: (h) => isIntent(h, "MoodIntent"), handle: (h) => { const th = slotId(h, "mood") || S.themeOf(slotRaw(h, "mood")); return th ? playMood(h, th) : doSearch(h, slotRaw(h, "mood")); } };
const Today = { canHandle: (h) => isIntent(h, "SherOfDayIntent"),
  async handle(h) { const c = await cat(); const s = S.sherOfDay(c); return speakThenPlay(h, say(h, "आज का शेर।", "Today's sher."), { g: s.ghazalId, n: s.n, p: "r", m: "full", t: null }, true); } };
const Yes = { canHandle: (h) => isIntent(h, "AMAZON.YesIntent", "IrshadIntent"), async handle(h) { const st = await state(h); return st.listing === "chapters" ? playChapter(h, 1) : speakThenPlay(h, ""); } };
const No = { canHandle: (h) => isIntent(h, "AMAZON.NoIntent"), handle: (h) => h.responseBuilder.speak(say(h, "ठीक है। ख़ुदा हाफ़िज़।", "Alright. Khuda hafiz.")).withShouldEndSession(true).getResponse() };
const Help = { canHandle: (h) => isIntent(h, "AMAZON.HelpIntent"),
  handle: (h) => speakThenPlay(h, say(h, `ग़ालिब ज़िंदा है में ग़ालिब अपनी ग़ज़लें ख़ुद सुनाते हैं, हर शेर के बाद उसका मतलब, ज़िंदगी के सात अध्यायों में। चलते चलते कहिए: अलेक्सा अगला, अलेक्सा पिछला, अलेक्सा रुको, या अलेक्सा फिर से चलाओ। और कुछ चाहिए तो 'अलेक्सा, ग़ालिब ज़िंदा है से पूछो' और फिर: अध्याय कौन से हैं, अध्याय तीन, ग़ज़लों की लिस्ट, कोई उम्मीद सुनाओ, मैं उदास हूँ, सिर्फ़ ग़ज़ल, मतलब के साथ, क्या चल रहा है, या ग़ालिब का ज़माना। ${pause(500)} अब जारी रखते हैं।`,
    `In Ghalib Zinda Hai, Ghalib recites his ghazals himself, each sher followed by its meaning, through seven chapters of his life. While it plays, say: Alexa, next. Alexa, back. Alexa, pause. Or Alexa, resume. For anything else, say 'Alexa, ask Ghalib Zinda Hai', then: which chapters, chapter three, list the ghazals, play koi ummeed, I am sad, ghazal only, with meanings, what's playing, or tell me about his times. ${pause(500)} Now, let's carry on.`)) };
const Fallback = { canHandle: (h) => isIntent(h, "AMAZON.FallbackIntent"),
  handle: (h) => speakThenPlay(h, say(h, "माफ़ कीजिए, समझ नहीं पाया। अध्याय, ग़ज़ल का नाम, या अपना मूड बताइए। अभी जारी रखते हैं।", "Sorry, I didn't catch that. Ask for a chapter, a ghazal by name, or your mood. For now, let's carry on.")) };
const NoopAudioIntents = { canHandle: (h) => isIntent(h, "AMAZON.LoopOnIntent", "AMAZON.LoopOffIntent", "AMAZON.ShuffleOnIntent", "AMAZON.ShuffleOffIntent", "AMAZON.NavigateHomeIntent"),
  handle: (h) => speakThenPlay(h, say(h, "ये अभी नहीं होता, पर ग़ज़लें चलती रहेंगी।", "That isn't available, but the ghazals play on.")) };
const Ended = { canHandle: (h) => type(h) === "SessionEndedRequest", handle: (h) => h.responseBuilder.getResponse() };
const Errors = { canHandle: () => true, handle: (h, e) => { console.log("error", e && e.stack); const t = type(h);
  if (t.startsWith("AudioPlayer.") || t.startsWith("PlaybackController.")) return h.responseBuilder.getResponse();
  return h.responseBuilder.speak(say(h, "माफ़ कीजिए, अभी कुछ गड़बड़ हुई। थोड़ी देर में फिर कोशिश कीजिए।", "Sorry, something went wrong. Please try again in a little while.")).getResponse(); } };

const hasScreen = (h) => !!(h.requestEnvelope.context?.System?.device?.supportedInterfaces || {})["Alexa.Presentation.APL"];
const GOLD = "#f4ad3d", INK = "#140f0b", CREAM = "#fdf6e8", DIM = "#a89a86";
const backdrop = (img) => [{ type: "Image", position: "absolute", source: img, width: "100vw", height: "100vh", scale: "best-fill", opacity: 0.22 },
  { type: "Frame", position: "absolute", width: "100vw", height: "100vh", backgroundColor: "#140f0bd9" }];
const pressed = (args) => [{ type: "SendEvent", arguments: args }];
// On every browse screen: go back to exactly where the listener was.
const backBtn = (h) => ({ type: "TouchWrapper", onPress: pressed(["resume"]), item: { type: "Frame", backgroundColor: GOLD, borderRadius: "1vh", paddingLeft: "2vw", paddingRight: "2vw", paddingTop: "1vh", paddingBottom: "1vh",
  item: { type: "Text", text: say(h, "◀ जहाँ थे वहीं से सुनें", "◀ Back to where I was"), color: INK, fontSize: "3.2vh", fontWeight: "700" } } });
// All seven chapters as cards to touch (scroll sideways on small screens).
function chaptersScreen(h, c) {
  if (!hasScreen(h)) return;
  const cards = c.chapters.map((x) => ({ type: "TouchWrapper", onPress: pressed(["chapter", x.n]), item: { type: "Container", width: "30vw", height: "52vh", paddingRight: "2vw", items: [
    { type: "Image", source: x.img, width: "28vw", height: "34vh", scale: "best-fill", borderRadius: "1.5vh" },
    { type: "Text", text: `${x.n} · ${hi(h) ? x.hi : x.en}`, color: CREAM, fontSize: "3.6vh", fontWeight: "700", paddingTop: "1.5vh", maxLines: 2 },
    { type: "Text", text: `${x.yrs} · ${x.ghazals.length} ${say(h, "ग़ज़लें", x.ghazals.length === 1 ? "ghazal" : "ghazals")}`, color: GOLD, fontSize: "3vh", paddingTop: "0.8vh" } ] } }));
  render(h, "chapters", [...backdrop(c.chapters[0].img), { type: "Container", width: "100vw", height: "100vh", paddingLeft: "5vw", paddingTop: "5vh", items: [
    backBtn(h), { type: "Frame", height: "2vh" },
    { type: "Text", text: say(h, "ग़ालिब ज़िंदा है · ज़िंदगी के सात अध्याय", "Ghalib Zinda Hai · seven chapters of his life"), color: GOLD, fontSize: "4.6vh", fontWeight: "700" },
    { type: "Text", text: say(h, "किसी अध्याय को छूकर उसकी ग़ज़लें देखिए", "Tap a chapter to see its ghazals"), color: DIM, fontSize: "3vh", paddingTop: "0.6vh", paddingBottom: "3vh" },
    { type: "Sequence", scrollDirection: "horizontal", width: "95vw", height: "56vh", items: cards } ] }]);
}
// One chapter: its ghazals in order, each with its episode number, plus "Play chapter" and "Chapters" buttons.
function chapterScreen(h, c, ch) {
  if (!hasScreen(h)) return;
  const btn = (label, args, fill) => ({ type: "TouchWrapper", onPress: pressed(args), item: { type: "Frame", backgroundColor: fill ? GOLD : "#ffffff1f", borderRadius: "1vh", paddingLeft: "2vw", paddingRight: "2vw", paddingTop: "1vh", paddingBottom: "1vh",
    item: { type: "Text", text: label, color: fill ? INK : CREAM, fontSize: "3.2vh", fontWeight: "700" } } });
  const rows = ch.ghazals.map((id) => c.gById.get(id)).map((g) => ({ type: "TouchWrapper", onPress: pressed(["ghazal", g.id]), item: { type: "Container", direction: "row", alignItems: "center", paddingTop: "1.4vh", paddingBottom: "1.4vh", items: [
    { type: "Frame", backgroundColor: GOLD, borderRadius: "0.8vh", width: "11vw", item: { type: "Text", text: `Ep ${g.ep}`, color: INK, fontSize: "3vh", fontWeight: "700", textAlign: "center" } },
    { type: "Text", text: hi(h) ? g.nameHi : `${g.nameHi}  ·  ${g.title}`, color: CREAM, fontSize: "3.6vh", paddingLeft: "2vw", maxLines: 1, grow: 1, shrink: 1 } ] } }));
  render(h, "chapter", [...backdrop(ch.img), { type: "Container", width: "100vw", height: "100vh", paddingLeft: "5vw", paddingRight: "5vw", paddingTop: "4vh", items: [
    { type: "Container", direction: "row", alignItems: "center", items: [ backBtn(h), { type: "Frame", width: "2vw" }, btn(say(h, "← अध्याय", "← Chapters"), ["chapters"]), { type: "Frame", width: "2vw" }, btn(say(h, "▶ पूरा अध्याय चलाओ", "▶ Play chapter"), ["playChapter", ch.n], true) ] },
    { type: "Text", text: `${say(h, "अध्याय", "Chapter")} ${ch.n} · ${hi(h) ? ch.hi : ch.en} · ${ch.yrs}`, color: GOLD, fontSize: "4.4vh", fontWeight: "700", paddingTop: "2.5vh" },
    { type: "Text", text: `${ch.ghazals.length} ${say(h, "ग़ज़लें · किसी को छूकर चलाइए", "ghazals · tap one to play")}`, color: DIM, fontSize: "3vh", paddingBottom: "1.5vh" },
    { type: "Sequence", width: "90vw", grow: 1, items: rows } ] }]);
}
function render(h, token, items) {
  h.responseBuilder.addDirective({ type: "Alexa.Presentation.APL.RenderDocument", token, document: { type: "APL", version: "2023.2", theme: "dark",
    mainTemplate: { items: [{ type: "Container", width: "100vw", height: "100vh", items }] } } });
}
// Lists on an Echo Show screen (while audio plays, the screen shows the player with the sher and its picture).
function screen(h, title, text, foot) {
  const ifs = h.requestEnvelope.context?.System?.device?.supportedInterfaces || {}; if (!ifs["Alexa.Presentation.APL"]) return;
  h.responseBuilder.addDirective({ type: "Alexa.Presentation.APL.RenderDocument", token: "list", document: { type: "APL", version: "2023.2", mainTemplate: { parameters: ["d"], items: [{ type: "Container", width: "100vw", height: "100vh", items: [
    { type: "Image", position: "absolute", source: "https://movies.lifeofline.com/series/ghalib/ch5.jpg", width: "100vw", height: "100vh", scale: "best-fill", opacity: 0.25 },
    { type: "Frame", position: "absolute", width: "100vw", height: "100vh", backgroundColor: "#140f0bcc" },
    { type: "Container", paddingLeft: "6vw", paddingRight: "6vw", paddingTop: "6vh", items: [
      { type: "Text", text: "${d.title}", color: "#d8b46a", fontSize: "5vh" },
      { type: "Text", text: "${d.text}", color: "#fdf6e8", fontSize: "4.6vh", lineHeight: 1.45, paddingTop: "3vh" },
      { type: "Text", text: "${d.foot}", color: "#a89a86", fontSize: "3.4vh", paddingTop: "3vh" } ] } ] }] } },
    datasources: { d: { title, text: String(text).replace(/\n/g, "<br>"), foot: foot || "" } } });
}

let b = Alexa.SkillBuilders.custom().addRequestHandlers(Touch, ChapterName, ChapterGhazals, Launch, NearlyFinished, Started, Stopped, Failed, OtherAudio, Buttons,
  NextG, Episode, NextChapter, PrevGhazal, Next, Prev, Pause, Stop, Resume, StartOver, Repeat, Praise, Meaning, ReciteOnly, NowPlaying, Times, Chapters, Chapter, List, More, Pick,
  PlayGhazal, Search, Mood, Today, Yes, No, Help, Fallback, NoopAudioIntents, Ended).addErrorHandlers(Errors);
if (Persistence) b = b.withPersistenceAdapter(Persistence);
const inner = b.lambda();
// one log line per request, so a device test can be followed in CloudWatch
exports.handler = (...a) => { try { const e = a[0] || {}, r = e.request || {}; console.log("REQ", r.type, r.intent ? r.intent.name : "", (r.arguments || []).join(" "), e.session ? (e.session.new ? "new" : "open") : "nosession", r.reason || ""); } catch (x) {} return inner(...a); };
