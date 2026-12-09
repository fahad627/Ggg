"""Render Between Us's original, optional ambient score. Requires Python and FFmpeg."""
from pathlib import Path
import array
import math
import subprocess
import tempfile
import wave

RATE = 22050
SECONDS = 48
CHORDS = [(146.832, 220, 293.665), (130.813, 196, 261.626),
          (164.814, 246.942, 329.628), (146.832, 220, 293.665)]
output = Path(__file__).resolve().parent.parent / 'assets/audio/a-world-for-two.mp3'
samples = array.array('h')
peak = 0
for index in range(RATE * SECONDS):
    t = index / RATE
    chord = int(t // 12)
    position = (t % 12) / 12
    blend = min(1, position / 0.14)
    blend = 0.5 - 0.5 * math.cos(blend * math.pi)
    value = 0
    for frequencies, weight in [(CHORDS[(chord - 1) % 4], 1 - blend), (CHORDS[chord], blend)]:
        for voice, frequency in enumerate(frequencies):
            phase = 2 * math.pi * frequency * t
            value += weight * (math.sin(phase) + 0.12 * math.sin(phase * 2) + 0.035 * math.sin(phase * 3)) / 3
    edge = min(1, t / 1.5, (SECONDS - t) / 1.5)
    envelope = math.sin(edge * math.pi / 2) ** 2
    value *= 0.26 * envelope * (0.86 + 0.14 * math.sin(2 * math.pi * t / 17))
    peak = max(peak, abs(value))
    samples.append(round(max(-1, min(1, value)) * 32767))
assert peak < 0.9
with tempfile.TemporaryDirectory() as folder:
    wav = Path(folder) / 'score.wav'
    with wave.open(str(wav), 'wb') as stream:
        stream.setnchannels(1)
        stream.setsampwidth(2)
        stream.setframerate(RATE)
        stream.writeframes(samples.tobytes())
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(wav),
                    '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '22050',
                    '-metadata', 'title=A World for Two', '-metadata', 'artist=Between Us', str(output)], check=True)
print(f'Original ambient loop: {SECONDS}s, peak {peak:.3f}, {output.stat().st_size} bytes')
