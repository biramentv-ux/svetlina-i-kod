# DJ Production Audio Workbench

Local tests only. Run `node --test labs/dj-production/*.test.mjs`. The test transpiles the pure TypeScript audio-format helpers with the installed TypeScript compiler and validates MIDI SMF structure, WAV PCM header, timing, swing, crossfade, music theory and JSON import validation. Browser audio rendering requires browser E2E/smoke testing separately; this suite does **not** claim it has listened to audio or opened a commercial DAW.
