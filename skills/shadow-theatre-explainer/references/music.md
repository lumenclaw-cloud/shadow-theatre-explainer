# Music: a theme, its variations, and the picture on the beat

## What the user wants from the score

- **A real tune.** One main theme you could hum, in regular 8-bar phrases (4 + 4, antecedent/consequent), built from one 1–2-bar
  rhythmic cell repeated with different pitches. A second, contrasting theme (longer notes, lyrical) for the thinker's voice.
- **Variations** that follow the chapters: same tune, new character. Not new tunes every scene.
- **The right band for the subject's world** — "配乐要符合背景文化". An abstract ambient/canon/Boléro-ostinato score was rejected;
  a solo-violin string waltz (for a French thinker) and a Weill-style cabaret band (for a Weimar-era German thinker) were accepted.
- **Rhythm you can feel** ("要有旋律和韵律节奏"): a clear accompaniment pattern (waltz oom-pah-pah, march/foxtrot oom-pah, tango habanera).

## Choosing ensemble, key, tempo

| Subject's world | Band (GM programs) | Pattern | Example |
|---|---|---|---|
| France / Vienna, 18th–19th c. | solo violin 40, 2nd violin, strings 48/49, viola 41, cello 42, contrabass 43, pizz 45, harp 46, celesta 8, horn 60, timpani 47 | waltz 3/4 at 180 BPM (bar = 1 s) | 《模仿欲望》 (`STRING_WALTZ`) |
| Weimar Berlin, 1920s–30s | muted trumpet 59, clarinet 71, alto/tenor sax 65/66, bassoon 70, trombone 57, tuba 58, banjo 105, honky-tonk 3, reed organ 20, bandoneon 23, music box 10, xylophone 13, brush kit (drums prog 40) | foxtrot/march 4/4 at 120 BPM (bar = 2 s), tango | 《平庸之恶》 (`CABARET`) |
| Baroque / Enlightenment | harpsichord 6, strings, oboe 68, bassoon, organ 19 | minuet 3/4, gavotte, two-part invention | Kant, Rousseau, Voltaire |
| Ancient Greece / Rome | harp 46 as lyre, pan flute 75, recorder 74, frame drum | modal, 6/8 or 5/4 dance | Socrates, Stoics |
| 19th-c. Russia | strings, balalaika ≈ banjo/mandolin 105, accordion 21, low choir 52 | minor waltz, folk 2/4 | Dostoevsky, Tolstoy |
| Classical China | koto 107 as guzheng, shakuhachi 77 as dizi, fiddle 110 as erhu, pentatonic, woodblock | pentatonic, 4/4 andante | Confucius, Zhuangzi |
| Golden-age Hollywood | horn 60, trumpet 56, strings 48/49, solo violin 40, cello/contrabass, trombone/tuba, harp 46, celesta 8, timpani 47, choir 52, orchestra kit (drums prog 48) | heroic march 4/4 at 120 (bar = 2 s) | 《英雄之旅》 |
| England c. 1812 (folk) | fiddle 110, tin whistle 78, accordion 21, hammered dulcimer 15, cello drone, piccolo 72 as fife, frame drum = toms 41/45 in the orchestra kit | jig 6/8 at 180 eighths/min (bar = 2 s) | 《卢德主义》 |
| The machine | piano 0 quavers, pizzicato 45, xylophone 13, staccato strings | straight 4/4 at 120 (bar = 2 s) | 《卢德主义》 |
| Now / the digital present | electric piano 4, warm pad 89, synth bass 38, square lead 80 (soft), TR-808 (drums prog 25) | 4/4 at 120 | 《卢德主义》 |
| Jazz-age / post-war America | muted trumpet, clarinet, piano 0, upright bass 32, brushes, vibes 11 | swing or foxtrot | Milgram, Lippmann |

**Crossing eras** (《卢德主义》): 6/8 at 180 eighths/min and 4/4 at 120 BPM both give a 2-s bar. Write the score with `Score(bpm=180,
beats_per_bar=6)` (one beat = an eighth = 1/3 s; a quarter = 1.5 beats) and keep two versions of the theme: the 6/8 folk tune and the
same notes in straight quarters. The shift is audible when the band, the metre and the tune's rhythm change together on a bar line —
the fiddle trying its 6/8 over the machine's 4/4 and fading out; the synths cut to silence and the 1812 fiddle returning over the pad.

Pick the tempo so a bar is exactly 1.0 s or 2.0 s: all picture times then sit on an obvious grid (cue at 18.5 s = bar 9, beat 2).
Minor key for the theme of the problem; its relative or parallel major for the thinker, for warmth, for the end (or for irony).

## Theme design (worked example, A minor, 4/4)

Theme A — "the clerk's tune", a cheerful, ordinary tune about a terrible thing (that is the point):
```
| E E E F  E   C  | D D D E  D   A  | B C D E  F.   E | E—  ·  G# A |      four quavers + two crotchets, three times, then a held note
| E E E F  E   A  | A G F E  F   D  | D C B A  G#  B  | A——  ·      |      the answer rises to A5 and falls home
  Am                Dm                E7                Am  (E7)        Am  Am  F/Dm  E7  Am
```
Theme B — the thinker (clarinet): `G5. E5 C5 E5 | D5. B4 G4 B4 | C D E F G A | G#5— E5— | …` over C · G7 · Am F · E7.
The waltz film used the same idea in 3/4: A1 = D5 E5 F5 | A5— F5 | C#5 D5 E5 | G5— E5 … (one cell: three crotchets | minim + crotchet).

Verify with `pitchcheck.py` that the rendered stem plays these exact notes.

## Variations — the music explains the idea

Map every chapter to one variation and give every key idea a musical image. Tested ones:

| Idea in the picture | Musical device |
|---|---|
| everyone joins in | second voice in thirds (`below`), saxophone doubling an octave down |
| a stamp / a verdict | tutti hit on the beat (low brass, kick, crash), a rising clarinet run as the stamp comes down |
| an expected monster | low tritone cluster, timpani roll, the theme head enormous in tuba/trombone |
| … that turns out to be small | "wah-wah" muted-trumpet descent with pitch bend; the theme tiny on celesta |
| officialese, clichés | the theme stiff and staccato on bassoon; xylophone ticks for each flying paper |
| a puppet / marching orders | snare march, theme in octaves, accents on the jerks |
| thoughtlessness (no inner voice) | bare unison, no harmony |
| an experiment, a switch | one rising note per switch (chromatic), a woodblock clock, the prod as the same 4-note formula every time |
| escalation | the motif sequenced up a semitone each bar, snare roll crescendo, then a cut to silence |
| division of labour | **hocket**: the tune split into single notes across instruments (`hocket`) — nobody plays it whole |
| passing the buck upward | the head motif handed from tuba → bassoon → sax → clarinet, rising — and at the top nobody answers (silence + a clock) |
| rule by Nobody / a dark system | tango (habanera) on bandoneon |
| the machine runs down | music box that slows (ritardando) and stops |
| pride, a "noble" cause | the same tune turned to major and played pompous/beautiful — the seduction is audible |
| thinking, two-in-one | two-voice dialogue (clarinet and bassoon in turn, then together) |
| refusal spreading | the band drops out player by player; warm major chords, harp arpeggio |
| the pause / "wait" | the band stops mid-phrase (true silence ≥ 1 s), then a solo instrument asks the motif's first notes slowly |
| the open ending | unresolved: stop on the dominant, or an open fifth (neither major nor minor) |

## Sync rules

- Every visual event that makes a sound gets a note or a hit on the same time (stamps, switch clicks, pops in a statistic grid, a
  placard falling, lamps warming). Read the times from the scene code.
- Silence is a cue: when the picture stops (the stamp hangs in the air), the band stops — and `BOBF` freezes the pit band.
- Chapter changes: a short paper swoosh in the mix; the new variation starts on the bar.
- Pre-lap is fine: a phrase may begin up to a bar before its scene (start re-used spans at phrase boundaries).

## Writing it (`music_lib.py`)

```python
from music_lib import *
S = Score(bpm=120, beats_per_bar=4, end=202.0, inst=CABARET)
S.line('tpt', S.T(1), bars(TA, 0, 8), 82)                 # melody (times in seconds; T(bar, beat))
for b in range(1, 9): S.oompah(b, HA[2*(b-1):2*b])       # accompaniment: two chords per bar
S.below(bars(TA, 4, 8), S.T(5), HA[8:], 'clar', 56)      # a second voice in thirds
S.hocket(S.T(43), bars(TA, 0, 2), ['tpt','clar','asax','bsn','xylo','banjo'], 72, {'bsn': -1, 'xylo': 1})
S.tango(65, 'Am'); S.waltz(12, 'Dm', style='pizz'); S.harp_arp(t, 'F')
S.bendline('tpt', 43.8, 44.5, 0, -1)                     # pitch bends: the deflating trumpet, the out-of-tune lyre
S.take(old.ev, 104.2, 129.7, -82)                        # re-use a span of an earlier score, moved by whole bars
S.write('audio')                                         # one MIDI per stem
```
`render_stems.sh audio` renders each stem dry (no FluidSynth reverb/chorus); reverb happens per stem in the mix.

## Mixing (`mix_lib.py`)

- Stem chains start from `CHAINS` (HPF + hall per stem). Gains that worked: lead 1.0, keys 1.15, bass 1.25, color 0.72, brass 0.8,
  perc 0.78 (cabaret); solo 1.05, strings 0.82, low 0.85, pluck 0.8, color 0.7, brass 0.72, perc 0.62 (waltz).
- `report()` per section: the melody stem should be 8–15 dB above keys/bass in lyrical passages; "silence" sections should read
  below −33 dBFS (reverb tails only).
- Foley is synthesized and placed at picture times: `stamp`, `swoosh` (chapter turns), `click` (switches, wheels, keys), `typewriter`,
  `bell`, `flutter` (paper slips), `page`, `tick` (likes, phones), `tear` (a crack), `knock` (a chair set down), `rain`, `hiss` (tape).
  Keep foley 15–25 dB under the music unless it *is* the cue (the title stamp).
- True silence: reverb tails ring on for ~2 s after a hit, so a 'stop' in the picture needs `M.duck(t0, t1, t2, t3)` (fade the music
  to 0 between t0 and t1, hold, back up between t2 and t3) after `M.stems(...)`; foley added afterwards still sounds. Aim below −33 dBFS.
- Master: HPF 45 Hz, gentle shelves, 2:1 compression, −1 dB limiter, tail fade; `assemble.sh` then normalises to −14 LUFS / −1.5 dBTP
  in two passes while muxing.
