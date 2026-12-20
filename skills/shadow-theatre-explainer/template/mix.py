import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, 'music'))
from mix_lib import Mix
M = Mix(os.path.join(HERE, 'audio'), end=24.0)
M.stems({'lead': (1.0, M.chain('lead')), 'keys': (1.15, M.chain('keys')), 'bass': (1.25, M.chain('bass')), 'color': (0.72, M.chain('color')),
         'brass': (0.8, M.chain('brass')), 'perc': (0.78, M.chain('perc'))})
M.stamp(2.5, 0.13, -0.3); M.stamp(6.5, 0.13, -0.3); M.stamp(8.5, 0.3, 0.0, big=2.0)   # foley exactly where the picture makes it
M.swoosh(11.8, 1.0, True); M.swoosh(17.8, 1.0, False)
M.master(os.path.join(HERE, 'audio', 'score_mix.wav'))
M.report([('hook', 2, 8), ('title', 8.5, 12), ('portrait', 12, 18), ('stat', 18, 22)])
