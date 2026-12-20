# Worked examples

The complete source of the four films this skill was distilled from. The first two (*mimetic-desire*, *banality-of-evil*) are
archival: they were written against an earlier version of the engine
(an older `lib.js` and per-film copies of the core), so they don't run as-is — read them for scene ideas, poses, timings and score
sections, and port what you need: the function names and signatures (`fig`, `grp`, `cam`, `lab`, `frl`, `seal`, `rubberStamp`,
`building`, `bustGrid`/`grid40`, `SH` …) are the same in `scripts/engine`.

## mimetic-desire/ — 《模仿欲望》 (René Girard × Peter Thiel, 191 s, gilt-mirror frame)
- `v4.js` — the whole picture: nursery hook with balloons, Rubin-vase title, the triangle of desire, Don Quixote / Amadís,
  rivals and mirror twins, the crowd and the scapegoat, Stanford / the law firm / Facebook network / 0→1, likes and treadmills, coda.
- `music4.py` — the rejected canon/Boléro-style score (kept as a counter-example).
- `music5.py` + `mix5.py` — the accepted solo-violin string waltz with variations (3/4, 180 BPM, bar = 1 s); uses `music_base.py`.

## banality-of-evil/ — 《平庸之恶》 (Hannah Arendt, Weimar shadow-theatre frame)
- `v5a.js` core + script v1 · `v5b.js` building, hook, title, chapter one (courtroom, monster, puppet strings, typewriter) ·
  `v5c.js` laboratory (Milgram switches), bust grids, slicing + assembly line, everyday scenes, the climb, ring of blame, gears and dock,
  two-in-one and the lyre, coda · `v6b.js` v2 scenes (Eichmann tapes, puppet holding his own strings, archive, the two prods, banners,
  agora with laborers below, the hungry man, bread table, four practices, coda with the note) · `v7a.js` + `v7b.js` the final script
  and the re-cut that re-times all of the above with `SH`.
- `music6.py` (v1 cabaret score, 4/4 120 BPM), `music7_body.py` (v2 sections), `music8.py` (v3: re-cut with chunk copies by whole
  bars + new coda), `mix8.py` (final mix with foley).

## hero-journey/ — 《英雄之旅》 (Joseph Campbell, 214 s, movie-palace frame) — runs on the current engine
- `film.js` — the cinema hook, title circle, phenomena (web novel, talent show, game map), Campbell's five years, the thousand faces,
  the map walked by film heroes with a corner mini-map, Vogler's memo and the formula press, the cutter, the heroine's own path, the
  callback in the same cinema and the street home. The 2-s title hold is done at the end of the file by shifting every scene after
  26 s with `SH(fn, 2)` — the cleanest example of a whole-film re-time.
- `score.py` + `mix.py` — golden-age Hollywood orchestra (`HOLLY`), theme A 'the call' / theme B 'the mentor', a shift of every event
  after 26 s by one bar, `duck` for true silence.

## luddites/ — 《卢德主义》 (the Yorkshire croppers → Neo-Luddism and AI, 220 s, 1812 broadside frame) — runs on the current engine
- `film.js` — the office hook with the wall shadow that becomes a cropper, self-checkout and toll booths, the cropper's shears, the gig
  mill and its gold coins, the petition and 1809, the letter from 'Ned Ludd', the night raid and Enoch, the targeted window, the
  negotiation table, the dictionary, Rawfolds, Horsfall, the troops, York, two hats, Allen's chart, Sale's sledgehammer, the strike, the
  ATM, the fork, the callback and the end card. Helpers: `swinger`/`swingU` (a sledgehammer swing with anticipation and impact),
  `shatter`, `horseRider` (top hat, rearing), `soldier` (shako and musket), `hourglass`, `shears`.
- `score.py` + `mix.py` — one tune through three eras on one 2-s bar (6/8 folk band → 4/4 machine → synths → fiddle over the pad).
