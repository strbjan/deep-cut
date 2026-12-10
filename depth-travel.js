const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
// Keep the craft centered in its lane; the vertically scrolling world carries the descent.
const sideAt=d=>50+1.2*Math.sin(d/630)+.45*Math.sin(d/1370);
export const cameraTravel=(depth, scoredDives)=>depth/1050+scoredDives*.40;

export function shipPose(depth,maximum){
 const meters=clamp(depth,0,maximum), x=sideAt(meters);
 return {
  x,y:46+1.6*Math.sin(meters/1030),
  bank:(4+2*Math.sin(meters/600))*Math.min(1,meters/230),turn:0,
  pan:(x-50)/25, camera:meters/10000
 };
}

export function travelFrames(from,to,maximum){
 const frames=[];
 for(let i=0;i<=8;i++){
  const t=i/8;
  const d=from+(to-from)*t;
  frames.push(shipPose(d,maximum));
 }
 return frames;
}

export function oceanZone(depth){
 return depth<1?"surface":depth<200?"light":depth<1000?"twilight":depth<4000?"midnight":depth<6000?"abyss":"hadal";
}

export function createFactFeed(facts,rng=Math.random){
 let current=null,lastMarker=0,seen=new Set();
 return {
  reset(){current=null;lastMarker=0;seen=new Set();},
  current(){return current;},
  advance(depth){
   if(depth<200)return current;
   const marker=200+400*Math.floor((depth-200)/400);
   if(marker<=lastMarker)return current;
   lastMarker=marker;
   const choices=facts.filter(f=>f.min<=marker&&f.max>=marker);
   const novel=choices.filter(f=>!seen.has(f.id));
   const candidates=novel.length?novel:choices.filter(f=>f.id!==current?.fact.id);
   if(!candidates.length)return current;
   const fact=candidates[Math.floor(rng()*candidates.length)];
   seen.add(fact.id);current={marker,fact};
   return current;
  }
 };
}

function livePercent(el,axis){
 const span=axis==="left"?el.parentElement.clientWidth:el.parentElement.clientHeight;
 const pixels=parseFloat(getComputedStyle(el)[axis]);
 return span>0 && Number.isFinite(pixels)?pixels/span*100:null;
}

export function makeShipController(stage,sub,body){
 let previous={depth:-1,maximum:6000,scored:0}, travel=null,banking=null;
 return (depth,maximum,scored=0)=>{
  if(previous.depth===depth&&previous.maximum===maximum&&previous.scored===scored)return;
  const next=shipPose(depth,maximum);
  const old=previous;previous={depth,maximum,scored};
  const move=old.depth>=0 && depth>old.depth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    typeof sub.animate==="function" && typeof body.animate==="function";
  const xStart=move?livePercent(sub,"left"):null,yStart=move?livePercent(sub,"top"):null;
  travel?.cancel();banking?.cancel();
  for(const [name,value] of Object.entries({
   "--craft-x":next.x+"%","--craft-y":next.y+"%",
   "--craft-bank":(next.turn?-next.bank:next.bank)+"deg","--craft-turn":next.turn+"deg",
   "--voyage":next.camera,"--voyage-side":next.pan,"--meters":depth,
   "--camera-travel":cameraTravel(depth,scored), "--travel-ms":clamp(1250+(depth-old.depth)*.8,1450,2200)+"ms"
  }))stage.style.setProperty(name,value);
  if(!move)return;
  const frames=travelFrames(old.depth,depth,maximum);
  if(xStart!==null)frames[0].x=xStart;
  if(yStart!==null)frames[0].y=yStart;
  const duration=clamp(1250+(depth-old.depth)*.8,1450,2200);
  const options={duration,easing:"cubic-bezier(.25,.68,.26,1)"};
  travel=sub.animate(frames.map(p=>({left:p.x+"%",top:p.y+"%"})),options);
  banking=body.animate([
   {transform:`rotateZ(${frames[0].bank}deg)`},
   {transform:"rotateZ(15deg)",offset:.27},
   {transform:"rotateZ(11deg)",offset:.64},
   {transform:`rotateZ(${next.bank}deg)`}
  ],options);
 };
}
