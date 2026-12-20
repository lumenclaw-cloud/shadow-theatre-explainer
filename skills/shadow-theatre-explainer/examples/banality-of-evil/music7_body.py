
# ================================================================ I — the glass booth (22–48)
line('clar', T(11), bars(TB, 0, 2), 68, leg=0.97)
for i, ch in enumerate(HB[:4]):
    t0 = T(11, 2 * i); hold('harm', t0, 2 * SPB * 0.98, VO[ch][1], 34); note('abass', t0, SPB * 0.9, N(VO[ch][0]) + 12, 48)
    for k, p in enumerate(VO[ch][1] + [P(VO[ch][1][1]) + 12]): note('harp', t0 + k * SPB * 0.5, 1.0, P(p) + 12, 32)
# the timetable
for k in range(int((30.4 - 26.4) / (SPB / 2))):
    t0 = 26.4 + k * SPB / 2; dr(t0, SNARE, 26 + (10 if k % 2 == 0 else 0), 0.06)
    note('tuba', t0, SPB * 0.4, 'A1' if (k // 4) % 2 == 0 else 'E2', 46 + (8 if k % 4 == 0 else 0))
line('tpt', T(13), bars(TA, 4, 6), 78, leg=0.85)
for t0 in (27.0, 28.0, 29.0, 29.5): dr(t0, KICK, 96); dr(t0, WBH, 60); note('grand', t0, 0.2, 'A1', 70)
# the monster, and its deflation
roll('timp', 30.4, 31.0, 'A1', 40, 100, 0.05)
for i, ps in [('tuba', ['A1']), ('tbn', ['A2', 'D#3']), ('bsn', ['A#2']), ('horn', ['A3', 'D#4']), ('harm', ['A2', 'A#2', 'D#3', 'A3']), ('grand', ['A0', 'A1', 'D#2'])]:
    for p in ps: note(i, 31.0, 2.9, p, 96 if i != 'harm' else 74)
roll('timp', 31.1, 33.9, 'A1', 60, 84, 0.07); dr(31.0, CRASH, 90, 2.0)
for i, o in [('tuba', -2), ('tbn', -1), ('bsn', -1)]: line(i, 32.0, [('E4', .5), ('E4', .5), ('E4', .5), ('F4', .5)], 100, octv=o, leg=0.8)
for t0 in (32.0, 32.5, 33.0, 33.5): dr(t0, KICK, 100)
for k, p in enumerate(['A#4', 'A4', 'G#4']): note('tpt', 34.0 + k * 0.24, 0.22, p, 80)
note('tpt', 34.72, 0.9, 'G4', 82); bendline('tpt', 34.8, 35.5, 0, -1.0); bend('tpt', 35.7, 8192)
for k in range(10): cc('tpt', 34.8 + k * 0.07, 11, 100 - (k % 2) * 30 - k * 4)
cc('tpt', 35.8, 11, 104)
# the little man, his officialese
line('cel', 35.5, [('E6', .5), ('E6', .5), ('E6', .5), ('F6', .5)], 50, leg=0.6)
line('bsn', T(18), TA[0], 64, leg=0.55); band(18, ['Am', 'Am'], vel=42, comp=('harm',), drums=0.6)
for i in range(10): note('xylo', 35.8 + i * 0.22, 0.12, random.choice(['A5', 'C6', 'D6', 'E6', 'G6']), 44)
# the puppet march
for b in (19, 20):
    band(b, HA[8 + 2 * (b - 19): 8 + 2 * (b - 19) + 2], vel=60, comp=('banjo', 'piano'), drums=1.1)
    for k in range(8): dr(T(b, k * 0.5), SNARE, 30 + (14 if k % 2 == 0 else 0), 0.06)
line('tpt', T(19), bars(TA, 4, 6), 80, leg=0.7); line('asax', T(19), bars(TA, 4, 6), 60, octv=-1, leg=0.7)
# the typewriter, the verdict
hold('harm', 42.4, 1.6, ['A2', 'E3', 'A3'], 32)
line('grand', T(22), bars(TB, 6, 8), 62, leg=0.95)
for i, ch in enumerate(HB[12:16]):
    t0 = T(22, 2 * i); hold('harm', t0, 2 * SPB * 0.98, VO[ch][1], 34); note('abass', t0, SPB * 0.9, N(VO[ch][0]) + 12, 46)
for k, p in enumerate(['A3', 'C4', 'E4', 'A4', 'C5', 'E5']): note('harp', 47.0 + k * 0.07, 1.2, p, 40)

# ================================================================ II — the myth of obedience (48–98)
for k in range(int((55.6 - 48.2) / SPB)): dr(48.2 + k * SPB, WBL, 30, 0.08)
for k in range(int((52.6 - 48.4) / (SPB / 2))): note('cel', 48.4 + k * SPB / 2, 0.2, 'A5' if k % 2 == 0 else 'E5', 30)
hold('harm', 48.4, 4.2, ['A2', 'E3', 'A3'], 34)
SWA = [49.4 + i * 0.22 for i in range(10)] + [52.8 + i * 0.14 for i in range(20)]
for i, t0 in enumerate(SWA): note('xylo', t0, 0.12, N('A4') + i, 50 + i); note('grand', t0, 0.1, N('A2') + (i // 3), 34 + i)
line('tpt', 51.6, [('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5)], 74, leg=0.85)
for k, t0 in enumerate([52.8, 53.6, 54.4, 55.2]):
    line('asax', t0, tp([('E5', .4), ('E5', .4), ('E5', .4), ('F5', .4)], k), 66 + k * 6, leg=0.8)
    note('tuba', t0, 0.75, N('A1') + k, 60 + k * 6); hold('horn', t0, 0.75, [N('A3') + k, N('E4') + k], 40 + k * 8)
roll('kit', 53.6, 55.6, SNARE, 24, 80, 0.06)
# sixty-five per cent; then the crack
hold('harm', 56.4, 4.2, ['A2', 'E3', 'G#3', 'C4'], 46); hold('horn', 56.4, 4.2, ['A2', 'E3'], 36); note('tuba', 56.4, 4.2, 'A1', 40)
for k in range(26): note('grand', 56.7 + k * 0.065, 0.12, random.choice(['A2', 'C3', 'E3', 'G#3']), 44 + random.randint(0, 14))
hold('grand', 60.8, 1.6, ['A0', 'A#0', 'E1', 'A#1'], 92); dr(60.8, CRASH, 80, 1.2); dr(60.8, KICK, 100)
hold('harm', 61.0, 3.2, ['A2', 'D#3'], 40); roll('timp', 62.0, 64.2, 'A1', 30, 64, 0.08)
# Buenos Aires, 1957: a slow tango, and the tune turns proud
for b, ch in [(32, 'Am'), (33, 'Am'), (34, 'Dm'), (35, 'E7')]: tango(b, ch, 48)
line('bsn', T(32, 2), bars(TA, 0, 1), 54, octv=-1, leg=0.85)
MAJ = lambda notes: [((P(p) + (1 if P(p) % 12 in (0, 5, 7) else 0)) if p else None, l) for p, l in notes]
for i, o, v in [('tbn', -1, 84), ('tuba', -2, 76), ('horn', -1, 64), ('tptO', 0, 70)]: line(i, 68.5, MAJ(TA[0]), v, octv=o, leg=0.9)
dr(68.5, CRASH, 70, 1.5); dr(68.5, KICK, 90)
for t0 in (69.5, 70.0, 70.5): dr(t0, KICK, 70)
# he holds his own strings
line('mbox', 72.4, [(P(p) + 12 if p else None, l) for p, l in TA[0]], 54, leg=0.9)
hold('tbn', 74.6, 0.8, ['D#2', 'A2'], 90); hold('tuba', 74.6, 0.8, ['D#1'], 86); hold('grand', 74.6, 0.6, ['A0', 'D#1'], 88); dr(74.6, KICK, 96)
line('mbox', 75.0, [('F6', .5), ('E6', .5), ('D#6', .5), ('E6', 1)], 44, leg=0.9)
# the archive: a walking bass, a search
for k, p in enumerate(['A2', 'C3', 'E3', 'G3', 'A3', 'G3', 'E3', 'C3']): note('abass', 76.4 + k * 0.5, 0.45, p, 54)
for k in range(8): dr(76.4 + k * 0.5, HAT, 22, 0.08)
for t0 in (76.4, 78.4): hold('piano', t0, 0.3, ['E4', 'A4', 'B4'], 40)
for k in range(6): note('cel', 78.0 + k * 0.3, 0.3, random.choice(['E6', 'G6', 'B6']), 30)
# "you have no other choice": the hardest order — and he stands up
hold('harm', 80.4, 1.4, ['A2', 'E3'], 34)
line('tpt', 80.8, [('E5', .5), ('E5', .5), ('E5', .5), ('F5', .5)], 92, leg=0.8); dr(80.8, KICK, 80); dr(81.3, KICK, 70)
note('tuba', 82.4, 2.0, 'A1', 34)
line('clar', 83.0, [('G5', .75), ('E5', .25), ('C5', .5), ('E5', 1.0)], 54, leg=0.95)
# "the experiment requires that you continue": the cause — and the tune becomes beautiful
hold('harm', 84.8, 3.2, ['A3', 'C#4', 'E4'], 40); hold('horn', 84.8, 3.2, ['A2', 'E3', 'C#4'], 40)
for k in range(8): note('cel', 85.0 + k * 0.18, 0.5, random.choice(['A6', 'C#7', 'E6', 'E7']), 30)
SWB = [86.2 + i * 0.11 for i in range(20)]
for i, t0 in enumerate(SWB): note('xylo', t0, 0.1, N('C#5') + i, 44 + i)
for b in (43, 44, 45): band(b, ['A', 'A'] if b == 43 else (['D', 'E'] if b == 44 else ['A', 'E']), vel=48, comp=('banjo',), drums=0.7)
line('clar', T(43), MAJ(bars(TA, 0, 2)), 64); below(MAJ(bars(TA, 0, 2)), T(43), ['A', 'A', 'D', 'D'], 'tpt', 56)
line('tpt', T(45), MAJ(bars(TA, 2, 3)), 70)
# the parade of the righteous
for b in range(46, 49): band(b, [['A', 'A'], ['D', 'D'], ['E', 'E']][b - 46], vel=62, comp=('banjo', 'piano'), drums=1.2)
for b in range(46, 49):
    for k in range(8): dr(T(b, k * 0.5), SNARE, 34 + (16 if k % 2 == 0 else 0), 0.06)
dr(92.4, CRASH, 90, 1.5)
line('tptO', T(46), MAJ(bars(TA, 4, 7)), 84, leg=0.85); line('asax', T(46), MAJ(bars(TA, 4, 7)), 64, octv=-1, leg=0.85); below(MAJ(bars(TA, 4, 7)), T(46), ['A', 'A', 'D', 'D', 'E', 'E'], 'clar', 60)
for i, ps in [('tuba', ['A1']), ('tbn', ['A2', 'E3']), ('horn', ['A3', 'C#4', 'E4']), ('banjo', ['A3', 'C#4', 'E4']), ('grand', ['A1', 'A2', 'E3', 'A3'])]:
    for p in ps: note(i, 97.0, 0.6, p, 96)
dr(97.0, CRASH, 96, 0.8); dr(97.0, KICK, 110)

# ================================================================ III — bread and the polis (98–124)
for b, chs in [(49, ['Am', 'Am']), (50, ['F', 'F']), (51, ['Dm', 'Dm']), (52, ['E7', 'E7'])]:
    for h, ch in enumerate(chs):
        for k, p in enumerate(VO[ch][1] * 2): note('harp', T(b, 2 * h) + k * SPB / 3, 0.9, P(p) + (12 if k >= 3 else 0) + 12, 38)
line('clar', T(49), bars(TB, 4, 8), 62, leg=0.96)
for i, ch in enumerate(HB[8:16]): hold('harm', T(49, 2 * i), 0.98, VO[ch][1], 26)
# underneath: the weight
for k in range(int((110.6 - 106.4) / SPB)):
    t0 = 106.4 + k * SPB; note('tuba', t0, 0.4, 'A1', 62 if k % 2 == 0 else 50); note('bsn', t0, 0.4, 'A2', 48); note('abass', t0, 0.4, 'A1', 50)
    if k % 2: dr(t0, SIDE, 44, 0.08)
hold('grand', 106.4, 1.0, ['A0', 'E1'], 70)
# the hungry
line('bsn', 110.6, [(p, l * 2) for p, l in TA[0]], 58, leg=0.9)
for k in range(4): note('abass', 110.6 + k * 2.0, 0.5, 'A1', 44)
hold('harm', 110.6, 8.0, ['A2', 'E3'], 22)
# a table with bread on it
line('clar', T(59), bars(TB, 4, 7), 62, leg=0.97)
for i, ch in enumerate(HB[8:14]): hold('harm', T(59, 2 * i), 0.98, VO[ch][1], 32); note('abass', T(59, 2 * i), 0.4, N(VO[ch][0]) + 12, 42)
for k, p in enumerate(['F3', 'A3', 'C4', 'F4', 'A4']): note('harp', 119.0 + k * 0.08, 1.6, p, 38)

# ================================================================ IV — the pause (124–166)
line('piano', T(62), bars(TA, 0, 2), 64, leg=0.85); line('piano', T(62), bars(TA, 0, 2), 48, octv=-1, leg=0.85)
for b in (62, 63): oom(b, HA[2 * (b - 62): 2 * (b - 62) + 2], 48, 'abass'); [dr(T(b, k), SNARE if k % 2 else KICK, 32, 0.1) for k in range(4)]; [dr(T(b, k * 0.5), HAT, 16, 0.08) for k in range(8)]
for m in range(9): note('glock', 124.3 + m * 0.18, 0.5, ['A5', 'C6', 'E6', 'G6', 'A6', 'E6', 'C6', 'A5', 'E6'][m], 32)
# one: stop. the push — and then nothing
band(64, ['E7', 'E7'], vel=62, comp=('banjo', 'piano'), drums=1.2)
line('tpt', T(64), TA[2], 82, leg=0.8)
for k in range(4): dr(T(64, k * 0.5) + 0.0, SNARE, 40, 0.06)
note('tpt', 130.0, 0.5, 'E5', 82); note('tuba', 130.0, 0.5, 'E2', 60); dr(130.0, KICK, 70)
note('harm', 130.6, 1.8, 'A3', 18)
line('clar', 132.4, bars(TB, 0, 2), 60, leg=0.97)
for i, ch in enumerate(HB[:4]): hold('harm', 132.4 + i, 0.98, VO[ch][1], 26)
for k, p in enumerate(['C4', 'E4', 'G4', 'C5']): note('harp', 133.2 + k * 0.1, 1.6, p, 34)
# two: the words — an office tick; then people
for k in range(int((140.8 - 136.4) / 0.25)): note('xylo', 136.4 + k * 0.25, 0.06, 'E5' if k % 4 else 'A5', 30)
for k in range(8): note('abass', 136.4 + k * 0.5, 0.2, 'A2' if k % 2 == 0 else 'E2', 40)
for i, p in enumerate(['A3', 'C#4', 'E4', 'A4', 'C#5']): note('harp', 140.8 + i * 0.5, 2.0, p, 44); note('cel', 140.8 + i * 0.5, 0.6, P(p) + 24, 26)
hold('harm', 141.0, 3.6, ['A3', 'C#4', 'E4'], 30)
# three: an inch — two voices, gently
line('clar', T(72), bars(TB, 0, 4), 60, leg=0.97); below(bars(TB, 0, 4), T(72), HB[:8], 'bsn', 50, octv=-1)
for i, ch in enumerate(HB[:8]): note('abass', T(72, 2 * i), 0.4, N(VO[ch][0]) + 12, 38)
for k, p in enumerate(['E4', 'G#4', 'B4', 'E5']): note('harp', 149.6 + k * 0.08, 1.4, p, 40)
# four: everyone nods; one voice does not
for k in range(int((165.8 - 153.0) / SPB)): t0 = 153.0 + k * SPB; dr(t0, KICK, 56); note('tuba', t0, 0.3, N(VO[HA[(k // 2) % 16]][0]), 46)
line('tbn', 153.0, bars(TA, 0, 6), 60, leg=0.55, stac=0.3); below(bars(TA, 0, 6), 153.0, HA[:12], 'bsn', 52, octv=-1)
for t0, p, d in [(157.0, 'A4', 2.0), (159.0, 'G#4', 2.0)]: note('clar', t0, d * 0.98, p, 54)
line('clar', 161.0, bars(TB, 4, 6), 68, leg=0.97)

# ================================================================ coda — the same window (166–196)
for b in (83, 84): band(b, HA[2 * (b - 83): 2 * (b - 83) + 2], vel=54)
line('tpt', T(83), bars(TA, 0, 2), 82, leg=0.9)
note('tpt', 170.0, 0.24, 'B4', 80); note('tpt', 170.25, 0.15, 'C5', 80)
note('tuba', 170.0, 0.3, 'E2', 58); hold('banjo', 170.25, 0.1, VO['E7'][1], 46); dr(170.0, KICK, 52)
line('clar', 171.6, [('E5', 1), ('E5', 1), ('E5', 1), ('F5', 3)], 54, leg=0.95)
line('bsn', 174.2, [('D3', 1), ('C3', 1), ('B2', 2)], 48, leg=0.95)
hold('harm', 174.2, 3.4, ['A2', 'E3', 'A3'], 26)
line('grand', T(89), to_amaj(bars(TB, 0, 2)), 56, leg=0.97)
for i, ch in enumerate(['A', 'A', 'E7', 'E7']): hold('harm', T(89, 2 * i), 0.98, VO[ch][1], 28)
note('clar', 180.8, 1.0, 'C#6', 40)
for b in range(91, 94): band(b, HA[2 * (b - 91): 2 * (b - 91) + 2], vel=42, drums=0.6, comp=('banjo',) if b < 93 else ())
for t0 in range(183, 189): dr(float(t0), KICK, 58, 0.15)
line('tpt', T(91), bars(TA, 0, 3)[:-2], 60, leg=0.88)
voicelead('clar', T(91), HA[:6], 52, start='C5')
for t0, p in zip([186.2, 186.7, 187.2, 187.7, 188.2], ['A4', 'C#5', 'E5', 'A5', 'C#6']): note('harp', t0, 2.2, p, 46); note('cel', t0, 0.8, P(p) + 12, 28)
line('clar', 188.0, to_amaj(TB[0]), 58, leg=0.97); hold('harm', 188.0, 2.4, ['A3', 'C#4', 'E4'], 30)
hold('bsn', 190.4, 4.6, ['A2', 'E3'], 48); note('clar', 190.4, 4.6, 'A4', 48); hold('harm', 190.4, 4.6, ['A3', 'E4'], 28)
note('harp', 190.4, 4.0, 'E5', 40); note('harp', 190.45, 4.0, 'A5', 36); note('abass', 190.4, 3.6, 'A1', 42)
for i in ('bsn', 'clar', 'harm', 'harp', 'abass'): ramp(i, 192.0, 195.6, 104, 0, steps=24)

