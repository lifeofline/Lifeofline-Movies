"""Write the English (India) and Hindi voice models for Ghalib Zinda Hai.
Ghazal names come from the catalogue (slots.json from build_catalog.py), so rerun after adding ghazals.
Usage: python3 build_models.py <slots.json> <out_dir>
"""
import json, sys

EN = {
    "NextSherIntent": ["next", "next sher", "next one", "another", "another one", "another sher", "one more", "tell me a sher", "say a sher",
                       "agla", "agla sher", "agla wala", "aage", "aage badho", "ek aur", "ek aur sher", "aur sunao", "kuch aur sunao", "sher sunao"],
    "NextGhazalIntent": ["next ghazal", "play the next ghazal", "the next ghazal", "skip this ghazal", "skip ghazal", "skip to the next ghazal", "next song", "next episode", "agli ghazal", "agli ghazal sunao", "doosri ghazal", "ghazal badlo"],
    "PreviousSherIntent": ["back", "go back", "previous", "previous sher", "the last one", "the one before", "pichla", "pichhla", "pichla sher",
                           "pichla wala", "peeche", "peechhe", "wapas", "wapas jao", "pehle wala"],
    "RepeatSherIntent": ["repeat", "repeat that", "once more", "say it again", "again", "mukarrar", "mukarrar irshad", "mukarrar mukarrar",
                         "dobara", "dobara sunao", "phir se", "phir se sunao", "ek baar aur", "ek baar phir"],
    "PraiseIntent": ["wah", "wah wah", "waah", "waah waah", "wah wah wah", "wah kya baat hai", "kya baat hai", "kya baat", "kya baat kya baat",
                     "bahut khoob", "bahut khub", "khoob", "subhan allah", "subhanallah", "mashallah", "kamaal hai", "kamaal", "zabardast",
                     "bahut badhiya", "beautiful", "lovely", "amazing", "wonderful", "wow", "kya kehne", "kya kehne hain"],
    "IrshadIntent": ["irshad", "irshaad", "irshad irshad", "haan", "haan ji", "ji haan", "ji", "zaroor", "zarur", "sunaiye", "haan sunao",
                     "bilkul", "haan bilkul", "go ahead", "please go on", "sure", "of course", "arz kijiye", "farmaiye"],
    "MeaningIntent": ["meaning", "the meaning", "what does it mean", "what does that mean", "explain", "explain it", "matlab", "matlab batao",
                      "iska matlab", "iska matlab kya hai", "samjhao", "samjhaiye", "tashreeh"],
    "WhoIntent": ["who wrote it", "whose is it", "which ghazal", "which ghazal is it from", "kiska hai", "kiska sher hai", "kis ghazal ka hai", "kisne likha", "what is playing", "what's playing", "kya chal raha hai", "ye kya hai", "which episode"],
    "FullGhazalIntent": ["the whole ghazal", "the full ghazal", "full ghazal", "play the full ghazal", "play this ghazal", "play the ghazal",
                         "recite the whole ghazal", "poori ghazal", "puri ghazal", "poori ghazal sunao", "ye ghazal sunao", "ghazal sunao"],
    "ListGhazalsIntent": ["list", "list the ghazals", "list ghazals", "which ghazals do you have", "what ghazals do you have",
                          "ghazal list", "ghazalon ki list", "kaun kaun si ghazal hai", "kaun kaun si ghazalein hain", "saari ghazalein",
                          "sab ghazalen batao", "what can i hear"],
    "MoreIntent": ["aur", "aur batao", "aur naam", "more", "tell me more", "more names", "next page", "aage ki list"],
    "PlayGhazalIntent": ["play {ghazal}", "{ghazal} sunao", "sunao {ghazal}", "{ghazal} wali ghazal", "the ghazal {ghazal}", "ghazal {ghazal}",
                         "recite {ghazal}", "{ghazal}", "woh ghazal {ghazal}"],
    "NumberIntent": ["number {num}", "{num} number", "ghazal number {num}", "nambar {num}", "play number {num}", "{num}"],
    "SherOfDayIntent": ["sher of the day", "today's sher", "aaj ka sher", "aaj ka sher sunao"],
    "ListChaptersIntent": ["chapters", "which chapters", "what chapters", "list the chapters", "show chapters", "his life", "tell me the chapters",
                           "adhyay", "kaun se adhyay hain", "adhyay batao", "chapter list", "kya kya hai", "what do you have", "menu",
                           "browse", "browse chapters", "show me the chapters", "show all chapters", "chapters dikhao", "adhyay dikhao", "home", "main menu", "all chapters"],
    "ChapterNameIntent": ["chapter {chname}", "{chname} chapter", "the {chname} chapter", "go to {chname}", "take me to {chname}", "open {chname}",
                          "play the chapter {chname}", "{chname} wala chapter", "{chname} wala adhyay", "adhyay {chname}", "{chname} ka adhyay", "start {chname}"],
    "ChapterGhazalsIntent": ["ghazals of chapter {num}", "ghazals in chapter {num}", "show chapter {num}", "list chapter {num}", "what is in chapter {num}",
                             "chapter {num} ki ghazalein", "chapter {num} ki list", "adhyay {num} ki ghazalein", "browse chapter {num}",
                             "ghazals of {chname}", "ghazals in {chname}", "show {chname}", "list {chname}", "what is in {chname}", "{chname} ki ghazalein", "browse {chname}"],
    "ChapterIntent": ["chapter {num}", "play chapter {num}", "go to chapter {num}", "adhyay {num}", "{num} adhyay", "chapter number {num}"],
    "ReciteOnlyIntent": ["ghazal only", "only the ghazal", "just the ghazal", "just ghazals", "no meanings", "without meaning", "skip the meaning",
                         "sirf ghazal", "bina matlab", "bina matlab ke", "matlab mat batao", "sirf sher"],
    "WithMeaningIntent": ["with meanings", "with meaning", "meanings on", "matlab ke saath", "matlab bhi batao", "explain each sher"],
    "TimesIntent": ["tell me about his times", "about his life", "about ghalib", "who was ghalib", "ghalib ka zamana", "us zamane ke baare mein",
                    "is adhyay ke baare mein", "tell me about this chapter", "what happened in his life", "the story", "kahani batao"],
    "MoodIntent": ["i am {mood}", "i'm {mood}", "i am feeling {mood}", "i feel {mood}", "feeling {mood}", "i am in a {mood} mood", "{mood} mood",
                   "mood {mood} hai", "mera mood {mood} hai", "main {mood} hoon", "aaj main {mood} hoon", "aaj {mood} hoon", "dil {mood} hai", "mera dil {mood} hai",
                   "something {mood}", "kuch {mood} sunao", "{mood} sher", "{mood} wala sher", "a {mood} sher", "play something {mood}"],
    "SearchIntent": ["search {q}", "search for {q}", "find {q}", "look for {q}", "dhoondo {q}", "khojo {q}", "something about {q}", "something on {q}",
                     "a sher about {q}", "a sher on {q}", "sher on {q}", "{q} pe sher", "{q} par sher", "{q} pe kuch sunao", "{q} par kuch sunao",
                     "wo sher jisme {q}", "the sher with {q}", "sher with the words {q}"],
}
HI = {
    "NextSherIntent": ["अगला", "अगला शेर", "अगला वाला", "आगे", "आगे बढ़ो", "एक और", "एक और शेर", "और सुनाओ", "कुछ और सुनाओ", "शेर सुनाओ", "next", "agla"],
    "NextGhazalIntent": ["अगली ग़ज़ल", "अगली गज़ल", "अगली ग़ज़ल सुनाओ", "दूसरी ग़ज़ल", "ग़ज़ल बदलो", "अगला एपिसोड", "next ghazal", "agli ghazal"],
    "PreviousSherIntent": ["पिछला", "पिछला शेर", "पिछला वाला", "पीछे", "वापस", "वापस जाओ", "पहले वाला", "back", "pichla"],
    "RepeatSherIntent": ["मुकर्रर", "मुकर्रर इरशाद", "मुकर्रर मुकर्रर", "दोबारा", "दोबारा सुनाओ", "फिर से", "फिर से सुनाओ", "एक बार और", "एक बार फिर", "repeat"],
    "PraiseIntent": ["वाह", "वाह वाह", "वाह वाह वाह", "वाह क्या बात है", "क्या बात है", "क्या बात", "क्या बात क्या बात", "बहुत ख़ूब", "बहुत खूब", "ख़ूब",
                     "सुभान अल्लाह", "माशा अल्लाह", "कमाल है", "कमाल", "ज़बरदस्त", "बहुत बढ़िया", "क्या कहने", "wah wah", "kya baat hai"],
    "IrshadIntent": ["इरशाद", "इरशाद इरशाद", "हाँ", "हाँ जी", "जी हाँ", "जी", "ज़रूर", "सुनाइए", "हाँ सुनाओ", "बिल्कुल", "हाँ बिल्कुल", "अर्ज़ कीजिए", "फ़रमाइए", "irshad"],
    "MeaningIntent": ["मतलब", "इसका मतलब", "मतलब बताओ", "इसका मतलब क्या है", "समझाओ", "समझाइए", "इसे समझाओ", "तशरीह", "meaning", "matlab"],
    "WhoIntent": ["किसका है", "ये किसका है", "किसका शेर है", "किस ग़ज़ल का है", "किस ग़ज़ल से है", "किसने लिखा", "किसने लिखा है", "क्या चल रहा है", "ये क्या है", "कौन सा एपिसोड है"],
    "FullGhazalIntent": ["पूरी ग़ज़ल", "पूरी गजल", "पूरी ग़ज़ल सुनाओ", "पूरी गजल सुनाओ", "ये ग़ज़ल सुनाओ", "ग़ज़ल सुनाओ", "पूरा सुनाओ", "full ghazal"],
    "ListGhazalsIntent": ["लिस्ट", "ग़ज़लों की लिस्ट", "गजलों की लिस्ट", "कौन कौन सी ग़ज़ल है", "कौन कौन सी ग़ज़लें हैं", "सारी ग़ज़लें", "सब ग़ज़लें बताओ",
                          "क्या क्या सुना सकते हो", "list"],
    "MoreIntent": ["और", "और बताओ", "और नाम", "आगे की लिस्ट", "more"],
    "PlayGhazalIntent": ["{ghazal} सुनाओ", "सुनाओ {ghazal}", "{ghazal} वाली ग़ज़ल", "ग़ज़ल {ghazal}", "{ghazal}", "{ghazal} चलाओ", "वो ग़ज़ल {ghazal}"],
    "NumberIntent": ["नंबर {num}", "{num} नंबर", "ग़ज़ल नंबर {num}", "{num} नंबर वाली", "{num}"],
    "SherOfDayIntent": ["आज का शेर", "आज का शेर सुनाओ", "आज का शेर क्या है"],
    "ListChaptersIntent": ["अध्याय", "कौन से अध्याय हैं", "अध्याय बताओ", "अध्यायों की लिस्ट", "ग़ालिब की ज़िंदगी", "क्या क्या है", "मेन्यू", "chapters", "अध्याय दिखाओ", "सारे अध्याय", "सब अध्याय दिखाओ", "browse"],
    "ChapterNameIntent": ["अध्याय {chname}", "{chname} वाला अध्याय", "{chname} का अध्याय", "{chname} चलाओ", "{chname} पर चलो", "{chname} सुनाओ", "chapter {chname}"],
    "ChapterGhazalsIntent": ["अध्याय {num} की ग़ज़लें", "अध्याय {num} दिखाओ", "अध्याय {num} की लिस्ट", "अध्याय {num} में क्या है",
                             "{chname} की ग़ज़लें", "{chname} दिखाओ", "{chname} में क्या है", "{chname} की लिस्ट"],
    "ChapterIntent": ["अध्याय {num}", "{num} अध्याय", "अध्याय नंबर {num}", "अध्याय {num} चलाओ", "chapter {num}"],
    "ReciteOnlyIntent": ["सिर्फ़ ग़ज़ल", "सिर्फ ग़ज़ल", "बिना मतलब", "बिना मतलब के", "मतलब मत बताओ", "सिर्फ़ शेर", "ghazal only"],
    "WithMeaningIntent": ["मतलब के साथ", "मतलब भी बताओ", "हर शेर का मतलब", "with meanings"],
    "TimesIntent": ["ग़ालिब का ज़माना", "ग़ालिब के बारे में", "ग़ालिब कौन थे", "उस ज़माने के बारे में", "इस अध्याय के बारे में", "कहानी बताओ", "ज़िंदगी की कहानी"],
    "MoodIntent": ["मैं {mood} हूँ", "आज मैं {mood} हूँ", "आज {mood} हूँ", "मूड {mood} है", "मेरा मूड {mood} है", "दिल {mood} है", "मेरा दिल {mood} है",
                   "कुछ {mood} सुनाओ", "{mood} शेर", "{mood} वाला शेर", "कोई {mood} शेर", "{mood} मूड", "i am {mood}"],
    "SearchIntent": ["ढूँढो {q}", "खोजो {q}", "{q} ढूँढो", "{q} पर शेर", "{q} पे शेर", "{q} पर कुछ सुनाओ", "{q} पे कुछ सुनाओ", "वो शेर जिसमें {q}",
                     "{q} के बारे में", "search {q}"],
}
NO_EXTRA = {"en": ["no", "nahi", "nahin", "na", "rehne do", "nahi chahiye", "no thanks", "not now", "abhi nahi"],
            "hi": ["नहीं", "ना", "रहने दो", "नहीं चाहिए", "अभी नहीं", "no"]}
SLOTS = {"ChapterNameIntent": [("chname", "CHAPTER")], "ChapterGhazalsIntent": [("num", "AMAZON.NUMBER"), ("chname", "CHAPTER")], "PlayGhazalIntent": [("ghazal", "GHAZAL")], "NumberIntent": [("num", "AMAZON.NUMBER")], "ChapterIntent": [("num", "AMAZON.NUMBER")], 
         "MoodIntent": [("mood", "MOOD")], "SearchIntent": [("q", "AMAZON.SearchQuery")]}
BUILTIN = ["AMAZON.CancelIntent", "AMAZON.HelpIntent", "AMAZON.StopIntent", "AMAZON.NavigateHomeIntent", "AMAZON.FallbackIntent",
           "AMAZON.PauseIntent", "AMAZON.ResumeIntent", "AMAZON.RepeatIntent", "AMAZON.NextIntent", "AMAZON.PreviousIntent",
           "AMAZON.YesIntent", "AMAZON.LoopOffIntent", "AMAZON.LoopOnIntent", "AMAZON.ShuffleOffIntent", "AMAZON.ShuffleOnIntent", "AMAZON.StartOverIntent"]
THEME = [("ishq", "इश्क़", ["इश्क", "मोहब्बत", "प्यार", "love", "romance", "ishq", "mohabbat"]), ("dard", "दर्द", ["ग़म", "गम", "उदासी", "sad", "sorrow", "pain", "dard", "gham"]),
         ("sufi", "सूफ़ी", ["ख़ुदा", "खुदा", "रूहानी", "sufi", "god", "spiritual"]), ("dilli", "दिल्ली", ["देहली", "delhi", "dilli"]),
         ("sharab", "शराब", ["मय", "साक़ी", "wine", "sharab", "saqi"]), ("zindagi", "ज़िंदगी", ["जिंदगी", "हयात", "life", "zindagi"]),
         ("intezar", "इंतज़ार", ["इंतजार", "waiting", "intezaar"]), ("umeed", "उम्मीद", ["आस", "hope", "umeed"]), ("mazah", "मज़ाक़", ["मज़ेदार", "हँसी", "funny", "humour", "witty"])]
MOOD = [
    ("dard", "sad", ["udaas", "udas", "dukhi", "upset", "low", "down", "depressed", "gham mein", "उदास", "दुखी", "ग़मगीन", "परेशान", "sad sad"]),
    ("bewafai", "heartbroken", ["dil toota", "toota hua", "dhokha khaya", "betrayed", "cheated", "bewafai", "दिल टूटा", "टूटा हुआ", "धोखा खाया", "बेवफ़ाई"]),
    ("ishq", "romantic", ["in love", "pyaar mein", "ishq mein", "loving", "romance", "प्यार में", "इश्क़ में", "रोमांटिक", "आशिक़ाना"]),
    ("yaad", "missing someone", ["nostalgic", "yaad aa rahi", "kisi ki yaad mein", "याद में", "किसी की याद"]),
    ("tanhai", "lonely", ["alone", "akela", "akeli", "tanha", "अकेला", "अकेली", "तन्हा"]),
    ("umeed", "hopeful", ["motivated", "inspired", "positive", "हौसले में", "उम्मीद में", "मोटिवेटेड"]),
    ("mazah", "happy", ["khush", "cheerful", "mast", "funny", "witty", "good mood", "ख़ुश", "खुश", "मस्त", "मज़ेदार"]),
    ("sufi", "spiritual", ["peaceful", "sukoon", "calm", "ruhani", "रूहानी", "सुकून में", "शांत"]),
    ("zindagi", "philosophical", ["thoughtful", "deep", "soch mein", "सोच में", "गहरा"]),
    ("intezar", "waiting", ["impatient", "intezaar mein", "इंतज़ार में"]),
]
CHAPTER_EN = [("1", "agra to delhi", ["agra", "agra se dilli", "childhood", "early years", "bachpan", "the first chapter"]),
    ("2", "bedil's shadow", ["bedil", "bedil ka saya", "bedil ka saaya", "young ghalib"]),
    ("3", "the calcutta journey", ["calcutta", "kolkata", "calcutta journey", "calcutta ka safar", "kalkatta", "the journey"]),
    ("4", "debts losses prison", ["debts", "prison", "jail", "qaid", "qarz", "karz", "losses", "debts losses and prison", "the prison years"]),
    ("5", "zafar's court", ["zafar", "bahadur shah zafar", "darbar", "the court", "zafar ka darbar", "the mughal court", "red fort"]),
    ("6", "eighteen fifty seven", ["1857", "the mutiny", "ghadar", "gadar", "the revolt", "the uprising", "eighteen fifty-seven"]),
    ("7", "the last years", ["last years", "old age", "the end", "aakhri baras", "akhri saal", "final years", "the last chapter"])]
CHAPTER_HI = [("1", "आगरा से दिल्ली", ["आगरा", "बचपन", "शुरुआत", "पहला अध्याय", "agra"]),
    ("2", "बेदिल का साया", ["बेदिल", "जवानी", "bedil"]),
    ("3", "कलकत्ते का सफ़र", ["कलकत्ता", "कोलकाता", "कलकत्ते", "सफ़र", "calcutta"]),
    ("4", "क़र्ज़ ग़म और क़ैद", ["क़ैद", "कैद", "जेल", "क़र्ज़", "कर्ज़", "कर्ज", "prison"]),
    ("5", "ज़फ़र का दरबार", ["ज़फ़र", "जफर", "बहादुर शाह ज़फ़र", "दरबार", "लाल क़िला", "zafar"]),
    ("6", "अठारह सौ सत्तावन", ["1857", "ग़दर", "गदर", "सत्तावन", "बग़ावत"]),
    ("7", "आख़िरी बरस", ["आख़िरी साल", "आखिरी बरस", "बुढ़ापा", "आख़िरी अध्याय", "अंत"])]
POET = [("ghalib", "ग़ालिब", ["गालिब", "मिर्ज़ा ग़ालिब", "असद", "Ghalib", "Mirza Ghalib"]), ("mir", "मीर", ["मीर तक़ी मीर", "Mir", "Meer", "Mir Taqi Mir"])]


def model(lang, invocation, phrases, ghazal_values, chapters):
    intents = []
    # a phrase belongs to one intent only (the first that lists it); a name to one ghazal only
    used = set()
    for name in list(phrases):
        phrases[name] = [x for x in phrases[name] if not (x.lower() in used or used.add(x.lower()))]
    seen = set()
    for v in ghazal_values:
        keep = []
        for x in [v["name"]["value"]] + v["name"].get("synonyms", []):
            if x.lower() not in seen: seen.add(x.lower()); keep.append(x)
        v["name"]["value"], v["name"]["synonyms"] = (keep[0], keep[1:]) if keep else (v["id"], [])
    for name, samples in phrases.items():
        it = {"name": name, "samples": samples}
        if name in SLOTS:
            it["slots"] = [{"name": n, "type": t} for n, t in SLOTS[name]]
        intents.append(it)
    for b in BUILTIN:
        intents.append({"name": b, "samples": []})
    intents.append({"name": "AMAZON.NoIntent", "samples": [s for s in NO_EXTRA[lang] if s not in ("no",)]})
    def vals(rows):
        return [{"id": i, "name": {"value": v, "synonyms": syn}} for i, v, syn in rows]
    return {"interactionModel": {"languageModel": {"invocationName": invocation, "intents": intents, "types": [
        {"name": "GHAZAL", "values": ghazal_values}, {"name": "THEME", "values": vals(THEME)}, {"name": "POET", "values": vals(POET)}, {"name": "MOOD", "values": vals(MOOD)}, {"name": "CHAPTER", "values": vals(chapters)}]}}}


def main(slots, out):
    s = json.load(open(slots))
    json.dump(model("en", "ghalib zinda hai", EN, s["en"], CHAPTER_EN), open(f"{out}/en-IN.json", "w"), ensure_ascii=False, indent=2)
    json.dump(model("hi", "गालिब जिंदा है", HI, s["hi"], CHAPTER_HI), open(f"{out}/hi-IN.json", "w"), ensure_ascii=False, indent=2)
    print("written")


if __name__ == "__main__":
    main(*sys.argv[1:3])
