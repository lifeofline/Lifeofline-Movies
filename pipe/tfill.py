# Temporal background rebuild under burned-in captions.
# The paintings move slowly (Ken Burns); the captions stay put on screen. So the picture hidden under a letter in one
# frame is visible in a nearby frame of the same shot. We register frames to each other (affine, from the caption-free
# part of the picture), warp a neighbour onto the current frame, match its brightness locally, and copy only the pixels
# under the letters (tight, feathered masks). What no neighbour can show is filled by spatial inpainting.
import numpy as np, cv2, subprocess, os
FPS = 25
DBG = os.environ.get('GZ_DBG')
PASS2 = os.environ.get('GZ_PASS2')
GSD = float(os.environ.get('GZ_GSD', '9'))
CRIT = (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 60, 1e-5)

def chain(src, W, H, r0, r1, cache):
    """per frame: G[k] maps frame-0 coords of its shot to frame k (3x3); cc[k] = registration quality to frame k-1"""
    if os.path.exists(cache):
        d = np.load(cache); return d['G'], d['cc']
    w4, h4 = W // 4, H // 4; q0, q1 = r0 // 4, r1 // 4
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={w4}:{h4}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    S = np.array([[4, 0, 0], [0, 4, r0], [0, 0, 1]], np.float64); Si = np.linalg.inv(S)
    Gs, ccs, prev, G = [], [], None, np.eye(3)
    while True:
        b = p.stdout.read(w4 * h4)
        if len(b) < w4 * h4: break
        g = np.frombuffer(b, np.uint8).reshape(h4, w4)[q0:q1].astype(np.float32)
        cc = 0.0; Wf = np.eye(3)
        if prev is not None and g.std() > 3 and prev.std() > 3:
            try:
                cc, Wq = cv2.findTransformECC(prev, g, np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, CRIT, None, 3)
                Wf = S @ np.vstack([Wq, [0, 0, 1]]) @ Si
            except cv2.error: cc = 0.0
        if cc < 0.8: G = np.eye(3)          # new shot (cut or cross-fade): restart the chain
        else: G = Wf @ G
        Gs.append(G.copy()); ccs.append(cc); prev = g
    G, cc = np.array(Gs), np.array(ccs, np.float32); np.savez(cache, G=G, cc=cc); return G, cc

class Shots:
    def __init__(s, G, cc):
        s.G, s.cc = G, cc; s.seg = np.cumsum(cc < 0.95)
        n = len(cc); st = np.zeros(n, int); en = np.zeros(n, int)
        for k in range(n): st[k] = k if k == 0 or s.seg[k] != s.seg[k - 1] else st[k - 1]
        for k in range(n - 1, -1, -1): en[k] = k if k == n - 1 or s.seg[k] != s.seg[k + 1] else en[k + 1]
        s.st, s.en = st, en
    def M(s, j, k):
        """2x3 map from frame-k pixel coords to frame-j pixel coords (same shot)"""
        return (s.G[j] @ np.linalg.inv(s.G[k]))[:2]
    def same(s, j, k): return 0 <= j < len(s.seg) and s.seg[j] == s.seg[k]

def warp(img, M, x0, y0, w, h, border=cv2.BORDER_CONSTANT, val=-1):
    """img (full frame) sampled at frame-k region [y0:y0+h, x0:x0+w] through M (k -> j)"""
    T = np.array([[1, 0, x0], [0, 1, y0], [0, 0, 1]], np.float64)
    Mr = (np.vstack([M, [0, 0, 1]]) @ T)[:2]
    return cv2.warpAffine(img, Mr.astype(np.float32), (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=border, borderValue=val)

def lum(x): return x.mean(2)

_RC = {}
def refine(getf, sh, j, k, regrows, s=0.25):
    """direct registration of frame j onto frame k (2x3, k coords -> j coords), started from the chained estimate; None if poor"""
    key = (j, k)
    if key in _RC: return _RC[key]
    if len(_RC) > 4000: _RC.clear()
    r0, r1 = regrows
    def g(x): return cv2.resize(cv2.cvtColor(np.ascontiguousarray(x[r0:r1]), cv2.COLOR_RGB2GRAY), None, fx=s, fy=s, interpolation=cv2.INTER_AREA).astype(np.float32)
    A, B = g(getf(k)), g(getf(j))
    S = np.array([[1 / s, 0, 0], [0, 1 / s, r0], [0, 0, 1]]); Si = np.linalg.inv(S)
    W0 = (Si @ np.vstack([sh.M(j, k), [0, 0, 1]]) @ S)[:2].astype(np.float32)
    res = None
    if A.std() > 3 and B.std() > 3:
        try:
            cc, Wq = cv2.findTransformECC(A, B, W0, cv2.MOTION_AFFINE, CRIT, None, 3)
            if cc > 0.8: res = (S @ np.vstack([Wq, [0, 0, 1]]) @ Si)[:2]
        except cv2.error: pass
    _RC[key] = res; return res

def fill(getf, sh, k, R, mU, regrows, offs=(-15, 15, -30, 30, -45, 45, -60, 60), sig=9):
    """picture under mask mU (region R=(y0,y1,x0,x1) of frame k), rebuilt from neighbouring frames of the same shot;
    returns float image and the share of masked pixels that came from real picture (the rest is spatially inpainted)"""
    y0, y1, x0, x1 = R; h, w = y1 - y0, x1 - x0
    fk = getf(k); F = fk[y0:y1, x0:x1].astype(np.float32)
    need = mU > 0.02
    out = F.copy(); got = ~need
    if not need.any(): return out, 1.0
    ring = cv2.dilate(need.astype(np.uint8), np.ones((25, 25), np.uint8)).astype(bool) & ~cv2.dilate(need.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    V0 = ring.astype(np.float32)
    fullmask = np.zeros(fk.shape[:2], np.float32); fullmask[y0:y1, x0:x1] = need
    for o in offs:
        j = k + o
        if not (0 <= j < len(sh.G)): continue
        fj = getf(j)
        if fj is None: continue
        M = refine(getf, sh, j, k, regrows)
        if M is None: continue
        Wj = warp(fj.astype(np.float32), M, x0, y0, w, h, val=(-1, -1, -1))
        inb = Wj[..., 0] >= 0
        V = V0 * inb
        if V.sum() < 200: continue
        num = cv2.GaussianBlur(F * V[..., None], (0, 0), sig); den = cv2.GaussianBlur(np.maximum(Wj, 0) * V[..., None], (0, 0), sig)
        gain = np.clip(num / np.maximum(den, 1e-3), 0.3, 3.0); G = Wj * gain
        err = np.abs(G - F).mean(2)[V > 0]
        if np.median(err) > 9: continue          # a different picture (cross-fade) or a bad match
        blocked = warp(fullmask, M, x0, y0, w, h, val=1.0) > 0.01   # that neighbour's pixel is itself under a letter
        take = need & inb & ~blocked & ~got
        if take.any(): out[take] = G[take]; got |= take
        if got.all(): break
    cov = float(got[need].mean())
    rest = need & ~got
    if rest.any(): out = hybridfill(out, rest)
    return out, cov

def colfill(img, hole, maxgap=40):
    """fill thin holes column by column: straight blend between the picture just above and just below (keeps the
    vertical lines of the painting; wide holes fall back to TELEA)"""
    out = img.copy(); h = hole.shape[0]
    ys = np.arange(h)[:, None]
    # nearest known row above / below for every pixel
    known = ~hole
    up = np.where(known, ys, -1); up = np.maximum.accumulate(up, 0)
    dn = np.where(known, ys, h); dn = np.minimum.accumulate(dn[::-1], 0)[::-1]
    ok = hole & (up >= 0) & (dn < h) & (dn - up <= maxgap)
    yy, xx = np.nonzero(ok)
    if len(yy):
        u, d = up[yy, xx], dn[yy, xx]; t = ((yy - u) / np.maximum(d - u, 1))[:, None]
        # average 3 neighbouring columns of the boundary rows to tame noise
        def at(r, c): return (img[r, np.clip(c - 1, 0, img.shape[1] - 1)] + 2 * img[r, c] + img[r, np.clip(c + 1, 0, img.shape[1] - 1)]) / 4
        out[yy, xx] = at(u, xx) * (1 - t) + at(d, xx) * t
    left = hole & ~ok
    if left.any():
        o8 = out.clip(0, 255).astype(np.uint8)
        out[left] = cv2.inpaint(o8, cv2.dilate(left.astype(np.uint8), np.ones((3, 3), np.uint8)), 5, cv2.INPAINT_TELEA).astype(np.float32)[left]
    return out

def feather(m, grow=2, soft=1.2):
    m = cv2.dilate((m > 0).astype(np.uint8), np.ones((2 * grow + 1, 2 * grow + 1), np.uint8)).astype(np.float32)
    return np.clip(cv2.GaussianBlur(m, (0, 0), soft) * 1.25, 0, 1)

def fill2(getf, sh, k, R, let, S, regrows, core=None, SN=None, parts=None, offs=tuple(x for d in range(12, 200, 12) for x in (-d, d)), sig=9):
    """clean picture for region R=(y0,y1,x0,x1) of frame k. let: letter pixels (bool); S: soft-shadow strength already
    scaled by visibility (0..1). Shadowed picture is un-darkened exactly (F/(1-S)); letter pixels come from neighbouring
    frames of the same shot (registered, their own letters skipped, their shadow undone, brightness matched), the rest
    by spatial inpainting. Returns float image and the share of letter pixels taken from real picture."""
    y0, y1, x0, x1 = R; h, w = y1 - y0, x1 - x0
    fk = getf(k); H, W = fk.shape[:2]
    F0 = fk[y0:y1, x0:x1].astype(np.float32) / np.maximum(1 - S, 0.05)[..., None]
    out = F0.copy(); got = ~let
    if not let.any(): return out, 1.0
    li = let.astype(np.uint8)
    ring = cv2.dilate(li, np.ones((41, 41), np.uint8)).astype(bool) & ~cv2.dilate(li, np.ones((19, 15), np.uint8), anchor=(7, 5)).astype(bool)   # clear of the letters' own shadow
    V0 = ring.astype(np.float32)
    LW = np.zeros((H, W), np.float32); LW[y0:y1, x0:x1] = cv2.dilate(li, np.ones((7, 11), np.uint8), anchor=(4, 2))   # a neighbour's letters with a safe margin for their shadow
    def LWj(j):   # only the lines that are actually on screen in frame j block it
        if parts is None: return LW
        m = np.zeros((H, W), np.float32)
        for pm, on in parts:
            if on(j): m[y0:y1, x0:x1] = np.maximum(m[y0:y1, x0:x1], pm)
        return m
    LT = np.zeros((H, W), np.float32); LT[y0:y1, x0:x1] = cv2.dilate((li if core is None else core.astype(np.uint8)), np.ones((3, 3), np.uint8))   # its letters only
    SF = np.zeros((H, W), np.float32); SF[y0:y1, x0:x1] = S if SN is None else SN
    cands = []
    for o in offs:
        j = k + o if abs(o) <= 30 else 4 * round((k + o) / 4)   # far neighbours: every 4th frame is kept
        if not (0 <= j < len(sh.G)): continue
        fj = getf(j)
        if fj is None: continue
        M = refine(getf, sh, j, k, regrows)
        if M is None: continue
        Wj = warp(fj.astype(np.float32), M, x0, y0, w, h, val=(-1, -1, -1))
        inb = Wj[..., 0] >= 0
        V = V0 * inb
        if V.sum() < 200: continue
        num = cv2.GaussianBlur(F0 * V[..., None], (0, 0), sig); den = cv2.GaussianBlur(np.maximum(Wj, 0) * V[..., None], (0, 0), sig)
        gain = np.clip(num / np.maximum(den, 1e-3), 0.3, 3.0); G = Wj * gain
        e_ = np.median(np.abs(G - F0).mean(2)[V > 0])
        hg = G.mean(2) - cv2.GaussianBlur(G.mean(2), (0, 0), 3); hf_ = F0.mean(2) - cv2.GaussianBlur(F0.mean(2), (0, 0), 3)
        vv = V > 0; a_, b_ = hg[vv], hf_[vv]; tex = float(np.sqrt((b_ * b_).mean()))
        ncc = float((a_ * b_).mean() / max(np.sqrt((a_ * a_).mean() * (b_ * b_).mean()), 1e-6))
        if DBG: print('  o', o, 'err', round(float(e_), 1), 'ncc', round(ncc, 2), 'tex', round(tex, 1), 'shift', np.round(M[:, 2], 1))
        jump = float(np.hypot(*(M[:, 2] - np.array([x0, y0]) + M[:, :2] @ np.array([x0, y0]))))
        if e_ > 14 or (tex > 2.5 and ncc < 0.35) or jump > 1.2 * abs(j - k) + 4: continue    # a different picture (cross-fade) or a bad match
        bw = warp(LWj(j), M, x0, y0, w, h, val=1.0) > 0.01
        take = let & inb & ~bw & ~got
        if take.any(): out[take] = G[take]; got |= take
        if DBG: print('    took', int(take.sum()), 'inb', round(float(inb[let].mean()), 2), 'unblocked', round(float((~bw)[let].mean()), 2), 'cov', round(float(got[let].mean()), 3))
        cands.append((M, Wj, gain, inb))
        if got.all(): break
    for M, Wj, gain, inb in (cands if PASS2 else []):   # second pass: also next to a neighbour's letters, its shadow undone
        if got.all(): break
        bt = warp(LT, M, x0, y0, w, h, val=1.0) > 0.01
        take = let & inb & ~bt & ~got
        if take.any():
            G = Wj / np.maximum(1 - warp(SF, M, x0, y0, w, h, val=0.0), 0.05)[..., None] * gain
            out[take] = G[take]; got |= take
    cov = float(got[let].mean()); rest = let & ~got
    if rest.any(): out = hybridfill(out, rest)
    return out, cov

def colfill(img, hole, maxgap=40):
    """fill thin holes column by column: straight blend between the picture just above and just below (keeps the
    vertical lines of the painting; wide holes fall back to TELEA)"""
    out = img.copy(); h = hole.shape[0]
    ys = np.arange(h)[:, None]
    # nearest known row above / below for every pixel
    known = ~hole
    up = np.where(known, ys, -1); up = np.maximum.accumulate(up, 0)
    dn = np.where(known, ys, h); dn = np.minimum.accumulate(dn[::-1], 0)[::-1]
    ok = hole & (up >= 0) & (dn < h) & (dn - up <= maxgap)
    yy, xx = np.nonzero(ok)
    if len(yy):
        u, d = up[yy, xx], dn[yy, xx]; t = ((yy - u) / np.maximum(d - u, 1))[:, None]
        # average 3 neighbouring columns of the boundary rows to tame noise
        def at(r, c): return (img[r, np.clip(c - 1, 0, img.shape[1] - 1)] + 2 * img[r, c] + img[r, np.clip(c + 1, 0, img.shape[1] - 1)]) / 4
        out[yy, xx] = at(u, xx) * (1 - t) + at(d, xx) * t
    left = hole & ~ok
    if left.any():
        o8 = out.clip(0, 255).astype(np.uint8)
        out[left] = cv2.inpaint(o8, cv2.dilate(left.astype(np.uint8), np.ones((3, 3), np.uint8)), 5, cv2.INPAINT_TELEA).astype(np.float32)[left]
    return out

def smoothfill(img, hole):
    """fill holes from the surrounding picture by normalised Gaussian averaging (coarser where the hole is wider);
    the 2 px next to the hole are not used, so leftover shadow edges do not leak in"""
    out = img.copy(); todo = hole.copy()
    known = (~cv2.dilate(hole.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)).astype(np.float32)
    for sg in (2.5, 5, 10, 20, 40):
        num = cv2.GaussianBlur(img * known[..., None], (0, 0), sg); den = cv2.GaussianBlur(known, (0, 0), sg)
        ok = todo & (den > 0.08)
        if ok.any(): out[ok] = (num / np.maximum(den, 1e-4)[..., None])[ok]; todo &= ~ok
        if not todo.any(): break
    return out

def hybridfill(img, hole):
    """smooth fill for the colour, plus the vertical detail of a column-wise fill taken from 3 px beyond the hole
    (keeps the painting's vertical lines running through without dragging in leftover shadow edges)"""
    big = cv2.dilate(hole.astype(np.uint8), np.ones((7, 3), np.uint8)).astype(bool)
    sm = smoothfill(img, hole); cf = colfill(img, big, maxgap=60)
    hf = cf - cv2.GaussianBlur(cf, (0, 0), 3)
    out = img.copy(); out[hole] = (sm + 0.8 * hf)[hole]
    return out

def chain2(src, W, H, r0, r1, cache, s=0.5):
    """per frame k: G[k] (3x3) maps shot-anchor coords to frame k (full-res pixels); seg[k] = shot id.
    Each frame is registered (affine) directly to its anchor frame, so errors do not pile up; when the match to the
    anchor weakens slowly (camera drift) a new anchor is linked in, when it breaks (cut, cross-fade) a new shot starts."""
    if os.path.exists(cache):
        d = np.load(cache); return d['G'], d['seg']
    w4, h4 = int(W * s), int(H * s); q0, q1 = int(r0 * s), int(r1 * s)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={w4}:{h4}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    S = np.array([[1 / s, 0, 0], [0, 1 / s, r0], [0, 0, 1]], np.float64); Si = np.linalg.inv(S)
    crit = (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 40, 1e-4)
    E = lambda Wq: S @ np.vstack([Wq, [0, 0, 1]]).astype(np.float64) @ Si
    Gs, segs = [], []; seg = 0; anc = None; Lk = np.eye(3); Wk = np.eye(2, 3, dtype=np.float32); prev = None
    while True:
        b = p.stdout.read(w4 * h4)
        if len(b) < w4 * h4: break
        g = np.frombuffer(b, np.uint8).reshape(h4, w4)[q0:q1].astype(np.float32)
        new = True
        if anc is not None and g.std() > 3:
            try: cc, Wn = cv2.findTransformECC(anc, g, Wk.copy(), cv2.MOTION_AFFINE, crit, None, 3)
            except cv2.error: cc = 0.0
            if cc > 0.93: new = False; Wk = Wn
            elif cc > 0.8 and prev is not None:   # slow drift: hand over to the previous frame as anchor
                try:
                    cc2, W2 = cv2.findTransformECC(prev, g, np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, crit, None, 3)
                    if cc2 > 0.97: Lk = E(Wk) @ Lk; anc = prev; Wk = W2; new = False
                except cv2.error: pass
        if new: seg += 1; anc = g; Lk = np.eye(3); Wk = np.eye(2, 3, dtype=np.float32)
        Gs.append(E(Wk) @ Lk); segs.append(seg); prev = g
    G, sg = np.array(Gs), np.array(segs); np.savez(cache, G=G, seg=sg); return G, sg

class Shots2:
    def __init__(s, G, seg): s.G, s.seg = G, seg
    def M(s, j, k):
        """3x3 map from frame-k pixel coords to frame-j pixel coords (same shot), or None"""
        if not (0 <= j < len(s.seg)) or s.seg[j] != s.seg[k]: return None
        return s.G[j] @ np.linalg.inv(s.G[k])

def warpH(img, M, x0, y0, w, h, val):
    T = np.array([[1, 0, x0], [0, 1, y0], [0, 0, 1]], np.float64)
    return cv2.warpPerspective(img, (M @ T).astype(np.float32), (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_CONSTANT, borderValue=val)

def lowblur(x, sig, f=4):
    """Gaussian blur done at 1/f resolution (for smooth brightness maps)"""
    h, w = x.shape[:2]
    sm = cv2.resize(x, (max(w // f, 1), max(h // f, 1)), interpolation=cv2.INTER_AREA)
    sm = cv2.GaussianBlur(sm, (0, 0), sig / f)
    return cv2.resize(sm, (w, h), interpolation=cv2.INTER_LINEAR)

def fill3(getf, sh, k, R, let, parts=None, offs=(-12, 12, -30, 30, -60, 60, -100, 100, -150, 150, -196, 196)):
    """fast version of fill2: shot registration from chain2 (no per-pair search), checks and brightness on luminance
    at low resolution, cropped to the letters' bounding box"""
    y0, y1, x0, x1 = R
    if not let.any(): return getf(k)[y0:y1, x0:x1].astype(np.float32), 1.0
    ys, xs = np.nonzero(let); by0, by1 = max(ys.min() - 24, 0), min(ys.max() + 25, y1 - y0); bx0, bx1 = max(xs.min() - 24, 0), min(xs.max() + 25, x1 - x0)
    Y0, X0 = y0 + by0, x0 + bx0; h, w = by1 - by0, bx1 - bx0
    lt = let[by0:by1, bx0:bx1]
    fk = getf(k); F = fk[Y0:Y0 + h, X0:X0 + w].astype(np.float32); Fl = F.mean(2)
    out = F.copy(); got = ~lt
    li = lt.astype(np.uint8)
    ring = cv2.dilate(li, np.ones((41, 41), np.uint8)).astype(bool) & ~cv2.dilate(li, np.ones((19, 15), np.uint8), anchor=(7, 5)).astype(bool)
    V0 = ring.astype(np.float32)
    hf_ = Fl - cv2.GaussianBlur(Fl, (0, 0), 3)
    Hh, Ww = fk.shape[:2]
    _lw = {}
    def LWj(j):
        key = tuple(on(j) for pm, on in (parts or []))
        if key not in _lw:
            m = np.zeros((Hh, Ww), np.float32)
            for (pm, on), v in zip(parts or [], key):
                if v: m[y0:y1, x0:x1] = np.maximum(m[y0:y1, x0:x1], pm)
            _lw[key] = m
        return _lw[key]
    for o in offs:
        j = k + o if abs(o) <= 30 else 4 * round((k + o) / 4)
        M = sh.M(j, k)
        if M is None: continue
        fj = getf(j)
        if fj is None: continue
        Wj = warpH(fj, M, X0, Y0, w, h, (0, 0, 0)).astype(np.float32)
        inb = warpH(np.ones((Hh, Ww), np.uint8), M, X0, Y0, w, h, 0).astype(bool)
        V = V0 * inb
        if V.sum() < 200: continue
        Wl = Wj.mean(2)
        gain = np.clip(lowblur(Fl * V, 9) / np.maximum(lowblur(Wl * V, 9), 1e-3), 0.3, 3.0)
        G = Wj * gain[..., None]
        vv = V > 0; d = np.abs(Wl * gain - Fl)[vv]; e_ = float(np.median(d))
        hg = (Wl * gain) - cv2.GaussianBlur(Wl * gain, (0, 0), 3); a_, b_ = hg[vv], hf_[vv]; tex = float(np.sqrt((b_ * b_).mean()))
        ncc = float((a_ * b_).mean() / max(np.sqrt((a_ * a_).mean() * (b_ * b_).mean()), 1e-6))
        dx, dy = (M @ np.array([X0 + w / 2, Y0 + h / 2, 1.0]))[:2] / (M[2] @ np.array([X0 + w / 2, Y0 + h / 2, 1.0])) - np.array([X0 + w / 2, Y0 + h / 2])
        if DBG: print('  o', o, 'err', round(e_, 1), 'ncc', round(ncc, 2), 'tex', round(tex, 1), 'shift', round(float(dx), 1), round(float(dy), 1))
        if e_ > 14 or (tex > 2.5 and ncc < 0.35) or np.hypot(dx, dy) > 1.2 * abs(j - k) + 4: continue
        bw = warpH(LWj(j), M, X0, Y0, w, h, 1.0) > 0.01
        take = lt & inb & ~bw & ~got
        if take.any(): out[take] = G[take]; got |= take
        if got.all(): break
    cov = float(got[lt].mean()); rest = lt & ~got
    if rest.any(): out = hybridfill(out, rest)
    full = getf(k)[y0:y1, x0:x1].astype(np.float32); full[by0:by1, bx0:bx1] = out
    return full, cov

_DIS = None
def flow_to(Fk, Fj, hole, s=0.5):
    """dense motion (k -> j) of the picture, with the static caption letters taken out: pixels under `hole`
    get the motion of the picture around them"""
    global _DIS
    if _DIS is None:
        _DIS = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    h, w = Fk.shape
    a = cv2.resize(Fk, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA).clip(0, 255).astype(np.uint8)
    b = cv2.resize(Fj, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA).clip(0, 255).astype(np.uint8)
    fl = _DIS.calc(a, b, None)
    hs = cv2.resize(hole.astype(np.uint8), (a.shape[1], a.shape[0]), interpolation=cv2.INTER_NEAREST)
    kn = (cv2.dilate(hs, np.ones((5, 5), np.uint8)) == 0).astype(np.float32)
    num = cv2.GaussianBlur(fl * kn[..., None], (0, 0), 6); den = cv2.GaussianBlur(kn, (0, 0), 6)[..., None]
    sm = num / np.maximum(den, 1e-3)
    fl = np.where(kn[..., None] > 0, fl, sm)
    fl = cv2.resize(fl, (w, h), interpolation=cv2.INTER_LINEAR) / s
    return fl

def fill4(getf, k, R, let, parts=None, offs=(-8, 8, -20, 20, -40, 40, -70, 70, -110, 110, -160, 160)):
    """picture under the letters `let` (region R of frame k) from neighbouring frames, matched by dense optical flow
    (paintings, blurred backdrops and zooms can move differently in different parts of the frame); every copied pixel
    must agree with its surroundings in that neighbour; the rest is filled from around it."""
    y0, y1, x0, x1 = R
    fk = getf(k); Hh, Ww = fk.shape[:2]
    if not let.any(): return fk[y0:y1, x0:x1].astype(np.float32), 1.0
    ys, xs = np.nonzero(let)
    P = 48; by0, by1 = max(ys.min() + y0 - P, 0), min(ys.max() + y0 + P + 1, Hh); bx0, bx1 = max(xs.min() + x0 - P, 0), min(xs.max() + x0 + P + 1, Ww)
    h, w = by1 - by0, bx1 - bx0
    lt = np.zeros((h, w), bool); lt[y0 - by0 + 0:y1 - by0, x0 - bx0:x1 - bx0] = let[max(by0 - y0, 0):max(by0 - y0, 0) + (y1 - max(by0, y0)), max(bx0 - x0, 0):max(bx0 - x0, 0) + (x1 - max(bx0, x0))] if False else False
    # letters in box coords
    lt = np.zeros((h, w), bool)
    sy0, sy1 = max(y0, by0), min(y1, by1); sx0, sx1 = max(x0, bx0), min(x1, bx1)
    lt[sy0 - by0:sy1 - by0, sx0 - bx0:sx1 - bx0] = let[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0]
    F = fk[by0:by1, bx0:bx1].astype(np.float32); Fl = F.mean(2)
    out = F.copy(); got = ~lt
    li = lt.astype(np.uint8)
    hole = cv2.dilate(li, np.ones((19, 15), np.uint8), anchor=(7, 5)).astype(bool)   # letters + their shadow
    ring = cv2.dilate(li, np.ones((41, 41), np.uint8)).astype(bool) & ~hole
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    hf_ = Fl - cv2.GaussianBlur(Fl, (0, 0), 3)
    _lw = {}
    def LWj(j):   # letters on screen in frame j (box coords, with a margin for their shadow)
        key = tuple(on(j) for pm, on in (parts or []))
        if key not in _lw:
            m = np.zeros((h, w), np.uint8)
            for (pm, on), v in zip(parts or [], key):
                if v: m[sy0 - by0:sy1 - by0, sx0 - bx0:sx1 - bx0] |= pm[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0] > 0
            _lw[key] = m
        return _lw[key]
    for o in offs:
        j = k + o if abs(o) <= 30 else 4 * round((k + o) / 4)
        fj = getf(j) if 0 <= j else None
        if fj is None: continue
        Fj = fj[by0:by1, bx0:bx1].astype(np.float32); Fjl = Fj.mean(2)
        fl = flow_to(Fl, Fjl, hole | LWj(j).astype(bool))
        mx, my = gx + fl[..., 0], gy + fl[..., 1]
        Wj = cv2.remap(Fj, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(-1, -1, -1))
        inb = Wj[..., 0] >= 0; Wl = Wj.mean(2)
        V = (ring & inb).astype(np.float32)
        if V.sum() < 300: continue
        gain = np.clip(lowblur(Fl * V, 9) / np.maximum(lowblur(np.maximum(Wl, 0) * V, 9), 1e-3), 0.3, 3.0)
        Gl = Wl * gain
        # local agreement around each pixel (in the ring), and overall texture agreement
        err = lowblur(np.abs(Gl - Fl) * V, 8) / np.maximum(lowblur(V, 8), 1e-3)
        hg = Gl - cv2.GaussianBlur(Gl, (0, 0), 3); vv = V > 0; a_, b_ = hg[vv], hf_[vv]
        tex = float(np.sqrt((b_ * b_).mean())); ncc = float((a_ * b_).mean() / max(np.sqrt((a_ * a_).mean() * (b_ * b_).mean()), 1e-6))
        if DBG: print('  o', o, 'ncc', round(ncc, 2), 'tex', round(tex, 1), 'err med', round(float(np.median(err[lt])), 1), 'flow', np.round(np.median(fl[lt], 0), 1))
        if tex > 2.5 and ncc < 0.5: continue
        blocked = cv2.remap(LWj(j).astype(np.float32), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=1) > 0.01
        take = lt & inb & ~blocked & ~got & (err < 6 + 0.04 * Fl)
        if take.any(): out[take] = (Wj * gain[..., None])[take]; got |= take
        if got.all(): break
    cov = float(got[lt].mean()); rest = lt & ~got
    if rest.any(): out = hybridfill(out, rest)
    res = fk[y0:y1, x0:x1].astype(np.float32)
    res[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0] = out[sy0 - by0:sy1 - by0, sx0 - bx0:sx1 - bx0]
    return res, cov

_LAST = {}
def refine2(getf, sh, j, k, regrows, s=0.25):
    """registration of frame j onto frame k (3x3, k -> j), affine on the caption-free rows; warm-started from the
    previous frame's result for the same offset, else from the chained estimate. None when it does not match."""
    o = j - k; key = (j, k)
    if key in _RC: return _RC[key]
    if len(_RC) > 6000: _RC.clear()
    r0, r1 = regrows
    def g(x): return cv2.resize(cv2.cvtColor(np.ascontiguousarray(x[r0:r1]), cv2.COLOR_RGB2GRAY), None, fx=s, fy=s, interpolation=cv2.INTER_AREA).astype(np.float32)
    S = np.array([[1 / s, 0, 0], [0, 1 / s, r0], [0, 0, 1]]); Si = np.linalg.inv(S)
    lk = _LAST.get(o)
    M0 = lk[1] if lk is not None and lk[0] == k - 1 else np.vstack([sh.M(j, k), [0, 0, 1]])
    W0 = (Si @ M0 @ S)[:2].astype(np.float32)
    fa, fb = getf(k), getf(j); res = None
    A = _GC.get(k); B = _GC.get(j)
    if A is None: A = _GC[k] = g(fa)
    if B is None: B = _GC[j] = g(fb)
    if len(_GC) > 600: [_GC.pop(x) for x in list(_GC)[:200]]
    if A.std() > 3 and B.std() > 3:
        try:
            cc, Wq = cv2.findTransformECC(A, B, W0, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 25 if lk else 60, 1e-4), None, 3)
            _CC[key] = cc
            if cc > CCMIN: res = S @ np.vstack([Wq, [0, 0, 1]]) @ Si
        except cv2.error: pass
    _RC[key] = res
    if res is not None: _LAST[o] = (k, res)
    return res
_GC = {}
_CC = {}
CCMIN = float(os.environ.get('GZ_CCMIN', '0.8'))

def fill5(getf, sh, k, R, let, regrows, parts=None, offs=tuple(x for d in range(12, 200, 12) for x in (-d, d))):
    """fill3 with per-pair registration (refine2) instead of the shot chain"""
    y0, y1, x0, x1 = R
    fk = getf(k); Hh, Ww = fk.shape[:2]
    if not let.any(): return fk[y0:y1, x0:x1].astype(np.float32), 1.0
    ys, xs = np.nonzero(let); by0, by1 = max(ys.min() - 24, 0), min(ys.max() + 25, y1 - y0); bx0, bx1 = max(xs.min() - 24, 0), min(xs.max() + 25, x1 - x0)
    Y0, X0 = y0 + by0, x0 + bx0; h, w = by1 - by0, bx1 - bx0
    lt = let[by0:by1, bx0:bx1]
    F = fk[Y0:Y0 + h, X0:X0 + w].astype(np.float32); Fl = F.mean(2)
    out = F.copy(); got = ~lt
    li = lt.astype(np.uint8)
    ring = cv2.dilate(li, np.ones((41, 41), np.uint8)).astype(bool) & ~cv2.dilate(li, np.ones((19, 15), np.uint8), anchor=(7, 5)).astype(bool)
    V0 = ring.astype(np.float32)
    hf_ = Fl - cv2.GaussianBlur(Fl, (0, 0), 3)
    hole = cv2.dilate(li, np.ones((19, 15), np.uint8), anchor=(7, 5)).astype(bool)
    bref = smoothfill(F, cv2.dilate(li, np.ones((9, 7), np.uint8), anchor=(2, 2)).astype(bool)).mean(2)   # rough picture level under the letters
    _lw = {}
    def LWj(j):
        key = tuple(on(j) for pm, on in (parts or []))
        if key not in _lw:
            m = np.zeros((Hh, Ww), np.float32)
            for (pm, on), v in zip(parts or [], key):
                if v: m[y0:y1, x0:x1] = np.maximum(m[y0:y1, x0:x1], pm)
            _lw[key] = m
        return _lw[key]
    ones = None
    for o in offs:
        j = k + o if abs(o) <= 30 else 4 * round((k + o) / 4)
        if not (0 <= j < len(sh.G)) or not sh.same(j, k): continue   # never across a cut or a dissolve
        fj = getf(j)
        if fj is None: continue
        M = refine2(getf, sh, j, k, regrows)
        if M is None: continue
        Wj = warpH(fj, M, X0, Y0, w, h, (0, 0, 0)).astype(np.float32)
        if ones is None: ones = np.ones((Hh, Ww), np.uint8); gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
        inb = warpH(ones, M, X0, Y0, w, h, 0).astype(np.float32)
        inb = inb > 0.99
        bw = warpH(LWj(j), M, X0, Y0, w, h, 1.0) > 0.01
        V = V0 * inb
        if V.sum() < 200: continue
        Wl = Wj.mean(2)
        vw_ = lowblur(V, 9); num_ = lowblur(Fl * V, 9); den_ = lowblur(Wl * V, 9)
        g0 = float(np.median(Fl[V > 0]) / max(np.median(Wl[V > 0]), 1e-3)) if (V > 0).any() else 1.0
        gain = np.clip(np.where((vw_ > 0.03) & (den_ > 1e-2), num_ / np.maximum(den_, 1e-3), g0), 0.3, 3.0)   # far from any usable pixel: the overall brightness ratio
        Gl = Wl * gain; vv = V > 0
        e_ = float(np.median(np.abs(Gl - Fl)[vv]))
        hg = Gl - cv2.GaussianBlur(Gl, (0, 0), 3); a_, b_ = hg[vv], hf_[vv]; tex = float(np.sqrt((b_ * b_).mean()))
        ncc = float((a_ * b_).mean() / max(np.sqrt((a_ * a_).mean() * (b_ * b_).mean()), 1e-6))
        c = np.array([X0 + w / 2, Y0 + h / 2, 1.0]); q = M @ c; dx, dy = q[:2] / q[2] - c[:2]
        q0 = np.vstack([sh.M(j, k), [0, 0, 1]]) @ c; ddev = float(np.hypot(*(q[:2] / q[2] - q0[:2] / q0[2])))   # disagreement with the frame-to-frame motion chain
        lgm = np.where(vv, np.log(gain), np.nan)
        rowm = np.nanmedian(lgm, 1, keepdims=True) if vv.any() else 0
        gsd = float(np.nanstd(lgm - rowm))   # brightness change that is not a smooth top-to-bottom darkening: a different picture (cross-fade)
        Gc = (Wj * gain[..., None]); chroma = float(np.median(np.abs(Gc / np.maximum(Gc.mean(2, keepdims=True), 8) - F / np.maximum(Fl[..., None], 8)).sum(2)[vv]))
        gmed = float(np.median(gain[lt])) if lt.any() else 1.0
        if DBG: print('  o', o, 'cc', round(_CC.get((j, k), 0), 3), 'err', round(e_, 1), 'ncc', round(ncc, 2), 'tex', round(tex, 1), 'gsd', round(gsd, 3), 'chroma', round(chroma, 3), 'gmed', round(gmed, 2), 'shift', round(float(dx), 1), round(float(dy), 1))
        if e_ > 14 or (tex > 2.5 and ncc < max(0.35, 0.8 - abs(j - k) / 60)) or np.hypot(dx, dy) > 1.2 * abs(j - k) + 4 or gsd > GSD or chroma > 0.15 or _CC.get((j, k), 1) < 0.95 or (tex <= 2.5 and (_CC.get((j, k), 1) < 0.985 or e_ > 3)): continue   # flat picture: the texture check cannot vouch for the match
        lettery = cv2.dilate(((Gl - bref) > 40).astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)   # a neighbour's own caption letters that slipped past the visibility check
        take = lt & inb & ~bw & ~got & ~lettery
        if take.any(): out[take] = (Wj * gain[..., None])[take]; got |= take
        if got.all(): break
    cov = float(got[lt].mean()); rest = lt & ~got
    if rest.any(): out = hybridfill(out, rest)
    full = fk[y0:y1, x0:x1].astype(np.float32); full[by0:by1, bx0:bx1] = out
    return full, cov
