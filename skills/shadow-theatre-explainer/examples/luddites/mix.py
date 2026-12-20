import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, 'music'))
from mix_lib import Mix, hall, SR
from pedalboard import Pedalboard, HighpassFilter, LowpassFilter, Reverb, Compressor
import numpy as np
M = Mix(os.path.join(HERE, 'audio'), end=220.0)
M.stems({'lead': (1.0, M.chain('solo')), 'keys': (0.95, M.chain('keys')), 'strings': (0.8, M.chain('strings')), 'low': (0.9, M.chain('low')),
         'pluck': (0.8, M.chain('pluck')), 'color': (0.7, M.chain('color')), 'perc': (0.72, M.chain('perc')),
         'synth': (0.7, Pedalboard([HighpassFilter(45), hall(0.28, 0.82)])), 'beat': (0.62, Pedalboard([HighpassFilter(35), Reverb(room_size=0.25, wet_level=0.08, dry_level=1.0)]))})
def duck(a, b, c, d, floor=0.0):                       # real silence where the picture stops
    n = M.music.shape[0]; e = np.ones(n); ia, ib, ic, id_ = [int(x * SR) for x in (a, b, c, d)]
    e[ia:ib] = np.linspace(1, floor, ib - ia); e[ib:ic] = floor; e[ic:id_] = np.linspace(floor, 1, id_ - ic); M.music *= e[:, None].astype(np.float32)
duck(120.15, 120.5, 121.75, 121.8); duck(198.1, 198.4, 198.95, 199.0)
for t, up in [(23.8, True), (31.8, False), (65.8, True), (105.8, False), (139.8, True), (159.8, False), (193.8, True), (211.8, False)]: M.swoosh(t, 1.0, up, 0.024)
for t in (34, 36, 38, 40, 42, 44, 46): M.click(t, 0.05, 1400, 5200, -0.1, 0.5)    # the shears close
for t in (25.0, 26.0, 27.0): M.tick(t, 3200, 0.025, 0.2)
M.stamp(64.0, 0.22, 0.0, big=1.6); M.page(66.2, 0.05)
M.knock(74.0, 0.05); M.stamp(84.0, 0.28, 0.0, big=2.0); M.tear(84.05, 0.08)       # the frame breaks
M.tear(90.0, 0.05); [M.tick(90.0 + k * 0.05, 5200 + 400 * k, 0.02, 0.3) for k in range(5)]
for t in (108.0, 108.5, 109.0, 110.0): M.click(t, 0.12, 700, 6000, 0.3, 0.9)     # muskets
for k in range(17): M.knock(114.4 + k * 0.33 * (1 if k % 2 else 1.0), 0.025)     # hooves
M.click(120.0, 0.16, 600, 6000, 0.2, 1.0)
M.stamp(164.0, 0.2, 0.0, big=1.5); M.tear(164.02, 0.07)                         # the screen
M.master(os.path.join(HERE, 'audio', 'score_mix.wav'))
M.report([('hook', 2, 12), ('to1812', 12, 16), ('title', 16, 24), ('phen', 24, 32), ('cropper', 32, 48), ('machine', 48, 58), ('raid', 76, 86), ('shot_sil', 120.3, 121.7),
          ('troops', 124, 130), ('chart', 140, 154), ('neo', 160, 178), ('coda_sil', 198.45, 198.9), ('coda', 200, 208), ('end', 212, 216)])
