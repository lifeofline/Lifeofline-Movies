"""Catalogue v4 for Ghalib Zinda Hai on Alexa: every ghazal placed in Ghalib's life (the OTT episode number, chapter and
year), with a picture for the screen, the 7 chapters with their story in Hindi and English, and milestones of his times.
Usage: python3 build_v4.py <clips_root> <parts_dir> <ghalib_data.json> <ghalib_plan.json> <out_catalog.json> <out_slots.json>
"""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_catalog

SITE = "https://movies.lifeofline.com/"
CH_HI = {
    1: "1797 में आगरे में पैदा हुए असदुल्लाह ख़ाँ पाँच बरस की उम्र में यतीम हो गए। बचपन से शेर कहने लगे। तेरह बरस में शादी हुई, दिल्ली आ गए, और नौजवान शायर 'असद' ने अपनी पहली, चमकदार और मुश्किल ग़ज़लें कहीं।",
    2: "नौजवान असद फ़ारसी के उस्ताद बेदिल के साये में लिखते हैं: पेचीदा तस्वीरें, अनोखे इस्तिआरे, ऐसे शेर जिन पर आलिम भी अटक जाएँ। दोस्त कहते हैं, सीधा लिखो। धीरे धीरे वो अपनी आवाज़ पाते हैं, और नया तख़ल्लुस: ग़ालिब।",
    3: "ख़ानदानी पेंशन बंद हुई, तो ग़ालिब लखनऊ और बनारस होते हुए अपना मुक़दमा लड़ने कलकत्ते पहुँचे। मुक़दमा हार गए, पर इस सफ़र ने उनकी आँखें खोल दीं, और उनकी ग़ज़लें और गहरी, और हल्की हो गईं।",
    4: "दिल्ली लौटकर क़र्ज़ और शराब पर गुज़र। सातों बच्चे बचपन में ही चल बसे, और 1847 में जुए के इल्ज़ाम में क़ैद हुई। इसी ग़म से उनके कई सबसे मशहूर शेर निकले।",
    5: "आख़िरी मुग़ल बादशाह बहादुर शाह ज़फ़र ने ग़ालिब को दरबारी शायर और तारीख़-नवीस बनाया। लाल क़िले के मुशायरे, ज़ौक़ से मुक़ाबला, और मुग़ल दिल्ली के आख़िरी रौशन बरस।",
    6: "बग़ावत दिल्ली तक पहुँची। शहर उजड़ा, दोस्त मारे गए या क़ैद हुए, बादशाह जलावतन हुए। ग़ालिब घर में रहे और ख़त लिखते रहे: एक शहर की मौत का सबसे सच्चा बयान।",
    7: "बूढ़े, बीमार, आँखें और कान जवाब दे रहे, फिर भी ग़ालिब दोस्तों को मज़ाक़ और दर्द से भरे ख़त लिखते रहे। फ़रवरी 1869 में दिल्ली में इंतक़ाल हुआ, और निज़ामुद्दीन के पास दफ़्न हुए।",
}


def main(root, parts_dir, data_json, plan_json, out_cat, out_slots):
    D = json.load(open(data_json)); P = json.load(open(plan_json))["episodes"]
    fam = {x["from"]: x["n"] for x in P if x.get("from")}
    byn = {x["n"]: x for x in P}
    year = {t["n"]: t.get("y0") for t in D["times"]}
    parts = []
    for f in sorted(glob.glob(os.path.join(parts_dir, "*.json"))):
        parts += json.load(open(f))
    tmp = "/tmp/_parts_all.json"; json.dump(parts, open(tmp, "w"), ensure_ascii=False)
    build_catalog.main(root, tmp, out_cat, "/tmp/_slots_unused.json")
    c = json.load(open(out_cat))
    # place every ghazal at its episode in the OTT series (famous episodes sit inside the life story)
    def ott(key):
        return fam[int(key[1:])] if len(key) == 3 else int(key[1:])
    pics = D["pictures"]
    for g in c["ghazals"]:
        key = g["id"].split("-", 1)[1]; n = ott(key); e = byn.get(n, {})
        g["key"] = key; g["ep"] = n; g["ch"] = e.get("chapter"); g["year"] = year.get(n)
        g["title"] = e.get("name") or g["name"]
        # its own picture, else the period picture used nearest to this episode in the series
        cand = [(min(abs(e2 - n) for e2 in p["eps"]), p["id"]) for p in pics if p["eps"] and p["grp"] not in ("People",)]
        best = min(cand) if cand else None
        g["pic"] = SITE + f"series/ghalib/pics/{best[1]}.jpg" if best and best[0] <= 6 else SITE + f"series/ghalib/ch{g['ch']}.jpg"
        # the episode's own opening from the series (Ghalib introduces the ghazal), when cut
        if os.path.exists(os.path.join(root, "ghalib", key, "intro.alexa.mp3")):
            g["intro"] = f"ghalib/{key}/intro.alexa.mp3"
    epOf = {g["id"]: g["ep"] for g in c["ghazals"]}
    for s in c["shers"]:
        s["ep"] = epOf[s["ghazalId"]]
    c["ghazals"].sort(key=lambda g: g["ep"])
    chapters = []
    for k, v in sorted(D["chapters"].items(), key=lambda kv: int(kv[0])):
        n = int(k)
        chapters.append({"n": n, "en": v["en"], "hi": v["dev"], "yrs": v["yrs"], "textEn": v["text"], "textHi": CH_HI[n], "img": SITE + v["img"],
                         "ghazals": [g["id"] for g in c["ghazals"] if g["ch"] == n],
                         "life": [{"y": m["y"], "en": m["t"], "hi": m.get("t_hi", "")} for m in D["milestones"] if m["ch"] == n]})
    for ch in chapters:  # Ghalib's own chapter openings from the series
        if os.path.exists(os.path.join(root, "ghalib", "chapters", f"c{ch['n']}.alexa.mp3")):
            ch["open"] = f"ghalib/chapters/c{ch['n']}.alexa.mp3"
    if os.path.exists(os.path.join(root, "ghalib", "chapters", "c8.alexa.mp3")):
        c["finale"] = "ghalib/chapters/c8.alexa.mp3"
    c["chapters"] = chapters; c["version"] = "4"
    json.dump(c, open(out_cat, "w"), ensure_ascii=False, indent=1)
    # names the voice models should know: the episode title and the ghazal's opening line
    en, hi = [], []
    for g in c["ghazals"]:
        t = g["title"].replace("-", " "); syn = list(dict.fromkeys([g["roman"], g["name"].replace("-", " ")]))
        en.append({"id": g["id"], "name": {"value": t, "synonyms": [x for x in syn if x and x.lower() != t.lower()][:5]}})
        hi.append({"id": g["id"], "name": {"value": g["nameHi"].replace("-", " "), "synonyms": [t, g["roman"]]}})
    json.dump({"en": en, "hi": hi}, open(out_slots, "w"), ensure_ascii=False, indent=1)
    print(len(c["ghazals"]), "ghazals;", len(c["shers"]), "shers;", [(x["n"], len(x["ghazals"])) for x in chapters])


if __name__ == "__main__":
    main(*sys.argv[1:7])
