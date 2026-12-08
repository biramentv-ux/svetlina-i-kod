import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
const source = readFileSync("src/dj/musicCore.ts", "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const core = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
test("safe default project and immutable patterns", () => {
 const p=core.defaultProject();
 assert.equal(p.bpm,124); assert.equal(p.scenes.length,8);
 assert.equal(p.patterns.A.kick.length,16);
 p.patterns.A.kick[0]=false;
 assert.equal(core.defaultProject().patterns.A.kick[0],true);
});
test("tempo duration and swing boundaries", () => {
 assert.equal(core.clampBpm(0),50);
 assert.equal(core.clampBpm(301),200);
 assert.equal(core.secondsPerStep(120),0.125);
 assert.equal(core.barsSeconds(120,4),8);
 assert.equal(core.swingOffset(0,120,50),0);
 assert.ok(core.swingOffset(1,120,50)>0);
});
test("harmonic notes and Camelot keys", () => {
 assert.equal(core.noteFrequency(69),440);
 assert.equal(core.noteFrequency(81),880);
 assert.equal(core.camelot(0,"major"),"8B");
 assert.equal(core.camelot(9,"minor"),"8A");
});
test("crossfader equal power and gain estimate", () => {
 assert.deepEqual(core.crossfadeGains(0),[1,0]);
 assert.ok(Math.abs(core.crossfadeGains(0.5)[0]**2+core.crossfadeGains(0.5)[1]**2-1)<1e-10);
 assert.ok(core.sumWorstCaseDb([-18,-18,-18,-18])<0);
 assert.ok(core.sumWorstCaseDb([0,0])>5);
});
test("JSON project round-trip strict input validation", () => {
 const p=core.defaultProject();
 const raw=core.exportProject(p);
 assert.deepEqual(core.validateProject(JSON.parse(JSON.stringify(raw))),p);
 assert.throws(()=>core.validateProject({version:1}),/патерни/);
 assert.throws(()=>core.validateProject({...raw,bpm:450}),/обхвата/);
 assert.throws(()=>core.validateProject({...raw,patterns:{...raw.patterns,A:{...raw.patterns.A,kick:[true]}}}),/ред/);
 const copy=core.validateProject(raw);
 copy.patterns.A.hat[0]=true;
 assert.notEqual(copy.patterns.A.hat[0],p.patterns.A.hat[0]);
});
test("WAV header, sample rate and clamped 16bit PCM", () => {
 const bytes=core.encodeWav(new Float32Array([0,0.5,-1,2]),44100);
 assert.equal(Buffer.from(bytes.slice(0,4)).toString(),"RIFF");
 assert.equal(Buffer.from(bytes.slice(8,12)).toString(),"WAVE");
 const v=new DataView(bytes.buffer);
 assert.equal(v.getUint32(4,true),44);
 assert.equal(v.getUint32(24,true),44100);
 assert.equal(v.getUint32(40,true),8);
 assert.equal(v.getInt16(44+6,true),32767);
});
test("MIDI type-0 header, tempo and valid note events", () => {
 const bytes=core.encodeMidi(core.defaultPattern("A"),120,4);
 assert.equal(Buffer.from(bytes.slice(0,4)).toString(),"MThd");
 assert.equal(Buffer.from(bytes.slice(14,18)).toString(),"MTrk");
 const v=new DataView(bytes.buffer);
 assert.equal(v.getUint16(8,false),0);
 assert.equal(v.getUint16(10,false),1);
 assert.equal(v.getUint16(12,false),480);
 assert.equal(v.getUint32(18,false),bytes.length-22);
 assert.ok(Buffer.from(bytes).includes(Buffer.from([0xff,0x51,3,7,0xa1,0x20])));
 assert.ok(bytes.includes(0x99));
 assert.ok(bytes.includes(36));
 assert.equal(Buffer.from(bytes.slice(-3)).toString("hex"),"ff2f00");
});
test("empty pattern results in safe MIDI with no note-on event", () => {
 const p=core.defaultPattern("A");
 for(const d of core.DRUMS)p[d].fill(false);
 const bytes=core.encodeMidi(p,100,1);
 assert.equal([...bytes].filter(b=>b===0x99).length,0);
});
