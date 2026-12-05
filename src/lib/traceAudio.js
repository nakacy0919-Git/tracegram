// Shared low-latency sound for grammar and reading tracing.
// Reuse one AudioContext so long lessons do not exhaust browser audio resources.
let audioContext = null;
let muted=false;
export function setTraceMuted(value){muted=!!value;try{localStorage.setItem('tracegram_sound',muted?'off':'on')}catch{}}
export function isTraceMuted(){try{return localStorage.getItem('tracegram_sound')==='off'}catch{return muted}}
export function unlockTraceAudio(){try{if(!isTraceMuted())getAudio()}catch{}}

const getAudio = () => {
  if (typeof window === 'undefined'||isTraceMuted()) return null;
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  if (!audioContext || audioContext.state === 'closed') audioContext = new Context();
  if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
  return audioContext;
};

export function playTraceSound(count, isDeselect = false) {
  if (typeof window === 'undefined') return;
  try {
    const context = getAudio();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.type = 'triangle';
    const start = context.currentTime;
    oscillator.frequency.setValueAtTime((isDeselect ? 300 : 440) + count * 30, start);
    gain.gain.setValueAtTime(0.042, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    oscillator.start(start);
    oscillator.stop(start + 0.1);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  } catch { /* Sound failures should never interrupt learning. */ }
}


/**
 * Short original success chime: rising warm notes, finished by a soft upper tone.
 * Unlike a new AudioContext per answer, this reuses the context already unlocked
 * by the learner's touch gesture (important for iPad Safari and Chrome on iPad).
 */
export function playCorrectChime() {
  try {
    const context = getAudio();
    if (!context) return;
    const start = context.currentTime + 0.015;
    const notes = [
      { frequency: 523.25, delay: 0, duration: 0.36, gain: 0.065 },
      { frequency: 659.25, delay: 0.115, duration: 0.38, gain: 0.071 },
      { frequency: 783.99, delay: 0.235, duration: 0.44, gain: 0.074 },
      { frequency: 1046.50, delay: 0.405, duration: 0.51, gain: 0.057 },
    ];
    for (const note of notes) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const at = start + note.delay;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(note.frequency, at);
      oscillator.frequency.setTargetAtTime(note.frequency * 1.004, at + 0.08, 0.12);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(note.gain, at + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + note.duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + note.duration + 0.025);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    }
  } catch { /* Sound unavailable: the visual celebration remains functional. */ }
}

/** Original short, soft synth cues. One shared context, no remote audio assets. */
export function playBattleCue(kind){
 const phrases={
  correct:[523.25,659.25,783.99,1046.50],
  combo:[659.25,783.99,1046.50,1318.51],
  wrong:[392,329.63],
  reading:[587.33,739.99,880,1174.66],
  climb:[523.25,783.99,1046.50],
  start:[392,523.25,659.25],
  select:[659.25,987.77],
  missionStart:[523.25,659.25,783.99,1046.50,1318.51],
  finish:[523.25,659.25,783.99,1046.50,1318.51],
  winner:[523.25,659.25,783.99,1046.50,783.99,1046.50,1318.51]
 };
 try{const ctx=getAudio();if(!ctx)return;const notes=phrases[kind];if(!notes)return;
 notes.forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+i*.085;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(kind==='wrong'?.035:kind==='select'?.028:kind==='missionStart'?.043:.055,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+.23);osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.25);osc.onended=()=>{osc.disconnect();gain.disconnect()}})}catch{}
}

// Original, restrained teaching cues. Reuse the shared context and mute setting.
const TEACHING_CUES={
 tap:{notes:[660],duration:.09,volume:.022},
 mark:{notes:[659.25,880],duration:.13,volume:.029},
 anchor:{notes:[587.33,783.99],duration:.12,volume:.026},
 arrow:{notes:[523.25,659.25,783.99],duration:.17,volume:.034},
 erase:{notes:[493.88],duration:.11,volume:.024},
 glow:{notes:[783.99,1046.5],duration:.15,volume:.028},
 label:{notes:[698.46,1046.5],duration:.15,volume:.031},
 relation:{notes:[523.25,659.25,783.99,1046.5],duration:.18,volume:.035}
};
let teachingEpoch=0;
let teachingVoices=[];
export function stopTeachingSound(){teachingEpoch++;for(const voice of teachingVoices){try{voice.stop()}catch{}}teachingVoices=[]}
export function playTeachingSound(kind='tap'){
 try{const cue=TEACHING_CUES[kind],ctx=getAudio();if(!cue||!ctx)return;stopTeachingSound();const ticket=teachingEpoch;
 const play=()=>{if(ticket!==teachingEpoch||isTraceMuted()||ctx.state!=='running')return;const start=ctx.currentTime+.008;
 cue.notes.forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),at=start+i*.055;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(cue.volume,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+cue.duration);osc.connect(gain);gain.connect(ctx.destination);teachingVoices.push(osc);osc.onended=()=>{osc.disconnect();gain.disconnect();teachingVoices=teachingVoices.filter(v=>v!==osc)};osc.start(at);osc.stop(at+cue.duration+.01)})};
 if(ctx.state==='running')play();else ctx.resume().then(play).catch(()=>{});
 }catch{}
}
