import json, os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from pedalboard import Pedalboard, Reverb, Compressor, Limiter, HighpassFilter, LowpassFilter, LowShelfFilter, HighShelfFilter
HERE = os.path.dirname(os.path.abspath(__file__)); AU = os.path.join(HERE, 'audio5')
G = json.load(open(os.path.join(AU, 'grid.json'))); END = G['end']; BAR = G['bar']
SR = 48000; NS = int(END * SR) + SR; rng = np.random.default_rng(5)
def load(n):
    sr, x = wavfile.read(os.path.join(AU, n + '.wav')); x = x.astype(np.float32) / 32768.0
    if x.ndim == 1: x = np.stack([x, x], 1)
    o = np.zeros((NS, 2), np.float32); k = min(NS, len(x)); o[:k] = x[:k]; return o
fx = lambda x, b: b(x.T.copy(), SR).T
hall = lambda wet, room=0.82: Reverb(room_size=room, damping=0.42, wet_level=wet, dry_level=0.82, width=1.0)
stems = {
  'solo':    (1.05, Pedalboard([HighpassFilter(180), LowShelfFilter(cutoff_frequency_hz=400, gain_db=-1.5), HighShelfFilter(cutoff_frequency_hz=6500, gain_db=-2.5), hall(0.30, 0.84)])),
  'strings': (0.82, Pedalboard([HighpassFilter(90), HighShelfFilter(cutoff_frequency_hz=7000, gain_db=-2.0), hall(0.34, 0.88)])),
  'low':     (0.85, Pedalboard([HighpassFilter(35), hall(0.26, 0.86)])),
  'pluck':   (0.80, Pedalboard([HighpassFilter(70), hall(0.26, 0.78)])),
  'color':   (0.70, Pedalboard([HighpassFilter(300), hall(0.32, 0.84)])),
  'brass':   (0.72, Pedalboard([HighpassFilter(80), hall(0.34, 0.88)])),
  'perc':    (0.62, Pedalboard([HighpassFilter(40), hall(0.22, 0.75)])),
}
music = sum(fx(load(n), b) * g for n, (g, b) in stems.items())
sfx = np.zeros((NS, 2), np.float32)
def place(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR); sig = sig[:max(0, NS - i)]; l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    sfx[i:i + len(sig), 0] += sig * gain * l * 1.414; sfx[i:i + len(sig), 1] += sig * gain * r * 1.414
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)
def swoosh(t0, dur=1.2, rise=True, gain=0.035, pan=0.0):            # a sheet of paper drawn across
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = 2048
    for i in range(0, n, seg):
        u = i / n; f = 700 + 2400 * (u if rise else 1 - u)
        out[i:i + seg] = bp(x[i:i + seg], f * 0.55, f * 1.5)
    e = np.sin(np.linspace(0, np.pi, n)) ** 1.6; place((out * e * gain).astype(np.float32), t0, 1.0, pan)
def page(t0, gain=0.05):                                               # a page turning: a few soft crackles
    n = int(0.45 * SR); tt = np.arange(n) / SR; x = bp(rng.standard_normal(n), 1500, 7000) * np.exp(-((tt - 0.15) / 0.09) ** 2)
    cr = (rng.random(n) < 0.0016) * rng.standard_normal(n) * 3; x = x + bp(cr, 2000, 8000) * np.exp(-tt * 5)
    place((x * gain).astype(np.float32), t0, 1.0, 0.2)
def tick(t0, f=2400, gain=0.05, pan=0.0):                              # a soft click (a like)
    n = int(0.09 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 70) + 0.3 * bp(rng.standard_normal(n), 3000, 9000) * np.exp(-tt * 120)
    place((x * gain).astype(np.float32), t0, 1.0, pan)
def knot(t0, gain=0.05):                                               # a string being untied
    n = int(0.35 * SR); tt = np.arange(n) / SR; x = bp(rng.standard_normal(n), 900, 3500) * (np.exp(-((tt - 0.1) / 0.05) ** 2) + 0.6 * np.exp(-((tt - 0.24) / 0.04) ** 2))
    place((x * gain).astype(np.float32), t0, 1.0, 0.35)
for t0, d, r in [(17.4, 1.3, True), (21.6, 1.0, False), (59.6, 1.0, True), (103.6, 1.1, False), (143.6, 1.0, True), (167.6, 1.2, False), (187.0, 1.6, True)]: swoosh(t0, d, r)
page(27.2); page(27.55, 0.035)
knot(6.6); knot(175.0)
ts = [149.8]
while ts[-1] < 153.4: ts.append(ts[-1] + max(0.07, 0.42 * 0.82 ** len(ts)))
for k, t0 in enumerate(ts): tick(t0, 2200 + (k % 3) * 300, 0.035, (k % 5 - 2) * 0.25)
mix = music * 3.2 + sfx
mix = fx(mix, Pedalboard([LowShelfFilter(cutoff_frequency_hz=120, gain_db=0.8), HighShelfFilter(cutoff_frequency_hz=9000, gain_db=-1.2), Compressor(threshold_db=-18, ratio=2.0, attack_ms=20, release_ms=250), Limiter(threshold_db=-1.0, release_ms=150)]))
e = np.ones(NS); f0 = int((END - 3.2) * SR); f1 = int((END - 0.1) * SR); e[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.5; e[f1:] = 0
mix = (mix * e[:, None])[:int(END * SR)]
pk = np.max(np.abs(mix)); wavfile.write(os.path.join(AU, 'score_mix.wav'), SR, (np.clip(mix / pk * 0.89, -1, 1) * 32767).astype(np.int16))
for nm, a, b in [('hook', 0, 22), ('valse', 22, 60), ('rival', 60, 92), ('unison', 92, 93), ('chorale', 94, 104), ('stanford', 104, 124), ('fb', 124, 144), ('mirrors', 144, 168), ('coda', 168, 191)]:
    s = mix[int(a * BAR * SR):int(b * BAR * SR)] / pk * 0.89; print(nm, round(20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9), 1))
