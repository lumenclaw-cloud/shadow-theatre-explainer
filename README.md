# Shadow-theatre explainer · 剪影皮影风科普短片

A Claude skill that makes **finished 3-minute vertical (9:16, 1080×1920, 60 fps) animated explainer films** about an idea, a
thinker, a book, an experiment or a social phenomenon — black cut-paper silhouettes acting on a lit screen inside a period frame,
Chinese captions underneath, and an original score that moves with the picture.

一个 Claude 技能：把一个概念、一位思想家、一本书或一个社会现象，做成 **3 分钟左右的竖屏剪影动画科普短片**——
幕布上的黑色剪影表演、符合主题文化的舞台边框、避开抖音/TikTok/Reels 遮挡区的中文字幕，以及一段原创的「主题 + 变奏」配乐。

![Four stills from the 24-second template film](docs/template-stills.jpg)

*Stills from the bundled 24-second template film (`skills/shadow-theatre-explainer/template/`).*

## What it does · 它做什么

- **Script** — researched and fact-checked, in a tested arc: open with a question → glance at everyday examples → tell the idea
  through the story of how it was found → brief counter-arguments → a callback and a closing question.
  剧本：提出问题 → 身边的现象（简略） → 背景故事 × 解释概念（一体） → 反对的声音（简洁） → callback + 以问题收尾。
- **Picture** — a deterministic canvas engine (jointed silhouette rig with IK, props, period frames, cross-dissolves, eased camera),
  rendered frame by frame with Playwright and ffmpeg in parallel workers. Every frame is a pure function of time.
- **Music** — a real tune with variations mapped to the chapters, played by a band from the subject's world (string waltz, Weimar
  cabaret, Hollywood orchestra, 1812 folk band …), written as MIDI, rendered with FluidSynth, mixed with synthesized foley and
  mastered to −14 LUFS.
- **QC** — a caption-speed and line-break checker, a "text never covers animation" overlap test, contact sheets of stills, pitch
  tracking of the melody stem and a loudness report.

Deliverables: `<标题>_9x16.mp4`, `<标题>_字幕.srt`, `<标题>_配乐.wav`. No voiceover.

## Install · 安装

**Claude Code** (as a plugin):

```
/plugin marketplace add lumenclaw-cloud/shadow-theatre-explainer
/plugin install shadow-theatre-explainer@shadow-theatre
```

**Claude Code** (as a plain skill): copy `skills/shadow-theatre-explainer/` into `~/.claude/skills/` (or a project's `.claude/skills/`).

**Claude apps (claude.ai)**: zip the `skills/shadow-theatre-explainer/` folder and upload it as a custom skill in your skills settings.

## Requirements · 依赖

Node 18+ with Playwright (Chromium), ffmpeg, Python 3 with `mido pedalboard scipy numpy pillow`, FluidSynth and the FluidR3 GM
soundfont. On Debian/Ubuntu:

```bash
apt-get install -y fluidsynth fluid-soundfont-gm ffmpeg
pip install mido pedalboard scipy numpy pillow
npm install playwright && npx playwright install chromium
```

Fonts (Noto Serif SC, Noto Sans SC, EB Garamond) are downloaded from npm (`@fontsource`) by `scripts/render/fetch_fonts.sh` when a
project is set up. Rendering a 3-minute film takes about 10 minutes with 4 workers.

## Use it · 怎么用

Just ask, for example:

- 「做一个关于『邓巴数』的科普短视频，剪影风格」
- 「把这篇文章做成竖屏动画解说，配乐要有时代感」
- "Make a short shadow-theatre explainer about the tragedy of the commons."
- "Same style as before, this time about Simone de Beauvoir."

The skill writes the script, designs the frame and the scenes, composes and mixes the score, renders, checks and delivers the film,
then summarises the structure, the music map, the sources it used and any fact it softened.

## What's inside · 目录

```
.claude-plugin/          plugin.json, marketplace.json, icon
skills/shadow-theatre-explainer/
  SKILL.md               the workflow and the house rules
  references/            narrative.md · visual.md · music.md · pipeline.md · case-studies.md
  scripts/engine/        core.js · frames.js · figures.js · props.js · building.js · runtime.js
  scripts/render/        render_all.sh · render_worker.js · stills.js · sheet.py · qc.js · captions.js · assemble.sh · fetch_fonts.sh
  scripts/music/         music_lib.py · mix_lib.py · render_stems.sh · pitchcheck.py
  template/              a 24-second starter film that exercises every part of the engine
  examples/              the source of four films: 《模仿欲望》 (Girard × Thiel), 《平庸之恶》 (Arendt), 《英雄之旅》 (Campbell), 《卢德主义》 (the Luddites → AI)
```

`examples/hero-journey` and `examples/luddites` run on the current engine; the other two are archival (read them for scenes and
score sections). The examples deal with real history, including the Holocaust (shown only through logistics: timetables, stamps,
trains) and political violence in 1812.

## Third-party components · 第三方组件

Nothing third-party is bundled. At setup time the skill fetches the Noto Serif SC, Noto Sans SC and EB Garamond fonts (SIL Open Font
License 1.1) from npm, and uses the FluidR3 GM soundfont (MIT) installed by your package manager.

## License

MIT — see [LICENSE](LICENSE).
