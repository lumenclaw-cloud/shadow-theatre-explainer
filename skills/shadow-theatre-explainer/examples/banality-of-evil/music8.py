"""《平庸之恶》 score v3 — the same band, re-cut to the new structure.
Each scene's music is lifted from the score it was written for and moved by the same whole number of bars as the picture,
so every cue still lands on its beat; the coda is new."""
import os, json, random
HERE = os.path.dirname(os.path.abspath(__file__))
def grab(path):
    src = open(os.path.join(HERE, path)).read(); src = src[:src.index('# ---------------------------------------------------------------- write stems')]
    ns = {'__file__': os.path.join(HERE, path)}; exec(src, ns); return ns['EV']
M5, M6 = grab('music6.py'), grab('music7.py')
exec(open(os.path.join(HERE, 'music7_head.py')).read().split('# ================================================================ hook (0–22)')[0])
OUT = os.path.join(HERE, 'audio8'); os.makedirs(OUT, exist_ok=True)
END = 202.0; ACT = {1: dict(start=0.0, spb=SPB, beats=int(END / SPB))}; TAIL_START = END
EV = {k: [] for k in INST}
def chunk(SRC, o0, o1, d, tail=0.25):
    for inst, evs in SRC.items():
        evs = sorted(evs, key=lambda e: e[0]); open_ = {}
        for t, kind, data in evs:
            if kind == 'on':
                open_.setdefault(data[0], []).append((t, data[1]))
            elif kind == 'off':
                st = open_.get(data[0]);
                if not st: continue
                t0, v = st.pop(0)
                if o0 <= t0 < o1: EV[inst].append((t0 + d, 'on', (data[0], v))); EV[inst].append((min(t, o1 + tail) + d, 'off', (data[0],)))
            elif o0 <= t < o1: EV[inst].append((t + d, kind, data))
    for inst in INST:
        if inst != 'kit': cc(inst, o0 + d, 11, 104); cc(inst, o0 + d, 1, 0); bend(inst, o0 + d, 8192)
chunk(M6, 0.0, 22.2, 0)                 # hook and title
chunk(M5, 104.2, 129.7, -82)            # I   · the everyday: foxtrot, forwarding, the nodding meeting, the window, pass-the-buck, nobody at the top
for t0 in (48.0, 49.0, 50.0, 51.0): dr(t0, WBH, 38, 0.08)
note('harm', 47.6, 4.4, 'E6', 20); note('tuba', 48.0, 4.0, 'A1', 22)
chunk(M5, 26.0, 30.0, 26)               # II  · Arendt's theme names it
for k, p in enumerate(['A3', 'C4', 'E4', 'A4', 'C5', 'E5', 'A5']): note('harp', 56.0 + k * 0.14, 1.6, p, 34)
hold('harm', 56.0, 2.0, ['A3', 'C4', 'E4'], 28)
chunk(M5, 60.0, 69.0, -2)               #       ordinary men; one voice, no inner voice
chunk(M5, 93.9, 104.2, -26)             #       the deed sliced thin; the assembly line
chunk(M6, 48.2, 55.7, 30)               #       the laboratory, one note per switch
chunk(M5, 85.7, 93.7, 0)                #       the hocket: no one plays the tune whole
chunk(M5, 129.7, 134.2, -36)            #       the tango of Nobody
chunk(M6, 22.0, 48.4, 76)               # III · Jerusalem: Arendt, the timetable, the monster and its deflation, the puppet march, the typewriter
chunk(M6, 64.0, 76.4, 60)               # IV  · the tapes (the tune turns proud), the man who holds his own strings
chunk(M6, 80.4, 92.0, 56)               #       "no other choice" — he stands; "the experiment requires" — the tune becomes beautiful
chunk(M6, 102.0, 114.0, 46)             #       the polis, the weight beneath it, the hungry man
chunk(M6, 166.0, 182.0, -6)             # coda · the same window; it stops mid-phrase; "… wait."; the note
# ---- the machine again, quieter; a few lights go warm; one question
for b in range(88, 92): band(b, HA[2 * (b - 88): 2 * (b - 88) + 2], vel=42, drums=0.6)
line('tpt', T(88), bars(TA, 0, 4), 58, leg=0.88)
voicelead('clar', T(88), HA[:8], 48, start='C5')
band(92, ['Am', 'Am'], vel=46, drums=0.7); band(93, ['Dm', 'Dm'], vel=44, drums=0.6)
line('tpt', T(92), TA[0], 76, leg=0.9); line('tpt', T(93), TA[1], 64, leg=0.9)
oom(94, ['E7', 'E7'], 38); hold('banjo', T(94, 1), 0.12, VO['E7'][1], 38); dr(T(94), KICK, 40)
for t0, p in zip([189.0, 189.5, 190.0, 190.5, 191.0], ['A4', 'C#5', 'E5', 'A5', 'C#6']): note('harp', t0, 2.2, p, 46); note('cel', t0, 0.8, P(p) + 12, 26)
hold('harm', 189.0, 3.2, ['A3', 'C#4', 'E4'], 30); note('clar', 189.0, 3.1, 'E5', 44)
note('tuba', 192.6, 3.8, 'A1', 34); note('bsn', 192.6, 3.8, 'A2', 40)
line('clar', 192.8, [('E5', 1.5), ('E5', 1.5), ('E5', 1.5), ('F5', 2.5)], 54, leg=0.96)
hold('bsn', 196.6, 5.0, ['A2', 'E3'], 46); note('clar', 196.6, 5.0, 'A4', 46); hold('harm', 196.6, 5.0, ['A3', 'E4'], 26)
note('harp', 196.6, 4.5, 'E5', 38); note('harp', 196.65, 4.5, 'A5', 34); note('abass', 196.6, 4.0, 'A1', 40)
for i in ('bsn', 'clar', 'harm', 'harp', 'abass'): ramp(i, 198.6, 201.8, 104, 0, steps=24)
# ---------------------------------------------------------------- write stems
TPB = 960; TPS = TPB * 2
def write_stem(stem):
    mid = mido.MidiFile(ticks_per_beat=TPB); meta = mido.MidiTrack(); meta.append(mido.MetaMessage('set_tempo', tempo=500000, time=0)); mid.tracks.append(meta)
    for inst, (st, ch, prog) in INST.items():
        if st != stem: continue
        tr = mido.MidiTrack(); evs = []
        if prog is not None: evs.append((0.0, 0, mido.Message('program_change', channel=ch, program=prog, time=0)))
        for c, v in [(7, 110), (91, 0), (93, 0)]: evs.append((0.0, 0, mido.Message('control_change', channel=ch, control=c, value=v, time=0)))
        for (tt, kind, data) in EV[inst]:
            if kind == 'on': m = mido.Message('note_on', channel=ch, note=data[0], velocity=data[1], time=0); o = 2
            elif kind == 'off': m = mido.Message('note_off', channel=ch, note=data[0], velocity=0, time=0); o = 1
            elif kind == 'cc': m = mido.Message('control_change', channel=ch, control=data[0], value=data[1], time=0); o = 0
            else: m = mido.Message('pitchwheel', channel=ch, pitch=max(-8192, min(8191, data[0] - 8192)), time=0); o = 0
            evs.append((max(0.0, tt), o, m))
        evs.sort(key=lambda e: (e[0], e[1])); last = 0
        for tt, _, m in evs:
            tick = int(round(tt * TPS)); m.time = tick - last; last = tick; tr.append(m)
        mid.tracks.append(tr)
    p = os.path.join(OUT, f'{stem}.mid'); mid.save(p); return p
STEMS = ['lead', 'keys', 'bass', 'color', 'brass', 'perc']
for s in STEMS: write_stem(s)
json.dump({'acts': {1: ACT[1]}, 'tail_start': TAIL_START, 'end': END, 'bar': BPB * SPB, 'stems': STEMS}, open(os.path.join(OUT, 'grid.json'), 'w'))
print('end', END, 'notes', sum(len(v) for v in EV.values()) // 2)
