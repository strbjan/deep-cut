// Original, locally synthesized four-bar loop. No samples or media requests.
const stepTime=60/85/4;
export const BEAT_PREF="deepcut-beat-v1";
const lightSequence=["mint","rose","violet","gold","rose","mint","gold","violet"];
export function cabinPalette(bar,step){return lightSequence[(bar%4)*2+Number(step===10)];}
const bass=(bar,step)=>{
 const roots=[46.25,43.65,38.89,41.20];
 const root=roots[bar%roots.length];
 if(step===0)return root;
 if(step===6)return root*1.5;
 if(step===10)return root;
 if(step===14&&bar%2)return root*2;
 return null;
};
export function bindBeat(button,stage){
 const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
 if(!button||!Audio){if(button)button.hidden=true;return;}
 const motion=globalThis.matchMedia("(prefers-reduced-motion: reduce)");
 let ctx=null,bus=null,noise=null,userEnabled=true,timer=0,frame=0,beatEvents=[],next=0,tickIndex=0;
 try{userEnabled=localStorage.getItem(BEAT_PREF)!=="off";}catch{/* Defaults on if storage is unavailable. */}
 function setState(state){
  button.dataset.state=state;
  button.setAttribute("aria-pressed",String(state!=="off"));
 }
 const stopTimers=()=>{
  clearInterval(timer);cancelAnimationFrame(frame);timer=frame=0;beatEvents=[];
  stage.classList.remove("beat-pulse");
  delete stage.dataset.beatPalette;
 };
 function setup(){
  ctx=new Audio();
  ctx.addEventListener("statechange",playIfReady);
  bus=ctx.createGain();bus.gain.value=.0001;
  const compressor=ctx.createDynamicsCompressor();
  compressor.threshold.value=-16;compressor.ratio.value=5;
  bus.connect(compressor).connect(ctx.destination);
  noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.25),ctx.sampleRate);
  const channel=noise.getChannelData(0);
  let seed=1779033703;
  for(let i=0;i<channel.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;channel[i]=2*(seed/4294967296)-1;}
 }
 function synth(at,f,type,level,duration,end=null){
  const voice=ctx.createOscillator(),gain=ctx.createGain();
  voice.type=type;voice.frequency.setValueAtTime(f,at);
  if(end)voice.frequency.exponentialRampToValueAtTime(end,at+duration*.65);
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(level,at+.011);
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  voice.connect(gain).connect(bus);voice.start(at);voice.stop(at+duration+.01);
 }
 function percussion(at,type,f,level,duration){
  const voice=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  voice.buffer=noise;filter.type=type;filter.frequency.value=f;
  gain.gain.setValueAtTime(level,at);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  voice.connect(filter).connect(gain).connect(bus);voice.start(at);voice.stop(at+duration+.01);
 }
 function schedule(){
  if(!userEnabled||ctx?.state!=="running"||document.hidden)return;
  if(next<ctx.currentTime-.2)next=ctx.currentTime+.04;
  while(next<ctx.currentTime+.13){
   const bar=Math.floor(tickIndex/16)%4,step=tickIndex%16;
   const at=next+(step%2?.021:0),kick=step===0||step===7||(bar%2===1&&step===11);
   if(kick)synth(at,110,"sine",.7,.20,35);
   if(step%8===4){
    percussion(at,"bandpass",1620,.23,.16);
    synth(at,185,"triangle",.09,.085,93);
   }
   if(step%2===0||step===13)percussion(at,"highpass",7300,step%4===0?.08:.045,step===14?.12:.044);
   const note=bass(bar,step);
   if(note){
    synth(at,note,"triangle",.19,step===14?.22:.37);
    synth(at,note*2,"sine",.045,.24);
    if(step===0||step===10)beatEvents.push({at,palette:cabinPalette(bar,step)});
   }
   if(step===0||step===7){
    const root=bass(bar,0)*4;
    for(const interval of [1,1.19,1.5])synth(at,root*interval,"sine",step===0?.034:.024,.52);
   }
   tickIndex++;next+=stepTime;
  }
 }
 function paint(){
  if(!userEnabled||document.hidden||ctx?.state!=="running"){frame=0;return;}
  if(beatEvents[0]?.at<=ctx.currentTime){
   let beat=beatEvents.shift();
   while(beatEvents[0]?.at<=ctx.currentTime)beat=beatEvents.shift();
   if(!motion.matches){
    stage.classList.remove("beat-pulse");
    stage.dataset.beatPalette=beat.palette;
    void stage.offsetHeight;
    stage.classList.add("beat-pulse");
   }
  }
  frame=requestAnimationFrame(paint);
 }
 function volume(target){
  if(!bus)return;
  bus.gain.cancelScheduledValues(ctx.currentTime);
  bus.gain.setTargetAtTime(target,ctx.currentTime,.028);
 }
 function begin(){
  stopTimers();next=ctx.currentTime+.05;volume(.31);
  schedule();timer=setInterval(schedule,35);frame=requestAnimationFrame(paint);
 }
 function playIfReady(){
  if(ctx?.state!=="running")return;
  if(!userEnabled){ctx.suspend().catch(()=>{});return;}
  if(document.hidden)return;
  disarmGesture();
  setState("playing");
  if(!timer)begin();
 }
 function requestPlay(){
  if(!userEnabled)return;
  try{
   if(!ctx)setup();
   Promise.resolve(ctx.resume()).then(playIfReady,()=>{/* Await a user gesture if autoplay is blocked. */});
  }catch{/* Controls and static cabin remain usable without audio. */}
 }
 function unlock(event){
  // A click on the toggle is reserved for its own on/off action.
  if(!userEnabled||!event.isTrusted||event.repeat||event.isComposing||event.target?.closest?.("#sound"))return;
  if(event.type==="keydown"&&(event.ctrlKey||event.metaKey||event.altKey||["Alt","Control","Meta","Shift","Escape"].includes(event.key)))return;
  if(navigator.userActivation?.isActive===false)return;
  disarmGesture();requestPlay();
 }
 function armGesture(){
  document.addEventListener("click",unlock,true);
  document.addEventListener("keydown",unlock,true);
 }
 function disarmGesture(){
  document.removeEventListener("click",unlock,true);
  document.removeEventListener("keydown",unlock,true);
 }
 button.addEventListener("click",()=>{
  userEnabled=!userEnabled;
  try{localStorage.setItem(BEAT_PREF,userEnabled?"on":"off");}catch{/* In-memory preference. */}
  if(userEnabled){setState("pending");armGesture();requestPlay();return;}
  disarmGesture();setState("off");volume(.0001);stopTimers();
  if(ctx?.state==="running")ctx.suspend().catch(()=>{});
 });
 button.disabled=false;
 if(userEnabled){setState("pending");armGesture();requestPlay();}
 else setState("off");
 document.addEventListener("visibilitychange",()=>{
  if(!userEnabled||!ctx)return;
  if(document.hidden){volume(.0001);stopTimers();}
  else playIfReady();
 });
}
