"""《模仿欲望》 score — a French theme and variations built on imitation (canon).

3/4 at 90 BPM: one bar = 2.0 s, so bar k starts at 2k seconds.
Theme (8 bars, D aeolian) over a 4-bar ground Dm | Bbmaj7 | Gm7 | A7, so any canon at a
multiple of 4 bars is consonant.  Variations:
  0 hook        solo piano; a music box imitates it (the second child)            bars 0-11
  I  valse      clarinet → flute → oboe: three voices in canon (the triangle)      bars 11-30
  II ostinato   a snare ostinato, stretto, a mirror canon, the unison, a chorale   bars 30-52
  III Stanford  dorian; clockwork canon (the law firm); the theme inverted         bars 52-72
  IV montage    the theme in diminution passed hand to hand; warm major at the end bars 72-84
  coda          the hook again; the music box enters again; ends unresolved        bars 84-95
"""
import os, json, random
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'music_base.py')).read())
OUT = os.path.join(HERE, 'audio4'); os.makedirs(OUT, exist_ok=True)
random.seed(11)
for o in range(0, 8):
    for a, b_ in [('G#', 'Ab'), ('D#', 'Eb'), ('A#', 'Bb'), ('Db', 'C#'), ('Gb', 'F#')]: NOTE[f'{a}{o}'] = NOTE[f'{b_}{o}']

BPM = 90; SPB = 60 / BPM; BARS = 95; BPB = 3
ACT = {1: dict(start=0.0, spb=SPB, beats=BARS * BPB)}
TAIL_START = BARS * BPB * SPB; END = TAIL_START + 1.0
INST = {
    'piano': ('keys', 0, 0), 'mbox': ('keys', 1, 10), 'celesta': ('keys', 2, 8), 'ep': ('keys', 3, 4),
    'harp': ('pluck', 0, 46), 'guitar': ('pluck', 1, 24), 'pizz': ('pluck', 2, 45),
    'vibes': ('mallet', 0, 11), 'marimba': ('mallet', 1, 12), 'glock': ('mallet', 2, 9), 'bells': ('mallet', 3, 14),
    'clarinet': ('winds', 0, 71), 'flute': ('winds', 1, 73), 'oboe': ('winds', 2, 68), 'bassoon': ('winds', 3, 70),
    'horn': ('winds', 4, 60), 'trumpet': ('winds', 5, 59),
    'strings': ('strings', 0, 49), 'violins': ('strings', 1, 48), 'cello': ('strings', 2, 42), 'contra': ('strings', 3, 43),
    'trem': ('strings', 4, 44), 'choir': ('strings', 5, 52), 'organ': ('strings', 6, 19), 'pad': ('strings', 7, 89),
    'bass': ('bass', 0, 32),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, None),
}
EV = {k: [] for k in INST}
A = 1
def B(bar, beat=0.0): return bar * BPB + beat
def T(bar, beat=0.0): return at(A, B(bar, beat))
for inst in INST:
    if inst != 'kit': cc(inst, 0, 11, 110)
SNARE, SIDE, BDRUM, CRASH, HAT, WB, TRIANGLE = 38, 37, 35, 49, 42, 76, 81

# ---------------------------------------------------------------- material
# semitones above D4; durations in beats
THEME = [[(0, 1), (7, 2)], [(5, .5), (3, .5), (5, 1), (7, 1)], [(8, 1.5), (7, .5), (5, 1)], [(3, 1), (2, 2)],
         [(0, 1), (7, 1), (12, 1)], [(10, .5), (8, .5), (7, 1), (3, 1)], [(5, 1), (8, 1), (7, .5), (5, .5)], [(2, 1), (0, 2)]]
# diatonic inversion about D (an octave up): what the student makes of the teacher's line
INV_D = [[(12, 1), (5, 2)], [(7, .5), (9, .5), (7, 1), (5, 1)], [(3, 1.5), (5, .5), (7, 1)], [(9, 1), (10, 2)],
         [(12, 1), (5, 1), (0, 1)], [(2, .5), (3, .5), (5, 1), (9, 1)], [(7, 1), (3, 1), (5, .5), (7, .5)], [(10, 1), (12, 2)]]   # dorian
MODES = {'aeolian': {}, 'dorian': {8: 9}, 'major': {3: 4, 8: 9, 10: 11}}
def remap(off, mode):
    m = MODES[mode]; o = off % 12; return off - o + m.get(o, o)

def theme(inst, bar, root='D4', vel=70, bars=range(8), aug=1.0, mode='aeolian', leg=1.0, last=None, src=THEME, cres=0, beat0=0.0, accent=True):
    """play theme bars `bars` starting at `bar` (aug scales durations). last: replace the very last note (off, beats)."""
    b = B(bar, beat0); seq = []
    for i in bars: seq += [(off, l) for off, l in src[i]]
    if last is not None: seq[-1] = last
    n = len(seq)
    for k, (off, l) in enumerate(seq):
        L = l * aug
        v = vel + cres * k / max(1, n - 1) + random.randint(-3, 3) + (4 if accent and abs((b % BPB)) < 1e-6 else 0)
        note(inst, at(A, b), L * SPB * leg, N(root) + remap(off, mode), v)
        b += L
    return b

CHORD = {
    'Dm': ('D2', ['A3', 'D4', 'F4']), 'Dm9': ('D2', ['F3', 'A3', 'C4', 'E4']), 'Dm7': ('D2', ['F3', 'A3', 'C4']),
    'Bbmaj7': ('Bb1', ['D3', 'F3', 'A3']), 'Gm7': ('G1', ['Bb2', 'D3', 'F3']), 'A7': ('A1', ['G3', 'C#4', 'E4']),
    'Asus': ('A1', ['D3', 'E3', 'A3']), 'G': ('G1', ['B2', 'D3', 'G3']), 'Em7': ('E2', ['G3', 'B3', 'D4']),
    'Fmaj7': ('F1', ['A2', 'C3', 'E3']), 'Cmaj7': ('C2', ['E3', 'G3', 'B3']), 'D': ('D2', ['F#3', 'A3', 'D4']),
    'Dsus2': ('D2', ['E3', 'A3', 'D4']), 'Gmaj7': ('G1', ['B2', 'D3', 'F#3']), 'E/D': ('D2', ['E3', 'G#3', 'B3']),
    'A': ('A1', ['C#3', 'E3', 'A3']), 'Bm7': ('B1', ['D3', 'F#3', 'A3']), 'Bbmaj7#11': ('Bb1', ['D3', 'E3', 'A3']),
}
GROUND = ['Dm', 'Bbmaj7', 'Gm7', 'A7']            # bar b → GROUND[(b-1) % 4]
GROUND_DOR = ['Dm9', 'G', 'Em7', 'Fmaj7']
def gch(b): return GROUND[(b - 1) % 4]

def held(inst, bar, bars, ch, vel=50, octave=0, beat=0.0):
    for p in CHORD[ch][1]: note(inst, T(bar, beat), bars * BPB * SPB * 1.02 - beat * SPB, N(p) + 12 * octave, vel + random.randint(-2, 2))
def rolled(inst, bar, ch, vel=52, octave=1, spread=0.05, bars=1):
    bass, ps = CHORD[ch]
    note(inst, T(bar), bars * BPB * SPB * 1.05, N(bass) + 12, vel - 4)
    for i, p in enumerate(ps): note(inst, T(bar) + 0.05 + i * spread, bars * BPB * SPB, N(p) + 12 * (octave - 1) + 12, vel - 8)
def waltz(bar, ch, vel=48, bass_inst='pizz', chord_inst='harp'):
    bass, ps = CHORD[ch]
    note(bass_inst, T(bar), SPB * 0.9, N(bass) + 12, vel + 6)
    for bt in (1, 2):
        for p in ps: note(chord_inst, T(bar, bt), SPB * 0.7, N(p) + 12, vel - 6 + (2 if bt == 1 else 0))
def bassn(bar, ch, bars=1, vel=60, inst='bass', beat=0.0):
    note(inst, T(bar, beat), (bars * BPB - beat) * SPB * 0.96, CHORD[ch][0], vel)
def arp(inst, bar, ch, vel=44, sub=0.5, octave=1, pattern=(0, 1, 2, 3, 2, 1)):
    bass, ps = CHORD[ch]; tones = [N(bass) + 12] + [N(p) + 12 * octave for p in ps]
    for k in range(int(BPB / sub)):
        note(inst, T(bar, k * sub), SPB * sub * 1.6, tones[pattern[k % len(pattern)] % len(tones)], vel + (6 if k == 0 else 0) + random.randint(-3, 3))

# ---------------------------------------------------------------- 0  the hook (bars 0-11)
note('mbox', T(0, 0.0), SPB * 2, 'A5', 40); note('mbox', T(0, 1.5), SPB * 2, 'D6', 36)
note('piano', T(0, 0.1), SPB * 6, 'D3', 30); note('piano', T(0, 0.2), SPB * 6, 'A3', 28)
for b in range(1, 9): rolled('piano', b, gch(b), 40, octave=0)
theme('piano', 1, 'D4', 64, leg=1.02)                                          # the first child: the theme
theme('mbox', 5, 'D5', 46, leg=0.9)                                            # bar 5 (10 s): the other child imitates
# title (bars 9-11): strings swell, a horn takes the head of the theme, harp sweep
held('strings', 9, 1, 'Dm9', 46); held('strings', 10, 1, 'Bbmaj7', 50); held('strings', 11, 1, 'Gm7', 44)
ramp('strings', T(9), T(10), 70, 112)
theme('horn', 9, 'D3', 58, bars=[0])
for i in range(14): note('harp', T(8, 2.2) + i * 0.045, SPB * 3, ['D4', 'E4', 'F4', 'A4', 'C5', 'D5', 'E5', 'F5', 'A5', 'C6', 'D6', 'E6', 'F6', 'A6'][i], 44 + i)
bassn(9, 'Dm', 1, 56, 'contra'); bassn(10, 'Bbmaj7', 1, 54, 'contra'); bassn(11, 'Gm7', 1, 50, 'contra')
note('glock', T(9, 0), SPB * 3, 'A6', 30); note('glock', T(10, 0), SPB * 3, 'F6', 26)

# ---------------------------------------------------------------- I  valse lente: three voices (bars 11-30)
for b in range(11, 30):
    ch = gch(b)
    waltz(b, ch, 44 + (4 if b >= 21 else 0))
    if b >= 13: held('strings', b, 1, ch, 34 + (6 if b >= 21 else 0))
theme('clarinet', 13, 'D4', 70)                    # 26 s
theme('flute', 17, 'D5', 60)                       # 34 s  — imitation
theme('oboe', 21, 'D4', 62, leg=0.98)              # 42 s  — the third voice: the triangle closes
for k, p in enumerate(['D6', 'A6', 'F6', 'D7']): note('celesta', T(20, 1.5 + k * 0.5), SPB * 2, p, 40)
# Don Quixote (≈51 s): a guitar on the ground, which is nearly an Andalusian cadence
for b in range(25, 29):
    ch = gch(b); bass, ps = CHORD[ch]
    for st, v in [(0, 54), (1.0, 40), (1.5, 44), (2.0, 46)]:
        for i, p in enumerate([N(bass) + 24] + [N(x) + 12 for x in ps]): note('guitar', T(b, st) + i * 0.018, SPB * 0.9, p, v)
note('guitar', T(28, 2.0), SPB * 0.5, 'Bb3', 52); note('guitar', T(28, 2.5), SPB * 1.2, 'A3', 56)
# "to become that person": the three voices converge on one long note
held('strings', 28, 2, 'A7', 50); ramp('strings', T(28), T(29, 2), 90, 120)
note('clarinet', T(29), SPB * 3, 'E4', 58); note('flute', T(29), SPB * 3, 'E5', 52); note('oboe', T(29), SPB * 3, 'A4', 54)
for i in range(10): note('harp', T(29, 1.0) + i * 0.06, SPB * 2.5, ['A3', 'C#4', 'E4', 'G4', 'A4', 'C#5', 'E5', 'G5', 'A5', 'C#6'][i], 40 + i)

# ---------------------------------------------------------------- II  rivalry → crisis → the scapegoat (bars 30-52)
# 30-32: the model far away
held('strings', 30, 1, 'Bbmaj7', 36, octave=1); held('strings', 31, 1, 'Gm7', 36, octave=1); held('strings', 32, 1, 'Asus', 38, octave=1)
theme('flute', 30, 'D5', 46, bars=[0, 1])
for b in range(30, 33): arp('harp', b, ['Bbmaj7', 'Gm7', 'Asus'][b - 30], 36, octave=2)
note('glock', T(30, 1), SPB * 3, 'A6', 24); note('glock', T(31, 1), SPB * 3, 'D7', 22)
# 33-46: ostinato on a D pedal; entries crowd closer; everything grows
def snare_bar(bar, vel):
    pat = [1, 0, 0, .6, 1, 0, .55, .6, 1, 0, .6, 0]                         # straight sixteenths, accents on the beats
    for k, a in enumerate(pat):
        if a: drum(T(bar, k * 0.25), SNARE if a == 1 else SIDE if vel < 60 else SNARE, vel * (1 if a == 1 else 0.62), 0.08)
for b in range(33, 46):
    u = (b - 33) / 12
    snare_bar(b, 30 + 62 * u)
    note('pizz', T(b, 0), SPB * 0.8, 'D2', 56 + 20 * u); note('pizz', T(b, 1.5), SPB * 0.5, 'A2', 46 + 18 * u); note('pizz', T(b, 2), SPB * 0.8, 'D3', 50 + 18 * u)
    note('contra', T(b), BPB * SPB * 1.01, 'D2', 40 + 34 * u)
    if b >= 36: note('cello', T(b), BPB * SPB * 1.01, 'A2', 38 + 34 * u)
    if b >= 40: held('trem', b, 1, 'Dm', 36 + 40 * u, octave=1)
theme('bassoon', 33, 'D3', 66, leg=0.95)                    # 66 s
theme('oboe', 35, 'D4', 64, leg=0.95)                       # 70 s  "I want it more"
theme('trumpet', 37, 'D4', 66, leg=0.9)                     # 74 s
theme('violins', 38, 'D5', 62, leg=1.0, cres=20)            # 76 s
# 80 s: the mirror — the theme and its inversion at once
inv_aeo = [[(off if off not in (9,) else 8, l) for off, l in bar] for bar in INV_D]
theme('flute', 40, 'D5', 60, src=inv_aeo, leg=0.95, cres=10)
theme('clarinet', 40, 'D4', 62, leg=0.95, cres=10)
# 84 s: contagion — entries every half bar
for k, (inst, root) in enumerate([('horn', 'D4'), ('cello', 'D3'), ('oboe', 'D5'), ('trumpet', 'D4'), ('violins', 'D5'), ('horn', 'D4')]):
    theme(inst, 42, root, 62 + k * 4, bars=[0, 1, 2], beat0=k * 1.5, leg=0.9, cres=14)
for b in (44, 45): held('violins', b, 1, 'Dm', 70 + (b - 44) * 14, octave=1)
for k in range(int(6 / 0.125)): note('timp', T(44, k * 0.125), 0.12, 'D2' if k % 2 else 'A1', 40 + k * 1.3)
for inst in ['strings', 'violins', 'trem', 'horn', 'trumpet', 'oboe', 'cello', 'contra']: ramp(inst, T(42), T(45, 2.8), 96, 127)
# 92 s: unanimity — everyone on one note, then silence
for inst, ps in [('violins', ['D5', 'D6']), ('strings', ['D4', 'D5']), ('cello', ['D3']), ('contra', ['D2']), ('horn', ['D4', 'D3']), ('trumpet', ['D5']),
                 ('oboe', ['D5']), ('flute', ['D6']), ('clarinet', ['D4']), ('bassoon', ['D3']), ('piano', ['D1', 'D2', 'D3']), ('timp', ['D2'])]:
    for p in ps: note(inst, T(46), 0.55, p, 112)
drum(T(46), BDRUM, 120, 0.6); drum(T(46), CRASH, 104, 1.5)
for inst in ['strings', 'violins', 'trem', 'horn', 'trumpet', 'oboe', 'cello', 'contra']: cc(inst, T(46, 1.5), 11, 110)
note('bells', T(47), SPB * 6, 'D4', 60)
note('choir', T(47, 1), SPB * 5, 'D3', 34); note('choir', T(47, 1), SPB * 5, 'A3', 30)
# 96-104 s: the victim becomes a god — a chorale in D major, the theme augmented
for b, ch in [(48, 'D'), (49, 'D'), (50, 'G'), (51, 'A')]:
    held('choir', b, 1, ch, 50); held('organ', b, 1, ch, 34); bassn(b, ch, 1, 44, 'contra')
theme('choir', 48, 'D4', 58, bars=[0, 1], aug=2.0, mode='major', leg=1.0)
note('bells', T(48), SPB * 6, 'A4', 34); note('bells', T(50), SPB * 6, 'D5', 30)

# ---------------------------------------------------------------- III  Stanford, the law firm, Facebook, 0 → 1 (bars 52-72)
for b in range(52, 56):
    ch = GROUND_DOR[(b - 52) % 4]
    arp('piano', b, ch, 40, sub=0.5, octave=1); held('strings', b, 1, ch, 34); bassn(b, ch, 1, 50)
theme('vibes', 52, 'D5', 54, bars=[0, 1, 2, 3], mode='dorian')
note('glock', T(52, 0), SPB * 3, 'E6', 24)
# 112-124 s: the firm — one bar cell, four voices, each a beat behind the last
CELL = [(0, .5), (3, .5), (2, .5), (5, .5), (3, .5), (7, .5)]
for b in range(56, 62):
    lift = (b - 56) * (2 if b >= 59 else 1)
    for v, (inst, root, vel) in enumerate([('marimba', 'D5', 54), ('pizz', 'D4', 52), ('glock', 'D6', 30), ('piano', 'D4', 40)]):
        bb = B(b, v * 1.0)
        for off, l in CELL:
            if bb < B(61, 2): note(inst, at(A, bb), l * SPB * 0.6, N(root) + off + lift, vel + random.randint(-3, 3))
            bb += l
    for bt in range(3): drum(T(b, bt), WB, 44 if bt == 0 else 30, 0.06)
    note('bassoon', T(b, 0), SPB * 0.5, 'D2', 54); note('bassoon', T(b, 2), SPB * 0.5, 'A2', 46)
    if b >= 58: held('strings', b, 1, 'Dm', 32 + (b - 58) * 4)
note('clarinet', T(61, 2), SPB * 4, 'A4', 50)                                  # he walks out
# 124-134 s: Facebook — the student's line is the teacher's, upside down
for b in range(62, 67):
    ch = GROUND_DOR[(b - 62) % 4]
    for k in range(6): note('ep', T(b, k * 0.5), SPB * 0.45, N(CHORD[ch][1][k % 3]) + 12, 42 + (6 if k % 2 == 0 else 0))
    held('pad', b, 1, ch, 40); bassn(b, ch, 1, 58)
    drum(T(b, 0), 36, 50); drum(T(b, 2), 36, 34)
    for k in range(6): drum(T(b, k * 0.5), HAT, 22 + (8 if k % 2 else 0), 0.05)
theme('vibes', 62, 'D4', 60, src=INV_D, bars=[0, 1, 2, 3, 4], mode='aeolian')
theme('marimba', 64, 'D4', 46, src=INV_D, bars=[2, 3, 4], mode='aeolian', beat0=1.0)      # 129 s: "doubly mimetic" — echoes
theme('glock', 64, 'D5', 28, src=INV_D, bars=[2, 3], mode='aeolian', beat0=2.0)
theme('celesta', 65, 'D5', 34, src=INV_D, bars=[3, 4], mode='aeolian', beat0=0.5)
# 134-139 s: everyone after the same thing — one note, ever denser
for b in range(67, 70):
    u = (b - 67) / 2.5
    sub = 0.5 if b == 67 else 0.25 if b == 68 else 0.125
    for k in range(int(BPB / sub)):
        if B(b, k * sub) >= B(69, 1.5): break
        for inst, p, vv in [('marimba', 'A4', 44), ('pizz', 'A3', 46), ('ep', 'A4', 38), ('violins', 'A4', 34)]:
            note(inst, T(b, k * sub), SPB * sub * 0.7, p, vv + 24 * u)
    note('contra', T(b), BPB * SPB, 'D2', 40 + 14 * u); drum(T(b), 36, 48 + 14 * u)
# 139 s: silence — then a line nobody has played yet (D lydian), rising
note('strings', T(69, 2), SPB * 7.5, 'D3', 30); note('strings', T(69, 2), SPB * 7.5, 'A3', 28)
b = B(69, 2.0)
for p, l in [('A4', .5), ('D5', 1), ('E5', 1), ('F#5', 1), ('G#5', 1.5), ('A5', .5), ('B5', 1.5), ('C#6', 1.0), ('D6', 2.0)]:
    note('flute', at(A, b), l * SPB * 1.02, p, 58); b += l
for k, p in enumerate(['A6', 'E6', 'B6', 'D7']): note('glock', T(70, k * 0.75), SPB * 2, p, 22 + k * 3)
held('strings', 71, 1, 'E/D', 34, octave=1)

# ---------------------------------------------------------------- IV  mirrors everywhere (bars 72-84)
for b in range(72, 75):                                                         # the machine, amplified
    for k in range(6): note('ep', T(b, k * 0.5), SPB * 0.45, N(CHORD['Dm9'][1][k % 4]) + 12, 40 + (6 if k % 2 == 0 else 0))
    held('pad', b, 1, 'Dm9', 42); bassn(b, 'Dm9', 1, 56)
    drum(T(b, 0), 36, 56); drum(T(b, 0.5), 36, 40)                              # a heartbeat
theme('vibes', 72, 'D4', 56, src=INV_D, bars=[0, 1], mode='aeolian')
# 150-158 s: the theme in diminution, handed on every half bar
hands = [('pizz', 'D5', 56), ('marimba', 'D5', 52), ('clarinet', 'D4', 56), ('glock', 'D6', 30), ('flute', 'D5', 50), ('marimba', 'D4', 52), ('pizz', 'D4', 56), ('violins', 'D5', 48)]
for k, (inst, root, vel) in enumerate(hands):
    start = 75 + k * 0.5 * (1 if k < 4 else 0.8)
    bar_i = int(start); beat = (start - bar_i) * BPB
    theme(inst, bar_i, root, vel + k, bars=[0, 1, 2, 3], aug=0.5, beat0=beat, leg=0.8)
for b in range(75, 79):
    u = (b - 75) / 3
    note('pizz', T(b, 0), SPB * 0.7, 'D2', 52 + 10 * u); note('pizz', T(b, 2), SPB * 0.7, 'A2', 44 + 10 * u)
    for k in range(6): drum(T(b, k * 0.5), SNARE if k % 2 == 0 else SIDE, 22 + 22 * u, 0.06)
    held('strings', b, 1, ['Dm', 'Bbmaj7', 'Gm7', 'A7'][b - 75], 36 + 10 * u)
# 158-164 s: the crowd online — the unanimous note again, quieter
for b in range(79, 82): held('trem', b, 1, 'Dm', 46, octave=0); note('contra', T(b), BPB * SPB, 'D2', 54)
for inst, ps in [('violins', ['D5']), ('strings', ['D4']), ('cello', ['D3']), ('contra', ['D2']), ('horn', ['D3']), ('timp', ['D2'])]:
    for p in ps: note(inst, T(80, 0.75), 0.45, p, 92)
drum(T(80, 0.75), BDRUM, 96, 0.5)
note('bells', T(81, 0), SPB * 4, 'D4', 40)
# 164-168 s: imitation as learning — the theme in D major, the piano following the cello one beat behind
for b, ch in [(82, 'D'), (83, 'G')]:
    held('strings', b, 1, ch, 44); bassn(b, ch, 1, 48)
theme('cello', 82, 'D3', 62, bars=[0, 1], mode='major')
theme('piano', 82, 'D4', 50, bars=[0, 1], mode='major', beat0=1.0)

# ---------------------------------------------------------------- coda: the room again (bars 84-95)
note('mbox', T(84, 0.0), SPB * 2, 'A5', 40); note('mbox', T(84, 1.5), SPB * 2, 'D6', 36)
note('piano', T(84, 0.1), SPB * 6, 'D3', 30); note('piano', T(84, 0.2), SPB * 6, 'A3', 28)
for b in range(85, 93): rolled('piano', b, gch(b), 38, octave=0)
theme('piano', 85, 'D4', 62, leg=1.02, last=(2, 6))                            # ends on E: unresolved
theme('mbox', 89, 'D5', 46, leg=0.9, bars=[0, 1, 2, 3, 4, 5])                 # 178 s: and someone looks over
held('strings', 89, 4, 'Dm9', 30); ramp('strings', T(89), T(92), 80, 104)
held('strings', 93, 2, 'Bbmaj7#11', 40); ramp('strings', T(93), END - 0.2, 104, 0)
note('contra', T(93), SPB * 6.5, 'Bb1', 40); ramp('contra', T(93), END - 0.2, 110, 0)
ramp('mbox', T(92), END - 0.3, 110, 30)
note('harp', T(93, 1), SPB * 4, 'A5', 34); note('harp', T(93, 1.5), SPB * 4, 'E6', 30)

# ---------------------------------------------------------------- write stems
TPB = 960; TPS = TPB * 2
def write_stem(stem):
    mid = mido.MidiFile(ticks_per_beat=TPB); meta = mido.MidiTrack(); meta.append(mido.MetaMessage('set_tempo', tempo=500000, time=0)); mid.tracks.append(meta)
    for inst, (st, ch, prog) in INST.items():
        if st != stem: continue
        tr = mido.MidiTrack(); evs = []
        if prog is not None: evs.append((0.0, 0, mido.Message('program_change', channel=ch, program=prog, time=0)))
        for c, v in [(7, 110), (91, 0), (93, 0)]: evs.append((0.0, 0, mido.Message('control_change', channel=ch, control=c, value=v, time=0)))
        for (tt, kind, data) in EV[inst]:
            if kind == 'on': m = mido.Message('note_on', channel=ch, note=data[0], velocity=data[1], time=0); o = 2
            elif kind == 'off': m = mido.Message('note_off', channel=ch, note=data[0], velocity=0, time=0); o = 1
            elif kind == 'cc': m = mido.Message('control_change', channel=ch, control=data[0], value=data[1], time=0); o = 0
            else: m = mido.Message('pitchwheel', channel=ch, pitch=data[0] - 8192, time=0); o = 0
            evs.append((max(0.0, tt), o, m))
        evs.sort(key=lambda e: (e[0], e[1])); last = 0
        for tt, _, m in evs:
            tick = int(round(tt * TPS)); m.time = tick - last; last = tick; tr.append(m)
        mid.tracks.append(tr)
    p = os.path.join(OUT, f'{stem}.mid'); mid.save(p); return p

for s in ['keys', 'pluck', 'mallet', 'winds', 'strings', 'bass', 'perc']: write_stem(s)
json.dump({'acts': {1: ACT[1]}, 'tail_start': TAIL_START, 'end': END, 'bar': BPB * SPB}, open(os.path.join(OUT, 'grid.json'), 'w'))
print('end', END, 'notes', sum(len(v) for v in EV.values()) // 2)
