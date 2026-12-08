#!/usr/bin/env python3
"""Pet Rock (1975) audio master:
- uploaded ElevenLabs VO (already -14 LUFS) is the narration
- original, copyright-free 1970s funk bed synthesized from scratch (no samples)
- procedural SFX synced to the 16 beats
- ducking + -14 LUFS / -1.5 dBTP delivery
Writes public/petrock/master.wav and public/petrock/master.mp3."""
import subprocess, wave, numpy as np
from scipy import signal

SR = 48000
DUR = 92.10775
N = int(round(DUR * SR))
rng = np.random.default_rng(1975)

def load_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
                                   '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

def env_ad(n, a, d, curve=3.0):
    t = np.arange(n) / SR
    e = np.clip(t / max(a, 1e-4), 0, 1)
    e *= np.exp(-np.maximum(0, t - a) / max(d, 1e-4))
    return e

def osc(freq, n, kind='sine', phase=0.0):
    t = np.arange(n) / SR
    ph = 2 * np.pi * freq * t + phase
    if kind == 'sine':
        return np.sin(ph)
    if kind == 'saw':
        return 2 * ((ph / (2 * np.pi)) % 1.0) - 1
    if kind == 'square':
        return np.sign(np.sin(ph))
    return np.sin(ph)

def lowpass(x, fc, order=2):
    b, a = signal.butter(order, min(0.99, fc / (SR / 2)), btype='low')
    return signal.lfilter(b, a, x).astype(np.float32)

def highpass(x, fc, order=2):
    b, a = signal.butter(order, min(0.99, fc / (SR / 2)), btype='high')
    return signal.lfilter(b, a, x).astype(np.float32)

def bandpass(x, fc, q=1.0):
    b, a = signal.iirpeak(fc / (SR / 2), q)
    return signal.lfilter(b, a, x).astype(np.float32)

# ---------------------------------------------------------------- music
BPM = 104.0
BEAT = 60.0 / BPM
BAR = 4 * BEAT
LOOP_BARS = 4
LOOP_N = int(round(LOOP_BARS * BAR * SR))
nloops = int(np.ceil(N / LOOP_N)) + 1

def note(name):
    names = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
    p, o = name[:-1], int(name[-1])
    return 440.0 * 2 ** ((names[p] + (o - 4) * 12 - 9) / 12)

# A minor 70s funk: Am7 | Dm7 | G7 | Cmaj7 (one bar each)
CHORDS = [['A3', 'C4', 'E4', 'G4'], ['D3', 'F4', 'A4', 'C5'], ['G3', 'B3', 'D4', 'F4'], ['C4', 'E4', 'G4', 'B4']]
BASS = [
    [('A1', 0.0, 0.45), ('A2', 0.75, 0.2), ('E2', 1.5, 0.35), ('G2', 2.25, 0.2), ('A2', 2.5, 0.55), ('C3', 3.25, 0.2), ('A2', 3.5, 0.35)],
    [('D1', 0.0, 0.45), ('D2', 0.75, 0.2), ('A2', 1.5, 0.35), ('C3', 2.25, 0.2), ('D2', 2.5, 0.55), ('F2', 3.25, 0.2), ('D2', 3.5, 0.35)],
    [('G1', 0.0, 0.45), ('G2', 0.75, 0.2), ('D3', 1.5, 0.35), ('F3', 2.25, 0.2), ('G2', 2.5, 0.55), ('B2', 3.25, 0.2), ('G2', 3.5, 0.35)],
    [('C1', 0.0, 0.45), ('C2', 0.75, 0.2), ('G2', 1.5, 0.35), ('B2', 2.25, 0.2), ('C2', 2.5, 0.55), ('E2', 3.25, 0.2), ('C2', 3.5, 0.35)],
]

def make_music():
    out = np.zeros((nloops * LOOP_N,), dtype=np.float32)
    for bar in range(LOOP_BARS):
        b0 = int(round(bar * BAR * SR))
        # --- drums
        for beat, kick in [(1, True), (2, False), (3, True), (4, False)]:
            pass
        # kick: 1, 2.75, 3.5 (syncopated)
        for kt in [0.0, 1.75, 2.5, 3.75]:
            n = int(0.42 * SR); t = np.arange(n) / SR
            f = 95 * np.exp(-t * 24) + 42
            sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.001, 0.16, 4)
            sig += rng.standard_normal(n).astype(np.float32) * 0.04 * np.exp(-t / 0.02)
            i = b0 + int(round(kt * BEAT * SR))
            out[i:i + n] += (0.55 * sig).astype(np.float32)
        # snare: beats 2 and 4
        for st in [1.0, 3.0]:
            n = int(0.25 * SR); t = np.arange(n) / SR
            noise = rng.standard_normal(n).astype(np.float32)
            sig = highpass(noise, 1200) * env_ad(n, 0.001, 0.075, 2)
            sig += 0.35 * np.sin(2 * np.pi * 185 * t) * env_ad(n, 0.001, 0.05, 3)
            i = b0 + int(round(st * BEAT * SR))
            out[i:i + n] += (0.32 * sig).astype(np.float32)
        # hats: 8ths with swing (offbeat late)
        for k in range(8):
            ht = k * 0.5 + (0.055 if k % 2 else 0.0)
            n = int(0.09 * SR)
            sig = highpass(rng.standard_normal(n).astype(np.float32), 5500) * env_ad(n, 0.001, 0.035, 2)
            i = b0 + int(round(ht * BEAT * SR))
            out[i:i + n] += (0.11 * sig).astype(np.float32)
        # shaker 16ths (very soft)
        for k in range(16):
            ht = k * 0.25 + 0.015
            n = int(0.07 * SR)
            sig = bandpass(rng.standard_normal(n).astype(np.float32), 7500, 1.2) * env_ad(n, 0.001, 0.025, 2)
            i = b0 + int(round(ht * BEAT * SR))
            out[i:i + n] += (0.045 * sig).astype(np.float32)
        # --- bass
        for nm, bt, dur in BASS[bar]:
            n = int(dur * BEAT * SR)
            f = note(nm)
            t = np.arange(n) / SR
            sig = 0.7 * np.sin(2 * np.pi * f * t) + 0.3 * osc(f, n, 'saw')
            sig = lowpass(sig.astype(np.float32), 420, 2)
            sig *= env_ad(n, 0.006, 0.30, 2)
            i = b0 + int(round(bt * BEAT * SR))
            out[i:i + n] += (0.42 * sig).astype(np.float32)
        # --- clavinet chords: short stabs on the "and" of each beat
        chord = CHORDS[bar]
        for bt in [0.5, 1.5, 2.5, 3.5]:
                n = int(0.20 * SR); t = np.arange(n) / SR
                sig = np.zeros(n, dtype=np.float32)
                for nm in chord:
                    f = note(nm)
                    sig += 0.25 * osc(f, n, 'square') + 0.15 * osc(f * 2, n, 'sine')
                sig = bandpass(sig.astype(np.float32), 1200, 0.9)
                sig *= env_ad(n, 0.002, 0.11, 3)
                i = b0 + int(round((bt + 0.03) * BEAT * SR))
                out[i:i + n] += (0.14 * sig).astype(np.float32)
        # --- wah guitar: filtered saw plucks, sparse
        for bt, nm in [(0.25, CHORDS[bar][0]), (1.75, CHORDS[bar][1]), (2.25, CHORDS[bar][2]), (3.25, CHORDS[bar][3])]:
            n = int(0.5 * SR); t = np.arange(n) / SR
            f = note(nm) * 2
            sig = osc(f, n, 'saw') * 0.6 + osc(f * 1.5, n, 'sine') * 0.4
            # wah: sweep the bandpass centre with the envelope
            sig = bandpass(sig.astype(np.float32), 900 + 900 * np.exp(-t / 0.18).mean(), 0.8)
            sig *= env_ad(n, 0.004, 0.22, 2)
            i = b0 + int(round(bt * BEAT * SR))
            out[i:i + n] += (0.10 * sig).astype(np.float32)
        # --- rhodes pad: long, quiet, on bar downbeat
        for nm in CHORDS[bar][1:]:
            n = int(BAR * 0.95 * SR); t = np.arange(n) / SR
            f = note(nm)
            sig = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * 2.01 * t)) * 0.5
            sig *= np.clip(t / 0.08, 0, 1) * np.exp(-t / 2.2)
            i = b0
            out[i:i + n] += (0.035 * sig).astype(np.float32)
    # tile and trim
    m = np.tile(out, nloops)[:N]
    # vinyl crackle
    crack = rng.standard_normal(N).astype(np.float32)
    crack = highpass(crack, 2500) * 0.006
    crack *= (rng.random(N) < 0.0015).astype(np.float32) * 30 + 1.0
    m += crack.astype(np.float32)
    m = lowpass(m, 12000, 2)
    m /= max(1e-6, np.max(np.abs(m)))
    return m.astype(np.float32) * 0.9

music = make_music()

# ---------------------------------------------------------------- SFX
sfx = np.zeros(N, dtype=np.float32)
def add(t, arr, gain=0.5):
    i = int(round(t * SR))
    if i < 0 or i >= N: return
    j = min(N, i + len(arr))
    sfx[i:j] += (arr[:j - i] * gain).astype(np.float32)

def thud(dur=0.35, f0=90):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 * np.exp(-t * 18) + 35
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.001, 0.12, 3)
    sig += rng.standard_normal(n).astype(np.float32) * 0.12 * env_ad(n, 0.001, 0.018, 2)
    return sig.astype(np.float32)

def ding(dur=0.7, f=1568):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f * t) * 0.6 + np.sin(2 * np.pi * f * 2.01 * t) * 0.3 + np.sin(2 * np.pi * f * 3.02 * t) * 0.1
    return (sig * env_ad(n, 0.001, 0.22, 2)).astype(np.float32)

def coin(dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.sin(2 * np.pi * 2480 * t) * 0.5 + np.sin(2 * np.pi * 3720 * t) * 0.3 + np.sin(2 * np.pi * 5100 * t) * 0.2
    return (sig * env_ad(n, 0.001, 0.10, 2)).astype(np.float32)

def cash(dur=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for k, f in enumerate([1320, 1760, 2640, 3520]):
        sig += np.sin(2 * np.pi * f * t + k) * np.exp(-t / (0.12 + k * 0.05)) * 0.25
    sig += np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.05) * 0.4
    return (sig * np.clip(t / 0.002, 0, 1)).astype(np.float32)

def whoosh(dur=0.45):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sig = bandpass(noise, 1100, 0.7) * np.sin(np.pi * t / dur) ** 1.4
    return sig.astype(np.float32)

def paper(dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sig = highpass(noise, 1800) * (np.sin(np.pi * t / dur) ** 2)
    return (sig * 0.5).astype(np.float32)

def tape(dur=0.4):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sig = bandpass(noise, 3200, 0.6) * (np.sin(np.pi * t / dur) ** 1.2)
    return (sig * 0.7).astype(np.float32)

def click(dur=0.08):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = highpass(rng.standard_normal(n).astype(np.float32), 3000) * env_ad(n, 0.0005, 0.008, 2)
    return (sig * 1.4).astype(np.float32)

def sparkle(dur=1.1):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for k, f in enumerate([2093, 2637, 3136, 4186]):
        sig += np.sin(2 * np.pi * f * t) * np.exp(-t / (0.18 + k * 0.1)) * 0.18
    return sig.astype(np.float32)

# Beat-synced SFX
add(1.1, thud(0.35, 80), 0.30)          # box placed on desk
add(2.4, tape(0.28), 0.18)
add(6.7, cash(0.8), 0.16)               # "four dollars"
add(9.3, paper(0.3), 0.10)
add(14.6, click(0.06), 0.25)            # pet bowl
add(15.5, click(0.06), 0.20)
add(16.4, thud(0.22, 120), 0.16)
add(20.2, ding(0.8), 0.17)              # idea bulb
add(26.5, sparkle(0.8), 0.08)
add(32.2, coin(0.3), 0.20)              # one cent
add(33.4, coin(0.3), 0.18)
add(34.2, coin(0.3), 0.15)
add(35.7, paper(0.4), 0.14)             # cardboard
add(37.3, tape(0.35), 0.16)
add(38.4, click(0.07), 0.20)            # hole punch
add(39.8, click(0.07), 0.16)
add(42.7, paper(0.4), 0.16)             # manual page
add(46.9, click(0.07), 0.18)            # training clicker
add(48.8, click(0.07), 0.16)
add(50.4, paper(0.25), 0.12)
add(52.2, thud(0.22, 70), 0.14)         # rock plays dead
add(54.0, cash(0.8), 0.18)              # $3.95
add(58.7, paper(0.35), 0.10)
add(62.6, whoosh(0.5), 0.12)            # "Ternyata?"
add(63.6, thud(0.3, 75), 0.20)          # boom
add(65.0, cash(0.9), 0.16)
add(68.1, coin(0.3), 0.15)
add(69.5, coin(0.3), 0.15)
add(70.8, coin(0.3), 0.15)
add(72.7, cash(0.9), 0.18)
add(74.6, sparkle(1.2), 0.14)           # rich
add(76.2, cash(0.9), 0.14)
add(80.6, paper(0.35), 0.12)
add(82.5, ding(0.7, 1318), 0.12)
add(85.9, thud(0.3, 70), 0.16)
add(88.8, cash(0.9), 0.18)
add(91.2, ding(0.8, 1760), 0.12)

# Whooshes at beat cuts
for t in [9.121, 14.555, 19.289, 26.39, 32.026, 35.625, 41.634, 46.786, 53.914,
          58.599, 63.589, 68.076, 74.589, 80.537, 85.851]:
    add(max(0, t - 0.12), whoosh(0.4), 0.055)

# ---------------------------------------------------------------- mix
vo = load_mono('public/petrock/voice.wav')
# DC / rumble cleanup on the voice
vo = highpass(vo, 65, 2)
vo = vo / max(1e-6, np.max(np.abs(vo))) * 0.92

# voice activity -> smooth duck envelope (music -9 dB under speech)
win = int(0.05 * SR)
rms = np.sqrt(np.convolve(vo * vo, np.ones(win) / win, mode='same')).astype(np.float32)
act = np.clip(rms / 0.03, 0, 1)
# attack 20 ms, release 350 ms
duck = np.zeros(N, dtype=np.float32)
a = np.exp(-1.0 / (0.02 * SR)); r = np.exp(-1.0 / (0.35 * SR))
for i in range(N):
    target = 1.0 - 0.80 * act[i]
    coeff = a if target < duck[i] else r
    duck[i] = target * (1 - coeff) + duck[i] * coeff if i else target
# pad the first sample
duck[0] = 1.0
# music fades in/out
fade = np.ones(N, dtype=np.float32)
fade[:int(0.8 * SR)] = np.linspace(0, 1, int(0.8 * SR))
fade[-int(1.2 * SR):] = np.linspace(1, 0, int(1.2 * SR))
music = music * duck * fade * 0.50
sfx = sfx * 0.85

mix = vo + music + sfx
peak = np.max(np.abs(mix))
if peak > 0.98:
    mix *= 0.98 / peak
# write 16-bit wav
wav = np.clip(mix, -1, 1)
pcm = (wav * 32767).astype(np.int16)
with wave.open('/tmp/petrock_mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/petrock_mix.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', 'public/petrock/master.wav'
])
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', 'public/petrock/master.wav',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/petrock/master.mp3'
])
print('master.wav + master.mp3 written', DUR, 's')
