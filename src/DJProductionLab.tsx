import { useEffect, useRef, useState } from "react";
import {
  DRUMS, NOTE_NAMES, INTERVALS, SCENES,
  defaultProject, defaultPattern, validateProject, exportProject,
  clampBpm, secondsPerStep, barsSeconds, swingOffset, noteFrequency, camelot,
  crossfadeGains, sumWorstCaseDb, encodeMidi, encodeWav,
  type Deck, type Drum, type DJProject,
} from "./dj/musicCore";

type Mode = "drums" | "harmony" | "tempo" | "dj-mix" | "arranger" | "gain";
type Context = AudioContext | OfflineAudioContext;
const MODES: [Mode, string][] = [
  ["drums", "🥁 Drum Lab"], ["harmony", "🎹 Harmony"], ["tempo", "⏱️ BPM"],
  ["dj-mix", "🎛️ DJ Mixer"], ["arranger", "🧩 Аранжимент"], ["gain", "📊 Gain"],
];
const LABEL: Record<Drum, string> = { kick: "Kick", snare: "Snare", hat: "Hi-hat", clap: "Clap" };
const DRUM_COLOR: Record<Drum, string> = {
  kick: "bg-orange-400", snare: "bg-teal-400", hat: "bg-amber-300", clap: "bg-violet-400",
};
const STORE = "dyx-dj-workbench-v1";
function saveAs(filename: string, value: Blob) {
  const url = URL.createObjectURL(value);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}
function binaryBlob(bytes: Uint8Array, mime: string) {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return new Blob([copy], { type: mime });
}
function noiseBuffer(ctx: Context): AudioBuffer {
  const n = Math.round(ctx.sampleRate * 0.3);
  const buffer = ctx.createBuffer(1, n, ctx.sampleRate);
  let seed = 0x3f8241;
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
    data[i] = ((seed >>> 0) / 4294967295) * 2 - 1;
  }
  return buffer;
}
function drumVoice(ctx: Context, dest: AudioNode, drum: Drum, when: number, amount: number, noise: AudioBuffer) {
  const gain = ctx.createGain();
  const t = Math.max(ctx.currentTime, when);
  const level = Math.min(0.9, Math.max(0, amount));
  if (level <= 0.0001) return;
  const decay = drum === "kick" ? 0.22 : drum === "hat" ? 0.085 : drum === "clap" ? 0.15 : 0.17;
  gain.gain.setValueAtTime(Math.max(0.0001, level * (drum === "hat" ? 0.22 : drum === "kick" ? 0.72 : 0.3)), t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  gain.connect(dest);
  if (drum === "kick") {
    const osc = ctx.createOscillator();
    osc.type = "sine"; osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.12);
    osc.connect(gain); osc.start(t); osc.stop(t + decay + 0.015);
  } else {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = drum === "hat" ? "highpass" : "bandpass";
    filter.frequency.value = drum === "hat" ? 6900 : drum === "clap" ? 1800 : 1400;
    filter.Q.value = 0.8;
    src.connect(filter); filter.connect(gain); src.start(t); src.stop(t + decay + 0.01);
  }
}
function playNote(ctx: AudioContext, dest: AudioNode, midi: number, length = 0.45) {
  const t = ctx.currentTime + 0.012;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = noteFrequency(midi);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.025);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(g); g.connect(dest);
  osc.start(t); osc.stop(t + length + 0.03);
}
function initial(): DJProject {
  try {
    const data = localStorage.getItem(STORE);
    return data ? validateProject(JSON.parse(data)) : defaultProject();
  } catch { return defaultProject(); }
}
export function DJProductionLab() {
  const [project, setProject] = useState<DJProject>(initial);
  const [mode, setMode] = useState<Mode>("drums");
  const [deck, setDeck] = useState<Deck>("A");
  const [running, setRunning] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [root, setRoot] = useState(0);
  const [scale, setScale] = useState<"major" | "minor">("minor");
  const [taps, setTaps] = useState<number[]>([]);
  const [levels, setLevels] = useState([-18, -18, -18, -18]);
  const inputRef = useRef<HTMLInputElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextRef = useRef(0);
  const stepRef = useRef(0);
  const activeRef = useRef(false);
  const latestRef = useRef({ project, mode, deck });
  useEffect(() => { latestRef.current = { project, mode, deck }; }, [project, mode, deck]);
  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(exportProject(project))); } catch { /* private browsing */ }
  }, [project]);
  useEffect(() => () => {
    activeRef.current = false;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    const ctx = ctxRef.current;
    if (ctx) void ctx.close().catch(() => undefined);
  }, []);
  async function audioContext() {
    if (!window.AudioContext) throw new Error("Този браузър не предоставя Web Audio API.");
    if (!ctxRef.current || ctxRef.current.state === "closed") {
      const ctx = new AudioContext();
      const out = ctx.createGain();
      out.gain.value = 0.8;
      out.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = out;
      noiseRef.current = noiseBuffer(ctx);
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    return ctx;
  }
  function stop() {
    activeRef.current = false;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setRunning(false); setCurrent(-1);
  }
  async function start() {
    try {
      setStatus("");
      const ctx = await audioContext();
      if (activeRef.current) return;
      activeRef.current = true;
      stepRef.current = 0;
      nextRef.current = ctx.currentTime + 0.035;
      setRunning(true);
      const schedule = () => {
        if (!activeRef.current || !masterRef.current || !noiseRef.current) return;
        const p = latestRef.current.project;
        const tab = latestRef.current.mode;
        let queued = 0;
        while (nextRef.current < ctx.currentTime + 0.13 && queued++ < 10) {
          const s = stepRef.current % 16;
          const time = nextRef.current + swingOffset(s, p.bpm, p.swing);
          const fader = tab === "dj-mix" ? crossfadeGains(p.crossfader) : latestRef.current.deck === "A" ? [1, 0] : [0, 1];
          for (const [i, d] of (["A", "B"] as Deck[]).entries()) {
            const amount = fader[i];
            if (amount < 0.001) continue;
            for (const drum of DRUMS) if (p.patterns[d][drum][s]) {
              drumVoice(ctx, masterRef.current, drum, time, amount, noiseRef.current);
            }
          }
          setCurrent(s);
          stepRef.current += 1;
          nextRef.current += secondsPerStep(p.bpm);
        }
      };
      timerRef.current = window.setInterval(schedule, 25);
      schedule();
    } catch (e) {
      stop();
      setStatus(e instanceof Error ? e.message : "Неуспешен аудио старт.");
    }
  }
  function updatePattern(d: Deck, drum: Drum, i: number) {
    setProject(p => ({
      ...p, patterns: { ...p.patterns, [d]: {
        ...p.patterns[d], [drum]: p.patterns[d][drum].map((n, idx) => idx === i ? !n : n),
      } },
    }));
  }
  function setNumber(field: "bpm" | "swing" | "crossfader", value: number) {
    setProject(p => ({ ...p, [field]: field === "bpm" ? clampBpm(value) :
      field === "swing" ? Math.round(Math.max(0, Math.min(60, value))) : Math.max(0, Math.min(1, value)) }));
  }
  async function sound(midi: number) {
    try {
      const ctx = await audioContext();
      if (masterRef.current) playNote(ctx, masterRef.current, midi);
    } catch (e) { setStatus(e instanceof Error ? e.message : "Аудиото не се стартира."); }
  }
  function tap() {
    const now = performance.now();
    const recent = [...taps.filter(t => now - t < 3000), now].slice(-7);
    if (recent.length >= 2) {
      const differences = recent.slice(1).map((t, i) => t - recent[i]).filter(ms => ms > 250 && ms < 1500);
      if (differences.length > 0) {
        const sorted = [...differences].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        setNumber("bpm", 60000 / median);
      }
    }
    setTaps(recent);
  }
  function midi() {
    try {
      saveAs("dyraxium-" + deck + "-" + project.bpm + "bpm.mid",
        binaryBlob(encodeMidi(project.patterns[deck], project.bpm, 4), "audio/midi"));
      setStatus("MIDI (type 0, GM percussion) е записан. Зареди го в DAW и избери drum instrument.");
    } catch (e) { setStatus(e instanceof Error ? e.message : "MIDI export error."); }
  }
  async function wav() {
    if (busy) return;
    setBusy(true); setStatus("");
    try {
      if (!window.OfflineAudioContext) throw new Error("Браузърът не поддържа offline Web Audio render.");
      const rate = 44100;
      const duration = barsSeconds(project.bpm, 4) + 0.5;
      const off = new OfflineAudioContext(1, Math.ceil(duration * rate), rate);
      const master = off.createGain();
      master.gain.value = 0.6;
      master.connect(off.destination);
      const noise = noiseBuffer(off);
      for (let step = 0; step < 64; step++) {
        const t = 0.04 + step * secondsPerStep(project.bpm) +
          swingOffset(step, project.bpm, project.swing);
        for (const drum of DRUMS) if (project.patterns[deck][drum][step % 16]) {
          drumVoice(off, master, drum, t, 0.8, noise);
        }
      }
      const result = await off.startRendering();
      saveAs("dyraxium-" + deck + "-" + project.bpm + "bpm.wav",
        binaryBlob(encodeWav(result.getChannelData(0), rate), "audio/wav"));
      setStatus("WAV 44.1 kHz mono / 16-bit, 4 такта, е генериран само от синтетични звуци.");
    } catch (e) { setStatus(e instanceof Error ? e.message : "Неуспешен WAV export."); }
    finally { setBusy(false); }
  }
  function jsonExport() {
    saveAs("dyraxium-dj-project.json", new Blob([JSON.stringify(exportProject(project), null, 2)], { type: "application/json" }));
    setStatus("Проектът е експортиран локално.");
  }
  async function jsonImport(file?: File) {
    if (!file) return;
    if (file.size > 200_000) { setStatus("JSON файлът е твърде голям (лимит 200 KB)."); return; }
    try {
      stop();
      const data = validateProject(JSON.parse(await file.text()));
      setProject(data);
      setStatus("Проектът е импортиран и проверен.");
    } catch (e) { setStatus(e instanceof Error ? e.message : "Невалиден JSON проект."); }
    if (inputRef.current) inputRef.current.value = "";
  }
  const pad = (name: Drum, i: number) => project.patterns[deck][name][i];
  const baseBtn = "rounded-xl border border-line px-3 py-2 text-sm font-semibold text-fg hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40";
  const totalBars = project.scenes.reduce((n, s) => n + s.bars, 0);
  const sumDb = sumWorstCaseDb(levels);
  return (
    <section aria-labelledby="dyx-dj-lab-heading" className="dyx-dj-lab no-print my-8 overflow-hidden rounded-3xl border border-line bg-surface shadow-lg">
      <div className="border-b border-line bg-raised/60 px-4 py-6 sm:px-7">
        <p className="eyebrow text-second">DYRAXIUM · AUDIO WORKBENCH</p>
        <h2 id="dyx-dj-lab-heading" className="mt-2 text-2xl font-bold sm:text-3xl">🎛️ Собствена интерактивна музикална лаборатория</h2>
        <p className="mt-2 text-sm text-mute">Web Audio · без външни семпли · без акаунт · проекти само в този браузър. Започни със слушалките на ниска сила.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className="btn px-5 py-2.5 text-sm" onClick={() => running ? stop() : void start()}>
            {running ? "■ Стоп" : "▶ Възпроизведи"}
          </button>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-mute">BPM</span>
            <input aria-label="Темпо в BPM" className="w-20 rounded-lg border border-line bg-surface px-2 py-2 font-mono text-fg" type="number" min={50} max={200} value={project.bpm} onChange={e => setNumber("bpm", Number(e.target.value))} />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-mute">Swing</span>
            <input aria-label="Swing процент" type="range" min={0} max={60} value={project.swing} onChange={e => setNumber("swing", Number(e.target.value))} />
            <strong className="w-10 text-right font-mono">{project.swing}%</strong>
          </label>
          <span className="font-mono text-xs text-mute">4/4 · 16 steps · {running ? "LIVE" : "STOP"}</span>
        </div>
      </div>
      <div role="tablist" aria-label="Интерактивни музикални лаборатории" className="flex gap-2 overflow-x-auto border-b border-line px-4 py-3 sm:px-7">
        {MODES.map(([id, label]) => (
          <button type="button" key={id} role="tab" id={"dyx-tab-" + id} aria-controls={"dyx-panel-" + id}
            aria-selected={mode === id} onClick={() => { stop(); setMode(id); }}
            className={baseBtn + " shrink-0 " + (mode === id ? "border-accent bg-glow text-accent" : "")}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id={"dyx-panel-" + mode} aria-labelledby={"dyx-tab-" + mode} className="space-y-5 px-4 py-6 sm:px-7">
        {(mode === "drums" || mode === "dj-mix") && <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold">{mode === "dj-mix" ? "Два независими drum deck-а" : "16-step drum sequencer"}</h3>
            <div className="flex gap-2">
              {(["A", "B"] as Deck[]).map(d => <button key={d} type="button" aria-pressed={deck === d}
                className={baseBtn + " " + (deck === d ? "border-accent bg-glow text-accent" : "")} onClick={() => setDeck(d)}>Deck {d}</button>)}
              <button type="button" className={baseBtn} onClick={() => setProject(p => ({ ...p,
                patterns: { ...p.patterns, [deck]: defaultPattern(deck) } }))}>Пресет</button>
              <button type="button" className={baseBtn} onClick={() => setProject(p => ({ ...p,
                patterns: { ...p.patterns, [deck]: Object.fromEntries(DRUMS.map(d => [d, Array(16).fill(false)])) as DJProject["patterns"][Deck] } }))}>Изчисти</button>
            </div>
          </div>
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[590px]">
              <div className="mb-1 grid grid-cols-[5.7rem_repeat(16,minmax(0,1fr))] gap-1">
                <span />
                {Array.from({ length: 16 }, (_, i) => <span key={i} className="text-center font-mono text-[10px] text-mute">{i+1}</span>)}
              </div>
              {DRUMS.map(d => <div key={d} className="mb-2 grid grid-cols-[5.7rem_repeat(16,minmax(0,1fr))] gap-1">
                <span className="self-center text-sm font-semibold">{LABEL[d]}</span>
                {Array.from({ length: 16 }, (_, i) => (
                  <button type="button" key={i} aria-label={LABEL[d] + ", Deck " + deck + ", стъпка " + (i+1)}
                    aria-pressed={pad(d, i)} onClick={() => updatePattern(deck, d, i)}
                    className={"aspect-square min-h-7 rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent " +
                      (pad(d, i) ? DRUM_COLOR[d] + " border-transparent text-slate-950" :
                      current === i && running ? "border-accent bg-glow" : "border-line bg-raised hover:border-line-strong")}>
                    {current === i && running ? "·" : pad(d,i) ? "●" : ""}
                  </button>
                ))}
              </div>)}
            </div>
          </div>
          <p className="text-xs text-mute">Натисни квадратче за удар. Kick, snare, clap и hi-hat са синтезирани локално. За реални drum samples ги подмени в твоя DAW.</p>
          {mode === "dj-mix" && <div className="rounded-2xl border border-line bg-raised p-4">
            <label htmlFor="dyx-crossfader" className="mb-2 flex justify-between text-sm font-semibold">
              <span>Deck A</span><span>Equal-power crossfader</span><span>Deck B</span>
            </label>
            <input id="dyx-crossfader" className="w-full accent-[var(--primary)]" type="range" min={0} max={100}
              value={Math.round(project.crossfader*100)} onChange={e => setNumber("crossfader", Number(e.target.value)/100)} />
            <p className="mt-2 text-center font-mono text-xs text-mute">A {Math.round(crossfadeGains(project.crossfader)[0]*100)}% · B {Math.round(crossfadeGains(project.crossfader)[1]*100)}%</p>
            <p className="mt-2 text-xs text-mute">Това е синтезирана DJ симулация. Не управлява Serato/Traktor и не декодира реални stems.</p>
          </div>}
        </>}
        {mode === "harmony" && <>
          <h3 className="font-semibold">Клавиши, скали, акорди и Camelot</h3>
          <div className="flex flex-wrap items-end gap-3">
            <label className="text-sm">Тонален център
              <select aria-label="Тоника" className="ml-2 rounded-lg border border-line bg-surface px-3 py-2 text-fg" value={root}
                onChange={e => setRoot(Number(e.target.value))}>{NOTE_NAMES.map((n, i) => <option value={i} key={i}>{n}</option>)}</select>
            </label>
            <label className="text-sm">Лад
              <select aria-label="Лад" className="ml-2 rounded-lg border border-line bg-surface px-3 py-2 text-fg" value={scale}
                onChange={e => setScale(e.target.value === "major" ? "major" : "minor")}>
                <option value="major">Мажор</option><option value="minor">Натурален минор</option>
              </select>
            </label>
            <strong className="rounded-full border border-line bg-raised px-3 py-2 text-sm">Camelot {camelot(root, scale)}</strong>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {INTERVALS[scale].map((n, i) => {
              const midi = 60 + root + n;
              return <button type="button" key={i} onClick={() => void sound(midi)}
                className={baseBtn + " min-h-20 bg-raised p-1.5 text-center"}>
                <span className="block text-lg">♪</span><strong>{NOTE_NAMES[midi % 12]}</strong><span className="block font-mono text-xs text-mute">{midi}</span>
              </button>;
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            {(scale === "minor" ? ["i", "iv", "v", "VI"] : ["I", "IV", "V", "vi"]).map((roman, i) => {
              const index = [0, 3, 4, 5][i];
              const steps = INTERVALS[scale];
              const chord = [0, 2, 4].map(delta => 60 + root + steps[(index + delta) % 7] + (index + delta >= 7 ? 12 : 0));
              return <button type="button" className={baseBtn} key={roman} onClick={() => chord.forEach(note => void sound(note))}>
                {roman} · {chord.map(n => NOTE_NAMES[n%12]).join("–")}
              </button>;
            })}
          </div>
          <p className="text-xs text-mute">Тоновете и трезвучията са основни синусоидални примери. Camelot е помощен ориентир, не автоматично гарантирана хармония.</p>
        </>}
        {mode === "tempo" && <>
          <h3 className="font-semibold">Tap Tempo · математически тайминг</h3>
          <button type="button" className="btn px-8 py-6 text-lg" onClick={tap}>👆 TAP В РИТЪМ</button>
          <button type="button" className={baseBtn} onClick={() => setTaps([])}>Изчисти тапванията</button>
          <p className="text-sm text-mute">Удряй 4–8 пъти равномерно. Използва се медианата на интервалите между последните валидни тапвания.</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[1, 4, 8].map(n => <div className="rounded-xl border border-line bg-raised p-4" key={n}>
              <strong>{n} {n === 1 ? "такт" : "такта"}</strong>
              <p className="mt-2 font-mono text-2xl text-accent">{barsSeconds(project.bpm,n).toFixed(2)} s</p>
            </div>)}
          </div>
          <p className="text-sm">1 beat = {(60/project.bpm*1000).toFixed(1)} ms · 1/16 = {(secondsPerStep(project.bpm)*1000).toFixed(1)} ms</p>
        </>}
        {mode === "arranger" && <>
          <h3 className="font-semibold">Аранжимент: 8 сцени × 8/16 такта</h3>
          <div className="space-y-2">
            {project.scenes.map((s, i) => <div key={i} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3">
              <span className="w-12 font-mono text-sm text-accent">{String(i+1).padStart(2,"0")}</span>
              <select aria-label={"Сцена " + (i+1)} className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg"
                value={s.name} onChange={e => setProject(p => ({ ...p, scenes: p.scenes.map((v, idx) => idx === i ? { ...v, name: e.target.value } : v) }))}>
                {SCENES.map(k => <option key={k} value={k}>{k}</option>)}
              </select>
              <select aria-label={"Тактове на сцена " + (i+1)} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg"
                value={s.bars} onChange={e => setProject(p => ({ ...p, scenes: p.scenes.map((v, idx) => idx === i ? { ...v, bars: Number(e.target.value) === 16 ? 16 : 8 } : v) }))}>
                <option value={8}>8 такта</option><option value={16}>16 такта</option>
              </select>
            </div>)}
          </div>
          <p className="rounded-xl bg-raised p-4 font-mono text-sm">Общо: <strong>{totalBars} такта</strong> · {barsSeconds(project.bpm,totalBars).toFixed(1)} секунди / {(barsSeconds(project.bpm,totalBars)/60).toFixed(2)} мин.</p>
          <p className="text-xs text-mute">Това е editable музикален план, не full DAW audio arrangement. Експортирай JSON и приложи структурата в Ableton/Serato Studio/FL Studio.</p>
        </>}
        {mode === "gain" && <>
          <h3 className="font-semibold">Gain staging: предпазлива теоретична оценка</h3>
          {["Kick", "Bass", "Chords", "Lead"].map((name, i) => <label key={name} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 text-sm">
            <span className="w-20 font-semibold">{name}</span>
            <input className="min-w-20 flex-1 accent-[var(--primary)]" type="range" min={-60} max={0} step={1} value={levels[i]}
              onChange={e => setLevels(old => old.map((v, k) => k === i ? Number(e.target.value) : v))} />
            <output className="w-16 text-right font-mono">{levels[i]} dB</output>
          </label>)}
          <div className="rounded-xl border border-line bg-raised p-4">
            <p className="text-sm font-bold">Worst-case coherent sum: <span className={sumDb > 0 ? "text-danger" : "text-accent"}>{sumDb.toFixed(1)} dBFS</span></p>
            <p className="mt-2 text-xs text-mute">Математическа горна граница при перфектно съвпадащи peak стойности, не истински LUFS, RMS или master meter. Не прави извод за loudness на завършен трак само от тази стойност.</p>
          </div>
          <button type="button" className={baseBtn} onClick={() => setLevels([-18,-18,-18,-18])}>Нулирай фейдърите</button>
        </>}
        <div className="flex flex-wrap gap-2 border-t border-line pt-5">
          <button type="button" className={baseBtn} onClick={midi}>⬇ MIDI · 4 такта</button>
          <button type="button" className={baseBtn} disabled={busy} onClick={() => void wav()}>{busy ? "Рендер..." : "⬇ WAV · 4 такта"}</button>
          <button type="button" className={baseBtn} onClick={jsonExport}>⬇ Проект JSON</button>
          <button type="button" className={baseBtn} onClick={() => inputRef.current?.click()}>⬆ Импорт JSON</button>
          <input ref={inputRef} aria-label="Импорт на JSON проект" className="sr-only" type="file" accept=".json,application/json"
            onChange={e => void jsonImport(e.currentTarget.files?.[0])} />
          <button type="button" className={baseBtn} onClick={() => { stop(); setProject(defaultProject()); setLevels([-18,-18,-18,-18]); setStatus("Проектът е нулиран."); }}>Нулирай всичко</button>
        </div>
        <p role="status" aria-live="polite" className="text-sm text-second">{status || "Проектът се пази локално. MIDI export съдържа GM drums; WAV използва авторски синтезирани удари."}</p>
      </div>
    </section>
  );
}
