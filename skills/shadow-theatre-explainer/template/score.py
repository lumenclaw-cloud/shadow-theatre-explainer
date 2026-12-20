"""template score — 120 BPM 4/4 (bar = 2 s), A minor, a cabaret band. Mirrors film.js cue by cue."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'music'))
from music_lib import *
S = Score(bpm=120, beats_per_bar=4, end=24.0, inst=CABARET, seed=3)
# Theme A: one rhythmic cell (four quavers + two crotchets) repeated — regular, singable, ordinary on purpose
TA = [[('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5), ('E5', 1), ('C5', 1)], [('D5', .5), ('D5', .5), ('D5', .5), ('E5', .5), ('D5', 1), ('A4', 1)],
      [('B4', .5), ('C5', .5), ('D5', .5), ('E5', .5), ('F5', 1.5), ('E5', .5)], [('E5', 2), (None, 1), ('G#4', .5), ('A4', .5)]]
HA = ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'E7']
# Theme B: long and lyrical — the thinker's voice (clarinet)
TB = [[('G5', 1.5), ('E5', .5), ('C5', 1), ('E5', 1)], [('D5', 1.5), ('B4', .5), ('G4', 1), ('B4', 1)], [('C5', .5), ('D5', .5), ('E5', .5), ('F5', .5), ('G5', 1), ('A5', 1)]]
S.oompah(0, ['Am', 'Am'], vel=46, drums=0.8)                                  # a one-bar vamp
S.line('tpt', S.T(1), bars(TA, 0, 3), 82, leg=0.9)                            # the hook: theme A on muted trumpet
for b in range(1, 4): S.oompah(b, HA[2 * (b - 1): 2 * b], vel=54)
for t0 in (2.5, 6.5): S.drum(t0, KICK, 100); S.drum(t0, WBH, 60); S.note('grand', t0, 0.2, 'A1', 70)    # the stamps
for k in range(12): S.note('clar', 7.85 + k * 0.05, 0.06, N('E4') + k, 50 + k * 3)                     # the stamp comes down…
for i, ps in [('tuba', ['A1']), ('tbn', ['A2', 'E3']), ('horn', ['A3', 'E4']), ('harm', ['A3', 'C4', 'E4']), ('tptO', ['A5']), ('grand', ['A1', 'A2', 'E3', 'A3'])]:
    S.hold(i, 8.5, 1.2 if i not in ('tptO',) else 0.5, ps, 100)                                          # … and lands on the beat
S.drum(8.5, CRASH, 100, 1.5); S.drum(8.5, KICK, 118)
S.hold('harm', 9.0, 3.0, ['A2', 'E3', 'A3', 'C4'], 40); S.line('clar', S.T(5), TA[0], 58)
S.line('clar', S.T(6), bars(TB, 0, 3), 66, leg=0.97)                         # the thinker: theme B
for i, ch in enumerate(['C', 'C', 'G7', 'G7', 'Am', 'F']):
    S.hold('harm', S.T(6, 2 * i), 0.98, CH[ch][1], 32); S.harp_arp(S.T(6, 2 * i), ch, beats=2, vel=32)
S.hold('harm', 18.4, 3.6, ['A2', 'E3', 'G#3', 'C4'], 44); S.note('tuba', 18.4, 3.6, 'A1', 40)        # a cold chord for the statistic
import random as _r
for k in range(26): S.note('grand', 18.5 + k * 0.065, 0.12, _r.choice(['A2', 'C3', 'E3', 'G#3']), 44 + _r.randint(0, 14))
S.hold('bsn', 22.0, 2.0, ['A2', 'E3'], 46); S.note('clar', 22.0, 2.0, 'A4', 46)                       # an open fifth: unresolved
for i in ('bsn', 'clar', 'harm'): S.ramp(i, 22.4, 23.9, 104, 0, steps=12)
S.write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio'))
