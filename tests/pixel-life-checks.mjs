import assert from "node:assert/strict";
import {paintSeaLife} from "../pixel-life.js";
function render(t,zone,w=440,h=275,waterline=0){
 const pixels=[];
 const ctx={globalAlpha:1,fillStyle:"",clearRect(...args){assert.deepEqual(args,[0,0,w,h]);},fillRect(...args){pixels.push([...args,this.fillStyle,this.globalAlpha]);}};
 paintSeaLife(ctx,w,h,t,zone,waterline);
 assert.equal(ctx.globalAlpha,1);
 assert.ok(pixels.length>=180);
 assert.ok(pixels.every(r=>r.slice(0,4).every(Number.isInteger)));
 return pixels;
}
const a=render(0,"surface");
assert.deepEqual(a,render(0,"surface"));
assert.notDeepEqual(a,render(1.25,"surface"));
assert.notDeepEqual(a,render(0,"twilight"));
assert.notDeepEqual(a,render(2500,"hadal",160,280));
assert.ok(render(2,"surface",440,275,68).every(([,y])=>y>=68),"sprites stay below the illustrated waterline");
console.log("Animated scenes draw stable integer-pixel sprites, change over time, and vary across depth zones.");
