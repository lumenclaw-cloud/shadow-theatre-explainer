---
name: "shadow-theatre-explainer"
description: Make vertical (9:16, 1080×1920, 60 fps) silhouette / shadow-theatre animated explainer films about an idea, a thinker, a book, an experiment or a social phenomenon — a script that opens with a question, glances at a few everyday examples, explains the idea through the story of how it was found (origin story and explanation told as one), gives brief counter-arguments and ends on a callback and a question; deterministic canvas animation rendered with Playwright + ffmpeg; an original theme-and-variations score (MIDI → FluidSynth) whose band fits the subject's culture; Chinese captions placed clear of the TikTok/Douyin/Reels overlays. Use this whenever the user asks for a 科普短视频 / 知识短片 / 动画解说 / 竖屏视频 / 剪影风格 / 皮影幕布风格 video about a concept (philosophy, psychology, sociology, economics, history, a thinker's theory), asks for "the same style as before", or wants an article, theory or book turned into a short animated film with music — even if they don't name the tools or the style.
---

# Shadow-theatre explainer films

This skill makes a finished short film, not a storyboard: a 3–3.5 minute vertical video where black cut-paper silhouettes act out an
idea on a lit screen inside a period frame, with captions underneath and an original score that moves with the picture.
It was distilled from four films made in a long back-and-forth with one creator — 《模仿欲望》 (René Girard × Peter Thiel), 《平庸之恶》 (Hannah Arendt),
《英雄之旅》 (Joseph Campbell) and 《卢德主义》 (the Luddites → AI) —
and every rule below comes from something that creator asked for or rejected in review (the Chinese quotes are their original notes).

**Deliverables** (put them in the user's working directory; if your environment has a file-sending tool, send the video with it):
`<标题>_9x16.mp4` (H.264 + AAC, 60 fps, −14 LUFS), `<标题>_字幕.srt`, `<标题>_配乐.wav`. No voiceover.

## How to work

- **Decide and deliver.** The original creator said 「你来决定 不要通知我 你直接做完视频再给我」, and that is the default unless the
  person you work with asks to be consulted. Don't ask design questions; make the choices,
  finish the film, send it, then explain the structure in a short Chinese summary. Give one-line progress notes on long jobs.
- **Be honest about QC.** You can't watch or listen. Say that you checked by stills, the overlap test, pitch tracking and loudness, and
  invite notes by chapter.
- **Expect revisions, and make them cheap.** Feedback arrives as content ("太浅显了", "反例举得太快", "解决方案太拖沓") or music
  ("音乐我不喜欢"). Keep scenes as pure functions of time and keep the score on a bar grid so a re-cut is a re-timing, not a rebuild
  (see "Re-cutting" below).

## The house rules (and why)

1. **Story arc** (the creator's own structure, after three revisions — the most important rule):
   提出问题 → 身边的现象（简略带过） → 背景故事 × 解释概念（一体：在故事里把概念讲完整） → 反对的声音（简洁） → callback + 以问题收尾.
   - **Story and explanation are one narrative, story first.** Follow the thinker through the event: where and when, what everyone
     expected, what they actually found, the name they gave it — then unpack that name without leaving the story's people and places.
     Don't write a concept chapter followed by a separate history chapter: the user rejected that order (「背景故事应该在解释概念前面
     或者说这两个是一体的 叙事风格」) — it makes the explanation abstract and the story a repeat.
   - **Everyday phenomena are a glance, not a chapter**: 2–3 quick scenes, 10–15 s, then a line that opens the story. The hook and
     the callback already bring the idea home.
   - Explain the idea *completely* before complicating it; objections are short and sharp; end on a question, not a lecture. Lists
     of advice ("四条实践") felt 拖沓 — show one small humane act in the callback scene instead and let a question carry the rest.
2. **Open with a question; end with a callback.** The opening image and line return at the end, changed (same counter, same sentence,
   but this time the stamp doesn't come down). The last caption is a question aimed at the viewer. **Hold the title**: once the
   title card is up, keep it on screen with no caption for 2–3 s longer than its animation needs (≈6 s in all) before the first
   phenomenon — the user asked for this (「幕布出来到衔接到介绍之间可以加2-3秒 让用户意识到这是什么」).
3. **Depth with care.** Include the strongest real criticisms (e.g. Stangneth's Eichmann tapes, Haslam & Reicher's "engaged
   followership", Habermas on Arendt's polis). Verify every name, date and number with a web search; hedge where sources differ
   ("很可能", "一个流传很广的说法"); attribute only what the person actually said. On contested questions (technology and work,
   economics) be 客观公正: give each side its strongest evidence and name who argues it (economists' long-run gains *and* Allen's
   "Engels' pause"; an optimist's ATM *and* a worrier's AI), show violence on both sides plainly, and correct the brief when the record
   differs (say so in the summary).
4. **Sharp, tasteful, not partisan.** Copy can be 辛辣尖锐, built from everyday phrases people really say
   (「上面决定的，我只管执行」), but must not attack a specific political party or government directly. Historical regimes are history;
   contemporary examples come from offices, group chats, service counters, platforms.
5. **Never draggy.** One caption ≈ 3.4–4.8 s, ≤ 6.6 characters per second; a scene holds 1–3 captions; chapters 25–45 s;
   every caption carries new information.
6. **Text never covers animation.** Captions live under the screen; labels inside the screen sit only on empty linen. The overlap test
   must report 0.
7. **Safe zones for short-video apps.** Everything important lives between y≈200 and y≈1440 and away from the right edge: the bottom
   quarter (account, description, music ticker) and a right-hand button column are covered on TikTok/Douyin/Reels.
8. **Style the frame after the subject's culture** (French salon mirror for Girard, Weimar shadow theatre for Arendt) and keep the
   silhouette look the user loved: black jointed figures, pale props, a lit screen, one accent colour with a meaning.
9. **Music must be music**: one clear, regular theme (8-bar phrases built from one repeated rhythmic cell), a contrasting second theme,
   variations mapped to chapters, played by the band the subject's world would have heard. An ambient canon/Boléro-style ostinato was
   rejected ("音乐我不喜欢 … 应该模仿小提琴 弦乐 华尔兹 … 旋律要规律 后面要有变奏"). When the story crosses eras, keep one tune and
   change the band and the metre on the same 2-s bar (6/8 folk ↔ 4/4 machine ↔ synths) so the shift is audible (「要有时代的shift感」).
10. **Smooth.** Cross-dissolves (0.7 s) between scenes, eased camera moves (log-zoom), figures that walk, sit and reach with IK; no cuts
    to black mid-film.

## Workflow

### 0 · Set up a project (2 minutes)

```bash
SK=<this skill dir>; P=<project dir, e.g. scratchpad/film-<topic>>
mkdir -p $P && cp -r $SK/template/. $P/ && cp -r $SK/scripts/engine $P/engine && cp -r $SK/scripts/music $P/music
bash $SK/scripts/render/fetch_fonts.sh $P          # Noto Serif SC / Noto Sans SC / EB Garamond from npm (@fontsource)
(cd $P && python3 -m http.server 8765 --bind 127.0.0.1)   # run in the background with a long timeout; restart it if it gets killed
```
The template is a 24-second film that exercises every part of the engine (counter scene, title stamp, medallion, statistic grid) with
its own score and mix. Render its stills once to see the look, then replace its content. Requirements: Node + Playwright (Chromium),
ffmpeg, Python with `mido pedalboard scipy numpy pillow`, `fluidsynth` + the FluidR3 GM soundfont. In a fresh container, install what's
missing first (check with `which fluidsynth ffmpeg; python3 -c "import mido, pedalboard"`):
```bash
apt-get install -y fluidsynth fluid-soundfont-gm ffmpeg && pip install mido pedalboard scipy numpy pillow
```

### 1 · Research and the script → `references/narrative.md`

Search before writing: dates, places, quotes, statistics, the main criticisms. Find the origin story's beats first — the event, the
year and place, what the thinker expected, what they found, the moment the name was coined — because the explanation hangs on them.
Then write `CAPS` and `CHAPTERS` in `film.js` *first*,
as a timed table, following the arc and timing budget in `references/narrative.md`. Run the caption checker immediately:
`node $SK/scripts/render/captions.js http://127.0.0.1:8765/index.html $P/subs.srt` (reading speed, line breaks, overlaps).
Add names and quoted phrases to `KEEP` so a line break never splits them.

### 2 · Design → `references/visual.md`

Choose: the frame (`useFrame('theatre' | 'mirror')`, or write a new one for another culture), the accent colour's meaning, the one
object that carries the theme (balloon, rubber stamp …), the title image, and the callback scene. Sketch a scene list: one visual
metaphor per caption (the catalogue in `references/visual.md` has tested ones).

### 3 · Scenes

Each scene is `fn(gFX, gLB, t)`: drawings on gFX, labels on gLB, everything a pure function of `t`. Put them in `SCN` with start/end
times that follow the captions. Work in batches and look at every batch:
```bash
node $SK/scripts/render/stills.js http://127.0.0.1:8765/index.html $P/stills 12.4 18 26 …
python3 $SK/scripts/render/sheet.py $P/stills $P/sheet.jpg 12.4 18 26 …     # then Read the sheet image
node $SK/scripts/render/qc.js http://127.0.0.1:8765/index.html 0 <END> 0.1       # must say: flagged 0
```
Fix what looks wrong (odd poses, props that read as something else, labels near edges, wraps) before moving on.

### 4 · Score → `references/music.md`

Pick the ensemble and tempo (bar = 1 s or 2 s), write theme A and theme B, map a variation to every chapter, and put a musical event on
every visual event (stamp → hit, switches → rising notes, a stop → real silence). Write it with `music/music_lib.py` (`Score` class),
then:
```bash
python3 $P/score.py && bash $P/music/render_stems.sh $P/audio && python3 $P/mix.py   # mix.py: stems + synthesized foley + master
python3 $P/music/pitchcheck.py $P/audio/lead.wav <t0> 0.25 16                       # the melody you wrote is the one that sounds
```
The mix report should show the melody stem 8–15 dB above the accompaniment and true silence where the picture stops.

### 5 · Render, assemble, deliver → `references/pipeline.md`

```bash
bash $SK/scripts/render/render_all.sh $P <END> 60 4 8765        # background job; ~10 min for 3 min of film; checks frame counts
bash $SK/scripts/render/assemble.sh $P/out/picture.mp4 $P/audio/score_mix.wav $P/out/final.mp4   # 2-pass loudnorm to −14 LUFS
```
Grab a few frames from the final file and look at them, copy the three deliverables to the user's directory, send the video, and write
the summary: the structure chapter by chapter, what the music does where, any fact you softened and why, the QC caveat, file paths,
and sources for the facts you looked up.

## Re-cutting after feedback

Scenes and music were built on the same bar grid, so a new structure can reuse them:
- **Picture:** `SH(sceneFn, d)` plays an existing scene `d` seconds later (or earlier). Keep `d` a whole number of bars and the scene's
  new start ≡ old start (mod bar) so its internal cues stay on the beat. Scenes can be stretched past their old end (they're functions of t).
- **Music:** `Score.take(old_score.ev, o0, o1, d)` lifts the same span of the old score with the same shift; start spans at phrase
  boundaries (a bar line), end them where the next span begins, then write only the new parts (usually the coda).
- **Captions** move with their scenes; re-run the caption checker and the overlap test, then re-render.
Only re-render a segment if a change touches it (a caption fix inside one segment: kill and restart that worker).

## Files in this skill

- `template/` — starter project: `index.html`, `film.js` (24 s demo), `score.py`, `mix.py`
- `scripts/engine/` — `core.js` (layers, easing, text, captions, chapters), `frames.js` (theatre, mirror), `figures.js` (jointed
  silhouette rig with IK, busts, medallion), `props.js` (stamp, seal, desk, chair, monitor, gear, balloon, banner, bust grid …),
  `building.js` (cross-section office block), `runtime.js` (scene dispatcher, dissolves, overlap test, FILM API)
- `scripts/render/` — `render_all.sh`, `render_worker.js`, `stills.js`, `sheet.py`, `qc.js`, `captions.js`, `assemble.sh`, `fetch_fonts.sh`
- `scripts/music/` — `music_lib.py` (Score, ensembles, chords, accompaniment patterns, re-cutting), `render_stems.sh`, `mix_lib.py`
  (stem chains, foley, master, report), `pitchcheck.py`
- `examples/` — source of the four films the skill was distilled from (see `examples/README.md`): the two archival films, plus 《英雄之旅》 and
  《卢德主义》, which run on the current engine (copy `film.js`/`score.py`/`mix.py` into a project made from the template)
- `references/` — `narrative.md` (arc, timing, caption rules, sensitivity), `visual.md` (frames, palette, rig, metaphors, layout),
  `music.md` (themes, variations, ensembles, sync, mix), `pipeline.md` (commands, timings, troubleshooting),
  `case-studies.md` (the films: structures, scene lists, music maps, the feedback that shaped them)
