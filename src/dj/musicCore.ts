export const DRUMS = ["kick", "snare", "hat", "clap"] as const;
export type Drum = (typeof DRUMS)[number];
export type Deck = "A" | "B";
export type Pattern = Record<Drum, boolean[]>;
export type Scene = { name: string; bars: 8 | 16 };
export type DJProject = {
  bpm: number;
  swing: number;
  patterns: Record<Deck, Pattern>;
  crossfader: number;
  scenes: Scene[];
};
export const SCENES = ["Интро", "Груув", "Билдъп", "Дроп", "Брейк", "Финален дроп", "Аутро"] as const;
export const NOTE_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"] as const;
export const INTERVALS = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] } as const;
const START_A: Record<Drum, number[]> = {
  kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], clap: [12],
};
const START_B: Record<Drum, number[]> = {
  kick: [0, 6, 8, 11, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], clap: [4, 12],
};
export function defaultPattern(deck: Deck): Pattern {
  const src = deck === "A" ? START_A : START_B;
  return Object.fromEntries(DRUMS.map(d => [d, Array.from({ length: 16 }, (_, i) => src[d].includes(i))])) as Pattern;
}
export function defaultProject(): DJProject {
  return {
    bpm: 124, swing: 0, crossfader: 0,
    patterns: { A: defaultPattern("A"), B: defaultPattern("B") },
    scenes: [
      { name: "Интро", bars: 8 }, { name: "Груув", bars: 16 }, { name: "Билдъп", bars: 8 },
      { name: "Дроп", bars: 16 }, { name: "Брейк", bars: 8 }, { name: "Билдъп", bars: 8 },
      { name: "Финален дроп", bars: 16 }, { name: "Аутро", bars: 8 },
    ],
  };
}
export const clamp = (x: number, min: number, max: number) => Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : min;
export const clampBpm = (bpm: number) => Math.round(clamp(bpm, 50, 200));
export const secondsPerStep = (bpm: number) => 60 / clampBpm(bpm) / 4;
export const barsSeconds = (bpm: number, bars: number) => (60 / clampBpm(bpm)) * 4 * Math.max(0, bars);
export const swingOffset = (step: number, bpm: number, swing: number) => step % 2 ? secondsPerStep(bpm) * clamp(swing, 0, 60) / 100 * 0.75 : 0;
export const crossfadeGains = (x: number): [number, number] => {
  const value = clamp(x, 0, 1);
  return [Math.cos(value * Math.PI / 2), Math.sin(value * Math.PI / 2)];
};
export const noteFrequency = (note: number) => 440 * 2 ** ((note - 69) / 12);
export const gainFromDb = (db: number) => 10 ** (clamp(db, -90, 12) / 20);
export const sumWorstCaseDb = (levels: number[]) =>
  levels.length ? 20 * Math.log10(Math.max(1e-10, levels.reduce((v, db) => v + gainFromDb(db), 0))) : -Infinity;
export const camelot = (root: number, mode: "major" | "minor") => {
  const majors = ["8B", "3B", "10B", "5B", "12B", "7B", "2B", "9B", "4B", "11B", "6B", "1B"];
  const minors = ["5A", "12A", "7A", "2A", "9A", "4A", "11A", "6A", "1A", "8A", "3A", "10A"];
  return (mode === "major" ? majors : minors)[((root % 12) + 12) % 12];
};
export function validateProject(raw: unknown): DJProject {
  if (!raw || typeof raw !== "object") throw new Error("Невалиден проект.");
  const data = raw as Record<string, unknown>;
  if (data.version !== 1) throw new Error("Неподдържана версия.");
  if (!data.patterns || typeof data.patterns !== "object") throw new Error("Липсват патерни.");
  const patterns = data.patterns as Record<string, unknown>;
  const parsed = {} as Record<Deck, Pattern>;
  for (const deck of ["A", "B"] as Deck[]) {
    const found = patterns[deck];
    if (!found || typeof found !== "object") throw new Error("Липсва deck " + deck);
    const rows = found as Record<string, unknown>;
    parsed[deck] = {} as Pattern;
    for (const drum of DRUMS) {
      const row = rows[drum];
      if (!Array.isArray(row) || row.length !== 16 || !row.every(x => typeof x === "boolean")) {
        throw new Error("Невалиден барабанен ред: " + drum);
      }
      parsed[deck][drum] = [...row];
    }
  }
  if (![data.bpm, data.swing, data.crossfader].every(v => typeof v === "number" && Number.isFinite(v))) throw new Error("Невалидни параметри.");
  if ((data.bpm as number) < 50 || (data.bpm as number) > 200 ||
      (data.swing as number) < 0 || (data.swing as number) > 60 ||
      (data.crossfader as number) < 0 || (data.crossfader as number) > 1) throw new Error("Параметър извън обхвата.");
  if (!Array.isArray(data.scenes) || data.scenes.length !== 8) throw new Error("Изискват се точно осем сцени.");
  const scenes = data.scenes.map((item: unknown) => {
    if (!item || typeof item !== "object") throw new Error("Невалидна сцена.");
    const s = item as Record<string, unknown>;
    if (typeof s.name !== "string" || !SCENES.includes(s.name as typeof SCENES[number]) || (s.bars !== 8 && s.bars !== 16)) throw new Error("Невалидни данни за сцена.");
    return { name: s.name, bars: s.bars } as Scene;
  });
  return { bpm: clampBpm(data.bpm as number), swing: Math.round(data.swing as number),
    crossfader: data.crossfader as number, patterns: parsed, scenes };
}
export const exportProject = (p: DJProject) => ({ version: 1, ...p, metadata: { origin: "DYRAXIUM DJ Audio Workbench", content: "original synthetic pattern" } });
function variableInt(value: number): number[] {
  let n = Math.max(0, Math.floor(value));
  const arr = [n & 0x7f];
  while ((n >>= 7) > 0) arr.unshift((n & 0x7f) | 0x80);
  return arr;
}
const bytes32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const bytes16 = (n: number) => [(n >>> 8) & 255, n & 255];
/** Type-0 Standard MIDI File: four bars of GM drum notes on channel 10. */
export function encodeMidi(pattern: Pattern, bpm: number, bars = 4): Uint8Array {
  const tempo = Math.round(60000000 / clampBpm(bpm));
  const events: { tick: number; status: number; note: number; velocity: number; order: number }[] = [];
  const notes: Record<Drum, number> = { kick: 36, snare: 38, hat: 42, clap: 39 };
  const nBars = Math.max(1, Math.min(16, Math.floor(bars)));
  for (let bar = 0; bar < nBars; bar++) for (let step = 0; step < 16; step++) {
    for (const drum of DRUMS) if (pattern[drum]?.[step]) {
      const tick = (bar * 16 + step) * 120;
      events.push({ tick, status: 0x99, note: notes[drum], velocity: 100, order: 1 });
      events.push({ tick: tick + 60, status: 0x89, note: notes[drum], velocity: 0, order: 0 });
    }
  }
  events.sort((a, b) => a.tick - b.tick || a.order - b.order || a.note - b.note);
  const data: number[] = [0x00, 0xff, 0x51, 0x03, (tempo >>> 16) & 255, (tempo >>> 8) & 255, tempo & 255];
  let prev = 0;
  for (const e of events) {
    data.push(...variableInt(e.tick - prev), e.status, e.note, e.velocity);
    prev = e.tick;
  }
  data.push(...variableInt(nBars * 16 * 120 - prev), 0xff, 0x2f, 0x00);
  return Uint8Array.from([
    0x4d, 0x54, 0x68, 0x64, ...bytes32(6), ...bytes16(0), ...bytes16(1), ...bytes16(480),
    0x4d, 0x54, 0x72, 0x6b, ...bytes32(data.length), ...data,
  ]);
}
/** Mono 16-bit little-endian PCM WAV. No normalization: clipping is prevented by clamp. */
export function encodeWav(samples: Float32Array, sampleRate: number): Uint8Array {
  const rate = Math.round(clamp(sampleRate, 8000, 192000));
  if (samples.length > rate * 120) throw new Error("Твърде дълъг файл за учебен експорт.");
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const d = new DataView(buf);
  const ascii = (pos: number, s: string) => { for (let i = 0; i < s.length; i++) d.setUint8(pos + i, s.charCodeAt(i)); };
  ascii(0, "RIFF"); d.setUint32(4, buf.byteLength - 8, true); ascii(8, "WAVE");
  ascii(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true);
  d.setUint16(22, 1, true); d.setUint32(24, rate, true); d.setUint32(28, rate * 2, true);
  d.setUint16(32, 2, true); d.setUint16(34, 16, true); ascii(36, "data");
  d.setUint32(40, samples.length * 2, true);
  samples.forEach((v, i) => {
    const n = clamp(v, -1, 1);
    d.setInt16(44 + i * 2, n < 0 ? Math.round(n * 32768) : Math.round(n * 32767), true);
  });
  return new Uint8Array(buf);
}
