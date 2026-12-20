"""《平庸之恶》 score — a Weimar cabaret band (after the manner of Weill's Threepenny orchestra), theme and variations.

4/4 at 120 BPM: one bar = 2.0 s, one beat = 0.5 s; every cue in the picture sits on a beat.
Theme A ("the clerk's tune", A minor, 8 bars): one jaunty rhythm repeated — four quavers and two crotchets — a cheerful,
ordinary tune about a terrible thing. Theme B ("Arendt", C major → A minor, 8 bars): long, lyrical, thinking.
  hook      A on muted trumpet over oom-pah (tuba, banjo, brushes); everyone joins; the title hit          0–22
  var. I    A in the courtroom: bassoon, a train ostinato, the monster (A in the low brass), the deflation,
            officialese, the puppet march; B for Arendt (clarinet), the typewriter cadence                22–60
  var. II   unison (no inner voice); the laboratory: one note per switch, the prods, the rising sequence;
            a hocket for the division of labour (the tune cut into single notes); the assembly line      60–104
  var. III  foxtrot of the everyday; pass-the-buck (the motif handed upward, and nobody answers);
            the tango of Nobody; the music box that runs down                                             104–144
  var. IV   B as a two-voice dialogue (clarinet & bassoon); the lyre; the march that falls apart;
            B in A major                                                                                  144–168
  coda      the hook again — it stops mid-phrase; the two voices; the machine thins out; an open fifth    168–191
"""
import os, json, random
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'music_base.py')).read())
OUT = os.path.join(HERE, 'audio6'); os.makedirs(OUT, exist_ok=True)
random.seed(61)
for o in range(0, 8):
    for a_, b_ in [('G#', 'Ab'), ('D#', 'Eb'), ('A#', 'Bb'), ('Db', 'C#'), ('Gb', 'F#')]: NOTE[f'{a_}{o}'] = NOTE[f'{b_}{o}']

BPM = 120; SPB = 60 / BPM; BPB = 4; END = 191.0
ACT = {1: dict(start=0.0, spb=SPB, beats=int(END / SPB))}
TAIL_START = END
INST = {
    'tpt': ('lead', 0, 59), 'clar': ('lead', 1, 71), 'asax': ('lead', 2, 65), 'tsax': ('lead', 3, 66), 'bsn': ('lead', 4, 70), 'tbn': ('lead', 5, 57), 'tptO': ('lead', 6, 56),
    'banjo': ('keys', 0, 105), 'piano': ('keys', 1, 3), 'harm': ('keys', 2, 20), 'band': ('keys', 3, 23), 'grand': ('keys', 4, 0),
    'tuba': ('bass', 0, 58), 'abass': ('bass', 1, 32),
    'cel': ('color', 0, 8), 'mbox': ('color', 1, 10), 'glock': ('color', 2, 9), 'xylo': ('color', 3, 13), 'harp': ('color', 4, 46),
    'horn': ('brass', 0, 60), 'pad': ('brass', 1, 49),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, 40),
}
EV = {k: [] for k in INST}
def T(bar, beat=0.0): return bar * BPB * SPB + beat * SPB
for inst in INST:
    if inst != 'kit': cc(inst, 0, 11, 104); cc(inst, 0, 1, 0); bend(inst, 0, 8192)
KICK, SNARE, SWIRL, HAT, PHAT, CRASH, RIDE, SIDE, WBH, WBL, TAMB = 36, 38, 40, 42, 44, 49, 51, 37, 76, 77, 54
def P(p): return N(p) if isinstance(p, str) else p
def dr(t, key, vel=60, d=0.15): note('kit', t, d, key, vel)

# ---------------------------------------------------------------- material
TA = [[('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5), ('E5', 1), ('C5', 1)],
      [('D5', .5), ('D5', .5), ('D5', .5), ('E5', .5), ('D5', 1), ('A4', 1)],
      [('B4', .5), ('C5', .5), ('D5', .5), ('E5', .5), ('F5', 1.5), ('E5', .5)],
      [('E5', 2), (None, 1), ('G#4', .5), ('A4', .5)],
      [('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5), ('E5', 1), ('A5', 1)],
      [('A5', .5), ('G5', .5), ('F5', .5), ('E5', .5), ('F5', 1), ('D5', 1)],
      [('D5', .5), ('C5', .5), ('B4', .5), ('A4', .5), ('G#4', 1), ('B4', 1)],
      [('A4', 3), (None, 1)]]
HA = ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'E7', 'Am', 'Am', 'F', 'Dm', 'E7', 'E7', 'Am', 'Am']
TB = [[('G5', 1.5), ('E5', .5), ('C5', 1), ('E5', 1)],
      [('D5', 1.5), ('B4', .5), ('G4', 1), ('B4', 1)],
      [('C5', .5), ('D5', .5), ('E5', .5), ('F5', .5), ('G5', 1), ('A5', 1)],
      [('G#5', 2), ('E5', 2)],
      [('A5', 1.5), ('F5', .5), ('C5', 1), ('F5', 1)],
      [('F5', 1.5), ('D5', .5), ('A4', 1), ('D5', 1)],
      [('C5', .5), ('B4', .5), ('A4', .5), ('G#4', .5), ('B4', 1), ('D5', 1)],
      [('C5', 1), ('B4', 1), ('A4', 2)]]
HB = ['C', 'C', 'G7', 'G7', 'Am', 'F', 'E7', 'E7', 'F', 'F', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am']
def bars(M, a, b): return [x for k in range(a, b) for x in M[k]]
def tp(notes, s): return [(None if p is None else P(p) + s, l) for p, l in notes]
def to_amaj(notes):                                  # C major → A major, a minor third down, then sharpen
    return tp(notes, -3)
VO = {'Am': ('A1', ['A3', 'C4', 'E4']), 'Dm': ('D2', ['A3', 'D4', 'F4']), 'E7': ('E2', ['G#3', 'B3', 'D4']), 'F': ('F1', ['A3', 'C4', 'F4']),
      'C': ('C2', ['G3', 'C4', 'E4']), 'G7': ('G1', ['G3', 'B3', 'F4']), 'A': ('A1', ['A3', 'C#4', 'E4']), 'D': ('D2', ['A3', 'D4', 'F#4']),
      'E': ('E2', ['G#3', 'B3', 'E4']), 'Bb': ('Bb1', ['Bb3', 'D4', 'F4']), 'AmM7': ('A1', ['G#3', 'C4', 'E4']), 'F#m': ('F#1', ['A3', 'C#4', 'F#4']),
      'Bm': ('B1', ['B3', 'D4', 'F#4']), 'B7': ('B1', ['A3', 'D#4', 'F#4'])}
def pcs(ch): b, ts = VO[ch]; return {N(x) % 12 for x in [b] + ts}

def line(inst, t0, notes, vel=70, octv=0, leg=0.92, cres=0, stac=None, acc=5):
    t = t0; n = len(notes)
    for k, (p, l) in enumerate(notes):
        if p is not None:
            v = vel + cres * k / max(1, n - 1) + random.randint(-3, 3) + (acc if abs((t / SPB) % 2) < 1e-6 else 0)
            d = l * SPB * leg if stac is None else min(l * SPB * leg, stac)
            note(inst, t, d, P(p) + 12 * octv, v)
        t += l * SPB
    return t
def below(notes, t0, harm, inst, vel=52, octv=0, leg=0.9):
    """a second voice: the nearest chord tone at least a minor third under each note (harm = one chord per half bar)"""
    t = t0
    for p, l in notes:
        if p is not None:
            v = P(p); ch = harm[min(len(harm) - 1, int(round((t - t0) / (2 * SPB), 6)))]; pc = pcs(ch); q = v - 3
            while q % 12 not in pc and q > v - 10: q -= 1
            note(inst, t, l * SPB * leg, q + 12 * octv, vel + random.randint(-3, 3))
        t += l * SPB
def hocket(t0, notes, insts, vel=66, octs={}, dbl=None):
    t = t0
    for k, (p, l) in enumerate(notes):
        if p is not None:
            i = insts[k % len(insts)]; note(i, t, l * SPB * 0.8, P(p) + 12 * octs.get(i, 0), vel + random.randint(-3, 3))
            if dbl: j = dbl[k % len(dbl)]; note(j, t, l * SPB * 0.8, P(p) + 12 * octs.get(j, 0) - 12, vel - 10)
        t += l * SPB
def oom(bar, chs, vel=56, bass='tuba'):
    """root on beat 1, fifth on beat 3 (or root again when the chord changes at the half bar)"""
    if len(chs) == 1: chs = [chs[0], chs[0]]
    for h, ch in enumerate(chs):
        r = N(VO[ch][0]); same = h == 1 and chs[0] == chs[1]
        p = (r + 7 if r + 7 <= N('F2') else r - 5) if same else r
        note(bass, T(bar, 2 * h), SPB * 0.8, p, vel + (4 if h == 0 else 0) + random.randint(-2, 2))
def band(bar, chs, vel=54, comp=('banjo',), drums=1.0, bass='tuba', hat=True, kick=True):
    if len(chs) == 1: chs = [chs[0], chs[0]]
    oom(bar, chs, vel, bass)
    for h, ch in enumerate(chs):
        t0 = T(bar, 2 * h)
        for c in comp:
            for p in VO[ch][1]: note(c, t0 + SPB, 0.16, p, vel - 8 + random.randint(-2, 2))
        if drums > 0:
            if kick: dr(t0, KICK, 50 * drums)
            dr(t0 + SPB, SNARE, 40 * drums)
            if hat:
                for k, v in enumerate([24, 16, 22, 16]): dr(t0 + k * SPB * 0.5, HAT, v * drums, 0.08)
def tango(bar, ch, vel=58, inst='band', bass='abass'):
    r = N(VO[ch][0]) + 12
    for h in (0, 1):
        t0 = T(bar, 2 * h)
        for o, d, p in [(0, .7, r), (.75, .22, r), (1.0, .45, r + 7), (1.5, .45, r)]: note(bass, t0 + o * SPB, d * SPB, p, vel + (8 if o == 0 else 0))
        for o in (0, 1.0):
            for p in VO[ch][1]: note(inst, t0 + o * SPB, 0.22, P(p) + 12, vel - 4 + (8 if o == 0 else 0))
def hold(inst, t0, d, pitches, vel=50):
    for p in pitches: note(inst, t0, d, p, vel)
def voicelead(inst, t0, harm, vel=54, start='C5', lo='A4', hi='E5', step_=2):
    prev = N(start)
    for i, ch in enumerate(harm):
        pc = pcs(ch); cands = [q for q in range(N(lo), N(hi) + 1) if q % 12 in pc]
        q = min(cands, key=lambda q: (abs(q - prev), q)); note(inst, t0 + i * step_ * SPB, step_ * SPB * 0.97, q, vel); prev = q
def roll(inst, t0, t1, pitch, v0, v1, rate=0.06):
    n = int((t1 - t0) / rate)
    for k in range(n): note(inst, t0 + k * rate, rate * 0.9, pitch, v0 + (v1 - v0) * k / max(1, n - 1))
def bendline(inst, t0, t1, c0, c1, steps=16):
    for k in range(steps + 1): u = k / steps; bend(inst, t0 + (t1 - t0) * u, 8192 + (c0 + (c1 - c0) * u) * 4096)

# ================================================================ hook (0–22)
band(0, ['Am', 'Am'], vel=46, drums=0.8)
line('tpt', T(1), bars(TA, 0, 8), 82, leg=0.9)
for b in range(1, 9): band(b, HA[2 * (b - 1): 2 * b], vel=54 if b < 5 else 58, comp=('banjo',) if b < 5 else ('banjo', 'piano'))
below(bars(TA, 4, 8), T(5), HA[8:], 'clar', 56)                 # everyone joins: the clarinet in thirds,
line('asax', T(5), bars(TA, 4, 8), 50, octv=-1)                  # the saxophone an octave down
for t0, p in zip([12.6, 12.7, 12.9, 13.0, 13.2, 13.6, 13.9, 14.1, 14.4], ['A5', 'C6', 'E6', 'A5', 'G5', 'C6', 'E6', 'A6', 'E6']): note('glock', t0, 0.6, p, 38)
for t0 in (15.0, 16.0, 17.0):                                    # the stamps, all together
    for i, p in [('tuba', 'A1'), ('tbn', 'A2'), ('bsn', 'A2'), ('grand', 'A1'), ('grand', 'A2')]: note(i, t0, 0.22, p, 92)
    dr(t0, KICK, 104); dr(t0, SIDE, 70)
for k in range(12): note('clar', 17.85 + k * 0.05, 0.06, N('E4') + k, 50 + k * 3)   # the stamp comes down
for i, ps in [('tuba', ['A1']), ('tbn', ['A2', 'E3']), ('bsn', ['A2']), ('horn', ['A3', 'E4']), ('harm', ['A3', 'C4', 'E4', 'A4']), ('tptO', ['A5']), ('clar', ['E5']), ('asax', ['C5']),
              ('banjo', ['A3', 'C4', 'E4']), ('grand', ['A1', 'A2', 'E3', 'A3', 'C4', 'E4']), ('timp', ['A2'])]:
    for p in ps: note(i, 18.5, 0.5 if i in ('tptO', 'banjo', 'clar', 'asax') else 1.4, p, 104 if i != 'harm' else 70)
dr(18.5, CRASH, 100, 1.5); dr(18.5, KICK, 118)
hold('harm', 19.0, 3.0, ['A2', 'E3', 'A3', 'C4'], 44); note('tuba', 20.0, 2.0, 'A1', 46)
line('clar', T(10), TA[0], 60, leg=0.95)

# ================================================================ var. I — the glass booth (22–60)
line('clar', T(11), bars(TB, 0, 4), 68, leg=0.97)                # Arendt
for i, ch in enumerate(HB[:8]):
    t0 = T(11, 2 * i); hold('harm', t0, 2 * SPB * 0.98, VO[ch][1], 36); note('abass', t0, SPB * 0.9, N(VO[ch][0]) + 12, 50)
    for k, p in enumerate(VO[ch][1] + [P(VO[ch][1][1]) + 12]): note('harp', t0 + k * SPB * 0.5, 1.0, P(p) + 12, 34)
line('bsn', T(15), bars(TA, 0, 4), 66, leg=0.6)                   # the clerk's tune, dry, on the bassoon
for i, ch in enumerate(HA[:8]):
    t0 = T(15, 2 * i); note('abass', t0, SPB * 0.8, N(VO[ch][0]) + 12, 50); hold('harm', t0, 2 * SPB * 0.95, [P(VO[ch][1][0]) - 12, VO[ch][1][1]], 30)
    for k in range(2): dr(t0 + k * SPB * 2 * 0.5 * 2 / 2, WBL, 20)
# the timetable: a train ostinato, the tune on muted trumpet, the stamps
for k in range(int((40.0 - 35.0) / (SPB / 2))):
    t0 = 35.0 + k * SPB / 2; dr(t0, SNARE, 26 + (10 if k % 2 == 0 else 0), 0.06)
    note('tuba', t0, SPB * 0.4, 'A1' if (k // 4) % 2 == 0 else 'E2', 46 + (8 if k % 4 == 0 else 0))
line('tpt', T(18), bars(TA, 4, 6), 78, leg=0.85)
for t0 in (36.0, 37.0, 38.0, 38.5): dr(t0, KICK, 96); dr(t0, WBH, 60); note('grand', t0, 0.2, 'A1', 70)
for k in range(8): hold('banjo', 36.0 + k * 0.5 + 0.25, 0.12, VO[HA[8 + k // 4]][1], 40)
# the monster: everything low, a tritone, and the same tune — enormous
roll('timp', 39.4, 40.0, 'A1', 40, 100, 0.05)
for i, ps in [('tuba', ['A1']), ('tbn', ['A2', 'D#3']), ('bsn', ['A#2']), ('horn', ['A3', 'D#4']), ('harm', ['A2', 'A#2', 'D#3', 'A3']), ('grand', ['A0', 'A1', 'D#2'])]:
    for p in ps: note(i, 40.0, 2.9, p, 96 if i != 'harm' else 74)
roll('timp', 40.1, 42.9, 'A1', 60, 84, 0.07); dr(40.0, CRASH, 90, 2.0)
for i, o in [('tuba', -2), ('tbn', -1), ('bsn', -1)]: line(i, 41.0, [('E4', .5), ('E4', .5), ('E4', .5), ('F4', .5)], 100, octv=o, leg=0.8)
for t0 in (41.0, 41.5, 42.0, 42.5): dr(t0, KICK, 100)
# … and it deflates: wah, wah, wah, waaah
for k, p in enumerate(['A#4', 'A4', 'G#4']): note('tpt', 43.0 + k * 0.24, 0.22, p, 80)
note('tpt', 43.72, 0.9, 'G4', 82); bendline('tpt', 43.8, 44.5, 0, -1.0); bend('tpt', 44.7, 8192)
for k in range(10): cc('tpt', 43.8 + k * 0.07, 11, 100 - (k % 2) * 30 - k * 4)
cc('tpt', 44.8, 11, 104)
line('cel', T(22), TA[0], 54, octv=1, leg=0.7)                    # the little man
for h in range(2): note('abass', T(22, 2 * h), 0.4, 'A2' if h == 0 else 'E2', 46)
# officialese
line('bsn', T(23), bars(TA, 0, 2), 64, leg=0.55)
for b in (23, 24): band(b, HA[2 * (b - 23): 2 * (b - 23) + 2], vel=44, comp=('harm',), drums=0.6)
for i in range(12): note('xylo', 47.6 + i * 0.28, 0.12, random.choice(['A5', 'C6', 'D6', 'E6', 'G6']), 46)
line('bsn', T(25), bars(TA, 2, 3), 62, leg=0.55); band(25, ['E7', 'E7'], vel=44, comp=('harm',), drums=0.6)
# the puppet march
for b in (26, 27):
    band(b, HA[8 + 2 * (b - 26): 8 + 2 * (b - 26) + 2], vel=60, comp=('banjo', 'piano'), drums=1.1)
    for k in range(8): dr(T(b, k * 0.5), SNARE, 30 + (14 if k % 2 == 0 else 0), 0.06)
line('tpt', T(26), bars(TA, 4, 6), 80, leg=0.7); line('asax', T(26), bars(TA, 4, 6), 60, octv=-1, leg=0.7)
note('asax', 55.0, 1.0, 'E4', 50); note('tpt', 55.0, 0.6, 'E5', 56)
# Arendt at the typewriter: the cadence
line('grand', T(28), bars(TB, 6, 8), 62, leg=0.95)
for i, ch in enumerate(HB[12:16]):
    t0 = T(28, 2 * i); hold('harm', t0, 2 * SPB * 0.98, VO[ch][1], 34); note('abass', t0, SPB * 0.9, N(VO[ch][0]) + 12, 46)
for k, p in enumerate(['A3', 'C4', 'E4', 'A4', 'C5', 'E5']): note('harp', 58.0 + k * 0.07, 2.0, p, 40)
note('cel', 59.4, 1.2, 'A6', 40)

# ================================================================ var. II — sliced thin (60–104)
for b in (30, 31): band(b, HA[2 * (b - 30): 2 * (b - 30) + 2], vel=52, drums=0.9)
line('asax', T(30), bars(TA, 0, 2), 72, leg=0.85)
# one voice, no inner voice: the tune in bare unison
for i, o in [('tpt', 0), ('asax', -1), ('bsn', -1), ('tbn', -1)]: line(i, T(32), bars(TA, 2, 5), 70 if i == 'tpt' else 60, octv=o, leg=0.85)
for i, ch in enumerate(HA[4:10]): note('tuba', T(32, 2 * i), SPB * 0.8, N(VO[ch][0]), 54)
for k, p in enumerate(['A4', 'C5', 'E5', 'A5', 'C6']): note('clar', 66.4 + k * 0.26, 0.24, p, 50 + k * 4)
note('tpt', 67.8, 0.35, 'E4', 76); note('tpt', 67.8, 0.35, 'F4', 76)   # cut off
# the laboratory
for k in range(int((81.4 - 69.0) / SPB)): dr(69.0 + k * SPB, WBL, 30, 0.08)
for k in range(int((77.8 - 69.2) / (SPB / 2))): note('cel', 69.2 + k * SPB / 2, 0.2, 'A5' if k % 2 == 0 else 'E5', 30)
hold('harm', 69.2, 4.3, ['A2', 'E3', 'A3'], 34)
SW_T = [70.6 + i * 0.28 for i in range(10)] + [77.8 + i * 0.18 for i in range(20)]
for i, t0 in enumerate(SW_T): note('xylo', t0, 0.12, N('A4') + i, 50 + i); note('grand', t0, 0.1, N('A2') + (i // 3), 34 + i)
for t0 in (74.0, 76.0):                                           # "please continue": always the same formula
    line('tpt', t0, [('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5), ('E5', 1)], 76, leg=0.85)
hold('harm', 73.5, 4.3, ['A2', 'A#2'], 40); note('tuba', 73.5, 4.2, 'A1', 44)
for k, t0 in enumerate([78.0, 79.0, 80.0, 81.0]):                 # the sequence climbs a semitone every second
    line('asax', t0, tp([('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5)], k), 66 + k * 6, leg=0.8)
    note('tuba', t0, 0.9, N('A1') + k, 60 + k * 6); hold('horn', t0, 0.9, [N('A3') + k, N('E4') + k], 40 + k * 8)
roll('kit', 79.0, 81.4, SNARE, 24, 80, 0.06)
# 65 %: one cold chord, and the red heads appear
hold('harm', 82.0, 3.6, ['A2', 'E3', 'G#3', 'C4'], 46); hold('horn', 82.0, 3.6, ['A2', 'E3'], 38); note('tuba', 82.0, 3.6, 'A1', 40)
for k in range(26): note('grand', 82.1 + k * 0.065, 0.12, random.choice(['A2', 'C3', 'E3', 'G#3']), 44 + random.randint(0, 14))
# the division of labour: a hocket — the tune cut into single notes, no one plays it whole
HOCK = ['tpt', 'clar', 'asax', 'bsn', 'xylo', 'banjo']; OCTS = {'bsn': -1, 'xylo': 1, 'banjo': -1}
hocket(T(43), bars(TA, 0, 2), HOCK, 72, OCTS)
for b in (43, 44): oom(b, HA[2 * (b - 43): 2 * (b - 43) + 2], 50); dr(T(b), KICK, 44); dr(T(b, 2), KICK, 40)
for k in range(8): dr(T(43, k), HAT, 24, 0.08)
hocket(T(45), bars(TA, 2, 4), HOCK, 78, OCTS, dbl=['bsn', 'tsax', 'tbn', 'tuba', 'grand', 'asax'])
for b in (45, 46): band(b, HA[4 + 2 * (b - 45): 4 + 2 * (b - 45) + 2], vel=54, comp=('piano',), drums=0.9)
for k in range(37): dr(90.3 + k * 0.065, SIDE, 30 + random.randint(0, 16), 0.05)
# slicing
for j in range(7):
    t0 = 94.5 + j * 0.25; hold('banjo', t0, 0.12, VO['Am'][1], 74); hold('piano', t0, 0.12, ['A2', 'E3', 'A3'], 70); dr(t0, KICK, 70); note('tbn', t0, 0.12, 'A2', 70)
for k in range(22): note('harp', 96.3 + k * 0.055, 0.8, N('A6') - [0, 3, 5, 7, 8, 12, 15, 17, 19, 20, 24, 27, 29, 31, 32, 36, 39, 41, 43, 44, 48, 51][k], 46)
line('xylo', 97.0, [('E6', .25), ('E6', .25), ('E6', .25), ('F6', .25), ('E6', .5)], 40, leg=0.6)
# the assembly line: the tune handed from desk to desk, two beats each
for b in (49, 50, 51): band(b, ['Am', 'E7'] if b != 51 else ['Am', 'Am'], vel=52, drums=0.9, comp=('banjo',))
line('clar', 98.5, [('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5)], 72)
line('tpt', 99.5, [('E5', 1), ('C5', 1)], 78); dr(99.5, KICK, 96); dr(99.5, WBH, 70)
line('asax', 100.5, [('D5', .5), ('D5', .5), ('D5', .5), ('E5', .5)], 70)
line('tuba', 101.5, [('D2', 1), ('A1', 1)], 76)
for k, p in enumerate(['A#3', 'A3', 'G#3']): note('tbn', 102.3 + k * 0.22, 0.2, p, 70)
note('tbn', 102.96, 0.8, 'G3', 72); bendline('tbn', 103.0, 103.7, 0, -1); bend('tbn', 103.9, 8192)
for t0 in (103.0, 103.3): hold('tptO', t0, 0.18, ['C5', 'E5'], 62)

# ================================================================ var. III — rule by Nobody (104–144)
line('piano', T(52), bars(TA, 0, 2), 70, leg=0.85); line('piano', T(52), bars(TA, 0, 2), 52, octv=-1, leg=0.85)
for b in (52, 53): oom(b, HA[2 * (b - 52): 2 * (b - 52) + 2], 50, 'abass'); [dr(T(b, k), SNARE if k % 2 else KICK, 34, 0.1) for k in range(4)]; [dr(T(b, k * 0.5), HAT, 18, 0.08) for k in range(8)]
for m in range(9): note('glock', 104.4 + m * 0.22, 0.5, ['A5', 'C6', 'E6', 'G6', 'A6', 'E6', 'C6', 'A5', 'E6'][m], 34)
line('asax', T(54), bars(TA, 2, 4), 70, leg=0.85)
for b in (54, 55): band(b, HA[4 + 2 * (b - 54): 4 + 2 * (b - 54) + 2], vel=48, comp=('piano',), drums=0.7, bass='abass')
for t0, p in zip([109.0, 109.5, 110.0, 110.5], ['E6', 'G6', 'A6', 'C7']): note('glock', t0, 0.4, p, 50)
for k in range(26): note('xylo', 110.6 + k * 0.08, 0.1, random.choice(['E6', 'F6', 'A6', 'C7', 'D6']), 40 + k)
hold('grand', 112.2, 1.0, ['A1', 'A#1', 'E2'], 70)
# the meeting: everyone nods on every beat
note('tpt', 113.0, 0.3, 'A5', 72)
line('tbn', 113.0, bars(TA, 0, 2), 66, leg=0.55, stac=0.3); below(bars(TA, 0, 2), 113.0, ['Am', 'Am', 'Dm', 'Dm'], 'bsn', 60, octv=-1)
for k in range(8): dr(113.0 + k * 0.5, KICK, 64); note('tuba', 113.0 + k * 0.5, 0.3, 'A1' if k < 4 else 'D2', 52)
# the window: "the system is designed this way"
line('bsn', 117.0, bars(TA, 2, 4), 62, leg=0.6)
hold('tpt', 117.6, 0.4, ['E4', 'F4'], 74)
for k in range(int((120.6 - 118.0) / 0.0625)): note('clar', 118.0 + k * 0.0625, 0.06, 'E5' if k % 2 == 0 else 'F5', 34)
for i, ch in enumerate(['E7', 'E7', 'Am', 'E7']): note('abass', 117.0 + i, 0.5, N(VO[ch][0]) + 12, 46)
# the climb: the motif handed upward … and at the top nobody answers
for t0, i, o in [(121.6, 'tuba', -2), (122.6, 'bsn', -1), (123.6, 'tsax', -1), (124.6, 'clar', 0)]:
    line(i, t0, [('E5', .3), ('E5', .3), ('E5', .3), ('F5', .3), ('E5', .6)], 76, octv=o, leg=0.8)
for k in range(9): note('abass', 121.4 + k * 0.5, 0.45, N('A2') + k, 50 + k * 2)
roll('kit', 121.4, 125.6, SNARE, 14, 52, 0.07)
note('harm', 126.0, 3.6, 'E6', 22)
for t0 in (126.0, 127.0, 128.0, 129.0): dr(t0, WBH, 40, 0.08)
# the tango of Nobody
for b, ch in [(65, 'Am'), (66, 'Dm'), (67, 'Am'), (68, 'E7')]: tango(b, ch, 54)
for t0 in [129.9 + i * 0.12 for i in range(6)] + [130.6 + i * 0.18 for i in range(6)]: hold('band', t0, 0.1, ['A4', 'C5', 'E5'], 44)
line('tbn', T(65, 2), bars(TA, 0, 2), 64, octv=-1, leg=0.8); line('bsn', T(65, 2), bars(TA, 0, 2), 54, octv=-1, leg=0.8)
for k, p in enumerate(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G#5', 'A5', 'B5', 'C6']): note('clar', 134.6 + k * 0.24, 0.26, p, 50 + k * 3)
for k, p in enumerate(['B5', 'G#5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4']): note('clar', 137.2 + k * 0.17, 0.18, p, 76 - k * 6)
# the machine runs down: a music box
mb = bars(TA, 0, 2); t = 138.7
for k, (p, l) in enumerate(mb):
    if t > 142.0: break
    slow = 1.0 + max(0.0, t - 141.0) * 1.2
    if p: note('mbox', t, 0.5, P(p) + 12, 56); note('cel', t, 0.3, P(p), 30)
    t += l * SPB * slow
for k in range(int((141.4 - 138.7) / 0.25)): dr(138.7 + k * 0.25, WBH if k % 2 else WBL, 26, 0.05)
note('harp', 142.8, 1.0, 'E7', 60); note('harp', 142.82, 1.0, 'A6', 40)
note('clar', 143.0, 1.6, 'A4', 44); ramp('clar', 143.0, 143.8, 60, 104, steps=8)

# ================================================================ var. IV — two of me (144–168)
line('clar', T(72), bars(TB, 0, 2), 64, leg=0.97); cc('clar', T(72), 11, 104)
for i, ch in enumerate(HB[:4]): hold('harm', T(72, 2 * i), 0.98, VO[ch][1], 28)
for k, p in enumerate(['C4', 'E4', 'G4', 'C5', 'E5']): note('harp', 145.0 + k * 0.08, 2.0, p, 38)
line('clar', T(74), TB[2], 66); note('bsn', T(74), 1.0 * 2, 'A2', 48); note('bsn', T(74, 2), 1.0, 'F2', 48)
line('bsn', T(75), tp(TB[2], -24), 64); note('clar', T(75), 2.0 * 0.98, 'A4', 50)
line('clar', T(76), TB[3], 66); below(TB[3], T(76), ['E7', 'E7'], 'bsn', 56, octv=-1)
for b, chs in [(76, ['E7', 'E7']), (77, ['F', 'F']), (78, ['Dm', 'E7'])]:
    for h, ch in enumerate(chs):
        for k, p in enumerate(VO[ch][1] * 2): note('harp', T(b, 2 * h) + k * SPB / 3, 0.9, P(p) + (12 if k >= 3 else 0) + 12, 40)
line('clar', T(77), bars(TB, 4, 6), 64); below(bars(TB, 4, 6), T(77), ['F', 'F', 'Dm', 'Dm'], 'bsn', 54, octv=-1)
bend('harp', 154.4, 8192 - 1100); bend('harp', 155.6, 8192)
hold('harm', 155.8, 2.0, ['A3', 'D4', 'F4'], 30)
# the march tries to start again — and loses its players one by one
line('tpt', 158.0, TA[0][:5], 74, leg=0.8)                       # stops mid-phrase (159.4)
for k in range(6):
    t0 = 158.0 + k * 0.5
    if t0 < 160.8: note('tuba', t0, 0.35, 'A1' if k % 2 == 0 else 'E2', 54)
    if t0 < 158.6: hold('banjo', t0 + 0.25, 0.12, VO['Am'][1], 44)
    if t0 < 160.0: dr(t0, KICK, 46); dr(t0 + 0.25, SNARE, 30)
note('clar', 158.0, 2.0, 'A4', 50); note('clar', 160.0, 2.0, 'C#5', 56); note('bsn', 158.0, 2.0, 'E3', 48); note('bsn', 160.0, 2.0, 'A2', 52)
hold('harm', 161.0, 1.0, ['A3', 'C#4', 'E4'], 34)
# ten per cent: B in A major
line('clar', T(81), to_amaj(bars(TB, 0, 2)), 66); below(to_amaj(bars(TB, 0, 2)), T(81), ['A', 'A', 'E7', 'E7'], 'bsn', 52, octv=-1)
for i, ch in enumerate(['A', 'A', 'E7', 'E7']): hold('harm', T(81, 2 * i), 0.98, VO[ch][1], 30); note('abass', T(81, 2 * i), 0.4, N(VO[ch][0]) + 12, 42)
for k in range(4): note('abass', 162.1 + k * 0.065, 0.2, 'A1', 46)
# the refusal spreads: gold
for k, p in enumerate(['A3', 'B3', 'C#4', 'D4', 'E4', 'F#4', 'G#4', 'A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'G#5', 'A5', 'C#6', 'E6']): note('harp', 166.0 + k * 0.06, 1.2, p, 44)
for k in range(8): note('cel', 166.2 + k * 0.18, 0.5, random.choice(['A6', 'C#7', 'E6', 'E7']), 34)
hold('horn', 166.0, 2.0, ['A3', 'C#4', 'E4'], 46); note('clar', 166.0, 2.0, 'E5', 52)

# ================================================================ coda (168–191)
for b in (84, 85): band(b, HA[2 * (b - 84): 2 * (b - 84) + 2], vel=54)
line('tpt', T(84), bars(TA, 0, 2), 82, leg=0.9)
note('tpt', 172.0, 0.24, 'B4', 80); note('tpt', 172.25, 0.24, 'C5', 80)    # … and it stops, mid-phrase
note('tuba', 172.0, 0.4, 'E2', 58); hold('banjo', 172.25, 0.12, VO['E7'][1], 48); dr(172.0, KICK, 52)
line('clar', 173.5, [('E5', 1), ('E5', 1), ('E5', 1), ('F5', 3)], 56, leg=0.95)   # "… wait."
line('bsn', 175.0, [('D3', 1), ('C3', 1)], 50, leg=0.95)
for b in range(88, 92): band(b, HA[2 * (b - 88): 2 * (b - 88) + 2], vel=44, drums=0.7)
for k in range(8): dr(176.0 + k, KICK, 60, 0.15)
line('tpt', T(88), bars(TA, 0, 4), 62, leg=0.88)
voicelead('clar', T(88), HA[:8], 54, start='C5')
# some stop: the machine thins out
band(92, ['Am', 'E7'], vel=42, drums=0.5); line('tpt', T(92), TA[4][:4], 56)
oom(93, ['Am', 'Am'], 38)
for t0, p in zip([184.8, 185.3, 185.8, 186.3, 186.8], ['A4', 'C#5', 'E5', 'A5', 'C#6']): note('harp', t0, 2.2, p, 46); note('cel', t0, 0.8, P(p) + 12, 28)
line('clar', 186.0, to_amaj(TB[0]), 60, leg=0.97)
hold('harm', 186.0, 2.0, ['A3', 'C#4', 'E4'], 32)
# an open fifth: neither major nor minor
hold('bsn', 188.0, 3.0, ['A2', 'E3'], 50); note('clar', 188.0, 3.0, 'A4', 50); hold('harm', 188.0, 3.0, ['A3', 'E4'], 30)
note('harp', 188.0, 3.0, 'E5', 40); note('harp', 188.05, 3.0, 'A5', 36); note('abass', 188.0, 2.5, 'A1', 44)
for i in ('bsn', 'clar', 'harm', 'harp', 'abass'): ramp(i, 188.6, 190.9, 104, 0, steps=20)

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
            else: m = mido.Message('pitchwheel', channel=ch, pitch=max(-8192, min(8191, data[0] - 8192)), time=0); o = 0
            evs.append((max(0.0, tt), o, m))
        evs.sort(key=lambda e: (e[0], e[1])); last = 0
        for tt, _, m in evs:
            tick = int(round(tt * TPS)); m.time = tick - last; last = tick; tr.append(m)
        mid.tracks.append(tr)
    p = os.path.join(OUT, f'{stem}.mid'); mid.save(p); return p
STEMS = ['lead', 'keys', 'bass', 'color', 'brass', 'perc']
for s in STEMS: write_stem(s)
json.dump({'acts': {1: ACT[1]}, 'tail_start': TAIL_START, 'end': END, 'bar': BPB * SPB, 'stems': STEMS}, open(os.path.join(OUT, 'grid.json'), 'w'))
print('end', END, 'notes', sum(len(v) for v in EV.values()) // 2)
