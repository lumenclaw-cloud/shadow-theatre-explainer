#!/bin/bash
# assemble.sh <picture.mp4> <score.wav> <final.mp4> [LUFS=-14]
# Two-pass loudness normalisation (measure, then apply linearly) to streaming loudness, AAC 224k, faststart.
set -e
PIC=$1; WAV=$2; OUT=$3; I=${4:--14}
J=$(ffmpeg -hide_banner -i "$WAV" -af loudnorm=I=$I:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g() { echo "$J" | python3 -c "import sys,json; print(json.load(sys.stdin)['$1'])"; }
F="loudnorm=I=$I:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000"
ffmpeg -y -loglevel error -i "$PIC" -i "$WAV" -filter:a "$F" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -profile:v high -level 4.2 -c:a aac -b:a 224k -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
