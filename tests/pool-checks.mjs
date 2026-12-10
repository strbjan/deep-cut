import assert from "node:assert/strict";
import {rewardTier,shadowFrames} from "../dive-rewards.js";
import {pool,reserve,consume,RUN_LENGTH,questionSets,upgradeBag,legacyBagKey,bagKey,catalogBucket} from "../pool.js";
let randomState=42;
const rng=()=>{randomState=(1664525*randomState+1013904223)>>>0;return randomState/2**32;};
assert.equal(pool.length,790);
assert.equal(questionSets.open.length,437);
assert.equal(questionSets.expert.length,353);
assert.equal(catalogBucket,700);
assert.equal(questionSets.open.length+questionSets.expert.length,pool.length);
assert.equal(new Set(pool.map(q=>q.copy?.de.prompt||q.id)).size,pool.length);
assert.equal(new Set(pool.map(q=>q.prompt)).size,pool.length);
assert.ok(!questionSets.open.some(q=>q.id==="aesop-atmo"||q.id.includes("tracks")));
assert.ok(questionSets.expert.some(q=>q.id==="aesop-atmo"));
assert.equal(new Set(pool.map(q=>q.id)).size,pool.length);
assert.ok(pool.every(q=>q.answers.length>=1));
assert.ok(pool[0].answers.some(a=>a.title==="Modal Soul"&&a.artist==="Nujabes"));
assert.equal(pool[1].onlineIndex,1);
assert.ok(pool.slice(6).every(q=>q.onlineIndex===undefined));
let queue=[],seen=[];
for(let n=0;n<Math.ceil(pool.length*2/RUN_LENGTH)+2;n++){
 const run=reserve(queue,rng);
 assert.equal(run.rounds.length,RUN_LENGTH);
 const ids=run.rounds.map(q=>q.id);
 assert.equal(new Set(ids).size,RUN_LENGTH);
 seen.push(...ids); queue=ids.reduce(consume,run.queue);
}
for(let n=0;n<2;n++)assert.equal(new Set(seen.slice(n*pool.length,(n+1)*pool.length)).size,pool.length);
const first=reserve([],rng);
const afterReload=reserve(consume(first.queue,first.rounds[0].id),rng);
assert.notEqual(first.rounds[0].id,afterReload.rounds[0].id);
assert.equal(first.rounds[1].id,afterReload.rounds[0].id);
console.log(pool.length+" distinct prompts, six per run, no duplicates across two full cycles; Modal Soul accepted.");
let mixedQueue=[],mixedSeen=[];
for(let n=0;mixedSeen.length<pool.length*3;n++){
 const length=n%3===0?6:10;
 const run=reserve(mixedQueue,rng,length);
 const ids=run.rounds.map(q=>q.id);
 assert.equal(ids.length,length);
 assert.equal(new Set(ids).size,length);
 mixedSeen.push(...ids);
 mixedQueue=ids.reduce(consume,run.queue);
}
for(let n=0;n<3;n++) assert.equal(new Set(mixedSeen.slice(n*pool.length,(n+1)*pool.length)).size,pool.length);
const six=reserve([],rng);
const remainder=consume(six.queue,six.rounds[0].id);
const ten=reserve([six.rounds[0].id,...remainder],rng,10);
assert.deepEqual(ten.rounds.slice(0,6),six.rounds);
assert.throws(()=>reserve([],rng,8),RangeError);
console.log("Six- and ten-dive modes preserve the active first question and share a repeat-free bag.");

for(const [mode,options] of Object.entries(questionSets)){
 const old=options.filter(q=>q.catalogRelease!==3).slice(-5).map(q=>q.id);
 const migrated=upgradeBag([...old,old[0],"deleted"],options,rng);
 assert.deepEqual(migrated.slice(0,old.length),old);
 const newer=options.filter(q=>q.catalogRelease===3).map(q=>q.id);
 assert.deepEqual(new Set(migrated.slice(old.length)),new Set(newer));
 assert.equal(migrated.length,old.length+newer.length);
 assert.notEqual(legacyBagKey(mode),bagKey(mode));
 assert.deepEqual(upgradeBag(["deleted"],options,rng),[]);
 let bag=[],total=[];
 for(let i=0;total.length<options.length*2;i++){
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

const expanded=pool.filter(q=>q.id.startsWith("catalog-")&&q.catalogRelease!==3);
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

const volume=pool.filter(q=>q.catalogRelease===3);
assert.equal(volume.length,490);
assert.equal(new Set(volume.map(q=>q.family)).size,6);
assert.ok(volume.every(q=>q.answers.every(a=>a.title.trim()&&a.points>0&&a.points<=100&&Array.isArray(a.aliases))));
const one=(kw)=>volume.find(q=>q.id.includes(kw));
assert.equal(one("song-nujabes-lady-brown").answers[0].title,"Metaphorical Music");
assert.equal(one("act-big-l-lifestylez").answers[0].title,"Big L");
assert.equal(one("order-the-chronic-doggystyle").answers[0].title,"The Chronic");
assert.equal(one("order-the-chronic-doggystyle").answers[0].aliases.includes("A"),true);
assert.equal(one("decade-nas-illmatic").answers[0].aliases.includes("90er"),true);
const either=one("either-nas-kendrick-lamar");
assert.ok(either.answers.some(a=>a.title==="Illmatic"));
assert.ok(either.answers.some(a=>a.title==="To Pimp a Butterfly"));
assert.ok(either.answers.every(a=>["Nas","Kendrick Lamar"].includes(a.artist)));
for(const q of volume.filter(q=>q.family==="title-vocabulary")){
 assert.ok(q.answers.length>=3);
 assert.ok(q.answers.every(a=>a.title.toLowerCase().split(/[^a-z]+/).includes(q.id.split("-").at(-1))));
}
console.log("490 additional bilingual prompts, six families, representative release facts and legacy bags verified.");

const recording=(name)=>credits.find(q=>q.prompt.includes(name)).answers;
const msJackson=recording("Ms. Jackson");
assert.deepEqual(msJackson.map(a=>[a.title,a.points]),[["OutKast",27],["Big Boi",27],["André 3000",27]]);
assert.ok(msJackson.find(a=>a.title==="André 3000").aliases.includes("Andre 3000"));
assert.ok(!msJackson.some(a=>a.title==="Sleepy Brown"));
assert.ok(recording("Sabotage").some(a=>a.title==="Ad-Rock"));
assert.ok(!recording("Sabotage").some(a=>a.title==="Mike D"||a.title==="MCA"));
assert.ok(recording("Scenario").some(a=>a.title==="Dinco D"));
assert.ok(!recording("Scenario").some(a=>a.title==="Jarobi White"||a.title==="Cut Monitor Milo"));
assert.ok(recording("Ante Up").some(a=>a.title==="Billy Danze"));
assert.ok(!recording("Ante Up").some(a=>a.title==="Busta Rhymes"));
assert.ok(recording("Mass Appeal").some(a=>a.title==="Guru"));
assert.ok(!recording("Mass Appeal").some(a=>a.title==="DJ Premier"));
const creditedCollab=volume.find(q=>q.id==="catalog-v3-act-freddie-gibbs-madlib-pinata");
assert.equal(creditedCollab.answers[0].title,"Freddie Gibbs & Madlib");
assert.ok(!creditedCollab.answers[0].aliases.includes("Madlib"));
console.log("Track-specific voices are accepted, producer-only/unheard members are excluded, and billed-act questions stay exact.");
