# Visual system

## Canvas, layers, layout (1080 × 1920)

| Zone | y | Contents |
|------|---|----------|
| top bar | 0–170 | frame decoration only (app UI covers the top on some players) |
| chapter tag | 214 / 257 | foreign-language line (italic EB Garamond 27) over 「第一章 · 标题」 (Noto Serif SC 36) |
| **screen** | 330–1140 (x 128–952) | the shadows; `FLOOR` = 1062 is the stage floor line |
| captions | 1290 ± 33 (2 lines) | 44 px serif bold, max 800 px wide |
| title / end card | 1258 / 1334 / 1392 | big title, foreign subtitle, credit line |
| decoration only | 1440–1920 | the bottom quarter is under the app's account/description/music overlay |

Keep important things out of the right ~110 px too (the like/comment/share column). Layers: **FX** (drawings, clipped to the screen),
**LB** (labels inside the screen), **CP** (captions, chapters, cards, the pit band). `overlap()` counts pixels where LB alpha and FX
alpha are both > 60 inside the screen — it must be 0 for every 0.1 s of the film. Common causes when it isn't: a label fading in during
a dissolve over the previous scene's drawing (start labels ≥ 0.6 s after the scene starts), a label still visible as the next scene
dissolves in (fade it with `lblOut(t, sceneEnd)`), a prop that grew into a label's space.

## Frames: dress the stage in the subject's world

- `theatre` — Weimar/Art Deco shadow theatre (Arendt, 20th-c. Germany): oxblood velvet drapes with gold tie-backs, scalloped valance,
  stepped gilt proscenium with a sunburst, a backlit linen screen with weave and hot-spot, footlights, a dark apron for ivory captions,
  and an orchestra pit whose silhouetted players nod on the beat (`BOBF(t)` returns 0 when the music stops — they freeze too).
- `mirror` — 18th-c. French salon (Girard): regency-stripe and damask wallpaper, a gilt arched mirror with rococo shell crests,
  wainscot, ink captions on a soft paper glow.
- `cinema` (《英雄之旅》) — a 1930s movie palace: the theatre frame with a row of marquee bulbs along the proscenium that chase on the
  beat (they stop when `BOBF` is 0) and rows of audience heads in the pit instead of the band. Inside the screen, the recurring set is a
  cinema seen side-on: a small bright screen at upper left, a projector beam with dust, stepped rows of seated viewers facing left.
- `broadside` (《卢德主义》) — a printed 1812 broadside on rag paper: foxing, a heavy-and-hairline woodcut border, 'MDCCCXII' between
  rules at the top, a double rule with diamond corners round the screen, ink captions on a paper glow (THEME cap INK + capGlow), a faint
  emblem (crossed shears and hammer) in the bottom quarter. Modern scenes in the same film get a cool wash (alpha ≤ 0.17 so the overlap
  test still passes), night scenes a dark wash (no labels in them).
  Both are written in their films' `film.js` (`FRAME_BUILD = …`, `drawPit = …`, `THEME = …` after `useFrame('theatre')`); copy them.
- New subjects deserve new frames. Write `buildX()` (static background canvas), `xPath(g, inset)` (the screen clip) and a THEME
  (caption colour/shadow/glow, chapter colours, pit on/off), and register them in `useFrame`. Ideas: Chinese 皮影 with a red lattice
  window and paper-cut borders; a Japanese shoji screen in a tokonoma; a Soviet constructivist poster frame; a Victorian magic lantern;
  a medieval manuscript page with a historiated initial.

## Palette and meaning

People are INK (#17120E); furniture and buildings PROP/PROP2 (lighter = further from the screen); the screen is linen or paper.
One accent colour carries the film's meaning and nothing else uses it:
- **red** (#B3261E) — the thing under examination: the borrowed desire (the balloon that turns red when someone else holds it), the
  stamp of compliance (seals, the "obeyed to the end" heads, forwarded messages), the dotted gaze line.
- **gold** — conscience, one's own choice, thinking: lamps that warm when a clerk stops stamping, the refusers' heads in a grid, an aura.
- **pale silhouette** (PROP colour) — the inner self, the other self, a ghost of what could be (the clerk's double stepping round to the
  visitor's side; a shadow that doesn't nod while its owner does).

## The rig (`figures.js`)

`fig(g, {kind, x, y, s, …})` draws a jointed profile figure standing on `y` and returns points to attach things to. Adults are ≈338·s px
tall; use s 0.55–0.62 inside a building room, 0.7–0.86 in a full-screen scene, 1.0 for a close figure. Seated: `seat: 1` and a chair at
`x - 4` with scale `s * 0.92`. Hands: give `reachF`/`reachB` world targets (IK) rather than angles — stamping, typing, pointing,
pushing a paper, holding a phone are all "put the hand there". `upF: true` bends the elbow up (pointing, shrugging). Turning around:
switch `dir` at the midpoint and squash with `flip: |cos(πu)|`. Walking: `walk` = distance/95 with `wa: wav(u)` so the gait eases in and
out. Heads: `look` + up / − down; nods are `look` pulses on the beat. Kinds and extras are listed at the top of figures.js.

Checks that caught real problems: a held object that reads as something else (a baby bundle that looked like a racket), arms that rest
in a "chicken wing" (lower the rest target), figures cut by the screen edge, a dock that looked like a crib (solid lower panel + rail),
horns that looked like rabbit ears (curve them outward). Look at every contact sheet with that eye.

## Motion

- Scenes cross-dissolve (`DISSOLVE` 0.7 s). Within a scene, use eased camera moves: `cam(g, cx, cy, scale)` with `logZoom(s0, s1, u)`
  for pull-backs (a 1.9 → 0.6 zoom from one room to the whole building reads as a reveal).
- Every gesture has an anticipation and a settle (`ease`, `easeOut`), and every visual event that makes a sound lands on a beat.
- Repetition is a statement: nine clerks stamping in unison on the beat; a row of commuters walking in step.

## Gotchas found in the last two films

- `fig` reads `hat`, `cap`, `glasses`, `book`, `phone`, `box` … from the options object, so spreading your own options into it can draw
  things you didn't ask for (passing `hat: 'hood'` through drew a top hat under a hood): pass `hat: undefined` when wrapping `fig`.
- A sledgehammer carried at rest must lie back over the shoulder (handle angled ~60° back); held upright it reads as a placard.
- A held long gun has to clear the head by a good margin (≈ 1.8 × the figure's height for its length) or it disappears into the body.
- People behind a counter: draw them first and the counter after, standing on the floor — not on top of the counter.
- A full-screen wash on the FX layer is a drawing: keep its alpha ≤ 0.2 or keep labels out of that scene.

## Tested visual metaphors

| Idea | Picture |
|------|---------|
| desire is borrowed | identical balloons; the one someone else holds turns red; a red dotted gaze line |
| desire between two people | Rubin vase: the object lives in the space between two facing profiles (title card) |
| rivalry / mimesis | two figures mirror each other's moves; a crowd of copies; everyone points at one scapegoat |
| bureaucracy as a machine | a cross-section office block (`building.js`): every room the same clerk stamping on the beat |
| compliance | a rubber stamp and its red seal (「照办」「退回」); the title stamp slams down on the beat |
| "only following orders" | puppet strings from a control bar — later revealed in the puppet's own hand |
| expectation vs. reality | a monster's shadow behind a glass booth that shrinks into a small clerk |
| division of labour | a black block sliced into thin slices; a conveyor passing one card from signer to stamper to scheduler to driver |
| rule by Nobody | a climb up the building, each floor pointing up, an empty swivel chair at the top; a ring of busts each pointing at the next |
| statistics | `bustGrid`: 40 heads, k turn red one by one with a soft note each; gold ripple for the ones who refused |
| a finding overturns a story | a crack runs through the infographic and the halves slide apart |
| the cause seduces | gold banners (国家 · 信仰 · 公司 · 科学) over a proud marching column; a "SCIENCE" plaque glowing over the lab |
| dehumanising language | black placards with euphemisms covering people; each falls and the person looks up |
| thinking as two-in-one | a pale double steps out and sits opposite; they talk in turns; a lyre's one string out of tune |
| the pause | a crowd pushed by arrows (KPI · 情绪 · 人群); one stops; a thought bubble holds the people he loves |
| the past behind the present | a modern worker's wall shadow (pale, `grp` alpha 0.35) morphs into an 1812 cropper raising a hammer; in the callback he lowers it and stands beside her |
| the journey / the monomyth | a gold circle drawn by a tiny walking hero, a dashed threshold line across it (日常世界 above, 未知之地 below); a mini-map of it in a corner marks each station |
| a thousand faces, one story | a grid of busts in different headgear slides onto a ring round one gold circle |
| who gets the gain | gold coins arc from a machine into the owner's bag; a chart where the gold gap opens between output and wages; a fork where gold piles on one man or spreads among many |
| violence on both sides | musket flashes from mill windows; smoke behind a wall, the horse rears; two hats lying side by side |
| politics needs bread | the camera pans down from debating citizens to the slaves and women holding up their floor; a hungry man outside a lit hall; a table with bread |

## Title and end cards

Title: an object from the film comes down on the beat and leaves the title behind (the stamp leaves a seal; the Rubin vase appears
between faces), with the Chinese title, a foreign subtitle and the names on the apron. End card: the same object, changed (the stamp
hangs in the air over an empty dashed seal — not pressed), a short quote by the thinker, the title again small.
