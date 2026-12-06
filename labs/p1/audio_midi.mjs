/** Pure local MIDI / OSC / audio-visual reference functions.
 * No Web MIDI permissions, audio output, network connection or DOM access.
 */
export function parseMidi(raw) {
  if(!Array.isArray(raw) || raw.length!==3 ||
     raw.some(x=>!Number.isInteger(x)||x<0||x>255)) throw new TypeError("Three MIDI bytes required");
  const [status,data1,data2]=raw;
  if(data1>127||data2>127)throw new RangeError("MIDI data bytes must be <=127");
  const kind=status&0xf0;
  if(![0x80,0x90,0xb0].includes(kind))throw new RangeError("Only note and CC channel messages supported");
  return {
    type:kind===0x80||(kind===0x90&&data2===0)?"note-off":kind===0x90?"note-on":"cc",
    channel:(status&0x0f)+1,
    data1,data2,
  };
}

export function resolveMapping(message,mappings) {
  if(!message || !Array.isArray(mappings))throw new TypeError("Invalid mapping inputs");
  const matches=mappings.filter(m=>m.type===message.type &&
    m.channel===message.channel && m.data1===message.data1);
  if(matches.length>1)throw new Error("Conflicting MIDI bindings");
  return matches.length===1?matches[0].action:null;
}

export function oscAction(path,args) {
  if(typeof path!=="string"||!/^\/dyraxium\/(?:visual|audio)\/[a-z][a-z-]*$/.test(path))
    throw new Error("OSC address not allowed");
  if(!Array.isArray(args)||args.length!==1||typeof args[0]!=="number"||
      !Number.isFinite(args[0])||args[0]<0||args[0]>1)
    throw new Error("OSC value must be normalized in [0,1]");
  return {path,value:args[0]};
}

export function tickTimes(bpm,beats) {
  if(typeof bpm!=="number"||!Number.isFinite(bpm)||bpm<20||bpm>300||
    !Number.isInteger(beats)||beats<0||beats>1000)throw new Error("Invalid tempo or duration");
  const period=60/(bpm*24);
  return Array.from({length:beats*24},(_,i)=>i*period);
}

export function rms(samples) {
  if(!Array.isArray(samples)||samples.some(x=>typeof x!=="number"||!Number.isFinite(x)))
    throw new TypeError("Finite audio samples required");
  if(samples.length===0)return 0;
  return Math.sqrt(samples.reduce((sum,x)=>sum+x*x,0)/samples.length);
}

export function smoothVisualLevel(previous,current,alpha) {
  if([previous,current,alpha].some(x=>typeof x!=="number"||!Number.isFinite(x)))
    throw new Error("Invalid input");
  if(alpha<0||alpha>1||previous<0||current<0)throw new RangeError("Invalid level or alpha");
  return alpha*current+(1-alpha)*previous;
}
