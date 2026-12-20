import json, os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from pedalboard import Pedalboard, Reverb, Compressor, Limiter, HighpassFilter, LowpassFilter, LowShelfFilter, HighShelfFilter
HERE = os.path.dirname(os.path.abspath(__file__)); AU = os.path.join(HERE, 'audio8')
G = json.load(open(os.path.join(AU, 'grid.json'))); END = G['end']
SR = 48000; NS = int(END * SR) + SR; rng = np.random.default_rng(11)
def load(n):
    sr, x = wavfile.read(os.path.join(AU, n + '.wav')); x = x.astype(np.float32) / 32768.0
    if x.ndim == 1: x = np.stack([x, x], 1)
    o = np.zeros((NS, 2), np.float32); k = min(NS, len(x)); o[:k] = x[:k]; return o
fx = lambda x, b: b(x.T.copy(), SR).T
hall = lambda wet, room=0.8: Reverb(room_size=room, damping=0.5, wet_level=wet, dry_level=0.85, width=0.9)
stems = {
  'lead':  (1.00, Pedalboard([HighpassFilter(140), LowShelfFilter(cutoff_frequency_hz=300, gain_db=-1.0), hall(0.24, 0.74)])),
  'keys':  (1.15, Pedalboard([HighpassFilter(90), hall(0.20, 0.7)])),
  'bass':  (1.25, Pedalboard([LowpassFilter(2600), Reverb(room_size=0.3, wet_level=0.08, dry_level=1.0)])),
  'color': (0.72, Pedalboard([HighpassFilter(220), hall(0.30, 0.8)])),
  'brass': (0.80, Pedalboard([HighpassFilter(70), hall(0.30, 0.82)])),
  'perc':  (0.78, Pedalboard([HighpassFilter(40), hall(0.14, 0.6)])),
}
LV = {n: load(n) for n in stems}
music = sum(fx(LV[n], b) * g for n, (g, b) in stems.items())
sfx = np.zeros((NS, 2), np.float32)
def place(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR); sig = sig[:max(0, NS - i)]; l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    sfx[i:i + len(sig), 0] += sig * gain * l * 1.414; sfx[i:i + len(sig), 1] += sig * gain * r * 1.414
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, btype='low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, btype='high', fs=SR, output='sos'), x)
def stamp(t0, gain=0.12, pan=0.0, big=1.0):                     # a rubber stamp hitting a desk: thump + slap
    n = int(0.5 * SR); tt = np.arange(n) / SR
    th = np.sin(2 * np.pi * (58 + 40 * np.exp(-tt * 30)) * tt) * np.exp(-tt * (14 / big))
    sl = bp(rng.standard_normal(n), 900, 4200) * np.exp(-tt * 70) * 0.6 + lp(rng.standard_normal(n), 400) * np.exp(-tt * 25) * 0.5
    place(((th * 0.9 + sl) * gain).astype(np.float32), t0, 1.0, pan)
def swoosh(t0, dur=1.0, rise=True, gain=0.03, pan=0.0):
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); seg = 2048
    for i in range(0, n, seg): u = i / n; f = 700 + 2400 * (u if rise else 1 - u); out[i:i + seg] = bp(x[i:i + seg], f * 0.55, f * 1.5)
    e = np.sin(np.linspace(0, np.pi, n)) ** 1.6; place((out * e * gain).astype(np.float32), t0, 1.0, pan)
def click(t0, gain=0.05, f0=2500, f1=7000, pan=0.0, thunk=0.3):
    n = int(0.06 * SR); tt = np.arange(n) / SR
    x = bp(rng.standard_normal(n), f0, f1) * np.exp(-tt * 260) + thunk * np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90)
    place((x * gain).astype(np.float32), t0, 1.0, pan)
def bell(t0, gain=0.05):
    n = int(1.2 * SR); tt = np.arange(n) / SR; x = (np.sin(2 * np.pi * 2600 * tt) + 0.5 * np.sin(2 * np.pi * 3950 * tt)) * np.exp(-tt * 4)
    place((x * gain).astype(np.float32), t0, 1.0, 0.25)
def flutter(t0, gain=0.02, pan=0.0):
    n = int(0.3 * SR); tt = np.arange(n) / SR; x = bp(rng.standard_normal(n), 1500, 6000) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * tt)) * np.sin(np.pi * tt / 0.3)
    place((x * gain).astype(np.float32), t0, 1.0, pan)
# ---- where the picture makes a sound
def tear(t0, gain=0.07):                                          # paper cracking
    n = int(0.9 * SR); tt = np.arange(n) / SR; x = bp(rng.standard_normal(n), 800, 6000) * (rng.random(n) < 0.08) * 3 + bp(rng.standard_normal(n), 300, 2000) * 0.4
    place((x * np.exp(-tt * 3) * gain).astype(np.float32), t0, 1.0, 0.0)
def rain(t0, t1, gain=0.012):
    n = int((t1 - t0) * SR); x = bp(rng.standard_normal(n), 1500, 7000) + (rng.random(n) < 0.002) * rng.standard_normal(n) * 4
    e = np.minimum(1, np.minimum(np.arange(n) / (0.6 * SR), (n - np.arange(n)) / (0.6 * SR))); place((hp(x, 900) * e * gain).astype(np.float32), t0, 1.0, -0.4)
def hiss(t0, t1, gain=0.006):
    n = int((t1 - t0) * SR); x = bp(rng.standard_normal(n), 2000, 9000); e = np.minimum(1, np.minimum(np.arange(n) / (0.4 * SR), (n - np.arange(n)) / (0.4 * SR)))
    place((x * e * gain).astype(np.float32), t0, 1.0, 0.1)
def knock(t0, gain=0.06):
    n = int(0.25 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * 240 * tt) * np.exp(-tt * 40) + 0.4 * bp(rng.standard_normal(n), 400, 2500) * np.exp(-tt * 80)
    place((x * gain).astype(np.float32), t0, 1.0, -0.3)
stamp(2.5, 0.13, -0.3)
for t0 in (15.0, 16.0, 17.0):
    for k in range(7): stamp(t0 + rng.uniform(-0.012, 0.012), 0.05, rng.uniform(-0.8, 0.8))
stamp(18.5, 0.3, 0.0, big=2.0)
swoosh(9.95, 1.0, True, 0.025, 0.6)
for t0 in (27.0, 27.5, 28.0, 28.5): click(t0, 0.02, 3000, 9000, 0.0, 0.0)            # I: phones
stamp(73.5, 0.1, -0.1)                                                                  # II: the assembly line
for t0 in [79.4 + i * 0.22 for i in range(10)] + [82.8 + i * 0.14 for i in range(20)] + [86.4 + i * 0.105 for i in range(30)]: click(t0, 0.05, 1200, 5000, -0.3, 0.6)
for t0 in (103.0, 104.0, 105.0, 105.5): stamp(t0, 0.12, 0.3)                          # III: the timetable
for t0 in np.arange(102.6, 106.4, 0.5): click(t0, 0.03, 300, 1600, -0.2, 0.8); click(t0 + 0.12, 0.025, 300, 1600, -0.2, 0.8)
for i in range(10): flutter(111.8 + i * 0.22, 0.018, rng.uniform(-0.3, 0.5))
tw = 118.6
while tw < 123.5: click(tw, 0.045 * rng.uniform(0.6, 1.0), 1800, 6500, 0.1, 0.5); tw += rng.uniform(0.08, 0.16)
bell(123.7, 0.04)
click(124.5, 0.05, 600, 3000, 0.2, 0.8); hiss(124.6, 132.3)                           # IV: the tapes
knock(137.8, 0.05)
for t0 in [142.2 + i * 0.11 for i in range(20)]: click(t0, 0.05, 1200, 5000, -0.3, 0.6)
pw = 171.9
while pw < 173.4: flutter(pw, 0.008, -0.2); pw += 0.11
for t0 in range(178, 189):
    for k in range(4): stamp(t0 + rng.uniform(-0.01, 0.01), 0.022, rng.uniform(-0.8, 0.8))
for t0, d, r in [(22.0, 1.0, True), (52.6, 1.0, False), (98.0, 1.1, True), (124.2, 1.0, False), (160.0, 1.0, True)]: swoosh(t0, d, r)
mix = music * 2.6 + sfx
mix = fx(mix, Pedalboard([HighpassFilter(45), LowShelfFilter(cutoff_frequency_hz=140, gain_db=0.6), HighShelfFilter(cutoff_frequency_hz=9500, gain_db=-1.5),
                          Compressor(threshold_db=-18, ratio=2.0, attack_ms=20, release_ms=250), Limiter(threshold_db=-1.0, release_ms=150)]))
e = np.ones(NS); f0 = int((END - 2.6) * SR); f1 = int((END - 0.1) * SR); e[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.5; e[f1:] = 0
mix = (mix * e[:, None])[:int(END * SR)]
pk = np.max(np.abs(mix)); wavfile.write(os.path.join(AU, 'score_mix.wav'), SR, (np.clip(mix / pk * 0.89, -1, 1) * 32767).astype(np.int16))
# section loudness and stem balance
for nm, a, b in [('hook', 2, 17), ('I', 22.2, 44), ('top', 44, 52), ('II', 52.8, 98), ('III', 98.2, 124.2), ('IV', 124.4, 160), ('coda', 160, 176), ('machine', 176, 188.4), ('question', 192.6, 196.4), ('end', 196.6, 200)]:
    s = mix[int(a * SR):int(b * SR)] / pk * 0.89; print(f"{nm:9s} {20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9):6.1f}")
