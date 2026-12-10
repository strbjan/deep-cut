import assert from "node:assert/strict";
import {lookupFeedback,ui} from "../i18n.js";
import {pool} from "../pool.js";
import {canLookupQuestion,resolveQuestionOnline} from "../live.js";
const q=id=>pool.find(q=>q.id===id);
const c=value=>({rank:"normal",mainsnak:{datavalue:{value}}});
const ids=(...values)=>values.map(id=>c({id}));
const name=value=>({labels:{en:{value}}});
const album=(title,year,{artist="Q2",types=["Q482994"],genres=["Q11401"],subtitle=null}={}) => ({
  ...name(title),
  ...(subtitle?{aliases:{en:[{value:subtitle}]}}:{}),
  claims:{P31:ids(...types),P175:ids(artist),P136:ids(...genres),P577:[c({time:`+${year}-02-14T00:00:00Z`,precision:11})]}
});
const data={
  Q1:album("The Life of Pablo",2016),Q2:name("Kanye West"),Q3:name("Beanie Sigel"),
  Q4:album("The B. Coming",2005,{artist:"Q3"}),Q5:album("Pablo",2016,{subtitle:"The Pablo"}),
  Q6:album("The Wall",1979,{genres:["Q7"]}),Q7:name("progressive rock"),
  Q8:album("The Greatest",1996,{types:["Q482994","Q222910"]}),
  Q9:album("Illmatic",1994,{artist:"Q10"}),Q10:name("Nas"),Q11:album("Stillmatic",2001,{artist:"Q10"}),
  Q12:album("The Return",2004,{artist:"Q3"}),Q13:album("The Return",2004),
  Q14:album("The Credits",2020),Q15:album("The Vapors",2004,{genres:[]}),
  Q16:album("Untitled (album)",2004),Q17:album("The Return: Part II",2016)
};
data.Q18=album("Good Day!",2016);
data.Q19=album("Wow!",2016,{artist:"Q3"});
data.Q20=album("Yes, We Can!",2016,{artist:"Q7",genres:["Q7"]});
data.Q14.claims.P162=ids("Q2");
data.Q16.claims.P1476=[c({language:"en",text:"Untitled"})];
// Live Wikidata shape for Q120355668: its alternate name is only in mul.
Object.assign(data, {
  Q120355668:album("Music",2025,{artist:"Q27671080",genres:["Q1253172","Q2913982"]}),
  Q27671080:name("Playboi Carti"),
  Q1253172:name("Southern hip-hop"),
  Q2913982:name("trap music"),
  Q123862742:album("I Am Music",1975,{artist:"Q120",genres:["Q21"]}),
  Q117771482:album("I Am Music",2023,{artist:"Q22",types:["Q482994","Q222910"]}),
  Q120:name("Carmen McRae"),Q21:name("jazz"),Q22:name("Lil Wayne"),
  Q23:album("I Am Music",2024,{artist:"Q3",types:["Q7366"]}),
  Q24:album("I Am Music",2021,{artist:"Q3",genres:["Q7"]}),
  Q25:album("I Am Music",2014,{artist:"Q3"}),
  Q26:album("Same title",2004,{artist:"Q3"}),
  Q27:album("Same title",2021),
  Q28:album("Same title",2022,{artist:"Q3"}),
  Q29:album("Reissued Original",1995)
});
data.Q120355668.aliases={mul:[{value:"I Am Music"}]};
data.Q120355668.claims.P7937=ids("Q208569");
data.Q120355668.claims.P577=[c({time:"+2025-03-14T00:00:00Z",precision:11})];
data.Q117771482.descriptions={en:{value:"2023 greatest hits album by Lil Wayne"}};
data.Q29.claims.P577.push(c({time:"+2024-01-01T00:00:00Z",precision:11}));
let calls=0;
globalThis.fetch=async (target,options)=>{
  calls++;
  const u=new URL(target), s=u.searchParams;
  assert.equal(u.origin,"https://www.wikidata.org");
  assert.equal(s.get("origin"),"*");
  assert.equal(options.credentials,"omit");
  if(s.get("action")==="wbsearchentities"){
    const input=s.get("search").toLowerCase();
    if(input==="offline")return new Response("",{status:429});
    const rows=Object.entries(data).flatMap(([id,e])=>{
      const label=e.labels.en.value;
      const alias=[...(e.aliases?.en||[]), ...(e.aliases?.mul||[])].find(a=>a.value.toLowerCase()===input)?.value;
      return label.toLowerCase().includes(input)||alias?[{id,label,match:{text:alias||label}}]:[];
    });
    return Response.json({search:rows});
  }
  assert.equal(s.get("languages"),"en|mul");
  return Response.json({entities:Object.fromEntries(s.get("ids").split("|").filter(id=>data[id]).map(id=>[id,data[id]]))});
};
assert.equal(pool.filter(canLookupQuestion).length,217);
assert.equal(canLookupQuestion(q("double-cd")),false);
assert.equal(canLookupQuestion({id:"toString"}),false);
const the=q("title-the");
const pablo=await resolveQuestionOnline(the,"The life of pablo");
assert.equal(pablo.status,"accepted");
assert.deepEqual(pablo.answer,{title:"The Life of Pablo",artist:"Kanye West",year:2016,points:45});
const previousCalls=calls;
await resolveQuestionOnline(the,"The life of pablo");
assert.equal(calls,previousCalls);
assert.equal((await resolveQuestionOnline(the,"The B. Coming by Beanie Sigel")).status,"accepted");
assert.equal((await resolveQuestionOnline(the,"The Pablo")).status,"unverified","aliases must not satisfy the canonical original title rule");
assert.equal((await resolveQuestionOnline(the,"The Wall")).status,"unverified","do not accept rock");
assert.equal((await resolveQuestionOnline(the,"The Greatest")).status,"unverified","do not count a compilation");
assert.equal((await resolveQuestionOnline(the,"The Vapors")).status,"unverified","do not guess on missing genre");
assert.equal((await resolveQuestionOnline(the,"The Return")).messageKey,"lookupAmbiguous");
assert.equal((await resolveQuestionOnline(the,"The Return von Kanye West")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("year-94"),"Illmatic")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("year-94"),"Stillmatic")).status,"unverified");
assert.equal((await resolveQuestionOnline(q("title-one-word"),"Untitled (album)")).answer.title,"Untitled");
assert.equal((await resolveQuestionOnline(q("sequel"),"The Return: Part II")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("ye-prod"),"The Credits")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("rza-prod"),"The Credits")).status,"unverified");
assert.equal((await resolveQuestionOnline(the,"Offline")).messageKey,"lookupUnavailable");
assert.equal((await resolveQuestionOnline(the,"Made-up record")).messageKey,"lookupNotFound");
assert.equal((await resolveQuestionOnline(the," ")).messageKey,"lookupInvalid");
const twenties=q("era-20");
const carti=await resolveQuestionOnline(twenties,"i am music");
assert.deepEqual(carti,{status:"accepted",answer:{title:"Music",artist:"Playboi Carti",year:2025,points:45}});
assert.deepEqual(await resolveQuestionOnline(twenties,"I Am Music by Playboi Carti"),carti);
assert.deepEqual(await resolveQuestionOnline(twenties,"I Am Music von Playboi Carti"),carti);
assert.deepEqual(await resolveQuestionOnline(twenties,"MUSIC"),carti);
assert.equal((await resolveQuestionOnline(q("era-90"),"i am music")).messageKey,"lookupUnverified");
assert.equal((await resolveQuestionOnline(twenties,"I Am Music by Lil Wayne")).status,"unverified");
assert.equal((await resolveQuestionOnline(twenties,"I Am Music by Carmen McRae")).status,"unverified");
assert.equal((await resolveQuestionOnline(twenties,"Reissued Original")).status,"unverified");
assert.equal((await resolveQuestionOnline(q("era-90"),"Reissued Original")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("era-00"),"Same title")).answer.artist,"Beanie Sigel");
const collision=await resolveQuestionOnline(twenties,"Same title");
assert.equal(collision.messageKey,"lookupAmbiguous");
assert.match(ui.en[lookupFeedback(collision)],/artist/i);
assert.match(ui.de[lookupFeedback(collision)],/Künstler/);
assert.equal((await resolveQuestionOnline(twenties,"Same title by Beanie Sigel")).answer.year,2022);
console.log("217 covered prompts; The Life of Pablo, non-seed albums, title/artist, year, release type, genre, producer and failures verified.");

assert.equal((await resolveQuestionOnline(q("catalog-year-2001"),"Stillmatic")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("catalog-year-2001"),"Illmatic")).status,"unverified");
assert.equal((await resolveQuestionOnline(q("catalog-title-exclamation"),"Good Day!")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("catalog-title-exclamation"),"The Life of Pablo")).status,"unverified");
assert.equal((await resolveQuestionOnline(q("catalog-title-exclamation"),"Yes, We Can!")).status,"unverified");
assert.equal((await resolveQuestionOnline(q("catalog-release-kanye-west"),"Good Day!")).status,"accepted");
assert.equal((await resolveQuestionOnline(q("catalog-release-kanye-west"),"Wow!")).status,"unverified");
console.log("New rule checks: original year, canonical punctuation, hip-hop genre, and release artist.");

let outageCalls=0;
globalThis.fetch=async () => { outageCalls++; return new Response("",{status:503}); };
assert.deepEqual(await resolveQuestionOnline(twenties,"i-am music"),carti);
assert.equal(outageCalls,1,"try the online catalogue before using the verified, scoped fallback");
assert.equal((await resolveQuestionOnline(twenties,"music by Playboi Carti")).messageKey,"lookupUnavailable");
assert.equal((await resolveQuestionOnline(twenties,"i-am music by Lil Wayne")).messageKey,"lookupUnavailable");
assert.equal((await resolveQuestionOnline(q("era-90"),"i-am music")).messageKey,"lookupUnavailable");
assert.equal((await resolveQuestionOnline(q("any-rap-album"),"i-am music")).messageKey,"lookupUnavailable");
