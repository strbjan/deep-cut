import assert from "node:assert/strict";
import {rewardTier,shadowFrames} from "../dive-rewards.js";
const tier=(score,online=false)=>rewardTier({answer:{online},score});
assert.deepEqual([24,42,65,86].map(score=>tier(score)),["classic","solid","deepCut","dusty"]);
assert.equal(tier(60),"solid","hint-capped earnings don't trigger a blackout");
assert.equal(tier(60,true),"onlineAccepted");
assert.equal(rewardTier({answer:null,score:0}),null);
let previous=0;
for(const name of ["classic","onlineAccepted","solid","deepCut","dusty"]){
 const frames=shadowFrames(name);
 const peak=Math.max(...frames.map(k=>k.opacity));
 assert.ok(peak>previous);
 assert.equal(frames[0].opacity,0);
 assert.equal(frames.at(-1).opacity,0);
 assert.ok(frames.every((f,i)=>i===0||f.offset>frames[i-1].offset));
 assert.ok(frames.filter((f,i)=>i>0&&f.opacity>frames[i-1].opacity).length===1,"no repeated flashes");
 previous=peak;
}
