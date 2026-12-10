import assert from "node:assert/strict";
import {rewardTier,shadowFrames} from "../dive-rewards.js";
import {pool,reserve,consume,RUN_LENGTH,questionSets} from "../pool.js";
let randomState=42;
const rng=()=>{randomState=(1664525*randomState+1013904223)>>>0;return randomState/2**32;};
assert.equal(pool.length,300);
assert.equal(questionSets.open.length,171);
assert.equal(questionSets.expert.length,129);
assert.ok(!questionSets.open.some(q=>q.id==="aesop-atmo"||q.id.includes("tracks")));
assert.ok(questionSets.expert.some(q=>q.id==="aesop-atmo"));
assert.equal(new Set(pool.map(q=>q.id)).size,pool.length);
assert.ok(pool.every(q=>q.answers.length>=1));
assert.ok(pool[0].answers.some(a=>a.title==="Modal Soul"&&a.artist==="Nujabes"));
assert.equal(pool[1].onlineIndex,1);
assert.ok(pool.slice(6).every(q=>q.onlineIndex===undefined));
let queue=[],seen=[];
for(let n=0;n<101;n++){
 const run=reserve(queue,rng);
 assert.equal(run.rounds.length,RUN_LENGTH);
 const ids=run.rounds.map(q=>q.id);
 assert.equal(new Set(ids).size,RUN_LENGTH);
 seen.push(...ids); queue=ids.reduce(consume,run.queue);
}
assert.equal(new Set(seen.slice(0,300)).size,300);
assert.equal(new Set(seen.slice(300,600)).size,300);
const first=reserve([],rng);
const afterReload=reserve(consume(first.queue,first.rounds[0].id),rng);
assert.notEqual(first.rounds[0].id,afterReload.rounds[0].id);
assert.equal(first.rounds[1].id,afterReload.rounds[0].id);
console.log("300 distinct prompts, six per run, no duplicates across two full cycles; Modal Soul accepted.");
let mixedQueue=[],mixedSeen=[];
for(let n=0;n<120;n++){
 const length=n%3===0?6:10;
 const run=reserve(mixedQueue,rng,length);
 const ids=run.rounds.map(q=>q.id);
 assert.equal(ids.length,length);
 assert.equal(new Set(ids).size,length);
 mixedSeen.push(...ids);
 mixedQueue=ids.reduce(consume,run.queue);
}
for(let n=0;n<3;n++) assert.equal(new Set(mixedSeen.slice(n*300,(n+1)*300)).size,300);
const six=reserve([],rng);
const remainder=consume(six.queue,six.rounds[0].id);
const ten=reserve([six.rounds[0].id,...remainder],rng,10);
assert.deepEqual(ten.rounds.slice(0,6),six.rounds);
assert.throws(()=>reserve([],rng,8),RangeError);
console.log("Six- and ten-dive modes preserve the active first question and share a repeat-free bag.");

for(const options of Object.values(questionSets)){
 let bag=[],total=[];
 for(let i=0;i<44;i++){
  const run=reserve(bag,rng,i%2?6:10,options);
  const ids=run.rounds.map(q=>q.id);
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(run.rounds.every(q=>options.includes(q)));
  total.push(...ids);bag=ids.reduce(consume,run.queue);
 }
 const size=options.length;
 assert.equal(new Set(total.slice(0,size)).size,size);
 assert.equal(new Set(total.slice(size,2*size)).size,size);
}
console.log("Mix and Niche have separate complete decks and repeat-free rollovers in both lengths.");

const expanded=pool.filter(q=>q.id.startsWith("catalog-"));
assert.equal(expanded.length,233);
assert.equal(new Set(expanded.map(q=>q.prompt)).size,233);
assert.equal(new Set(expanded.map(q=>q.copy.de.prompt)).size,233);
assert.equal(new Set(expanded.map(q=>q.family)).size,6);
assert.ok(expanded.every(q=>q.answers.every(a=>a.title.trim()&&a.points>0&&a.points<=100&&Array.isArray(a.aliases))));
for (const options of Object.values(questionSets)) {
 const {rounds}=reserve([],rng,10,options);
 for(let i=1;i<rounds.length;i++) if(rounds[i].family) assert.notEqual(rounds[i].family,rounds[i-1].family);
}
console.log("233 distinct new prompts in six families; no back-to-back matching new families in a fresh seeded run.");

const credits=pool.filter(q=>q.family==="track-credit");
assert.ok(credits.length>30);
const award=answer=>rewardTier({answer,score:answer.points});
for(const {answers:[lead]} of credits) assert.equal(award(lead),"classic",lead.title+" is the lead act");
const dooWop=credits.find(q=>q.prompt.includes("Doo Wop (That Thing)"));
assert.equal(dooWop.answers.length,1);
assert.equal(dooWop.answers[0].title,"Lauryn Hill");
assert.equal(dooWop.answers[0].points,27);
assert.ok(dooWop.answers[0].aliases.includes("Ms. Lauryn Hill"));
assert.ok(Math.max(...shadowFrames(award(dooWop.answers[0])).map(k=>k.opacity))<.2);
const regulate=credits.find(q=>q.prompt.includes("Regulate"));
assert.equal(award(regulate.answers.find(a=>a.title==="Nate Dogg")),"classic");
const cream=credits.find(q=>q.prompt.includes("C.R.E.A.M."));
assert.equal(award(cream.answers.find(a=>a.title==="Raekwon")),"solid");
assert.equal(award(cream.answers.find(a=>a.title==="Buddha Monk")),"dusty");
console.log("Track-credit leads are classic, with rarity reserved for specifically curated credits.");
