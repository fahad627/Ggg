from array import array
from math import exp, sin, tau
from pathlib import Path
from wave import open as wave_open

RATE = 22_050
DESTINATION = Path(__file__).resolve().parents[1] / "ios" / "BetweenUs"
CHORDS = {"chime": (440, 554, 659), "finish": (392, 494, 587, 784)}

for name, chord in CHORDS.items():
    samples = array("h")
    for frame in range(int(RATE * 0.7)):
        t = frame / RATE
        value = 0
        for index, frequency in enumerate(chord):
            note = t - index * 0.065
            if note >= 0:
                envelope = min(note / 0.031, 1) * exp(-note * 11)
                value += sin(tau * frequency * note) * envelope * 4300
        samples.append(round(value))
    with wave_open(str(DESTINATION / f"{name}.wav"), "wb") as sound:
        sound.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        sound.writeframes(samples.tobytes())
