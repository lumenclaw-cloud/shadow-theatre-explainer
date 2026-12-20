"""《卢德主义》 score — one tune through three eras, on one bar grid (bar = 2.0 s).
Grid: 6/8 at 180 eighths/min (1 beat here = one eighth = 1/3 s, 6 per bar). The same 2-s bar carries 4/4 at 120 (a quarter = 1.5 eighths).
  1812 · an English folk band in 6/8: fiddle, tin whistle, accordion, hammered dulcimer, cello drone, frame drum (toms).
  The machine · the tune squeezed into straight 4/4: piano quavers, pizzicato, xylophone, staccato strings — the fiddle can't keep up.
  Now · electric piano, warm synth pad, synth bass, an 808 kit, a square-wave arpeggio.
  Coda · the 1812 fiddle over the modern pad: both eras at once. Theme A 'the croppers' song' (D dorian); theme B 'the craft' (F major)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'music'))
from music_lib import *
import random as R
INST = {
    'fiddle': ('lead', 0, 110), 'whistle': ('lead', 1, 78), 'fife': ('lead', 2, 72), 'oboe': ('lead', 3, 68), 'eplead': ('lead', 4, 4), 'sqlead': ('lead', 5, 80),
    'accord': ('keys', 0, 21), 'dulc': ('keys', 1, 15), 'piano': ('keys', 2, 0), 'ep': ('keys', 3, 4),
    'vln': ('strings', 0, 48), 'stac': ('strings', 1, 48), 'trem': ('strings', 2, 44),
    'cello': ('low', 0, 42), 'contra': ('low', 1, 43),
    'pizz': ('pluck', 0, 45),
    'glock': ('color', 0, 9), 'xylo': ('color', 1, 13), 'bells': ('color', 2, 14), 'wb': ('color', 3, 115),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, 48),
    'synpad': ('synth', 0, 89), 'arp': ('synth', 1, 80), 'sbass': ('synth', 2, 38),
    'ekit': ('beat', 9, 25),
}
CH.update({'Em': ('E2', ['G3', 'B3', 'E4']), 'Dsus': ('D2', ['A3', 'D4', 'E4'])})
S = Score(bpm=180, beats_per_bar=6, end=220.0, inst=INST, seed=12)
T = S.T; E = S.spb                                   # T(bar, eighth); E = one eighth in seconds
TA = [[('A4', 2), ('D5', 1), ('D5', 2), ('E5', 1)], [('F5', 3), ('E5', 2), ('D5', 1)], [('C5', 2), ('D5', 1), ('E5', 2), ('C5', 1)], [('A4', 3), ('G4', 2), ('A4', 1)],
      [('A4', 2), ('D5', 1), ('D5', 2), ('E5', 1)], [('F5', 3), ('G5', 2), ('A5', 1)], [('G5', 2), ('F5', 1), ('E5', 2), ('C5', 1)], [('D5', 6)]]
HA = ['Dm', 'Dm', 'Dm', 'C', 'C', 'C', 'Am', 'Am', 'Dm', 'Dm', 'F', 'G', 'C', 'C', 'Dm', 'Dm']
Q = 1.5                                              # a quarter note, in eighths
TAq = [[('A4', Q), ('D5', Q), ('D5', Q), ('E5', Q)], [('F5', 3), ('E5', Q), ('D5', Q)], [('C5', Q), ('D5', Q), ('E5', Q), ('C5', Q)], [('A4', 3), ('G4', Q), ('A4', Q)],
       [('A4', Q), ('D5', Q), ('D5', Q), ('E5', Q)], [('F5', 3), ('G5', Q), ('A5', Q)], [('G5', Q), ('F5', Q), ('E5', Q), ('C5', Q)], [('D5', 6)]]
TB = [[('C5', 3), ('A4', 3)], [('Bb4', 2), ('C5', 1), ('D5', 3)], [('C5', 3), ('F5', 3)], [('E5', 6)],
      [('D5', 3), ('Bb4', 3)], [('A4', 2), ('Bb4', 1), ('C5', 3)], [('G4', 2), ('A4', 1), ('Bb4', 2), ('G4', 1)], [('F4', 6)]]
HB = ['F', 'F', 'Bb', 'Bb', 'F', 'F', 'C', 'C', 'Bb', 'Gm', 'F', 'F', 'C', 'C7', 'F', 'F']
TBq = [[('C5', 3), ('A4', 3)], [('Bb4', Q), ('C5', Q), ('D5', 3)], [('C5', 3), ('F5', 3)], [('E5', 6)]]
def root(ch): return N(CH[ch][0])
def jig(b0, harm, vel=44, drum=1.0, acc='accord'):  # 6/8: bass on 1 and 4, chord on 3 and 6, frame drum on the dotted beats
    for i, ch in enumerate(harm):
        t0 = T(b0, 3 * i); r = root(ch)
        S.note('cello', t0, 1.6 * E, r + 12, vel + 2)
        for p in CH[ch][1]: S.note(acc, t0 + 2 * E, 0.8 * E, p, vel - 8)
        if drum: S.drum(t0, 45, 50 * drum, 0.12); S.drum(t0 + 2 * E, 41, 26 * drum, 0.1)
def march68(b0, harm, vel=50):
    for i, ch in enumerate(harm):
        t0 = T(b0, 3 * i); S.drum(t0, 35, vel + 10, 0.2); S.drum(t0 + E, 45, vel - 20, 0.1); S.drum(t0 + 2 * E, 41, vel - 14, 0.1)
        S.note('contra', t0, 2.9 * E, root(ch) + 12, vel - 6); S.note('cello', t0, 2.9 * E, root(ch) + 19 if ch != 'C' else root(ch) + 24, vel - 14)
def mech(b0, harm, vel=46, xylo=True):            # 4/4 machine: piano quavers root–fifth–octave–fifth, pizzicato quarters, xylophone ticks
    for i, ch in enumerate(harm):
        t0 = T(b0, 3 * i); r = root(ch) + 12
        for k, p in enumerate([r, r + 7, r + 12, r + 7]): S.note('piano', t0 + k * 0.75 * E, 0.6 * E, p, vel - (0 if k == 0 else 8))
        S.note('pizz', t0, 0.9 * E, r, vel); S.note('pizz', t0 + Q * E, 0.9 * E, r + 7, vel - 10)
        if xylo: S.note('xylo', t0 + 0.75 * E, 0.2, CH[ch][1][2], vel - 18); S.note('xylo', t0 + 2.25 * E, 0.2, CH[ch][1][1], vel - 22)
def modern(b0, harm, vel=44, drums=1.0, clap=False, pad=True):
    for i, ch in enumerate(harm):
        t0 = T(b0, 3 * i); r = root(ch)
        for o in (0, Q):
            for p in CH[ch][1]: S.note('ep', t0 + o * E, 1.3 * E, N(p) + 12, vel - 6 + (4 if o == 0 else 0))
        S.note('sbass', t0, 1.3 * E, r + 12, vel + 6); S.note('sbass', t0 + Q * E, 0.7 * E, r + 24, vel - 8)
        if pad: S.hold('synpad', t0, 3 * E * 0.98, [N(p) + 12 for p in CH[ch][1]], vel - 10)
        if drums:
            S.drum(t0, 36, 70 * drums, 0.2); S.drum(t0 + Q * E, 39 if clap else 38, (52 if clap else 40) * drums, 0.1)
            for k in range(4): S.drum(t0 + k * 0.75 * E, 42, (26 if k % 2 else 34) * drums, 0.05)
def hit(t, notes=('D2', 'A2', 'D3', 'F3', 'A3', 'D4'), vel=104, crash=True):
    for p in notes[:2]: S.note('contra', t, 1.2, p, vel - 10)
    for p in notes[2:4]: S.note('cello', t, 1.0, p, vel - 14)
    for p in notes[3:]: S.note('accord', t, 0.8, p, vel - 18)
    S.note('timp', t, 0.8, notes[0], vel); S.drum(t, 35, vel)
    if crash: S.drum(t, 49, vel - 24, 1.6)
def drone(t0, d, notes=('D2', 'A2'), vel=40): [S.note('cello' if k else 'contra', t0, d, p, vel - 4 * k) for k, p in enumerate(notes)]
def resetcc(t): [S.cc(i, t, 11, 104) for i in INST if INST[i][1] != 9]

# ================================================================== HOOK (bars 0–7): the office — then the shadow turns into 1812
modern(0, ['Dm', 'Dm'], 40, 0.5); modern(1, HA[0:8], 42, 0.8); modern(5, HA[8:10], 40, 0.6)
S.line('eplead', T(1), bars(TAq, 0, 4), 64); S.line('eplead', T(5), TAq[4], 58)
for i in ('ep', 'synpad', 'sbass', 'eplead'): S.ramp(i, 12.0, 14.2, 104, 0, steps=12)
drone(12.0, 4.0, ('D2', 'A2'), 44)
S.line('fiddle', T(6), bars(TA, 0, 2), 70, expr=True)                     # the past answers: the croppers' song on a solo fiddle, in 6/8
S.roll('kit', 14.6, 16.0, 45, 20, 90, 0.07)
resetcc(15.9)
hit(16.0, vel=110)                                                       # the hammer freezes overhead: the title
S.line('fiddle', T(8), bars(TA, 0, 4), 84, expr=True); S.line('whistle', T(8), bars(TA, 0, 4), 62, octv=1)
jig(8, HA[0:8], 52); S.note('contra', T(11), 4.0, 'A1', 44); S.hold('accord', T(11, 3), 1.0, ['A3', 'C4', 'E4'], 40)
# ================================================================== PHENOMENA (bars 12–15): the present, cool
modern(12, HA[8:16], 40, 0.8); S.line('eplead', T(12), bars(TAq, 4, 8), 60)
for tt in (25.0, 26.0, 27.0): S.note('sqlead', tt, 0.09, 'B6', 50)        # scanner beeps
for tt, p in ((29.0, 'A5'), (30.0, 'F5'), (31.0, 'D5')): S.note('arp', tt, 0.5, p, 46)   # the booth lights go out
# ================================================================== CHAPTER I (bars 16–32): the croppers
for i in ('ep', 'synpad', 'sbass'): S.ramp(i, 31.4, 32.0, 104, 0, steps=6)
resetcc(32.0); S.cc('ep', 32.0, 11, 104)
S.line('fiddle', T(16), bars(TB, 0, 8), 72, expr=True)                    # theme B: the craft
jig(16, HB[0:16], 40, 0.6, acc='accord')
for i, ch in enumerate(HB[0:16]): S.harp_arp(T(16, 3 * i), ch, beats=3, vel=30, step=1, inst='dulc', octv=1)
for tt in (34, 36, 38, 40, 42, 44, 46): S.drum(tt, 41, 74, 0.2); S.note('contra', tt, 0.3, 'D2', 48)   # each stroke of the shears
mech(24, HA[0:10], 46)                                                    # the machines: straight 4/4 quavers
S.line('stac', T(24), bars(TAq, 0, 4), 52, stac=0.22); S.line('oboe', T(24), bars(TAq, 0, 4), 54, stac=0.3)
for k in range(9): S.note('glock', 48.5 + k * 1.0, 0.4, 'A6' if k % 2 else 'D7', 52)   # the gold goes to the owner
S.line('fiddle', T(26), bars(TA, 0, 2), 50, expr=True); S.ramp('fiddle', 54.0, 56.0, 104, 30, steps=10)   # the hand's 6/8 can't keep up
resetcc(57.9)
S.line('cello', T(29), aug(TB[0] + TB[1], 1.0), 62, expr=True); S.hold('vln', T(29), 6.0, ['F3', 'A3', 'C4'], 34); S.note('contra', T(29), 6.0, 'F1', 36)
hit(64.0, ('D1', 'A1', 'D2', 'A2', 'D3', 'F3'), 100, crash=False)           # 1809: repealed
drone(64.6, 1.4, ('D2', 'A2'), 34)
# ================================================================== CHAPTER II (bars 33–52): General Ludd
S.line('whistle', T(33), bars(TA, 0, 4), 62, expr=True); drone(T(33), 10.0, ('D2', 'A2'), 38)   # the letter, at night
for b in range(33, 38): S.drum(T(b), 41, 40, 0.15); S.drum(T(b, 1), 41, 26, 0.1)
S.drum(74.0, 35, 70); S.note('bells', 74.0, 2.0, 'D4', 46)                 # the legend's hammer, far away
march68(38, ['Dm', 'Dm', 'Dm', 'C', 'Dm', 'Dm', 'Am', 'Am', 'Dm', 'Dm'], 54)   # the night raid
S.line('fiddle', T(38), bars(TA, 0, 4), 82, expr=True); S.line('whistle', T(38), bars(TA, 0, 4), 66, octv=1)
hit(84.0, vel=118); S.note('bells', 84.0, 2.4, 'D5', 70); S.note('bells', 84.0, 2.4, 'A4', 60)   # Enoch comes down
jig(43, HA[8:16] + ['Dm', 'Dm'], 50)
S.line('accord', T(43), bars(TA, 4, 8), 62); S.line('fiddle', T(43), bars(TA, 4, 8), 74, expr=True)
S.drum(90.0, 49, 70, 1.0); [S.note('glock', 90.0 + k * 0.04, 0.3, p, 50) for k, p in enumerate(['C7', 'F#6', 'B6', 'E7'])]   # one window
S.line('fiddle', T(48), bars(TB, 0, 4), 62, expr=True); jig(48, HB[0:8], 34, 0.3)
for i, ch in enumerate(HB[0:8]): S.harp_arp(T(48, 3 * i), ch, beats=3, vel=28, step=1, inst='dulc', octv=1)
for k in range(6): S.note('glock', 101.4 + k * 0.7, 0.4, 'A6', 46)
S.hold('accord', T(52), 2.0, ['A3', 'D4', 'F4'], 34); drone(T(52), 2.0, ('D2', 'A2'), 34)
# ================================================================== CHAPTER III (bars 53–69): the cost
for k in range(int(4.0 / 0.07)): S.note('trem', 106.0 + k * 0.07, 0.07, ['D3', 'F3', 'A3'][k % 3], 34 + k * 0.6)
drone(106.0, 8.0, ('D2', 'A2'), 40)
for tt in (108.0, 108.5, 109.0, 110.0): S.drum(tt, 38, 110, 0.1); S.note('timp', tt, 0.3, 'D2', 80)   # the mill fires back
S.line('cello', T(55), [('A3', 3), ('D4', 3), ('F4', 3), ('E4', 2), ('D4', 1)], 60, expr=True)
for b in range(57, 60):                                                   # hooves on the moor road, a cold walking bass
    for o in (0, 1, 3, 4): S.note('wb', T(b, o), 0.1, 'C5' if o in (0, 3) else 'G4', 40)
S.line('pizz', T(57), [('D3', 2), ('A3', 1), ('D3', 2), ('E3', 1), ('F3', 3), ('E3', 2), ('D3', 1), ('C3', 2), ('D3', 1), ('E3', 2), ('C3', 1)], 54)
S.note('contra', T(57), 6.0, 'D2', 36)
S.drum(120.0, 38, 124, 0.1); S.note('timp', 120.0, 0.5, 'A1', 100)        # the shot — then nothing (120.2–121.8)
S.note('cello', 121.8, 2.2, 'A2', 34)
for b in range(62, 65):                                                   # the troops: fife and drum, in 4/4
    for k in range(8): S.drum(T(b, k * 0.75), 38, 58 if k % 2 == 0 else 36, 0.08)
    S.drum(T(b), 35, 70); S.drum(T(b, 3), 35, 60)
S.line('fife', T(62), bars(TAq, 0, 3), 70)
S.note('bells', 130.0, 3.0, 'D4', 66); S.note('bells', 132.0, 3.0, 'D4', 58); S.hold('vln', 129.0, 5.0, ['D3', 'F3', 'A3'], 30); S.note('contra', 129.0, 5.0, 'D2', 30)   # York
S.line('fiddle', T(67), aug(TA[0] + TA[1], 1.5), 58, expr=True); drone(T(67), 6.0, ('D2', 'A2'), 32)   # a lament
# ================================================================== CHAPTER IV (bars 70–79): the long run, and the pause
mech(70, HA[0:14], 44)
S.line('stac', T(70), bars(TAq, 0, 4), 48, stac=0.22)
for k, p in enumerate(range(N('D5'), N('D7') + 1, 2)):
    if k < 14: S.note('glock', 140.6 + k * 0.27, 0.3, p, 40 + k)           # the gold line climbs
S.note('contra', 145.2, 5.4, 'D1', 44); S.note('fiddle', 146.2, 1.6, 'A4', 50)
S.line('fiddle', T(75), TA[0], 52, expr=True); S.ramp('fiddle', 151.0, 152.2, 104, 0, steps=8)   # the generation that didn't wait
mech(77, ['Dm', 'Dm'], 34, xylo=False)
resetcc(155.0); S.hold('synpad', 155.0, 5.0, ['D4', 'F4', 'A4'], 34); S.ramp('synpad', 155.0, 157.0, 30, 104, steps=8)
S.line('ep', T(78), TAq[0], 50)
for k in range(8): S.drum(158.0 + k * 0.25, 42, 24 + k * 2, 0.05)
# ================================================================== CHAPTER V (bars 80–96): Neo-Luddism and AI
modern(80, HA[0:8], 44); S.line('sqlead', T(80), bars(TAq, 0, 4), 52)
S.drum(164.0, 49, 100, 1.6); S.drum(164.0, 36, 124); S.note('sbass', 164.0, 1.0, 'D1', 100)   # the computer smashed on stage
modern(84, HA[8:16] + ['Dm', 'Dm'], 44, clap=True); S.line('eplead', T(84), bars(TAq, 4, 8), 64)
S.hold('synpad', 176.0, 2.0, ['D4', 'F#4', 'A4'], 44)                       # she takes the seat
for b in range(89, 91):                                                   # the optimist: theme B over an arpeggio
    for k in range(16): S.note('arp', T(b, k * 0.375), 0.11, CH[HB[2 * (b - 89) + k // 8]][1][k % 3], 30)
modern(89, HB[0:4], 38, 0.5); S.line('eplead', T(89), bars(TBq, 0, 2), 62)
modern(91, ['Dm', 'Dm', 'Bb', 'Bb'], 34, 0.3)                              # the worrier: minor, thinner
for b in (91, 92):
    for k in range(8): S.note('arp', T(b, k * 0.75), 0.15, CH['Dm'][1][k % 3], 28)
S.hold('synpad', T(93), 2.0, ['D4', 'F4', 'A4'], 30); S.note('sbass', T(93), 2.0, 'D2', 34)
modern(94, HA[8:12], 38, 0.4); S.line('ep', T(94), bars(TAq, 4, 6), 54)
S.hold('synpad', T(96), 2.0, ['A3', 'C#4', 'E4'], 34); S.note('sbass', T(96), 2.0, 'A2', 40)   # … left open on the dominant
# ================================================================== CODA (bars 97–105): the office; the fiddle sits down beside the synths
modern(97, HA[0:4], 36, 0.4); S.line('ep', T(97), bars(TAq, 0, 2), 52)
for i in ('ep', 'synpad', 'sbass', 'eplead'): S.ramp(i, 198.1, 198.35, 104, 0, steps=4)   # 「……那省下来的时间，归谁？」 — silence
resetcc(199.0); drone(199.0, 13.0, ('D2', 'A2'), 34)
S.line('fiddle', T(100), bars(TB, 0, 4), 68, expr=True)                     # 1812 and now, together
S.hold('synpad', T(100), 6.0, ['F3', 'A3', 'C4'], 30); S.hold('synpad', T(103), 2.0, ['G3', 'C4', 'E4'], 30)
for i, ch in enumerate(HB[0:8]): S.harp_arp(T(100, 3 * i), ch, beats=3, vel=24, step=1, inst='dulc', octv=1)
S.hold('synpad', T(104), 4.0, ['A3', 'D4', 'E4'], 30)                       # the question: suspended
S.line('fiddle', T(106), bars(TA, 6, 8), 60, expr=True)                     # end card: the song's last phrase, home at last
S.hold('synpad', T(106), 8.0, ['D3', 'A3', 'D4'], 30); drone(T(106), 8.0, ('D2', 'A2'), 32); S.note('ep', T(107), 4.0, 'A5', 30)
for i in ('fiddle', 'synpad', 'contra', 'cello', 'ep'): S.ramp(i, 216.5, 219.6, 104, 0, steps=12)
S.write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio'))
