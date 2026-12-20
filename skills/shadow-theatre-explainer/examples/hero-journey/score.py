"""《英雄之旅》 score — 120 BPM 4/4 (bar = 2 s), D minor → D major. A golden-age Hollywood studio orchestra (the world the
hero's journey ended up in): horn and trumpet for the hero, strings, harp, timpani; colour instruments for the myths and the formula.
Theme A 'the call' (horn, D minor, one cell: dotted crotchet + quaver + two crotchets | minim + two crotchets).
Theme B 'the mentor / the boon' (long notes, F major; in D major for the way home).  Mirrors film.js cue by cue."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'music'))
from music_lib import *
import random as R
HOLLY = {
    'horn': ('lead', 0, 60), 'tpt': ('lead', 1, 56), 'oboe': ('lead', 2, 68), 'flute': ('lead', 3, 73), 'clar': ('lead', 4, 71), 'violin': ('lead', 5, 40),
    'vln': ('strings', 0, 48), 'stac': ('strings', 1, 48), 'pad': ('strings', 2, 49), 'viola': ('strings', 3, 41), 'trem': ('strings', 4, 44),
    'cello': ('low', 0, 42), 'contra': ('low', 1, 43), 'bsn': ('low', 2, 70),
    'tbn': ('brass', 0, 57), 'tuba': ('brass', 1, 58), 'hornB': ('brass', 2, 60), 'tptB': ('brass', 3, 56), 'choir': ('brass', 4, 52),
    'harp': ('pluck', 0, 46), 'pizz': ('pluck', 1, 45), 'piano': ('pluck', 2, 0),
    'celesta': ('color', 0, 8), 'glock': ('color', 1, 9), 'sitar': ('color', 2, 104), 'panfl': ('color', 3, 75), 'square': ('color', 4, 80),
    'xylo': ('color', 5, 13), 'shaku': ('color', 6, 77), 'mbox': ('color', 7, 10),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, 48),
}
CH.update({'Em': ('E2', ['G3', 'B3', 'E4']), 'D/A': ('A1', ['F#3', 'A3', 'D4']), 'Dsus': ('D2', ['A3', 'D4', 'E4'])})
S = Score(bpm=120, beats_per_bar=4, end=214.0, inst=HOLLY, seed=7)
T = S.T
TA = [[('A4', 1.5), ('D5', .5), ('E5', 1), ('F5', 1)], [('G5', 2), ('F5', 1), ('E5', 1)],
      [('F5', 1.5), ('D5', .5), ('A4', 1), ('D5', 1)], [('E5', 2), ('C#5', 2)],
      [('A4', 1.5), ('D5', .5), ('E5', 1), ('F5', 1)], [('Bb5', 2), ('A5', 1), ('G5', 1)],
      [('F5', 1.5), ('E5', .5), ('D5', 1), ('C#5', 1)], [('D5', 4)]]
HA = ['Dm', 'Dm', 'Gm', 'C7', 'Dm', 'Dm', 'A', 'A', 'Dm', 'Dm', 'Bb', 'Gm', 'Dm/A', 'A7', 'Dm', 'Dm']
TAM = [mode_shift(b, D_MINOR_TO_MAJOR) for b in TA]                         # the same tune in D major: the way home
HAM = ['D', 'D', 'G', 'A7', 'D', 'D', 'A', 'A', 'D', 'D', 'G', 'Em', 'D/A', 'A7', 'D', 'D']
TB = [[('C5', 2), ('A4', 1), ('F5', 1)], [('E5', 2), ('D5', 2)], [('D5', 1.5), ('C5', .5), ('Bb4', 1), ('G4', 1)], [('A4', 2), ('C5', 2)],
      [('C5', 2), ('A4', 1), ('F5', 1)], [('G5', 2), ('A5', 2)], [('Bb5', 1.5), ('A5', .5), ('G5', 1), ('E5', 1)], [('F5', 4)]]
HB = ['F', 'F', 'C', 'G7', 'Bb', 'Gm', 'F', 'C7', 'F', 'F', 'C', 'F', 'Gm', 'C7', 'F', 'F']
TBD = [tp(b, -3) for b in TB]                                                # theme B in D major
HBD = ['D', 'D', 'A', 'E7', 'G', 'Em', 'D', 'A7', 'D', 'D', 'A', 'D', 'Em', 'A7', 'D', 'D']
DMIN = [2, 4, 5, 7, 9, 10, 1]
def pad(t0, d, ch, vel=38, inst='pad', octv=0):
    for p in CH[ch][1]: S.note(inst, t0, d, N(p) + 12 * octv, vel)
def root(t0, d, ch, vel=48, insts=('contra', 'cello')):
    r = N(CH[ch][0])
    for k, i in enumerate(insts): S.note(i, t0, d, r + 12 * k + 12, vel - 4 * k)
def bed(bar, harm, vel=36, per=2, inst='pad', bass=True, bvel=44):     # sustained chords, one per `per` beats
    for i, ch in enumerate(harm):
        t0 = T(bar, i * per); pad(t0, per * S.spb * 0.98, ch, vel, inst)
        if bass: root(t0, per * S.spb * 0.98, ch, bvel)
def arps(bar, harm, vel=32, per=2): [S.harp_arp(T(bar, i * per), ch, beats=per, vel=vel) for i, ch in enumerate(harm)]
def march(bar, harm, vel=48, drums=1.0, comp='stac'):
    for h, ch in enumerate(harm):
        t0 = T(bar, 2 * h); r = N(CH[ch][0]); same = h == 1 and harm[0] == harm[1]; bn = (r + 7 if r + 7 <= N('F2') else r - 5) if same else r
        S.note('contra', t0, S.spb * 0.8, bn + 12, vel + 4); S.note('cello', t0, S.spb * 0.8, bn + 12, vel)
        for o in (1, 1.5) if h == 1 else (1,):
            for p in CH[ch][1]: S.note(comp, t0 + o * S.spb, S.spb * 0.4, p, vel - 10)
        if drums: S.drum(t0, 35, 46 * drums); S.drum(t0 + S.spb, 38, 30 * drums, 0.1); S.drum(t0 + S.spb * 1.5, 38, 18 * drums, 0.1)
def run(inst, t0, t1, p0, p1, v0=50, v1=80, scale=DMIN):
    ps = [p for p in range(N(p0), N(p1) + 1) if p % 12 in scale] if N(p1) > N(p0) else [p for p in range(N(p0), N(p1) - 1, -1) if p % 12 in scale]
    n = len(ps)
    for k, p in enumerate(ps): S.note(inst, t0 + (t1 - t0) * k / n, (t1 - t0) / n * 1.1, p, v0 + (v1 - v0) * k / max(1, n - 1))
def hit(t, chord=('D2', 'A2', 'D3', 'F3', 'A3', 'D4'), vel=100, brass=True, cym=True):
    for p in chord[:3]: S.note('tuba' if brass else 'contra', t, 1.0, p, vel - 10)
    if brass:
        for p in chord[2:]: S.note('tbn', t, 0.9, p, vel - 6); S.note('hornB', t, 0.9, N(p) + 12, vel - 10)
    for p in chord[3:]: S.note('vln', t, 0.8, N(p) + 12, vel - 16)
    S.note('timp', t, 0.6, chord[0], vel); S.drum(t, 35, vel)
    if cym: S.drum(t, 49, vel - 20, 1.5)
def timproll(t0, t1, p='D2', v0=30, v1=96): S.roll('timp', t0, t1, p, v0, v1, 0.07)

# ================================================================== HOOK (bars 0–9): the film inside the cinema, heard from the seats
bed(0, ['Dm', 'Dm'], 30); arps(0, ['Dm', 'Dm'], 28)
S.line('flute', T(1), bars(TA, 0, 4), 66, expr=True)                     # theme A, small and far away (the movie's own tune)
bed(1, HA[0:8], 32); arps(1, HA[0:8], 30)
S.note('celesta', 7.5, 0.6, 'A5', 50); S.note('celesta', 7.75, 0.6, 'D6', 46); S.note('celesta', 8.0, 0.8, 'F6', 44)   # the gift glows
run('harp', 10.2, 10.6, 'D4', 'D6', 30, 60)                              # the cut: he is home
S.line('violin', T(5), bars(TB, 0, 3), 74, expr=True, cres=8)            # theme B swells as the hero returns …
S.line('horn', T(6, 1.0), [(None, 1)] + TB[1][1:] + TB[2], 52, expr=True)  # … the horn joins ('he still cried')
for i, ch in enumerate(HB[0:6]): pad(T(5, 2 * i), S.spb * 1.96, ch, 40 + i * 2, 'vln'); root(T(5, 2 * i), S.spb * 1.96, ch, 46)
arps(5, HB[0:6], 34)
S.ramp('vln', 14.0, 16.0, 104, 112)
pad(T(8), 4.0, 'Dsus', 34); root(T(8), 4.0, 'Dm', 40)                    # the question: suspended, unanswered
S.note('horn', 16.6, 3.0, 'A4', 44)
timproll(19.2, 22.0, 'D2', 20, 92); run('vln', 20.3, 21.95, 'D4', 'D6', 46, 92)   # the circle draws itself …
hit(22.0, vel=108)                                                       # … and closes on the beat: the title
S.line('horn', T(11), bars(TA, 0, 2), 92); S.line('tpt', T(11), bars(TA, 0, 2), 78)
march(11, HA[0:2], 58, 0.8); march(12, HA[2:4], 58, 0.8)
for i, ch in enumerate(HA[0:4]): pad(T(11, 2 * i), S.spb * 1.9, ch, 50, 'vln')

# ================================================================== PHENOMENA (bars 13–19): the formula everywhere
for b in range(13, 17):
    for h, ch in enumerate(HA[2 * (b - 13): 2 * (b - 13) + 2]):
        S.note('pizz', T(b, 2 * h), 0.3, N(CH[ch][0]) + 12, 54); S.note('pizz', T(b, 2 * h + 1), 0.3, N(CH[ch][1][1]), 44)
S.line('glock', T(13), bars(TA, 0, 4), 80, stac=0.3); S.line('xylo', T(13), bars(TA, 0, 4), 62, stac=0.2); S.line('stac', T(13), bars(TA, 0, 4), 36, stac=0.25)
S.drum(32.0, 49, 64, 1.2); run('harp', 31.5, 32.0, 'A4', 'A6', 30, 66); S.note('glock', 32.0, 1.0, 'E6', 74)   # the chair turns
for b in range(17, 20):                                                  # the game: chiptune
    for k in range(8): S.note('square', T(b, k * 0.5), 0.18, N(CH[HA[8 + 2 * (b - 17) + k // 4]][0]) + 24, 40)
S.line('square', T(17), bars(TA, 4, 7), 74, stac=0.32)
S.drum(37.0, 49, 70, 0.8); S.drum(37.0, 35, 90)
for k, p in enumerate(['D6', 'F6', 'A6', 'D7']): S.note('square', 39.0 + k * 0.08, 0.12, p, 46)   # 回城

# ================================================================== CHAPTER I (bars 20–41): Campbell's five years
S.line('clar', T(20), bars(TA, 0, 4), 62, expr=True)                     # 1929: the tune, slow and grey
bed(20, HA[0:8], 30); S.note('contra', T(20), 16.0, 'D2', 30)
for k in range(10): S.note('glock', 40.6 + k * 0.7 + R.random() * 0.2, 0.2, R.choice(['A6', 'D7', 'F6']), 22)
S.line('oboe', T(24), bars(TB, 0, 4), 64, expr=True)                     # the cabin: theme B, reading
arps(24, HB[0:8], 30); bed(24, HB[0:8], 26, bass=False)
for k in range(6): S.note('celesta', 52.8 + k * 0.6, 0.4, ['C6', 'D6', 'E6', 'F6', 'G6', 'A6'][k], 34)   # the years tick by
S.hold('pad', T(28), 12.0, ['D3', 'A3'], 30); S.note('contra', T(28), 12.0, 'D2', 30)   # a drone under the myths
S.line('sitar', T(28), TA[0] + [('D5', 4)], 66)                 # India: the prince leaves
S.line('panfl', T(29), TA[0], 62, expr=True)      # Greece: the sailor
S.line('bsn', T(30), [('A3', 1.5), ('Bb3', .5), ('C#4', 1), ('D4', 1), ('E4', 2), ('D4', 2)], 60)   # the whale (a Phrygian turn)
S.note('cello', 59.4, 2.6, 'D2', 52); S.note('contra', 59.4, 2.6, 'D2', 50)
S.hocket(T(32), bars(TA, 0, 2), ['sitar', 'panfl', 'oboe', 'glock', 'clar', 'xylo', 'flute', 'pizz', 'shaku'], 60, {'glock': 1, 'xylo': 1})   # a thousand voices
S.hocket(T(33), bars(TA, 2, 4), ['shaku', 'pizz', 'flute', 'xylo', 'clar', 'glock', 'oboe', 'panfl', 'sitar'], 62, {'glock': 1, 'xylo': 1})
bed(32, HA[4:8], 30)
for i in ('horn', 'violin', 'vln', 'cello'): S.line(i, T(34), TA[0] + [('D5', 2), ('D5', 2)], 82 if i == 'horn' else 66, octv=-1 if i == 'cello' else 0)   # … one story
hit(T(34), vel=80, cym=False); S.drum(T(35), 49, 60, 2.0)
S.line('horn', T(35), bars(TA, 0, 2), 74, expr=True); bed(35, HA[0:4], 34); arps(35, HA[0:4], 30)   # the book
S.line('horn', T(37), bars(TAM, 4, 8), 84, expr=True); S.line('violin', T(37), bars(TAM, 4, 8), 66, expr=True)   # … and comes back: D major
bed(37, HAM[8:16], 40); arps(37, HAM[8:16], 36); timproll(80.4, 82.0, 'A1', 30, 70)
S.hold('vln', T(41), 2.0, ['D4', 'F#4', 'A4', 'D5'], 52); S.line('tpt', T(41), [('A4', 1), ('D5', 1), ('F#5', 2)], 70); root(T(41), 2.0, 'D', 56)   # the name

# ================================================================== CHAPTER II (bars 42–55): departure
S.line('piano', T(42), bars(TA, 0, 3), 56, stac=0.22)                    # Lucas at the typewriter
for b in range(42, 45):
    for h, ch in enumerate(HA[2 * (b - 42): 2 * (b - 42) + 2]): S.note('pizz', T(b, 2 * h), 0.3, N(CH[ch][0]) + 12, 50); S.note('pizz', T(b, 2 * h + 1), 0.3, N(CH[ch][1][2]), 40)
run('harp', 86.4, 86.95, 'D4', 'D6', 30, 70); S.note('celesta', 87.0, 1.2, 'A6', 54); S.note('celesta', 87.0, 1.2, 'D6', 50); S.hold('pad', 87.0, 3.0, ['D4', 'F#4', 'A4'], 40)
bed(45, ['Dm', 'Dm', 'Bb', 'Bb'], 30)
for k in range(8): S.note('flute', 91.0 + k * 0.06, 0.07, 'A5' if k % 2 else 'Bb5', 50)       # the owl
for k, p in enumerate(['D5', 'A4', 'D5']): S.note('pizz', 92.0 + k * 0.25, 0.2, p, 60)          # the rabbit hops
for k, p in enumerate(['A6', 'E6', 'C#7', 'A6']): S.note('square', 93.0 + k * 0.12, 0.1, p, 40)  # the droid
S.note('celesta', 93.5, 1.2, 'E6', 40); S.note('celesta', 93.5, 1.2, 'A6', 36)
S.line('horn', T(47), [('A4', 1.5), ('D5', .5)], 80)                     # the call … cut off
S.line('bsn', T(47, 2.0), [('D4', 1), ('A3', 1)], 66)                    # 'I can't'
S.line('bsn', T(48), [('G3', 2), ('F3', 1), ('E3', 1)], 54); S.hold('pad', T(47, 2), 5.0, ['A3', 'C#4', 'E4'], 28); S.note('contra', T(47, 2), 5.0, 'A1', 34)
S.line('cello', T(49), bars(TB, 0, 4), 64, expr=True); S.line('bsn', T(49), bars(TB, 0, 4), 48, octv=-1)   # the mentors: theme B, low and wise
bed(49, HB[0:8], 30, bass=False); S.note('contra', T(49), 8.0, 'F1', 34)
for tt, ch in [(99.0, 'F'), (100.0, 'C'), (101.0, 'Bb')]: S.harp_arp(tt, ch, beats=1, vel=50, step=0.125)
S.note('bsn', 102.5, 0.25, 'F2', 72); S.drum(102.5, 76, 70); S.note('bsn', 102.85, 0.4, 'C2', 66); S.drum(102.85, 77, 60)   # … a tortoise
for k in range(int(6.0 / 0.07)): S.note('trem', 106.0 + k * 0.07, 0.07, ['D4', 'F4', 'A4'][k % 3], 30 + k * 0.4)   # two pills
S.note('contra', 106.0, 4.0, 'D2', 40); S.note('celesta', 107.6, 0.6, 'A6', 46); run('harp', 108.0, 108.5, 'A4', 'F6', 34, 70)
S.roll('kit', 108.8, 110.0, 38, 20, 80, 0.06); timproll(108.8, 110.0, 'A1', 30, 86)
hit(110.0, ('Bb1', 'F2', 'Bb2', 'D3', 'F3', 'Bb3'), 96); S.hold('pad', 110.0, 2.0, ['Bb3', 'D4', 'F4'], 50)   # through the wall: a new key

# ================================================================== CHAPTER III (bars 56–70): die once, come back
S.line('tuba', T(56), aug(TA[0], 2), 76, octv=-2); S.line('tbn', T(56), aug(TA[0], 2), 64, octv=-1)   # the abyss: theme A enormous in the low brass
for k in range(int(3.0 / 0.07)): S.note('trem', 112.0 + k * 0.07, 0.07, ['D3', 'Eb3', 'A3'][k % 3], 34 + k * 0.8)
timproll(112.0, 115.0, 'D2', 30, 80)
hit(115.0, ('D1', 'Ab1', 'D2', 'Ab2', 'D3', 'Ab3'), 110)                  # the bridge breaks
run('vln', 115.1, 116.2, 'D6', 'D4', 80, 40); S.note('contra', 115.1, 1.1, 'D1', 60)   # … the fall; then silence (116.3–118.0)
S.hold('choir', 118.0, 4.0, ['D4', 'F#4', 'A4'], 46); S.ramp('choir', 118.0, 121.0, 70, 110)   # he rises
S.line('violin', T(59), bars(TBD, 0, 2), 70, expr=True, cres=10); arps(59, HBD[0:4], 34); root(T(59), 8.0, 'D', 40)
S.line('celesta', T(61), bars(TBD, 0, 3), 54); S.line('flute', T(61), bars(TBD, 0, 3), 56, expr=True)   # the boon: the scroll is a mirror
arps(61, HBD[0:6], 30); bed(61, HBD[0:6], 26)
for k in range(8): S.note('glock', 125.0 + k * 0.09, 0.3, ['A6', 'D7', 'F#6', 'A6', 'E7', 'D7', 'A6', 'F#7'][k], 40)
timproll(128.0, 130.0, 'A1', 24, 84); S.hold('pad', 128.0, 2.0, ['A3', 'C#4', 'E4'], 40)
hit(130.0, ('D2', 'A2', 'D3', 'F#3', 'A3', 'D4'), 112)                   # the roar: the way home in D major
S.line('horn', T(65), bars(TAM, 0, 2), 96, expr=True); S.line('tpt', T(65), bars(TAM, 0, 2), 82); S.line('violin', T(65), bars(TAM, 0, 2), 76, octv=1)
march(65, HAM[0:2], 60); march(66, HAM[2:4], 60)
S.line('violin', T(67), TAM[2] + [], 66, expr=True); S.line('cello', T(67), TAM[2], 54, octv=-1); bed(67, HAM[4:6], 36); arps(67, HAM[4:6], 34)   # the Buddha teaches
S.line('horn', T(68), bars(TAM, 4, 7), 86, expr=True); S.line('violin', T(68), bars(TAM, 4, 7), 72, expr=True)
bed(68, HAM[8:14], 44); march(68, HAM[8:10], 50, 0.6); march(69, HAM[10:12], 50, 0.6); march(70, HAM[12:14], 50, 0.6)
S.drum(140.4, 49, 70, 1.2); S.note('celesta', 140.4, 1.0, 'D7', 50)

# ================================================================== CHAPTER IV (bars 71–84): other voices
hit(142.0, ('D2', 'A2', 'D3', 'F#3', 'A3', 'D4'), 74, cym=False)
for k in range(32): S.note('stac', 142.0 + k * 0.25, 0.12, 'D4' if k % 2 == 0 else 'A3', 40)   # the memo goes out: an ostinato
S.line('oboe', T(71), bars(TA, 0, 2), 58, stac=0.3)
for b in (73, 74):                                                       # the formula: the same bar, again and again
    S.line('xylo', T(b), TA[0], 60, stac=0.2); S.line('stac', T(b), TA[0], 46, stac=0.2)
    for k in range(4): S.drum(T(b, k), 76, 60); S.note('piano', T(b, k), 0.2, 'D2', 50)
S.drum(T(75), 76, 60); S.note('piano', T(75), 0.2, 'D2', 50)
S.line('oboe', T(75), TA[2][:3], 56); run('vln', 151.3, 151.95, 'A3', 'A5', 40, 80)
hit(152.0, ('D2', 'A2', 'D3', 'F3', 'A3', 'D4'), 90, brass=False, cym=False)   # the cutter comes down
run('harp', 152.5, 153.5, 'D4', 'D6', 30, 50)
for k, p in enumerate(['A4', 'G4', 'F4', 'E4', 'D4', 'C#4', 'A3']): S.note('pizz', 153.8 + k * 0.24, 0.2, p, 56 - k * 3)   # what fell off the table
S.line('bsn', T(77), TA[3], 48)
S.line('flute', T(78), bars(TB, 0, 4), 64, expr=True); arps(78, HB[0:8], 30); bed(78, HB[0:8], 26)   # the heroine: theme B, solo flute
S.line('flute', T(82), TB[4], 64, expr=True); arps(82, HB[8:10], 30); bed(82, HB[8:10], 26)
TBA = [tp(b, 4) for b in TB[5:8]]                                        # … she sets out: the tune rises into A major
S.line('violin', T(83), bars(TBA, 0, 2), 72, expr=True, cres=8); S.line('flute', T(83), bars(TBA, 0, 2), 60, expr=True, octv=1)
for i, ch in enumerate(['E', 'A', 'Bm', 'E']): pad(T(83, 2 * i), S.spb * 1.96, ch, 40); root(T(83, 2 * i), S.spb * 1.96, ch, 44); S.harp_arp(T(83, 2 * i), ch, beats=2, vel=36)

# ================================================================== CODA (bars 85–105): the same cinema, the street home
S.line('piano', T(85), [('A4', 1.5), ('D5', .5), ('E5', 1), ('F5', 1), ('G5', 2), ('F5', 1), ('E5', .5)], 52)   # credits … cut off mid-phrase
bed(85, ['Dm', 'Dm', 'Gm', 'C7'], 28)
for i in HOLLY:
    if i != 'kit': S.ramp(i, 173.4, 173.7, 104, 0, steps=4)
for i in HOLLY:
    if i != 'kit': S.cc(i, 175.8, 11, 104)
S.line('horn', T(88), [('A4', 1), ('D5', 1), ('E5', 2)], 50, expr=True)  # a solo horn asks the head again, slowly
S.hold('pad', T(88, 2), 3.0, ['A3', 'D4', 'E4'], 26)
S.line('violin', T(90), bars(TBD, 0, 4), 70, expr=True); arps(90, HBD[0:8], 32); bed(90, HBD[0:8], 34)   # the street: theme B in D major
S.line('horn', T(94), bars(TBD, 4, 7), 74, expr=True); S.line('violin', T(94), bars(TBD, 4, 7), 66, expr=True, octv=1)
bed(94, HBD[8:14], 40); arps(94, HBD[8:14], 34)
for k in range(12): S.note('celesta', 194.2 + k * 0.24, 0.2, ['D6', 'F#6', 'A6', 'E6'][k % 4], 34)   # he types
S.hold('pad', T(97), 2.0, ['D4', 'F#4', 'A4'], 38); root(T(97), 2.0, 'D', 40); S.note('celesta', 196.8, 1.2, 'D7', 48)   # 「回。」— the window brightens
S.line('horn', T(99), [('A4', 1.5), ('D5', .5), ('E5', 1), ('F#5', 1)], 62, expr=True)   # the question: the head, in major …
S.hold('pad', T(99), 4.0, ['A3', 'C#4', 'E4'], 32); S.note('contra', T(99), 4.0, 'A1', 34); S.note('horn', T(100), 2.0, 'E5', 52)   # … left on the dominant
S.hold('pad', T(101), 9.0, ['D3', 'A3', 'D4', 'A4'], 34); S.note('contra', T(101), 9.0, 'D2', 32)   # the end card: an open fifth
for k in range(8): S.note('harp', 202.0 + k * 1.0, 1.6, ['D4', 'A4', 'E5', 'A5', 'D5', 'A4', 'E5', 'D6'][k], 34 - k)
S.note('celesta', 205.0, 2.0, 'A6', 34); S.note('celesta', 207.0, 3.0, 'D7', 30)
for i in ('pad', 'contra', 'harp', 'celesta'): S.ramp(i, 207.5, 211.0, 104, 0, steps=12)
# the title holds one more bar: shift everything from 26 s by +2 s, then fill 26–28 with a held dominant
for k, evs in S.ev.items():
    starts = {}
    out = []
    for (t, kind, data) in sorted(evs, key=lambda e: e[0]):
        if kind == 'on': starts.setdefault(data[0], []).append(t)
        if kind == 'off' and starts.get(data[0]): t0 = starts[data[0]].pop(0); out.append((t + 2 if t0 >= 26.0 else t, kind, data)); continue
        out.append((t + 2 if t >= 26.0 else t, kind, data))
    S.ev[k] = out
S.hold('vln', 26.0, 1.95, ['A3', 'C#4', 'E4', 'G4'], 44); S.hold('pad', 26.0, 1.95, ['A3', 'E4'], 34); S.note('contra', 26.0, 1.95, 'A1', 46); S.note('cello', 26.0, 1.95, 'A2', 40)
S.note('horn', 26.0, 1.9, 'E5', 56); S.roll('timp', 26.0, 27.9, 'A1', 26, 48, 0.08); S.drum(26.0, 49, 40, 1.8)
S.write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio'))
