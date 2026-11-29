# retime3.py (old series: up to 5 phrases, span<=16 s, near-ties go to the one closest to the caption)
# retime2.py ID : caption retime from the episode's own voice (rt/<id>.asr.json) -> JSON {orig caption start: [new start, new end]}
# A sher is moved only when its caption start misses the recited couplet by more than TOL seconds.
import sys, os, json, re, difflib
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOL, TAIL, WIN = 3.0, 1.15, 45.0
eid = sys.argv[1]
J = json.load(open(S + '/pipe/rekhta_eps.json')); E = next(e for e in J['eps'] if e['id'] == eid)
A = [p for p in json.load(open(f'{S}/rt/{eid}.asr.json')) if p[2] and not re.search(r'(\b\S+\b)( \1){5,}', p[2])]
def norm(s):
    s = re.sub(r'[^ऀ-ॿ]', '', s)
    s = re.sub('[़ँं्]', '', s)          # nukta, chandrabindu, anusvara, virama
    return s.replace('ब़', 'ब')
out, dbg = {}, []
for sh in E['shers']:
    t, e = float(sh['t']), float(sh['e']); target = norm(sh['text'])
    cands = []
    for i in range(len(A)):
        if abs(A[i][0] - t) > WIN: continue
        txt = ''
        for j in range(i, min(i + 5, len(A))):
            if A[j][1] - A[i][0] > 16: break
            txt += norm(A[j][2])
            cands.append((difflib.SequenceMatcher(None, target, txt).ratio(), (A[i][0], A[j][1])))
    top = max([c[0] for c in cands] or [0])
    near = [c for c in cands if c[0] >= top - 0.05]
    r, span = min(near, key=lambda c: (abs(c[1][0] - t), -c[0])) if near else (0, None)
    dbg.append((t, round(r, 2), span))
    if span and r >= 0.6 and abs(span[0] - t) > TOL:
        out[str(t)] = [round(span[0], 2), round(span[1] + TAIL, 2)]
print(json.dumps(out))
if os.environ.get('RT_DEBUG'): [print(d, file=sys.stderr) for d in dbg]
