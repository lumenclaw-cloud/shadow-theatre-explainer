"""python3 pitchcheck.py <stem.wav> <t0> <step> <count> [lo_hz hi_hz]
Prints the dominant pitch every `step` seconds from t0 — to confirm the melody you wrote is the melody that sounds
(and that a "stop" is silent: '-' means silence). Octave errors on reedy instruments (a harmonic) are normal."""
import sys, numpy as np
from scipy.io import wavfile
NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
path, t0, step, count = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]); lo, hi = (float(sys.argv[5]), float(sys.argv[6])) if len(sys.argv) > 6 else (150, 1500)
sr, x = wavfile.read(path); x = x.astype(np.float32); x = x.mean(1) if x.ndim > 1 else x
out = []
for k in range(count):
    a = t0 + k * step + 0.03; b = a + min(0.2, step * 0.8); s = x[int(a * sr):int(b * sr)]
    if np.sqrt(np.mean(s ** 2)) < 30: out.append('-'); continue
    s = s * np.hanning(len(s)); F = np.abs(np.fft.rfft(s, 1 << 16)); f = np.fft.rfftfreq(1 << 16, 1 / sr); m = (f > lo) & (f < hi)
    n = int(round(12 * np.log2(f[np.argmax(F * m)] / 440) + 69)); out.append(NAMES[n % 12] + str(n // 12 - 1))
print(' '.join(out))
