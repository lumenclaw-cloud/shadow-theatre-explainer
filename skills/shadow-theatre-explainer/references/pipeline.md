# Pipeline: commands, timings, troubleshooting

## Project layout

```
<project>/
  index.html          loads fonts, engine/*.js, film.js
  film.js             CAPS, CHAPTERS, LABELS, KEEP, scenes, SCN, END, TITLE, ENDCARD, BOBF
  score.py, mix.py    the score (music_lib) and the mix (mix_lib)
  engine/  music/     copies of the skill's scripts/engine and scripts/music
  fonts/              from fetch_fonts.sh (≈30 MB; don't commit)
  audio/              stems .mid/.wav, score_mix.wav
  stills/ out/        review frames; render segments, picture.mp4, final.mp4
```

## Order of work and rough timings

| Step | Command | Time |
|---|---|---|
| fonts | `fetch_fonts.sh <project>` | ~10 s |
| server | `python3 -m http.server 8765 --bind 127.0.0.1` from the project (background, long timeout) | — |
| caption check | `node captions.js <url> <project>/subs.srt` | seconds |
| stills | `node stills.js <url> <dir> t…` then `python3 sheet.py <dir> sheet.jpg t…` and Read the sheet | ~0.1 s/frame |
| overlap QC | `node qc.js <url> 0 <END> 0.1` → `flagged 0` | ~5 min for 200 s |
| score | `python3 score.py && bash music/render_stems.sh audio && python3 mix.py` | ~30 s |
| melody check | `python3 music/pitchcheck.py audio/lead.wav <t0> 0.25 16` | seconds |
| render | `render_all.sh <project> <END> 60 4 8765` (background) | ~4–5 frames/s per worker → ~10 min per 3 min of film |
| assemble | `assemble.sh out/picture.mp4 audio/score_mix.wav out/final.mp4` | ~1 min |

Review rhythm that worked: sheets of 8 stills per chapter after writing it; fix; re-render only those stills; overlap QC on the whole
film before rendering; caption check every time the script changes.

## Agent-shell notes

- Foreground `sleep` may be blocked: launch long jobs (render_all.sh, full QC) with background execution and wait for the completion
  notification; for "tell me when done" use a background `until … ; do sleep 5; done` loop rather than polling.
- The background web server can hit its time limit and stop; if stills or renders suddenly fail to load, restart it.
- A caption fix during a render: kill the worker whose frame range contains the change (`pkill -f "render_worker.js .* <f0> <f1>"`),
  delete its segment, restart just that worker; the others keep going.
- Every render: `render_all.sh` prints per-segment frame counts and the expected total — they must match before concatenating.
- After assembling, extract a few frames from the *final* file (`ffmpeg -ss t -i final.mp4 -frames:v 1 …`) and look at them: that is
  the only check that the muxed file is right.

## Determinism

All randomness comes from seeded `mulberry32` (picture) or `random.seed` / `np.random.default_rng(seed)` (music, foley), and every
frame is a pure function of `t`, so segments rendered by different workers join seamlessly and a re-render is identical.
Never use `Math.random()`, `Date.now()` or state carried between frames in a scene.

## Re-timing tools

- `SH(fn, d)` — a scene played d seconds later. Keep d a multiple of the bar (2.0 s at 120 BPM 4/4, 1.0 s at 180 BPM 3/4).
- `Score.take(ev, o0, o1, d)` — lift [o0, o1) from another score's events (e.g. load an earlier `score.py` with `exec` into a dict
  up to its `write` call and read `S.ev`), with the same d; it closes notes at o1 and resets controllers at the new start.
- Scenes can run past their original end; labels that faded by the old end stay faded — re-check captions and the overlap test.
