import test from "node:test";
import assert from "node:assert/strict";
import {parseMidi,resolveMapping,oscAction,tickTimes,rms,smoothVisualLevel} from "./audio_midi.mjs";

test("MIDI note on, note off and zero velocity",()=>{
  assert.equal(parseMidi([0x90,60,90]).type,"note-on");
  assert.equal(parseMidi([0x80,60,0]).type,"note-off");
  assert.equal(parseMidi([0x90,60,0]).type,"note-off");
});
test("MIDI channel and CC data remain intact",()=>{
  assert.deepEqual(parseMidi([0xb1,7,64]),{type:"cc",channel:2,data1:7,data2:64});
});
test("Reject system messages, data overflow and truncated packets",()=>{
  assert.throws(()=>parseMidi([0xf0,1,2]));
  assert.throws(()=>parseMidi([0x90,128,64]));
  assert.throws(()=>parseMidi([0x90,60]));
  assert.throws(()=>parseMidi("unsafe"));
});
test("MIDI learn mapping checks conflicts",()=>{
  const msg=parseMidi([0xb0,7,64]);
  const m={type:"cc",channel:1,data1:7,action:"mixer.gain"};
  assert.equal(resolveMapping(msg,[m]),"mixer.gain");
  assert.equal(resolveMapping(msg,[]),null);
  assert.throws(()=>resolveMapping(msg,[m,m]));
});
test("OSC local-only action validation",()=>{
  assert.deepEqual(oscAction("/dyraxium/visual/brightness",[0.5]),
     {path:"/dyraxium/visual/brightness",value:0.5});
  assert.throws(()=>oscAction("/other/app",[0.5]));
  assert.throws(()=>oscAction("/dyraxium/visual/../../secrets",[0.5]));
  assert.throws(()=>oscAction("/dyraxium/visual/brightness",[2]));
});
test("Beat clock must schedule 24 PPQN independent of frame rate",()=>{
  const ticks=tickTimes(120,10);
  assert.equal(ticks.length,240);
  assert.ok(Math.abs((ticks[1]-ticks[0])-(60/(120*24)))<1e-10);
  assert.ok(ticks.at(-1)<5);
});
test("Beat clock enforces safe operating limits",()=>{
  assert.throws(()=>tickTimes(0,10));
  assert.throws(()=>tickTimes(120,-1));
  assert.deepEqual(tickTimes(120,0),[]);
});
test("RMS is independent of audio clock",()=>{
  assert.equal(rms([]),0);
  assert.equal(rms([1,-1,1,-1]),1);
  assert.throws(()=>rms([Number.NaN]));
});
test("Visual level smoothing is bounded and deterministic",()=>{
  assert.equal(smoothVisualLevel(0,1,.25),.25);
  assert.equal(smoothVisualLevel(.5,.5,.5),.5);
  assert.throws(()=>smoothVisualLevel(.1,.2,2));
});
