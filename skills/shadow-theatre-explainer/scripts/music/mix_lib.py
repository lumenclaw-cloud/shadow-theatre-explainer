"""Mixing + sound design for the film score: per-stem EQ/reverb, synthesized foley that lands on picture events, master chain.

    from mix_lib import Mix
    M = Mix('audio', end=190.0)
    M.stems({'lead': (1.0, M.chain('lead')), 'keys': (1.15, M.chain('keys')), ...})
    M.stamp(2.5); M.swoosh(22.0); M.click(49.4) ...         # foley at the exact picture times
    M.master('audio/score_mix.wav'); M.report([('hook', 2, 17), ...])
Then assemble.sh does the two-pass loudness normalisation (-14 LUFS) while muxing.
"""
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from pedalboard import Pedalboard, Reverb, Compressor, Limiter, HighpassFilter, LowpassFilter, LowShelfFilter, HighShelfFilter
SR = 48000
def _bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)
def _lp(x, f): return sosfilt(butter(2, f, btype='low', fs=SR, output='sos'), x)
def _hp(x, f): return sosfilt(butter(2, f, btype='high', fs=SR, output='sos'), x)
def hall(wet, room=0.8, damping=0.5): return Reverb(room_size=room, damping=damping, wet_level=wet, dry_level=0.85, width=0.9)
CHAINS = {   # starting points; the melody stem should sit 8–15 dB (RMS) above the accompaniment in lyrical passages
    'lead':    [HighpassFilter(140), LowShelfFilter(cutoff_frequency_hz=300, gain_db=-1.0), hall(0.24, 0.74)],
    'solo':    [HighpassFilter(180), LowShelfFilter(cutoff_frequency_hz=300, gain_db=-1.5), HighShelfFilter(cutoff_frequency_hz=8000, gain_db=-2.5), hall(0.30, 0.8)],
    'keys':    [HighpassFilter(90), hall(0.20, 0.7)],
    'strings': [HighpassFilter(60), hall(0.32, 0.86)],
    'low':     [LowpassFilter(3000), hall(0.18, 0.7)],
    'bass':    [LowpassFilter(2600), Reverb(room_size=0.3, wet_level=0.08, dry_level=1.0)],
    'pluck':   [HighpassFilter(80), hall(0.24, 0.74)],
    'color':   [HighpassFilter(220), hall(0.30, 0.8)],
    'brass':   [HighpassFilter(70), hall(0.30, 0.82)],
    'perc':    [HighpassFilter(40), hall(0.14, 0.6)],
}
class Mix:
    def __init__(self, audio_dir, end, seed=11):
        self.dir = audio_dir; self.end = end; self.NS = int(end * SR) + SR; self.rng = np.random.default_rng(seed)
        self.sfx = np.zeros((self.NS, 2), np.float32); self.music = None; self.raw = {}
    def chain(self, name): return Pedalboard(CHAINS[name])
    def _load(self, n):
        sr, x = wavfile.read(os.path.join(self.dir, n + '.wav')); x = x.astype(np.float32) / 32768.0
        if x.ndim == 1: x = np.stack([x, x], 1)
        o = np.zeros((self.NS, 2), np.float32); k = min(self.NS, len(x)); o[:k] = x[:k]; return o
    def stems(self, spec):
        """spec: {stem: (gain, Pedalboard)}"""
        self.music = np.zeros((self.NS, 2), np.float32)
        for n, (g, b) in spec.items():
            x = self._load(n); self.raw[n] = x * g; self.music += b(x.T.copy(), SR).T * g
    def place(self, sig, t0, gain=1.0, pan=0.0):
        i = int(t0 * SR); sig = sig[:max(0, self.NS - i)]; l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
        self.sfx[i:i + len(sig), 0] += sig * gain * l * 1.414; self.sfx[i:i + len(sig), 1] += sig * gain * r * 1.414
    # ---- foley (all synthesized, deterministic)
    def stamp(self, t0, gain=0.12, pan=0.0, big=1.0):            # rubber stamp on a desk: thump + slap
        n = int(0.5 * SR); tt = np.arange(n) / SR; rng = self.rng
        th = np.sin(2 * np.pi * (58 + 40 * np.exp(-tt * 30)) * tt) * np.exp(-tt * (14 / big))
        sl = _bp(rng.standard_normal(n), 900, 4200) * np.exp(-tt * 70) * 0.6 + _lp(rng.standard_normal(n), 400) * np.exp(-tt * 25) * 0.5
        self.place(((th * 0.9 + sl) * gain).astype(np.float32), t0, 1.0, pan)
    def swoosh(self, t0, dur=1.0, rise=True, gain=0.03, pan=0.0):  # a sheet of paper drawn across — for scene/chapter changes
        n = int(dur * SR); x = self.rng.standard_normal(n); out = np.zeros(n); seg = 2048
        for i in range(0, n, seg): u = i / n; f = 700 + 2400 * (u if rise else 1 - u); out[i:i + seg] = _bp(x[i:i + seg], f * 0.55, f * 1.5)
        self.place((out * np.sin(np.linspace(0, np.pi, n)) ** 1.6 * gain).astype(np.float32), t0, 1.0, pan)
    def click(self, t0, gain=0.05, f0=2500, f1=7000, pan=0.0, thunk=0.3):   # switches, typewriter keys (f0 1800/f1 6500), wheels (300/1600)
        n = int(0.06 * SR); tt = np.arange(n) / SR
        x = _bp(self.rng.standard_normal(n), f0, f1) * np.exp(-tt * 260) + thunk * np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90)
        self.place((x * gain).astype(np.float32), t0, 1.0, pan)
    def typewriter(self, t0, t1, gain=0.045):
        t = t0
        while t < t1: self.click(t, gain * self.rng.uniform(0.6, 1.0), 1800, 6500, 0.1, 0.5); t += self.rng.uniform(0.08, 0.16)
    def bell(self, t0, gain=0.04, f=2600):                         # typewriter / counter bell
        n = int(1.2 * SR); tt = np.arange(n) / SR; self.place(((np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.52 * tt)) * np.exp(-tt * 4) * gain).astype(np.float32), t0, 1.0, 0.25)
    def flutter(self, t0, gain=0.02, pan=0.0):                     # a slip of paper in the air
        n = int(0.3 * SR); tt = np.arange(n) / SR; x = _bp(self.rng.standard_normal(n), 1500, 6000) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * tt)) * np.sin(np.pi * tt / 0.3)
        self.place((x * gain).astype(np.float32), t0, 1.0, pan)
    def page(self, t0, gain=0.05):                                 # a page turning
        n = int(0.45 * SR); tt = np.arange(n) / SR; x = _bp(self.rng.standard_normal(n), 1500, 7000) * np.exp(-((tt - 0.15) / 0.09) ** 2)
        cr = (self.rng.random(n) < 0.0016) * self.rng.standard_normal(n) * 3; x = x + _bp(cr, 2000, 8000) * np.exp(-tt * 5); self.place((x * gain).astype(np.float32), t0, 1.0, 0.2)
    def tick(self, t0, f=2400, gain=0.035, pan=0.0):               # a soft UI click (likes, notifications)
        n = int(0.09 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 70) + 0.3 * _bp(self.rng.standard_normal(n), 3000, 9000) * np.exp(-tt * 120)
        self.place((x * gain).astype(np.float32), t0, 1.0, pan)
    def tear(self, t0, gain=0.07):                                 # paper cracking / tearing
        n = int(0.9 * SR); tt = np.arange(n) / SR; x = _bp(self.rng.standard_normal(n), 800, 6000) * (self.rng.random(n) < 0.08) * 3 + _bp(self.rng.standard_normal(n), 300, 2000) * 0.4
        self.place((x * np.exp(-tt * 3) * gain).astype(np.float32), t0)
    def knock(self, t0, gain=0.06):                                # wood: a chair set down, a door
        n = int(0.25 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * 240 * tt) * np.exp(-tt * 40) + 0.4 * _bp(self.rng.standard_normal(n), 400, 2500) * np.exp(-tt * 80)
        self.place((x * gain).astype(np.float32), t0, 1.0, -0.3)
    def _bed(self, t0, t1, lo, hi, gain, pan, sprinkle=0.0):
        n = int((t1 - t0) * SR); x = _bp(self.rng.standard_normal(n), lo, hi) + (self.rng.random(n) < sprinkle) * self.rng.standard_normal(n) * 4
        e = np.minimum(1, np.minimum(np.arange(n) / (0.5 * SR), (n - np.arange(n)) / (0.5 * SR))); self.place((x * e * gain).astype(np.float32), t0, 1.0, pan)
    def rain(self, t0, t1, gain=0.012): self._bed(t0, t1, 1500, 7000, gain, -0.4, 0.002)
    def hiss(self, t0, t1, gain=0.006): self._bed(t0, t1, 2000, 9000, gain, 0.1)        # tape hiss under a recording
    def duck(self, a, b, c, d, floor=0.0):                         # real silence: fade the music out a→b, hold, back in c→d (foley unaffected)
        n = self.music.shape[0]; e = np.ones(n, np.float32); ia, ib, ic, id_ = [min(n, int(x * SR)) for x in (a, b, c, d)]
        e[ia:ib] = np.linspace(1, floor, ib - ia); e[ib:ic] = floor; e[ic:id_] = np.linspace(floor, 1, id_ - ic); self.music *= e[:, None]
    # ---- master
    def master(self, out_wav, music_gain=2.6, fade=2.6):
        mix = self.music * music_gain + self.sfx
        mix = Pedalboard([HighpassFilter(45), LowShelfFilter(cutoff_frequency_hz=140, gain_db=0.6), HighShelfFilter(cutoff_frequency_hz=9500, gain_db=-1.5),
                          Compressor(threshold_db=-18, ratio=2.0, attack_ms=20, release_ms=250), Limiter(threshold_db=-1.0, release_ms=150)])(mix.T.copy(), SR).T
        e = np.ones(self.NS); f0 = int((self.end - fade) * SR); f1 = int((self.end - 0.1) * SR); e[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.5; e[f1:] = 0
        mix = (mix * e[:, None])[:int(self.end * SR)]; self.pk = np.max(np.abs(mix)); self.mix = mix / self.pk * 0.89
        wavfile.write(out_wav, SR, (np.clip(self.mix, -1, 1) * 32767).astype(np.int16)); print('wrote', out_wav)
    def report(self, sections):
        """RMS (dBFS) of the mix and of every stem per section — check the melody leads and the silences are silent"""
        for nm, a, b in sections:
            s = self.mix[int(a * SR):int(b * SR)]; row = [f"{nm:10s} {20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9):6.1f}"]
            for n, x in self.raw.items(): y = x[int(a * SR):int(b * SR)]; row.append(f"{n}:{20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9):6.1f}")
            print('  '.join(row))
