# Trilingual captions (Devanagari + Urdu + English) on finished Ghalib Zinda Hai episodes, both formats.
# usage: python3 tri.py episode.json   (episode.json: {wide, tall, out_wide, out_tall, title_ur, shers:[{t,e,ur:[l1,l2]}], ov_dir})
# Pass 1 reads the 16:9 master to learn, frame by frame, when each caption line is on screen (clean dark backgrounds).
# Pass 2 draws Urdu under the Devanagari in both formats, moving the English down to make room.
import sys, json, subprocess, numpy as np
from PIL import Image, ImageFilter
import os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from skel import sk_d, sk_u
RULE_W = os.environ.get('GZ_RULE_W') == '1'
EBW = int(os.environ.get('GZ_EBOT_W', 734)); EBT = int(os.environ.get('GZ_EBOT_T', 1668))   # bottom of the English block (old series: 3-line English)
FPS = 25; HERE = os.path.dirname(os.path.abspath(__file__))
J = json.load(open(f'{HERE}/rekhta_eps.json')); MT = json.load(open(f'{HERE}/matched.json')); FO = json.load(open(f'{HERE}/folders.json'))
DOC = sys.argv[1]; E = next(e for e in J['eps'] if e['id'] == DOC)
folder = json.load(open(f'{HERE}/docfolder.json'))[DOC]
SRC = os.environ.get('GZ_SRC', '/mnt/user-data/uploads/Ghalib Zinda Hai/Episodes') + '/' + folder + '/'
OUT = f'{HERE}/out/{DOC}'; os.makedirs(OUT + '/ov', exist_ok=True)
shers = [{'t': float(s['t']), 'e': float(s['e']), 'ur': m['ur'], 'text': s['text'], 'i': m['i']} for s, m in zip(E['shers'], MT[DOC]) if m and m['score'] >= 0.45]
EP = {'wide': SRC + FO[folder]['w'][0], 'tall': SRC + FO[folder]['t'][0], 'out_wide': OUT + '/w.mp4', 'out_tall': OUT + '/t.mp4', 'ov_dir': OUT + '/ov', 'shers': shers}
def ov(name, maxh):
    im = Image.open(f"{EP['ov_dir']}/{name}.png").convert('RGBA')
    a = np.asarray(im)[..., 3]; r = np.where(a.max(1) > 8)[0]; c = np.where(a.max(0) > 8)[0]
    im = im.crop((c.min() - 4, r.min() - 4, c.max() + 5, r.max() + 5))
    if im.height > maxh: im = im.resize((round(im.width * maxh / im.height), maxh), Image.LANCZOS)
    x = np.asarray(im).astype(np.float32) / 255
    return x[..., :3] * 255, x[..., 3:]
def fill(f, x0, x1, y0, y1):
    top = f[y0-3:y0, x0:x1].astype(np.float32).mean(0); bot = f[y1:y1+3, x0:x1].astype(np.float32).mean(0)
    w = np.linspace(0, 1, y1 - y0, dtype=np.float32)[:, None, None]
    return top[None] * (1 - w) + bot[None] * w
def raw(g, x0, x1, y0, y1):  # brightest text above the local background
    top = g[y0-7:y0-4, x0:x1].mean(0); bot = g[y1+4:y1+7, x0:x1].mean(0)
    w = np.linspace(0, 1, y1 - y0)[:, None]; return float(np.percentile(g[y0:y1, x0:x1] - (top * (1 - w) + bot * w), 99.7))
def paste(out, o, cx, cy, a):
    if a <= 0.003: return
    rgb, oa = o; h, w = oa.shape[:2]; x = round(cx - w / 2); y = round(cy - h / 2)
    k = oa * a; out[y:y+h, x:x+w] = out[y:y+h, x:x+w] * (1 - k) + rgb * k
def move(f, out, x0, x1, y0, y1, dy, g, oldfill=None):
    """move the letters (not the picture) in rows y0..y1 by dy, blended in by g (0..1)"""
    if g <= 0.003: return
    old = fill(f, x0, x1, y0, y1) if oldfill is None else oldfill
    txt = f[y0:y1, x0:x1].astype(np.float32) - old
    m = (txt.mean(2) > 22).astype(np.float32)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)[..., None] / 255
    txt = np.maximum(txt * m, -40)
    src = out[y0:y1, x0:x1].copy(); out[y0:y1, x0:x1] = src * (1 - g) + old * g
    d0, d1 = max(y0 + dy, 0), min(y1 + dy, out.shape[0]); seg = out[d0:d1, x0:x1].copy()
    out[d0:d1, x0:x1] = seg * (1 - g) + np.clip(seg + txt[d0 - y0 - dy:d1 - y0 - dy], 0, 255) * g
def lettermask(f, x0, x1, y0, y1):
    """burned-in caption letters in rows y0..y1, grown to cover their drop shadow"""
    blk = f[y0:y1, x0:x1].astype(np.float32); g = blk.mean(2)
    loc = np.asarray(Image.fromarray(g.clip(0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    m = ((g - loc) > 30) & (blk.max(2) > 140)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)[..., None] / 255
    return np.clip(m * 1.4, 0, 1)
def bgfill(f, m, x0, x1, y0, y1, pad=40):
    """soft picture under the letters from the pixels around them (normalised blur)"""
    import cv2
    Y0, Y1 = max(y0 - pad, 0), min(y1 + pad, f.shape[0])
    blk = f[Y0:Y1, x0:x1].astype(np.float32)
    w = np.zeros(blk.shape[:2], np.float32) + 1; w[y0 - Y0:y1 - Y0] = 1 - m[..., 0]
    num = cv2.GaussianBlur(blk * w[..., None], (0, 0), 14); den = cv2.GaussianBlur(w, (0, 0), 14)[..., None]
    return (num / np.maximum(den, 1e-3))[y0 - Y0:y1 - Y0]
LYR = {}
def layer(src, W, H, k, x0, x1, y0, y1, key):
    """the caption letters of one line, taken once from the frame where they are brightest: colour, erase region m, letter alpha a"""
    if key not in LYR:
        bts = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(k / FPS), '-i', src, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        fp = np.frombuffer(bts, np.uint8).reshape(H, W, 3)
        m = lettermask(fp, x0, x1, y0, y1); bp = bgfill(fp, m, x0, x1, y0, y1)
        blk = fp[y0:y1, x0:x1].astype(np.float32); g = blk.mean(2)
        loc = np.asarray(Image.fromarray(g.clip(0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
        core = ((g - loc) > 30) & (blk.max(2) > 140)
        core = np.asarray(Image.fromarray((core * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255
        shad = np.clip((bp.mean(2) - g - 4) / 16, 0, 1) * (m[..., 0] > 0.5)
        al = np.clip(np.maximum(core * 1.3, shad * 0.85), 0, 1)[..., None]
        ae = np.asarray(Image.fromarray((np.clip(al[..., 0] * 2, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)[..., None] / 255
        co = np.asarray(Image.fromarray((np.clip(core * 1.3, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1))).astype(np.float32)[..., None] / 255
        LYR[key] = (blk, m, al, ae, co)
    return LYR[key]
def lift(f, out, x0, x1, y0, y1, L):
    """take one caption line out of its old place; returns how visible it was in this frame (0..1), measured from its own letters"""
    blk, m, al, ae, co = L
    bc = bgfill(f, m, x0, x1, y0, y1); d = blk - bc
    w = ((al[..., 0] > 0.6) & (np.abs(d).mean(2) > 40)).astype(np.float32)[..., None]
    if w.sum() < 50: return 0.0
    cur = f[y0:y1, x0:x1].astype(np.float32) - bc
    p = float(np.clip((cur * d * w).sum() / max((d * d * w).sum(), 1), 0, 1))
    if p < 0.06: return 0.0
    q = np.clip(min(1.0, 4.0 * p) * co + min(1.0, 2.0 * p) * np.clip((ae - co) * 1.6, 0, 1), 0, 1)   # letters, rim and shadow -> the picture around them
    out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - q) + bc * q
    return p
def drop(out, x0, x1, y0, y1, dy, p, L):
    """put that line down dy pixels away, at the same visibility"""
    if p <= 0.003: return
    blk, m, al, ae, co = L
    d0, d1 = max(y0 + dy, 0), min(y1 + dy, out.shape[0]); s0 = d0 - y0 - dy; s1 = s0 + (d1 - d0)
    k = p * al[s0:s1]; out[d0:d1, x0:x1] = out[d0:d1, x0:x1] * (1 - k) + blk[s0:s1] * k
def vis(k, col, pk):
    return float(np.clip((M[k, col] - 12) / max(M[pk, col] - 12, 20), 0, 1))
def dec(path, W, H, fmt='rgb24'):
    n = W * H * (3 if fmt == 'rgb24' else 1)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', fmt, '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(n)
        if len(b) < n: return
        yield np.frombuffer(b, np.uint8).reshape((H, W, 3) if fmt == 'rgb24' else (H, W))
# ---- pass 1: visibility per frame from the 16:9 master
MC = OUT + '/M.npy'
M = list(np.load(MC)) if os.path.exists(MC) else []
for g in ([] if M else dec(EP['wide'], 1920, 1080, 'gray')):
    g = g.astype(np.float32)
    panel = float(np.median(g[180:300, 1500:1800])) < 45 and float(np.median(g[180:300, 1000:1200])) < 45 and float(g[180:300, 1500:1800].std()) < 1.5 and float(g[180:300, 1000:1200].std()) < 1.5   # the portrait panel is flat; a dark painting is not
    M.append([panel, raw(g, 900, 1800, 389, 478), raw(g, 480, 1440, 762, 831), raw(g, 500, 1420, 842, 918), raw(g, 270, 1650, 940, 975),
              raw(g, 866, 1831, 395, 453), raw(g, 866, 1831, 490, 554), raw(g, 866, 1831, 634, 721),
              raw(g, 696, 1222, 306, 383), float(np.median(g[200:900, 100:700])) < 30])
M = np.array(M, np.float32); n = len(M)
if not os.path.exists(MC): np.save(MC, M)
T = np.arange(n) / FPS
sher_on = np.zeros(n, bool)
for s in EP['shers']: sher_on |= (T >= s['t'] - 1.5) & (T <= s['e'] + 1.5)
def norm(col, mask, pc=90, floor=40):
    v = M[:, col]; ref = np.percentile(v[mask], pc) if mask.any() else 200
    return np.clip((v - 12) / max(ref - 12, floor), 0, 1) * mask
panel = M[:, 0] > 0.5
title_mask = panel & ~sher_on & ~(M[:, 9] > 0.5)   # not on the end credits
pm, qm = sher_on & ~panel, sher_on & panel   # shers over paintings / shers beside the lip-synced portrait (dark panel)
last_e = max(x['e'] for x in EP['shers']) if EP['shers'] else 0
cred_mask = (M[:, 9] > 0.5) & (T > last_e + 2) & ~panel
old_cred = cred_mask.any() and np.percentile(M[cred_mask, 8], 95) > 120   # older episodes show the Hindi title in the credits
cred_mask[:] = False   # credits left as they are
Araw = {k_: np.convolve(norm(c_, sher_on | panel, 90), np.ones(5) / 5, 'same') for k_, c_ in (('d1', 2), ('d2', 3), ('en', 4), ('q1', 5), ('q2', 6), ('qe', 7))}
A = {'cred': norm(8, cred_mask, 95, 120), 'title': norm(1, title_mask, 99, 120), 'd1': norm(2, pm), 'd2': norm(3, pm), 'en': norm(4, pm), 'q1': norm(5, qm), 'q2': norm(6, qm), 'qe': norm(7, qm)}
env = np.zeros(n, np.float32)  # each sher's on-screen window, with short fades; captions never outlive it
for s_ in EP['shers']: env = np.maximum(env, np.clip(np.minimum(T - (s_['t'] - 0.6), (s_['e'] + 0.6) - T) / 0.5, 0, 1))
for k in A:
    A[k] = np.convolve(A[k], np.ones(3) / 3, 'same')  # steady
    if k != 'title': A[k] = np.minimum(A[k], env) * (A[k] > 0.18)
PK = {}
for i, s_ in enumerate(EP['shers']):
    win = (T >= s_['t'] - 1) & (T <= s_['e'] + 1)
    PK[i] = int(np.argmax(np.where(win, A['d1'] + A['d2'] + A['en'] + A['q1'] + A['q2'] + A['qe'], -1)))
cur = np.full(n, -1)
for i, s in enumerate(EP['shers']): cur[(T >= s['t'] - 3)] = i
# captions moved in time to match the voice: {original start: [new start, new end]}
RTX = json.loads(os.environ.get('GZ_RETIME', '{}')); RT = {}
for i, s_ in enumerate(EP['shers']):
    for kt, ne in RTX.items():
        if abs(float(kt) - s_['t']) < 0.2: RT[i] = (float(ne[0]), float(ne[1]))
for i, (tn, en) in RT.items():
    w_ = (T >= tn - 0.6) & (T <= en + 0.6); cur[w_] = i
    env = np.maximum(env, np.clip(np.minimum(T - (tn - 0.6), (en + 0.6) - T) / 0.5, 0, 1))
def pd(i, k):
    tn, en = RT[i]; return float(np.clip(min(T[k] - (tn - 0.35), (en + 0.35) - T[k]) / 0.35, 0, 1))
print('retimed', {i: RT[i] for i in RT})
if os.environ.get('GZ_DBG'):
    for k_ in range(0, n, 25): print('DBG', round(T[k_],1), int(cur[k_]), bool(panel[k_]), bool(sher_on[k_]), *[round(float(A[x][k_]),2) for x in ('d1','d2','en','q1','q2','qe')], *[round(float(M[k_,c]),1) for c in (2,3,4)])
OPAN = {j_: float(panel[(T >= s_['t']) & (T <= s_['e'])].mean()) if ((T >= s_['t']) & (T <= s_['e'])).any() else 0.0 for j_, s_ in enumerate(EP['shers'])}   # share of each sher's own caption time spent beside the portrait
ocur = np.full(n, -1)   # whose caption the original shows in each frame (it may differ from the sher drawn there after retiming)
for j_, s_ in enumerate(EP['shers']): ocur[(T >= s_['t'] - 0.6) & (T <= s_['e'] + 0.6)] = j_
def words_on_screen():
    k = int(np.argmax(np.where(title_mask, M[:, 1], -1)))
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(k / FPS), '-i', EP['wide'], '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
    g = np.frombuffer(b, np.uint8).reshape(1080, 1920)[372:490, 860:1840] > 150
    cols = g.any(0); runs, gap, inrun = 0, 99, False
    for c in cols:
        if c:
            if not inrun and gap >= 9: runs += 1
            inrun, gap = True, 0
        else: inrun = False; gap += 1
    return runs
def name_sk(nm):
    nm = nm.lower()
    for a, b in [('kh', 'k'), ('gh', 'g'), ('sh', 's'), ('ch', 'c'), ('th', 't'), ('dh', 'd'), ('bh', 'b'), ('ph', 'f'), ('j', 'z'), ('w', 'v'), ('ee', 'i')]: nm = nm.replace(a, b)
    return re.sub('[^bcdfgklmnpqrstvyz]', '', nm)
import difflib
ns = name_sk(E['name'])
def win(ns, line):  # best match of the name anywhere in the line, start of line slightly preferred
    sk = sk_d(line); L = len(ns)
    return max([difflib.SequenceMatcher(None, ns, sk[i:i + L + 2]).ratio() - 0.15 * (i > 0) for i in range(0, max(1, len(sk) - L + 1))] or [0])
lat = lambda t: re.sub('[^a-z]', '', t.lower().replace('ee', 'i').replace('oo', 'u').replace('w', 'v'))
def winr(n, l): return max([difflib.SequenceMatcher(None, n, l[i:i + len(n)]).ratio() - 0.15 * (i > 0) for i in range(0, max(1, len(l) - len(n) + 1), 2)] or [0])
RO = {round(float(s['t']), 2): m.get('ro') for s, m in zip(E['shers'], MT[DOC]) if m}
cands = [(winr(lat(E['name']), lat(RO[round(x['t'], 2)][j])) + 1, x, j) for x in EP['shers'] if RO.get(round(x['t'], 2)) for j in (0, 1)]
if not cands or max(c[0] for c in cands) < 1.5:   # no good Roman match: compare consonants of the Hindi line
    cands = [(win(ns, x['text'].split('\n')[j]), x, j) for x in EP['shers'] for j in (0, 1)]
_, matla, mj = max(cands, key=lambda c: c[0])   # the line the episode is named after
dv = matla['text'].split('\n')[mj].split(); uw = matla['ur'][mj].split()
# ---- title lines wider than the screen (older episodes): re-set them so nothing is cut off
FD = os.environ.get('GZ_FONTS', HERE + '/../fnt/gf/ofl') + '/'
from PIL import ImageFont, ImageDraw
def grab(path, k, W, H):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(k / FPS), '-i', path, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.uint8).reshape(H, W, 3)
def ink(f, y0, y1, x0, x1, kind):
    c = f[y0:y1, x0:x1].astype(int)
    m = (c[..., 0] > 200) & (c[..., 1] > 140) & (c[..., 2] < 110) & (c[..., 0] - c[..., 2] > 100) if kind == 'gold' else c.min(2) > 205
    if m.sum() < 200: return None
    ys, xs = np.where(m); return [xs.min() + x0, xs.max() + x0, ys.min() + y0, ys.max() + y0]
w = words_on_screen() if title_mask.any() else len(dv)
if title_mask.any():
    kt = int(np.argmax(np.where(title_mask, M[:, 1], -1)))
    fw, ft = grab(EP['wide'], kt, 1920, 1080), grab(EP['tall'], kt, 1080, 1920)
    rr = ink(fw, 340, 488, 775, 1920, 'white')
    if rr and (rr[1] >= 1893 or rr[0] <= 790):   # wide title cut off: count the words on the phone version instead
        cols = (ft[1320:1460].min(2) > 150).any(0); runs, gap, inrun = 0, 99, False
        for c in cols:
            if c:
                if not inrun and gap >= 9: runs += 1
                inrun, gap = True, 0
            else: inrun = False; gap += 1
        w = runs
if w >= len(dv) or w <= 0: title_ur = matla['ur'][mj]
else:
    f = len(sk_d(' '.join(dv[:w]))) / max(1, len(sk_d(' '.join(dv))))
    k = min(range(1, len(uw) + 1), key=lambda j: abs(len(sk_u(' '.join(uw[:j]))) / max(1, len(sk_u(' '.join(uw)))) - f))
    title_ur = ' '.join(uw[:k])
jobs = [{'name': 'title', 'text': title_ur, 'size': 84, 'maxw': 900, 'color': '#fcf3ee', 'shadow': '0 3px 10px rgba(0,0,0,.7)'},
        {'name': 'cred', 'text': title_ur, 'size': 50, 'maxw': 540, 'color': '#fbf6f2', 'shadow': 'none'}]
for i, x in enumerate(EP['shers']):
    for j in (0, 1): jobs.append({'name': f's{i}_{j+1}', 'text': x['ur'][j], 'size': 44, 'maxw': 980})
json.dump(jobs, open(OUT + '/jobs.json', 'w'), ensure_ascii=False)
subprocess.run(['node', f'{HERE}/ovr.js', OUT + '/jobs.json', EP['ov_dir']], check=True)
OV = {'title': ov('title', 104), 'cred': ov('cred', 72)}
for i in range(len(EP['shers'])):
    for j in (1, 2): OV[f'w{i}_{j}'] = ov(f's{i}_{j}', 72); OV[f'q{i}_{j}'] = ov(f's{i}_{j}', 88); OV[f't{i}_{j}'] = ov(f's{i}_{j}', 80)

# ---- v4: caption letters as a model taken from many frames; the picture under them rebuilt from neighbouring frames
import cv2, tfill
SHAPE = {'w': (EP['wide'], 1920, 1080, (360, 700)), 't': (EP['tall'], 1080, 1920, (600, 1240))}
CUR = {}   # shape -> (getf, Shots) while rendering
TM = {}
SHX, SHY, SHS, SHK = [float(x) for x in os.environ.get('GZ_SHADOW', '0.5,3.5,1.2,0.6').split(',')]   # soft drop shadow of the burned-in letters: offset, blur, strength
DBG = os.environ.get('GZ_DBG')
def steady_frames(i, cols):
    s_ = EP['shers'][i]; win = (T >= s_['t'] - 1) & (T <= s_['e'] + 1)
    v = np.min([A[c] for c in cols], 0) * win
    if v.max() <= 0.05: return []
    for thr in (0.85, 0.6, 0.3):
        ks = np.where(v >= thr * v.max())[0]
        if len(ks) >= 12: break
    return ks
def grab_many(src, W, H, ks, R, nmax=48):
    """frames ks (subsampled to <= nmax), region R=(y0,y1,x0,x1), uint8 stack"""
    y0, y1, x0, x1 = R; ks = np.asarray(ks)
    if len(ks) > nmax: ks = ks[np.linspace(0, len(ks) - 1, nmax).round().astype(int)]
    k0, k1 = int(ks[0]), int(ks[-1]); want = set(int(x) for x in ks)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(max(k0 - 2, 0) / FPS), '-i', src, '-t', str((k1 - k0 + 6) / FPS),
                          '-vf', f'format=rgb24,crop={x1-x0}:{y1-y0}:{x0}:{y0}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    n = (y1 - y0) * (x1 - x0) * 3; out = []; k = max(k0 - 2, 0)
    while True:
        b = p.stdout.read(n)
        if len(b) < n: break
        if k in want: out.append(np.frombuffer(b, np.uint8).reshape(y1 - y0, x1 - x0, 3))
        k += 1
    p.stdout.close(); p.wait()
    return np.array(out)
def letters_only(core, P10):
    """keep the parts that are caption letters: burned-in letters carry a dark drop shadow just below-right of them,
    bright bits of a painting do not; small marks (dots, nuktas, matras) are kept when they sit next to a letter"""
    nc, lab, st, _ = cv2.connectedComponentsWithStats(core.astype(np.uint8), 8)
    if nc <= 1: return core
    sh_ = np.zeros_like(P10); sh_[4:, 1:] = P10[:-4, :-1]   # value 4 px above-left, i.e. the letter casting onto this pixel
    below = np.roll(np.roll(core, 4, 0), 1, 1) & ~core       # pixels a letter's shadow would fall on
    keep = np.zeros(nc, bool)
    for j in range(1, nc):
        m = lab == j; x, y, w, h, area = st[j]
        b = below[y:y + h + 6, x:x + w + 3] & np.roll(np.roll(m, 4, 0), 1, 1)[y:y + h + 6, x:x + w + 3]
        if b.sum() < 3: continue
        drop = float(np.median(P10[y:y + h, x:x + w][m[y:y + h, x:x + w]])) - float(np.median(P10[y:y + h + 6, x:x + w + 3][b]))
        keep[j] = drop > 45
    big = np.isin(lab, np.nonzero(keep)[0])
    nearb = cv2.dilate(big.astype(np.uint8), np.ones((17, 17), np.uint8)).astype(bool)
    for j in range(1, nc):
        if not keep[j] and st[j, 4] < 60 and nearb[lab == j].any(): keep[j] = True
    return np.isin(lab, np.nonzero(keep)[0])
def model(sh, i, nm, R, cols):
    """one caption line: letter alpha a, colour C, shadow s, erase support mask (all on region R)"""
    key = (sh, i, nm)
    if key in TM: return TM[key]
    src, W, H, _ = SHAPE[sh]; ks = steady_frames(i, cols); L = None
    if len(ks):
        S = grab_many(src, W, H, ks, R)
        if len(S) >= 3:
            mx = S.max(3)
            P10 = np.percentile(mx, 10, 0).astype(np.float32); P90 = np.percentile(mx, 90, 0).astype(np.float32)
            loc = cv2.medianBlur(P10.clip(0, 255).astype(np.uint8), 31).astype(np.float32)
            core = (P10 > 165) & (P10 - loc > 35) & (P90 - P10 < 60)
            nc, lab, st, _ = cv2.connectedComponentsWithStats(core.astype(np.uint8), 8)
            core = np.isin(lab, [j for j in range(1, nc) if st[j, 4] >= 5])
            core = letters_only(core, P10)
            weak = (P10 > 110) & (P10 - loc > 18) & (P90 - P10 < 45)   # thin serifs and anti-aliased tips, only right next to a letter
            core = core | (weak & cv2.dilate(core.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool))
            if core.sum() >= 30:
                Cm = np.median(S, 0).astype(np.float32)
                d3 = np.ones((3, 3), np.uint8); d5 = np.ones((5, 5), np.uint8)
                cn = core.astype(np.float32)
                C = cv2.dilate(Cm * cn[..., None], d5) / np.maximum(cv2.dilate(cn, d5), 1e-3)[..., None]   # letter colour, spread to the anti-aliased edge
                near = cv2.dilate(core.astype(np.uint8), d5).astype(bool)
                bgP = cv2.inpaint(P10.clip(0, 255).astype(np.uint8), near.astype(np.uint8), 5, cv2.INPAINT_TELEA).astype(np.float32)
                Cl = C.max(2)
                a = np.clip((P10 - bgP) / np.maximum(Cl - bgP, 25), 0, 1) * near; a[core] = np.maximum(a[core], 0.9)
                P = 24; y0_, y1_, x0_, x1_ = R
                ap = np.pad(a, ((P, P), (0, 0))); Cp = np.pad(C, ((P, P), (0, 0), (0, 0)))
                sp = np.clip(SHK * cv2.GaussianBlur(cv2.warpAffine(ap, np.float32([[1, 0, SHX], [0, 1, SHY]]), ap.shape[::-1]), (0, 0), SHS), 0, 0.95)
                let = cv2.dilate(((ap > 0.03) | (sp > 0.05)).astype(np.uint8), np.ones((9, 7), np.uint8), anchor=(2, 2)).astype(bool)   # letters and their drop shadow (falls below-right)
                sn = np.clip(0.55 * cv2.GaussianBlur(cv2.warpAffine(ap, np.float32([[1, 0, 0.5], [0, 1, 3.5]]), ap.shape[::-1]), (0, 0), 1.4), 0, 0.9)   # measured shadow (for undoing it in neighbours)
                L = {'cols': cols, 'sn': sn, 'R': (y0_ - P, y1_ + P, x0_, x1_), 'a': ap[..., None], 's': sp[..., None], 'C': Cp, 'let': let, 'strong': ap > 0.85, 'Cl': Cp.max(2)}
    TM[key] = L; return L
def erase4(sh, f, out, k, Ls, temporal=True):
    """take the old letters (and their soft shadow) of lines Ls off frame k; returns each line's visibility (0..1), measured from its own letters"""
    Ls_ = [L for L in Ls if L is not None]
    if not Ls_: return [0.0] * len(Ls)
    H_ = f.shape[0]
    y0 = max(min(L['R'][0] for L in Ls_), 0); y1 = min(max(L['R'][1] for L in Ls_), H_); x0 = min(L['R'][2] for L in Ls_); x1 = max(L['R'][3] for L in Ls_)
    F = f[y0:y1, x0:x1]; Ff = F.astype(np.float32).mean(2)
    def put(L):   # slices: region of L clipped to the frame, in region coords and in L's own coords
        a0, a1, b0, b1 = L['R']; c0, c1 = max(a0, y0), min(a1, y1)
        return (slice(c0 - y0, c1 - y0), slice(b0 - x0, b1 - x0)), (slice(c0 - a0, c1 - a0), slice(None))
    let = np.zeros(F.shape[:2], bool)
    for L in Ls_: r, o = put(L); let[r] |= L['let'][o]
    kn = (~cv2.dilate(let.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)).astype(np.float32)
    B0 = tfill.lowblur(Ff * kn, 6, 2) / np.maximum(tfill.lowblur(kn, 6, 2), 1e-3)
    ps = []; S = np.zeros(F.shape[:2], np.float32); SN = np.zeros(F.shape[:2], np.float32); letv = np.zeros_like(let); corev = np.zeros_like(let)
    for L in Ls:
        if L is None: ps.append(0.0); continue
        r, o = put(L); st = L['strong'][o]
        dl = (Ff[r] - B0[r])[st]; dn = (L['Cl'][o] - B0[r])[st]
        p = float(np.clip(np.median(dl / np.maximum(dn, 20)), 0, 1)) if st.any() else 0.0
        if p < 0.03: p = 0.0
        ps.append(p)
        if p > 0: letv[r] |= L['let'][o]; corev[r] |= L['a'][o][..., 0] > 0.03; SN[r] = 1 - (1 - SN[r]) * (1 - p * L['sn'][o])
    if not any(ps): return ps
    getf, shots = CUR[sh]
    if temporal and shots is not None:
        parts = []
        for L in Ls_:
            r, o = put(L); pm = np.zeros(F.shape[:2], np.uint8); pm[r] = L['let'][o]
            pm = cv2.dilate(pm, np.ones((7, 11), np.uint8), anchor=(4, 2)).astype(np.float32)
            parts.append((pm, (lambda cs: (lambda j: max(float(Araw[c][min(j, n - 1)]) for c in cs) > 0.15))(L['cols'])))
        B, cov = tfill.fill5(getf, shots, k, (y0, y1, x0, x1), letv, SHAPE[sh][3], parts=parts)
    else:
        F0 = F.astype(np.float32) / np.maximum(1 - S, 0.05)[..., None]; cov = 0.0
        lv = cv2.dilate(letv.astype(np.uint8), np.ones((3, 3), np.uint8))
        B = cv2.inpaint(F0.clip(0, 255).astype(np.uint8), lv, 5, cv2.INPAINT_TELEA).astype(np.float32); B[lv == 0] = F0[lv == 0]
    w = np.maximum(tfill.feather(letv, 1, 1.0), (S > 0.002).astype(np.float32))[..., None]
    out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - w) + B * w
    if DBG: print('erase', sh, k, [round(x, 3) for x in ps], 'cov', round(cov, 3), flush=True); np.savez(f'/tmp/er_{sh}_{k}.npz', B=B, w=w, F=F, letv=letv, y0=y0)
    return ps
def place(out, L, cx, top, p, maxw=None):
    """draw line model L with its ink centred at x=cx and its ink top at y=top (scaled down to maxw if wider)"""
    if L is None or p <= 0.003: return
    a = L['a'][..., 0]; ys, xs = np.nonzero(a > 0.3)
    if not len(ys): return
    P_ = 8; r0, r1 = max(ys.min() - P_, 0), min(ys.max() + P_ + 6, a.shape[0]); c0, c1 = max(xs.min() - P_, 0), min(xs.max() + P_ + 4, a.shape[1])
    A_, S_, C_ = L['a'][r0:r1, c0:c1, 0], L['s'][r0:r1, c0:c1, 0], L['C'][r0:r1, c0:c1]
    sc = min(1.0, maxw / (c1 - c0)) if maxw else 1.0
    if sc < 1: A_, S_, C_ = [cv2.resize(x, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA) for x in (A_, S_, C_)]
    h, w = A_.shape; y0 = int(round(top - P_ * sc)); x0 = int(round(cx - w / 2))
    H_, W_ = out.shape[:2]; yy0, yy1, xx0, xx1 = max(y0, 0), min(y0 + h, H_), max(x0, 0), min(x0 + w, W_)
    if yy1 <= yy0 or xx1 <= xx0: return
    sl = (slice(yy0 - y0, yy1 - y0), slice(xx0 - x0, xx1 - x0))
    aa = (A_[sl] * p)[..., None]; ss_ = (S_[sl] * p)[..., None]
    seg = out[yy0:yy1, xx0:xx1] * (1 - ss_); out[yy0:yy1, xx0:xx1] = seg * (1 - aa) + C_[sl] * aa
def inktop(L):
    ys = np.nonzero((L['a'][..., 0] > 0.3).any(1))[0]; return L['R'][0] + ys.min() if len(ys) else None
def drop4(out, L, dy, p):
    if L is None or p <= 0.003: return
    y0, y1, x0, x1 = L['R']; H_ = out.shape[0]
    d0, d1 = max(y0 + dy, 0), min(y1 + dy, H_); s0 = d0 - y0 - dy; s1 = s0 + (d1 - d0)
    a = L['a'][s0:s1] * p; s = L['s'][s0:s1] * p
    seg = out[d0:d1, x0:x1] * (1 - s); out[d0:d1, x0:x1] = seg * (1 - a) + L['C'][s0:s1] * a

def setline(text, kind, ink_h, maxw):
    if kind == 'gold':
        F = lambda z: (lambda f: (f.set_variation_by_axes([600]), f)[1])(ImageFont.truetype(FD + 'ebgaramond/EBGaramond[wght].ttf', z))
        col = (248, 182, 69, 255)
    else:
        F = lambda z: ImageFont.truetype(FD + 'martel/Martel-Bold.ttf', z, layout_engine=ImageFont.Layout.RAQM); col = (251, 242, 230, 255)
    f = F(100); b = f.getbbox(text); z = 100 * ink_h / (b[3] - b[1]); f = F(round(z)); b = f.getbbox(text)
    if b[2] - b[0] > maxw: z *= maxw / (b[2] - b[0]); f = F(round(z)); b = f.getbbox(text)
    W, H = b[2] - b[0] + 40, b[3] - b[1] + 40
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(im).text((20 - b[0], 20 - b[1]), text, font=f, fill=col)
    a = np.asarray(im)[..., 3]
    sh = Image.fromarray(a).transform((W, H), Image.AFFINE, (1, 0, -3, 0, 1, -4)).filter(ImageFilter.GaussianBlur(3))
    s = np.asarray(sh).astype(np.float32)[..., None] / 255 * 0.8
    x = np.asarray(im).astype(np.float32) / 255; ta = x[..., 3:]
    rgb = x[..., :3] * ta * 255 + np.zeros(3) * s * (1 - ta); al = ta + s * (1 - ta)
    rgb = np.where(al > 0, rgb / np.maximum(al, 1e-6), 0)
    return rgb, al
k_seed = [7]
def erase(f, out, x0, x1, y0, y1, a, patch=None, band=False):
    if a <= 0.003: return
    bg = fill(f, x0, x1, y0, y1)
    if band:
        e = np.minimum(np.arange(y1 - y0) + 1, np.arange(y1 - y0)[::-1] + 1)
        m = np.clip(e / 10, 0, 1).astype(np.float32)[:, None, None] * np.ones((1, x1 - x0, 1), np.float32)
    else:
        d = np.abs(f[y0:y1, x0:x1].astype(np.float32) - bg).mean(2) > 7
        m = np.asarray(Image.fromarray((d * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(4))).astype(np.float32)[..., None] / 255
    if patch is not None:   # over the portrait: the same moment of the phone version, which has no letters there
        px0, px1, pimg = patch; bg[:, px0 - x0:px1 - x0] = pimg.astype(np.float32)
    m = m * a
    out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - m) + bg * m
TF = {'w': {}, 't': {}}
if title_mask.any():
    dvt = ' '.join(dv[:w]) if 0 < w < len(dv) else ' '.join(dv)
    r = ink(fw, 490, 600, 775, 1920, 'gold')
    if r and (r[1] >= 1893 or r[0] <= 790): TF['w']['ro'] = (r, setline(E['name'], 'gold', r[3] - r[2], 1030))
    r = ink(fw, 340, 488, 775, 1920, 'white')
    if r and (r[1] >= 1893 or r[0] <= 790): TF['w']['dv'] = (r, setline(dvt, 'white', r[3] - r[2], 1030))
    if TF['w']:
        rs = [v[0] for v in TF['w'].values()]; b0, b1 = min(x[2] for x in rs) - 14, max(x[3] for x in rs) + 16
        import cv2
        wp, tp = fw, ft
        o = cv2.ORB_create(4000); g1 = cv2.cvtColor(wp[:, 145:762], cv2.COLOR_RGB2GRAY); g2 = cv2.cvtColor(tp[:1300], cv2.COLOR_RGB2GRAY)
        q1, d1 = o.detectAndCompute(g1, None); q2, d2 = o.detectAndCompute(g2, None)
        mt = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2) if d1 is not None and d2 is not None else []
        Aff, inl = (None, None) if len(mt) < 10 else cv2.estimateAffinePartial2D(np.float32([q2[x.trainIdx].pt for x in mt]), np.float32([q1[x.queryIdx].pt for x in mt]), ransacReprojThreshold=3)
        if Aff is None or inl.sum() < 40 or abs(Aff[0, 0] - 0.5625) > 0.03: Aff = np.float32([[0.5625, 0, 5.5], [0, 0.5625, 0]])
        Aff = Aff.copy(); Aff[0, 2] += 145 - 300; Aff[1, 2] -= b0   # into band coordinates, x from 300
        ref = cv2.warpAffine(tp, Aff, (458, b1 - b0)).astype(np.float32); cur_ = wp[b0:b1, 300:758].astype(np.float32)
        ok = (np.abs(cur_ - ref).max(2) < 40)[..., None]   # compare away from the letters
        gain = ((cur_ * ok).reshape(-1, 3).sum(0) + 1) / ((ref * ok).reshape(-1, 3).sum(0) + 1)
        kk = np.where(title_mask & (A['title'] > 0.003))[0]; TP = {}
        pr = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(kk[0] / FPS), '-i', EP['tall'], '-frames:v', str(kk[-1] - kk[0] + 1), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        for j in range(kk[0], kk[-1] + 1):
            bb = pr.stdout.read(1080 * 1920 * 3)
            if len(bb) < 1080 * 1920 * 3: break
            if title_mask[j] and A['title'][j] > 0.003: TP[j] = np.clip(cv2.warpAffine(np.frombuffer(bb, np.uint8).reshape(1920, 1080, 3), Aff, (458, b1 - b0)).astype(np.float32) * gain, 0, 255).astype(np.uint8)
        pr.stdout.close(); pr.wait()
        TF['w']['band'] = (b0, b1, TP)
    r = ink(ft, 1462, 1570, 0, 1080, 'gold')
    if r and (r[0] <= 6 or r[1] >= 1073): TF['t']['ro'] = (r, setline(E['name'], 'gold', r[3] - r[2], 990))
    r = ink(ft, 1320, 1460, 0, 1080, 'white')
    if r and (r[0] <= 6 or r[1] >= 1073): TF['t']['dv'] = (r, setline(dvt, 'white', r[3] - r[2], 990))
print('title fix', {k: [x for x in v if x != 'band'] for k, v in TF.items()})
class Band:
    """rows y0.. of a frame as float, addressed with full-frame coordinates"""
    def __init__(s, f, y0): s.y0 = y0; s.a = f[y0:].astype(np.float32); s.shape = f.shape
    def __getitem__(s, k): return s.a[s._k(k)]
    def __setitem__(s, k, v): s.a[s._k(k)] = v
    def _k(s, k):
        if isinstance(k, tuple): return (slice(k[0].start - s.y0, k[0].stop - s.y0),) + k[1:]
        return slice(k.start - s.y0, k.stop - s.y0)
class FB:  # the source frame, same addressing
    def __init__(s, f, y0): s.f = f; s.y0 = y0
    def __getitem__(s, k): return s.f[k]
def busy_w(k): return cred_mask[k] and A['cred'][k] > 0.003 or title_mask[k] and A['title'][k] > 0.003 or (cur[k] >= 0 and (env[k] > 0 or max(A['d1'][k], A['d2'][k], A['en'][k], A['q1'][k], A['q2'][k], A['qe'][k]) > 0.003))
def frame_w(f, k):
    if not busy_w(k): return f
    y0 = 280 if cred_mask[k] else 330; full = f.copy(); out = Band(f, y0)
    _frame_w(f, out, k); full[y0:] = out.a.clip(0, 255).astype(np.uint8); return full
def frame_t(f, k):
    if not busy_w(k): return f
    if cred_mask[k]:
        full = f.copy(); out = Band(f, 700); a = A['cred'][k]
        move(f, out, 100, 980, 838, 900, 80, 1.0); paste(out, OV['cred'], 540, 872, a)
        full[700:] = out.a.clip(0, 255).astype(np.uint8); return full
    full = f.copy(); y0 = 1200; out = Band(f, y0)
    _frame_t(f, out, k); full[y0:] = out.a.clip(0, 255).astype(np.uint8); return full
def _frame_w(f, out, k):
    if cred_mask[k]:
        a = A['cred'][k]; move(f, out, 600, 1320, 388, 444, 78, 1.0); paste(out, OV['cred'], 960, 428, a); return
    if title_mask[k]:
        a = A['title'][k]; T = TF['w']; ys = 496
        if 'band' in T:
            b0, b1, TPk = T['band']; erase(f, out, 300, 1920, b0, b1, a, (300, 758, TPk[k]) if k in TPk else None, True)
            if 'ro' in T: ys = b1
        if 'dv' in T: r, o = T['dv']; paste(out, o, 1349, (r[2] + r[3]) / 2, a)
        move(f, out, 820, 1880, ys, 772, 120, a); paste(out, OV['title'], 1349, 553, a)
        if 'ro' in T: r, o = T['ro']; paste(out, o, 1349, (r[2] + r[3]) / 2 + 120, a)
    elif cur[k] >= 0 and panel[k]:   # beside the portrait: same layout as the first season
        a1, a2, ae = A['q1'][k], A['q2'][k], A['qe'][k]; i = cur[k]; j = ocur[k]
        Le = model('w', i, 'qe', (576, EBW, 820, 1880), ['qe'])
        Lh = model('w', i, 'qh', (380, 570, 820, 1880), ['q1', 'q2']) if i in RT else None
        if OPAN[i] < 0.5: Le = Lh = None   # this sher was never shown beside the portrait: nothing of it to take off here
        Lo = [model('w', j, 'qe', (576, EBW, 820, 1880), ['qe']), model('w', j, 'qh', (380, 570, 820, 1880), ['q1', 'q2'])] if j >= 0 and j != i and OPAN[j] >= 0.5 else []
        pe, ph, *_ = erase4('w', f, out, k, [Le, Lh] + Lo, temporal=False)
        if i in RT:
            a1 = a2 = pd(i, k)
            if OPAN[i] < 0.5:   # this sher's caption only exists over paintings: bring it across
                Ls = [model('w', i, nm, (y0, y1, 0, 1920), [nm]) for y0, y1, nm in ((705, 838, 'd1'), (838, 928, 'd2'), (928, 995, 'en'))]
                if Ls[0] is not None: place(out, Ls[0], 1349, 372, a1, 1040)
                if Ls[1] is not None: place(out, Ls[1], 1349, 470, a1, 1040)
                if Ls[2] is not None: place(out, Ls[2], 1349, 790, a1, 1040)
            else:
                drop4(out, Lh, 0, a1); pe = a1
        drop4(out, Le, 196, pe)
        if RULE_W:   # old series: the gold rule under the Devanagari moves down with the English, clear of the Urdu
            rule = np.asarray(f[588:594, 1220:1480], np.float32).copy()
            out[588:594, 1220:1480] = np.asarray(out[595:596, 1220:1480]).repeat(6, 0)
            out[784:790, 1220:1480] = np.maximum(np.asarray(out[784:790, 1220:1480]), rule)
        paste(out, OV[f'q{i}_1'], 1349, 618, a1); paste(out, OV[f'q{i}_2'], 1349, 714, a2)
    elif cur[k] >= 0:
        a1, a2, ae = A['d1'][k], A['d2'][k], A['en'][k]; i = cur[k]; j = ocur[k]
        if i in RT: a1 = a2 = ae = pd(i, k)
        g = max(a1, a2, ae)
        if env[k] > 0 or g > 0.003:
            BL = [(705, 838, -100, 'd1'), (838, 928, -100, 'd2'), (928, 995, 55, 'en')]
            Ls = [model('w', i, nm, (y0, y1, 0, 1920), [nm]) for y0, y1, dy, nm in BL] if OPAN[i] <= 0.5 else [None, None, None]
            Lo = [model('w', j, nm, (y0, y1, 0, 1920), [nm]) for y0, y1, dy, nm in BL] if j >= 0 and j != i and OPAN[j] <= 0.5 else []
            # an English line that wrapped in the original has its second line below the usual band: carry it too, and lift the block so it stays on screen
            L2 = model('w', i, 'en2', (993, 1052, 0, 1920), ['en']) if OPAN[i] <= 0.5 else None
            if L2 is not None and L2['a'].max() < 0.5: L2 = None
            Lo2 = [model('w', j, 'en2', (993, 1052, 0, 1920), ['en'])] if Lo else []
            up = 30 if L2 is not None else 0
            pe = erase4('w', f, out, k, Ls + [L2] + Lo + Lo2); pv = pe[:3]; p2 = pe[3]
            cross = i in RT and OPAN[i] > 0.5
            if cross: g = max(g, 0.85 * a1)
            # extend the dark band upward so the raised Hindi lines stay readable over the painting
            if cross:   # caption moved onto a painting that never had a dark band here: give it a full one behind the raised lines
                g = max(g, a1); ramp = np.clip((np.arange(480, 1080) - 480) / 90, 0, 1)[:, None, None]
                out[480:1080] *= (1 - 0.78 * g * ramp)
            else:
                ramp = np.clip((np.arange(540, 1080) - 540) / 160, 0, 1)[:, None, None]
                out[540:1080] *= (1 - 0.6 * g * ramp)
            if i in RT: pv = [pd(i, k)] * 3; p2 = pv[0]
            if cross:   # this sher's caption only exists beside the portrait: bring it across
                Lh = model('w', i, 'qh', (380, 570, 820, 1880), ['q1', 'q2']); Le = model('w', i, 'qe', (576, EBW, 820, 1880), ['qe'])
                place(out, Lh, 960, 640, a1, 1500); place(out, Le, 960, 975, a1, 1500)
            else:
                for (y0, y1, dy, nm), L, p in zip(BL, Ls, pv): drop4(out, L, dy - up, p)
                if L2 is not None: drop4(out, L2, 55 - up, p2)
            paste(out, OV[f'w{i}_1'], 960, 862 - up, a1); paste(out, OV[f'w{i}_2'], 960, 938 - up, a2)
def _frame_t(f, out, k):
    if cred_mask[k]: return
    if title_mask[k]:
        a = A['title'][k]; T = TF['t']; ys = 1466
        if T:
            rs = [v[0] for v in T.values()]; b0, b1 = min(x[2] for x in rs) - 8, max(x[3] for x in rs) + 10
            erase(f, out, 0, 1080, b0, b1, a)
            if 'ro' in T: ys = b1
        if 'dv' in T: r, o = T['dv']; paste(out, o, 540, (r[2] + r[3]) / 2, a)
        move(f, out, 0, 1080, ys, 1745, 120, a); paste(out, OV['title'], 540, 1527, a)
        if 'ro' in T: r, o = T['ro']; paste(out, o, 540, (r[2] + r[3]) / 2 + 120, a)
    elif cur[k] >= 0:
        q = panel[k]; a1, a2, ae = (A['q1'][k], A['q2'][k], A['qe'][k]) if q else (A['d1'][k], A['d2'][k], A['en'][k]); i = cur[k]
        pk = PK[i]; qq = bool(panel[pk])
        Le = model('t', i, 'e', (1545, EBT, 0, 1080), ['qe'] if qq else ['en'])
        Lh = model('t', i, 'h', (1250, 1540, 0, 1080), ['q1', 'q2'] if qq else ['d1', 'd2']) if i in RT else None
        j = ocur[k]; Lo = []
        if j >= 0 and j != i:
            qj = bool(panel[PK[j]]); Lo = [model('t', j, 'e', (1545, EBT, 0, 1080), ['qe'] if qj else ['en']), model('t', j, 'h', (1250, 1540, 0, 1080), ['q1', 'q2'] if qj else ['d1', 'd2'])]
        p, ph, *_ = erase4('t', f, out, k, [Le, Lh] + Lo)
        if i in RT:
            a1 = a2 = pd(i, k)
            wg = max(0.0, a1 - max(p, ph))   # the original dark backdrop is missing where the caption now shows longer
            if wg > 0.003:
                ramp = np.clip((np.arange(1200, 1920) - 1200) / 70, 0, 1)[:, None, None]
                out[1200:1920] *= (1 - 0.85 * wg * ramp)
            drop4(out, Lh, 0, a1); p = a1
        drop4(out, Le, 178, p)
        paste(out, OV[f't{i}_1'], 540, 1588, a1); paste(out, OV[f't{i}_2'], 540, 1678, a2)
LIVE = {'w': os.environ.get('GZ_LIVE_W'), 't': os.environ.get('GZ_LIVE_T')}
def timemap(live, orig, nlive):
    """for each frame of the live video, the frame of the original with the same moment (audio-aligned); identity when they match"""
    from numpy.fft import rfft, irfft
    SR = 4000
    ld = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32)
    A_, B_ = ld(live), ld(orig); off = []; ts = []
    for c in np.arange(2.0, len(A_) / SR - 2.0, 1.0):
        seg = A_[int((c - 1.5) * SR):int((c + 1.5) * SR)]
        if np.abs(seg).max() < 1e-3: continue
        lo = max(0, int((c - 1.5 - 4) * SR)); hi = min(len(B_), int((c + 1.5 + 4) * SR)); X = B_[lo:hi]
        if len(X) <= len(seg): continue
        nn = 1 << int(np.ceil(np.log2(len(X) + len(seg))))
        cc = irfft(rfft(X, nn) * np.conj(rfft(seg, nn)), nn)[:len(X) - len(seg)]
        e = np.sqrt(np.convolve(X ** 2, np.ones(len(seg)), 'valid')[:len(cc)]) + 1e-9
        r = cc / (e * np.linalg.norm(seg)); j = int(np.argmax(r))
        if r[j] > 0.9: off.append((lo + j) / SR - (c - 1.5)); ts.append(c)
    if not ts: return np.arange(nlive)
    ts = np.array(ts); off = np.array(off)
    from scipy.signal import medfilt
    if len(off) >= 9:   # keep only offsets that agree with their neighbours (spliced takes give false matches)
        md = medfilt(off, 9); ok = np.abs(off - md) < 0.12; ts, off = ts[ok], off[ok]
        if len(off) >= 5: off = medfilt(off, 5)
    tl = np.arange(nlive) / FPS; o = np.interp(tl, ts, off)
    return np.clip(np.round((tl + o) * FPS).astype(int), 0, n - 1)
class Store:
    """decoded frames of the original, kept LA frames behind and ahead of the one being drawn"""
    def __init__(s, src, W, H, LA=204):
        s.g = dec(src, W, H); s.buf = {}; s.nxt = 0; s.LA = LA
    def get(s, j):
        if j < 0: return None
        while s.nxt <= j:
            f = next(s.g, None)
            if f is None: return s.buf.get(j)
            s.buf[s.nxt] = f; s.nxt += 1
        return s.buf.get(j)
    def trim(s, k):
        for j in [j for j in s.buf if j < k - s.LA or (j < k - 32 and j % 4)]: del s.buf[j]
def run(src, dst, W, H, fn, only=None, live=None):
    sh = 'w' if W > H else 't'
    d = tfill.chain(src, W, H, *({'w': (40, 660), 't': (600, 1240)}[sh]), f'{OUT}/chain_{sh}.npz'); shots = tfill.Shots(*d)
    st = Store(src, W, H)
    def getf(j): st.get(min(j + 0, n - 1)); return st.buf.get(j) if 0 <= j < n else None
    CUR[sh] = (getf, shots)
    def frame(k):
        st.get(min(k + st.LA, n - 1)); st.trim(k); return st.buf[k]
    if os.environ.get('GZ_SEQ'):   # debug: draw frames k0..k1 in order (as a full render does), save the last
        k0, k1 = [int(x) for x in os.environ['GZ_SEQ'].split(',')]
        st = Store(src, W, H); st.g = dec_from(src, W, H, max(k0 - 210, 0)); st.nxt = max(k0 - 210, 0)
        for k in range(k0, k1 + 1): img = fn(frame(k), k)
        Image.fromarray(img).save(f'{dst}_seq_{k1}.png'); return
    if only is not None:
        for k in only:
            st = Store(src, W, H); st.g = dec_from(src, W, H, max(k - 210, 0)); st.nxt = max(k - 210, 0)
            Image.fromarray(fn(frame(k), k)).save(f'{dst}_{k}.png')
        return
    if os.environ.get('GZ_RANGE') and not live:   # one piece of a long render: frames k0..k1-1, video only, warmed up like the 'only' mode
        k0, k1 = [int(x) for x in os.environ['GZ_RANGE'].split(',')]; k1 = min(k1, n)
        st = Store(src, W, H); st.g = dec_from(src, W, H, max(k0 - 210, 0)); st.nxt = max(k0 - 210, 0)
        part = f'{dst}.part{k0:07d}.mp4'
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
            '-c:v', 'libx264', '-preset', os.environ.get('GZ_PRESET', 'veryfast'), '-crf', '22', '-pix_fmt', 'yuv420p', part + '.tmp.mp4'], stdin=subprocess.PIPE)
        for k in range(k0, k1): enc.stdin.write(fn(frame(k), k).tobytes())
        enc.stdin.close(); enc.wait(); os.replace(part + '.tmp.mp4', part); print('part', part, k1 - k0, flush=True); return
    asrc = live or src
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', asrc,
        '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', os.environ.get('GZ_PRESET', 'veryfast'), '-crf', '22', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', '-shortest', dst], stdin=subprocess.PIPE)
    if not live:
        for k in range(n): enc.stdin.write(fn(frame(k), k).tobytes())
    else:
        nl = int(round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', live], capture_output=True, text=True).stdout) * FPS))
        mp = timemap(live, src, nl); np.save(dst[:-4] + '_map.npy', mp)
        print('timemap', dst, 'frames', nl, 'max shift', int(np.abs(mp - np.arange(nl).clip(0, n - 1)).max()), flush=True)
        for k in range(nl): enc.stdin.write(fn(frame(int(mp[k])), int(mp[k])).tobytes())
    enc.stdin.close(); enc.wait()
def dec_from(path, W, H, k0):
    n_ = W * H * 3
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(k0 / FPS), '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(n_)
        if len(b) < n_: return
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
if len(sys.argv) > 2:  # preview frames at given seconds
    ks = [round(float(x) * FPS) for x in sys.argv[2].split(',')]; os.chdir(OUT)
    run(EP['wide'], 'pw', 1920, 1080, frame_w, ks); run(EP['tall'], 'pt', 1080, 1920, frame_t, ks)
    print('title', repr(title_ur), 'old credits', bool(old_cred), 'shers', len(EP['shers']))
    print({k: (bool(panel[k]), bool(title_mask[k]), int(cur[k]), *[round(float(A[x][k]), 2) for x in ('d1','d2','en','q1','q2','qe','title')]) for k in ks})
else:
    if os.environ.get('GZ_NFRAMES'): print('NFRAMES', n); sys.exit(0)
    ONLY = os.environ.get('GZ_ONLY', 'wt')   # w, t or both; do_ep runs the two shapes side by side
    if 'w' in ONLY: run(EP['wide'], EP['out_wide'], 1920, 1080, frame_w, live=LIVE['w'])
    if 't' in ONLY: run(EP['tall'], EP['out_tall'], 1080, 1920, frame_t, live=LIVE['t'])
    json.dump({'doc': DOC, 'folder': folder, 'dur': round(n / FPS), 'title_ur': title_ur, 'shers': [{'ur': '\n'.join(m['ur']), 'ro': '\n'.join(m['ro']) if m['ro'] else ''} if m else None for m in MT[DOC]]},
              open(OUT + '/meta.json', 'w'), ensure_ascii=False)
    print('done', DOC, n)
