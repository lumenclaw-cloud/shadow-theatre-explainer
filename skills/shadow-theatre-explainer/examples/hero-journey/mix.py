import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, 'music'))
from mix_lib import Mix
M = Mix(os.path.join(HERE, 'audio'), end=214.0)
SH2 = lambda t: t + 2 if t >= 26 else t
M.stems({'lead': (1.0, M.chain('lead')), 'strings': (0.84, M.chain('strings')), 'low': (0.9, M.chain('low')), 'brass': (0.76, M.chain('brass')),
         'pluck': (0.82, M.chain('pluck')), 'color': (0.7, M.chain('color')), 'perc': (0.66, M.chain('perc'))})
import numpy as np
from mix_lib import SR
def duck(a, b, c, d, floor=0.0):                       # real silence where the picture stops: the band, its reverb tails, everything but foley
    n = M.music.shape[0]; e = np.ones(n); ia, ib, ic, id_ = [int(x * SR) for x in (a, b, c, d)]
    e[ia:ib] = np.linspace(1, floor, ib - ia); e[ib:ic] = floor; e[ic:id_] = np.linspace(floor, 1, id_ - ic); M.music *= e[:, None].astype(np.float32)
duck(118.2, 118.8, 119.95, 120.0); duck(175.6, 175.9, 177.85, 177.9)
for t, up in [(27.8, True), (41.8, True), (85.8, False), (113.8, True), (143.8, False), (171.8, True), (181.8, False), (203.8, True)]: M.swoosh(t, 1.0, up, 0.026)
M.page(76.2, 0.05); M.page(88.9, 0.045)                                   # the book opens (Campbell's, then Lucas's copy)
for k in range(14): M.flutter(145.0 + k * 0.27, 0.018, 0.3)                # memo pages flying out of the fax
for k in range(8): M.knock(149.0 + k * 0.5, 0.05)                          # the press: the same hero, stamped out
M.knock(154.0, 0.12); M.tear(117.0, 0.09)                                 # the cutter; the bridge cracks
M.tick(41.0, 3200, 0.03)                                                  # back in town
for k in range(4): M.tick(176.0 + k * 0.11, 170, 0.06)                     # the phone buzzes in the dark
M.tick(176.5, 2400, 0.03)
for k in range(12): M.click(196.2 + k * 0.24, 0.016, 2500, 7000, 0.1, 0.1)  # he types
M.master(os.path.join(HERE, 'audio', 'score_mix.wav'))
M.report([('hook', 2, 16), ('title', 22, 28), ('phenom', 28, 42), ('silence', 118.5, 119.9), ('silence2', 176.0, 177.7), ('street', 182, 204)])
