"""Check that the Alexa clips sound the same as the OTT episode.
Usage: python3 check_vs_ott.py <ott_audio.m4a> <clips/ghalib/Exxx>  -> JSON per clip; any diff_spans = Alexa differs from OTT.
Get the OTT audio from the Stream HLS audio rendition of the 16:9 video. Run after every batch of pronunciation fixes."""
# cmp_ep.py OTT_AUDIO CLIPDIR -> JSON: each Alexa clip located in the OTT audio, then compared waveform-by-waveform in 0.25 s windows.
# Same recording -> correlation ~0.9+ (codecs/loudness aside); a re-voiced line -> near 0.
import sys, os, json, subprocess, numpy as np
from scipy.signal import fftconvolve
SR = 8000
def load(f):
    b = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-af', 'highpass=f=100', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.float32).copy()
def locate(O, probe):
    cc = fftconvolve(O, probe[::-1], mode='valid')
    c2 = np.concatenate([[0], np.cumsum(O.astype(np.float64) ** 2)]); n = len(probe)
    e = np.sqrt(np.maximum(c2[n:] - c2[:-n], 0)) * np.linalg.norm(probe); e = np.maximum(e, np.linalg.norm(probe) ** 2 * 0.05)
    r = cc / e; k = int(np.argmax(r)); return k, float(r[k])
def wcorr(x, y, maxlag=24):
    best = 0
    for L in range(-maxlag, maxlag + 1, 2):
        a = x[max(0, L): len(x) + min(0, L)]; b = y[max(0, -L): len(y) + min(0, -L)]
        c = float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)); best = max(best, c)
    return best
ott_f, cdir = sys.argv[1], sys.argv[2]
O = load(ott_f); rep = []
for fn in sorted(os.listdir(cdir)):
    if not fn.endswith('.alexa.mp3') or fn.startswith('full'): continue
    C = load(os.path.join(cdir, fn))
    if len(C) < SR: continue
    a = max(0, len(C) // 2 - 2 * SR); probe = C[a:a + 4 * SR]
    k, conf = locate(O, probe); s0 = k - a; start = s0 / SR
    if s0 < 0 or s0 + len(C) > len(O): rep.append({'clip': fn, 'start': round(start, 2), 'conf': round(conf, 3), 'note': 'clip runs past the OTT audio'}); continue
    seg = O[s0:s0 + len(C)]; W = SR // 4; diffs = []; sims = []
    for i in range(int(0.4 * SR), len(C) - int(0.4 * SR) - W, W):      # skip the fades
        x, y = C[i:i + W], seg[i:i + W]
        if np.sqrt((x ** 2).mean()) < 0.01: continue                     # silence
        s = wcorr(x, y); sims.append(s)
        if s < 0.5: diffs.append(round(start + i / SR, 2))
    # merge flagged windows into spans
    spans = []
    for t in diffs:
        if spans and t - spans[-1][1] <= 0.6: spans[-1][1] = t + 0.25
        else: spans.append([t, t + 0.25])
    spans = [[round(a, 2), round(b, 2)] for a, b in spans if b - a >= 0.5]
    rep.append({'clip': fn, 'start': round(start, 2), 'dur': round(len(C) / SR, 1), 'conf': round(conf, 3),
                'median': round(float(np.median(sims)), 3) if sims else None, 'diff_spans': spans})
fp = os.path.join(cdir, 'full.alexa.mp3')
if os.path.exists(fp):
    Fu = load(fp)
    for fn in sorted(os.listdir(cdir)):
        if not fn.endswith('-r.alexa.mp3'): continue
        C = load(os.path.join(cdir, fn)); a = max(0, len(C) // 2 - 2 * SR); probe = C[a:a + 4 * SR]
        k, conf = locate(Fu, probe); s0 = k - a
        seg = Fu[max(0, s0):s0 + len(C)]; L = min(len(seg), len(C)); W = SR // 4; bad = []
        for i in range(int(0.4 * SR), L - int(0.4 * SR) - W, W):
            x, y = C[i:i + W], seg[i:i + W]
            if np.sqrt((x ** 2).mean()) < 0.01: continue
            if wcorr(x, y) < 0.5: bad.append(round(i / SR, 2))
        rep.append({'clip': 'full vs ' + fn, 'conf': round(conf, 3), 'diff_spans': [[b, b + 0.25] for b in bad] if len(bad) >= 2 else []})
print(json.dumps(rep, ensure_ascii=False))
