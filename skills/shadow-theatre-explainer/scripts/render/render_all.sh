#!/bin/bash
# render_all.sh <project_dir> <end_seconds> [fps=60] [workers=4] [port=8765] [page=index.html]
# Serves the project, renders it in parallel segments, checks every segment's frame count, concatenates to out/picture.mp4.
# ~4–5 rendered frames/s per worker at 1080×1920 → a 3-minute film at 60 fps takes ~10 minutes with 4 workers.
# Run it in the background (it waits for its workers); a foreground sleep may be blocked in agent shells.
set -e
P=$(cd "$1" && pwd); END=$2; FPS=${3:-60}; NW=${4:-4}; PORT=${5:-8765}; PAGE=${6:-index.html}
HERE=$(cd "$(dirname "$0")" && pwd); mkdir -p "$P/out"
if ! curl -s -o /dev/null "http://127.0.0.1:$PORT/$PAGE"; then (cd "$P" && nohup python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 &); sleep 1; fi
TOTAL=$(python3 -c "print(round($END*$FPS))"); PER=$(( (TOTAL + NW - 1) / NW ))
for ((i=0; i<NW; i++)); do f0=$((i*PER)); f1=$(( (i+1)*PER < TOTAL ? (i+1)*PER : TOTAL ));
  node "$HERE/render_worker.js" "http://127.0.0.1:$PORT/$PAGE" $f0 $f1 "$P/out/seg$i.mp4" $FPS > "$P/out/seg$i.log" 2>&1 & done
wait
: > "$P/out/concat.txt"; SUM=0
for ((i=0; i<NW; i++)); do n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$P/out/seg$i.mp4"); SUM=$((SUM+n)); echo "seg$i $n frames"; echo "file 'seg$i.mp4'" >> "$P/out/concat.txt"; grep -i "err" "$P/out/seg$i.log" || true; done
echo "total $SUM / expected $TOTAL"
(cd "$P/out" && ffmpeg -y -loglevel error -f concat -safe 0 -i concat.txt -c copy picture.mp4)
echo "picture: $P/out/picture.mp4"
