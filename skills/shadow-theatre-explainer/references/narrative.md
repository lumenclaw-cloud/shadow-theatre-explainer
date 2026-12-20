# Narrative: arc, timing, captions

## The arc (use it unless the user asks for something else)

| # | Part | What it does | Length |
|---|------|--------------|--------|
提出问题 → 身边的现象（简略） → 背景故事 × 解释概念（一体） → 反对的声音（简洁） → callback + 以问题收尾

| # | Part | What it does | Length |
|---|------|--------------|--------|
| 0 | **Hook — 提问** | 2–3 everyday lines people actually say, acted out in one recurring set; then a question to the viewer. Title right after, held ≈6 s with no caption so the viewer registers what the film is about. | ~18 s + 6 s title |
| 1 | **Phenomena, briefly — 身边的现象（简略）** | 2–3 quick scenes of the same pattern elsewhere (group chat, meeting, platform, school…), one caption each. Then one line that hands over to the story (「六十多年前，一个法庭里也坐着这样一个人。」). No chapter tag — it runs straight on from the title. | 10–15 s |
| 2 | **Story × idea — 背景故事 + 解释概念** | One continuous narrative in which the story carries the explanation (see below). First the story up to its turning point and the name; then the name unpacked inside the same story — what the word means and doesn't mean, the mechanism, the evidence, the consequence. Explain it *completely* here. Two chapters, split at the moment the name is coined. | 70–85 s (2 × 35–45 s) |
| 3 | **Other voices — 反对的声音** | 2–3 serious objections or later findings, one or two captions each. Concise. | 25–35 s |
| 4 | **Callback + a question** | Return to the hook's set and line; this time someone pauses. One small humane act, shown, not preached. Re-ask the hook's question and answer it; fold the objections into one sentence; end on a question to the viewer. End card: a short quote by the thinker. | 35–45 s |

Total 3:00–3:30. Chapter tags (`CHAPTERS`) for the two story chapters and the objections; hook, phenomena and coda have none.
Chapter titles are short and pointed (「玻璃间里的人」「什么是平庸之恶」「另一种声音」); the small foreign line above them uses the
subject's language (Chapitre I / Kapitel I …).

### Telling the idea through its story

- **Scene first, meaning second.** The picture shows what happened; the caption says what it reveals. Eichmann reciting officialese →
  「他不蠢。他只是不思考。」 Not: a definition of thoughtlessness, then later the trial as an illustration.
- **The name arrives at the turning point** — the moment expectation breaks (a monster was expected; a clerk was found) — not at the
  start. That moment ends the first story chapter; the second chapter opens by asking what the name means.
- **Every explanatory step hangs on a story hinge**: a person, a document, a date, a place, an object from the set. A step with no hinge
  is probably an objection or belongs in the coda.
- **Evidence enters as the next event**, not as 「研究表明」: who ran the experiment, where, when, what they did — 「同一年，耶鲁的
  一间地下室里，一个实验开始了。」 Don't invent causal links (e.g. don't say Milgram set out to test Arendt — he didn't).
- **Never tell it twice.** What the story has shown, the explanation names in one line and moves on.
- **Keep the story's world on screen** while explaining: the same courtroom, timetable, stamp or balloon returns as the visual
  metaphor, so the second chapter still feels like the story continuing.

Why this order: the user rejected a version that raced to counterexamples ("你没有完整地讲完…理念，你的反例举得太快了") and one that
ended with four lessons ("你的解决方案太拖沓了 要引人深思"). After the third version (phenomena → concept → origin story) they moved the
story forward and merged it with the explanation: 「我觉得应该是 背景故事 在解释概念前面 或者说 这两个是一体的 叙事风格 身边的现象
可以简略提及」. An idea told as the story of its discovery is easier to follow and to remember — the viewer meets it at the moment the
thinker did, with the same surprise — while a lecture followed by a history chapter is abstract first and repetitive second. A long
phenomena chapter only duplicates the hook and the callback, which already make the idea the viewer's own. The full explanation still
comes before the objections, and the callback still turns the objections back on the viewer.

## Writing the captions

- One idea per caption. Prefer concrete nouns and quoted speech over abstractions. Short sentences; a dash or a colon for the turn.
- Quote everyday speech in 「」. Quote the thinker sparingly and only verifiable lines.
- Sharpness comes from juxtaposition and specificity, not insults: 「可他只是个戴眼镜的小职员，像你隔壁工位的同事。」
- The last line of a chapter lands a point; the last line of the film is a question: 「你执行的，到底是什么？」
- Callback lines repeat the hook verbatim, then interrupt it: 「上面决定的，我只管——」 → 「……等一下。」
- Numbers stay numerals (65%, 92.5%, 450伏) — they read faster and are protected from line breaks.

## Caption mechanics

- `CAPS = [[t0, t1, text], …]`, 44 px Noto Serif SC 700, centred at y=1290, max line width 800 px, at most 2 lines.
- Duration 3.4–4.8 s (up to 5.8 s for a long two-line caption); 0.2 s gap between captions; ≤ 6.6 characters per second counting
  punctuation (`captions.js` flags violations). If a line is too fast, cut words before stretching time.
- `wrapCap` breaks once, preferring a break after punctuation and balanced halves; it never breaks inside a `KEEP` phrase or between
  Latin letters/digits. Add every name, quoted phrase and term that must stay whole to `KEEP` (e.g. '汉娜·阿伦特', '「无人之治」',
  '当KPI、情绪、人群推着你往前冲'). Check every wrap with `captions.js` — "米尔格拉姆让普 / 通人…" is the kind of break it catches.
- Captions appear 0.2–0.6 s after their scene starts and leave before the next scene's dissolve ends.

## Pop culture as allusion (《英雄之旅》)

When the idea lives in films everyone knows, allude, don't reproduce: a farm boy under two suns, a hooded mentor, two pills on open
palms, a trolley running at a brick pillar marked 9¾, a lion on a jutting rock, a panda's blank golden scroll. Draw them as generic
silhouettes; let the caption name them (「甘道夫坠入深渊，尼奥倒在走廊」); never use the films' music, logos or dialogue beyond a
title or a famous two-word phrase. A comic beat lands well once per chapter (「这时，导师出现了——通常是个白胡子老头。」「或者，一只老乌龟。」).

## Balance on contested subjects (《卢德主义》)

Give the counter-case its own chapter with numbers (Allen: output per worker +46%, real wages +12%, 1780–1840; after 1840 both rose),
then one line that keeps both true (「“长远”来了——可那一代剪绒工，没等到。」). Show both sides' violence (the mill's muskets, the
assassination, the hangings) without gore: smoke behind a wall, two hats on the ground. In the present-day chapter pair an optimist with a
worrier and end on a choice, not a verdict (「技术往哪儿走，是人选的」). The callback can turn the hook's question into a better one
(「如果机器要取代你，你会砸了它吗？」 → 「……那省下来的时间，归谁？」).

## Accuracy and sensitivity

- Search for every factual claim; keep a list of sources and give it to the user at the end.
- Hedge when the record is uncertain or contested: 「很可能是他演的」, 「几乎没人照做」. Don't attach a paraphrase to a named person
  unless they said it; attribute the paraphrase to "critics" or to the idea instead.
- Experiments: say what was fake if it was (Milgram: the learner was an actor, the shocks were not real) — as a small label.
- Atrocities: show logistics (timetables, boxcars, stamps), never victims' suffering in detail.
- Contemporary politics: universal settings (offices, platforms, service counters, schools); no named parties, leaders or governments.
- Euphemisms are fair game as examples of dehumanising language (冗余人力 / 毕业 / 优化 / 数据波动 / 代价).

## Script templates from the two films

**《平庸之恶》 in the current arc** — the model outline (v3's material, re-ordered; facts as checked for v3, plus Milgram's 1961 start):
0 hook: 「上面决定的，我只管执行。」「我们也是按规定办事。」「大家都这么做，我只是个打工的。」 这些话你一定听过…  说这些话的人，是坏人吗？ → title
→ phenomena (no tag, ~12 s): 群里转发 · 会上点头 · 窗口摇头「系统就是这么设计的」 · 每个人都只做了一点点 → 「六十多年前，一个法庭里也坐着这样一个人。」
→ I 玻璃间里的人 (story up to the name): 1961 耶路撒冷 · 阿伦特作为《纽约客》的记者来旁听 · 被告艾希曼，当年负责调度驱逐犹太人的列车 · 所有人都以为会看到一个恶魔 · 玻璃间里坐着一个满口套话的小职员 · 「我只是在执行命令」 · 她给这种恶起了个名字：平庸之恶
→ II 什么是平庸之恶 (the name unpacked, still in the story): 平庸≠罪行轻——审判的是最重的罪 · 他不蠢，只是不思考：套话代替了思考 · 他调度列车，别人开车、签字、盖章——分工把恶切成薄片 · 每个人都只是一个齿轮：无人之治 · 同一年，耶鲁的一间地下室里，一个实验开始了 · 米尔格拉姆 65% · 别人按、你念题 → 92.5% · 正常得可怕
→ III 另一种声音: 录音「我什么都不后悔」 · 小齿轮是演的 · 「你别无选择」没人照做 / 「实验需要你继续」 · 投入型追随 · 哈贝马斯：城邦理想化，奴隶与妇女的劳作，吃不饱的人如何讨论
→ coda: as in v3 below.

**《平庸之恶》 v3 (202 s, as delivered — previous arc, phenomena → concept → origin; reuse its lines, not its order):**
0 hook: 「上面决定的，我只管执行。」「我们也是按规定办事。」「大家都这么做，我只是个打工的。」 这些话你一定听过…  说这些话的人，是坏人吗？
→ I 谁也没做错: 这样的场景每天都在发生 · 群里转发 · 会上点头 · 窗口摇头「系统就是这么设计的」 · 问执行的人/问上面/规定是谁定的——没有人知道 · 每个人都只做了一点点，每个人都没做错
→ II 什么是平庸之恶: 阿伦特命名 · 平庸≠罪行轻 · 不蠢，只是不思考 · 分工把恶切成薄片 · 签字的、盖章的… · 米尔格拉姆 65% · 别人按、你念题 → 92.5% · 无人之治
→ III 玻璃间里的人: 1961 耶路撒冷 · 艾希曼与列车 · 以为是恶魔 · 满口套话的小职员 · 「我只是在执行命令」 · 正常得可怕
→ IV 另一种声音: 录音「我什么都不后悔」 · 小齿轮是演的 · 「你别无选择」没人照做 / 「实验需要你继续」 · 投入型追随 · 哈贝马斯：城邦理想化，奴隶与妇女的劳作，吃不饱的人如何讨论
→ coda: 同一个窗口「上面决定的，我只管——」「……等一下。」「如果站在窗口外的，是我爸呢？」 他没有盖「退回」，写下缺了哪些材料 · 是坏人吗？大多不是 · 恶，有时出于不思考，有时出于「我是对的」 · 它们都可能始于一句「上面决定的，我只管执行」 · 下一次说出这句话之前，停一秒 · 你执行的，到底是什么？ · end card 「没有人有服从的权利。」

**《模仿欲望》 (191 s, built before the arc existed)**: hook in a nursery — identical balloons; a boy takes one; the girl suddenly wants only that one; 「你想要的，真的是你自己想要的吗？」 → triangle of desire (Girard, the romantic lie, Don Quixote/Amadís) → from model to rival (mirror twins, contagion, the scapegoat, the sacred) → Stanford (Thiel, the law firm ranking, Facebook as double mimesis, 0→1) → mirrors everywhere (likes, involution, online scapegoats, but imitation also teaches love) → coda: the same nursery; she picks an untouched balloon — and another child looks over; 「你想要的——是谁的欲望？」
