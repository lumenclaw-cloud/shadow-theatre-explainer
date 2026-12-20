# Case studies: the four films this skill was distilled from

Read this when starting a new film (to see a complete plan) or when a revision request sounds like one of the ones below.

## 《模仿欲望》 — René Girard × Peter Thiel (191 s)

**Brief from the user:** open with a question, provoke thought; diverge in the middle; callback at the end; tasteful; music fitting the
culture with a main theme and variations; smooth transitions; text never over animation; vertical; captions a little higher than usual
(app overlays cover the bottom). Earlier rounds: liked the silhouette style, wanted 科普 clarity ("感觉不知所云" was the complaint
before), smoother animation, no voiceover.

**Design:** `mirror` frame (French salon, gilt arched mirror). Accent: red = desire borrowed from someone else; gold = one's own choice.
Object: identical balloons. Title: Rubin vase (two faces; the vase between them turns red).

**Structure:** hook (nursery: a boy takes a balloon, the girl now wants only that one; 「你想要的，真的是你自己想要的吗？」) →
I 欲望是一个三角形 (Girard's medallion and book, the straight line that cracks, the triangle 我/榜样/对象, Don Quixote imitating Amadís) →
II 从榜样到对手 (distant model in a gilt frame vs. the model next door, the balloon inflating between rivals, mirror twins, contagion,
everyone pointing at one person: the scapegoat, then worshipped) → III 斯坦福的学生 (Thiel at Stanford, the law firm ranking, Facebook
as double mimesis, 0→1 vs 1→n) → IV 镜子无处不在 (likes breeding likes, the queue, involution treadmill, online scapegoats, imitation
also teaches love) → coda (the same nursery; she chooses an untouched balloon — gold — then another child looks over and it turns red;
「你想要的——是谁的欲望？」).

**Music, version 1 (rejected):** a canon over a ground bass with a Boléro-like ostinato, 90 BPM 3/4. User: 「音乐我不喜欢 应该模仿小提琴
弦乐 华尔兹那种 然后你旋律要规律 后面要有变奏」.
**Music, version 2 (accepted):** solo-violin string waltz, D minor, 180 BPM 3/4 (bar = 1 s). Theme A1+A2 (16 bars), theme B in F (8).
Hook: violin alone, a second violin joins in thirds the moment the second child wants the balloon; tutti for the title. Var I: valse,
B in three voices for the triangle, a Spanish touch (castanets, strummed pizz) for Don Quixote. Var II: Ravel-*La Valse*-style
disintegration — far/near, dialogue, octaves for the mirror twins, a rising sequence for the crisis, a unison hit for the scapegoat,
silence, a D-major chorale for the sacred. Var III: D major for Stanford, a clockwork ostinato ladder for the firm, B with echoes for
Facebook, a new lydian tune for 0→1. Var IV: minor waltz, moto perpetuo, the unison again, cello–violin imitation for "imitation
teaches love". Coda: the hook repeated; stops on the dominant (open ending). The picture was reused unchanged — the new score kept the
1-second bar grid, so only the audio was re-muxed (`-c:v copy`).

## 《平庸之恶》 — Hannah Arendt (three versions)

**Brief:** use everyday sayings (「上面决定的，我只管执行」「我们也是按规定办事」); the same silhouette ("皮影幕布") style; instruments
chosen for the theme; melody and rhythm; copy 辛辣尖锐 but not directly criticising a political party.

**Design:** `theatre` frame (Weimar shadow theatre with a pit band). Accent: red = the stamp of compliance; gold = conscience (lamps
warming). Object: a rubber stamp and its seal. Title: the stamp slams down on the beat and leaves 「照办」. Recurring set: the
cross-section office block — one room for the hook, the whole block to show the machine, a climb to the empty top floor.
Music: a Threepenny-style cabaret band, A minor, 120 BPM 4/4 (bar = 2 s); theme A "the clerk's tune" on muted trumpet over oom-pah;
theme B "Arendt" on clarinet.

**v1 (191 s):** hook → the glass booth (Jerusalem, Eichmann, monster → clerk, officialese, puppet strings, typewriter) → sliced thin
(ordinary men, thoughtlessness, Milgram 65%, division of labour 92.5%, the assembly line) → rule by Nobody (everyday scenes, the
climb, the ring of blame, the dock: "a cog in court is a person again") → two of me (thinking as dialogue, Socrates' lyre, two peers
rebel → 10%) → coda (the stamp doesn't come down). *Feedback:* 「我觉得你的内容要重做 你做的太浅显了」 + add Habermas's critique,
Haslam & Reicher's engaged followership, and four practices (pause; refuse dehumanising language; "lift the muzzle an inch" within your
authority; don't put fitting in above conscience); callback; tasteful; not draggy.

**v2 (196 s):** added Stangneth's Eichmann tapes ("I regret nothing"; the puppet revealed holding his own strings), Haslam's archive
finding (the direct order "you have no other choice" was almost never obeyed; "the experiment requires that you continue" was), the
"cause" made beautiful (major-key march under gold banners), Habermas (the camera pans below the agora to the slaves and women holding
it up; a hungry man outside the hall; "thinking needs a table with bread"), and a chapter of four practices. *Feedback:* 「你没有完整的讲完
《平庸之恶》的理念 你的反例举的太快了 … 先提出问题 描绘身边的现象 解释现象 背景故事 然后反对的例子（可以简洁短） … 最后callback 和引发深思
你的解决方案太拖沓了 要引人深思」.

**v3 (202 s, delivered):** the arc as it stood then — question → 谁也没做错 (everyday scenes) → 什么是平庸之恶 (full explanation with
Milgram as evidence) → 玻璃间里的人 (origin) → 另一种声音 (tapes, Haslam, Habermas — concise) → callback at the same counter (the
clerk stops mid-sentence, imagines his father at the window, writes down the missing documents instead of stamping 「退回」; 「恶，有时出于
不思考，有时出于一句『我是对的』」; 「你执行的，到底是什么？」 over the stamp hanging above an empty seal). The four practices were
dropped; their spirit survives as the clerk's one act. Built almost entirely by re-timing v1/v2 scenes with `SH` and their music with
`Score.take` by whole bars, plus a new coda.

**After v3 — the arc revised again (applies to every new film):** reviewing the skill, the user moved the origin story forward and
merged it with the explanation: 「我觉得应该是 背景故事 在解释概念前面 或者说 这两个是一体的 叙事风格 身边的现象可以简略提及」.
The arc is now question → phenomena in passing (10–15 s, no chapter) → story × idea (two chapters: the story up to the name, then the
name unpacked inside the story) → objections → callback + question. The re-ordered 《平庸之恶》 outline in `narrative.md` shows it:
「玻璃间里的人」 now comes first and ends with Arendt naming what she saw; 「什么是平庸之恶」 follows, with Milgram entering as the next
event of 1961 rather than as "research shows". To re-cut v3 this way: move the Jerusalem scenes ahead of the concept scenes with `SH`,
shorten 「谁也没做错」 to its 2–3 strongest scenes, and lift the matching score spans with `Score.take` on phrase boundaries.
For 《模仿欲望》 the same idea means: start with Girard reading the novels he taught and finding that their heroes never desire on their
own (the triangle, Don Quixote and Amadís), let rivalry and the scapegoat be the next steps of that discovery, and make Thiel at
Stanford the story's second act; the "mirrors everywhere" chapter shrinks to the brief phenomena glance after the hook.

**Fact handling that mattered:** Milgram's learner was an actor (shown as a label); 65% (baseline), 92.5% (peer administers shocks),
10% (two peers rebel) were checked; the Habermas line was limited to what he argued (idealising the polis), with the bread/slavery
points phrased as general critique; "a cog in court is a person again" was paraphrased, not quoted.

## 《英雄之旅》 — Joseph Campbell, *The Hero with a Thousand Faces* (214 s)

**Brief:** a 科普 film on the hero's journey that uses pop-culture film images fluently as allusions and metaphors.
**Design:** `cinema` frame (1930s movie palace, chasing marquee bulbs, audience in the pit). Accent: gold = the journey and what the hero
brings back. Recurring set: a cinema seen side-on. Title: a gold circle drawn by a tiny hero, closing on the beat.
**Structure (current arc):** hook in the cinema (「开头五分钟，我就猜到结局了。」「又是天选之子，又是白胡子导师。」「最后，他一定会回来。」
— 明知是套路，为什么我们还是会被打动？) → phenomena (web novel, talent-show mentor, game) → I 一千张脸 (1929, the Woodstock shack, nine
hours a day for five years; Buddha / Odysseus / Jonah; the thousand faces; 1949; the formula; 「单一神话」) → II 启程 (Lucas stuck on
*Star Wars* reads it; the call, refusal, mentor (… or a tortoise), threshold) → III 死一次，再回来 (Gandalf falls and rises, the blank
scroll, Pride Rock, the Buddha teaching; 「英雄之旅不是打怪升级，是变成另一个人，再回来」) → IV 另一种声音 (Vogler's 7-page memo → the
formula press; folklorists: only the stories that fit; Murdock's recollection 「女人不必踏上旅程」 → she sets out on her own path) →
callback (lights up, 「最后，他一定会回——」 — the phone: 「爸：这周回家吗？」; he replies 「回。」 and walks home; 这一次，你要带回去的，是什么？).
**Music:** Hollywood studio orchestra; theme A on horn, theme B on violin/flute; myths in sitar, pan flute, bassoon, then a hocket of
many timbres and a unison; march for the departure; low brass for the abyss, then silence; D major for the return; mechanical ostinato
for the formula; the coda stops mid-phrase for the phone.
**Feedback:** 「很好 不过我建议 就是 开头英雄之旅这个幕布出来 到衔接到介绍之间可以加2-3秒 让用户意识到这是什么」 → the title now holds
≈6 s (rule 2 in SKILL.md); the film was re-cut by one bar with `SH` and the score shifted by 2 s.

## 《卢德主义》 — the Yorkshire croppers (1812) → Neo-Luddism and AI (220 s)

**Brief:** the user supplied the croppers' story (hand shears, gig mill and shearing frame, Thompson, Horsfall, wages, skill, shoddy
cloth) and asked for an objective, fair film whose second half opens out to Neo-Luddism, AI and human labour, tasteful; music of the
era with a sense of 时代的shift; movement smooth, simple and strong; clean pictures.
**Corrections to the brief (said in the summary):** the famous 1812 attack was on Rawfolds Mill (Cartwright), and Horsfall was shot on
the road home on 28 April 1812, not in an attack on his mill; the 1809 Act repealed 32 statutes including the 1551 gig-mill ban;
no reliable "one machine = n croppers" figure was found, so the film says 「顶好几个熟练工」.
**Design:** `broadside` frame (1812 printed broadside). Accent: gold = the gain a machine produces. Cool wash for the present, dark wash
for 1812 nights, pale silhouettes for legend and memory. Recurring set: an illustrator's desk where an AI draws a picture in ten seconds;
her wall shadow becomes a cropper raising a hammer (the title freezes the hammer overhead — no smash).
**Structure:** hook (「这张图，AI十秒就画完了。」「你学了十年的手艺，还有用吗？」「公司说，这叫降本增效。」 — 如果机器要取代你，你会砸了它吗？)
→ phenomena (self-checkout, toll booths) → I 剪绒工 (the shears, apprenticeship and pay; the machines and the gold to the owner;
petition; 1809) → II 卢德将军 (the letters; the legend; the night raid and Enoch; targeted breaking; Hobsbawm's "collective bargaining by
riot"; the word today vs. what they hated) → III 代价 (Rawfolds; Horsfall; 12,000 troops and the capital law; York, January 1813;
「双方，都流了血。」) → IV 另一种声音 (cheaper cloth and more jobs in the long run; Allen's +46% vs +12%; 「长远来了——可那一代剪绒工，没等到。」)
→ V 新卢德主义 (Sale's sledgehammer, 1995; the 2023 writers' strike and its AI clauses; the ATM optimist and the AI worrier; Acemoglu's
'technology's direction is a choice') → callback (the same line, then 「……那省下来的时间，归谁？」; the shadow lowers the hammer and stands
beside her; 这一次，你会怎么回答？) → end card: Thompson, "the enormous condescension of posterity".
**Music:** one tune across three eras on a 2-s bar — see `music.md` 'Crossing eras'.
