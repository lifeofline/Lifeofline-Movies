#!/bin/bash
# job.sh ID : render one Ghalib episode's caption fix on a GitHub runner and push it to tmp-vis4-ID + golive queue
set -u
ID=$1; ROOT=$(pwd); R=https://x-access-token:$TOK@github.com/$REPO
git config --global user.name Lifeofline; git config --global user.email movies@lifeofline.com
report() { # record a status line in vis-ci-status/s/<id>.txt (append-safe, retries on races)
  ( d=$(mktemp -d); cd $d; git init -q
    for k in $(seq 1 10); do
      if git fetch -q --depth 1 $R vis-ci-status 2>/dev/null; then git checkout -q -f FETCH_HEAD; else git checkout -q --orphan st; fi
      mkdir -p s; echo "$1" > s/$ID.txt; git add s; git commit -qm "$ID $1"
      git push -q $R HEAD:refs/heads/vis-ci-status 2>/dev/null && break; sleep $((RANDOM%10+3)); done ) ; }
sudo apt-get update -qq >/dev/null; sudo apt-get install -y -qq ffmpeg libfribidi0 libraqm0 libharfbuzz0b >/dev/null 2>&1
pip -q install numpy pillow opencv-python-headless scipy >/dev/null 2>&1
npm i -s playwright@1.47.2 >/dev/null 2>&1 && npx -y playwright@1.47.2 install --with-deps chromium >/dev/null 2>&1
F=$(python3 -c "import json;print(json.load(open('pipe/docfolder.json'))['$ID'])")
SB=$(python3 -c "import json;print(json.load(open('ci/src.json'))['$ID'])")
export GZ_SRC=$ROOT/src GZ_FONTS=$ROOT/pipe/fonts
mkdir -p "src/$F" live
git init -q fetch; cd fetch
git fetch -q --depth 1 $R $SB || { report "FAIL fetch $SB"; exit 0; }
python3 - "$ROOT" "$F" 2>$ROOT/asm.err <<'PY' || { report "FAIL assemble $(tail -3 $ROOT/asm.err | tr "\n" " ")"; exit 0; }
import json,subprocess,sys
root,F=sys.argv[1],sys.argv[2]
fo=json.load(open(root+'/pipe/folders.json'))[F]
names=subprocess.run(['git','ls-tree','-r','--name-only','FETCH_HEAD'],capture_output=True,text=True).stdout.splitlines()
for n in (fo['w'][0],fo['t'][0]):
    parts=sorted(x for x in names if x.startswith(F+'/'+n+'.p'))
    assert parts, n
    with open(root+'/src/'+F+'/'+n,'wb') as o:
        for x in parts: o.write(subprocess.run(['git','show','FETCH_HEAD:'+x],capture_output=True).stdout)
PY
LW=""; LT=""
if grep -qx "$ID" $ROOT/ci/live.txt; then
  git fetch -q --depth 1 $R gzlive-$ID || { report "FAIL fetch live"; exit 0; }
  for k in w t; do git ls-tree --name-only FETCH_HEAD | grep "^$k.mp4.p" | sort | while read p; do git show "FETCH_HEAD:$p"; done > $ROOT/live/$k.mp4; done
  LW=$ROOT/live/w.mp4; LT=$ROOT/live/t.mp4
fi
cd $ROOT; rm -rf fetch
for f in "src/$F"/* $LW $LT; do ffprobe -v error "$f" >/dev/null 2>&1 || { report "FAIL missing $f"; exit 0; }; done
if [[ $ID =~ ^e[0-9][0-9]$ ]]; then RT="{}"; export GZ_EBOT_W=780 GZ_EBOT_T=1720; [ ${ID#e} -le 54 ] && export GZ_RULE_W=1   # famous ghazals: intro previews couplets (never retime); 3-line English
elif [ -s ci/retime/$ID.json ]; then RT=$(cat ci/retime/$ID.json); else
  pip -q install onnxruntime >/dev/null 2>&1
  ( git init -q wmf; cd wmf; git fetch -q --depth 1 $R tmp-asr || exit 1
    for m in decoder_model_quantized decoder_with_past_model_quantized encoder_model_quantized; do
      git ls-tree -r --name-only FETCH_HEAD | grep "^wm/$m.onnx.p" | sort | while read p; do git show "FETCH_HEAD:$p"; done > $ROOT/asr/wm/$m.onnx; done ) || { report "FAIL asr model"; exit 0; }
  rm -rf wmf; python3 rt/epasr.py $ID > asr.log 2>&1 || { report "FAIL asr $(tail -2 asr.log | tr '\n' ' ' | cut -c1-200)"; exit 0; }
  RTS=rt/retime2.py; [[ $ID =~ ^e[0-9][0-9]$ ]] && RTS=rt/retime3.py; RT=$(python3 $RTS $ID 2>rtx.log) || { report "FAIL retime $(tail -2 rtx.log | tr '\n' ' ' | cut -c1-200)"; exit 0; }
fi
echo "RETIME $ID $RT"
cd pipe
GZ_RETIME="$RT" python3 tri4.py $ID 0 > prep.log 2>&1
GZ_RETIME="$RT" GZ_LIVE_W=$LW GZ_LIVE_T=$LT GZ_ONLY=w python3 tri4.py $ID > rw.log 2>&1 &
GZ_RETIME="$RT" GZ_LIVE_W=$LW GZ_LIVE_T=$LT GZ_ONLY=t python3 tri4.py $ID > rt.log 2>&1; wait
cat prep.log rw.log rt.log | grep -v Warning | grep -v _ureduce | tail -20
[ "$(cat rw.log rt.log | grep -c "done $ID")" = 2 ] || { report "FAIL render $(tail -2 rw.log rt.log | tr '\n' ' ' | cut -c1-300)"; exit 0; }
O=out/$ID; mkdir -p $ROOT/res/$ID; cd $ROOT/res
echo "$RT" > $ID/rt.txt; cp $ROOT/rt/$ID.asr.json $ID/ 2>/dev/null
ffmpeg -nostdin -v error -y -i $ROOT/pipe/$O/t.mp4 -vf "fps=1/3,scale=162:288,tile=16x10" -frames:v 1 $ID/chk_t.jpg
ffmpeg -nostdin -v error -y -i $ROOT/pipe/$O/w.mp4 -vf "fps=1/3,scale=256:144,tile=12x14" -frames:v 1 $ID/chk_w.jpg
split -b 90m -d -a 2 $ROOT/pipe/$O/w.mp4 $ID/w.mp4.p; split -b 90m -d -a 2 $ROOT/pipe/$O/t.mp4 $ID/t.mp4.p
git init -q; git checkout -q -b tmp-vis4-$ID; git add .; git commit -qm "caption fix $ID"
for k in 1 2 3; do git push -q -f $R tmp-vis4-$ID && break; sleep 10; done
[ "$(git ls-remote $R refs/heads/tmp-vis4-$ID | cut -f1)" = "$(git rev-parse HEAD)" ] || { report "FAIL push"; exit 0; }
# queue go-live (append to golive.json on tmp-vis-golive, retry on races)
G=$(mktemp -d); cd $G; git init -q
for k in $(seq 1 15); do
  git fetch -q --depth 1 $R tmp-vis-golive && git checkout -q -f FETCH_HEAD
  python3 -c "
import json,sys,time
L=json.load(open('golive.json')); L=[x for x in L if x['id']!='$ID']
L.append({'id':'$ID','branch':'tmp-vis4-$ID','retime':json.loads(sys.argv[1]),'ts':int(time.time())})
json.dump(L,open('golive.json','w'),indent=0)" "$RT"
  git add golive.json; git commit -qm "golive $ID"; git push -q $R HEAD:tmp-vis-golive && { report "OK"; exit 0; }
  sleep $((RANDOM%20+5))
done
report "FAIL golive"; exit 0
