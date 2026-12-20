"""Score for 《柏拉图表征假说》 — written as MIDI stems, rendered with FluidSynth.

Times are placed in absolute seconds (act start + beat * seconds-per-beat), so the
tempo map lives in timeline.json and the picture can be cut to the same grid.
"""
import json, os, random, math
import mido

HERE = os.path.dirname(os.path.abspath(__file__))
TL = {'acts': [{'id': 1, 'bpm': 90, 'beats': 268}], 'tail': 0.9}
OUT = os.path.join(HERE, 'audio2')
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- timeline
ACT = {}
t = 0.0
for a in TL['acts']:
    spb = 60.0 / a['bpm']
    ACT[a['id']] = dict(start=t, spb=spb, beats=a['beats'])
    t += spb * a['beats']
TAIL_START = t
END = t + TL['tail']


def at(act, beat):
    a = ACT[act]
    return a['start'] + beat * a['spb']


def dur(act, beats):
    return beats * ACT[act]['spb']

# ---------------------------------------------------------------- notes
NOTE = {}
names = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
for o in range(0, 8):
    for i, n in enumerate(names):
        NOTE[f'{n}{o}'] = 12 * (o + 1) + i


def N(s):
    return NOTE[s]

# instrument -> (stem, channel, program)
INST = {
    'koto':    ('pluck', 0, 107),
    'harp':    ('pluck', 1, 46),
    'pizz':    ('pluck', 2, 45),
    'strings': ('pad',   3, 49),
    'choir':   ('pad',   4, 52),
    'warm':    ('pad',   5, 89),
    'celesta': ('bell',  6, 8),
    'bass':    ('bass',  7, 43),
    'pbass':   ('bass',  8, 32),
    'timp':    ('drums', 10, 47),
    'taiko':   ('drums', 11, 116),
    'kit':     ('drums', 9, None),
}

EV = {k: [] for k in INST}   # (time_sec, kind, data)
random.seed(7)


def note(inst, t0, d, pitch, vel=80):
    if isinstance(pitch, str):
        pitch = N(pitch)
    vel = max(1, min(127, int(vel)))
    EV[inst].append((t0, 'on', (pitch, vel)))
    EV[inst].append((t0 + max(0.03, d), 'off', (pitch,)))


def chord(inst, t0, d, pitches, vel=70, spread=0.0):
    for i, p in enumerate(pitches):
        note(inst, t0 + i * spread, d - i * spread, p, vel)


def cc(inst, t0, ctrl, val):
    EV[inst].append((t0, 'cc', (ctrl, int(max(0, min(127, val))))))


def ramp(inst, t0, t1, v0, v1, ctrl=11, steps=24):
    for i in range(steps + 1):
        f = i / steps
        cc(inst, t0 + (t1 - t0) * f, ctrl, v0 + (v1 - v0) * f)


def bend(inst, t0, val):
    EV[inst].append((t0, 'bend', (int(val),)))


def drum(t0, key, vel=70, d=0.2):
    note('kit', t0, d, key, vel)


KICK, LTOM, FTOM, MTOM, SHAKER, CABASA, TRI, TRI_M, WB_H, WB_L, RIDE_BELL = 36, 45, 41, 47, 70, 69, 81, 80, 76, 77, 53

# motif: rise a fifth, then step down
MOTIF = [(0, 1.0), (7, 1.5), (5, 0.5), (3, 1.0), (2, 2.0)]   # semitone offsets in Dorian from D
DORIAN = [0, 2, 3, 5, 7, 9, 10]


def motif(inst, act, beat, root='D4', vel=82, scale_beats=1.0, skip=None, major=False, end=None, legato=1.05):
    r = N(root)
    b = beat
    offs = [0, 7, 5, 3, 2]
    if major:
        offs = [0, 7, 5, 4, 2]
    rh = [1.0, 1.5, 0.5, 1.0, 2.0]
    seq = list(zip(offs, rh))
    if end is not None:
        seq.append((end, 2.0))
    for i, (o, l) in enumerate(seq):
        L = l * scale_beats
        if skip is None or i != skip:
            note(inst, at(act, b), dur(act, L) * legato, r + o, vel - (i * 2))
        b += L
    return b

# ---------------------------------------------------------------- chord helpers
CH = {
    'Dm':  ['D3', 'F3', 'A3', 'D4'],
    'Dm9': ['D3', 'A3', 'E4', 'F4'],
    'C':   ['C3', 'E3', 'G3', 'C4'],
    'G':   ['G2', 'B2', 'D3', 'G3'],
    'Am':  ['A2', 'E3', 'A3', 'C4'],
    'F':   ['F2', 'C3', 'F3', 'A3'],
    'Gm':  ['G2', 'D3', 'G3', 'Bb3'],
    'Cm':  ['C3', 'G3', 'C4', 'Eb4'],
    'D':   ['D3', 'F#3', 'A3', 'D4'],
    'A':   ['A2', 'E3', 'A3', 'C#4'],
    'Asus': ['A2', 'E3', 'A3', 'D4'],
}
BASS = {'Dm': 'D2', 'Dm9': 'D2', 'C': 'C2', 'G': 'G1', 'Am': 'A1', 'F': 'F1', 'Gm': 'G1', 'Cm': 'C2', 'D': 'D2', 'A': 'A1', 'Asus': 'A1'}
ARP = {
    'Dm': ['D3', 'A3', 'D4', 'A3', 'F3', 'A3', 'D4', 'A3'],
    'C':  ['C3', 'G3', 'C4', 'G3', 'E3', 'G3', 'C4', 'G3'],
    'G':  ['G2', 'D3', 'G3', 'D3', 'B2', 'D3', 'G3', 'D3'],
    'F':  ['F2', 'C3', 'F3', 'C3', 'A2', 'C3', 'F3', 'C3'],
    'Am': ['A2', 'E3', 'A3', 'E3', 'C3', 'E3', 'A3', 'E3'],
    'Gm': ['G2', 'D3', 'G3', 'D3', 'Bb2', 'D3', 'G3', 'D3'],
    'Cm': ['C3', 'G3', 'C4', 'G3', 'Eb3', 'G3', 'C4', 'G3'],
    'D':  ['D3', 'A3', 'D4', 'A3', 'F#3', 'A3', 'D4', 'A3'],
    'A':  ['A2', 'E3', 'A3', 'E3', 'C#3', 'E3', 'A3', 'E3'],
}


def pizz_bar(act, beat, ch, vel=58, inst='pizz', octave=0):
    for i, p in enumerate(ARP[ch]):
        accent = 8 if i % 4 == 0 else 0
        note(inst, at(act, beat + i * 0.5), dur(act, 0.45), N(p) + 12 * octave, vel + accent + random.randint(-4, 4))


def harp_arp(act, beat, ch, beats=4, vel=50, step=0.5, up=True):
    tones = [N(p) for p in CH[ch]] + [N(p) + 12 for p in CH[ch]]
    if not up:
        tones = tones[::-1]
    n = int(beats / step)
    for i in range(n):
        note('harp', at(act, beat + i * step), dur(act, step * 3), tones[i % len(tones)] + 12, vel + random.randint(-5, 5))


def pad(inst, act, beat, beats, ch, vel=55, octave=0):
    for p in CH[ch]:
        note(inst, at(act, beat), dur(act, beats) * 1.02, N(p) + 12 * octave, vel)


def bassnote(act, beat, beats, ch, vel=70, inst='bass'):
    note(inst, at(act, beat), dur(act, beats) * 0.98, BASS[ch], vel)


def groove(act, b0, bars, level=1.0, shaker=True, taiko=False, toms=True):
    for bar in range(bars):
        b = b0 + bar * 4
        drum(at(act, b), KICK, 62 * level)
        drum(at(act, b + 2), KICK, 50 * level)
        if toms:
            drum(at(act, b + 1.5), LTOM, 40 * level)
            drum(at(act, b + 3), FTOM, 52 * level)
            drum(at(act, b + 3.5), LTOM, 34 * level)
        if shaker:
            for i in range(8):
                drum(at(act, b + i * 0.5), SHAKER, (30 if i % 2 else 42) * level, 0.1)
        if taiko:
            note('taiko', at(act, b), dur(act, 1), 'D2', 75 * level)


def celesta_twinkle(act, b0, b1, density=1.0, vel=40, seed=1):
    rnd = random.Random(seed)
    pent = ['D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6']
    b = b0
    while b < b1:
        note('celesta', at(act, b), dur(act, 2), rnd.choice(pent), vel + rnd.randint(-8, 6))
        b += rnd.choice([0.5, 0.75, 1.0, 1.5]) / density

