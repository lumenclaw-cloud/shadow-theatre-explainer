"""《模仿欲望》 score v2 — a string waltz with a regular theme and variations.

3/4 at 180 BPM: one bar = exactly 1.0 s, so bar k starts at k seconds and every cue in the picture
(captions, cuts, the unison at 92 s …) falls on a bar line.
Theme A (16 bars, D minor) = A1 (8) + A2 (8), built from one two-bar cell (three quarters | half + quarter),
so the tune is regular and easy to follow. B is an 8-bar lyrical answer in F major.
  hook     A1 solo violin, A2 with a second violin joining in thirds, title in tutti      0-21
  var. I   valse: A, B in three voices (the triangle), A ornamented (a Spanish touch), codetta  22-59
  var. II  "la valse" falls apart: far → near → dialogue → rising sequence → unison → chorale   60-103
  var. III D major: Stanford, the clockwork firm, B for Facebook with echoes, 0 → 1           104-143
  var. IV  minor waltz, moto perpetuo, the crowd, a duet in imitation                       144-167
  coda     the hook again; the waltz stops on the dominant                                 168-191
"""
import os, json, random
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'music_base.py')).read())
OUT = os.path.join(HERE, 'audio5'); os.makedirs(OUT, exist_ok=True)
random.seed(23)
for o in range(0, 8):
    for a_, b_ in [('G#', 'Ab'), ('D#', 'Eb'), ('A#', 'Bb'), ('Db', 'C#'), ('Gb', 'F#')]: NOTE[f'{a_}{o}'] = NOTE[f'{b_}{o}']

BPM = 180; SPB = 60 / BPM; BARS = 191; BPB = 3
ACT = {1: dict(start=0.0, spb=SPB, beats=BARS * BPB)}
TAIL_START = BARS * BPB * SPB; END = TAIL_START
INST = {
    'violin': ('solo', 0, 40), 'violin2': ('solo', 1, 40),
    'vln': ('strings', 0, 48), 'stac': ('strings', 1, 48), 'pad': ('strings', 2, 49), 'viola': ('strings', 3, 41), 'trem': ('strings', 4, 44),
    'cello': ('low', 0, 42), 'contra': ('low', 1, 43),
    'pizz': ('pluck', 0, 45), 'harp': ('pluck', 1, 46),
    'celesta': ('color', 0, 8), 'glock': ('color', 1, 9), 'bells': ('color', 2, 14),
    'horn': ('brass', 0, 60), 'choir': ('brass', 1, 52),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, None),
}
EV = {k: [] for k in INST}
A = 1
def T(bar, beat=0.0): return at(A, bar * BPB + beat)
for inst in INST:
    if inst != 'kit': cc(inst, 0, 11, 104); cc(inst, 0, 1, 0)
CRASH, BDRUM, TRI, CAST, WB, SUSC = 49, 35, 81, 85, 76, 57

# ---------------------------------------------------------------- material
A1 = [('D5', 1), ('E5', 1), ('F5', 1), ('A5', 2), ('F5', 1), ('C#5', 1), ('D5', 1), ('E5', 1), ('G5', 2), ('E5', 1),
      ('F5', 1), ('E5', 1), ('D5', 1), ('C#5', 1), ('D5', 1), ('E5', 1), ('F5', 2), ('E5', 1), ('D5', 3)]
A2 = [('D5', 1), ('E5', 1), ('F5', 1), ('A5', 2), ('D6', 1), ('Bb5', 2), ('A5', 1), ('G5', 1), ('F5', 1), ('E5', 1),
      ('F5', 2), ('D5', 1), ('E5', 2), ('C#5', 1), ('D5', 3), ('A4', 1), ('C#5', 1), ('E5', 1)]
B_ = [('A5', 2), ('G5', 1), ('F5', 3), ('G5', 2), ('F5', 1), ('E5', 3), ('F5', 2), ('E5', 1), ('D5', 3), ('Bb4', 1), ('D5', 1), ('G5', 1), ('G5', 2), ('E5', 1)]
HA1 = ['Dm', 'Dm', 'A7', 'A7', 'Gm', 'A7', 'A7', 'Dm']
HA2 = ['Dm', 'D7', 'Gm', 'A7', 'Dm/A', 'A7', 'Dm', 'A7']
HB = ['F', 'F', 'Gm7', 'C7', 'F', 'Dm', 'Gm', 'A7']
HA1D = ['D', 'D', 'A7', 'A7', 'G', 'A7', 'A7', 'D']
HA2D = ['D', 'D7', 'G', 'A7', 'D/A', 'A7', 'D', 'A7']
HBD = ['D', 'D', 'Em7', 'A7', 'D', 'Bm', 'Em', 'A7']
VO = {
    'Dm': ('D2', ['F3', 'A3', 'D4']), 'D7': ('D2', ['F#3', 'A3', 'C4']), 'A7': ('A1', ['G3', 'C#4', 'E4']), 'Gm': ('G1', ['G3', 'Bb3', 'D4']),
    'Dm/A': ('A1', ['F3', 'A3', 'D4']), 'F': ('F1', ['F3', 'A3', 'C4']), 'Gm7': ('G1', ['F3', 'Bb3', 'D4']), 'C7': ('C2', ['E3', 'G3', 'Bb3']),
    'D': ('D2', ['F#3', 'A3', 'D4']), 'G': ('G1', ['G3', 'B3', 'D4']), 'D/A': ('A1', ['F#3', 'A3', 'D4']), 'Em7': ('E2', ['G3', 'B3', 'D4']),
    'Bm': ('B1', ['F#3', 'B3', 'D4']), 'Em': ('E2', ['G3', 'B3', 'E4']), 'A': ('A1', ['E3', 'A3', 'C#4']), 'Bb': ('Bb1', ['F3', 'Bb3', 'D4']),
    'E/D': ('D2', ['E3', 'G#3', 'B3']), 'Bbmaj7#11': ('Bb1', ['D3', 'E3', 'A3']), 'Dm9': ('D2', ['F3', 'A3', 'E4']), 'E7': ('E2', ['G#3', 'B3', 'D4']),
}
def pcs(ch): b, t = VO[ch]; return {N(x) % 12 for x in [b] + t}
def tp(notes, semis): return [((None if p is None else N(p) + semis), l) for p, l in notes]
def to_major(notes):                       # D minor tune → D major (F→F#, Bb→B, C→C#)
    m = {5: 6, 10: 11, 0: 1}; out = []
    for p, l in notes:
        if p is None: out.append((None, l)); continue
        v = N(p) if isinstance(p, str) else p; out.append((v - v % 12 + m.get(v % 12, v % 12), l))
    return out
def P(p): return N(p) if isinstance(p, str) else p
SCALE = {2, 4, 5, 7, 9, 10, 1}                                  # D harmonic minor
def step(v, n):
    d = 1 if n > 0 else -1
    for _ in range(abs(n)):
        v += d
        while v % 12 not in SCALE: v += d
    return v

def line(inst, bar, notes, vel=70, octv=0, beat0=0.0, leg=1.0, expr=False, aug=1.0, cres=0, grace=False):
    b = bar * BPB + beat0; n = len(notes)
    for k, (p, l) in enumerate(notes):
        L = l * aug
        if p is not None:
            t0 = at(A, b); d = L * SPB * leg; v = vel + cres * k / max(1, n - 1) + random.randint(-3, 3) + (5 if abs(b % BPB) < 1e-6 else 0)
            if grace and L <= 1 and k % 3 == 1: note(inst, t0 - 0.06, 0.07, step(P(p), 1) + 12 * octv, v - 10)
            note(inst, t0, d, P(p) + 12 * octv, v)
            if expr:
                if L >= 2: ramp(inst, t0, t0 + d * 0.45, 96, 118, steps=8); ramp(inst, t0 + d * 0.45, t0 + d, 118, 100, steps=8); cc(inst, t0, 1, 0); ramp(inst, t0 + 0.12, t0 + 0.5, 0, 52, 1, 6)
                else: cc(inst, t0, 11, 106); cc(inst, t0, 1, 22)
        b += L
    return b / BPB

def thirds(notes, harm, bar, inst='violin2', vel=54, beat0=0.0):
    """a second voice under the tune: the nearest chord tone at least a minor third below each note"""
    b = bar * BPB + beat0
    for p, l in notes:
        if p is not None:
            v = P(p); ch = harm[int((b - bar * BPB) // BPB) % len(harm)]; pc = pcs(ch)
            q = v - 3
            while q % 12 not in pc and q > v - 10: q -= 1
            note(inst, at(A, b), l * SPB * 0.98, q, vel + random.randint(-3, 3))
        b += l

def waltz(bar, ch, vel=50, style='arco', pad=False, bass=True, chords=True):
    bs, ts = VO[ch]
    if bass:
        if style == 'pizz': note('pizz', T(bar), SPB * 0.9, N(bs) + 12, vel + 8); note('contra', T(bar), SPB * 0.6, N(bs), vel - 12)
        else: note('contra', T(bar), SPB * 1.4, N(bs), vel + 2); note('cello', T(bar), SPB * 1.2, N(bs) + 12, vel - 2)
    if chords:
        for bt in (1, 2):
            for p in ts:
                if style == 'pizz': note('pizz', T(bar, bt), SPB * 0.5, N(p) + 12, vel - 10 + (2 if bt == 1 else 0))
                else: note('stac', T(bar, bt), SPB * 0.55, N(p) + 12, vel - 8 + (3 if bt == 1 else 0))
    if pad:
        for p in ts: note('pad', T(bar), BPB * SPB * 1.02, N(p) + 12, (pad if pad is not True else 36) + random.randint(-2, 2))
def harp_arp(bar, ch, vel=40, up=True, beats=3, octs=2):
    bs, ts = VO[ch]; seq = [N(x) + 12 for x in ts] + [N(x) + 24 for x in ts] + ([N(x) + 36 for x in ts] if octs > 2 else [])
    if not up: seq = seq[::-1]
    for i, p in enumerate(seq): note('harp', T(bar) + i * beats * SPB / len(seq), SPB * 2.5, p, vel + i)
def harp_gliss(t0, ch, vel=40, n=16, dur=0.7):
    bs, ts = VO[ch]; pool = sorted({N(x) + 12 * o for x in ts for o in (1, 2, 3)})
    for i in range(n): note('harp', t0 + i * dur / n, 1.4, pool[i % len(pool)], vel + i)
def acc(bars0, harm, **kw):
    for i, ch in enumerate(harm): waltz(bars0 + i, ch, **kw)

# ---------------------------------------------------------------- hook (0-21)
acc(0, ['Dm', 'Dm'], vel=40, style='pizz')
line('violin', 2, A1, 64, expr=True)
acc(2, HA1, vel=42, style='pizz')
line('violin', 10, A2, 68, expr=True)                       # 10 s: the other child — a second violin joins, a third below
thirds(A2[:-3], HA2, 10, vel=52)
acc(10, HA2, vel=46, style='arco', pad=30)
harp_gliss(17.25, 'A7', 36, 14, 0.7)
# title (18-21): the head of the tune in full strings
line('vln', 18, A1[:10], 82, octv=0); line('violin', 18, A1[:10], 76, expr=True); line('viola', 18, A1[:10], 66, octv=-1)
acc(18, HA1[:4], vel=64, style='arco', pad=52)
drum(T(18), CRASH, 52, 2.5); note('timp', T(18), 0.6, 'D2', 72); note('timp', T(20), 0.5, 'A1', 60)
note('glock', T(18), 1.2, 'D6', 30); note('glock', T(20), 1.2, 'A5', 26)

# ---------------------------------------------------------------- var. I  valse (22-59)
line('violin', 22, A1, 66, expr=True); acc(22, HA1, vel=44, style='pizz', pad=26)
harp_arp(29, 'Dm', 34)
line('violin', 30, A2, 68, expr=True); acc(30, HA2, vel=46, style='pizz', pad=30)
for i, ch in enumerate(HA2): note('cello', T(30 + i), BPB * SPB * 0.98, VO[ch][1][1] if i % 2 == 0 else VO[ch][1][0], 54)   # a slow cello line
# B in three voices — the triangle closes at 41 s when the viola enters
line('violin', 38, B_, 68, expr=True); thirds(B_, HB, 38, vel=50)
b = 41 * BPB
for (p, l) in B_[5:]:                                       # viola, a sixth below, from bar 41
    pass
vb = []
acc_b = 38
for i, ch in enumerate(HB): waltz(38 + i, ch, vel=46, style='arco', pad=34)
for i, ch in enumerate(HB[3:]):
    bs, ts = VO[ch]; note('viola', T(41 + i), BPB * SPB * 0.98, N(ts[0]) + 12, 52)
for k, p in enumerate(['D6', 'A6', 'F6', 'D7']): note('celesta', T(41, k * 0.75), 1.0, p, 38)
# A ornamented, a Spanish touch for Don Quixote (≈51 s)
line('violin', 46, A1, 68, expr=True, grace=True); acc(46, HA1, vel=48, style='arco', pad=30)
for b in range(50, 54):
    for bt, v in [(0, 60), (1, 40), (1.5, 44), (2, 50)]: drum(T(b, bt), CAST, v, 0.08)
    bs, ts = VO[HA1[b - 46]]
    for i, p in enumerate([N(bs) + 24] + [N(x) + 12 for x in ts]): note('pizz', T(b, 2) + i * 0.02, 0.3, p, 54)
# codetta: the B phrase soars, then waits on the dominant
line('violin', 54, B_[:6], 76, octv=0, expr=True); line('vln', 54, B_[:6], 66, octv=0)
for i, ch in enumerate(['F', 'F', 'Gm7', 'C7']): waltz(54 + i, ch, vel=54, style='arco', pad=44)
for b in (58, 59): waltz(b, 'A7', vel=48, style='arco', pad=46, chords=False)
note('violin', T(58), 1.9, 'E5', 70); ramp('violin', T(58), T(59, 2.5), 110, 80)
harp_gliss(58.6, 'A7', 40, 18, 1.0)

# ---------------------------------------------------------------- var. II  the waltz falls apart (60-103)
# 60-65: the model far away — the tune an octave up, harmonics, no bass
line('violin', 60, A1[:10], 50, octv=1, expr=True)
for i, ch in enumerate(['Dm', 'Dm', 'A7', 'A7', 'A7', 'A7']):
    for p in VO[ch][1]: note('pad', T(60 + i), BPB * SPB * 1.02, N(p) + 24, 30)
    if i % 2 == 0: harp_arp(60 + i, ch, 30, beats=6)
note('glock', T(61), 1.5, 'A6', 22); note('glock', T(63), 1.5, 'E6', 20)
# 66-73: near — the tune drops to violas and cellos; the waltz gets heavier
line('viola', 66, A1, 72, octv=-1); line('cello', 66, A1, 64, octv=-1)
acc(66, HA1, vel=56, style='arco', pad=32)
for b in (66, 68, 70, 72): note('timp', T(b), 0.5, 'D2' if b % 4 == 2 else 'A1', 56)
# 74-81: wanting it more — high and low answer each other; at 80 they play the same line (the doubles)
line('violin', 74, A2[:5], 74, expr=True); line('vln', 74, A2[:5], 62)
line('cello', 76, A2[5:10], 72, octv=-1); line('viola', 76, A2[5:10], 62, octv=-1)
line('violin', 78, A2[10:14], 78, expr=True); line('vln', 78, A2[10:14], 66)
line('violin', 80, A2[14:15] + [('D5', 3)], 80, expr=True); line('vln', 80, A2[14:15] + [('D5', 3)], 70); line('cello', 80, A2[14:15] + [('D5', 3)], 74, octv=-2); line('viola', 80, A2[14:15] + [('D5', 3)], 66, octv=-1)
acc(74, HA2, vel=60, style='arco', pad=40)
# 82-91: the spiral — the cell climbs a step every two bars; everything presses forward
CELL = [(0, 1), (2, 1), (3, 1), (7, 2), (3, 1)]
seq = [('D5', 'Dm'), ('E5', 'E7'), ('F5', 'F'), ('G5', 'Gm'), ('A5', 'A7')]
for k, (root, ch) in enumerate(seq):
    bar = 82 + 2 * k; r = N(root)
    notes = [(r + o, l) for o, l in CELL]
    line('violin', bar, notes, 76 + k * 5, expr=True); line('vln', bar, notes, 64 + k * 5)
    if k >= 2: line('horn', bar, notes, 54 + k * 6, octv=-1)
    if k >= 3: line('viola', bar, notes, 60 + k * 5, octv=-1, beat0=1.0)            # an echo one beat behind
    for bb in (bar, bar + 1):
        bs, ts = VO[ch]
        note('contra', T(bb), SPB * 1.4, N(bs), 64 + k * 6); note('cello', T(bb), SPB * 1.2, N(bs) + 12, 60 + k * 6)
        for s_ in range(1, 6):
            for p in ts: note('stac', T(bb, s_ * 0.5), SPB * 0.32, N(p) + 12, 44 + k * 7)
        if k >= 3: drum(T(bb), BDRUM, 60 + k * 10, 0.4)
for k in range(int(4 * BPB / 0.25)): note('timp', T(88, k * 0.25), 0.1, 'A1' if k % 2 else 'D2', 40 + k * 1.2)
for k in range(int(2 * BPB / 0.25)): drum(T(90, k * 0.25), SUSC, 40 + k * 3, 0.2)
for inst in ['vln', 'stac', 'viola', 'cello', 'contra', 'horn', 'violin', 'pad']: ramp(inst, T(84), T(91, 2.9), 100, 127, steps=30)
held_tr = [note('trem', T(88), BPB * SPB * 4, p, 60) for p in ('D4', 'A4', 'D5')]
# 92: unanimity — one note, everyone; then silence
for inst, ps in [('violin', ['D6']), ('vln', ['D5', 'D6']), ('viola', ['D4']), ('cello', ['D3']), ('contra', ['D2']), ('stac', ['D4', 'D5']), ('horn', ['D4', 'D3']), ('timp', ['D2'])]:
    for p in ps: note(inst, T(92), 0.5, p, 118)
drum(T(92), BDRUM, 122, 0.6); drum(T(92), CRASH, 108, 2.0)
for inst in ['vln', 'stac', 'viola', 'cello', 'contra', 'horn', 'violin', 'pad']: cc(inst, T(93), 11, 104)
note('bells', T(94), 2.5, 'D4', 56); note('contra', T(94), 2.0, 'D2', 34)
# 96-103: the victim becomes a god — the head of the tune, slow, in D major
line('pad', 96, to_major(A1[:10]), 58, aug=2.0); line('choir', 96, to_major(A1[:10]), 50, aug=2.0)
for i, ch in enumerate(['D', 'D', 'D', 'D', 'A7', 'A7', 'A7', 'A7']):
    for p in VO[ch][1]: note('choir', T(96 + i), BPB * SPB * 1.02, N(p), 36)
    note('contra', T(96 + i), BPB * SPB, VO[ch][0], 40)
note('bells', T(96), 3, 'A4', 30); note('bells', T(100), 3, 'D5', 28)

# ---------------------------------------------------------------- var. III  D major (104-143)
line('violin', 104, to_major(A1), 68, expr=True); acc(104, HA1D, vel=46, style='pizz', pad=26)
for b in (104, 106, 108, 110): note('glock', T(b), 1.4, ['F#6', 'A6', 'E6', 'D6'][(b - 104) // 2], 26)
harp_arp(111, 'D', 36)
# 112-121: the firm — one bar, copied a bar later and a third higher, climbing like a ladder
OST = [(0, 1), (4, 1), (7, 1)]
for b in range(112, 121):
    lift = [0, 0, 2, 2, 4, 4, 5, 5, 7][b - 112]
    for v, (inst, root, vel, delay) in enumerate([('pizz', 'D4', 56, 0), ('stac', 'F#4', 46, 1), ('vln', 'A4', 42, 2)]):
        if b + delay > 120: continue
        line(inst, b + delay, [(N(root) + o + lift, l) for o, l in OST], vel, leg=0.45)
    drum(T(b), WB, 46, 0.06); drum(T(b, 1), WB, 30, 0.05); drum(T(b, 2), WB, 30, 0.05)
    note('contra', T(b), SPB * 0.8, 'D2', 50)
note('violin', T(121), 2.9, 'A5', 58); ramp('violin', T(121), T(123, 2), 96, 70)
for p in ('D4', 'A4'): note('pad', T(121), 3.0, p, 30)
# 124-133: Facebook — B in D major, and echoes that copy each phrase a bar later
BD = [(P(p) - 3, l) for p, l in B_]; BD[-2:] = [('E5', 2), ('C#5', 1)]
line('violin', 124, BD, 70, expr=True); line('celesta', 124, BD, 34, octv=1)
acc(124, HBD, vel=46, style='arco', pad=32)
for k in range(3):                                         # from 129 s: the echoes
    seg_ = BD[4 + k * 2: 6 + k * 2] if 6 + k * 2 <= len(BD) else BD[-2:]
    line('pizz', 129 + k * 1.5, seg_, 50, octv=0); line('glock', 129 + k * 1.5 + 0.34, seg_, 24, octv=1)
acc(132, ['A7', 'A7'], vel=44, style='pizz')
# 134-138: everyone after the same thing — one note, ever denser, then nothing
for b in range(134, 139):
    sub = [1, 0.5, 0.5, 1 / 3, 0.25][b - 134]
    for k in range(int(round(BPB / sub))):
        for inst, p, vv in [('vln', 'A4', 50), ('viola', 'A3', 48), ('stac', 'A5', 40)]: note(inst, T(b, k * sub), SPB * sub * 0.6, p, vv + (b - 134) * 9)
    note('contra', T(b), BPB * SPB, 'D2', 44 + (b - 134) * 6)
# 139-143: a tune nobody has played (D lydian), rising
b = 139 * BPB
for p, l in [('A4', 1), ('D5', 1), ('E5', 1), ('F#5', 2), ('G#5', 1), ('A5', 2), ('B5', 1), ('C#6', 2), ('D6', 1), ('E6', 3)]:
    note('violin', at(A, b), l * SPB * 1.02, p, 62); b += l
for p in ('D3', 'A3', 'E4'): note('pad', T(139), 5.0, p, 30)
for k, p in enumerate(['A6', 'E6', 'B6', 'D7']): note('glock', T(140 + k), 1.2, p, 22 + k * 3)
harp_arp(143, 'D', 34)

# ---------------------------------------------------------------- var. IV  (144-167)
line('violin', 144, A1[:16], 66, expr=True, grace=True)                  # 144-149: minor again, with a wry grace note
acc(144, HA1[:6], vel=48, style='pizz')
# 150-157: moto perpetuo — the tune in running eighths
def run8(notes):
    out = []
    for p, l in notes:
        v = P(p)
        for k in range(int(l * 2)): out.append((step(v, [0, 1, 0, -1, 0, 2][k % 6]) if k % 6 not in (0, 2, 4) else v, 0.5))
    return out
line('violin', 150, run8(A1), 64, cres=16); line('vln', 154, run8(A1[10:]), 50, cres=12)
acc(150, HA1, vel=52, style='arco', pad=30)
for b in range(150, 158): drum(T(b), TRI, 30 + (b - 150) * 3, 0.5)
# 158-163: the crowd online — tremolo, the unison again (160.5), then a bell
for b in range(158, 164):
    for p in ('D3', 'A3', 'D4'): note('trem', T(b), BPB * SPB * 1.02, p, 52)
    note('contra', T(b), BPB * SPB, 'D2', 50)
for inst, ps in [('vln', ['D5']), ('viola', ['D4']), ('cello', ['D3']), ('contra', ['D2']), ('horn', ['D3']), ('timp', ['D2'])]:
    for p in ps: note(inst, T(160, 1.5), 0.45, p, 96)
drum(T(160, 1.5), BDRUM, 96, 0.5)
note('bells', T(162), 2, 'D4', 40)
# 164-167: imitation that teaches — the cello sings, the violin follows one beat behind
for i, ch in enumerate(['D', 'D', 'Em7', 'A7']): waltz(164 + i, ch, vel=42, style='pizz', pad=34)
line('cello', 164, BD[:4], 66, octv=-1); line('violin', 164, BD[:4], 56, beat0=1.0, expr=True)

# ---------------------------------------------------------------- coda: the room again (168-191)
acc(168, ['Dm', 'Dm'], vel=40, style='pizz')
line('violin', 170, A1, 64, expr=True); acc(170, HA1, vel=42, style='pizz')
A2C = A2[:14] + [('E5', 6)]                                 # the cadence never comes: it stops on E, over A7
line('violin', 178, A2C, 66, expr=True)                     # 178 s: and someone looks over — the second violin joins
thirds(A2[:14], HA2, 178, vel=52); note('violin2', T(184), 5.5, 'C#5', 48)
acc(178, HA2[:6], vel=44, style='arco', pad=30)
for p in VO['A7'][1]: note('pad', T(184), 2.5, N(p) + 12, 34)
note('contra', T(184), 2.4, 'A1', 40)
for p in VO['Bbmaj7#11'][1]: note('pad', T(186.4), END - 186.6, N(p) + 12, 32)
note('contra', T(186.4), END - 186.6, 'Bb1', 34)
ramp('pad', T(187), END - 0.2, 104, 0); ramp('contra', T(187), END - 0.2, 104, 0); ramp('violin', T(185), END - 0.3, 100, 0); ramp('violin2', T(185), END - 0.3, 100, 0)
note('harp', T(188), 3, 'A5', 32); note('harp', T(188, 1), 3, 'E6', 28)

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
STEMS = ['solo', 'strings', 'low', 'pluck', 'color', 'brass', 'perc']
for s in STEMS: write_stem(s)
json.dump({'acts': {1: ACT[1]}, 'tail_start': TAIL_START, 'end': END, 'bar': BPB * SPB, 'stems': STEMS}, open(os.path.join(OUT, 'grid.json'), 'w'))
print('end', END, 'notes', sum(len(v) for v in EV.values()) // 2)
