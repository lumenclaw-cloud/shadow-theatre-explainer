"""Score-writing toolkit for theme-and-variations film music (General MIDI stems → FluidSynth).

Write the score in absolute seconds on a bar grid that matches the picture (e.g. 120 BPM 4/4 → 1 bar = 2.0 s,
180 BPM 3/4 → 1 bar = 1.0 s), so every visual cue can sit on a beat.

    from music_lib import *
    S = Score(bpm=120, beats_per_bar=4, end=190.0, inst=CABARET)
    S.line('tpt', S.T(1), bars(THEME, 0, 8), 80)          # the theme, 8 bars, from bar 1
    for b in range(1, 9): S.oompah(b, HARM[2*(b-1):2*b])   # oom-pah under it, two chords per bar
    S.write('audio')                                       # one MIDI per stem + grid.json; then render_stems.sh audio
"""
import os, json, random
import mido

NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
NOTE = {}
for _o in range(0, 9):
    for _i, _n in enumerate(NAMES): NOTE[f'{_n}{_o}'] = 12 * (_o + 1) + _i
    for _a, _b in [('G#', 'Ab'), ('D#', 'Eb'), ('A#', 'Bb'), ('Db', 'C#'), ('Gb', 'F#')]: NOTE[f'{_a}{_o}'] = NOTE[f'{_b}{_o}']
def N(p): return NOTE[p] if isinstance(p, str) else p

# ------------------------------------------------------------------ ensembles: name → (stem, MIDI channel, GM program); 'kit' uses channel 9
# Pick the band the subject's culture and period would have heard. Mix stems separately (melody stem loudest).
STRING_WALTZ = {   # French / Viennese 18th–19th c.: solo violin over a string waltz (used for Girard)
    'violin': ('solo', 0, 40), 'violin2': ('solo', 1, 40),
    'vln': ('strings', 0, 48), 'stac': ('strings', 1, 48), 'pad': ('strings', 2, 49), 'viola': ('strings', 3, 41), 'trem': ('strings', 4, 44),
    'cello': ('low', 0, 42), 'contra': ('low', 1, 43), 'pizz': ('pluck', 0, 45), 'harp': ('pluck', 1, 46),
    'celesta': ('color', 0, 8), 'glock': ('color', 1, 9), 'bells': ('color', 2, 14), 'horn': ('brass', 0, 60), 'choir': ('brass', 1, 52),
    'timp': ('perc', 0, 47), 'kit': ('perc', 9, 0),
}
CABARET = {        # Weimar Berlin, 1920s–30s: a Threepenny-style pit band (used for Arendt)
    'tpt': ('lead', 0, 59), 'clar': ('lead', 1, 71), 'asax': ('lead', 2, 65), 'tsax': ('lead', 3, 66), 'bsn': ('lead', 4, 70), 'tbn': ('lead', 5, 57), 'tptO': ('lead', 6, 56),
    'banjo': ('keys', 0, 105), 'piano': ('keys', 1, 3), 'harm': ('keys', 2, 20), 'band': ('keys', 3, 23), 'grand': ('keys', 4, 0),
    'tuba': ('bass', 0, 58), 'abass': ('bass', 1, 32), 'cel': ('color', 0, 8), 'mbox': ('color', 1, 10), 'glock': ('color', 2, 9), 'xylo': ('color', 3, 13), 'harp': ('color', 4, 46),
    'horn': ('brass', 0, 60), 'pad': ('brass', 1, 49), 'timp': ('perc', 0, 47), 'kit': ('perc', 9, 40),   # kit program 40 = brush kit
}
# GM drum keys (channel 9)
KICK, SIDE, SNARE, SWIRL, HAT, PHAT, CRASH, RIDE, TAMB, TRI, CAST, WBH, WBL, SUSC, BDRUM = 36, 37, 38, 40, 42, 44, 49, 51, 54, 81, 85, 76, 77, 57, 35

# ------------------------------------------------------------------ harmony: chord → (bass, [three upper tones near middle C])
CH = {'Am': ('A1', ['A3', 'C4', 'E4']), 'Dm': ('D2', ['A3', 'D4', 'F4']), 'E7': ('E2', ['G#3', 'B3', 'D4']), 'E': ('E2', ['G#3', 'B3', 'E4']),
      'F': ('F1', ['A3', 'C4', 'F4']), 'C': ('C2', ['G3', 'C4', 'E4']), 'G7': ('G1', ['G3', 'B3', 'F4']), 'G': ('G1', ['G3', 'B3', 'D4']),
      'A': ('A1', ['A3', 'C#4', 'E4']), 'A7': ('A1', ['G3', 'C#4', 'E4']), 'D': ('D2', ['A3', 'D4', 'F#4']), 'D7': ('D2', ['F#3', 'A3', 'C4']),
      'Bb': ('Bb1', ['Bb3', 'D4', 'F4']), 'Gm': ('G1', ['G3', 'Bb3', 'D4']), 'Gm7': ('G1', ['F3', 'Bb3', 'D4']), 'C7': ('C2', ['E3', 'G3', 'Bb3']),
      'Dm/A': ('A1', ['F3', 'A3', 'D4']), 'D/A': ('A1', ['F#3', 'A3', 'D4']), 'Bm': ('B1', ['F#3', 'B3', 'D4']), 'Em': ('E2', ['G3', 'B3', 'E4']),
      'Em7': ('E2', ['G3', 'B3', 'D4']), 'F#m': ('F#1', ['A3', 'C#4', 'F#4']), 'B7': ('B1', ['A3', 'D#4', 'F#4']), 'AmM7': ('A1', ['G#3', 'C4', 'E4']),
      'Bbmaj7#11': ('Bb1', ['D3', 'E3', 'A3'])}
def pcs(ch): b, ts = CH[ch]; return {N(x) % 12 for x in [b] + ts}

# ------------------------------------------------------------------ melody utilities: a melody is [(pitch or None, beats), …]
def bars(theme, a, b): return [x for k in range(a, b) for x in theme[k]]               # theme = list of bars
def tp(notes, semis): return [(None if p is None else N(p) + semis, l) for p, l in notes]
def aug(notes, k): return [(p, l * k) for p, l in notes]                                # augmentation (k=2: twice as slow)
def mode_shift(notes, mapping):
    """re-colour a tune by pitch class, e.g. A minor → A major: {0: 1, 5: 6, 7: 8} (C→C#, F→F#, G→G#)"""
    return [(None if p is None else N(p) - N(p) % 12 + mapping.get(N(p) % 12, N(p) % 12), l) for p, l in notes]
A_MINOR_TO_MAJOR = {0: 1, 5: 6, 7: 8}
D_MINOR_TO_MAJOR = {5: 6, 10: 11, 0: 1}

class Score:
    def __init__(self, bpm=120, beats_per_bar=4, end=180.0, inst=None, seed=1):
        self.spb = 60 / bpm; self.bpb = beats_per_bar; self.end = end; self.inst = inst or CABARET
        self.ev = {k: [] for k in self.inst}; random.seed(seed)
        for k, (st, ch, prog) in self.inst.items():
            if ch != 9: self.cc(k, 0, 11, 104); self.cc(k, 0, 1, 0); self.bend(k, 0, 0)
    @property
    def bar(self): return self.spb * self.bpb
    def T(self, bar, beat=0.0): return bar * self.bpb * self.spb + beat * self.spb
    # ---- raw events
    def note(self, inst, t, d, pitch, vel=80):
        p = N(pitch); v = max(1, min(127, int(vel)))
        self.ev[inst].append((t, 'on', (p, v))); self.ev[inst].append((t + max(0.03, d), 'off', (p,)))
    def cc(self, inst, t, ctrl, val): self.ev[inst].append((t, 'cc', (ctrl, int(max(0, min(127, val))))))
    def ramp(self, inst, t0, t1, v0, v1, ctrl=11, steps=24):
        for i in range(steps + 1): f = i / steps; self.cc(inst, t0 + (t1 - t0) * f, ctrl, v0 + (v1 - v0) * f)
    def bend(self, inst, t, semis):                      # default bend range ±2 semitones
        self.ev[inst].append((t, 'bend', (int(max(0, min(16383, 8192 + semis * 4096))),)))
    def bendline(self, inst, t0, t1, s0, s1, steps=16):
        for k in range(steps + 1): u = k / steps; self.bend(inst, t0 + (t1 - t0) * u, s0 + (s1 - s0) * u)
    def drum(self, t, key, vel=60, d=0.15): self.note('kit', t, d, key, vel)
    def hold(self, inst, t, d, pitches, vel=50):
        for p in pitches: self.note(inst, t, d, p, vel)
    def roll(self, inst, t0, t1, pitch, v0, v1, rate=0.06):
        n = int((t1 - t0) / rate)
        for k in range(n): self.note(inst, t0 + k * rate, rate * 0.9, pitch, v0 + (v1 - v0) * k / max(1, n - 1))
    # ---- melody
    def line(self, inst, t0, notes, vel=70, octv=0, leg=0.92, cres=0, stac=None, acc=5, expr=False):
        """a melody from t0 (seconds); downbeats get +acc velocity; expr adds swells and vibrato to long notes (strings, winds)"""
        t = t0; n = len(notes)
        for k, (p, l) in enumerate(notes):
            if p is not None:
                v = vel + cres * k / max(1, n - 1) + random.randint(-3, 3) + (acc if abs((t / self.spb) % self.bpb) < 1e-6 else 0)
                d = l * self.spb * leg if stac is None else min(l * self.spb * leg, stac)
                self.note(inst, t, d, N(p) + 12 * octv, v)
                if expr and l >= 2: self.ramp(inst, t, t + d * 0.45, 96, 118, steps=8); self.ramp(inst, t + d * 0.45, t + d, 118, 100, steps=8); self.cc(inst, t, 1, 0); self.ramp(inst, t + 0.12, t + 0.5, 0, 52, 1, 6)
                elif expr: self.cc(inst, t, 11, 106); self.cc(inst, t, 1, 22)
            t += l * self.spb
        return t
    def _chord_at(self, harm, t0, t, per):
        return harm[min(len(harm) - 1, int(round((t - t0) / (per * self.spb), 6)))]
    def below(self, notes, t0, harm, inst, vel=52, octv=0, leg=0.9, per=None):
        """a second voice: the nearest chord tone at least a minor third under each note (harm: one chord per `per` beats)"""
        per = per or (2 if self.bpb == 4 else self.bpb); t = t0
        for p, l in notes:
            if p is not None:
                v = N(p); pc = pcs(self._chord_at(harm, t0, t, per)); q = v - 3
                while q % 12 not in pc and q > v - 10: q -= 1
                self.note(inst, t, l * self.spb * leg, q + 12 * octv, vel + random.randint(-3, 3))
            t += l * self.spb
    def hocket(self, t0, notes, insts, vel=66, octs={}, dbl=None):
        """the tune cut into single notes, each played by the next instrument — nobody plays it whole"""
        t = t0
        for k, (p, l) in enumerate(notes):
            if p is not None:
                i = insts[k % len(insts)]; self.note(i, t, l * self.spb * 0.8, N(p) + 12 * octs.get(i, 0), vel + random.randint(-3, 3))
                if dbl: j = dbl[k % len(dbl)]; self.note(j, t, l * self.spb * 0.8, N(p) + 12 * octs.get(j, 0) - 12, vel - 10)
            t += l * self.spb
    def voicelead(self, inst, t0, harm, vel=54, start='C5', lo='A4', hi='E5', per=None):
        """long notes that move to the nearest chord tone — a quiet inner voice"""
        per = per or (2 if self.bpb == 4 else self.bpb); prev = N(start)
        for i, ch in enumerate(harm):
            pc = pcs(ch); q = min([q for q in range(N(lo), N(hi) + 1) if q % 12 in pc], key=lambda q: (abs(q - prev), q))
            self.note(inst, t0 + i * per * self.spb, per * self.spb * 0.97, q, vel); prev = q
    # ---- accompaniment patterns
    def oompah(self, bar, chords, vel=54, bass='tuba', comp=('banjo',), drums=1.0, hat=True, kick=True):
        """4/4 cabaret/march: bass root on 1 (fifth on 3 when the chord holds), chords on 2 and 4, brush kit"""
        if len(chords) == 1: chords = [chords[0], chords[0]]
        for h, ch in enumerate(chords):
            r = N(CH[ch][0]); same = h == 1 and chords[0] == chords[1]; t0 = self.T(bar, 2 * h)
            self.note(bass, t0, self.spb * 0.8, (r + 7 if r + 7 <= N('F2') else r - 5) if same else r, vel + (4 if h == 0 else 0) + random.randint(-2, 2))
            for c in comp:
                for p in CH[ch][1]: self.note(c, t0 + self.spb, 0.16, p, vel - 8 + random.randint(-2, 2))
            if drums > 0:
                if kick: self.drum(t0, KICK, 50 * drums)
                self.drum(t0 + self.spb, SNARE, 40 * drums)
                if hat:
                    for k, v in enumerate([24, 16, 22, 16]): self.drum(t0 + k * self.spb * 0.5, HAT, v * drums, 0.08)
    def waltz(self, bar, chord, vel=50, style='arco', bass=('contra', 'cello'), comp='stac', pizz='pizz'):
        """3/4: bass on 1, two chords on 2 and 3 (style 'pizz' for a lighter waltz)"""
        b, ts = CH[chord]
        if style == 'pizz': self.note(pizz, self.T(bar), self.spb * 0.9, N(b) + 12, vel + 8); self.note(bass[0], self.T(bar), self.spb * 0.6, N(b), vel - 12)
        else: self.note(bass[0], self.T(bar), self.spb * 1.4, N(b), vel + 2); self.note(bass[1], self.T(bar), self.spb * 1.2, N(b) + 12, vel - 2)
        for bt in (1, 2):
            for p in ts: self.note(pizz if style == 'pizz' else comp, self.T(bar, bt), self.spb * 0.5, N(p) + 12, vel - 10 + (2 if bt == 1 else 0))
    def tango(self, bar, chord, vel=58, inst='band', bass='abass'):
        """habanera: dotted-eighth, sixteenth, two eighths per half bar; chords on the strong eighths"""
        r = N(CH[chord][0]) + 12
        for h in (0, 1):
            t0 = self.T(bar, 2 * h)
            for o, d, p in [(0, .7, r), (.75, .22, r), (1.0, .45, r + 7), (1.5, .45, r)]: self.note(bass, t0 + o * self.spb, d * self.spb, p, vel + (8 if o == 0 else 0))
            for o in (0, 1.0):
                for p in CH[chord][1]: self.note(inst, t0 + o * self.spb, 0.22, N(p) + 12, vel - 4 + (8 if o == 0 else 0))
    def harp_arp(self, t0, chord, beats=4, vel=40, step=0.5, inst='harp', octv=1):
        tones = [N(p) + 12 * octv for p in CH[chord][1]]; seq = tones + [tones[1] + 12, tones[2] + 12] if len(tones) == 3 else tones
        for k in range(int(beats / step)): self.note(inst, t0 + k * step * self.spb, 1.0, seq[k % len(seq)], vel)
    # ---- re-cutting: lift [o0, o1) from another score's events and move it by d seconds (keep d a whole number of bars)
    def take(self, other_ev, o0, o1, d, tail=0.25):
        for inst, evs in other_ev.items():
            if inst not in self.ev: continue
            open_ = {}
            for t, kind, data in sorted(evs, key=lambda e: e[0]):
                if kind == 'on': open_.setdefault(data[0], []).append((t, data[1]))
                elif kind == 'off':
                    st = open_.get(data[0])
                    if not st: continue
                    t0, v = st.pop(0)
                    if o0 <= t0 < o1: self.ev[inst].append((t0 + d, 'on', (data[0], v))); self.ev[inst].append((min(t, o1 + tail) + d, 'off', (data[0],)))
                elif o0 <= t < o1: self.ev[inst].append((t + d, kind, data))
        for k, (st, ch, prog) in self.inst.items():
            if ch != 9: self.cc(k, o0 + d, 11, 104); self.cc(k, o0 + d, 1, 0); self.bend(k, o0 + d, 0)
    # ---- export
    def write(self, out_dir):
        os.makedirs(out_dir, exist_ok=True); TPB = 960; TPS = TPB * 2; stems = []
        for st in self.inst.values():
            if st[0] not in stems: stems.append(st[0])
        for stem in stems:
            mid = mido.MidiFile(ticks_per_beat=TPB); meta = mido.MidiTrack(); meta.append(mido.MetaMessage('set_tempo', tempo=500000, time=0)); mid.tracks.append(meta)
            for inst, (st, ch, prog) in self.inst.items():
                if st != stem: continue
                tr = mido.MidiTrack(); evs = [(0.0, 0, mido.Message('program_change', channel=ch, program=prog, time=0))]
                for c, v in [(7, 110), (91, 0), (93, 0)]: evs.append((0.0, 0, mido.Message('control_change', channel=ch, control=c, value=v, time=0)))
                for (tt, kind, data) in self.ev[inst]:
                    if kind == 'on': m = mido.Message('note_on', channel=ch, note=data[0], velocity=data[1], time=0); o = 2
                    elif kind == 'off': m = mido.Message('note_off', channel=ch, note=data[0], velocity=0, time=0); o = 1
                    elif kind == 'cc': m = mido.Message('control_change', channel=ch, control=data[0], value=data[1], time=0); o = 0
                    else: m = mido.Message('pitchwheel', channel=ch, pitch=max(-8192, min(8191, data[0] - 8192)), time=0); o = 0
                    evs.append((max(0.0, tt), o, m))
                evs.sort(key=lambda e: (e[0], e[1])); last = 0
                for tt, _, m in evs: tick = int(round(tt * TPS)); m.time = tick - last; last = tick; tr.append(m)
                mid.tracks.append(tr)
            mid.save(os.path.join(out_dir, f'{stem}.mid'))
        json.dump({'end': self.end, 'bar': self.bar, 'stems': stems}, open(os.path.join(out_dir, 'grid.json'), 'w'))
        print('stems', stems, 'notes', sum(1 for v in self.ev.values() for e in v if e[1] == 'on'), 'end', self.end)
        return stems
