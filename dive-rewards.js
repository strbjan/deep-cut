export function rewardTier({answer,score}){
 if(!answer||score<=0)return null;
 return answer.online?"onlineAccepted":score>=86?"dusty":score>=65?"deepCut":score>=42?"solid":"classic";
}
const intensity={classic:.14,onlineAccepted:.25,solid:.36,deepCut:.82,dusty:.95};

export function shadowFrames(tier){
 const peak=intensity[tier]??0;
 if(tier==="deepCut"||tier==="dusty")return [
  {opacity:0,offset:0,easing:"ease-in-out"},
  {opacity:peak,offset:.36},
  {opacity:peak,offset:.56,easing:"ease-in-out"},
  {opacity:0,offset:1}
 ];
 return [{opacity:0,offset:0},{opacity:peak,offset:.46},{opacity:0,offset:1}];
}

export function createRewardFX(stage,popup,shade){
 let badge=null,shadow=null,timeout=0;
 function clear(){
  badge?.cancel();shadow?.cancel();clearTimeout(timeout);
  badge=shadow=null;timeout=0;popup.hidden=true;
 }
 function show(tier){
  clear();
  if(!tier)return;
  popup.dataset.tier=tier;
  popup.hidden=false;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced||typeof popup.animate!=="function"||typeof shade.animate!=="function"){
   timeout=setTimeout(()=>{popup.hidden=true;timeout=0;},2200);
   timeout.unref?.();
   return;
  }
  const duration=parseFloat(stage.style.getPropertyValue("--travel-ms"))||1700;
  shadow=shade.animate(shadowFrames(tier),{duration,easing:"linear"});
  const animation=popup.animate([
   {opacity:0,transform:"translate(-50%,8px)",offset:0},
   {opacity:1,transform:"translate(-50%,0)",offset:.15},
   {opacity:1,transform:"translate(-50%,0)",offset:.76},
   {opacity:0,transform:"translate(-50%,-6px)",offset:1}
  ],{duration:Math.max(1650,duration),easing:"linear"});
  badge=animation;
  animation.onfinish=()=>{if(badge===animation){badge=null;popup.hidden=true;}};
 }
 return {show,clear};
}
