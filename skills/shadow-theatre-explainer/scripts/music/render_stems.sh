#!/bin/bash
# render_stems.sh <audio_dir> [soundfont]  — renders every <stem>.mid in the folder to <stem>.wav (48 kHz, dry: reverb is added in the mix)
set -e
D=$1; SF=${2:-/usr/share/sounds/sf2/FluidR3_GM.sf2}
for m in "$D"/*.mid; do fluidsynth -ni -g 0.5 -o synth.reverb.active=0 -o synth.chorus.active=0 -r 48000 -F "${m%.mid}.wav" "$SF" "$m" >/dev/null 2>&1 & done
wait; ls "$D"/*.wav
