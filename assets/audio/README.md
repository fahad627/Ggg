# A World for Two

An original 48-second synthesized ambient arrangement for Between Us, created without third-party recordings or samples. Music is optional and off by default. It pauses when the app or page becomes inactive.

Rebuild with `python scripts/build-ambience.py` (Python and FFmpeg). The source produces a mono 64 kbps MP3 with faded loop boundaries and a measured synthesis peak below 0.26; application playback uses a quiet 0.28 volume. On iOS it uses the ambient audio category and respects device sound settings.
