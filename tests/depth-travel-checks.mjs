import assert from "node:assert/strict";
import {createFactFeed,shipPose,travelFrames,oceanZone,makeShipController,cameraTravel} from "../depth-travel.js";
import {depthFacts} from "../depth-facts-data.js";

assert.ok(depthFacts.length>=16);
assert.equal(new Set(depthFacts.map(f=>f.id)).size,depthFacts.length);
for(const f of depthFacts){
 assert.ok(f.min>=0&&f.max>=f.min&&f.max<=11000);
 assert.ok(f.de&&f.en&&f.source&&f.url.startsWith("https://"));
}
for(let marker=200;marker<=10000;marker+=400){
 assert.ok(depthFacts.some(f=>f.min<=marker&&f.max>=marker),`no fact at ${marker} m`);
}
const feed=createFactFeed(depthFacts,()=>0);
assert.equal(feed.advance(199),null);
const first=feed.advance(200);
assert.equal(first.marker,200);assert.equal(feed.advance(599),first);
const next=feed.advance(630);
assert.equal(next.marker,600);assert.notEqual(first.fact.id,next.fact.id);
assert.equal(feed.advance(1650).marker,1400);
assert.equal(feed.advance(1650),feed.current());
feed.reset();assert.equal(feed.current(),null);
assert.equal(oceanZone(199),"light");
assert.equal(oceanZone(200),"twilight");
assert.equal(oceanZone(1000),"midnight");
assert.equal(oceanZone(4000),"abyss");
assert.equal(oceanZone(6000),"hadal");
const frames=travelFrames(250,1100,6000);
assert.deepEqual(frames[0],shipPose(250,6000));
assert.deepEqual(frames.at(-1),shipPose(1100,6000));assert.equal(frames.length,9);
assert.ok(frames.every(p=>Math.abs(p.y-46)<1.61),"craft stays near center");
assert.ok(cameraTravel(180,1)>.55,"even a shallow scored dive moves at least half the viewport");
assert.ok(cameraTravel(600,1)>.96,"a 60-point dive travels about a full viewport");
for(const height of [5.1,8,12]){
 const shift=length=>.12+(height-1)*length/14;
 assert.ok(shift(0)>=0 && shift(cameraTravel(10000,10))+1<height,"far painting covers the frame at both ends");
}
for(const maximum of [6000,10000]){
 const poses=Array.from({length:maximum/100+1},(_,i)=>shipPose(i*100,maximum));
 const x=poses.map(p=>p.x);
 assert.ok(Math.max(...x)-Math.min(...x)<4.4,"craft must stay in a narrow lane");
 assert.ok(poses.every((p,i)=>!i||p.camera>poses[i-1].camera),"camera advances every scored increment");
 assert.ok(poses.every(p=>Math.abs(p.y-46)<1.61));
 assert.ok(poses.every(p=>p.turn===0&&Math.abs(p.bank)<=6),"hover without turning or banking sharply");
 assert.ok(x.some((v,i)=>i>0&&v>x[i-1])&&x.some((v,i)=>i>0&&v<x[i-1]),"tiny lateral hover goes both ways");
}
assert.equal(shipPose(5300,6000).x,shipPose(5300,10000).x);
assert.equal(shipPose(5300,6000).camera,shipPose(5300,10000).camera);
assert.equal(shipPose(10000,10000).camera,1);
let framesA=[],framesB=[];const changes={};
globalThis.window={matchMedia:()=>({matches:false})};
globalThis.getComputedStyle=()=>({left:"100px",top:"10px"});
const ship={parentElement:{clientWidth:400,clientHeight:250},animate:(frames)=>{framesA.push(frames);return {cancel(){}}}};
const shipBody={animate:(frames)=>{framesB.push(frames);return {cancel(){}}}};
const steer=makeShipController({style:{setProperty:(k,v)=>{changes[k]=v}}},ship,shipBody);
steer(0,6000);steer(530,6000,1);
assert.equal(framesA[0][0].left,"25%");assert.equal(framesA[0][0].top,"4%");
assert.notEqual(framesA[0][0].left,framesA[0].at(-1).left);
assert.notEqual(framesA[0][0].top,framesA[0].at(-1).top);
assert.equal(framesB[0][1].transform,"rotateZ(15deg)");assert.equal(changes["--voyage"],.053);
assert.equal(changes["--camera-travel"],cameraTravel(530,1));
steer(530,6000,1);assert.equal(framesA.length,1,"language changes or skips must not replay the animation");
window.matchMedia=()=>({matches:true});steer(1000,6000,2);assert.equal(framesA.length,1);assert.equal(changes["--voyage"],.1);
console.log("Mostly vertical hover, camera travel, depth bands, sourced fact coverage, reset and reduced motion verified.");
