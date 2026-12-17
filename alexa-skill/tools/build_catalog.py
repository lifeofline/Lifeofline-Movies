"""Build the Shayar catalogue the Alexa skill reads, from the clip cutter's catalog-parts.json.

For each ghazal it also makes one full-recitation clip (all shers back to back) so the skill can
play "the whole ghazal" inside the conversation, and a romanised first line so listeners can ask
for a ghazal by its opening words.

Usage: python3 build_catalog.py <clips_root> <catalog-parts.json> <out_catalog.json> <out_slots.json>
"""
import hashlib, json, os, subprocess, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from themes import tag

V = {"अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऋ": "ri"}
M = {"ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ृ": "ri", "ॅ": "e", "ॉ": "o"}
C = {"क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n", "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
     "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n", "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
     "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh",
     "ष": "sh", "स": "s", "ह": "h", "क़": "q", "ख़": "kh", "ग़": "gh", "ज़": "z", "फ़": "f", "ड़": "d", "ढ़": "rh"}


def roman(text):
    t = unicodedata.normalize("NFC", text)
    out, i = [], 0
    while i < len(t):
        ch = t[i]
        nxt = t[i + 1] if i + 1 < len(t) else ""
        if nxt == "़" and ch + nxt in C:
            ch, i = ch + nxt, i + 1
            nxt = t[i + 1] if i + 1 < len(t) else ""
        if ch in C:
            out.append(C[ch])
            if nxt in M:
                out.append(M[nxt]); i += 1
            elif nxt == "्":
                i += 1
            elif nxt and "ऀ" <= nxt <= "ॿ":
                out.append("a")  # inherent vowel inside a word; none at the end of a word
        elif ch in V:
            out.append(V[ch])
        elif ch in "ंँ":
            out.append("n")
        elif ch in "ःऽ'":
            pass
        elif ch == "-":
            out.append(" ")
        else:
            out.append(ch)
        i += 1
    r = " ".join("".join(out).split())
    # the plain spelling people type and Alexa hears: "kya", "nadan", "ummid"
    return r.replace("aa", "a").replace("ee", "i").replace("oo", "u")


def main(root, parts, out_cat, out_slots):
    shers = json.load(open(parts))
    by = {}
    for s in shers:
        for k in ("r", "m"):
            if s.get(k) and not s[k].endswith(".mp3"):
                s[k] += ".alexa.mp3"
        by.setdefault(s["ghazalId"], []).append(s)
    for s in shers:
        s["roman"] = " / ".join(roman(l) for l in s["text"].split("\n"))
        s["themes"] = tag(s["text"])
    ghazals = []
    fsp = os.path.join(root, "fullsrc.json")
    fullsrc = json.load(open(fsp)) if os.path.exists(fsp) else {}
    for gid, ss in by.items():
        ss.sort(key=lambda s: s["n"])
        first = ss[0]["text"].split("\n")[0]
        folder = os.path.dirname(ss[0]["r"])
        full = f"{folder}/full.alexa.mp3"
        dst = os.path.join(root, full)
        # rebuild the full track whenever its sher recitations change (a re-cut after a pronunciation fix),
        # not only when it is missing: fullsrc.json keeps a fingerprint of the clips each full track was made from
        src = hashlib.sha1(b"".join(open(os.path.join(root, s["r"]), "rb").read() for s in ss)).hexdigest()
        if not os.path.exists(dst) or fullsrc.get(gid) not in (None, src):
            # recitations back to back with a short breath between them
            inputs, filt = [], []
            for j, s in enumerate(ss):
                inputs += ["-i", os.path.join(root, s["r"])]
                filt.append(f"[{j}:a]apad=pad_dur=1.0[a{j}]")
            concat = "".join(f"[a{j}]" for j in range(len(ss))) + f"concat=n={len(ss)}:v=0:a=1[out]"
            subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt + [concat]),
                            "-map", "[out]", "-ac", "1", "-ar", "24000", "-b:a", "48k", dst], check=True)
        fullsrc[gid] = src
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst],
                                   capture_output=True, text=True).stdout.strip())
        g = ss[0]
        ghazals.append({"id": gid, "poet": g["poet"], "name": g["ghazal"], "nameHi": first, "roman": roman(first),
                        "ep": g["ep"], "famous": bool(g.get("famous")), "shers": len(ss), "full": full, "fullDur": round(dur, 1)})
    json.dump(fullsrc, open(fsp, "w"), indent=0, sort_keys=True)
    ghazals.sort(key=lambda g: (not g["famous"], g["ep"]))
    cat = {"base": "https://movies.lifeofline.com/shayar/clips/", "version": "2", "ghazals": ghazals, "shers": shers}
    json.dump(cat, open(out_cat, "w"), ensure_ascii=False, indent=1)
    # slot values for the voice models: every ghazal by name, Hindi opening line and roman opening line
    en, hi = [], []
    for g in ghazals:
        syn = list(dict.fromkeys([g["roman"], g["roman"].replace("-", " "), g["name"].replace("-", " ")]))
        en.append({"id": g["id"], "name": {"value": g["name"].replace("-", " "), "synonyms": [x for x in syn if x != g["name"].replace("-", " ")]}})
        hi.append({"id": g["id"], "name": {"value": g["nameHi"].replace("-", " "), "synonyms": [g["name"].replace("-", " "), g["roman"]]}})
    json.dump({"en": en, "hi": hi}, open(out_slots, "w"), ensure_ascii=False, indent=1)
    print(len(ghazals), "ghazals,", len(shers), "shers")


if __name__ == "__main__":
    main(*sys.argv[1:5])
