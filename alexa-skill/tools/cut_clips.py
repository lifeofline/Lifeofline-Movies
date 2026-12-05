"""Cut Ghalib episodes into per-sher clips for Shayar (Alexa, phone, box) and write the catalogue.

Usage: python3 cut_clips.py <episodes_dir> <timings_dir> <ghalib_plan.json> <out_dir> [episode numbers...]
- Famous episodes (folder 'E01 - …') use Sher timings/epNN-ghazal-XXX.json.
- Lineup episodes (folder 'E001 - …') use the shers in OTT/ghalib_plan.json.
Each sher gives two clips: s<k>-r (recitation, t→e) and s<k>-m (what follows until the next sher).
Boundaries are moved into the nearest pause. Two copies: phone/box (64 kbps, 44.1 kHz) and Alexa (48 kbps, 24 kHz).
"""
import json, os, re, subprocess, sys, glob

def sil(w):
    o = subprocess.run(['ffmpeg', '-i', w, '-af', 'silencedetect=noise=-35dB:d=0.4', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; e = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)]
    return list(zip(s, e))

def snap(t, S):
    best = None
    for a, b in S:
        m = (a + b) / 2
        if abs(m - t) < 1.6 and (best is None or abs(m - t) < abs(best - t)): best = m
    return best if best is not None else t

def dur(w): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', w], capture_output=True, text=True).stdout)

def last_speech_end(S, d):
    # end of the last spoken stretch before the closing music: the start of the last long pause (>2.5 s) in the final 40 s
    long = [a for a, b in S if b - a > 2.5 and a > d - 40]
    return long[-1] if long else d - 12

def cut(w, s0, s1, out):
    for path, args in [(out + '.mp3', ['-ar', '44100', '-b:a', '64k']), (out + '.alexa.mp3', ['-ar', '24000', '-b:a', '48k'])]:
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{s0:.2f}', '-to', f'{s1:.2f}', '-i', w, '-af',
                        f'loudnorm=I=-16:TP=-1.5,afade=t=in:d=0.25,afade=t=out:st={max(0, s1 - s0 - 0.35):.2f}:d=0.35', '-ac', '1'] + args + [path], check=True)

def main(epdir, tdir, plan, out, only):
    P = json.load(open(plan))['episodes']
    jobs = []
    for f in sorted(glob.glob(os.path.join(tdir, 'ep*-ghazal-*.json'))):
        n = int(re.search(r'ep(\d+)', f).group(1)); jobs.append((f'E{n:02d}', n, json.load(open(f)), True))
    for e in P:
        if e.get('shers') and not e.get('from'): jobs.append((f'E{e["n"]:03d}', e['n'], e['shers'], False))
    cat = []
    for key, n, shers, famous in jobs:
        if only and key not in only: continue
        mp4 = glob.glob(os.path.join(epdir, f'{key} - *', '*16x9*.mp4'))
        if not mp4: print('missing video', key); continue
        name = os.path.basename(os.path.dirname(mp4[0])).split(' - ', 1)[1]
        wav = f'/tmp/{key}.wav'; subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp4[0], '-vn', '-ac', '1', '-ar', '44100', wav], check=True)
        S, d = sil(wav), dur(wav); od = os.path.join(out, 'ghalib', key); os.makedirs(od, exist_ok=True)
        for i, x in enumerate(shers):
            a, b = snap(x['t'], S), snap(x['e'], S)
            c = snap(shers[i + 1]['t'], S) if i + 1 < len(shers) else last_speech_end(S, d)
            rec = {'id': f'ghalib-{key}-s{i + 1}', 'poet': 'ghalib', 'poetEn': 'Ghalib', 'poetHi': 'ग़ालिब', 'ghazalId': f'ghalib-{key}', 'ghazal': name,
                   'ep': n, 'n': i + 1, 'famous': famous, 'text': x['text'], 'themes': []}
            cut(wav, a, b, os.path.join(od, f's{i + 1}-r')); rec['r'] = f'ghalib/{key}/s{i + 1}-r'; rec['rDur'] = round(b - a, 1)
            if c - b > 3: cut(wav, b, c, os.path.join(od, f's{i + 1}-m')); rec['m'] = f'ghalib/{key}/s{i + 1}-m'; rec['mDur'] = round(c - b, 1)
            cat.append(rec)
        os.remove(wav); print(key, len(shers), 'shers', flush=True)
        # one parts file per episode, so batches can run separately and be merged later
        os.makedirs(os.path.join(out, 'parts'), exist_ok=True)
        json.dump([r for r in cat if r['ghazalId'] == f'ghalib-{key}'], open(os.path.join(out, 'parts', f'{key}.json'), 'w'), ensure_ascii=False)

if __name__ == '__main__': main(*sys.argv[1:5], set(sys.argv[5:]))
