import assert from "node:assert/strict";
import {createOceanSpots,OCEAN_SPOTS} from "../ocean-spots.js";
import {paintSeaLife} from "../pixel-life.js";

let started=createOceanSpots(null,()=>0);
const first=started.current();
const order=[first,...Array.from({length:4},()=>started.advance())];
assert.deepEqual(new Set(order),new Set(Object.keys(OCEAN_SPOTS)), "all five settings are used per bag");
const reloaded=createOceanSpots(started.snapshot(),()=>0);
assert.equal(reloaded.current(),started.current(),"refresh preserves the current setting");
assert.notEqual(reloaded.advance(),order.at(-1),"no immediate repeat across rotations");
assert.equal(createOceanSpots({current:"invalid",rest:["unknown"]},()=>0).current(),first);
assert.equal(new Set(Object.values(OCEAN_SPOTS).flatMap(s=>s.wildlife)).size,11);
function paint(spot,zone){
 const pixels=[];
 const ctx={globalAlpha:1,fillStyle:"",clearRect(){},fillRect(...r){pixels.push([...r,this.fillStyle,this.globalAlpha]);}};
 paintSeaLife(ctx,152,299,1,zone,10,0,spot);
 return pixels;
}
const portraits=Object.keys(OCEAN_SPOTS).map(s=>JSON.stringify(paint(s,"surface")));
assert.equal(new Set(portraits).size,5,"all mobile profiles produce different wildlife");
assert.deepEqual(paint("ice","abyss"),paint("kelp","abyss"),"the original deep wildlife remains independent");
console.log("Five-site no-immediate-repeat bag, reload persistence, eleven shallow animals and unchanged abyss verified.");
