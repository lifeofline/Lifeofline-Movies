# epasr.py ID : ASR of an episode's own voice track in short pause-bounded phrases -> rt/<id>.asr.json [[start,end,text],...]
import sys, os, json, re, subprocess, time, numpy as np
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, S + '/asr')
from asr2 import ASR2
eid = sys.argv[1]
F = json.load(open(S + '/pipe/docfolder.json'))[eid]; FO = json.load(open(S + '/pipe/folders.json'))[F]
p = os.environ.get("GZ_SRC", "/mnt/user-data/uploads/Ghalib Zinda Hai/Episodes") + f"/{F}/{FO['w'][0]}"
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
dur = len(x) / 16000
o = subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-af", "silencedetect=noise=-35dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip([float(v) for v in re.findall(r"silence_start: ([\d.]+)", o)], [float(v) for v in re.findall(r"silence_end: ([\d.]+)", o)]))
# speech phrases = gaps between silences; split long phrases at their quietest point so each is <= 9 s
sp, prev = [], 0.0
for a, b in sil:
    if a - prev > 0.15: sp.append([prev, a])
    prev = b
if dur - prev > 0.15: sp.append([prev, dur])
out = []
def cut(a, b):
    if b - a <= 9: out.append([a, b]); return
    seg = x[int((a + 3) * 16000):int((b - 3) * 16000)]
    w = 1600; e = np.convolve(seg ** 2, np.ones(w), 'valid'); m = a + 3 + int(np.argmin(e)) / 16000 + w / 32000
    cut(a, m); cut(m, b)
for a, b in sp: cut(a, b)
asr = ASR2(S + '/asr/wm'); t0 = time.time(); res = []
for a, b in out:
    seg = x[max(0, int((a - 0.1) * 16000)):int((b + 0.1) * 16000)]
    res.append([round(a, 2), round(b, 2), asr.transcribe(seg) if b - a > 0.3 else ''])
json.dump(res, open(f'{S}/rt/{eid}.asr.json', 'w'), ensure_ascii=False)
print(eid, round(dur), 's audio,', len(res), 'phrases,', round(time.time() - t0), 's')
